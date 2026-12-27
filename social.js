(()=>{
'use strict';
const URL_S='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
async function api(op,value){
 try{
  const r=await fetch(URL_S,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg?tg.initData:'',op,value})});
  return await r.json();
 }catch(e){return{ok:false,error:'Нет связи'}}
}
document.head.insertAdjacentHTML('beforeend',`<style>
#so{position:absolute;inset:0;z-index:70;display:none;flex-direction:column;background:var(--bg)}
#so.on{display:flex}
.so-list{display:flex;flex-direction:column;gap:8px}
.so-row{display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;background:var(--panel);border:1px solid var(--line)}
.so-who{flex:1;min-width:0;text-align:left;overflow-wrap:anywhere}
.so-av{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#2a3042 center/cover;font-weight:800}
.so-b{flex:none;padding:8px 10px;border-radius:10px;background:var(--acc);color:#fff;font-weight:800;font-size:12px}
.tt{display:inline-block;padding:2px 9px;border-radius:99px;border:1px solid currentColor;font-size:11px;font-weight:800}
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
<div class="pf-top"><button class="pf-x" data-so="close">‹</button><div class="pf-tabs"><button data-so="friends">Друзья</button><button data-so="titles">Титулы</button></div></div>
<div class="pf-body" id="so-body"></div></div>`);
const root=$('#so'),body=$('#so-body');
let seq=0,mine=null,timer;

const badge=t=>t?`<span class="tt r-${t.rank}">${esc(t.name)}</span>`:'';
const av=p=>/^(https?:\/\/|data:image\/)/.test(p.avatar||'')
 ?`<span class="so-av" style="background-image:url(&quot;${esc(p.avatar)}&quot;)"></span>`
 :`<span class="so-av">${esc(String(p.name||'?')[0])}</span>`;
const btn=(a,id,text)=>`<button class="so-b" data-so="${a}" data-id="${id}">${text}</button>`;
const row=(p,buttons='')=>`<div class="so-row">${av(p)}<button class="so-who" data-so="player" data-id="${p.id}"><b>${esc(p.name)}</b><br>${badge(p.title)}</button>${buttons}</div>`;
const note=t=>`<div class="pf-msg">${esc(t)}</div>`;
const tab=name=>root.querySelectorAll('.pf-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.so===name));

async function load(op,value){
 const my=++seq;body.innerHTML=note('Загрузка…');
 const r=await api(op,value);
 if(my!==seq)return null;
 if(!r.ok){body.innerHTML=note(r.error);return null}
 return r;
}
async function friends(){
 tab('friends');
 const r=await load('friends');if(!r)return;
 const part=(title,status,buttons)=>{
  const l=r.list.filter(p=>p.status===status);
  return l.length?`<div class="pf-h">${title} · ${l.length}</div><div class="so-list">${l.map(p=>row(p,buttons(p))).join('')}</div><br>`:''};
 body.innerHTML=`<input class="pf-inp" id="so-q" maxlength="32" placeholder="🔍 Поиск по нику (от 2 букв)"><br>
 <div id="so-found" class="so-list"></div><br>
 ${part('ЗАЯВКИ','incoming',p=>btn('friend_accept',p.id,'✓')+btn('friend_remove',p.id,'✕'))}
 ${part('ДРУЗЬЯ','friend',()=>'')}
 ${part('ОТПРАВЛЕНЫ','sent',p=>btn('friend_remove',p.id,'Отмена'))}`;
}
async function player(id){
 tab('');
 const r=await load('public',Number(id));if(!r)return;
 const p=r.player;
 const act={none:btn('friend_add',p.id,'Добавить в друзья'),sent:btn('friend_remove',p.id,'Отменить заявку'),
  incoming:btn('friend_accept',p.id,'Принять заявку'),friend:btn('friend_remove',p.id,'Удалить из друзей')}[p.status];
 const cards=(p.favs||[]).map(i=>CARD_BY_ID[i]).filter(Boolean).slice(0,5);
 body.innerHTML=`<div class="pf-box pf-hero">${av(p)}<b>${esc(p.name)}</b>${badge(p.title)}<div class="pf-bio">${esc(p.bio||'')}</div>${act}</div>
 <div class="pf-stats"><div><b>${p.rolls||0}</b><small>Крутки</small></div><div><b>🔥 ${p.streak||0}</b><small>Серия</small></div></div>
 <div class="pf-show">${cards.map(c=>`<div class="pf-card"><img src="${esc(imgUrl(c))}" alt=""></div>`).join('')}</div>`;
}
async function titles(){
 tab('titles');
 const r=await load('titles');if(!r)return;
 mine=r.titles.find(t=>t.id===r.active)||null;paint();
 body.innerHTML=`<div class="so-list">${r.titles.map(t=>`<div class="so-row" style="opacity:${t.owned?1:.5}">
 <div class="so-who">${badge(t)}<br><small>${({packs:'Крутки',unique:'Уникальные карты',sales:'Продажи',friends:'Друзья',streak:'Серия дней'})[t.type]}: ${Math.min(t.have,t.need)}/${t.need}</small></div>
 ${t.id===r.active?'✅':t.owned?btn('set_title',t.id,'Выбрать'):'🔒'}</div>`).join('')}</div>`;
}
/* титул под ником в своём профиле */
function paint(){
 const pen=$('#pf-body .pf-pen');if(!pen)return;
 const name=$('#pf-body .pf-name');
 const old=$('#so-mine');
 const html=badge(mine)||'';
 if(old){if(old.innerHTML!==html)old.innerHTML=html}
 else name.insertAdjacentHTML('afterend',`<div id="so-mine">${html}</div>`);
}
new MutationObserver(paint).observe($('#pf-body'),{childList:true});

$('#pf .pf-tabs').insertAdjacentHTML('beforeend','<button id="so-open">Друзья</button>');
$('#so-open').addEventListener('click',()=>{root.classList.add('on');friends()});

const close=()=>{root.classList.remove('on');seq++};
root.addEventListener('click',async e=>{
 const t=e.target.closest('[data-so]');if(!t)return;
 const a=t.dataset.so,id=t.dataset.id;
 if(a==='close')close();
 else if(a==='friends')friends();
 else if(a==='titles')titles();
 else if(a==='player')player(id);
 else{
  t.disabled=true;
  const r=await api(a,a==='set_title'?id:Number(id));
  if(!r.ok){toast(r.error);t.disabled=false;return}
  a==='set_title'?titles():friends();
 }
});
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
if(tg&&tg.BackButton)tg.BackButton.onClick(close);
api('titles').then(r=>{if(r.ok){mine=r.titles.find(t=>t.id===r.active)||null;paint()}});
})();