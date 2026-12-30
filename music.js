// bgm-player-v2
(()=>{
const T=[{"n":"Lofi Midnight Club","f":"music/alex-morgan-lofi-midnight-club-568164.mp3"},{"n":"Lofi Vlog","f":"music/sub_clair-lofi-vlog-648966.mp3"},{"n":"Abstract Lofi","f":"music/zephiramusic-abstract-lofi-602638.mp3"},{"n":"Tokyo Lofi","f":"music/zephiramusic-tokyo-lofi-604786.mp3"}];
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:+v}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let cur=get('bgmT',0)%T.length,vol=get('bgmV',40),on=get('bgmOn',1),own=get('bgmOwn',0),rate=get('bgmRate',1),loop=get('bgmLoop',1);
let mine=[],url=null,orig=null,drag=false,coverId=null;
const covers=new Map();
const au=new Audio();au.preload='metadata';au.volume=vol/100;au.loop=!!loop;au.src=T[cur].f;
const speed=()=>{au.defaultPlaybackRate=rate;au.playbackRate=rate};
speed();
const wake=e=>{
  if(e&&e.target&&e.target.closest&&e.target.closest('#bgm-play'))return;
  if(on&&au.getAttribute('src')&&au.paused&&!document.hidden)au.play().catch(()=>{});
};
['pointerdown','touchend','click'].forEach(n=>document.addEventListener(n,wake,true));
document.addEventListener('visibilitychange',()=>{document.hidden?au.pause():wake()});

const uid=window.Telegram?.WebApp?.initDataUnsafe?.user?.id||0;
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('bgm_'+uid,1);r.onupgradeneeded=()=>r.result.createObjectStore('t',{autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('t',mode);const r=fn(t.objectStore('t'));t.oncomplete=()=>{d.close();ok(r.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})};

const svg=(p,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
  down:svg('<path d="M6 9l6 6 6-6"/>'),
  play:svg('<path d="M8 5l11 7-11 7z" fill="currentColor"/>',30),
  pause:svg('<path d="M8 5v14M16 5v14" stroke-width="4"/>',30),
  prev:svg('<path d="M18 6l-9 6 9 6z" fill="currentColor"/><path d="M6 6v12"/>',28),
  next:svg('<path d="M6 6l9 6-9 6z" fill="currentColor"/><path d="M18 6v12"/>',28),
  loop:svg('<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',20),
  vol:svg('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',20),
  x:svg('<path d="M6 6l12 12M18 6L6 18"/>',18)
};
const disc='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b5bdb"/><stop offset=".55" stop-color="#7048e8"/><stop offset="1" stop-color="#f06595"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="200" r="130" fill="#0b1020" opacity=".85"/><circle cx="200" cy="200" r="100" fill="none" stroke="#fff" opacity=".08" stroke-width="3"/><circle cx="200" cy="200" r="75" fill="none" stroke="#fff" opacity=".08" stroke-width="3"/><circle cx="200" cy="200" r="42" fill="url(#g)"/><circle cx="200" cy="200" r="8" fill="#0b1020"/></svg>');

document.head.insertAdjacentHTML('beforeend',`<style>
#bgm-btn{cursor:pointer;flex:none}
#bgm-btn.bgm-float{position:fixed;left:10px;bottom:92px;z-index:960;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid #60a5fa88;background:#0f182bdd;color:#fff;font-size:18px}
#bgm-p{position:fixed;inset:0;z-index:961;display:none;overflow:hidden;background:#101a2e;color:#fff;font:14px system-ui;text-align:center}
#bgm-p *{box-sizing:border-box}
#bgm-bg{position:absolute;inset:-60px;background-size:cover;background-position:center;filter:blur(45px) brightness(.38) saturate(1.3)}
#bgm-sc{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 20px 32px}
#bgm-in{max-width:380px;margin:0 auto}
#bgm-p button{font-family:system-ui;color:#fff;border:0;background:none;padding:0;margin:0;cursor:pointer;display:flex;align-items:center;justify-content:center}
#bgm-p button:active{transform:scale(.94)}
#bgm-close{width:42px;height:42px;border-radius:50%;margin-left:auto!important;background:#ffffff1c!important}
#bgm-art{display:block;width:min(100%,300px,40vh);aspect-ratio:1;object-fit:cover;margin:6px auto 0;border-radius:18px;box-shadow:0 18px 50px #000a;transition:transform .35s}
#bgm-p.paused #bgm-art{transform:scale(.92)}
#bgm-title{margin-top:18px;font-size:19px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bgm-artist{margin-top:3px;color:#ffffff8c;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bgm-p input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:24px;margin:0;padding:0;border:0;background:transparent;--p:0%;--b:0%}
#bgm-p input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:5px;background:linear-gradient(90deg,#fff var(--p),transparent var(--p)),linear-gradient(90deg,#ffffff45 var(--b),#ffffff22 var(--b))}
#bgm-p input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:-4.5px;border-radius:50%;background:#fff;box-shadow:0 1px 6px #0008}
#bgm-seek{margin-top:14px!important}
.bgm-time{display:flex;justify-content:space-between;color:#ffffff80;font-size:12px;font-variant-numeric:tabular-nums}
.bgm-ctl{display:flex;align-items:center;justify-content:center;gap:26px;margin:10px 0 16px}
#bgm-p #bgm-play{width:70px;height:70px;border-radius:50%;background:#fff;color:#101a2e;box-shadow:0 8px 24px #0007}
#bgm-p .bgm-side{width:44px;height:44px}
.bgm-rates{display:flex;gap:6px;align-items:center}
#bgm-p .bgm-rates button{flex:1;height:36px;border-radius:12px;background:#ffffff14;font-size:13px;font-weight:700}
#bgm-p .bgm-rates button.on{background:#fff;color:#101a2e}
#bgm-p .bgm-rates #bgm-loop{flex:none;width:46px}
.bgm-vol{display:flex;align-items:center;gap:10px;margin:14px 0 6px;color:#ffffffaa}
.bgm-h{text-align:left;margin:18px 2px 8px;font-size:12px;font-weight:800;letter-spacing:.08em;color:#ffffff70}
.bgm-row{display:flex;gap:6px;margin-bottom:6px}
#bgm-p .bgm-track{flex:1;min-width:0;height:46px;justify-content:flex-start;padding:0 14px;border-radius:14px;background:#ffffff12;font-size:14px;font-weight:700}
.bgm-track span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bgm-p .bgm-track.on{background:linear-gradient(100deg,#2563eb,#38bdf8)}
#bgm-p .bgm-del{width:46px;flex:none;border-radius:14px;background:#ffffff12}
#bgm-p .bgm-wide{width:100%;height:46px;margin-top:8px;border-radius:14px;background:#ffffff12;font-weight:700}
#bgm-p #bgm-add{border:1px dashed #ffffff55}
#bgm-msg{margin:8px 0;color:#ffffff70;font-size:12px}
</style>`);

const btn=document.createElement('button');btn.id='bgm-btn';btn.textContent='\u{1F3B5}';
const box=document.createElement('div');box.id='bgm-p';
box.innerHTML=`<div id="bgm-bg"></div><div id="bgm-sc"><div id="bgm-in">
<button id="bgm-close">${I.down}</button>
<img id="bgm-art" alt="">
<div id="bgm-title"></div><div id="bgm-artist"></div>
<input id="bgm-seek" type="range" min="0" max="1000" value="0">
<div class="bgm-time"><span id="bgm-now">0:00</span><span id="bgm-dur">0:00</span></div>
<div class="bgm-ctl"><button class="bgm-side" id="bgm-prev">${I.prev}</button><button id="bgm-play"></button><button class="bgm-side" id="bgm-next">${I.next}</button></div>
<div class="bgm-rates">${[.75,1,1.25,1.5].map(r=>`<button data-r="${r}">${r}×</button>`).join('')}<button id="bgm-loop" title="Повтор трека">${I.loop}</button></div>
<div class="bgm-vol">${I.vol}<input id="bgm-v" type="range" min="0" max="100" value="${vol}"></div>
<div class="bgm-h">ТРЕКИ</div><div id="bgm-list"></div>
<button class="bgm-wide" id="bgm-add">+ Своя музыка (до 10 МБ)</button>
<input id="bgm-file" type="file" accept="audio/*,.mp3,.m4a" style="display:none">
<div id="bgm-msg">Свои треки слышишь только ты</div>
<button class="bgm-wide" id="bgm-sfx"></button>
<div id="bgm-credit" style="margin-top:12px;color:#ffffff50;font-size:11px">Музыка: pixabay.com</div>
</div></div>`;
document.body.append(box);
const $=s=>box.querySelector(s);
const say=t=>{$('#bgm-msg').textContent=t};
const fmt=s=>isFinite(s)&&s>0?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';

// ---------- обложки из тегов файла ----------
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
async function cover(t){
  coverId=t.id;
  if(covers.has(t.id)){showArt(covers.get(t.id));return}
  showArt(disc);
  let src=disc;
  try{const b=await readCover(t);if(b)src=URL.createObjectURL(b)}catch(e){}
  covers.set(t.id,src);
  if(coverId===t.id)showArt(src);
}

// ---------- список и управление ----------
const all=()=>[...T.map((t,i)=>({id:'t'+i,i,name:t.n,f:t.f})),...mine.map(m=>({id:'o'+m.key,key:m.key,name:m.name,blob:m.blob}))];
const now=()=>all().find(t=>own?t.key===own:t.i===cur)||all()[0];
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
  $('#bgm-v').style.setProperty('--b','0%');
  const t=now();
  box.querySelectorAll('[data-id]').forEach(b=>b.classList.toggle('on',b.dataset.id===t.id));
  const s=$('#bgm-sfx');s.style.display=orig?'':'none';
  if(orig){const x=orig.textContent.trim();s.textContent=x.includes('\u{1F507}')?'Звуки игры: выключены':/[\u{1F508}\u{1F509}\u{1F50A}]/u.test(x)?'Звуки игры: включены':'Звуки игры: вкл / выкл'}
};
const info=()=>{
  const t=now(),p=t.name.split(' - ');
  $('#bgm-title').textContent=p.length>1?p.slice(1).join(' - '):t.name;
  $('#bgm-artist').textContent=p.length>1?p[0]:t.blob?'Моя музыка':'pixabay.com';
  if(box.style.display==='block')cover(t);
  draw();mark();
};
const load=t=>{
  if(url){URL.revokeObjectURL(url);url=null}
  if(t.blob){own=t.key;url=URL.createObjectURL(t.blob);au.src=url}
  else{own=0;cur=t.i;put('bgmT',cur);au.src=t.f}
  put('bgmOwn',own);speed();info();
};
const start=()=>{on=1;put('bgmOn',1);au.play().catch(()=>{});mark()};
const step=n=>{const a=all(),i=a.findIndex(t=>t.id===now().id);load(a[(i+n+a.length)%a.length]);start()};
function render(){
  const wrap=$('#bgm-list');wrap.innerHTML='';
  all().forEach(t=>{
    const row=document.createElement('div');row.className='bgm-row';
    const b=document.createElement('button');b.className='bgm-track';b.dataset.id=t.id;
    const s=document.createElement('span');s.textContent=t.name;b.append(s);
    b.onclick=()=>{load(t);start()};
    row.append(b);
    if(t.blob){
      const del=document.createElement('button');del.className='bgm-del';del.innerHTML=I.x;
      del.onclick=async()=>{
        if(!confirm('Удалить трек?'))return;
        await tx('readwrite',s=>s.delete(t.key));
        const was=own===t.key;
        await list();
        if(was){load(all()[cur]);if(on)start()}
      };
      row.append(del);
    }
    wrap.append(row);
  });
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
$('#bgm-add').onclick=()=>$('#bgm-file').click();
$('#bgm-file').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  if(f.size>10*1024*1024)return say('Файл больше 10 МБ');
  if(!au.canPlayType(f.type||'audio/mpeg'))return say('Этот формат не поддерживается, возьми mp3');
  try{
    const key=await tx('readwrite',s=>s.add({name:f.name.replace(/\.[^.]+$/,''),blob:f}));
    await list();load(all().find(t=>t.key===key));start();say('Трек добавлен');
  }catch(err){say('Не получилось сохранить трек')}
};
['timeupdate','durationchange','progress','seeked'].forEach(n=>au.addEventListener(n,draw));
['play','pause'].forEach(n=>au.addEventListener(n,mark));
au.addEventListener('ended',()=>{if(!loop)step(1)});

place();setInterval(place,700);
const saved=own;
own=0;render();info();own=saved;
list().then(()=>{
  const t=mine.length&&all().find(x=>x.key===own);
  if(t){au.pause();load(t);wake()}else{own=0;info()}
}).catch(()=>{own=0;info();say('Свои треки здесь недоступны')});
})();
// bgm-end