(()=>{
const tg=window.Telegram&&Telegram.WebApp;if(!tg||!tg.initData)return;
const api=m=>fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smart-action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData,promo:m})}).then(r=>r.json());
document.head.insertAdjacentHTML('beforeend',`<style>
.rg-i{position:fixed;z-index:50;width:54px;padding:0;border:0;background:none;color:#fff;font-family:inherit;display:none}
.rg-i i{display:block;width:44px;height:64px;margin:0 auto;border-radius:8px;overflow:hidden;border:1.5px solid #ffcf6b;box-shadow:0 0 12px #ff2a5588;transform:rotate(5deg)}
.rg-i img{width:100%;height:100%;object-fit:cover}
.rg-i small{display:block;margin-top:5px;font-size:10px;font-weight:800;color:#ffcf6b}
.rg{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;padding:16px 20px 14px;color:#fff;text-align:center;background:radial-gradient(ellipse 90% 55% at 50% 42%,#7a0c28,#22060e 60%,#09070a);animation:rgIn .25s}
.rg-x{position:absolute;top:12px;right:12px;z-index:3;width:30px;height:30px;border:0;border-radius:50%;background:#ffffff18;color:#fff}
.rg-k{font-size:10px;font-weight:800;letter-spacing:3px;color:#ffcf6b}
.rg h2{margin:2px 0 0;font:700 30px Georgia,serif}
.rg-st{flex:1;min-height:0;align-self:stretch;display:flex;align-items:center;justify-content:center;container-type:size;perspective:900px;touch-action:none;user-select:none;cursor:grab;margin:6px 0}
.rg-f{width:min(80cqw,62cqh);aspect-ratio:2/3;animation:rgF 4s ease-in-out infinite}
.rg-c{position:relative;width:100%;height:100%;transform-style:preserve-3d}
.rg-s{position:absolute;inset:0;border-radius:16px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 0 50px #ff2a5599,0 18px 30px #000a}
.rg-s img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.rg-g{position:absolute;inset:0;mix-blend-mode:soft-light;background:linear-gradient(115deg,transparent 25%,#fff 45%,#7df 52%,#f7d 59%,transparent 75%);background-size:260% 100%}
.rg-b{transform:rotateY(180deg);display:flex;align-items:center;justify-content:center;font-size:60px;color:#ffcf6b;background:radial-gradient(#5a0a1e,#1c0409);border:2px solid #ffcf6b;box-sizing:border-box}
.rg-p{font-size:12px;color:#c9a9b1}
.rg-n{margin:5px 0 14px;font-size:16px;font-weight:800}
.rg-n span{background:linear-gradient(90deg,#ff6b7d,#ffd36b,#7dffb0,#5ec8ff,#d18cff);-webkit-background-clip:text;background-clip:text;color:transparent}
.rg-buy{width:100%;max-width:340px;border:0;border-radius:30px;padding:15px;font:900 17px inherit;font-family:inherit;color:#fff;background:linear-gradient(90deg,#e0123f,#ff5a36);box-shadow:0 6px 24px #e0123f88}
.rg-t{margin-top:9px;font-size:11px;color:#8f7880}
@keyframes rgIn{from{opacity:0}}@keyframes rgF{50%{transform:translateY(-7px)}}
</style>`);
api('info').then(o=>{
if(!o.card||!o.active)return;
const img='cards/'+o.card.split('/').map(encodeURIComponent).join('/');
const left=()=>{const s=Math.max(0,Math.floor((new Date(o.ends)-Date.now())/1000));return [Math.floor(s/86400),[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':')]};
const open=()=>{
const w=document.createElement('div');w.className='rg';
w.innerHTML=`<button class="rg-x">✕</button><div class="rg-k">ЕДИНСТВЕННЫЙ ARTIFACT</div><h2>Rias Gremory</h2><div class="rg-st"><div class="rg-f"><div class="rg-c"><div class="rg-s"><img src="${img}" draggable="false"><div class="rg-g"></div></div><div class="rg-s rg-b">✦</div></div></div></div><div class="rg-p">В подарок титул. Вот так он будет выглядеть:</div><div class="rg-n"><b></b> <span>«Избранник Риас»</span></div><button class="rg-buy">Забрать за ⭐ ${o.stars}</button><div class="rg-t"></div>`;
const q=c=>w.querySelector(c),st=q('.rg-st'),f=q('.rg-f'),card=q('.rg-c'),glare=q('.rg-g');
q('.rg-n b').textContent=(tg.initDataUnsafe.user||{}).first_name||'Вы';
const tick=()=>{const t=left();q('.rg-t').textContent=`Зимнее предложение · ещё ${t[0]} д ${t[1]}`};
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
q('.rg-x').onclick=()=>{clearInterval(timer);w.remove();if(swipes&&tg.enableVerticalSwipes)tg.enableVerticalSwipes()};
q('.rg-buy').onclick=()=>api('buy').then(j=>{if(!j.link)return tg.showAlert(j.error||'Ошибка оплаты');
tg.openInvoice(j.link,r=>{if(r==='paid'){tg.showAlert('Риас теперь ваша!');setTimeout(()=>location.reload(),3000)}})});
document.body.appendChild(w)};
const ic=document.createElement('button');ic.className='rg-i';ic.onclick=open;
ic.innerHTML=`<i><img src="${img}"></i><small></small>`;
document.body.appendChild(ic);
const place=()=>{
ic.querySelector('small').textContent=left()[0]+' дн';
const row=[...document.querySelectorAll('body div')].find(n=>{const t=n.textContent;if(!/classic/i.test(t)||!/winter/i.test(t)||t.length>120)return false;const r=n.getBoundingClientRect();return r.width>200&&r.height>30&&r.height<140});
let show=false;
if(row){const r=row.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/4,r.top+r.height/2);show=!!h&&row.contains(h);
ic.style.left=(r.right-58)+'px';ic.style.top=(r.bottom+14)+'px'}
ic.style.display=show?'block':'none'};
place();setInterval(place,500)}).catch(()=>{});
})();