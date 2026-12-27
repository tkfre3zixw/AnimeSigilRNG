(()=>{
'use strict';
const URL_T='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const pfBody=$('#pf-body');
const api=async(op,value)=>{
 try{return await(await fetch(URL_T,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg?tg.initData:'',op,value})})).json()}
 catch(e){return{ok:false,error:'Нет связи'}}
};
document.head.insertAdjacentHTML('beforeend',`<style>
.ui-gear{padding:6px 10px;font-size:11px;background:rgba(10,12,18,.55);border:1px solid #ffffff30;box-shadow:none}
.pf-btn.pf-day{padding:10px 14px;gap:10px;border-radius:16px;box-shadow:none;background:linear-gradient(120deg,#c8622f,#8f2f55);border-color:#ffffff30}
.pf-btn.pf-day:disabled{background:var(--panel);border-color:var(--line)}
.u2-gift{font-size:22px}.u2-day b{font-size:13px}.u2-day small{display:block;font-weight:600}
.u2-dots{margin-top:6px}.u2-dots i{height:4px}
.pf-stats.u2 .u2-coll{padding:12px 14px;border-radius:16px}
.pf-stats.u2 .u2-coll b{display:inline;font-size:22px;margin-right:8px}
.u2-coll br{display:none}.u2-coll small{font-size:11px}.u2-coll .u2-bar{height:7px;margin:8px 0 0}
.pf-stats.u2 .u2-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.pf-stats.u2 .u2-tile{flex-direction:column;justify-content:center;gap:4px;padding:10px 2px;border-radius:14px;text-align:center}
.pf-stats.u2 .u2-tile>div{text-align:center}
.u2-tile br{display:none}.u2-tile span{font-size:18px}
.pf-stats.u2 .u2-tile b{display:block;font-size:14px}.u2-tile small{display:block}

.so-acts.tr-row{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;width:100%}
.so-acts.tr-row>*{width:100%!important;min-width:0;height:44px;margin:0!important}
.tr-btn{height:44px;padding:0 12px;border-radius:12px;font-size:13px;font-weight:800;background:linear-gradient(135deg,#1d4666,#2b2f6b);border:1px solid #4ea8ff77}
#tr{position:absolute;inset:0;z-index:72;display:none;flex-direction:column;background:radial-gradient(120% 45% at 50% 0,#4ea8ff2e,transparent),var(--bg)}
#tr.on{display:flex}
.tr-head{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 10px) 12px 10px}
#tr-body{flex:1;overflow-y:auto;padding:0 12px 20px}
.tr-foot{padding:10px 12px calc(env(safe-area-inset-bottom) + 12px)}
.tr-foot:empty{display:none}
.tr-seg{display:flex;gap:6px;margin-bottom:10px;padding:4px;border-radius:15px;background:var(--panel);border:1px solid var(--line)}
.tr-seg button{flex:1;padding:10px 4px;border-radius:11px;font-weight:800;font-size:12px}
.tr-seg button.on{background:linear-gradient(135deg,#1d4666,#3a2f6b);box-shadow:0 0 14px #4ea8ff44}
.tr-who{display:flex;align-items:center;gap:10px;min-width:0;text-align:left}
.tr-who b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tr-who small{display:block;color:var(--mut);font-size:11px}
.tr-ava{position:relative;flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;overflow:hidden;font-weight:800;background:#233;border:2px solid #4ea8ff88}
.tr-ava img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tr-user{display:flex;justify-content:space-between;align-items:center;width:100%;margin-bottom:8px;padding:10px 12px;border-radius:16px;background:var(--panel);border:1px solid var(--line)}
.tr-input{width:100%;box-sizing:border-box;margin-bottom:12px;padding:13px 14px;border-radius:14px;background:var(--panel);border:1px solid #4ea8ff55;color:inherit;font-size:14px}
.tr-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.tr-c{position:relative;display:block;min-width:0;text-align:center}
.tr-pic{position:relative;display:block;aspect-ratio:2/3;border-radius:12px;overflow:hidden;border:2px solid var(--rc);box-shadow:0 0 12px -2px var(--rc)}
.tr-pic img{width:100%;height:100%;object-fit:cover}
.tr-c b{display:block;margin-top:5px;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tr-c i{display:block;font-size:10px;font-style:normal;color:var(--rc)}
.tr-c em{position:absolute;left:4px;top:4px;padding:1px 6px;border-radius:7px;background:#000c;font-size:10px;font-style:normal}
.tr-c.sel .tr-pic{border-color:#4ade80;box-shadow:0 0 16px #4ade80}
.tr-c.sel .tr-pic::after{content:'✓';position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:#4ade80;color:#000;display:grid;place-items:center;font-weight:800}
.tr-offer{margin-bottom:12px;padding:12px;border-radius:20px;background:var(--panel);border:1px solid var(--line)}
.tr-offer.in{border-color:#4ade8066;box-shadow:0 0 18px -6px #4ade80}
.tr-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
.tr-tag{flex:none;padding:4px 9px;border-radius:20px;font-size:10px;font-weight:800;background:#ffb02022;color:#ffc55c}
.tr-offer.in .tr-tag{background:#4ade8022;color:#4ade80}
.tr-side{margin-top:10px;padding:10px;border-radius:14px;background:#0005}
.tr-side>small{display:block;margin-bottom:8px;color:var(--mut);font-weight:800}
.tr-swap{width:34px;height:34px;margin:-6px auto -16px;position:relative;z-index:1;border-radius:50%;display:grid;place-items:center;background:#24507a;border:2px solid var(--bg);font-size:18px}
.tr-acts{display:flex;gap:8px;margin-top:10px}.tr-acts button{flex:1}
.tr-btn.ok{background:linear-gradient(135deg,#1f7a48,#14624f);border-color:#4ade80}
.tr-btn.no{background:#3a1d24;border-color:#ff6b7a66}
.tr-empty{padding:50px 20px;text-align:center;color:var(--mut)}
.tr-empty span{display:block;font-size:48px;margin-bottom:10px}
</style>`);
$('#app').insertAdjacentHTML('beforeend',`<div id="tr"><div class="tr-head"><button class="pf-x" data-tr="back">‹</button><h3 id="tr-title"></h3></div><div id="tr-body"></div><div class="tr-foot" id="tr-foot"></div></div>`);
const root=$('#tr'),body=$('#tr-body'),foot=$('#tr-foot');
let friend=null,inv=null,side='mine',sel={mine:[],theirs:[]},busy=false,seq=0,tab='in',list=[],view='list',home=false,timer=0;
const shut=()=>{root.classList.remove('on');clearTimeout(timer);seq++};
const note=(t,i='🃏')=>`<div class="tr-empty"><span>${i}</span>${esc(t)}</div>`;
function open(title,v){view=v;clearTimeout(timer);root.classList.add('on');$('#tr-title').textContent=title;body.innerHTML=note('Загрузка…','⏳');body.scrollTop=0;foot.innerHTML='';return ++seq}
function ava(name,a){
 const src=a&&CARD_BY_ID[a]?imgUrl(CARD_BY_ID[a]):/^(https?:|data:)/.test(a||'')?a:'';
 return `<span class="tr-ava">${esc(Array.from(name||'?')[0])}${src?`<img src="${esc(src)}" alt="" onerror="this.remove()">`:''}</span>`;
}
function card(id,cls='',attrs='',qty=0){
 const c=CARD_BY_ID[id];
 return c?`<button class="tr-c ${cls}" style="--rc:${RCOL[c.rarity]}" ${attrs}><span class="tr-pic"><img loading="lazy" decoding="async" src="${esc(imgUrl(c))}" alt=""></span><b>${esc(c.name)}</b><i>${esc(RNAME[c.rarity])}</i>${qty?`<em>×${qty}</em>`:''}</button>`:'';
}
function picker(){
 const items=inv[side].filter(x=>CARD_BY_ID[x.card]).sort((a,b)=>RI[CARD_BY_ID[b.card].rarity]-RI[CARD_BY_ID[a.card].rarity]);
 const y=body.scrollTop,who=inv.who||{};
 body.innerHTML=`<div class="tr-user"><span class="tr-who">${ava(who.name,who.avatar)}<span><b>${esc(who.name||'Игрок')}</b><small>Выбери карты с обеих сторон</small></span></span></div>
 <div class="tr-seg"><button class="${side==='mine'?'on':''}" data-tr="side" data-id="mine">📤 Отдаю · ${sel.mine.length}/5</button><button class="${side==='theirs'?'on':''}" data-tr="side" data-id="theirs">📥 Получаю · ${sel.theirs.length}/5</button></div>
 <div class="tr-grid">${items.map(x=>card(x.card,sel[side].includes(x.card)?'sel':'',`data-tr="pick" data-id="${esc(x.card)}"`,x.qty)).join('')}</div>${items.length?'':note('Карт нет')}`;
 body.scrollTop=y;
 foot.innerHTML=`<button class="pf-btn" data-tr="send"${sel.mine.length&&sel.theirs.length?'':' disabled'}>🔄 Предложить: ${sel.mine.length} ⇄ ${sel.theirs.length}</button>`;
}
async function start(id){
 friend=id;sel={mine:[],theirs:[]};side='mine';
 const my=open('Новый обмен','pick'),r=await api('trade_inv',{to:id});
 if(my!==seq)return;
 if(!r.ok){body.innerHTML=note(r.error,'⚠️');return}
 inv=r;picker();
}
function find(){
 open('С кем меняемся?','find');
 body.innerHTML=`<input class="tr-input" placeholder="🔍 Поиск игрока по нику" maxlength="32"><div></div>`;
 const input=body.querySelector('input'),out=input.nextElementSibling;
 let n=0;
 const run=async()=>{
  const my=++n,s=seq,r=await api('trade_search',{q:input.value});
  if(my!==n||s!==seq)return;
  out.innerHTML=!r.ok?note(r.error,'⚠️'):r.list.map(p=>`<button class="tr-user" data-tr="user" data-id="${p.id}"><span class="tr-who">${ava(p.name,p.avatar)}<span><b>${esc(p.name)}</b><small>${p.online?'🟢 в сети':'⚪ не в сети'}${p.friend?' · друг':''}</small></span></span><span>🔄</span></button>`).join('')||note('Никого не нашли','🔍');
 };
 input.oninput=()=>{clearTimeout(timer);timer=setTimeout(run,350)};
 run();
}
function draw(){
 const inc=list.filter(t=>t.incoming),out=list.filter(t=>!t.incoming),items=tab==='in'?inc:out;
 const block=(label,ids)=>`<div class="tr-side"><small>${label}</small><div class="tr-grid">${ids.map(i=>card(i,'','type="button"')).join('')}</div></div>`;
 body.innerHTML=`<div class="tr-seg"><button class="${tab==='in'?'on':''}" data-tr="tab" data-id="in">📥 Входящие · ${inc.length}</button><button class="${tab==='out'?'on':''}" data-tr="tab" data-id="out">📤 Отправленные · ${out.length}</button></div>`
 +(items.map(t=>`<div class="tr-offer${t.incoming?' in':''}"><div class="tr-top"><span class="tr-who">${ava(t.name,t.avatar)}<span><b>${esc(t.name)}</b><small>${t.incoming?'предлагает обмен':'твоё предложение'}</small></span></span><span class="tr-tag">${t.incoming?'Новое':'Ждёт ответа'}</span></div>
 ${block('📤 Ты отдаёшь',t.incoming?t.want:t.give)}<div class="tr-swap">⇅</div>${block('📥 Ты получаешь',t.incoming?t.give:t.want)}
 <div class="tr-acts">${t.incoming?`<button class="tr-btn ok" data-tr="accept" data-id="${t.id}">✓ Принять</button>`:''}<button class="tr-btn no" data-tr="cancel" data-id="${t.id}">✕ ${t.incoming?'Отклонить':'Отменить'}</button></div></div>`).join('')
 ||note(tab==='in'?'Входящих предложений пока нет':'Ты ещё ничего не предлагал','🤝'));
 foot.innerHTML=`<button class="pf-btn" data-tr="new">✨ Новый обмен</button>`;
}
async function offers(){
 home=true;
 const my=open('Обмены','list'),r=await api('trade_list',{});
 if(my!==seq)return;
 if(!r.ok){body.innerHTML=note(r.error,'⚠️');return}
 list=r.list;draw();
}
root.addEventListener('click',async e=>{
 const t=e.target.closest('[data-tr]');if(!t)return;
 const a=t.dataset.tr,id=t.dataset.id;
 if(a==='back'){if(home&&view!=='list')offers();else shut()}
 else if(a==='tab'){tab=id;draw()}
 else if(a==='new')find();
 else if(a==='user')start(id);
 else if(a==='side'){side=id;body.scrollTop=0;picker()}
 else if(a==='pick'){
  const s=sel[side],i=s.indexOf(id);
  if(i>=0)s.splice(i,1);else if(s.length<5)s.push(id);else{toast('Максимум 5 карт');return}
  picker();
 }else if(!busy){
  if(a==='accept'&&t.textContent!=='Точно принять?'){t.textContent='Точно принять?';return}
  busy=true;
  const r=a==='send'?await api('trade_create',{to:friend,give:sel.mine,want:sel.theirs}):await api('trade_'+a,{id});
  busy=false;
  if(!r.ok){toast(r.error);return}
  if(a==='send'){toast('Предложение отправлено');tab='out';offers();return}
  if(a==='accept'){toast('Обмен состоялся');if(typeof sync==='function')sync()}
  offers();
 }
});
function add(){
 const hero=pfBody.querySelector('.pf-hero'),acts=hero&&hero.querySelector('.so-acts');
 if(!acts||acts.querySelector('.tr-btn'))return;
 const b=document.createElement('button');b.className='tr-btn';
 if(hero.querySelector('.pf-pen')){
  acts.classList.add('tr-row');
  b.textContent='🔄 Обмены';b.onclick=offers;acts.appendChild(b);
  api('trade_list',{}).then(r=>{const n=r.ok?r.list.filter(x=>x.incoming).length:0;if(n)b.textContent=`🔄 Обмены (${n})`});
 }else{
  const f=acts.querySelector('[data-so^="friend_"][data-id]');
  if(!f)return;
  b.textContent='🔄 Обмен';b.onclick=()=>{home=false;start(f.dataset.id)};acts.appendChild(b);
 }
}
new MutationObserver(add).observe(pfBody,{childList:true,subtree:true});
if(tg&&tg.BackButton)tg.BackButton.onClick(shut);
})();
/*ARENA*/
(()=>{
const URL_='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smart-action';
const PTS={common:1,rare:3,epic:10,legendary:50},CLR={common:'#8b93a7',rare:'#3b9dff',epic:'#b45cff',legendary:'#ffb020'};
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let bet=100,data=null,box,busy=false,timers=[],startCoins=null,armed=0;
document.head.insertAdjacentHTML('beforeend',`<style>
#arBtn{position:fixed;right:12px;bottom:110px;z-index:900;width:54px;height:54px;border-radius:50%;border:0;font-size:24px;color:#fff;background:linear-gradient(135deg,#ff5a36,#ff8a4c);box-shadow:0 6px 18px #ff5a3666}
#arBox{position:fixed;inset:0;z-index:99999;background:#0c0e14;color:#eef;overflow-y:auto;padding:14px 14px 40px;display:none}
#arBox button{font:inherit;font-weight:700;color:#fff;border:1px solid #ffffff1c;background:#1a1d27;border-radius:12px;padding:10px 14px}
#arBox button.on,#arBox button.pri{background:linear-gradient(135deg,#ff5a36,#ff8a4c);border-color:transparent}
.ar-top,.ar-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.ar-panel,.ar-row{background:#151822;border:1px solid #ffffff12;border-radius:16px;padding:12px;margin-top:10px}
.ar-bets{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.ar-muted{color:#8b93a7;font-size:13px}
.ar-vs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;text-align:center}
.ar-score{font-size:30px;font-weight:800}
.ar-card{position:relative;aspect-ratio:3/4;max-width:130px;margin:8px auto;border-radius:12px;border:2px solid var(--c);box-shadow:0 0 14px var(--c);overflow:hidden;animation:arIn .35s ease-out}
.ar-card img{width:100%;height:100%;object-fit:cover}
.ar-card b{position:absolute;right:4px;bottom:4px;background:#000c;border-radius:8px;padding:2px 7px;color:var(--c)}
@keyframes arIn{from{transform:rotateY(90deg) scale(.8);opacity:0}}
</style>`);
const api=async(op,d={})=>{const t=window.Telegram&&Telegram.WebApp;const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,data:d,initData:t?t.initData:''})});return r.json()};
const ERR={'Not enough coins':'Не хватает монет','You already have an open battle':'У тебя уже есть открытый бой','Battle not found':'Бой уже занят или отменён',auth:'Открой игру заново через Telegram'};
async function call(op,d){
 if(busy)return;busy=true;
 try{const j=await api(op,d);
  if(!j.ok){msg(ERR[j.error]||'Ошибка');return}
  data=j;if(startCoins===null)startCoins=j.coins;
  j.result?play(j.result):list();return j;
 }catch(e){msg('Нет связи')}finally{busy=false}
}
const msg=t=>{const m=$('#arMsg',box);if(m)m.textContent=t};
const head=()=>`<div class="ar-top"><h2>\u2694\uFE0F Арена</h2><span>Монеты: <b>${data?data.coins:'...'}</b></span><button data-a="close">\u2715</button></div><div id="arMsg" style="color:#ff8a4c;min-height:20px"></div>`;
function list(){
 const me=data.me;armed=0;
 box.innerHTML=head()+`<div class="ar-panel"><b>Создать бой</b><div class="ar-bets">${[100,500,1000].map(v=>`<button data-a="bet" data-v="${v}" class="${v===bet?'on':''}">${v}</button>`).join('')}</div>
 <button class="pri" style="width:100%" data-a="create">Создать</button><div class="ar-muted">По 5 карт. Победитель получает банк минус 10%. Карты боя не идут в инвентарь.</div></div>
 <div class="ar-top" style="margin-top:14px"><b>Открытые бои</b><button data-a="refresh">Обновить</button></div>
 ${data.open.map(b=>`<div class="ar-row"><div><b>${esc(b.name)}</b><div class="ar-muted">Ставка ${b.bet}</div></div>${b.creator===me?`<button data-a="cancel" data-v="${b.id}">Отменить</button>`:`<button class="pri" data-a="join" data-v="${b.id}">В бой</button>`}</div>`).join('')||'<div class="ar-muted">Пока никого. Создай первый бой!</div>'}
 <div style="margin-top:14px"><b>Мои бои</b></div>
 ${data.history.map((h,i)=>`<div class="ar-row"><div><b>${h.winner===null?'Ничья':h.winner===me?'Победа':'Поражение'}</b><div class="ar-muted">${esc(h.creator===me?h.opp_name:h.creator_name)} \u00b7 ставка ${h.bet}</div></div><button data-a="replay" data-v="${i}">Смотреть</button></div>`).join('')||'<div class="ar-muted">Боёв ещё не было.</div>'}`;
}
function img(id){
 const f=id.split('/').pop(),low=id.replace(/^Cards/,'cards'),alt=[low,id,'cards/'+f,low.toLowerCase()];
 const el=new Image();let i=0;
 el.onerror=()=>{if(++i<alt.length)el.src=encodeURI(alt[i])};
 el.src=encodeURI(alt[0]);return el;
}
function play(b){
 const mine=b.creator===data.me;
 const A={name:'Ты',cards:mine?b.creator_cards:b.opp_cards,total:mine?b.creator_score:b.opp_score};
 const B={name:mine?(b.opp_name||'Соперник'):b.creator_name,cards:mine?b.opp_cards:b.creator_cards,total:mine?b.opp_score:b.creator_score};
 box.innerHTML=head()+`<div class="ar-vs">${[A,B].map((p,i)=>`<div><b>${esc(p.name)}</b><div class="ar-score" id="arS${i}">0</div><div id="arC${i}"></div></div>`).join('')}</div><div id="arEnd" style="text-align:center"></div>`;
 box.scrollTop=0;const sum=[0,0];
 for(let n=0;n<5;n++)[A,B].forEach((p,i)=>timers.push(setTimeout(()=>{
  const c=p.cards[n],el=document.createElement('div');
  el.className='ar-card';el.style.setProperty('--c',CLR[c.rarity]);
  el.append(img(c.card));el.insertAdjacentHTML('beforeend',`<b>+${PTS[c.rarity]}</b>`);
  $('#arC'+i,box).prepend(el);$('#arS'+i,box).textContent=sum[i]+=PTS[c.rarity];
 },n*1100+i*450+300)));
 timers.push(setTimeout(()=>{
  const win=b.winner===data.me;
  $('#arEnd',box).innerHTML=`<h2 style="color:${b.winner===null?'#ccd':win?'#4ade80':'#ff5a5a'}">${b.winner===null?'Ничья, ставки возвращены':win?'Победа! +'+b.bet*1.8+' монет':'Поражение'}</h2><button class="pri" data-a="back">К боям</button>`;
  $('#arEnd',box).scrollIntoView({behavior:'smooth'});
 },6000));
}
const stop=()=>{timers.forEach(clearTimeout);timers=[]};
function open(){
 if(!box){box=document.createElement('div');box.id='arBox';document.body.append(box);
  box.addEventListener('click',e=>{
   const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,v=t.dataset.v;
   if(a==='close'){stop();box.style.display='none';if(data&&data.coins!==startCoins)location.reload()}
   else if(a==='bet'){bet=+v;list()}
   else if(a==='create')call('arena_create',{bet});
   else if(a==='cancel')call('arena_cancel',{id:+v});
   else if(a==='join'){if(armed!==+v){armed=+v;t.textContent='Точно?';return}call('arena_join',{id:+v})}
   else if(a==='replay'){stop();play(data.history[+v])}
   else if(a==='refresh')call('arena_list');
   else if(a==='back'){stop();call('arena_list')}
  });
 }
 box.style.display='block';box.innerHTML=head();call('arena_list');
}
const btn=document.createElement('button');btn.id='arBtn';btn.textContent='\u2694\uFE0F';btn.onclick=open;document.body.append(btn);
})();