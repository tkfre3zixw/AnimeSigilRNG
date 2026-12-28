(()=>{
const st=document.createElement('style');
st.textContent=`
html body #app #pf .v6-nav,html body #pf .v6-nav{position:static!important;z-index:auto!important}
html body #pf .rx{grid-column:1/-1!important;width:100%!important;box-sizing:border-box;display:grid!important;grid-template-columns:1fr 1fr;gap:10px}
html body #pf .rx button{display:grid;grid-template-columns:1fr auto;gap:10px 6px;align-items:center;min-width:0;padding:14px;border-radius:20px;border:1.5px solid color-mix(in srgb,var(--c) 60%,transparent);background:radial-gradient(circle at 0 0,color-mix(in srgb,var(--c) 38%,transparent),transparent 65%),#161926;box-shadow:0 6px 16px color-mix(in srgb,var(--c) 18%,transparent)}
html body #pf .rx button[data-k="artifact"]{grid-column:1/-1}
html body #pf .rx i{grid-area:1/1;width:38px;height:38px;border-radius:50%;background:var(--c);color:#11131c}
html body #pf .rx em{grid-area:1/2;font-size:20px}
html body #pf .rx b{grid-area:2/1/3/3;font-size:14px;letter-spacing:1px;text-transform:uppercase;color:var(--c)}
html body #pf .rx s{grid-area:3/1/4/3;height:8px}
html body #pf .fr-btn{grid-column:1/-1;flex-basis:100%;background:linear-gradient(135deg,#5b3df5,#b14dff)}
.rk{position:fixed;inset:0;z-index:99999;box-sizing:border-box;background:#0d0f18;color:#fff;overflow-y:auto;padding:calc(env(safe-area-inset-top) + 56px) 14px 30px}
.rk-top{text-align:center;padding:22px;border-radius:24px;background:radial-gradient(circle at 50% 0,color-mix(in srgb,var(--c) 55%,transparent),#171a28 75%);border:1.5px solid var(--c)}
.rk-top i{font-style:normal;font-size:56px}.rk-top h2{margin:6px 0;color:var(--c)}
.rk-bar{height:10px;border-radius:9px;background:#0009;overflow:hidden;margin-top:10px}.rk-bar u{display:block;height:100%;background:var(--c)}
.rk-row{display:grid;grid-template-columns:52px 1fr auto;gap:12px;align-items:center;margin-top:10px;padding:12px;border-radius:18px;background:linear-gradient(100deg,color-mix(in srgb,var(--c) 24%,#161926),#161926 70%);border:1px solid color-mix(in srgb,var(--c) 40%,transparent)}
.rk-row i{font-style:normal;font-size:28px;width:52px;height:52px;display:grid;place-items:center;border-radius:16px;background:#0007}
.rk-row b{display:block;color:var(--c);font-size:16px}.rk-row small{color:#9aa1b8}
.rk-row.no{opacity:.5}.rk-row.now{border:2px solid var(--c);box-shadow:0 0 18px color-mix(in srgb,var(--c) 55%,transparent)}
.rk button{width:100%;height:50px;margin-top:16px;border:0;border-radius:16px;background:#262b40;color:#fff;font-weight:800}`;
document.head.append(st);

const K=[[0,'Новичок','🌱','#8fd18f'],[10,'Собиратель','🃏','#6fd6c8'],[25,'Искатель','🔍','#5ab8ff'],[50,'Знаток','📘','#6c8cff'],[100,'Мастер','🎖️','#a98bff'],[150,'Эксперт','💠','#d27bff'],[200,'Элита','⚜️','#ff79c6'],[300,'Грандмастер','🏆','#ff8a65'],[400,'Легенда','🌟','#ffb020'],[500,'Мифический','🔥','#ff6a3d'],[650,'Архонт','👁️','#ff4d6d'],[800,'Полубог','⚡','#ffd75e'],[1000,'Бог коллекции','👑','#ff2b3f']];
function ranks(n){
  let c=0;K.forEach((k,i)=>{if(n>=k[0])c=i});
  const cur=K[c],next=K[c+1];
  const w=document.createElement('div');w.className='rk';
  w.innerHTML=`<div class="rk-top" style="--c:${cur[3]}"><i>${cur[2]}</i><h2>${cur[1]}</h2><div>${n} карт${next?` · ещё ${next[0]-n} до «${next[1]}»`:''}</div><div class="rk-bar"><u style="width:${next?(n-cur[0])/(next[0]-cur[0])*100:100}%"></u></div></div>`
  +K.map((k,i)=>`<div class="rk-row ${i===c?'now':n<k[0]?'no':''}" style="--c:${k[3]}"><i>${k[2]}</i><div><b>${k[1]}</b><small>${k[0]} карт</small></div><span>${i===c?'Ты здесь':n>=k[0]?'✅':'🔒'}</span></div>`).join('')+'<button>Закрыть</button>';
  w.querySelector('button').onclick=()=>w.remove();
  document.body.append(w);
}
window.addEventListener('click',e=>{
  const b=e.target.closest?.('.v10-coll');if(!b)return;
  const m=b.textContent.match(/(\d+)\s*\/\s*\d+/);if(!m)return;
  e.stopImmediatePropagation();e.preventDefault();ranks(+m[1]);
},true);

const F={sakura:['#ff8fc7','#ffe0f0'],neon:['#35f0ff','#8b5cff'],demon:['#ff3b1f','#ffb020'],dragon:['#5ab8ff','#ffffff'],artifact:['#ff2b3f','#ffd75e']};
function ava(){document.querySelectorAll('#pf .pf-ava').forEach(a=>{const f=F[a.dataset.fr];a.style.setProperty('border-color','transparent','important');a.style.setProperty('box-shadow',f?`0 0 0 3px ${f[0]},0 0 0 6px ${f[1]},0 0 18px 7px ${f[0]}`:'none','important')})}
new MutationObserver(ava).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-fr']});
ava();
})();

/*AVA*/
(()=>{
function mark(){
  const hero=document.querySelector('#pf .pf-hero');if(!hero)return;
  const list=[...hero.querySelectorAll('*')].filter(e=>{const w=e.offsetWidth,h=e.offsetHeight;return w>=56&&w<=150&&Math.abs(w-h)<=10});
  if(!list.length)return;
  if(!list[0].classList.contains('pf-ava'))list[0].classList.add('pf-ava');
  list.slice(1).forEach(e=>{e.style.setProperty('border-color','transparent','important');e.style.setProperty('box-shadow','none','important')});
}
new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});
setInterval(mark,500);
})();

/*EDIT*/
(()=>{
const st=document.createElement('style');
st.textContent=`
html body #pf .fr-btn,html body #pf .ed-gear,html body #pf [data-pf="photo"],html body #pf [data-pf="nick"],html body #pf [data-pf="bio"],html body #pf [data-pf="favs"]{display:none!important}
html body #pf .pf-hero{position:relative}
html body #pf .pf-name button.ed-btn{display:inline-grid!important;place-items:center;flex:none!important;width:30px!important;height:30px!important;min-width:0!important;margin:0!important;padding:0!important;border:1px solid #a78bfa66!important;border-radius:10px!important;background:#7c5cff33!important;color:#c4b5fd!important;box-shadow:none!important}
html body #pf .pf-ava,html body #pf .pf-ava img{border-radius:24px!important}
.edm{position:fixed;inset:0;z-index:99990;display:flex;align-items:flex-end;background:#05060bcc}
.edm>div{width:100%;max-height:88%;overflow-y:auto;box-sizing:border-box;padding:10px 14px calc(env(safe-area-inset-bottom) + 18px);border-radius:28px 28px 0 0;background:#151825;color:#fff;animation:edu .22s ease-out}
@keyframes edu{from{transform:translateY(40px);opacity:0}}
.edm hr{width:44px;height:5px;border:0;border-radius:9px;background:#3a4058;margin:0 auto 12px}
.edm h3{margin:0 0 12px;text-align:center;font-size:20px}
.edm .edg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.edm .edg button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0;padding:14px;border-radius:18px;border:1px solid #ffffff12;background:#1f2335;color:#fff;text-align:left}
.edm .edg button:active,.edm .edx:active{transform:scale(.97)}
.edm i{font-style:normal;font-size:22px;width:42px;height:42px;display:grid;place-items:center;border-radius:13px;margin-bottom:6px;background:var(--c)}
.edm b{font-size:14px}.edm small{font-size:11px;color:#9aa1b8}
.edm .edx{width:100%;height:50px;margin-top:12px;border:0;border-radius:16px;background:#262b40;color:#fff;font-weight:800}
html body .frw{background:radial-gradient(circle at 50% 0,#33215e,#0d0f18 55%)!important}
.frp{width:128px;height:128px;margin:14px auto 26px;border-radius:36px;background:#2a3042 center/cover}
.frw .frc{border:1px solid #ffffff14;border-radius:22px!important;background:#171a29cc!important}
.frw .frc i{width:76px!important;height:76px!important;border-radius:24px!important;background:#2a3042 center/cover}
.frw .frg button{background:linear-gradient(135deg,#5b3df5,#a14dff)}
.frw .frg button:disabled{background:#262b40}
.frw>button{background:#23273a!important}`;
document.head.append(st);

const all=()=>[...document.querySelectorAll('#pf button')];
const by=re=>all().find(b=>re.test(b.textContent)&&!b.classList.contains('ed-btn'));
const st2=document.createElement('style');
st2.textContent=`
.em2{position:fixed;inset:0;z-index:99990;overflow-y:auto;background:#0f111a;color:#fff;box-sizing:border-box;padding:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 12px) 14px 24px}
.em2 *{box-sizing:border-box}
.em2 header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:18px;font-weight:800}
.em2 header button{padding:8px 16px;border:0;border-radius:99px;background:#7c5cff;color:#fff;font-weight:800;font-size:13px}
.em2 .pv{border-radius:20px;overflow:hidden;background:#181b28}
.em2 .bn{height:84px;background:linear-gradient(120deg,#3b2a78,#16324f) center/cover}
.em2 .who2{display:flex;align-items:flex-end;gap:12px;margin-top:-30px;padding:0 14px 14px}
.em2 .av2{width:66px;height:66px;flex:none;border-radius:20px;background:#2a3042 center/cover}
.em2 .who2 b{font-size:17px;padding-bottom:4px}
.em2 h4{margin:16px 6px 6px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#7f86a3}
.em2 .grp{border-radius:18px;overflow:hidden;background:#181b28}
.em2 .grp button{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:10px 14px;border:0;border-bottom:1px solid #ffffff0d;background:transparent;color:#fff;text-align:left}
.em2 .grp button:last-child{border:0}
.em2 .grp button:active{background:#ffffff0d}
.em2 svg{width:38px;height:38px;flex:none;padding:9px;border-radius:12px;background:#7c5cff26;color:#b9a8ff;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.em2 span{flex:1;min-width:0;font-size:15px;font-weight:700}
.em2 small{display:block;font-size:12px;font-weight:500;color:#8d93a8}
.em2 u{text-decoration:none;font-size:22px;color:#565d7a}`;
document.head.append(st2);
const q=s=>document.querySelector('#pf '+s);
const gearBtn=()=>{const l=all().filter(b=>b.classList.contains('ed-gear'));return l.find(b=>b.textContent.includes('📷'))||l[0]};
const groups=[
 ['Внешний вид',[
  ['Аватарка','Загрузить своё фото','<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',()=>q('[data-pf="photo"]')],
  ['Баннер','Фон в шапке профиля','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 17l5-5 4 4 3-3 6 6"/>',gearBtn],
  ['Рамка аватарки','Выбрать или купить','<rect x="3" y="3" width="18" height="18" rx="5"/><rect x="8" y="8" width="8" height="8" rx="2"/>',()=>q('.fr-btn')]]],
 ['О тебе',[
  ['Ник','Сменить имя','<path d="M4 20h4L19 9l-4-4L4 16z"/>',()=>q('[data-pf="nick"]')],
  ['О себе','Короткое описание','<path d="M4 6h16M4 12h16M4 18h10"/>',()=>q('[data-pf="bio"]')]]],
 ['Коллекция',[
  ['Витрина','Карты на показ','<rect x="8" y="4" width="11" height="15" rx="2"/><path d="M5 7v11a3 3 0 003 3h7"/>',()=>q('[data-pf="favs"]')],
  ['Титул','Звание под ником','<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 21h8"/>',()=>by(/Титулы/)]]]
];
function menu(){
  const flat=groups.flatMap(g=>g[1]);let n=0;
  const w=document.createElement('div');w.className='em2';
  w.innerHTML='<header>Мой профиль<button class="ok">Готово</button></header><div class="pv"><div class="bn"></div><div class="who2"><div class="av2"></div><b></b></div></div>'
   +groups.map(g=>`<h4>${g[0]}</h4><div class="grp">`+g[1].map(x=>`<button data-n="${n++}"><svg viewBox="0 0 24 24">${x[2]}</svg><span>${x[0]}<small>${x[1]}</small></span><u>›</u></button>`).join('')+'</div>').join('');
  const a=q('.pf-ava');
  if(a){const img=a.tagName==='IMG'?a:a.querySelector('img');w.querySelector('.av2').style.backgroundImage=img?`url("${img.src}")`:getComputedStyle(a).backgroundImage}
  const ban=q('.so-ban');
  if(ban){const img=ban.querySelector('img'),bg=img?`url("${img.src}")`:getComputedStyle(ban).backgroundImage;if(bg!=='none')w.querySelector('.bn').style.backgroundImage=bg}
  w.querySelector('.who2 b').textContent=q('.pf-name b')?.textContent||'';
  w.onclick=e=>{
    if(e.target.closest('.ok'))return w.remove();
    const b=e.target.closest('[data-n]');if(!b)return;
    const t=flat[b.dataset.n][3]();
    if(!t){b.querySelector('small').textContent='Открой профиль заново';return}
    w.remove();t.click();
  };
  document.body.append(w);
}

function paint(){
  all().filter(b=>/Баннер/.test(b.textContent)&&!b.classList.contains('ed-btn')).forEach(b=>{b.classList.add('ed-gear');b.style.setProperty('display','none','important')});
  const hero=document.querySelector('#pf .pf-hero'),mine=document.querySelector('#pf [data-pf="photo"]');
  let b=document.querySelector('#pf .ed-btn');
  if(!mine){b?.remove()}
  else{const nm=document.querySelector('#pf .pf-name b');if(nm&&!b){b=document.createElement('button');b.className='ed-btn';b.title='Изменить';b.innerHTML='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>';b.onclick=e=>{e.stopPropagation();menu()};nm.after(b)}}
  const w=document.querySelector('.frw'),title=w&&w.querySelector('h3');
  if(!title)return;
  const a=document.querySelector('#pf .pf-ava');if(!a)return;
  let p=w.querySelector('.frp');
  if(!p){
    p=document.createElement('div');p.className='frp';title.after(p);
    const img=a.tagName==='IMG'?a:a.querySelector('img'),bg=img?`url("${img.src}")`:getComputedStyle(a).backgroundImage;
    if(bg!=='none'){p.style.backgroundImage=bg;w.querySelectorAll('.frc i').forEach(i=>i.style.backgroundImage=bg)}
  }
  const F={sakura:['#ff8fc7','#ffe0f0'],neon:['#35f0ff','#8b5cff'],demon:['#ff3b1f','#ffb020'],dragon:['#5ab8ff','#ffffff'],artifact:['#ff2b3f','#ffd75e']},f=F[a.dataset.fr];
  p.style.boxShadow=f?`0 0 0 4px ${f[0]},0 0 0 9px ${f[1]},0 0 32px 12px ${f[0]}`:'none';
}
let queued=false;
new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;paint()})}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-fr']});
paint();
})();