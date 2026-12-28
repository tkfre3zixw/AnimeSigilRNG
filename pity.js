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

  function draw() {
    const s = load();
    document.querySelectorAll('button, div').forEach(el => {
      const name = tabName(el);
      if (!name || tabName(el.parentElement) === name) return;
      let badge = el.querySelector('.pity-badge');
      if (!badge) {
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        badge = document.createElement('span');
        badge.className = 'pity-badge';
        badge.style.cssText = 'position:absolute;top:6px;right:8px;z-index:2;pointer-events:none;' +
          'padding:2px 6px;border-radius:8px;background:rgba(0,0,0,.45);color:#ffd36a;' +
          'font:700 10px/1.3 monospace';
        el.appendChild(badge);
      }
      const n = s[limits[name]];
      const text = '\u2605 ' + (typeof n === 'number' ? (limits[name] - n).toLocaleString('en-US') : '\u2014');
      if (badge.textContent !== text) badge.textContent = text;
    });
  }
  setInterval(draw, 500);
})();