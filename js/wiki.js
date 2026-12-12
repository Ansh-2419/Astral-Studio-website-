'use strict';
/**
 * wiki.js — ASTRAL Studio wiki
 *  - hub of addon cards  (pages/wiki.html)
 *  - one wiki per addon  (pages/wiki.html?addon=<id>)
 *  - collapsible sections, global search, Discord support block
 * Content lives in js/wiki-data.js (full wikis) and js/UC.js, GC.js, ST.js (basic wikis for the rest).
 */

const $ = (s, r = document) => r.querySelector(s);
const params = new URLSearchParams(location.search);

/* ───────── data ───────── */
function buildAddons() {
  const family = (cat) => cat ? [cat.root, ...cat.extensions.filter(x => !x.community)]
    .map(x => ({ ...x, kind: cat.label })) : [];
  const pool = [
    ...family(window.ASTRAL_UC),
    ...family(window.ASTRAL_GC),
    ...(window.ASTRAL_ST || []).map(a => ({ ...a, kind: 'Standalone' })),
  ];
  /* Full wikis take their download links from UC.js / GC.js / ST.js */
  const full = ((window.WIKI && window.WIKI.addons) || []).map(w => {
    const d = pool.find(a => a.id === w.id);
    return d ? { ...w, cf: d.cfUrl, mcpdl: d.mcpdlUrl } : w;
  });
  const have = new Set(full.map(a => a.id));
  const all = [...full];
  pool.filter(a => !have.has(a.id)).forEach(a => {
    const sections = [{
      id: 'overview', title: 'Overview', icon: 'info',
      body: `<p>${esc(a.desc || '')}</p>${a.shortNote ? `<p>${esc(a.shortNote)}</p>` : ''}`,
      keywords: a.title,
    }, {
      id: 'get', title: 'Download', icon: 'drop',
      body: `<p>Get <strong>${esc(a.title)}</strong> from the links above. A full wiki for this addon is coming soon.</p>`,
      keywords: 'download install get',
    }];
    all.push({
      id: a.id, name: a.title, tagline: a.desc, thumb: a.thumb, accent: '#5B6CF6',
      kind: a.kind, tags: [], sections, cf: a.cfUrl, mcpdl: a.mcpdlUrl, lite: true,
    });
  });
  return all;
}
const ADDONS = buildAddons();
const byId = id => ADDONS.find(a => a.id === id);
const fill = html => String(html || '').replace(/\{IMG\}/g, window.IMG);
const strip = html => fill(html).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const wikiUrl = (addon, section, find) => {
  const p = new URLSearchParams();
  if (addon) p.set('addon', addon);
  if (section) p.set('section', section);
  if (find) p.set('find', find);
  const q = p.toString();
  return 'wiki.html' + (q ? '?' + q : '');
};

/* ───────── icons ───────── */
const IC = {
  info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  drop: '<path d="M12 2.7S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.3-7-12.3z"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  hammer: '<path d="M14 7l3 3M3 21l9-9M15 4l5 5-3 3-5-5z"/>',
  flask: '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-11V3"/>',
  dna: '<path d="M4 4c8 4 8 12 16 16M20 4C12 8 12 16 4 20M7 7h10M7 17h10"/>',
  paw: '<circle cx="6" cy="10" r="2"/><circle cx="10" cy="5.5" r="2"/><circle cx="14" cy="5.5" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-5 3-5 5s2 3 5 3 5-1 5-3-2-5-5-5z"/>',
  skull: '<circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M8 20v2h8v-2M12.5 17l-.5-1-.5 1M16 20a2 2 0 0 0 2-2v-2.1A8 8 0 1 0 6 15.9V18a2 2 0 0 0 2 2z"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
};
const icon = (k, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || IC.info}</svg>`;
const chev = '<svg class="wk-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

/* ───────── hub ───────── */
function renderHub() {
  $('#wkCards').innerHTML = ADDONS.map(a => `
    <a class="wk-card" href="${wikiUrl(a.id)}" style="--accent:${esc(a.accent || '#5B6CF6')}">
      <div class="wk-card-img"><img src="${esc(imgUrl(a.thumb))}" ${IMG_FALLBACK} alt="" loading="lazy"></div>
      <div class="wk-card-body">
        <span class="wk-badge">${esc(a.kind || 'Addon')}</span>
        <h3>${esc(a.name)}</h3>
        <p>${esc(a.tagline || '')}</p>
        <span class="wk-open">${a.lite ? 'Open wiki' : 'Open full wiki'} →</span>
      </div>
    </a>`).join('');
}

/* ───────── section renderers ───────── */
function renderCatalog(a) {
  const groups = a.groups || {};
  return `
    <div class="wk-tools">
      <div class="wk-filters" id="catFilters">
        <button class="wk-pill active" data-g="all" type="button">All <span>${a.mobs.length}</span></button>
        ${Object.keys(groups).map(g => `<button class="wk-pill" data-g="${g}" type="button">${esc(groups[g])} <span>${a.mobs.filter(m => m.group === g).length}</span></button>`).join('')}
      </div>
      <input id="catText" class="wk-mini-search" type="search" placeholder="Filter trophies…" aria-label="Filter trophies">
    </div>
    <div class="wk-mobs" id="catGrid">
      ${a.mobs.map(m => `
        <div class="wk-mob" data-g="${m.group}" data-n="${esc(m.name.toLowerCase())}" data-id="${m.id}">
          <img class="px" src="${IMG}wiki/${a.id}/trophies/${m.id}.png" alt="${esc(m.name)} trophy" loading="lazy" width="56" height="56">
          <strong>${esc(m.name)}</strong>
          <span class="wk-tag g-${m.group}">${esc(groups[m.group] || m.group)}</span>
          <code>${m.id}_trophy</code>
        </div>`).join('')}
    </div>
    <p class="wk-empty" id="catEmpty" hidden>No trophies match that filter.</p>`;
}
function wireCatalog() {
  const grid = $('#catGrid'); if (!grid) return;
  let g = 'all', q = '';
  const apply = () => {
    let n = 0;
    grid.querySelectorAll('.wk-mob').forEach(el => {
      const ok = (g === 'all' || el.dataset.g === g) && (!q || el.dataset.n.includes(q));
      el.hidden = !ok; if (ok) n++;
    });
    $('#catEmpty').hidden = n > 0;
  };
  $('#catFilters').addEventListener('click', e => {
    const b = e.target.closest('.wk-pill'); if (!b) return;
    g = b.dataset.g;
    $('#catFilters').querySelectorAll('.wk-pill').forEach(x => x.classList.toggle('active', x === b));
    apply();
  });
  $('#catText').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); apply(); });
}
function renderRecipes(a) {
  return `<p>Place the <strong>DNA sample</strong> and <strong>catalyst</strong> in the Gene Bench. If the roll fails you get a Failed Syringe instead.</p>
    <div class="wk-rcp">${a.recipes.map(r => `
      <div class="wk-rcp-row" data-mob="${esc(r.mob.toLowerCase())}">
        <span class="wk-chip">${esc(r.a)}</span><span class="wk-plus">+</span><span class="wk-chip">${esc(r.b)}</span>
        <span class="wk-arrow">→</span><span class="wk-chip wk-chip-out">Modified ${esc(r.mob)} DNA</span>
        <span class="wk-fail" title="Chance the splice fails">${r.fail}% fail</span>
      </div>`).join('')}</div>`;
}
function renderCreatures(a) {
  const bar = (v, max) => `<span class="wk-bar"><i style="width:${Math.min(100, v / max * 100)}%"></i></span>`;
  return `<div class="wk-cre">${a.creatures.map(c => `
    <article class="wk-cre-card" data-mob="${esc(c.name.toLowerCase())}">
      <h4>${esc(c.name)}</h4>
      <p class="wk-cre-note">${esc(c.note)}</p>
      <dl>
        <dt>Health</dt><dd>${c.hp} ${bar(c.hp, 200)}</dd>
        <dt>Damage</dt><dd>${c.dmg == null ? '—' : esc(c.dmg)}</dd>
        <dt>Speed</dt><dd>${c.spd} ${bar(c.spd, 0.5)}</dd>
        <dt>Tame</dt><dd>${esc(c.tame)}</dd>
      </dl>
    </article>`).join('')}</div>`;
}
function renderTaming(a) {
  return `<p>Hand-feed the creature its taming item until hearts appear; each attempt has the chance shown. Tamed creatures follow you and can be healed with food.</p>
    <div class="w-table-wrap"><table class="w-table"><thead><tr><th>Creature</th><th>Taming item</th><th>Chance</th><th>Heals with</th></tr></thead><tbody>
    ${a.taming.map(t => `<tr data-mob="${esc(t.mob.toLowerCase())}"><td>${esc(t.mob)}</td><td>${esc(t.item)}</td><td>${esc(t.chance)}</td><td>${esc(t.feed)}</td></tr>`).join('')}
    </tbody></table></div>
    <p>The Velociraptor and Dorudon need a <strong>saddle</strong> before they can be ridden. Dire Wolf and Smilodon can be ridden once tamed.</p>`;
}
function renderFaq(s) {
  return `<div class="wk-faq">${s.faq.map(([q, ans]) => `<details><summary>${q}</summary><div>${ans}</div></details>`).join('')}</div>`;
}
function sectionBody(a, s) {
  switch (s.type) {
    case 'catalog': return fill(s.body) + renderCatalog(a);
    case 'recipes': return renderRecipes(a);
    case 'creatures': return fill(s.body) + renderCreatures(a);
    case 'taming': return renderTaming(a);
    case 'faq': return renderFaq(s);
    default: return fill(s.body);
  }
}

/* ───────── addon page ───────── */
function linkBtn(url, cls, label) {
  return /^https?:\/\//i.test(url || '')
    ? `<a class="wk-link ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>` : '';
}
function renderAddon(a) {
  const el = $('#wkAddon');
  el.innerHTML = `
    <nav class="wk-crumb" aria-label="Breadcrumb"><a href="${wikiUrl()}">Wiki</a><span>›</span><span>${esc(a.name)}</span></nav>
    <div class="wk-head" style="--accent:${esc(a.accent || '#5B6CF6')}">
      <img class="wk-head-img" src="${esc(imgUrl(a.thumb))}" ${IMG_FALLBACK} alt="">
      <div class="wk-head-txt">
        <div class="wk-badges"><span class="wk-badge">${esc(a.kind || 'Addon')}</span>
          ${a.version ? `<span class="wk-badge ghost">v${esc(a.version)}</span>` : ''}
          ${a.mc ? `<span class="wk-badge ghost">Minecraft ${esc(a.mc)}</span>` : ''}</div>
        <h2>${esc(a.name)}</h2>
        <p>${esc(a.tagline || '')}</p>
        <div class="wk-links">${linkBtn(a.cf, 'cf', 'CurseForge')}${linkBtn(a.mcpdl, 'mc', 'MCPEDL')}</div>
      </div>
    </div>
    <div class="wk-layout">
      <aside class="wk-toc" aria-label="On this page">
        <div class="wk-toc-title">On this page</div>
        ${a.sections.map(s => `<a href="#${s.id}" data-s="${s.id}">${icon(s.icon, 14)}<span>${s.title}</span></a>`).join('')}
      </aside>
      <div class="wk-secs">
        <div class="wk-bulk">
          <button type="button" id="expAll">Expand all</button><button type="button" id="colAll">Collapse all</button>
        </div>
        ${a.sections.map(s => `
          <section class="wk-sec open" id="${s.id}">
            <button class="wk-sec-hdr" type="button" aria-expanded="true" aria-controls="${s.id}-b">
              <span class="wk-sec-ic">${icon(s.icon, 16)}</span><span class="wk-sec-t">${s.title}</span>${chev}
            </button>
            <div class="wk-sec-body" id="${s.id}-b"><div class="wk-sec-in"><div class="wk-prose">${sectionBody(a, s)}</div></div></div>
          </section>`).join('')}
      </div>
    </div>`;

  const setOpen = (sec, open) => {
    sec.classList.toggle('open', open);
    sec.querySelector('.wk-sec-hdr').setAttribute('aria-expanded', String(open));
  };
  el.querySelectorAll('.wk-sec-hdr').forEach(b => b.addEventListener('click', () => {
    const sec = b.parentElement; setOpen(sec, !sec.classList.contains('open'));
  }));
  $('#expAll').onclick = () => el.querySelectorAll('.wk-sec').forEach(s => setOpen(s, true));
  $('#colAll').onclick = () => el.querySelectorAll('.wk-sec').forEach(s => setOpen(s, false));
  el.querySelectorAll('.wk-toc a').forEach(l => l.addEventListener('click', e => {
    e.preventDefault(); goSection(l.dataset.s);
  }));
  wireCatalog();
}
function goSection(id, find) {
  const sec = document.getElementById(id); if (!sec) return;
  sec.classList.add('open'); sec.querySelector('.wk-sec-hdr').setAttribute('aria-expanded', 'true');
  document.querySelectorAll('.wk-toc a').forEach(l => l.classList.toggle('active', l.dataset.s === id));
  history.replaceState(null, '', location.search + '#' + id);
  setTimeout(() => {
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    sec.classList.add('flash'); setTimeout(() => sec.classList.remove('flash'), 1800);
    if (find) highlight(sec, find);
  }, 60);
}
function highlight(sec, find) {
  const f = find.toLowerCase();
  const input = $('#catText');
  if (input && sec.id === 'catalog') { input.value = find; input.dispatchEvent(new Event('input')); }
  sec.querySelectorAll('[data-mob],[data-n]').forEach(n => {
    const key = (n.dataset.mob || n.dataset.n || '');
    n.classList.toggle('hit', key.includes(f));
  });
}

/* ───────── search ───────── */
const INDEX = [];
function buildIndex() {
  ADDONS.forEach(a => {
    INDEX.push({ a: a.id, s: null, title: a.name, sub: 'Addon', text: strip(a.tagline) + ' ' + (a.tags || []).join(' ') });
    a.sections.forEach(s => {
      let text = strip(s.body) + ' ' + (s.keywords || '');
      if (s.faq) text += ' ' + s.faq.map(f => strip(f[0] + ' ' + f[1])).join(' ');
      INDEX.push({ a: a.id, s: s.id, title: strip(s.title), sub: a.name, text });
    });
    (a.mobs || []).forEach(m => INDEX.push({ a: a.id, s: 'catalog', find: m.name, title: m.name + ' Trophy', sub: a.name + ' · ' + (a.groups[m.group] || m.group) + ' trophy', text: m.id.replace(/_/g, ' ') + ' slab trophy mob' }));
    (a.recipes || []).forEach(r => INDEX.push({ a: a.id, s: 'revival', find: r.mob, title: r.mob + ' revival recipe', sub: a.name + ' · ' + r.a + ' + ' + r.b, text: `${r.a} ${r.b} ${r.fail}% fail dna splice` }));
    (a.creatures || []).forEach(c => INDEX.push({ a: a.id, s: 'creatures', find: c.name, title: c.name, sub: a.name + ' · creature', text: `${c.note} ${c.tame} health ${c.hp}` }));
    (a.taming || []).forEach(t => INDEX.push({ a: a.id, s: 'taming', find: t.mob, title: 'Taming the ' + t.mob, sub: a.name, text: `${t.item} ${t.feed} tame` }));
  });
}
function search(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return INDEX.map(e => {
    const t = e.title.toLowerCase(), body = (e.sub + ' ' + e.text).toLowerCase();
    let score = 0;
    for (const w of terms) {
      if (t.startsWith(w)) score += 6; else if (t.includes(w)) score += 4; else if (body.includes(w)) score += 1; else return null;
    }
    return { e, score };
  }).filter(Boolean).sort((x, y) => y.score - x.score).slice(0, 10).map(x => x.e);
}
function snippet(e, q) {
  const w = q.toLowerCase().split(/\s+/)[0];
  const i = e.text.toLowerCase().indexOf(w);
  if (i < 0) return '';
  const from = Math.max(0, i - 30);
  return (from ? '…' : '') + e.text.slice(from, from + 90).trim() + '…';
}
function wireSearch() {
  const input = $('#wkSearch'), box = $('#wkResults'), clear = $('#wkClear');
  let cur = -1;
  const close = () => { box.hidden = true; cur = -1; };
  const draw = () => {
    const q = input.value.trim();
    clear.hidden = !q;
    if (!q) return close();
    const res = search(q);
    box.hidden = false;
    box.innerHTML = res.length ? res.map(e => `
      <a class="wk-res" role="option" href="${wikiUrl(e.a, e.s, e.find)}">
        <strong>${esc(e.title)}</strong><em>${esc(e.sub)}</em>
        <span>${esc(e.find ? '' : snippet(e, q))}</span>
      </a>`).join('') : `<div class="wk-res none">No results for “${esc(q)}”. Try a mob, item or recipe name.</div>`;
  };
  input.addEventListener('input', draw);
  input.addEventListener('focus', draw);
  clear.addEventListener('click', () => { input.value = ''; draw(); input.focus(); });
  document.addEventListener('click', e => { if (!e.target.closest('.wk-search')) close(); });
  input.addEventListener('keydown', e => {
    const items = [...box.querySelectorAll('a.wk-res')];
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % (items.length || 1);
      items.forEach((n, i) => n.classList.toggle('sel', i === cur));
    } else if (e.key === 'Enter') {
      const t = items[cur >= 0 ? cur : 0]; if (t) location.href = t.href;
    }
  });
}

/* ───────── init ───────── */
document.addEventListener('DOMContentLoaded', () => {
  const dc = $('#wkDiscord');
  if (dc) dc.href = (window.WIKI && window.WIKI.discord) || '#';

  buildIndex(); wireSearch();

  const id = params.get('addon');
  const a = id && byId(id);
  if (a) {
    $('#wkHub').hidden = true; $('#wkHero').classList.add('compact');
    $('#wkAddon').hidden = false;
    document.title = a.name + ' Wiki — ASTRAL Studio';
    renderAddon(a);
    const sec = params.get('section') || location.hash.slice(1);
    if (sec) goSection(sec, params.get('find'));
  } else {
    renderHub();
  }
});
