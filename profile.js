(()=>{
'use strict';
const URL_P='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const user=tg&&tg.initDataUnsafe&&tg.initDataUnsafe.user;
const MYID=user?String(user.id):'';
const TGPHOTO=ME.avatar;
const isImg=u=>/^(https?:\/\/|data:image\/)/.test(u||'');

async function api(op,value){
 try{
  const r=await fetch(URL_P,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg?tg.initData:'',op,value})});
  const j=await r.json();(function(d){if(d&&d.idz){var a=[];for(var k in d.idz)d.idz[k].split("|").forEach(function(n){a.push(k+n)});d.ids=a.sort();delete d.idz}if(d&&d.idh){var m={};for(var i=0;i<d.idh.length;i+=4)m[d.idh.substr(i,4)]=1;d.ids=CARDS.map(function(c){return c.id}).filter(function(s){var h=0;for(var j=0;j<s.length;j++)h=(h*131+s.charCodeAt(j))%16777216;return m[btoa(String.fromCharCode(h>>16,(h>>8)&255,h&255))]});delete d.idh}})(j&&j.data||j);
  return j&&j.ok?j:{ok:false,error:(j&&j.error)||'Ошибка сервера'};
 }catch(e){return{ok:false,error:'Нет связи'}}
}

/* аватарки из галереи видны во всей игре */
const oldAva=avaHTML;
avaHTML=function(name,url,sz){
 if(!/^data:image\//.test(url||''))return oldAva(name,url,sz);
 const s=sz||28;
 return `<span class="av" style="width:${s}px;height:${s}px;background-size:cover;background-position:center;background-image:url(&quot;${esc(url)}&quot;)"></span>`};

function applyMe(pr){
 ME.name=pr.name||ME.name;
 ME.avatar=pr.avatar||TGPHOTO;
 $('#nick').textContent=ME.name;
 const a=$('#ava');
 if(isImg(ME.avatar)){a.style.backgroundImage=`url("${ME.avatar}")`;a.style.backgroundSize='cover';a.style.backgroundPosition='center'}
 renderMarket(false)}

document.head.insertAdjacentHTML('beforeend',`<style>
.who{cursor:pointer}
#modal .seller{cursor:pointer}
#modal .seller .si small::after{content:' · профиль ›';color:var(--ice)}
#pf{position:absolute;inset:0;z-index:65;display:none;flex-direction:column;background:radial-gradient(120% 50% at 50% 0,#2a1b2b,transparent 70%),var(--bg)}
#pf.on{display:flex}
.pf-top{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top) + 10px) 12px 10px}
.pf-x{flex:none;width:38px;height:38px;border-radius:12px;background:var(--panel);border:1px solid var(--line);font-size:18px}
.pf-tabs{flex:1;display:flex;gap:4px;padding:4px;border-radius:14px;background:#0e1017;border:1px solid var(--line)}
.pf-tabs button{flex:1;height:32px;border-radius:10px;font-size:13px;font-weight:800;color:var(--mut)}
.pf-tabs button.on{color:#fff;background:linear-gradient(135deg,#ff8a4c,#e8441b)}
.pf-body{flex:1;overflow-y:auto;overflow-x:hidden;padding:0 12px calc(env(safe-area-inset-bottom) + 20px)}
.pf-box{margin-bottom:10px;padding:14px;border-radius:18px;background:var(--panel);border:1px solid var(--line)}
.pf-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:11px;font-weight:800;letter-spacing:.1em;color:var(--mut)}
.pf-h button{font-size:12px;font-weight:800;color:var(--acc2);letter-spacing:0}
.pf-hero{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px}
.pf-avw{position:relative}
.pf-av{display:grid;place-items:center;border-radius:50%;background-size:cover;background-position:center;font-weight:800;border:3px solid var(--acc);box-shadow:0 0 22px rgba(255,100,55,.4);background-color:#2a3042;flex:none}
.pf-pen{position:absolute;right:-2px;bottom:-2px;width:34px;height:34px;border-radius:50%;background:var(--acc);border:3px solid var(--panel);font-size:14px}
.pf-name{display:flex;align-items:center;justify-content:center;gap:8px;max-width:100%}
.pf-name b{font-size:22px;font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pf-name button{flex:none;width:30px;height:30px;border-radius:10px;background:rgba(255,255,255,.07);font-size:13px}
.pf-fire{flex:none;padding:3px 9px;border-radius:99px;font-size:13px;font-weight:800;background:rgba(255,120,40,.16);border:1px solid rgba(255,140,60,.4)}
.pf-bio{font-size:13px;color:var(--mut);line-height:1.5;overflow-wrap:anywhere}
.pf-btn{width:100%;height:46px;border-radius:14px;font-weight:800;background:linear-gradient(135deg,#ff8a4c,#e8441b)}
.pf-btn:disabled{opacity:.45}
.pf-day{margin-bottom:10px}
.pf-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}
.pf-stats div{padding:11px 4px;border-radius:14px;background:var(--panel);border:1px solid var(--line);text-align:center}
.pf-stats b{display:block;font-family:'JetBrains Mono',monospace;font-size:15px}
.pf-stats small{font-size:10px;color:var(--mut)}
.pf-rar{display:grid;grid-template-columns:76px minmax(0,1fr) 44px;align-items:center;gap:8px;margin-top:7px;font-size:12px;font-weight:700}
.pf-rar span{height:6px;border-radius:9px;background:rgba(0,0,0,.45);overflow:hidden}
.pf-rar i{display:block;height:100%;background:var(--rc)}
.pf-rar em{font-style:normal;text-align:right;color:var(--mut);font-family:'JetBrains Mono',monospace;font-size:11px}
.pf-show{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.pf-card{position:relative;aspect-ratio:2/3;border-radius:9px;overflow:hidden;display:grid;place-items:center;color:var(--mut);background:#10131b;border:1px dashed rgba(255,255,255,.14)}
.pf-card.f{border:1.5px solid var(--rc)}
.pf-card img{width:100%;height:100%;object-fit:cover}
.pf-com{display:flex;gap:9px;padding:10px 0;border-top:1px solid var(--line)}
.pf-com>div{flex:1;min-width:0}
.pf-com b{font-size:13px}
.pf-com small{font-size:10px;color:var(--mut);margin-left:6px}
.pf-com p{font-size:13px;line-height:1.45;overflow-wrap:anywhere;white-space:pre-wrap}
.pf-del{align-self:start;color:var(--mut);padding:2px 6px}
.pf-inp{display:block;width:100%;padding:11px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--line);color:var(--txt);font:inherit;font-size:14px;resize:none;outline:none}
.pf-send{display:flex;align-items:center;justify-content:space-between;margin:8px 0;font-size:11px;color:var(--mut)}
.pf-send button{height:34px;padding:0 16px;border-radius:10px;background:var(--acc);color:#fff;font-weight:800}
.pf-pod{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:end;margin:8px 0 12px}
.pf-pl{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px;min-width:0;border-radius:18px 18px 12px 12px;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 28%,#161922),#161922);border:1px solid var(--c)}
.pf-pl.p1{min-height:190px;justify-content:center}
.pf-pl.p2{min-height:164px;justify-content:center}
.pf-pl.p3{min-height:148px;justify-content:center}
.pf-pl .pf-av{border-color:var(--c);box-shadow:0 0 14px var(--c)}
.pf-pl b{width:100%;text-align:center;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pf-pl small{font-size:11px;color:var(--mut)}
.pf-pl strong{font-size:24px;line-height:1}
.pf-li{display:flex;align-items:center;gap:10px;width:100%;margin-bottom:6px;padding:9px 12px;border-radius:14px;background:var(--panel);border:1px solid var(--line);text-align:left}
.pf-li.me{border-color:var(--acc);background:#2a1c1c}
.pf-li i{width:28px;font-style:normal;font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--mut)}
.pf-li b{flex:1;min-width:0;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pf-li em{font-style:normal;font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--ice)}
.pf-my{position:sticky;bottom:0;margin-top:10px;box-shadow:0 -8px 20px var(--bg)}
.pf-msg{padding:40px 10px;text-align:center;color:var(--mut);font-size:13px}
#pf-sheet{position:absolute;inset:0;z-index:3;display:none;align-items:flex-end;background:rgba(5,6,9,.75)}
#pf-sheet.on{display:flex}
.pf-dlg{width:100%;max-height:85%;overflow-y:auto;padding:16px 14px calc(env(safe-area-inset-bottom) + 14px);border-radius:20px 20px 0 0;background:var(--panel);display:flex;flex-direction:column;gap:10px}
.pf-dlg h3{font-size:19px}
.pf-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.pf-grid .pf-card.sel{outline:3px solid var(--ice)}
.pf-grid .pf-card.sel::after{content:'✓';position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:var(--ice);color:#071018;font-weight:800;display:grid;place-items:center}
.pf-big{width:100%;max-height:65dvh;object-fit:contain}
</style>`);

$('#app').insertAdjacentHTML('beforeend',`<div id="pf">
<div class="pf-top"><button class="pf-x" data-pf="back">‹</button><div class="pf-tabs"><button data-pf="me">Профиль</button><button data-pf="top">Лидеры</button></div></div>
<div class="pf-body" id="pf-body"></div><div id="pf-sheet"></div><input type="file" id="pf-file" accept="image/*" hidden></div>`);
const root=$('#pf'),body=$('#pf-body'),sheet=$('#pf-sheet'),file=$('#pf-file');

let view='me',target=MYID,data=null,fromTop=false,seq=0,picks=[],busy=false;

const av=(name,url,s)=>isImg(url)
 ?`<span class="pf-av" style="width:${s}px;height:${s}px;background-image:url(&quot;${esc(url)}&quot;)"></span>`
 :`<span class="pf-av" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.4)}px">${esc(String(name||'?').charAt(0).toUpperCase())}</span>`;
const ago=t=>{const s=Date.now()/1000-t;return s<60?'сейчас':s<3600?Math.floor(s/60)+' мин':s<86400?Math.floor(s/3600)+' ч':Math.floor(s/86400)+' дн'};
const msg=t=>{body.innerHTML=`<div class="pf-msg">${esc(t)}</div>`};
const tabs=()=>root.querySelectorAll('.pf-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.pf===(view==='top'||fromTop?'top':view==='me'?'me':'')));

function open(){
 closeModal();stopAuto();root.classList.add('on');
 if(tg&&tg.BackButton)tg.BackButton.show()}
function close(){
 root.classList.remove('on');sheet.classList.remove('on');seq++;
 if(tg&&tg.BackButton)tg.BackButton.hide()}
function back(){
 if(sheet.classList.contains('on')){sheet.classList.remove('on');return}
 if(view==='user'&&fromTop){showTop();return}
 close()}

async function showProfile(op,value,keep){
 const my=++seq,y=keep?body.scrollTop:0;
 if(!keep){view=op==='get'?'me':'user';tabs();msg('Загрузка…')}
 const r=await api(op,value);
 if(my!==seq)return;
 if(!r.ok){msg(r.error);return}
 data=r;target=r.target;view=target===MYID?'me':'user';tabs();
 if(view==='me')applyMe(r.profile);
 render();body.scrollTop=y;loadComments(my)}
const reload=()=>showProfile(view==='me'?'get':'view',view==='me'?undefined:target,true);

function cardBtn(id){
 const c=CARD_BY_ID[id];
 return c?`<button class="pf-card f" style="--rc:${RCOL[c.rarity]}" data-pf="zoom" data-id="${esc(id)}"><img src="${esc(imgUrl(c))}" alt="${esc(c.name)}"></button>`:'<div class="pf-card">+</div>'}

function render(){
 const p=data.profile,mine=view==='me',ids=new Set((data.ids||[]).filter(i=>CARD_BY_ID[i]));
 const favs=(p.favs||[]).filter(i=>ids.has(i)).slice(0,15);
 const rar=RARS.map(r=>{const all=CARDS.filter(c=>c.rarity===r),n=all.filter(c=>ids.has(c.id)).length;
  return `<div class="pf-rar" data-pf="rar" data-id="${r}" style="--rc:${RCOL[r]}">${RNAME[r]}<span><i style="width:${all.length?n/all.length*100:0}%"></i></span><em>${n}/${all.length}</em></div>`}).join('');
 body.innerHTML=`
 <div class="pf-box pf-hero">
  <div class="pf-avw">${av(p.name,p.avatar,108)}${mine?'<button class="pf-pen" data-pf="photo">✏️</button>':''}</div>
  <div class="pf-name"><b>${esc(p.name)}</b>${mine?'<button data-pf="nick">✏️</button>':''}<span class="pf-fire">🔥 ${data.fire||0}</span></div>
  <div class="pf-bio">${esc(p.bio||(mine?'Расскажи о себе':''))}${mine?' <button data-pf="bio">✏️</button>':''}</div>
 </div>
 ${mine?`<button class="pf-btn pf-day" data-pf="daily"${data.can_daily?'':' disabled'}>${data.can_daily?'🎁 Забрать ежедневную награду':'Награда получена · приходи завтра'}</button>`:''}
 <div class="pf-stats">
  <div><b>${ids.size}/${CARDS.length}</b><small>Карты</small></div>
  <div><b>${Math.floor(ids.size/CARDS.length*100)}%</b><small>Коллекция</small></div>
  <div><b>${fmt(p.rolls||0)}</b><small>Крутки</small></div>
  <div><b>${fmt(p.sold||0)}</b><small>Продано</small></div>
  <div><b>${fmt(p.bought||0)}</b><small>Куплено</small></div>
  <div><b>🔥 ${data.fire||0}</b><small>Серия дней</small></div>
 </div>
 <div class="pf-box"><div class="pf-h">ВИТРИНА ${mine?'<button data-pf="favs">Изменить</button>':''}</div>
  <div class="pf-show">${favs.map(i=>cardBtn(i)).join('')||'<div class="pf-msg">Витрина пуста</div>'}</div></div>
 <div class="pf-box"><div class="pf-h">РЕДКОСТИ</div>${rar}</div>
 <div class="pf-box"><div class="pf-h">КОММЕНТАРИИ</div>
  <textarea class="pf-inp" id="pf-text" rows="2" maxlength="200" placeholder="Написать комментарий…"></textarea>
  <div class="pf-send"><span id="pf-len">0/200</span><button data-pf="send">Отправить</button></div>
  <div id="pf-coms"><div class="pf-msg">Загрузка…</div></div></div>`}

async function loadComments(my){
 const r=await api('comments',target),box=$('#pf-coms');
 if(my!==seq||!box)return;
 if(!r.ok){box.innerHTML=`<div class="pf-msg">${esc(r.error)}</div>`;return}
 box.innerHTML=r.list.length?r.list.map(c=>`<div class="pf-com">
  <button data-pf="user" data-id="${esc(c.author)}">${av(c.name,c.avatar,34)}</button>
  <div><b>${esc(c.name||'Player')}</b><small>${ago(c.t)}</small><p>${esc(c.body)}</p></div>
  ${c.author===MYID||target===MYID?`<button class="pf-del" data-pf="del" data-id="${c.id}">✕</button>`:''}</div>`).join(''):'<div class="pf-msg">Пока нет комментариев</div>'}

async function showTop(){
 const my=++seq;view='top';fromTop=false;tabs();msg('Загрузка…');
 const r=await api('board');
 if(my!==seq)return;
 if(!r.ok){msg(r.error);return}
 const col=['#f5b83d','#b9c4d6','#d08a55'];
 const lbAv=(u,s)=>{const f=u.frame&&window.lkRing?window.lkRing(u.frame):"";return `<span class="pic lb-a${f?" fr":""}" style="--s:${s}px">${av(u.name,u.avatar,s)}${f}</span>`};const pod=[1,0,2].map(i=>{const u=r.list[i];if(!u)return '<div></div>';
  return `<button class="pf-pl p${i+1}" style="--c:${col[i]}" data-pf="user" data-id="${esc(u.id)}"><strong>${['🥇','🥈','🥉'][i]}</strong>${lbAv(u,i?56:72)}<b>${esc(u.name)}</b><small>${u.cards} карт</small></button>`}).join('');
 const row=(u,cls='')=>`<button class="pf-li${cls}" data-pf="user" data-id="${esc(u.id)}"><i>${u.rank}</i>${lbAv(u,40)}<b>${esc(u.name)}</b><em>${u.cards}/${CARDS.length}</em></button>`;
 body.innerHTML=`<div class="pf-pod">${pod}</div>${r.list.slice(3).map(u=>row(u,u.id===MYID?' me':'')).join('')}
 ${r.me&&!r.list.some(u=>u.id===MYID)?`<div class="pf-my">${row({id:MYID,rank:r.me.rank,name:ME.name+' (ты)',avatar:ME.avatar,cards:r.me.cards},' me')}</div>`:''}`;
 body.scrollTop=0}

function dialog(html){sheet.innerHTML=`<div class="pf-dlg">${html}</div>`;sheet.classList.add('on')}
const cancel='<button data-pf="shut" style="height:36px;color:var(--mut)">Отмена</button>';

function drawPicker(){
 const list=(data.ids||[]).filter(i=>CARD_BY_ID[i]).sort((a,b)=>RI[CARD_BY_ID[b].rarity]-RI[CARD_BY_ID[a].rarity]);
 const d=sheet.querySelector('.pf-dlg'),y=d?d.scrollTop:0;
 dialog(`<h3>Витрина · ${picks.length}/15</h3><div class="pf-grid">${list.map(i=>`<button class="pf-card f${picks.includes(i)?' sel':''}" style="--rc:${RCOL[CARD_BY_ID[i].rarity]}" data-pf="pick" data-id="${esc(i)}"><img loading="lazy" src="${esc(imgUrl(CARD_BY_ID[i]))}" alt=""></button>`).join('')}</div>${list.length?'':'<div class="pf-msg">Сначала выбей карты</div>'}<button class="pf-btn" data-pf="savefavs">Сохранить</button>${cancel}`);
 sheet.querySelector('.pf-dlg').scrollTop=y}

document.head.insertAdjacentHTML('beforeend',`<style>
#app #pf #pf-sheet{z-index:10}
.pf-lock img{filter:grayscale(1) brightness(.3)}
.pf-lock::after{content:'\\1F512';position:absolute;font-size:20px}
</style>`);
function drawRar(r){
 const ids=new Set(data.ids||[]),all=CARDS.filter(c=>c.rarity===r),have=all.filter(c=>ids.has(c.id));
 const list=have.concat(all.filter(c=>!ids.has(c.id)));
 dialog(`<h3 style="color:${RCOL[r]}">${RNAME[r]} · ${have.length}/${all.length}</h3><div class="pf-grid">${list.map(c=>ids.has(c.id)
  ?`<button class="pf-card f" style="--rc:${RCOL[r]}" data-pf="rzoom" data-id="${esc(c.id)}"><img loading="lazy" src="${esc(imgUrl(c))}" alt="${esc(c.name)}"></button>`
  :`<div class="pf-card pf-lock"></div>`).join('')}</div><button class="pf-btn" data-pf="shut">Закрыть</button>`)}
function rarZoom(id){
 const c=CARD_BY_ID[id];
 dialog(`<img class="pf-big" src="${esc(imgUrl(c))}" alt=""><h3 style="text-align:center">${esc(c.name)}</h3><button class="pf-btn" data-pf="rar" data-id="${c.rarity}">Назад</button>`)}
async function save(op,value,done){
 if(busy)return false;busy=true;
 const r=await api(op,value);busy=false;
 if(!r.ok){toast(r.error);SFX.error();return false}
 sheet.classList.remove('on');haptic('notify');
 if(done)toast(done);
 await reload();return r}

root.addEventListener('click',async e=>{
 if(e.target===sheet){sheet.classList.remove('on');return}
 const t=e.target.closest('[data-pf]');if(!t)return;
 const a=t.dataset.pf,id=t.dataset.id;
 if(a==='back')back();
 else if(a==='shut')sheet.classList.remove('on');
 else if(a==='me'){fromTop=false;showProfile('get')}
 else if(a==='top')showTop();
 else if(a==='user'){fromTop=view==='top'||fromTop;showProfile('view',id)}
 else if(a==='photo')file.click();
 else if(a==='nick'){
  const price=data.profile.price;
  dialog(`<h3>Новый ник</h3><input class="pf-inp" id="pf-nick" maxlength="16" value="${esc(data.profile.name)}"><small style="color:var(--mut)">3–16 символов. Цена: 💎 ${price}</small><button class="pf-btn" data-pf="savenick">Сменить за 💎 ${price}</button>${cancel}`)}
 else if(a==='savenick'){if(await save('nick',$('#pf-nick').value.trim(),'Ник изменён'))sync()}
 else if(a==='bio')dialog(`<h3>О себе</h3><textarea class="pf-inp" id="pf-bio" rows="3" maxlength="80">${esc(data.profile.bio||'')}</textarea><button class="pf-btn" data-pf="savebio">Сохранить</button>${cancel}`);
 else if(a==='savebio')save('bio',$('#pf-bio').value.trim(),'Сохранено');
 else if(a==='favs'){picks=(data.profile.favs||[]).filter(i=>(data.ids||[]).includes(i));drawPicker()}
 else if(a==='pick'){
  if(picks.includes(id))picks=picks.filter(x=>x!==id);
  else if(picks.length<15)picks.push(id);
  else{toast('Максимум 15 карт');return}
  drawPicker()}
 else if(a==='savefavs')save('favs',picks,'Витрина обновлена');
 else if(a==='rar')drawRar(id); else if(a==='rzoom')rarZoom(id); else if(a==='zoom'){const c=CARD_BY_ID[id];dialog(`<img class="pf-big" src="${esc(imgUrl(c))}" alt=""><h3 style="text-align:center">${esc(c.name)}</h3>${cancel.replace('Отмена','Закрыть')}`)}
 else if(a==='daily'){t.disabled=true;const r=await save('daily');if(r){toast('Получено 🪙 '+(r.reward||''));sync()}}
 else if(a==='send'){
  const text=$('#pf-text').value.trim();if(!text||busy)return;busy=true;
  const r=await api('comment_add',target+'|'+text);busy=false;
  if(!r.ok){toast(r.error);return}
  $('#pf-text').value='';$('#pf-len').textContent='0/200';loadComments(seq)}
 else if(a==='del'){
  if(t.textContent!=='Удалить?'){t.textContent='Удалить?';return}
  const r=await api('comment_del',id);
  if(!r.ok){toast(r.error);return}
  loadComments(seq)}
});
root.addEventListener('input',e=>{if(e.target.id==='pf-text')$('#pf-len').textContent=e.target.value.length+'/200'});

file.addEventListener('change',()=>{
 const f=file.files[0];file.value='';if(!f)return;
 const url=URL.createObjectURL(f),img=new Image();
 img.onerror=()=>{URL.revokeObjectURL(url);toast('Эта картинка не открывается')};
 img.onload=()=>{
  const c=document.createElement('canvas'),x=c.getContext('2d'),m=Math.min(img.width,img.height);
  c.width=c.height=80;x.imageSmoothingQuality='high';x.fillStyle='#161922';x.fillRect(0,0,80,80);
  x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,80,80);
  URL.revokeObjectURL(url);
  let q=.7,out=c.toDataURL('image/jpeg',q);
  while(out.length>6000&&q>.3){q-=.1;out=c.toDataURL('image/jpeg',q)}
  save('avatar',out,'Аватар обновлён')};
 img.src=url});

$('.who').addEventListener('click',()=>{open();fromTop=false;showProfile('get')});
$('#modal').addEventListener('click',e=>{
 if(!e.target.closest('.seller')||!inspect||!inspect.ctx.lid)return;
 const lid=inspect.ctx.lid;open();fromTop=false;showProfile('view_listing',lid)});
if(tg&&tg.BackButton)tg.BackButton.onClick(back);

api('get').then(r=>{if(r.ok)applyMe(r.profile)});
})();
;document.head.insertAdjacentHTML('beforeend',`<style id="lb-v2">
#app #pf#pf .u2-top h3{font-size:23px;font-weight:900;background:linear-gradient(180deg,#fff3b0,#f5a623);-webkit-background-clip:text;background-clip:text;color:transparent}
#app #pf#pf .pf-pod{position:relative;isolation:isolate;gap:7px;margin:14px 0 16px}
#app #pf#pf .pf-pod::before{content:'';position:absolute;z-index:-1;left:50%;top:80px;width:360px;height:360px;margin:-180px;border-radius:50%;background:repeating-conic-gradient(#ffd75e26 0 9deg,transparent 9deg 30deg);-webkit-mask:radial-gradient(#000 20%,transparent 68%);mask:radial-gradient(#000 20%,transparent 68%);animation:lb-spin 30s linear infinite}
#app #pf#pf .pf-pl{justify-content:flex-end;gap:7px;padding:10px 4px 0;border-radius:22px 22px 14px 14px;border:1.5px solid color-mix(in srgb,var(--c) 75%,transparent);background:linear-gradient(180deg,color-mix(in srgb,var(--c) 34%,#14161f),#14161f 75%);box-shadow:0 10px 24px #0007,inset 0 1px 0 #ffffff30}
#app #pf#pf .pf-pl.p1{min-height:228px;box-shadow:0 0 28px #f5b83d66,inset 0 1px 0 #ffffff50}
#app #pf#pf .pf-pl.p2{min-height:192px}
#app #pf#pf .pf-pl.p3{min-height:176px}
#app #pf#pf .pf-pl strong{display:none}
#app #pf#pf .pf-pl b{font-size:13px;font-weight:900}
#app #pf#pf .pf-pl small{padding:3px 10px;border-radius:99px;font-weight:800;color:var(--c);background:#0007}
#app #pf#pf .pf-pl::after{content:'2';display:block;width:100%;margin-top:3px;font:900 28px/42px sans-serif;text-align:center;color:#14161f;border-radius:10px 10px 12px 12px;background:linear-gradient(180deg,var(--c),color-mix(in srgb,var(--c) 45%,#14161f))}
#app #pf#pf .pf-pl.p1::after{content:'1';font-size:36px;line-height:58px}
#app #pf#pf .pf-pl.p3::after{content:'3';line-height:32px}
#app #pf#pf .lb-a{position:relative;flex:none;margin:0;background:none;overflow:visible;border-radius:50%}
#app #pf#pf .lb-a.fr .pf-av{border-color:transparent;box-shadow:none}
#app #pf#pf .pf-li{gap:12px;margin-bottom:8px;padding:11px 14px 13px 10px;border-radius:18px;border:1px solid #ffffff14;background:linear-gradient(100deg,#20243a,#151722 65%)}
#app #pf#pf .pf-li i{flex:none;width:34px;height:34px;border-radius:12px;font-size:14px;background:linear-gradient(160deg,#3a4066,#1d2033)}
#app #pf#pf .pf-li b{font-size:14px}
#app #pf#pf .pf-li em{padding:4px 9px;border-radius:99px;background:#4ea8ff1c}
#app #pf#pf .pf-li::after{left:14px;bottom:3px;width:calc((100% - 28px) * var(--f,1));height:3px;border-radius:3px;background:linear-gradient(90deg,#4ea8ff,#b76cff);clip-path:inset(0 calc(100% - var(--p,0%)) 0 0)}
#app #pf#pf .pf-li.me{border:1.5px solid #ff6a4d;box-shadow:0 0 16px #ff4d6e55;background:linear-gradient(100deg,#48202c,#1c1620 70%)}
#app #pf#pf .pf-li.me i{background:linear-gradient(135deg,#ff8a4c,#ff3d6e)}
@keyframes lb-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){#app #pf#pf .pf-pod::before{animation:none}}
</style>`);
;document.head.insertAdjacentHTML('beforeend',`<style id="lb-v3">
#app #pf#pf .pf-pod::before{animation:none;-webkit-mask:none;mask:none;background:radial-gradient(closest-side,#ffd75e30,transparent)}
#app #pf#pf .pf-pl,#app #pf#pf .pf-pl::before{animation:none}
#app #pf#pf .pf-pl{gap:6px;padding-top:14px}
#app #pf#pf .pf-pl::after{height:46px;line-height:46px;margin-top:4px;padding:0;font-size:30px;font-weight:900;font-variant-numeric:lining-nums;color:#fff;text-shadow:0 2px 0 #0008,0 0 10px #0006;border-top:2px solid #ffffff90;box-sizing:content-box}
#app #pf#pf .pf-pl.p1::after{height:62px;line-height:62px;font-size:40px}
#app #pf#pf .pf-pl.p3::after{height:34px;line-height:34px;font-size:26px}
#app #pf#pf .pf-pl.p1{min-height:240px}
#app #pf#pf .pf-pl.p2{min-height:200px}
#app #pf#pf .pf-pl.p3{min-height:182px}
#app #pf#pf .lb-a{width:var(--s);height:var(--s)}
#app #pf#pf .lb-a .pf-av{width:100%;height:100%;border-radius:50%!important}
#app #pf#pf .pf-pl .lb-a.fr{margin:8px 0 12px}
#app #pf#pf .pf-li .lb-a.fr{margin:0 5px}
#app #pf#pf .lb-a .brf{position:absolute;inset:-20%;-webkit-mask:radial-gradient(circle closest-side,transparent 60%,#000 63%);mask:radial-gradient(circle closest-side,transparent 60%,#000 63%)}
#app #pf#pf .lb-a .brf svg{display:block;width:100%;height:100%}
#app #pf#pf .pf-body .lb-a *{animation:none!important}
#app #pf#pf .pf-body .lb-a .rzd{display:none}
</style>`);