(()=>{
const URL_P='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
let data=null, mine=true, picked=[], armed='';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const img=id=>encodeURI('cards/'+id);
const cardName=id=>id.split('/').pop().replace(/\.\w+$/,'');

const css=document.createElement('style');
css.textContent=`
#pfBtn{position:fixed;right:12px;bottom:110px;z-index:50;width:48px;height:48px;border-radius:50%;border:2px solid #ff7a45;background:#1b1f2a;font-size:22px}
#pf{position:fixed;inset:0;z-index:99999;background:#10131b;color:#fff;overflow:auto;padding:16px 16px 40px;display:none}
#pf button{background:#262b39;color:#fff;border:0;border-radius:10px;padding:10px 14px;font:inherit}
#pf .main{background:#ff6b3d}
#pf input[type=text]{width:100%;box-sizing:border-box;background:#1b1f2a;color:#fff;border:1px solid #333a4d;border-radius:10px;padding:10px;margin:6px 0;font:inherit}
#pf .box{background:#181c26;border-radius:14px;padding:12px;margin-top:12px}
#pf .ava{width:92px;height:92px;border-radius:50%;object-fit:cover;background:#333;display:block;margin:0 auto}
#pf .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
#pf .grid img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:6px;border:2px solid transparent;box-sizing:border-box}
#pf .grid img.on{border-color:#ff7a45}
#pf .row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0}
#pfMsg{position:fixed;left:16px;right:16px;top:16px;z-index:100000;background:#2b3040;color:#fff;padding:12px;border-radius:12px;text-align:center;display:none}`;
document.head.appendChild(css);
document.body.insertAdjacentHTML('beforeend','<button id="pfBtn">👤</button><div id="pf"></div><div id="pfMsg"></div>');
const box=document.getElementById('pf'), msgEl=document.getElementById('pfMsg');
let timer;
function msg(t){msgEl.textContent=t;msgEl.style.display='block';clearTimeout(timer);timer=setTimeout(()=>msgEl.style.display='none',2500)}

async function api(op,value){
  try{
    const r=await fetch(URL_P,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({initData:window.Telegram?.WebApp?.initData||'',op,value})});
    const j=await r.json();
    if(!j.ok)msg(j.error||j.message||'Ошибка сервера');
    return j;
  }catch(e){msg('Нет связи с сервером');return{ok:false}}
}
async function load(op,value){
  const j=await api(op,value);
  if(!j.ok)return false;
  data=j.profile;mine=j.mine;draw();
  if(j.reward)msg('+'+j.reward+' монет!');
  return true;
}
function refreshGame(){try{if(typeof sync==='function')sync()}catch(e){}}

function draw(){
  const p=data, xp=p.rolls+p.cards*20, lvl=1+Math.floor(Math.sqrt(xp/10));
  const title=lvl>=30?'Легенда':lvl>=20?'Мастер':lvl>=10?'Коллекционер':lvl>=5?'Охотник':'Новичок';
  box.innerHTML=`
  <div class="row"><button data-a="close">✕ Закрыть</button><button data-a="${mine?'top':'me'}">${mine?'🏆 Топ':'👤 Мой профиль'}</button></div>
  <img class="ava" src="${esc(p.avatar||'')}">
  <h2 style="text-align:center;margin:8px 0 0">${esc(p.name)}</h2>
  <div style="text-align:center;opacity:.7">${title} · уровень ${lvl}</div>
  <div style="text-align:center;margin-top:6px">${esc(p.bio)}</div>
  <div class="box"><b>Витрина</b><div class="grid" style="margin-top:8px">${p.favs.map(id=>`<img src="${img(id)}" title="${esc(cardName(id))}">`).join('')||'<span style="grid-column:1/-1;opacity:.6">Пусто</span>'}</div>
    ${mine?'<button data-a="pick" style="margin-top:8px">Выбрать карты</button>':''}</div>
  <div class="box">
    <div class="row">Коллекция<b>${p.cards} / ${p.total}</b></div>
    <div class="row">Круток<b>${p.rolls}</b></div>
    <div class="row">Продано / куплено<b>${p.sold} / ${p.bought}</b></div></div>
  ${mine?`
  <div class="box"><div class="row">Серия: ${p.streak} дн.<button class="main" data-a="daily">${p.daily?'🎁 Забрать награду':'Приходи завтра'}</button></div></div>
  <div class="box"><b>Аватарка</b><br><input type="file" id="pfFile" accept="image/*" style="margin-top:8px"></div>
  <div class="box"><b>Никнейм</b><input type="text" id="pfNick" maxlength="16" placeholder="Новый ник">
    <button class="main" data-a="nick">Сменить за ${p.price} 💎</button></div>
  <div class="box"><b>О себе</b><input type="text" id="pfBio" maxlength="80" value="${esc(p.bio)}"><button data-a="bio">Сохранить</button></div>`:''}`;
  const f=document.getElementById('pfFile');
  if(f)f.onchange=()=>avatar(f.files[0]);
}

function avatar(file){
  if(!file)return;
  const i=new Image();
  i.onload=async()=>{
    const c=document.createElement('canvas');c.width=c.height=128;
    const s=Math.min(i.width,i.height), g=c.getContext('2d');
    g.fillStyle='#000';g.fillRect(0,0,128,128);
    g.drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,128,128);
    URL.revokeObjectURL(i.src);
    if(await load('avatar',c.toDataURL('image/jpeg',.8))){msg('Аватарка обновлена');refreshGame()}
  };
  i.onerror=()=>msg('Не получилось открыть картинку');
  i.src=URL.createObjectURL(file);
}

function picker(){
  box.innerHTML=`<div class="row"><button data-a="me">← Назад</button><b>${picked.length} / 5</b><button class="main" data-a="save">Сохранить</button></div>
  <div class="grid">${data.owned.map(id=>`<img loading="lazy" data-a="card" data-id="${esc(id)}" class="${picked.includes(id)?'on':''}" src="${img(id)}">`).join('')}</div>`;
}

async function top(){
  const j=await api('top');
  if(!j.ok)return;
  box.innerHTML=`<div class="row"><button data-a="me">← Назад</button><b>Топ коллекционеров</b></div>
  ${j.top.map((u,n)=>`<div class="box row" data-a="view" data-id="${esc(u.id)}"><span>${n+1}. ${esc(u.name)}</span><b>${u.cards} карт</b></div>`).join('')}`;
}

document.getElementById('pfBtn').onclick=async e=>{e.stopPropagation();if(await load('get'))box.style.display='block'};

box.addEventListener('click',async e=>{
  e.stopPropagation();
  const t=e.target.closest('[data-a]');
  if(!t)return;
  const a=t.dataset.a, id=t.dataset.id;
  if(a==='close')box.style.display='none';
  if(a==='me')load('get');
  if(a==='top')top();
  if(a==='view')load('view',id);
  if(a==='pick'){picked=[...data.favs];picker()}
  if(a==='card'){
    if(picked.includes(id))picked=picked.filter(x=>x!==id);
    else if(picked.length<5)picked.push(id);
    else return msg('Максимум 5 карт');
    const y=box.scrollTop;picker();box.scrollTop=y;
  }
  if(a==='save')load('favs',picked);
  if(a==='daily'&&data.daily&&await load('daily'))refreshGame();
  if(a==='bio'&&await load('bio',document.getElementById('pfBio').value))msg('Сохранено');
  if(a==='nick'){
    const v=document.getElementById('pfNick').value.trim();
    if(armed!==v){armed=v;return msg('Нажми ещё раз: спишется '+data.price+' 💎')}
    armed='';
    if(await load('nick',v)){msg('Ник изменён');refreshGame()}
  }
});
})();