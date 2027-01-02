(function(){
if(window.__afk)return;window.__afk=1;
var LIMIT=40,n=0,was=false;
function ask(){
 if(document.getElementById('afk'))return;
 var d=document.createElement('div');d.id='afk';
 d.style.cssText='position:fixed;inset:0;z-index:99999;background:#05050cf5;color:#fff;font:800 24px sans-serif;text-align:center;touch-action:none';
 d.innerHTML='<div style="margin-top:16vh">Вы тут?</div><button style="position:absolute;width:40%;padding:14px 0;border:0;border-radius:30px;background:#eef0f7;color:#12131c;font:800 15px sans-serif">Продолжить</button>';
 var b=d.querySelector('button');
 b.style.left=(5+Math.random()*50)+'%';
 b.style.top=(30+Math.random()*50)+'%';
 b.onclick=function(){d.remove();n=0};
 document.body.appendChild(d);
}
new MutationObserver(function(){
 var now=!!document.getElementById('pk');
 if(was&&!now&&++n>=LIMIT)ask();
 was=now;
}).observe(document.body,{childList:true});
})();