(()=>{
const API='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const F={sakura:['#ff8fc7,#fff0f7,#ff5fa8,#ffd1e8,#ff8fc7','🌸','#ff8fc7'],neon:['#35f0ff,#8b5cff,#ff4de3,#8b5cff,#35f0ff','🔷','#35f0ff'],demon:['#ff1f1f,#ffb020,#7a0000,#ff5a1f,#ff1f1f','🔥','#ff5a1f'],dragon:['#e8fbff,#3d8bff,#9fe8ff,#1f4fd1,#e8fbff','❄️','#5ab8ff'],artifact:['#ff2b3f,#ffd75e,#8a0018,#fff0b0,#ff2b3f','👑','#ff2b3f']};
const K=[[0,'Новичок','🌱','#8fd18f'],[10,'Собиратель','🃏','#6fd6c8'],[25,'Искатель','🔍','#5ab8ff'],[50,'Знаток','📘','#6c8cff'],[100,'Мастер','🎖️','#a98bff'],[150,'Эксперт','💠','#d27bff'],[200,'Элита','⚜️','#ff79c6'],[300,'Грандмастер','🏆','#ff8a65'],[400,'Легенда','🌟','#ffb020'],[500,'Мифический','🔥','#ff6a3d'],[650,'Архонт','👁️','#ff4d6d'],[800,'Полубог','⚡','#ffd75e'],[1000,'Бог коллекции','👑','#ff2b3f']];
const rank=n=>{let i=0;K.forEach((k,x)=>{if(n>=k[0])i=x});const c=K[i],x=K[i+1];return{i,c,x,p:x?(n-c[0])/(x[0]-c[0])*100:100}};
const $=s=>document.querySelector('#pf '+s);
const div=(c,h)=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;return d};

const st=document.createElement('style');
st.textContent=`
html body #app #pf .v6-nav,html body #pf .v6-nav{position:static!important}
html body #pf .rx{grid-column:1/-1!important;width:100%!important;display:grid!important;grid-template-columns:1fr 1fr;gap:10px}
html body #pf .rx button{display:grid;grid-template-columns:1fr auto;gap:10px 6px;align-items:center;min-width:0;padding:14px;border-radius:20px;border:1.5px solid color-mix(in srgb,var(--c) 60%,transparent);background:radial-gradient(circle at 0 0,color-mix(in srgb,var(--c) 38%,transparent),transparent 65%),#161926}
html body #pf .rx button[data-k="artifact"]{grid-column:1/-1}
html body #pf .rx i{grid-area:1/1;width:38px;height:38px;border-radius:50%;background:var(--c);color:#11131c}
html body #pf .rx em{grid-area:1/2;font-size:20px}
html body #pf .rx b{grid-area:2/1/3/3;font-size:14px;text-transform:uppercase;color:var(--c)}
html body #pf .rx s{grid-area:3/1/4/3;height:8px}
html body #pf [data-pf="photo"],html body #pf [data-pf="nick"],html body #pf [data-pf="bio"],html body #pf [data-pf="favs"]{display:none!important}
html body #pf .pf-name button.ed{display:inline-grid!important;place-items:center;flex:none;width:30px;height:30px;padding:0;border:1px solid #a78bfa66;border-radius:10px;background:#7c5cff33;color:#c4b5fd}
.fg{position:absolute;pointer-events:none;z-index:2}
.fg i{position:absolute;inset:-6px;padding:6px;border-radius:32%;background:conic-gradient(var(--g));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.fg em{position:absolute;left:50%;top:-17px;transform:translateX(-50%);font-style:normal;font-size:20px;line-height:1;filter:drop-shadow(0 2px 3px #000)}
.pic{position:relative;width:var(--s);height:var(--s);margin:auto;border-radius:28%;background:#2a3042 center/cover;display:grid;place-items:center;font-size:calc(var(--s)/2.5);font-weight:800}
.pic .fg{inset:0}
.kc{display:block;width:100%;box-sizing:border-box;margin:10px 0;padding:16px;border-radius:24px;border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:radial-gradient(circle at 100% 0,color-mix(in srgb,var(--c) 45%,transparent),transparent 60%),#171a29;color:#fff;text-align:left}
.kc .t{display:flex;align-items:center;gap:14px}
.kc .md{width:62px;height:62px;flex:none;display:grid;place-items:center;border-radius:20px;font-size:32px;background:#0008;border:2px solid var(--c)}
.kc b{display:block;font-size:21px;color:var(--c)}.kc small{color:#a3a9c2;font-size:12px}
.kc .n{margin-left:auto;text-align:right;font-size:28px;font-weight:800}.kc .n small{display:block}
.kc .br{height:10px;margin:14px 0 7px;border-radius:9px;background:#0009;overflow:hidden}.kc .br u{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 50%,#fff),var(--c))}
.kc .f{display:flex;justify-content:space-between}
.sc{position:fixed;inset:0;z-index:99990;overflow-y:auto;box-sizing:border-box;background:#0c0e16;color:#fff;padding:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 12px) 14px 24px}
.sc *{box-sizing:border-box}
.sc header{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;font-size:19px;font-weight:800}
.sc header button{width:36px;height:36px;border:0;border-radius:50%;background:#ffffff17;color:#fff;font-size:16px}
.sc header span{margin-left:auto;padding:6px 12px;border-radius:99px;background:#4ea8ff26;font-size:14px}
.ehero{border-radius:26px;overflow:hidden;background:#171a29;text-align:center;padding-bottom:16px}
.ehero .bn{height:110px;background:linear-gradient(120deg,#3b2a78,#16324f) center/cover}
.ehero .pic{margin-top:-52px;border:4px solid #171a29}
.ehero h3{margin:14px 0 0;font-size:21px}
.eg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.eg button{min-width:0;padding:14px;border-radius:22px;border:1px solid color-mix(in srgb,var(--c) 40%,transparent);background:linear-gradient(150deg,color-mix(in srgb,var(--c) 30%,#171a29),#171a29 70%);color:#fff;text-align:left}
.eg button:first-child{grid-column:1/-1;display:flex;align-items:center;gap:14px}
.eg i{display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:15px;background:var(--c);font-style:normal;font-size:22px;margin-bottom:10px}
.eg button:first-child i{margin:0}
.eg b{display:block;font-size:15px}.eg small{font-size:12px;color:#a3a9c2}
.eg button:active,.kc:active,.tiles button:active{transform:scale(.97)}
.stage{text-align:center;padding:36px 12px 18px;border-radius:28px;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 45%,transparent),#141725 70%)}
.stage h3{margin:22px 0 0}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:14px 0 100px}
.tiles button{min-width:0;padding:22px 4px 10px;border-radius:20px;border:2px solid transparent;background:#171a29;color:#fff}
.tiles button.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 18%,#171a29)}
.tiles b{display:block;margin-top:14px;font-size:11px}.tiles small{display:block;margin-top:3px;font-size:11px;color:#a3a9c2}
.act{position:fixed;left:14px;right:14px;bottom:calc(env(safe-area-inset-bottom) + 14px);height:54px;border:0;border-radius:18px;background:linear-gradient(135deg,#6d4aff,#c04dff);color:#fff;font-size:16px;font-weight:800;box-shadow:0 8px 24px #000a}
.act:disabled{background:#262b40;color:#8d93a8}
.road{position:relative;margin-top:16px;padding-left:56px}
.road::before{content:'';position:absolute;left:21px;top:10px;bottom:10px;width:4px;border-radius:4px;background:#232842}
.node{position:relative;margin-bottom:10px;padding:14px;border-radius:18px;background:#171a29;display:flex;justify-content:space-between;align-items:center}
.node i{position:absolute;left:-56px;top:50%;margin-top:-23px;width:46px;height:46px;display:grid;place-items:center;border-radius:50%;background:#0c0e16;border:3px solid var(--c);font-style:normal;font-size:21px}
.node b{display:block;color:var(--c)}.node small{color:#8d93a8}
.node.no{opacity:.45}.node.no i{border-color:#343a56;filter:grayscale(1)}
.node.now{background:linear-gradient(100deg,color-mix(in srgb,var(--c) 35%,#171a29),#171a29);border:2px solid var(--c)}`;
document.head.append(st);

const api=(op,value)=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('POST',API);x.setRequestHeader('Content-Type','application/json');x.onload=()=>{try{ok(JSON.parse(x.responseText))}catch(e){no(e)}};x.onerror=no;x.send(JSON.stringify({initData:window.Telegram.WebApp.initData,op,value}))});
let cur=null,active=null,saved='',queued=false;

const avaEl=()=>{const w=$('.pf-avw');return w&&[...w.children].find(e=>e.tagName!=='BUTTON'&&!e.classList.contains('fg'))};
function photo(){
  const a=avaEl();
  if(a){for(const e of [a,...a.querySelectorAll('*')]){if(e.tagName==='IMG'&&e.src)return `url("${e.src}")`;const b=getComputedStyle(e).backgroundImage;if(b.includes('url('))return b}}
  return saved?`url("${saved}")`:'';
}
let ring=id=>{
  if(!F[id])return '';
  const u='lk'+Math.random().toString(36).slice(2,8);
  const C={sakura:['#fff0f7','#ff8fc7','#d9468f'],neon:['#35f0ff','#8b5cff','#ff4de3'],demon:['#ffb020','#ff2a1f','#5c0008'],dragon:['#f0fdff','#63b3ff','#2449c9'],artifact:['#fff2b8','#f0b23a','#9a5b0a']}[id];
  const G=`url(#${u})`;
  const P=(d,f=G,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
  const both=s=>s+`<g transform="matrix(-1 0 0 1 140 0)">${s}</g>`;
  const flower=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">`+[0,72,144,216,288].map(a=>P('M0 0C-9 -4 -10 -14 -3 -15L0 -11L3 -15C10 -14 9 -4 0 0Z','#ffb6d9',`transform="rotate(${a})" stroke="#d9468f" stroke-width=".7"`)).join('')+'<circle r="3" fill="#ffe27a"/></g>';
  const gem=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})">`+P('M0 -9L7 0L0 9L-7 0Z',f,'stroke="#fff" stroke-width="1"')+P('M0 -9L0 9L-7 0Z','#ffffff55')+'</g>';
  let deco='';
  if(id==='sakura')deco=flower(23,24,1.15)+flower(39,13,.6)+flower(117,117,1)+flower(103,127,.55)+[[122,34,30],[18,108,-40],[126,52,70]].map(p=>P('M0 -6C5 -3 5 4 0 6C-5 4 -5 -3 0 -6Z','#ff9fcd',`transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"`)).join('');
  if(id==='neon')deco='<rect x="10" y="10" width="120" height="120" rx="36" fill="none" stroke="#35f0ff" stroke-width="1.6" stroke-dasharray="26 14" opacity=".9"/>'+gem(70,16,1.25,'#35f0ff')+gem(70,124,1,'#ff4de3')+gem(16,70,.8,'#8b5cff')+gem(124,70,.8,'#8b5cff');
  if(id==='demon')deco=both(P('M36 21C18 22 8 12 11 -3C18 9 30 8 50 16Z',G,'stroke="#ffcf70" stroke-width="1"')+P('M18 104C6 96 8 82 15 74C14 88 24 90 26 100Z'))+P('M70 140C58 134 58 123 66 115C66 124 72 122 73 112C85 122 83 135 70 140Z',G,'stroke="#ffcf70" stroke-width="1"')+gem(70,17,.9,'#ff2a1f');
  if(id==='dragon')deco=both(P('M17 40L4 12L28 24Z')+P('M27 22L30 2L44 17Z')+P('M17 100L2 120L27 117Z')+P('M17 62L5 70L17 80Z'))+P('M55 17L62 4L70 -8L78 4L85 17L70 24Z',G,'stroke="#fff" stroke-width="1"')+P('M58 123L70 142L82 123Z')+gem(70,11,.8,'#63b3ff');
  if(id==='artifact')deco=P('M44 19L40 -6L56 6L70 -12L84 6L100 -6L96 19Z',G,'stroke="#fff6cf" stroke-width="1.2"')+[[40,-6],[70,-12],[100,-6]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#ff2b3f" stroke="#fff6cf"/>`).join('')+gem(70,9,1,'#ff2b3f')+both(P('M17 45C2 50 2 90 17 95C10 82 10 58 17 45Z')+P('M30 119C16 126 8 118 10 108C15 116 22 114 24 108Z'))+gem(14,70,.9,'#ff2b3f')+gem(126,70,.9,'#ff2b3f')+gem(70,124,1.3,'#ff2b3f');
  return `<span class="fg"><svg viewBox="0 0 140 140"><defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".5" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient></defs><g style="filter:drop-shadow(0 0 5px ${F[id][2]})"><rect x="17" y="17" width="106" height="106" rx="31" fill="none" stroke="${G}" stroke-width="7"/><rect x="20.5" y="20.5" width="99" height="99" rx="28" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="1"/>${deco}</g></svg></span>`;
};
const st2=document.createElement('style');
st2.textContent=`
html body .fg svg{position:absolute!important;left:-20%!important;top:-20%!important;width:140%!important;height:140%!important;max-width:none!important;max-height:none!important;overflow:visible;padding:0!important;background:none!important}
html body .sc .lk-top{display:flex;align-items:center;gap:10px;margin-bottom:14px;font-size:19px;font-weight:800}
html body .sc .lk-gems{margin-left:auto;padding:7px 14px;border-radius:99px;background:#4ea8ff26;border:1px solid #4ea8ff55;font-size:14px}
html body .sc .lk-top button{position:static!important;flex:none;width:36px;height:36px;margin:0 0 0 auto;border:0;border-radius:50%;background:#ffffff17;color:#fff}
html body .sc .lk-gems+button{margin-left:0}
html body .sc .ehero{position:relative;min-height:240px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:36px 0 14px}
html body .sc .ehero .bn{position:absolute;inset:0;height:auto!important;background-size:cover;background-position:center}
html body .sc .ehero .bn::after{content:'';position:absolute;inset:0;background:linear-gradient(#0000 35%,#0c0e16e6)}
html body .sc .ehero>.pic{margin:0 auto;border:0;flex:none}
html body .sc .ehero h3{position:relative;z-index:3;margin:24px 0 0;text-shadow:0 2px 8px #000}
html body .sc .lk-stage{display:flex;flex-direction:column;align-items:center;padding:48px 12px 20px;border-radius:30px;text-align:center;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 45%,transparent),transparent 62%),repeating-conic-gradient(from 0deg at 50% 40%,#ffffff08 0 8deg,transparent 8deg 20deg),#131624}
.lk-stage>.pic{flex:none;margin:0}
.lk-name{margin-top:38px;font-size:23px;font-weight:800}
.lk-tier{margin-top:6px;padding:4px 14px;border-radius:99px;font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#0c0e16;background:var(--c)}
.lk-err{min-height:18px;margin-top:6px;color:#ff8a8a;font-size:13px}
.lk-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 96px}
html body .sc .lk-grid button{display:flex;flex-direction:column;align-items:center;min-width:0;padding:30px 8px 12px;border-radius:24px;border:2px solid #ffffff0f;background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--c) 28%,transparent),transparent 65%),#171a29;color:#fff}
html body .sc .lk-grid button.on{border-color:var(--c);box-shadow:0 0 18px color-mix(in srgb,var(--c) 50%,transparent)}
.lk-grid .pic{margin:0}
.lk-grid b{margin-top:24px;font-size:13px}
.lk-grid small{margin-top:7px;padding:4px 12px;border-radius:99px;background:#0007;font-size:12px}`;
document.head.append(st2);
const pic=(size,id)=>{const d=div('pic',ring(id));d.style.setProperty('--s',size+'px');const p=photo();if(p)d.style.backgroundImage=p;else d.prepend(($('.pf-name b')?.textContent||'?')[0]);return d};
const screen=(title,extra='')=>{const w=div('sc',`<div class="lk-top">${title}${extra}<button class="x">✕</button></div><div></div>`);w.querySelector('.x').onclick=()=>w.remove();document.body.append(w);return w};
function ranks(n){
  const r=rank(n),w=screen('Путь коллекционера'),body=w.lastElementChild;
  body.innerHTML=`<div class="lk-stage" style="--c:${r.c[3]}"><div style="font-size:70px">${r.c[2]}</div><h3 style="margin:6px 0;color:${r.c[3]};font-size:28px">${r.c[1]}</h3><div>${n} карт${r.x?` · до «${r.x[1]}» ещё ${r.x[0]-n}`:''}</div></div><div class="road">`
  +K.map((k,i)=>`<div class="node ${i===r.i?'now':n<k[0]?'no':''}" style="--c:${k[3]}"><i>${k[2]}</i><div><b>${k[1]}</b><small>${k[0]} карт</small></div><span>${i===r.i?'Ты здесь':n>=k[0]?'✓':'🔒'}</span></div>`).join('')+'</div>';
}

/*SHOP*/
Object.assign(F,{moon:['#fff,#5a63c9','🌙','#a9b8ff'],leaf:['#e8ffb0,#146b3a','🍃','#4fd06a'],gold:['#fff7c2,#8a4b00','⚔️','#f2b632'],void:['#e0c8ff,#14002e','🌀','#9b4dff'],angel:['#fff,#d9a441','🪽','#ffe9a8']});
const base=ring;
ring=id=>{
  const C={moon:['#ffffff','#a9b8ff','#4b50b8'],leaf:['#eaffb8','#4fd06a','#0f5f33'],gold:['#fff7c2','#f2b632','#8a4b00'],void:['#e6d2ff','#8b3dff','#1b003d'],angel:['#ffffff','#ffe9a8','#d9a441']}[id];
  if(!C)return base(id);
  const u='lx'+Math.random().toString(36).slice(2,8),G=`url(#${u})`;
  const P=(d,f=G,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
  const both=s=>s+`<g transform="matrix(-1 0 0 1 140 0)">${s}</g>`;
  const star=(x,y,s,f='#fff')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -9L2.2 -2.2L9 0L2.2 2.2L0 9L-2.2 2.2L-9 0L-2.2 -2.2Z" fill="${f}"/>`;
  const gem=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})">`+P('M0 -9L7 0L0 9L-7 0Z',f,'stroke="#fff"')+P('M0 -9L0 9L-7 0Z','#ffffff55')+'</g>';
  const edge='stroke="#fff" stroke-width=".8"';
  let deco='';
  if(id==='moon')deco=P('M40 -6C10 0 0 34 20 50C16 28 30 14 56 16C46 12 40 4 40 -6Z',G,edge)+star(112,16,1.2)+star(128,40,.6)+star(100,2,.5)+star(116,122,.9)+star(20,112,.6)+star(70,124,1.1,'#dfe5ff');
  if(id==='leaf'){const L=(x,y,r,s)=>P('M0 0C8 -11 22 -10 28 0C21 11 8 11 0 0Z',G,`transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="#d9ffb0" stroke-width=".8"`);
    deco='<rect x="12" y="12" width="116" height="116" rx="35" fill="none" stroke="#4fd06a" stroke-width="2" stroke-dasharray="40 18"/>'+L(27,27,-170,1)+L(27,27,-100,.95)+L(29,25,-135,1.2)+L(113,113,10,1)+L(113,113,80,.95)+L(111,115,45,1.2)+'<circle cx="31" cy="30" r="4.5" fill="#ffe27a"/><circle cx="110" cy="111" r="4.5" fill="#ffe27a"/>';}
  if(id==='gold')deco=both(P('M64 17C40 16 24 4 22 -16C36 0 50 4 68 6Z',G,edge)+P('M13 40L13 13L40 13L30 22L22 30Z',G,edge)+P('M13 100L13 127L40 127L30 118L22 110Z',G,edge))+'<circle cx="70" cy="12" r="11" fill="#d91e36" stroke="#fff2b8" stroke-width="3"/>'+P('M58 122H82L78 130L70 146L62 130Z',G,edge)+gem(70,124,.8,'#d91e36');
  if(id==='void')deco=[-28,28].map(a=>`<ellipse cx="70" cy="70" rx="72" ry="24" transform="rotate(${a} 70 70)" fill="none" stroke="#b47bff" stroke-width="1.4" stroke-dasharray="44 130" />`).join('')+'<circle cx="70" cy="14" r="13" fill="#05000d" stroke="#c99bff" stroke-width="3"/><ellipse cx="70" cy="14" rx="24" ry="6" fill="none" stroke="#e6d2ff" stroke-width="1.4"/>'+both(P('M14 92L-2 112L22 106Z',G,edge)+P('M16 48L2 38L18 34Z',G,edge))+star(118,8,.7,'#c99bff')+star(24,4,.5,'#c99bff')+gem(70,124,1.1,'#8b3dff');
  if(id==='angel')deco='<ellipse cx="70" cy="-1" rx="28" ry="7" fill="none" stroke="#fff2b0" stroke-width="4"/>'+both(P('M19 56C-4 48 -18 28 -20 6C-8 24 6 30 22 32Z',G,'stroke="#d9a441"')+P('M19 74C-2 70 -14 54 -18 36C-6 50 6 54 21 54Z',G,'stroke="#d9a441"')+P('M20 92C2 90 -8 78 -12 64C0 74 10 76 21 74Z',G,'stroke="#d9a441"'))+gem(70,17,1,'#5ab8ff')+star(70,124,1.3,'#fff2b0');
  return `<span class="fg"><svg viewBox="0 0 140 140"><defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".5" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient></defs><g style="filter:drop-shadow(0 0 5px ${F[id][2]})"><rect x="17" y="17" width="106" height="106" rx="31" fill="none" stroke="${G}" stroke-width="7"/><rect x="20.5" y="20.5" width="99" height="99" rx="28" fill="none" stroke="#fff" stroke-opacity=".65"/>${deco}</g></svg></span>`;
};
const st3=document.createElement('style');
st3.textContent=`
html body .sc.lks{display:flex;flex-direction:column;overflow:hidden;padding-bottom:0;background:radial-gradient(120% 50% at 50% 0,color-mix(in srgb,var(--c,#6d4aff) 30%,#0a0b12),#0a0b12)}
html body .sc.lks>div:last-child{flex:1;min-height:0;display:flex;flex-direction:column}
.lx-show{position:relative;flex:none;height:clamp(232px,36vh,300px);overflow:hidden;border-radius:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--c) 55%,transparent),#11131f 68%)}
.lx-rays{position:absolute;left:50%;top:42%;width:520px;height:520px;margin:-260px;border-radius:50%;background:repeating-conic-gradient(#ffffff10 0 7deg,transparent 7deg 22deg);-webkit-mask:radial-gradient(#000,#0000 62%);mask:radial-gradient(#000,#0000 62%);animation:lxr 26s linear infinite}
.lx-p{position:absolute;bottom:-8px;width:6px;height:6px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c);animation:lxp 3.6s linear infinite;opacity:0}
.lx-show .pic{margin:6px 0 0;flex:none;animation:lxf 3.4s ease-in-out infinite;z-index:2}
.lx-name{position:relative;margin-top:30px;font-size:22px;font-weight:800;text-shadow:0 2px 10px #000}
.lx-tier{position:relative;margin-top:5px;padding:3px 14px;border-radius:99px;font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase;background:var(--c);color:#0a0b12}
html body .sc .lx-show>button{position:absolute;top:42%;width:38px;height:38px;margin-top:-19px;border:1px solid #ffffff25;border-radius:50%;background:#0007;color:#fff;font-size:22px;z-index:3}
.lx-l{left:10px}.lx-r{right:10px}
.lx-bar{flex:none;display:flex;gap:6px;margin:10px 0}
html body .sc .lx-bar button{flex:1;height:34px;padding:0;border:0;border-radius:12px;background:#ffffff0d;color:#9aa1b8;font-weight:800;font-size:12px}
html body .sc .lx-bar button.on{background:#fff;color:#0a0b12}
.lx-grid{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:max-content;gap:9px;padding:2px 2px 14px}
html body .sc .lx-grid button{display:flex;flex-direction:column;align-items:center;min-width:0;padding:24px 4px 9px;border-radius:20px;border:2px solid #ffffff0d;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 22%,#151826),#151826 75%);color:#fff}
html body .sc .lx-grid button.on{border-color:var(--c);box-shadow:inset 0 0 16px color-mix(in srgb,var(--c) 55%,transparent)}
.lx-grid .pic{margin:0}
.lx-grid b{margin-top:19px;min-height:28px;display:grid;place-items:center;font-size:11px;line-height:14px}
.lx-grid small{font-size:11px;font-weight:800;color:var(--c)}
.lx-foot{flex:none;margin:0 -14px;padding:10px 14px calc(env(safe-area-inset-bottom) + 14px);background:#11131f;border-top:1px solid #ffffff14}
.lx-info{display:flex;justify-content:space-between;margin-bottom:7px;font-size:12px;color:#9aa1b8}
html body .sc .lx-foot button{width:100%;height:50px;border:0;border-radius:16px;background:linear-gradient(135deg,#6d4aff,#d04dff);color:#fff;font-size:16px;font-weight:800}
html body .sc .lx-foot button:disabled{background:#252a40;color:#8d93a8}
@keyframes lxr{to{transform:rotate(360deg)}}
@keyframes lxf{50%{transform:translateY(-6px)}}
@keyframes lxp{15%{opacity:1}100%{transform:translateY(-240px);opacity:0}}`;
document.head.append(st3);
function shop(){
  const w=screen('Рамки','<div class="lk-gems">💎 …</div>'),body=w.lastElementChild;
  w.classList.add('lks');body.textContent='Загрузка...';
  const TIER={sakura:'Редкая',moon:'Редкая',leaf:'Редкая',neon:'Эпическая',demon:'Легендарная',gold:'Легендарная',dragon:'Мифическая',void:'Мифическая',angel:'Божественная',artifact:'Artifact'};
  const col=id=>F[id]?.[2]||'#7a819e';
  let d,sel,tab='all',sure=false,busy=false,y=0;
  const draw=msg=>{
    const all=[{id:'',name:'Без рамки'},...d.frames.slice().sort((a,b)=>(a.gems??1e6+a.stars)-(b.gems??1e6+b.stars))];
    const own=x=>!x.id||d.owned.includes(x.id);
    const list=all.filter(x=>tab==='all'||(tab==='my'?own(x):tab==='gems'?x.gems:x.stars));
    const f=all.find(x=>x.id===sel)||all[0],on=(d.active||'')===f.id;
    const pick=id=>{sel=id;sure=false;window.Telegram?.WebApp?.HapticFeedback?.selectionChanged();draw()};
    const step=n=>{const i=list.findIndex(x=>x.id===f.id);if(list.length)pick(list[(i+n+list.length)%list.length].id)};
    y=body.querySelector('.lx-grid')?.scrollTop??y;
    w.style.setProperty('--c',col(f.id));
    w.querySelector('.lk-gems').textContent='💎 '+d.gems;
    body.innerHTML=`<div class="lx-show" style="--c:${col(f.id)}"><div class="lx-rays"></div>${Array.from({length:10},(_,i)=>`<span class="lx-p" style="left:${6+i*9.5}%;animation-delay:-${(i*7%10)*.36}s"></span>`).join('')}<div class="lx-name">${f.name}</div><div class="lx-tier">${TIER[f.id]||'Обычная'}</div><button class="lx-l">‹</button><button class="lx-r">›</button></div>`
     +`<div class="lx-bar">${[['all','Все'],['my','Мои'],['gems','💎'],['stars','⭐']].map(t=>`<button data-t="${t[0]}" class="${tab===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>`
     +`<div class="lx-grid">${list.map(x=>`<button data-id="${x.id}" class="${x.id===f.id?'on':''}" style="--c:${col(x.id)}"><b>${x.name}</b><small>${(d.active||'')===x.id?'✓ Надета':own(x)?'Открыта':x.gems?'💎 '+x.gems:'⭐ '+x.stars}</small></button>`).join('')}</div>`
     +`<div class="lx-foot"><div class="lx-info"><span>Коллекция: ${d.owned.length}/${d.frames.length}</span><span style="color:#ff8a8a">${msg||''}</span></div><button ${busy||on||(!own(f)&&!f.gems)?'disabled':''}>${busy?'Подожди...':on?'✓ Уже надета':own(f)?'Надеть':!f.gems?'⭐ '+f.stars+' · скоро':sure?'Нажми ещё раз, чтобы купить':'Купить за 💎 '+f.gems}</button></div>`;
    const show=body.querySelector('.lx-show');
    show.querySelector('.lx-name').before(pic(112,f.id));
    show.querySelector('.lx-l').onclick=()=>step(-1);
    show.querySelector('.lx-r').onclick=()=>step(1);
    let x0=0;
    show.ontouchstart=e=>{x0=e.touches[0].clientX};
    show.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45)step(dx<0?1:-1)};
    body.querySelectorAll('.lx-bar button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;y=0;body.querySelector('.lx-grid').scrollTop=0;draw()});
    body.querySelectorAll('.lx-grid button').forEach((b,i)=>{b.prepend(pic(58,list[i].id));b.onclick=()=>pick(b.dataset.id)});
    body.querySelector('.lx-grid').scrollTop=y;
    body.querySelector('.lx-foot button').onclick=async()=>{
      const mine=own(f);
      if(!mine&&!sure){sure=true;return draw()}
      busy=true;draw();
      let err='';
      try{const r=await api(mine?'frame_set':'frame_buy',f.id||null);if(r.ok){d=r;active=r.active;later()}else err=r.error}catch(e){err='Нет связи'}
      busy=false;sure=false;draw(err);
    };
  };
  api('frames').then(r=>{if(!r.ok||!r.frames)throw 0;d=r;sel=r.active||'';draw()}).catch(()=>{body.textContent='Магазин не отвечает, попробуй позже'});
}
const banners=()=>[...document.querySelectorAll('#pf button')].filter(b=>/Баннер/.test(b.textContent));
const E=[
 ['✨','Рамка аватарки','Выбрать или купить','#8b4dff',shop],
 ['🖼️','Аватарка','Своё фото','#3d7bff',()=>$('[data-pf="photo"]')],
 ['🌄','Баннер','Фон профиля','#13a5b5',()=>banners().find(b=>b.textContent.includes('📷'))||banners()[0]],
 ['✏️','Ник','Сменить имя','#f07a2b',()=>$('[data-pf="nick"]')],
 ['📝','О себе','Описание','#22a06b',()=>$('[data-pf="bio"]')],
 ['🃏','Витрина','Карты на показ','#d6418f',()=>$('[data-pf="favs"]')],
 ['🏆','Титул','Звание под ником','#c79212',()=>[...document.querySelectorAll('#pf button')].find(b=>/Титулы/.test(b.textContent))]
];
function menu(){
  const w=screen('Редактирование'),body=w.lastElementChild;
  body.innerHTML='<div class="ehero"><div class="bn"></div><h3></h3></div><div class="eg">'+E.map((x,i)=>`<button data-n="${i}" style="--c:${x[3]}"><i>${x[0]}</i><div><b>${x[1]}</b><small>${x[2]}</small></div></button>`).join('')+'</div>';
  body.querySelector('h3').before(pic(104,active));
  body.querySelector('h3').textContent=$('.pf-name b')?.textContent||'';
  const ban=$('.so-ban');
  if(ban){const img=ban.querySelector('img'),bg=img?`url("${img.src}")`:getComputedStyle(ban).backgroundImage;if(bg!=='none')body.querySelector('.bn').style.backgroundImage=bg}
  body.querySelector('.eg').onclick=e=>{
    const b=e.target.closest('[data-n]');if(!b)return;
    if(b.dataset.n==='0'){w.remove();return shop()}
    const t=E[b.dataset.n][4]();
    if(!t){b.querySelector('small').textContent='Открой профиль заново';return}
    w.remove();t.click();
  };
}

function paint(){
  queued=false;
  banners().forEach(b=>b.style.setProperty('display','none','important'));
  const nm=$('.pf-name b');
  if(nm&&$('[data-pf="photo"]')&&!$('.ed')){const b=document.createElement('button');b.className='ed';b.textContent='✎';b.onclick=e=>{e.stopPropagation();menu()};nm.after(b)}
  const a=avaEl();
  if(a){
    const box=a.parentNode;
    for(const e of [box,a]){e.style.setProperty('border-color','transparent','important');e.style.setProperty('box-shadow','none','important');e.style.setProperty('border-radius','28%','important')}
    box.style.position='relative';
    const key=(active||'')+a.offsetWidth;
    let g=box.querySelector(':scope>.fg');
    if((g?g.dataset.k:'')!==(F[active]?key:'')){
      g?.remove();
      if(F[active]){box.insertAdjacentHTML('beforeend',ring(active));g=box.lastElementChild;g.dataset.k=key;Object.assign(g.style,{left:a.offsetLeft+'px',top:a.offsetTop+'px',width:a.offsetWidth+'px',height:a.offsetHeight+'px'})}
    }
  }
  const old=$('.v10-coll'),m=old?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
  if(m){
    old.style.setProperty('display','none','important');
    let c=old.parentNode.querySelector('.kc');
    if(!c){c=document.createElement('button');c.className='kc';old.after(c)}
    if(c.dataset.k!==m[0]){
      const n=+m[1],r=rank(n);c.dataset.k=m[0];c.style.setProperty('--c',r.c[3]);
      c.innerHTML=`<div class="t"><div class="md">${r.c[2]}</div><div><small>РАНГ</small><b>${r.c[1]}</b></div><div class="n">${n}<small>из ${m[2]} карт</small></div></div><div class="br"><u style="width:${r.p}%"></u></div><div class="f"><small>${r.x?`Ещё ${r.x[0]-n} до «${r.x[1]}»`:'Высший ранг'}</small><small>Все ранги ›</small></div>`;
      c.onclick=()=>ranks(n);
    }
  }
}
const later=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};

const prev=window.fetch;
window.fetch=async function(u,o){
  let q;try{q=JSON.parse(o.body)}catch(e){}
  const mine=q&&(q.op==='get'||q.op==='view');
  if(mine){const n=q.op==='view'?q.value:null;if(n!==cur){cur=n;active=null;saved=''}
    api(n?'frame_of':'frames',n).then(d=>{if(n===cur&&d.ok){active=n?d.frame:d.active;later()}}).catch(()=>{})}
  const res=await prev.apply(this,arguments);
  if(mine)res.clone().json().then(d=>{saved=d.profile?.avatar||''}).catch(()=>{});
  return res;
};
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
later();
})();