(()=>{
if(typeof renderMarket!=='function')return;
const main=document.querySelector('main'),nav=document.querySelector('nav.dock'),pane=document.getElementById('mkGemsPane');
if(!main||!nav||!pane)return;
document.head.insertAdjacentHTML('beforeend',`<style>
nav.dock{grid-template-columns:repeat(5,1fr)!important}
#mkGemsPane{display:none!important}
#shopScroll{flex:1;min-height:0;overflow-y:auto;box-sizing:border-box;width:100%;padding:4px 12px 115px}
.wn-card{position:relative;display:block;width:100%;height:214px;overflow:hidden;box-sizing:border-box;padding:0;border:1px solid #c9a96655;border-radius:22px;color:#fff;font-family:inherit;text-align:left;background:radial-gradient(circle at 76% 45%,#6e1a31,#341120 50%,#15101a)}
.wn-card:before{content:'';position:absolute;right:-70px;top:-70px;width:350px;height:350px;border-radius:50%;background:repeating-conic-gradient(#e8c98a12 0 8deg,transparent 8deg 24deg);-webkit-mask:radial-gradient(#000 20%,transparent 68%);mask:radial-gradient(#000 20%,transparent 68%)}
.wn-card img{position:absolute;right:18px;top:15px;width:120px;height:180px;object-fit:cover;border-radius:12px;transform:rotate(4deg);box-shadow:0 0 0 1px #e8c98a,0 14px 24px #0009}
.wn-card span{position:absolute;left:18px;top:18px;bottom:18px;right:152px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.wn-card i{font-style:normal;font-size:9px;font-weight:800;letter-spacing:1.5px;color:#d9bd85;white-space:nowrap}
.wn-card b{font:700 30px/1.02 Georgia,serif;color:#fbf3ea}
.wn-card u{text-decoration:none;font-size:11px;line-height:1.45;color:#cfb4bd}
.wn-card em{margin-top:auto;width:100%;max-width:142px;text-align:center;font-style:normal;font-weight:900;font-size:16px;padding:11px 0;border-radius:13px;color:#2e1c03;background:linear-gradient(#f0d69c,#d4a753)}
.wn-card small{position:absolute;z-index:1;right:30px;bottom:9px;width:100px;text-align:center;font-size:10px;font-weight:700;padding:3px 0;border-radius:20px;background:#140c12ee;border:1px solid #e8c98a55;color:#e8c98a}
.sh-h{display:flex;align-items:center;gap:12px;margin:20px 2px 14px;font-size:11px;font-weight:800;letter-spacing:3px;color:#8fa6bd}
.sh-h:before,.sh-h:after{content:'';flex:1;height:1px;background:#ffffff14}
#shopGems{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.sh-item{position:relative;display:flex;flex-direction:column;align-items:center;padding:14px 10px 10px;border-radius:20px;border:1px solid #ffffff14;background:radial-gradient(circle at 50% 18%,#26486855,transparent 52%),linear-gradient(#181c27,#12141d)}
.sh-item.hot{border-color:#d9825c88}
.sh-item.best{border-color:#9d85d488}
.sh-tag{position:absolute;top:-8px;padding:3px 10px;border-radius:20px;font-size:8px;font-weight:800;letter-spacing:1px;white-space:nowrap;background:#b9603c;color:#fff}
.best .sh-tag{background:#7159ab}
.sh-art{display:flex;align-items:flex-end;justify-content:center;height:44px}
.sh-art svg{width:24px;height:24px;margin:0 -2px}
.sh-art svg.mid{position:relative;width:42px;height:42px}
.sh-n{margin-top:8px;font-size:24px;font-weight:900;line-height:1;color:#f1f4fa}
.sh-b{height:14px;margin:4px 0 2px;font-size:10px;font-weight:700;color:#79c9a0}
.sh-item button{width:100%;height:36px;margin-top:7px;border-radius:11px;font-family:inherit;font-size:13px;font-weight:800;color:#fff;white-space:nowrap}
.sh-s{border:0;background:linear-gradient(#e0764a,#c65a33)}
.sh-c{border:1px solid #ffffff17;background:#ffffff08}
.sh-item button:active{transform:scale(.97)}
.sh-item button:disabled{opacity:.45}
</style>`);
const view=document.createElement('section');view.className='view';view.dataset.view='shop';
view.innerHTML='<div class="scroll" id="shopScroll"><div id="shopPromo"></div><div class="sh-h">КРИСТАЛЛЫ</div><div id="shopGems"></div></div>';
main.appendChild(view);view.querySelector('#shopScroll').appendChild(pane);
const list=view.querySelector('#shopGems'),price={};
const gem=c=>`<svg class="${c}" viewBox="0 0 48 44"><path fill="#4aa8dc" d="M11 2H37L47 15L24 43L1 15Z"/><path fill="#a9e2fa" d="M11 2L16 15H1Z"/><path fill="#d8f4ff" d="M11 2H37L32 15H16Z"/><path fill="#78c6ec" d="M37 2L47 15H32Z"/><path fill="#64bce8" d="M16 15H32L24 43Z"/><path fill="#2f86bd" d="M32 15H47L24 43Z"/></svg>`;
const copy=(b,cls)=>{if(!b)return '';const c=b.cloneNode(true);c.className=cls;c.removeAttribute('style');return c.outerHTML};
const rows=()=>{
 const coins=pane.querySelectorAll('[data-act="gem-coins"]'),stars=pane.querySelectorAll('[data-act="gem-stars"]');
 stars.forEach((b,i)=>{const n=parseInt(b.textContent.replace(/\D/g,''),10);if(n)price[i]=n});
 const base=price[0]?GEM_PACKS[0].gems/price[0]:0,last=GEM_PACKS.length-1;
 list.innerHTML=GEM_PACKS.map((g,i)=>{
  const bonus=base&&price[i]?Math.round((g.gems/price[i]/base-1)*100):0;
  const kind=i===1?' hot':i===last?' best':'',tag=i===1?'ПОПУЛЯРНОЕ':i===last?'МАКСИМУМ':'';
  const side=gem('').repeat(Math.min(i,2));
  return `<div class="sh-item${kind}">${tag?`<div class="sh-tag">${tag}</div>`:''}<div class="sh-art">${i>1?side:''}${gem('mid')}${i>0?side:''}</div><div class="sh-n">${g.gems}</div><div class="sh-b">${bonus>0?'+'+bonus+'% выгоды':''}</div>${copy(stars[i],'sh-s')}${copy(coins[i],'sh-c')}</div>`}).join('')};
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