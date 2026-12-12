'use strict';
/**
 * extension.js — draws pages/extension.html from js/UC.js and js/GC.js.
 * To add or change addons, edit those two files, not this one.
 * Open a category directly with extension.html?cat=genshin-x-craft
 */
(function () {
  const CATS = [window.ASTRAL_UC, window.ASTRAL_GC].filter(Boolean);

  /* Banner for the "All" chip */
  const ALL_BANNER = {
    title: 'All Extensions',
    video: 'images/videos/all.webm',       // optional: add your own
    fallbackVideo: 'images/hero.webm',
    poster: '',
  };

  const $ = (id) => document.getElementById(id);
  const wanted = new URLSearchParams(location.search).get('cat');
  const state = {
    cat: CATS.some((c) => c.id === wanted) ? wanted : 'all',
    sort: 'recommended',
    query: '',
  };

  /* ── helpers ── */
  const safeUrl = (u) => (/^https?:\/\//i.test(String(u || '')) ? String(u) : '');
  const asset = (p) => (!p ? '' : /^https?:\/\//i.test(p) ? p : window.ROOT + p);
  const count = (n) => (n == null ? '' : window.formatDL(n).replace('.0K', 'K'));

  /* Every link an addon has, in order of preference */
  function linksOf(a) {
    const out = [];
    if (safeUrl(a.cfUrl)) out.push({ label: 'CurseForge', url: a.cfUrl });
    if (safeUrl(a.mcpdlUrl)) out.push({ label: 'MCPEDL', url: a.mcpdlUrl });
    (a.links || []).forEach((l) => {
      if (!safeUrl(l.url)) return;
      const type = (window.LINK_TYPES || {})[l.type] || {};
      out.push({ label: l.label || type.label || 'Link', url: l.url });
    });
    return out;
  }

  const anchor = (url, cls, inner, extra = '') =>
    `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" ${extra}>${inner}</a>`;

  /* Picture with a blurred copy behind it, so square logos are not cut off */
  function media(a, url, badge) {
    const src = esc(imgUrl(a.thumb));
    const inner =
      `<img class="xt-media-bg" src="${src}" alt="" loading="lazy" ${IMG_FALLBACK}>` +
      `<img class="xt-media-img" src="${src}" alt="${esc(a.title)}" loading="lazy" ${IMG_FALLBACK}>` +
      (badge ? `<span class="xt-badge">${esc(badge)}</span>` : '');
    return url
      ? anchor(url, 'xt-media', inner, 'tabindex="-1" aria-hidden="true"')
      : `<div class="xt-media">${inner}</div>`;
  }

  function stats(a) {
    return `<div class="xt-stats">` +
      (a.downloads != null ? `<span title="Downloads">⬇️ ${esc(count(a.downloads))}</span>` : '') +
      (a.likes != null ? `<span title="Likes">🌟 ${esc(count(a.likes))}</span>` : '') +
      `</div>`;
  }

  function buttons(a, mainText) {
    const [first, ...rest] = linksOf(a);
    if (!first) return `<span class="xt-view disabled">Link coming soon</span>`;
    return anchor(first.url, 'xt-view', esc(mainText), `aria-label="${esc(mainText + ': ' + a.title)}"`) +
      (rest.length
        ? `<div class="xt-more">${rest.map((l) => anchor(l.url, 'xt-alt', esc(l.label))).join('')}</div>`
        : '');
  }

  const byLine = (a) =>
    a.by || a.community
      ? `<span class="xt-by">${a.community ? 'Community' : ''}${a.community && a.by ? ' · ' : ''}${a.by ? 'by ' + esc(a.by) : ''}</span>`
      : '';

  /* ── cards ── */
  function rootCard(cat) {
    const a = cat.root;
    const first = linksOf(a)[0];
    return `<article class="xt-root">
      ${media(a, first && first.url, 'Main addon')}
      <div class="xt-root-info">
        <span class="xt-root-cat">${esc(cat.label)}</span>
        <h2>${esc(a.title)}</h2>
        <p>${esc(a.desc)}</p>
        ${byLine(a)}
        ${stats(a)}
        ${buttons(a, 'Get main addon')}
      </div>
    </article>`;
  }

  function extCard(a) {
    const first = linksOf(a)[0];
    return `<article class="xt-card">
      ${media(a, first && first.url, state.cat === 'all' ? a.catLabel : '')}
      <div class="xt-body">
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
        ${byLine(a)}
        ${stats(a)}
        ${buttons(a, 'View Extension')}
      </div>
    </article>`;
  }

  /* ── lists ── */
  const shownCats = () => (state.cat === 'all' ? CATS : CATS.filter((c) => c.id === state.cat));
  const matches = (a) =>
    !state.query || `${a.title} ${a.desc} ${a.by || ''}`.toLowerCase().includes(state.query);

  const SORTS = {
    downloads: (a, b) => (b.downloads || 0) - (a.downloads || 0),
    likes: (a, b) => (b.likes || 0) - (a.likes || 0),
    az: (a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }),
  };

  function renderGrid() {
    const cats = shownCats();
    const roots = cats.filter((c) => c.root && matches(c.root));
    $('xtRoots').className = 'xt-roots' + (roots.length > 1 ? ' two' : '');
    $('xtRoots').innerHTML = roots.map(rootCard).join('');

    const list = cats
      .flatMap((c) => c.extensions.map((a) => Object.assign({ catLabel: c.label }, a)))
      .filter(matches);
    if (SORTS[state.sort]) list.sort(SORTS[state.sort]);

    $('xtGrid').innerHTML = list.length
      ? list.map(extCard).join('')
      : `<p class="xt-empty">${state.query ? 'No extensions match your search.' : 'No extensions here yet — check back soon.'}</p>`;
    $('xtCount').innerHTML = `<b>${list.length}</b> extension${list.length === 1 ? '' : 's'}`;
  }

  function renderChips() {
    const chips = [{ id: 'all', label: 'All', n: CATS.reduce((s, c) => s + c.extensions.length, 0) }]
      .concat(CATS.map((c) => ({ id: c.id, label: c.label, n: c.extensions.length })));
    $('xtChips').innerHTML = chips.map((c) =>
      `<button type="button" class="xt-chip${c.id === state.cat ? ' active' : ''}" aria-pressed="${c.id === state.cat}" data-cat="${esc(c.id)}">
        ${esc(c.label)}<span>${c.n}</span></button>`).join('');
  }

  function renderSort() {
    $('xtSort').querySelectorAll('button').forEach((b) => {
      const on = b.dataset.sort === state.sort;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  /* ── banner video: own video → fallback video → still picture ── */
  const video = $('bannerVideo');
  const toggle = $('bannerToggle');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let queue = [];
  let posterPosition = '';

  function nextVideo() {
    const src = queue.shift();
    if (!src) {
      video.removeAttribute('src');
      video.style.objectPosition = posterPosition;
      video.load();                 // shows the poster, if there is one
      toggle.hidden = true;
      return;
    }
    toggle.hidden = false;
    video.style.objectPosition = '';
    video.src = src;
    if (!reduceMotion) video.play().catch(() => {});
  }

  function renderBanner() {
    const cat = CATS.find((c) => c.id === state.cat);
    const b = cat ? cat.banner : ALL_BANNER;
    $('bannerTitle').textContent = b.title;
    video.autoplay = !reduceMotion;
    if (b.poster) video.poster = asset(b.poster);
    else video.removeAttribute('poster');
    posterPosition = b.posterPosition || '';
    queue = [b.video, b.fallbackVideo].filter(Boolean).map(asset);
    nextVideo();
  }

  const toggleUI = () => {
    toggle.textContent = video.paused ? '▶' : '❚❚';
    toggle.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
  };
  video.addEventListener('error', () => { if (video.getAttribute('src')) nextVideo(); });
  video.addEventListener('play', toggleUI);
  video.addEventListener('pause', toggleUI);
  toggle.addEventListener('click', () => (video.paused ? video.play().catch(() => {}) : video.pause()));

  /* ── live CurseForge numbers (only ever raises the saved number) ── */
  async function refreshDownloads() {
    const items = CATS.flatMap((c) => [c.root, ...c.extensions]);
    let changed = false;
    await Promise.all(items.map(async (a) => {
      const n = await fetchCFDownloads(a.cfUrl);
      if (n != null && n > (a.downloads || 0)) { a.downloads = n; changed = true; }
    }));
    if (changed) renderGrid();
  }

  /* ── events ── */
  $('xtChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b || b.dataset.cat === state.cat) return;
    state.cat = b.dataset.cat;
    const url = new URL(location.href);
    if (state.cat === 'all') url.searchParams.delete('cat');
    else url.searchParams.set('cat', state.cat);
    history.replaceState(null, '', url);
    renderChips(); renderBanner(); renderGrid();
  });
  $('xtSort').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sort]');
    if (!b) return;
    state.sort = b.dataset.sort;
    renderSort(); renderGrid();
  });
  $('xtSearch').addEventListener('input', (e) => {
    state.query = e.target.value.trim().toLowerCase();
    renderGrid();
  });

  renderChips(); renderSort(); renderBanner(); renderGrid();
  refreshDownloads();
})();
