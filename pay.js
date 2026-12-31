(()=>{
const base='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/';
const tg=()=>window.Telegram&&Telegram.WebApp;
let data=null,last=0,busy=false;
const post=(fn,body,cb)=>{const x=new XMLHttpRequest();x.open('POST',base+fn);x.setRequestHeader('Content-Type','application/json');
x.onload=()=>{try{cb(JSON.parse(x.responseText))}catch(e){cb({})}};x.onerror=()=>cb({});
x.send(JSON.stringify(Object.assign({initData:tg().initData},body)))};
const buy=(id,mix)=>{if(busy)return;busy=true;post('smart-action',{frame:id,mix},j=>{busy=false;
if(!j.link)return tg().showAlert(j.error||'Ошибка оплаты');
tg().openInvoice(j.link,s=>{if(s==='paid')tg().showAlert('Рамка твоя!',()=>0),setTimeout(()=>location.reload(),2500)})})};
document.addEventListener('click',()=>setTimeout(()=>last=0,1500),true);
setInterval(()=>{
if(!tg())return;
const arrow=[...document.querySelectorAll('.sc button')].find(b=>b.textContent.trim()==='‹');
if(!arrow)return;
const sc=arrow.closest('.sc');
if(Date.now()-last>60000){last=Date.now();post('clever-service',{op:'frames'},j=>{if(j.frames)data=j})}
if(!data)return;
let f,e=arrow.parentElement;
while(e&&e!==sc){const t=e.textContent;f=data.frames.find(v=>t.includes(v.name));if(f||t.includes('Без рамки'))break;e=e.parentElement}
const foot=[...sc.querySelectorAll('*')].reverse().find(n=>n.textContent.trim().startsWith('Коллекция:'));
if(!foot)return;
let box=sc.querySelector('.pay-box');
const own=f&&(data.owned||[]).some(o=>(o.frame||o.id||o)===f.id);
const have=data.gems||0,key=f&&!own?f.id+':'+have:'';
const main=[...sc.querySelectorAll('button')].filter(b=>/Купить|Надеть|надета/.test(b.textContent)).pop();if(box&&box.dataset.k===key&&(main?box.previousElementSibling===main:box.parentElement===foot.parentElement))return;
if(box)box.remove();
box=document.createElement('div');box.className='pay-box';box.dataset.k=key;box.style.cssText='display:flex;gap:8px;margin-top:8px;width:100%;flex:0 0 100%;grid-column:1/-1';
if(key){const add=(text,mix)=>{const b=document.createElement('button');b.textContent=text;
b.style.cssText='flex:1 1 0;min-width:0;white-space:nowrap;font-size:15px;border:0;border-radius:14px;padding:12px 4px;font-weight:800;color:#fff;background:linear-gradient(135deg,#ff5a36,#ff8a3d)';
b.onclick=()=>buy(f.id,mix);box.appendChild(b)};
add('⭐ '+Math.ceil(f.gems/5),false);
if(have>0&&have<f.gems)add('💎 '+have+' + ⭐ '+Math.ceil((f.gems-have)/5),true)}
if(main)main.after(box);else foot.parentElement.appendChild(box);
},400);
})();