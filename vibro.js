(()=>{
const w=window.Telegram&&window.Telegram.WebView;
if(!w||!w.postEvent)return;
const orig=w.postEvent;
w.postEvent=function(type){
  if(type==='web_app_trigger_haptic_feedback'&&document.querySelector('[data-view="roll"].on'))return;
  return orig.apply(this,arguments);
};
})();