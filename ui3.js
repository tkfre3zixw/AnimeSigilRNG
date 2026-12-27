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