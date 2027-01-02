(()=>{
const LIMIT=200;
let n=0,box=null;
const origRoll=roll,origNext=scheduleAuto;
roll=function(){if(box)return;return origRoll.apply(this,arguments)};
scheduleAuto=function(){
  if(++n>=LIMIT){const was=auto;stopAuto();show(was);return}
  return origNext.apply(this,arguments);
};
function show(was){
  box=document.createElement('div');
  box.style.cssText='position:fixed;inset:0;z-index:2000;background:rgba(5,8,18,.92);color:#fff;text-align:center;font-family:system-ui';
  box.innerHTML='<div style="position:absolute;left:16px;right:16px;top:18%"><div style="font-size:26px;font-weight:900">Вы тут?</div><div style="margin-top:8px;color:#9fb3d9">Открыто '+LIMIT+' карт. Нажмите кнопку, чтобы продолжить.</div></div>';
  const b=document.createElement('button');
  b.textContent='Продолжить';
  b.style.cssText='position:absolute;width:180px;height:52px;border-radius:16px;border:1px solid rgba(125,211,252,.5);background:linear-gradient(100deg,#2563eb,#38bdf8);color:#fff;font:800 16px system-ui';
  b.style.left='calc((100% - 180px) * '+Math.random().toFixed(2)+')';
  b.style.top=(35+Math.random()*45).toFixed(0)+'%';
  b.onclick=e=>{e.stopPropagation();box.remove();box=null;n=0;if(was){auto=true;renderRollBtn();roll()}};
  box.append(b);
  document.body.append(box);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAuto()});
})();