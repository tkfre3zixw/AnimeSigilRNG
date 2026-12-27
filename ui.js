(()=>{
'use strict';
const URL_U='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const pf=$('#pf'),pfBody=$('#pf-body'),soBody=$('#so-body');
const MY=String(tg?.initDataUnsafe?.user?.id||'');
let viewed=null,size=localStorage.getItem('ui-show')||'m';

document.head.insertAdjacentHTML('beforeend',`<style>
.so-ban{pointer-events:none}
.pf-hero{position:relative;-webkit-tap-highlight-color:transparent}
.ui-gear{position:absolute;top:10px;right:10px;z-index:2;padding:7px 12px;border-radius:99px;background:rgba(10,12,18,.7);border:1px solid rgba(255,255,255,.2);font-size:12px;font-weight:800}
.so-acts [data-so="banner"],.so-acts [data-so="banner_remove"]{display:none}
.so-acts [data-so="titles"]{width:100%;height:42px;background:linear-gradient(135deg,#3b2b12,#2a1f3d);border:1px solid #ffc43d66}
.pf-name button.ui-fr{width:auto;padding:0 10px;font-weight:800;background:#4ea8ff22;border:1px solid #4ea8ff66}
.pf-box.ui-show{background:linear-gradient(180deg,#2b2036,var(--panel))}
.ui-sizes{display:flex;gap:4px;margin-left:auto;margin-right:10px}
.pf-h .ui-sizes button{width:28px;height:26px;border-radius:8px;background:rgba(255,255,255,.07);color:var(--mut)}
.pf-h .ui-sizes button.on{background:var(--acc);color:#fff}
.ui-show .pf-show{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.ui-show .pf-card{width:calc(20% - 7px)}
.ui-show .pf-show.m .pf-card{width:calc(33.3% - 6px)}
.ui-show .pf-show.l .pf-card{width:calc(50% - 4px)}
.ui-show .pf-card.f{border-width:2px;border-radius:12px;box-shadow:0 0 14px color-mix(in srgb,var(--rc) 55%,transparent)}
.ui-rar{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ui-rar .pf-h{grid-column:1/-1;margin:0}
.ui-rar .pf-rar{display:flex;flex-direction:column;align-items:stretch;margin:0;padding:12px;border-radius:14px;color:var(--rc);border:1px solid color-mix(in srgb,var(--rc) 45%,transparent);background:linear-gradient(150deg,color-mix(in srgb,var(--rc) 22%,transparent),transparent)}
.ui-rar .pf-rar em{order:-1;text-align:left;font-size:22px;font-weight:800;color:var(--txt)}
.ui-rar .pf-rar i{box-shadow:0 0 10px var(--rc)}
.ui-rar .pf-rar small{color:var(--mut)}
.pf-com{margin-top:8px;padding:12px;border:1px solid var(--line);border-radius:4px 16px 16px 16px;background:linear-gradient(135deg,#222636,#181b26)}
.pf-com b{color:#9fd0ff}.pf-com p{margin-top:4px}
#pf-text{border-radius:16px;min-height:70px}
#pf-text:focus{border-color:var(--acc);box-shadow:0 0 0 3px #ff643733}
.pf-send button{border-radius:99px;background:linear-gradient(135deg,#ff8a4c,#e8441b)}
.ui-req{flex-wrap:wrap;padding:14px;border-color:#4ea8ff55;background:linear-gradient(135deg,#1c2a44,var(--panel))}
.ui-req>.so-b{flex:1;height:38px}
.ui-empty{margin-bottom:14px;padding:26px 14px;border-radius:18px;border:1px dashed rgba(255,255,255,.18);background:rgba(255,255,255,.02)}
.ui-empty i{display:block;margin-bottom:8px;font-size:34px;font-style:normal}
.ui-sum{display:flex;align-items:center;gap:14px;margin-bottom:12px;padding:16px;border-radius:20px;border:1px solid #ffc43d55;background:linear-gradient(135deg,#3b2b12,#241a36)}
.ui-ring{flex:none;display:grid;place-items:center;width:68px;height:68px;border-radius:50%;background:radial-gradient(closest-side,#241a36 76%,transparent 78%),conic-gradient(#ffc43d var(--p),#ffffff18 0);font-weight:800}
.ui-group{margin:8px 2px 0;font-size:13px;font-weight:800}
#so-body .so-title{--c:#9ca3af;border-color:color-mix(in srgb,var(--c) 45%,transparent);background:linear-gradient(110deg,color-mix(in srgb,var(--c) 20%,var(--panel)),var(--panel) 70%)}
#so-body .so-title.act{border:2px solid var(--c);box-shadow:0 0 18px color-mix(in srgb,var(--c) 45%,transparent)}
#so-body .so-title .tt{font-size:14px;padding:5px 14px}
.ui-rank{margin:6px 0 2px;font-size:10px;font-weight:800;letter-spacing:.1em;color:var(--c);text-transform:uppercase}
#ui-ov{position:absolute;inset:0;z-index:70;display:none;flex-direction:column;justify-content:flex-end;background:rgba(5,6,9,.85)}
#ui-ov.on{display:flex}
.ui-sheet{max-height:85%;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:16px 14px calc(env(safe-area-inset-bottom) + 14px);border-radius:24px 24px 0 0;background:var(--panel)}
.ui-sheet>*{flex:none}
.ui-prev{height:140px;border-radius:16px;display:grid;place-items:center;color:var(--mut);background:#10131b center/cover}
.ui-view{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px}
.ui-view img{min-height:0;max-width:100%;max-height:68%;border-radius:18px;box-shadow:0 0 40px var(--rc)}
.ui-nav{display:flex;align-items:center;gap:18px}
.ui-nav button{width:46px;height:46px;border-radius:50%;background:#ffffff18;font-size:22px}
</style>`);
$('#app').insertAdjacentHTML('beforeend','<div id="ui-ov"></div>');
const ov=$('#ui-ov');
const shut=()=>ov.classList.remove('on');
const open=html=>{ov.innerHTML=html;ov.classList.add('on')};
const closeBtn='<button data-ui="shut" style="height:40px;color:var(--mut)">Закрыть</button>';

const prevFetch=window.fetch;
window.fetch=async(u,o)=>{
 const r=await prevFetch(u,o);
 if(u===URL_U&&['get','view','view_listing'].includes(JSON.parse(o.body).op))
  r.clone().json().then(j=>{if(j.ok){viewed=String(j.target);enhance()}});
 return r;
};
const api=async(op,value)=>{
 try{return await(await prevFetch(URL_U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg?tg.initData:'',op,value})})).json()}
 catch(e){return{ok:false,error:'Нет связи'}}
};

async function counter(btn,id){
 const r=await api('friends_of',Number(id));
 if(r.ok&&r.list)btn.textContent='👥 '+r.list.length;
}
async function friends(id){
 open(`<div class="ui-sheet"><h3>Друзья</h3><div class="pf-msg">Загрузка…</div>${closeBtn}</div>`);
 const r=await api('friends_of',Number(id));
 if(!ov.classList.contains('on'))return;
 const rows=!r.ok||!r.list?`<div class="pf-msg">${esc(r.error||'Ошибка')}</div>`:r.list.map(p=>{
  const img=/^(https?:\/\/|data:image\/)/.test(p.avatar||'');
  const on=p.seen!=null&&p.seen<150;
  return `<button class="so-row" data-ui="user" data-id="${p.id}"><span class="so-av"${img?` style="background-image:url(&quot;${esc(p.avatar)}&quot;)"`:''}>${img?'':esc(String(p.name||'?')[0])}</span><b class="so-who">${esc(p.name)}</b><span class="so-st${on?' on':''}">${on?'● в сети':''}</span></button>`}).join('')||'<div class="pf-msg">Пока нет друзей</div>';
 open(`<div class="ui-sheet"><h3>Друзья</h3>${rows}${closeBtn}</div>`);
}

function bannerMenu(){
 const bg=pfBody.querySelector('.so-ban')?.style.backgroundImage||'';
 open(`<div class="ui-sheet"><h3>Баннер профиля</h3><div class="ui-prev">${bg?'':'Баннер не выбран'}</div><small style="color:var(--mut)">Фото или GIF до 2 МБ</small><button class="pf-btn" data-ui="pickban">🖼 Выбрать картинку</button>${bg?'<button class="so-b alt" style="height:42px" data-ui="delban">🗑 Удалить баннер</button>':''}${closeBtn}</div>`);
 ov.querySelector('.ui-prev').style.backgroundImage=bg;
}

let cards=[],at=0;
function viewer(){
 const c=CARD_BY_ID[cards[at]];
 open(`<div class="ui-view" style="--rc:${RCOL[c.rarity]}"><img src="${esc(imgUrl(c))}" alt=""><h3>${esc(c.name)}</h3><b style="color:var(--rc)">${esc(RNAME[c.rarity])}</b>
 <div class="ui-nav"><button data-ui="prev">‹</button><span>${at+1} / ${cards.length}</span><button data-ui="next">›</button></div>${closeBtn}</div>`);
}
const step=d=>{at=(at+d+cards.length)%cards.length;viewer()};
let x0=null;
ov.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
ov.addEventListener('touchend',e=>{
 const d=x0==null?0:e.changedTouches[0].clientX-x0;x0=null;
 if(ov.querySelector('.ui-view')&&Math.abs(d)>50)step(d<0?1:-1);
});
ov.addEventListener('click',e=>{
 if(e.target===ov){shut();return}
 const t=e.target.closest('[data-ui]');if(!t)return;
 const a=t.dataset.ui;
 if(a==='shut')shut();
 else if(a==='prev')step(-1);
 else if(a==='next')step(1);
 else if(a==='pickban'){pfBody.querySelector('[data-so="banner"]')?.click();shut()}
 else if(a==='delban'){pfBody.querySelector('[data-so="banner_remove"]')?.click();shut()}
 else if(a==='user'){
  shut();
  const b=document.createElement('button');
  b.dataset.pf=t.dataset.id===MY?'me':'user';b.dataset.id=t.dataset.id;
  pf.appendChild(b);b.click();b.remove();
 }
});
pf.addEventListener('click',e=>{
 const card=e.target.closest('.pf-show .pf-card.f');
 if(!card)return;
 e.stopPropagation();
 cards=[...card.parentNode.querySelectorAll('.pf-card.f')].map(x=>x.dataset.id);
 at=cards.indexOf(card.dataset.id);viewer();
},true);

function enhance(){
 const hero=pfBody.querySelector('.pf-hero');
 if(!hero)return;
 const mine=!!hero.querySelector('.pf-pen'),id=mine?MY:viewed;
 if(id&&!hero.querySelector('.ui-fr')){
  const b=document.createElement('button');
  b.className='ui-fr';b.textContent='👥';b.onclick=()=>friends(id);
  hero.querySelector('.pf-name').appendChild(b);counter(b,id);
 }
 if(mine&&hero.querySelector('.so-ban')&&!hero.querySelector('.ui-gear')){
  const b=document.createElement('button');
  b.className='ui-gear';b.textContent='🖼 Изменить';b.onclick=bannerMenu;
  hero.appendChild(b);
 }
 const show=pfBody.querySelector('.pf-show');
 if(show&&!show.parentNode.classList.contains('ui-show')){
  show.parentNode.classList.add('ui-show');show.classList.add(size);
  const bar=document.createElement('span');bar.className='ui-sizes';
  for(const k of ['s','m','l']){
   const b=document.createElement('button');b.textContent=k.toUpperCase();b.className=k===size?'on':'';
   b.onclick=()=>{size=k;localStorage.setItem('ui-show',k);show.className='pf-show '+k;bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
   bar.appendChild(b);
  }
  const h=show.parentNode.querySelector('.pf-h');
  h.insertBefore(bar,h.querySelector('[data-pf="favs"]'));
 }
 const rar=pfBody.querySelector('.pf-rar');
 if(rar&&!rar.parentNode.classList.contains('ui-rar')){
  rar.parentNode.classList.add('ui-rar');
  rar.parentNode.querySelectorAll('.pf-rar').forEach(x=>{
   const [n,all]=x.querySelector('em').textContent.split('/').map(Number);
   x.insertAdjacentHTML('beforeend',`<small>${all?Math.floor(n/all*100):0}% собрано</small>`);
  });
 }
}
new MutationObserver(enhance).observe(pfBody,{childList:true,subtree:true});

const RANK={common:['#9ca3af','Обычный'],rare:['#4ea8ff','Редкий'],epic:['#b76cff','Эпический'],legendary:['#ffc43d','Легендарный'],mythic:['#ff2d55','Мифический'],divine:['#5effd0','Божественный']};
const ICON={'Крутки':'🎲','Уникальные карты':'🎴','Продажи':'💰','Друзья':'👥','Серия дней':'🔥'};
function social(){
 const seg=soBody.querySelector('.so-seg');
 if(seg){
  if(soBody.querySelector('.ui-sum'))return;
  const [got,left]=[...seg.querySelectorAll('button')].map(b=>Number(b.textContent.split('·')[1]));
  const p=got+left?Math.round(got/(got+left)*100):0;
  const list=soBody.querySelector('.so-list'),groups={};
  list.querySelectorAll('.so-title').forEach(card=>{
   const small=card.querySelector('small'),type=small.textContent.split(':')[0].trim();
   const rank=Object.keys(RANK).find(k=>card.querySelector('.tt').classList.contains('r-'+k))||'common';
   card.style.setProperty('--c',RANK[rank][0]);
   small.insertAdjacentHTML('beforebegin',`<div class="ui-rank">${RANK[rank][1]}</div>`);
   (groups[type]=groups[type]||[]).push(card);
  });
  for(const [type,items] of Object.entries(groups)){
   list.insertAdjacentHTML('beforeend',`<div class="ui-group">${ICON[type]||'🏆'} ${esc(type)}</div>`);
   items.forEach(x=>list.appendChild(x));
  }
  soBody.insertAdjacentHTML('afterbegin',`<div class="ui-sum"><div class="ui-ring" style="--p:${p}%">${p}%</div><div><h3>Зал титулов</h3><small style="color:var(--mut)">Получено ${got} из ${got+left}</small></div></div>`);
  return;
 }
 let incoming=false;
 [...soBody.children].forEach(el=>{
  if(el.classList.contains('pf-h')){incoming=el.textContent.startsWith('ВХОДЯЩИЕ');return}
  if(!soBody.firstElementChild.textContent.startsWith('ВХОДЯЩИЕ'))return;
  if(el.classList.contains('pf-msg')&&!el.classList.contains('ui-empty')){
   el.classList.add('ui-empty');
   el.innerHTML=incoming?'<i>📭</i><b>Новых заявок нет</b><br>Здесь появятся те, кто хочет дружить':'<i>🚀</i><b>Нет отправленных заявок</b><br>Найдите игрока на вкладке «Друзья»';
  }
  el.querySelectorAll('.so-row').forEach(row=>{
   row.classList.add('ui-req');
   const yes=row.querySelector('[data-so="friend_accept"]'),no=row.querySelector('[data-so="friend_remove"]');
   if(yes){yes.textContent='✓ Принять';no.textContent='Отклонить'}
  });
 });
}
new MutationObserver(social).observe(soBody,{childList:true});
if(tg&&tg.BackButton)tg.BackButton.onClick(shut);
})();
;
/*INV*/
(()=>{
const view=document.querySelector('[data-view="inventory"]');
const sc=$('#invScroll'),sticky=view.querySelector('.iv-sticky'),bar=view.querySelector('.iv-bar'),status=$('#ivStatus'),tools=view.querySelector('.iv-toolbar');
if(!sc||!sticky||!bar||!status||!tools)return;
const V_='[data-view="inventory"]';
document.head.insertAdjacentHTML('beforeend',`<style>
${V_} .iv-hero{display:none}
${V_} .iv-shelf{gap:6px;padding:0 12px 6px;-webkit-mask-image:none;mask-image:none}
${V_} .iv-box{flex:1 1 0;min-width:0;height:42px;grid-template-columns:minmax(0,1fr);padding:0 9px;row-gap:5px;border-radius:12px}
${V_} .iv-cover{display:none}
${V_} .iv-box b{grid-column:1;flex-direction:row;justify-content:space-between;gap:4px;font-size:11px}
${V_} .iv-box b em{font-size:10px}
${V_} .iv-box .iv-line{grid-column:1}
${V_} #ivStatus{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px;padding:0 12px 4px;overflow:visible;-webkit-mask-image:none;mask-image:none}
${V_} #ivStatus .chip{justify-content:center;min-width:0;padding:0 3px;white-space:nowrap}
${V_} #ivStatus .chip[data-v="new"]:not(.on),${V_} #ivStatus .chip[data-v="fav"]:not(.on),${V_} #ivStatus .chip[data-v="market"]:not(.on){display:none}
${V_} .iv-sticky{padding:6px 0 4px;background:var(--bg)}
${V_} #invFilters{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:6px 12px 2px;overflow:visible;-webkit-mask-image:none;mask-image:none}
${V_} #invFilters .chip{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;min-width:0;height:40px;padding:0 1px;font-size:9px;line-height:1.1;text-align:center}
${V_} #invFilters .chip i{display:none}
${V_} #invFilters .chip[style]{border-bottom:3px solid var(--rc)}
${V_} .iv-head{min-height:44px;padding:6px 10px 9px 12px}
${V_} .iv-head b{font-size:14px}
${V_} .iv-toolbar{flex:none;padding:8px 12px;border-top:1px solid var(--glass-line,#ffffff14);background:var(--bg)}
${V_} .iv-up{order:3;width:34px;height:34px;border-radius:11px;background:#252a39;border:1px solid #ffffff26;font-size:16px;display:none}
${V_} .iv-up.on{display:block}
</style>`);
sticky.before(status);
sticky.prepend(bar);
sc.after(tools);
const up=document.createElement('button');
up.className='iv-up';up.textContent='↑';up.onclick=()=>sc.scrollTo({top:0,behavior:'smooth'});
tools.appendChild(up);
sc.addEventListener('scroll',()=>up.classList.toggle('on',sc.scrollTop>400),{passive:true});
})();