/* theme.js: Evenly's own look and motion ("fair split").
   - draws an animated scene in the top section of the page
   - gathers the small language and dark-mode buttons into one quiet settings menu,
     so the top bar stays calm and never shifts (the buttons keep working exactly as before)
   Nothing here changes data. Animations stop for reduced motion or "stop animations". */
(() => {
  'use strict';
  const CFG = {"hero": "#hero", "after": ".cta", "head": "header .nav", "calm": "header#top", "move": [{"sel": "#lang", "he": "English", "en": "עברית"}, {"sel": "#theme", "he": "מצב כהה", "en": "Dark mode"}, {"sel": "#snd", "he": "צלילים", "en": "Sound"}], "float": ["🪙", "🧾", "🍕", "💸"]};
  const SCENE = `<svg viewBox="0 0 380 170" xmlns="http://www.w3.org/2000/svg">
  <g class="ev-bill"><path d="M150 14h80v74l-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5z" fill="var(--sk-paper)" stroke="var(--sk-line)" stroke-width="2.5"/>
    <rect x="162" y="28" width="40" height="6" rx="3" fill="var(--sk-ink)" opacity=".5"/><rect x="162" y="42" width="56" height="4" rx="2" fill="var(--sk-line)"/><rect x="162" y="52" width="48" height="4" rx="2" fill="var(--sk-line)"/>
    <text x="218" y="76" text-anchor="end" font-size="13" font-weight="700" fill="var(--ev-coral-d)" style="font-family:var(--ev-mono)">₪120</text></g>
  <g class="ev-coin c1"><circle cx="190" cy="70" r="13" fill="var(--ev-gold)" stroke="var(--ev-gold-d)" stroke-width="2.5"/><text x="190" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ev-gold-d)">₪</text></g>
  <g class="ev-coin c2"><circle cx="190" cy="70" r="13" fill="var(--ev-gold)" stroke="var(--ev-gold-d)" stroke-width="2.5"/><text x="190" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ev-gold-d)">₪</text></g>
  <g class="ev-coin c3"><circle cx="190" cy="70" r="13" fill="var(--ev-gold)" stroke="var(--ev-gold-d)" stroke-width="2.5"/><text x="190" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ev-gold-d)">₪</text></g>
  <g transform="translate(70 140)"><circle r="22" fill="var(--ev-coral)" stroke="#fff" stroke-width="3"/><text y="8" text-anchor="middle" font-size="22">🦊</text></g>
  <g transform="translate(190 140)"><circle r="22" fill="var(--ev-sky)" stroke="#fff" stroke-width="3"/><text y="8" text-anchor="middle" font-size="22">🐼</text></g>
  <g transform="translate(310 140)"><circle r="22" fill="var(--ev-mint)" stroke="#fff" stroke-width="3"/><text y="8" text-anchor="middle" font-size="22">🐸</text></g>
  <g class="ev-each"><rect x="248" y="22" width="106" height="30" rx="15" fill="var(--ev-mint)" stroke="var(--ev-mint-d)" stroke-width="2"/><text x="301" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ev-mint-d)" data-en="₪40 each ✓">₪40 לכל אחד ✓</text></g>
</svg>`;
  const EN = () => (document.documentElement.lang || '').startsWith('en');
  const $ = (s, r = document) => r.querySelector(s);

  function sceneLang(root = document) { root.querySelectorAll('.sk-scene [data-en], .sk-scene[data-x] [data-en]').forEach(x => { x.textContent = EN() ? x.dataset.en : x.dataset.he; }); }
  new MutationObserver(() => sceneLang()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  function scene() {
    const host = $(CFG.hero);
    if (!host || host.querySelector('.sk-scene')) return;
    const s = document.createElement('div');
    s.className = 'sk-scene';
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = SCENE;
    s.querySelectorAll('[data-en]').forEach(x => { x.dataset.he = x.textContent; });
    sceneLang(s);
    const anchor = CFG.after && host.querySelector(CFG.after);
    anchor ? anchor.after(s) : CFG.prepend ? host.prepend(s) : host.appendChild(s);
    host.classList.add('sk-hero');
  }

  /* one settings button instead of a row of small ones */
  function menu() {
    const head = $(CFG.head);
    if (!head || head.querySelector('.sk-cfg')) return;
    const items = CFG.move.map(m => ({ m, el: $(m.sel) })).filter(x => x.el);
    if (!items.length) return;
    const wrap = document.createElement('div');
    wrap.className = 'sk-cfgw';
    wrap.innerHTML = `<button type="button" class="sk-cfg" aria-expanded="false" aria-controls="sk-panel"><span aria-hidden="true">⚙️</span><b class="sk-cfg-t"></b></button><div class="sk-panel" id="sk-panel" role="menu" hidden></div>`;
    const btn = wrap.firstElementChild, panel = wrap.lastElementChild;
    items.forEach(({ m, el }) => {
      const row = document.createElement('div');
      row.className = 'sk-row';
      row.innerHTML = `<span class="sk-l"></span>`;
      row.firstElementChild.dataset.he = m.he; row.firstElementChild.dataset.en = m.en;
      row.appendChild(el);
      panel.appendChild(row);
    });
    (CFG.headAnchor ? $(CFG.headAnchor) : head).appendChild(wrap);
    const label = () => {
      btn.querySelector('.sk-cfg-t').textContent = EN() ? 'Settings' : 'הגדרות';
      btn.setAttribute('aria-label', EN() ? 'Settings' : 'הגדרות');
      panel.querySelectorAll('.sk-l').forEach(l => { l.textContent = EN() ? l.dataset.en : l.dataset.he; });
    };
    label();
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    const close = () => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', e => { e.stopPropagation(); const open = panel.hidden; panel.hidden = !open; btn.setAttribute('aria-expanded', String(open)); });
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
  }

  function bgfx() {
    if (!CFG.float || document.querySelector('.sk-bgfx')) return;
    const f = document.createElement('div');
    f.className = 'sk-bgfx'; f.setAttribute('aria-hidden', 'true');
    f.innerHTML = CFG.float.map(x => `<i>${x}</i>`).join('');
    document.body.prepend(f);
  }

  function run() { if (CFG.calm) document.querySelectorAll(CFG.calm).forEach(e => e.classList.add('sk-calm')); scene(); menu(); bgfx(); }
  function start() {
    run();
    let q = false;
    new MutationObserver(() => { if (!q) { q = true; requestAnimationFrame(() => { q = false; scene(); }); } })
      .observe(document.body, { childList: true, subtree: true });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
