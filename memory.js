(()=>{
const URL_='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smooth-endpoint';
const api=async(op,d)=>{try{return await(await fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,initData:window.Telegram?.WebApp?.initData||'',...d})})).json()}catch(e){return{ok:false,error:'Нет связи'}}};
document.head.insertAdjacentHTML('beforeend',`<style>
#mem{position:fixed;inset:0;z-index:950;background:#0c0e14;color:#fff;overflow-y:auto;padding:14px;box-sizing:border-box;font-family:system-ui;text-align:center}
#mem *{box-sizing:border-box}
#mem button{font:800 15px system-ui;color:#fff;background:#1b1f2b;border:1px solid #ffffff22;border-radius:14px;padding:12px}
#mem button.on{background:#ff6a3c}
#mem input{width:100%;font-size:24px;text-align:center;background:#151822;color:#fff;border:1px solid #ffffff33;border-radius:14px;padding:10px;margin:12px 0}
#mem .row{display:flex;gap:8px}#mem .row button{flex:1}
#mem .grid{display:grid;gap:6px;max-width:420px;margin:12px auto}
#mem .grid button{aspect-ratio:3/4;padding:0;overflow:hidden;font-size:11px}
#mem img{width:100%;height:100%;object-fit:cover;display:block}
</style>`);
let box,n=10,game,timer,busy,first,left,changed=false;
const $=s=>box.querySelector(s);
const coins=c=>{if(c==null)return;changed=true;try{state.coins=c;save();renderHUD()}catch(e){}};
const msg=t=>$('#mMsg').textContent=t;
function close(){
  if(game&&!confirm('Выйти? Ставка сгорит.'))return;
  clearInterval(timer);game=null;box.remove();box=null;
  if(changed){sessionStorage.setItem('gmGo','Games');location.reload()}
}
function menu(text){
  clearInterval(timer);game=null;
  box.innerHTML=`<div class="row"><button id="mBack">‹ Назад</button></div><h2>Мемори</h2><p id="mMsg">${text||'Открой все пары и получи ставку ×2'}</p>
  <div class="row">${[10,20,30].map(v=>`<button data-n="${v}" class="${v===n?'on':''}">${v} карт</button>`).join('')}</div>
  <input id="mBet" type="number" min="1" inputmode="numeric" placeholder="Ставка">
  <div class="row"><button class="on" id="mGo">Играть</button></div>`;
  $('#mBack').onclick=close;
  box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;box.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('on',x===b))});
  $('#mGo').onclick=start;
}
async function start(){
  const bet=Math.floor(+$('#mBet').value);
  if(!(bet>=1))return msg('Введи ставку');
  if(busy)return;busy=true;
  const r=await api('mem_start',{cards:n,bet});busy=false;
  if(!box)return;
  if(!r.ok)return msg(r.error);
  coins(r.coins);game=r.game;first=null;left=r.seconds;
  box.innerHTML=`<div class="row"><button id="mBack">‹ Выйти</button></div><h3 id="mTime"></h3><p id="mMsg">Ставка: ${bet}</p><div class="grid" style="grid-template-columns:repeat(${n===30?5:4},1fr)">${Array.from({length:n},(_,i)=>`<button data-i="${i}">?</button>`).join('')}</div>`;
  $('#mBack').onclick=close;
  box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>flip(b,bet));
  const end=Date.now()+left*1000;
  const tick=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000));$('#mTime').textContent='⏱ '+s;if(!s)menu('Время вышло. Ставка сгорела.')};
  tick();timer=setInterval(tick,250);
}
async function flip(b,bet){
  if(busy||!game||b.dataset.open)return;busy=true;
  const id=game,r=await api('mem_flip',{game:id,pos:+b.dataset.i});
  if(!box||game!==id){busy=false;if(r.state==='won')coins(r.coins);return}
  if(!r.ok){busy=false;return msg(r.error)}
  if(r.card){
    b.dataset.open=1;
    try{b.innerHTML=`<img src="${imgUrl(CARD_BY_ID[r.card])}">`}catch(e){b.textContent=r.card}
  }
  if(r.match===undefined){first=b}
  else{
    if(!r.match){
      const a=first;await new Promise(f=>setTimeout(f,700));
      [a,b].forEach(x=>{if(x){delete x.dataset.open;x.textContent='?'}});
    }
    first=null;
  }
  busy=false;
  if(game!==id)return;
  if(r.state==='won'){coins(r.coins);menu('Победа! Получено '+bet*2+' монет')}
  if(r.state==='lost')menu('Проигрыш. Ставка сгорела.');
}
const hook=()=>{
  if(document.querySelector('#gm [data-mem]'))return;
  const el=[...document.querySelectorAll('#gm div')].find(x=>/Скоро/.test(x.textContent)&&x.textContent.trim().length<20&&!x.querySelector('div'));
  if(!el)return;
  el.dataset.mem=1;el.textContent='🧠 Мемори';el.style.cssText+=';opacity:1;cursor:pointer;color:#fff';
  el.onclick=()=>{box=document.createElement('div');box.id='mem';document.body.append(box);menu()};
};
new MutationObserver(hook).observe(document.body,{childList:true,subtree:true});
hook();
})();