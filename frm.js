(()=>{
const API='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
// цвет1, цвет2, частицы, эмблема
const LOOK={
sakura:['#ff8fc7','#ffe0f0','petal','桜'],neon:['#35f0ff','#8b5cff','star','電'],demon:['#ff3b1f','#ffb020','flame','鬼'],dragon:['#5ab8ff','#ffffff','shard','龍'],artifact:['#ff2b3f','#ffd75e','star','宝'],
water:['#1e9bff','#bff3ff','drop','水'],flame:['#ff5a00','#ffd23a','flame','炎'],thunder:['#ffd400','#fff7b0','bolt','雷'],wisteria:['#a574ff','#ecd9ff','petal','藤'],alchemy:['#ffb83d','#7de8ff','star','錬'],
chidori:['#4fb4ff','#ffffff','bolt','千'],ace:['#ff7a00','#ff2200','flame','火'],wings:['#e8eef5','#3d7a55','feather','翼'],frieren:['#8fe6d8','#ffffff','star','魔'],chainsaw:['#ff6a1a','#b3001b','drop','鋸'],
sharingan:['#ff1f2d','#7a0010','orb','shar'],hollow:['#f4f1e8','#c4001a','shard','虚'],deathnote:['#c9c9d6','#8b0000','feather','死'],geass:['#ff3d7f','#7b2cff','feather','絶'],eva:['#8a3cff','#7dff3c','shard','初'],
kurama:['#ff8a00','#ffe14d','flame','九'],sukuna:['#ff2448','#2a0008','shard','呪'],blackflash:['#ff1e3c','#111111','bolt','黒'],bankai:['#e5002b','#0b0b0f','petal','解'],haki:['#9d0b2e','#ff5d73','bolt','王'],
rinnegan:['#b59cff','#5b3fb5','orb','rin'],gojo:['#3fd0ff','#b76bff','star','∞'],gear5:['#ffffff','#ffd0f0','orb','hat'],saiyan:['#ffe600','#ff9d00','flame','ball'],shadow:['#6a4cff','#12004a','orb','影']};

const SHAPE={
petal:'M0-7C6-4 5 4 0 7C-5 4-6-4 0-7Z',
flame:'M0-10C2-4 7-2 5 3C4 8-4 8-5 3C-6-1-2-2-2-6C0-5 1-3 0-10Z',
bolt:'M2-10L-5 2H0L-3 10L6-3H1Z',
drop:'M0-8C3-3 5 0 5 3A5 5 0 01-5 3C-5 0-3-3 0-8Z',
star:'M0-8L2-2L8 0L2 2L0 8L-2 2L-8 0L-2-2Z',
feather:'M0-10C6-5 5 3 1 6L0 11L-1 6C-5 3-6-5 0-10Z',
shard:'M0-9L4 0L0 9L-4 0Z',
orb:'M-4 0A4 4 0 104 0A4 4 0 10-4 0Z'};
const MOVE={petal:'fall',feather:'fall',flame:'burn',bolt:'zap',drop:'bob',star:'twk',shard:'bob',orb:'twk'};

function emblem(k,a,b){
  const base=`<circle r="13" fill="#0d0f18" stroke="${a}" stroke-width="2.5"/>`;
  if(k==='shar')return base+`<circle r="9.5" fill="#d3101f"/><circle r="6" fill="none" stroke="#111" stroke-width=".8"/><circle r="2.3" fill="#111"/><g class="fx-spin">`+[0,120,240].map(d=>`<path transform="rotate(${d})" d="M0-8a2.200 2.200 0 112 3.300C2.200-6 1-6.300 0-6Z" fill="#111"/>`).join('')+'</g>';
  if(k==='rin')return base+`<circle r="11" fill="#b9a6e8"/>`+[8.5,6,3.5].map(r=>`<circle class="fx-pulse" r="${r}" fill="none" stroke="#352766" stroke-width=".9"/>`).join('')+'<circle r="1.4" fill="#1b1138"/>';
  if(k==='hat')return base+'<g class="fx-swing"><ellipse cy="3" rx="12" ry="4" fill="#f4c84a"/><path d="M-7 3C-7-10 7-10 7 3Z" fill="#ffd966"/><path d="M-7 0Q0 3 7 0L7 3Q0 6-7 3Z" fill="#d7262b"/></g>';
  if(k==='ball')return `<circle r="12" fill="#ff9d00" stroke="#ffe680" stroke-width="2"/><circle cx="-4" cy="-5" r="3" fill="#fff" opacity=".6"/><g class="fx-spin">`+[0,90,180,270].map(d=>`<path transform="rotate(${d}) translate(0 -5) scale(.4)" d="${SHAPE.star}" fill="#d3101f"/>`).join('')+'</g>';
  return base+`<circle class="fx-spin" r="10" fill="none" stroke="${b}" stroke-width="1" stroke-dasharray="4 3"/><text y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${k}</text>`;
}

let uid=0;
function art(id,round){
  const [a,b,p,e]=LOOK[id]||['#888888','#cccccc','orb','★'];
  const g='fxg'+(++uid),rx=Math.min(53,round*106),n=rx>40?2:4.5;
  const rect=(extra)=>`<rect x="-3" y="-3" width="106" height="106" rx="${rx}" fill="none" pathLength="100" ${extra}/>`;
  let parts='';
  for(let i=0;i<10;i++){
    const t=(i+.5)/10*Math.PI*2,c=Math.cos(t),s=Math.sin(t);
    const x=50+59*Math.sign(c)*Math.abs(c)**(2/n),y=50+59*Math.sign(s)*Math.abs(s)**(2/n);
    if(y>92&&Math.abs(x-50)<22)continue;
    const turn=p==='flame'||p==='drop'?0:i*36+90;
    parts+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="fx-${MOVE[p]}" style="animation-delay:-${(i*.37).toFixed(2)}s"><path transform="rotate(${turn}) scale(${i%2?.75:1.05})" d="${SHAPE[p]}" fill="${i%2?b:a}"/></g></g>`;
  }
  return `<svg class="fx" viewBox="-22 -22 144 144"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs>`
    +rect(`class="fx-pulse" stroke="${a}" stroke-width="15" opacity=".25"`)
    +rect(`stroke="url(#${g})" stroke-width="6"`)
    +rect(`class="fx-run" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-dasharray="9 41"`)
    +rect(`class="fx-back" stroke="${b}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 11.5"`)
    +parts+`<g transform="translate(50 105)">${emblem(e,a,b)}</g></svg>`;
}

const st=document.createElement('style');
st.textContent=`html body #pf .pf-ava,html body #app #pf .pf-ava{border-color:transparent!important;box-shadow:none!important;outline:0!important}
html body #app #pf .pf-ava::before,html body #app #pf .pf-ava::after{border-color:transparent!important;box-shadow:none!important}
html body #app #pf .pf-ava[data-fr]:not([data-fr=""]){overflow:visible!important}
#pf .pf-ava[data-fr]:not([data-fr=""]) img{border-radius:inherit}
html body svg.fx{position:absolute!important;left:-22%!important;top:-22%!important;width:144%!important;height:144%!important;max-width:none!important;max-height:none!important;overflow:visible;pointer-events:none;z-index:5;border:0!important;border-radius:0!important;margin:0!important}
.fx-run{animation:fxrun 2.4s linear infinite}.fx-back{animation:fxrun 9s linear infinite reverse}
.fx-pulse{animation:fxpulse 2s ease-in-out infinite}.fx-spin{animation:fxspin 4s linear infinite}.fx-swing{animation:fxswing 2.4s ease-in-out infinite}
.fx-fall{animation:fxfall 3s ease-in-out infinite}.fx-burn{animation:fxburn .9s ease-in-out infinite}.fx-zap{animation:fxzap 1.6s steps(1) infinite}
.fx-bob{animation:fxbob 2.2s ease-in-out infinite}.fx-twk{animation:fxtwk 1.8s ease-in-out infinite}
@keyframes fxrun{to{stroke-dashoffset:-100}}
@keyframes fxpulse{50%{opacity:.55}}
@keyframes fxspin{to{transform:rotate(360deg)}}
@keyframes fxswing{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}
@keyframes fxfall{0%{transform:translate(0,-6px) rotate(-25deg);opacity:0}30%{opacity:1}100%{transform:translate(5px,12px) rotate(60deg);opacity:0}}
@keyframes fxburn{0%,100%{transform:scale(1,.85)}50%{transform:scale(.85,1.35) translateY(-3px)}}
@keyframes fxzap{0%{opacity:1;transform:scale(1.2)}15%{opacity:.1}30%{opacity:1;transform:scale(.9)}55%{opacity:0}80%{opacity:.7}}
@keyframes fxbob{50%{transform:translateY(-5px)}}
@keyframes fxtwk{0%,100%{transform:scale(.4);opacity:.4}50%{transform:scale(1.15);opacity:1}}
.fr-btn{display:block;width:100%;height:44px;margin:10px 0;border:0;border-radius:14px;background:#23273a;color:#fff;font-weight:800}
.frw{position:fixed;inset:0;z-index:99999;background:#0e1018;color:#fff;overflow-y:auto;padding:calc(env(safe-area-inset-top) + 60px) 14px 30px;text-align:center}
.frg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.frc{background:#181b28;border-radius:18px;padding:22px 8px 10px;content-visibility:auto;contain-intrinsic-size:auto 190px}
.frc i{display:block;position:relative;width:68px;height:68px;margin:0 auto 24px;border-radius:18px;background:#2a3042}
.frc b{display:block;font-size:13px}
.frw button{width:100%;height:42px;margin-top:8px;border:0;border-radius:12px;background:#4c6fff;color:#fff;font-weight:800}
.frw button:disabled{background:#2a3042;color:#8d93a8}`;
document.head.append(st);
const api=(op,value)=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('POST',API);x.setRequestHeader('Content-Type','application/json');x.onload=()=>{try{ok(JSON.parse(x.responseText))}catch(e){no(e)}};x.onerror=no;x.send(JSON.stringify({initData:window.Telegram.WebApp.initData,op,value}))});
let cur=null,active=null,queued=false;
function paint(){
  queued=false;
  const a=document.querySelector('#pf .pf-ava');if(!a)return;
  const id=active||'';
  if((a.dataset.fr||'')!==id)a.dataset.fr=id;
  let fx=a.querySelector(':scope>svg.fx');
  if(fx&&fx.dataset.k!==id){fx.remove();fx=null}
  if(id&&!fx&&a.offsetWidth){
    const cs=getComputedStyle(a),r=cs.borderTopLeftRadius;
    if(cs.position==='static')a.style.position='relative';
    a.insertAdjacentHTML('beforeend',art(id,r.endsWith('%')?parseFloat(r)/100:parseFloat(r)/a.offsetWidth));
    a.lastElementChild.dataset.k=id;
  }
  const hero=document.querySelector('#pf .pf-hero'),btn=document.querySelector('#pf .fr-btn');
  if(cur){btn?.remove();return}
  if(hero&&!btn){const b=document.createElement('button');b.className='fr-btn';b.textContent='🖼 Рамки профиля';b.onclick=shop;hero.append(b)}
}
const later=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};
function load(){const c=cur;api(c?'frame_of':'frames',c).then(d=>{if(c===cur&&d.ok){active=c?d.frame:d.active;later()}}).catch(()=>{})}
function shop(){
  const w=document.createElement('div');w.className='frw';w.textContent='Загрузка...';document.body.append(w);
  const draw=(d,msg)=>{
    active=d.active;later();
    const top=w.scrollTop;
    const list=d.frames.sort((a,b)=>(a.gems??1e6+a.stars)-(b.gems??1e6+b.stars));
    w.innerHTML=`<h3>Рамки профиля</h3><div>💎 ${d.gems}</div><div style="color:#ff7b7b">${msg||''}</div><div class="frg">`+list.map(f=>{
      const own=d.owned.includes(f.id),on=d.active===f.id;
      return `<div class="frc"><i>${art(f.id,.26)}</i><b>${f.name}</b><button data-id="${f.id}" data-op="${own?'frame_set':'frame_buy'}" ${on||(!own&&!f.gems)?'disabled':''}>${on?'Надета':own?'Надеть':f.gems?'💎 '+f.gems:'⭐ '+f.stars+' · скоро'}</button></div>`}).join('')
      +`</div><button data-op="off">Снять рамку</button><button data-op="close">Закрыть</button>`;
    w.scrollTop=top;
    w.onclick=async e=>{
      const b=e.target.closest('button');if(!b||b.disabled)return;
      let op=b.dataset.op,id=b.dataset.id||null;
      if(op==='close')return w.remove();
      if(op==='off')op='frame_set';
      if(op==='frame_buy'&&!b.dataset.sure){b.dataset.sure=1;b.textContent='Купить? Нажми ещё';return}
      b.disabled=true;
      try{const r=await api(op,id);if(r.ok)draw(r);else draw(d,r.error)}catch(e){draw(d,'Нет связи')}
    };
  };
  api('frames').then(d=>{if(d.ok&&d.frames)draw(d);else throw 0}).catch(()=>{w.textContent='Магазин не отвечает. Нажми, чтобы закрыть.';w.onclick=()=>w.remove()});
}
const prev=window.fetch;
window.fetch=function(u,o){
  try{const q=JSON.parse(o.body);if(q.op==='get'||q.op==='view'){const n=q.op==='view'?q.value:null;if(n!==cur){cur=n;active=null}load()}}catch(e){}
  return prev.apply(this,arguments);
};
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
load();
})();