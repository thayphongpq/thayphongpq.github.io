/* Góc Lý - Tin: dùng được khi mạng yếu hoặc mất mạng.
   - Tệp có ?v= (đã đánh số phiên bản): lấy từ bộ nhớ máy trước cho nhanh, rồi tải bản mới cho lần sau.
   - Trang và dữ liệu khác: lấy bản mới trên mạng; mạng chậm quá 4 giây hoặc mất mạng thì dùng bản đã lưu.
   - Chỉ lưu các trang em đã mở; không lưu video, tệp lớn và không đụng tới dữ liệu, điểm của học sinh. */
var BO = "goc-ly-tin-v1", TOI_DA = 400, CHO = 4000;

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(BO).then(function (c) { return c.addAll(["./", "index.html", "404.html"]).catch(function () {}); }));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("goc-ly-tin-") === 0 && k !== BO; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function nenLuu(req, res) {
  if (!res || res.status !== 200 || res.type !== "basic") return false;
  if (/\.(mp4|webm|mov|mp3|wav|zip|pptx|docx|pdf|glb)$/i.test(new URL(req.url).pathname)) return false;
  var n = +res.headers.get("content-length");
  return !(n && n > 8e6);
}
function luu(req, res) {
  if (!nenLuu(req, res)) return;
  var ban = res.clone();
  caches.open(BO).then(function (c) {
    return c.put(req, ban).then(function () {
      return c.keys().then(function (ks) { if (ks.length > TOI_DA) return c.delete(ks[0]); });
    });
  });
}
function mang(req) { return fetch(req).then(function (r) { luu(req, r); return r; }); }
function duPhong(req) {
  return caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(function (r) {
    if (r) return r;
    if (req.mode === "navigate") return caches.match("./").then(function (t) {
      return t || new Response("<meta charset=utf-8><p style='font:18px sans-serif;padding:2em'>Mất mạng · You are offline. Trang này chưa được lưu trên máy. Hãy thử lại khi có mạng.</p>", { headers: { "Content-Type": "text/html; charset=utf-8" } });
    });
    return Response.error();
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || req.headers.has("range")) return;
  if (url.search.indexOf("v=") > -1 && req.mode !== "navigate") {
    // Dùng bản đã lưu cho nhanh, đồng thời tải bản mới về để lần sau dùng (nếu thầy sửa mà quên đổi số v=).
    e.respondWith(caches.match(req).then(function (r) {
      var moi = mang(req).catch(function () { return r || Response.error(); });
      if (r) { e.waitUntil(moi.then(function () {}, function () {})); return r; }
      return moi;
    }));
    return;
  }
  e.respondWith(new Promise(function (ok) {
    var xong = false;
    var hen = setTimeout(function () {
      caches.match(req).then(function (r) { if (r && !xong) { xong = true; ok(r); } });
    }, CHO);
    mang(req).then(function (r) { clearTimeout(hen); if (!xong) { xong = true; ok(r); } })
      .catch(function () { clearTimeout(hen); if (!xong) { xong = true; ok(duPhong(req)); } });
  }));
});
