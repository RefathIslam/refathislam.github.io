/* Draws the posts listed in travel/posts.js. You do not need to edit this file. */
(function () {
  var posts = window.TRAVEL_POSTS || [];
  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function meta(p) { return [p.place, p.date].filter(Boolean).join(", "); }
  function img(root, name, alt) {
    var i = el("img"); i.src = root + "photos/" + encodeURIComponent(name); i.alt = alt || ""; i.loading = "lazy"; return i;
  }
  var latest = document.getElementById("travel-latest");
  var all = document.getElementById("travel-all");
  [latest, all].forEach(function (box) {
    if (box && !posts.length) box.appendChild(el("p", "The first post is coming soon.", "empty"));
  });
  if (latest) posts.slice(0, +latest.dataset.limit).forEach(function (p, i) {
    var a = el("a", "", "card"); a.href = latest.dataset.root + "#post-" + (posts.length - i);
    a.appendChild(p.photos && p.photos[0] ? img(latest.dataset.root, p.photos[0]) : el("div", "", "noimg"));
    a.appendChild(el("b", p.title)); a.appendChild(el("span", meta(p)));
    latest.appendChild(a);
  });
  if (all) {
    posts.forEach(function (p, i) {
      var a = el("article"); a.id = "post-" + (posts.length - i);
      a.appendChild(el("h2", p.title)); a.appendChild(el("p", meta(p), "meta"));
      var ph = p.photos || [];
      if (ph[0]) a.appendChild(img("", ph[0], p.title));
      (p.text || []).forEach(function (t) { a.appendChild(el("p", t)); });
      ph.slice(1).forEach(function (n) { a.appendChild(img("", n, p.title)); });
      all.appendChild(a);
    });
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
})();
