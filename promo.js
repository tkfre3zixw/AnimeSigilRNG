(()=>{
const tg=window.Telegram&&Telegram.WebApp;if(!tg||!tg.initData)return;
const api=m=>fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/smart-action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData,promo:m})}).then(r=>r.json());
document.head.insertAdjacentHTML('beforeend',`<style>
#shopPromo .dv-b{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;width:100%;height:auto;box-sizing:border-box;margin:0 0 18px;padding:18px 16px 16px;border:1px solid transparent;border-radius:24px;color:#fff;font-family:inherit;text-align:center;background:radial-gradient(ellipse 90% 55% at 50% 28%,#6e4a1699,transparent 72%) padding-box,linear-gradient(#1b1420,#0f0c16) padding-box,linear-gradient(160deg,#ffe9ad,#8a5a17 30%,#3a2a20 55%,#8a5a17 80%,#ffe9ad) border-box}
.dv-b span{display:block}
.dv-b .dv-fan{position:relative;width:100%;height:138px}
.dv-fan:before{content:'';position:absolute;left:50%;top:50%;width:300px;height:300px;margin:-150px;border-radius:50%;background:repeating-conic-gradient(#ffd98a1f 0 6deg,transparent 6deg 20deg);-webkit-mask:radial-gradient(#000 12%,transparent 66%);mask:radial-gradient(#000 12%,transparent 66%);animation:dvSpin 40s linear infinite}
.dv-fan i{position:absolute;left:50%;top:10px;width:80px;height:118px;margin-left:-40px;box-sizing:border-box;border:2px solid #e9bd62;border-radius:11px;background:radial-gradient(circle,#7a5218,#2a1a0a 72%);box-shadow:inset 0 0 0 3px #1c1207,inset 0 0 0 4px #e9bd6266,0 10px 18px #0009}
.dv-fan i:after{content:'';position:absolute;left:50%;top:50%;width:44px;height:58px;margin:-29px -22px;background:linear-gradient(#fff6d6,#ffc547);clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}
.dv-fan i:nth-child(1){transform:translate(-62px,12px) rotate(-15deg);filter:brightness(.72)}
.dv-fan i:nth-child(2){z-index:2;box-shadow:inset 0 0 0 3px #1c1207,inset 0 0 0 4px #e9bd6266,0 0 30px #ffc54788,0 12px 20px #000a;animation:dvUp 3.6s ease-in-out infinite}
.dv-fan i:nth-child(3){transform:translate(62px,12px) rotate(15deg);filter:brightness(.72)}
.dv-b .dv-k{margin-top:10px;font-size:10px;font-weight:800;letter-spacing:4px;color:#d9b978}
.dv-b .dv-h{font:700 38px/1.15 Georgia,serif;letter-spacing:6px;padding-left:6px;background:linear-gradient(#fffdf4 30%,#ffc547 75%,#c98a22);-webkit-background-clip:text;background-clip:text;color:transparent}
.dv-b .dv-s{font-size:12px;line-height:1.45;color:#bdb3c4}
.dv-b .dv-go{position:relative;overflow:hidden;width:100%;box-sizing:border-box;margin-top:14px;padding:14px;border-radius:15px;font-size:16px;font-weight:900;color:#3a1c00;background:linear-gradient(#fff0bd,#ffc547 55%,#f29b1d);box-shadow:0 3px 0 #8f5208}
.dv-go:after{content:'';position:absolute;top:0;bottom:0;left:-40%;width:22%;transform:skewX(-20deg);background:#fff9;filter:blur(5px);animation:dvShine 3.2s infinite}
.dv-b:active .dv-go{transform:translateY(2px);box-shadow:0 1px 0 #8f5208}
.dv-b:disabled{opacity:.6}
@keyframes dvSpin{to{transform:rotate(360deg)}}@keyframes dvUp{50%{transform:translateY(-7px)}}@keyframes dvShine{55%,100%{left:130%}}
.dv-w{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 42%,#6b4a14,#140d08 60%,#08070c)}
.dv-w img{width:min(72vw,40vh);aspect-ratio:2/3;object-fit:cover;border-radius:18px;box-shadow:0 0 0 2px #ffd98a,0 0 44px #ffc547aa;animation:dvIn .7s cubic-bezier(.2,.9,.3,1.3)}
.dv-w b{font-size:20px;color:#ffe6a8}.dv-w small{font-size:13px;color:#c9c0cf}
.dv-w button{padding:13px 44px;border:0;border-radius:15px;font-family:inherit;font-size:16px;font-weight:900;color:#3a1c00;background:linear-gradient(#fff0bd,#ffc547 60%,#f29b1d)}
@keyframes dvIn{from{opacity:0;transform:scale(.4) rotateY(180deg)}}
</style>`);
const p=document.createElement('button');p.className='dv-b';
p.innerHTML='<span class="dv-fan"><i></i><i></i><i></i></span><span class="dv-k">СЛУЧАЙНАЯ КАРТА</span><span class="dv-h">DIVINE</span><span class="dv-s">Сначала выпадают те, которых у вас нет.<br>Если собраны все, будет дубликат</span><span class="dv-go">Получить за ⭐ 100</span>';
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