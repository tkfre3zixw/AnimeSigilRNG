(()=>{
const svg=p=>`url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${p}</svg>")`;
document.head.insertAdjacentHTML('beforeend',`<style id="skin-v4">
#app #pf{background:radial-gradient(100% 35% at 0 0,#43205a,transparent),radial-gradient(90% 40% at 100% 30%,#10345e,transparent),#0a0b12;-webkit-font-smoothing:antialiased}
#app #pf .pf-body{scroll-behavior:smooth;overscroll-behavior:contain;scrollbar-width:none;padding-bottom:28px}
#app #pf .pf-body::after{content:'✦ дизайн v4';display:block;text-align:center;font-size:10px;color:#ffffff40;padding:14px}
#app #pf .pf-x{border-radius:16px;background:#ffffff0d;border:1px solid #ffffff1a}
#app #pf .pf-tabs{padding:4px;border-radius:20px;background:#ffffff0a;border:1px solid #ffffff14}
#app #pf .pf-tabs button{border-radius:16px;transition:background .25s,transform .15s}
#app #pf .pf-tabs button.on{background:linear-gradient(135deg,#ff9a4c,#ff3d77);box-shadow:0 6px 20px #ff3d7766;color:#fff}
#app #pf .pf-box,#app #pf .pf-day{border-radius:26px;border:1px solid #ffffff14;background:linear-gradient(170deg,#1c1f30,#11131d);box-shadow:inset 0 1px 0 #ffffff12,0 12px 28px #0007}
#app #pf .pf-hero{overflow:hidden}
#app #pf .so-ban{height:165px;box-shadow:inset 0 -90px 60px -25px #191b2a}
#app #pf .pf-avw .pf-av{border:4px solid #141622;box-shadow:0 0 0 3px #ff5c6c,0 0 0 6px #ff9a4c40,0 0 34px #ff3d77aa}
#app #pf .pf-pen{border:3px solid #141622;background:linear-gradient(135deg,#ff9a4c,#ff3d77)}
#app #pf .pf-name b{font-size:27px;background:linear-gradient(90deg,#fff,#ffd9c7,#e3c8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
#app #pf .pf-hero .tt{padding:6px 20px;font-size:12px;letter-spacing:.8px}
#app #pf .pf-bio{color:#a9b0c6;line-height:1.55;max-width:330px;margin-inline:auto}
#app #pf .so-acts{width:100%;gap:10px}
#app #pf .so-acts button{flex:1;min-height:52px;border-radius:18px;font-size:14px;border:1px solid #ffffff24;box-shadow:inset 0 1px 0 #ffffff26,0 8px 18px #0006}
#app #pf .so-acts button:first-child{background:linear-gradient(135deg,#8a5a12,#4a2458)}
#app #pf .so-acts button:nth-child(n+2){background:linear-gradient(135deg,#17649a,#35329a)}
#app #pf .pf-stats.u2 .u2-coll{border-radius:26px;border:1px solid #9d8cff55;background:radial-gradient(90% 140% at 100% 0,#7130a870,transparent),linear-gradient(135deg,#153056,#171929)}
#app #pf .u2-coll b{font-size:36px;letter-spacing:-1px}
#app #pf .u2-bar{height:12px}
#app #pf .u2-bar i{box-shadow:0 0 16px #b76cff}
#app #pf .pf-stats.u2 .u2-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#app #pf .pf-stats.u2 .u2-tile{padding:14px;gap:12px;border-radius:22px}
#app #pf .u2-tile span{flex:none;width:44px;height:44px;font-size:0;display:grid;place-items:center;border-radius:15px;background:color-mix(in srgb,var(--c) 22%,transparent)}
#app #pf .u2-tile span::before{content:'';width:25px;height:25px;background:var(--c);-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}
#app #pf .u2-tile b{font-size:20px}
#app #pf .u2-tile:nth-child(1){--i:${svg("<rect x='3' y='3' width='18' height='18' rx='5'/><path d='M8 8h0M16 8h0M12 12h0M8 16h0M16 16h0' stroke-width='3'/>")}}
#app #pf .u2-tile:nth-child(2){--i:${svg("<path d='M13 3c1 5 6 6 6 11a7 7 0 0 1-14 0c0-2 1-4 3-5 0 2 1 3 2 3 2-3 1-6 3-9z'/>")}}
#app #pf .u2-tile:nth-child(3){--i:${svg("<circle cx='12' cy='12' r='9'/><path d='M15 9c-1-2-6-2-6 .5s6 2 6 5-5 3-6 1M12 6v12'/>")}}
#app #pf .u2-tile:nth-child(4){--i:${svg("<path d='M3 4h3l2 11h10l3-8H7M9 20h0M17 20h0'/>")}}
#app #pf .pf-h{font-size:13px;letter-spacing:1.5px}
#app #pf .pf-show .pf-card{border-radius:14px;box-shadow:0 8px 18px #000a}
#app #pf .ui-rar .pf-rar{border-radius:20px}
#app #pf .u2-fun{border:1px solid #b76cff55;border-radius:20px}
#app #pf .pf-inp{border-radius:18px;background:#090a11;border:1px solid #ffffff14}
#app #pf .pf-inp:focus{outline:0;border-color:#ff5c6c;box-shadow:0 0 0 3px #ff5c6c33}
#app #pf .pf-li{border-radius:20px;background:linear-gradient(135deg,#1c1f30,#12141f);border:1px solid #ffffff12}
#app #pf .pf-li.me{border-color:#ff5c6c;box-shadow:0 0 18px #ff3d7744}
#app #pf button{-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .15s,filter .15s}
#app #pf button:active{transform:scale(.95);filter:brightness(1.2)}
#app #pf .pf-body>*{animation:v4-in .4s cubic-bezier(.2,.8,.2,1) backwards}
#app #pf .pf-body>:nth-child(2){animation-delay:.05s}
#app #pf .pf-body>:nth-child(3){animation-delay:.1s}
#app #pf .pf-body>:nth-child(n+4){animation-delay:.15s}
@keyframes v4-in{from{opacity:0;transform:translateY(16px)}}
@media (prefers-reduced-motion:reduce){#app #pf *{animation:none!important;transition:none!important}}
</style>`);
})();
;document.head.insertAdjacentHTML('beforeend',`<style id="skin-v5">
#app #pf .pf-body{padding:10px 12px 24px}
#app #pf .pf-body::after{content:'✦ v5'}
#app #pf .pf-body .pf-box,#app #pf .pf-body .pf-day{margin-bottom:10px;border-radius:20px!important;box-shadow:0 4px 12px #0005!important}
#app #pf .so-ban{height:140px}
#app #pf .pf-avw .pf-av{border-width:3px!important;box-shadow:0 0 0 2px #ff6a5e,0 6px 18px #0009!important}
#app #pf .pf-name{gap:6px}
#app #pf .pf-name b{font-size:24px}
#app #pf .pf-hero .tt{padding:4px 14px;font-size:11px;box-shadow:none;animation:none}
#app #pf .pf-bio{font-size:13px;margin-top:8px}
#app #pf .so-acts button{min-height:46px;border-radius:14px!important;box-shadow:none!important}
#app #pf .so-acts [data-so="titles"]{background:linear-gradient(135deg,#7a5418,#4b2a52)!important;border-color:#ffc43d55!important}
#app #pf .so-acts [data-so="titles"]~button{background:linear-gradient(135deg,#1b5f91,#33358c)!important;border-color:#4ea8ff55!important}
#app #pf .pf-stats.u2 .u2-coll{padding:14px 16px;border-radius:20px}
#app #pf .u2-coll b{font-size:28px}
#app #pf .u2-bar{height:8px;margin-bottom:0}
#app #pf .u2-bar i{box-shadow:none}
#app #pf .pf-stats.u2 .u2-grid{gap:8px}
#app #pf .pf-stats.u2 .u2-grid .u2-tile{display:grid;grid-template-columns:38px minmax(0,1fr);align-items:center;gap:10px;padding:10px 12px;border-radius:16px;text-align:left}
#app #pf .u2-grid .u2-tile span{width:38px;height:38px;border-radius:12px}
#app #pf .u2-grid .u2-tile span::before{width:21px;height:21px}
#app #pf .u2-grid .u2-tile b{font-size:18px;line-height:1.1;font-variant-numeric:tabular-nums}
#app #pf .u2-grid .u2-tile br{display:none}
#app #pf .u2-grid .u2-tile small{display:block;font-size:11px;opacity:.7}
#app #pf .pf-show .pf-card{box-shadow:0 3px 8px #0008}
#app #pf .ui-rar .pf-rar{animation:none}
#app #pf .ui-rar .pf-rar::after{display:none}
#app #pf .ui-rar .pf-rar i,#app #pf .u2-bar i,#app #pf .u2-gift{animation:none}
#app #pf .pf-body>*{animation:v5-in .2s ease-out backwards}
@keyframes v5-in{from{opacity:0}}
</style>`);