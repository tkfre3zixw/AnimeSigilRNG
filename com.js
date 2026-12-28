(()=>{
const P=`Сегодня твой пулл будет ярче, чем будущее главного героя.
Звёзды говорят: ещё один ролл. Звёзды не платят за твои монеты.
Тебя ждёт редкая карта. Или пятая копия обычной.
Удача рядом, но пока стесняется.
Твоя вайфу уже в пути. Застряла в пробке.
Сегодня даже грузовик-сан объедет тебя стороной.
Скрытая сила пробудится после третьего ролла.
Не крути на голодный желудок.
Кто-то из друзей выбьет то, что хотел ты. Держись.
Legendary смотрит на тебя из тени.
Твой уровень удачи: протагонист исекая.
Твой уровень удачи: массовка на заднем плане.
Обмен, предложенный сегодня, изменит твою коллекцию.
Сила дружбы повысит шанс. Наверное.
Сенпай наконец заметит твою коллекцию.
Не продавай дубликат: он ещё пригодится.
Филлерная арка закончилась, начинается везение.
Оракул видит золотое свечение. Или это лампа.
Ты на пороге великого пулла. Порог высокий.
Сегодня монеты любят тишину: подкопи.
Тот самый персонаж уже выбрал тебя.
Флаг смерти не поднимай, ролл не отменяй.
Перед роллом скажи имя своей атаки.
Удача копится, как энергия для генки-дамы.
Твой соперник в Арене нервничает не зря.
Карта, которую ты ищешь, ищет тебя.
Сегодня ты главный герой. Завтра как получится.
Три обычные подряд означают, что судьба разогревается.
Плот-армор активирован: проиграть сегодня сложно.
Кот перешёл дорогу. К редкой карте.
Мудрец советует: выпей воды и крути.
Новый друг принесёт удачу.
Ежедневная награда скучает по тебе.
Твоя коллекция скоро вызовет зависть гильдии.
Не злись на гачу, она всё записывает.
Шанс мал, но в аниме этого всегда хватает.
Сегодня твой опенинг. Крути под музыку.
Оракул молчит, но загадочно улыбается.
Великая сила требует великих монет.
Следующая арка твоей жизни называется «Наконец-то выпало».`.split('\n');
let last=-1,queued=false;
const st=document.createElement('style');
st.textContent=`
#pf .cm{background:linear-gradient(180deg,#1c1f33,#141622)!important;border:1px solid #8b7bff33;border-radius:22px!important;padding:14px!important}
#pf .cm textarea{width:100%;box-sizing:border-box;min-height:76px;border-radius:16px;border:1px solid #ffffff14;background:#0c0e16;color:#fff;padding:12px 14px;font-size:15px;outline:0;resize:none}
#pf .cm textarea:focus{border-color:#8b7bff;box-shadow:0 0 0 3px #8b7bff33}
#pf .cm .pf-send button{height:40px;padding:0 22px;border-radius:12px;background:linear-gradient(135deg,#4c6fff,#7b4dff)}
#pf .cm-or{border:1px solid #b98cff55!important;border-radius:18px!important;background:radial-gradient(circle at 50% 0,#4a2a7a,#1d1933 75%)!important;padding:14px!important;text-align:center;line-height:1.45}
#pf .cm-or button{height:42px;margin:8px 3px 0;padding:0 18px;border-radius:12px;border:1px solid #ffffff26;background:#ffffff14;color:#fff;font-weight:800}
#pf .cm-or button:active{transform:scale(.96)}`;
document.head.append(st);
const oracle=b=>{let e=b.parentElement;while(e&&e.id!=='pf'&&!e.textContent.includes('Оракул'))e=e.parentElement;return e&&e.id!=='pf'?e:null};
const isAsk=b=>b&&b.closest('#pf')&&b.textContent.includes('Предсказать');
function paint(){
  queued=false;
  document.querySelectorAll('#pf textarea').forEach(t=>t.closest('.pf-box')?.classList.add('cm'));
  document.querySelectorAll('#pf button').forEach(b=>{if(isAsk(b))oracle(b)?.classList.add('cm-or')});
}
new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(paint)}}).observe(document.body,{childList:true,subtree:true});
window.addEventListener('click',e=>{
  const b=e.target.closest?.('button');
  if(!isAsk(b)||Math.random()>.75)return;
  const box=oracle(b);if(!box)return;
  const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);
  let n;while((n=w.nextNode()))if(n.nodeValue.trim().length>8&&!n.parentElement.closest('button')&&!n.nodeValue.includes('Оракул'))break;
  if(!n)return;
  e.stopImmediatePropagation();e.preventDefault();
  let i;do i=Math.floor(Math.random()*P.length);while(i===last);
  last=i;n.nodeValue=P[i];
},true);
})();