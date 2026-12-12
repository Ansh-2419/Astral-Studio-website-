#!/usr/bin/env node
/**
 * update-downloads.mjs
 *
 * Refreshes data/downloads.json with each developer's TOTAL CurseForge downloads.
 * Runs inside GitHub Actions (see .github/workflows/static.yml) right before the
 * site is published, so GitHub Pages always serves a fresh, same-origin JSON file
 * that pages/team.html can read without any CORS tricks.
 *
 * For every member in DATA.team (js/data.js) it tries, in order:
 *   1. The public profile page  https://www.curseforge.com/members/<cfUsername>/projects
 *      → the same "233.7K Downloads" figure a visitor sees on CurseForge.
 *   2. The official CurseForge API, only if a CF_API_KEY secret exists
 *      (free key: https://console.curseforge.com). Sums every Bedrock project the
 *      member is an author of. Used when the profile page is blocked by Cloudflare.
 *   3. The previous value already stored in data/downloads.json (never overwritten
 *      with nothing, so a bad run can't blank out the page).
 *
 * Needs Node 18+ (built-in fetch). No npm packages.
 *
 * Optional environment variables
 *   CF_API_KEY    CurseForge API key (GitHub repo secret)
 *   CF_GAME_ID    override the game id used for the API fallback (default: looked up, "Minecraft Bedrock")
 *   CF_SITE_BASE / CF_API_BASE   only used by tests
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'data', 'downloads.json');
const SITE = process.env.CF_SITE_BASE || 'https://www.curseforge.com';
const API = process.env.CF_API_BASE || 'https://api.curseforge.com';
const API_KEY = process.env.CF_API_KEY || '';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

const fmt = (n) => (n == null ? 'n/a' : n.toLocaleString('en-US'));

/* ── read the team list straight from js/data.js ───────────────── */
async function loadSiteData() {
  const sandbox = { window: {} };
  for (const file of ['data.js', 'UC.js', 'GC.js', 'ST.js']) {
    vm.runInNewContext(await readFile(path.join(ROOT, 'js', file), 'utf8'), sandbox, { timeout: 2000 });
  }
  const data = sandbox.window.DATA;
  if (!data || !Array.isArray(data.team)) throw new Error('js/data.js has no DATA.team array');
  data.addons = sandbox.window;
  return data;
}

/* ── 1. profile page ───────────────────────────────────────────── */

// "233.7K" → 233700, "1.2M" → 1200000, "1,234" → 1234
function parseCount(text) {
  const m = String(text).trim().replace(/,/g, '').match(/^(\d+(?:\.\d+)?)\s*([KMB])?$/i);
  if (!m) return null;
  const mult = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] || '').toUpperCase()] || 1;
  return Math.round(parseFloat(m[1]) * mult);
}

// Finds the first "<number> Downloads" on the page: meta description first, then the visible text.
function extractDownloads(html) {
  const re = /(\d[\d.,]*\s?[KMB]?)\s*Downloads?\b/i;

  for (const tag of html.match(/<meta[^>]+(?:name|property)=["'](?:og:)?description["'][^>]*>/gi) || []) {
    const content = (tag.match(/content=["']([^"']*)["']/i) || [])[1] || '';
    const hit = content.match(re);
    const n = hit && parseCount(hit[1]);
    if (n != null) return n;
  }

  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/\s+/g, ' ');
  const hit = text.match(re);
  return hit ? parseCount(hit[1]) : null;
}

async function fromProfilePage(username) {
  const url = `${SITE}/members/${encodeURIComponent(username)}/projects`;
  const res = await fetch(url, {
    headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml', 'accept-language': 'en-US,en;q=0.9' },
    redirect: 'follow',
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) {
    const hint = res.status === 403 || res.status === 503 ? ' (Cloudflare is probably blocking the runner)' : '';
    throw new Error(`profile page returned HTTP ${res.status}${hint}`);
  }
  const n = extractDownloads(await res.text());
  if (n == null) throw new Error('profile page loaded but no "… Downloads" figure was found');
  return n;
}

/* ── 2. official API (optional) ────────────────────────────────── */

async function api(pathname, params = {}) {
  const url = new URL(pathname, API);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, {
    headers: { 'x-api-key': API_KEY, accept: 'application/json' },
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`CurseForge API HTTP ${res.status} on ${url.pathname}`);
  return res.json();
}

let apiCtx; // resolved once, only if the API fallback is needed
async function getApiContext(siteData) {
  if (apiCtx) return apiCtx;

  // game id for "Minecraft Bedrock"
  let gameId = Number(process.env.CF_GAME_ID) || null;
  if (!gameId) {
    const { data } = await api('/v1/games');
    const game = data.find((g) => g.slug === 'minecraft-bedrock') || data.find((g) => /bedrock/i.test(g.name));
    if (!game) throw new Error('could not find the Minecraft Bedrock game id (set CF_GAME_ID)');
    gameId = game.id;
  }

  // CurseForge has no "username → id" lookup, so learn the ids from the studio's own projects.
  const slugs = new Set();
  const { ASTRAL_UC: uc, ASTRAL_GC: gc, ASTRAL_ST: st } = siteData.addons;
  const own = [...uc.extensions, gc.root, ...st];
  for (const list of [own]) {
    for (const a of list || []) {
      const slug = a.cfUrl && a.cfUrl.split('/').filter(Boolean).pop();
      if (slug) slugs.add(slug);
    }
  }
  const authorIds = new Map(); // lower-case username → id
  for (const slug of slugs) {
    try {
      const { data } = await api('/v1/mods/search', { gameId, slug });
      for (const mod of data) for (const au of mod.authors || []) authorIds.set(String(au.name).toLowerCase(), au.id);
    } catch (e) {
      console.warn(`  (api) could not look up project "${slug}": ${e.message}`);
    }
  }
  apiCtx = { gameId, authorIds };
  return apiCtx;
}

async function fromApi(member, siteData) {
  if (!API_KEY) throw new Error('no CF_API_KEY secret set, skipping the API fallback');
  const { gameId, authorIds } = await getApiContext(siteData);
  const id = member.cfAuthorId || authorIds.get(member.cfUsername.toLowerCase());
  if (!id) throw new Error(`no CurseForge author id found for "${member.cfUsername}" (add cfAuthorId to its entry in js/data.js)`);

  let total = 0;
  let index = 0;
  for (;;) {
    const { data, pagination } = await api('/v1/mods/search', { gameId, authorId: id, pageSize: 50, index });
    total += data.reduce((sum, m) => sum + (m.downloadCount || 0), 0);
    index += data.length;
    if (!data.length || index >= pagination.totalCount || index >= 9950) break;
  }
  return total;
}

/* ── run ───────────────────────────────────────────────────────── */
async function main() {
  const siteData = await loadSiteData();

  let previous = {};
  try { previous = JSON.parse(await readFile(OUT, 'utf8')); } catch { /* first run */ }
  const oldProfiles = previous.profiles || {};
  const profiles = {};
  const now = new Date().toISOString();
  let fresh = 0;

  for (const member of siteData.team) {
    if (!member.cfUsername) continue;
    const key = member.cfUsername.toLowerCase();
    const attempts = [
      ['profile page', () => fromProfilePage(member.cfUsername)],
      ['CurseForge API', () => fromApi(member, siteData)],
    ];

    let result = null;
    const problems = [];
    for (const [source, run] of attempts) {
      try {
        result = { downloads: await run(), source };
        break;
      } catch (e) {
        problems.push(`${source}: ${e.message}`);
      }
    }

    if (result) {
      fresh++;
      profiles[key] = { downloads: result.downloads, source: result.source, updated: now };
      console.log(`✔ ${key} → ${fmt(result.downloads)} (${result.source})`);
    } else {
      profiles[key] = oldProfiles[key] || { downloads: null };
      console.warn(`✖ ${key} → keeping last known value ${fmt(profiles[key].downloads)}`);
      problems.forEach((p) => console.warn(`    ${p}`));
    }
  }

  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify({ updated: fresh ? now : previous.updated || now, profiles }, null, 2) + '\n');
  console.log(`\nWrote ${path.relative(ROOT, OUT)} — ${fresh} of ${Object.keys(profiles).length} profiles refreshed.`);
}

main().catch((err) => {
  console.error('update-downloads failed:', err);
  process.exit(1);
});
