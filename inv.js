(()=>{
const view=document.querySelector('section[data-view="inventory"]');
if(!view)return;
document.head.insertAdjacentHTML('beforeend',`<style>
[data-view="inventory"] .iv-th[data-act="iv-pack"]{display:none!important}
#ps-btn{display:flex;align-items:center;gap:8px;width:calc(100% - 24px);margin:8px 12px;padding:12px 14px;border-radius:14px;background:#151722;border:1px solid #2a2e40;color:#99a1b8;font-size:14px}
#ps-btn b{color:#fff;flex:1;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ps-bg{position:fixed;inset:0;z-index:9999;background:#000a;display:flex;align-items:flex-end}
#ps{width:100%;max-height:75vh;display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:22px 22px 0 0;background:#14151d;color:#fff}
#ps input{padding:12px;border-radius:12px;border:1px solid #2a2e40;background:#0e1017;color:#fff;font-size:15px}
#ps .so{display:flex;gap:6px}#ps .so button{flex:1;padding:9px;border-radius:10px;background:#20232f;color:#aab0c4;font-weight:700}
#ps .so button.on{background:#ff6a3d;color:#fff}
#ps .ls{overflow:auto}#ps .it{display:flex;align-items:center;gap:12px;width:100%;padding:10px;border-radius:12px;color:#fff;text-align:left}
#ps .it.on{background:#ff6a3d2b}#ps .it i{width:38px;height:38px;border-radius:50%;background:#2a3042 center/cover;flex:none}
#ps .it span{flex:1;font-weight:700}#ps .it em{font-style:normal;color:#99a1b8;font-size:13px}
.ps-strip{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:6px!important;scrollbar-width:none}
.ps-strip>*{flex:0 0 auto!important;min-width:84px}
</style>`);
let sort='p';
const tiles=()=>[...view.querySelectorAll('.iv-th[data-act="iv-pack"]')];
const info=t=>{
 const b=t.querySelector('b'),em=b&&b.querySelector('em'),n=em?em.textContent:'';
 const [h,all]=n.split('/').map(x=>parseInt(x.replace(/\D/g,''))||0);
 const img=t.querySelector('.iv-cover img');
 return {t,count:n,p:all?h/all:0,img:img?img.src:'',on:t.classList.contains('on'),
  name:(b?b.textContent:t.textContent).replace(n,'').replace(/★\s*[\d,]+/,'').trim()};
};
function open(){
 const bg=document.createElement('div');bg.id='ps-bg';
 bg.innerHTML='<div id="ps"><input placeholder="Найти пак"><div class="so"><button data-s="p">По прогрессу</button><button data-s="a">А–Я</button></div><div class="ls"></div></div>';
 document.body.append(bg);
 const q=bg.querySelector('input'),ls=bg.querySelector('.ls');
 const draw=()=>{
  bg.querySelectorAll('.so button').forEach(b=>b.classList.toggle('on',b.dataset.s===sort));
  ls.innerHTML='';
  tiles().map(info).filter(x=>x.name.toLowerCase().includes(q.value.toLowerCase()))
  .sort((a,b)=>sort==='a'?a.name.localeCompare(b.name):b.p-a.p)
  .forEach(x=>{
   const el=document.createElement('button');el.className='it'+(x.on?' on':'');
   el.innerHTML='<i></i><span></span><em></em>';
   if(x.img)el.querySelector('i').style.backgroundImage=`url("${x.img}")`;
   el.querySelector('span').textContent=x.name;el.querySelector('em').textContent=x.count;
   el.onclick=()=>{bg.remove();x.t.click()};
   ls.append(el);
  });
 };
 q.oninput=draw;
 bg.onclick=e=>{if(e.target===bg)bg.remove();const s=e.target.dataset.s;if(s){sort=s;draw()}};
 draw();
}
function apply(){
 const all=tiles();
 if(all.length){
  let btn=document.getElementById('ps-btn');
  if(!btn){
   btn=document.createElement('button');btn.id='ps-btn';btn.innerHTML='Пак: <b></b><span>▾</span>';btn.onclick=open;
   const box=all[0].parentElement;box.before(btn);
   if([...box.children].every(c=>c.matches('.iv-th')))box.style.display='none';
  }
  const cur=all.map(info).find(x=>x.on),text=cur?cur.name+' · '+cur.count:'Все';
  const b=btn.querySelector('b');if(b.textContent!==text)b.textContent=text;
 }
 const rar=[...view.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith('All rarities'));
 if(rar&&!rar.parentElement.classList.contains('ps-strip'))rar.parentElement.classList.add('ps-strip');
}
new MutationObserver(apply).observe(view,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
apply();
})();