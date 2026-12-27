(()=>{
const API_='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smooth-endpoint';
const api=async(act,d={})=>{try{return await(await fetch(API_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'mem',act,initData:window.Telegram?.WebApp?.initData||'',...d})})).json()}catch(e){return{ok:false,error:'Нет связи'}}};
document.head.insertAdjacentHTML('beforeend',`<style>
#mem{position:fixed;inset:0;z-index:950;overflow-y:auto;padding:16px;text-align:center;color:#fff;font-family:system-ui;background:radial-gradient(110% 55% at 50% 0,#3a1730,#0c0e14 65%)}
#mem *{box-sizing:border-box}
#mem>*{max-width:420px;margin-left:auto;margin-right:auto}
#mem button{font:800 15px system-ui;color:#fff;background:#1a1d29;border:1px solid #ffffff17;border-radius:16px;padding:13px}
#mem button.on{background:linear-gradient(135deg,#ff4d2e,#ff8a4c)}
#mem .mr{display:flex;gap:8px;align-items:center}#mem .mr>*{flex:1}
#mem h2{font-size:34px;letter-spacing:4px;margin:14px auto}
#mem p{color:#aab1c5;min-height:20px;margin:10px auto}
#mem input{display:block;width:100%;font:800 24px system-ui;text-align:center;color:#ffcf66;background:#11131c;border:1px solid #ffb02055;border-radius:16px;padding:12px;margin:10px 0}
#mem .mi{background:#151822;border:1px solid #ffffff14;border-radius:16px;padding:10px;margin-top:8px;text-align:left}
#mem .mi button{flex:none}
#mem .mg{display:grid;gap:7px;grid-template-columns:repeat(5,1fr)}
#mem .mg button{aspect-ratio:3/4;min-width:0;padding:0;overflow:hidden;border:2px solid #ff7a4555;border-radius:11px;font-size:22px;background:linear-gradient(150deg,#2a1c3d,#121522)}
#mem img{width:100%;height:100%;object-fit:cover;display:block}
#gm [data-mem]{background:linear-gradient(135deg,#4b237a,#b3346c)!important;opacity:1!important}
</style>`);
let box,timer,id,status,n=10,busy=false,changed=false,run=0;
const $=s=>box.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const coins=c=>{if(c==null)return;try{if(state.coins!==c){changed=true;state.coins=c;save();renderHUD()}}catch(e){}};
const msg=t=>{const m=box&&$('#mMsg');if(m)m.textContent=t};
const loop=(fn,ms)=>{clearTimeout(timer);const my=++run;const step=async()=>{if(!busy)await fn(my);if(box&&my===run)timer=setTimeout(step,ms)};step()};
async function act(a,d){
  if(busy)return;busy=true;const r=await api(a,d);busy=false;
  if(box){coins(r.coins);if(!r.ok)msg(r.error)}
  return r;
}
function lobby(){
  id=null;status=null;
  box.innerHTML=`<div class="mr"><button id="mBack">‹ Назад</button></div><h2>МЕМОРИ</h2><p id="mMsg">Дуэль: кто откроет больше пар</p>
  <div class="mr">${[10,20,30].map(v=>`<button data-n="${v}" class="${v===n?'on':''}">${v} карт</button>`).join('')}</div>
  <input id="mBet" type="number" min="1" inputmode="numeric" placeholder="Ставка">
  <div class="mr"><button class="on" id="mNew">Создать игру</button></div><p>Открытые игры</p><div id="mList"></div>`;
  $('#mBack').onclick=close;
  box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;box.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('on',x===b))});
  $('#mNew').onclick=async()=>{
    const bet=Math.floor(+$('#mBet').value);if(!(bet>=1))return msg('Введи ставку');
    const r=await act('create',{num:n,bet});if(box&&r?.ok)enter(r.id);
  };
  loop(async my=>{
    const r=await api('list');if(!box||my!==run)return;
    if(!r.ok)return msg(r.error);
    coins(r.coins);if(r.mine)return enter(r.mine);
    const html=r.games.map(g=>`<div class="mi mr"><div><b>${esc(g.name)}</b><br>${g.cards} карт · ставка ${g.bet}</div><button class="on" data-j="${g.id}">Играть</button></div>`).join('')||'<div class="mi">Пока нет игр</div>';
    const list=$('#mList');if(list.dataset.h===html)return;list.dataset.h=html;list.innerHTML=html;
    list.querySelectorAll('[data-j]').forEach(b=>b.onclick=async()=>{const r=await act('join',{id:+b.dataset.j});if(box&&r?.ok)enter(r.id)});
  },2000);
}
function enter(gid){
  id=gid;status=null;
  box.innerHTML=`<div class="mr"><button id="mBack">‹ Выйти</button></div><h2 id="mScore">МЕМОРИ</h2><p id="mMsg">Загрузка...</p><div class="mg" id="mGrid"></div>`;
  $('#mBack').onclick=close;
  loop(async my=>{const r=await api('state',{id});if(box&&my===run)draw(r)},1000);
}
function draw(r){
  if(!r.ok)return msg(r.error);
  coins(r.coins);status=r.status;
  if(status==='cancelled')return lobby();
  if(status==='open')return msg('Ждём соперника... Не закрывай этот экран');
  const grid=$('#mGrid');
  if(!grid.children.length){
    grid.innerHTML=r.board.map((_,i)=>`<button data-i="${i}">?</button>`).join('');
    [...grid.children].forEach(b=>b.onclick=async()=>{const x=await act('flip',{id,num:+b.dataset.i});if(box&&x?.ok&&x.id===id)draw(x)});
  }
  r.board.forEach((c,i)=>{
    const b=grid.children[i];if(!b||b.dataset.c===(c||''))return;b.dataset.c=c||'';
    if(!c){b.textContent='?';return}
    try{b.innerHTML=`<img src="${imgUrl(CARD_BY_ID[c])}">`}catch(e){b.textContent=c}
  });
  $('#mScore').textContent=r.me+' : '+r.foe;
  if(status==='done'){
    clearTimeout(timer);run++;
    msg(r.result==='win'?'Победа! +'+r.bet+' монет':r.result==='lose'?'Проигрыш: -'+r.bet+' монет':'Ничья. Ставка возвращена');
  }else msg((r.my?'Твой ход':'Ход соперника')+' · '+r.left+' сек');
}
async function close(){
  if(status==='open'){await api('cancel',{id}).then(r=>coins(r.coins));return lobby()}
  if(status==='active'&&!confirm('Выйти? Если не вернёшься, проиграешь.'))return;
  if(status==='done')return lobby();
  clearTimeout(timer);run++;box.remove();box=null;
  if(changed){sessionStorage.setItem('gmGo','Games');location.reload()}
}
const hook=()=>{
  if(document.querySelector('#gm [data-mem]'))return;
  const el=[...document.querySelectorAll('#gm div')].find(x=>/Скоро/.test(x.textContent)&&x.textContent.trim().length<20&&!x.querySelector('div'));
  if(!el)return;
  el.dataset.mem=1;el.textContent='🧠 Мемори';
  el.onclick=()=>{box=document.createElement('div');box.id='mem';document.body.append(box);lobby()};
};
new MutationObserver(hook).observe(document.body,{childList:true,subtree:true});
hook();
})();