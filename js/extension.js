'use strict';

let activeTab = 0;

const ICONS = {
  quest:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"/><path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/><path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"/><path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"/><path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z"/><path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/><path d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z"/><path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z"/></svg>`,
  action:  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  answers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
};

function renderTabs() {
  const nav = document.getElementById('extTabNav');
  const body = document.getElementById('extTabBody');
  const exts = DATA.extensions.list;
  if (!nav || !body) return;

  nav.innerHTML = exts.map((e, i) => `
    <button class="ext-tab-btn${i === activeTab ? ' active' : ''}" onclick="switchTab(${i})">
      <span class="ext-tab-icon">${ICONS[e.icon] || ''}</span>
      ${esc(e.title)}
      <span class="ext-tab-badge ext-badge-${esc(e.badge.toLowerCase())}">${esc(e.badge)}</span>
    </button>
  `).join('');

  renderTabContent(exts[activeTab]);
}

function switchTab(i) {
  activeTab = i;
  document.querySelectorAll('.ext-tab-btn').forEach((b, idx) =>
    b.classList.toggle('active', idx === i));
  renderTabContent(DATA.extensions.list[i]);
}

function renderTabContent(e) {
  const body = document.getElementById('extTabBody');
  if (!body) return;
  body.innerHTML = `
    <div class="ext-content-header">
      <div class="ext-content-icon">${ICONS[e.icon] || ''}</div>
      <div>
        <h3>${esc(e.title)} <span class="ext-badge-${esc(e.badge.toLowerCase())}">${esc(e.badge)}</span></h3>
        <p class="ext-version">${esc(e.version)}</p>
      </div>
    </div>
    <p class="ext-long-desc">${e.longDesc}</p>

    <div class="ext-section">
      <div class="ext-section-hdr">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 8 12 12 14 14"/></svg>
        Setup
      </div>
      <ol class="ext-setup-list">
        ${e.setup.map(s => `<li>${s}</li>`).join('')}
      </ol>
    </div>

    <div class="ext-section">
      <div class="ext-section-hdr">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
        ${e.commands.length ? 'Commands & Components' : 'Components'}
      </div>
      <div class="ext-cmd-list">
        ${e.commands.map(c => `
          <div class="ext-cmd-row">
            <code>${c.name}</code>
            <span>${c.desc}</span>
          </div>`).join('')}
      </div>
    </div>

    <div class="ext-section">
      <div class="ext-section-hdr">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        FAQ
      </div>
      <div class="ext-faq-list">
        ${e.faq.map(f => `
          <div class="ext-faq-item">
            <div class="ext-faq-q">${esc(f.q)}</div>
            <div class="ext-faq-a">${f.a}</div>
          </div>`).join('')}
      </div>
    </div>
  `;
}

function renderCompleteCard() {
  const c = DATA.extensions.complete;
  const el = document.getElementById('completeCard');
  if (!el) return;
  el.innerHTML = `
    <div class="complete-badge">Complete</div>
    <h3>${esc(c.name)}</h3>
    <p>${esc(c.desc)}</p>
    <div class="complete-features">
      ${DATA.extensions.list.map(e => `
        <span class="complete-feat">
          ${ICONS[e.icon] || ''}
          ${esc(e.title)}
        </span>`).join('')}
    </div>
    <div class="complete-actions">
      <a href="${esc(c.cf)}" target="_blank" class="btn-primary" rel="noopener">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Get Complete
      </a>
      <span class="complete-ver">${esc(c.version)}</span>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderCompleteCard();
  renderTabs();
});
