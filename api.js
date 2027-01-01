(function () {
  var OLD = "https://mfkahnqikxdvjqlqgqiw.supabase.co/functions/v1/";
  var NEW = "https://sigil-api.ktivonenkow.workers.dev/";
  var real = window.fetch.bind(window);
  var ctl = new AbortController();
  var timer = setTimeout(function () { ctl.abort(); }, 5000);
  var ready = real(NEW + "smooth-endpoint", { method: "POST", body: "{}", signal: ctl.signal })
    .then(function (r) { return r.ok; }, function () { return false; })
    .then(function (ok) { clearTimeout(timer); return ok; });
  window.fetch = function (input, init) {
    var url = typeof input === "string" || input instanceof URL ? String(input) : "";
    if (url.indexOf(OLD) !== 0 || !/^(smooth-endpoint|clever-service|smart-action)(\?|$)/.test(url.slice(OLD.length)))
      return real(input, init);
    return ready.then(function (ok) { return real(ok ? NEW + url.slice(OLD.length) : url, init); });
  };
})();