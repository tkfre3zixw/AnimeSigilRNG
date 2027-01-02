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
document.head.insertAdjacentHTML('beforeend','<style>.ref-btn{grid-column:1/-1;height:44px;border-radius:12px;font-size:14px;font-weight:800;color:#fff;border:1px solid #b79bff77;background:linear-gradient(135deg,#3b2a6e,#1d4666)}#rf{position:fixed;inset:0;z-index:99990;display:flex;align-items:flex-end;background:#05060dcc;color:#fff;animation:rfa .2s}.rf-s{width:100%;max-height:92%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:16px 14px calc(env(safe-area-inset-bottom) + 20px);border-radius:28px 28px 0 0;background:radial-gradient(90% 40% at 50% 0,#33286a,transparent),#11131f;border-top:1px solid #8b78ff55;animation:rfu .3s cubic-bezier(.2,.8,.2,1)}@keyframes rfa{from{opacity:0}}@keyframes rfu{from{transform:translateY(60px);opacity:0}}.rf-h{display:flex;justify-content:space-between;align-items:center;font-size:19px;font-weight:800}.rf-h button{width:34px;height:34px;border:0;border-radius:12px;background:#ffffff12;color:#fff;font-size:16px}.rf-i{margin:12px 0;padding:12px 14px;border-radius:16px;background:#ffffff0d;font-size:13px;line-height:1.7}.rf-b{display:block;width:100%;margin-top:8px;padding:14px;border:0;border-radius:16px;font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,#6d4aff,#b04dff);transition:transform .15s}.rf-b.two{background:#ffffff14}.rf-b:active{transform:scale(.97)}.rf-st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.rf-st div{padding:11px 2px;border-radius:16px;background:#1f2335;text-align:center;font-size:11px;opacity:.9}.rf-st b{display:block;font-size:20px}.rf-g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.rf-f{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 2px 8px;border-radius:16px;background:#1a1e33;font-size:10px;text-align:center}.rf-f .fg{position:static!important;display:block!important;width:58px!important;height:58px!important;margin:0!important;transform:none!important}.rf-f svg{width:58px!important;height:58px!important}.rf-f.lock{opacity:.5}.rf-w{margin:12px 0;padding:14px;border-radius:18px;border:1px solid #ffcf6a88;background:#3a2a1255;text-align:center;font-weight:800}.rf-w img{width:76px;border-radius:10px;margin:8px 4px 0}</style>');
function open(){
 const o=document.createElement('div');o.id='rf';
 o.innerHTML='<div class="rf-s"><div class="rf-h">\uD83D\uDC65 Пригласить друга<button>\u2715</button></div><div class="rf-body"><div class="rf-i">Загрузка...</div></div></div>';
 o.onclick=e=>{if(e.target===o||e.target.closest('.rf-h button'))o.remove()};
 document.body.appendChild(o);
 const body=o.querySelector('.rf-body');
 api().then(d=>{
  if(!d.ok||d.done===undefined)throw 0;
  const uid=((W().initDataUnsafe||{}).user||{}).id,link='https://t.me/AnimeSigilRNG_bot?startapp=r'+uid;
  const won=d.got>0?'<div class="rf-w">Награда получена: +'+d.got+' \uD83D\uDC8E'+(d.cards&&d.cards.length?'<br>'+d.cards.map(c=>'<img src="cards/'+c.split('/').map(encodeURIComponent).join('/')+'">').join(''):'')+'</div>':'';
  body.innerHTML=won+'<div class="rf-i">За каждого друга: <b>'+d.friend+' \uD83D\uDC8E</b><br>За каждых трёх: ещё <b>'+d.bonus+' \uD83D\uDC8E</b> и карта <b>Celestial</b><br>С донатов друга: <b>5%</b> кристаллами<br>Друг засчитается, когда откроет <b>'+d.packs+' паков</b>.<br>Награды забираются при открытии этого окна.</div><button class="rf-b">Отправить другу</button><button class="rf-b two">Скопировать ссылку</button><div class="rf-st"><div><b>'+d.done+'</b>засчитано</div><div><b>'+d.waiting+'</b>ждём</div><div><b>'+d.percent+'</b>\uD83D\uDC8E с донатов</div></div><div class="rf-g">'+T.map(t=>'<div class="rf-f'+(d.done>=t[0]?'':' lock')+'">'+window.refRing('ref'+t[0])+'<b>'+t[1]+'</b>'+(d.done>=t[0]?'\u2713 открыта':t[0]+' друз.')+'</div>').join('')+'</div><div class="rf-i">Открытую рамку можно надеть в разделе «Рамки».</div>';
  const b=body.querySelectorAll('.rf-b');
  b[0].onclick=()=>{const u='https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent('Залетай в AnimeSigilRNG, собирай аниме-карты!');try{W().openTelegramLink(u)}catch(e){window.open(u)}};
  b[1].onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(link):Promise.reject()).then(()=>{b[1].textContent='\u2713 Скопировано'}).catch(()=>prompt('Твоя ссылка',link))};
  if(d.got>0&&typeof sync==='function')sync();
 }).catch(()=>{body.innerHTML='<div class="rf-i">Сервер не отвечает, попробуй позже</div>'});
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