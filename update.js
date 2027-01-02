(function(){
if(window.__upd)return;window.__upd=1;
var last=0,need=false;
function show(){
 if(!need||document.getElementById('upd')||document.getElementById('pk'))return;
 var d=document.createElement('div');d.id='upd';
 d.style.cssText='position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);z-index:99998;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:16px;background:#1a1c26;border:1px solid #a78bfa77;box-shadow:0 10px 30px #000a;color:#fff;font:700 14px sans-serif';
 d.innerHTML='<span>Вышло обновление</span><button style="padding:10px 18px;border:0;border-radius:20px;background:#eef0f7;color:#12131c;font:800 14px sans-serif">Обновить</button>';
 d.querySelector('button').onclick=function(){var u=new URL(location.href);u.searchParams.set('u',Date.now());location.replace(u.href)};
 document.body.appendChild(d);
}
function check(){
 if(document.hidden||need||Date.now()-last<60000)return;
 last=Date.now();
 fetch('index.html?t='+last,{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(t){
  var page=document.documentElement.innerHTML;
  need=(t.match(/[\w-]+\.js\?v=[\w.-]+/g)||[]).some(function(s){return page.indexOf(s)<0});
  show();
 }).catch(function(){});
}
setInterval(check,300000);
setInterval(show,5000);
document.addEventListener('visibilitychange',check);
})();