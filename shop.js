(()=>{
if(typeof renderMarket!=='function')return;
const main=document.querySelector('main'),nav=document.querySelector('nav.dock'),pane=document.getElementById('mkGemsPane');
if(!main||!nav||!pane)return;
document.head.insertAdjacentHTML('beforeend',`<style>
nav.dock{grid-template-columns:repeat(5,1fr)!important}
#mkGemsPane{display:none!important}
#shopScroll{flex:1;min-height:0;overflow-y:auto;box-sizing:border-box;width:100%;padding:2px 12px 110px}
.wn-card{position:relative;display:block;width:100%;height:214px;overflow:hidden;box-sizing:border-box;padding:0;border:1px solid #ffd98a88;border-radius:22px;background:radial-gradient(circle at 75% 40%,#a3163d,#3a0a1c 55%,#120710);color:#fff;font-family:inherit;text-align:left;box-shadow:0 8px 26px #ff35632e}
.wn-card img{position:absolute;right:14px;top:16px;width:122px;height:182px;object-fit:cover;border-radius:12px;transform:rotate(5deg);box-shadow:0 0 0 1.5px #ffd98a,0 0 28px #ff3563cc}
.wn-card span{position:absolute;left:16px;top:16px;bottom:16px;right:150px;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.wn-card i{font-style:normal;font-size:10px;font-weight:900;letter-spacing:2px;color:#ffd98a}
.wn-card b{font:700 27px/1.05 Georgia,serif}
.wn-card u{text-decoration:none;font-size:12px;color:#f0cbd5}
.wn-card small{font-size:11px;color:#ffd98a;background:#0006;border-radius:20px;padding:3px 9px}
.wn-card em{margin-top:auto;font-style:normal;font-weight:900;font-size:15px;padding:10px 20px;border-radius:14px;color:#3a1c00;background:linear-gradient(#fff0bd,#ffc547 60%,#f29b1d);box-shadow:0 3px 0 #9c5a08}
.sh-h{margin:18px 2px 10px;font-size:15px;font-weight:800}
.sh-row{display:flex;align-items:center;gap:8px;margin-bottom:8px;padding:9px 10px;border-radius:16px;background:#ffffff0a;border:1px solid #ffffff14}
.sh-row.top{border-color:#ff6a3d99;background:#ff6a3d14}
.sh-n{flex:1;font-size:19px;font-weight:900;white-space:nowrap}
.sh-row button{min-width:84px;height:36px;padding:0 8px;border-radius:11px;font-family:inherit;font-size:12px;font-weight:800;white-space:nowrap;color:#fff}
.sh-c{background:#0005;border:1px solid #ffffff1f}
.sh-s{background:linear-gradient(#ff8a4c,#f4562a);border:0}
.sh-row button:disabled{opacity:.45}
</style>`);
const view=document.createElement('section');view.className='view';view.dataset.view='shop';
view.innerHTML='<div class="scroll" id="shopScroll"><div id="shopPromo"></div><div class="sh-h">Кристаллы</div><div id="shopGems"></div></div>';
main.appendChild(view);view.querySelector('#shopScroll').appendChild(pane);
const list=view.querySelector('#shopGems');
const copy=(b,cls)=>{if(!b)return '';const c=b.cloneNode(true);c.className=cls;c.removeAttribute('style');return c.outerHTML};
const rows=()=>{
 const coins=pane.querySelectorAll('[data-act="gem-coins"]'),stars=pane.querySelectorAll('[data-act="gem-stars"]');
 list.innerHTML=GEM_PACKS.map((g,i)=>`<div class="sh-row${i===1?' top':''}"><div class="sh-n">💎 ${g.gems}</div>${copy(coins[i],'sh-c')}${copy(stars[i],'sh-s')}</div>`).join('')};
new MutationObserver(rows).observe(pane,{childList:true,subtree:true,characterData:true,attributes:true});
nav.insertAdjacentHTML('beforeend','<button data-act="tab" data-v="shop"><svg viewBox="0 0 24 24"><path d="M7 4h10l4 5-9 11L3 9z"></path><path d="M3 9h18"></path></svg>Shop</button>');
const draw=renderMarket,go=setTab;
renderMarket=function(a){
 const m=state.mk,want=m.tab==='gems',keep=want?'browse':m.tab;
 m.tab='gems';draw(false);m.tab=keep;draw(a);
 const b=document.querySelector('#mkTabs [data-v="gems"]');if(b)b.remove();
 if(want&&tab==='market')setTimeout(()=>setTab('shop'))};
setTab=function(v){go(v);if(v==='shop')renderMarket(false)};
renderMarket(false);rows();
})();