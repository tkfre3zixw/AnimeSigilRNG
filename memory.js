(()=>{
const API_='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smooth-endpoint';
const api=async(act,d={})=>{try{return await(await fetch(API_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'mem',act,initData:window.Telegram?.WebApp?.initData||'',...d})})).json()}catch(e){return{ok:false,error:'Нет связи'}}};
document.head.insertAdjacentHTML('beforeend',`<style>
#mem{position:fixed;inset:0;z-index:950;overflow-y:auto;padding:14px 12px 40px;color:#fff;font-family:system-ui;text-align:center;background:radial-gradient(120% 50% at 50% 0,#27205c,#0b0d17 70%)}
#mem *,.mm-hero *{box-sizing:border-box}
#mem>*{max-width:420px;margin-left:auto;margin-right:auto}
#mem button{font:800 15px system-ui;color:#fff;border:0;background:none;padding:0;cursor:pointer}
.mm-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
#mem .mm-back{width:42px;height:42px;border-radius:14px;background:#ffffff12;font-size:24px}
.mm-coins{padding:9px 16px;border-radius:30px;background:#ffffff0f;border:1px solid #ffcf6655;color:#ffcf66;font-weight:800}
.mm-title{font-size:38px;font-weight:900;letter-spacing:5px;text-shadow:0 0 24px #7c6cff}
.mm-sub{color:#a9a6d6;font-size:14px;margin:4px 0 14px;min-height:18px}
.mm-panel{background:#ffffff0a;border:1px solid #8b7bff33;border-radius:24px;padding:14px}
.mm-label{color:#a9a6d6;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:2px;text-align:left;margin:4px 4px 8px}
.mm-row{display:flex;gap:8px;margin-bottom:12px}.mm-row>*{flex:1;min-width:0}
#mem .mm-size{padding:12px 0;border-radius:16px;background:#171a2c;border:2px solid transparent}
#mem .mm-size b{display:block;font-size:26px}.mm-size span{color:#a9a6d6;font-size:12px}
#mem .mm-size.on{border-color:#59e1ff;background:linear-gradient(160deg,#3a2c8f,#1a4a78);box-shadow:0 0 18px #59e1ff55}
#mem input{display:block;width:100%;font:900 28px system-ui;text-align:center;color:#ffcf66;background:#0e1020;border:1px solid #ffcf6655;border-radius:16px;padding:12px;margin:0 0 8px;outline:0}
#mem .mm-quick{padding:9px 0;border-radius:12px;background:#171a2c;font-size:13px}
#mem .mm-go{width:100%;padding:16px;border-radius:18px;font-size:17px;letter-spacing:1px;background:linear-gradient(100deg,#7c4dff,#22b8e6);box-shadow:0 8px 22px #7c4dff55}
.mm-game{display:flex;align-items:center;gap:12px;text-align:left;background:#ffffff0a;border:1px solid #ffffff14;border-radius:18px;padding:11px;margin-bottom:8px}
.mm-ava{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:20px;background:linear-gradient(135deg,#7c4dff,#22b8e6)}
.mm-info{flex:1;min-width:0;color:#a9a6d6;font-size:13px}.mm-info b{display:block;color:#fff;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mem .mm-join{padding:12px 18px;border-radius:14px;background:linear-gradient(100deg,#7c4dff,#22b8e6)}
.mm-empty{color:#77749f;padding:18px;border:1px dashed #ffffff22;border-radius:18px}
.mm-board{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:stretch}
.mm-pl{background:#ffffff0a;border:2px solid transparent;border-radius:18px;padding:8px;color:#a9a6d6;font-size:12px;font-weight:800}
.mm-pl b{display:block;font-size:34px;color:#fff}
.mm-pl.on{border-color:#59e1ff;box-shadow:0 0 16px #59e1ff66;color:#59e1ff}
.mm-bank{align-self:center;color:#ffcf66;font-weight:900;font-size:18px;min-width:70px}.mm-bank span{display:block;font-size:11px;color:#a9a6d6}
.mm-bar{height:6px;border-radius:6px;background:#ffffff14;margin-top:10px;overflow:hidden}
.mm-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7c4dff,#59e1ff);transition:width 1s linear}
.mm-status{font-weight:800;margin:8px 0 10px;min-height:20px}
.mm-grid{display:grid;gap:8px;grid-template-columns:repeat(4,1fr)}
.mm-grid.c10{grid-template-columns:repeat(3,1fr);max-width:360px!important}
.mm-grid.c10 .mm-card:last-child{grid-column:2}
#mem .mm-card{aspect-ratio:3/4;width:100%;min-width:0;overflow:hidden;border-radius:14px;border:2px solid #8b7bff77;font-size:34px;color:#cfc8ff;background:repeating-linear-gradient(45deg,#ffffff0d 0 6px,transparent 6px 12px),linear-gradient(160deg,#3b2a8c,#141a3a)}
#mem .mm-card.open{border-color:#ffcf66;background:#141a3a;animation:mmflip .3s}
.mm-card img{width:100%;height:100%;object-fit:cover;display:block}
@keyframes mmflip{from{transform:rotateY(90deg)}to{transform:none}}
.mm-wait{padding:36px 14px}.mm-spin{width:60px;height:60px;margin:0 auto 18px;border-radius:50%;border:5px solid #ffffff18;border-top-color:#59e1ff;animation:mmspin 1s linear infinite}
@keyframes mmspin{to{transform:rotate(360deg)}}
.mm-end{margin-bottom:12px}.mm-end h3{margin:0 0 10px;font-size:26px}
#gm{overflow-y:auto!important}
.mm-hero{width:100%;margin:14px 0;padding:22px 16px 16px;border-radius:28px;border:1px solid #59e1ff77;text-align:center;color:#fff;cursor:pointer;background:radial-gradient(90% 70% at 50% 15%,#33379a,#131331 75%);box-shadow:0 0 26px #7c4dff33}
.mm-fan{display:flex;justify-content:center;align-items:center;height:160px}
.mm-fan div{width:100px;height:140px;flex:none;overflow:hidden;border-radius:14px;border:2px solid #59e1ff;display:grid;place-items:center;font-size:52px;font-weight:900;background:repeating-linear-gradient(45deg,#ffffff12 0 6px,transparent 6px 12px),linear-gradient(160deg,#5a3fd0,#1b2555);box-shadow:0 8px 20px #0008}
.mm-fan div:nth-child(1){transform:rotate(-12deg);margin-right:-10px}
.mm-fan div:nth-child(2){position:relative;z-index:1;height:154px;width:110px}
.mm-fan div:nth-child(3){transform:rotate(12deg);margin-left:-10px}
.mm-name{font-size:38px;font-weight:900;letter-spacing:5px;margin-top:10px;text-shadow:0 0 22px #59e1ff}
.mm-desc{color:#a9a6d6;font-size:13px;margin:4px 0 10px}
.mm-chips span{display:inline-block;margin:0 3px;padding:6px 11px;border-radius:20px;background:#ffffff14;font-size:12px;font-weight:800}
.mm-play{margin-top:14px;padding:17px;border-radius:16px;font-weight:900;font-size:17px;background:linear-gradient(100deg,#7c4dff,#22b8e6)}
</style>`);
let box,timer,id,status,n=10,busy=false,changed=false,run=0;
const $=s=>box.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const coins=c=>{if(c==null)return;try{if(state.coins!==c){changed=true;state.coins=c;save();renderHUD()}}catch(e){}const el=box&&$('#mCoins');if(el)el.textContent='🪙 '+c};
const myCoins=()=>{try{return state.coins}catch(e){return 0}};
const msg=t=>{const m=box&&$('#mMsg');if(m)m.textContent=t};
const loop=(fn,ms)=>{clearTimeout(timer);const my=++run;const step=async()=>{if(!busy)await fn(my);if(box&&my===run)timer=setTimeout(step,document.hidden||Date.now()-(window.__act||Date.now())>300000?15000:Math.max(ms,2000))};step()};
async function act(a,d){
  if(busy)return;busy=true;const r=await api(a,d);busy=false;
  if(box){coins(r.coins);if(!r.ok)msg(r.error)}
  return r;
}
const top=()=>`<div class="mm-top"><button class="mm-back" id="mBack">‹</button><div class="mm-coins" id="mCoins">🪙 ${myCoins()}</div></div>`;
document.head.insertAdjacentHTML('beforeend',`<style>
/* mm-art */
#mem{background:radial-gradient(120% 45% at 50% 0,#12325f,#090e1a 70%)}
#mem .mm-back,#mem .mm-coins{background:#111b30;border:1px solid #3b82f655}
.mm-h{font-size:24px;font-weight:900;letter-spacing:3px}
#mem .mm-sub{color:#8ea6cc}
.mm-tabs{display:flex;gap:6px;padding:5px;border-radius:16px;background:#0e1628;border:1px solid #ffffff12;margin-bottom:12px}
#mem .mm-tabs button,#mem .mm-f button{flex:1;padding:11px 0;border-radius:12px;color:#8ea6cc}
#mem .mm-tabs button.on{background:linear-gradient(100deg,#2563eb,#38bdf8);color:#fff}
.mm-f{display:flex;gap:6px;margin-bottom:10px}
#mem .mm-f button{background:#111b30;border:1px solid #ffffff12;font-size:13px}
#mem .mm-f button.on{border-color:#38bdf8;color:#fff;background:#17315c}
#mem .mm-panel{background:#0f182b;border:1px solid #3b82f640}
#mem .mm-size{background:#111b30;border:2px solid transparent}
#mem .mm-size.on{background:#17315c;border-color:#38bdf8;box-shadow:none}
.mm-step{display:flex;gap:8px;margin-bottom:8px}
#mem .mm-step button{width:56px;flex:none;border-radius:14px;background:#17315c;font-size:26px}
#mem .mm-step input{margin:0;flex:1;min-width:0;color:#fff;background:#0a1120;border:1px solid #3b82f666}
#mem .mm-quick{background:#111b30}
.mm-sum{background:#0a1120;border-radius:14px;padding:6px 12px;margin-bottom:12px;font-size:14px;color:#8ea6cc}
.mm-sum div{display:flex;justify-content:space-between;padding:5px 0}.mm-sum b{color:#fff}
#mem .mm-go,#mem .mm-join{background:linear-gradient(100deg,#2563eb,#38bdf8);box-shadow:none}
#mem button:disabled{opacity:.4}
#mem .mm-game{background:#0f182b;border-color:#3b82f633}
#mem .mm-ava{background:linear-gradient(135deg,#2563eb,#38bdf8)}
.mm-rules{margin-top:14px;text-align:left;color:#8ea6cc;font-size:13px;line-height:1.7;background:#0f182b;border-radius:14px;padding:11px 14px}
.mm-rules summary{font-weight:800;color:#fff;cursor:pointer}
#mem .mm-card{border-color:#3b82f688;background:repeating-linear-gradient(45deg,#ffffff0d 0 6px,transparent 6px 12px),linear-gradient(160deg,#1d4ed8,#0b1530)}
#mem .mm-card.open{border-color:#7dd3fc}
#mem .mm-pl.on{border-color:#38bdf8;box-shadow:none;color:#38bdf8}
#mem .mm-bar i{background:linear-gradient(90deg,#2563eb,#38bdf8)}
#mem .mm-spin{border-top-color:#38bdf8}
</style>`);
let tab='list',filter=0,cheap=true,games=[];
const load=(k,d)=>{try{return+localStorage.getItem(k)||d}catch(e){return d}};
const keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function lobby(){
  id=null;status=null;n=load('mmN',10);
  box.innerHTML=`<div class="mm-top"><button class="mm-back" id="mBack">‹</button><div class="mm-h">МЕМОРИ</div><div class="mm-coins" id="mCoins">🪙 ${myCoins()}</div></div>
  ${banner()}<div class="mm-tabs"><button data-t="list">Игры <span id="mCount"></span></button><button data-t="new">+ Создать</button></div>
  <div class="mm-sub" id="mMsg"></div>
  <div id="tList"><div class="mm-f">${[0,10,20,30].map(v=>`<button data-f="${v}">${v||'Все'}</button>`).join('')}<button id="mSort"></button></div><div id="mList"><div class="mm-empty">Загрузка...</div></div></div>
  <div id="tNew" class="mm-panel"><div class="mm-label">Карточки</div>
  <div class="mm-row">${[10,20,30].map(v=>`<button class="mm-size" data-n="${v}"><b>${v}</b><span>${v/2} пар</span></button>`).join('')}</div>
  <div class="mm-label">Ставка</div>
  <div class="mm-step"><button id="mMinus">−</button><input id="mBet" type="number" min="1" inputmode="numeric"><button id="mPlus">+</button></div>
  <div class="mm-row">${['Мин','½','×2','Макс'].map(v=>`<button class="mm-quick" data-b="${v}">${v}</button>`).join('')}</div>
  <div class="mm-sum"><div>Банк игры<b id="sBank"></b></div><div>При победе<b id="sWin" style="color:#4ade80"></b></div><div>При поражении<b id="sLose" style="color:#f87171"></b></div><div>При ничьей<b>ставка вернётся</b></div></div>
  <button class="mm-go" id="mNew">СОЗДАТЬ ИГРУ</button></div>
  <details class="mm-rules"><summary>Как играть</summary>Открывай по две карты. Нашёл пару - получаешь очко и ходишь ещё раз. Не нашёл - ход соперника. На ход 20 секунд. Два пропуска подряд - поражение. У кого больше пар, тот забирает банк.</details>`;
  const bet=$('#mBet');
  const val=()=>Math.max(0,Math.floor(+bet.value)||0);
  const sum=()=>{const v=val();$('#sBank').textContent='🪙 '+v*2;$('#sWin').textContent='+'+v;$('#sLose').textContent='-'+v;$('#mNew').disabled=v<1||v>myCoins()};
  const setBet=v=>{bet.value=Math.max(1,Math.min(Math.floor(v),myCoins()||1));sum()};
  const mark=()=>{
    box.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
    box.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',+b.dataset.f===filter));
    box.querySelectorAll('[data-n]').forEach(b=>b.classList.toggle('on',+b.dataset.n===n));
    $('#tList').style.display=tab==='list'?'':'none';$('#tNew').style.display=tab==='new'?'':'none';
    $('#mSort').textContent=cheap?'🪙 ↑':'🪙 ↓';
  };
  const render=()=>{
    $('#mCount').textContent=games.length?'('+games.length+')':'';
    const html=games.filter(g=>!filter||g.cards===filter).sort((a,b)=>cheap?a.bet-b.bet:b.bet-a.bet).map(g=>`<div class="mm-game"><div class="mm-ava">${esc([...String(g.name||'?')][0])}</div><div class="mm-info"><b>${esc(g.name)}</b>${g.cards} карт · ставка 🪙 ${g.bet}</div><button class="mm-join" data-j="${g.id}" ${g.bet>myCoins()?'disabled':''}>${g.bet>myCoins()?'Мало монет':'Играть'}</button></div>`).join('')||'<div class="mm-empty">Подходящих игр пока нет<button class="mm-go" onclick="document.querySelector(`#mem [data-t=new]`).click()">СОЗДАТЬ ИГРУ</button></div>';
    const list=$('#mList');if(list.dataset.h===html)return;list.dataset.h=html;list.innerHTML=html;
    list.querySelectorAll('[data-j]').forEach(b=>b.onclick=async()=>{const r=await act('join',{id:+b.dataset.j});if(box&&r?.ok)enter(r.id)});
  };
  $('#mBack').onclick=close;
  box.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;mark()});
  box.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filter=+b.dataset.f;mark();render()});
  box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;keep('mmN',n);mark()});
  $('#mSort').onclick=()=>{cheap=!cheap;mark();render()};
  $('#mMinus').onclick=()=>setBet(val()-1);
  $('#mPlus').onclick=()=>setBet(val()+1);
  box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b;setBet(k==='Мин'?1:k==='½'?val()/2:k==='×2'?val()*2:myCoins())});
  bet.oninput=sum;
  $('#mNew').onclick=async()=>{const v=val();keep('mmBet',v);const r=await act('create',{num:n,bet:v});if(box&&r?.ok)enter(r.id)};
  setBet(load('mmBet',1));mark();
  loop(async my=>{
    const r=await api('list');if(!box||my!==run)return;
    if(!r.ok){$('#mList').innerHTML='';$('#mList').dataset.h='';return msg(r.error==='Auth failed'?'Нет входа. Открой игру через бота в Telegram':r.error)}
    msg('');coins(r.coins);if(r.mine)return enter(r.mine);
    games=r.games;sum();render();
  },2000);
}
document.head.insertAdjacentHTML('beforeend',`<style>
#mem{background:radial-gradient(80% 35% at 15% 0,#1d4ed866,transparent 70%),radial-gradient(70% 35% at 100% 25%,#06b6d433,transparent 70%),#080d19}
.mm-ban{display:flex;justify-content:space-between;align-items:center;height:132px;overflow:hidden;margin-bottom:12px;padding:0 12px 0 18px;border-radius:22px;text-align:left;border:1px solid #60a5fa66;background:linear-gradient(120deg,#1e3a8a,#0f172a 60%,#0e4a6e);box-shadow:0 10px 28px #2563eb33,inset 0 1px 0 #ffffff26}
.mm-ban b{display:block;font-size:20px}.mm-ban span{font-size:13px;color:#bfdbfe}
.mm-cards{display:flex}
.mm-cards i{width:64px;height:90px;margin-left:-20px;overflow:hidden;border-radius:10px;border:2px solid #7dd3fc;box-shadow:0 6px 16px #000a;transform:rotate(-10deg) translateY(6px)}
.mm-cards i:nth-child(2){transform:translateY(-6px);z-index:1}.mm-cards i:nth-child(3){transform:rotate(10deg) translateY(6px)}
.mm-cards img{width:100%;height:100%;object-fit:cover}
#mem .mm-game{border-color:#3b82f666;background:linear-gradient(110deg,#13234a,#0f182b);box-shadow:0 6px 16px #0006}
.mm-empty .mm-go{margin-top:12px}
.mm-hud{display:grid;grid-template-columns:40px 1fr auto 1fr;gap:6px;align-items:center}
#mem .mm-hud .mm-back{width:40px;height:56px}
#mem .mm-pl{display:flex;justify-content:space-between;align-items:center;height:56px;padding:0 10px;font-size:11px;border-radius:16px;background:#111b30;transition:.2s}
#mem .mm-pl b{font-size:30px}
#mem .mm-pl.on{background:#17315c;box-shadow:0 0 18px #38bdf877}
.mm-hud .mm-bank{min-width:58px;font-size:16px}
.mm-bar i.low{background:#f43f5e!important}
.mm-status.shake{animation:mmshake .35s}
@keyframes mmshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
#mem>.mm-grid{display:grid;justify-content:center;gap:7px;max-width:420px}
#mem>.mm-grid .mm-card{grid-column:auto;position:relative;display:block;width:100%;aspect-ratio:18/25;overflow:visible;border:0;background:none;animation:none;perspective:700px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .1s,opacity .2s}
#mem .mm-card:active{transform:scale(.92)}
.mm-in{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .28s}
.mm-card.open .mm-in{transform:rotateY(180deg)}
.mm-bk,.mm-fr{position:absolute;inset:0;overflow:hidden;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.mm-bk{display:grid;place-items:center;font-size:24px;color:#bfdbfe;border:2px solid #60a5fa;background:repeating-linear-gradient(45deg,#ffffff12 0 5px,transparent 5px 10px),linear-gradient(160deg,#2563eb,#0b1a42);box-shadow:inset 0 0 14px #0007}
.mm-fr{transform:rotateY(180deg);border:2px solid #7dd3fc;background:#0f182b}
.mm-card.pair .mm-fr{border-color:#4ade80;box-shadow:0 0 14px #4ade80aa}
.mm-card.wait .mm-bk{border-color:#fff;animation:mmwait .5s infinite alternate}
@keyframes mmwait{to{box-shadow:0 0 18px #7dd3fc;filter:brightness(1.6)}}
.mm-grid.lock .mm-card:not(.open){opacity:.55}
.mm-toast{position:fixed;left:0;right:0;top:45%;margin:auto;width:max-content;padding:14px 30px;border-radius:40px;font-size:24px;font-weight:900;letter-spacing:2px;background:linear-gradient(100deg,#2563eb,#38bdf8);box-shadow:0 0 34px #38bdf8;opacity:0;pointer-events:none;z-index:5}
.mm-toast.go{animation:mmtoast .9s}
@keyframes mmtoast{0%{opacity:0;transform:scale(.6)}25%,70%{opacity:1;transform:scale(1)}100%{opacity:0}}
#mem .mm-end{position:fixed;left:12px;right:12px;bottom:16px;margin:auto;z-index:6;background:#0f182bf2;box-shadow:0 0 40px #000}
</style>`);
let ver=0,flying=false,queued=null,wasMy=null,seenPairs=0;
function buzz(t){try{const h=window.Telegram.WebApp.HapticFeedback;t==='tap'?h.impactOccurred('light'):h.notificationOccurred(t)}catch(e){}}
function banner(){
  let c='';try{c=Object.values(CARD_BY_ID).sort(()=>Math.random()-.5).slice(0,3).map(x=>`<i><img src="${imgUrl(x)}"></i>`).join('')}catch(e){}
  return `<div class="mm-ban"><div><b>Дуэль памяти</b><span>Найди больше пар<br>и забери банк</span></div><div class="mm-cards">${c}</div></div>`;
}
function enter(gid){
  id=gid;status=null;wasMy=null;queued=null;flying=false;seenPairs=0;ver++;
  box.innerHTML=`<div class="mm-hud"><button class="mm-back" id="mBack">‹</button><div class="mm-pl" id="mP1">ТЫ<b id="mS1">0</b></div><div class="mm-bank" id="mBank"></div><div class="mm-pl" id="mP2">ВРАГ<b id="mS2">0</b></div></div>
  <div class="mm-bar"><i id="mTime"></i></div><div class="mm-status" id="mMsg">Загрузка...</div><div id="mEnd"></div><div class="mm-grid" id="mGrid"></div><div class="mm-toast" id="mToast">ТВОЙ ХОД</div>`;
  box.scrollTop=0;
  $('#mBack').onclick=close;
  loop(async my=>{const v=ver;const r=await api('state',{id});if(box&&my===run&&v===ver&&!flying)draw(r)},800);
}
async function tap(i){
  const b=$('#mGrid').children[i];
  if(status!=='active'||!b||b.classList.contains('open'))return;
  if(!wasMy){const m=$('#mMsg');m.classList.remove('shake');void m.offsetWidth;m.classList.add('shake');return buzz('warning')}
  if(flying){if(queued===null&&!b.classList.contains('wait')){queued=i;b.classList.add('wait')}return}
  flying=true;ver++;b.classList.add('wait');buzz('tap');
  const gid=id,my=run;
  const r=await api('flip',{id:gid,num:i});
  flying=false;ver++;
  if(!box||gid!==id||my!==run)return;
  const q=queued;queued=null;
  box.querySelectorAll('.mm-card.wait').forEach(x=>x.classList.remove('wait'));
  if(!r.ok)return msg(r.error);
  draw(r);
  if(q!==null&&r.my&&r.status==='active')tap(q);
}
function fit(total){
  const g=$('#mGrid'),W=Math.min(box.clientWidth-24,420),H=box.clientHeight-g.offsetTop-14;
  let best=0,cols=5;
  for(let c=3;c<=6;c++){const rows=Math.ceil(total/c),w=Math.min((W-7*(c-1))/c,(H-7*(rows-1))/rows*.72,130);if(w>best){best=w;cols=c}}
  if(best<56){cols=5;best=(W-28)/5}
  g.style.gridTemplateColumns=`repeat(${cols},${Math.floor(best)}px)`;
}
function draw(r){
  if(!r.ok)return msg(r.error);
  coins(r.coins);status=r.status;
  if(status==='cancelled')return lobby();
  $('#mBank').innerHTML='🪙 '+r.bet*2+'<span>банк</span>';
  if(status==='open'){
    if(!$('#mStop')){$('#mEnd').innerHTML='<div class="mm-panel mm-wait"><div class="mm-spin"></div><h3>Ждём соперника</h3><div class="mm-sub">Не закрывай этот экран</div><button class="mm-go" id="mStop">ОТМЕНИТЬ ИГРУ</button></div>';$('#mStop').onclick=close}
    return msg('');
  }
  if(status!=='done')$('#mEnd').innerHTML='';
  const grid=$('#mGrid');
  if(!grid.children.length){
    grid.innerHTML=r.board.map(()=>'<button class="mm-card"><span class="mm-in"><span class="mm-bk">✦</span><span class="mm-fr"></span></span></button>').join('');
    [...grid.children].forEach((b,i)=>b.onclick=()=>tap(i));
  }
  const cnt={};r.board.forEach(c=>{if(c)cnt[c]=(cnt[c]||0)+1});
  r.board.forEach((c,i)=>{
    const b=grid.children[i];if(!b)return;
    if(c&&b.dataset.c!==c){b.dataset.c=c;const f=b.querySelector('.mm-fr');try{f.innerHTML=`<img src="${imgUrl(CARD_BY_ID[c])}">`}catch(e){f.textContent=c}}
    b.classList.toggle('open',!!c);b.classList.toggle('pair',cnt[c]===2);
  });
  const pairs=Object.values(cnt).filter(v=>v===2).length;
  if(pairs>seenPairs&&seenPairs>=0)buzz('success');seenPairs=pairs;
  $('#mS1').textContent=r.me;$('#mS2').textContent=r.foe;
  const live=status==='active';
  $('#mP1').classList.toggle('on',live&&!!r.my);$('#mP2').classList.toggle('on',live&&!r.my);
  grid.classList.toggle('lock',live&&!r.my);
  const bar=$('#mTime');bar.style.width=live?Math.max(0,Math.min(100,r.left*5))+'%':'0';bar.classList.toggle('low',r.left<=5);
  if(live){
    if(r.my&&!wasMy){$('#mToast').classList.remove('go');void $('#mToast').offsetWidth;$('#mToast').classList.add('go');buzz('success')}
    wasMy=!!r.my;msg((r.my?'Твой ход':'Ход соперника')+' · '+r.left+' сек');
  }
  if(status==='done'){
    clearTimeout(timer);run++;msg('');
    const t=r.result==='win'?['🏆 Победа!','+'+r.bet+' монет']:r.result==='lose'?['Проигрыш','-'+r.bet+' монет']:['Ничья','Ставка возвращена'];
    $('#mEnd').innerHTML=`<div class="mm-panel mm-end"><h3>${t[0]}</h3><div class="mm-sub">${t[1]}</div><button class="mm-go" id="mAgain">В ЛОББИ</button></div>`;
    $('#mAgain').onclick=lobby;
  }
  fit(r.board.length);
}
async function close(){
  if(status==='open'){await api('cancel',{id}).then(r=>coins(r.coins));return lobby()}
  if(status==='active'&&!confirm('Выйти? Если не вернёшься, проиграешь.'))return;
  if(status==='done')return lobby();
  clearTimeout(timer);run++;box.remove();box=null;
  if(changed){sessionStorage.setItem('gmGo','Games');location.reload()}
}
const open=()=>{if(box)return;box=document.createElement('div');box.id='mem';document.body.append(box);lobby()};
const hook=()=>{
  if(document.querySelector('#gm [data-mem]'))return;
  const el=[...document.querySelectorAll('#gm div')].find(x=>/Скоро/.test(x.textContent)&&x.textContent.trim().length<20&&!x.querySelector('div'));
  if(!el)return;
  const row=el.parentElement,host=/арена/i.test(row.textContent)?el:row;
  let face='?';
  try{const all=Object.values(CARD_BY_ID);face=`<img src="${imgUrl(all[Math.floor(Math.random()*all.length)])}" style="width:100%;height:100%;object-fit:cover">`}catch(e){}
  const hero=document.createElement('div');hero.className='mm-hero';hero.dataset.mem=1;
  hero.innerHTML=`<div class="mm-fan"><div>${face}</div><div>?</div><div>${face}</div></div><div class="mm-name">МЕМОРИ</div><div class="mm-desc">Найди больше пар и забери банк!</div><div class="mm-chips"><span>🧠 PvP</span><span>🃏 10 · 20 · 30</span><span>🪙 Своя ставка</span></div><div class="mm-play">ИГРАТЬ</div>`;
  hero.onclick=open;
  host.parentElement.insertBefore(hero,host);
  el.remove();
  if(row.lastElementChild){row.lastElementChild.style.gridColumn='1/-1';row.style.marginBottom='100px'}
};
new MutationObserver(hook).observe(document.body,{childList:true,subtree:true});
hook();
})();