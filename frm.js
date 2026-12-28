(()=>{
const API='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const LOOK={sakura:['#ff8fc7','#ffe0f0'],neon:['#35f0ff','#8b5cff'],demon:['#ff3b1f','#ffb020'],dragon:['#5ab8ff','#ffffff'],artifact:['#ff2b3f','#ffd75e']};
const ring=([a,b])=>`0 0 0 3px ${a},0 0 0 6px ${b},0 0 18px 7px ${a}`;
const st=document.createElement('style');
st.textContent=`html body #pf .pf-ava,html body #app #pf .pf-ava{border-color:transparent!important;box-shadow:none!important;outline:0!important}
html body #app #pf .pf-ava::before,html body #app #pf .pf-ava::after{border-color:transparent!important;box-shadow:none!important}`
+Object.entries(LOOK).map(([k,v])=>`html body #pf .pf-ava[data-fr="${k}"],html body #app #pf .pf-ava[data-fr="${k}"]{box-shadow:${ring(v)}!important}`).join('')
+`.fr-btn{display:block;width:100%;height:44px;margin:10px 0;border:0;border-radius:14px;background:#23273a;color:#fff;font-weight:800}
.frw{position:fixed;inset:0;z-index:99999;background:#0e1018;color:#fff;overflow-y:auto;padding:calc(env(safe-area-inset-top) + 60px) 14px 30px;text-align:center}
.frg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.frc{background:#181b28;border-radius:18px;padding:18px 8px 10px}
.frc i{display:block;width:64px;height:64px;margin:0 auto 16px;border-radius:18px;background:#2a3042}
.frc b{display:block;font-size:13px}
.frw button{width:100%;height:42px;margin-top:8px;border:0;border-radius:12px;background:#4c6fff;color:#fff;font-weight:800}
.frw button:disabled{background:#2a3042;color:#8d93a8}`;
document.head.append(st);

const api=(op,value)=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('POST',API);x.setRequestHeader('Content-Type','application/json');x.onload=()=>{try{ok(JSON.parse(x.responseText))}catch(e){no(e)}};x.onerror=no;x.send(JSON.stringify({initData:window.Telegram.WebApp.initData,op,value}))});
let cur=null,active=null,queued=false;
function paint(){
  queued=false;
  const a=document.querySelector('#pf .pf-ava');if(!a)return;
  if((a.dataset.fr||'')!==(active||''))a.dataset.fr=active||'';
  const hero=document.querySelector('#pf .pf-hero'),btn=document.querySelector('#pf .fr-btn');
  if(cur){btn?.remove();return}
  if(hero&&!btn){const b=document.createElement('button');b.className='fr-btn';b.textContent='🖼 Рамки профиля';b.onclick=shop;hero.append(b)}
}
const later=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};
function load(){const c=cur;api(c?'frame_of':'frames',c).then(d=>{if(c===cur&&d.ok){active=c?d.frame:d.active;later()}}).catch(()=>{})}

function shop(){
  const w=document.createElement('div');w.className='frw';w.textContent='Загрузка...';document.body.append(w);
  const draw=(d,msg)=>{
    active=d.active;later();
    const list=d.frames.sort((a,b)=>(a.gems??1e6+a.stars)-(b.gems??1e6+b.stars));
    w.innerHTML=`<h3>Рамки профиля</h3><div>💎 ${d.gems}</div><div style="color:#ff7b7b">${msg||''}</div><div class="frg">`+list.map(f=>{
      const own=d.owned.includes(f.id),on=d.active===f.id;
      return `<div class="frc"><i style="box-shadow:${ring(LOOK[f.id]||['#888','#ccc'])}"></i><b>${f.name}</b><button data-id="${f.id}" data-op="${own?'frame_set':'frame_buy'}" ${on||(!own&&!f.gems)?'disabled':''}>${on?'Надета':own?'Надеть':f.gems?'💎 '+f.gems:'⭐ '+f.stars+' · скоро'}</button></div>`}).join('')
      +`</div><button data-op="off">Снять рамку</button><button data-op="close">Закрыть</button>`;
    w.onclick=async e=>{
      const b=e.target.closest('button');if(!b||b.disabled)return;
      let op=b.dataset.op,id=b.dataset.id||null;
      if(op==='close')return w.remove();
      if(op==='off')op='frame_set';
      if(op==='frame_buy'&&!b.dataset.sure){b.dataset.sure=1;b.textContent='Купить? Нажми ещё';return}
      b.disabled=true;
      try{const r=await api(op,id);if(r.ok)draw(r);else draw(d,r.error)}catch(e){draw(d,'Нет связи')}
    };
  };
  api('frames').then(d=>{if(d.ok&&d.frames)draw(d);else throw 0}).catch(()=>{w.textContent='Магазин не отвечает. Нажми, чтобы закрыть.';w.onclick=()=>w.remove()});
}

const prev=window.fetch;
window.fetch=function(u,o){
  try{const q=JSON.parse(o.body);if(q.op==='get'||q.op==='view'){const n=q.op==='view'?q.value:null;if(n!==cur){cur=n;active=null}load()}}catch(e){}
  return prev.apply(this,arguments);
};
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
load();
})();