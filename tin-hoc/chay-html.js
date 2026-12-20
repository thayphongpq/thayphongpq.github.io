/* Ô thử mã HTML, CSS trên trang tự học Tin 12.
   Tự tìm các khối <pre><code> chứa mã HTML (cả trang đầy đủ lẫn đoạn mã có thẻ)
   và thêm nút "Thử mã này": mã thành ô sửa được, kết quả hiện trong khung xem trước.
   Đoạn mã chưa có <html>/<body> được đặt vào một trang trống khi xem.
   Khung xem trước là trang thu-html.html, chạy trong iframe sandbox (nguồn gốc riêng),
   không chạy được JavaScript của học sinh, không gửi được biểu mẫu. */
(function () {
  "use strict";
  function tao(the, lop, chu) {
    var e = document.createElement(the);
    if (lop) e.className = lop;
    if (chu != null) e.textContent = chu;
    return e;
  }
  function xem(maHtml, noi) {
    // Mỗi lần chạy tạo khung mới để trang cũ không ảnh hưởng lần sau.
    noi.textContent = "";
    var f = tao("iframe", "web__xem");
    f.setAttribute("sandbox", "allow-scripts");
    f.setAttribute("title", "Trang web do mã HTML ở trên tạo ra");
    f.setAttribute("loading", "lazy");
    f.addEventListener("load", function () {
      if (f.getAttribute("data-da-gui")) return;
      f.setAttribute("data-da-gui", "1");
      var ma = /<!DOCTYPE|<html[\s>]|<body[\s>]/i.test(maHtml) ? maHtml :
        "<!DOCTYPE html><html><head><meta charset=\"utf-8\"></head><body>" + maHtml + "</body></html>";
      f.contentWindow.postMessage({ loai: "thu-html", ma: ma }, "*");
    });
    f.src = "thu-html.html";
    noi.appendChild(f);
  }
  function gan(pre) {
    var code = pre.querySelector("code") || pre;
    var macDinh = code.textContent;
    var khung = tao("div", "web");
    var nutMo = tao("button", "phu", "▶ Thử mã này");
    nutMo.type = "button";
    pre.insertAdjacentElement("afterend", khung);
    khung.appendChild(nutMo);
    nutMo.addEventListener("click", function () {
      var ma = tao("textarea", "web__ma");
      ma.value = macDinh;
      ma.rows = Math.min(22, macDinh.split("\n").length + 1);
      ma.spellcheck = false;
      ma.setAttribute("autocapitalize", "off");
      ma.setAttribute("aria-label", "Mã HTML");
      var hang = tao("div", "py__nut");
      var nutChay = tao("button", "", "▶ Xem trang");
      var nutLai = tao("button", "phu", "↺ Mã ban đầu");
      nutChay.type = nutLai.type = "button";
      hang.appendChild(nutChay);
      hang.appendChild(nutLai);
      var noi = tao("div", "web__noi");
      var ghi = tao("p", "web__ghi", "Khung dưới đây là trang web mà trình duyệt dựng từ mã ở trên. Em sửa mã rồi bấm Xem trang để thấy thay đổi.");
      khung.textContent = "";
      pre.hidden = true;
      khung.appendChild(ma);
      khung.appendChild(hang);
      khung.appendChild(ghi);
      khung.appendChild(noi);
      ma.addEventListener("keydown", function (e) {
        if (e.key !== "Tab" || e.shiftKey) return;
        e.preventDefault();
        var a = ma.selectionStart, b = ma.selectionEnd;
        ma.value = ma.value.slice(0, a) + "  " + ma.value.slice(b);
        ma.selectionStart = ma.selectionEnd = a + 2;
      });
      nutChay.addEventListener("click", function () { xem(ma.value, noi); });
      nutLai.addEventListener("click", function () { ma.value = macDinh; xem(ma.value, noi); });
      xem(ma.value, noi);
      ma.focus();
    });
  }
  document.querySelectorAll("pre").forEach(function (pre) {
    if (pre.getAttribute("data-da-gan")) return;
    var t = (pre.textContent || "");
    // Có ít nhất một thẻ HTML; bỏ qua đoạn chỉ có phần <head> hay thẻ <link> (không có gì để xem).
    // Thẻ HTML chỉ nằm trong chú thích CSS /* ... */ thì đó là đoạn CSS, không có gì để xem.
    if (!/<[a-z][a-z0-9]*[\s>\/]/i.test(t.replace(/\/\*[\s\S]*?\*\//g, ""))) return;
    if (!/<!DOCTYPE|<html[\s>]|<body[\s>]/i.test(t) && (/^\s*<head[\s>]/i.test(t) || /<link[\s>]/i.test(t))) return;
    pre.setAttribute("data-da-gan", "1");
    gan(pre);
  });
})();
