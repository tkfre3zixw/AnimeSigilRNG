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
.tr-btn{height:44px;padding:0 16px;border-radius:12px;font-size:13px;font-weight:800;background:#17344a;border:1px solid #4ea8ff77}
#tr{position:absolute;inset:0;z-index:72;display:none;flex-direction:column;background:var(--bg)}
#tr.on{display:flex}
.tr-head{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 10px) 12px 10px}
#tr-body{flex:1;overflow-y:auto;padding:0 12px 20px}
.tr-foot{padding:10px 12px calc(env(safe-area-inset-bottom) + 12px)}
.tr-seg{display:flex;gap:6px;margin-bottom:10px}
.tr-seg button{flex:1;padding:10px;border-radius:12px;background:var(--panel);border:1px solid var(--line);font-weight:800;font-size:12px}
.tr-seg button.on{border-color:var(--acc);background:#2a1c1c}
.tr-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.tr-c{position:relative;aspect-ratio:2/3;border-radius:9px;overflow:hidden;border:2px solid var(--rc)}
.tr-c img{width:100%;height:100%;object-fit:cover}
.tr-c em{position:absolute;right:3px;bottom:3px;padding:1px 5px;border-radius:6px;background:#000c;font-size:10px;font-style:normal}
.tr-c.sel{outline:3px solid #4ade80}
.tr-c.sel::after{content:'✓';position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#4ade80;color:#000;display:grid;place-items:center;font-weight:800}
.tr-offer{margin-bottom:10px;padding:12px;border-radius:18px;background:var(--panel);border:1px solid var(--line)}
.tr-offer small{display:block;margin:8px 0 4px;color:var(--mut)}
.tr-offer .tr-grid{grid-template-columns:repeat(5,minmax(0,1fr))}
.tr-acts{display:flex;gap:8px;margin-top:10px}.tr-acts button{flex:1}
</style>`);
$('#app').insertAdjacentHTML('beforeend',`<div id="tr"><div class="tr-head"><button class="pf-x" data-tr="shut">‹</button><h3 id="tr-title"></h3></div><div id="tr-body"></div><div class="tr-foot" id="tr-foot"></div></div>`);
const root=$('#tr'),body=$('#tr-body'),foot=$('#tr-foot');
let friend=null,inv=null,side='mine',sel={mine:[],theirs:[]},busy=false,seq=0;
const shut=()=>{root.classList.remove('on');seq++};
const note=t=>`<div class="pf-msg">${esc(t)}</div>`;
function open(title){root.classList.add('on');$('#tr-title').textContent=title;body.innerHTML=note('Загрузка…');foot.innerHTML='';return ++seq}
function card(id,extra='',attrs=''){
 const c=CARD_BY_ID[id];
 return c?`<button class="tr-c ${extra}" style="--rc:${RCOL[c.rarity]}" ${attrs}><img loading="lazy" decoding="async" src="${esc(imgUrl(c))}" alt="${esc(c.name)}">`:'';
}
function picker(){
 const list=inv[side].filter(x=>CARD_BY_ID[x.card]).sort((a,b)=>RI[CARD_BY_ID[b.card].rarity]-RI[CARD_BY_ID[a.card].rarity]);
 const y=body.scrollTop;
 body.innerHTML=`<div class="tr-seg"><button class="${side==='mine'?'on':''}" data-tr="side" data-id="mine">Отдаю · ${sel.mine.length}/5</button><button class="${side==='theirs'?'on':''}" data-tr="side" data-id="theirs">Получаю · ${sel.theirs.length}/5</button></div>
 <div class="tr-grid">${list.map(x=>card(x.card,sel[side].includes(x.card)?'sel':'',`data-tr="pick" data-id="${esc(x.card)}"`)+`<em>×${x.qty}</em></button>`).join('')}</div>${list.length?'':note('Карт нет')}`;
 body.scrollTop=y;
 foot.innerHTML=`<button class="pf-btn" data-tr="send"${sel.mine.length&&sel.theirs.length?'':' disabled'}>Предложить обмен</button>`;
}
async function start(id){
 friend=id;sel={mine:[],theirs:[]};side='mine';
 const my=open('Новый обмен'),r=await api('trade_inv',{to:id});
 if(my!==seq)return;
 if(!r.ok){body.innerHTML=note(r.error);return}
 inv=r;picker();
}
async function offers(){
 const my=open('Мои обмены'),r=await api('trade_list',{});
 if(my!==seq)return;
 if(!r.ok){body.innerHTML=note(r.error);return}
 const row=ids=>`<div class="tr-grid">${ids.map(i=>card(i,'','type="button"')+'</button>').join('')}</div>`;
 body.innerHTML=r.list.map(t=>`<div class="tr-offer"><b>${t.incoming?'📥 От':'📤 Для'} ${esc(t.name)}</b>
 <small>Ты отдаёшь</small>${row(t.incoming?t.want:t.give)}<small>Ты получаешь</small>${row(t.incoming?t.give:t.want)}
 <div class="tr-acts">${t.incoming?`<button class="tr-btn" data-tr="accept" data-id="${t.id}">✓ Принять</button>`:''}<button class="tr-btn" data-tr="cancel" data-id="${t.id}">${t.incoming?'Отклонить':'Отменить'}</button></div></div>`).join('')||note('Предложений нет. Открой профиль друга и нажми «Обмен»');
}
root.addEventListener('click',async e=>{
 const t=e.target.closest('[data-tr]');if(!t)return;
 const a=t.dataset.tr,id=t.dataset.id;
 if(a==='shut')shut();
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
  if(a==='send'){toast('Предложение отправлено');shut();return}
  if(a==='accept'){toast('Обмен состоялся');if(typeof sync==='function')sync()}
  offers();
 }
});
function add(){
 const hero=pfBody.querySelector('.pf-hero'),acts=hero&&hero.querySelector('.so-acts');
 if(!acts||acts.querySelector('.tr-btn'))return;
 const b=document.createElement('button');b.className='tr-btn';
 if(hero.querySelector('.pf-pen')){
  b.textContent='🔄 Обмены';b.onclick=offers;acts.appendChild(b);
  api('trade_list',{}).then(r=>{const n=r.ok?r.list.filter(x=>x.incoming).length:0;if(n)b.textContent=`🔄 Обмены (${n})`});
 }else{
  const f=acts.querySelector('[data-so="friend_remove"]');
  if(!f||f.textContent!=='Удалить из друзей')return;
  b.textContent='🔄 Обмен';b.onclick=()=>start(f.dataset.id);acts.appendChild(b);
 }
}
new MutationObserver(add).observe(pfBody,{childList:true,subtree:true});
if(tg&&tg.BackButton)tg.BackButton.onClick(shut);
})();