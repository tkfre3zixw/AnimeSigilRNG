(function(){
if(window.__afk)return;window.__afk=1;
var LIMIT=40,was=false,box=null,errors=0,n=0;
try{n=+localStorage.getItem('afkN')||0}catch(e){}
function save(){try{localStorage.setItem('afkN',n)}catch(e){}}
function rnd(a,b){return a+Math.random()*(b-a)}
function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function ask(){
 if(box)return;
 var d=document.createElement('div');box=d;
 d.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(75% 45% at 50% 45%,#232a44,#0a0b12);color:#fff;font:14px sans-serif;text-align:center;touch-action:none;user-select:none;-webkit-user-select:none';
 d.innerHTML='<b style="font-size:24px">Вы тут?</b><div></div><canvas width="600" height="600" style="width:min(86vw,300px);aspect-ratio:1;border:1px solid #c9a96a66;border-radius:18px;background:#11131f;touch-action:none"></canvas><small style="height:18px;color:#ff8a8a"></small>';
 document.body.appendChild(d);
 var W=(window.Telegram||{}).WebApp,sw=false;
 try{if(W.isVerticalSwipesEnabled){W.disableVerticalSwipes();sw=true}}catch(e){}
 var text=d.querySelector('div'),cv=d.querySelector('canvas'),note=d.querySelector('small'),g=cv.getContext('2d');
 g.scale(2,2);
 var down,move,up,wait=false;
 function pass(){d.remove();box=null;n=0;errors=0;save();if(sw)try{W.enableVerticalSwipes()}catch(e){}}
 function fail(){
  if(++errors<3){note.textContent='Неверно, попробуй ещё';task();return}
  wait=true;var s=15;g.clearRect(0,0,300,300);text.textContent='Слишком много ошибок';
  (function tick(){if(s<=0){errors=0;wait=false;note.textContent='';task();return}note.textContent='Подожди '+s--+' сек';setTimeout(tick,1000)})();
 }
 function label(t,x,y,s){g.fillStyle='#fff';g.font='800 '+s+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
 function circle(x,y,r,c){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()}
 function near(p,q,r){return Math.hypot(p.x-q.x,p.y-q.y)<r}
 var tasks=[
 function(){
  var nums=mix([1,2,3,4]),need=1+(Math.random()*4|0);
  var pos=[{x:80,y:80},{x:220,y:80},{x:80,y:220},{x:220,y:220}];
  text.textContent='Нажми на число '+need;
  pos.forEach(function(p,i){circle(p.x,p.y,52,'#2b3358');label(nums[i],p.x+rnd(-12,12),p.y+rnd(-12,12),38)});
  down=function(p){pos.forEach(function(q,i){if(near(p,q,52)){if(nums[i]===need)pass();else fail()}})};
 },
 function(){
  var pts=[],i=0;
  while(pts.length<4){var c={x:rnd(40,260),y:rnd(40,260)};if(pts.every(function(q){return !near(c,q,75)}))pts.push(c);else if(++i>300){pts=[];i=0}}
  var next=0;text.textContent='Нажми по порядку: 1, 2, 3, 4';
  function draw(){g.clearRect(0,0,300,300);pts.forEach(function(p,k){circle(p.x,p.y,32,k<next?'#2f8f5b':'#2b3358');label(k+1,p.x,p.y,26)})}
  draw();
  down=function(p){pts.forEach(function(q,k){if(k>=next&&near(p,q,34)){if(k!==next)return fail();next++;draw();if(next===4)pass()}})};
 },
 function(){
  var kinds=mix([[3,1],[4,1],[5,1],[6,1],[5,.45],[4,.4]]).slice(0,4),need=Math.random()*4|0;
  var pos=[{x:45,y:215},{x:115,y:215},{x:185,y:215},{x:255,y:215}];
  function shape(k,x,y,r){
   var m=k[1]<1?k[0]*2:k[0],a0=rnd(-.2,.2)-Math.PI/2;g.beginPath();
   for(var i=0;i<m;i++){var a=a0+i*2*Math.PI/m,q=(k[1]<1&&i%2)?r*k[1]:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}
   g.closePath();g.strokeStyle='#ffe3a0';g.lineWidth=3;g.stroke();
  }
  text.textContent='Найди такую же фигуру';
  shape(kinds[need],150,85,52);
  pos.forEach(function(p,i){circle(p.x,p.y,33,'#2b3358');shape(kinds[i],p.x,p.y,23)});
  down=function(p){pos.forEach(function(q,i){if(near(p,q,34)){if(i===need)pass();else fail()}})};
 },
 function(){
  var left=Math.random()<.5;
  var hole={x:left?rnd(50,110):rnd(190,250),y:rnd(55,150)};
  var fake={x:left?rnd(190,250):rnd(50,110),y:rnd(55,150)};
  var home={x:rnd(60,240),y:248},at={x:home.x,y:home.y},drag=null;
  var dots=[];for(var i=0;i<40;i++)dots.push([rnd(0,300),rnd(0,300),rnd(10,38),'hsla('+(rnd(200,330)|0)+',60%,55%,.5)']);
  function back(){dots.forEach(function(c){circle(c[0],c[1],c[2],c[3])})}
  function path(x,y){g.beginPath();g.moveTo(x-28,y-28);g.lineTo(x-9,y-28);g.arc(x,y-28,9,Math.PI,0);g.lineTo(x+28,y-28);g.lineTo(x+28,y-9);g.arc(x+28,y,9,-Math.PI/2,Math.PI/2);g.lineTo(x+28,y+28);g.lineTo(x-28,y+28);g.closePath()}
  function draw(){
   g.clearRect(0,0,300,300);back();
   path(hole.x,hole.y);g.fillStyle='#05050cee';g.fill();g.strokeStyle='#fff9';g.lineWidth=2;g.stroke();
   circle(fake.x,fake.y,31,'#05050cee');g.stroke();
   g.save();path(at.x,at.y);g.clip();g.fillStyle='#11131f';g.fillRect(0,0,300,300);g.translate(at.x-hole.x,at.y-hole.y);back();g.restore();
   path(at.x,at.y);g.strokeStyle='#ffe3a0';g.lineWidth=3;g.stroke();
  }
  text.textContent='Перетащи детальку на своё место';
  draw();
  down=function(p){if(near(p,at,40))drag={x:p.x-at.x,y:p.y-at.y}};
  move=function(p){if(!drag)return;at.x=p.x-drag.x;at.y=p.y-drag.y;draw()};
  up=function(){if(!drag)return;drag=null;if(near(at,hole,14))pass();else if(near(at,fake,30))fail()};
 }];
 var last=-1;
 function task(){
  var k;do{k=Math.random()*tasks.length|0}while(k===last);last=k;
  down=move=up=null;g.clearRect(0,0,300,300);tasks[k]();
 }
 function pt(e){var r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*300/r.width,y:(e.clientY-r.top)*300/r.height}}
 cv.onpointerdown=function(e){if(!e.isTrusted||wait||!down)return;note.textContent='';try{cv.setPointerCapture(e.pointerId)}catch(x){}down(pt(e))};
 cv.onpointermove=function(e){if(e.isTrusted&&move)move(pt(e))};
 cv.onpointerup=cv.onpointercancel=function(e){if(e.isTrusted&&up)up()};
 task();
}
var f=window.fetch;
window.fetch=function(u,o){
 if(n>=LIMIT&&o&&typeof o.body==='string'&&o.body.indexOf('"pack5')>-1){
  ask();return Promise.resolve(new Response('{"ok":false,"error":"Пройди проверку"}',{headers:{'Content-Type':'application/json'}}));
 }
 return f.apply(this,arguments);
};
new MutationObserver(function(){
 var now=!!document.getElementById('pk');
 if(was&&!now){if(n<LIMIT){n++;save()}if(n>=LIMIT)ask()}
 was=now;
}).observe(document.body,{childList:true});
if(n>=LIMIT)ask();
})();