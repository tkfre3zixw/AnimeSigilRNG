(()=>{
const URL_S='https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/clever-service';
const raw=window.fetch.bind(window),cache=new Map(),TTL=20000;
const READ=['get','view','public','me_social','comments','board'],KEEP=['ping','titles','friends','friends_of','search','view_listing'];
const req=(initData,op,value)=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData,op,value})});
function load(op,value,init){
 const key=op+'|'+(value??''),hit=cache.get(key);
 if(hit&&Date.now()-hit.t<TTL)return hit.p;
 const e={t:Date.now()},drop=()=>{if(cache.get(key)===e)cache.delete(key)};
 e.p=raw(URL_S,init).then(r=>r.text()).then(t=>{try{if(JSON.parse(t).ok===false)drop()}catch{drop()}return t},err=>{drop();throw err});
 cache.set(key,e);return e.p;
}
const warm=(initData,op,value)=>{load(op,value,req(initData,op,value)).catch(()=>{})};
window.fetch=(u,o)=>{
 if(u!==URL_S)return raw(u,o);
 let d;try{d=JSON.parse(o.body)}catch{return raw(u,o)}
 const {initData,op,value}=d;
 if(!READ.includes(op)){
  if(KEEP.includes(op))return raw(u,o);
  cache.clear();return raw(u,o).finally(()=>cache.clear());
 }
 const main=load(op,value,o);
 if(op==='get')warm(initData,'me_social');
 if(op==='view'){warm(initData,'public',Number(value));warm(initData,'comments',value)}
 return main.then(t=>new Response(t,{headers:{'Content-Type':'application/json'}}));
};
const prefetch=()=>{const i=window.Telegram?.WebApp?.initData;if(i){warm(i,'get');warm(i,'me_social')}};
addEventListener('load',()=>setTimeout(prefetch,300));
document.addEventListener('pointerdown',e=>{if(e.target.closest('.who'))prefetch()},{capture:true,passive:true});
})();