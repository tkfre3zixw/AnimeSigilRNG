(function () {
  const limits = { Classic: 40000, Winter: 5000 };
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
    const m = t.match(/^(Classic|Winter)/);
    if (!m || (t.includes('Classic') && t.includes('Winter'))) return null;
    return m[1];
  }

  const shown = {}, target = {};

  function animateTo(name, value) {
    if (target[name] === value) return;
    const from = shown[name];
    target[name] = value;
    if (from === undefined) { shown[name] = value; return; }
    const start = performance.now();
    (function step(now) {
      if (target[name] !== value) return;
      const p = Math.max(0, Math.min(1, (now - start) / 700));
      shown[name] = Math.round(from + (value - from) * (1 - Math.pow(1 - p, 3)));
      paint(name);
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  function paint(name) {
    document.querySelectorAll('.pity-badge[data-pack="' + name + '"] b').forEach(b => {
      const text = shown[name] === undefined ? '\u2014' : shown[name].toLocaleString('en-US');
      if (b.textContent === text) return;
      const first = b.textContent === '';
      b.textContent = text;
      if (!first) b.animate(
        [{ transform: 'translateY(6px)', opacity: 0.2 }, { transform: 'none', opacity: 1 }],
        { duration: 250, easing: 'ease-out' });
    });
  }

  function hidePrice(tab) {
    const price = [...tab.querySelectorAll('*')].find(e =>
      !e.closest('.pity-badge') &&
      e.textContent.replace(/[^\d\/A-Za-z]/g, '') === '100');
    if (price) price.style.setProperty('display', 'none', 'important');
  }

  function draw() {
    const s = load();
    document.querySelectorAll('button, div').forEach(el => {
      const name = tabName(el);
      if (!name || tabName(el.parentElement) === name) return;
      if (name === 'Winter') hidePrice(el);
      if (!el.querySelector('.pity-badge')) {
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        const badge = document.createElement('span');
        badge.className = 'pity-badge';
        badge.dataset.pack = name;
        badge.style.cssText = 'position:absolute;right:10px;bottom:10px;z-index:2;pointer-events:none;' +
          'display:flex;gap:4px;overflow:hidden;padding:2px 8px;border-radius:999px;' +
          'background:rgba(0,0,0,.35);border:1px solid rgba(255,211,106,.35);color:#ffd36a;' +
          'font:700 11px/1.4 monospace';
        badge.innerHTML = '<span>\u2605</span><b style="display:inline-block"></b>';
        el.appendChild(badge);
      }
      const n = s[limits[name]];
      if (typeof n === 'number') animateTo(name, limits[name] - n);
      paint(name);
    });
  }
  setInterval(draw, 200);
})();