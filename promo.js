(()=>{
const tg=window.Telegram&&Telegram.WebApp;if(!tg||!tg.initData)return;
const api=m=>fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smart-action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData,promo:m})}).then(r=>r.json());
document.head.insertAdjacentHTML('beforeend',`<style>
.pr-bn{display:flex;align-items:center;gap:10px;box-sizing:border-box;width:calc(100% - 24px);margin:8px auto 0;padding:6px 10px 6px 6px;border:1px solid #ff4d6d80;border-radius:16px;background:linear-gradient(100deg,#4a0717,#1d0a12 60%,#3a1a08);color:#fff;text-align:left;font-family:inherit;box-shadow:0 0 16px #e0123f40;position:relative;overflow:hidden;flex:0 0 auto}
.pr-bn img{width:32px;height:46px;object-fit:cover;border-radius:6px}
.pr-bn span{flex:1;min-width:0}.pr-bn b{display:block;font-size:14px}.pr-bn small{font-size:11px;color:#ffb3c1}
.pr-bn em{font-style:normal;font-weight:900;font-size:13px;color:#2a1500;background:linear-gradient(#ffe38a,#ffb52e);border-radius:11px;padding:7px 10px;white-space:nowrap}
.pr-bn:after,.pr-art:after{content:'';position:absolute;top:0;bottom:0;width:35%;left:-60%;background:linear-gradient(100deg,transparent,#fff4,transparent);animation:prS 3.5s infinite}
.pr-w{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;padding:14px 18px 18px;color:#fff;text-align:center;background:radial-gradient(circle at 50% 38%,#6b0a22 0,#1c060d 48%,#08070b 100%);animation:prIn .25s}
.pr-x{position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;border:1px solid #fff3;background:#0006;color:#fff;font-size:16px;z-index:2}
.pr-tag{font-size:11px;font-weight:900;letter-spacing:2px;color:#ffd36b;border:1px solid #ffd36b66;border-radius:20px;padding:4px 12px}
.pr-w h2{margin:8px 0 0;font-size:27px}
.pr-stage{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;margin:12px 0;container-type:size}
.pr-art{position:relative;overflow:hidden;width:min(100cqw,66cqh);aspect-ratio:2/3;border-radius:18px;box-shadow:0 0 40px #ff2a55aa;animation:prF 3s ease-in-out infinite}
.pr-art img{width:100%;height:100%;object-fit:cover;display:block}
.pr-title{font-weight:900;font-size:17px;background:linear-gradient(90deg,#ff5f6d,#ffc371,#7dffb0,#5ec8ff,#c77dff,#ff5f6d);background-size:200%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:prR 4s linear infinite}
.pr-sub{font-size:11px;color:#b99aa3;margin-bottom:2px}
.pr-time{display:flex;gap:8px;margin:10px 0}.pr-time div{width:58px;padding:6px 0;border-radius:12px;background:#ffffff12;font-size:19px;font-weight:900}.pr-time small{display:block;font-size:10px;font-weight:500;color:#b99aa3}
.pr-buy{width:100%;max-width:340px;border:0;border-radius:16px;padding:15px;font-size:17px;font-weight:900;color:#2a1500;background:linear-gradient(#ffe38a,#ffae22);box-shadow:0 4px 0 #a65f00,0 8px 24px #ffae2255;font-family:inherit}
@keyframes prS{60%,100%{left:130%}}@keyframes prF{50%{transform:translateY(-6px)}}@keyframes prR{to{background-position:200%}}@keyframes prIn{from{opacity:0}}
</style>`);
api('info').then(o=>{
if(!o.card||!o.active||o.bought)return;
const img='cards/'+o.card.split('/').map(encodeURIComponent).join('/');
const left=()=>{const s=Math.max(0,Math.floor((new Date(o.ends)-Date.now())/1000));return [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]};
const open=()=>{
if(!document.getElementById('pm-css'))document.head.insertAdjacentHTML('beforeend',`<style id="pm-css">
.pm-bg{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;background:#000a;animation:prIn .2s}
.pm{width:100%;max-width:420px;box-sizing:border-box;padding:12px 16px 16px;border-radius:24px 24px 0 0;border-top:1px solid #ff4d6d66;background:linear-gradient(#240a12,#0e0c11 65%);color:#fff;animation:pmUp .25s ease-out}
.pm-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.pm-head b{display:block;font-size:19px}.pm-head small{color:#ff9db0;font-size:12px}
.pm-x{width:30px;height:30px;border:0;border-radius:50%;background:#ffffff14;color:#fff;flex:0 0 auto}
.pm-stage{height:min(40vh,300px);display:flex;align-items:center;justify-content:center;perspective:900px;overflow:hidden;touch-action:none;cursor:grab;user-select:none;margin:8px 0 4px}
.pm-card{position:relative;height:88%;aspect-ratio:2/3;transform-style:preserve-3d;will-change:transform}
.pm-face{position:absolute;inset:0;border-radius:14px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 0 24px #ff2a5577}
.pm-face img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.pm-back{transform:rotateY(180deg);display:flex;align-items:center;justify-content:center;font-size:54px;color:#ffd36b;border:2px solid #ffd36b88;box-sizing:border-box;background:repeating-linear-gradient(45deg,#3b0713 0 10px,#2a050d 10px 20px)}
.pm-hint{text-align:center;font-size:11px;color:#8f7d84}
.pm-gift{display:flex;justify-content:space-between;align-items:center;margin:10px 0;padding:9px 12px;border-radius:12px;background:#ffffff0d;font-size:12px;color:#b99aa3}
.pm-gift .pr-title{font-size:14px}
.pm-buy{width:100%;border:0;border-radius:14px;padding:13px;font-size:16px;font-weight:900;font-family:inherit;color:#2a1500;background:linear-gradient(#ffe38a,#ffae22)}
@keyframes pmUp{from{transform:translateY(100%)}}
</style>`);
const w=document.createElement('div');w.className='pm-bg';
w.innerHTML=`<div class="pm"><div class="pm-head"><div><b>Rias Gremory</b><small></small></div><button class="pm-x">✕</button></div><div class="pm-stage"><div class="pm-card"><div class="pm-face"><img src="${img}" draggable="false"></div><div class="pm-face pm-back">✦</div></div></div><div class="pm-hint">Крутите пальцем · щипком приближайте</div><div class="pm-gift"><span>Титул в подарок</span><span class="pr-title">«Избранник Риас»</span></div><button class="pm-buy">Купить за ⭐ ${o.stars}</button></div>`;
const q=c=>w.querySelector(c),st=q('.pm-stage'),card=q('.pm-card');
const tick=()=>{const t=left();q('.pm-head small').textContent=`Artifact · до конца ${t[0]} д ${t.slice(1).map(v=>String(v).padStart(2,'0')).join(':')}`};
tick();const timer=setInterval(tick,1000);
let rx=0,ry=0,s=1,x=0,y=0,d=0,moved=0,tap=0;const pts=new Map();
const lim=(v,m)=>Math.max(-m,Math.min(m,v));
const draw=()=>{x=lim(x,card.offsetWidth*(s-1)/2);y=lim(y,card.offsetHeight*(s-1)/2);card.style.transform=`translate(${x}px,${y}px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`};
const zoom=v=>{s=Math.max(1,Math.min(3,v));draw()};
st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);if(!pts.size)moved=0;pts.set(e.pointerId,[e.clientX,e.clientY]);d=0;card.style.transition=''};
st.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
if(pts.size>1){const [a,b]=[...pts.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d)zoom(s*n/d);d=n;return}
if(s>1.05){x+=dx;y+=dy}else{ry+=dx*.7;rx=lim(rx-dy*.4,30)}draw()};
st.onpointerup=st.onpointercancel=e=>{pts.delete(e.pointerId);d=0;if(e.type!=='pointerup'||pts.size||moved>8)return;
if(Date.now()-tap<300){card.style.transition='transform .3s';if(s>1||rx||ry){rx=ry=x=y=0;s=1}else s=2.2;draw();tap=0}else tap=Date.now()};
st.onwheel=e=>{e.preventDefault();zoom(s*(e.deltaY<0?1.15:.87))};
const swipes=tg.isVerticalSwipesEnabled;if(swipes&&tg.disableVerticalSwipes)tg.disableVerticalSwipes();
const close=()=>{clearInterval(timer);w.remove();if(swipes&&tg.enableVerticalSwipes)tg.enableVerticalSwipes()};
q('.pm-x').onclick=close;w.onclick=e=>{if(e.target===w)close()};
q('.pm-buy').onclick=()=>api('buy').then(j=>{if(!j.link)return tg.showAlert(j.error||'Ошибка оплаты');
tg.openInvoice(j.link,r=>{if(r==='paid'){tg.showAlert('Карта и титул твои!');setTimeout(()=>location.reload(),3000)}})});
document.body.appendChild(w)};
const bn=document.createElement('button');bn.className='pr-bn';bn.onclick=open;
bn.innerHTML=`<img src="${img}"><span><b>Rias Gremory + титул</b><small></small></span><em>⭐ ${o.stars}</em>`;
const place=()=>{
const t=left();bn.querySelector('small').textContent=`Акция · осталось ${t[0]} д ${t[1]} ч`;
const row=[...document.querySelectorAll('body div')].find(n=>{const s=n.textContent;if(!/classic/i.test(s)||!/winter/i.test(s)||s.length>120)return false;const r=n.getBoundingClientRect();return r.width>200&&r.height>30&&r.height<140});
let show=false;
if(row){const r=row.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/4,r.top+r.height/2);show=!!h&&row.contains(h);
bn.style.cssText=`position:fixed;margin:0;z-index:50;left:${r.left}px;width:${r.width}px;top:${r.bottom+8}px`}
bn.style.display=show?'flex':'none';
if(!bn.isConnected)document.body.appendChild(bn)};
place();setInterval(place,700)}).catch(()=>{});
})();