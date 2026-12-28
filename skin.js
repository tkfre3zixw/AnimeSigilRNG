(()=>{
document.getElementById('skin-v3')?.remove();
const P='#app #pf';
document.head.insertAdjacentHTML('beforeend',`<style id="skin-v6">
${P}{background:#0b0c12;-webkit-font-smoothing:antialiased}
${P} .pf-body{padding:10px 12px 24px;scrollbar-width:none}
${P} .pf-body::after{content:'✦ v6';display:block;text-align:center;font-size:10px;color:#ffffff33;padding:12px}
${P} .pf-tabs{background:#151722;border-radius:16px;padding:4px}
${P} .pf-tabs button{border-radius:12px}
${P} .pf-tabs button.on{background:#fff;color:#10111a}
${P} .pf-body .pf-box,${P} .pf-body .pf-day{margin:0 0 10px;border-radius:20px;border:0;box-shadow:none;background:#151722}
${P} .pf-body .pf-hero{display:grid;grid-template-columns:88px minmax(0,1fr);gap:6px 12px;padding:0 14px 14px;overflow:hidden;text-align:left}
${P} .pf-hero>*{grid-column:1/-1}
${P} .pf-hero>.ui-gear{grid-column:auto}
${P} .pf-hero>.so-ban{grid-row:1;height:128px;margin:0 -14px;border-radius:0;box-shadow:inset 0 -60px 40px -20px #151722}
${P} .pf-hero>.pf-avw{grid-column:1;grid-row:2/span 2;width:88px;height:88px;margin:-34px 0 0;align-self:start;position:relative;z-index:1}
${P} .pf-hero:not(:has(.so-ban))>.pf-avw{margin-top:14px}
${P} .pf-avw .pf-av{width:88px!important;height:88px!important;border-radius:26px;border:4px solid #151722;box-shadow:none;background-size:cover}
${P} .pf-pen{border-radius:10px;border:3px solid #151722}
${P} .pf-hero>.pf-name{grid-column:2;grid-row:2;justify-content:flex-start;flex-wrap:wrap;gap:6px;margin:0;align-self:end}
${P} .pf-name b{font-size:22px;overflow-wrap:anywhere}
${P} .pf-hero>.tt{grid-column:2;grid-row:3;justify-self:start;align-self:start;margin:0;box-shadow:none;animation:none}
${P} .pf-hero>.pf-bio{margin:6px 0 0;padding:10px 12px;border-radius:14px;background:#ffffff08;font-size:13px;color:#aab0c4;text-align:left}
${P} .so-acts{flex-wrap:nowrap;gap:8px;margin-top:4px}
${P} .so-acts button{flex:1;height:44px;border:0;border-radius:14px;box-shadow:none;background:#23273a;color:#fff;font-weight:800}
${P} .so-acts button:first-child{background:linear-gradient(135deg,#ff8a4c,#ff3d77)}
${P} .pf-stats.u2{margin:0}
${P} .pf-stats.u2 .u2-coll{position:relative;min-height:104px;margin-bottom:8px;padding:16px 110px 16px 16px;border:0;border-radius:20px;background:linear-gradient(120deg,#25204a,#151722)}
${P} .u2-coll em{float:none;display:block;font-size:12px;text-transform:uppercase;letter-spacing:2px}
${P} .u2-coll b{font-size:32px}
${P} .u2-coll br,${P} .u2-coll .u2-bar{display:none}
${P} .u2-coll small{display:block;opacity:.6}
${P} .u2-coll::after{content:attr(data-pct);position:absolute;right:16px;top:50%;margin-top:-39px;width:78px;height:78px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:17px;background:radial-gradient(closest-side,#1b1a33 76%,transparent 78% 99%,#1b1a33),conic-gradient(#b76cff calc(var(--p)*1%),#ffffff14 0)}
${P} .pf-stats.u2 .u2-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:0 0 10px;padding:12px 0;border-radius:20px;background:#151722}
${P} .pf-stats.u2 .u2-grid .u2-tile{display:block;padding:0 4px;border:0;border-radius:0;background:none;box-shadow:none;text-align:center}
${P} .pf-stats.u2 .u2-grid .u2-tile+.u2-tile{border-left:1px solid #ffffff12}
${P} .u2-grid .u2-tile>span{display:none}
${P} .u2-grid .u2-tile b{font-size:17px;color:var(--c)}
${P} .u2-grid .u2-tile small{font-size:10px;opacity:.6}
${P} .v6-nav{position:sticky;top:-10px;z-index:5;display:flex;gap:4px;padding:6px 0;margin-bottom:6px;background:#0b0c12}
${P} .v6-nav button{flex:1;height:40px;border-radius:12px;background:#151722;color:#8d93a8;font-weight:800;font-size:12px}
${P} .v6-nav button.on{background:#2a2e45;color:#fff;box-shadow:inset 0 -3px #ff5c6c}
${P} [data-tab="show"] [data-sec]:not([data-sec="show"]),${P} [data-tab="rar"] [data-sec]:not([data-sec="rar"]),${P} [data-tab="wall"] [data-sec]:not([data-sec="wall"]){display:none}
${P} .pf-show .pf-card{border-radius:12px;box-shadow:none}
${P} .ui-rar .pf-rar,${P} .ui-rar .pf-rar i,${P} .u2-gift{animation:none}
${P} .ui-rar .pf-rar::after{display:none}
${P} .pf-li{border-radius:16px;background:#151722;border:0}
${P} .pf-li.me{box-shadow:inset 0 0 0 2px #ff5c6c}
${P} button{-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .12s}
${P} button:active{transform:scale(.96)}
#app #so .tl-card{content-visibility:auto;contain-intrinsic-size:auto 180px}
#app #so .tl-card,#app #so .tl-card .tt{animation:none}
#app #so .tl-card::after{display:none}
</style>`);
const body=document.getElementById('pf-body');
function mark(){
 body.querySelectorAll('.v6-nav button').forEach(b=>b.classList.toggle('on',b.dataset.v6===body.dataset.tab));
}
function layout(){
 const coll=body.querySelector('.u2-coll:not([data-pct])'),bar=coll&&coll.querySelector('.u2-bar i');
 if(bar){const p=parseInt(bar.style.width)||0;coll.dataset.pct=p+'%';const sm=coll.querySelector('small');if(sm)sm.textContent='карт в коллекции';coll.style.setProperty('--p',p)}
 if(body.querySelector('.v6-nav'))return;
 const found={};
 body.querySelectorAll(':scope>.pf-box').forEach(box=>{
  const t=box.querySelector('.pf-h')?.textContent||'';
  const k=t.includes('ВИТРИНА')?'show':t.includes('РЕДКОСТИ')?'rar':t.includes('КОММЕНТАРИИ')?'wall':'';
  if(k){box.dataset.sec=k;found[k]=box}
 });
 if(!found.show||!found.rar||!found.wall)return;
 body.dataset.tab=body.dataset.tab||'show';
 found.show.insertAdjacentHTML('beforebegin','<div class="v6-nav"><button data-v6="show">Витрина</button><button data-v6="rar">Редкости</button><button data-v6="wall">Стена</button></div>');
 mark();
}
body.addEventListener('click',e=>{const b=e.target.closest('[data-v6]');if(b){body.dataset.tab=b.dataset.v6;mark()}});
let q=0;new MutationObserver(()=>{q=q||requestAnimationFrame(()=>{q=0;layout()})}).observe(body,{childList:true,subtree:true});
layout();
})();
;document.head.insertAdjacentHTML('beforeend',`<style id="skin-v7">
#app #pf .pf-body::after{content:'✦ v7'}
#app #pf button:focus,#app #pf button:focus-visible{outline:none}
#app #pf .pf-avw .pf-av{border:3px solid #ff5c7a;box-shadow:0 0 0 4px #151722,0 8px 20px #000c!important}
#app #pf .pf-hero>.so-ban{box-shadow:inset 0 -36px 30px -20px #151722}
#app #pf .pf-hero>.pf-bio{color:#d3d8e8}
#app #pf .so-acts [data-so="titles"]{background:linear-gradient(135deg,#ff8a4c,#ff3d77)!important}
#app #pf .so-acts [data-so="titles"]~button{background:linear-gradient(135deg,#2f8cff,#6a4dff)!important}
#app #pf .u2-coll small,#app #pf .u2-grid .u2-tile small{opacity:1;color:#aeb5ca}
#app #pf .u2-grid .u2-tile small{font-size:11px}
#app #pf .v6-nav button{color:#b4bacd}
#app #pf .v6-nav button.on{color:#fff}
#app #pf .pf-body>*{animation:none}
#app #pf .pf-show img{content-visibility:auto}
</style>`);
;document.head.insertAdjacentHTML('beforeend',`<style id="skin-v8">
#app #pf{background:repeating-conic-gradient(from 0deg at 50% 0,#ffffff08 0 2deg,transparent 2deg 9deg),radial-gradient(90% 45% at 50% 0,#6b1f6e,transparent),#0a0914}
#app #pf .pf-body::after{content:'✦ v8'}
#app #pf .pf-tabs button.on,#app #pf .v6-nav button.on{background:linear-gradient(100deg,#ff2e7e,#8a2eff);color:#fff;box-shadow:0 0 16px #ff2e7e88}
#app #pf .v6-nav{background:#0d0a18}
#app #pf .v6-nav button{transform:skewX(-10deg);border:1px solid #8a2eff55}
#app #pf .pf-body .pf-hero{border:2px solid transparent;border-radius:26px;background:linear-gradient(#141125,#141125) padding-box,linear-gradient(135deg,#ff2e7e,#8a2eff 45%,#1ee6ff) border-box}
#app #pf .pf-hero>.so-ban{height:165px;overflow:hidden;position:relative;box-shadow:inset 0 -55px 40px -20px #141125}
#app #pf .so-ban::after{content:'';position:absolute;inset:0;background:radial-gradient(2px 2px at 12% 70%,#fff,transparent),radial-gradient(3px 3px at 33% 40%,#ff7ab8,transparent),radial-gradient(2px 2px at 58% 80%,#1ee6ff,transparent),radial-gradient(3px 3px at 76% 55%,#fff,transparent),radial-gradient(2px 2px at 91% 30%,#c99bff,transparent);animation:v8-spark 4s ease-in-out infinite}
#app #pf .pf-hero>.pf-avw{margin-top:-46px}
#app #pf .pf-avw::before{content:'';position:absolute;inset:-6px;z-index:-1;border-radius:50%;background:conic-gradient(#ff2e7e,#ffd75e,#1ee6ff,#8a2eff,#ff2e7e);animation:v8-spin 3s linear infinite}
#app #pf .pf-avw .pf-av{border-radius:50%;border:4px solid #141125;box-shadow:none!important}
#app #pf .pf-name b{font-size:25px;font-style:italic;font-weight:900;color:#fff;background:none;text-shadow:2px 2px 0 #ff2e7e,-2px -1px 0 #1ee6ff88}
#app #pf .pf-hero>.pf-bio{border-left:3px solid #ff2e7e;border-radius:4px 14px 14px 4px;font-style:italic}
#app #pf .so-acts button{position:relative;overflow:hidden;height:50px;border-radius:0;font-size:15px;font-style:italic;clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)}
#app #pf .so-acts button::after{content:'';position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(100deg,transparent,#fff6,transparent);transform:translateX(-130%);animation:v8-shine 3.5s infinite}
#app #pf .pf-stats.u2 .u2-coll{overflow:hidden;border:1px solid #8a2eff88;background:linear-gradient(115deg,#3a1259,#141125 60%,#0f2b45)}
#app #pf .u2-coll::before{content:'\\53CE\\96C6';position:absolute;right:70px;top:2px;font-size:72px;font-weight:900;color:#ffffff0d;pointer-events:none}
#app #pf .u2-coll b{font-style:italic;font-size:38px;text-shadow:0 0 18px #b76cff}
#app #pf .u2-coll em{color:#ffd75e;text-shadow:0 0 10px #ffb300}
#app #pf .pf-stats.u2 .u2-grid{gap:7px;padding:0;background:none}
#app #pf .pf-stats.u2 .u2-grid .u2-tile{padding:16px 2px;border:0;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 40%,#141125),#141125);clip-path:polygon(50% 0,100% 14%,100% 86%,50% 100%,0 86%,0 14%)}
#app #pf .u2-grid .u2-tile b{font-size:19px;color:#fff;text-shadow:0 0 10px var(--c)}
#app #pf .pf-h{font-style:italic;text-shadow:0 0 10px #ff2e7e}
#app #pf .pf-show .pf-card{box-shadow:0 0 10px color-mix(in srgb,var(--rc) 60%,transparent);transform:rotate(-2deg)}
#app #pf .pf-show .pf-card:nth-child(even){transform:rotate(2deg) translateY(4px)}
#app #pf .pf-show .pf-card:active{transform:scale(1.08)}
@keyframes v8-spin{to{transform:rotate(360deg)}}
@keyframes v8-spark{0%,100%{opacity:0;transform:translateY(14px)}50%{opacity:1;transform:translateY(-8px)}}
@keyframes v8-shine{55%,100%{transform:translateX(400%)}}
@media (prefers-reduced-motion:reduce){#app #pf *::before,#app #pf *::after{animation:none!important}}
</style>`);