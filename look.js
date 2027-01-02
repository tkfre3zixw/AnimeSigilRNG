

/*LB10*/
;(function(){
if(window.__lb)return;window.__lb=1;
var real=window.fetch;
function res(x){return new Response(x,{status:200,headers:{'Content-Type':'application/json'}})}
window.fetch=function(u,o){
 var j=null;
 if(String(u).indexOf('/clever-service')>-1&&o&&typeof o.body==='string'){try{j=JSON.parse(o.body)}catch(e){}}
 if(!j||j.op!=='board')return real.apply(this,arguments);
 var id=(((window.Telegram||{}).WebApp||{}).initDataUnsafe||{}).user;
 var k='lb11:'+(id?id.id:0),c=null,old={};
 try{c=JSON.parse(localStorage.getItem(k));if(c&&Date.now()-c.at<36000000)return Promise.resolve(res(c.x));
  if(c)JSON.parse(c.x).list.forEach(function(p){if(p.h&&p.avatar)old[p.h]=p.avatar})}catch(e){}
 j.value=Object.keys(old).join(',');
 return real.call(this,u,Object.assign({},o,{body:JSON.stringify(j)})).then(function(r){
  return r.text().then(function(x){
   try{var d=JSON.parse(x);if(d.ok&&d.list){d.list.forEach(function(p){if(!p.avatar&&old[p.h])p.avatar=old[p.h]});x=JSON.stringify(d);localStorage.setItem(k,JSON.stringify({at:Date.now(),x:x}))}}catch(e){}
   return res(x);
  });
 });
};
})();
/*NET2*/
;(function(){
if(window.__net2)return;window.__net2=1;
var real=window.fetch,gen=0,ttl={view:1800,comments:600};
var skip=/^(ping|daily_info|arena_list|info|list|search|trade_inv|trade_search|public|frame_of|friends_of|board|frames|friends|titles|me_social|trade_list|all|get|rank_claim|comp|daily|pack5|mem|load|sell)$/;
function wipe(){gen++;try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('nc_')===0)localStorage.removeItem(k)})}catch(e){}}
window.fetch=function(u,o){
 var s=String(u),b=o&&o.body;
 if(s.indexOf('/functions/v1/clever-service')<0||typeof b!=='string')return real.apply(this,arguments);
 var j={};try{j=JSON.parse(b)}catch(e){}
 var t=ttl[j.op];
 if(!t){
  if(skip.test(j.op))return real.apply(this,arguments);
  wipe();return real.apply(this,arguments).then(function(r){wipe();return r});
 }
 var me='';try{me=Telegram.WebApp.initDataUnsafe.user.id}catch(e){}
 delete j.initData;
 var k='nc_'+me+JSON.stringify(j),g=gen;
 try{var c=JSON.parse(localStorage.getItem(k));if(c&&Date.now()-c.at<t*1000)return Promise.resolve(new Response(c.x,{status:200,headers:{'Content-Type':'application/json'}}))}catch(e){}
 return real.apply(this,arguments).then(function(r){
  r.clone().text().then(function(x){if(g!==gen||!r.ok||x.indexOf('"ok":false')>-1)return;try{localStorage.setItem(k,JSON.stringify({at:Date.now(),x:x}))}catch(e){wipe()}});
  return r});
};
})();
/*/NET2*/
/*NET*/
;(function(){
if(window.__net)return;window.__net=1;
var real=window.fetch,mem={},gen=0;
var ttl={public:300,frame_of:300,friends_of:300,board:300,frames:300,friends:60,titles:60,me_social:60,trade_list:60,all:120,get:15,view:300,comments:120};
var neutral={load:1,ping:1,daily_info:1,arena_list:1,info:1,list:1,search:1,comments:1,trade_inv:1,trade_search:1};
function drop(){gen++;mem={}}
window.fetch=function(u,o){
 var s=String(u),b=o&&o.body;
 if(s.indexOf('/functions/v1/')<0||typeof b!=='string')return real.apply(this,arguments);
 var j={};try{j=JSON.parse(b)}catch(e){}
 var op=j.op,t=ttl[op];
 if(!t){
  if(neutral[op]||(op==='mem'&&(j.act==='state'||j.act==='list')))return real.apply(this,arguments);
  drop();
  return real.apply(this,arguments).then(function(r){drop();return r});
 }
 var k=s+b,c=mem[k],g=gen;
 if(!c||Date.now()-c.at>t*1000){
  c=mem[k]={at:Date.now(),p:real.apply(this,arguments).then(function(r){return r.text().then(function(x){if(!r.ok||x.indexOf('"ok":false')>-1){if(g===gen)delete mem[k]}return{x:x,s:r.status}})})};
  c.p.catch(function(){if(g===gen)delete mem[k]});
 }
 return c.p.then(function(d){return new Response(d.x,{status:d.s,headers:{'Content-Type':'application/json'}})});
};
})();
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
.act:disabled{background:#262b40;color:#8d93a8}`;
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
/*RZ*/
var RZG=[["Начало пути","Росток","#8fd694"],["Коллекционер","Сапфир","#5cb8ff"],["Знатоки","Древние руны","#5fe0c8"],["Высшая лига","Аметист","#c084ff"],["Легенды","Пламя дракона","#ff8d4d"],
["Герои","Клинки","#ff6f87"],["Божества","Золотой нимб","#ffd34a"],["Небеса","Крылья","#a8dcff"],["Космос","Галактика","#9d94ff"],["Вечность","Сигил Вечности","#ff9be6"]];
var RX=(function(){
var p=[0,15,30,45,65,85,105,125,155,185,215,245,290,335,380,425,485,545,605,665,750,835,920,1005,1130,1255,1380,1505,1680,1855,2030,2205,2450,2695,2940,3185,3500,4000,4500,5000];
var m=("Новичок,Ученик,Собиратель,Искатель,Следопыт,Знаток,Ценитель,Мастер,Хроникёр,Летописец,Хранитель,Архивариус,Эксперт,Виртуоз,Элита,Чемпион,Грандмастер,Сенсей,Легенда,Мифический,"+
"Герой аниме,Самурай,Рыцарь сигилов,Гроза демонов,Повелитель сигилов,Архонт,Полубог,Бог коллекции,Небесный страж,Серафим,Владыка небес,Хранитель миров,"+
"Звёздный странник,Звёздный архонт,Создатель миров,Властелин времени,Бессмертный,Вечный,Абсолют,Сигил Вечности").split(",");
var e=("1F331 270F 1F0CF 1F50D 1F9ED 1F4D8 1F48E 1F396 1F4DC 1F4DA 1F6E1 1F5DD 1F4A0 1F3A8 269C 1F3C6 1F52E 1F393 1F409 1F30C 2694 1F5E1 1F6E1 1F479 1F300 1F3DB 26A1 1F451 1FABD 1F54A 2601 1F30D 1F320 1F31F 1FA90 231B 1F525 267E 1F441 1F31E").split(" ");
return p.map(function(v,i){return [v,m[i],String.fromCodePoint(parseInt(e[i],16))+"\uFE0F",RZG[i>>2][2]]})})();
try{(function(){var T=K[0],f={};Object.keys(T).forEach(function(k){var v=T[k];if(typeof v==="number"&&f.n===undefined)f.n=k;else if(typeof v==="string"){if(v.charAt(0)==="#")f.c=k;else if(/[А-Яа-я]/.test(v))f.t=k;else f.i=k}});
if(f.n===undefined||f.t===undefined)return;var N=RX.map(function(r){var o=Array.isArray(T)?T.slice():Object.assign({},T);o[f.n]=r[0];o[f.t]=r[1];if(f.i!==undefined)o[f.i]=r[2];if(f.c!==undefined)o[f.c]=r[3];return o});K.splice.apply(K,[0,K.length].concat(N))})()}catch(e){}

var rzUid=0;
function rzFrame(g){
var id="rzg"+(++rzUid),c=RZG[g][2],G="url(#"+id+")";
function rep(list,shape){return list.map(function(a){return '<g transform="rotate('+a+' 50 50)">'+shape+"</g>"}).join("")}
function ring(n,o){var a=[];for(var i=0;i<n;i++)a.push(i*360/n+(o||0));return a}
function P(d,x){return '<path d="'+d+'" fill="'+G+'" '+(x||"")+"/>"}
function C(r,w,x){return '<circle cx="50" cy="50" r="'+r+'" fill="none" stroke="'+G+'" stroke-width="'+w+'" '+(x||"")+"/>"}
var stop=g===9?["#ff6fab","#ffd84a","#7dffb2","#5de4ff","#c79bff"]:["#fff",c,c,"#fff",c];
var s='<svg viewBox="0 0 100 100"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">'+stop.map(function(x,i){return '<stop offset="'+i*25+'%" stop-color="'+x+'"/>'}).join("")+"</linearGradient></defs>";
var d=[
function(){return C(37,3)+rep([112,138,164,196,222,248],P("M50 13Q42 9 44 2Q52 5 50 13Z")+P("M50 13Q58 11 59 5Q52 5 50 13Z"))+rep([0],P("M50 14Q44 8 50 2Q56 8 50 14Z"))},
function(){return C(37,4)+rep(ring(4),P("M50 2L57 13L50 22L43 13Z",'stroke="#fff" stroke-width=".8"'))+rep(ring(4,45),P("M50 8L54 13L50 18L46 13Z"))},
function(){return C(36,3)+C(46,1.2,'stroke-dasharray="9 3"')+rep(ring(12),'<path d="M48 6V11M48 7L52 9M52 6V11" stroke="'+G+'" stroke-width="1.2" fill="none"/>')},
function(){return C(37,4)+rep(ring(8),P("M50 1L55 14H45Z"))+rep(ring(8,22.5),P("M50 7L53 14H47Z"))},
function(){return C(37,4)+rep(ring(12),P("M44 15Q43 6 52 1Q49 7 55 9Q57 12 55 15Z"))},
function(){return rep([45,-45],P("M48 14L50 0L52 14Z")+P("M47 86H53V91H57V94H52V100H48V94H43V91H47Z"))+C(37,5)+C(42,1)},
function(){return rep(ring(16),P("M50 3L52 11H48Z"))+C(37,4)+C(41,1)+P("M37 15L35 2L43 8L50 0L57 8L65 2L63 15Z",'stroke="#7a5200" stroke-width=".8"')},
function(){var w=P("M17 62Q0 50 2 20Q8 32 16 34Q7 36 10 44Q14 45 18 45Q11 49 15 55Q19 55 22 54Z");return w+'<g transform="matrix(-1 0 0 1 100 0)">'+w+"</g>"+C(36,4)+P("M50 3L53 11L50 15L47 11Z")},
function(){return C(36,4)+[-24,24].map(function(a){return '<ellipse cx="50" cy="50" rx="48" ry="27" fill="none" stroke="'+G+'" stroke-width="1.4" transform="rotate('+a+' 50 50)"/>'}).join("")+rep([20,140,250],P("M50 2L52 8L58 10L52 12L50 18L48 12L42 10L48 8Z"))},
function(){return rep(ring(24),P("M50 4L51.5 12H48.5Z"))+rep(ring(8),P("M50 0L53 9L50 18L47 9Z",'stroke="#fff" stroke-width=".7"'))+C(37,5)+C(42,1.2,'stroke-dasharray="3 3"')}
];
return s+d[g]()+"</svg>"}

function rzIdx(n){var i=RX.length-1;while(i>0&&n<RX[i][0])i--;return i}
function rzPick(me){var v=localStorage.getItem("rzTitle2");return v!==null&&Number(v)<=me?Number(v):me}
function rzVars(r){return "--c:"+r[3]+";--s:"+r[3]+"3d"}
function rzNum(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g," ")}
function rzHex(i){return '<span class="rz-hex t'+Math.floor((i>>2)*.7)+'"><i>'+RX[i][2]+"</i></span>"}
function rzBuzz(){try{Telegram.WebApp.HapticFeedback.impactOccurred("light")}catch(e){}}

function rzCss(){if(document.getElementById("rz-css"))return;var s=document.createElement("style");s.id="rz-css";
var burst="polygon(50% 0,61% 13%,75% 7%,79% 22%,94% 25%,88% 39%,100% 50%,88% 61%,94% 75%,79% 78%,75% 93%,61% 87%,50% 100%,39% 87%,25% 93%,21% 78%,6% 75%,12% 61%,0 50%,12% 39%,6% 25%,21% 22%,25% 7%,39% 13%)";
var sh=["circle(48%)","polygon(30% 0,70% 0,100% 28%,100% 72%,70% 100%,30% 100%,0 72%,0 28%)","polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)","polygon(50% 0,100% 13%,95% 68%,50% 100%,5% 68%,0 13%)","polygon(50% 0,66% 14%,87% 13%,86% 34%,100% 50%,86% 66%,87% 87%,66% 86%,50% 100%,34% 86%,13% 87%,14% 66%,0 50%,14% 34%,13% 13%,34% 14%)",burst,burst];
s.textContent=`
.rz{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;background:#0e0f18;color:#fff;contain:strict;animation:rzin .22s ease-out}
.rz *,.pc-in *{box-sizing:border-box}
.rz button{font:inherit;color:inherit}
.rz-head{flex:none;display:flex;align-items:center;justify-content:space-between;padding:10px 14px 6px;font-size:18px;font-weight:900}
.rz-x{width:36px;height:36px;border:0;border-radius:50%;background:#ffffff14}
.rz-hero{flex:none;margin:0 10px 8px;padding:12px;border-radius:22px;background:radial-gradient(circle at 0 0,var(--s),transparent 75%),#191b2a;border:1px solid var(--s)}
.rz-top{display:flex;gap:12px;align-items:center}
.rz-hex{position:relative;isolation:isolate;flex:none;display:grid;place-items:center;width:46px;height:50px;font-size:21px;background:linear-gradient(155deg,#fff -10%,var(--c) 40%,var(--s))}
.rz-hex:before{content:'';position:absolute;z-index:-1;inset:3px;clip-path:inherit;background:radial-gradient(circle at 50% 22%,var(--s),#151725 80%)}
.rz-hex i{font-style:normal}
.rz-hero .rz-hex{width:72px;height:78px;font-size:34px}
.rz-t{font-size:21px;font-weight:900;color:var(--c);line-height:1.15}
.rz-k{font-size:10px;font-weight:800;letter-spacing:1.5px;opacity:.55}
.rz-sub{font-size:12px;opacity:.75}
.rz-bar{display:block;height:6px;margin:6px 0;border-radius:8px;background:#ffffff17;overflow:hidden}
.rz-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--c),#fff);transform-origin:left}
.rz-wear{width:100%;margin-top:8px;padding:10px;border:0;border-radius:13px;background:var(--c);font-size:14px;font-weight:900}
.rz .rz-wear{color:#141522}
.rz .rz-wear:disabled{background:#ffffff12;color:#ffffff80}
.rz-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:0 10px calc(24px + env(safe-area-inset-bottom))}
.rz-br{margin-bottom:10px;padding:10px 8px;border-radius:22px;background:linear-gradient(160deg,var(--s),#171927 45%);content-visibility:auto;contain-intrinsic-size:auto 214px}
.rz-bh{display:flex;align-items:center;gap:10px;width:100%;padding:0 2px 8px;border:0;background:none;text-align:left}
.rz-fr{flex:none;width:62px;height:62px}.rz-fr svg,.rz-big svg{display:block;width:100%;height:100%}
.rz-bi{flex:1;min-width:0}.rz-bi b{display:block;font-size:16px;color:var(--c)}.rz-bi small{font-size:11px;opacity:.65}
.rz-bh em{font-style:normal;font-size:22px;opacity:.5}
.rz-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.rz-m{position:relative;display:flex;flex-direction:column;align-items:center;min-height:118px;padding:9px 2px 6px;border:2px solid transparent;border-radius:16px;background:#ffffff09;transition:transform .1s}
.rz-m:active,.rz-bh:active{transform:scale(.95)}
.rz-m b{margin-top:5px;font-size:10.5px;line-height:1.15;color:var(--c);overflow-wrap:anywhere}
.rz-m small{margin-top:auto;padding-top:3px;font-size:10px;opacity:.65}
.rz-m.lock .rz-hex{opacity:.3}.rz-m.lock b{color:#fff;opacity:.5}
.rz-m.now{border-color:var(--s)}.rz-m.sel{background:var(--s);border-color:var(--c)}
.rz-m.worn:before{content:'НАДЕТ';position:absolute;top:2px;padding:1px 5px;border-radius:6px;background:#fff;color:#141522;font-size:8px;font-weight:900;z-index:1}
.rz-sheet{position:absolute;inset:0;z-index:2;display:flex;align-items:flex-end;background:#000b}
.rz-pane{width:100%;padding:20px 18px calc(22px + env(safe-area-inset-bottom));border-radius:28px 28px 0 0;text-align:center;background:radial-gradient(circle at 50% 20%,var(--s),transparent 65%),#171927;animation:rzup .25s ease-out}
.rz-big{position:relative;width:230px;height:230px;margin:0 auto 12px}
.rz-big svg{position:relative;z-index:1;animation:rzpop .4s cubic-bezier(.2,1.5,.4,1)}
.rz-ava{position:absolute;left:16%;top:16%;width:68%;height:68%;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#2b2e45;font-size:60px;font-weight:900}
.rz-ava img{width:100%;height:100%;object-fit:cover}
[data-pc]{display:block!important;padding:0!important;border:0!important;background:none!important;height:auto!important;min-height:0!important;box-shadow:none!important;overflow:visible!important;font-size:0!important;cursor:pointer}
[data-pc]>:not(.pc-in),[data-pc]:before,[data-pc]:after{display:none!important}
.pc-in{display:block;padding:14px;border-radius:24px;text-align:left;font-size:14px;color:#fff;background:radial-gradient(circle at 100% 0,var(--s),transparent 70%),#1a1c2b;border:1px solid var(--c)}
.pc-top{display:flex;align-items:center;gap:12px}.pc-top .rz-hex{width:62px;height:68px;font-size:29px}
.pc-name{flex:1;min-width:0}.pc-name small{display:block;font-size:10px;font-weight:800;letter-spacing:1.5px;opacity:.55}.pc-name b{display:block;font-size:20px;line-height:1.15;color:var(--c)}
.pc-num{text-align:right}.pc-num b{display:block;font-size:28px;line-height:1}.pc-num small{font-size:11px;opacity:.55}
.pc-bot{display:flex;justify-content:space-between;gap:8px;font-size:12px}.pc-bot span{opacity:.75}.pc-bot em{flex:none;font-style:normal;font-weight:800;color:var(--c)}
@keyframes rzin{from{opacity:0;transform:translateY(16px)}}
@keyframes rzup{from{transform:translateY(100%)}}
@keyframes rzpop{from{opacity:0;transform:scale(.6) rotate(-40deg)}}
@media(prefers-reduced-motion:reduce){.rz,.rz *{animation:none!important;transition:none!important}}
`+sh.map(function(p,i){return ".rz-hex.t"+i+"{clip-path:"+p+"}"}).join("");
document.head.appendChild(s)}

function ranks(n){
n=Number(n)||0;rzCss();
var old=document.getElementById("rz");if(old)old.rzClose();
var me=rzIdx(n),sel=me;
function bar(p){return '<span class="rz-bar"><i style="transform:scaleX('+Math.max(.02,Math.min(1,p))+')"></i></span>'}
var h='<div class="rz-head">Путь коллекционера<button class="rz-x">\u2715</button></div><div class="rz-hero"></div><div class="rz-list">';
RZG.forEach(function(g,k){
var a=k*4,got=Math.max(0,Math.min(4,me-a+1));
h+='<section class="rz-br" style="'+rzVars(RX[a])+'"><button class="rz-bh" data-g="'+k+'"><span class="rz-fr">'+rzFrame(k)+'</span><span class="rz-bi"><b>'+g[0]+"</b><small>Рамка «"+g[1]+"» · "+got+"/4</small>"+bar(got/4)+'</span><em>\u203A</em></button><div class="rz-grid">';
for(var i=a;i<a+4;i++)h+='<button class="rz-m '+(i<me?"done":i===me?"now":"lock")+'" data-i="'+i+'">'+rzHex(i)+"<b>"+RX[i][1]+"</b><small>"+rzNum(RX[i][0])+" карт<br>"+(i?"\uD83D\uDC8E "+rzNum(RX[i][0]):"старт")+"</small></button>";
h+="</div></section>"});
var o=document.createElement("div");o.id="rz";o.className="rz";o.innerHTML=h+"</div>";
var hero=o.querySelector(".rz-hero"),list=o.querySelector(".rz-list"),all=o.querySelectorAll(".rz-m");
function show(i){
sel=i;var r=RX[i],x=RX[i+1],w=rzPick(me),p=1,s;
if(i===me){if(x){p=(n-r[0])/(x[0]-r[0]);s=n+" карт · ещё "+(x[0]-n)+" до «"+x[1]+"»"}else s="Вся коллекция собрана!"}
else if(i<me)s="Получен за "+rzNum(r[0])+" карт";
else{p=n/r[0];s=n+" из "+rzNum(r[0])+" карт"}
hero.style.cssText=rzVars(r);
hero.innerHTML='<div class="rz-top">'+rzHex(i)+'<div style="flex:1;min-width:0"><div class="rz-k">ТИТУЛ '+(i+1)+" ИЗ "+RX.length+'</div><div class="rz-t">'+r[1]+"</div>"+bar(p)+'<div class="rz-sub">'+s+'</div></div></div><button class="rz-wear" '+(i>me||i===w?"disabled":"")+">"+(i>me?"Ещё не получен":i===w?"\u2713 Титул надет":"Надеть титул")+"</button>";
all.forEach(function(m){var j=Number(m.dataset.i);m.classList.toggle("sel",j===i);m.classList.toggle("worn",j===w)})}
function preview(k){
var user={};try{user=Telegram.WebApp.initDataUnsafe.user||{}}catch(e){}
var last=RX[k*4+3],v=document.createElement("div");v.className="rz-sheet";
v.innerHTML='<div class="rz-pane" style="'+rzVars(last)+'"><div class="rz-big"><div class="rz-ava"></div>'+rzFrame(k)+'</div><div class="rz-t">«'+RZG[k][1]+'»</div><div class="rz-sub">'+(me>=k*4+3?"Ветка пройдена \u2713":"За всю ветку «"+RZG[k][0]+"»: ещё "+rzNum(last[0]-n)+" карт")+'</div><button class="rz-wear" disabled>Надевание подключим вместе с наградами</button></div>';
var ava=v.querySelector(".rz-ava");
if(user.photo_url){var im=new Image();im.src=user.photo_url;ava.appendChild(im)}else ava.textContent=(user.first_name||"?").charAt(0);
v.onclick=function(e){e.stopPropagation();if(e.target===v)v.remove()};o.appendChild(v)}
var back=window.Telegram&&Telegram.WebApp&&Telegram.WebApp.BackButton;
function close(){o.remove();try{back.offClick(close)}catch(e){}}
o.rzClose=close;try{back.onClick(close)}catch(e){}
o.onclick=function(e){
e.stopPropagation();var q=e.target.closest("button");if(!q)return;
if(q.className==="rz-x"){close();return}
rzBuzz();
if(q.dataset.g!==undefined)preview(Number(q.dataset.g));
else if(q.dataset.i!==undefined)show(Number(q.dataset.i));
else if(q.className==="rz-wear"){if(sel===me)localStorage.removeItem("rzTitle2");else localStorage.setItem("rzTitle2",sel);show(sel);document.querySelectorAll("[data-pc]").forEach(function(c){if(c.rzPaint)c.rzPaint()})}};
document.body.appendChild(o);show(me);
var cur=list.querySelector(".now").closest(".rz-br");
list.scrollTop=cur.getBoundingClientRect().top-list.getBoundingClientRect().top
}

try{(function(){
function paint(c){
var s="";c.childNodes.forEach(function(x){if(!(x.classList&&x.classList.contains("pc-in")))s+=x.textContent});
var m=s.match(/(\d+)\s*из\s*(\d+)\s*карт/);if(!m)return;
var key=m[1]+"/"+m[2]+"/"+(localStorage.getItem("rzTitle2")||""),box=c.querySelector(":scope>.pc-in");
if(box&&c.getAttribute("data-pc")===key)return;
rzCss();if(!box){box=document.createElement("div");box.className="pc-in";c.appendChild(box)}
var n=Number(m[1]),i=rzIdx(n),d=rzPick(i),x=RX[i+1],p=x?(n-RX[i][0])/(x[0]-RX[i][0]):1;
c.setAttribute("data-pc",key);c.rzPaint=function(){paint(c)};box.style.cssText=rzVars(RX[d]);
box.innerHTML='<div class="pc-top">'+rzHex(d)+'<div class="pc-name"><small>РАНГ '+(i+1)+" ИЗ "+RX.length+"</small><b>"+RX[d][1]+'</b></div><div class="pc-num"><b>'+n+"</b><small>из "+m[2]+' карт</small></div></div><span class="rz-bar"><i style="transform:scaleX('+Math.max(.02,Math.min(1,p))+')"></i></span><div class="pc-bot"><span>'+(x?"Ещё "+(x[0]-n)+" до "+x[2]+" "+x[1]:"Вся коллекция собрана!")+"</span><em>Все титулы \u203A</em></div>";
c.onclick=function(e){e.stopPropagation();rzBuzz();ranks(n)}}
function find(el){
if(el.textContent.indexOf("Все ранги")<0)return;
var w=document.createTreeWalker(el,4),t;
while((t=w.nextNode())){if(t.nodeValue.indexOf("Все ранги")<0)continue;
for(var p=t.parentElement;p&&p!==document.body&&p.textContent.length<200;p=p.parentElement)if(/\d\s*из\s*\d+\s*карт/.test(p.textContent)){paint(p);break}}}
new MutationObserver(function(l){l.forEach(function(m){
var e=m.target.nodeType===1?m.target:m.target.parentElement;if(!e||e.closest(".pc-in,.rz"))return;
var c=e.closest("[data-pc]");if(c){paint(c);return}
m.addedNodes.forEach(function(a){find(a.nodeType===1?a:e)})})}).observe(document.body,{childList:true,subtree:true});
find(document.body)
})()}catch(e){}
/*RZS*/
(function(){var s=document.createElement("style");s.textContent=[
"html body [data-pc] .pc-in{padding:16px!important;border-radius:24px!important;border:1px solid var(--c)!important;background:radial-gradient(circle at 100% 0,var(--s),transparent 65%),linear-gradient(160deg,var(--s),#1a1c2b 55%)!important;box-shadow:inset 0 1px 0 #ffffff1f!important}",
"html body [data-pc] .pc-name{text-align:left!important}",
"html body [data-pc] .rz-bar{height:9px;margin:12px 0 8px}",
"html body [data-pc] .pc-bot{align-items:center}",
"html body [data-pc] .pc-bot em{padding:6px 11px;border-radius:20px;background:var(--c);color:#141522}",
"html body .rz{background:linear-gradient(180deg,#181a2b,#0d0e16 45%)}",
"html body .rz .rz-hero{padding:14px;border-color:var(--c);border-radius:26px;box-shadow:inset 0 1px 0 #ffffff1f}",
"html body .rz .rz-t{font-size:24px}",
"html body .rz .rz-wear:disabled{width:auto;display:block;margin:8px auto 0;padding:6px 14px;font-size:12px;border-radius:20px}",
"html body .rz .rz-br{padding:12px 10px;margin-bottom:12px;border-radius:24px;border:1px solid #ffffff10;contain-intrinsic-size:auto 236px}",
"html body .rz .rz-br:has(.now){border-color:var(--c)}",
"html body .rz .rz-bh{gap:12px;padding-bottom:10px}",
"html body .rz .rz-fr{width:70px;height:70px;padding:3px;border-radius:50%;background:radial-gradient(circle,var(--s),transparent 72%)}",
"html body .rz .rz-bh em{flex:none;align-self:flex-start;font-size:0;opacity:1}",
"html body .rz .rz-bh em:after{content:'Примерить';font-size:11px;font-weight:800;padding:6px 10px;border-radius:20px;background:#ffffff14;color:var(--c)}",
"html body .rz .rz-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}",
"html body .rz .rz-m{display:grid;grid-template-columns:46px minmax(0,1fr);grid-template-rows:auto auto;align-content:center;column-gap:9px;min-height:74px;padding:9px 8px;text-align:left;border-radius:18px;background:#0f1019a6}",
"html body .rz .rz-m .rz-hex{grid-row:1/3;align-self:center}",
"html body .rz .rz-m b{margin:0;align-self:end;font-size:13px}",
"html body .rz .rz-m small{margin:0;padding-top:3px;font-size:11px;line-height:1.35}",
"html body .rz .rz-m.sel{background:var(--s);border-color:var(--c)}",
"html body .rz .rz-m.worn:before{top:-1px;right:8px}"
].join("");document.head.appendChild(s)})();
/*RZW*/
try{(function(){
function count(){var v=Number(localStorage.getItem("rzN"))||0;if(v)return v;
try{var best=0;Object.keys(state).forEach(function(key){var o=state[key];if(!o||typeof o!=="object"||Array.isArray(o))return;var c=0;Object.keys(o).forEach(function(id){if(o[id]&&CARD_BY_ID[id])c++});if(c>best)best=c});return best}catch(e){return 0}}
function kick(){var x=document.createElement("i");document.body.appendChild(x);x.remove()}
function label(b,k){b.textContent=localStorage.getItem("rzFrame")===String(k)?"\u2713 Надета":"Надеть"}
function wear(k){if(localStorage.getItem("rzFrame")===String(k))localStorage.removeItem("rzFrame");else localStorage.setItem("rzFrame",k);rzBuzz();kick()}
document.addEventListener("click",function(e){
var h=e.target.closest&&e.target.closest(".rz-bh");if(!h)return;var k=Number(h.dataset.g);
setTimeout(function(){var b=document.querySelector("#rz .rz-sheet .rz-wear");if(!b||count()<RX[k*4+3][0])return;
b.disabled=false;label(b,k);b.onclick=function(){wear(k);label(b,k)}},0)},true);

function show(n,from){
var me=rzIdx(n),sum=0,num=0,fr=[];
for(var i=from+1;i<=me;i++)if(RX[i][0]){sum+=RX[i][0];num++}
if(!num)return;
for(var k=0;k<RZG.length;k++)if(k*4+3>from&&k*4+3<=me)fr.push(k);
rzCss();
var css=document.createElement("style");css.textContent=[
".rzw{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:#05060de8;color:#fff;animation:rzwf .25s ease-out}",
".rzw *{box-sizing:border-box}",
".rzw-box{position:relative;overflow:hidden;width:100%;max-width:360px;max-height:100%;overflow-y:auto;padding:26px 18px 18px;border-radius:30px;text-align:center;border:1px solid var(--c);background:radial-gradient(circle at 50% 0,var(--s),transparent 60%),#161827;animation:rzwin .45s cubic-bezier(.2,1.4,.4,1)}",
".rzw-em{position:relative;width:150px;height:130px;margin:0 auto;display:grid;place-items:center}",
".rzw-em:before{content:'';position:absolute;left:-35px;top:-45px;width:220px;height:220px;border-radius:50%;background:repeating-conic-gradient(var(--c) 0 8deg,transparent 8deg 30deg);opacity:.22;-webkit-mask:radial-gradient(#000 15%,transparent 68%);mask:radial-gradient(#000 15%,transparent 68%);animation:rzws 18s linear infinite}",
".rzw .rz-hex{width:96px;height:104px;font-size:46px;animation:rzwpop .6s .15s both cubic-bezier(.2,1.7,.4,1)}",
".rzw h2{margin:10px 0 2px;font-size:23px}.rzw p{margin:0;font-size:13px;opacity:.7}",
".rzw-sum{margin:16px 0 4px;font-size:44px;font-weight:900;line-height:1;color:var(--c)}",
".rzw-fr{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:16px}",
".rzw-f{width:100px;padding:10px 6px;border-radius:18px;background:#ffffff0d;animation:rzwup .4s both}",
".rzw-f span{display:block;width:70px;height:70px;margin:0 auto}.rzw-f svg{display:block;width:100%;height:100%}",
".rzw-f b{display:block;min-height:30px;margin:6px 0;font-size:12px;line-height:15px}",
".rzw button{border:0;font:inherit;font-weight:900;color:#141522;transition:transform .1s}",
".rzw button:active{transform:scale(.95)}",
".rzw-f button{width:100%;padding:6px 0;border-radius:10px;font-size:11px;background:#fff}",
".rzw-ok{width:100%;margin-top:18px;padding:14px;border-radius:16px;font-size:16px;background:var(--c)}",
".rzw-dot{position:absolute;left:50%;top:90px;width:8px;height:8px;border-radius:50%;background:var(--c);pointer-events:none;animation:rzwfly 1s .2s both ease-out}",
"@keyframes rzwf{from{opacity:0}}@keyframes rzwin{from{opacity:0;transform:translateY(40px) scale(.85)}}",
"@keyframes rzwpop{from{opacity:0;transform:scale(.3) rotate(-30deg)}}@keyframes rzwup{from{opacity:0;transform:translateY(18px)}}",
"@keyframes rzws{to{transform:rotate(360deg)}}@keyframes rzwfly{from{opacity:1}to{opacity:0;transform:translate(var(--x),var(--y)) scale(.3)}}",
"@media(prefers-reduced-motion:reduce){.rzw,.rzw *{animation:none!important}.rzw-dot{display:none}}"
].join("");document.head.appendChild(css);
var o=document.createElement("div");o.className="rzw";
var h='<div class="rzw-box" style="'+rzVars(RX[me])+'"><div class="rzw-em">'+rzHex(me)+"</div><h2>"+RX[me][1]+"</h2><p>Пройдено рангов: "+num+'</p><div class="rzw-sum">\uD83D\uDC8E <b>0</b></div><p>Кристаллы накоплены и ждут начисления</p><div class="rzw-fr">';
fr.forEach(function(k,j){h+='<div class="rzw-f" style="animation-delay:'+(.35+j*.1)+'s"><span>'+rzFrame(k)+"</span><b>"+RZG[k][1]+'</b><button data-k="'+k+'"></button></div>'});
o.innerHTML=h+'</div><button class="rzw-ok">Отлично!</button></div>';
var box=o.firstChild;
for(var d=0;d<16;d++){var p=document.createElement("i"),a=d*Math.PI/8;p.className="rzw-dot";p.style.setProperty("--x",Math.cos(a)*150+"px");p.style.setProperty("--y",Math.sin(a)*120+"px");p.onanimationend=function(){this.remove()};box.appendChild(p)}
o.querySelectorAll("[data-k]").forEach(function(b){label(b,b.dataset.k)});
o.onclick=function(e){e.stopPropagation();var b=e.target.closest("button");if(!b)return;
if(b.className==="rzw-ok"){localStorage.setItem("rzSeen",me);rzBuzz();o.remove();return}
wear(b.dataset.k);o.querySelectorAll("[data-k]").forEach(function(x){label(x,x.dataset.k)})};
document.body.appendChild(o);
var out=o.querySelector(".rzw-sum b"),t0=0;
function step(ts){if(!t0)t0=ts;var q=Math.min(1,(ts-t0)/1100);out.textContent=rzNum(Math.round(sum*(1-Math.pow(1-q,3))));if(q<1)requestAnimationFrame(step)}
requestAnimationFrame(step)}

var tries=0;
function start(){var n=count();
if(!n){if(++tries<30)setTimeout(start,1000);return}
var s=localStorage.getItem("rzSeen");show(n,s===null?-1:Number(s))}
if(document.readyState==="complete")setTimeout(start,1500);else addEventListener("load",function(){setTimeout(start,1500)})
})()}catch(e){}
/*RZX*//*RZX4*/
try{(function(){
var base=rzFrame,hex=rzHex,cache={},icons={},K='#2b2236';
var C=[['#d3e2bd','#7f9a6a','#3f5139'],['#c2dae9','#6489ab','#2d435f'],['#ddcfb0','#9c8663','#51432f'],['#d6c6e8','#8b70ad','#46345f'],['#e3b294','#9c4a3d','#4f1f1f'],['#dfe3ea','#848d9f','#3b4150'],['#eadba9','#ab8d52','#584322'],['#e8eef6','#9db3ca','#4b6080'],['#c2bee6','#6b659f','#2b2750'],['#eadcde','#a2606f','#452633']];
function S(d,f,w,x){return '<path d="'+d+'" fill="'+f+'" stroke="'+K+'" stroke-width="'+(w==null?.6:w)+'" stroke-linejoin="round" '+(x||'')+'/>'}
function L(d,col,w,x){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" '+(x||'')+'/>'}
function O(r,w,col,x){return '<circle cx="50" cy="50" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" '+(x||'')+'/>'}
function D(x,y,r,f,w){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(w?' stroke="'+K+'" stroke-width="'+w+'"':'')+'/>'}
function T(x,y,a,s,h){return '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+h+'</g>'}
function P(a,r){var t=a*Math.PI/180;return [+(50+r*Math.sin(t)).toFixed(2),+(50-r*Math.cos(t)).toFixed(2)]}
function M(h){return h+'<g transform="translate(100 0) scale(-1 1)">'+h+'</g>'}
function flower(x,y,s,a,f,f2){var h='',i;for(i=0;i<5;i++)h+='<g transform="rotate('+i*72+')">'+S('M0 0C-6-3-7.500-10-2.500-11.500L0-9L2.500-11.500C7.500-10 6-3 0 0Z',f,.8)+'<path d="M0-1C-2-4-2-6-1-7.500L0-5.500L1-7.500C2-6 2-4 0-1Z" fill="'+f2+'"/></g>';for(i=0;i<5;i++)h+=L('M0 0L0-4.500',K,.35,'transform="rotate('+(i*72+36)+')"')+D(0,-4.800,.7,'#e8c477').replace('cy="-4.800"','cy="-4.800" transform="rotate('+(i*72+36)+')"');return T(x,y,a,s,h+D(0,0,1.600,'#e8c477',.5))}
function leaf(x,y,a,s,c){return T(x,y,a,s,S('M0 0C6-3 6-11 0-16C-6-11-6-3 0 0Z',c[1])+'<path d="M0 0C6-3 6-11 0-16Z" fill="'+c[2]+'" opacity=".65"/>'+L('M0-1V-13M0-6L-3-9M0-9L3-12',c[0],.6))}
function star(x,y,s,f){return T(x,y,0,s,S('M0-7L1.800-1.800L7 0L1.800 1.800L0 7L-1.800 1.800L-7 0L-1.800-1.800Z',f,.7))}
/*RZX5*/
function ring(c){return O(39,4,K)+O(39,2.600,c[1])+O(39.600,.8,c[0],'stroke-dasharray="70 175.400" stroke-linecap="round" transform="rotate(185 50 50)"')+O(36.800,.5,c[0],'opacity=".7"')}
function A(a,r,s,h,rot){var p=P(a,r);return T(p[0],p[1],rot==null?a:rot,s,h)}
function motif(g,c){
var o='',w='#f6f1ec';
if(g===0){
[[198,-55],[212,50],[262,-50],[278,45],[62,55],[25,-50]].forEach(function(q){var p=P(q[0],40);o+=leaf(p[0],p[1],q[0]+q[1],.46,c)});
[[228,.72,10],[247,.46,40],[44,.58,20]].forEach(function(q){var p=P(q[0],40);o+=flower(p[0],p[1],q[1],q[2],'#f0c9d3','#cc7d93')});
}
if(g===1){
var sh=S('M-2.600 1L0-10L2.600 1L0 4Z',c[0])+'<path d="M0-10L2.600 1L0 4Z" fill="'+c[1]+'"/>';
[[205,.6],[220,.95],[235,.7],[42,.85],[56,.55]].forEach(function(q){o+=A(q[0],40,q[1],sh)});
o+=star(13,17,.6,w)+star(88,84,.45,w);
}
if(g===2){
o+=O(39,2.600,c[0],'stroke-dasharray="2.400 2.500"');
var tag=S('M-4 0H4L5 17L0 15L-5 17Z','#ece3cb',.6)+L('M-2 4H2M0 4V12M-2 8L2 10','#98403c',.9);
o+=A(145,39,.75,tag,10)+A(215,39,.75,tag,-10)+A(180,39,1,S('M-3 0C-3-5 3-5 3 0L4 4H-4Z','#c3a466',.6)+D(0,5,1.100,'#c3a466',.4),0);
}
if(g===3){
function hang(x,y,n){var h='',j,s;for(j=0;j<n;j++){s=1-j/(n+2);[[-2,0],[2,1],[0,2.600]].forEach(function(q){h+='<ellipse cx="'+(x+q[0]*s)+'" cy="'+(y+j*4.200+q[1])+'" rx="'+2.200*s+'" ry="'+2.600*s+'" fill="'+((j+q[0])%2?c[0]:c[1])+'" stroke="'+K+'" stroke-width=".35"/>'})}return h}
o+=L('M10 32C16 14 34 7 54 11','#7a5d4e',1.600)+leaf(30,13,-40,.45,C[0])+leaf(46,10,45,.4,C[0])+hang(12,31,6)+hang(21,20,4);
var wg=S('M0 0C3-10 13-11 12-3C11 1 6 2 0 0Z',c[0],.6)+S('M0 1C7 1 10 5 7 8C4 10 1 6 0 1Z',c[1],.6);
o+=T(82,80,-18,.7,wg+'<g transform="scale(-1 1)">'+wg+'</g>'+L('M0-4V8M0-4L-3-9M0-4L3-9',K,.9));
}
if(g===4){
var body='M'+P(140,40)+'A40 40 0 1 1 '+P(48,40);
o+=L(body,K,7)+L(body,c[1],5.600)+L(body,c[0],1,'stroke-dasharray="1.400 3" opacity=".7"');
[165,195,225,255,285,315,345,15].forEach(function(a){o+=A(a,42.600,.8,S('M-2.600 1Q0-2 1.500-5Q2-2 3 1Z',c[2],.4))});
var fire=S('M0 5C-5 3-5-3-1-7C-1-3 1-4 1-9C6-4 6 3 0 5Z','#d8855a',.5)+'<path d="M0 4C-2 2-1-1 1-3C3 0 3 3 0 4Z" fill="#f0c98a"/>';
o+=A(137,40,.95,fire,30);
var horn=S('M0-5C-3-11-8-13-13-11C-8-10-7-7-5-3Z','#e2d0ac',.6);
o+=A(50,40,.82,horn+S('M-7-6C1-9 7-7 10-4L17-2L15 2L7 1L13 4L9 7C3 8-3 7-8 4Z',c[1],.8)+S('M1-4Q5-6 8-3Q4-1 1-4Z','#f3da88',.4)+L('M4.500-4.800V-2.400',K,.8)+L('M14-1C21-2 21 6 15 8M12 2C15 7 10 12 4 11',c[0],.7),52);
}
if(g===5){
var kat=S('M-14-2C16-3 42-6 60-13C50-3 24 3-14 2Z','#dbe0e9',.6)+L('M-10-.5C12-1 34-3 50-8',w,.6)+S('M-32-2.600H-18V2.600H-32Q-35 0-32-2.600Z','#453751',.6)+L('M-30-2L-27 2M-25-2L-22 2',c[0],.6)+S('M-18-5H-14.500V5H-18Z','#c3a466',.5);
var k=T(50,88,-24,.6,kat);
o+=k+'<g transform="translate(100 0) scale(-1 1)">'+k+'</g>';
[[318,.6,15],[336,.4,-10]].forEach(function(q){var p=P(q[0],40);o+=flower(p[0],p[1],q[1],q[2],'#e6bcc2','#aa6876')});
o+=D(50,88,2.600,'#a5493d',.7);
}
if(g===6){
o+='<ellipse cx="50" cy="6" rx="18" ry="4.600" fill="none" stroke="'+K+'" stroke-width="3"/><ellipse cx="50" cy="6" rx="18" ry="4.600" fill="none" stroke="'+c[0]+'" stroke-width="1.700"/>';
[90,120,150,180,210,240,270].forEach(function(a){var p=P(a,39);o+=D(p[0],p[1],a===180?3.400:2.200,a===180?'#a5493d':c[0],.6)});
var fe=S('M0 0C6-5 18-6 27 1C18 6 7 5 0 0Z','#efeadc',.6)+L('M2 0Q13-1 24 1',c[2],.5);
o+=M(A(212,40,.65,fe,162)+A(227,40,.55,fe,190));
}
if(g===7){
var f=S('M0-2.500C10-7 26-7 36 0C30 2 30 4 24 3.500C15 6 6 5 0 2.500Z',c[0],.9)+L('M3 0Q17-1.500 30 0',c[2],.7);
var h='';[[228,.36],[208,.46],[189,.52],[170,.46],[152,.36]].forEach(function(q){h+=T(13,54,q[0],q[1],f)});
o+=M(h)+A(0,40,.8,S('M-7 2L-4-4L0 0L4-4L7 2L0 7Z','#c3a466',.6)+D(0,1.500,2,'#9cc3dc',.4),0);
}
if(g===8){
o+=S('M24 14A44 44 0 0 0 76 86A46 46 0 0 1 24 14Z','#e4ddc0',.7)+D(12,62,1.600,'#beb598')+D(23,77,1.200,'#beb598');
o+=L('M58 8L76 14L90 30L94 50',c[0],.5,'stroke-dasharray="1.500 2.500"');
[[58,8,.8],[76,14,.45],[90,30,.65],[94,50,.4],[82,84,.45]].forEach(function(q){o+=star(q[0],q[1],q[2],w)});
}
if(g===9){
var orb=S('M0 7C-7 6-7-2-3-6C-3-3 0-4 0-11C4-6 8-3 6 3C5 6 3 7 0 7Z','#9cc0d4',.6)+'<path d="M0 5C-3 4-3 0-1-2C0 0 2-1 2-4C4 0 4 4 0 5Z" fill="#eef7f9"/>';
o+=A(255,42,.65,orb,-8)+A(105,42,.65,orb,8);
var mask=S('M-16-18L-6-10Q0-12 6-10L16-18L15-2C16 8 6 13 0 18C-6 13-16 8-15-2Z','#f1ece5',1.300)+S('M-13.500-14L-8-9L-13-5Z','#a54750',0)+S('M13.500-14L8-9L13-5Z','#a54750',0)+L('M-11 0Q-7-2-3 3M11 0Q7-2 3 3',K,1.900)+L('M-13 6L-7 7M13 6L7 7','#a54750',1.300)+S('M0-9Q3-5 0-1Q-3-5 0-9Z','#a54750',0)+S('M-2 11H2L0 13.500Z',K,0);
o+=A(318,41,.6,mask,-24);
o+=A(180,39,.6,S('M-9 0C-9-8 0-6 0 0C0-6 9-8 9 0C9 8 0 6 0 0C0 6-9 8-9 0Z','#a54750',1)+L('M-2 3C-5 10-3 14-6 19M2 3C5 10 3 14 6 19','#a54750',2),0);
var p=P(46,40);o+=flower(p[0],p[1],.55,-15,'#d59ba4','#8a3f4e');
}
return o;
}
function art(g){
var c=C[g];
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 112 112" width="448" height="448" shape-rendering="geometricPrecision">'+ring(c)+motif(g,c)+'</svg>');
}
rzFrame=function(g){
var s=base.apply(this,arguments),m=String(s).match(/<svg[^>]*>/);
if(!m||!C[g])return s;
var head=/class="/.test(m[0])?m[0].replace('class="','class="rzx '):m[0].replace('<svg','<svg class="rzx"');
return head+'<image href="'+(cache[g]||(cache[g]=art(g)))+'" x="-6" y="-6" width="112" height="112"/></svg>';
};
var SY=['M50 66V44M50 50C36 52 30 42 30 32C43 30 50 38 50 50M50 44C50 30 58 24 72 24C72 37 64 45 50 44',
'M50 22L70 38L50 68L30 38ZM30 38H70M41 38L50 68L59 38L50 22Z',
'M34 26H66V62H34ZM29 26H71M29 62H71M42 36H58M50 36V54M42 45L58 52',
'M28 62L25 30L39 43L50 22L61 43L75 30L72 62Z',
'M50 20C68 36 72 50 62 62C54 72 38 70 33 58C29 48 36 42 39 36C41 46 46 46 48 44C44 34 46 28 50 20Z',
'M28 22L40 24L68 54L62 60L32 34ZM72 22L60 24L32 54L38 60L68 34ZM60 62L72 50M40 62L28 50',
'M50 31A14 14 0 1 0 50 59A14 14 0 1 0 50 31M50 18V25M50 65V72M23 45H30M70 45H77M31 26L36 31M64 59L69 64M69 26L64 31M36 59L31 64',
'M28 62C30 34 46 24 76 22C70 30 72 34 64 36C68 42 60 46 54 46C56 52 48 56 42 55C40 62 34 64 28 62Z',
'M58 21A25 25 0 1 0 73 57A20 20 0 0 1 58 21ZM68 30L71 37L78 40L71 43L68 50L65 43L58 40L65 37Z',
'M50 18L58 36L77 38L63 51L68 70L50 60L32 70L37 51L23 38L42 36Z'];
function icon(i){
var g=Math.floor(i/4),t=i%4,c=C[g],o='',j;
if(!c)return '';
var lv='M0 0C5-3 5-9 0-13C-5-9-5-3 0 0Z',side='';
if(t>=2)for(j=0;j<4;j++)side+=T(10+j*1.500,36+j*13,-55+j*8,t>2?1.150:.8,S(lv,c[1],1.400));
if(t>=1)side+=T(20,80,-70,.85,S(lv,c[2],1.400));
o+=M(side);
o+=S('M50 6L82 19V52C82 70 68 82 50 92C32 82 18 70 18 52V19Z',c[0],3)+'<path d="M50 6L82 19V52C82 70 68 82 50 92Z" fill="'+c[1]+'"/>'+S('M50 13L75 23V51C75 66 64 76 50 84C36 76 25 66 25 51V23Z',c[2],1.600)+'<path d="M50 13L75 23V36C58 40 40 46 25 56V23Z" fill="#fff" opacity=".1"/>';
o+=T(50,45,0,.78,'<g transform="translate(-50 -45)">'+L(SY[g],K,9,'stroke-linejoin="round"')+L(SY[g],c[0],4,'stroke-linejoin="round"')+'</g>');
for(j=0;j<=t;j++)o+=T(50+(j-t/2)*11,73,0,.62,S('M0-8L6 0L0 8L-6 0Z','#eadba9',1.800));
if(t===3)o+=S('M34 12L31-4L42 4L50-8L58 4L69-4L66 12Z','#ab8d52',2.400)+D(50,4,3,'#9c4a3d',1.200);
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -10 108 108" width="192" height="192">'+o+'</svg>');
}
rzHex=function(i){
var s=hex.apply(this,arguments),u=icons[i]||(icons[i]=icon(i));
if(!u||typeof s!=='string')return s;
return '<span class="rzi" style="background-image:url(&quot;'+u+'&quot;)">'+s+'</span>';
};
var st=document.createElement('style');
st.textContent='.rzx{scale:.84;overflow:visible;pointer-events:none}.rzx .rzd{animation:rzdrift 3.900s ease-in-out infinite}@keyframes rzdrift{0%{opacity:0;translate:0 -6px;rotate:0deg}40%{opacity:.9}100%{opacity:0;translate:-5px 12px;rotate:140deg}}'
+'.rzi{display:inline-block;flex:none;background:center/contain no-repeat}.rzi>*{visibility:hidden}'
+'#rz .rz-br{content-visibility:auto;contain-intrinsic-size:auto 300px;border-radius:22px;box-shadow:0 6px 16px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.08)}#rz .rz-br .rzd{animation:none;opacity:0}#rz .rz-bh,#rz button{transition:transform .16s cubic-bezier(.2,.9,.3,1)}#rz .rz-bh:active,#rz button:active{transform:scale(.97)}#rz .rz-sheet{animation:rzsheet .32s cubic-bezier(.2,1,.3,1)}@keyframes rzsheet{from{opacity:0;translate:0 60px}}'
+'@media (prefers-reduced-motion:reduce){.rzx .rzd{animation:none;opacity:0}}';
document.head.appendChild(st);
})()}catch(e){console.error(e)}
/*RZC*/
try{(function(){
var U='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service',busy=0,last=null;
localStorage.setItem('rzSeen','999');
var st=document.createElement('style');
st.textContent='#rzg{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(5,7,14,.82);animation:rzgf .25s}#rzg .c{position:relative;overflow:hidden;width:min(300px,84vw);padding:26px 20px 20px;border-radius:24px;text-align:center;color:#fff;background:#141a2b;border:1.500px solid #62b8ff;animation:rzgp .45s cubic-bezier(.2,1.4,.4,1)}#rzg .r{position:absolute;left:50%;top:66px;width:420px;height:420px;margin:-210px;border-radius:50%;background:repeating-conic-gradient(rgba(98,184,255,.13) 0 10deg,transparent 10deg 30deg);animation:rzgs 14s linear infinite}#rzg .c>*:not(.r){position:relative}#rzg .g{font-size:54px;animation:rzgb 1.800s ease-in-out infinite}#rzg .n{font-size:40px;font-weight:900;color:#9fd8ff}#rzg .s{opacity:.7;font-size:13px;margin:4px 0}#rzg button{width:100%;margin-top:14px;padding:13px;border:0;border-radius:14px;font-weight:800;font-size:15px;color:#fff;background:linear-gradient(90deg,#3b82f6,#8b5cf6)}@keyframes rzgf{from{opacity:0}}@keyframes rzgp{from{transform:scale(.7);opacity:0}}@keyframes rzgs{to{transform:rotate(360deg)}}@keyframes rzgb{50%{transform:translateY(-7px)}}';
document.head.appendChild(st);
function show(d){
var o=document.getElementById('rzg');if(o)o.remove();
o=document.createElement('div');o.id='rzg';
o.innerHTML='<div class="c"><div class="r"></div><div class="g">💎</div><div class="n">+0</div><div>кристаллов зачислено</div><div class="s">Наград за ранги: '+Number(d.ranks)+'</div><div class="s">Баланс: '+Number(d.gems)+'</div><button>Отлично</button></div>';
document.body.appendChild(o);
o.querySelector('button').onclick=function(){o.remove()};
var el=o.querySelector('.n'),t0=performance.now();
(function step(t){var k=Math.max(0,Math.min(1,(t-t0)/900));el.textContent='+'+Math.round(d.added*(1-Math.pow(1-k,3)));if(k<1&&o.isConnected)requestAnimationFrame(step)})(t0);
}
function claim(){
var tg=window.Telegram&&Telegram.WebApp;if(busy||!tg||!tg.initData||document.hidden)return;
busy=1;last=localStorage.getItem('rzN');
fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData,op:'rank_claim'})}).then(function(r){return r.json()}).then(function(d){busy=0;if(d&&d.ok&&d.added>0){show(d);if(typeof sync==='function')sync()}}).catch(function(){busy=0});
}
setTimeout(claim,2500);
setInterval(function(){var R=function(X){return [15,30,45,65,85,105,125,155,185,215,245,290,335,380,425,485,545,605,665,750,835,920,1005,1130,1255,1380,1505,1680,1855,2030,2205,2450,2695,2940,3185,3500,4000,4500,5000].filter(function(t){return t<=+X}).length};if(R(localStorage.getItem('rzN'))!==R(last))claim()},5000);

})()}catch(e){console.error(e)}
/*RZSW*/
try{(function(){
var q=0;
function swap(){
q=0;
var card=document.querySelector('[data-pc]');
for(var n=card;n&&n!==document.body;n=n.parentElement){
var p=n.previousElementSibling,t=p?p.textContent:'';
if(p&&t.length<200&&/наград|серия\s*\d/i.test(t)){
if(n.rzSw!==p){n.rzSw=p;n.parentNode.insertBefore(n,p);n.style.marginBottom='10px'}
return;
}
}
}
new MutationObserver(function(){if(!q)q=requestAnimationFrame(swap)}).observe(document.body,{childList:true,subtree:true});
swap();
})()}catch(e){console.error(e)}
/*DLY*//*DLY2*/
;(function(){
if(window.__dx)return;window.__dx=1;
var api={u:'https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service',h:{'Content-Type':'application/json'}};
var of=window.fetch;
window.fetch=function(u,o){if(typeof u==='string'&&u.indexOf('/clever-service')>-1&&o&&o.headers)api={u:u,h:o.headers};return of.apply(this,arguments)};
function call(op){return of(api.u,{method:'POST',headers:api.h,body:JSON.stringify({initData:((window.Telegram||{}).WebApp||{}).initData,op:op,value:null})}).then(function(r){return r.json()}).then(function(j){j=j.data||j.result||j;if(!j||!j.day)throw 0;return j})}

var css=document.createElement('style');
css.textContent=[
'#dlc{display:none!important}',
'#dx{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;margin:10px 0;padding:14px;border-radius:22px;border:1px solid #6b5bd255;background:radial-gradient(120% 140% at 0 0,#3b2a6e,transparent 60%),linear-gradient(135deg,#1c2140,#141829);color:#fff;text-align:left;font-family:inherit;transition:transform .15s}',
'#dx:active{transform:scale(.97)}',
'#dx.go{border-color:#ffcf6a99}',
'#dx.go:after{content:"";position:absolute;top:0;bottom:0;width:60px;left:-90px;background:linear-gradient(90deg,transparent,#ffffff30,transparent);animation:dxs 3s ease-in-out infinite}', '@keyframes dxs{0%{transform:translateX(0) skewX(-18deg)}60%,100%{transform:translateX(600px) skewX(-18deg)}}',
'.dx-ic{width:54px;height:54px;flex:none;border-radius:18px;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#ffffff1c,#ffffff06);border:1px solid #ffffff22}',
'.dx-t{flex:1;min-width:0}.dx-t b{display:block;font-size:16px}.dx-t small{display:block;opacity:.65;font-size:12px;margin-top:2px}',
'.dx-bar{display:flex;gap:3px;margin-top:8px}.dx-bar i{flex:1;height:5px;border-radius:3px;background:#ffffff1a}.dx-bar i.on{background:linear-gradient(90deg,#8fd0ff,#b79bff)}',
'.dx-pill{flex:none;padding:8px 12px;border-radius:99px;font-size:12px;font-weight:800;background:#ffffff14}.go .dx-pill{background:linear-gradient(135deg,#ffe29a,#ffab4c);color:#3a2100}',
'#dxo{position:fixed;inset:0;z-index:99990;display:flex;align-items:flex-end;background:#05060dcc;color:#fff;animation:dxf .2s}', '@keyframes dxf{from{opacity:0}}@keyframes dxu{from{transform:translateY(60px);opacity:0}}',
'.dx-sh{width:100%;max-height:94%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:16px 14px 20px;border-radius:28px 28px 0 0;background:radial-gradient(90% 40% at 50% 0,#3a2b75,transparent),#11131f;border-top:1px solid #8b78ff55;animation:dxu .3s cubic-bezier(.2,.8,.2,1)}',
'.dx-hd{display:flex;align-items:center;justify-content:space-between;font-size:19px;font-weight:800}',
'.dx-x,.dx-nav button{border:0;background:#ffffff12;color:#fff;border-radius:12px;width:34px;height:34px;font-size:18px}',
'.dx-hero{display:flex;flex-direction:column;align-items:center;margin:8px 0 12px}',
'.dx-hero>div{animation:dxb 3s ease-in-out infinite}@keyframes dxb{50%{transform:translateY(-7px)}}',
'.dx-hero b{font-size:22px;margin-top:6px}.dx-hero small{opacity:.6}',
'.dx-nav{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-size:13px;font-weight:700}',
'.dx-g{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}',
'.dx-d{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 2px;border-radius:16px;background:linear-gradient(160deg,#242944,#191c2e);border:1px solid #ffffff12;font-size:11px;font-weight:800}',
'.dx-d em{font-style:normal;opacity:.45;font-size:10px}',
'.dx-d.big{background:linear-gradient(160deg,#27487a,#1a2444);border-color:#6fb6ff44}',
'.dx-d.cel{background:linear-gradient(160deg,#6a35a8,#2c1a52);border-color:#c79bff}',
'.dx-d.div{background:linear-gradient(160deg,#a8741f,#4a2448);border-color:#ffe29a}',
'.dx-d.done{opacity:.38}.dx-d.done:after{content:"✓";position:absolute;top:2px;right:6px;color:#7dffb0;font-size:13px}',
'.dx-d.cur{border:2px solid #ffd36e;transform:scale(1.07)}',
'.dx-btn{position:sticky;bottom:0;width:100%;margin-top:14px;padding:16px;border:0;border-radius:18px;font-size:16px;font-weight:800;font-family:inherit;color:#3a2100;background:linear-gradient(135deg,#ffe29a,#ffab4c)}',
'.dx-btn:disabled{background:#2a2f4a;color:#aab}',
'#dxw{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#06060ef2;color:#fff;animation:dxf .25s;overflow:hidden}',
'#dxw .ray{position:absolute;left:50%;top:50%;width:520px;height:520px;margin:-260px;border-radius:50%;background:repeating-conic-gradient(var(--c) 0 8deg,transparent 8deg 24deg);-webkit-mask:radial-gradient(closest-side,#000,transparent);opacity:.35;animation:dxr 14s linear infinite}', '@keyframes dxr{to{transform:rotate(360deg)}}@keyframes dxp{0%{transform:scale(.3) rotateY(180deg);opacity:0}}',
'#dxw .pr{position:relative;animation:dxp .7s cubic-bezier(.2,1.2,.3,1)}#dxw img{display:block;width:210px;max-height:55vh;object-fit:cover;border-radius:20px;border:3px solid var(--c)}',
'#dxw b{position:relative;font-size:24px}#dxw button{position:relative;width:200px}',
'.mx-b{border-radius:18px!important;border:1px solid #8b9cff38!important;background:linear-gradient(160deg,#2b3154,#1a1e33)!important;transition:transform .15s}.mx-b:active{transform:scale(.96)}',
'.mx-st{display:grid!important;grid-template-columns:repeat(4,1fr);gap:8px!important;background:none!important;border:0!important;padding:0!important}',
'.mx-st>*{border-radius:16px!important;border:1px solid #ffffff14!important;background:linear-gradient(165deg,#262b47,#171a2b)!important;padding:11px 2px!important;text-align:center}',
'.mx-tab{border-radius:16px!important;border:1px solid #ffffff10!important;background:#171a2b!important;transition:transform .15s,opacity .15s;opacity:.65}',
'.mx-tab.mxon{opacity:1;border-color:#8b9cff88!important;background:linear-gradient(135deg,#4b55b8,#6d3fa8)!important}'
].join('');
document.head.appendChild(css);

function gem(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#5cc8ff"/><path d="M2 9h20L12 21z" fill="#2f7fe0"/><path d="M8 9l4-6 4 6-4 12z" fill="#a8e6ff" opacity=".75"/></svg>'}
function star(s,c){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24"><path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8z" fill="'+c+'"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>'}
function rw(n){
 if(n%30===0)return{k:'div',t:'Divine',s:'+150 💎',i:function(s){return star(s,'#ffd36e')}};
 if(n%10===0)return{k:'cel',t:'Celestial',s:'случайная карта',i:function(s){return star(s,'#c79bff')}};
 var g=n%3===0?150:50;return{k:g>50?'big':'',t:String(g),s:'кристаллов',i:gem}
}
var st=null,day='',busy=0,page=0,btn=null;
function utc(){return new Date().toISOString().slice(0,10)}
function load(){if(busy||day===utc())return;busy=1;call('daily_info').then(function(j){st=j;day=utc();paint()}).catch(function(){}).then(function(){setTimeout(function(){busy=0},15000)})}
function paint(){
 if(!btn||!st)return;
 var r=rw(st.day),h='',k=(st.day-1)%10+1;
 for(var i=1;i<=10;i++)h+='<i class="'+(i<k||(i===k&&st.claimed)?'on':'')+'"></i>';
 btn.className=st.claimed?'':'go';
 btn.innerHTML='<span class="dx-ic">'+r.i(32)+'</span><span class="dx-t"><b>'+(st.claimed?'Награда получена':'Ежедневная награда')+'</b><small>День '+st.day+' · '+r.t+(r.k===''||r.k==='big'?' кристаллов':'')+'</small><span class="dx-bar">'+h+'</span></span><span class="dx-pill">'+(st.claimed?'›':'Забрать')+'</span>';
}
function open(){
 if(!st){day='';busy=0;load();return}
 page=Math.floor((st.day-1)/30);
 var o=document.createElement('div');o.id='dxo';document.body.appendChild(o);
 o.onclick=function(e){
  var t=e.target.closest('[data-a]');
  if(e.target===o||(t&&t.dataset.a==='x'))return o.remove();
  if(!t)return;
  if(t.dataset.a==='p'&&page>0){page--;draw(o)}
  if(t.dataset.a==='n'){page++;draw(o)}
  if(t.dataset.a==='c'){t.disabled=true;call('daily').then(function(j){st=j;day=utc();paint();draw(o);if(j.got)win(j.got);if(typeof window.sync==='function')window.sync()}).catch(function(){t.disabled=false;t.textContent='Ошибка, нажми ещё раз'})}
 };
 draw(o)
}
function draw(o){
 var r=rw(st.day),g='',y=o.firstChild?o.firstChild.scrollTop:0;
 for(var n=page*30+1;n<=page*30+30;n++){var q=rw(n);g+='<div class="dx-d '+q.k+(n<st.day||(n===st.day&&st.claimed)?' done':'')+(n===st.day&&!st.claimed?' cur':'')+'"><em>'+n+'</em>'+q.i(24)+'<span>'+q.t+'</span></div>'}
 var left=Math.ceil((86400000-Date.now()%86400000)/3600000);
 o.innerHTML='<div class="dx-sh"><div class="dx-hd"><span>Календарь наград</span><button class="dx-x" data-a="x">×</button></div><div class="dx-hero"><div>'+r.i(78)+'</div><b>'+r.t+'</b><small>День '+st.day+' · '+r.s+'</small></div><div class="dx-nav"><button data-a="p">‹</button><span>Дни '+(page*30+1)+'-'+(page*30+30)+'</span><button data-a="n">›</button></div><div class="dx-g">'+g+'</div><button class="dx-btn" data-a="c"'+(st.claimed?' disabled':'')+'>'+(st.claimed?'Следующая через ~'+left+' ч':'Забрать награду')+'</button></div>';
 o.firstChild.style.animation=y?'none':'';o.firstChild.scrollTop=y
}
function win(g){
 var w=document.createElement('div');w.id='dxw';
 var c=g.rarity==='divine'?'#ffd36e':g.rarity?'#c79bff':'#5cc8ff';w.style.setProperty('--c',c);
 var pic=g.card?'<img src="cards/'+g.card.split('/').map(encodeURIComponent).join('/')+'">':gem(150);
 var name=g.card?g.card.split('/').pop().replace(/\.\w+$/,''):'+'+g.gems+' кристаллов';
 w.innerHTML='<div class="ray"></div><div class="pr">'+pic+'</div><b>'+name+'</b>'+(g.card?'<b style="color:'+c+';font-size:15px">'+g.rarity.toUpperCase()+(g.gems?' · +'+g.gems+' 💎':'')+'</b>':'')+'<button class="dx-btn">Отлично</button>';
 w.querySelector('button').onclick=function(){w.remove()};
 document.body.appendChild(w)
}
function txt(root,s){var a=root.querySelectorAll('button,div,span,small,p,a');for(var i=0;i<a.length;i++)if(a[i].textContent.trim().replace(/^[^А-Яа-яЁё]+/,'')===s&&!a[i].closest('#dx,#dxo'))return a[i];return null}
function menu(root){
 if(!root.querySelector('.mx-b'))['Титулы','Обмены'].forEach(function(s){var e=txt(root,s);if(e)(e.closest('button')||e).classList.add('mx-b')});
 if(!root.querySelector('.mx-st')){var all=root.querySelectorAll('div');for(var i=0;i<all.length;i++){var s=all[i].textContent;if(all[i].children.length===4&&s.length<90&&/Крутки/.test(s)&&/Продано/.test(s)&&/Куплено/.test(s)){all[i].classList.add('mx-st');break}}} /*DLY3*/
 if(!root.querySelector('.mx-tab')){var t=['Витрина','Редкости','Стена'].map(function(s){var e=txt(root,s);return e&&(e.closest('button')||e)});
  if(t[0]&&t[1]&&t[2])t.forEach(function(e,i){e.classList.add('mx-tab');if(!i)e.classList.add('mxon');e.addEventListener('click',function(){t.forEach(function(x){x.classList.toggle('mxon',x===e)})})})}
}
setInterval(function(){
 if(document.hidden)return;
 var rc=document.querySelector('[data-pc]');
 if(!rc||!rc.offsetParent)return;
 if(!btn){btn=document.createElement('button');btn.id='dx';btn.type='button';btn.onclick=open;btn.innerHTML='<span class="dx-t"><b>Ежедневная награда</b><small>Загрузка…</small></span>'}
 if(rc.nextElementSibling!==btn){rc.after(btn);paint()}
 var root=rc.parentElement;
 if(!btn.old||!btn.old.isConnected)Array.prototype.forEach.call((root.parentElement||root).querySelectorAll('div,button,a'),function(e){if(e.closest('#dx,#dxo,#dxw')||e.contains(rc)||e.contains(btn))return;var s=e.textContent;if(s.length<120&&/Возвращайся завтра|Ежедневн|Награда получена|Забрать награду|серия \d+ дн/i.test(s)&&!/Витрина|Стена|Крутки|Титулы/.test(s)){e.style.setProperty('display','none','important');btn.old=e}});
 menu(root.parentElement||root);
 load()
},600);
})();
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
    const n=rzCards(),br=RZG.map((g,k)=>({id:'br'+k,name:g[1],br:k,need:RX[k*4+3][0]}));const all=[{id:'',name:'Без рамки'},...br.filter(x=>n>=x.need),...d.frames.slice().sort((a,b)=>(a.gems??1e6+a.stars)-(b.gems??1e6+b.stars)),...br.filter(x=>n<x.need)];
    const own=x=>!x.id||(x.need!==undefined?n>=x.need:d.owned.includes(x.id)),worn=rzWorn()??(d.active||'');
    const list=all.filter(x=>tab==='all'||(tab==='my'?own(x):tab==='gems'?x.gems:x.stars));
    const f=all.find(x=>x.id===sel)||all[0],on=worn===f.id;
    const pick=id=>{sel=id;sure=false;window.Telegram?.WebApp?.HapticFeedback?.selectionChanged();draw()};
    const step=n=>{const i=list.findIndex(x=>x.id===f.id);if(list.length)pick(list[(i+n+list.length)%list.length].id)};
    y=body.querySelector('.lx-grid')?.scrollTop??y;
    w.style.setProperty('--c',col(f.id));
    w.querySelector('.lk-gems').textContent='💎 '+d.gems;
    body.innerHTML=`<div class="lx-show" style="--c:${col(f.id)}"><div class="lx-rays"></div>${Array.from({length:10},(_,i)=>`<span class="lx-p" style="left:${6+i*9.5}%;animation-delay:-${(i*7%10)*.36}s"></span>`).join('')}<div class="lx-name">${f.name}</div><div class="lx-tier">${/^ref/.test(f.id)?'За друзей':f.br!==undefined?'За ветку':TIER[f.id]||({40:'Редкая',80:'Эпическая',150:'Легендарная',250:'Мифическая',400:'Божественная'})[f.gems]||'Обычная'}</div><button class="lx-l">‹</button><button class="lx-r">›</button></div>`
     +`<div class="lx-bar">${[['all','Все'],['my','Мои'],['gems','💎'],['stars','⭐']].map(t=>`<button data-t="${t[0]}" class="${tab===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>`
     +`<div class="lx-grid">${list.map(x=>`<button data-id="${x.id}" class="${x.id===f.id?'on':''}" style="--c:${col(x.id)}"><b>${x.name}</b><small>${worn===x.id?'✓ Надета':own(x)?'Открыта':x.need!==undefined?'\u{1F512} '+x.need+' карт':x.gems?'💎 '+x.gems:'⭐ '+x.stars}</small></button>`).join('')}</div>`
     +`<div class="lx-foot"><div class="lx-info"><span>Коллекция: ${d.owned.length+br.filter(own).length}/${d.frames.length+br.length}</span><span style="color:#ff8a8a">${msg||''}</span></div><button ${busy||on||(!own(f)&&!f.gems)?'disabled':''}>${busy?'Подожди...':on?'✓ Уже надета':own(f)?'Надеть':f.need!==undefined?'Ещё '+(f.need-n)+' карт':!f.gems?'⭐ '+f.stars+' · скоро':sure?'Нажми ещё раз, чтобы купить':'Купить за 💎 '+f.gems}</button></div>`;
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
      if(f.need!==undefined){localStorage.setItem('rzFrame',f.br);rzBuzz();later();return draw()}const mine=own(f);
      if(!mine&&!sure){sure=true;return draw()}
      busy=true;draw();
      let err='';
      try{const r=await api(mine?'frame_set':'frame_buy',f.id||null);if(r.ok){localStorage.removeItem('rzSent');localStorage.removeItem('rzFrame');d=r;active=r.active;later()}else err=r.error}catch(e){err='Нет связи'}
      busy=false;sure=false;draw(err);
    };
  };
  api('frames').then(r=>{if(!r.ok||!r.frames)throw 0;d=r;sel=rzWorn()??(r.active||'');draw()}).catch(()=>{body.textContent='Магазин не отвечает, попробуй позже'});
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
  body.querySelector('h3').before(pic(104,rzWorn()??active));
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
    const act=cur?active:rzWorn()??active,key=(act||'')+a.offsetWidth;for(const e of [box,a])e.style.setProperty('border-radius',/^br/.test(act)?'50%':'28%','important');
    let g=box.querySelector(':scope>.fg');
    if((g?g.dataset.k:'')!==(F[act]?key:'')){
      g?.remove();
      if(F[act]){box.insertAdjacentHTML('beforeend',ring(act));g=box.lastElementChild;g.dataset.k=key;Object.assign(g.style,{left:a.offsetLeft+'px',top:a.offsetTop+'px',width:a.offsetWidth+'px',height:a.offsetHeight+'px'})}
    }
  }
  const old=$('.v10-coll'),m=old?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
  if(m){
    old.style.setProperty('display','none','important');if(!cur)localStorage.setItem('rzN',m[1]);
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

/*ART*/
(()=>{
let n=0;
const P=(d,f,s,w)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"`:''}/>`;
const C=(x,y,r,f,s,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||2}"`:''}/>`;
const G=(x,y,r,k,h)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${h}</g>`;
const B=(s,w,i=17,x='')=>`<rect x="${i}" y="${i}" width="${140-2*i}" height="${140-2*i}" rx="${41-i}" fill="none" stroke="${s}" stroke-width="${w}" ${x}/>`;
const anim=(h,t,v,d)=>`<g>${h}<animateTransform attributeName="transform" type="${t}" values="${v}" dur="${d}s" repeatCount="indefinite"/></g>`;
const spin=(h,x,y,d,dir=1)=>anim(h,'rotate',`0 ${x} ${y};${360*dir} ${x} ${y}`,d);
const bob=(h,dy,d)=>anim(h,'translate',`0 0;0 ${dy};0 0`,d);
const blink=(h,d)=>`<g>${h}<animate attributeName="opacity" values="1;.3;1" dur="${d}s" repeatCount="indefinite"/></g>`;
const grad=(a,b,c)=>{const id='fa'+(++n);return[`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>`,`url(#${id})`]};
const many=(a,f)=>a.map((v,i)=>f(...v,i)).join('');
const flower=(c,m)=>[0,72,144,216,288].map(a=>G(0,0,a,1,P('M0 0C-8-4-8-13-3-13L0-10L3-13C8-13 8-4 0 0Z',c,'#fff',.6)+P('M0-2V-7',null,m,.8))).join('')+C(0,0,2.6,m)+C(0,0,1,'#ffe27a');
const petal=c=>P('M0 0C3-5 9-4 9 0C9 4 3 5 0 0Z',c);
const star=c=>P('M0-8L2-2L8 0L2 2L0 8L-2 2L-8 0L-2-2Z',c);
const flame=(a,b)=>P('M0 8C-10 8-11-2-6-8C-5-3-2-3-2-6C-4-13 1-18 6-21C4-13 11-9 10 0C10 5 6 8 0 8Z',a)+P('M0 7C-5 7-6 1-2-4C-1-1 1-2 2-5C5-1 6 7 0 7Z',b);
const leaf=c=>P('M0 0C5-8 15-7 19 0C13 7 5 7 0 0Z',c,'#1d5c2e',.8)+P('M2 0H15',null,'#1d5c2e',.8);
const heart=c=>P('M0 6C-12-2-6-11 0-5C6-11 12-2 0 6Z',c,'#fff',.8);
const bolt=c=>P('M2-12L-6 2H0L-3 13L8-3H2L6-12Z',c,'#fff',.8);
const butterfly=c=>P('M0 0C-4-10-14-9-10-1C-13 4-5 9 0 2C5 9 13 4 10-1C14-9 4-10 0 0Z',c,'#111',1)+P('M0-3V5M0-3L-3-7M0-3L3-7',null,'#111',1);
const eye=r=>C(0,0,r,'#e0102a','#14040a',2)+C(0,0,r*.55,null,'#14040a',1)+C(0,0,r*.22,'#14040a')+spin([0,120,240].map(a=>G(0,0,a,r/12,C(0,-6.6,2.3,'#14040a')+P('M1.8-8C5-8 6-5 6-3C4-6 2-6 1-5Z','#14040a'))).join(''),0,0,4);
const kunai=P('M0-18L6-5L1.5 0V9H-1.5V0L-6-5Z','#cfd6e6','#2b3145',1)+P('M0-16V-2',null,'#fff',.8)+P('M-1.5 2L1.5 4M-1.5 5L1.5 7',null,'#b3202e',1.2)+C(0,12,3,null,'#2b3145',1.8);
const shur=P('M0-11L3-3L11 0L3 3L0 11L-3 3L-11 0L-3-3Z','#aab3c8','#1d2233',1)+C(0,0,2.5,'#1d2233');
const katana=P('M-34 0Q4-7 44-2L36 2Q2-1-34 4Z','#eef3ff','#55607a',1)+P('M-36-5V9',null,'#e7b84a',4)+P('M-38 2H-58',null,'#1a1a22',6)+P('M-41-1L-45 5M-48-1L-52 5M-45-1L-41 5M-52-1L-48 5',null,'#c8324a',1);
const ball=k=>C(0,0,8.5,'#ff9d1e','#b85a00',1)+C(-3,-3,2.6,'#ffe3a8')+[[[0,0]],[[-3,0],[3,0]],[[0,-3],[-3,2],[3,2]],[[-3,-3],[3,-3],[-3,3],[3,3]],[[0,0],[-4,-3],[4,-3],[-3,4],[3,4]],[[-3,-4],[3,-4],[-4,0],[4,0],[-3,4],[3,4]],[[0,0],[0,-5],[0,5],[-4,-3],[4,-3],[-4,3],[4,3]]][k].map(([x,y])=>G(x,y,0,.22,star('#c4101a'))).join('');
const soot=P('M0-10L2-7L6-9L6-5L10-4L8-1L11 2L7 3L8 8L4 7L2 11L-1 8L-5 10L-6 6L-10 5L-8 2L-11-1L-7-3L-8-8L-3-7Z','#111318')+C(-3,-1,2.6,'#fff')+C(3,-1,2.6,'#fff')+C(-3,-1,1,'#000')+C(3,-1,1,'#000');
const kodama=P('M-4 4Q-6 14-3 15L0 11L3 15Q6 14 4 4Z','#eafff4')+C(0,-3,8,'#f4fff9','#9fd8bd',1)+C(-3,-4,1.8,'#123')+C(3,-3,1.4,'#123')+C(0,1,1,'#123');
const acorn=P('M-5-1Q-5 10 0 11Q5 10 5-1Z','#c98a3d')+P('M-7 0Q0-10 7 0Z','#6b4323')+P('M0-6V-9',null,'#6b4323',1.5);
const wing=(a,b)=>[[-58,30],[-40,40],[-23,46],[-7,44],[9,38],[24,31],[39,24]].map(([r,l])=>G(0,0,180+r*-1,1,P(`M0 0C${l*.25}-9 ${l*.75}-9 ${l} 0C${l*.7} 6 ${l*.25} 6 0 0Z`,a,b,1.2)+P(`M4 0H${l-6}`,null,b,.8))).join('');
const A={
sakura(){const[d,g]=grad('#ffd1e3','#ff5c9d','#b3245f');return d+B(g,7)+B('#fff',1,21)+P('M8 78C14 52 10 34 22 18C36 6 58 14 78 7M22 18L8 8M45 12L52 2M13 46L1 40',null,'#5b2a2e',3.5)+G(84,126,-9,1,katana)+many([[20,20,1.25],[44,11,.8],[69,9,.6],[10,44,.75],[9,70,.55],[122,116,1.1],[132,98,.65],[104,130,.6],[120,22,.7]],(x,y,k)=>G(x,y,x*3,k,flower('#ff9ac4','#d6256b')))+many([[126,48,2.4],[8,104,3],[96,4,3.5],[38,134,2.8]],(x,y,t)=>bob(G(x,y,x*5,.9,petal('#ffb8d4')),7,t))+bob(G(130,64,18,.8,butterfly('#7fe0c2')),-6,2.2)+bob(G(14,122,-20,.7,butterfly('#c9a2ff')),5,2.6)},
neon(){return B('#16060b',10)+B('#ff2442',3)+B('#ff8a96',1,13,'stroke-dasharray="2 7"')+G(9,78,-18,1,kunai)+G(131,78,18,1,kunai)+G(42,128,235,.9,kunai)+G(98,128,125,.9,kunai)+G(70,15,0,1,eye(15))+G(20,120,0,1,eye(10))+G(120,120,0,1,eye(10))+many([[17,19,3],[123,19,3.5],[70,127,2.5]],(x,y,t)=>G(x,y,0,1,spin(shur,0,0,t)))+many([[44,8],[96,8],[134,48],[6,48]],(x,y,i)=>blink(G(x,y,i*70,.55,P('M0-10Q9-6 6 4Q4-3-4-2Q-3-9 0-10Z','#ff2442')),1.6+i*.3))},
demon(){const[d,g]=grad('#c86bff','#4b0f8f','#ff2d6f');let f='';[[18,116],[14,96],[13,74],[15,52],[19,31],[34,19],[106,19],[121,31],[125,52],[127,74],[126,96],[122,116],[104,126],[86,129],[70,131],[54,129],[36,126]].forEach(([x,y],i)=>{f+=blink(G(x,y,(x-70)*.35,i%2?.85:1.2,flame(i%2?'#7a1fd1':'#3a0a66','#ff4fa0')),1+i%4*.25)});return d+f+B(g,6)+B('#12041f',2,21)+P('M48 16C30 14 24 2 28-6C32 5 42 6 54 10ZM92 16C110 14 116 2 112-6C108 5 98 6 86 10Z','#22052f','#c86bff',1.5)+G(70,14,0,1,P('M-18 0Q0-13 18 0Q0 13-18 0Z','#160320','#ff4fa0',1.5)+blink(C(0,0,5,'#ff2d55')+P('M0-5V5',null,'#160320',2),2))+P('M30 122l6-8 3 9 6-7M110 122l-6-8-3 9-6-7',null,'#ff4fa0',2)},
dragon(){const s='M118 12C96 2 74 24 46 13C20 4 6 26 16 46C28 66 2 84 14 108C24 134 52 120 70 128C94 140 130 134 126 108C122 90 138 78 130 62';return B('#d9ffd0',2)+P(s,null,'#0d4a25',13)+P(s,null,'#2fbf5a',9)+`<path d="${s}" fill="none" stroke="#b6ff9a" stroke-width="5" stroke-dasharray="1.5 5"/>`+P('M130 62L138 52L128 55Z','#ff5a2a')+G(114,16,8,1,P('M-4-9L-12-22L-2-15L2-24L5-12Z','#f3d27a','#8a6516',1)+P('M-12-4C-6-15 14-13 24-2L12 1L22 8C8 14-10 10-12-4Z','#35c962','#0d4a25',1.5)+P('M14 2L17 6L19 2Z','#fff')+blink(C(4,-5,2.8,'#ff2020'),1.4)+P('M20-4Q34-8 34 6M16 8Q24 20 34 16',null,'#f3d27a',1.2))+many([[18,24],[9,66],[18,118],[50,131],[90,131],[123,119],[132,86]],(x,y,i)=>bob(G(x,y,0,.95,ball(i)),i%2?3:-3,2+i*.2))},
artifact(){return B('#5a3413',9)+B('#e8b766',6,17,'stroke-dasharray="6 4"')+B('#ff2b3f',1.5,22)+G(20,108,-25,1,C(0,-15,4,null,'#aeb8cc',2.5)+P('M0-11V12M-8-5H8M-13 4Q-10 15 0 14Q10 15 13 4',null,'#aeb8cc',3))+G(121,108,0,1,spin(C(0,0,11,null,'#b5762f',3.5)+P('M-17 0H17M0-17V17M-12-12L12 12M12-12L-12 12',null,'#b5762f',2.5)+C(0,0,4,'#e8b766'),0,0,12))+G(70,124,0,1,P('M-22-9L22 12M22-9L-22 12',null,'#f4ead0',4.5)+C(0,-2,11,'#fff8e6','#2a1a10',1.5)+P('M-6 5H6V11H-6Z','#fff8e6','#2a1a10',1)+C(-4,-2,3,'#1a0d08')+C(4,-2,3,'#1a0d08')+P('M-3 7V10M0 7V10M3 7V10',null,'#2a1a10',.8))+bob(G(70,16,-7,1,'<ellipse rx="42" ry="9" fill="#f2c14e" stroke="#8a5a12" stroke-width="1.5"/>'+P('M-23-1C-24-30 24-30 23-1Q0 7-23-1Z','#ffd766','#8a5a12',1.5)+P('M-23-8Q0 0 23-8L23-1Q0 7-23-1Z','#e0202f')+P('M-16-17Q0-12 16-17M-34 1Q0 12 34 1',null,'#b98322',.8)),-2.5,3)+many([[8,50],[132,44],[10,76],[131,72]],(x,y,i)=>blink(G(x,y,0,1,C(0,0,6,'#ffcf33','#a06a00',1.5)+P('M0-3V3',null,'#a06a00',1.5)),1.5+i*.35))},
moon(){const[d,g]=grad('#fff2a8','#ff8fd0','#8fa8ff');let p='';for(let i=0;i<9;i++){const v=28+i*10.5;p+=C(v,17,2.6,'#fff')+C(17,v,2.6,'#fff')+C(123,v,2.6,'#fff')}return d+B(g,6)+p+bob(G(24,22,-28,1.15,P('M6-20C-18-18-24 12-2 20C8 24 18 19 21 11C2 18-12-2 6-20Z','#ffe36b','#c98a00',1.5)),-3,3)+G(70,123,0,1,P('M-5 0C-30-20-38 14-5 6ZM5 0C30-20 38 14 5 6Z','#ff4f9a','#fff',1.2)+P('M-4 6L-18 24L-8 20L-5 26L2 8ZM4 6L18 24L8 20L5 26L-2 8Z','#d92f7c')+C(0,3,8,'#ffe36b','#c98a00',1.5)+blink(G(0,3,0,.6,heart('#ff2f6d')),1.2))+many([[118,18,1.3],[134,48,.7],[7,62,.8],[125,120,.9],[16,116,.6],[70,6,.9],[96,10,.5]],(x,y,k,i)=>blink(G(x,y,0,k,star('#fff6b0')),1+i*.23))+many([[132,84],[9,92],[46,9]],(x,y,i)=>bob(G(x,y,0,.8,heart('#ff7ac0')),5,2+i*.4))},
leaf(){const v='M18 118C4 92 26 76 14 54C6 32 24 10 52 16C78 24 98 4 120 20C136 40 114 62 128 86C136 110 118 130 94 123';let l='';[[15,104,150],[18,86,215],[21,68,-20],[12,44,200],[20,24,240],[42,15,-60],[66,19,60],[88,13,-45],[112,17,-30],[127,36,20],[121,58,150],[126,80,-15],[130,102,40],[112,123,110],[94,123,200]].forEach(([x,y,r],i)=>{l+=G(x,y,r,.85,leaf(i%2?'#6fd66a':'#38a84e'))});return B('#2f7d3b',6)+B('#c9ffb0',1,21)+P(v,null,'#6b4a26',3)+l+bob(G(24,119,0,1.15,soot),-5,1.8)+bob(G(47,129,0,.75,soot),-7,1.4)+bob(G(9,20,0,.7,soot),4,2.4)+G(116,115,0,1.2,anim(kodama,'rotate','-9;9;-9',3))+G(126,18,10,.8,kodama)+G(72,129,-12,1,acorn)+G(88,131,15,.85,acorn)+many([[40,4],[134,66],[6,72]],(x,y,i)=>blink(C(x,y,2.2,'#eaff7a'),1.3+i*.4))},
gold(){const[d,g]=grad('#fff7b0','#ffb400','#ff6a00');let a='M';for(let i=0;i<48;i++){const t=i/48*Math.PI*2,r=i%2?58:(Math.sin(t)<-.3?82:70);a+=(70+Math.cos(t)*r*.98).toFixed(1)+' '+(72+Math.sin(t)*r*.95).toFixed(1)+(i<47?'L':'Z')}return d+blink(`<path d="${a}M22 40Q22 20 42 20H98Q118 20 118 40V100Q118 120 98 120H42Q22 120 22 100Z" fill-rule="evenodd" fill="${g}" opacity=".85"/>`,.7)+B(g,7)+B('#fff',1.5,20)+many([[12,34,-20],[129,42,25],[11,100,15],[130,98,-20],[70,8,75]],(x,y,r,i)=>blink(G(x,y,r,1,bolt('#8fe8ff')),.5+i*.13))+many([[30,4],[112,2],[140,70],[1,66],[46,136],[98,134]],(x,y,i)=>bob(C(x,y,2.5,'#fff3a0'),-12,.9+i*.2))+G(70,124,0,1.35,ball(3))},
void(){const orb=(c,r)=>C(0,0,r*1.6,c).replace('/>',' opacity=".3"/>')+C(0,0,r,c)+C(0,0,r*.45,'#fff');return B('#0b0620',10)+B('#7a5cff',2.5)+B('#35d6ff',2,11,'stroke-dasharray="24 90" opacity=".9"').replace('/>','><animate attributeName="stroke-dashoffset" values="0;456" dur="5s" repeatCount="indefinite"/></rect>')+B('#ff4b78',2,6,'stroke-dasharray="10 130"').replace('/>','><animate attributeName="stroke-dashoffset" values="568;0" dur="6s" repeatCount="indefinite"/></rect>')+bob(G(13,70,0,1,orb('#2aa8ff',9)+spin('<ellipse rx="15" ry="5" fill="none" stroke="#9fe4ff"/>',0,0,2)),-9,3)+bob(G(127,70,0,1,orb('#ff2f55',9)+spin('<ellipse rx="15" ry="5" fill="none" stroke="#ffb0bd"/>',0,0,2,-1)),9,3)+G(70,13,0,1,blink(orb('#a447ff',11),1.6)+spin('<ellipse rx="22" ry="7" fill="none" stroke="#e0c2ff" stroke-width="1.2"/>',0,0,3))+G(70,125,0,1,P('M-30 0Q-16-11-3 0Q-16 9-30 0ZM30 0Q16-11 3 0Q16 9 30 0Z','#fff','#0b0620',1.5)+C(-16,0,5,'#19c8ff')+C(16,0,5,'#19c8ff')+C(-16,0,2,'#06122a')+C(16,0,2,'#06122a')+P('M-31-3Q-17-16-2-4M31-3Q17-16 2-4',null,'#fff',2))+many([[24,22],[116,22],[22,116],[118,116],[40,5],[102,6],[5,36],[135,108]],(x,y,i)=>blink(G(x,y,i*47,.7,P('M0-9L4 0L0 9L-4 0Z',i%2?'#b99bff':'#6fe0ff')),1+i*.2))},
angel(){const[d,g]=grad('#ffffff','#9fb6e8','#3d5a9e');const sword=P('M-2-30L2-34V14H-2Z','#eef3ff','#5c6886',.8)+P('M-2-24L2-26M-2-16L2-18M-2-8L2-10M-2 0L2-2',null,'#5c6886',.6)+P('M-5 14H5M0 14V26M-4 18Q-8 24 0 27',null,'#2c3450',3);return d+bob(G(23,66,0,1,wing('#3566c9','#0f2a63')),-3,2.6)+bob(G(117,66,0,1,'<g transform="scale(-1 1)">'+wing('#f4f7ff','#8391b8')+'</g>'),-3,2.6)+G(70,116,52,.95,sword)+G(70,116,-52,.95,sword)+B(g,6)+B('#fff',1,21)+G(70,123,0,1,P('M-14-10H14V3Q12 14 0 18Q-12 14-14 3Z','#1c2b52','#e7c15a',2)+P('M0-6L0 13M0 8Q-10 6-10-5M0 8Q10 6 10-5M0 2Q-6 1-6-5M0 2Q6 1 6-5',null,'#fff',1.8))+G(70,13,0,1,'<ellipse rx="22" ry="6" fill="none" stroke="#ffe27a" stroke-width="3"/>')+many([[36,5],[106,4],[132,122],[8,120]],(x,y,i)=>blink(G(x,y,0,.7,star('#fff')),1.2+i*.3))}
};
/*NEW25*/
const R=[[18,116],[14,94],[14,70],[15,46],[20,26],[40,17],[70,15],[100,17],[120,26],[125,46],[126,70],[126,94],[122,116],[100,124],[40,124]];
const rim=(a,b,c)=>{const[d,g]=grad(a,b,c);return d+B(g,7)+B('#fff',1,21)};
const run=(c,w,i,dash,t)=>B(c,w,i,`stroke-dasharray="${dash}"`).replace('/>',`><animate attributeName="stroke-dashoffset" values="0;400" dur="${t}s" repeatCount="indefinite"/></rect>`);
const fire=(a,b)=>many(R,(x,y,i)=>blink(G(x,y,(x-70)*.35,i%2?.75:1.05,flame(a,b)),.8+i%4*.2));
const zap=c=>many([[14,30,-30],[126,30,30],[10,80,10],[130,80,-10],[30,124,40],[110,124,-40],[70,8,80]],(x,y,r,i)=>blink(G(x,y,r,1.25,bolt(c)),.45+i*.12));
const rise=(c,s)=>many(R,(x,y,i)=>bob(G(x,y,i*40,s,star(c)),-9,1.2+i%5*.3));
const fall=(h,list)=>many(list,(x,y,i)=>bob(G(x,y,i*65,.9,h),9,2+i*.35));
const drop=c=>P('M0-9C3-3 6 0 6 4A6 6 0 01-6 4C-6 0-3-3 0-9Z',c,'#fff',.8);
const curl=c=>P('M0 8C-6-12 22-18 22 0C22 9 9 9 9 1C9-4 15-5 16 0',null,c,3);
const orb=(c,r)=>`<g opacity=".35">${C(0,0,r*1.6,c)}</g>`+C(0,0,r,c)+C(-r*.25,-r*.25,r*.35,'#fff');
const hat=(a,b)=>P('M-30 2Q0 14 30 2Q22-4 15-3Q14-22 0-22Q-14-22-15-3Q-22-4-30 2Z',a,'#3a1d00',1.5)+P('M-15-5Q0 1 15-5V0Q0 6-15 0Z',b);
const crown=(a,b)=>P('M-22 8L-26-14L-11-3L0-20L11-3L26-14L22 8Z',a,b,1.5)+C(0,0,3.5,b);
const feather=c=>P('M0-13C8-6 7 6 1 9L0 15L-1 9C-7 4-8-6 0-13Z',c,'#8a8fa8',.8)+P('M0-9V13',null,'#8a8fa8',.8);
const sword=(a,b)=>P('M-3-34L3-28V10H-3Z',a,b,1)+P('M-9 10H9V14H-9Z',b)+P('M0 14V28',null,b,4);
const N={
water:['#1e9bff','💧',()=>rim('#bff3ff','#1e9bff','#0a3f9e')+run('#fff',2,13,'24 16',5)+many([[20,26,0],[122,28,90],[120,114,180],[20,112,270]],(x,y,r)=>G(x,y,0,1,spin(curl('#bff3ff'),6,-2,3)))+fall(drop('#4fc3ff'),[[70,8],[8,62],[132,66],[44,128],[100,130]])+G(84,126,-8,.9,katana)],
flame:['#ff5a00','🔥',()=>rim('#ffd23a','#ff5a00','#8a1200')+fire('#ff4a00','#ffd23a')+G(80,128,-9,.95,katana)],
thunder:['#ffd400','⚡',()=>rim('#fff7b0','#ffd400','#b56a00')+run('#fff',3,17,'8 32',1)+zap('#ffd400')+G(84,126,-9,.95,katana)],
wisteria:['#a574ff','💜',()=>rim('#ecd9ff','#a574ff','#4a2a9e')+many([[16,16,8],[34,9,5],[54,6,4],[86,6,4],[106,9,5],[124,16,8],[9,40,6],[131,40,6]],(x,y,k,i)=>G(x,y,0,1,anim(many([...Array(k).keys()].map(v=>[v]),(j)=>C(j%2?3:-3,j*6.5,5-j*.45,j%2?'#c9a2ff':'#8b5cf6','#fff',.5)),'rotate','-8;8;-8',2.4+i*.2)))+bob(G(122,112,-15,1,butterfly('#c9a2ff')),-7,2)+bob(G(20,118,20,.8,butterfly('#ff9fd6')),6,2.4)],
alchemy:['#ffb83d','⚗️',()=>rim('#ffe7a8','#ffb83d','#8a4b00')+many([[20,20],[120,20],[20,120],[120,120]],(x,y,i)=>G(x,y,0,1,spin(C(0,0,15,null,'#7de8ff',1.5)+C(0,0,10,null,'#7de8ff',.8)+P('M0-15L13 8H-13ZM0 15L13-8H-13Z',null,'#7de8ff',1),0,0,6,i%2?-1:1)))+rise('#fff2a8',.4)+G(70,124,0,1,C(0,0,11,'#c4101a','#ffe27a',2)+C(-3,-3,3,'#ff9aa0'))],
chidori:['#4fb4ff','⚡',()=>rim('#ffffff','#4fb4ff','#1238a0')+run('#fff',3,12,'3 7 12 18',.6)+zap('#4fb4ff')+G(70,124,0,1,blink(orb('#4fb4ff',12),.3)+spin(P('M-22 0L-9-3L0-20L4-6L22 0L7 4L0 20L-4 7Z',null,'#fff',1.2),0,0,.8))],
ace:['#ff7a00','🔥',()=>rim('#ffe27a','#ff7a00','#b30000')+fire('#e8200a','#ffb000')+G(70,14,-6,1.1,hat('#ff8a1e','#8a1a10'))+many([[50,124],[60,128],[70,130],[80,128],[90,124]],(x,y)=>C(x,y,5,'#d31a1a','#fff',1))],
wings:['#7fb89a','🕊️',()=>bob(G(23,66,0,1,wing('#2f5f9e','#10233f')),-4,2.4)+bob(G(117,66,0,1,'<g transform="scale(-1 1)">'+wing('#f4f7ff','#8391b8')+'</g>'),-4,2.4)+rim('#e8eef5','#5c8a6e','#1f3d2e')+G(70,123,0,1.1,P('M-13-12H13V2Q11 13 0 17Q-11 13-13 2Z','#33573f','#e8dcb0',2)+P('M-9 4Q-3-12 3-8Q-1-6 0 8Z','#fff')+P('M9 4Q4-8-1-4Q2 0 0 8Z','#5a86c9'))],
frieren:['#8fe6d8','✨',()=>rim('#ffffff','#8fe6d8','#3d7a9e')+rise('#d9fffa',.55)+many([[22,22],[36,12],[114,118],[126,102]],(x,y,i)=>G(x,y,i*25,1,flower('#9ec5ff','#3b5fc9')))+G(130,66,12,1,P('M0-28V44',null,'#c9a14a',3.5)+P('M-10-32C-14-52 14-52 10-32',null,'#e8c35a',3)+blink(C(0,-35,6,'#e0243a','#fff',1),1.5))+G(70,13,0,1,spin(star('#fff'),0,0,4))],
chainsaw:['#ff6a1a','🪚',()=>B('#2a2f3a',11)+run('#e8eef8',7,11,'5 5',4)+rim('#ffb347','#ff6a1a','#8a1200')+fall(drop('#c4001a'),[[14,104],[126,100],[36,128],[108,130]])+G(70,14,0,1,P('M2-6L4-30Q10-36 14-30L10-6Z','#cfd6e6','#2b3145',1)+P('M-18 6Q-20-14 0-14Q20-14 18 6Q0 16-18 6Z','#ff8a2a','#7a2e00',1.5)+C(-7,-2,3,'#fff','#000',1)+C(7,-2,3,'#fff','#000',1)+P('M-9 6L-5 9L-2 6L2 9L5 6L9 8',null,'#fff',1.5))],
sharingan:['#ff1f2d','👁️',()=>rim('#ff6a6a','#d3101f','#2a0006')+run('#000',3,17,'20 30',6)+fire('#2a0006','#b3101f')+G(70,14,0,1,eye(17))+G(70,124,0,1,eye(12))+G(9,70,-18,1,kunai)+G(131,70,18,1,kunai)],
hollow:['#f4f1e8','💀',()=>rim('#ffffff','#c9c2b0','#3a2a2a')+fire('#14060a','#c4001a')+G(70,16,0,1.15,P('M-20-12Q0-26 20-12Q22 8 10 16H-10Q-22 8-20-12Z','#f4f1e8','#2a1a1a',1.5)+blink(P('M-13-5L-4-1L-12 3ZM13-5L4-1L12 3Z','#111')+C(-9,-1,1.5,'#ffcc00')+C(9,-1,1.5,'#ffcc00'),2)+P('M-9 9H9M-6 6V13M-2 6V13M2 6V13M6 6V13',null,'#2a1a1a',1)+P('M-16-14L-9-7M-19-5L-12-2M16-14L9-7M19-5L12-2',null,'#c4001a',3))],
deathnote:['#c9c9d6','📓',()=>rim('#c9c9d6','#3a3a48','#8b0000')+fall(feather('#15151d'),[[16,24],[124,20],[8,78],[132,74],[30,122],[110,124],[70,6]])+G(30,118,-14,1,P('M-13-17H13V17H-13Z','#0b0b0f','#d9d9e6',1.5)+P('M-8-8H8M-6-3H6',null,'#fff',1.5))+bob(G(114,116,0,1,P('M0-9C14-18 22 6 8 14Q4 17 0 13Q-4 17-8 14C-22 6-14-18 0-9Z','#d3101f','#4a0006',1)+P('M0-9Q0-16 5-18',null,'#4a2a10',2)),-4,2)],
geass:['#ff3d7f','👁️',()=>rim('#ff9abf','#ff1f6a','#4a0f8f')+run('#c99bff',3,11,'30 50',3)+rise('#ff5d95',.5)+G(70,15,0,1.3,blink(P('M0 4C-6-12-20-14-24-6C-16-8-9-3-7 4C-4 2-2 4 0 10C2 4 4 2 7 4C9-3 16-8 24-6C20-14 6-12 0 4Z','#ff2442','#fff',1),1.3))+G(70,124,0,1,eye(11))],
eva:['#8a3cff','🤖',()=>rim('#c9a2ff','#6a2bd9','#1c0a45')+run('#7dff3c',3,17,'40 10',4)+many([[13,46],[13,94],[127,46],[127,94]],(x,y,i)=>blink(G(x,y,0,1,P('M0-12L8-6V6L0 12L-8 6V-6Z','#4a1c99','#7dff3c',2)),1+i*.25))+G(70,14,0,1,P('M-3 4L0-34L3 4Z','#e8eef8','#4a1c99',1)+P('M-24-4L-6 0L0 12L6 0L24-4L14 12L0 18L-14 12Z','#6a2bd9','#7dff3c',1.5)+blink(P('M-14 4L-6 6L-8 9ZM14 4L6 6L8 9Z','#d9ff3c'),1.5))+G(70,125,0,1,P('M-20-7H20L12 9H-12Z','#4a1c99','#ff8a1e',2)+P('M-12 0H12',null,'#7dff3c',3))],
kurama:['#ff8a00','🦊',()=>many([...Array(9).keys()].map(v=>[v]),(i)=>G(70,96,-112+i*28,1,anim(P('M0 0C-20-26 14-48-4-82C26-62 24-30 10 0Z','#ff8a00','#ffe14d',1.5),'rotate','-7;7;-7',1.6+i%3*.3)))+rim('#ffe14d','#ff8a00','#b32d00')+G(70,124,0,1,C(0,0,12,'#ffb000','#7a2e00',2)+P('M0-9Q4 0 0 9Q-4 0 0-9Z','#111'))+P('M22 66L6 62M22 74L5 74M22 82L6 87M118 66L134 62M118 74L135 74M118 82L134 87',null,'#fff2b0',2.5)],
sukuna:['#ff2448','👹',()=>rim('#ff6a80','#c4002a','#1a0005')+fire('#1a0005','#ff2448')+run('#000',4,17,'14 36',3)+G(70,15,0,1,P('M-16-8L-4 0L-16 4M16-8L4 0L16 4M0-14V8',null,'#14040a',4)+blink(C(-7,9,2.5,'#ff2448')+C(7,9,2.5,'#ff2448'),1.2))+G(70,124,0,1,P('M-22-6Q0-14 22-6Q0 20-22-6Z','#2a0008','#ff6a80',2)+P('M-17-6L-12 1L-7-7L-2 2L3-8L8 1L13-6L17-3',null,'#fff',1.8))],
blackflash:['#ff1e3c','💥',()=>rim('#ff5a6e','#14060a','#ff1e3c')+run('#ff1e3c',4,11,'6 14 2 18',.7)+many([[14,28,-35],[126,28,35],[10,78,8],[130,78,-8],[28,124,45],[112,124,-45],[52,8,70],[92,8,110]],(x,y,r,i)=>blink(G(x,y,r,1.5,P('M2-13L-7 2H0L-3 14L8-3H2L7-13Z','#0b0406','#ff1e3c',1.8)),.35+i*.09))+G(70,124,0,1,blink(orb('#14060a',9)+P('M-20 0H20M0-18V18M-13-13L13 13M13-13L-13 13',null,'#ff1e3c',2),.5))],
bankai:['#e5002b','⚔️',()=>B('#000',11)+rim('#e5002b','#14060a','#5c0012')+G(18,64,-22,1.2,sword('#15151d','#e5002b'))+G(122,64,22,1.2,sword('#15151d','#e5002b'))+fall(P('M0 0C3-6 11-5 11 0C11 5 3 6 0 0Z','#0b0b0f','#ff3355',1),[[24,14],[60,4],[100,10],[134,40],[6,100],[36,128],[104,126],[130,108]])+G(70,124,0,1,spin(P('M-4-4V-16H4V-4H16V4H4V16H-4V4H-16V-4Z','#15151d','#e5002b',1.5),0,0,5))],
haki:['#ff5d73','👑',()=>rim('#ff5d73','#9d0b2e','#14000a')+fire('#2a0010','#9d0b2e')+zap('#c4103a')+G(70,14,0,1,blink(crown('#ffd75e','#8a0018'),1.6))],
rinnegan:['#b59cff','👁️',()=>rim('#e0d2ff','#8b6ae8','#2a1766')+spin(many([...Array(9).keys()].map(v=>[v]),(i)=>G(70,70,i*40,1,C(0,-66,5.5,'#0b0620','#b59cff',1.5))),70,70,12)+G(70,15,0,1,C(0,0,17,'#b9a6e8','#2a1766',2)+many([[13],[9],[5]],(r)=>blink(C(0,0,r,null,'#352766',1.2),1+r*.1))+C(0,0,2,'#1b1138'))],
gojo:['#3fd0ff','♾️',()=>rim('#d9fbff','#3fd0ff','#7b3dff')+run('#b76bff',3,11,'30 70',4)+rise('#ffffff',.45)+bob(G(12,70,0,1,orb('#1e9bff',10)),-10,2.5)+bob(G(128,70,0,1,orb('#ff2f55',10)),10,2.5)+G(70,13,0,1,blink(orb('#a447ff',12),1.4)+spin('<ellipse rx="24" ry="8" fill="none" stroke="#e0c2ff" stroke-width="1.5"/>',0,0,2.5))+G(70,124,0,1.2,P('M0 0C-8-12-22-10-22 0C-22 10-8 12 0 0C8-12 22-10 22 0C22 10 8 12 0 0Z',null,'#fff',3))],
gear5:['#ffd0f0','☁️',()=>rim('#ffffff','#ffd0f0','#b98cff')+many(R,(x,y,i)=>bob(G(x,y,0,i%2?.8:1.05,C(-6,2,6,'#fff')+C(0,-3,8,'#fff')+C(7,2,6,'#fff')+C(0,4,6,'#fff')),i%2?5:-5,1+i%4*.2))+G(70,12,0,1,anim(hat('#ffd966','#d7262b'),'rotate','-9;9;-9',1.6))+rise('#ff7ac0',.35)],
saiyan:['#ffe600','💥',()=>many(R,(x,y,i)=>G(x,y,(x-70)*.5,i%2?1.2:1.6,anim(P('M-7 6Q-9-6 0-20Q1-10 7-8Q11 0 7 6Q0 10-7 6Z',i%2?'#ffb400':'#ffe600'),'scale','1 .7;1 1.25;1 .7',.45+i%3*.12)))+rim('#fffbd0','#ffe600','#ff9d00')+G(70,16,0,1.2,P('M-30 10L-26-12L-16-2L-14-24L-4-8L2-28L8-8L18-22L18-2L30-14L28 10Q0-2-30 10Z','#ffe600','#b87400',1.5))+zap('#aee8ff')+G(70,125,0,1.3,ball(3))],
shadow:['#6a4cff','🗡️',()=>rim('#b9a8ff','#4a2ad9','#0a0030')+fire('#12004a','#6a4cff')+rise('#9fd8ff',.35)+G(15,74,-20,1,sword('#8fd8ff','#2a1a66'))+G(125,74,20,1,sword('#8fd8ff','#2a1a66'))+G(70,13,0,1,crown('#2a1a66','#8fd8ff'))+G(70,124,0,1,P('M-24-8Q0-16 24-8Q18 14 0 16Q-18 14-24-8Z','#05001a','#6a4cff',2)+blink(P('M-15-3L-4 1L-13 5ZM15-3L4 1L13 5Z','#6fe0ff'),1.8))]
};
Object.keys(N).forEach(k=>{F[k]=['',N[k][1],N[k][0]]});
const prevRing=ring;
ring=id=>N[id]?`<span class="fg"><svg viewBox="0 0 140 140" overflow="visible" style="filter:drop-shadow(0 0 4px ${N[id][0]})">${N[id][2]()}</svg></span>`:prevRing(id);
const old=ring;
ring=id=>{const r=old(id);if(!Object.prototype.hasOwnProperty.call(A,id))return r;const h=A[id]();
if(typeof r==='string')return r.replace(/<svg([^>]*)>[\s\S]*<\/svg>/,(m,a)=>`<svg overflow="visible"${a}>${h}</svg>`);
if(r&&r.querySelector){const s=String(r.tagName).toLowerCase()==='svg'?r:r.querySelector('svg');if(s){s.setAttribute('overflow','visible');s.innerHTML=h}}return r};
})();
/*ENDART*/ /*RZB*/ RZG.forEach((g,k)=>{F['br'+k]=['',g[1],g[2]]});{const prev=ring;ring=id=>/^br\d$/.test(id)?'<span class="fg brf">'+rzFrame(+id[2]).replace('viewBox="0 0 100 100"','viewBox="4 4 92 92" overflow="visible"')+'</span>':prev(id)}/*REF*/[1,5,10,25,50,100,250,500].forEach((n,i)=>{F['ref'+n]=['','',['#9dbb98','#8fb4cc','#a99bc9','#c39a8a','#b9bfcc','#c9ad6e','#b87886','#d8c27e'][i]]});{const p0=ring;ring=id=>/^ref\d+$/.test(id)?(window.refRing?window.refRing(id):''):p0(id)}window.lkRing=id=>ring(id);function rzCards(){return Number(localStorage.getItem('rzN'))||0}function rzWorn(){const v=localStorage.getItem('rzFrame');return v===null?null:'br'+v}document.head.insertAdjacentHTML('beforeend','<style>.pic:has(.brf),.pic:has(.brf)>:not(.fg){border-radius:50%!important}</style>');
})();
/*PK8*/
;(function(){
if(window.__pk)return;window.__pk=1;
var U='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service',CD=5000,busy=false,until=0,R=null,sm,ttl,bar,timer;
var COL={rare:'#4aa8ff',epic:'#b46bff',legendary:'#ffb340',artifact:'#ff5a6e',celestial:'#7ff0ff',divine:'#ffe27a'};
var HIGH={legendary:1,artifact:1,celestial:1,divine:1};
var nv=navigator,lite=(nv.hardwareConcurrency||8)<=4||(nv.deviceMemory||8)<=3||/; LOW\)/.test(nv.userAgent)||!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var css=document.createElement('style');
css.textContent=[
'.pk7x,#pkb{display:none!important}',
'.pk7{position:relative!important;overflow:hidden;flex:1 1 100%!important;width:100%!important;max-width:none!important;min-height:68px;font-size:0!important}',
'.pk7>:not(.pk7l):not(.pk7cd){display:none!important}',
'.pk7l{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:18px;pointer-events:none;color:#fff}',
'.pk7i{position:relative;width:28px;height:36px;flex:none}.pk7i i{position:absolute;inset:2px 3px;border-radius:5px;border:1.5px solid #fff;background:#f4642c;transform-origin:50% 100%}',
'.pk7i i:nth-child(1){transform:rotate(-18deg);opacity:.6}.pk7i i:nth-child(2){transform:rotate(18deg);opacity:.6}.pk7i i:nth-child(3){background:linear-gradient(160deg,#fff,#ffd9c7)}',
'.pk7l b{display:block;font-size:19px;letter-spacing:1.5px;line-height:1.2}.pk7l small{display:inline-block;margin-top:3px;padding:1px 10px;border-radius:9px;background:rgba(90,20,0,.25);font-size:11px;font-weight:700}',
'.pk7cd{position:absolute;inset:0;background:rgba(20,8,4,.55);transform-origin:right;transform:scaleX(0);pointer-events:none}',
'#pk{position:fixed;inset:0;z-index:99995;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:radial-gradient(90% 60% at 50% 40%,#2c2260,#090914 75%);color:#fff;font-family:sans-serif;animation:pkin .25s ease-out}', '@keyframes pkin{from{opacity:0}}',
'.pk-x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:12px;background:#ffffff14;color:#fff;font-size:20px}',
'.pk-g{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 20px;width:100%;max-width:420px}.pk-br{flex-basis:100%;height:0}',
'.pk-w{animation:pkdeal .4s cubic-bezier(.2,.9,.3,1.2) backwards}', '@keyframes pkdeal{from{opacity:0;transform:translateY(60px) scale(.6)}}',
'.pk-c{position:relative;width:min(28vw,14vh);aspect-ratio:2/3;perspective:700px;transform:rotate(var(--r))}',
'.pk-c:before{content:"";position:absolute;inset:0;border-radius:13px;box-shadow:0 0 22px 5px var(--g,transparent);opacity:0;transition:opacity .4s}.pk-c.pkgl:before{opacity:.8}',
'.pk-in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.3,1.25,.4,1)}.pk-c.pkon .pk-in{transform:rotateY(180deg)}',
'.pk-b,.pk-f{position:absolute;inset:0;border-radius:13px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden}',
'.pk-b{display:flex;align-items:center;justify-content:center;border:2px solid #d9b866;background:radial-gradient(circle,#7654d6,#2a1b5e 62%,#160f36)}.pk-b:before{content:"";position:absolute;inset:5px;border:1px solid #d9b86688;border-radius:8px}',
'.pk-f{transform:rotateY(180deg);background:#161a2e;border:2px solid var(--g,#5a607c)}.pk-f img{width:100%;height:100%;object-fit:cover;display:block}',
'.pk-n{position:absolute;left:0;right:0;bottom:0;padding:16px 3px 4px;font:800 10px/1.25 sans-serif;text-align:center;background:linear-gradient(transparent,#000e)}',
'.pk-n{display:none!important}.pk-new{position:absolute;top:4px;left:4px;padding:2px 6px;border-radius:8px;background:#35d07f;color:#04240f;font:900 9px sans-serif}',
'.pk-btn{width:min(86vw,340px);padding:15px;border:0;border-radius:16px;background:linear-gradient(180deg,#ff8a4c,#ee5a24);color:#fff;font:800 16px sans-serif}.pk-btn:disabled{opacity:.5}',
'.pk-cs{position:fixed;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;overflow:hidden;background:#05050cf2;animation:pkin .3s ease-out}',
'.pk-ray{position:absolute;left:50%;top:50%;width:140vmax;height:140vmax;margin:-70vmax 0 0 -70vmax;background:repeating-conic-gradient(var(--g) 0 6deg,transparent 6deg 24deg);opacity:.22;animation:pkspin 24s linear infinite}', '@keyframes pkspin{to{transform:rotate(360deg)}}',
'.pk-sh{position:absolute;inset:0;background:radial-gradient(circle,transparent 10%,#05050c 68%)}',
'.pk-big{position:relative;width:min(62vw,32vh);aspect-ratio:2/3;border-radius:18px;border:3px solid var(--g);box-shadow:0 0 44px 6px var(--g);overflow:hidden;animation:pkfall .8s cubic-bezier(.2,.9,.25,1.15) backwards}.pk-big img{width:100%;height:100%;object-fit:cover;display:block}', '@keyframes pkfall{from{opacity:0;transform:translateY(-70vh) rotate(-18deg) scale(1.5)}}',
'.pk-ring{position:absolute;left:50%;top:50%;width:60vmin;height:60vmin;margin:-30vmin 0 0 -30vmin;border-radius:50%;border:4px solid var(--g);opacity:0;animation:pkring .9s .55s ease-out}', '@keyframes pkring{from{opacity:1;transform:scale(.3)}to{opacity:0;transform:scale(2.4)}}',
'.pk-sp{position:absolute;left:50%;top:45%;width:7px;height:7px;border-radius:50%;background:var(--g);opacity:0;animation:pksp 1.3s .6s ease-out}', '@keyframes pksp{from{opacity:1}to{opacity:0;transform:translate(var(--x),var(--y)) scale(.3)}}',
'.pk-t{position:relative;text-align:center;animation:pkdeal .5s .6s ease-out backwards}.pk-t b{display:block;font-size:30px;letter-spacing:5px;color:var(--g)}.pk-t span{display:block;margin-top:4px;font-size:15px;font-weight:700}.pk-t small{display:block;margin-top:14px;opacity:.55}',
'.lite .pk-ray,.lite .pk-sp,.lite .pk-ring{display:none}.lite .pk-big{box-shadow:none}.lite .pk-c:before{box-shadow:0 0 0 3px var(--g,transparent)}.lite .pk-w{animation:none}',
(lite?'':'.pk7:after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);transform:translateX(-120%);animation:pk7s 5s ease-in-out infinite;pointer-events:none}')+'@keyframes pk7s{0%,65%{transform:translateX(-120%)}100%{transform:translateX(450%)}}'
].join('');
document.head.appendChild(css);
var SIG='<svg width="58%" viewBox="0 0 100 100" fill="none" stroke="#ffe3a0" stroke-width="2.5"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="31" stroke-dasharray="5 6"/><path d="M50 12L62 50 50 88 38 50z"/><path d="M12 50L50 38 88 50 50 62z"/><circle cx="50" cy="50" r="6" fill="#ffe3a0"/></svg>';
function say(t){try{toast(t)}catch(e){alert(t)}}
function buzz(t){try{haptic(t)}catch(e){}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function info(id){var c=null;try{c=CARD_BY_ID[id]}catch(e){}return c||{rarity:'common',name:id.split('/').pop().replace(/\.\w+$/,'')}}
function src(id){return 'cards/'+id.split('/').map(encodeURIComponent).join('/')}
function render(){
 if(!R)return;
 var l=R.querySelector('.pk7l');if(!l){R.appendChild(ttl.parentNode.parentNode);R.appendChild(bar)}
 var s='';[].forEach.call(R.childNodes,function(c){if(c!==ttl.parentNode.parentNode&&c!==bar)s+=c.textContent});
 var m=s.match(/Rolls:\s*([\d.,\s]*\d)/i),cost=0;
 try{cost=(PACK_BY_ID[state.pack].cost||0)*5}catch(e){}
 var left=Math.ceil((until-Date.now())/1000);
 var a=left>0?'ПЕРЕЗАРЯДКА '+left:'ОТКРЫТЬ ПАК';
 var b=(m?'Rolls: '+m[1]:'5 карт')+(cost?' \u00B7 \uD83E\uDE99 '+cost:'');
 if(ttl.textContent!==a)ttl.textContent=a;
 if(sm.textContent!==b)sm.textContent=b;
}
function cool(){
 until=Date.now()+CD;
 bar.style.transition='none';bar.style.transform='scaleX(1)';void bar.offsetWidth;
 bar.style.transition='transform '+CD+'ms linear';bar.style.transform='scaleX(0)';
 clearInterval(timer);render();
 timer=setInterval(function(){render();if(Date.now()>=until)clearInterval(timer)},250);
}
function buy(){
 if(busy||Date.now()<until||document.getElementById('pk'))return;
 if(typeof rolling!=='undefined'&&rolling)return;
 var pack=state.pack,cost=(PACK_BY_ID[pack].cost||0)*5;
 if(state.coins<cost){say('Нужно \uD83E\uDE99 '+cost);return}
 busy=true;buzz('notify');
 var ui=open();
 fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:((window.Telegram||{}).WebApp||{}).initData,op:'pack5',value:pack})})
 .then(function(r){return r.json()}).then(function(j){
  j=j.data||j;
  if(!j.ok||!j.cards){ui.fail();say(j.error==='Too fast'?'Подожди пару секунд':j.error||'Не получилось');return}
  try{state.coins=j.coins;j.cards.forEach(function(x){state.inv[x.card]=x.qty;if(!state.found[x.card])state.found[x.card]=++state.seq;state.rolls++});save();renderHUD()}catch(e){}
  ui.fill(j.cards)
 }).catch(function(){ui.fail();say('Нет связи, проверь инвентарь');try{sync()}catch(e){}})
 .then(function(){busy=false});
}
function open(){
 var o=document.createElement('div');o.id='pk';if(lite)o.className='lite';
 var tilt=[-6,6,0,5,-5],h='';
 for(var i=0;i<5;i++){
  h+='<div class="pk-w" style="animation-delay:'+(i*70)+'ms"><div class="pk-c" style="--r:'+tilt[i]+'deg"><div class="pk-in"><div class="pk-b">'+SIG+'</div><div class="pk-f"></div></div></div></div>';
  if(i===1||i===2)h+='<i class="pk-br"></i>';
 }
 o.innerHTML='<button class="pk-x">\u00D7</button><div class="pk-g">'+h+'</div><small style="opacity:.7">Тасуем карты\u2026</small><button class="pk-btn" disabled>Открыть все</button>';
 document.body.appendChild(o);
 var els=[].slice.call(o.querySelectorAll('.pk-c')),btn=o.querySelector('.pk-btn'),hint=o.querySelector('small'),data=null,left=5,lock=false,all=false;
 function close(){if(!o.isConnected)return;o.remove();cool()}
 function flip(el,done){
  if(!data||lock||el.classList.contains('pkon'))return;
  var x=data[els.indexOf(el)],r=el.dataset.r;
  el.classList.add('pkon','pkgl');buzz('notify');
  if(!--left){btn.textContent='Забрать';btn.disabled=false;hint.textContent='Все карты уже в инвентаре'}
  lock=true;
  setTimeout(function(){
   if(!o.isConnected)return;
   if(HIGH[r])cut(x,r,function(){lock=false;if(done)done()});
   else{lock=false;if(done)done()}
  },HIGH[r]?500:180);
 }
 /*KX*/
 function cut(x,r,done){
  if(!document.getElementById('kx-css')){var st=document.createElement('style');st.id='kx-css';st.textContent=`
.kx{position:fixed;inset:0;z-index:3;overflow:hidden;background:#04040a;color:#fff;animation:kxin .35s ease-out}
.kx i{position:absolute;display:block;pointer-events:none}
.kx-st{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px}
.kx-aura{left:50%;top:44%;width:130vmin;height:130vmin;margin:-65vmin 0 0 -65vmin;border-radius:50%;background:radial-gradient(circle,var(--g) 0,transparent 62%);opacity:0;transform:scale(.2);transition:transform var(--t) ease-in,opacity var(--t) ease-in}
.kx.chg .kx-aura{opacity:.5;transform:scale(.8)}
.kx.go .kx-aura{opacity:.42;transform:scale(1.15);transition:.5s}
.kx-ray{left:50%;top:44%;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;border-radius:50%;background:repeating-conic-gradient(var(--g) 0 4deg,transparent 4deg 18deg);-webkit-mask:radial-gradient(circle,#000 5%,transparent 55%);mask:radial-gradient(circle,#000 5%,transparent 55%);opacity:0}
.kx.go .kx-ray{opacity:.55;transition:opacity .6s;animation:kxspin 18s linear infinite}
.kx-box{position:relative;width:min(64vw,33vh);aspect-ratio:2/3;perspective:900px;animation:kxrise .7s cubic-bezier(.2,.9,.3,1.2) backwards}
.kx.chg .kx-box{animation:kxshake var(--t) linear forwards}
.kx.go .kx-box{animation:kxfloat 3.2s .8s ease-in-out infinite}
.kx-c{position:absolute;inset:0;transform-style:preserve-3d;transform:scale(.72)}
.kx.go .kx-c{transform:rotateY(900deg) scale(1);transition:transform .9s cubic-bezier(.15,.85,.25,1.08)}
.kx-a,.kx-f{position:absolute;inset:0;border-radius:18px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;border:3px solid var(--g);box-shadow:0 0 36px 4px var(--g)}
.kx-a{display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,#7654d6,#2a1b5e 62%,#0e0a26)}
.kx-f{transform:rotateY(180deg);background:#161a2e}
.kx-f img{width:100%;height:100%;object-fit:cover;display:block}
.kx-f i{top:-20%;bottom:-20%;left:0;width:45%;background:linear-gradient(90deg,transparent,#ffffff80,transparent);transform:translateX(-180%) skewX(-18deg)}
.kx.go .kx-f i{animation:kxsheen 2.6s 1s ease-in-out infinite}
.kx-fl{inset:0;background:radial-gradient(circle at 50% 44%,#fff 12%,var(--g) 55%,transparent 90%);opacity:0}
.kx.go .kx-fl{animation:kxflash .7s ease-out}
.kx.go .kx-st{animation:kxquake .5s ease-out}
.kx-ring{left:50%;top:44%;width:60vmin;height:60vmin;margin:-30vmin 0 0 -30vmin;border-radius:50%;border:3px solid var(--g);opacity:0}
.kx.go .kx-ring{animation:kxring 1s ease-out}
.kx-p{left:50%;top:44%;width:6px;height:6px;border-radius:50%;background:var(--g);box-shadow:0 0 8px 2px var(--g);opacity:0}
.kx.chg .kx-in{animation:kxpull .8s ease-in infinite}
.kx.go .kx-out{animation:kxburst 1.5s cubic-bezier(.1,.7,.3,1) forwards}
.kx-em{bottom:-10px;width:4px;height:4px;border-radius:50%;background:var(--g);opacity:0}
.kx.go .kx-em{animation:kxember 3.5s linear infinite}
.kx-bar{left:0;right:0;height:9vh;background:#000;transition:transform .5s;z-index:1}
.kx-t{position:relative;text-align:center;min-height:70px;z-index:2}
.kx-t b{display:flex;justify-content:center;font:900 min(34px,9vw)/1.1 sans-serif;letter-spacing:4px;color:var(--g);text-shadow:0 0 18px var(--g)}
.kx-t em{font-style:normal;display:inline-block;opacity:0}
.kx.go .kx-t em{animation:kxletter .45s cubic-bezier(.2,.9,.3,1.5) forwards}
.kx-t small{display:block;margin-top:16px;font-size:13px;opacity:0}
.kx.go .kx-t small{opacity:.55;transition:opacity .4s 1.4s}
@keyframes kxin{from{opacity:0}}
@keyframes kxrise{from{opacity:0;transform:translateY(45vh) scale(.4)}}
@keyframes kxspin{to{transform:rotate(360deg)}}
@keyframes kxshake{0%,20%{transform:none}25%{transform:translateX(-3px) rotate(-1deg)}30%{transform:translateX(3px) rotate(1deg)}40%{transform:translateX(-4px) rotate(-2deg)}46%{transform:translateX(4px) rotate(2deg)}55%{transform:translateX(-6px) rotate(-3deg) scale(1.04)}61%{transform:translateX(6px) rotate(3deg) scale(1.05)}68%{transform:translateX(-7px) rotate(-3deg) scale(1.08)}74%{transform:translateX(7px) rotate(3deg) scale(1.1)}80%{transform:translateX(-8px) rotate(-4deg) scale(1.12)}86%{transform:translateX(8px) rotate(4deg) scale(1.13)}92%{transform:translateX(-6px) rotate(-2deg) scale(1.15)}100%{transform:scale(1.2)}}
@keyframes kxfloat{50%{transform:translateY(-10px)}}
@keyframes kxsheen{0%{transform:translateX(-180%) skewX(-18deg)}45%,100%{transform:translateX(420%) skewX(-18deg)}}
@keyframes kxflash{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
@keyframes kxquake{10%{transform:translate(-9px,6px)}25%{transform:translate(8px,-7px)}40%{transform:translate(-6px,-4px)}60%{transform:translate(4px,4px)}80%{transform:translate(-2px,1px)}}
@keyframes kxring{from{opacity:1;transform:scale(.4)}to{opacity:0;transform:scale(2.8)}}
@keyframes kxpull{from{opacity:0;transform:translate(var(--x),var(--y))}60%{opacity:1}to{opacity:0;transform:none}}
@keyframes kxburst{from{opacity:1;transform:none}to{opacity:0;transform:translate(var(--x),var(--y)) scale(.2)}}
@keyframes kxember{10%{opacity:.9}to{opacity:0;transform:translate(var(--x),-90vh)}}
@keyframes kxletter{from{opacity:0;transform:scale(3) translateY(-12px)}to{opacity:1;transform:none}}
`;document.head.appendChild(st)}
  var tier={legendary:0,artifact:1,celestial:2,divine:3}[r]||0,T=1500+tier*300,k=lite?.35:1,h='',i,a,q;
  function part(cls,n,min,max,dl){for(i=0;i<n;i++){a=i*2*Math.PI/n+Math.random();q=min+Math.random()*(max-min);h+='<i class="kx-p '+cls+'" style="--x:'+Math.round(Math.cos(a)*q)+'vmin;--y:'+Math.round(Math.sin(a)*q)+'vmin;animation-delay:'+Math.round(Math.random()*dl)+'ms"></i>'}}
  part('kx-in',Math.round((16+tier*4)*k),35,60,800);
  part('kx-out',Math.round((30+tier*10)*k),30,75,150);
  if(!lite)for(i=0;i<12+tier*4;i++)h+='<i class="kx-em" style="left:'+Math.round(Math.random()*100)+'%;--x:'+Math.round(Math.random()*60-30)+'px;animation-delay:'+(Math.random()*3).toFixed(1)+'s"></i>';
  if(!lite)for(i=0;i<2+(tier>1);i++)h+='<i class="kx-ring" style="animation-delay:'+(i*160)+'ms"></i>';
  var title=r.toUpperCase().split('').map(function(c,n){return '<em style="animation-delay:'+(450+n*55)+'ms">'+c+'</em>'}).join('');
  var d=document.createElement('div');d.className='kx';d.style.setProperty('--g',COL[r]);d.style.setProperty('--t',T+'ms');
  d.innerHTML='<i class="kx-aura"></i>'+(lite?'':'<i class="kx-ray"></i>')+'<div class="kx-st"><div class="kx-box"><div class="kx-c"><div class="kx-a">'+SIG+'</div><div class="kx-f"><img src="'+src(x.card)+'"><i></i></div></div></div><div class="kx-t"><b>'+title+'</b><small>Нажми, чтобы продолжить</small></div></div>'+h+'<i class="kx-fl"></i><i class="kx-bar" style="top:0"></i><i class="kx-bar" style="bottom:0"></i>';
  o.appendChild(d);
  var shown=0,timers=[];
  function later(f,ms){timers.push(setTimeout(f,ms))}
  function reveal(){
   if(shown)return;shown=Date.now();timers.forEach(clearTimeout);timers=[];
   d.classList.remove('chg');d.classList.add('go');buzz('notify');
   later(function(){buzz('notify')},180);
   later(function(){[].forEach.call(d.querySelectorAll('.kx-in,.kx-out,.kx-ring'),function(n){n.remove()})},2000);
  }
  later(function(){d.classList.add('chg')},650);
  for(var b=0;b<3+tier;b++)later(function(){buzz('notify')},650+b*T/(3+tier));
  later(reveal,650+T);
  d.onclick=function(e){e.stopPropagation();if(!shown)return reveal();if(Date.now()-shown<800)return;timers.forEach(clearTimeout);d.remove();done()};
 }
 
 function next(){
  var el=o.querySelector('.pk-c:not(.pkon)');
  if(el&&o.isConnected)flip(el,next);
 }
 o.onclick=function(e){
  if(e.target.closest('.pk-x'))return close();
  var c=e.target.closest('.pk-c');
  if(c){if(!all)flip(c);return}
  if(e.target===btn){
   if(!left)return close();
   if(!lock){all=true;btn.disabled=true;next()}
  }
 };
 return {
  fail:function(){o.remove()},
  fill:function(list){
   if(!o.isConnected){say('Карты уже в инвентаре');return}
   data=list;
   list.forEach(function(x,i){
    var c=info(x.card),r=String(c.rarity).toLowerCase(),col=COL[r],el=els[i];
    el.dataset.r=r;if(col){el.style.setProperty('--g',col);el.classList.add('pkgl')}
    el.querySelector('.pk-f').innerHTML='<img decoding="async" src="'+src(x.card)+'">'+(x.qty===1?'<span class="pk-new">NEW</span>':'')+'<div class="pk-n">'+esc(c.name)+'<br><span style="color:'+(col||'#aab')+'">'+r.toUpperCase()+'</span></div>';
   });
   btn.disabled=false;hint.textContent='Нажми на карту, чтобы перевернуть';
  }
 };
}
var n=0,t=setInterval(function(){
 var r=document.getElementById('rollBtn');
 if(!r){if(++n>60)clearInterval(t);return}
 clearInterval(t);
 try{stopAuto()}catch(e){}
 window.roll=function(){};
 R=r;r.classList.add('pk7');
 [].forEach.call(document.querySelectorAll('button,label'),function(x){if(x!==r&&/^[^a-zа-яё]*(auto|авто)\s*$/i.test(x.textContent))x.classList.add('pk7x')});
 var l=document.createElement('span');l.className='pk7l';
 l.innerHTML='<span class="pk7i"><i></i><i></i><i></i></span><span><b></b><small></small></span>';
 ttl=l.querySelector('b');sm=l.querySelector('small');
 bar=document.createElement('span');bar.className='pk7cd';
 r.appendChild(l);r.appendChild(bar);render();
 new MutationObserver(render).observe(r,{childList:true});
 document.addEventListener('click',function(){setTimeout(render,0)},true);
 setInterval(function(){if(!document.hidden)render()},1000);
 window.addEventListener('click',function(e){
  if(!r.contains(e.target))return;
  e.stopImmediatePropagation();e.preventDefault();buy();
 },true);
},250);
})();
/*PK9*/
;(function(){
if(window.__pk9)return;window.__pk9=1;
var css=document.createElement('style');
css.textContent=[
'.v3{position:fixed;inset:0;z-index:99997;display:flex;align-items:center;justify-content:center;background:#05050cee;touch-action:none;user-select:none;-webkit-user-select:none;perspective:900px;overflow:hidden}',
'.v3-c{position:relative;width:min(72vw,40vh);aspect-ratio:2/3;transform-style:preserve-3d;will-change:transform}',
'.v3-c.s{transition:transform .35s ease-out}',
'.v3-f,.v3-b{position:absolute;inset:0;border-radius:18px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none}',
'.v3-f img{width:100%;height:100%;object-fit:cover;display:block}',
'.v3-b{transform:rotateY(180deg);border:3px solid #d9b866;background:radial-gradient(circle,#7654d6,#2a1b5e 62%,#160f36);display:flex;align-items:center;justify-content:center;color:#ffe3a0;font-size:64px}',
'.v3-g{position:absolute;top:0;bottom:0;left:-50%;width:200%;background:linear-gradient(105deg,transparent 42%,rgba(255,255,255,.22) 50%,transparent 58%)}',
'.v3-x{position:absolute;top:10px;right:12px;width:38px;height:38px;border:0;border-radius:12px;background:#ffffff1c;color:#fff;font-size:22px}',
'.v3-h{position:absolute;left:0;right:0;bottom:18px;text-align:center;color:#fff9;font:12px sans-serif;pointer-events:none}'
].join('');
document.head.appendChild(css);
function view(url){
 var v=document.createElement('div');v.className='v3';
 v.innerHTML='<div class="v3-c"><div class="v3-f"><img draggable="false"><div class="v3-g"></div></div><div class="v3-b">\u2726</div></div><button class="v3-x">\u00D7</button><div class="v3-h">Крути пальцем \u00B7 двойное нажатие приближает</div>';
 var c=v.firstChild,g=v.querySelector('.v3-g');v.querySelector('img').src=url;
 var W=(window.Telegram||{}).WebApp,sw=false;
 try{if(W.isVerticalSwipesEnabled){W.disableVerticalSwipes();sw=true}}catch(e){}
 var rx=0,ry=0,s=1,pts={},raf=0,moved=0,onCard=false,last=0,dist=0;
 function draw(){
  raf=0;
  c.style.transform='scale('+s+') rotateX('+rx+'deg) rotateY('+ry+'deg)';
  var a=((ry%360)+540)%360-180;
  g.style.transform='translateX('+Math.max(-40,Math.min(40,a*.8-rx))+'%)';
 }
 function plan(){if(!raf)raf=requestAnimationFrame(draw)}
 function close(){v.remove();if(sw)try{W.enableVerticalSwipes()}catch(e){}}
 function gap(){var k=Object.keys(pts);return k.length<2?0:Math.hypot(pts[k[0]].x-pts[k[1]].x,pts[k[0]].y-pts[k[1]].y)}
 v.onpointerdown=function(e){
  if(e.target.closest('.v3-x'))return;
  if(!Object.keys(pts).length){moved=0;onCard=!!e.target.closest('.v3-c')}
  pts[e.pointerId]={x:e.clientX,y:e.clientY};dist=gap();
  c.classList.remove('s');
  try{v.setPointerCapture(e.pointerId)}catch(x){}
 };
 v.onpointermove=function(e){
  var q=pts[e.pointerId];if(!q)return;
  var dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;
  moved+=Math.abs(dx)+Math.abs(dy);
  if(Object.keys(pts).length>1){
   var d=gap();if(dist)s=Math.max(.8,Math.min(2.4,s*d/dist));dist=d;
  }else{ry+=dx*.6;rx=Math.max(-35,Math.min(35,rx-dy*.4))}
  plan();
 };
 v.onpointerup=v.onpointercancel=function(e){
  if(!pts[e.pointerId])return;
  delete pts[e.pointerId];dist=0;
  if(Object.keys(pts).length)return;
  if(moved<10&&onCard){var now=Date.now();if(now-last<320){s=s>1.2?1:1.6;last=0}else last=now}
  c.classList.add('s');rx=0;ry=Math.round(ry/180)*180;plan();
 };
 v.onclick=function(e){
  e.stopPropagation();
  if(e.target.closest('.v3-x')||(moved<10&&!onCard))close();
 };
 document.body.appendChild(v);draw();
}
window.addEventListener('click',function(e){
 var el=e.target.closest&&e.target.closest('#pk .pk-c.pkon');
 if(!el)return;
 var img=el.querySelector('.pk-f img');if(!img)return;
 e.stopImmediatePropagation();e.preventDefault();view(img.src);
},true);
})();
/*AVM*/
;(function(){
var f=window.fetch;
window.fetch=function(url){
  var p=f.apply(this,arguments);
  if(String(url&&url.url||url).indexOf('supabase.co')<0)return p;
  return p.then(function(r){
    return r.clone().text().then(function(t){
      if(t.indexOf('"avmap"')<0)return r;
      var j=JSON.parse(t),d=j.data||j;
      (d.listings||[]).forEach(function(l){l.avatar=d.avmap[l.sid]||null});
      delete d.avmap;
      return new Response(JSON.stringify(j),{status:r.status,headers:{'Content-Type':'application/json'}});
    }).catch(function(){return r});
  });
};
})();
/*IDZ*/
;(function(){
var f=window.fetch;
window.fetch=function(url){
  var p=f.apply(this,arguments);
  if(String(url&&url.url||url).indexOf('supabase.co')<0)return p;
  return p.then(function(r){
    return r.clone().text().then(function(t){
      if(t.indexOf('"idz"')<0)return r;
      var j=JSON.parse(t),d=j.data||j,ids=[];
      for(var k in d.idz)d.idz[k].split('|').forEach(function(n){ids.push(k+n)});
      ids.sort();d.ids=ids;
      if(d.own&&d.profile)d.profile.owned=ids.slice();
      delete d.idz;delete d.own;
      return new Response(JSON.stringify(j),{status:r.status,headers:{'Content-Type':'application/json'}});
    }).catch(function(){return r});
  });
};
})();
/*PKS*/
;(function(){
var real=window.fetch,map;
function code(s){var h=0;for(var i=0;i<s.length;i++)h=(h*131+s.charCodeAt(i))%16777216;return btoa(String.fromCharCode(h>>16,(h>>8)&255,h&255))}
window.fetch=function(u,o){
 var b=o&&o.body,j;
 if(String(u).indexOf('/clever-service')<0||typeof b!=='string'||b.indexOf('"pack5"')<0)return real.apply(this,arguments);
 try{j=JSON.parse(b)}catch(e){}
 if(!j||j.op!=='pack5')return real.apply(this,arguments);
 if(!map){map={};CARDS.forEach(function(c){map[code(c.id)]=c.id})}
 j.value+='#c';
 return real.call(this,u,Object.assign({},o,{body:JSON.stringify(j)})).then(function(r){
  return r.text().then(function(x){
   try{var d=JSON.parse(x);if(d.k){d.cards=d.k.split(',').map(function(s){return{card:map[s.slice(0,4)],qty:+s.slice(4)}});delete d.k;x=JSON.stringify(d)}}catch(e){}
   return new Response(x,{status:r.status,headers:{'Content-Type':'application/json'}})})})};
})();
/*PKUI*/
;(function(){
var s=document.createElement('style');
s.textContent=`
#pk{--w:min(29vw,19vh);gap:18px;background:radial-gradient(75% 45% at 50% 44%,#232a44,transparent),#0a0b12}
#pk:before{content:"НОВЫЙ ПАК";font:700 12px/1 sans-serif;letter-spacing:6px;color:#8e95a5}
#pk>.pk-x{border-radius:50%;background:#ffffff0d}
#pk .pk-g{display:grid;grid-template-columns:repeat(3,var(--w));grid-auto-rows:calc(var(--w) * .75 + 5px);column-gap:8px;width:auto;max-width:none}
#pk .pk-br{display:none}
#pk .pk-g>:nth-child(1){grid-area:1/1/3/2}
#pk .pk-g>:nth-child(2){grid-area:1/3/3/4}
#pk .pk-g>:nth-child(4){grid-area:2/2/4/3}
#pk .pk-g>:nth-child(6){grid-area:3/1/5/2}
#pk .pk-g>:nth-child(7){grid-area:3/3/5/4}
#pk .pk-c{width:var(--w);transform:none;transition:transform .12s}
#pk .pk-c:not(.pkon):active{transform:scale(.95)}
#pk .pk-c:before{box-shadow:0 0 26px 1px var(--g,transparent)}
#pk .pk-c.pkgl:before{opacity:.5}
#pk .pk-b{border:1px solid #c9a96a88;border-radius:12px;background:linear-gradient(160deg,#222842,#11131f 60%,#0d0e18);box-shadow:0 10px 22px #0009}
#pk .pk-b:before{inset:7px;border:1px solid #c9a96a33;border-radius:7px}
#pk .pk-b svg{width:46%;opacity:.75}
#pk .pk-f{border-radius:12px}
#pk>small{font-size:12px;color:#8e95a5;opacity:1!important}
#pk>.pk-btn{width:min(70vw,260px);padding:14px;border-radius:30px;background:#eef0f7;color:#12131c;font:800 15px sans-serif;box-shadow:0 8px 24px #0008}
#pk>.pk-btn:active{transform:scale(.97)}
#pk.lite .pk-c:before{box-shadow:0 0 0 2px var(--g,transparent)}
`;
document.head.appendChild(s);
})();
/*FRS*/
;(function(){
var tried;
setInterval(function(){
 var w=(window.Telegram||{}).WebApp;
 if(document.hidden||!w||!w.initData)return;
 var c=localStorage.getItem('rzFrame'),s=localStorage.getItem('rzSent');
 if(c===s||c===tried)return;
 tried=c;
 fetch('https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:w.initData,op:'frame_set',value:c===null?null:'br'+c})})
 .then(function(r){return r.json()}).then(function(d){
  if(!d.ok)return;
  if(c===null)localStorage.removeItem('rzSent');else localStorage.setItem('rzSent',c);
  tried=undefined;
 }).catch(function(){});
},5000);
})();