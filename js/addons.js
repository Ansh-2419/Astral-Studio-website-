'use strict';
/**
 * addons.js — Home page: Coming Soon card, sortable project grid, hero video button.
 * The cards themselves are drawn by js/cards.js.
 */
(function () {
  let sort = 'downloads';

  /* ── Coming Soon card (no flip) ── */
  function renderComingSoon() {
    const wrap = document.getElementById('csCard');
    if (!wrap) return;
    const a = window.DATA.comingSoon[0];
    if (!a) return;
    wrap.innerHTML =
      `<div class="cs-card">` +
        `<div class="cs-thumb">` +
          `<img src="${window.esc(window.imgUrl(a.thumb))}" alt="${window.esc(a.title)}" loading="lazy" ${window.IMG_FALLBACK}>` +
          `<div class="cs-overlay"></div>` +
          `<div class="cs-sparkle s1"></div>` +
          `<div class="cs-sparkle s2"></div>` +
          `<div class="cs-sparkle s3"></div>` +
        `</div>` +
        `<div class="cs-body">` +
          `<span class="cs-badge">Coming Soon</span>` +
          `<h2>${window.esc(a.title)}</h2>` +
          `<p>${window.esc(a.desc)}</p>` +
          `<div class="cs-eta">` +
            `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">` +
            `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>` +
            `</svg>` +
            `ETA: ${window.esc(a.eta ?? 'TBA')}` +
          `</div>` +
        `</div>` +
      `</div>`;
  }

  /* ── Project grid ── */
  function renderGrid() {
    const grid = document.getElementById('projectGrid');
    if (!grid) return;
    const list = teamProjects().sort(PROJECT_SORTS[sort]);
    grid.innerHTML = list.map(addonCard).join('');
    document.getElementById('projectCount').textContent =
      list.length + (list.length === 1 ? ' project' : ' projects');
  }

  function wireSort() {
    const bar = document.getElementById('homeSort');
    bar?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sort]');
      if (!btn) return;
      sort = btn.dataset.sort;
      bar.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderGrid();
    });
  }

  /* ── hero video pause / play button ── */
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
    renderComingSoon();
    renderGrid();
    wireSort();
    wireHeroVideo();
  });
})();
