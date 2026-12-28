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
html body #pf .pf-hero{position:relative}
html body #pf .pf-hero button.fr-btn{position:absolute!important;left:12px!important;top:12px!important;width:auto!important;height:34px!important;margin:0!important;padding:0 14px!important;border-radius:99px!important;background:#0b0d16cc!important;border:1px solid #ffffff30!important;font-size:12px!important;z-index:5;flex:none!important}
html body #pf .pf-ava,html body #pf .pf-ava img{border-radius:24px!important}
html body .frw{background:radial-gradient(circle at 50% 0,#33215e,#0d0f18 55%)!important}
.frw h3{margin:0 0 16px;font-size:22px}
.frp{width:128px;height:128px;margin:14px auto 26px;border-radius:36px;background:#2a3042 center/cover}
.frw .frc{border:1px solid #ffffff14;border-radius:22px!important;background:#171a29cc!important}
.frw .frc i{width:76px!important;height:76px!important;border-radius:24px!important;background:#2a3042 center/cover}
.frw .frg button{background:linear-gradient(135deg,#5b3df5,#a14dff)}
.frw .frg button:disabled{background:#262b40}
.frw>button{background:#23273a!important}`;
document.head.append(st);
const F={sakura:['#ff8fc7','#ffe0f0'],neon:['#35f0ff','#8b5cff'],demon:['#ff3b1f','#ffb020'],dragon:['#5ab8ff','#ffffff'],artifact:['#ff2b3f','#ffd75e']};
function photo(){
  const a=document.querySelector('#pf .pf-ava');if(!a)return '';
  const img=a.tagName==='IMG'?a:a.querySelector('img');
  if(img)return `url("${img.src}")`;
  const bg=getComputedStyle(a).backgroundImage;return bg==='none'?'':bg;
}
function preview(){
  const b=document.querySelector('#pf button.fr-btn');
  if(b&&b.textContent!=='✨ Оформление')b.textContent='✨ Оформление';
  const w=document.querySelector('.frw'),title=w&&w.querySelector('h3');if(!title)return;
  if(title.textContent!=='Оформление')title.textContent='Оформление';
  let p=w.querySelector('.frp');
  const url=photo();
  if(!p){p=document.createElement('div');p.className='frp';title.after(p);if(url){p.style.backgroundImage=url;w.querySelectorAll('.frc i').forEach(i=>i.style.backgroundImage=url)}}
  const f=F[document.querySelector('#pf .pf-ava')?.dataset.fr];
  p.style.boxShadow=f?`0 0 0 4px ${f[0]},0 0 0 9px ${f[1]},0 0 32px 12px ${f[0]}`:'none';
}
new MutationObserver(preview).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-fr']});
preview();
})();