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
const ago=s=>s==null?'давно не был':s<150?'● в сети':'был '+(s<3600?Math.floor(s/60)+' мин':s<86400?Math.floor(s/3600)+' ч':Math.floor(s/86400)+' дн')+' назад';
const status=s=>`<span class="so-st${s!=null&&s<150?' on':''}">${ago(s)}</span>`;
const btn=(a,id,text,cls='')=>`<button class="so-b ${cls}" data-so="${a}" data-id="${id}">${text}</button>`;
const row=(p,right='')=>`<div class="so-row">${av(p)}<button class="so-who" data-so="player" data-id="${p.id}"><b>${esc(p.name)}</b><br>${badge(p.title)}</button>${right}</div>`;
const note=t=>`<div class="pf-msg">${esc(t)}</div>`;
const head=t=>`<div class="pf-h">${t}</div>`;

function mark(){
 root.querySelectorAll('.pf-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.so===view));
}
async function show(name,keep){
 view=name;mark();root.classList.add('on');
 const my=++seq;if(!keep)body.innerHTML=note('Загрузка…');
 const r=await api(name==='titles'?'titles':'friends');
 if(my!==seq)return;
 if(!r.ok){body.innerHTML=note(r.error);return}
 if(name==='titles'){titleData=r;paintTitles();return}
 list=r.list;
 const n=list.filter(p=>p.status==='incoming').length;
 root.querySelector('[data-so="requests"]').textContent='Запросы'+(n?` (${n})`:'');
 name==='friends'?paintFriends():paintRequests();
}
function paintFriends(){
 if(!$('#so-q'))body.innerHTML=`<input class="pf-inp" id="so-q" maxlength="32" placeholder="🔍 Найти игрока (от 2 букв)"><br><div id="so-found" class="so-list"></div><div id="so-friends"></div>`;
 const f=list.filter(p=>p.status==='friend').sort((a,b)=>(a.seen??1e12)-(b.seen??1e12));
 $('#so-friends').innerHTML=head('ДРУЗЬЯ · '+f.length)+(f.length?`<div class="so-list">${f.map(p=>row(p,status(p.seen))).join('')}</div>`:note('Пока нет друзей. Найди их по нику'));
}
function paintRequests(){
 const part=(title,st,buttons)=>{
  const l=list.filter(p=>p.status===st);
  return head(title+' · '+l.length)+(l.length?`<div class="so-list">${l.map(p=>row(p,buttons(p))).join('')}</div>`:note('Пусто'))};
 body.innerHTML=part('ВХОДЯЩИЕ','incoming',p=>btn('friend_accept',p.id,'✓')+btn('friend_remove',p.id,'✕','alt'))
  +part('ОТПРАВЛЕННЫЕ','sent',p=>btn('friend_remove',p.id,'Отмена','alt'));
}
function paintTitles(){
 const names={packs:'Крутки',unique:'Уникальные карты',sales:'Продажи',friends:'Друзья',streak:'Серия дней'};
 const all=titleData.titles,got=all.filter(t=>t.owned).length;
 const items=all.filter(t=>t.owned===titleTab).sort((a,b)=>titleTab?b.need-a.need:(b.have/b.need)-(a.have/a.need));
 body.innerHTML=`<div class="so-seg"><button class="${titleTab?'on':''}" data-so="got">Полученные · ${got}</button><button class="${titleTab?'':'on'}" data-so="locked">Не полученные · ${all.length-got}</button></div>
 <div class="so-list">${items.map(t=>{const act=t.id===titleData.active;return `<div class="so-title${act?' act':''}"><div class="so-who">${badge(t)}<br>
  <small>${names[t.type]}: ${Math.min(t.have,t.need)} / ${t.need}</small>${t.owned?'':`<progress max="${t.need}" value="${Math.min(t.have,t.need)}"></progress>`}</div>
  ${!t.owned?'🔒':act?btn('set_title','','Снять','alt'):btn('set_title',t.id,'Надеть')}</div>`}).join('')||note('Пусто')}</div>`;
}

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
 hero.dataset.sod='1';
 const mine=!!hero.querySelector('.pf-pen');
 const r=await api(mine?'me_social':'public',mine?undefined:Number(viewed)).catch(()=>({ok:false}));
 if(!hero.isConnected)return;if(!r.ok){const n=Number(hero.dataset.try||0)+1;hero.dataset.try=n;if(n<4){delete hero.dataset.sod;setTimeout(decorate,1000*n)}else hero.dataset.ready=1;return}hero.dataset.ready=1;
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
 else if(a==='banner')file.click();
 else{
  if(a==='friend_remove'&&t.textContent==='Удалить из друзей'){t.textContent='Точно удалить?';return}
  t.disabled=true;
  const r=await api(a,a==='set_title'?id:a==='banner_remove'?null:Number(id));
  if(!r.ok){toast(r.error);t.disabled=false;return}
  if(root.classList.contains('on'))show(view,true);else redraw();
 }
}
root.addEventListener('click',e=>{const t=e.target.closest('[data-so]');if(t)action(t)});
pfBody.addEventListener('click',e=>{const t=e.target.closest('[data-so]');if(t)action(t)});

root.addEventListener('input',e=>{
 if(e.target.id!=='so-q')return;
 clearTimeout(timer);
 const q=e.target.value.trim();
 timer=setTimeout(async()=>{
  const r=q.length<2?{ok:true,players:[]}:await api('search',q);
  const box=$('#so-found');
  if(!box||$('#so-q').value.trim()!==q)return;
  box.innerHTML=!r.ok?note(r.error):r.players.length?r.players.map(p=>row(p)).join(''):q.length<2?'':note('Никого не нашли');
 },350);
});

const send=async data=>{
 toast('Загружаю баннер…');
 const r=await api('set_banner',data);
 if(!r.ok){toast(r.error);return}
 toast('Баннер обновлён');redraw();
};
file.addEventListener('change',()=>{
 const f=file.files[0];file.value='';if(!f)return;
 if(f.type==='image/gif'){
  if(f.size>2097152){toast('GIF должен быть до 2 МБ');return}
  const rd=new FileReader();rd.onload=()=>send(rd.result);rd.readAsDataURL(f);return;
 }
 const url=URL.createObjectURL(f),img=new Image();
 img.onerror=()=>{URL.revokeObjectURL(url);toast('Эта картинка не открывается')};
 img.onload=()=>{
  const c=document.createElement('canvas');c.width=900;c.height=360;
  const k=Math.max(900/img.width,360/img.height),w=img.width*k,h=img.height*k;
  c.getContext('2d').drawImage(img,(900-w)/2,(360-h)/2,w,h);
  URL.revokeObjectURL(url);send(c.toDataURL('image/jpeg',.85));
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
setInterval(()=>{if(!document.hidden)api('ping')},60000);
api('ping');
})();
// rolls-sync
;(async()=>{
 try{
  const r=await fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg?tg.initData:'',op:'get'})});
  const j=await r.json();
  if(j.ok){state.rolls=j.profile.rolls||0;save();renderHUD()}
 }catch(e){console.error(e)}
})();
;document.head.insertAdjacentHTML('beforeend',`<style>
#pf .pf-hero:not([data-ready])::after{content:'';display:block;height:46px;margin-top:12px;border-radius:12px;background:linear-gradient(90deg,#1b1e29 25%,#2b3040 50%,#1b1e29 75%);background-size:200% 100%;animation:soLoad 1.1s linear infinite}
@keyframes soLoad{to{background-position:-200% 0}}
#pf .so-ban{box-shadow:inset 0 -44px 36px -20px rgba(18,20,28,.9)}
#pf .so-acts button{min-height:46px;transition:transform .12s,filter .12s}
#pf .so-acts button:active{transform:scale(.96);filter:brightness(1.25)}
</style>`);