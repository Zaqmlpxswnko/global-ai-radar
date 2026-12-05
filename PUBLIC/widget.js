/* Global AI Radar embeddable widget
 * Put this file in your /public folder as widget.js, then anyone embeds:
 *   <div id="ai-radar-widget"></div>
 *   <script src="https://global-ai-radar.onrender.com/widget.js" async></script>
 * Options on the div: data-limit="5" data-theme="dark|light"
 */
(function () {
  var SITE = "https://global-ai-radar.onrender.com";
  var API = SITE + "/api/news";
  var CACHE_KEY = "ai-radar-widget-cache";
  var CACHE_MS = 30 * 60 * 1000; // reuse news for 30 min so repeat visits are instant

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function styles(dark) {
    var bg = dark ? "#0b1020" : "#ffffff";
    var fg = dark ? "#e6e9f2" : "#111827";
    var muted = dark ? "#8b93a7" : "#6b7280";
    var line = dark ? "#1f2740" : "#e5e7eb";
    var accent = "#22d3ee";
    return (
      ":host{all:initial}" +
      ".w{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:" + bg + ";color:" + fg +
      ";border:1px solid " + line + ";border-radius:14px;padding:14px 16px;max-width:420px;box-sizing:border-box}" +
      ".h{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}" +
      ".t{font-weight:700;font-size:15px;letter-spacing:.3px}" +
      ".live{font-size:11px;color:" + accent + ";display:flex;align-items:center;gap:6px}" +
      ".dot{width:7px;height:7px;border-radius:50%;background:" + accent + ";animation:p 1.6s infinite}" +
      "@keyframes p{50%{opacity:.3}}" +
      "ul{list-style:none;margin:0;padding:0}" +
      "li{padding:10px 0;border-top:1px solid " + line + "}" +
      "li:first-child{border-top:0}" +
      "a.i{color:" + fg + ";text-decoration:none;font-size:14px;font-weight:600;line-height:1.35;display:block}" +
      "a.i:hover{color:" + accent + "}" +
      ".m{font-size:12px;color:" + muted + ";margin-top:3px}" +
      ".tag{display:inline-block;font-size:10px;padding:1px 7px;border-radius:999px;border:1px solid " + line +
      ";margin-right:6px;color:" + accent + "}" +
      ".sk{height:14px;border-radius:6px;background:" + line + ";margin:12px 0;animation:p 1.2s infinite}" +
      ".f{margin-top:10px;font-size:12px;text-align:right}" +
      ".f a{color:" + accent + ";text-decoration:none}"
    );
  }

  function render(root, items, limit) {
    var list = root.querySelector("ul");
    if (!items || !items.length) {
      list.innerHTML = '<li class="m">No updates right now. Check back soon.</li>';
      return;
    }
    list.innerHTML = items.slice(0, limit).map(function (it) {
      return (
        "<li>" +
        '<a class="i" href="' + esc(it.link || SITE) + '" target="_blank" rel="noopener">' + esc(it.title) + "</a>" +
        '<div class="m">' + (it.category ? '<span class="tag">' + esc(it.category) + "</span>" : "") +
        esc(it.lab) + (it.significance ? " · " + esc(it.significance) : "") + "</div>" +
        "</li>"
      );
    }).join("");
  }

  function readCache() {
    try {
      var c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      return c && c.items ? c : null;
    } catch (e) { return null; }
  }

  function init(host) {
    if (host.__aiRadar) return;
    host.__aiRadar = true;
    var limit = parseInt(host.getAttribute("data-limit"), 10) || 5;
    var dark = host.getAttribute("data-theme") !== "light";
    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;

    root.innerHTML =
      "<style>" + styles(dark) + "</style>" +
      '<div class="w"><div class="h"><span class="t">🛰️ Global AI Radar</span>' +
      '<span class="live"><span class="dot"></span>LIVE</span></div>' +
      '<ul><div class="sk"></div><div class="sk" style="width:80%"></div><div class="sk" style="width:65%"></div></ul>' +
      '<div class="f"><a href="' + SITE + '" target="_blank" rel="noopener">See all AI breakthroughs →</a></div></div>';

    var cached = readCache();
    if (cached) render(root, cached.items, limit);           // show instantly
    if (cached && Date.now() - cached.at < CACHE_MS) return; // fresh enough

    fetch(API)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var items = Array.isArray(data) ? data : (data.items || []);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), items: items })); } catch (e) {}
        render(root, items, limit);
      })
      .catch(function () {
        if (!cached) root.querySelector("ul").innerHTML =
          '<li class="m">Waking up the radar… <a href="' + SITE + '" target="_blank" rel="noopener">open it here</a>.</li>';
      });
  }

  function boot() {
    var nodes = document.querySelectorAll("#ai-radar-widget, .ai-radar-widget");
    for (var i = 0; i < nodes.length; i++) init(nodes[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
