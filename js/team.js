'use strict';

/* ==================================================================
   team.js — developer cards on pages/team.html

   • Card content (name, desc, pfp, bg, button …) comes from DATA.team in js/data.js
   • Total downloads come from data/downloads.json. That file is refreshed
     automatically by a GitHub Action (scripts/update-downloads.mjs), so the
     page itself never has to call CurseForge (which blocks browsers via CORS).
   ================================================================== */
(function () {
  const ROOT = window.ROOT || '../';                 // set by global.js
  const DOWNLOADS_URL = ROOT + 'data/downloads.json';

  /* ── helpers ─────────────────────────────────────────────── */

  // "images/team/a.png" → absolute URL. https://, data: and // links pass through.
  function assetUrl(path) {
    if (!path) return '';
    const isAbsolute = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path);
    const rel = isAbsolute ? path : ROOT + String(path).replace(/^(?:\.{0,2}\/)+/, '');
    try { return new URL(rel, document.baseURI).href; } catch (e) { return ''; }
  }

  function hexToRgb(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return [91, 108, 246];
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function initialsOf(m) {
    if (m.initials) return String(m.initials).toUpperCase();
    const letters = String(m.name || '?').replace(/[^A-Za-z0-9]+/g, ' ').trim().split(' ')
      .map((w) => w[0]).join('').slice(0, 2);
    return (letters || '?').toUpperCase();
  }

  const formatCount = (n) => (typeof window.formatDL === 'function' ? window.formatDL(n) : String(n));

  /* ── download numbers ────────────────────────────────────── */

  async function loadDownloads() {
    try {
      const res = await fetch(DOWNLOADS_URL, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch (err) {
      console.warn('[team] Could not load data/downloads.json — using fallback numbers.', err);
      return null;
    }
  }

  function downloadsFor(member, store) {
    const key = String(member.cfUsername || '').toLowerCase();
    const entry = store && store.profiles && store.profiles[key];
    if (entry && Number.isFinite(entry.downloads)) {
      return { count: entry.downloads, updated: entry.updated || store.updated || null };
    }
    if (Number.isFinite(member.downloadsFallback)) {
      return { count: member.downloadsFallback, updated: null };
    }
    return null;
  }

  /* ── cards ───────────────────────────────────────────────── */

  function cardHTML(m, i) {
    const user = m.cfUsername || '';
    const href = m.buttonUrl ||
      (user ? 'https://www.curseforge.com/members/' + encodeURIComponent(user) + '/projects' : '#');
    return `
      <article class="team-card" id="card-${i}">
        <div class="team-banner" aria-hidden="true"></div>
        <div class="team-avatar">
          <span class="team-avatar-initials" aria-hidden="true">${esc(initialsOf(m))}</span>
        </div>
        <h2 class="team-name">${esc(m.name)}</h2>
        <div class="team-downloads">
          <span class="team-downloads-label">Total Downloads</span>
          <span class="team-downloads-value is-loading" aria-live="polite">0.0K</span>
        </div>
        <p class="team-desc">${esc(m.desc || '')}</p>
        <a class="team-btn" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(m.buttonText || 'CurseForge Profile')}</a>
        <div class="team-links">${(m.extraLinks || []).filter((l) => /^https?:\/\//i.test(l.url)).map((l) =>
          `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.text)}</a>`).join('')}</div>
      </article>`;
  }

  // Colours, pfp and bg are applied through the DOM (not string-building) so any URL is safe.
  function applyLook(card, m) {
    const rgb = hexToRgb(m.color).join(',');
    card.style.setProperty('--card-accent', 'rgb(' + rgb + ')');
    card.style.setProperty('--card-glow', 'rgba(' + rgb + ',0.45)');

    const bg = assetUrl(m.bg);
    if (bg) card.querySelector('.team-banner').style.setProperty('--team-bg', 'url(' + JSON.stringify(bg) + ')');

    const pfp = assetUrl(m.pfp);
    if (pfp) {
      const wrap = card.querySelector('.team-avatar');
      const img = new Image();
      img.alt = m.name + ' profile picture';
      img.decoding = 'async';
      img.addEventListener('load', () => wrap.classList.add('has-img'));
      img.addEventListener('error', () => img.remove());      // bad path → keep the initials
      img.src = pfp;
      wrap.appendChild(img);
    }
  }

  function showDownloads(card, member, store) {
    const el = card.querySelector('.team-downloads-value');
    const d = downloadsFor(member, store);
    el.classList.remove('is-loading');
    if (!d) {
      el.textContent = '—';
      el.title = 'Download count not available yet';
      return;
    }
    el.textContent = formatCount(d.count);
    const when = d.updated ? new Date(d.updated) : null;
    el.title = 'Total downloads across ' + member.name + "'s CurseForge projects" +
      (when && !isNaN(when) ? ' · updated ' + when.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');
  }

  async function renderTeam() {
    const grid = document.getElementById('teamGrid');
    if (!grid || !window.DATA || !Array.isArray(window.DATA.team)) return;
    const members = window.DATA.team;

    grid.innerHTML = members.map(cardHTML).join('');             // cards appear instantly…
    members.forEach((m, i) => applyLook(document.getElementById('card-' + i), m));

    const store = await loadDownloads();                          // …numbers fill in a moment later
    members.forEach((m, i) => showDownloads(document.getElementById('card-' + i), m, store));
  }

  /* ── hero video pause / play button (same behaviour as the Addons page) ── */
  function wireHeroVideo() {
    const video = document.getElementById('heroVideo');
    const btn = document.getElementById('heroVideoToggle');
    if (!video || !btn) return;
    const setUI = (paused) => {
      btn.classList.toggle('is-paused', paused);
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
    };
    btn.addEventListener('click', () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
    video.addEventListener('pause', () => setUI(true));
    video.addEventListener('play', () => setUI(false));
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderTeam();
    wireHeroVideo();
  });
})();
