(()=>{
const tg=window.Telegram&&Telegram.WebApp;if(!tg||!tg.initData)return;
const api=m=>fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smart-action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData,promo:m})}).then(r=>r.json());
document.head.insertAdjacentHTML('beforeend',`<style>
.dv-b{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;margin:0 0 14px;padding:14px;border-radius:20px;border:1px solid #ffd98a88;color:#fff;font-family:inherit;text-align:left;background:radial-gradient(circle at 12% 50%,#ffc54733,transparent 55%),linear-gradient(135deg,#2a1c10,#15111d)}
.dv-i{flex:none;width:62px;height:90px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:30px;color:#ffe6a8;border:1.5px solid #ffd98a;background:radial-gradient(#6b4a14,#1d1206);box-shadow:0 0 18px #ffc54755}
.dv-t{flex:1;min-width:0}.dv-t b{display:block;font-size:17px;color:#ffe6a8}.dv-t small{display:block;margin-top:4px;font-size:11px;line-height:1.35;color:#c9c0cf}
.dv-b em{flex:none;font-style:normal;font-weight:900;font-size:15px;padding:10px 13px;border-radius:12px;color:#3a1c00;background:linear-gradient(#fff0bd,#ffc547 60%,#f29b1d)}
.dv-b:active{transform:scale(.98)}.dv-b:disabled{opacity:.6}
.dv-w{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 42%,#6b4a14,#140d08 60%,#08070c)}
.dv-w img{width:min(72vw,40vh);aspect-ratio:2/3;object-fit:cover;border-radius:18px;box-shadow:0 0 0 2px #ffd98a,0 0 44px #ffc547aa;animation:dvIn .7s cubic-bezier(.2,.9,.3,1.3)}
.dv-w b{font-size:20px;color:#ffe6a8}.dv-w small{font-size:13px;color:#c9c0cf}
.dv-w button{padding:13px 44px;border:0;border-radius:15px;font-family:inherit;font-size:16px;font-weight:900;color:#3a1c00;background:linear-gradient(#fff0bd,#ffc547 60%,#f29b1d)}
@keyframes dvIn{from{opacity:0;transform:scale(.4) rotateY(180deg)}}
</style>`);
const p=document.createElement('button');p.className='dv-b';
p.innerHTML='<span class="dv-i">✦</span><span class="dv-t"><b>Случайная Divine</b><small>Новая карта, которой у вас нет. Если собраны все, выпадет дубликат</small></span><em>⭐ 100</em>';
const show=o=>{
const w=document.createElement('div');w.className='dv-w';
w.innerHTML='<img><b></b><small></small><button>Забрать</button>';
w.querySelector('img').src='cards/'+o.last.split('/').map(encodeURIComponent).join('/');
w.querySelector('b').textContent=o.last.split('/').pop().replace(/\.\w+$/,'').replace(/_/g,' ');
w.querySelector('small').textContent=o.dup?'Дубликат Divine':'Новая карта Divine!';
w.querySelector('button').onclick=()=>location.reload();
document.body.appendChild(w)};
const wait=(n,k)=>api('info').catch(()=>null).then(o=>{
if(o&&o.n>n&&o.last){p.disabled=false;return show(o)}
if(k<8)return setTimeout(()=>wait(n,k+1),2000);
p.disabled=false;tg.showAlert('Оплата прошла. Карта появится в инвентаре после перезапуска игры.')});
p.onclick=()=>{p.disabled=true;api('buy').then(j=>{
if(!j.link){p.disabled=false;return tg.showAlert(j.error||'Ошибка оплаты')}
tg.openInvoice(j.link,r=>{if(r==='paid')wait(j.n||0,0);else p.disabled=false})
}).catch(()=>{p.disabled=false;tg.showAlert('Нет связи с сервером')})};
const t=setInterval(()=>{const box=document.getElementById('shopPromo');if(box){box.appendChild(p);clearInterval(t)}},500);
})();