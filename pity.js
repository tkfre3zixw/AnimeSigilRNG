(function () {
  const limits = { Classic: 40000, Winter: 8000 };
  const shown = {}, target = {};
  const key = () => 'pity_' + (window.Telegram?.WebApp?.initDataUnsafe?.user?.id || 0);
  const load = () => { try { return JSON.parse(localStorage.getItem(key())) || {}; } catch (e) { return {}; } };

  function scan(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.pity === 'number' && o.pity_limit) {
      const s = load(); s[o.pity_limit] = o.pity;
      localStorage.setItem(key(), JSON.stringify(s));
      draw(); return;
    }
    Object.values(o).forEach(scan);
  }

  const orig = window.fetch;
  window.fetch = async function (...args) {
    const r = await orig.apply(this, args);
    r.clone().json().then(scan).catch(() => {});
    return r;
  };

  function tabName(el) {
    const t = (el?.textContent || '').trim();
    if (t.length > 60 || !/\d+\s*\/\s*\d+/.test(t)) return null;
    if (t.includes('Classic') && t.includes('Winter')) return null;
    const m = t.match(/^(Classic|Winter)/);
    return m ? m[1] : null;
  }

  function paint(name) {
    const text = shown[name] === undefined ? '\u2014' : shown[name].toLocaleString('en-US');
    document.querySelectorAll('.pity-badge[data-pack="' + name + '"] b').forEach(b => {
      if (b.textContent !== text) b.textContent = text;
    });
  }

  function animateTo(name, value) {
    if (target[name] === value) return;
    const from = shown[name];
    target[name] = value;
    if (from === undefined) { shown[name] = value; return; }
    const start = performance.now();
    (function step(now) {
      if (target[name] !== value) return;
      const p = Math.max(0, Math.min(1, (now - start) / 500));
      shown[name] = Math.round(from + (value - from) * p);
      paint(name);
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  function draw() {
    const s = load();
    document.querySelectorAll('button, div').forEach(el => {
      const name = tabName(el);
      if (!name || tabName(el.parentElement) === name) return;
      if (name === 'Winter') {
        const price = [...el.querySelectorAll('*')].find(e =>
          !e.closest('.pity-badge') && e.textContent.replace(/[^\d\/A-Za-z]/g, '') === '100');
        if (price && price.style.display !== 'none') price.style.setProperty('display', 'none', 'important');
      }
      if (!el.querySelector('.pity-badge')) {
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        const badge = document.createElement('span');
        badge.className = 'pity-badge';
        badge.dataset.pack = name;
        badge.style.cssText = 'position:absolute;right:10px;bottom:10px;z-index:10;pointer-events:none;' +
          'display:flex;gap:4px;padding:2px 8px;border-radius:999px;background:#17130f;' +
          'border:1px solid rgba(255,211,106,.35);color:#ffd36a;font:700 11px/1.4 monospace';
        badge.innerHTML = '<span>\u2605</span><b style="min-width:6ch;text-align:right"></b>';
        el.appendChild(badge);
      }
      const n = s[limits[name]];
      if (typeof n === 'number') animateTo(name, limits[name] - n);
      paint(name);
    });
  }

  new MutationObserver(draw).observe(document.documentElement,
    { childList: true, subtree: true, characterData: true });
})();