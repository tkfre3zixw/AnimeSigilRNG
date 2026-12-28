(()=>{
const tg=window.Telegram&&Telegram.WebApp;if(!tg||!tg.initData)return;
const api=m=>fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smart-action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData,promo:m})}).then(r=>r.json());
document.head.insertAdjacentHTML('beforeend',`<style>
.wn-p{position:fixed;z-index:50;transform:translateX(-50%);display:none;align-items:center;gap:9px;height:42px;padding:0 14px 0 4px;border-radius:30px;border:1px solid transparent;color:#fff;font-family:inherit;white-space:nowrap;background:linear-gradient(#2a0a14,#18070d) padding-box,linear-gradient(110deg,#ffe6a8,#a8701f 35%,#fff1c9 50%,#a8701f 65%,#ffe6a8) border-box;animation:wnGlow 2.4s ease-in-out infinite}
.wn-p img{width:34px;height:34px;border-radius:50%;object-fit:cover;object-position:50% 25%;border:1.5px solid #ffd98a}
.wn-p b{font-size:13px}.wn-p small{font-size:11px;font-weight:800;color:#ffd98a;border-left:1px solid #ffffff26;padding-left:9px}
.wn{position:fixed;inset:0;z-index:9999;overflow:hidden;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;padding:14px 20px 16px;color:#fff;text-align:center;background:radial-gradient(ellipse 100% 50% at 50% 40%,#8d1233,#31081a 55%,#0b0a14);animation:wnIn .3s}
.wn>*{position:relative;z-index:1}
.wn .wn-snow{position:absolute;inset:0;z-index:0;pointer-events:none}
.wn-snow i{position:absolute;top:-10px;border-radius:50%;background:#fff;animation:wnSnow linear infinite}
.wn .wn-x{position:absolute;top:12px;right:12px;z-index:3;width:32px;height:32px;border-radius:50%;border:1px solid #ffffff26;background:#00000055;color:#fff}
.wn-k{display:flex;align-items:center;gap:10px;font-size:10px;font-weight:800;letter-spacing:3px;color:#ffd98a}
.wn-k:before,.wn-k:after{content:'';width:28px;height:1px;background:linear-gradient(90deg,transparent,#ffd98a)}.wn-k:after{transform:scaleX(-1)}
.wn h2{margin:4px 0 0;font:700 32px/1.1 Georgia,serif;background:linear-gradient(#fff 35%,#ffd98a);-webkit-background-clip:text;background-clip:text;color:transparent}
.wn-st{flex:1;min-height:0;align-self:stretch;display:flex;align-items:center;justify-content:center;container-type:size;perspective:900px;touch-action:none;user-select:none;cursor:grab;margin:8px 0}
.wn-st:before{content:'';position:absolute;left:50%;top:50%;width:150cqh;height:150cqh;margin:-75cqh;border-radius:50%;background:repeating-conic-gradient(#ffd98a1c 0 8deg,transparent 8deg 24deg);-webkit-mask:radial-gradient(#000 15%,transparent 68%);mask:radial-gradient(#000 15%,transparent 68%);animation:wnSpin 30s linear infinite;pointer-events:none}
.wn-f{position:relative;width:min(78cqw,62cqh);aspect-ratio:2/3;animation:wnFloat 4s ease-in-out infinite}
.wn-c{position:relative;width:100%;height:100%;transform-style:preserve-3d}
.wn-s{position:absolute;inset:0;border-radius:16px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 0 0 1.5px #ffd98a,0 0 36px #ff3563aa,0 22px 34px #000b}
.wn-s img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.wn-g{position:absolute;inset:0;mix-blend-mode:soft-light;background:linear-gradient(115deg,transparent 30%,#fff 46%,#8ef 52%,#f8d 58%,transparent 72%);background-size:260% 100%}
.wn-bk{transform:rotateY(180deg);display:flex;align-items:center;justify-content:center;font-size:64px;color:#ffd98a;background:radial-gradient(#6a0d27,#1c0409)}
.wn-t{width:100%;max-width:340px;box-sizing:border-box;padding:9px 12px 10px;border-radius:16px;border:1px solid #ffffff1f;background:#ffffff0f;backdrop-filter:blur(8px)}
.wn-t small{display:block;font-size:10px;letter-spacing:1px;color:#c9adb8;margin-bottom:3px}
.wn-t b{font-size:15px}.wn-t span{font-weight:900;background:linear-gradient(90deg,#ff7a8a,#ffd36b,#8dffc0,#6ecbff,#d79aff,#ff7a8a);background-size:200%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:wnHue 4s linear infinite}
.wn .wn-buy{position:relative;overflow:hidden;width:100%;max-width:340px;margin-top:12px;padding:15px;border:0;border-radius:18px;font-family:inherit;font-size:17px;font-weight:900;color:#3a1c00;background:linear-gradient(#fff0bd,#ffc547 55%,#f29b1d);box-shadow:0 4px 0 #9c5a08,0 8px 28px #ffb32e66}
.wn-buy:after{content:'';position:absolute;top:0;bottom:0;left:-40%;width:25%;transform:skewX(-20deg);background:#ffffffaa;filter:blur(6px);animation:wnShine 2.8s infinite}
.wn-buy:active{transform:translateY(3px);box-shadow:0 1px 0 #9c5a08}
.wn-tm{margin-top:12px;font-size:11px;color:#b3969f}.wn-tm b{color:#ffd98a;font-variant-numeric:tabular-nums}
/*wn-mini*/.wn-p{flex-direction:column;justify-content:center;gap:3px;width:52px;height:auto;padding:5px 0;border-radius:14px}.wn-p img{width:38px;height:38px}.wn-p small{border:0;padding:0;font-size:10px}@keyframes wnGlow{50%{box-shadow:0 0 18px #ffb84d66}}@keyframes wnIn{from{opacity:0}}@keyframes wnSnow{to{transform:translate(30px,105vh)}}@keyframes wnSpin{to{transform:rotate(360deg)}}@keyframes wnFloat{50%{transform:translateY(-8px)}}@keyframes wnHue{to{background-position:200%}}@keyframes wnShine{55%,100%{left:130%}}
</style>`);
api('info').then(o=>{
if(!o.card||!o.active)return;
const img='cards/'+o.card.split('/').map(encodeURIComponent).join('/');
const left=()=>{const s=Math.max(0,Math.floor((new Date(o.ends)-Date.now())/1000));return [Math.floor(s/86400),[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':')]};
const open=()=>{
const w=document.createElement('div');w.className='wn';
const snow=Array.from({length:35},()=>{const z=2+Math.random()*3,t=6+Math.random()*8;return `<i style="left:${Math.random()*100}%;width:${z}px;height:${z}px;opacity:${.2+Math.random()*.5};animation-duration:${t}s;animation-delay:-${Math.random()*t}s"></i>`}).join('');
w.innerHTML=`<div class="wn-snow">${snow}</div><button class="wn-x">✕</button><div class="wn-k">ARTIFACT</div><h2>Rias Gremory</h2><div class="wn-st"><div class="wn-f"><div class="wn-c"><div class="wn-s"><img src="${img}" draggable="false"><div class="wn-g"></div></div><div class="wn-s wn-bk">❄</div></div></div></div><div class="wn-t"><small>+ ЭКСКЛЮЗИВНЫЙ ТИТУЛ В ПОДАРОК</small><b></b> <span>«Избранник Риас»</span></div><button class="wn-buy">Получить за ⭐ ${o.stars}</button><div class="wn-tm">❄ Только этой зимой · <b></b></div>`;
const q=c=>w.querySelector(c),st=q('.wn-st'),f=q('.wn-f'),card=q('.wn-c'),glare=q('.wn-g');
const me=tg.initDataUnsafe.user||{};q('.wn-t b').textContent=me.username||me.first_name||'Вы';
const tick=()=>{const t=left();q('.wn-tm b').textContent=`${t[0]} д ${t[1]}`};
tick();const timer=setInterval(tick,1000);
let rx=0,ry=0,s=1,x=0,y=0,d=0,moved=0,tap=0;const pts=new Map();
const lim=(v,m)=>Math.max(-m,Math.min(m,v));
const draw=()=>{x=lim(x,card.offsetWidth*(s-1)/2);y=lim(y,card.offsetHeight*(s-1)/2);card.style.transform=`translate(${x}px,${y}px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`;glare.style.backgroundPosition=`${50+ry*1.5+rx}% 0`};
const zoom=v=>{s=Math.max(1,Math.min(3,v));f.style.animation=s>1?'none':'';draw()};
draw();
st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);if(!pts.size)moved=0;pts.set(e.pointerId,[e.clientX,e.clientY]);d=0;card.style.transition=''};
st.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
if(pts.size>1){const [a,b]=[...pts.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d)zoom(s*n/d);d=n;return}
if(s>1.05){x+=dx;y+=dy}else{ry+=dx*.7;rx=lim(rx-dy*.4,30)}draw()};
st.onpointerup=st.onpointercancel=e=>{pts.delete(e.pointerId);d=0;if(e.type!=='pointerup'||pts.size||moved>8)return;
if(Date.now()-tap<300){card.style.transition='transform .3s';if(s>1||rx||ry){rx=ry=x=y=0;zoom(1)}else zoom(2.2);tap=0}else tap=Date.now()};
st.onwheel=e=>{e.preventDefault();zoom(s*(e.deltaY<0?1.15:.87))};
const swipes=tg.isVerticalSwipesEnabled;if(swipes&&tg.disableVerticalSwipes)tg.disableVerticalSwipes();
q('.wn-x').onclick=()=>{clearInterval(timer);w.remove();if(swipes&&tg.enableVerticalSwipes)tg.enableVerticalSwipes()};
q('.wn-buy').onclick=()=>api('buy').then(j=>{if(!j.link)return tg.showAlert(j.error||'Ошибка оплаты');
tg.openInvoice(j.link,r=>{if(r==='paid'){tg.showAlert('Риас теперь ваша!');setTimeout(()=>location.reload(),3000)}})});
document.body.appendChild(w)};
const p=document.createElement('button');p.className='wn-p';p.onclick=open;
p.innerHTML=`<img src="${img}"><small></small>`;
p.onclick=e=>{e.stopPropagation();open()};
const place=()=>{
p.querySelector('small').textContent=left()[0]+' дн';
if(p.isConnected)return;
const row=[...document.querySelectorAll('body div')].find(n=>{const t=n.textContent;if(!/classic/i.test(t)||!/winter/i.test(t)||t.length>120)return false;const r=n.getBoundingClientRect();return r.width>200&&r.height>30&&r.height<140});
if(!row)return;
if(getComputedStyle(row).position==='static')row.style.position='relative';
row.style.overflow='visible';
p.style.cssText='position:absolute;display:flex;right:0;left:auto;top:calc(100% + 14px);transform:none;z-index:5';
row.appendChild(p)};
place();setInterval(place,500)}).catch(()=>{});
})();