(()=>{
const R=[['common','Common','#9aa3b5','\u25C6'],['rare','Rare','#4c8dff','\u25C8'],['epic','Epic','#b36bff','\u2726'],['legendary','Legendary','#ffb020','\u2605'],['artifact','Artifact','#ff2b3f','\u2B22'],['celestial','Celestial','#4de8ff','\u2727'],['divine','Divine','#fff3b0','\u272A']];
let ids=null,ver=0,queued=false;
const of=k=>CARDS.filter(c=>c.rarity===k);
const have=l=>l.filter(c=>ids.has(c.id)).length;
const shown=()=>R.filter(r=>r[0]!=='mythic'||of('mythic').length);
const el=(cls,html)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;return d};

const st=document.createElement('style');
st.textContent=`
#pf .pf-rar{display:none!important}
.rx{display:grid;gap:8px}
.rx button{display:grid;grid-template-columns:40px 1fr auto;align-items:center;gap:4px 12px;padding:12px;border-radius:16px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--c) 22%,#171a26),#171a26 70%);color:#fff;text-align:left}
.rx button:active{transform:scale(.98)}
.rx i{grid-row:span 2;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-style:normal;font-size:20px;color:var(--c);background:#0006}
.rx b{font-size:15px}.rx em{font-style:normal;font-weight:800;font-size:17px}
.rx s{grid-column:2/4;height:6px;border-radius:9px;background:#0008;overflow:hidden;text-decoration:none}
.rx s u{display:block;height:100%;background:var(--c)}
.rxw{position:fixed;inset:0;z-index:99999;background:#0e1018;color:#fff;display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top) + 56px) 12px 0}
.rxt{display:flex;gap:6px;overflow-x:auto;flex:none;padding-bottom:10px}
.rxt button{flex:none;padding:9px 14px;border-radius:99px;border:1px solid var(--c);background:transparent;color:var(--c);font-weight:800}
.rxt button.on{background:var(--c);color:#0e1018}
.rxg{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-content:start;padding-bottom:12px}
.rxg figure{margin:0;min-width:0;text-align:center;font-size:11px}
.rxg img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:12px;border:2px solid var(--c)}
.rxg .no{opacity:.35}.rxg .no img{filter:grayscale(1)}
.rxg p{grid-column:1/-1;text-align:center;color:#8d93a8;margin-top:40px}
.rxw>button{flex:none;height:48px;margin:8px 0 calc(env(safe-area-inset-bottom) + 12px);border:0;border-radius:14px;background:#23273a;color:#fff;font-weight:800}`;
document.head.append(st);

function open(key){
  const w=el('rxw','<div class="rxt"></div><div class="rxg"></div><button>Закрыть</button>');
  const tabs=w.firstChild,grid=tabs.nextSibling;
  const show=k=>{
    const r=R.find(x=>x[0]===k),list=of(k).sort((a,b)=>ids.has(b.id)-ids.has(a.id));
    w.style.setProperty('--c',r[2]);
    tabs.innerHTML=shown().map(x=>`<button data-k="${x[0]}" class="${x[0]===k?'on':''}" style="--c:${x[2]}">${x[1]} ${have(of(x[0]))}/${of(x[0]).length}</button>`).join('');
    grid.innerHTML=list.length?'':'<p>Карты этой редкости скоро появятся</p>';
    list.forEach(c=>{const f=document.createElement('figure');f.className=ids.has(c.id)?'':'no';const i=new Image();i.loading='lazy';i.src=imgUrl(c);const t=document.createElement('figcaption');t.textContent=(ids.has(c.id)?'':'🔒 ')+c.name;f.append(i,t);grid.append(f)});
    grid.scrollTop=0;
  };
  tabs.onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.k)};
  w.lastChild.onclick=()=>w.remove();
  document.body.append(w);show(key);
}

function paint(){
  queued=false;
  const old=document.querySelector('#pf .pf-rar');
  if(!old||!ids)return;
  let box=old.parentNode.querySelector('.rx');
  if(box&&box.dataset.v==ver)return;
  if(!box){box=el('rx','');old.after(box);box.onclick=e=>{const b=e.target.closest('button');if(b)open(b.dataset.k)}}
  box.dataset.v=ver;
  box.innerHTML=shown().map(r=>{const l=of(r[0]),n=have(l);return `<button data-k="${r[0]}" style="--c:${r[2]}"><i>${r[3]}</i><b>${r[1]}</b><em>${l.length?n+'/'+l.length:'скоро'}</em><s><u style="width:${l.length?n/l.length*100:0}%"></u></s></button>`}).join('');
}
const later=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};

const prev=window.fetch;
window.fetch=async function(u,o){
  const res=await prev.apply(this,arguments);
  try{const q=JSON.parse(o.body);if(q.op==='get'||q.op==='view')res.clone().json().then(d=>{(function(d){if(d&&d.idz){var a=[];for(var k in d.idz)d.idz[k].split("|").forEach(function(n){a.push(k+n)});d.ids=a.sort();delete d.idz}if(d&&d.idh){var m={};for(var i=0;i<d.idh.length;i+=4)m[d.idh.substr(i,4)]=1;d.ids=CARDS.map(function(c){return c.id}).filter(function(s){var h=0;for(var j=0;j<s.length;j++)h=(h*131+s.charCodeAt(j))%16777216;return m[btoa(String.fromCharCode(h>>16,(h>>8)&255,h&255))]});delete d.idh}})(d.data||d);if(Array.isArray(d.ids)){ids=new Set(d.ids);ver++;later()}}).catch(()=>{})}catch(e){}
  return res;
};
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
})();