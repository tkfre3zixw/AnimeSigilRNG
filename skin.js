(()=>{
document.getElementById('skin-v3')?.remove();
const P='#app #pf';
document.head.insertAdjacentHTML('beforeend',`<style id="skin-v6">
${P}{background:#0b0c12;-webkit-font-smoothing:antialiased}
${P} .pf-body{padding:10px 12px 24px;scrollbar-width:none}
${P} .pf-body::after{content:'✦ v6';display:block;text-align:center;font-size:10px;color:#ffffff33;padding:12px}
${P} .pf-tabs{background:#151722;border-radius:16px;padding:4px}
${P} .pf-tabs button{border-radius:12px}
${P} .pf-tabs button.on{background:#fff;color:#10111a}
${P} .pf-body .pf-box,${P} .pf-body .pf-day{margin:0 0 10px;border-radius:20px;border:0;box-shadow:none;background:#151722}
${P} .pf-body .pf-hero{display:grid;grid-template-columns:88px minmax(0,1fr);gap:6px 12px;padding:0 14px 14px;overflow:hidden;text-align:left}
${P} .pf-hero>*{grid-column:1/-1}
${P} .pf-hero>.ui-gear{grid-column:auto}
${P} .pf-hero>.so-ban{grid-row:1;height:128px;margin:0 -14px;border-radius:0;box-shadow:inset 0 -60px 40px -20px #151722}
${P} .pf-hero>.pf-avw{grid-column:1;grid-row:2/span 2;width:88px;height:88px;margin:-34px 0 0;align-self:start;position:relative;z-index:1}
${P} .pf-hero:not(:has(.so-ban))>.pf-avw{margin-top:14px}
${P} .pf-avw .pf-av{width:88px!important;height:88px!important;border-radius:26px;border:4px solid #151722;box-shadow:none;background-size:cover}
${P} .pf-pen{border-radius:10px;border:3px solid #151722}
${P} .pf-hero>.pf-name{grid-column:2;grid-row:2;justify-content:flex-start;flex-wrap:wrap;gap:6px;margin:0;align-self:end}
${P} .pf-name b{font-size:22px;overflow-wrap:anywhere}
${P} .pf-hero>.tt{grid-column:2;grid-row:3;justify-self:start;align-self:start;margin:0;box-shadow:none;animation:none}
${P} .pf-hero>.pf-bio{margin:6px 0 0;padding:10px 12px;border-radius:14px;background:#ffffff08;font-size:13px;color:#aab0c4;text-align:left}
${P} .so-acts{flex-wrap:nowrap;gap:8px;margin-top:4px}
${P} .so-acts button{flex:1;height:44px;border:0;border-radius:14px;box-shadow:none;background:#23273a;color:#fff;font-weight:800}
${P} .so-acts button:first-child{background:linear-gradient(135deg,#ff8a4c,#ff3d77)}
${P} .pf-stats.u2{margin:0}
${P} .pf-stats.u2 .u2-coll{position:relative;min-height:104px;margin-bottom:8px;padding:16px 110px 16px 16px;border:0;border-radius:20px;background:linear-gradient(120deg,#25204a,#151722)}
${P} .u2-coll em{float:none;display:block;font-size:12px;text-transform:uppercase;letter-spacing:2px}
${P} .u2-coll b{font-size:32px}
${P} .u2-coll br,${P} .u2-coll .u2-bar{display:none}
${P} .u2-coll small{display:block;opacity:.6}
${P} .u2-coll::after{content:attr(data-pct);position:absolute;right:16px;top:50%;margin-top:-39px;width:78px;height:78px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:17px;background:radial-gradient(closest-side,#1b1a33 76%,transparent 78% 99%,#1b1a33),conic-gradient(#b76cff calc(var(--p)*1%),#ffffff14 0)}
${P} .pf-stats.u2 .u2-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:0 0 10px;padding:12px 0;border-radius:20px;background:#151722}
${P} .pf-stats.u2 .u2-grid .u2-tile{display:block;padding:0 4px;border:0;border-radius:0;background:none;box-shadow:none;text-align:center}
${P} .pf-stats.u2 .u2-grid .u2-tile+.u2-tile{border-left:1px solid #ffffff12}
${P} .u2-grid .u2-tile>span{display:none}
${P} .u2-grid .u2-tile b{font-size:17px;color:var(--c)}
${P} .u2-grid .u2-tile small{font-size:10px;opacity:.6}
${P} .v6-nav{position:sticky;top:-10px;z-index:5;display:flex;gap:4px;padding:6px 0;margin-bottom:6px;background:#0b0c12}
${P} .v6-nav button{flex:1;height:40px;border-radius:12px;background:#151722;color:#8d93a8;font-weight:800;font-size:12px}
${P} .v6-nav button.on{background:#2a2e45;color:#fff;box-shadow:inset 0 -3px #ff5c6c}
${P} [data-tab="show"] [data-sec]:not([data-sec="show"]),${P} [data-tab="rar"] [data-sec]:not([data-sec="rar"]),${P} [data-tab="wall"] [data-sec]:not([data-sec="wall"]){display:none}
${P} .pf-show .pf-card{border-radius:12px;box-shadow:none}
${P} .ui-rar .pf-rar,${P} .ui-rar .pf-rar i,${P} .u2-gift{animation:none}
${P} .ui-rar .pf-rar::after{display:none}
${P} .pf-li{border-radius:16px;background:#151722;border:0}
${P} .pf-li.me{box-shadow:inset 0 0 0 2px #ff5c6c}
${P} button{-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .12s}
${P} button:active{transform:scale(.96)}
#app #so .tl-card{content-visibility:auto;contain-intrinsic-size:auto 180px}
#app #so .tl-card,#app #so .tl-card .tt{animation:none}
#app #so .tl-card::after{display:none}
</style>`);
const body=document.getElementById('pf-body');
function mark(){
 body.querySelectorAll('.v6-nav button').forEach(b=>b.classList.toggle('on',b.dataset.v6===body.dataset.tab));
}
function layout(){
 const coll=body.querySelector('.u2-coll:not([data-pct])'),bar=coll&&coll.querySelector('.u2-bar i');
 if(bar){const p=parseInt(bar.style.width)||0;coll.dataset.pct=p+'%';const sm=coll.querySelector('small');if(sm)sm.textContent='карт в коллекции';coll.style.setProperty('--p',p)}
 if(body.querySelector('.v6-nav'))return;
 const found={};
 body.querySelectorAll(':scope>.pf-box').forEach(box=>{
  const t=box.querySelector('.pf-h')?.textContent||'';
  const k=t.includes('ВИТРИНА')?'show':t.includes('РЕДКОСТИ')?'rar':t.includes('КОММЕНТАРИИ')?'wall':'';
  if(k){box.dataset.sec=k;found[k]=box}
 });
 if(!found.show||!found.rar||!found.wall)return;
 body.dataset.tab=body.dataset.tab||'show';
 found.show.insertAdjacentHTML('beforebegin','<div class="v6-nav"><button data-v6="show">Витрина</button><button data-v6="rar">Редкости</button><button data-v6="wall">Стена</button></div>');
 mark();
}
body.addEventListener('click',e=>{const b=e.target.closest('[data-v6]');if(b){body.dataset.tab=b.dataset.v6;mark()}});
let q=0;new MutationObserver(()=>{q=q||requestAnimationFrame(()=>{q=0;layout()})}).observe(body,{childList:true,subtree:true});
layout();
})();
;document.head.insertAdjacentHTML('beforeend',`<style id="skin-v7">
#app #pf .pf-body::after{content:'✦ v7'}
#app #pf button:focus,#app #pf button:focus-visible{outline:none}
#app #pf .pf-avw .pf-av{border:3px solid #ff5c7a;box-shadow:0 0 0 4px #151722,0 8px 20px #000c!important}
#app #pf .pf-hero>.so-ban{box-shadow:inset 0 -36px 30px -20px #151722}
#app #pf .pf-hero>.pf-bio{color:#d3d8e8}
#app #pf .so-acts [data-so="titles"]{background:linear-gradient(135deg,#ff8a4c,#ff3d77)!important}
#app #pf .so-acts [data-so="titles"]~button{background:linear-gradient(135deg,#2f8cff,#6a4dff)!important}
#app #pf .u2-coll small,#app #pf .u2-grid .u2-tile small{opacity:1;color:#aeb5ca}
#app #pf .u2-grid .u2-tile small{font-size:11px}
#app #pf .v6-nav button{color:#b4bacd}
#app #pf .v6-nav button.on{color:#fff}
#app #pf .pf-body>*{animation:none}
#app #pf .pf-show img{content-visibility:auto}
</style>`);

;document.head.insertAdjacentHTML('beforeend',`<style id="skin-v9">
#app #pf{background:#0f1119}
#app #pf .pf-body::after{content:'✦ v9'}
#app #pf .pf-body .pf-box,#app #pf .pf-body .pf-day,#app #pf .pf-stats.u2 .u2-grid{background:#181b27}
#app #pf .pf-tabs button{min-height:40px;font-size:13px}
#app #pf .pf-tabs button.on{background:#eef0f7;color:#12131c}
#app #pf .pf-hero>.so-ban{height:112px;box-shadow:inset 0 -36px 30px -20px #181b27}
#app #pf .pf-avw .pf-av{border-color:#ff7a85;box-shadow:0 0 0 4px #181b27!important}
#app #pf .pf-hero>.pf-bio{font-size:13px;line-height:1.45;padding:9px 12px}
#app #pf .so-acts button{height:48px;font-size:14px}
#app #pf .so-acts [data-so="titles"]{background:#e8556a!important}
#app #pf .so-acts [data-so="titles"]~button{background:#4a63d8!important}
#app #pf .pf-body .pf-day{padding:10px 14px}
#app #pf .u2-gift{font-size:26px}
#app #pf .pf-stats.u2 .u2-coll{min-height:88px;padding:12px 100px 12px 16px;background:#211f38}
#app #pf .u2-coll b{font-size:28px}
#app #pf .u2-coll::after{width:64px;height:64px;margin-top:-32px;font-size:15px;background:radial-gradient(closest-side,#211f38 74%,transparent 76% 99%,#211f38),conic-gradient(#a78bfa calc(var(--p)*1%),#ffffff18 0)}
#app #pf .u2-grid .u2-tile b{font-size:18px}
#app #pf .u2-grid .u2-tile small{font-size:12px}
#app #pf .v6-nav{top:-10px;background:#0f1119}
#app #pf .v6-nav button{height:46px;font-size:13px}
#app #pf .pf-h>button[data-pf="favs"]{min-height:38px}
#app #pf .pf-inp{font-size:16px}
</style>`);
;(()=>{
const R=[[0,'Новичок','🌱'],[10,'Собиратель','🃏'],[25,'Искатель','🔍'],[50,'Знаток','📚'],[100,'Мастер','🏅'],[150,'Эксперт','⚔️'],[200,'Элита','💠'],[300,'Грандмастер','👑'],[400,'Легенда','🐉'],[500,'Мифический','🌌'],[650,'Архонт','⚡'],[800,'Полубог','🔱'],[1000,'Бог коллекции','✨']];
document.head.insertAdjacentHTML('beforeend',`<style id="skin-v10">
#app #pf .pf-body::after{content:'✦ v10'}
#app #pf .pf-hero .so-acts button{background:#23273a!important;color:#fff}
#app #pf .v10-coll{display:grid;grid-template-columns:64px minmax(0,1fr) 14px;gap:4px 14px;align-items:center;width:100%;margin-bottom:8px;padding:14px 16px;border-radius:20px;background:#211f38;border:1px solid #a78bfa40;text-align:left;color:#fff}
#app #pf .v10-ring{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:26px;background:radial-gradient(closest-side,#211f38 80%,transparent 82%),conic-gradient(#a78bfa calc(var(--p)*1%),#ffffff18 0)}
#app #pf .v10-coll span{display:block;min-width:0}
#app #pf .v10-coll em{display:block;font-style:normal;font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#ffd75e}
#app #pf .v10-coll b{font-size:26px}
#app #pf .v10-coll small{font-size:12px;color:#aeb5ca}
#app #pf .v10-coll>i{font-style:normal;font-size:24px;color:#a78bfa}
#app #pf .v10-line{display:block;height:7px;border-radius:9px;background:#ffffff14;overflow:hidden;margin:6px 0 4px}
#app #pf .v10-line i{display:block;height:100%;border-radius:9px;background:#a78bfa}
#app #pf .v10-dlg{width:min(94%,420px);max-height:84dvh;overflow-y:auto;padding:16px;border-radius:24px;background:#181b27;scrollbar-width:none}
#app #pf .v10-head{display:block;text-align:center;padding:18px 14px;border-radius:20px;background:#211f38;margin-bottom:12px}
#app #pf .v10-head .v10-ring{width:96px;height:96px;margin:0 auto 8px;font-size:40px}
#app #pf .v10-head b{display:block;font-size:24px;color:#ffd75e}
#app #pf .v10-head small{color:#aeb5ca}
#app #pf .v10-row{display:flex;align-items:center;gap:12px;padding:11px 12px;margin-bottom:6px;border-radius:16px;background:#23273a;content-visibility:auto;contain-intrinsic-size:auto 62px}
#app #pf .v10-row>i{font-style:normal;width:40px;height:40px;flex:none;display:grid;place-items:center;border-radius:12px;background:#0005;font-size:21px}
#app #pf .v10-row span{flex:1;min-width:0}
#app #pf .v10-row b{display:block;font-size:14px}
#app #pf .v10-row small{font-size:11px;color:#8d93a8}
#app #pf .v10-row em{font-style:normal;font-size:12px;font-weight:800;color:#8d93a8;text-align:right}
#app #pf .v10-row.done em{color:#4ade80}
#app #pf .v10-row.now{background:#2d2950;box-shadow:inset 0 0 0 2px #a78bfa}
#app #pf .v10-row.now em{color:#ffd75e}
#app #pf .v10-row.lock>i{filter:grayscale(1);opacity:.5}
#app #pf .v10-close{width:100%;height:48px;margin-top:8px;border-radius:14px;background:#23273a;color:#fff;font-weight:800}
</style>`);
const body=document.getElementById('pf-body'),sheet=document.getElementById('pf-sheet');
const info=n=>{let i=0;while(i<R.length-1&&n>=R[i+1][0])i++;
 const next=R[i+1];return{i,cur:R[i],next,p:next?(n-R[i][0])/(next[0]-R[i][0])*100:100}};
function build(){
 const old=body.querySelector('.u2-coll');if(!old)return;
 const [n,total]=(old.querySelector('b')?.textContent||'0/0').split('/').map(x=>parseInt(x.replace(/\D/g,''))||0);
 const s=info(n),b=document.createElement('button');
 b.className='v10-coll';b.dataset.n=n;b.dataset.total=total;
 b.innerHTML=`<span class="v10-ring" style="--p:${total?n/total*100:0}">${s.cur[2]}</span>
 <span><em>${s.cur[1]}</em><b>${n}/${total}</b> <small>карт</small><span class="v10-line"><i style="width:${s.p}%"></i></span><small>${s.next?`До ранга «${s.next[1]}»: ${s.next[0]-n}`:'Высший ранг получен'}</small></span><i>›</i>`;
 old.replaceWith(b);
}
function show(n,total){
 const s=info(n);
 sheet.innerHTML=`<div class="pf-dlg v10-dlg"><div class="v10-head"><span class="v10-ring" style="--p:${s.p}">${s.cur[2]}</span><b>${s.cur[1]}</b><small>${n} карт${s.next?` · ещё ${s.next[0]-n} до «${s.next[1]}»`:''}</small></div>
 ${R.map(([need,name,icon],i)=>`<div class="v10-row ${i<s.i?'done':i===s.i?'now':'lock'}"><i>${icon}</i><span><b>${name}</b><small>${need} карт${need>total?' · нужны новые карты':''}</small></span><em>${i<s.i?'✓ Получен':i===s.i?'Сейчас':'ещё '+(need-n)}</em></div>`).join('')}
 <button class="v10-close" data-pf="shut">Закрыть</button></div>`;
 sheet.classList.add('on');
}
body.addEventListener('click',e=>{const b=e.target.closest('.v10-coll');if(b)show(+b.dataset.n,+b.dataset.total)});
new MutationObserver(build).observe(body,{childList:true,subtree:true});
build();
})();