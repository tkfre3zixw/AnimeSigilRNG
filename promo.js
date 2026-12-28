(()=>{
const tg=window.Telegram&&Telegram.WebApp;if(!tg||!tg.initData)return;
const api=m=>fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smart-action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData,promo:m})}).then(r=>r.json());
api('info').then(o=>{
if(!o.card||!o.active||o.bought)return;
const img='cards/'+o.card.split('/').map(encodeURIComponent).join('/');
const left=()=>{const h=Math.max(0,Math.floor((new Date(o.ends)-Date.now())/36e5));return Math.floor(h/24)+' д '+h%24+' ч'};
const b=document.createElement('button');b.textContent='🔥 Акция';
b.style.cssText='position:fixed;left:8px;top:38%;z-index:900;border:0;border-radius:14px;padding:10px 12px;font-weight:900;color:#fff;background:linear-gradient(135deg,#e0123f,#ff8a3d)';
b.onclick=()=>{
const w=document.createElement('div');
w.style.cssText='position:fixed;inset:0;z-index:901;background:#000e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;text-align:center';
w.innerHTML=`<h2 style="margin:0">Rias Gremory</h2><div>Artifact + титул «Избранник Риас»</div><img src="${img}" style="max-width:80vw;max-height:55vh;border-radius:16px"><div>До конца: ${left()}</div><button data-buy style="border:0;border-radius:14px;padding:14px 40px;font-weight:900;font-size:17px;color:#fff;background:#e0123f">Купить за ⭐ ${o.stars}</button><button data-x style="border:0;background:none;color:#aaa;padding:10px">Закрыть</button>`;
w.querySelector('[data-x]').onclick=()=>w.remove();
w.querySelector('[data-buy]').onclick=()=>api('buy').then(j=>{if(!j.link)return tg.showAlert(j.error||'Ошибка оплаты');
tg.openInvoice(j.link,s=>{if(s==='paid'){tg.showAlert('Карта и титул твои!');setTimeout(()=>location.reload(),3000)}})});
document.body.appendChild(w)};
document.body.appendChild(b)}).catch(()=>{});
})();