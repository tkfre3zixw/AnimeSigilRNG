(()=>{
'use strict';
const URL_S='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const rawFetch=window.fetch.bind(window);
async function api(op,value){
 try{
  const r=await rawFetch(URL_S,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg?tg.initData:'',op,value})});
  return await r.json();
 }catch(e){return{ok:false,error:'Нет связи'}}
}
document.head.insertAdjacentHTML('beforeend',`<style>
#so{position:absolute;inset:0;z-index:66;display:none;flex-direction:column;background:radial-gradient(120% 50% at 50% 0,#2a1b2b,transparent 70%),var(--bg)}
#so.on{display:flex}
.so-list{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}
.so-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:var(--panel);border:1px solid var(--line)}
.so-who{flex:1;min-width:0;text-align:left;overflow-wrap:anywhere}
.so-av{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#2a3042 center/cover;font-weight:800}
.so-st{flex:none;font-size:11px;color:var(--mut);text-align:right}
.so-st.on{color:#4ade80;font-weight:800}
.so-b{padding:8px 12px;border-radius:10px;background:var(--acc);color:#fff;font-weight:800;font-size:12px}
.so-b.alt{background:rgba(255,255,255,.08)}
.so-seg{display:flex;gap:6px;margin-bottom:12px}
.so-seg button{flex:1;padding:9px;border-radius:12px;background:var(--panel);border:1px solid var(--line);color:var(--mut);font-weight:800;font-size:12px}
.so-seg button.on{color:#fff;border-color:var(--acc)}
.so-title{padding:12px;border-radius:16px;background:var(--panel);border:1px solid var(--line);display:flex;align-items:center;gap:10px}
.so-title.act{border-color:var(--acc);box-shadow:0 0 12px rgba(255,100,55,.3)}
.so-title progress{width:100%;height:6px;margin-top:8px;accent-color:#ff6a3d}
.so-title small{color:var(--mut);font-size:11px}
.so-ban{align-self:stretch;height:130px;margin:-14px -14px -64px;border-radius:18px 18px 0 0;background:linear-gradient(135deg,#3a2340,#1b2140) center/cover}
.pf-hero .pf-avw{z-index:1}
.so-acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.tt{display:inline-block;padding:3px 10px;border-radius:99px;border:1px solid currentColor;font-size:11px;font-weight:800}
.r-common{color:#9ca3af}.r-rare{color:#4ea8ff}
.r-epic{color:#b76cff;box-shadow:0 0 8px #b76cff88}
.r-legendary{color:#ffc43d;animation:so-pulse 2s infinite}
.r-mythic,.r-divine{border:0;color:#fff;text-shadow:0 1px 3px #000a;background-size:300% 100%;animation:so-flow 3s linear infinite}
.r-mythic{background-image:linear-gradient(90deg,#ff2d55,#7a0026,#ff6a3d,#ff2d55)}
.r-divine{background-image:linear-gradient(90deg,#ff5e5e,#ffd75e,#5effa0,#5ec8ff,#c45eff,#ff5e5e)}
@keyframes so-flow{to{background-position:-300% 0}}
@keyframes so-pulse{50%{box-shadow:0 0 16px #ffc43d}}
</style>`);
$('#app').insertAdjacentHTML('beforeend',`<div id="so">
<div class="pf-top"><button class="pf-x" data-so="close">‹</button><div class="pf-tabs"><button data-so="friends">Друзья</button><button data-so="requests">Запросы</button><button data-so="titles">Титулы</button></div></div>
<div class="pf-body" id="so-body"></div><input type="file" id="so-file" accept="image/*" hidden></div>`);
const root=$('#so'),body=$('#so-body'),pf=$('#pf'),pfBody=$('#pf-body'),file=$('#so-file');
let seq=0,timer,view='friends',titleTab=true,list=[],titleData=null,viewed=null,fromFriends=false;

const badge=t=>t?`<span class="tt r-${t.rank}">${esc(t.name)}</span>`:'';
const av=p=>/^(https?:\/\/|data:image\/)/.test(p.avatar||'')
 ?`<span class="so-av" style="background-image:url(&quot;${esc(p.avatar)}&quot;)"></span>`
 :`<span class="so-av">${esc(String(p.name||'?')[0])}</span>`;
const ago=s=>s==null?'давно не был':s<330?'● в сети':'был '+(s<3600?Math.floor(s/60)+' мин':s<86400?Math.floor(s/3600)+' ч':Math.floor(s/86400)+' дн')+' назад';
const status=s=>`<span class="so-st${s!=null&&s<330?' on':''}">${ago(s)}</span>`;
const btn=(a,id,text,cls='')=>`<button class="so-b ${cls}" data-so="${a}" data-id="${id}">${text}</button>`;
/*FRM*/const soAv=p=>{const f=p.frame&&window.lkRing?window.lkRing(p.frame):'';return f?av(p).replace('class="so-av"','class="so-av pic"').replace(/<\/span>$/,()=>f+'</span>'):av(p)};const RC={common:'#9ca3af',rare:'#4ea8ff',epic:'#b76cff',legendary:'#ffc43d',mythic:'#ff2d55',divine:'#5effc8'};
/*FR3*/
const row=(p,right='')=>{const on=p.seen!=null&&p.seen<330;
 return `<div class="fx-row${on?' on':''}" data-so="player" data-id="${p.id}" style="--c:${RC[p.title&&p.title.rank]||'#7c86a8'}"><span class="fx-ava">${soAv(p)}${on?'<em></em>':''}</span><span class="fx-who"><b>${esc(p.name)}</b>${badge(p.title)}${p.seen===undefined?'':`<small>${ago(p.seen)}</small>`}</span><span class="fx-act">${right||'<i>\u203A</i>'}</span></div>`};
const note=t=>`<div class="pf-msg">${esc(t)}</div>`;
const head=t=>`<div class="pf-h">${t}</div>`;
function mark(){root.querySelectorAll('.pf-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.so===view))}
const uid=(tg&&tg.initDataUnsafe&&tg.initDataUnsafe.user||{}).id||0,KEY='frC'+uid,TTL={friends:180000,titles:600000},found={},busy={},P={};
let C={};try{C=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const keepC=()=>{try{localStorage.setItem(KEY,JSON.stringify(C))}catch(e){}};
const once=op=>busy[op]||(busy[op]=api(op).finally(()=>{delete busy[op]}));
function paint(op){
 const c=C[op];
 if(op==='titles'){titleData=c.r;paintTitles();return}
 const age=(Date.now()-c.t)/1000;
 list=c.r.list.map(p=>Object.assign({},p,{seen:p.seen==null?null:p.seen+age}));
 const n=list.filter(p=>p.status==='incoming').length;
 root.querySelector('[data-so="requests"]').innerHTML='Запросы'+(n?`<i>${n}</i>`:'');
 view==='requests'?paintRequests():paintFriends();
}
async function show(name,force){
 view=name;mark();root.classList.add('on');
 const my=++seq,op=name==='titles'?'titles':'friends',c=C[op];
 if(c)paint(op);else body.innerHTML=note('Загрузка\u2026');
 if(!force&&c&&Date.now()-c.t<TTL[op])return;
 const r=await once(op);
 if(!r.ok){if(my===seq){if(c)toast(r.error);else body.innerHTML=note(r.error)}return}
 C[op]={t:Date.now(),r};keepC();
 if(my===seq)paint(op);
}
async function prof(mine,id){
 const k=mine?'me':id,c=P[k];
 if(c&&Date.now()-c.t<120000)return c.r;
 const r=await api(mine?'me_social':'public',mine?undefined:Number(id));
 if(r.ok)P[k]={t:Date.now(),r};
 return r;
}
const dropP=()=>{for(const k in P)delete P[k]};
function applied(a,id){
 dropP();
 if(a==='set_title'){
  const d=C.titles&&C.titles.r;
  if(d){const it=d.titles.find(x=>String(x.id)===id);d.active=it?it.id:null}
 }else if(a!=='banner_remove'){
  const l=C.friends&&C.friends.r.list,i=l?l.findIndex(p=>String(p.id)===id):-1;
  if(i>=0&&a==='friend_accept')l[i].status='friend';
  else if(i>=0&&a==='friend_remove')l.splice(i,1);
  else delete C.friends;
  delete C.titles;
 }
 keepC();
 if(root.classList.contains('on'))show(view);else redraw();
}
const empty=(i,t)=>`<div class="so-empty"><span>${i}</span>${t}</div>`;
const group=(title,l,right)=>l.length?head(title+' \u00B7 '+l.length)+`<div class="so-list">${l.map(p=>row(p,right(p))).join('')}</div>`:'';
function paintFriends(){
 if(!$('#so-q'))body.innerHTML=`<input class="pf-inp" id="so-q" maxlength="32" autocomplete="off" placeholder="Найти игрока по нику"><div id="so-found" class="so-list"></div><div id="so-friends"></div>`;
 const f=list.filter(p=>p.status==='friend').sort((a,b)=>(a.seen??1e12)-(b.seen??1e12));
 const on=f.filter(p=>p.seen!=null&&p.seen<330),off=f.filter(p=>!on.includes(p));
 $('#so-friends').innerHTML=`<div class="fx-top"><div><b>${f.length}</b><small>друзей</small></div><div class="g"><b>${on.length}</b><small>в сети</small></div><button data-so="reload">\u21BB</button></div>`
  +(f.length?group('В СЕТИ',on,()=>'')+group('НЕ В СЕТИ',off,()=>''):empty('\uD83D\uDC65','Пока нет друзей.<br>Найди их по нику'));
}
function paintRequests(){
 const by=s=>list.filter(p=>p.status===s);
 body.innerHTML=group('ВХОДЯЩИЕ',by('incoming'),p=>btn('friend_accept',p.id,'\u2713','ok')+btn('friend_remove',p.id,'\u2715','alt'))
  +group('ОТПРАВЛЕННЫЕ',by('sent'),p=>btn('friend_remove',p.id,'Отмена','alt'))
  ||empty('\u2709\uFE0F','Новых запросов нет');
}

document.head.insertAdjacentHTML('beforeend',`<style id="fr-v2">
#so{background:radial-gradient(90% 40% at 0 0,#3b1d4a,transparent),radial-gradient(90% 40% at 100% 25%,#132f55,transparent),#0c0d14}
#so .pf-body{-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#so .pf-tabs{background:#ffffff0a;border:1px solid #ffffff14;border-radius:18px;padding:4px}
#so .pf-tabs button{border-radius:14px;transition:background-color .2s}
#so .pf-tabs button.on{background:linear-gradient(135deg,#ff8a4c,#ff3d6e);color:#fff}
#so .pf-tabs i{display:inline-block;min-width:17px;margin-left:5px;padding:0 4px;border-radius:9px;background:#fff;color:#ff3d6e;font:800 11px/17px sans-serif}
#so #so-q{width:100%;box-sizing:border-box;min-height:50px;margin-bottom:12px;padding:0 18px;border-radius:18px;border:1px solid #ffffff1c;background:#ffffff0d}
#so #so-q:focus{border-color:#ff6a4d;outline:0}
#so .so-top{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
#so .so-top div{padding:12px;border-radius:20px;text-align:center;border:1px solid #8b7dff44;background:linear-gradient(150deg,#1c2749,#151724)}
#so .so-top .g{border-color:#4ade8044;background:linear-gradient(150deg,#14332a,#151724)}
#so .so-top b{display:block;font-size:26px}
#so .so-top small{font-size:10px;letter-spacing:1.5px;color:var(--mut)}
#so .so-list{gap:9px}
#so .so-row{gap:12px;padding:11px 12px;border-radius:20px;border:1px solid color-mix(in srgb,var(--c) 38%,transparent);background:linear-gradient(105deg,color-mix(in srgb,var(--c) 22%,#151824),#151824 70%);content-visibility:auto;contain-intrinsic-size:auto 80px;animation:so-in .25s ease-out both;transition:transform .12s}
#so .so-row:nth-child(2){animation-delay:.04s}
#so .so-row:nth-child(3){animation-delay:.08s}
#so .so-row:nth-child(n+4){animation-delay:.12s}
#so .so-row:active{transform:scale(.975)}
#so .so-ring{position:relative;flex:none;padding:2px;border-radius:50%;border:2px solid var(--c)}
#so .so-av{width:50px;height:50px;font-size:20px}
#so .so-ring.on::before,#so .so-ring.on::after{content:'';position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;background:#4ade80;border:3px solid #151824}
#so .so-ring.on::before{animation:so-dot 1.8s ease-out infinite}
#so .so-who{display:flex;flex-direction:column;align-items:flex-start;gap:5px}
#so .so-who b{font-size:16px}
#so .tt{animation:none}
#so .so-st.on{padding:4px 8px;border-radius:99px;background:#4ade8018}
#so .so-go{flex:none;font-size:22px;color:var(--mut)}
#so .so-row .so-b{min-width:42px;min-height:42px;border-radius:14px}
#so .so-b.ok{background:linear-gradient(135deg,#34d399,#0f9f6e)}
#so .so-empty{padding:40px 20px;text-align:center;color:var(--mut);line-height:1.6}
#so .so-empty span{display:grid;place-items:center;width:76px;height:76px;margin:0 auto 14px;border-radius:26px;font-size:34px;background:#ffffff0d;border:1px solid #ffffff1c}
@keyframes so-in{from{opacity:0;transform:translateY(10px)}}
@keyframes so-dot{from{opacity:.8}to{opacity:0;transform:scale(2.4)}}
@media (prefers-reduced-motion:reduce){#so *,#so *::before{animation:none!important}}
</style>`);
let titleCat='all';
document.head.insertAdjacentHTML('beforeend',`<style>
#so-body .ui-sum{display:none}
.tl-hero{--c:#ffc43d;text-align:center;padding:18px 14px;border-radius:22px;border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:radial-gradient(90% 100% at 50% 0,color-mix(in srgb,var(--c) 28%,transparent),#161922)}
.tl-hero b{display:block;font-size:22px;color:var(--c);text-shadow:0 0 16px var(--c);margin:4px 0 10px}
.tl-hero small{color:var(--mut);font-size:11px}
.tl-bar{display:block;height:5px;border-radius:9px;background:#0008;overflow:hidden;margin:6px 0}
.tl-bar i{display:block;height:100%;background:var(--c);box-shadow:0 0 8px var(--c)}
.tl-chips{display:flex;gap:6px;overflow-x:auto;margin:10px 0;scrollbar-width:none}
.tl-chips button{flex:none;padding:8px 12px;border-radius:99px;background:var(--panel);border:1px solid var(--line);font-size:12px;font-weight:800;color:var(--mut)}
.tl-chips button.on{background:var(--acc);color:#fff}
.tl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.tl-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px;padding:14px 10px 10px;border-radius:18px;border:1px solid color-mix(in srgb,var(--c) 50%,transparent);background:linear-gradient(170deg,color-mix(in srgb,var(--c) 22%,#171a24),#171a24 65%)}
.tl-card .ic{font-size:24px;width:48px;height:48px;display:grid;place-items:center;border-radius:50%;background:#0006;border:2px solid var(--c);box-shadow:0 0 14px color-mix(in srgb,var(--c) 60%,transparent)}
.tl-card b{font-size:13px;line-height:1.25;overflow-wrap:anywhere;min-height:33px;display:grid;place-items:center}
.tl-card em{font-style:normal;font-size:9px;font-weight:800;letter-spacing:1px;color:var(--c)}
.tl-card .ft{margin-top:auto;width:100%;font-size:11px;color:var(--mut)}
.tl-card .so-b{width:100%}
.tl-card.lock .ic{filter:grayscale(1);opacity:.6;box-shadow:none}
.tl-card.tl-on{box-shadow:0 0 18px var(--c);border:2px solid var(--c)}
.tl-card.mythic{animation:tl-glow 2s ease-in-out infinite}
.tl-card.divine{border:2px solid transparent;background:linear-gradient(#171a24,#171a24) padding-box,linear-gradient(90deg,#ff5e5e,#ffd75e,#5effa0,#5ec8ff,#c45eff,#ff5e5e) border-box;background-size:100% 100%,300% 100%;animation:tl-flow 3s linear infinite}
@keyframes tl-glow{50%{box-shadow:0 0 18px var(--c)}}
@keyframes tl-flow{to{background-position:0 0,-300% 0}}
</style>`);
function paintTitles(){
 const R={common:['#9ca3af','ОБЫЧНЫЙ',1],rare:['#4ea8ff','РЕДКИЙ',2],epic:['#b76cff','ЭПИЧЕСКИЙ',3],legendary:['#ffc43d','ЛЕГЕНДАРНЫЙ',4],mythic:['#ff2d55','МИФИЧЕСКИЙ',5],divine:['#5effc8','БОЖЕСТВЕННЫЙ',6]};
 const T={packs:['🎲','Крутки'],unique:['🎴','Карты'],sales:['💰','Продажи'],friends:['👥','Друзья'],streak:['🔥','Серия']};
 const rk=t=>R[t.rank]||R.common,tp=t=>T[t.type]||['🏆','Другое'];
 const all=titleData.titles,got=all.filter(t=>t.owned).length,cur=all.find(t=>t.id===titleData.active);
 const items=all.filter(t=>t.owned===titleTab&&(titleCat==='all'||t.type===titleCat))
  .sort((a,b)=>titleTab?rk(b)[2]-rk(a)[2]:b.have/b.need-a.have/a.need);
 const card=t=>{const act=t.id===titleData.active,have=Math.min(t.have,t.need);
  return `<div class="tl-card ${esc(t.rank)}${act?' tl-on':''}${t.owned?'':' lock'}" style="--c:${rk(t)[0]}">
  <span class="ic">${tp(t)[0]}</span><b>${esc(t.name)}</b><em>${rk(t)[1]}</em>
  <div class="ft">${t.owned?(act?btn('set_title','','Снять','alt'):btn('set_title',t.id,'Надеть'))
   :`<span class="tl-bar"><i style="width:${have/t.need*100}%"></i></span>🔒 ${have} / ${t.need}`}</div></div>`};
 body.innerHTML=`<div class="tl-hero" style="--c:${cur?rk(cur)[0]:'#ffc43d'}"><small>ТВОЙ ТИТУЛ</small><b>${cur?esc(cur.name):'Не выбран'}</b>
  <span class="tl-bar"><i style="width:${all.length?got/all.length*100:0}%"></i></span><small>Открыто ${got} из ${all.length}</small></div>
 <div class="tl-chips">${[['all','✨ Все'],...Object.entries(T).map(([k,v])=>[k,v.join(' ')])].map(([k,n])=>`<button class="${titleCat===k?'on':''}" data-tcat="${k}">${n}</button>`).join('')}</div>
 <div class="so-seg"><button class="${titleTab?'on':''}" data-so="got">Полученные</button><button class="${titleTab?'':'on'}" data-so="locked">Не полученные</button></div>
 <div class="tl-grid">${items.map(card).join('')}</div>${items.length?'':note('Пусто')}`;
}
body.addEventListener('click',e=>{const t=e.target.closest('[data-tcat]');if(t){titleCat=t.dataset.tcat;paintTitles()}});
/* открываем обычный экран профиля из profile.js */
function pfClick(a,id){
 const b=document.createElement('button');b.dataset.pf=a;if(id)b.dataset.id=id;
 pf.appendChild(b);b.click();b.remove();
}
function hide(){root.classList.remove('on');seq++}
function toFriends(){
 fromFriends=false;pf.classList.add('on');pfClick('me');
 if(tg&&tg.BackButton)tg.BackButton.show();
 show('friends');
}
window.fetch=async(u,o)=>{
 const r=await rawFetch(u,o);
 if(u===URL_S&&['get','view','view_listing'].includes(JSON.parse(o.body).op))
  {const j=await r.clone().json().catch(()=>null);if(j&&j.ok)viewed=j.target}
 return r;
};
async function decorate(){
 const hero=pfBody.querySelector('.pf-hero');
 if(!hero||hero.dataset.sod||!viewed)return;
 hero.dataset.sod='1';const tok=hero.dataset.tok=String(Math.random());
 const mine=!!hero.querySelector('.pf-pen');
 const r=await prof(mine,viewed);
 if(!hero.isConnected||hero.dataset.tok!==tok)return;if(!r.ok){const n=Number(hero.dataset.try||0)+1;hero.dataset.try=n;if(n<4){delete hero.dataset.sod;setTimeout(decorate,1000*n)}else hero.dataset.ready=1;return}hero.dataset.ready=1;
 hero.insertAdjacentHTML('afterbegin',`<div class="so-ban"></div>`);
 if(r.banner)hero.firstElementChild.style.backgroundImage=`url("${r.banner}")`;
 const acts={none:btn('friend_add',viewed,'+ В друзья'),sent:btn('friend_remove',viewed,'Отменить заявку','alt'),
  incoming:btn('friend_accept',viewed,'Принять заявку'),friend:btn('friend_remove',viewed,'Удалить из друзей','alt')};
 hero.querySelector('.pf-name').insertAdjacentHTML('afterend',badge(r.title)+(mine?'':status(r.seen)));
 hero.insertAdjacentHTML('beforeend',`<div class="so-acts">${mine
  ?btn('banner','','🖼 Баннер')+(r.banner?btn('banner_remove','','Убрать баннер','alt'):'')+btn('titles','','🏆 Титулы','alt')
  :acts[r.status]}</div>`);
}
new MutationObserver(decorate).observe(pfBody,{childList:true});
const redraw=()=>{const h=pfBody.querySelector('.pf-hero');if(!h)return;
 h.querySelectorAll('.so-ban,.so-acts,.so-st,.tt').forEach(x=>x.remove());delete h.dataset.sod;decorate()};

async function action(t){
 const a=t.dataset.so,id=t.dataset.id;
 if(a==='close'){hide();redraw()}
 else if(a==='friends'||a==='requests'||a==='titles')show(a);
 else if(a==='got'||a==='locked'){titleTab=a==='got';paintTitles()}
 else if(a==='player'){hide();pfClick('user',id);fromFriends=true}
 else if(a==='reload'){if(Date.now()-(C.friends?C.friends.t:0)<20000)toast('Список свежий');else show(view,true)}
 else if(a==='banner')file.click();
 else{
  if(a==='friend_remove'&&t.textContent==='Удалить из друзей'){t.textContent='Точно удалить?';return}
  t.disabled=true;
  const r=await api(a,a==='set_title'?id:a==='banner_remove'?null:Number(id));
  if(!r.ok){toast(r.error);t.disabled=false;return}
  applied(a,id);
 }
}
root.addEventListener('click',e=>{const t=e.target.closest('[data-so]');if(t)action(t)});
pfBody.addEventListener('click',e=>{const t=e.target.closest('[data-so]');if(t)action(t)});

root.addEventListener('input',e=>{
 if(e.target.id!=='so-q')return;
 clearTimeout(timer);
 const q=e.target.value.trim();
 timer=setTimeout(async()=>{
  const none=Object.keys(found).some(k=>q.startsWith(k)&&!found[k].players.length);
  const r=q.length<2||none?{ok:true,players:[]}:found[q]||await api('search',q);if(q.length>1&&r.ok)found[q]=r;
  const box=$('#so-found');
  if(!box||$('#so-q').value.trim()!==q)return;
  box.innerHTML=!r.ok?note(r.error):r.players.length?r.players.map(p=>row(p)).join(''):q.length<2?'':note('Никого не нашли');
 },700);
});

const send=async data=>{
 toast('Загружаю баннер…');
 const r=await api('set_banner',data);
 if(!r.ok){toast(r.error);return}
 toast('Баннер обновлён');dropP();redraw();
};
file.addEventListener('change',()=>{
 const f=file.files[0];file.value='';if(!f)return;
 if(f.type==='image/gif'){
  if(f.size>307200){toast('GIF должен быть до 300 КБ');return}
  const rd=new FileReader();rd.onload=()=>send(rd.result);rd.readAsDataURL(f);return;
 }
 const url=URL.createObjectURL(f),img=new Image();
 img.onerror=()=>{URL.revokeObjectURL(url);toast('Эта картинка не открывается')};
 img.onload=()=>{
  const c=document.createElement('canvas');c.width=600;c.height=240;
  const k=Math.max(600/img.width,240/img.height),w=img.width*k,h=img.height*k;
  c.getContext('2d').drawImage(img,(600-w)/2,(240-h)/2,w,h);
  URL.revokeObjectURL(url);send(c.toDataURL('image/jpeg',.75));
 };
 img.src=url;
});

$('#pf .pf-tabs').insertAdjacentHTML('beforeend','<button id="so-open">Друзья</button>');
$('#so-open').addEventListener('click',()=>{fromFriends=false;show('friends')});

pf.addEventListener('click',e=>{
 const a=e.target.closest('[data-pf]')?.dataset.pf;
 if(a==='me'||a==='top')fromFriends=false;
 if(a==='back'&&fromFriends&&!$('#pf-sheet').classList.contains('on')){e.stopPropagation();toFriends()}
},true);
$('.who').addEventListener('click',()=>{fromFriends=false;hide()});
if(tg&&tg.BackButton)tg.BackButton.onClick(()=>{
 if(root.classList.contains('on')){hide();pf.classList.add('on');tg.BackButton.show();redraw()}
 else if(fromFriends&&!pf.classList.contains('on'))toFriends();
});
setInterval(()=>{if(!document.hidden&&(Date.now()-(window.__act||Date.now())<300000))api('ping')},300000);
api('ping');
})();
// rolls-sync
;(async()=>{
 try{
  if(state.rolls&&Date.now()-(+localStorage.getItem('rsT')||0)<21600000)return;
  const r=await fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg?tg.initData:'',op:'get'})});
  const j=await r.json();
  if(j.ok){localStorage.setItem('rsT',Date.now());state.rolls=j.profile.rolls||0;save();renderHUD()}
 }catch(e){console.error(e)}
})();
;document.head.insertAdjacentHTML('beforeend',`<style>
#pf .pf-hero:not([data-ready])::after{content:'';display:block;height:46px;margin-top:12px;border-radius:12px;background:linear-gradient(90deg,#1b1e29 25%,#2b3040 50%,#1b1e29 75%);background-size:200% 100%;animation:soLoad 1.1s linear infinite}
@keyframes soLoad{to{background-position:-200% 0}}
#pf .so-ban{box-shadow:inset 0 -44px 36px -20px rgba(18,20,28,.9)}
#pf .so-acts button{min-height:46px;transition:transform .12s,filter .12s}
#pf .so-acts button:active{transform:scale(.96);filter:brightness(1.25)}
</style>`);
;document.head.insertAdjacentHTML('beforeend',`<style id="tl-v2">
.tl-card{position:relative;overflow:hidden}
.tl-card>*{position:relative;z-index:1}
.tl-card::before{content:'';position:absolute;top:-35px;width:130px;height:130px;border-radius:50%;background:radial-gradient(var(--c),transparent 68%);opacity:.22}
.tl-card .ic{width:58px;height:64px;font-size:28px;border:0;border-radius:0;box-shadow:none;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:linear-gradient(160deg,var(--c),#171a24 75%)}
.tl-card.lock .ic{filter:saturate(.35);opacity:.75}
.tl-card em::before{display:block;font-size:11px;margin-bottom:2px;content:'★'}
.tl-card.rare em::before{content:'★★'}
.tl-card.epic em::before{content:'★★★'}
.tl-card.legendary em::before{content:'★★★★'}
.tl-card.mythic em::before{content:'★★★★★'}
.tl-card.divine em::before{content:'✦✦✦✦✦✦'}
.tl-card:is(.legendary,.mythic,.divine)::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,#ffffff24,transparent);animation:tl-shine 3.5s infinite;pointer-events:none}
@keyframes tl-shine{60%,100%{left:130%}}
.tl-hero{padding:24px 14px;box-shadow:inset 0 0 30px color-mix(in srgb,var(--c) 25%,transparent)}
.tl-hero b{font-size:27px}
.tl-hero b::before,.tl-hero b::after{content:' ✦ ';font-size:15px}
</style>`);
;document.head.insertAdjacentHTML('beforeend',`<style id="skin-v3">
#pf{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;background:radial-gradient(90% 40% at 0 0,#3b1d4a,transparent),radial-gradient(90% 40% at 100% 25%,#132f55,transparent),#0c0d14!important}
#pf .pf-tabs{background:#ffffff0a;border:1px solid #ffffff14;border-radius:18px;padding:4px}
#pf .pf-tabs button{border-radius:14px;transition:.2s}
#pf .pf-tabs button.on{background:linear-gradient(135deg,#ff8a4c,#ff3d6e)!important;box-shadow:0 6px 18px #ff4d5e55}
#pf .pf-box,#pf .pf-day{border:1px solid #ffffff17!important;border-radius:24px!important;box-shadow:inset 0 1px 0 #ffffff12,0 10px 30px #0006!important}
#pf .pf-box{background:linear-gradient(165deg,#1d2030,#12141e)}
#pf .pf-hero{overflow:hidden}
#pf .so-ban{height:160px;box-shadow:inset 0 -80px 60px -20px #191c2a!important}
#pf .pf-avw .pf-av{border:4px solid #12141e!important;box-shadow:0 0 0 3px #ff6a4d,0 0 28px #ff4d6e99!important;background-size:cover}
#pf .pf-pen{border:3px solid #12141e;box-shadow:0 4px 12px #0008}
#pf .pf-name b{font-size:26px;letter-spacing:-.3px}
#pf .pf-hero .tt{padding:6px 18px;font-size:12px;letter-spacing:.5px}
#pf .pf-bio{max-width:320px;margin-left:auto;margin-right:auto;line-height:1.55;color:#aab1c5}
#pf .so-acts{flex-wrap:nowrap;width:100%}
#pf .so-acts button{flex:1;min-height:50px;border-radius:16px!important;border:1px solid #ffffff26!important;background:linear-gradient(180deg,#ffffff1c,#ffffff08)!important;box-shadow:inset 0 1px 0 #ffffff22!important}
#pf .so-ban+*{position:relative}
#pf .pf-stats.u2 .u2-coll{border-color:#8b7dff55;background:radial-gradient(100% 140% at 100% 0,#5b2d8a88,transparent),linear-gradient(135deg,#152c52,#171a2a)}
#pf .u2-coll b{font-size:34px;letter-spacing:-1px}
#pf .u2-bar{height:12px}
#pf .u2-bar i{box-shadow:0 0 14px #b76cff}
#pf .pf-stats.u2 .u2-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#pf .pf-stats.u2 .u2-tile{gap:12px;padding:14px;border-radius:20px;box-shadow:inset 0 1px 0 #ffffff12}
#pf .u2-tile span{flex:none;width:42px;height:42px;font-size:0;display:grid;place-items:center;border-radius:14px;background:color-mix(in srgb,var(--c) 22%,transparent)}
#pf .u2-tile span::before{content:'';width:24px;height:24px;background:var(--c);-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}
#pf .u2-tile b{font-size:20px}
#pf .u2-tile:nth-child(1){--i:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'><rect x='3' y='3' width='18' height='18' rx='5'/><path d='M8 8h0M16 8h0M12 12h0M8 16h0M16 16h0' stroke-width='3'/></svg>")}
#pf .u2-tile:nth-child(2){--i:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M13 2c1 5 7 7 7 13a8 7 0 0 1-16 0c0-3 2-5 3-6 0 2 1 3 2 3 2-3 1-7 4-10z'/></svg>")}
#pf .u2-tile:nth-child(3){--i:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'><circle cx='12' cy='12' r='9'/><path d='M15 9c-1-2-6-2-6 .5s6 2 6 5-5 3-6 1M12 5.500v13'/></svg>")}
#pf .u2-tile:nth-child(4){--i:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 4h3l2 11h10l3-8H7M9 20h0M17 20h0'/></svg>")}
#pf .pf-show .pf-card{border-radius:14px;overflow:hidden;box-shadow:0 8px 18px #0008;transition:transform .15s}
#pf .pf-show .pf-card:active{transform:scale(.95)}
#pf .pf-show img{image-rendering:auto}
#pf .pf-body>*{animation:sk-in .4s ease-out both}
@keyframes sk-in{from{opacity:0;transform:translateY(12px)}}
</style>`);
;document.head.insertAdjacentHTML('beforeend',`<style id="fr-av">
#so .so-row{padding:14px}
#so .so-ring.fr{border-color:transparent}
#so .so-av.pic{--s:50px;margin:0;position:relative;border-radius:50%;overflow:visible}
#so .so-ring.on::before,#so .so-ring.on::after{z-index:3}
</style>`);
;document.head.insertAdjacentHTML('beforeend',`<style id="fx">
#app #so{background:radial-gradient(100% 45% at 50% -5%,#3a2a78,transparent),#0b0c14}
#app #so .pf-tabs{background:#ffffff0d;border:0;border-radius:99px;padding:4px}
#app #so .pf-tabs button{border-radius:99px}
#app #so .pf-tabs button.on{background:#fff;color:#171433}
#app #so #so-q{height:48px;border-radius:99px;border:1px solid #ffffff14;background:#ffffff0f;padding:0 20px}
#app #so #so-q:focus{border-color:#9d87ff;background:#ffffff17}
#so .fx-top{display:flex;align-items:center;gap:22px;margin:2px 0 14px;padding:16px 20px;border-radius:26px;background:linear-gradient(120deg,#6a4cf0,#b445d8 60%,#e8508f)}
#so .fx-top b{display:block;font-size:32px;line-height:1.1}
#so .fx-top small{font-size:12px;opacity:.85}
#so .fx-top .g b::after{content:'';display:inline-block;width:9px;height:9px;margin-left:6px;border-radius:50%;background:#6dffae;vertical-align:middle}
#so .fx-top button{margin-left:auto;width:44px;height:44px;border:0;border-radius:50%;background:#ffffff2e;color:#fff;font-size:22px}
#so .fx-row{display:flex;align-items:center;gap:8px;min-height:88px;padding:6px 12px 6px 4px;border-radius:24px;background:linear-gradient(100deg,color-mix(in srgb,var(--c) 16%,#161826),#161826 55%);box-shadow:inset 0 0 0 1px #ffffff0f;animation:so-in .25s ease-out both;transition:transform .12s}
#so .fx-row.on{box-shadow:inset 0 0 0 1px #6dffae55}
#so .fx-row:active,#so .fx-top button:active{transform:scale(.97)}
#so .fx-ava{position:relative;flex:none;display:grid;place-items:center;width:80px;height:76px}
#so .fx-ava .so-av:not(.pic){box-shadow:0 0 0 2px #161826,0 0 0 4px var(--c)}
#so .fx-ava em{position:absolute;right:12px;bottom:10px;z-index:3;width:11px;height:11px;border-radius:50%;background:#6dffae;border:3px solid #161826}
#so .fx-who{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;overflow-wrap:anywhere}
#so .fx-who b{font-size:17px}
#so .fx-who small{font-size:11px;color:var(--mut)}
#so .fx-row.on small{color:#6dffae;font-weight:800}
#so .fx-act{flex:none;display:flex;gap:6px}
#so .fx-act i{font-style:normal;font-size:24px;color:#ffffff55}
#so .fx-act .so-b{min-width:42px;min-height:42px;border-radius:50%}
#so .fx-act .so-b.alt{background:#ffffff14;border-radius:99px}
#so .pf-h{margin:12px 6px 8px;font-size:11px;letter-spacing:1.5px;color:var(--mut)}
</style>`);