/**
 * global.ts — ASTRAL Studio shared runtime
 * Source TypeScript; compiled to js/global.js
 */
/* ── Path detection ── */
window.PAGES = location.pathname.includes('/pages/') ? '' : 'pages/';
window.ROOT = location.pathname.includes('/pages/') ? '../' : '';
window.IMG = window.ROOT + 'images/';
/* ── State ── */
window.APP = {
    user: JSON.parse(sessionStorage.getItem('ahUser') ?? 'null'),
};
/* ── Utils ── */
window.esc = (s) => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
window.shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};
/* ── Images: a file in /images/  OR a full https:// link ── */
window.imgUrl = (thumb) => /^(https?:)?\/\//i.test(String(thumb || '')) ? String(thumb) : window.IMG + String(thumb || '');
/* If a 256px CurseForge avatar is missing, fall back to the 64px one. */
window.IMG_FALLBACK = "onerror=\"this.onerror=null;this.src=this.src.replace('/256/256/','/64/64/')\"";
/* ── CurseForge download sync (cfwidget, no key needed) ── */
const CF_CACHE_TTL = 60 * 60 * 1000; // 1 hour
/* Takes the project's CurseForge page URL; works for addons, texture packs and maps. */
window.fetchCFDownloads = async (cfUrl) => {
    const m = /curseforge\.com\/(minecraft-bedrock\/[a-z-]+\/[a-z0-9-]+)/i.exec(cfUrl || '');
    if (!m)
        return null;
    const key = 'cf_dl_' + m[1];
    try {
        const cached = localStorage.getItem(key);
        if (cached) {
            const { ts, count } = JSON.parse(cached);
            if (Date.now() - ts < CF_CACHE_TTL)
                return count;
        }
    }
    catch { /* storage blocked — just fetch */ }
    try {
        const r = await fetch('https://api.cfwidget.com/' + m[1]);
        if (!r.ok)
            return null;
        const d = await r.json();
        const count = d.downloads?.total ?? null;
        if (count != null) {
            try { localStorage.setItem(key, JSON.stringify({ ts: Date.now(), count })); }
            catch { /* ignore */ }
        }
        return count;
    }
    catch {
        return null;
    }
};
window.formatDL = (n) => {
    if (n == null)
        return null;
    if (n >= 1000000)
        return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000)
        return (n / 1000).toFixed(1) + 'K';
    return String(n);
};
/* ── Toast ── */
window.showToast = (msg, icon = '✅') => {
    const t = document.getElementById('toast');
    if (!t)
        return;
    t.querySelector('.toast-icon').textContent = icon;
    t.querySelector('.toast-msg').textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer =
        setTimeout(() => t.classList.remove('show'), 3000);
};
/* ── Auth ── */
window.requireLogin = (action) => {
    if (!window.APP.user) {
        window.openModal?.();
        window.showToast('Sign in to ' + action, '🔐');
        return false;
    }
    return true;
};
/* ── Modal ── */
window.openModal = () => document.getElementById('loginModal')?.classList.add('open');
window.closeModal = () => document.getElementById('loginModal')?.classList.remove('open');
window.simulateGoogleLogin = () => {
    const names = ['Alex Dev', 'Jordan B.', 'Mika S.', 'Riley C.'];
    const name = names[Math.floor(Math.random() * names.length)];
    const inits = name.split(' ').map(w => w[0]).join('');
    const colors = ['#5B6CF6', '#8B5CF6', '#06B6D4', '#10B981'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">` +
        `<rect width="40" height="40" rx="20" fill="${color}"/>` +
        `<text x="20" y="27" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="white">${inits}</text>` +
        `</svg>`;
    window.APP.user = {
        name,
        initials: inits,
        color,
        email: name.toLowerCase().replace(/\W/g, '') + '@example.com',
        avatar: 'data:image/svg+xml,' + encodeURIComponent(svg),
    };
    sessionStorage.setItem('ahUser', JSON.stringify(window.APP.user));
    window.closeModal();
    window.renderNavActions();
    window.showToast('Signed in as ' + name.split(' ')[0], '👋');
};
window.logout = () => {
    window.APP.user = null;
    sessionStorage.removeItem('ahUser');
    window.renderNavActions();
    window.showToast('Signed out', '👋');
};
/* ── Navbar ── */
window.renderNavActions = () => {
    const el = document.getElementById('navActions');
    if (!el)
        return;
    if (window.APP.user) {
        el.innerHTML =
            `<div class="user-pill" onclick="logout()">` +
                `<img src="${window.esc(window.APP.user.avatar)}" alt="${window.esc(window.APP.user.name)}">` +
                `<span>${window.esc(window.APP.user.name.split(' ')[0])}</span>` +
                `</div>` +
                `<a href="${window.ROOT}${window.PAGES}studio.html" class="btn-primary">` +
                `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">` +
                `<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>` +
                `</svg>Upload` +
                `</a>`;
    }
    else {
        el.innerHTML =
            `<button class="btn-login" onclick="openModal()">` +
                `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">` +
                `<circle cx="12" cy="8" r="4"/>` +
                `<path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>` +
                `</svg>Sign In` +
                `</button>`;
    }
};
/* ── Modal backdrop close ── */
document.addEventListener('DOMContentLoaded', () => {
    window.renderNavActions();
    document.getElementById('loginModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'loginModal')
            window.closeModal();
    });
});
