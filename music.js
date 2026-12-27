(()=>{
const T=[{"n":"Lofi Midnight Club","f":"music/alex-morgan-lofi-midnight-club-568164.mp3"},{"n":"Lofi Vlog","f":"music/sub_clair-lofi-vlog-648966.mp3"},{"n":"Abstract Lofi","f":"music/zephiramusic-abstract-lofi-602638.mp3"},{"n":"Tokyo Lofi","f":"music/zephiramusic-tokyo-lofi-604786.mp3"}];
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:+v}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let cur=T.length?get('bgmT',0)%T.length:0,vol=get('bgmV',40),on=get('bgmOn',1),own=get('bgmOwn',0),url=null,orig=null;
const au=new Audio();au.loop=true;au.preload='none';au.volume=vol/100;
if(T.length)au.src=T[cur].f;
const wake=()=>{if(on&&au.getAttribute('src')&&au.paused&&!document.hidden)au.play().catch(()=>{})};
['pointerdown','touchend','click'].forEach(e=>document.addEventListener(e,wake,true));
document.addEventListener('visibilitychange',()=>{document.hidden?au.pause():wake()});
const uid=window.Telegram?.WebApp?.initDataUnsafe?.user?.id||0;
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('bgm_'+uid,1);r.onupgradeneeded=()=>r.result.createObjectStore('t',{autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('t',mode);const r=fn(t.objectStore('t'));t.oncomplete=()=>{d.close();ok(r.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})};
document.head.insertAdjacentHTML('beforeend',`<style>
#bgm-btn{cursor:pointer;flex:none}
#bgm-btn.bgm-float{position:fixed;left:10px;bottom:92px;z-index:960;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid #60a5fa88;background:#0f182bdd;font-size:18px}
#bgm-p{position:fixed;z-index:961;width:260px;overflow-y:auto;padding:10px;border-radius:18px;background:#0f182bf7;border:1px solid #60a5fa66;box-shadow:0 10px 34px #000c;display:none;color:#8ea6cc;font:12px system-ui;text-align:left}
#bgm-p button{display:block;width:100%;margin:0 0 5px;padding:10px 12px;text-align:left;border:0;border-radius:11px;font:700 14px system-ui;color:#fff;background:#17233f}
#bgm-p button.on{background:linear-gradient(100deg,#2563eb,#38bdf8)}
#bgm-p input[type=range]{width:100%;margin:6px 0 10px}
#bgm-p .ow{display:flex;gap:5px}#bgm-p .ow button:first-child{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#bgm-p .ow button:last-child{width:44px;flex:none;text-align:center}
#bgm-msg{margin:4px 0 8px}
</style>`);
const btn=document.createElement('button');btn.id='bgm-btn';btn.textContent='🎵';
const box=document.createElement('div');box.id='bgm-p';
box.innerHTML=`<button id="bgm-sfx"></button><button id="bgm-on"></button><input id="bgm-v" type="range" min="0" max="100" value="${vol}">`+T.map((t,i)=>`<button data-i="${i}">${t.n}</button>`).join('')+'<button id="bgm-add">➕ Своя музыка (до 10 МБ)</button><input id="bgm-file" type="file" accept="audio/*,.mp3,.m4a" style="display:none"><div id="bgm-msg">Свои треки слышишь только ты</div><div id="bgm-own"></div><div>Музыка: pixabay.com</div>';
document.body.append(box);
const $=s=>box.querySelector(s);
const say=t=>{$('#bgm-msg').textContent=t};
const mark=()=>{
  btn.style.opacity=on?'1':'.5';
  $('#bgm-on').textContent=on?'🎵 Музыка: включена':'🎵 Музыка: выключена';
  const s=$('#bgm-sfx');s.style.display=orig?'':'none';
  if(orig){const t=orig.textContent.trim();s.textContent=t.includes('🔇')?'🔇 Звуки игры: выключены':/[🔈🔉🔊]/u.test(t)?'🔊 Звуки игры: включены':'🔊 Звуки игры: вкл / выкл'}
  box.querySelectorAll('[data-i]').forEach(b=>b.classList.toggle('on',!!on&&!own&&+b.dataset.i===cur));
  box.querySelectorAll('[data-o]').forEach(b=>b.classList.toggle('on',!!on&&+b.dataset.o===own));
};
const find=()=>{
  const all=[...document.querySelectorAll('button,[role=button],[onclick],div,span,a')].filter(x=>!x.closest('#bgm-p,#bgm-btn,#mem,#gm'));
  const el=all.find(x=>/^[🔈🔉🔊🔇]\uFE0F?$/u.test(x.textContent.trim()))
    ||all.find(x=>x.matches('button,[role=button],[onclick]')&&/snd|sound|mute|volume|звук/i.test([x.id,x.getAttribute('class'),x.title,x.getAttribute('aria-label'),x.getAttribute('onclick')].join(' ')));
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
const use=(key,blob)=>{if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);au.src=url;own=key;put('bgmOwn',key)};
const builtin=()=>{own=0;put('bgmOwn',0);if(T.length)au.src=T[cur].f;else{au.pause();au.removeAttribute('src')}};
async function list(){
  const keys=await tx('readonly',s=>s.getAllKeys()),files=await tx('readonly',s=>s.getAll());
  const wrap=$('#bgm-own');wrap.innerHTML='';
  keys.forEach((key,i)=>{
    const row=document.createElement('div');row.className='ow';
    const play=document.createElement('button');play.dataset.o=key;play.textContent='🎧 '+files[i].name;
    const del=document.createElement('button');del.textContent='✕';
    play.onclick=()=>{use(key,files[i].blob);on=1;put('bgmOn',1);mark();wake()};
    del.onclick=async e=>{e.stopPropagation();if(!confirm('Удалить трек?'))return;await tx('readwrite',s=>s.delete(key));if(own===key){builtin();wake()}await list()};
    row.append(play,del);wrap.append(row);
  });
  mark();
  return {keys,files};
}
btn.onclick=e=>{
  e.preventDefault();e.stopPropagation();
  if(box.style.display==='block'){box.style.display='none';return}
  const r=btn.getBoundingClientRect(),low=r.top>innerHeight/2;
  box.style.left=Math.max(8,Math.min(r.left-110,innerWidth-268))+'px';
  box.style.top=low?'auto':r.bottom+8+'px';
  box.style.bottom=low?innerHeight-r.top+8+'px':'auto';
  box.style.maxHeight=(low?r.top:innerHeight-r.bottom)-20+'px';
  box.style.display='block';mark();
};
$('#bgm-sfx').onclick=()=>{if(orig){orig.click();setTimeout(mark,60)}};
$('#bgm-on').onclick=()=>{on=on?0:1;put('bgmOn',on);on?wake():au.pause();mark()};
$('#bgm-v').oninput=e=>{vol=+e.target.value;au.volume=vol/100;put('bgmV',vol)};
box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;own=0;au.src=T[cur].f;on=1;put('bgmT',cur);put('bgmOwn',0);put('bgmOn',1);wake();mark()});
$('#bgm-add').onclick=()=>$('#bgm-file').click();
$('#bgm-file').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  if(f.size>10*1024*1024)return say('Файл больше 10 МБ');
  if(!au.canPlayType(f.type||'audio/mpeg'))return say('Этот формат не поддерживается, возьми mp3');
  try{
    const key=await tx('readwrite',s=>s.add({name:f.name.replace(/\.[^.]+$/,''),blob:f}));
    use(key,f);on=1;put('bgmOn',1);await list();wake();say('Трек добавлен');
  }catch(err){say('Не получилось сохранить трек')}
};
document.addEventListener('pointerdown',e=>{if(!box.contains(e.target)&&!btn.contains(e.target))box.style.display='none'});
place();setInterval(place,700);mark();
list().then(({keys,files})=>{const i=keys.indexOf(own);if(i<0){own=0;mark();return}au.pause();use(own,files[i].blob);wake();mark()}).catch(()=>say('Свои треки здесь недоступны'));
})();