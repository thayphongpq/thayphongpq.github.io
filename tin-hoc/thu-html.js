/* Khung xem trước cho ô thử mã HTML (chay-html.js). Nhận mã từ trang cha rồi dựng trang. */
(function () {
  "use strict";
  window.addEventListener("message", function (e) {
    if (e.source !== window.parent) return;
    var d = e.data;
    if (!d || d.loai !== "thu-html" || typeof d.ma !== "string") return;
    document.open();
    document.write(d.ma);
    document.close();
  }, { once: true });
})();
