/**
 * addons.ts — ASTRAL Studio flip-card renderer
 * Source TypeScript; compiled to js/addons.js
 *
 * Changes vs original JS:
 *  - Official CurseForge SVG logo (from curseforge.com brand assets)
 *  - Card front has a taller footer bar showing the addon name + flip hint
 *  - Full TypeScript types throughout
 */
/* ── Platform SVG logos ── */
/** Official CurseForge brand icon */
const CF_LOGO = `<svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor" aria-label="CurseForge" xmlns="http://www.w3.org/2000/svg">` +
    `<path d="M18.326 9.2145S23.2261 8.4418 24 6.1882h-7.5066V4.4H0l2.0318 2.3576V9.173s5.1267-.2665 7.1098 1.2372c2.7146 2.516-3.053 5.917-3.053 5.917L5.0995 19.6c1.5465-1.4726 4.494-3.3775 9.8983-3.2857-2.0565.65-4.1245 1.6651-5.7344 3.2857h10.9248l-1.0288-3.2726s-7.918-4.6688-.8336-7.1127z"/>` +
    `</svg>`;
const MCPDL_LOGO = `<svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-label="MCPEDL">` +
    `<rect width="44" height="44" rx="9" fill="currentColor" opacity=".15"/>` +
    `<rect x="8"  y="10" width="5" height="24" rx="1" fill="currentColor"/>` +
    `<rect x="13" y="10" width="5" height="10" rx="1" fill="currentColor"/>` +
    `<rect x="17" y="17" width="5" height="5"  rx="1" fill="currentColor"/>` +
    `<rect x="21" y="10" width="5" height="10" rx="1" fill="currentColor"/>` +
    `<rect x="31" y="10" width="5" height="24" rx="1" fill="currentColor"/>` +
    `<rect x="13" y="28" width="13" height="5" rx="1" fill="currentColor"/>` +
    `</svg>`;
window.handleCardClick = (wrap, event) => {
    if (event.target.closest('a'))
        return;
    wrap.classList.toggle('flipped');
};
/* ── Coming Soon card (no flip) ── */
function renderComingSoon() {
    const wrap = document.getElementById('csCard');
    if (!wrap)
        return;
    const a = window.DATA.comingSoon[0];
    if (!a)
        return;
    wrap.innerHTML =
        `<div class="cs-card">` +
            `<div class="cs-thumb">` +
            `<img src="${window.IMG}${window.esc(a.thumb)}" alt="${window.esc(a.title)}">` +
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
/* ── Link buttons on the back of a card ── */

/** Only real web links (and mailto:) are allowed; anything else is dropped. */
function safeUrl(u) {
    const s = String(u || '').trim();
    return /^(https?:\/\/|mailto:)/i.test(s) ? s : '';
}
/** Accepts #rgb / #rrggbb / #rrggbbaa only, so a typo can never break the page's styles. */
function safeColor(c) {
    const s = String(c || '').trim();
    return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s) ? s : '';
}
/** "images/icons/x.png" (from the site root) -> usable URL; https:// and data: links pass through. */
function assetUrl(path) {
    const p = String(path || '').trim();
    if (!p)
        return '';
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(p))
        return p;
    return window.ROOT + p.replace(/^(?:\.{0,2}\/)+/, '');
}
/** A custom icon is either "<svg …>" markup or an image path / URL. */
function customIconHTML(icon, label) {
    if (/^\s*<svg[\s>]/i.test(icon))
        return icon;
    // The letter sits underneath the image: if the image file is missing the letter stays visible.
    const letter = window.esc(String(label || '?').trim().charAt(0).toUpperCase() || '?');
    return `<span class="back-square-letter" aria-hidden="true">${letter}</span>` +
        `<img src="${window.esc(assetUrl(icon))}" alt="" loading="lazy" onerror="this.remove()">`;
}

/** The two big buttons (CurseForge / MCPEDL). */
function mainLinkHTML(url, cls, logo, name) {
    const href = safeUrl(url);
    if (!href)
        return '';
    return `<a href="${window.esc(href)}" target="_blank" rel="noopener noreferrer"
            class="back-link ${cls}" onclick="event.stopPropagation()">
           <div class="back-platform-icon">${logo}</div>
           <span class="back-platform-name">${name}</span>
         </a>`;
}

/** One extra square button, from an entry of an addon's  links: [ … ]  list in data.js. */
function extraLinkHTML(link) {
    if (!link)
        return '';
    const href = safeUrl(link.url);
    if (!href)
        return '';
    const type = (window.LINK_TYPES || {})[String(link.type || '').toLowerCase()] || {};
    const label = String(link.label || type.label || 'Link');
    const color = safeColor(link.color) || type.color || '#8B9BFF';
    const icon = link.icon
        ? customIconHTML(link.icon, label)
        : (type.icon || (window.LINK_TYPES && window.LINK_TYPES.website ? window.LINK_TYPES.website.icon : ''));
    return `<a class="back-square" href="${window.esc(href)}" target="_blank" rel="noopener noreferrer"
            title="${window.esc(label)}" aria-label="${window.esc(label)}"
            style="--link-color:${color}" onclick="event.stopPropagation()">${icon}</a>`;
}

/* ── Flip card (Dorios + Standalone) ── */
function addonCard(a, tagLabel, tagClass) {
    const main = mainLinkHTML(a.cfUrl, 'back-cf', CF_LOGO, 'CurseForge') +
        mainLinkHTML(a.mcpdlUrl, 'back-mcpdl', MCPDL_LOGO, 'MCPEDL');
    const extraList = (Array.isArray(a.links) ? a.links : []).map(extraLinkHTML).filter(Boolean);
    const extras = extraList.join('');
    // The back of the card adapts to how many extra buttons there are:
    //   1-4 extras -> one row, the two big buttons get more compact
    //   5+  extras -> two rows, the header is tightened as well (about 8 buttons fit)
    const backClass = extraList.length ? (extraList.length > 4 ? ' has-extra dense' : ' has-extra') : '';
    const backLinks = (main ? `<div class="back-main">${main}</div>` : '') +
        (extras ? `<div class="back-extra">${extras}</div>` : '');
    return `
    <div class="card-flip-wrap" onclick="handleCardClick(this, event)">
      <div class="card-inner">

        <!-- FRONT -->
        <div class="card-front">
          <div class="card-thumb">
            <img src="${window.IMG}${window.esc(a.thumb)}" alt="${window.esc(a.title)}">
            <div class="card-thumb-scan"></div>
            <span class="card-tag ${tagClass}">${tagLabel}</span>
          </div>
          <div class="card-body">
            <p class="card-desc">${window.esc(a.desc)}</p>
          </div>
          <div class="card-footer">
            <div class="card-footer-row">
              <img class="card-footer-logo" src="${window.IMG}${window.esc(a.thumb)}" alt="${window.esc(a.title)}">
              <span class="card-footer-name">${window.esc(a.title)}</span>
            </div>
            <div class="card-flip-hint">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 3h6v6M14 10l6.1-6.1M9 21H3v-6M10 14l-6.1 6.1"/>
              </svg>
              Tap to get addon
            </div>
          </div>
        </div>

        <!-- BACK -->
        <div class="card-back${backClass}">
          <div class="card-back-noise"></div>
          <div class="card-back-header">
            <img class="card-back-logo" src="${window.IMG}${window.esc(a.thumb)}" alt="${window.esc(a.title)}">
            <span class="card-tag ${tagClass}">${tagLabel}</span>
            <h3>${window.esc(a.title)}</h3>
            ${a.shortNote ? `<p class="card-back-note">${window.esc(a.shortNote)}</p>` : ''}
          </div>
          <div class="card-back-links">${backLinks}</div>
          <div class="card-back-hint">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Tap card to go back
          </div>
        </div>

      </div>
    </div>`;
}
/* ── Strip renderers ── */
function renderStrip(id, items, tagLabel, tagClass) {
    const el = document.getElementById(id);
    if (el)
        el.innerHTML = items.map(a => addonCard(a, tagLabel, tagClass)).join('');
}
/* ── Scroll arrows ── */
function wireScrollBtns() {
    document.querySelectorAll('.strip-wrap').forEach(wrap => {
        const row = wrap.querySelector('.strip-row');
        if (!row)
            return;
        wrap.querySelector('.scroll-btn.left')
            ?.addEventListener('click', () => row.scrollBy({ left: -310, behavior: 'smooth' }));
        wrap.querySelector('.scroll-btn.right')
            ?.addEventListener('click', () => row.scrollBy({ left: 310, behavior: 'smooth' }));
    });
}
/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
    renderComingSoon();
    renderStrip('rowDorios', window.DATA.dorios, 'Dorios', 'tag-dorios');
    renderStrip('rowStandalone', window.DATA.standalone, 'Standalone', 'tag-standalone');
    wireScrollBtns();
});
/* ── Hero background video toggle ── */
(function () {
  const video = document.getElementById('heroVideo');
  const btn   = document.getElementById('heroVideoToggle');
  if (!video || !btn) return;

  const setPausedUI = (paused) => {
    btn.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-pressed', String(paused));
    btn.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
  };

  btn.addEventListener('click', () => {
    if (video.paused) {
      video.play().catch(() => {});   // ignore autoplay rejections
      setPausedUI(false);
    } else {
      video.pause();
      setPausedUI(true);
    }
  });

  // Sync UI if the browser pauses the video on its own
  video.addEventListener('pause', () => setPausedUI(true));
  video.addEventListener('play',  () => setPausedUI(false));

  // Respect reduced-motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.pause();
    setPausedUI(true);
  }
})();