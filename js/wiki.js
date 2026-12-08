'use strict';

function renderWiki(key) {
  const a = DATA.wiki[key];
  if (!a) return;

  document.querySelectorAll('.wiki-nav-item[data-wiki]').forEach(el =>
    el.classList.toggle('active', el.dataset.wiki === key));

  document.getElementById('wikiContent').innerHTML = `
    <div class="wiki-breadcrumb">
      <a href="../index.html">Home</a>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      <span>Wiki</span>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      <span>${esc(a.name)}</span>
    </div>
    <h2>${esc(a.name)}</h2>
    <p class="wiki-version">Version ${esc(a.version)}</p>

    <div class="wiki-link-row">
      <a href="${esc(a.cf)}" target="_blank" class="wiki-link-btn wl-cf" rel="noopener">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
        CurseForge
      </a>
      <a href="${esc(a.mcpdl)}" target="_blank" class="wiki-link-btn wl-mc" rel="noopener">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/></svg>
        MCPEDL
      </a>
      <a href="${esc(a.git)}" target="_blank" class="wiki-link-btn wl-git" rel="noopener">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.387.6.113.793-.26.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.744.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.605-2.665-.3-5.467-1.334-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23A11.51 11.51 0 0 1 12 5.803c1.02.005 2.047.137 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.479 5.92.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z"/></svg>
        GitHub
      </a>
    </div>

    <div class="wiki-section">
      <div class="wiki-section-hdr">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        Overview
      </div>
      <div class="wiki-section-body"><p>${esc(a.desc)}</p></div>
    </div>

    <div class="wiki-section">
      <div class="wiki-section-hdr">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        Features
      </div>
      <div class="wiki-section-body">
        <div class="wiki-feat-grid">
          ${a.features.map(f => `
            <div class="wiki-feat-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              ${esc(f)}
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div class="wiki-section">
      <div class="wiki-section-hdr">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Installation
      </div>
      <div class="wiki-section-body"><p>${esc(a.install)}</p></div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => renderWiki('dorios'));
