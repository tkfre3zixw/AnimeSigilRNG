(function(){
if(typeof renderInventory!=='function'||typeof V==='undefined'||typeof CARDS==='undefined')return;
var view=document.querySelector('section[data-view="inventory"]'),scroll=document.getElementById('invScroll'),grid=document.getElementById('grid');
if(!view||!scroll||!grid)return;
var orig=renderInventory,tab='mine',sheetSort='prog',sheetQ='';
try{tab=localStorage.getItem('nxTab')||'mine'}catch(e){}

var css=document.createElement('style');
css.textContent=[
'.nx-on .iv-hero,.nx-on #invPacks,.nx-on #ivStatus,.nx-on .iv-sticky,.nx-on .iv-toolbar,.nx-on .iv-bar{display:none!important}',
'#nx{padding:10px 12px 4px;display:flex;flex-direction:column;gap:10px}',
'#nx-pack{display:flex;align-items:center;gap:12px;width:100%;padding:12px;border:1px solid #2a2f3d;border-radius:18px;background:linear-gradient(135deg,#1d2130,#151823);color:#eef0f7;text-align:left}',
'.nx-ava{width:52px;height:52px;border-radius:50%;flex:none;overflow:hidden;background:#262b39;display:flex;align-items:center;justify-content:center;font-size:20px;color:#8e95a5}',
'.nx-ava img{width:100%;height:100%;object-fit:cover}',
'.nx-mid{flex:1;min-width:0}.nx-mid b{display:block;font-size:16px}.nx-mid small{display:block;color:#8e95a5;font-size:12px;margin-top:2px}',
'.nx-line{display:block;height:5px;border-radius:5px;background:#2a2f3d;margin-top:7px;overflow:hidden}.nx-line i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#f472b6)}',
'#nx-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:14px;background:#161922}',
'#nx-tabs button{border:0;border-radius:11px;padding:10px 2px;background:transparent;color:#8e95a5;font-weight:700;font-size:13px}',
'#nx-tabs button.on{background:#eef0f7;color:#12131c}',
'#nx-find{display:flex;gap:8px}#nx-find .sbox{flex:1;margin:0;min-width:0}#nx-find #invSort{flex:none}',
'#nx-info{display:flex;align-items:center;justify-content:space-between;color:#8e95a5;font-size:12px}#nx-info div{display:flex;gap:6px}',
'#nx-sell{display:none}#nx-sell.on{display:block}#nx-sell #sellDupesBtn{width:100%!important;padding:13px!important;margin:0!important}',
'#grid.nx-album{display:flex!important;flex-direction:column;gap:10px;padding:8px 12px 24px}',
'.nx-ch{background:#161922;border-radius:14px;padding:10px}.nx-ch header{display:flex;justify-content:space-between;font-size:14px;font-weight:700;margin-bottom:8px;color:#eef0f7}.nx-ch header span{color:#8e95a5}.nx-ch.full header span{color:#f59e0b}',
'.nx-row{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}',
'.nx-slot{aspect-ratio:2/3;border-radius:7px;border:1.5px solid var(--rc);overflow:hidden;background:#1d2130;display:flex;align-items:center;justify-content:center}',
'.nx-slot.no{border-style:dashed;opacity:.35}.nx-slot img{width:100%;height:100%;object-fit:cover}.nx-slot i{width:7px;height:7px;border-radius:50%;background:var(--rc)}',
'.nx-empty{grid-column:1/-1;text-align:center;color:#8e95a5;padding:48px 20px;line-height:1.6}',
'#nx-bg{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9998;display:none}#nx-bg.on{display:block}',
'#nx-sheet{position:fixed;left:0;right:0;bottom:0;max-height:80vh;z-index:9999;background:#161922;border-radius:22px 22px 0 0;padding:14px 14px 28px;display:none;flex-direction:column;gap:10px;color:#eef0f7}#nx-sheet.on{display:flex}',
'#nx-q{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid #2a2f3d;background:#0d0f14;color:#eef0f7;font-size:15px}',
'#nx-sorts{display:flex;gap:6px}#nx-sorts button{border:0;border-radius:20px;padding:8px 14px;background:#262b39;color:#8e95a5;font-weight:700}#nx-sorts button.on{background:#eef0f7;color:#12131c}',
'#nx-list{overflow-y:auto;display:flex;flex-direction:column;gap:6px}#nx-list h4{margin:8px 2px 2px;font-size:12px;color:#8e95a5}',
'.nx-item{display:flex;align-items:center;gap:12px;padding:9px;border-radius:14px;border:1px solid transparent;background:#1d2130;color:#eef0f7;text-align:left;width:100%}.nx-item.on{border-color:#f59e0b}',
'.nx-badge{font-size:11px;color:#f472b6;font-weight:700}'
].join('');
document.head.appendChild(css);

var box=document.createElement('div');box.id='nx';
box.innerHTML='<button id="nx-pack" type="button"></button><div id="nx-tabs"></div><div id="nx-find"></div><div id="nx-sell"></div><div id="nx-info"></div>';
scroll.insertBefore(box,scroll.firstChild);
var find=box.querySelector('#nx-find');
['invSearchBox','invSort'].forEach(function(id){var el=document.getElementById(id);if(el)find.appendChild(el)});
var sellBtn=document.getElementById('sellDupesBtn');if(sellBtn)box.querySelector('#nx-sell').appendChild(sellBtn);
var bg=document.createElement('div');bg.id='nx-bg';
var sheet=document.createElement('div');sheet.id='nx-sheet';
sheet.innerHTML='<input id="nx-q" placeholder="Поиск пака" autocomplete="off"><div id="nx-sorts"></div><div id="nx-list"></div>';
document.body.appendChild(bg);document.body.appendChild(sheet);
view.classList.add('nx-on');

function have(cards){return cards.filter(function(c){return owned(c)>0}).length}
function packs(){
 var a=PACKS.filter(function(p){return !p.hidden&&(p.id!=='classic_old'||have(p.cards)>0)});
 if(a.length>1)a=[{id:'all',name:'Все карты',cards:CARDS}].concat(a);
 return a}
function packInfo(){
 if(V.pack==='all')return {id:'all',name:'Все карты',cards:CARDS};
 return PACK_BY_ID[V.pack]}
var NXI={
 all:'<rect x="4" y="8" width="11" height="13" rx="2"/><path d="M9 5h9a2 2 0 012 2v10"/>',
 winter:'<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/>',
 reborn:'<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6-4.4-4.2 6-.8z"/>'};
function look(p){
 if(p.id==='all')return {i:NXI.all,a:'#4c2f9e',b:'#a855f7',k:'all'};
 if(/winter/i.test(p.name))return {i:NXI.winter,a:'#12497a',b:'#4cc3ee',k:p.name};
 if(/reborn/i.test(p.name))return {i:NXI.reborn,a:'#9a2f12',b:'#f59e0b',k:p.name};
 return {i:NXI.all,a:'#2b3142',b:'#5b657d',k:p.name}}
function theme(p){var l=look(p);return "--c1:"+l.a+";--c2:"+l.b+";--cover:url('covers/"+encodeURIComponent(l.k)+".jpg')"}
function ava(p){return '<span class="nx-ava"><svg viewBox="0 0 24 24">'+look(p).i+'</svg></span>'}

function mid(p){
 var n=have(p.cards),t=p.cards.length,nw=p.cards.filter(isNew).length;
 return '<span class="nx-mid"><b>'+esc(p.name)+'</b><small>'+n+' / '+t+' · '+Math.round(n/t*100)+'%'+(nw?' <span class="nx-badge">Новых: '+nw+'</span>':'')+'</small><span class="nx-line"><i style="width:'+(n/t*100)+'%"></i></span></span>'}
function empty(t){return '<div class="nx-empty">'+t+'</div>'}
function pass(c){
 if(V.rar.length&&V.rar.indexOf(c.rarity)<0)return false;
 if(invQ&&!matches(c,invQ))return false;
 return true}

function album(cards){
 var map=new Map();
 cards.forEach(function(c){if(!map.has(c.name))map.set(c.name,[]);map.get(c.name).push(c)});
 var groups=Array.from(map.entries()).filter(function(g){return !invQ||g[1].some(function(c){return matches(c,invQ)})});
 groups.sort(function(a,b){return have(b[1])/b[1].length-have(a[1])/a[1].length||a[0].localeCompare(b[0])});
 var html=groups.map(function(g){
  var list=g[1].slice().sort(function(a,b){return RI[a.rarity]-RI[b.rarity]}),n=have(list);
  var mine=list.filter(function(c){return owned(c)>0}),best=mine[mine.length-1];
  var dots=list.map(function(c){return '<i class="'+(owned(c)>0?'on':'')+'" style="--rc:'+RCOL[c.rarity]+'"></i>'}).join('');
  return '<button type="button" class="nx-c'+(n?'':' none')+(n===list.length?' full':'')+'" data-nxchar="'+esc(g[0])+'" style="--rc:'+(best?RCOL[best.rarity]:'#2a2f3d')+'"><span class="nx-pic">'+(best?'<img loading="lazy" src="'+esc(imgUrl(best))+'" alt="">':'<em>?</em>')+'<u>'+n+'/'+list.length+'</u></span><b>'+esc(g[0])+'</b><span class="nx-dots">'+dots+'</span></button>'}).join('');
 navList=[];
 return {html:html||empty('Никого не нашлось'),count:groups.length}}

var st2=document.createElement('style');
st2.textContent=[
'.nx-ava{border:2px solid #3a4052;box-sizing:border-box}.nx-ava img.z{transform:scale(2.1);transform-origin:50% 26%}',
'#grid.nx-album{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 8px;align-items:start;padding:8px 12px 24px}',
'#grid.nx-album .nx-empty{grid-column:1/-1}',
'.nx-c{border:0;background:none;padding:0;min-width:0;color:#eef0f7;text-align:center}',
'.nx-pic{display:block;position:relative;aspect-ratio:2/3;border-radius:12px;overflow:hidden;border:2px solid var(--rc);background:#1a1e29}',
'.nx-pic img{width:100%;height:100%;object-fit:cover;display:block}.nx-pic em{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:30px;color:#3a4052}',
'.nx-pic u{position:absolute;top:5px;right:5px;text-decoration:none;font-size:11px;font-weight:800;padding:2px 7px;border-radius:9px;background:rgba(10,11,16,.8)}',
'.nx-c.full .nx-pic u{background:#f59e0b;color:#12131c}.nx-c.none{opacity:.55}',
'.nx-c>b{display:block;font-size:12px;margin:6px 0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.nx-dots{display:flex;gap:3px;padding:0 4px}.nx-dots i{flex:1;height:4px;border-radius:4px;background:#2a2f3d}.nx-dots i.on{background:var(--rc)}',
'#nx-cs{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.7);display:none;align-items:flex-end}#nx-cs.on{display:flex}',
'#nx-cp{width:100%;max-height:85vh;overflow-y:auto;background:#161922;border-radius:22px 22px 0 0;padding:16px 14px 32px;color:#eef0f7}',
'#nx-cp h3{margin:0 0 12px;display:flex;justify-content:space-between;font-size:18px}#nx-cp h3 span{color:#8e95a5}',
'#nx-cg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
'.nx-v{text-align:center;font-size:11px;font-weight:700;color:var(--rc)}.nx-v .nx-pic{margin-bottom:4px}.nx-v.no .nx-pic{border-style:dashed;opacity:.45}',
'#nx-sheet{max-height:88vh;padding-top:18px}',
'.nx-title{font-size:18px;font-weight:800}',
'.nx-ban{position:relative;flex:none;width:100%;border:2px solid #262b39;border-radius:18px;background:linear-gradient(120deg,#232838,#181b26);padding:14px;color:#eef0f7;text-align:left;overflow:hidden}',
'.nx-ban.on{border-color:#f59e0b;box-shadow:0 0 16px rgba(245,158,11,.3)}',
'.nx-top{display:flex;align-items:center;gap:12px;min-height:92px;padding-right:128px}',
'.nx-fan{position:absolute;right:16px;top:14px;width:112px;height:92px}',
'.nx-fan img{position:absolute;width:56px;height:84px;object-fit:cover;border-radius:8px;border:1.5px solid var(--rc);top:4px;left:28px;background:#1a1e29}',
'.nx-fan img:nth-child(1){transform:translateX(-28px) rotate(-11deg)}.nx-fan img:nth-child(3){transform:translateX(28px) rotate(11deg)}.nx-fan img.no{filter:brightness(.3) grayscale(1)}',
'.nx-rar{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px}.nx-rar span{font-size:11px;font-weight:700;padding:3px 8px;border-radius:8px;background:#10121a;color:var(--rc)}'
].join('');
document.head.appendChild(st2);

var oldCs=document.getElementById('nx-cs');if(oldCs)oldCs.remove();
var cs=document.createElement('div');cs.id='nx-cs';document.body.appendChild(cs);
var chList=[],chAt=0;
function pic(c){return owned(c)>0?'<img src="'+esc(imgUrl(c))+'" alt="">':'<span class="nxd-lock">'+LOCK_ICON+'</span>'}
function pick(i){
 chAt=(i+chList.length)%chList.length;
 var c=chList[chAt],n=owned(c),ch=c.chance;
 cs.querySelector('#nx-cp').style.setProperty('--rc',RCOL[c.rarity]);
 var card=cs.querySelector('.nxd-card');
 card.className='nxd-card'+(n?'':' no');card.dataset.id=c.id;
 card.innerHTML=pic(c)+(n?'':'<small>Ещё не выбита</small>');
 if(card.animate)card.animate([{opacity:0,transform:'scale(.93)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
 cs.querySelector('.nxd-meta').innerHTML='<b>'+RNAME[c.rarity]+'</b><span>#'+pad(c.num)+(ch?' · шанс '+(ch<1?ch.toFixed(2):ch.toFixed(1))+'%':'')+(n?' · у тебя ×'+n:'')+'</span>';
 cs.querySelector('.nxd-go').dataset.id=c.id;
 cs.querySelector('.nxd-go').textContent=n?'Открыть карту':'Подробнее';
 cs.querySelectorAll('[data-nxi]').forEach(function(b,k){b.classList.toggle('on',k===chAt)})}
grid.addEventListener('click',function(e){
 var b=e.target.closest('[data-nxchar]');if(!b)return;
 var name=b.dataset.nxchar;
 chList=scope().filter(function(c){return c.name===name}).sort(function(a,z){return RI[a.rarity]-RI[z.rarity]});
 navList=chList.filter(function(c){return owned(c)>0}).map(function(c){return c.id});
 var n=have(chList),best=0;
 chList.forEach(function(c,i){if(owned(c)>0)best=i});
 cs.innerHTML='<div id="nx-cp"><div class="nxd-head"><div><h3>'+esc(name)+'</h3><span>Собрано '+n+' из '+chList.length+'</span></div><button type="button" class="nxd-x">✕</button></div>'
  +'<div class="nxd-stage"><button type="button" class="nxd-ar" data-step="-1">‹</button><div class="nxd-card" data-act="iv-card"></div><button type="button" class="nxd-ar" data-step="1">›</button></div>'
  +'<div class="nxd-meta"></div><div class="nxd-strip">'+chList.map(function(c,i){return '<button type="button" data-nxi="'+i+'" class="'+(owned(c)>0?'':'no')+'" style="--t:'+RCOL[c.rarity]+'"><span>'+pic(c)+'</span><i></i></button>'}).join('')+'</div>'
  +'<button type="button" class="nxd-go" data-act="iv-card"></button></div>';
 pick(best);cs.classList.add('on')});
cs.addEventListener('click',function(e){
 var s=e.target.closest('[data-nxi]');if(s){pick(+s.dataset.nxi);return}
 var a=e.target.closest('[data-step]');if(a){pick(chAt+Number(a.dataset.step));return}
 if(e.target===cs||e.target.closest('.nxd-x,[data-act="iv-card"]'))cs.classList.remove('on')});
var sx=null;
cs.addEventListener('touchstart',function(e){sx=e.target.closest('.nxd-stage')?e.touches[0].clientX:null},{passive:true});
cs.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>50)pick(chAt+(d<0?1:-1))});
var st4=document.createElement('style');
st4.textContent=[
 '#nx-cs #nx-cp{max-height:94vh;box-sizing:border-box;padding:14px 14px 22px;background:radial-gradient(120% 60% at 50% 32%,color-mix(in srgb,var(--rc) 26%,transparent),transparent 70%),#10121a}',
 '.nxd-head{display:flex;align-items:center;justify-content:space-between;gap:10px}.nxd-head h3{margin:0!important;display:block!important;font-size:21px}.nxd-head span{font-size:12px;color:#8e95a5}',
 '.nxd-x{width:36px;height:36px;flex:none;border:0;border-radius:50%;background:#ffffff14;color:#fff;font-size:15px}',
 '.nxd-stage{display:flex;align-items:center;justify-content:space-between;margin:14px 0 10px;touch-action:pan-y}',
 '.nxd-ar{width:36px;height:56px;flex:none;border:0;border-radius:12px;background:#ffffff0d;color:#fff;font-size:24px}',
 '.nxd-card{position:relative;height:min(42vh,340px);aspect-ratio:2/3;border-radius:18px;overflow:hidden;border:2px solid var(--rc);box-shadow:0 0 34px color-mix(in srgb,var(--rc) 45%,transparent),0 16px 30px #0009;background:#1a1e29}',
 '.nxd-card img{width:100%;height:100%;object-fit:cover;display:block}',
 '.nxd-card.no{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;box-shadow:none;background:linear-gradient(160deg,#1c2030,#12141d)}.nxd-card.no small{color:#8e95a5;font-size:13px}',
 '.nxd-lock{display:flex;align-items:center;justify-content:center}.nxd-lock svg{width:44%;max-width:44px;aspect-ratio:1;fill:none;stroke:#59607a;stroke-width:1.8}.nxd-card .nxd-lock svg{width:44px}',
 '.nxd-meta{text-align:center}.nxd-meta b{display:block;font-size:18px;color:var(--rc)}.nxd-meta span{font-size:12px;color:#8e95a5}',
 '.nxd-strip{display:flex;justify-content:center;gap:5px;margin:14px 0}',
 '.nxd-strip button{flex:1;min-width:0;max-width:48px;border:0;background:none;padding:0;transition:transform .18s}.nxd-strip button.on{transform:translateY(-5px)}',
 '.nxd-strip span{display:flex;align-items:center;justify-content:center;aspect-ratio:2/3;border-radius:8px;overflow:hidden;background:#1a1e29;border:1.5px solid #ffffff14}.nxd-strip img{width:100%;height:100%;object-fit:cover}',
 '.nxd-strip button.on span{border-color:#fff}.nxd-strip i{display:block;height:4px;border-radius:4px;margin-top:5px;background:var(--t)}.nxd-strip button.no i{opacity:.3}',
 '.nxd-go{width:100%;border:0;border-radius:15px;padding:14px;font-weight:800;font-size:15px;background:#eef0f7;color:#12131c}'
].join('');
document.head.appendChild(st4);

function draw(){
 sel.forEach(function(id){if(!owned(id))sel.delete(id)});
 if(picking&&tab==='album')tab='mine';
 var p=packInfo(),cards=scope();
 var mine=cards.filter(function(c){return owned(c)>0}),dupes=mine.filter(function(c){return owned(c)>1});
 box.querySelector('#nx-pack').style.cssText=theme(p);box.querySelector('#nx-pack').innerHTML=ava(p)+mid(p)+'<span>▾</span>';
 box.querySelector('#nx-tabs').innerHTML=[['mine','Мои · '+mine.length],['album','Альбом'],['dupes','Дубли · '+dupes.length]].map(function(t){return '<button type="button" data-nxtab="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+t[1]+'</button>'}).join('');
 var active=V.rar.length>0||V.sort!=='rdesc';
 var fb=document.getElementById('invSort');if(fb){fb.textContent=active?'⚙ •':'⚙';fb.classList.toggle('has',active)}
 box.querySelector('#nx-sell').classList.toggle('on',tab==='dupes'&&dupes.length>0);
 var info=box.querySelector('#nx-info'),tools='';
 if(tab==='album'){
  var a=album(cards);grid.className='nx-album';grid.innerHTML=a.html;
  info.innerHTML='<span>Персонажей: '+a.count+'</span>';
 }else{
  var list=(tab==='dupes'?dupes:mine).filter(pass);
  if(tab==='mine'&&(V.status==='fav'||V.status==='new'||V.status==='market'))list=list.filter(TESTS[V.status]);
  list.sort(compare);
  navList=list.map(function(c){return c.id});
  grid.className='grid c'+V.cols+(picking?' picking':'');
  grid.innerHTML=list.length?list.map(function(c,i){return invTile(c,i)}).join(''):empty(invQ||V.rar.length||V.status!=='all'?'Ничего не найдено<br><button class="btn" data-act="iv-reset">Сбросить фильтры</button>':tab==='dupes'?'Дублей пока нет':'Здесь появятся твои карты.<br>Крути рулетку!');
  tools='<button type="button" class="tb" data-act="iv-cols">▦ '+V.cols+'</button><button type="button" class="tb" data-act="iv-pick">'+(picking?'✕ Готово':'✓ Выбрать')+'</button>';
  info.innerHTML='<span>Карт: '+list.length+'</span><div>'+tools+'</div>';
 }
 renderTools()}

function drawSheet(){
 var a=packs().slice();
 sheet.querySelector('#nx-q').style.display=a.length>6?'':'none';
 sheet.querySelector('#nx-sorts').innerHTML='<span class="nx-title" style="flex:1">Выбор пака</span>';
 a=a.filter(function(p){return p.name.toLowerCase().indexOf(sheetQ)>=0});
 sheet.querySelector('#nx-list').innerHTML=a.map(function(p){
  return '<button type="button" class="nx-ban'+(V.pack===p.id?' on':'')+'" style="'+theme(p)+'" data-nxpack="'+esc(p.id)+'">'+ava(p)+mid(p)+'<span class="nx-check">'+(V.pack===p.id?'✓':'')+'</span></button>'}).join('')}

var st3=document.createElement('style');
st3.textContent=[
 '#nx-pack::before,.nx-ban::before{display:none!important}',
 '#nx-pack,.nx-ban{display:flex;align-items:center;gap:14px;box-sizing:border-box;width:100%;flex:none;color:#fff;text-align:left;border-radius:20px;background:linear-gradient(90deg,#0b0d12d9 20%,#0b0d1240),var(--cover) center/cover,linear-gradient(120deg,var(--c1),var(--c2))!important}',
 '#nx-pack{padding:14px}.nx-ban{padding:20px 14px;border:2px solid #ffffff14}.nx-ban.on{border-color:#fff;box-shadow:none}',
 '#nx-list{gap:10px}',
 '.nx-ava{width:54px;height:54px;border-radius:16px;border:1px solid #ffffff38;background:#ffffff1f;box-shadow:none}',
 '.nx-ava svg{width:28px;height:28px;fill:none;stroke:#fff;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
 '.nx-mid b{font-size:18px}.nx-mid small{color:#ffffffbf}.nx-badge{color:#fff;background:#ffffff26;padding:1px 7px;border-radius:8px;white-space:nowrap}',
 '.nx-line{background:#ffffff33}.nx-line i{background:#fff}',
 '.nx-check{width:24px;height:24px;flex:none;border-radius:50%;border:2px solid #ffffff59;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800}',
 '.nx-ban.on .nx-check{background:#fff;border-color:#fff;color:#12131c}'
].join('');
document.head.appendChild(st3);

function openSheet(on){bg.classList.toggle('on',on);sheet.classList.toggle('on',on);if(on){sheetQ='';sheet.querySelector('#nx-q').value='';drawSheet()}}

box.querySelector('#nx-pack').addEventListener('click',function(){openSheet(true)});
bg.addEventListener('click',function(){openSheet(false)});
sheet.querySelector('#nx-q').addEventListener('input',function(e){sheetQ=e.target.value.trim().toLowerCase();drawSheet()});
sheet.addEventListener('click',function(e){
 var s=e.target.closest('[data-nxsort]');if(s){sheetSort=s.dataset.nxsort;drawSheet();return}
 var p=e.target.closest('[data-nxpack]');if(!p)return;
 V.pack=p.dataset.nxpack;sel.clear();saveView();openSheet(false);renderInventory();scroll.scrollTop=0});
box.querySelector('#nx-tabs').addEventListener('click',function(e){
 var b=e.target.closest('[data-nxtab]');if(!b)return;
 tab=b.dataset.nxtab;picking=false;sel.clear();
 try{localStorage.setItem('nxTab',tab)}catch(x){}
 renderInventory();scroll.scrollTop=0});

renderInventory=function(animate){
 try{view.classList.add('nx-on');draw()}
 catch(e){console.error(e);view.classList.remove('nx-on');orig(animate)}};
renderInventory();
})();
/*NXFX*/
(function(){
var view=document.querySelector('section[data-view="inventory"]'),box=document.getElementById('nx'),grid=document.getElementById('grid'),sheet=document.getElementById('nx-sheet'),bg=document.getElementById('nx-bg'),cs=document.getElementById('nx-cs');
if(!view||!box||!grid||!sheet||!bg||!cs)return;
var s=document.createElement('style');
s.textContent=[
 '#nx-pack,.nx-ban{position:relative;isolation:isolate;overflow:hidden}',
 '#nx-pack::before,.nx-ban::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--art,none) center 22%/cover;opacity:.2;-webkit-mask-image:linear-gradient(90deg,transparent 10%,#000);mask-image:linear-gradient(90deg,transparent 10%,#000)}',
 '#nx-pack{border-color:#ffffff17;box-shadow:0 8px 24px #0006,inset 0 1px 0 #ffffff12}',
 '.nx-ava{box-shadow:0 0 0 3px #ffffff0d,0 4px 14px #0008}',
 '#nx-tabs{position:relative;isolation:isolate;border:1px solid #ffffff0d}',
 '#nx-tabs::before{content:"";position:absolute;z-index:-1;top:4px;bottom:4px;left:4px;width:calc((100% - 16px)/3);border-radius:11px;background:#eef0f7;box-shadow:0 4px 14px #0006;transform:translateX(calc(var(--i,0)*(100% + 4px)));transition:transform .32s cubic-bezier(.3,1.3,.5,1)}',
 '#nx-tabs button.on{background:transparent}#nx-tabs button{transition:color .25s}',
 '#nx-find .sbox input{border-radius:14px}#nx-find .sbox:focus-within{filter:brightness(1.25)}',
 '#nx button,.nx-ban,.nx-item,.nx-v,#grid .tile{transition:transform .18s ease,filter .18s;-webkit-tap-highlight-color:transparent}',
 '#nx-pack:active,.nx-ban:active{transform:scale(.98)}.nx-c:active,.nx-v:active,#grid .tile:active{transform:scale(.95)}',
 '#grid .tile,#grid .nx-c{content-visibility:auto;contain-intrinsic-size:auto 190px}',
 '.nx-pic{box-shadow:0 6px 16px #0007}.nx-c.full .nx-pic{box-shadow:0 0 14px #f59e0b66}',
 'img.nx-in{animation:nxfade .3s ease}@keyframes nxfade{from{opacity:0}}',
 '#nx-bg{display:block!important;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}#nx-bg.on{opacity:1;visibility:visible}',
 '#nx-sheet{display:flex!important;transform:translateY(105%);visibility:hidden;transition:transform .34s cubic-bezier(.2,.9,.3,1),visibility .34s;box-shadow:0 -10px 40px #000a}#nx-sheet.on{transform:none;visibility:visible}',
 '#nx-cs{display:flex!important;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}#nx-cs.on{opacity:1;visibility:visible}',
 '#nx-cp{transform:translateY(100%);transition:transform .34s cubic-bezier(.2,.9,.3,1);overscroll-behavior:contain}#nx-cs.on #nx-cp{transform:none}',
 '#nx-list{overscroll-behavior:contain}',
 '#nx-sheet::before,#nx-cp::before{content:"";flex:none;display:block;width:40px;height:4px;border-radius:4px;background:#ffffff33;margin:-6px auto 8px}',
 '#nx-sheet.on .nx-line i{animation:nxbar .7s ease;transform-origin:left}@keyframes nxbar{from{transform:scaleX(0)}}',
 '@media (prefers-reduced-motion:reduce){#nx *,#nx-sheet,#nx-cp,#nx-cs,#grid *{animation:none!important;transition:none!important}}'
].join('');
document.head.appendChild(s);
var seen=new Set();
document.addEventListener('load',function(e){
 var i=e.target;if(!i||i.tagName!=='IMG'||!i.closest('#grid,#nx,#nx-sheet,#nx-cs'))return;
 var a=i.closest('.nx-ava'),host=a&&a.closest('#nx-pack,.nx-ban');
 if(host)host.style.setProperty('--art','url("'+i.src+'")');
 if(!seen.has(i.src)){seen.add(i.src);i.classList.add('nx-in')}
},true);
var prev=renderInventory,last='';
function sync(){
 var t=box.querySelectorAll('#nx-tabs button'),n=0;
 t.forEach(function(b,i){if(b.classList.contains('on'))n=i});
 box.querySelector('#nx-tabs').style.setProperty('--i',n);
 grid.querySelectorAll('img').forEach(function(i){i.decoding='async'});
 var key=n+'|'+V.pack;
 if(last&&key!==last&&grid.animate)grid.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
 last=key}
renderInventory=function(a){prev(a);sync()};
renderInventory();
[box,sheet,cs].forEach(function(el){el.addEventListener('click',function(e){
 if(e.target.closest('button,.nx-v')&&typeof haptic==='function')haptic('impact','light')},true)});
function swipe(el,scroller,close){
 var y=null,d=0;
 el.addEventListener('touchstart',function(e){var sc=scroller();y=sc&&sc.scrollTop>0&&sc.contains(e.target)?null:e.touches[0].clientY;d=0},{passive:true});
 el.addEventListener('touchmove',function(e){
  if(y===null)return;d=e.touches[0].clientY-y;
  if(d>0){e.preventDefault();el.style.transition='none';el.style.transform='translateY('+d+'px)'}},{passive:false});
 function end(){el.style.transition='';el.style.transform='';if(y!==null&&d>90)close();y=null;d=0}
 el.addEventListener('touchend',end);el.addEventListener('touchcancel',end)}
swipe(sheet,function(){return document.getElementById('nx-list')},function(){bg.click()});
var y0=null;
cs.addEventListener('touchstart',function(e){var p=document.getElementById('nx-cp');y0=p&&p.scrollTop<=0?e.touches[0].clientY:null},{passive:true});
cs.addEventListener('touchend',function(e){if(y0!==null&&e.changedTouches[0].clientY-y0>90)cs.classList.remove('on');y0=null});
})();