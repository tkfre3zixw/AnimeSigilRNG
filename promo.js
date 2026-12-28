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
const w=document.createElement('div');w.className='pr-w';
w.innerHTML=`<button class="pr-x">✕</button><div class="pr-tag">ЛИМИТИРОВАННО</div><h2>Rias Gremory</h2><div class="pr-stage"><div class="pr-art"><img src="${img}"></div></div><div class="pr-sub">Artifact-карта + эксклюзивный титул</div><div class="pr-title">«Избранник Риас»</div><div class="pr-time"></div><button class="pr-buy">Купить за ⭐ ${o.stars}</button>`;
const tick=()=>w.querySelector('.pr-time').innerHTML=left().map((v,i)=>`<div>${String(v).padStart(2,'0')}<small>${['дней','часов','мин','сек'][i]}</small></div>`).join('');
tick();const timer=setInterval(tick,1000);
w.querySelector('.pr-x').onclick=()=>{clearInterval(timer);w.remove()};
w.querySelector('.pr-buy').onclick=()=>api('buy').then(j=>{if(!j.link)return tg.showAlert(j.error||'Ошибка оплаты');
tg.openInvoice(j.link,s=>{if(s==='paid'){tg.showAlert('Карта и титул твои!');setTimeout(()=>location.reload(),3000)}})});
document.body.appendChild(w)};
const bn=document.createElement('button');bn.className='pr-bn';bn.onclick=open;
bn.innerHTML=`<img src="${img}"><span><b>Rias Gremory + титул</b><small></small></span><em>⭐ ${o.stars}</em>`;
const place=()=>{
const t=left();bn.querySelector('small').textContent=`Акция · осталось ${t[0]} д ${t[1]} ч`;
if(bn.isConnected)return;
let e=[...document.querySelectorAll('body *')].find(n=>!n.children.length&&/^limited$/i.test(n.textContent.trim()));
while(e&&!/classic/i.test(e.textContent))e=e.parentElement;
if(e&&e!==document.body&&e.textContent.length<120)e.after(bn)};
place();setInterval(place,700)}).catch(()=>{});
})();