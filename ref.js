(()=>{
if(window.__ref)return;window.__ref=1;
const U='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const W=()=>(window.Telegram||{}).WebApp||{};
const user=()=>(W().initDataUnsafe||{}).user||{};
const api=()=>fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:W().initData||'',op:'ref'})}).then(r=>r.json());
/* friends, name, color, hole center x, y, radius (px of 320) */
const T=[[1,'Первая связь','#ff7a7a',160,160,114],[5,'Команда','#ff8a5c',160,160,114],[10,'Отряд','#6fd0ff',160,160,114],[25,'Гильдия','#ff4fd8',160,160,114],[50,'Клан','#ff5c7a',160,160,114],[100,'Альянс','#6f8bff',160,160,114],[250,'Легион','#ffa83d',160,160,114],[500,'Король гильдии','#b16bff',160,160,114]];
const art=i=>'rf/ref'+T[i][0]+'.png?v=2';
const zm=i=>i?1:1.06;
const fx=(i,g)=>i?'brightness(1.35) saturate(1.35) drop-shadow(0 0 '+2*g+'px '+T[i][2]+') drop-shadow(0 0 '+(3+i*1.2)*g+'px '+T[i][2]+')':'none';
window.refRing=id=>{const i=T.findIndex(t=>'ref'+t[0]===id);if(i<0)return'';const t=T[i],s=37*zm(i)/t[5];return'<span class="fg brf"><svg class="rzx" viewBox="4 4 92 92" overflow="visible" style="filter:'+fx(i,.4)+'"><image href="'+art(i)+'" x="'+(50-t[3]*s)+'" y="'+(50-t[4]*s)+'" width="'+320*s+'" height="'+320*s+'"/></svg></span>'};
const css=`
.ref-btn{grid-column:1/-1;height:44px;border-radius:12px;font-size:14px;font-weight:800;color:#fff;border:1px solid #b79bff77;background:linear-gradient(135deg,#3b2a6e,#1d4666)}
#rf{position:fixed;inset:0;z-index:99990;display:flex;align-items:flex-end;background:#05060de6;color:#fff;animation:rfa .2s}
#rf .s{--c:#8b78ff;display:flex;flex-direction:column;width:100%;height:95%;box-sizing:border-box;overflow:hidden;border-radius:28px 28px 0 0;background:#0f111c;border-top:1px solid #ffffff22;animation:rfu .32s cubic-bezier(.2,.9,.3,1)}
#rf .h{display:flex;justify-content:space-between;align-items:center;padding:14px 16px 8px;font-size:20px;font-weight:900}
#rf button{outline:0;font-family:inherit;color:#fff;transition:transform .14s}#rf button:active{transform:scale(.94)}
#rf .x{width:34px;height:34px;border:0;border-radius:12px;background:#ffffff14;font-size:15px}
#rf .body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 14px 16px}
#rf .hero{display:flex;flex-direction:column;align-items:center;padding:12px 0 14px;border-radius:24px;border:1px solid #ffffff12;background:radial-gradient(circle at 50% 38%,color-mix(in srgb,var(--c) 34%,transparent),transparent 66%),#161929}
#rf .av{position:relative;width:240px;height:240px}
#rf .av i{position:absolute;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:44px;background:#252049 center/cover}
#rf .av img{position:absolute;inset:0;width:240px;height:240px}
#rf .av img.pop{animation:rfp .3s}
#rf .nm{font-size:20px;font-weight:900;margin-top:6px}
#rf .goal{font-size:13px;opacity:.75;margin-top:2px}
#rf .bar{width:72%;height:8px;margin-top:9px;border-radius:9px;background:#ffffff17;overflow:hidden}
#rf .bar u{display:block;height:100%;border-radius:9px;background:var(--c)}
#rf .g{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:10px}
#rf .f{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:7px 2px;border-radius:18px;background:#171a2a;border:2px solid transparent;font-size:11px;font-weight:800}
#rf .f img{width:100%;max-width:76px;aspect-ratio:1}
#rf .f.lock{color:#8f96ad}#rf .f.lock img{opacity:.9}
#rf .f.ok{color:#7ee2a8}
#rf .f.sel{border-color:var(--c);background:#222643}#rf .f.sel img{opacity:1}
#rf .rw{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
#rf .rw div{padding:11px 4px;border-radius:18px;text-align:center;border:1px solid #ffffff12;background:linear-gradient(170deg,#262b4a,#171a2b)}
#rf .rw em{display:block;font-style:normal;font-size:22px}#rf .rw b{display:block;font-size:15px;margin-top:3px}#rf .rw small{display:block;font-size:10px;opacity:.6;line-height:1.35}
#rf .st{display:flex;margin-top:10px;border-radius:18px;background:#ffffff0a;padding:9px 0}
#rf .st div{flex:1;text-align:center;font-size:11px;opacity:.85}#rf .st div+div{border-left:1px solid #ffffff12}#rf .st b{display:block;font-size:19px}
#rf .note{margin-top:9px;text-align:center;font-size:12px;opacity:.6}
#rf .act{display:flex;gap:8px;padding:10px 14px calc(env(safe-area-inset-bottom) + 14px);border-top:1px solid #ffffff12;background:#0f111c}
#rf .act button{height:52px;border:0;border-radius:17px;font-weight:800;font-size:15px}
#rf .send{flex:1;background:linear-gradient(135deg,#6d4aff,#c04dff)}
#rf .act .copy{width:62px;background:#2a2f4a;font-size:20px}
#rf .won{margin-bottom:10px;padding:14px;border-radius:18px;border:1px solid #ffcf6a88;background:#3a2a1266;text-align:center;font-weight:800}
#rf .won img{width:72px;border-radius:10px;margin:8px 4px 0}
#rf .wait{padding:60px 0;text-align:center;opacity:.6}
@keyframes rfa{from{opacity:0}}@keyframes rfu{from{transform:translateY(80px);opacity:0}}@keyframes rfp{from{transform:scale(.86);opacity:0}}
@media (prefers-reduced-motion:reduce){#rf,#rf *{animation:none!important;transition:none!important}}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
function render(o,d){
 const body=o.querySelector('.body'),sheet=o.querySelector('.s'),me=user(),link='https://t.me/AnimeSigilRNG_bot?startapp=r'+me.id;
 const k=T.findIndex(t=>t[0]>d.done);
 const won=d.got>0?'<div class="won">\uD83C\uDF81 Награда: +'+d.got+' \uD83D\uDC8E'+(d.cards&&d.cards.length?'<br>'+d.cards.map(c=>'<img src="cards/'+c.split('/').map(encodeURIComponent).join('/')+'">').join(''):'')+'</div>':'';
 body.innerHTML=won+'<div class="hero"><div class="av"><i></i><img alt=""></div><div class="nm"></div><div class="goal"></div><div class="bar"><u></u></div></div>'
 +'<div class="g">'+T.map((t,i)=>'<button class="f '+(d.done>=t[0]?'ok':'lock')+'" data-i="'+i+'"><img alt="" decoding="async" style="filter:'+fx(i,.6)+'" src="'+art(i)+'">'+(d.done>=t[0]?'\u2713 ':'\uD83D\uDD12 ')+t[0]+'</button>').join('')+'</div>'
 +'<div class="rw"><div><em>\uD83D\uDC8E</em><b>+'+d.friend+'</b><small>за каждого друга</small></div><div><em>\uD83C\uDCCF</em><b>+'+d.bonus+' \uD83D\uDC8E</b><small>и Celestial за троих<br>сейчас '+(d.done%3)+'/3</small></div><div><em>\u2B50</em><b>5%</b><small>с донатов друга кристаллами</small></div></div>'
 +'<div class="st"><div><b>'+d.done+'</b>засчитано</div><div><b>'+d.waiting+'</b>ждём</div><div><b>'+d.percent+'</b>\uD83D\uDC8E с донатов</div></div>'
 +'<div class="note">Друг засчитается, когда откроет '+d.packs+' паков</div>';
 const q=s=>body.querySelector(s),ava=q('.av i'),img=q('.av img');
 if(me.photo_url)ava.style.backgroundImage='url("'+me.photo_url+'")';else ava.textContent=(me.first_name||'?')[0];
 const show=i=>{const t=T[i],ok=d.done>=t[0],s=240/320,r=(t[5]+3)*s;
  ava.style.left=t[3]*s-r+'px';ava.style.top=t[4]*s-r+'px';ava.style.width=ava.style.height=2*r+'px';
  img.classList.remove('pop');img.src=art(i);img.style.filter=fx(i,1.3);img.style.transform='scale('+zm(i)+')';void img.offsetWidth;img.classList.add('pop');
  sheet.style.setProperty('--c',t[2]);q('.nm').textContent=t[1];q('.goal').textContent=ok?'Открыта \u2713 Надеть можно в «Рамках»':'Пригласи ещё '+(t[0]-d.done)+' из '+t[0];q('.bar u').style.width=Math.min(100,d.done/t[0]*100)+'%';body.querySelectorAll('.f').forEach((b,n)=>b.classList.toggle('sel',n===i))};
 body.querySelectorAll('.f').forEach(b=>b.onclick=()=>{try{W().HapticFeedback.selectionChanged()}catch(e){}show(+b.dataset.i)});
 show(k<0?7:k);
 o.querySelector('.act').hidden=false;
 o.querySelector('.send').onclick=()=>{const u='https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent('Залетай в AnimeSigilRNG, собирай аниме-карты!');try{W().openTelegramLink(u)}catch(e){window.open(u)}};
 o.querySelector('.copy').onclick=e=>{const b=e.currentTarget;(navigator.clipboard?navigator.clipboard.writeText(link):Promise.reject()).then(()=>{b.textContent='\u2713'}).catch(()=>prompt('Твоя ссылка',link))};
}
function open(){
 const o=document.createElement('div');o.id='rf';
 o.innerHTML='<div class="s"><div class="h">Пригласить друга<button class="x">\u2715</button></div><div class="body"><div class="wait">Загрузка...</div></div><div class="act" hidden><button class="send">\u2708\uFE0F Отправить другу</button><button class="copy">\uD83D\uDD17</button></div></div>';
 o.onclick=e=>{if(e.target===o||e.target.closest('.x'))o.remove()};
 document.body.appendChild(o);
 const key='rfC'+user().id;
 let c=null;try{c=JSON.parse(localStorage.getItem(key))}catch(e){}
 if(c)render(o,c.d);
 if(c&&Date.now()-c.t<600000)return;
 api().then(d=>{
  if(!d.ok||d.done===undefined)throw 0;
  localStorage.setItem(key,JSON.stringify({t:Date.now(),d:Object.assign({},d,{got:0,cards:[]})}));
  if(d.got>0&&typeof sync==='function')sync();
  if(!c||d.got>0||d.done!==c.d.done||d.waiting!==c.d.waiting||d.percent!==c.d.percent)render(o,d);
 }).catch(()=>{if(!c)o.querySelector('.body').innerHTML='<div class="wait">Сервер не отвечает, попробуй позже</div>'});
}
const pf=document.getElementById('pf-body');
function add(){
 const hero=pf.querySelector('.pf-hero'),acts=hero&&hero.querySelector('.so-acts');
 if(!acts||!hero.querySelector('.pf-pen')||acts.querySelector('.ref-btn'))return;
 const b=document.createElement('button');b.className='ref-btn';b.textContent='\uD83D\uDC65 Пригласить друга';b.onclick=open;acts.appendChild(b);
}
if(pf){new MutationObserver(add).observe(pf,{childList:true,subtree:true});add()}
if(/^r\d+$/.test((W().initDataUnsafe||{}).start_param||'')&&!localStorage.getItem('rfS'+user().id))setTimeout(()=>api().then(d=>{if(d.ok)localStorage.setItem('rfS'+user().id,'1')}).catch(()=>{}),6000);
})();