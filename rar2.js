(()=>{
const R=[['common','Common','#a9b4c8','71%'],['rare','Rare','#3f8cff','22%'],['epic','Epic','#b45cff','6,5%'],['legendary','Legendary','#ffb21e','0,5%'],['artifact','Artifact','#ff2b3f','0,17%'],['celestial','Celestial','#4de8ff',''],['divine','Divine','#fff3b0','']];
const s=document.createElement('style');
s.textContent=`
.rr{display:flex;flex-direction:column;gap:8px;width:100%;grid-column:1/-1}
.rr-top{display:flex;align-items:center;gap:16px;padding:16px;border-radius:22px;background:linear-gradient(135deg,#232a44,#12141f)}
.rr-ring{width:104px;height:104px;border-radius:50%;flex:none;display:grid;place-items:center}
.rr-ring div{width:80px;height:80px;border-radius:50%;background:#171b2b;display:grid;place-items:center;font-size:23px;font-weight:900;color:#fff}
.rr-sum{color:#8f98b3;font-size:12px}.rr-sum b{display:block;color:#fff;font-size:28px;line-height:1.2}
.rr-row{position:relative;overflow:hidden;display:flex;align-items:center;gap:12px;padding:12px 14px 12px 10px;border-radius:18px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 30%,#141724),#141724 70%);box-shadow:inset 3px 0 0 var(--c);cursor:pointer;transition:transform .12s}
.rr-row:active{transform:scale(.97)}
.rr-gem{width:50px;height:56px;flex:none;filter:drop-shadow(0 0 7px var(--c))}
.rr-mid{flex:1;min-width:0}
.rr-line{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.rr-name{font-size:17px;font-weight:900;color:#fff}
.rr-num{font-size:18px;font-weight:900;color:var(--c);white-space:nowrap}.rr-num small{color:#737c98;font-size:12px}
.rr-bar{height:6px;margin:7px 0 5px;border-radius:6px;background:#0a0c14;overflow:hidden}
.rr-bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,var(--c),#fff)}
.rr-info{font-size:11px;color:#8f98b3}
.rr-legendary:after{content:'';position:absolute;top:0;bottom:0;width:60px;left:-90px;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,#ffe7a055,transparent);animation:rrs 3s infinite}
.rr-epic:after,.rr-artifact:after{content:'';position:absolute;top:0;bottom:0;width:60px;left:-90px;transform:skewX(-20deg);pointer-events:none}
.rr-epic:after{background:linear-gradient(90deg,transparent,#d9a8ff30,transparent);animation:rrs 5s infinite}
.rr-artifact:after{background:linear-gradient(90deg,transparent,#ff8a9566,transparent);animation:rrs 2s infinite}
.rr-row.rr-artifact{animation:rrp 2s ease-in-out infinite}
@keyframes rrp{0%,100%{box-shadow:inset 3px 0 0 var(--c),0 0 4px #ff2b3f40}50%{box-shadow:inset 3px 0 0 var(--c),0 0 16px #ff2b3fb0}}
@keyframes rrs{60%,100%{left:120%}}`;
document.head.appendChild(s);
const gem=(c,lock)=>`<svg class="rr-gem" viewBox="0 0 50 56"><path d="M25 1L48 15V41L25 55L2 41V15Z" fill="${c}"/><path d="M25 1L48 15L36 21L25 14L14 21L2 15Z" fill="#fff" opacity=".55"/><path d="M2 15L14 21V35L2 41Z" fill="#fff" opacity=".2"/><path d="M48 15L36 21V35L48 41Z" fill="#000" opacity=".2"/><path d="M2 41L14 35L25 42L36 35L48 41L25 55Z" fill="#000" opacity=".35"/><path d="M25 14L36 21V35L25 42L14 35V21Z" fill="#fff" opacity=".18"/>${lock?'<path d="M18 26H32V37H18ZM21 26V22a4 4 0 0 1 8 0V26" fill="#fff" stroke="#fff" stroke-width="2"/>':'<path d="M25 19L27.5 25.5L34 28L27.5 30.5L25 37L22.5 30.5L16 28L22.5 25.5Z" fill="#fff"/>'}</svg>`;
const which=e=>{const t=e.textContent.toLowerCase();if(t.length>40||!/\d+\s*\/\s*\d+|скоро/.test(t))return null;const f=R.filter(r=>t.includes(r[0]));return f.length===1?f[0]:null};
setInterval(()=>{
const groups=new Map();
document.querySelectorAll('#pf div,#pf button').forEach(e=>{
if(e.closest('.rr'))return;const r=which(e);if(!r||which(e.parentElement))return;
if(!groups.has(e.parentElement))groups.set(e.parentElement,[]);groups.get(e.parentElement).push([r,e])});
groups.forEach((list,grid)=>{
if(list.length<4)return;
const key=list.map(([,e])=>e.textContent).join('|');
let box=grid.nextElementSibling;
if(box&&box.classList.contains('rr')){if(box.dataset.k===key&&box.src===list[0][1])return;box.remove()}
grid.style.setProperty('display','none','important');
const rows=list.map(([r,e])=>{const m=e.textContent.match(/(\d+)\s*\/\s*(\d+)/);return{r,e,have:m?+m[1]:0,all:CARDS.filter(c=>c.rarity===r[0]).length}});
const have=rows.reduce((a,x)=>a+x.have,0),all=rows.reduce((a,x)=>a+x.all,0)||1;
let at=0;const seg=rows.filter(x=>x.have).map(x=>{const a=at;at+=x.have/all*100;return`${x.r[2]} ${a}% ${at}%`});
seg.push(`#2a3048 ${at}% 100%`);
box=document.createElement('div');box.className='rr';box.dataset.sec='rar';box.dataset.k=key;box.src=list[0][1];
box.innerHTML=`<div class="rr-top"><div class="rr-ring" style="background:conic-gradient(${seg.join(',')})"><div>${Math.floor(have/all*100)}%</div></div><div class="rr-sum">Собрано карт<b>${have} / ${all}</b>Осталось: ${all-have}</div></div>`;
rows.forEach(x=>{const soon=!x.all,p=soon?0:x.have/x.all*100,d=document.createElement('div');
d.className='rr-row rr-'+x.r[0];d.style.setProperty('--c',x.r[2]);
d.innerHTML=`${gem(x.r[2],soon)}<div class="rr-mid"><div class="rr-line"><span class="rr-name">${x.r[1]}</span><span class="rr-num">${soon?'скоро':x.have+'<small> / '+x.all+'</small>'}</span></div><div class="rr-bar"><i style="width:${p}%"></i></div><div class="rr-info">${soon?'Карты ещё не открыты':(((x.r[3]||{celestial:'0,05%',divine:'0,008%'}[String(x.r[0]).toLowerCase()]))?'Шанс '+(x.r[3]||{celestial:'0,05%',divine:'0,008%'}[String(x.r[0]).toLowerCase()])+' · ':'')+(p===100?'Всё собрано ✓':Math.floor(p)+'%')}</div></div>`;
d.onclick=ev=>{ev.stopPropagation();x.e.click()};box.appendChild(d)});
grid.after(box);
});
},300);
})();