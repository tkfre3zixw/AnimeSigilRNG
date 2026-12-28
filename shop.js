(()=>{
if(typeof renderMarket!=='function')return;
const main=document.querySelector('main'),nav=document.querySelector('nav.dock'),pane=document.getElementById('mkGemsPane');
if(!main||!nav||!pane)return;
document.head.insertAdjacentHTML('beforeend',`<style>
nav.dock{grid-template-columns:repeat(5,1fr)!important}
#shopScroll{flex:1;min-height:0;overflow-y:auto;padding-bottom:110px}
#shopScroll h2{margin:4px 0 12px;font-size:26px}
.wn-card{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:0 0 12px;padding:10px;border-radius:18px;border:1px solid #ffd98a99;background:linear-gradient(120deg,#4a0f22,#18070d);color:#fff;font-family:inherit;text-align:left}
.wn-card img{width:58px;height:80px;border-radius:10px;object-fit:cover}
.wn-card span{flex:1;display:flex;flex-direction:column;gap:3px}
.wn-card b{font-size:16px}
.wn-card small{font-size:11px;color:#ffd98a}
.wn-card em{font-style:normal;font-weight:900;padding:8px 12px;border-radius:12px;color:#3a1c00;background:#ffc547}
</style>`);
const view=document.createElement('section');view.className='view';view.dataset.view='shop';
view.innerHTML='<div class="scroll" id="shopScroll"><h2>Shop</h2><div id="shopPromo"></div></div>';
main.appendChild(view);view.querySelector('#shopScroll').appendChild(pane);
nav.insertAdjacentHTML('beforeend','<button data-act="tab" data-v="shop"><svg viewBox="0 0 24 24"><path d="M7 4h10l4 5-9 11L3 9z"></path><path d="M3 9h18"></path></svg>Shop</button>');
const draw=renderMarket,go=setTab;
renderMarket=function(a){
 const m=state.mk,want=m.tab==='gems',keep=want?'browse':m.tab;
 m.tab='gems';draw(false);m.tab=keep;draw(a);
 pane.style.display='';
 const b=document.querySelector('#mkTabs [data-v="gems"]');if(b)b.remove();
 if(want&&tab==='market')setTimeout(()=>setTab('shop'))};
setTab=function(v){go(v);if(v==='shop')renderMarket(false)};
renderMarket(false);
})();