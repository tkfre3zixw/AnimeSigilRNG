// bgm-player-v3
(()=>{
const T=[{"n":"Lofi Midnight Club","f":"music/alex-morgan-lofi-midnight-club-568164.mp3"},{"n":"Lofi Vlog","f":"music/sub_clair-lofi-vlog-648966.mp3"},{"n":"Abstract Lofi","f":"music/zephiramusic-abstract-lofi-602638.mp3"},{"n":"Tokyo Lofi","f":"music/zephiramusic-tokyo-lofi-604786.mp3"}];
const MAX=100;
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:+v}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let cur=get('bgmT',0)%T.length,vol=get('bgmV',40),on=get('bgmOn',1),own=get('bgmOwn',0),rate=get('bgmRate',1),loop=get('bgmLoop',1);
let hidden=[];
try{hidden=(localStorage.getItem('bgmHide')||'').split(',').filter(Boolean)}catch(e){}
let mine=[],url=null,orig=null,drag=false,coverId=null,ready=false;
const covers=new Map();
const au=new Audio();au.preload='metadata';au.volume=vol/100;au.loop=!!loop;
const speed=()=>{au.defaultPlaybackRate=rate;au.playbackRate=rate};
speed();
const wake=e=>{
  if(e&&e.target&&e.target.closest&&e.target.closest('#bgm-play'))return;
  if(on&&au.getAttribute('src')&&au.paused&&!document.hidden)au.play().catch(()=>{});
};
['pointerdown','touchend','click'].forEach(n=>document.addEventListener(n,wake,true));
document.addEventListener('visibilitychange',()=>{document.hidden?au.pause():wake()});

const uid=window.Telegram?.WebApp?.initDataUnsafe?.user?.id||0;
const opener=(name,store,opt)=>async(mode,fn)=>{
  const d=await new Promise((ok,no)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>r.result.createObjectStore(store,opt);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  return new Promise((ok,no)=>{const t=d.transaction(store,mode);const r=fn(t.objectStore(store));t.oncomplete=()=>{d.close();ok(r.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}});
};
const tx=opener('bgm_'+uid,'t',{autoIncrement:true});
const cx=opener('bgmc_'+uid,'c');

const svg=(p,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
  down:svg('<path d="M6 9l6 6 6-6"/>'),
  play:svg('<path d="M8 5l11 7-11 7z" fill="currentColor"/>',28),
  pause:svg('<path d="M8 5v14M16 5v14" stroke-width="4"/>',28),
  prev:svg('<path d="M18 6l-9 6 9 6z" fill="currentColor"/><path d="M6 6v12"/>',26),
  next:svg('<path d="M6 6l9 6-9 6z" fill="currentColor"/><path d="M18 6v12"/>',26),
  loop:svg('<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',20),
  vol:svg('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',20),
  hide:svg('<path d="M3 3l18 18"/><path d="M10.6 5.1A11 11 0 0 1 12 5c7 0 10 7 10 7a17 17 0 0 1-3 3.9M6.6 6.6C3.6 8.5 2 12 2 12s3 7 10 7a10 10 0 0 0 4.4-1"/>',18),
  x:svg('<path d="M6 6l12 12M18 6L6 18"/>',18)
};
const disc='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#232a42"/><stop offset="1" stop-color="#2e2440"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="200" r="130" fill="#0b0e14" opacity=".85"/><circle cx="200" cy="200" r="100" fill="none" stroke="#fff" opacity=".06" stroke-width="3"/><circle cx="200" cy="200" r="75" fill="none" stroke="#fff" opacity=".06" stroke-width="3"/><circle cx="200" cy="200" r="42" fill="#4b5578"/><circle cx="200" cy="200" r="8" fill="#0b0e14"/></svg>');

document.head.insertAdjacentHTML('beforeend',`<style>
#bgm-btn{cursor:pointer;flex:none}
#bgm-btn.bgm-float{position:fixed;left:10px;bottom:92px;z-index:960;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid #ffffff22;background:#12151dee;color:#fff;font-size:18px}
#bgm-p{position:fixed;inset:0;z-index:961;display:none;overflow:hidden;background:#0b0e14;color:#d5d9e4;font:14px system-ui;text-align:center}
#bgm-p *{box-sizing:border-box}
#bgm-bg{position:absolute;inset:-60px;background-size:cover;background-position:center;filter:blur(55px) brightness(.22) saturate(.8)}
#bgm-sc{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 20px 32px}
#bgm-in{max-width:380px;margin:0 auto}
#bgm-p button{font-family:system-ui;color:#d5d9e4;border:0;background:none;padding:0;margin:0;cursor:pointer;display:flex;align-items:center;justify-content:center}
#bgm-p button:active{transform:scale(.95)}
#bgm-p #bgm-close{width:40px;height:40px;border-radius:50%;margin-left:auto;background:#ffffff0f}
#bgm-art{display:block;width:min(100%,280px,38vh);aspect-ratio:1;object-fit:cover;margin:4px auto 0;border-radius:20px;border:1px solid #ffffff14;box-shadow:0 16px 40px #000a;transition:transform .35s}
#bgm-p.paused #bgm-art{transform:scale(.94)}
.bgm-cv{display:flex;justify-content:center;gap:8px;margin-top:10px}
#bgm-p .bgm-cv button{height:30px;padding:0 14px;border-radius:15px;background:#ffffff0d;color:#9aa1b5;font-size:12px;font-weight:600}
#bgm-title{margin-top:12px;font-size:18px;font-weight:800;color:#eef0f6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bgm-artist{margin-top:3px;color:#7d849a;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bgm-p input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:24px;margin:0;padding:0;border:0;background:transparent;--p:0%;--b:0%}
#bgm-p input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(90deg,#8b97d6 var(--p),transparent var(--p)),linear-gradient(90deg,#ffffff26 var(--b),#ffffff12 var(--b))}
#bgm-p input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;margin-top:-4px;border-radius:50%;background:#c3caee}
#bgm-seek{margin-top:12px!important}
.bgm-time{display:flex;justify-content:space-between;color:#6d748a;font-size:12px;font-variant-numeric:tabular-nums}
.bgm-ctl{display:flex;align-items:center;justify-content:center;gap:28px;margin:8px 0 14px}
#bgm-p #bgm-play{width:66px;height:66px;border-radius:50%;background:#2a3150;border:1px solid #8b97d655;color:#e3e7fa}
#bgm-p .bgm-side{width:44px;height:44px}
.bgm-rates{display:flex;gap:6px}
#bgm-p .bgm-rates button{flex:1;height:34px;border-radius:11px;background:#ffffff0a;border:1px solid transparent;color:#8a91a6;font-size:13px;font-weight:700}
#bgm-p .bgm-rates button.on{background:#8b97d622;border-color:#8b97d666;color:#dde2fb}
#bgm-p .bgm-rates #bgm-loop{flex:none;width:44px}
.bgm-vol{display:flex;align-items:center;gap:10px;margin:12px 0 4px;color:#7d849a}
.bgm-h{text-align:left;margin:16px 2px 8px;font-size:11px;font-weight:800;letter-spacing:.1em;color:#5f667b}
.bgm-row{display:flex;gap:6px;margin-bottom:6px}
#bgm-p .bgm-track{flex:1;min-width:0;height:44px;justify-content:flex-start;padding:0 14px;border-radius:13px;background:#ffffff0a;border:1px solid transparent;font-size:14px;font-weight:600}
.bgm-track span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bgm-p .bgm-track.on{background:#8b97d61f;border-color:#8b97d655;color:#eef0fc}
#bgm-p .bgm-del{width:44px;flex:none;border-radius:13px;background:#ffffff0a;color:#6d748a}
#bgm-p .bgm-wide{width:100%;height:44px;margin-top:8px;border-radius:13px;background:#ffffff0a;color:#aab0c2;font-weight:700}
#bgm-p #bgm-add{border:1px dashed #ffffff2e}
#bgm-msg{margin:8px 0;color:#5f667b;font-size:12px}
</style>`);

const btn=document.createElement('button');btn.id='bgm-btn';btn.textContent='\u{1F3B5}';
const box=document.createElement('div');box.id='bgm-p';
box.innerHTML=`<div id="bgm-bg"></div><div id="bgm-sc"><div id="bgm-in">
<button id="bgm-close">${I.down}</button>
<img id="bgm-art" alt="">
<div class="bgm-cv"><button id="bgm-cover">Сменить обложку</button><button id="bgm-reset">Сбросить</button></div>
<input id="bgm-img" type="file" accept="image/*" style="display:none">
<div id="bgm-title"></div><div id="bgm-artist"></div>
<input id="bgm-seek" type="range" min="0" max="1000" value="0">
<div class="bgm-time"><span id="bgm-now">0:00</span><span id="bgm-dur">0:00</span></div>
<div class="bgm-ctl"><button class="bgm-side" id="bgm-prev">${I.prev}</button><button id="bgm-play"></button><button class="bgm-side" id="bgm-next">${I.next}</button></div>
<div class="bgm-rates">${[.75,1,1.25,1.5].map(r=>`<button data-r="${r}">${r}×</button>`).join('')}<button id="bgm-loop" title="Повтор трека">${I.loop}</button></div>
<div class="bgm-vol">${I.vol}<input id="bgm-v" type="range" min="0" max="100" value="${vol}"></div>
<div class="bgm-h">ТРЕКИ</div><div id="bgm-list"></div>
<button class="bgm-wide" id="bgm-show"></button>
<button class="bgm-wide" id="bgm-add"></button>
<input id="bgm-file" type="file" multiple accept="audio/*,.mp3,.m4a" style="display:none">
<div id="bgm-msg">Свои треки слышишь только ты</div>
<button class="bgm-wide" id="bgm-sfx"></button>
</div></div>`;
document.body.append(box);
const $=s=>box.querySelector(s);
const say=t=>{$('#bgm-msg').textContent=t};
const fmt=s=>isFinite(s)&&s>0?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';

// ---------- обложки ----------
const str=(b,i,n)=>String.fromCharCode(...b.subarray(i,i+n));
const be=(b,i)=>((b[i]<<24)|(b[i+1]<<16)|(b[i+2]<<8)|b[i+3])>>>0;
const safe=(b,i)=>(b[i]<<21)|(b[i+1]<<14)|(b[i+2]<<7)|b[i+3];
const image=d=>d.length>100?new Blob([d],{type:d[0]===0x89?'image/png':'image/jpeg'}):null;
function id3(b){
  const ver=b[3],end=Math.min(b.length,10+safe(b,6));
  let i=10;
  if(b[5]&64&&ver>2)i+=ver===4?safe(b,10):be(b,10)+4;
  while(i+10<end){
    const head=ver===2?6:10,name=str(b,i,ver===2?3:4);
    const size=ver===2?(b[i+3]<<16)|(b[i+4]<<8)|b[i+5]:ver===4?safe(b,i+4):be(b,i+4);
    if(!size||!b[i])break;
    if(name==='APIC'||name==='PIC'){
      let f=b.subarray(i+head,i+head+size);
      if(b[5]&128||(ver===4&&b[i+9]&2))f=f.filter((v,k)=>!(v===0&&f[k-1]===255));
      if(ver===4&&b[i+9]&1)f=f.subarray(4);
      const enc=f[0];
      let p=1;
      if(ver===2)p=4;else{while(p<f.length&&f[p])p++;p++}
      p++;
      if(enc===1||enc===2){while(p+1<f.length&&(f[p]||f[p+1]))p+=2;p+=2}
      else{while(p<f.length&&f[p])p++;p++}
      return image(f.subarray(p));
    }
    i+=head+size;
  }
  return null;
}
function mp4(b,from,to){
  let i=from;
  while(i+8<=to){
    const size=be(b,i),name=str(b,i+4,4);
    if(size<8)break;
    const end=Math.min(to,i+size);
    if(name==='data')return image(b.subarray(i+16,end));
    if(['moov','udta','meta','ilst','covr'].includes(name)){
      const r=mp4(b,i+(name==='meta'?12:8),end);
      if(r)return r;
    }
    i+=size;
  }
  return null;
}
async function readCover(t){
  const part=async(a,z)=>{
    if(t.blob)return new Uint8Array(await t.blob.slice(a,z).arrayBuffer());
    const r=await fetch(t.f,{headers:{Range:'bytes='+a+'-'+(z-1)}});
    const all=new Uint8Array(await r.arrayBuffer());
    return r.status===206?all:all.subarray(a,z);
  };
  const h=await part(0,12);
  if(str(h,0,3)==='ID3')return id3(await part(0,10+safe(h,6)));
  if(t.blob&&str(h,4,4)==='ftyp'){const b=await part(0,t.blob.size);return mp4(b,0,b.length)}
  return null;
}
const showArt=src=>{$('#bgm-art').src=src;$('#bgm-bg').style.backgroundImage=`url("${src}")`};
const forget=id=>{const s=covers.get(id);if(s&&s.src.startsWith('blob:'))URL.revokeObjectURL(s.src);covers.delete(id)};
async function cover(t){
  const id=t?t.id:null;
  coverId=id;
  let c=id&&covers.get(id);
  if(!c){
    showArt(disc);$('#bgm-reset').style.display='none';
    if(!t)return;
    c={src:disc,custom:false};
    try{const b=await cx('readonly',s=>s.get(id));if(b)c={src:URL.createObjectURL(b),custom:true}}catch(e){}
    if(!c.custom){try{const b=await readCover(t);if(b)c.src=URL.createObjectURL(b)}catch(e){}}
    covers.set(id,c);
  }
  if(coverId!==id)return;
  showArt(c.src);$('#bgm-reset').style.display=c.custom?'':'none';
}
const shrink=file=>new Promise((ok,no)=>{
  const u=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{
    const side=Math.min(img.width,img.height),size=Math.min(600,side);
    const c=document.createElement('canvas');c.width=c.height=size;
    c.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,size,size);
    URL.revokeObjectURL(u);
    c.toBlob(b=>b?ok(b):no(),'image/jpeg',.85);
  };
  img.onerror=()=>{URL.revokeObjectURL(u);no()};
  img.src=u;
});

// ---------- список и управление ----------
let all=()=>[...T.map((t,i)=>({id:'t'+i,i,name:t.n,f:t.f})).filter(t=>!hidden.includes(t.id)),...mine.map(m=>({id:'o'+m.key,key:m.key,name:m.name,blob:m.blob}))];
const now=()=>{const a=all();return a.find(t=>own?t.key===own:t.i===cur)||a[0]||null};
const draw=()=>{
  const d=au.duration,ok=isFinite(d)&&d>0;
  const buf=ok&&au.buffered.length?au.buffered.end(au.buffered.length-1)/d*100:0;
  if(!drag){
    const p=ok?au.currentTime/d:0;
    $('#bgm-seek').value=p*1000;$('#bgm-seek').style.setProperty('--p',p*100+'%');
    $('#bgm-now').textContent=fmt(au.currentTime);
  }
  $('#bgm-seek').style.setProperty('--b',buf+'%');
  $('#bgm-dur').textContent=fmt(d);
};
const mark=()=>{
  const playing=!au.paused;
  btn.style.opacity=on?'1':'.5';
  box.classList.toggle('paused',!playing);
  $('#bgm-play').innerHTML=playing?I.pause:I.play;
  $('#bgm-loop').classList.toggle('on',!!loop);
  box.querySelectorAll('[data-r]').forEach(b=>b.classList.toggle('on',+b.dataset.r===rate));
  $('#bgm-v').style.setProperty('--p',vol+'%');
  const t=now();
  box.querySelectorAll('[data-id]').forEach(b=>b.classList.toggle('on',!!t&&b.dataset.id===t.id));
  const s=$('#bgm-sfx');s.style.display=orig?'':'none';
  if(orig){const x=orig.textContent.trim();s.textContent=x.includes('\u{1F507}')?'Звуки игры: выключены':/[\u{1F508}\u{1F509}\u{1F50A}]/u.test(x)?'Звуки игры: включены':'Звуки игры: вкл / выкл'}
};
const info=()=>{
  const t=now(),p=t?t.name.split(' - '):[];
  $('#bgm-title').textContent=t?(p.length>1?p.slice(1).join(' - '):t.name):'Нет треков';
  $('#bgm-artist').textContent=!t?'Добавь свой или верни скрытые':p.length>1?p[0]:t.blob?'Моя музыка':'Lofi';
  $('#bgm-cover').style.display=t?'':'none';
  if(box.style.display==='block')cover(t);
  draw();mark();
};
const load=t=>{
  if(url){URL.revokeObjectURL(url);url=null}
  if(!t){au.pause();au.removeAttribute('src');au.load();own=0}
  else if(t.blob){own=t.key;url=URL.createObjectURL(t.blob);au.src=url}
  else{own=0;cur=t.i;put('bgmT',cur);au.src=t.f}
  put('bgmOwn',own);speed();info();
};
const start=()=>{if(!au.getAttribute('src'))return;on=1;put('bgmOn',1);au.play().catch(()=>{});mark()};
let step=n=>{const a=all();if(!a.length)return;const t=now(),i=a.findIndex(x=>x.id===t.id);load(a[(i+n+a.length)%a.length]);start()};
// убрать трек из списка и перейти дальше, если он сейчас играл
const drop=async(t,action)=>{
  const a=all(),i=a.findIndex(x=>x.id===t.id),was=now()?.id===t.id,playing=!au.paused;
  const next=a[(i+1)%a.length];
  await action();
  render();
  if(was){load(next&&next.id!==t.id?all().find(x=>x.id===next.id)||null:null);if(playing)start()}
};
function render(){
  const wrap=$('#bgm-list');wrap.innerHTML='';
  all().forEach(t=>{
    const row=document.createElement('div');row.className='bgm-row';
    const b=document.createElement('button');b.className='bgm-track';b.dataset.id=t.id;
    const s=document.createElement('span');s.textContent=t.name;b.append(s);
    b.onclick=()=>{load(t);start()};
    const del=document.createElement('button');del.className='bgm-del';
    del.innerHTML=t.blob?I.x:I.hide;del.title=t.blob?'Удалить':'Скрыть';
    del.onclick=async()=>{
      if(t.blob&&!confirm('Удалить трек?'))return;
      try{
        await drop(t,async()=>{
          if(t.blob){
            await tx('readwrite',s=>s.delete(t.key));
            try{await cx('readwrite',s=>s.delete(t.id))}catch(e){}
            forget(t.id);
            mine=mine.filter(m=>m.key!==t.key);
          }else{hidden.push(t.id);put('bgmHide',hidden.join(','))}
        });
      }catch(e){say('Не получилось удалить трек')}
    };
    row.append(b,del);wrap.append(row);
  });
  $('#bgm-show').style.display=hidden.length?'':'none';
  $('#bgm-show').textContent=`Показать скрытые (${hidden.length})`;
  $('#bgm-add').textContent=`+ Своя музыка (${mine.length}/${MAX})`;
  mark();
}
async function list(){
  const keys=await tx('readonly',s=>s.getAllKeys()),files=await tx('readonly',s=>s.getAll());
  mine=keys.map((key,i)=>({key,name:files[i].name,blob:files[i].blob}));
  render();
}

// ---------- кнопка в шапке ----------
const find=()=>{
  const els=[...document.querySelectorAll('button,[role=button],[onclick],div,span,a')].filter(x=>!x.closest('#bgm-p,#bgm-btn,#mem,#gm'));
  const el=els.find(x=>/^[\u{1F508}\u{1F509}\u{1F50A}\u{1F507}]\uFE0F?$/u.test(x.textContent.trim()))
    ||els.find(x=>x.matches('button,[role=button],[onclick]')&&/snd|sound|mute|volume|звук/i.test([x.id,x.getAttribute('class'),x.title,x.getAttribute('aria-label'),x.getAttribute('onclick')].join(' ')));
  return el?(el.closest('button')||el):null;
};
const place=()=>{
  if(!orig||!orig.isConnected){
    orig=find();
    if(orig){
      const c=getComputedStyle(orig);
      btn.className=orig.getAttribute('class')||'';
      ['width','height','min-width','border-radius','border','background','padding','margin','font-size','color','box-shadow'].forEach(p=>btn.style.setProperty(p,c.getPropertyValue(p)));
    }
  }
  if(orig){
    if(btn.nextSibling!==orig){btn.classList.remove('bgm-float');orig.before(btn)}
    if(orig.style.display!=='none')orig.style.setProperty('display','none','important');
  }else if(!btn.isConnected){btn.className='bgm-float';document.body.append(btn)}
};

btn.onclick=e=>{e.preventDefault();e.stopPropagation();box.style.display='block';info()};
$('#bgm-close').onclick=()=>{box.style.display='none'};
$('#bgm-play').onclick=()=>{
  if(au.paused)start();
  else{on=0;put('bgmOn',0);au.pause();mark()}
};
$('#bgm-prev').onclick=()=>{if(au.currentTime>3){au.currentTime=0;draw()}else step(-1)};
$('#bgm-next').onclick=()=>step(1);
$('#bgm-loop').onclick=()=>{loop=loop?0:1;au.loop=!!loop;put('bgmLoop',loop);say(loop?'Повтор одного трека':'Треки играют по очереди');mark()};
box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{rate=+b.dataset.r;put('bgmRate',rate);speed();mark()});
$('#bgm-seek').oninput=e=>{
  drag=true;
  e.target.style.setProperty('--p',e.target.value/10+'%');
  $('#bgm-now').textContent=fmt(e.target.value/1000*au.duration);
};
$('#bgm-seek').onchange=e=>{if(isFinite(au.duration))au.currentTime=e.target.value/1000*au.duration;drag=false;draw()};
$('#bgm-v').oninput=e=>{vol=+e.target.value;au.volume=vol/100;put('bgmV',vol);mark()};
$('#bgm-sfx').onclick=()=>{if(orig){orig.click();setTimeout(mark,60)}};
$('#bgm-show').onclick=()=>{
  const empty=!now();
  hidden=[];put('bgmHide','');render();
  if(empty)load(now());else info();
};
$('#bgm-cover').onclick=()=>$('#bgm-img').click();
$('#bgm-img').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';
  const t=now();if(!f||!t)return;
  try{
    const b=await shrink(f);
    await cx('readwrite',s=>s.put(b,t.id));
    forget(t.id);cover(now());say('Обложка обновлена');
  }catch(err){say('Не получилось поставить эту картинку')}
};
$('#bgm-reset').onclick=async()=>{
  const t=now();if(!t)return;
  try{await cx('readwrite',s=>s.delete(t.id));forget(t.id);cover(now())}catch(e){say('Не получилось сбросить обложку')}
};
$('#bgm-add').onclick=()=>{if(mine.length>=MAX)return say(`Лимит ${MAX} треков, удали лишние`);$('#bgm-file').click()};
$('#bgm-file').onchange=async e=>{
  const files=[...e.target.files];e.target.value='';if(!files.length)return;
  let added=0,skipped=0,first=null;
  say('Добавляю...');
  for(const f of files){
    if(mine.length+added>=MAX||f.size>10*1024*1024||!au.canPlayType(f.type||'audio/mpeg')){skipped++;continue}
    try{
      const key=await tx('readwrite',s=>s.add({name:f.name.replace(/\.[^.]+$/,''),blob:f}));
      first=first||key;added++;
    }catch(err){skipped++}
  }
  try{await list()}catch(err){}
  if(first){load(all().find(t=>t.key===first)||now());start()}
  say(`Добавлено: ${added}`+(skipped?`, пропущено: ${skipped} (больше 10 МБ, не тот формат, лимит или нет места)`:''));
};
['timeupdate','durationchange','progress','seeked'].forEach(n=>au.addEventListener(n,draw));
['play','pause'].forEach(n=>au.addEventListener(n,mark));
au.addEventListener('ended',()=>{if(!loop)step(1)});

// bgm-extra
{
const text=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
let fav=text('bgmFav','').split(',').filter(Boolean),order=text('bgmOrder','').split(',').filter(Boolean),names={},shuf=get('bgmShuf',0),query='',menu=null,sleepAt=0,sleepMin=0,past=[];
try{names=JSON.parse(text('bgmNames','{}'))||{}}catch(e){}

const baseAll=all;
all=()=>{
  const pos=t=>{const i=order.indexOf(t.id);return i<0?1e6:i};
  return baseAll().map(t=>({...t,name:names[t.id]||t.name})).sort((a,b)=>(fav.includes(b.id)-fav.includes(a.id))||(pos(a)-pos(b)));
};

const baseStep=step;
step=n=>{
  if(!shuf)return baseStep(n);
  const a=all(),t=now();if(!a.length)return;
  let next=null;
  if(n<0){while(past.length&&!next){const id=past.pop();next=a.find(x=>x.id===id)}}
  else{
    if(t)past.push(t.id);
    const rest=a.filter(x=>!t||x.id!==t.id);
    next=rest[Math.floor(Math.random()*rest.length)];
  }
  load(next||t||a[0]);start();
};

document.head.insertAdjacentHTML('beforeend',`<style>
#bgm-p .bgm-rates #bgm-shuf{flex:none;width:44px}
#bgm-p #bgm-q,#bgm-p .bgm-edit input{width:100%;height:40px;margin:0 0 8px;padding:0 14px;border-radius:12px;border:1px solid #ffffff14;background:#ffffff0a;color:#eef0f6;font:14px system-ui;outline:none}
#bgm-p .bgm-track{padding-left:6px;gap:10px}
.bgm-track img{width:32px;height:32px;flex:none;border-radius:8px;object-fit:cover}
#bgm-p .bgm-del{width:36px}
#bgm-p .bgm-del.fav{color:#e58bb0}
.bgm-edit{margin:0 0 10px}
.bgm-edit div{display:flex;gap:6px}
#bgm-p .bgm-edit button{flex:1;height:34px;border-radius:11px;background:#8b97d61a;font-size:12px;font-weight:700}
.bgm-sleep{display:flex;align-items:center;gap:6px;margin-top:8px;color:#7d849a;font-size:12px}
.bgm-sleep span{flex:1;text-align:left}
#bgm-p .bgm-sleep button{height:30px;padding:0 12px;border-radius:10px;background:#ffffff0a;border:1px solid transparent;font-size:12px}
#bgm-p .bgm-sleep button.on{background:#8b97d622;border-color:#8b97d666}
</style>`);

const shufIcon=svg('<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',20);
const heart=f=>svg(`<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"${f?' fill="currentColor"':''}/>`,18);
const dots=svg('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.5"/>',18);

$('#bgm-loop').insertAdjacentHTML('beforebegin',`<button id="bgm-shuf" title="Перемешать">${shufIcon}</button>`);
$('#bgm-shuf').classList.toggle('on',!!shuf);
$('#bgm-shuf').onclick=()=>{
  shuf=shuf?0:1;put('bgmShuf',shuf);past=[];
  if(shuf&&loop)$('#bgm-loop').onclick();
  $('#bgm-shuf').classList.toggle('on',!!shuf);
  say(shuf?'Перемешивание включено':'Треки идут по порядку');
};

box.querySelector('.bgm-vol').insertAdjacentHTML('afterend',`<div class="bgm-sleep"><span id="bgm-left">Таймер сна</span>${[15,30,60].map(m=>`<button data-m="${m}">${m} мин</button>`).join('')}</div>`);
const sleepDraw=()=>{
  $('#bgm-left').textContent=sleepAt?'Выключу через '+fmt((sleepAt-Date.now())/1000):'Таймер сна';
  box.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',!!sleepAt&&+b.dataset.m===sleepMin));
};
box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{
  const m=+b.dataset.m;
  if(sleepAt&&sleepMin===m)sleepAt=0;
  else{sleepMin=m;sleepAt=Date.now()+m*60000}
  sleepDraw();
});
setInterval(()=>{
  if(!sleepAt)return;
  if(Date.now()>=sleepAt){sleepAt=0;on=0;put('bgmOn',0);au.pause();mark()}
  sleepDraw();
},1000);

async function getCover(t){
  let c=covers.get(t.id);
  if(c)return c;
  c={src:disc,custom:false};
  try{const b=await cx('readonly',s=>s.get(t.id));if(b)c={src:URL.createObjectURL(b),custom:true}}catch(e){}
  if(!c.custom){try{const b=await readCover(t);if(b)c.src=URL.createObjectURL(b)}catch(e){}}
  covers.set(t.id,c);
  return c;
}
const seen=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  seen.unobserve(e.target);
  const t=all().find(x=>x.id===e.target.dataset.th);
  if(t)getCover(t).then(c=>{e.target.src=c.src});
}));
const baseCover=cover;
cover=async t=>{
  await baseCover(t);
  const c=t&&covers.get(t.id);
  if(c)box.querySelectorAll('[data-th]').forEach(i=>{if(i.dataset.th===t.id)i.src=c.src});
};

$('#bgm-list').insertAdjacentHTML('beforebegin','<input id="bgm-q" type="text" placeholder="Поиск трека">');
const filter=()=>box.querySelectorAll('.bgm-item').forEach(x=>{x.style.display=x.dataset.name.includes(query)?'':'none'});
$('#bgm-q').oninput=e=>{query=e.target.value.trim().toLowerCase();filter()};

const action=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b};
const move=(id,n)=>{
  const ids=all().map(t=>t.id),i=ids.indexOf(id),j=i+n;
  if(j<0||j>=ids.length||fav.includes(ids[j])!==fav.includes(id))return;
  [ids[i],ids[j]]=[ids[j],ids[i]];
  order=ids;put('bgmOrder',order.join(','));render();
};
const rename=(id,value)=>{
  const v=value.trim().slice(0,80);
  if(v)names[id]=v;else delete names[id];
  put('bgmNames',JSON.stringify(names));menu=null;render();info();
};

const baseRender=render;
render=()=>{
  baseRender();
  seen.disconnect();
  const tracks=all();
  [...$('#bgm-list').children].forEach((row,i)=>{
    const t=tracks[i];if(!t)return;
    const item=document.createElement('div');item.className='bgm-item';item.dataset.name=t.name.toLowerCase();
    row.before(item);item.append(row);
    const img=document.createElement('img');img.dataset.th=t.id;img.alt='';img.src=covers.get(t.id)?.src||disc;
    row.querySelector('.bgm-track').prepend(img);
    if(!covers.has(t.id))seen.observe(img);
    const isFav=fav.includes(t.id);
    const like=document.createElement('button');like.className='bgm-del'+(isFav?' fav':'');like.innerHTML=heart(isFav);like.title='Избранное';
    like.onclick=()=>{fav=isFav?fav.filter(x=>x!==t.id):[...fav,t.id];put('bgmFav',fav.join(','));render()};
    const more=document.createElement('button');more.className='bgm-del';more.innerHTML=dots;more.title='Ещё';
    more.onclick=()=>{menu=menu===t.id?null:t.id;render()};
    row.querySelector('.bgm-track').after(like,more);
    if(menu!==t.id)return;
    const edit=document.createElement('div');edit.className='bgm-edit';
    const input=document.createElement('input');input.type='text';input.value=t.name;input.maxLength=80;
    const acts=document.createElement('div');
    acts.append(action('Сохранить имя',()=>rename(t.id,input.value)),action('↑ Выше',()=>move(t.id,-1)),action('↓ Ниже',()=>move(t.id,1)));
    edit.append(input,acts);item.append(edit);
  });
  filter();
};
/*DRAG*/
{
const list=$('#bgm-list'),sc=$('#bgm-sc');
let press=null,held=null,doneAt=0;
document.head.insertAdjacentHTML('beforeend',`<style>
#bgm-list{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#bgm-list img{pointer-events:none}
#bgm-list.sorting .bgm-item{transition:transform .18s ease}
#bgm-list .bgm-item.lifted{position:relative;z-index:5;transition:none}
#bgm-list .bgm-item.lifted .bgm-track{background:#2a3150;border-color:#8b97d6;box-shadow:0 10px 24px #000a}
</style>`);
box.querySelector('.bgm-h').textContent='ТРЕКИ · зажми и перетащи';
const idOf=x=>x.querySelector('.bgm-track').dataset.id;
const cancel=()=>{if(press){clearTimeout(press.timer);press=null}};
const update=()=>{
  const {items,rects,from,lo,hi,item}=held,own=rects[from];
  let dy=held.y-held.startY+sc.scrollTop-held.scroll;
  dy=Math.max(rects[lo].top-own.top,Math.min(rects[hi].bottom-own.bottom,dy));
  item.style.transform=`translateY(${dy}px) scale(1.02)`;
  let to=from;
  for(let i=lo;i<=hi;i++){
    const mid=rects[i].top+rects[i].height/2;
    if(i>from&&own.bottom+dy>mid)to=i;
    if(i<from&&own.top+dy<mid)to=Math.min(to,i);
  }
  if(to!==held.to&&typeof haptic==='function')haptic('impact','light');
  held.to=to;
  items.forEach((x,i)=>{
    if(i===from)return;
    const s=i>from&&i<=to?-held.h:i<from&&i>=to?held.h:0;
    x.style.transform=s?`translateY(${s}px)`:'';
  });
};
const finish=save=>{
  cancel();
  if(!held)return;
  const {items,from,to,item,raf}=held;
  cancelAnimationFrame(raf);held=null;doneAt=Date.now();
  list.classList.remove('sorting');item.classList.remove('lifted');
  items.forEach(x=>{x.style.transform=''});
  if(!save||from===to)return;
  const ids=items.map(idOf),moved=ids.splice(from,1)[0];
  ids.splice(to,0,moved);
  order=ids;put('bgmOrder',order.join(','));
  const top=sc.scrollTop;render();sc.scrollTop=top;
};
const tick=()=>{
  if(!held)return;
  if(!held.item.isConnected)return finish(false);
  const r=sc.getBoundingClientRect();
  if(held.y<r.top+60&&held.y<held.startY-10)sc.scrollTop-=7;
  if(held.y>r.bottom-60&&held.y>held.startY+10)sc.scrollTop+=7;
  update();
  held.raf=requestAnimationFrame(tick);
};
const lift=()=>{
  const {item,y}=press;press=null;
  const items=[...list.children],from=items.indexOf(item);
  if(from<0)return;
  const rects=items.map(x=>x.getBoundingClientRect());
  const liked=i=>fav.includes(idOf(items[i]));
  let lo=from,hi=from;
  while(lo>0&&liked(lo-1)===liked(from))lo--;
  while(hi<items.length-1&&liked(hi+1)===liked(from))hi++;
  held={items,rects,from,to:from,lo,hi,item,startY:y,y,scroll:sc.scrollTop,h:rects[from].height+6,raf:0};
  list.classList.add('sorting');item.classList.add('lifted');
  if(typeof haptic==='function')haptic('impact','medium');
  held.raf=requestAnimationFrame(tick);
};
const down=(x,y,target)=>{
  cancel();
  if(held||query||target.closest('.bgm-edit,.bgm-del'))return;
  const item=target.closest('.bgm-item');
  if(item)press={x,y,item,timer:setTimeout(lift,300)};
};
const moveTo=(x,y)=>{
  if(held)held.y=y;
  else if(press&&Math.hypot(x-press.x,y-press.y)>8)cancel();
};
list.addEventListener('touchstart',e=>{if(e.touches.length===1)down(e.touches[0].clientX,e.touches[0].clientY,e.target)},{passive:true});
list.addEventListener('touchmove',e=>{if(held)e.preventDefault();moveTo(e.touches[0].clientX,e.touches[0].clientY)},{passive:false});
list.addEventListener('touchend',e=>{if(held)e.preventDefault();finish(true)});
list.addEventListener('touchcancel',()=>finish(false));
list.addEventListener('mousedown',e=>{if(e.button===0)down(e.clientX,e.clientY,e.target)});
window.addEventListener('mousemove',e=>moveTo(e.clientX,e.clientY));
window.addEventListener('mouseup',()=>finish(true));
list.addEventListener('click',e=>{if(Date.now()-doneAt<350){e.preventDefault();e.stopPropagation()}},true);
list.addEventListener('contextmenu',e=>e.preventDefault());
}
/*DRAG-END*/
}
// bgm-extra-end
// bgm-hide
{
document.head.insertAdjacentHTML('beforeend',`<style>
#bgm-in{position:relative}
#bgm-p #bgm-hide{position:absolute;right:0;top:48px;z-index:2;width:40px;height:40px;border-radius:50%;background:#ffffff0f}
#bgm-p #bgm-art{width:min(calc(100% - 96px),280px,38vh)}
</style>`);
$('#bgm-close').insertAdjacentHTML('afterend',`<button id="bgm-hide" title="Скрыть трек">${I.hide}</button>`);
$('#bgm-hide').onclick=async()=>{
  const t=now();if(!t)return;
  await drop(t,async()=>{hidden.push(t.id);put('bgmHide',hidden.join(','))});
  info();say('Трек скрыт');
};
const hideAll=all;all=()=>hideAll().filter(t=>!hidden.includes(t.id));
const hideCover=cover;
cover=t=>{$('#bgm-hide').style.display=t?'':'none';return hideCover(t)};
const hideRender=render;
render=()=>{hideRender();box.querySelectorAll('#bgm-list [title="Скрыть"]').forEach(b=>b.remove())};
}
// bgm-hide-end
place();setInterval(place,700);
const begin=()=>{if(ready)return;ready=true;render();load(now());wake()};
list().then(begin).catch(()=>{begin();say('Свои треки здесь недоступны')});
})();
// bgm-end