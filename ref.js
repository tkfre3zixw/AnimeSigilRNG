(()=>{
if(window.__ref)return;window.__ref=1;
const U='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const W=()=>(window.Telegram||{}).WebApp||{};
const user=()=>(W().initDataUnsafe||{}).user||{};
const api=()=>fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:W().initData||'',op:'ref'})}).then(r=>r.json());
const T=[[1,'Первая связь','#c96f6f','#ffe3d6','#6e3038'],[5,'Команда','#7fa3c4','#e4f1ff','#33475f'],[10,'Отряд','#7d9b76','#e3f0d8','#37492f'],[25,'Гильдия','#d98a6c','#ffe6c4','#7a3527'],[50,'Клан','#a8403f','#f3c9bd','#43161c'],[100,'Альянс','#c9a25c','#fff0c2','#6b4a24'],[250,'Легион','#9d86c4','#efe4ff','#2f5d52'],[500,'Король гильдии','#8f7ae0','#f1e6ff','#2a2050']];
const K='#2b2236';
const S=(d,f,w,x)=>'<path d="'+d+'" fill="'+f+'" stroke="'+K+'" stroke-width="'+(w==null?.6:w)+'" stroke-linejoin="round" '+(x||'')+'/>';
const L=(d,c,w,x)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(x||'')+'/>';
const O=(r,w,c,x)=>'<circle cx="50" cy="50" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+(x||'')+'/>';
const D=(x,y,r,f,w)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(w?' stroke="'+K+'" stroke-width="'+w+'"':'')+'/>';
const G=(x,y,a,s,h)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+h+'</g>';
const pt=(a,r)=>[+(50+r*Math.cos(a*Math.PI/180)).toFixed(2),+(50+r*Math.sin(a*Math.PI/180)).toFixed(2)];
const A=(a,r,s,h,rot)=>{const p=pt(a,r);return G(p[0],p[1],rot==null?a+90:rot,s,h)};
const star=(x,y,s,f)=>G(x,y,0,s,'<path d="M0-5L1.3-1.3L5 0L1.3 1.3L0 5L-1.3 1.3L-5 0L-1.3-1.3Z" fill="'+f+'"/>');
const mirror=h=>'<g transform="matrix(-1 0 0 1 100 0)">'+h+'</g>';
function parts(i){
 const c=T[i][2],hi=T[i][3],dk=T[i][4];let b='',f='',k,j;
 if(i===0){
  [['#c96f6f',0],['#f1dcc0',Math.PI]].forEach(s=>{let d='';for(k=0;k<=180;k++){const p=pt(k*2,39+2*Math.sin(k*2*Math.PI/180*12+s[1]));d+=(k?'L':'M')+p[0]+' '+p[1]}f+=L(d,K,2.2)+L(d,s[0],1.2)});
  f+=L('M60 5C73 6 83 12 89 23','#bcd8ff',1.6,'opacity=".7"')+L('M64 9C74 10 82 15 87 22','#fff',.6)+D(89,23,2.2,'#fff',.6)+star(16,20,.8,hi)+star(10,34,.45,'#bcd8ff')+star(91,70,.6,hi);
  const bow=S('M0 0C-4-8-14-6-12 0C-14 6-4 7 0 0Z',c,.8)+L('M-2-1C-5-4-9-4-10-1',hi,.6);
  f+=G(50,89,0,1,L('M-1 1C-5 6-2 9-9 13',K,2.4)+L('M-1 1C-5 6-2 9-9 13',c,1.4)+L('M1 1C5 6 2 9 9 13',K,2.4)+L('M1 1C5 6 2 9 9 13',c,1.4)+bow+'<g transform="scale(-1 1)">'+bow+'</g>'+D(0,0,2.6,'#f1dcc0',.8)+D(-9,13,1.2,hi,.5)+D(9,13,1.2,hi,.5));
 }
 if(i===1){
  [150,30,225,315,118,62].forEach((a,n)=>{f+=A(a,43,n>3?.7:1,S('M0 0C-5-3-4-9 0-12C4-9 5-3 0 0Z','#7f9f6a',.6)+L('M0-1V-9',hi,.4),a+90+(n%2?35:-35))});
  [190,270,350].forEach(a=>{f+=A(a,40,1.05,S('M0-7L1.7-1.7L7 0L1.7 1.7L0 7L-1.7 1.7L-7 0L-1.7-1.7Z','#c5ced8',.7)+L('M0-5.5V-1.5M5.5 0H1.5',hi,.5)+D(0,0,1.5,K))});
  f+=S('M64 86C74 90 82 84 93 88L88 91L95 97C82 94 74 101 62 93Z','#3f5573',.7)+S('M36 86C28 90 20 88 12 95L18 95L15 100C24 96 30 97 38 93Z','#33475f',.7);
  f+=S('M36 83H64Q68 83 68 87V93Q68 97 64 97H36Q32 97 32 93V87Q32 83 36 83Z','#c5ced8',.9)+L('M35 85H62','#fff',.6);
  f+=L('M50 90c1.6 0 1.6 2.4-.3 2.4c-2.9 0-3.1-4.5.3-5c4.6-.5 6.2 5.6 1 7.2c-2.1.6-4.6 0-6.1-1.5l-3.2 1.5 1-3.6',K,1);
  [[35.5,86.5],[35.5,93.5],[64.5,86.5],[64.5,93.5]].forEach(p=>f+=D(p[0],p[1],.9,K));
 }
 if(i===2){
  let l='',r='';
  for(j=0;j<8;j++){const a=104+j*13,s=1.15-j*.055;const feather=col=>A(a,39.5,s,S('M-3 0C-5-7-2-12 4-16C5-9 4-3 3 0Z',col,.7)+L('M0-1Q-1-7 2-12',K,.35),a+120);l+=feather(j%2?'#e4e8ee':'#cdd4de');r+=feather(j%2?'#6f86ad':'#5b719a')}
  f+=l+mirror(r);
  const blade=S('M-1.2 5V-12L0-16L1.2-12V5Z','#d5dbe4',.6)+L('M-1 -9L1-7M-1-4L1-2',K,.35)+S('M-3.5 5H3.5V7H-3.5Z','#8a6a50',.5)+S('M-1.3 7H1.3V12H-1.3Z',dk,.5);
  f+=G(50,10,48,.95,blade)+G(50,10,-48,.95,blade)+D(50,10,3,'#e4e8ee',.8)+D(50,10,1.2,c);
  f+=S('M44 86L50 83L56 86L54 94L50 97L46 94Z','#6d8763',.9)+L('M46.5 90Q49 86 50 91Q51 86 53.5 90',hi,.9);
 }
 if(i===3){
  for(k=0;k<16;k++){const a=k*22.5,big=a>40&&a<140,s=(k%2?.65:.95)+(big?.15:0);f+=A(a,40,s,S('M0 1C-4.5-1-4.5-7 0-13C0-8 5-8 3.5-3C6-5 6-1 3.5 1Z',k%2?c:'#c4654f',.6)+'<path d="M0 0C-2-1-2-4 0-6C.5-4 2.5-3 1.5 0Z" fill="'+hi+'"/>',a+90+18)}
  f+=O(39,1,hi,'stroke-dasharray="2 8"');
  f+=D(50,89,10,'#f4e3d3',1)+O(0,0,c)+'<circle cx="50" cy="89" r="8" fill="none" stroke="'+c+'" stroke-width=".7"/>';
  f+=S('M44 93C42 86 46 82 52 83C49 85 50 87 53 86C57 82 59 85 57 88L54 89C57 92 53 96 49 93L47 96L47 93Z','#b25a55',.5)+D(52,90,.8,'#f4e3d3');
  f+=star(50,8,1,hi)+star(38,11,.55,hi)+star(62,11,.55,hi);
 }
 if(i===4){
  [150,165,180,30,15,0].forEach(a=>{const left=a>90;f+=A(a,41,1,S('M0 0C-3.5-4-3-11 1-15C3.5-10 3.5-4 0 0Z','#3b3445',.6)+L('M0-1Q-.5-7 1-12','#8a7f9c',.4),a+90+(left?35:-35))});
  const tomoe=S('M0-2.2A2.2 2.2 0 1 0 2.2 0C2.6-3 0-5.5-4-5C-1.5-4.5 0-3.5 0-2.2Z',K,.2);
  f+=D(50,11,10.5,'#a8403f',1.2)+'<circle cx="50" cy="11" r="6" fill="none" stroke="'+K+'" stroke-width=".7"/>'+D(50,11,2.2,K);
  [0,120,240].forEach(a=>{f+=G(50,11,a,1,'<g transform="translate(0 -6) scale(.8)">'+tomoe+'</g>')});
  [205,335,235,305].forEach(a=>{f+=A(a,39,1,D(0,0,3.6,c,.7)+'<g transform="scale(.75)">'+tomoe+'</g>')});
  f+=S('M48.4 95H51.6L51 104H49Z','#8a6a50',.6)+S('M39 89C39 78 61 78 61 89Z','#a8403f',.9)+S('M39 89C40 97 46 98 50 98C54 98 60 97 61 89Z','#f1ece6',.9)+L('M42 86C44 82 48 81 52 81.5',hi,.7);
 }
 if(i===5){
  b+=[0,45,90,135,180,225,315].map(a=>A(a,40,1,S('M-1.5 0L-1-7H1L1.500 0Z','#a87b4f',.6)+D(0,-8.500,2.600,'#c49762',.7)+D(-.7,-9.2,.7,hi))).join('');
  f+=O(39,1.4,hi,'stroke-dasharray="2.5 2.5" opacity=".8"');
  f+=S('M29 15C33 7 67 7 71 15C67 22 33 22 29 15Z','#e0c274',.9)+S('M38 15C37-1 63-1 62 15C56 19 44 19 38 15Z','#ecd28a',.9)+S('M38.3 10C44 14 56 14 61.7 10L62 15C56 19 44 19 38 15Z','#b05550',.7)+L('M42 5C45 2 50 1.500 54 2.500M33 15H36M64 15H67','#fff0c2',.7);
  const bone=L('M40 83L60 97M60 83L40 97',K,4)+L('M40 83L60 97M60 83L40 97','#f1ece6',2.4);
  f+=bone+S('M43 88C43 79 57 79 57 88C57 91 55 92 54 93V96H46V93C45 92 43 91 43 88Z','#f1ece6',.9)+D(47,88,1.800,K)+D(53,88,1.800,K)+L('M48.500 94V96M51.500 94V96',K,.5);
 }
 if(i===6){
  f+=O(39,3.2,'#1d2528','stroke-dasharray="5.105 5.105"')+O(40.8,.6,hi,'opacity=".7"')+O(37.2,.6,hi,'opacity=".7"');
  [198,214,230,246,294,310,326,342].forEach((a,n)=>{const len=n%3===1?6:5;for(j=0;j<len;j++){const p=pt(a+(j%2?2.5:-2.5),42+j*2.1);f+=D(p[0],p[1],2.3-j*.28,j%2?'#c9b5e6':c,.4)}});
  [160,20,140,40].forEach(a=>{f+=A(a,43,1,S('M0 0C-5-2-5-8 0-11C5-8 5-2 0 0Z','#5f8f72',.6)+L('M0-1V-9',hi,.4))});
  f+=D(50,89,10,'#34323d',1.1)+'<circle cx="50" cy="89" r="8" fill="none" stroke="#c9ad6e" stroke-width="1.2"/>';
  [0,90,180,270].forEach(a=>{f+=G(50,89,a,1,S('M0-6C3-6 3-2.500 0-2.500C-3-2.500-3-6 0-6Z','#c9ad6e',.5))});
  f+=S('M48.500 86H51.500V92H48.500Z',K,.3)+S('M47 6C50 1 55 3 53 7C57 7 56 13 50 13C44 13 44 8 47 6Z','#c4654f',.8)+D(50,9,1.600,'#ffd9a0');
 }
 if(i===7){
  for(k=0;k<30;k++){const a=k*12,s=[1.15,.7,.9][k%3];b+=A(a,39,s,'<path d="M-4 2C-5-4 1-7-2-15C4-11 7-4 4 2Z" fill="'+(k%2?'#4b3a7a':'#2f2556')+'" stroke="#9c86f0" stroke-width=".5" opacity=".92"/>',a+90+24)}
  f+=O(39,1,'#d8c27e','stroke-dasharray="1 5"');
  const dagger=S('M-1.800 2V-13L0-18L1.800-13V2Z','#b9c4e8',.7)+L('M0-14V0','#6fd3ff',.7)+S('M-4.500 2H4.500L3 4.500H-3Z','#d8c27e',.6)+S('M-1.500 4.500H1.500V11H-1.500Z',K,.5)+D(0,12,1.600,'#d8c27e',.5);
  f+=G(50,90,58,.95,dagger)+G(50,90,-58,.95,dagger);
  f+=S('M45 85L50 82L55 85L53 95L50 98L47 95Z','#1a1433',.9)+'<path d="M46.500 88.500L49.300 90L46.800 90.600ZM53.500 88.500L50.700 90L53.200 90.600Z" fill="#8fe6ff"/>';
  f+=S('M35 16L31 1L42 8L50-5L58 8L69 1L65 16C55 13 45 13 35 16Z','#d8c27e',1)+L('M37 13C45 11 55 11 63 13','#fff0c2',.8)+D(31,1,1.600,'#fff0c2',.5)+D(50,-4,1.900,'#fff0c2',.5)+D(69,1,1.600,'#fff0c2',.5)+S('M50 3L53 8L50 12L47 8Z','#8f7ae0',.6)+D(41,11.500,1.500,'#b87886',.4)+D(59,11.500,1.500,'#b87886',.4);
 }
 const ring=O(39,5,K)+O(39,3.6,dk)+O(39.6,2,c)+O(40.4,.6,hi,'stroke-dasharray="34 28 12 48" stroke-linecap="round"')+O(35.6,.9,K)+O(35.6,.5,c);
 return b+ring+f;
}
const cache={};
const art=i=>cache[i]||(cache[i]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 112 112" width="448" height="448">'+parts(i)+'</svg>'));
window.refRing=id=>{const i=T.findIndex(t=>'ref'+t[0]===id);return i<0?'':'<span class="fg brf"><svg class="rzx" viewBox="4 4 92 92" overflow="visible"><image href="'+art(i)+'" x="-6" y="-6" width="112" height="112"/></svg></span>'};
const css=`
.ref-btn{grid-column:1/-1;height:44px;border-radius:12px;font-size:14px;font-weight:800;color:#fff;border:1px solid #b79bff77;background:linear-gradient(135deg,#3b2a6e,#1d4666)}
#rf{position:fixed;inset:0;z-index:99990;display:flex;align-items:flex-end;background:#05060de6;color:#fff;animation:rfa .2s}
#rf .s{width:100%;max-height:95%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:10px 14px calc(env(safe-area-inset-bottom) + 20px);border-radius:28px 28px 0 0;background:radial-gradient(100% 360px at 50% 0,#3b2d78,transparent),#10121d;border-top:1px solid #8b78ff66;animation:rfu .32s cubic-bezier(.2,.9,.3,1)}
#rf .grab{width:42px;height:4px;border-radius:4px;background:#ffffff33;margin:0 auto 10px}
#rf .h{display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:900}
#rf button{font-family:inherit;color:#fff;transition:transform .14s}#rf button:active{transform:scale(.95)}
#rf .x{width:34px;height:34px;border:0;border-radius:12px;background:#ffffff14;font-size:15px}
#rf .hero{display:flex;flex-direction:column;align-items:center;padding-top:8px}
#rf .av{position:relative;width:210px;height:210px}
#rf .av i{position:absolute;left:37px;top:37px;width:136px;height:136px;border-radius:50%;display:grid;place-items:center;font:normal 900 44px inherit;background:#252049 center/cover}
#rf .av img{position:relative;display:block;width:210px;height:210px}
#rf .nm{font-size:19px;font-weight:900;margin-top:4px}
#rf .goal{font-size:13px;opacity:.75;margin-top:2px}
#rf .bar{width:72%;height:8px;margin-top:9px;border-radius:9px;background:#ffffff17;overflow:hidden}
#rf .bar u{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#6fc3ff,#b98bff)}
#rf .g{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:14px}
#rf .f{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;padding:6px 0 7px;border-radius:16px;background:#191d31;border:1px solid #ffffff10;font-size:10px;font-weight:700}
#rf .f img{width:68px;height:68px;max-width:100%}
#rf .f.lock img{opacity:.55}#rf .f.lock{color:#9aa1b8}
#rf .f.ok{color:#7ee2a8;border-color:#7ee2a855}
#rf .f.sel{border-color:#b79bff;background:#2a2552}
#rf .rw{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
#rf .rw div{padding:11px 4px;border-radius:18px;text-align:center;border:1px solid #ffffff12;background:linear-gradient(170deg,#262b4a,#171a2b)}
#rf .rw em{display:block;font-style:normal;font-size:22px}#rf .rw b{display:block;font-size:15px;margin-top:3px}#rf .rw small{display:block;font-size:10px;opacity:.6;line-height:1.35}
#rf .st{display:flex;margin-top:10px;border-radius:18px;background:#ffffff0a;padding:9px 0}
#rf .st div{flex:1;text-align:center;font-size:11px;opacity:.85}#rf .st div+div{border-left:1px solid #ffffff12}#rf .st b{display:block;font-size:19px}
#rf .note{margin-top:9px;text-align:center;font-size:12px;opacity:.6}
#rf .act{position:sticky;bottom:0;display:flex;gap:8px;margin-top:12px}
#rf .act button{height:52px;border:0;border-radius:17px;font-weight:800;font-size:15px}
#rf .send{flex:1;background:linear-gradient(135deg,#6d4aff,#c04dff);box-shadow:0 6px 18px #7c4dff55}
#rf .copy{width:62px;background:#2a2f4a;font-size:20px!important}
#rf .won{margin-top:10px;padding:14px;border-radius:18px;border:1px solid #ffcf6a88;background:#3a2a1266;text-align:center;font-weight:800}
#rf .won img{width:72px;border-radius:10px;margin:8px 4px 0}
#rf .wait{padding:60px 0;text-align:center;opacity:.6}
@keyframes rfa{from{opacity:0}}@keyframes rfu{from{transform:translateY(80px);opacity:0}}
@media (prefers-reduced-motion:reduce){#rf,#rf *{animation:none!important;transition:none!important}}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
function render(body,d){
 const me=user(),link='https://t.me/AnimeSigilRNG_bot?startapp=r'+me.id;
 const k=T.findIndex(t=>t[0]>d.done);let sel=k<0?7:k;
 const won=d.got>0?'<div class="won">\uD83C\uDF81 Награда: +'+d.got+' \uD83D\uDC8E'+(d.cards&&d.cards.length?'<br>'+d.cards.map(c=>'<img src="cards/'+c.split('/').map(encodeURIComponent).join('/')+'">').join(''):'')+'</div>':'';
 body.innerHTML=won+'<div class="hero"><div class="av"><i></i><img alt=""></div><div class="nm"></div><div class="goal"></div><div class="bar"><u></u></div></div>'
 +'<div class="g">'+T.map((t,i)=>'<button class="f '+(d.done>=t[0]?'ok':'lock')+'" data-i="'+i+'"><img alt="" src="'+art(i)+'">'+(d.done>=t[0]?'\u2713 '+t[0]:'\uD83D\uDD12 '+t[0])+'</button>').join('')+'</div>'
 +'<div class="rw"><div><em>\uD83D\uDC8E</em><b>+'+d.friend+'</b><small>за каждого друга</small></div><div><em>\uD83C\uDCCF</em><b>+'+d.bonus+' \uD83D\uDC8E</b><small>и Celestial за троих<br>сейчас '+(d.done%3)+'/3</small></div><div><em>\u2B50</em><b>5%</b><small>с донатов друга кристаллами</small></div></div>'
 +'<div class="st"><div><b>'+d.done+'</b>засчитано</div><div><b>'+d.waiting+'</b>ждём</div><div><b>'+d.percent+'</b>\uD83D\uDC8E с донатов</div></div>'
 +'<div class="note">Друг засчитается, когда откроет '+d.packs+' паков</div>'
 +'<div class="act"><button class="send">\u2708\uFE0F Отправить другу</button><button class="copy">\uD83D\uDD17</button></div>';
 const q=s=>body.querySelector(s),ava=q('.av i');
 if(me.photo_url)ava.style.backgroundImage='url("'+me.photo_url+'")';else ava.textContent=(me.first_name||'?')[0];
 const show=i=>{sel=i;const t=T[i],ok=d.done>=t[0];q('.av img').src=art(i);q('.nm').textContent=t[1];q('.goal').textContent=ok?'Открыта \u2713 Надеть можно в «Рамках»':'Пригласи ещё '+(t[0]-d.done)+' из '+t[0];q('.bar u').style.width=Math.min(100,d.done/t[0]*100)+'%';body.querySelectorAll('.f').forEach((b,n)=>b.classList.toggle('sel',n===i))};
 body.querySelectorAll('.f').forEach(b=>b.onclick=()=>{try{W().HapticFeedback.selectionChanged()}catch(e){}show(+b.dataset.i)});
 show(sel);
 q('.send').onclick=()=>{const u='https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent('Залетай в AnimeSigilRNG, собирай аниме-карты!');try{W().openTelegramLink(u)}catch(e){window.open(u)}};
 q('.copy').onclick=e=>{const b=e.currentTarget;(navigator.clipboard?navigator.clipboard.writeText(link):Promise.reject()).then(()=>{b.textContent='\u2713'}).catch(()=>prompt('Твоя ссылка',link))};
}
function open(){
 const o=document.createElement('div');o.id='rf';
 o.innerHTML='<div class="s"><div class="grab"></div><div class="h">Пригласить друга<button class="x">\u2715</button></div><div class="body"><div class="wait">Загрузка...</div></div></div>';
 o.onclick=e=>{if(e.target===o||e.target.closest('.x'))o.remove()};
 document.body.appendChild(o);
 const body=o.querySelector('.body'),key='rfC'+user().id;
 let c=null;try{c=JSON.parse(localStorage.getItem(key))}catch(e){}
 if(c)render(body,c.d);
 if(c&&Date.now()-c.t<600000)return;
 api().then(d=>{
  if(!d.ok||d.done===undefined)throw 0;
  localStorage.setItem(key,JSON.stringify({t:Date.now(),d:Object.assign({},d,{got:0,cards:[]})}));
  if(d.got>0&&typeof sync==='function')sync();
  if(!c||d.got>0||d.done!==c.d.done||d.waiting!==c.d.waiting||d.percent!==c.d.percent)render(body,d);
 }).catch(()=>{if(!c)body.innerHTML='<div class="wait">Сервер не отвечает, попробуй позже</div>'});
}
const pf=document.getElementById('pf-body');
function add(){
 const hero=pf.querySelector('.pf-hero'),acts=hero&&hero.querySelector('.so-acts');
 if(!acts||!hero.querySelector('.pf-pen')||acts.querySelector('.ref-btn'))return;
 const b=document.createElement('button');b.className='ref-btn';b.textContent='\uD83D\uDC65 Пригласить друга';b.onclick=open;acts.appendChild(b);
}
if(pf){new MutationObserver(add).observe(pf,{childList:true,subtree:true});add()}
if(/^r\d+$/.test((W().initDataUnsafe||{}).start_param||'')&&!localStorage.getItem('rfS'+user().id))setTimeout(()=>api().then(d=>{if(d.ok)localStorage.setItem('rfS'+user().id,'1')}).catch(()=>{}),6000);
})();