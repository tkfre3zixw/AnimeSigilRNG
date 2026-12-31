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
function ava(cards){
 var top=cards.filter(function(c){return owned(c)>0}).sort(function(a,b){return RI[b.rarity]-RI[a.rarity]})[0];
 return '<span class="nx-ava">'+(top?'<img loading="lazy" src="'+esc(imgUrl(top))+'" alt="">':'?')+'</span>'}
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
 groups.sort(function(a,b){return have(b[1])-have(a[1])||a[0].localeCompare(b[0])});
 var order=[];
 var html=groups.map(function(g){
  var list=g[1].slice().sort(function(a,b){return RI[a.rarity]-RI[b.rarity]}),n=have(list);
  var slots=list.map(function(c){
   var o=owned(c)>0;if(o)order.push(c.id);
   var dim=V.rar.length&&V.rar.indexOf(c.rarity)<0;
   return '<div class="nx-slot'+(o?'':' no')+'" style="--rc:'+RCOL[c.rarity]+(dim?';opacity:.12':'')+'" data-act="iv-card" data-id="'+esc(c.id)+'">'+(o?'<img loading="lazy" src="'+esc(imgUrl(c))+'" alt="">':'<i></i>')+'</div>'}).join('');
  return '<div class="nx-ch'+(n===list.length?' full':'')+'"><header>'+esc(g[0])+'<span>'+n+'/'+list.length+'</span></header><div class="nx-row">'+slots+'</div></div>'}).join('');
 navList=order;
 return {html:html||empty('Никого не нашлось'),count:groups.length}}

function draw(){
 sel.forEach(function(id){if(!owned(id))sel.delete(id)});
 if(picking&&tab==='album')tab='mine';
 var p=packInfo(),cards=scope();
 var mine=cards.filter(function(c){return owned(c)>0}),dupes=mine.filter(function(c){return owned(c)>1});
 box.querySelector('#nx-pack').innerHTML=ava(p.cards)+mid(p)+'<span>▾</span>';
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
 sheet.querySelector('#nx-sorts').innerHTML=[['prog','По прогрессу'],['az','А-Я']].map(function(s){return '<button type="button" data-nxsort="'+s[0]+'" class="'+(sheetSort===s[0]?'on':'')+'">'+s[1]+'</button>'}).join('');
 var a=packs().filter(function(p){return p.name.toLowerCase().indexOf(sheetQ)>=0});
 a.sort(function(x,y){return sheetSort==='az'?x.name.localeCompare(y.name):have(y.cards)/y.cards.length-have(x.cards)/x.cards.length});
 function items(l){return l.map(function(p){return '<button type="button" class="nx-item'+(V.pack===p.id?' on':'')+'" data-nxpack="'+esc(p.id)+'">'+ava(p.cards)+mid(p)+'<span>'+(V.pack===p.id?'✓':'')+'</span></button>'}).join('')}
 var go=a.filter(function(p){return have(p.cards)>0}),no=a.filter(function(p){return !have(p.cards)});
 sheet.querySelector('#nx-list').innerHTML=(go.length?'<h4>В процессе</h4>'+items(go):'')+(no.length?'<h4>Не начато</h4>'+items(no):'')}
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