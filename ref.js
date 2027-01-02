(()=>{
if(window.__ref)return;window.__ref=1;
const U='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const W=()=>(window.Telegram||{}).WebApp||{};
const api=()=>fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:W().initData||'',op:'ref'})}).then(r=>r.json());
const T=[[1,'Первая связь','#9dbb98',1],[5,'Команда','#8fb4cc',2],[10,'Отряд','#a99bc9',3],[25,'Гильдия','#c39a8a',4],[50,'Клан','#b9bfcc',5],[100,'Альянс','#c9ad6e',6],[250,'Легион','#b87886',8],[500,'Король гильдии','#d8c27e',10]];
window.refRing=id=>{
 const i=T.findIndex(t=>'ref'+t[0]===id);if(i<0)return '';
 const c=T[i][2],n=T[i][3],K='#2b2236';
 const O=(r,w,col,x)=>'<circle cx="50" cy="50" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" '+(x||'')+'/>';
 let s=O(39,3.4,K)+O(39,2.2,c);
 if(i>=2)s+=O(36.6,.6,c,'opacity=".65"');
 if(i>=4)s+=O(42.6,.9,c,'stroke-dasharray="1.5 5" stroke-linecap="round"');
 for(let k=0;k<n;k++){
  const a=90+k*360/n;if(i===7&&Math.abs(a%360-270)<20)continue;
  const x=50+39*Math.cos(a*Math.PI/180),y=50+39*Math.sin(a*Math.PI/180);
  s+=i>=5?'<path transform="translate('+x+' '+y+') rotate('+(a+90)+')" d="M0-4.4L3 0L0 4.4L-3 0Z" fill="'+c+'" stroke="'+K+'" stroke-width=".7"/>':'<circle cx="'+x+'" cy="'+y+'" r="2.9" fill="'+c+'" stroke="'+K+'" stroke-width=".7"/><circle cx="'+x+'" cy="'+y+'" r="1" fill="#f6f1ec"/>';
 }
 if(i===7)s+='<path d="M40 14L39 4L45 9L50 1L55 9L61 4L60 14Z" fill="'+c+'" stroke="'+K+'" stroke-width=".8" stroke-linejoin="round"/><circle cx="50" cy="9.5" r="1.6" fill="#b87886"/>';
 return '<span class="fg brf"><svg class="rzx" viewBox="4 4 92 92" overflow="visible">'+s+'</svg></span>';
};
const art=(n,px)=>window.refRing('ref'+n).replace(/^<span[^>]*>/,'').replace('</span>','').replace('class="rzx"','style="display:block;position:static;margin:0;scale:1;width:'+px+'px;height:'+px+'px;overflow:visible"');
const css=`
.ref-btn{grid-column:1/-1;height:44px;border-radius:12px;font-size:14px;font-weight:800;color:#fff;border:1px solid #b79bff77;background:linear-gradient(135deg,#3b2a6e,#1d4666)}
#rf{position:fixed;inset:0;z-index:99990;display:flex;align-items:flex-end;background:#05060ddd;color:#fff;animation:rfa .2s}
#rf .s{width:100%;max-height:94%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:10px 14px calc(env(safe-area-inset-bottom) + 20px);border-radius:28px 28px 0 0;background:radial-gradient(100% 320px at 50% 0,#3b2d78,transparent),#10121d;border-top:1px solid #8b78ff66;animation:rfu .32s cubic-bezier(.2,.9,.3,1)}
#rf .grab{width:42px;height:4px;border-radius:4px;background:#ffffff33;margin:0 auto 10px}
#rf .h{display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:900}
#rf .x{width:34px;height:34px;border:0;border-radius:12px;background:#ffffff14;color:#fff;font-size:15px}
#rf .body>*{animation:rfin .35s ease-out backwards}
#rf .body>:nth-child(2){animation-delay:.04s}#rf .body>:nth-child(3){animation-delay:.08s}#rf .body>:nth-child(4){animation-delay:.12s}#rf .body>:nth-child(n+5){animation-delay:.16s}
#rf .hero{display:flex;flex-direction:column;align-items:center;padding:14px 0 4px}
#rf .av{position:relative;width:132px;height:132px}
#rf .av i{position:absolute;inset:20px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;font-style:normal;background:radial-gradient(circle at 50% 30%,#3a3170,#171a2e)}
#rf .av i b{font-size:30px;line-height:1}#rf .av i small{font-size:10px;opacity:.65}
#rf .av svg{position:relative}
#rf .goal{margin-top:6px;font-size:13px;opacity:.85}
#rf .bar{width:70%;height:7px;margin-top:8px;border-radius:9px;background:#ffffff17;overflow:hidden}
#rf .bar u{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#6fc3ff,#b98bff)}
#rf .rw{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}
#rf .rw div{padding:12px 4px;border-radius:18px;text-align:center;border:1px solid #ffffff12;background:linear-gradient(170deg,#262b4a,#171a2b)}
#rf .rw em{display:block;font-style:normal;font-size:24px}#rf .rw b{display:block;font-size:15px;margin-top:4px}#rf .rw small{display:block;font-size:10px;opacity:.6;margin-top:2px;line-height:1.35}
#rf .note{margin:10px 0 0;text-align:center;font-size:12px;opacity:.6}
#rf .act{display:flex;gap:8px;margin-top:12px}
#rf .act button{height:52px;border:0;border-radius:17px;color:#fff;font:800 15px inherit;font-family:inherit;transition:transform .15s}
#rf .act button:active,#rf .x:active{transform:scale(.96)}
#rf .send{flex:1;background:linear-gradient(135deg,#6d4aff,#c04dff);box-shadow:0 6px 18px #7c4dff55}
#rf .copy{width:60px;background:#ffffff14;font-size:20px!important}
#rf .st{display:flex;margin-top:12px;border-radius:18px;background:#ffffff0a;padding:10px 0}
#rf .st div{flex:1;text-align:center;font-size:11px;opacity:.85}#rf .st div+div{border-left:1px solid #ffffff12}#rf .st b{display:block;font-size:19px}
#rf .cap{margin:16px 2px 8px;font-size:14px;font-weight:800}#rf .cap small{font-weight:500;opacity:.55;margin-left:6px}
#rf .g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
#rf .f{position:relative;display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0;padding:10px 2px 9px;border-radius:18px;background:#191d31;border:1px solid #ffffff0f;text-align:center;font-size:10px;line-height:1.25}
#rf .f b{font-size:10px;min-height:25px;display:flex;align-items:center}
#rf .f span{opacity:.6}
#rf .f.lock svg{opacity:.45}
#rf .f.ok{border-color:#7ee2a866;background:linear-gradient(170deg,#1d3a34,#191d31)}#rf .f.ok span{opacity:1;color:#7ee2a8}
#rf .won{margin-top:12px;padding:14px;border-radius:18px;border:1px solid #ffcf6a88;background:#3a2a1266;text-align:center;font-weight:800}
#rf .won img{width:72px;border-radius:10px;margin:8px 4px 0}
#rf .wait{padding:60px 0;text-align:center;opacity:.6}
@keyframes rfa{from{opacity:0}}@keyframes rfu{from{transform:translateY(80px);opacity:0}}@keyframes rfin{from{transform:translateY(12px);opacity:0}}
@media (prefers-reduced-motion:reduce){#rf,#rf *{animation:none!important}}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
function open(){
 const o=document.createElement('div');o.id='rf';
 o.innerHTML='<div class="s"><div class="grab"></div><div class="h">Пригласить друга<button class="x">\u2715</button></div><div class="body"><div class="wait">Загрузка...</div></div></div>';
 o.onclick=e=>{if(e.target===o||e.target.closest('.x'))o.remove()};
 document.body.appendChild(o);
 const body=o.querySelector('.body');
 api().then(d=>{
  if(!d.ok||d.done===undefined)throw 0;
  const uid=((W().initDataUnsafe||{}).user||{}).id,link='https://t.me/AnimeSigilRNG_bot?startapp=r'+uid;
  const k=T.findIndex(t=>t[0]>d.done),next=T[k<0?7:k],prev=k>0?T[k-1][0]:0;
  const pct=k<0?100:Math.round((d.done-prev)/(next[0]-prev)*100);
  const won=d.got>0?'<div class="won">\uD83C\uDF81 Награда получена: +'+d.got+' \uD83D\uDC8E'+(d.cards&&d.cards.length?'<br>'+d.cards.map(c=>'<img src="cards/'+c.split('/').map(encodeURIComponent).join('/')+'">').join(''):'')+'</div>':'';
  body.innerHTML=won
  +'<div class="hero"><div class="av"><i><b>'+d.done+'</b><small>друзей</small></i>'+art(next[0],132)+'</div><div class="goal">'+(k<0?'Все рамки открыты \u2713':'До рамки «'+next[1]+'»: ещё <b>'+(next[0]-d.done)+'</b>')+'</div><div class="bar"><u style="width:'+pct+'%"></u></div></div>'
  +'<div class="rw"><div><em>\uD83D\uDC8E</em><b>+'+d.friend+'</b><small>за каждого друга</small></div><div><em>\uD83C\uDCCF</em><b>+'+d.bonus+' \uD83D\uDC8E</b><small>и Celestial за троих<br>сейчас '+(d.done%3)+'/3</small></div><div><em>\u2B50</em><b>5%</b><small>с донатов друга кристаллами</small></div></div>'
  +'<div class="note">Друг засчитается, когда откроет '+d.packs+' паков</div>'
  +'<div class="act"><button class="send">\u2708\uFE0F Отправить другу</button><button class="copy">\uD83D\uDD17</button></div>'
  +'<div class="st"><div><b>'+d.done+'</b>засчитано</div><div><b>'+d.waiting+'</b>ждём</div><div><b>'+d.percent+'</b>\uD83D\uDC8E с донатов</div></div>'
  +'<div class="cap">Рамки за друзей<small>надеваются в «Рамках»</small></div>'
  +'<div class="g">'+T.map(t=>{const ok=d.done>=t[0];return '<div class="f '+(ok?'ok':'lock')+'">'+art(t[0],56)+'<b>'+t[1]+'</b><span>'+(ok?'\u2713 открыта':'\uD83D\uDD12 '+t[0])+'</span></div>'}).join('')+'</div>';
  body.querySelector('.send').onclick=()=>{const u='https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent('Залетай в AnimeSigilRNG, собирай аниме-карты!');try{W().openTelegramLink(u)}catch(e){window.open(u)}};
  const cp=body.querySelector('.copy');
  cp.onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(link):Promise.reject()).then(()=>{cp.textContent='\u2713'}).catch(()=>prompt('Твоя ссылка',link))};
  if(d.got>0&&typeof sync==='function')sync();
 }).catch(()=>{body.innerHTML='<div class="wait">Сервер не отвечает, попробуй позже</div>'});
}
const pf=document.getElementById('pf-body');
function add(){
 const hero=pf.querySelector('.pf-hero'),acts=hero&&hero.querySelector('.so-acts');
 if(!acts||!hero.querySelector('.pf-pen')||acts.querySelector('.ref-btn'))return;
 const b=document.createElement('button');b.className='ref-btn';b.textContent='\uD83D\uDC65 Пригласить друга';b.onclick=open;acts.appendChild(b);
}
if(pf){new MutationObserver(add).observe(pf,{childList:true,subtree:true});add()}
if(/^r\d+$/.test((W().initDataUnsafe||{}).start_param||'')){const go=()=>api().catch(()=>{});setTimeout(go,6000);setTimeout(go,45000)}
})();