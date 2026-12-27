(()=>{
'use strict';
const pfBody=$('#pf-body'),soBody=$('#so-body');

document.head.insertAdjacentHTML('beforeend',`<style>
.pf-body button:active,#so button:active{transform:scale(.96)}
.pf-box{border-radius:22px;box-shadow:0 6px 18px #0005}
.pf-h{font-size:12px;color:#d7dcea}
.ui-gear{padding:10px 16px;font-size:13px;color:#fff;background:linear-gradient(135deg,#ff8a4c,#e8441b);border:2px solid #fff;box-shadow:0 4px 14px #000a}
.pf-h>button[data-pf="favs"]{padding:7px 14px;border-radius:99px;color:#fff;background:var(--acc)}
.pf-pen,.pf-name button{border:1px solid #ffffff55}
.so-acts [data-so="titles"],.so-acts .so-b{height:44px;font-size:13px;border:1px solid #ffffff44;box-shadow:0 4px 12px #0006}

.pf-btn.pf-day{height:auto;display:flex;align-items:center;gap:12px;padding:14px;border-radius:22px;text-align:left;color:#fff;background:linear-gradient(120deg,#ff9f43,#e8441b 55%,#b5179e);border:1px solid #ffd27d;box-shadow:0 0 20px #ff6a3d66}
.pf-btn.pf-day:disabled{opacity:1;background:linear-gradient(120deg,#232838,#1a1d29);border-color:var(--line);box-shadow:none}
.u2-gift{font-size:34px}
.pf-day:not(:disabled) .u2-gift{animation:u2-shake 1.8s infinite}
.u2-day{flex:1}.u2-day b{display:block;font-size:15px}.u2-day small{font-size:11px;opacity:.75}
.u2-dots{display:flex;gap:4px;margin-top:8px}
.u2-dots i{flex:1;height:6px;border-radius:9px;background:#ffffff26}
.u2-dots i.on{background:#ffd75e}

.pf-stats.u2{display:block}
.pf-stats.u2 div{border:0;background:none;padding:0}
.pf-stats.u2 .u2-coll{padding:16px;border-radius:22px;text-align:left;border:1px solid #4ea8ff66;background:linear-gradient(135deg,#17304f,#2a1d45)}
.u2-coll b{font-size:30px}.u2-coll small{font-size:12px}
.u2-coll em{float:right;font-style:normal;font-weight:800;color:#ffd75e;font-size:13px}
.u2-bar{display:block;height:10px;margin:8px 0;border-radius:9px;background:#0007;overflow:hidden}
.u2-bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#4ea8ff,#b76cff,#ffc43d);transform-origin:left;animation:u2-grow 1s ease-out both}
.pf-stats.u2 .u2-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.pf-stats.u2 .u2-tile{display:flex;align-items:center;gap:10px;text-align:left;padding:12px;border-radius:18px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--c) 20%,#161922),#161922)}
.u2-tile span{font-size:24px}.u2-tile b{font-size:18px}

.ui-rar .pf-rar{position:relative;overflow:hidden;animation:u2-pop .45s ease-out both}
.ui-rar .pf-rar:nth-child(3){animation-delay:.08s}.ui-rar .pf-rar:nth-child(4){animation-delay:.16s}.ui-rar .pf-rar:nth-child(5){animation-delay:.24s}
.ui-rar .pf-rar::after{content:'';position:absolute;top:0;bottom:0;left:0;width:40%;background:linear-gradient(100deg,transparent,#ffffff2b,transparent);transform:translateX(-120%);animation:u2-shine 3.5s infinite;pointer-events:none}
.ui-rar .pf-rar span{height:9px}
.ui-rar .pf-rar i{transform-origin:left;animation:u2-grow 1.2s ease-out both}

.u2-fun{margin-bottom:10px;padding:12px;border-radius:16px;border:1px dashed #b76cff99;background:linear-gradient(135deg,#2c1d45,#1a1d29)}
.u2-fun p{font-size:13px;line-height:1.45;margin-bottom:8px}
.u2-fun button{margin-right:6px;padding:8px 12px;border-radius:99px;font-size:12px;font-weight:800;background:#ffffff18;border:1px solid #ffffff33}

.u2-top{margin:4px 0 8px;text-align:center}.u2-top h3{font-size:20px;color:#ffd75e}.u2-top small{color:var(--mut)}
.pf-pl{position:relative;box-shadow:0 0 20px color-mix(in srgb,var(--c) 40%,transparent);animation:u2-pop .5s ease-out both}
.pf-pl.p1::before{content:'👑';font-size:26px;animation:u2-float 2s ease-in-out infinite}
.pf-li{position:relative;overflow:hidden;padding:11px 12px;border-radius:18px;content-visibility:auto;contain-intrinsic-size:auto 58px}
.pf-li .pf-av{border:2px solid #ffffff33;box-shadow:none}
.pf-li i{width:30px;height:30px;display:grid;place-items:center;border-radius:10px;background:#ffffff12;font-weight:800;color:#fff}
.pf-li em{font-weight:800}
.pf-li::after{content:'';position:absolute;left:0;bottom:0;height:3px;width:var(--p,0);background:linear-gradient(90deg,#4ea8ff,#b76cff)}

#so-body .so-title{position:relative;overflow:hidden;padding:16px;border-radius:20px;animation:u2-pop .35s ease-out both}
#so-body .so-title.act::after{content:'';position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(100deg,transparent,#ffffff26,transparent);transform:translateX(-120%);animation:u2-shine 3s infinite;pointer-events:none}
.ui-rank::before{content:'◆ '}
.ui-sum{box-shadow:0 0 24px #ffc43d33}
.so-row{border-radius:20px;box-shadow:0 4px 12px #0004}

@keyframes u2-grow{from{transform:scaleX(0)}}
@keyframes u2-pop{from{opacity:0;transform:translateY(10px)}}
@keyframes u2-shine{60%,100%{transform:translateX(320%)}}
@keyframes u2-shake{0%,70%,100%{transform:rotate(0)}75%,85%{transform:rotate(-14deg)}80%,90%{transform:rotate(14deg)}}
@keyframes u2-float{50%{transform:translateY(-5px)}}
@media (prefers-reduced-motion:reduce){#pf *,#so *{animation:none!important}}
</style>`);

const FORTUNE=['Сегодня выпадет легендарка. Или обычная. Одно из двух.','Звёзды советуют крутить левой рукой.','Твоя удача вышла попить чай, вернётся через 5 круток.','Кот одобряет эту коллекцию. Кота не существует.','Шанс легендарки растёт, если сделать умное лицо.','Рынок шепчет: продавай дубликаты, пока не заметили.','Великий Рандом видел твою витрину и прослезился.','Не крути в полнолуние. Хотя кого это останавливало?'];
const PHRASES=['Одолжи удачи, верну с процентами 🍀','Витрина огонь, пожарных уже вызвали 🔥','Признавайся, сколько круток ушло на это? 🎲','Я пришёл посмотреть и позавидовать 👀','Меняю своё уважение на твою легендарку 🤝','У тебя карты красивее, чем моя жизнь 😭'];
const pick=a=>a[Math.floor(Math.random()*a.length)];
const num=s=>Number(String(s).replace(/\D/g,''))||0;

function profile(){
 const gear=pfBody.querySelector('.ui-gear');
 if(gear&&!gear.dataset.u2){gear.dataset.u2=1;gear.textContent='📷 Баннер'}

 pfBody.querySelectorAll('.pf-show img:not([decoding])').forEach(i=>{i.decoding='async';i.loading='lazy'});

 const st=pfBody.querySelector('.pf-stats:not(.u2)');
 if(st){
  const v=[...st.querySelectorAll('b')].map(b=>b.textContent);
  const [cards,pct,rolls,sold,bought]=v,fire=num(v[5]),p=num(pct);
  const lvl=p>=100?'Бог гачи':p>=80?'Легенда':p>=60?'Мастер':p>=35?'Знаток':p>=15?'Собиратель':'Новичок';
  const tile=(c,i,n,t)=>`<div class="u2-tile" style="--c:${c}"><span>${i}</span><div><b>${esc(String(n))}</b><br><small>${t}</small></div></div>`;
  st.classList.add('u2');
  st.innerHTML=`<div class="u2-coll"><em>${lvl}</em><b>${esc(cards)}</b><br><small>карт в коллекции · ${esc(pct)}</small><span class="u2-bar"><i style="width:${p}%"></i></span></div>
  <div class="u2-grid">${tile('#b76cff','🎲',rolls,'Крутки')}${tile('#ff6a3d','🔥',fire,'Серия дней')}${tile('#4ade80','💰',sold,'Продано')}${tile('#4ea8ff','🛒',bought,'Куплено')}</div>`;
  const day=pfBody.querySelector('.pf-day');
  if(day){
   const off=day.disabled;
   day.innerHTML=`<span class="u2-gift">${off?'✅':'🎁'}</span><span class="u2-day"><b>${off?'Награда получена':'Забрать награду дня'}</b><small>${off?'Возвращайся завтра':'Нажми, монеты ждут'} · серия ${fire} дн.</small><span class="u2-dots">${[0,1,2,3,4,5,6].map(i=>`<i class="${i<fire?'on':''}"></i>`).join('')}</span></span>`;
  }
 }

 const text=pfBody.querySelector('#pf-text');
 if(text&&!pfBody.querySelector('.u2-fun')){
  text.insertAdjacentHTML('beforebegin',`<div class="u2-fun"><p>🔮 <b>Оракул гачи</b><br><span>Осмелишься узнать свою судьбу?</span></p><button data-u2="oracle">Предсказать</button><button data-u2="phrase">🎭 Фраза за меня</button></div>`);
 }

 const pod=pfBody.querySelector('.pf-pod');
 if(pod&&!pfBody.querySelector('.u2-top')){
  pod.insertAdjacentHTML('beforebegin','<div class="u2-top"><h3>🏆 Топ-25 коллекционеров</h3><small>Кто собрал больше всех сигилов</small></div>');
  pfBody.querySelectorAll('.pf-li').forEach(r=>{
   const [a,b]=r.querySelector('em').textContent.split('/').map(Number);
   r.style.setProperty('--p',(b?a/b*100:0)+'%');
  });
 }
}
pfBody.addEventListener('click',e=>{
 const t=e.target.closest('[data-u2]');if(!t)return;
 if(t.dataset.u2==='oracle')t.parentNode.querySelector('p span').textContent=pick(FORTUNE);
 else{const i=$('#pf-text');i.value=pick(PHRASES);i.dispatchEvent(new Event('input',{bubbles:true}))}
});

function titles(){
 soBody.querySelectorAll('.so-title').forEach(c=>{
  const bar=c.querySelector('progress');
  if(!bar||c.dataset.u2)return;
  c.dataset.u2=1;
  bar.insertAdjacentHTML('afterend',`<small>Осталось ${bar.max-bar.value} · ${Math.floor(bar.value/bar.max*100)}%</small>`);
 });
}
new MutationObserver(profile).observe(pfBody,{childList:true,subtree:true});
new MutationObserver(titles).observe(soBody,{childList:true,subtree:true});
})();