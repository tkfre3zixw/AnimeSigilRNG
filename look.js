(()=>{
const API='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const F={sakura:['#ff8fc7,#fff0f7,#ff5fa8,#ffd1e8,#ff8fc7','🌸','#ff8fc7'],neon:['#35f0ff,#8b5cff,#ff4de3,#8b5cff,#35f0ff','🔷','#35f0ff'],demon:['#ff1f1f,#ffb020,#7a0000,#ff5a1f,#ff1f1f','🔥','#ff5a1f'],dragon:['#e8fbff,#3d8bff,#9fe8ff,#1f4fd1,#e8fbff','❄️','#5ab8ff'],artifact:['#ff2b3f,#ffd75e,#8a0018,#fff0b0,#ff2b3f','👑','#ff2b3f']};
const K=[[0,'Новичок','🌱','#8fd18f'],[10,'Собиратель','🃏','#6fd6c8'],[25,'Искатель','🔍','#5ab8ff'],[50,'Знаток','📘','#6c8cff'],[100,'Мастер','🎖️','#a98bff'],[150,'Эксперт','💠','#d27bff'],[200,'Элита','⚜️','#ff79c6'],[300,'Грандмастер','🏆','#ff8a65'],[400,'Легенда','🌟','#ffb020'],[500,'Мифический','🔥','#ff6a3d'],[650,'Архонт','👁️','#ff4d6d'],[800,'Полубог','⚡','#ffd75e'],[1000,'Бог коллекции','👑','#ff2b3f']];
const rank=n=>{let i=0;K.forEach((k,x)=>{if(n>=k[0])i=x});const c=K[i],x=K[i+1];return{i,c,x,p:x?(n-c[0])/(x[0]-c[0])*100:100}};
const $=s=>document.querySelector('#pf '+s);
const div=(c,h)=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;return d};

const st=document.createElement('style');
st.textContent=`
html body #app #pf .v6-nav,html body #pf .v6-nav{position:static!important}
html body #pf .rx{grid-column:1/-1!important;width:100%!important;display:grid!important;grid-template-columns:1fr 1fr;gap:10px}
html body #pf .rx button{display:grid;grid-template-columns:1fr auto;gap:10px 6px;align-items:center;min-width:0;padding:14px;border-radius:20px;border:1.5px solid color-mix(in srgb,var(--c) 60%,transparent);background:radial-gradient(circle at 0 0,color-mix(in srgb,var(--c) 38%,transparent),transparent 65%),#161926}
html body #pf .rx button[data-k="artifact"]{grid-column:1/-1}
html body #pf .rx i{grid-area:1/1;width:38px;height:38px;border-radius:50%;background:var(--c);color:#11131c}
html body #pf .rx em{grid-area:1/2;font-size:20px}
html body #pf .rx b{grid-area:2/1/3/3;font-size:14px;text-transform:uppercase;color:var(--c)}
html body #pf .rx s{grid-area:3/1/4/3;height:8px}
html body #pf [data-pf="photo"],html body #pf [data-pf="nick"],html body #pf [data-pf="bio"],html body #pf [data-pf="favs"]{display:none!important}
html body #pf .pf-name button.ed{display:inline-grid!important;place-items:center;flex:none;width:30px;height:30px;padding:0;border:1px solid #a78bfa66;border-radius:10px;background:#7c5cff33;color:#c4b5fd}
.fg{position:absolute;pointer-events:none;z-index:2}
.fg i{position:absolute;inset:-6px;padding:6px;border-radius:32%;background:conic-gradient(var(--g));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.fg em{position:absolute;left:50%;top:-17px;transform:translateX(-50%);font-style:normal;font-size:20px;line-height:1;filter:drop-shadow(0 2px 3px #000)}
.pic{position:relative;width:var(--s);height:var(--s);margin:auto;border-radius:28%;background:#2a3042 center/cover;display:grid;place-items:center;font-size:calc(var(--s)/2.5);font-weight:800}
.pic .fg{inset:0}
.kc{display:block;width:100%;box-sizing:border-box;margin:10px 0;padding:16px;border-radius:24px;border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:radial-gradient(circle at 100% 0,color-mix(in srgb,var(--c) 45%,transparent),transparent 60%),#171a29;color:#fff;text-align:left}
.kc .t{display:flex;align-items:center;gap:14px}
.kc .md{width:62px;height:62px;flex:none;display:grid;place-items:center;border-radius:20px;font-size:32px;background:#0008;border:2px solid var(--c)}
.kc b{display:block;font-size:21px;color:var(--c)}.kc small{color:#a3a9c2;font-size:12px}
.kc .n{margin-left:auto;text-align:right;font-size:28px;font-weight:800}.kc .n small{display:block}
.kc .br{height:10px;margin:14px 0 7px;border-radius:9px;background:#0009;overflow:hidden}.kc .br u{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 50%,#fff),var(--c))}
.kc .f{display:flex;justify-content:space-between}
.sc{position:fixed;inset:0;z-index:99990;overflow-y:auto;box-sizing:border-box;background:#0c0e16;color:#fff;padding:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 12px) 14px 24px}
.sc *{box-sizing:border-box}
.sc header{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;font-size:19px;font-weight:800}
.sc header button{width:36px;height:36px;border:0;border-radius:50%;background:#ffffff17;color:#fff;font-size:16px}
.sc header span{margin-left:auto;padding:6px 12px;border-radius:99px;background:#4ea8ff26;font-size:14px}
.ehero{border-radius:26px;overflow:hidden;background:#171a29;text-align:center;padding-bottom:16px}
.ehero .bn{height:110px;background:linear-gradient(120deg,#3b2a78,#16324f) center/cover}
.ehero .pic{margin-top:-52px;border:4px solid #171a29}
.ehero h3{margin:14px 0 0;font-size:21px}
.eg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.eg button{min-width:0;padding:14px;border-radius:22px;border:1px solid color-mix(in srgb,var(--c) 40%,transparent);background:linear-gradient(150deg,color-mix(in srgb,var(--c) 30%,#171a29),#171a29 70%);color:#fff;text-align:left}
.eg button:first-child{grid-column:1/-1;display:flex;align-items:center;gap:14px}
.eg i{display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:15px;background:var(--c);font-style:normal;font-size:22px;margin-bottom:10px}
.eg button:first-child i{margin:0}
.eg b{display:block;font-size:15px}.eg small{font-size:12px;color:#a3a9c2}
.eg button:active,.kc:active,.tiles button:active{transform:scale(.97)}
.stage{text-align:center;padding:36px 12px 18px;border-radius:28px;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 45%,transparent),#141725 70%)}
.stage h3{margin:22px 0 0}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:14px 0 100px}
.tiles button{min-width:0;padding:22px 4px 10px;border-radius:20px;border:2px solid transparent;background:#171a29;color:#fff}
.tiles button.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 18%,#171a29)}
.tiles b{display:block;margin-top:14px;font-size:11px}.tiles small{display:block;margin-top:3px;font-size:11px;color:#a3a9c2}
.act{position:fixed;left:14px;right:14px;bottom:calc(env(safe-area-inset-bottom) + 14px);height:54px;border:0;border-radius:18px;background:linear-gradient(135deg,#6d4aff,#c04dff);color:#fff;font-size:16px;font-weight:800;box-shadow:0 8px 24px #000a}
.act:disabled{background:#262b40;color:#8d93a8}
.road{position:relative;margin-top:16px;padding-left:56px}
.road::before{content:'';position:absolute;left:21px;top:10px;bottom:10px;width:4px;border-radius:4px;background:#232842}
.node{position:relative;margin-bottom:10px;padding:14px;border-radius:18px;background:#171a29;display:flex;justify-content:space-between;align-items:center}
.node i{position:absolute;left:-56px;top:50%;margin-top:-23px;width:46px;height:46px;display:grid;place-items:center;border-radius:50%;background:#0c0e16;border:3px solid var(--c);font-style:normal;font-size:21px}
.node b{display:block;color:var(--c)}.node small{color:#8d93a8}
.node.no{opacity:.45}.node.no i{border-color:#343a56;filter:grayscale(1)}
.node.now{background:linear-gradient(100deg,color-mix(in srgb,var(--c) 35%,#171a29),#171a29);border:2px solid var(--c)}`;
document.head.append(st);

const api=(op,value)=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('POST',API);x.setRequestHeader('Content-Type','application/json');x.onload=()=>{try{ok(JSON.parse(x.responseText))}catch(e){no(e)}};x.onerror=no;x.send(JSON.stringify({initData:window.Telegram.WebApp.initData,op,value}))});
let cur=null,active=null,saved='',queued=false;

const avaEl=()=>{const w=$('.pf-avw');return w&&[...w.children].find(e=>e.tagName!=='BUTTON'&&!e.classList.contains('fg'))};
function photo(){
  const a=avaEl();
  if(a){for(const e of [a,...a.querySelectorAll('*')]){if(e.tagName==='IMG'&&e.src)return `url("${e.src}")`;const b=getComputedStyle(e).backgroundImage;if(b.includes('url('))return b}}
  return saved?`url("${saved}")`:'';
}
const ring=id=>F[id]?`<span class="fg" style="--g:${F[id][0]}"><i></i><em>${F[id][1]}</em></span>`:'';
const pic=(size,id)=>{const d=div('pic',ring(id));d.style.setProperty('--s',size+'px');const p=photo();if(p)d.style.backgroundImage=p;else d.prepend(($('.pf-name b')?.textContent||'?')[0]);return d};
const screen=(title,extra='')=>{const w=div('sc',`<header>${title}${extra}<button class="x">✕</button></header><div></div>`);w.querySelector('.x').onclick=()=>w.remove();document.body.append(w);return w};

function ranks(n){
  const r=rank(n),w=screen('Путь коллекционера'),body=w.lastElementChild;
  body.innerHTML=`<div class="stage" style="--c:${r.c[3]}"><div style="font-size:70px">${r.c[2]}</div><h3 style="margin:6px 0;color:${r.c[3]};font-size:28px">${r.c[1]}</h3><div>${n} карт${r.x?` · до «${r.x[1]}» ещё ${r.x[0]-n}`:''}</div></div><div class="road">`
  +K.map((k,i)=>`<div class="node ${i===r.i?'now':n<k[0]?'no':''}" style="--c:${k[3]}"><i>${k[2]}</i><div><b>${k[1]}</b><small>${k[0]} карт</small></div><span>${i===r.i?'Ты здесь':n>=k[0]?'✓':'🔒'}</span></div>`).join('')+'</div>';
}

function shop(){
  const w=screen('Рамки','<span>💎 …</span>'),body=w.lastElementChild;
  body.textContent='Загрузка...';
  let d,sel,sure,busy;
  const draw=msg=>{
    const list=[{id:'',name:'Без рамки'},...d.frames.sort((a,b)=>(a.gems??1e6+a.stars)-(b.gems??1e6+b.stars))];
    const f=list.find(x=>x.id===sel)||list[0],c=F[f.id]?.[2]||'#6d7390';
    const own=!f.id||d.owned.includes(f.id),on=(d.active||'')===f.id;
    w.querySelector('header span').textContent='💎 '+d.gems;
    body.innerHTML=`<div class="stage" style="--c:${c}"><h3>${f.name}</h3><div style="color:#ff8a8a;min-height:18px">${msg||''}</div></div><div class="tiles">`
     +list.map(x=>`<button data-id="${x.id}" class="${x.id===f.id?'on':''}" style="--c:${F[x.id]?.[2]||'#6d7390'}"><div></div><b>${x.name}</b><small>${(d.active||'')===x.id?'✓ надета':!x.id?'обычная':d.owned.includes(x.id)?'куплена':x.gems?'💎 '+x.gems:'⭐ '+x.stars}</small></button>`).join('')
     +`</div><button class="act" ${busy||on||(!own&&!f.gems)?'disabled':''}>${on?'Уже надета':own?'Надеть':!f.gems?'⭐ '+f.stars+' · скоро':sure?'Нажми ещё раз, чтобы купить':'Купить за 💎 '+f.gems}</button>`;
    body.querySelector('.stage').prepend(pic(132,f.id));
    body.querySelectorAll('.tiles div').forEach((e,i)=>e.append(pic(58,list[i].id)));
    body.querySelectorAll('.tiles button').forEach(b=>b.onclick=()=>{sel=b.dataset.id;sure=false;draw()});
    body.querySelector('.act').onclick=async()=>{
      if(!own&&!sure){sure=true;return draw()}
      busy=true;draw();
      let err='';
      try{const r=await api(own?'frame_set':'frame_buy',f.id||null);if(r.ok){d=r;active=r.active;later()}else err=r.error}catch(e){err='Нет связи'}
      busy=false;sure=false;draw(err);
    };
  };
  api('frames').then(r=>{if(!r.ok||!r.frames)throw 0;d=r;sel=r.active||'';draw()}).catch(()=>{body.textContent='Магазин не отвечает, попробуй позже'});
}

const banners=()=>[...document.querySelectorAll('#pf button')].filter(b=>/Баннер/.test(b.textContent));
const E=[
 ['✨','Рамка аватарки','Выбрать или купить','#8b4dff',shop],
 ['🖼️','Аватарка','Своё фото','#3d7bff',()=>$('[data-pf="photo"]')],
 ['🌄','Баннер','Фон профиля','#13a5b5',()=>banners().find(b=>b.textContent.includes('📷'))||banners()[0]],
 ['✏️','Ник','Сменить имя','#f07a2b',()=>$('[data-pf="nick"]')],
 ['📝','О себе','Описание','#22a06b',()=>$('[data-pf="bio"]')],
 ['🃏','Витрина','Карты на показ','#d6418f',()=>$('[data-pf="favs"]')],
 ['🏆','Титул','Звание под ником','#c79212',()=>[...document.querySelectorAll('#pf button')].find(b=>/Титулы/.test(b.textContent))]
];
function menu(){
  const w=screen('Редактирование'),body=w.lastElementChild;
  body.innerHTML='<div class="ehero"><div class="bn"></div><h3></h3></div><div class="eg">'+E.map((x,i)=>`<button data-n="${i}" style="--c:${x[3]}"><i>${x[0]}</i><div><b>${x[1]}</b><small>${x[2]}</small></div></button>`).join('')+'</div>';
  body.querySelector('h3').before(pic(104,active));
  body.querySelector('h3').textContent=$('.pf-name b')?.textContent||'';
  const ban=$('.so-ban');
  if(ban){const img=ban.querySelector('img'),bg=img?`url("${img.src}")`:getComputedStyle(ban).backgroundImage;if(bg!=='none')body.querySelector('.bn').style.backgroundImage=bg}
  body.querySelector('.eg').onclick=e=>{
    const b=e.target.closest('[data-n]');if(!b)return;
    if(b.dataset.n==='0'){w.remove();return shop()}
    const t=E[b.dataset.n][4]();
    if(!t){b.querySelector('small').textContent='Открой профиль заново';return}
    w.remove();t.click();
  };
}

function paint(){
  queued=false;
  banners().forEach(b=>b.style.setProperty('display','none','important'));
  const nm=$('.pf-name b');
  if(nm&&$('[data-pf="photo"]')&&!$('.ed')){const b=document.createElement('button');b.className='ed';b.textContent='✎';b.onclick=e=>{e.stopPropagation();menu()};nm.after(b)}
  const a=avaEl();
  if(a){
    const box=a.parentNode;
    for(const e of [box,a]){e.style.setProperty('border-color','transparent','important');e.style.setProperty('box-shadow','none','important');e.style.setProperty('border-radius','28%','important')}
    box.style.position='relative';
    const key=(active||'')+a.offsetWidth;
    let g=box.querySelector(':scope>.fg');
    if((g?g.dataset.k:'')!==(F[active]?key:'')){
      g?.remove();
      if(F[active]){box.insertAdjacentHTML('beforeend',ring(active));g=box.lastElementChild;g.dataset.k=key;Object.assign(g.style,{left:a.offsetLeft+'px',top:a.offsetTop+'px',width:a.offsetWidth+'px',height:a.offsetHeight+'px'})}
    }
  }
  const old=$('.v10-coll'),m=old?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
  if(m){
    old.style.setProperty('display','none','important');
    let c=old.parentNode.querySelector('.kc');
    if(!c){c=document.createElement('button');c.className='kc';old.after(c)}
    if(c.dataset.k!==m[0]){
      const n=+m[1],r=rank(n);c.dataset.k=m[0];c.style.setProperty('--c',r.c[3]);
      c.innerHTML=`<div class="t"><div class="md">${r.c[2]}</div><div><small>РАНГ</small><b>${r.c[1]}</b></div><div class="n">${n}<small>из ${m[2]} карт</small></div></div><div class="br"><u style="width:${r.p}%"></u></div><div class="f"><small>${r.x?`Ещё ${r.x[0]-n} до «${r.x[1]}»`:'Высший ранг'}</small><small>Все ранги ›</small></div>`;
      c.onclick=()=>ranks(n);
    }
  }
}
const later=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};

const prev=window.fetch;
window.fetch=async function(u,o){
  let q;try{q=JSON.parse(o.body)}catch(e){}
  const mine=q&&(q.op==='get'||q.op==='view');
  if(mine){const n=q.op==='view'?q.value:null;if(n!==cur){cur=n;active=null;saved=''}
    api(n?'frame_of':'frames',n).then(d=>{if(n===cur&&d.ok){active=n?d.frame:d.active;later()}}).catch(()=>{})}
  const res=await prev.apply(this,arguments);
  if(mine)res.clone().json().then(d=>{saved=d.profile?.avatar||''}).catch(()=>{});
  return res;
};
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
later();
})();