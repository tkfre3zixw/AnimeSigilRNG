(()=>{
const SC={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],jp:[0,1,5,7,8],pen:[0,2,4,7,9],dor:[0,2,3,5,7,9,10],har:[0,2,3,5,7,8,11]};
// name, bpm, root, scale, chords, pad, lead, bass, melodyA, melodyB, kick, snare, hat
const T=[
['🌸 Сакура',72,62,'jp',[0,3,1,0],'sine','triangle','x.......x.......','0...2...3...2...','4...3...2.1.0...','','',''],
['🌃 Ночной Токио',78,57,'dor',[0,3,6,2],'triangle','sine','x.....x.x.......','..2...4....3....','..5..4..2.......','x.......x.x.....','....x.......x...','..x...x...x...x.'],
['🌆 Неоновый город',104,52,'min',[0,5,2,6],'sawtooth','square','x.x.x.x.x.x.x.x.','0.2.4.2.0.2.4.5.','7...5...4...2...','x...x...x...x...','....x.......x...','..x...x...x...x.'],
['⚔️ Арена',128,50,'har',[0,0,5,4],'sawtooth','sawtooth','x..x..x.x..x..x.','0..0..2.3...2...','4..4..5.7...4...','x..x..x.x..x..x.','....x.......x..x','x.x.x.x.x.x.x.x.'],
['👾 Пиксельный герой',140,60,'maj',[0,4,5,3],'square','square','x...x...x...x...','0.2.4.7.4.2.0.2.','4.4.5.4.2...0...','x.......x.......','....x.......x...','..x...x...x...x.'],
['✨ Звёздное небо',60,55,'pen',[0,2,4,1],'sine','sine','x...............','4.......2.......','....5.......7...','','',''],
['☕ Кафе у моря',92,65,'maj',[0,5,1,4],'triangle','triangle','x.....x...x.....','..4.2...5..4....','0..2..4...2.....','x.......x.......','....x.......x...','x.x.x.x.x.x.x.x.'],
['🔥 Тренировка',134,45,'min',[0,0,3,4],'square','sawtooth','..x...x...x...x.','0...0.2.....4...','7.5.4...2...0...','x...x...x...x...','....x.......x...','xxxxxxxxxxxxxxxx'],
['🌧 Дождливый вечер',66,57,'min',[0,3,4,0],'sine','triangle','x.......x.......','0.2.4.....2.....','5.4.2.......0...','','','x..x.x..x..x.x..'],
['👑 Финальный босс',150,48,'har',[0,5,3,4],'sawtooth','square','x.xxx.xxx.xxx.xx','0.0.3.0.4.0.3.2.','7.5.4.3.4...7...','x.x.....x.x.....','....x.......x...','x.x.x.x.x.x.x.x.']
];
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:+v}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let cur=get('bgmT',0)%T.length,vol=get('bgmV',40),on=get('bgmOn',1),ac,master,echo,noise,step=0,next=0;
const level=()=>on?vol/100*.6:0;
function init(){
  ac=new(window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.gain.value=level();
  const comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);
  echo=ac.createDelay(1);echo.delayTime.value=.33;
  const fb=ac.createGain();fb.gain.value=.3;echo.connect(fb);fb.connect(echo);echo.connect(master);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
  const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  next=ac.currentTime+.1;
  setInterval(tick,30);
}
function env(t,dur,v,a){const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);return g}
function tone(m,t,dur,type,v,a,cut,wet){
  const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=env(t,dur,v,a);
  o.type=type;o.frequency.value=440*Math.pow(2,(m-69)/12);f.type='lowpass';f.frequency.value=cut;
  o.connect(f);f.connect(g);g.connect(master);if(wet)g.connect(echo);
  o.start(t);o.stop(t+dur+.05);
}
function kick(t){const o=ac.createOscillator(),g=env(t,.22,.5,.005);o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.18);o.connect(g);g.connect(master);o.start(t);o.stop(t+.25)}
function hiss(t,dur,v,freq){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=env(t,dur,v,.003);s.buffer=noise;f.type='highpass';f.frequency.value=freq;s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
function play(s,t){
  const [,bpm,root,sc,prog,pad,lead,bass,ma,mb,k,sn,h]=T[cur];
  const scale=SC[sc],L=scale.length,note=d=>root+scale[d%L]+12*Math.floor(d/L);
  const i=s%16,bar=Math.floor(s/16),c=prog[bar%prog.length],len=60/bpm/4;
  const soft=pad==='sine'||pad==='triangle';
  if(i===0)[0,2,4].forEach(x=>tone(note(c+x),t,len*16,pad,soft?.07:.03,len*3,soft?2500:900));
  if(bass[i]==='x')tone(note(c)-12,t,len*2.5,'triangle',.22,.01,700);
  const ch=(Math.floor(bar/4)%2?mb:ma)[i];
  if(ch&&ch!=='.')tone(note(c+ +ch)+12,t,len*3.5,lead,lead==='square'||lead==='sawtooth'?.05:.13,.01,2600,true);
  if(k[i]==='x')kick(t);
  if(sn[i]==='x')hiss(t,.14,.16,1500);
  if(h[i]==='x')hiss(t,.04,.05,7000);
}
function tick(){
  if(ac.state!=='running')return;
  if(next<ac.currentTime)next=ac.currentTime+.05;
  while(next<ac.currentTime+.2){if(on)play(step,next);next+=60/T[cur][1]/4;step++}
}
function wake(){if(!on)return;if(!ac)init();if(ac.state!=='running'&&!document.hidden)ac.resume()}
['pointerdown','touchend','click'].forEach(e=>document.addEventListener(e,wake,true));
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():wake()});
document.head.insertAdjacentHTML('beforeend',`<style>
#bgm-btn{position:fixed;left:10px;bottom:92px;z-index:960;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid #60a5fa88;background:#0f182bdd;font-size:18px}
#bgm-p{position:fixed;left:10px;bottom:140px;z-index:961;width:260px;max-height:60vh;overflow-y:auto;padding:10px;border-radius:18px;background:#0f182bf7;border:1px solid #60a5fa66;box-shadow:0 10px 34px #000c;display:none}
#bgm-p button{display:block;width:100%;margin-bottom:5px;padding:10px 12px;text-align:left;border:0;border-radius:11px;font:700 14px system-ui;color:#fff;background:#17233f}
#bgm-p button.on{background:linear-gradient(100deg,#2563eb,#38bdf8)}
#bgm-p input{width:100%;margin:6px 0 10px}
</style>`);
const btn=document.createElement('button');btn.id='bgm-btn';
const box=document.createElement('div');box.id='bgm-p';
box.innerHTML=`<button id="bgm-on"></button><input id="bgm-v" type="range" min="5" max="100" value="${vol}">`+T.map((t,i)=>`<button data-i="${i}">${t[0]}</button>`).join('');
document.body.append(btn,box);
const mark=()=>{
  btn.textContent=on?'🎵':'🔇';
  box.querySelector('#bgm-on').textContent=on?'🔇 Выключить музыку':'🔊 Включить музыку';
  box.querySelectorAll('[data-i]').forEach(b=>b.classList.toggle('on',!!on&&+b.dataset.i===cur));
  if(master)master.gain.value=level();
};
btn.onclick=()=>{box.style.display=box.style.display==='block'?'none':'block'};
box.querySelector('#bgm-on').onclick=()=>{on=on?0:1;put('bgmOn',on);if(on)wake();mark()};
box.querySelector('#bgm-v').oninput=e=>{vol=+e.target.value;put('bgmV',vol);mark()};
box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;step=0;on=1;put('bgmT',cur);put('bgmOn',1);wake();mark()});
document.addEventListener('pointerdown',e=>{if(!box.contains(e.target)&&e.target!==btn)box.style.display='none'});
mark();
})();