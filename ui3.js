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
/*TF*/
var fl={no:0,miss:0,up:0,dup:0,sort:'r',open:0,q:''},flNum;
function flHero(id){return String(CARD_BY_ID[id].name).trim().toLowerCase()}
function flBest(){
 const m={},add=id=>{if(CARD_BY_ID[id]){const h=flHero(id),v=RI[CARD_BY_ID[id].rarity];if(!(h in m)||v>m[h])m[h]=v}};
 inv.mine.forEach(x=>add(x.card));
 try{for(const k in state.inv)if(state.inv[k]>0)add(k)}catch(e){}
 return m;
}
function flGrid(){
 if(!flNum){flNum={};CARDS.forEach((c,i)=>flNum[c.id]=i)}
 const best=side==='theirs'&&(fl.miss||fl.up)?flBest():null,q=fl.q.trim().toLowerCase();
 const r=x=>RI[CARD_BY_ID[x.card].rarity];const has=side==='mine'&&fl.no?new Set(inv.theirs.filter(x=>CARD_BY_ID[x.card]).map(x=>flHero(x.card))):null;
 const items=inv[side].filter(x=>{
  if(!CARD_BY_ID[x.card])return false;
  if(sel[side].includes(x.card))return true;
  if(q&&!flHero(x.card).includes(q))return false;
  if(fl.dup&&!(x.qty>1))return false;if(has&&has.has(flHero(x.card)))return false;
  if(best){const h=flHero(x.card);
   if(fl.miss&&h in best)return false;
   if(fl.up&&!(h in best&&r(x)>best[h]))return false}
  return true;
 }).sort((a,b)=>fl.sort==='n'?flNum[a.card]-flNum[b.card]:fl.sort==='q'?b.qty-a.qty||r(b)-r(a):r(b)-r(a));
 return `<div class="tr-grid">${items.map(x=>card(x.card,sel[side].includes(x.card)?'sel':'',`data-tr="pick" data-id="${esc(x.card)}"`,x.qty)).join('')}</div>${items.length?'':note('Ничего не найдено')}`;
}
function flPanel(){
 const row=(k,a,b)=>`<button class="fl-row${fl[k]?' on':''}" data-fl="${k}"><span><b>${a}</b><small>${b}</small></span><i></i></button>`;
 const so=(k,a)=>`<button class="${fl.sort===k?'on':''}" data-fl="s${k}">${a}</button>`;
 return `<div class="fl-box">${side==='theirs'?row('miss','Нет у меня','Героя нет ни на одной ступени')+row('up','Выше, чем у меня','Редкость выше лучшей карты героя'):row('no','Нет у игрока','Этого героя у него нет')}${row('dup','Только повторки','Две копии и больше')}<small>Порядок</small><div class="fl-sort">${so('r','По редкости')}${so('n','По номеру')}${so('q','Больше копий')}</div></div>`;
}
function flInit(){
 if(body._fl)return;body._fl=1;
 const s=document.createElement('style');
 s.textContent=`.fl-bar{display:flex;gap:8px;margin:8px 0}.fl-bar input{flex:1;min-width:0;padding:11px 14px;border:1px solid #ffffff14;border-radius:12px;background:#161922;color:#fff;font-size:14px}
.fl-bar button{padding:0 14px;border:1px solid #ffffff1f;border-radius:12px;background:#1d2130;color:#eef0f7;font-weight:700}.fl-bar button.on{border-color:#a78bfa;background:#2c2550}
.fl-box{margin:0 0 10px;padding:8px;border-radius:16px;background:#1a1c26;border:1px solid #ffffff14}.fl-box>small{display:block;padding:10px 8px 6px;color:#8e95a5}
.fl-row{display:flex;align-items:center;justify-content:space-between;width:100%;padding:9px 8px;border:0;background:none;color:#eef0f7;text-align:left}.fl-row b{display:block;font-size:14px}.fl-row small{display:block;font-size:12px;color:#8e95a5}
.fl-row i{position:relative;flex:none;width:38px;height:22px;border-radius:11px;background:#3a3f52}.fl-row i:after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .15s}
.fl-row.on i{background:#7c4dff}.fl-row.on i:after{transform:translateX(16px)}
.fl-sort{display:flex;gap:6px}.fl-sort button{flex:1;padding:10px 4px;border:0;border-radius:10px;background:#262a38;color:#eef0f7;font-size:12px;font-weight:700}.fl-sort button.on{background:#7c4dff}`;
 document.head.appendChild(s);
 body.addEventListener('click',e=>{
  const t=e.target.closest('[data-fl]');if(!t)return;
  const k=t.dataset.fl;
  if(k==='open')fl.open=!fl.open;
  else if(k[0]==='s')fl.sort=k.slice(1);
  else{fl[k]=!fl[k];if(fl[k]&&k==='miss')fl.up=0;if(fl[k]&&k==='up')fl.miss=0}
  picker();
 });
 body.addEventListener('input',e=>{
  if(!e.target.classList.contains('fl-q'))return;
  fl.q=e.target.value;body.querySelector('.fl-res').innerHTML=flGrid();
 });
}
function picker(){
 flInit();
 const y=body.scrollTop,who=inv.who||{};
 const n=(side==='theirs'?!!fl.miss+!!fl.up:!!fl.no)+!!fl.dup;
 body.innerHTML=`<div class="tr-user"><span class="tr-who">${ava(who.name,who.avatar)}<span><b>${esc(who.name||'Игрок')}</b><small>Выбери карты с обеих сторон</small></span></span></div>
 <div class="tr-seg"><button class="${side==='mine'?'on':''}" data-tr="side" data-id="mine">\uD83D\uDCE4 Отдаю · ${sel.mine.length}/5</button><button class="${side==='theirs'?'on':''}" data-tr="side" data-id="theirs">\uD83D\uDCE5 Получаю · ${sel.theirs.length}/5</button></div>
 <div class="fl-bar"><input class="fl-q" placeholder="Поиск героя" maxlength="32" value="${esc(fl.q)}"><button class="${n||fl.open?'on':''}" data-fl="open">Фильтры${n?' · '+n:''}</button></div>
 ${fl.open?flPanel():''}<div class="fl-res">${flGrid()}</div>`;
 body.scrollTop=y;
 foot.innerHTML=`<button class="pf-btn" data-tr="send"${sel.mine.length&&sel.theirs.length?'':' disabled'}>\uD83D\uDD04 Предложить: ${sel.mine.length} \u21C4 ${sel.theirs.length}</button>`;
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
const API='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smart-action';
const FILES=["cards/WinterCards/Common/Yoruichi Shihouin.png","cards/WinterCards/Common/Violet Evergarden.png","cards/WinterCards/Common/Spike Spiegel.png","cards/WinterCards/Common/Shinoby Kocho.png","cards/WinterCards/Common/Motoko Kusanagi.png","cards/WinterCards/Common/Maomao.png","cards/WinterCards/Common/Akame.png","cards/WinterCards/Artifact/Rias Gremory.png","cards/WinterCards/Legendary/Zero Two.png","cards/WinterCards/Epic/Saber.png","cards/WinterCards/Epic/Homura Akemi.png","cards/WinterCards/Epic/Emilia.png","cards/WinterCards/Rare/Tsunade.png","cards/WinterCards/Rare/Tohru Honda.png","cards/WinterCards/Rare/Shiki Ryougi.png","cards/WinterCards/Rare/Megumin.png","cards/WinterCards/Rare/Maki Zenin.png","cards/WinterCards/Rare/Haruhi Fujioka.png","cards/Cards/Common/Akira Sato.png","cards/Cards/Common/Atri.png","cards/Cards/Common/Beatrice.png","cards/Cards/Common/Canute.png","cards/Cards/Common/Fran.png","cards/Cards/Common/Hachiman Hikigaya.png","cards/Cards/Common/Haruka Sakura.png","cards/Cards/Common/Kazuma Sato.png","cards/Cards/Common/Ken Usato.png","cards/Cards/Common/Kirari Momobani.jpg","cards/Cards/Common/Makoto Naegi.png","cards/Cards/Common/Mei Misaki.png","cards/Cards/Common/MEM-cho.png","cards/Cards/Common/Nazuna Nanakusa.png","cards/Cards/Common/Nephy.png","cards/Cards/Common/Ram.png","cards/Cards/Common/Re-l Mayer.png","cards/Cards/Common/Rem.png","cards/Cards/Common/Rimuru Tempest.png","cards/Cards/Common/Rozy Mercury.png","cards/Cards/Common/Shichika Yasuri.png","cards/Cards/Common/Shikimori.png","cards/Cards/Common/Shuichi Kagaya.png","cards/Cards/Common/Soma Yukihira.png","cards/Cards/Common/Togame.png","cards/Cards/Common/Vermeil.png","cards/Cards/Common/Yato.png","cards/Cards/Common/Yokino Yukinoshita.png","cards/Cards/Epic/C.C.png","cards/Cards/Epic/Coco.png","cards/Cards/Epic/Elfaria Albis Serfort.png","cards/Cards/Epic/Esdeath.png","cards/Cards/Epic/Fikichi Onizuka.png","cards/Cards/Epic/Hestia.png","cards/Cards/Epic/Joe Yabuki.png","cards/Cards/Epic/Oguri Cap.png","cards/Cards/Epic/Tanya Degurechaff.png","cards/Cards/Legendary/David Martinez.png","cards/Cards/Legendary/Krul Tepes.png","cards/Cards/Rare/Amo Empool.png","cards/Cards/Rare/Celty Sturluson.png","cards/Cards/Rare/Decim.png","cards/Cards/Rare/Izaya Orihara.png","cards/Cards/Rare/Kiba.png","cards/Cards/Rare/Kurumi Tokisaki.png","cards/Cards/Rare/Lucy.png","cards/Cards/Rare/Megumin.png","cards/Cards/Rare/Raphtalia.png","cards/Cards/Rare/Shiro.png","cards/Cards/Rare/Shizuka Yoshimoto.png","cards/Cards/Rare/Shizuo Heiwajima.png","cards/Cards/Rare/Taiga Aisaka.png","cards/Cards/Rare/Teoritta.png","cards/Cards/Rare/Vanitas.png","cards/Cards/Rare/Yoichi Isagi.png","cards/WinterCards/Common/Akane Kurokawa.png","cards/WinterCards/Common/Akihito Kanbara.png","cards/WinterCards/Common/Amane Fujimiya.png","cards/WinterCards/Common/Catherine Ward.png","cards/WinterCards/Common/Chisato Nishikigi.png","cards/WinterCards/Common/Chobei Aza.png","cards/WinterCards/Common/Hyakkimaru Daigo.png","cards/WinterCards/Common/Isaac Foster.png","cards/WinterCards/Common/Li Shiya.png","cards/WinterCards/Common/Lina Inverse.png","cards/WinterCards/Common/Princess Tutu.png","cards/WinterCards/Common/Rika Kawai.png","cards/WinterCards/Common/Riko Aida.png","cards/WinterCards/Common/Rory Mercury.png","cards/WinterCards/Common/Takina Inoue.png","cards/WinterCards/Common/Tinasha Meyer.png","cards/WinterCards/Common/Toji Fushiguro.png","cards/WinterCards/Common/Wise Wolf.png","cards/WinterCards/Common/Yami Sukehiro.png","cards/WinterCards/Common/Yumeko Jabami.png","cards/WinterCards/Epic/Hanabi Hyuga.png","cards/WinterCards/Epic/Hinata Hyuga.png","cards/WinterCards/Epic/Ken Kaneki.png","cards/WinterCards/Epic/Reze.png","cards/WinterCards/Legendary/Guts.png","cards/WinterCards/Legendary/Miku Nakano.png","cards/WinterCards/Rare/Alice Nakiri.png","cards/WinterCards/Rare/Asuna Yuuki.png","cards/WinterCards/Rare/Eris Greyrat.png","cards/WinterCards/Rare/Kenzo Tenma.jpg","cards/WinterCards/Rare/Misato Katsuragi.jpg","cards/WinterCards/Rare/Nana Hiiragi.jpg","cards/WinterCards/Rare/Hiyori Iki.jpg","cards/WinterCards/Rare/Roronoa Zoro.png","cards/WinterCards/Rare/Roxy Miguardia.png","cards/WinterCards/Rare/Ruby Hoshino.png","cards/WinterCards/Rare/Shinoa Hiirahi.png"];
const PTS={common:1,rare:3,epic:7,legendary:10,artifact:10,celestial:15,divine:25},CLR={common:'#8b93a7',rare:'#3b9dff',epic:'#b45cff',legendary:'#ffb020',artifact:'#ff2b3f',celestial:'#4de8ff',divine:'#fff3b0'};
const key=s=>s.split('/').pop().replace(/\.[^.]+$/,'').toLowerCase().replace(/[\s_\-.]+/g,'');
const byPath={},byName={};FILES.forEach(f=>{byPath[f.toLowerCase()]=f;byName[key(f)]=f});
const src=id=>{const f=byPath[id.toLowerCase()]||byName[key(id)];return f?f.split('/').map(encodeURIComponent).join('/'):''};
const nameOf=id=>id.split('/').pop().replace(/\.[^.]+$/,'');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=n=>Number(n).toLocaleString('en-US');
const prize=b=>b*2-Math.floor(b*2/10);
const ERR={'Not enough coins':'Не хватает монет','You already have an open battle':'У тебя уже есть открытый бой','Battle not found':'Бой уже занят или отменён','Bad bet':'Неверная ставка','Bad cards':'Карт должно быть от 1 до 20',auth:'Открой игру заново через Telegram'};
let box,data,view='hub',tab='open',bet=100,n=5,busy=false,startCoins=null,timers=[],poll,armed=0,seen=null,fresh=null,tabBtn,navBtns=[],snap,finish;
const $=s=>box.querySelector(s);

document.head.insertAdjacentHTML('beforeend',`<style>
#gm{position:fixed;left:0;right:0;top:0;bottom:80px;z-index:800;background:radial-gradient(120% 60% at 50% 0,#2a1626,#0c0e14 60%);color:#eef0f8;overflow-y:auto;padding:14px;display:none;box-sizing:border-box}
#gm *{box-sizing:border-box}
#gm button{font:inherit;font-weight:800;color:#fff;border:1px solid #ffffff17;background:#1b1f2b;border-radius:14px;padding:11px 14px;cursor:pointer}
#gm button:active{transform:scale(.96)}
#gm button.pri,#gm button.on{background:linear-gradient(135deg,#ff4d2e,#ff8a4c);border-color:transparent;box-shadow:0 6px 18px #ff5a3644}
#gm .top{display:flex;align-items:center;gap:10px;margin-bottom:12px}
#gm .top h2{margin:0;flex:1;font-size:22px}
#gm .pill{background:#171a24;border:1px solid #ffb02055;border-radius:99px;padding:8px 14px;font-weight:800;color:#ffcf66}
#gm .panel{background:#151822e6;border:1px solid #ffffff12;border-radius:20px;padding:14px;margin-bottom:12px}
#gm .mut{color:#8b93a7;font-size:13px}
#gm .row{display:flex;gap:8px;align-items:center}
#gm .chips{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;margin:8px 0 14px}
#gm .chips button{padding:8px 0;font-size:13px}
#gm input{width:100%;min-width:0;text-align:center;font-size:24px;font-weight:800;color:#fff;background:#0d0f16;border:1px solid #ffffff1c;border-radius:14px;padding:9px;outline:0}
#gm input:focus{border-color:#ff7a45}
#gm .step{width:50px;font-size:22px;flex:none}
#gm .hero{padding:20px;border-radius:24px;background:linear-gradient(135deg,#7a1f3d,#ff5a36);cursor:pointer;margin-bottom:12px;box-shadow:0 10px 30px #ff5a3633}
#gm .hero b{display:block;font-size:26px;margin-bottom:4px}
#gm .soon{opacity:.45;text-align:center;border-style:dashed}
#gm .ava{width:42px;height:42px;flex:none;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:18px;background:linear-gradient(135deg,#6d4aff,#ff4d8d)}
#gm .it{display:flex;align-items:center;gap:10px}
#gm .it>div:nth-child(2){flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#gm .duel{display:grid;grid-template-columns:1fr 34px 1fr;gap:8px;align-items:center;text-align:center}
#gm .score{font-size:40px;font-weight:900;line-height:1.1}
#gm .big{position:relative;aspect-ratio:3/4;width:100%;max-height:36vh;margin:6px auto;border-radius:18px;border:2px dashed #ffffff22}
#gm .card{position:absolute;inset:-2px;border-radius:18px;border:3px solid var(--c);box-shadow:0 0 22px var(--c);background:#141722;overflow:hidden;display:grid;place-items:center;font-size:13px;padding:0;animation:flip .4s ease-out}
#gm .card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#gm .card i{position:absolute;right:6px;bottom:6px;font-style:normal;font-weight:900;background:#000d;color:var(--c);border-radius:10px;padding:3px 9px}
#gm .mini{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-content:flex-start;min-height:44px}
#gm .mini span{position:relative;width:30px;height:40px;border-radius:6px;border:2px solid var(--c);background:var(--c);overflow:hidden}
#gm .mini img{width:100%;height:100%;object-fit:cover}
@keyframes flip{from{transform:perspective(600px) rotateY(90deg) scale(.85)}}
</style>`);

const api=async(op,d={})=>(await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,data:d,initData:window.Telegram?.WebApp?.initData||''})})).json();
const msg=t=>{const m=box&&$('#gmMsg');if(m)m.textContent=t};
async function call(op,d,quiet){
 if(busy)return;busy=true;
 try{
  const j=await api(op,d);
  if(!j.ok){msg(ERR[j.error]||'Ошибка сервера');return}
  data=j;if(startCoins===null)startCoins=j.coins;
  const last=j.history[0]?.id||0;
  if(seen!==null&&last>seen&&!j.result&&j.history[0].creator===j.me)fresh=j.history[0];
  seen=Math.max(seen||0,last);
  if(box.style.display==='none')return;
  if(j.result){view='duel';play(j.result)}
  else if(view==='arena'){quiet?lists():arena()}
  else if(view==='hub')hub();
 }catch(e){msg('Нет связи')}finally{busy=false}
}
const top=(title,back)=>`<div class="top">${back?'<button data-a="hub">\u2039</button>':''}<h2>${title}</h2><span class="pill" id="gmCoins">${data?num(data.coins):'...'}</span></div><div id="gmMsg" style="color:#ff8a4c;text-align:center;min-height:18px"></div>`;
function hub(){
 view='hub';
 box.innerHTML=top('Игры')+`<div class="hero" data-a="arena"><b>\u2694\uFE0F Арена</b>Дуэль карт на монеты. Забери банк соперника!<div style="margin-top:12px;font-weight:800">Играть \u203A</div></div><div class="panel soon"><b>Новые игры скоро</b></div>`;
}
function arena(){
 view='arena';armed=0;
 box.innerHTML=top('Арена',1)+`<div class="panel">
 <div class="mut">Ставка</div><div class="row" style="margin-top:6px"><input id="gmBet" inputmode="numeric" value="${bet}"></div>
 <div class="chips">${[1,100,500,1000].map(v=>`<button data-a="bet" data-v="${v}">${v}</button>`).join('')}<button data-a="bet" data-v="all">Всё</button></div>
 <div class="mut">Сколько карт (от 1 до 20)</div><div class="row" style="margin-top:6px"><button class="step" data-a="dec">\u2212</button><input id="gmN" inputmode="numeric" value="${n}"><button class="step" data-a="inc">+</button></div>
 <div class="chips">${[1,3,5,10,20].map(v=>`<button data-a="n" data-v="${v}">${v}</button>`).join('')}</div>
 <button class="pri" style="width:100%" data-a="create" id="gmGo"></button>
 <div class="mut" style="text-align:center;margin-top:8px">Очки: обычная 1 \u00b7 редкая 3 \u00b7 эпик 7 \u00b7 легенда 10<br>Ничья: докручиваем по карте до победы</div></div>
 <div class="chips"><button data-a="tab" data-v="open">Открытые бои</button><button data-a="tab" data-v="mine">Мои бои</button></div><div id="gmList"></div>`;
 $('#gmBet').oninput=e=>{bet=+e.target.value.replace(/\D/g,'')||0;e.target.value=bet||'';label()};
 $('#gmN').oninput=e=>{n=+e.target.value.replace(/\D/g,'')||0;e.target.value=n||'';label()};
 label();lists();
}
const label=()=>{$('#gmGo').textContent=`Создать бой \u00b7 приз ${num(prize(bet))}`};
function lists(){
 if(!data||!$('#gmList'))return;
 $('#gmCoins').textContent=''+num(data.coins);
 box.querySelectorAll('[data-a=tab]').forEach(b=>b.classList.toggle('on',b.dataset.v===tab));
 const me=data.me,av=s=>`<div class="ava">${esc([...String(s||'?')][0])}</div>`;
 let h=fresh?`<div class="panel it" style="border-color:#4ade80">${av('!')}<div><b>Твой бой сыгран!</b></div><button class="pri" data-a="fresh">Смотреть</button></div>`:'';
 if(tab==='open')h+=data.open.map(b=>`<div class="panel it">${av(b.name)}<div><b>${esc(b.name)}</b><div class="mut">${num(b.bet)} монет \u00b7 карт: ${b.cards}</div></div>${b.creator===me?`<button data-a="cancel" data-v="${b.id}">Отменить</button>`:`<button class="pri" data-a="join" data-v="${b.id}">${armed===b.id?'Точно?':'В бой'}</button>`}</div>`).join('')||'<div class="panel soon">Пока никого. Создай первый бой!</div>';
 else h+=data.history.map((b,i)=>{const w=b.winner===me,o=b.creator===me?b.opp_name:b.creator_name;return `<div class="panel it">${av(o)}<div><b style="color:${w?'#4ade80':'#ff6b6b'}">${w?'Победа +'+num(prize(b.bet)-b.bet):'Поражение \u2212'+num(b.bet)}</b><div class="mut">${esc(o)}</div></div><button data-a="replay" data-v="${i}">\u25B6</button></div>`}).join('')||'<div class="panel soon">Боёв ещё не было</div>';
 $('#gmList').innerHTML=h;
}
const face=c=>{const u=src(c.card);return `<div class="card" style="--c:${CLR[c.rarity]}">${esc(nameOf(c.card))}${u?`<img src="${u}" onerror="this.remove()">`:''}<i>+${PTS[c.rarity]}</i></div>`};
const stop=()=>{timers.forEach(clearTimeout);timers=[]};
function play(b){
 stop();view='duel';
 const mine=b.creator===data.me,base=b.cards;
 const P=[{name:'Ты',c:mine?b.creator_cards:b.opp_cards},{name:mine?b.opp_name||'Соперник':b.creator_name,c:mine?b.opp_cards:b.creator_cards}];
 P.forEach(p=>p.c.forEach(c=>{const u=src(c.card);if(u)new Image().src=u}));
 box.innerHTML=top('Дуэль')+`<div class="mut" id="gmRound" style="text-align:center">Приготовься...</div><div class="duel">${[0,1].map(i=>`<div style="grid-column:${i?3:1};grid-row:1"><b>${esc(P[i].name)}</b><div class="score" id="gmS${i}">0</div><div class="big" id="gmB${i}"></div><div class="mini" id="gmM${i}"></div></div>`).join('')}<b style="grid-column:2;grid-row:1">VS</b></div><div id="gmEnd" style="text-align:center;margin-top:10px"><button data-a="skip">Пропустить \u00bb</button></div>`;
 box.scrollTop=0;
 const len=P[0].c.length,sum=[0,0];let shown=0;
 const round=r=>{
  $('#gmRound').textContent=r<base?`Карта ${r+1} из ${base}`:'\u26A1 Ничья! Решающая карта';
  P.forEach((p,i)=>{
   const c=p.c[r],big=$('#gmB'+i),prev=p.c[r-1];
   if(prev){const u=src(prev.card);$('#gmM'+i).insertAdjacentHTML('beforeend',`<span style="--c:${CLR[prev.rarity]}">${u?`<img src="${u}">`:''}</span>`)}
   big.innerHTML=face(c);$('#gmS'+i).textContent=sum[i]+=PTS[c.rarity];
  });
  window.Telegram?.WebApp?.HapticFeedback?.impactOccurred?.('light');
  shown=r+1;
 };
 const end=()=>{
  const w=b.winner===data.me;$('#gmRound').textContent='Бой окончен';
  $('#gmS'+(w?0:1)).style.color='#4ade80';
  $('#gmEnd').innerHTML=`<h2 style="margin:6px;color:${w?'#4ade80':'#ff6b6b'}">${w?'\uD83C\uDFC6 Победа! +'+num(prize(b.bet))+' монет':'Поражение'}</h2><button class="pri" style="width:100%" data-a="arena">К боям</button>`;
  finish=null;
 };
 finish=()=>{stop();while(shown<len)round(shown);end()};
 const step=len>10?800:1200;
 for(let r=0;r<len;r++)timers.push(setTimeout(round,500+r*step,r));
 timers.push(setTimeout(end,500+len*step));
}
function click(e){
 const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,v=t.dataset.v;
 if(a==='arena'){stop();arena();call('arena_list')}
 else if(a==='hub'){stop();hub()}
 else if(a==='bet'){bet=v==='all'?data?.coins||0:+v;$('#gmBet').value=bet;label()}
 else if(a==='n'||a==='inc'||a==='dec'){n=a==='n'?+v:Math.min(20,Math.max(1,n+(a==='inc'?1:-1)));$('#gmN').value=n;label()}
 else if(a==='create'){tab='open';call('arena_create',{bet,cards:n})}
 else if(a==='tab'){tab=v;lists()}
 else if(a==='cancel')call('arena_cancel',{id:+v});
 else if(a==='join'){if(armed!==+v){armed=+v;lists();return}call('arena_join',{id:+v})}
 else if(a==='replay')play(data.history[+v]);
 else if(a==='fresh'){const f=fresh;fresh=null;play(f)}
 else if(a==='skip')finish?.();
}
function open(){
 if(!box){box=document.createElement('div');box.id='gm';box.style.display='none';document.body.append(box);box.addEventListener('click',click)}
 const nav=navBtns[0]?.parentElement;
 if(nav){const r=nav.getBoundingClientRect();box.style.bottom=Math.max(0,innerHeight-r.top+4)+'px'}
 if(box.style.display==='none'&&snap===undefined&&tabBtn){
  const all=[...navBtns,tabBtn];snap=all.map(b=>[b,b.className,b.getAttribute('aria-current'),b.getAttribute('aria-selected')]);
  const act=snap.slice(0,-1).find(s=>snap.slice(0,-1).filter(x=>x[1]===s[1]).length===1),off=snap[snap.length-1];
  if(act)all.forEach(b=>{const s=b===tabBtn?act:off;b.className=s[1];[['aria-current',2],['aria-selected',3]].forEach(([k,i])=>s[i]===null?b.removeAttribute(k):b.setAttribute(k,s[i]))});
 }
 box.style.display='block';hub();call('arena_list');
 clearInterval(poll);poll=setInterval(()=>{if((Date.now()-(window.__act||Date.now())<300000)&&view==='arena'&&!document.hidden&&!armed)call('arena_list',{},true)},30000);
}
function close(next){
 stop();clearInterval(poll);box.style.display='none';
 snap?.forEach(([b,c,cur,sel])=>{b.className=c;[['aria-current',cur],['aria-selected',sel]].forEach(([k,x])=>x===null?b.removeAttribute(k):b.setAttribute(k,x))});snap=undefined;
 if(data&&data.coins!==startCoins){sessionStorage.setItem('gmGo',next);location.reload()}
}
document.addEventListener('click',e=>{
 if(!box||box.style.display==='none')return;
 const b=navBtns.find(x=>x.contains(e.target));if(b)close(b.textContent.trim());
},true);
function mount(tries){
 const all=[...document.querySelectorAll('button,a,[role=tab]')];
 const m=all.find(b=>b.textContent.trim()==='Market'&&[...b.parentElement.children].some(x=>x.textContent.trim()==='Inventory'));
 if(!m){
  if(tries<20)return setTimeout(mount,500,tries+1);
  const f=document.createElement('button');f.textContent='Игры';f.style.cssText='position:fixed;right:12px;bottom:110px;z-index:900;padding:12px;border-radius:99px';f.onclick=open;document.body.append(f);return;
 }
 const nav=m.parentElement;navBtns=[...nav.children];
 const count={};navBtns.forEach(b=>count[b.className]=(count[b.className]||0)+1);
 const off=navBtns.find(b=>count[b.className]>1)||m;
 tabBtn=off.cloneNode(true);
 [...tabBtn.attributes].forEach(a=>{if(!['class','type','style','role'].includes(a.name))tabBtn.removeAttribute(a.name)});
 const icon=tabBtn.querySelector('svg');
 if(icon)icon.innerHTML='<path d="M7 7h10a5 5 0 0 1 5 5v2a3 3 0 0 1-5.4 1.8L15.5 14h-7l-1.1 1.8A3 3 0 0 1 2 14v-2a5 5 0 0 1 5-5zM7 9v4M5 11h4M16 10h.01M18 12h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
 const w=document.createTreeWalker(tabBtn,NodeFilter.SHOW_TEXT);let x;while((x=w.nextNode()))if(/[A-Za-z]/.test(x.textContent))x.textContent='Games';
 nav.insertBefore(tabBtn,m);
 if(getComputedStyle(nav).display==='grid')nav.style.gridTemplateColumns='repeat(4,1fr)';
 tabBtn.addEventListener('click',e=>{e.stopPropagation();open()});
 const go=sessionStorage.getItem('gmGo');
 if(go){sessionStorage.removeItem('gmGo');setTimeout(()=>navBtns.find(b=>b.textContent.trim()===go)?.click(),300)}
}
/*GM2*/
document.head.insertAdjacentHTML('beforeend',`<style>
#gm{background:radial-gradient(90% 260px at 50% 0,#2a1626,#0c0e14)}
.gm-hide{opacity:0!important;pointer-events:none!important}
.gm-path{background:none!important;box-shadow:none!important;border-color:transparent!important}
.gm-path::before,.gm-path::after,.gm-on body::before,.gm-on body::after{display:none!important}
.gm-on,.gm-on body{background:#0c0e14!important}
#gm .poster{position:relative;height:370px;border-radius:28px;overflow:hidden;cursor:pointer;border:1px solid #ff7a4588;background:radial-gradient(80% 60% at 50% 30%,#ff5a3688,#3a0f2b 60%,#140a18);box-shadow:0 14px 40px #ff3d2e55;margin-bottom:14px}
#gm .fan{position:absolute;left:50%;top:34px;width:118px;aspect-ratio:3/4;margin-left:-59px;border-radius:14px;border:2px solid #ffcf66;object-fit:cover;box-shadow:0 8px 24px #000a;transform-origin:50% 130%;animation:float 4s ease-in-out infinite}
#gm .f0{transform:rotate(-19deg);translate:-42px 0}
#gm .f2{transform:rotate(19deg);translate:42px 0;animation-delay:-2s}
#gm .f1{z-index:1;scale:1.12;animation-delay:-1s}
@keyframes float{50%{margin-top:-10px}}
#gm .info{position:absolute;z-index:2;left:0;right:0;bottom:0;padding:40px 16px 16px;text-align:center;background:linear-gradient(transparent,#0d0710 45%)}
#gm .info h1{margin:0;font-size:42px;font-weight:900;letter-spacing:4px;text-shadow:0 0 24px #ff5a36}
#gm .tags{display:flex;gap:6px;justify-content:center;margin:8px 0 12px;flex-wrap:wrap}
#gm .tags span{font-size:12px;font-weight:800;padding:5px 10px;border-radius:99px;background:#ffffff18}
#gm .play{width:100%;font-size:18px;letter-spacing:2px;animation:pulse 1.8s infinite}
@keyframes pulse{50%{box-shadow:0 0 30px #ff6a3dcc}}
#gm .locks{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#gm .lock{height:150px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid #ffffff14;background:linear-gradient(160deg,#242a4a,#10121c)}
#gm .lock:last-child{background:linear-gradient(160deg,#3a2450,#10121c)}
#gm .lock b{font-size:34px;opacity:.5}
#gm .bar{height:10px;border-radius:99px;background:#ff5a5a;overflow:hidden;margin:12px 0}
#gm .bar i{display:block;height:100%;width:50%;background:#4ade80;transition:width .5s}
#gm .feed{display:grid;grid-template-columns:1fr 48px 1fr;gap:8px;align-items:center;justify-items:center;background:#151822;border:1px solid #ffffff12;border-radius:18px;padding:10px;margin-top:8px;animation:flip .4s}
#gm .feed .th{position:relative;width:100%;max-width:96px;aspect-ratio:3/4;border-radius:10px;border:2px solid var(--c);background:#10121a;overflow:hidden}
#gm .feed img{width:100%;height:100%;object-fit:cover}
#gm .feed i{position:absolute;right:3px;bottom:3px;font-style:normal;font-weight:900;font-size:12px;background:#000d;color:var(--c);border-radius:7px;padding:1px 6px}
</style>`);
const pool=(()=>{let a=FILES.filter(f=>/legend/i.test(f));if(a.length<3)a=a.concat(FILES.filter(f=>/epic/i.test(f)));return a.sort(()=>Math.random()-.5).slice(0,3)})();
hub=function(){
 view='hub';
 const open=data?data.open.length:0,wins=data?data.history.filter(b=>b.winner===data.me).length:0;
 box.innerHTML=top('Games')+`<div class="poster" data-a="arena">${pool.map((f,i)=>`<img class="fan f${i}" src="${f.split('/').map(encodeURIComponent).join('/')}">`).join('')}
 <div class="info"><h1>АРЕНА</h1><div class="mut">Дуэль карт. Победитель забирает банк!</div>
 <div class="tags"><span>\u2694\uFE0F PvP</span><span>\uD83D\uDD25 Открытых боёв: ${open}</span></div>
 <button class="pri play">ИГРАТЬ</button></div></div>
 <div class="locks">${[0,1].map(()=>'<div class="lock"><b>?</b>\uD83D\uDD12 Скоро</div>').join('')}</div>`;
};
play=function(b){
 stop();view='duel';
 const mine=b.creator===data.me,base=b.cards;
 const P=[{name:'Ты',c:mine?b.creator_cards:b.opp_cards},{name:mine?b.opp_name||'Соперник':b.creator_name,c:mine?b.opp_cards:b.creator_cards}];
 P.forEach(p=>p.c.forEach(c=>{const u=src(c.card);if(u)new Image().src=u}));
 box.innerHTML=top('Дуэль')+`<div class="mut" id="gmRound" style="text-align:center">Приготовься...</div>
 <div class="duel">${[0,1].map(i=>`<div style="grid-column:${i?3:1};grid-row:1"><b>${esc(P[i].name)}</b><div class="score" id="gmS${i}">0</div><div class="big" id="gmB${i}"></div></div>`).join('')}<b style="grid-column:2;grid-row:1">VS</b></div>
 <div class="bar"><i id="gmBar"></i></div><div id="gmEnd" style="text-align:center"><button data-a="skip">Пропустить \u00bb</button></div><div id="gmFeed"></div>`;
 box.scrollTop=0;
 const len=P[0].c.length,sum=[0,0];let shown=0;
 const thumb=c=>{const u=src(c.card);return `<div class="th" style="--c:${CLR[c.rarity]}">${u?`<img src="${u}">`:''}<i>+${PTS[c.rarity]}</i></div>`};
 const past=r=>{
  const x=PTS[P[0].c[r].rarity],y=PTS[P[1].c[r].rarity];
  $('#gmFeed').insertAdjacentHTML('afterbegin',`<div class="feed">${thumb(P[0].c[r])}<div style="text-align:center"><div class="mut">#${r+1}</div><b style="font-size:20px;color:${x>y?'#4ade80':x<y?'#ff6b6b':'#8b93a7'}">${x>y?'\u25C0':x<y?'\u25B6':'='}</b></div>${thumb(P[1].c[r])}</div>`);
 };
 const round=r=>{
  if(r)past(r-1);
  $('#gmRound').textContent=r<base?`Карта ${r+1} из ${base}`:'\u26A1 Ничья! Решающая карта';
  P.forEach((p,i)=>{$('#gmB'+i).innerHTML=face(p.c[r]);$('#gmS'+i).textContent=sum[i]+=PTS[p.c[r].rarity]});
  $('#gmBar').style.width=100*sum[0]/(sum[0]+sum[1])+'%';
  window.Telegram?.WebApp?.HapticFeedback?.impactOccurred?.('light');
  shown=r+1;
 };
 const end=()=>{
  past(len-1);
  const w=b.winner===data.me;$('#gmRound').textContent='Бой окончен';
  $('#gmS'+(w?0:1)).style.color='#4ade80';
  $('#gmEnd').innerHTML=`<h2 style="margin:6px;color:${w?'#4ade80':'#ff6b6b'}">${w?'\uD83C\uDFC6 Победа! +'+num(prize(b.bet))+' монет':'Поражение'}</h2><button class="pri" style="width:100%" data-a="arena">К боям</button>`;
  finish=null;
 };
 finish=()=>{stop();while(shown<len)round(shown);end()};
 const step=len>10?900:1300;
 for(let r=0;r<len;r++)timers.push(setTimeout(round,500+r*step,r));
 timers.push(setTimeout(end,500+len*step));
};
const openOld=open,closeOld=close;
open=function(){
 openOld();
 let el=navBtns[0]?.parentElement;if(!el)return;
 for(;el&&el!==document.body;el=el.parentElement){
  const p=el.parentElement;
  [...p.children].forEach(s=>{if(s!==el&&s!==box&&!/^(SCRIPT|STYLE)$/.test(s.tagName))s.classList.add('gm-hide')});
  if(p!==document.body)p.classList.add('gm-path');
 }
 document.documentElement.classList.add('gm-on');
};
close=function(next){
 ['gm-hide','gm-path','gm-on'].forEach(c=>document.querySelectorAll('.'+c).forEach(e=>e.classList.remove(c)));
 closeOld(next);
};
/*GM3*/
document.head.insertAdjacentHTML('beforeend',`<style>
#gm{overscroll-behavior:contain}
#gm .g3-poster{position:relative;height:390px;border-radius:28px;overflow:hidden;cursor:pointer;border:1px solid #ff7a4588;background:radial-gradient(80% 60% at 50% 28%,#ff5a3688,#3a0f2b 60%,#140a18);margin-bottom:14px}
#gm .g3-fan{position:absolute;left:50%;top:30px;width:112px;height:150px;margin-left:-56px;border-radius:14px;border:2px solid #ffcf66;object-fit:cover;box-shadow:0 8px 20px #000a;animation:g3f 4s ease-in-out infinite}
#gm .g3-f0{--x:-82px;--y:16px;--r:-14deg}
#gm .g3-f1{--x:0px;--y:0px;--r:0deg;z-index:1}
#gm .g3-f2{--x:82px;--y:16px;--r:14deg}
@keyframes g3f{0%,100%{transform:translate(var(--x),var(--y)) rotate(var(--r))}50%{transform:translate(var(--x),calc(var(--y) - 7px)) rotate(var(--r))}}
#gm .g3-info{position:absolute;z-index:2;left:0;right:0;bottom:0;padding:16px;text-align:center}
#gm .g3-info h1{margin:0 0 4px;font-size:38px;font-weight:900;letter-spacing:4px;text-shadow:0 0 24px #ff5a36}
#gm .g3-tags{display:flex;gap:6px;justify-content:center;margin:8px 0 12px;font-size:12px;font-weight:800}
#gm .g3-tags span{padding:5px 10px;border-radius:99px;background:#ffffff18}
#gm .g3-wide{display:block;width:100%;padding:15px;font-size:17px}
#gm .g3-locks{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#gm .g3-locks div{padding:34px 0;text-align:center;border-radius:22px;border:1px dashed #ffffff22;background:#151822;color:#8b93a7;font-weight:800}
#gm .g3-box{border-radius:22px;padding:16px;margin-bottom:10px;background:#171a25;border:1px solid #ffffff12}
#gm .g3-head{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#8b93a7;font-weight:800}
#gm input.g3-bet{display:block;width:100%;margin:6px 0 10px;padding:4px;border:0;background:none;box-shadow:none;text-align:center;font-size:46px;font-weight:900;color:#ffcf66;outline:0}
#gm .g3-chips{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
#gm .g3-chips button{padding:9px 0;font-size:13px;border-radius:99px}
#gm .g3-count{font-size:28px;color:#fff}
#gm .g3-slide{display:grid;grid-template-columns:44px 1fr 44px;gap:10px;align-items:center;margin-top:10px}
#gm .g3-slide button{padding:8px 0;font-size:20px}
#gm input[type=range]{width:100%;margin:0;padding:0;border:0;background:none;accent-color:#ff6a3d;height:32px}
#gm .g3-go{margin-bottom:8px;border-radius:18px}
#gm .g3-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;margin:14px 0 10px;border-radius:18px;background:#171a25}
#gm .g3-tabs button{border:0}
#gm .g3-it{display:flex;align-items:center;gap:12px;padding:12px;margin-bottom:8px;border-radius:18px;background:#171a25;border:1px solid #ffffff12}
#gm .g3-txt{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#gm .g3-empty{text-align:center;color:#8b93a7;padding:24px}
</style>`);
const g3pics=(()=>{let a=FILES.filter(f=>/legend/i.test(f));if(a.length<3)a=a.concat(FILES.filter(f=>/epic/i.test(f)));return a.sort(()=>Math.random()-.5).slice(0,3)})();
document.addEventListener('error',e=>{
  const im=e.target;
  if(!im||im.tagName!=='IMG'||!/\bg[34]-(f|c)\d/.test(im.className))return;
  const used=[...document.images].map(x=>decodeURIComponent(x.getAttribute('src')||''));
  const rest=FILES.filter(f=>/legend|epic|rare/i.test(f)&&!used.includes(f));
  im.dataset.n=+(im.dataset.n||0)+1;
  if(+im.dataset.n>5||!rest.length){im.remove();return}
  im.src=rest[Math.floor(Math.random()*rest.length)].split('/').map(encodeURIComponent).join('/');
},true);
hub=function(){
 view='hub';
 const o=data?data.open.length:0,w=data?data.history.filter(b=>b.winner===data.me).length:0;
 if($('#g3Hub')){$('#g3Open').textContent=o;$('#g3Wins').textContent=w;if(data)$('#gmCoins').textContent=''+num(data.coins);return}
 box.innerHTML=top('Games')+`<div id="g3Hub"><div class="g3-poster" data-a="arena">${g3pics.map((f,i)=>`<img class="g3-fan g3-f${i}" src="${f.split('/').map(encodeURIComponent).join('/')}">`).join('')}
 <div class="g3-info"><h1>АРЕНА</h1><div class="mut">Дуэль карт. Победитель забирает банк!</div>
 <div class="g3-tags"><span>\u2694\uFE0F PvP</span><span>\uD83D\uDD25 Боёв: <b id="g3Open">${o}</b></span><span>\uD83C\uDFC6 Побед: <b id="g3Wins">${w}</b></span></div>
 <button class="pri g3-wide">ИГРАТЬ</button></div></div>
 <div class="g3-locks"><div>\uD83D\uDD12 Скоро</div><div>\uD83D\uDD12 Скоро</div></div></div>`;
};
const g3sync=()=>{if($('#g3Count'))$('#g3Count').textContent=n};
document.addEventListener('click',g3sync);
arena=function(){
 view='arena';armed=0;
 n=Math.min(20,Math.max(1,n||1));
 box.innerHTML=top('Арена',1)+`<div class="g3-box"><div class="g3-head"><span>СТАВКА</span><span>монеты</span></div>
 <input class="g3-bet" id="gmBet" inputmode="numeric" value="${bet}">
 <div class="g3-chips">${[1,100,500,1000].map(v=>`<button data-a="bet" data-v="${v}">${v}</button>`).join('')}<button data-a="bet" data-v="all">Всё</button></div></div>
 <div class="g3-box"><div class="g3-head"><span>КАРТ В БОЮ</span><b class="g3-count" id="g3Count">${n}</b></div>
 <div class="g3-slide"><button data-a="dec">\u2212</button><input type="range" id="gmN" min="1" max="20" value="${n}"><button data-a="inc">+</button></div></div>
 <button class="pri g3-wide g3-go" data-a="create" id="gmGo"></button>
 <div class="mut" style="text-align:center">Очки: обычная 1 \u00b7 редкая 3 \u00b7 эпик 7 \u00b7 легенда 10</div>
 <div class="g3-tabs"><button data-a="tab" data-v="open">Открытые бои</button><button data-a="tab" data-v="mine">Мои бои</button></div><div id="gmList"></div>`;
 $('#gmBet').oninput=e=>{bet=+e.target.value.replace(/\D/g,'')||0;e.target.value=bet||'';label()};
 $('#gmN').oninput=e=>{n=+e.target.value;g3sync();label()};
 label();lists();
};
lists=function(){
 const list=$('#gmList');if(!data||!list)return;
 $('#gmCoins').textContent=''+num(data.coins);
 box.querySelectorAll('[data-a=tab]').forEach(b=>b.classList.toggle('on',b.dataset.v===tab));
 const me=data.me,av=s=>`<div class="ava">${esc([...String(s||'?')][0])}</div>`,empty=t=>`<div class="g3-empty">${t}</div>`;
 let h=fresh?`<div class="g3-it">${av('!')}<div class="g3-txt"><b>Твой бой сыгран!</b></div><button class="pri" data-a="fresh">Смотреть</button></div>`:'';
 if(tab==='open')h+=data.open.map(b=>`<div class="g3-it">${av(b.name)}<div class="g3-txt"><b>${esc(b.name)}</b><div class="mut">${num(b.bet)} монет \u00b7 карт: ${b.cards}</div></div>${b.creator===me?`<button data-a="cancel" data-v="${b.id}">Отменить</button>`:`<button class="pri" data-a="join" data-v="${b.id}">${armed===b.id?'Точно?':'В бой'}</button>`}</div>`).join('')||empty('Пока никого. Создай первый бой!');
 else h+=data.history.map((b,i)=>{const w=b.winner===me,o=b.creator===me?b.opp_name:b.creator_name;return `<div class="g3-it">${av(o)}<div class="g3-txt"><b style="color:${w?'#4ade80':'#ff6b6b'}">${w?'Победа +'+num(prize(b.bet)-b.bet):'Поражение \u2212'+num(b.bet)}</b><div class="mut">${esc(o)}</div></div><button data-a="replay" data-v="${i}">\u25B6</button></div>`}).join('')||empty('Боёв ещё не было');
 if(list.g3h!==h){list.g3h=h;list.innerHTML=h}
};
/*ORDER*/
let ordTries=0;
const ordTimer=setInterval(()=>{
  if(++ordTries>40)clearInterval(ordTimer);
  const m=navBtns.find(b=>b.textContent.trim()==='Market');
  if(!m||!tabBtn)return;
  if(tabBtn.nextElementSibling!==m)m.parentElement.insertBefore(tabBtn,m);
  navBtns.forEach((b,i)=>b.style.setProperty('order',i*2+2,'important'));
  tabBtn.style.setProperty('order',navBtns.indexOf(m)*2+1,'important');
},300);
/*GM4*/
document.head.insertAdjacentHTML('beforeend',`<style>
#gm .pill{display:inline-flex;align-items:center;gap:8px;color:#fff}
#gm .pill::before,#gm .g4-coin{content:'';display:inline-block;width:15px;height:15px;flex:none;border-radius:50%;background:#ffd45a;border:2px solid #e5a82e;box-shadow:0 0 8px #ffc846aa}
#gm .g4-hero{position:relative;height:150px;overflow:hidden;border-radius:24px;margin-bottom:12px;border:1px solid #ff7a4577;background:radial-gradient(90% 100% at 75% 40%,#ff5a3677,#3a0f2b 60%,#170a18)}
#gm .g4-hero h1{position:absolute;left:18px;top:38px;margin:0;font-size:30px;letter-spacing:3px;text-shadow:0 0 20px #ff5a36}
#gm .g4-hero small{position:absolute;left:18px;top:82px;color:#e8c9d0;font-weight:700}
#gm .g4-hero img{position:absolute;top:22px;width:76px;height:106px;object-fit:cover;border-radius:11px;border:2px solid #ffcf66;box-shadow:0 8px 18px #000b}
#gm .g4-c0{right:96px;transform:rotate(-13deg)}
#gm .g4-c1{right:54px;z-index:1;transform:translateY(-7px)}
#gm .g4-c2{right:12px;transform:rotate(13deg)}
#gm .g4-field{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0;padding:4px 14px;border-radius:18px;background:#0b0d14;border:2px solid #ffcf6655}
#gm .g4-field:focus-within{border-color:#ffcf66;box-shadow:0 0 18px #ffc84655}
#gm .g4-field .g4-coin{width:24px;height:24px}
#gm .g4-field input.g3-bet{flex:1;margin:0;font-size:40px}
#gm .g4-chips{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#gm .g4-chips button{padding:10px 0;font-size:13px;border-radius:12px;background:#222737}
#gm .g4-warn{min-height:18px;margin-top:8px;text-align:center;font-size:12px;color:#ff7b7b;font-weight:800}
#gm .g4-prize{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;text-align:center;padding:14px;margin-bottom:10px;border-radius:20px;background:linear-gradient(135deg,#2b2112,#171a25);border:1px solid #ffcf6644}
#gm .g4-prize b{display:block;font-size:22px}
#gm .g4-prize div:last-child b{color:#4ade80}
#gm .g3-go{padding:17px;font-size:18px}
#gm .g3-go:disabled{opacity:.4;box-shadow:none;cursor:default}
#gm .g3-it{background:linear-gradient(120deg,#1d2130,#151822);border-color:#ff7a4533}
#gm .g3-empty{border:1px dashed #ffffff22;border-radius:20px;padding:30px}
#gm .g3-empty::before{content:'\\2694';display:block;font-size:38px;margin-bottom:8px;color:#ff7a45}
</style>`);
const g4sync=()=>{
 if(!box||!$('#g4Warn'))return;
 const low=data&&bet>data.coins;
 $('#gmGo').disabled=bet<1||low;
 $('#g4Warn').textContent=low?'Не хватает монет':bet<1?'Введи ставку':'';
 $('#g4Bet').textContent=num(bet);
 $('#g4Win').textContent=num(prize(bet));
};
document.addEventListener('click',g4sync);
const g4lists=lists;
lists=function(){g4lists();g4sync()};
arena=function(){
 view='arena';armed=0;
 n=Math.min(20,Math.max(1,n||1));
 box.innerHTML=top('Арена',1)+`<div class="g4-hero"><h1>АРЕНА</h1><small>Победитель берёт банк</small>${g3pics.map((f,i)=>`<img class="g4-c${i}" src="${f.split('/').map(encodeURIComponent).join('/')}">`).join('')}</div>
 <div class="g3-box"><div class="g3-head"><span>ТВОЯ СТАВКА</span><span>\u270E любая сумма</span></div>
 <label class="g4-field"><span class="g4-coin"></span><input class="g3-bet" id="gmBet" inputmode="numeric" placeholder="0" value="${bet||''}"></label>
 <div class="g4-chips">${[['min','Мин'],['half','\u00BD'],['x2','\u00D72'],['100','+100'],['1000','+1000'],['all','Всё']].map(([q,t])=>`<button data-q="${q}">${t}</button>`).join('')}</div>
 <div class="g4-warn" id="g4Warn"></div></div>
 <div class="g3-box"><div class="g3-head"><span>КАРТ В БОЮ</span><b class="g3-count" id="g3Count">${n}</b></div>
 <div class="g3-slide"><button data-a="dec">\u2212</button><input type="range" id="gmN" min="1" max="20" value="${n}"><button data-a="inc">+</button></div></div>
 <div class="g4-prize"><div><span class="mut">Ставка</span><b id="g4Bet"></b></div><b>\u2192</b><div><span class="mut">Приз победителю</span><b id="g4Win"></b></div></div>
 <button class="pri g3-wide g3-go" data-a="create" id="gmGo"></button>
 <div class="mut" style="text-align:center">Очки: обычная 1 \u00b7 редкая 3 \u00b7 эпик 7 \u00b7 легенда 10</div>
 <div class="g3-tabs"><button data-a="tab" data-v="open">Открытые бои</button><button data-a="tab" data-v="mine">Мои бои</button></div><div id="gmList"></div>`;
 const input=$('#gmBet');
 input.oninput=()=>{bet=Number(input.value.replace(/\D/g,'').slice(0,12));input.value=bet||'';label();g4sync()};
 box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{
  const q=b.dataset.q,max=data?data.coins:Infinity;
  const v=q==='min'?1:q==='half'?Math.floor(bet/2):q==='x2'?bet*2:q==='all'?(data?data.coins:bet):bet+Number(q);
  bet=Math.max(1,Math.min(v,max));input.value=bet;label();g4sync();
 });
 $('#gmN').oninput=e=>{n=+e.target.value;g3sync();label()};
 label();lists();
};
/*GM5*/
document.head.insertAdjacentHTML('beforeend',`<style>
#gm .ava,#gm .g5-ava{background-size:cover;background-position:center}
#gm .g5-ava{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 6px;border-radius:50%;border:2px solid #ff8a4c;background-color:#6d4aff;font-weight:800;font-size:22px}
</style>`);
const g5cache=new Map();
const g5get=id=>{
 if(String(id)===String(data.me))return Promise.resolve(ME.avatar);
 if(!g5cache.has(id))g5cache.set(id,fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:window.Telegram?.WebApp?.initData||'',op:'public',value:id})}).then(r=>r.json()).then(r=>{if(!r.ok)throw 0;return r.avatar}).catch(()=>{g5cache.delete(id);return ''}));
 return g5cache.get(id);
};
const g5set=(el,id)=>{
 if(!el||!id)return;
 g5get(id).then(a=>{
  const url=a&&CARD_BY_ID[a]?imgUrl(CARD_BY_ID[a]):/^(https?:|data:image)/.test(a||'')?a:'';
  if(!url)return;
  const img=new Image();
  img.onload=()=>{el.style.backgroundImage='url('+JSON.stringify(url)+')';el.textContent=''};
  img.src=url;
 });
};
const g5other=b=>b.creator!==data.me?b.creator:b.opponent??b.opp??b.opp_id??b.opponent_id??(b.winner!==data.me?b.winner:null);
const g5lists=lists;
lists=function(){
 g5lists();
 const list=$('#gmList');if(!data||!list)return;
 const items=[...list.querySelectorAll('.g3-it')];
 if(fresh)items.shift();
 const rows=tab==='open'?data.open:data.history;
 items.forEach((el,i)=>{if(rows[i])g5set(el.querySelector('.ava'),tab==='open'?rows[i].creator:g5other(rows[i]))});
};
const g5play=play;
play=function(b){
 g5play(b);
 box.querySelectorAll('.duel>div').forEach((col,i)=>{
  const el=document.createElement('span');
  el.className='g5-ava';
  el.textContent=[...col.querySelector('b').textContent][0]||'?';
  col.prepend(el);
  g5set(el,i?g5other(b):data.me);
 });
};
mount(0);
})();
/*NOH*/
;(function(){var s=document.createElement('style');s.textContent='#gm [data-a="tab"]:not([data-v="open"]){display:none!important}';document.head.appendChild(s)})();
/*NOH2*/
;(function(){var s=document.createElement('style');s.textContent='#gm [data-a="tab"][data-v="open"]{grid-column:1/-1!important;flex:1 1 100%!important;width:100%!important;max-width:none!important;text-align:center!important;justify-content:center!important}';document.head.appendChild(s)})();