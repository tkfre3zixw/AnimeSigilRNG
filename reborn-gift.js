(function () {
  const url = id => 'cards/' + id.split('/').map(encodeURIComponent).join('/');
  function show(ids) {
    const style = document.createElement('style');
    style.textContent = `
    .rw-bg{position:fixed;inset:0;z-index:9999;background:#000d;display:flex;align-items:center;justify-content:center;padding:14px}
    .rw-box{width:min(720px,100%);max-height:92vh;display:flex;flex-direction:column;padding:18px;text-align:center;color:#fff;border:3px solid transparent;border-radius:20px;background:linear-gradient(#14122b,#14122b) padding-box,linear-gradient(135deg,#7df9ff,#b388ff,#ffd76a) border-box;box-shadow:0 0 40px #8a7dff99}
    .rw-gems{font-size:24px;color:#7df9ff;margin:8px}
    .rw-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(95px,1fr));gap:8px;margin:12px 0;overflow:auto;min-height:0;padding:4px}
    .rw-card{background:none;color:#fff;border:2px solid #ffffff22;border-radius:10px;padding:4px;cursor:pointer;font-size:11px}
    .rw-card img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:6px}
    .rw-card.on{border-color:#ffd76a;box-shadow:0 0 14px #ffd76a}
    .rw-btn{flex:none;padding:12px;border:0;border-radius:12px;font-weight:700;background:linear-gradient(90deg,#ffd76a,#ff9f6a)}
    .rw-btn:disabled{opacity:.4}`;
    document.head.append(style);
    const bg = document.createElement('div');
    bg.className = 'rw-bg';
    bg.innerHTML = '<div class="rw-box"><h2>Ловите подгон, великие роллинг плееры!</h2><div class="rw-gems">💎 +1000 алмазов</div><p>Выберите одну карту Celestial из Classics Reborn</p><div class="rw-cards"></div><button class="rw-btn" disabled>Забрать награду</button></div>';
    const list = bg.querySelector('.rw-cards'), btn = bg.querySelector('.rw-btn');
    let selected = null;
    ids.forEach(id => {
      const item = document.createElement('button');
      item.className = 'rw-card';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.src = url(id);
      const name = document.createElement('div');
      name.textContent = id.split('/').pop().replace(/\.\w+$/, '');
      item.append(img, name);
      item.onclick = () => {
        list.querySelector('.on')?.classList.remove('on');
        item.classList.add('on');
        selected = id;
        btn.disabled = false;
      };
      list.append(item);
    });
    btn.onclick = async () => {
      btn.disabled = true;
      const r = await srv('comp', { card: selected });
      if (!r.ok) { btn.disabled = false; alert(r.error || 'Не удалось получить награду'); return; }
      bg.remove(); style.remove();
      await sync();
    };
    document.body.append(bg);
  }
  setTimeout(async () => {
    const r = await srv('comp');
    if (r.ok && r.pending && r.cards.length) show(r.cards);
  }, 2500);
})();