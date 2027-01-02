/* Phần xử lý của trang web. Thầy/cô không cần sửa tệp này. */
(function () {
  "use strict";

  const app = document.getElementById("app");

  if (typeof THONG_TIN === "undefined" || typeof VIDEO === "undefined" || typeof TAI_LIEU === "undefined") {
    app.innerHTML = '<div class="loi"><h2>Tệp noi-dung.js đang có lỗi</h2>' +
      "<p>Hãy xem lại lần sửa gần nhất: có thể thiếu dấu ngoặc kép, dấu phẩy hoặc dấu ngoặc. " +
      "Sửa lại đúng dạng như các dòng khác là trang sẽ chạy bình thường.</p></div>";
    return;
  }

  const LO = typeof LO_TRINH === "undefined" ? [] : LO_TRINH;
  const DE = typeof DE_THI === "undefined" ? [] : DE_THI;
  const LK = typeof LIEN_KET === "undefined" ? [] : LIEN_KET;
  const BH = typeof BAI_HOC === "undefined" ? [] : BAI_HOC;
  const TV = (typeof TU_VUNG === "undefined" ? [] : TU_VUNG).filter(function (t) { return t && t.en; });
  const TN = window.TracNghiem;

  /* ----- Tiện ích ----- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function boDau(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  }
  function youtubeId(s) {
    s = String(s || "").trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
    return m ? m[1] : "";
  }
  function linkAnToan(s) {
    s = String(s || "").trim();
    return /^https?:\/\//i.test(s) ? s : "";
  }
  function theoNgay(a, b) {
    return String(b.ngay || "").localeCompare(String(a.ngay || ""));
  }
  function mauMon(mon, lop) {
    if (lop === "HSG" || lop === "GV") return "mau-hsg";
    return mon === "Tin học" ? "mau-tin" : mon === "Công nghệ" ? "mau-cn" : "mau-ly";
  }
  // Bài HSG chia hai cấp: THCS và THPT (không ghi cap thì tính là THPT).
  function capCua(x) {
    return String(x.cap || "").trim().toUpperCase() === "THCS" ? "THCS" : "THPT";
  }
  function tenLop(x) {
    return x.lop === "HSG" ? "HSG " + capCua(x) : x.lop === "GV" ? "Dành cho giáo viên" : "Lớp " + x.lop;
  }
  // Thứ tự học trong thư mục HSG: bài cũ trước, bài mới sau.
  function theoThuTuHoc(a, b) {
    return String(a.ngay || "").localeCompare(String(b.ngay || "")) || b.thuTu - a.thuTu;
  }

  const THU_MUC = Object.assign({
    THCS: { ten: "HSG THCS", moTa: "Ôn thi học sinh giỏi cấp THCS.", playlist: "" },
    THPT: { ten: "HSG THPT", moTa: "Ôn thi học sinh giỏi cấp THPT.", playlist: "" }
  }, typeof THU_MUC_HSG === "undefined" ? {} : THU_MUC_HSG);

  function taoSlug(ten, bang) {
    const goc = boDau(ten).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "bai";
    bang[goc] = (bang[goc] || 0) + 1;
    return bang[goc] > 1 ? goc + "-" + bang[goc] : goc;
  }
  function driveId(link) {
    const m = String(link || "").match(/drive\.google\.com\/.*(?:\/d\/|[?&]id=)([\w-]{20,})/);
    return m ? m[1] : "";
  }
  function duongMon(mon) { return mon === "Tin học" ? "tin-hoc" : mon === "Công nghệ" ? "cong-nghe" : "vat-ly"; }
  function laThiThu(d) { return boDau(d.loai).indexOf("thi thu") >= 0; }
  function laDinhKi(d) { return d.loai === "Kiểm tra định kì" || d.loai === "Thi thử (chuyển từ Azota)"; } /* đề chuyển từ Azota: chỉ mở qua nút của đề, không hiện ở danh sách luyện tập */
  function linkDeTrang(tep) { const d = tep ? dsDe.find(function (x) { return x.tep === tep; }) : null; return d ? "#/lam-bai/" + d.slug : ""; }

  const slugVideo = {}, slugTL = {}, slugDe = {};
  const dsVideo = VIDEO.map(function (v, i) {
    return Object.assign({}, v, { thuTu: i, id: youtubeId(v.youtube), slug: taoSlug(v.ten, slugVideo) });
  }).sort(theoNgay);
  const dsTaiLieu = TAI_LIEU.map(function (t, i) {
    return Object.assign({}, t, { thuTu: i, slug: taoSlug(t.ten, slugTL) });
  }).sort(theoNgay);
  const dsDe = DE.map(function (d, i) {
    return Object.assign({}, d, { thuTu: i, slug: taoSlug(d.ten, slugDe) });
  }).sort(theoNgay);
  const slugBai = {};
  const dsBai = BH.map(function (b, i) {
    return Object.assign({}, b, { thuTu: i, slug: taoSlug(b.ten, slugBai) });
  }).sort(theoNgay);
  const slugTN = {};
  const dsThiNghiem = (typeof THI_NGHIEM_AO === "undefined" ? [] : THI_NGHIEM_AO).filter(function (t) {
    return t && /^[a-z0-9-]+$/.test(String(t.phet || ""));
  }).map(function (t, i) {
    return Object.assign({}, t, { mon: "Vật lý", thuTu: i, slug: taoSlug(t.ten, slugTN) });
  });
  // Mục PhET đã có mô phỏng song ngữ của trang thay thế (trường "thay") thì không hiện nữa.
  const dsPhet = dsThiNghiem.filter(function (t) { return !t.thay; });

  /* ----- Mô phỏng song ngữ do Góc Lý - Tin tự viết (thư mục mo-phong/) ----- */
  const MO_PHONG_TU = [
    { ten: "Thang độ dài từ prôtôn đến vũ trụ – tiền tố SI", lop: "10", bai: "Bài 1, 3", tep: "vl10-thang-do-dai.html", anh: "thang-do-dai.svg" },
    { ten: "Sai số trong phép đo thời gian rơi", lop: "10", bai: "Bài 3", tep: "vl10-sai-so.html", anh: "sai-so.svg" },
    { ten: "Đồ thị độ dịch chuyển – thời gian", lop: "10", bai: "Bài 4, 5, 7", tep: "vl10-do-thi-dt.html", anh: "do-thi-dt.svg" },
    { ten: "Đo tốc độ bằng cổng quang điện", lop: "10", bai: "Bài 6", tep: "vl10-do-toc-do.html", anh: "do-toc-do.svg" },
    { ten: "Chuyển động thẳng biến đổi đều", lop: "10", bai: "Bài 8, 9", tep: "vl10-bien-doi-deu.html", anh: "bien-doi-deu.svg" },
    { ten: "Bi lăn trên máng nghiêng – ảnh hoạt nghiệm, tỉ lệ 1 : 3 : 5 : 7", lop: "10", bai: "Bài 8, 9", tep: "vl10-mang-nghieng-1357.html", anh: "mang-nghieng-1357.svg" },
    { ten: "Chuyển động ném ngang, ném xiên (3D)", lop: "10", bai: "Bài 12", tep: "vl10-chuyen-dong-nem.html", anh: "chuyen-dong-nem.svg" },
    { ten: "Ném ngang và thả rơi cùng lúc – bắn trúng mục tiêu đang rơi", lop: "10", bai: "Bài 12", tep: "vl10-nem-ngang-tha-roi.html", anh: "nem-ngang-tha-roi.svg" },
    { ten: "Tổng hợp lực – quy tắc hình bình hành", lop: "10", bai: "Bài 13", tep: "vl10-tong-hop-luc.html", anh: "tong-hop-luc.svg" },
    { ten: "Thực hành: tổng hợp hai lực song song cùng chiều", lop: "10", bai: "Bài 22", tep: "vl10-luc-song-song.html", anh: "luc-song-song.svg" },
    { ten: "Hai máng nghiêng của Galilei – định luật I Newton", lop: "10", bai: "Bài 14", tep: "vl10-galileo.html", anh: "galileo.svg" },
    { ten: "Rút tấm bìa dưới đồng xu – quán tính", lop: "10", bai: "Bài 14", tep: "vl10-quan-tinh-dong-xu.html", anh: "quan-tinh-dong-xu.svg" },
    { ten: "Định luật II Newton", lop: "10", bai: "Bài 15", tep: "vl10-newton-2.html", anh: "newton-2.svg" },
    { ten: "Lò xo Slinky rơi – đầu dưới đứng yên giữa không trung", lop: "10", bai: "Bài 15", tep: "vl10-slinky-roi.html", anh: "slinky-roi.svg" },
    { ten: "Đo hệ số ma sát trượt", lop: "10", bai: "Bài 18", tep: "vl10-ma-sat.html", anh: "ma-sat.svg" },
    { ten: "Hai cuốn sách xen kẽ trang – kéo không rời", lop: "10", bai: "Bài 18", tep: "vl10-sach-xen-trang.html", anh: "sach-xen-trang.svg" },
    { ten: "Lực và chuyển động: 8 tình huống ΣF = ma", lop: "10", bai: "Bài 15–20", tep: "vl10-luc-chuyen-dong.html", anh: "luc-chuyen-dong.svg" },
    { ten: "Lái drone: lực đẩy, trọng lực và định luật II Newton", lop: "10", bai: "Bài 15–17", tep: "vl10-drone.html", anh: "drone.svg" },
    { ten: "Định luật 3 Newton – hai xe đẩy nhau, hai cảm biến lực", lop: "10", bai: "Bài 16", tep: "vl10-dinh-luat-3.html", anh: "dinh-luat-3.svg" },
    { ten: "Đứng trên cân trong thang máy – trọng lượng biểu kiến", lop: "10", bai: "Bài 15–17", tep: "vl10-thang-may.html", anh: "thang-may.svg" },
    { ten: "Con lắc Newton – bảo toàn động lượng trong va chạm", lop: "10", bai: "Bài 28, 29", tep: "vl10-con-lac-newton.html", anh: "con-lac-newton.svg" },
    { ten: "Thả chồng bóng rổ và bóng tennis – bóng nhỏ bay vọt lên", lop: "10", bai: "Bài 29", tep: "vl10-bong-chong.html", anh: "bong-chong.svg" },
    { ten: "Thả trứng xuống sàn, thảm, gối – lực và động lượng", lop: "10", bai: "Bài 28, 29", tep: "vl10-tha-trung.html", anh: "tha-trung.svg" },
    { ten: "Máy Atwood – định luật II Newton cho hệ vật", lop: "10", bai: "Bài 15, 17, 20", tep: "vl10-may-atwood.html", anh: "may-atwood.svg" },
    { ten: "Lực cản của chất lưu", lop: "10", bai: "Bài 19", tep: "vl10-luc-can.html", anh: "luc-can.svg" },
    { ten: "Moment lực – quy tắc moment (3D)", lop: "10", bai: "Bài 21", tep: "vl10-moment-luc.html", anh: "moment-luc.svg" },
    { ten: "Chim thăng bằng trên đầu ngón tay – trọng tâm dưới điểm tựa", lop: "10", bai: "Bài 21", tep: "vl10-chim-thang-bang.html", anh: "chim-thang-bang.svg" },
    { ten: "Cây nến bập bênh đốt hai đầu – moment lực", lop: "10", bai: "Bài 21", tep: "vl10-nen-bap-benh.html", anh: "nen-bap-benh.svg" },
    { ten: "Búa treo trên thước ở mép bàn – trọng tâm", lop: "10", bai: "Bài 21", tep: "vl10-bua-thuoc.html", anh: "bua-thuoc.svg" },
    { ten: "Thanh có bản lề giữ được nhờ cây búa – cân bằng vật rắn có trục quay cố định", lop: "10", bai: "Bài 21", tep: "vl10-thanh-ban-le-bua.html", anh: "thanh-ban-le-bua.svg" },
    { ten: "Công và công suất", lop: "10", bai: "Bài 23, 24", tep: "vl10-cong-suat.html", anh: "cong-suat.svg" },
    { ten: "Bảo toàn cơ năng – con lắc đơn", lop: "10", bai: "Bài 25, 26", tep: "vl10-co-nang.html", anh: "co-nang.svg" },
    { ten: "Con lắc quả nặng thả sát mũi – bảo toàn cơ năng", lop: "10", bai: "Bài 25, 26", tep: "vl10-con-lac-sat-mui.html", anh: "con-lac-sat-mui.svg" },
    { ten: "Vòng xiếc – bảo toàn cơ năng, điều kiện qua đỉnh vòng", lop: "10", bai: "Bài 25, 26, 32", tep: "vl10-vong-xiec.html", anh: "vong-xiec.svg" },
    { ten: "Hiệu suất – động cơ điện nâng vật", lop: "10", bai: "Bài 27", tep: "vl10-hieu-suat.html", anh: "hieu-suat.svg" },
    { ten: "Va chạm trên đệm khí", lop: "10", bai: "Bài 28, 29, 30", tep: "vl10-va-cham.html", anh: "va-cham.svg" },
    { ten: "Tên lửa bóng bay trên sợi dây – chuyển động bằng phản lực", lop: "10", bai: "Bài 29", tep: "vl10-ten-lua-bong-bay.html", anh: "ten-lua-bong-bay.svg" },
    { ten: "Tên lửa nước – chuyển động bằng phản lực, tìm lượng nước bay cao nhất", lop: "10", bai: "Bài 29", tep: "vl10-ten-lua-nuoc.html", anh: "ten-lua-nuoc.svg" },
    { ten: "Chuyển động tròn đều", lop: "10", bai: "Bài 31, 32", tep: "vl10-tron-deu.html", anh: "tron-deu.svg" },
    { ten: "Quay quả cầu trong mặt phẳng thẳng đứng – lực căng dây", lop: "10", bai: "Bài 31, 32", tep: "vl10-tron-dung.html", anh: "tron-dung.svg" },
    { ten: "Con lắc nón – lực hướng tâm", lop: "10", bai: "Bài 32", tep: "vl10-con-lac-non.html", anh: "con-lac-non.svg" },
    { ten: "Các pha của Mặt Trăng", lop: "10", bai: "Chuyên đề 2, Bài 5", tep: "vl10-mat-trang.html", anh: "mat-trang.svg" },
    { ten: "Định luật Hooke", lop: "10", bai: "Bài 33", tep: "vl10-hooke.html", anh: "hooke.svg" },
    { ten: "Áp suất chất lỏng – lực đẩy Archimedes (3D)", lop: "10", bai: "Bài 34", tep: "vl10-ap-suat-chat-long.html", anh: "ap-suat-chat-long.svg" },
    { ten: "Chai nước thủng ba lỗ – áp suất chất lỏng theo độ sâu", lop: "10", bai: "Bài 34", tep: "vl10-chai-thung-lo.html", anh: "chai-thung-lo.svg" },
    { ten: "Quả bóng bay trên bàn đinh – áp suất p = F/S", lop: "10", bai: "Bài 34", tep: "vl10-bong-tren-dinh.html", anh: "bong-tren-dinh.svg" },
    { ten: "Cốc nước úp ngược có tấm bìa – áp suất khí quyển", lop: "10", bai: "Bài 34", tep: "vl10-coc-up-bia.html", anh: "coc-up-bia.svg" },
    { ten: "Rơi tự do – Đo gia tốc rơi tự do", lop: "10", bai: "Bài 10, 11", tep: "vl10-roi-tu-do.html", anh: "roi-tu-do.svg" },
    { ten: "Búa và lông chim rơi trên Trái Đất và trên Mặt Trăng", lop: "10", bai: "Bài 10", tep: "vl10-roi-trai-dat-mat-trang.html", anh: "roi-trai-dat-mat-trang.svg" },
    { ten: "Dao động điều hoà", lop: "11", bai: "Bài 1–4", tep: "vl11-dao-dong-dieu-hoa.html", anh: "dao-dong.svg" },
    { ten: "Hình chiếu của chuyển động tròn đều là dao động điều hoà", lop: "11", bai: "Bài 1, 2, 3", tep: "vl11-tron-deu-dieu-hoa.html", anh: "tron-deu-dieu-hoa.svg" },
    { ten: "Con lắc cát vẽ đồ thị dao động trên băng giấy", lop: "11", bai: "Bài 1, 2", tep: "vl11-con-lac-cat.html", anh: "con-lac-cat.svg" },
    { ten: "Con lắc đơn – đo chu kì, tìm g (3D)", lop: "11", bai: "Bài 1, 2", tep: "vl11-con-lac-don.html", anh: "con-lac-don.svg" },
    { ten: "Con lắc đơn trên Trái Đất và trên Mặt Trăng", lop: "11", bai: "Bài 1, 2", tep: "vl11-con-lac-hai-noi.html", anh: "con-lac-hai-noi.svg" },
    { ten: "Năng lượng trong dao động điều hoà", lop: "11", bai: "Bài 5, 7", tep: "vl11-nang-luong-dao-dong.html", anh: "nang-luong-dao-dong.svg" },
    { ten: "Dao động tắt dần, cưỡng bức, cộng hưởng", lop: "11", bai: "Bài 6", tep: "vl11-cong-huong.html", anh: "cong-huong.svg" },
    { ten: "Con lắc Barton – hiện tượng cộng hưởng", lop: "11", bai: "Bài 6", tep: "vl11-con-lac-barton.html", anh: "con-lac-barton.svg" },
    { ten: "Dùng âm thanh làm vỡ ly thuỷ tinh – cộng hưởng", lop: "11", bai: "Bài 6", tep: "vl11-vo-ly-am-thanh.html", anh: "vo-ly-am-thanh.svg" },
    { ten: "Sóng ngang và sóng dọc", lop: "11", bai: "Bài 8, 9, 14", tep: "vl11-song-co.html", anh: "song-co.svg" },
    { ten: "Đo tần số sóng âm bằng dao động kí", lop: "11", bai: "Bài 10", tep: "vl11-dao-dong-ki.html", anh: "dao-dong-ki.svg" },
    { ten: "Chuông điện trong bình hút chân không – âm cần môi trường để truyền", lop: "11", bai: "Bài 8, 10", tep: "vl11-chuong-chan-khong.html", anh: "chuong-chan-khong.svg" },
    { ten: "Sóng điện từ – thang sóng điện từ", lop: "11", bai: "Bài 11", tep: "vl11-thang-song-dien-tu.html", anh: "thang-song-dien-tu.svg" },
    { ten: "Giao thoa sóng trên mặt nước", lop: "11", bai: "Bài 12", tep: "vl11-giao-thoa.html", anh: "giao-thoa.svg" },
    { ten: "Hai nguồn kết hợp và không kết hợp – điều kiện giao thoa", lop: "11", bai: "Bài 12", tep: "vl11-nguon-ket-hop.html", anh: "nguon-ket-hop.svg" },
    { ten: "Giao thoa ánh sáng – thí nghiệm Young, đo bước sóng laser", lop: "11", bai: "Bài 12", tep: "vl11-khe-young.html", anh: "khe-young.svg" },
    { ten: "Sóng dừng trên dây", lop: "11", bai: "Bài 13", tep: "vl11-song-dung.html", anh: "song-dung.svg" },
    { ten: "Hình Chladni – cát trên tấm rung xếp theo đường nút sóng dừng", lop: "11", bai: "Bài 13", tep: "vl11-chladni.html", anh: "chladni.svg" },
    { ten: "Ống lửa Rubens – ngọn lửa vẽ ra sóng dừng âm", lop: "11", bai: "Bài 13", tep: "vl11-ong-rubens.html", anh: "ong-rubens.svg" },
    { ten: "Đo tốc độ truyền âm bằng ống cộng hưởng", lop: "11", bai: "Bài 15", tep: "vl11-toc-do-am.html", anh: "toc-do-am.svg" },
    { ten: "Quả cầu nhẹ và thanh nhiễm điện – hưởng ứng, tiếp xúc", lop: "11", bai: "Bài 16", tep: "vl11-qua-cau-nhiem-dien.html", anh: "qua-cau-nhiem-dien.svg" },
    { ten: "Tia nước bị thước nhựa nhiễm điện hút cong", lop: "11", bai: "Bài 16", tep: "vl11-tia-nuoc-cong.html", anh: "tia-nuoc-cong.svg" },
    { ten: "Định luật Coulomb", lop: "11", bai: "Bài 16", tep: "vl11-coulomb.html", anh: "coulomb.svg" },
    { ten: "Điện trường – đường sức điện", lop: "11", bai: "Bài 17", tep: "vl11-dien-truong.html", anh: "dien-truong.svg" },
    { ten: "Điện trường đều – chuyển động của electron", lop: "11", bai: "Bài 18", tep: "vl11-dien-truong-deu.html", anh: "dien-truong-deu.svg" },
    { ten: "Quả cầu dao động giữa hai bản tụ – chuông tĩnh điện", lop: "11", bai: "Bài 18", tep: "vl11-qua-cau-giua-hai-ban.html", anh: "qua-cau-giua-hai-ban.svg" },
    { ten: "Thế năng điện – điện thế – hiệu điện thế", lop: "11", bai: "Bài 19, 20", tep: "vl11-dien-the.html", anh: "dien-the.svg" },
    { ten: "Tụ điện – điện dung, ghép tụ, năng lượng", lop: "11", bai: "Bài 21", tep: "vl11-tu-dien.html", anh: "tu-dien.svg" },
    { ten: "Tụ điện nạp rồi phóng qua đèn LED – năng lượng tụ điện", lop: "11", bai: "Bài 21", tep: "vl11-tu-dien-den-led.html", anh: "tu-dien-den-led.svg" },
    { ten: "Cường độ dòng điện – tốc độ trôi của electron", lop: "11", bai: "Bài 22", tep: "vl11-cuong-do-dong-dien.html", anh: "cuong-do-dong-dien.svg" },
    { ten: "Bàn lắp mạch điện một chiều (3D)", lop: "11", bai: "Bài 22, 23", tep: "vl11-mach-dien.html", anh: "mach-dien.svg" },
    { ten: "Điện trở – định luật Ohm", lop: "11", bai: "Bài 23", tep: "vl11-dinh-luat-ohm.html", anh: "dinh-luat-ohm.svg" },
    { ten: "Đốt nóng cuộn dây trong mạch – điện trở phụ thuộc nhiệt độ", lop: "11", bai: "Bài 23", tep: "vl11-dot-nong-day-dan.html", anh: "dot-nong-day-dan.svg" },
    { ten: "Năng lượng điện và công suất điện – ấm điện", lop: "11", bai: "Bài 25", tep: "vl11-cong-suat-dien.html", anh: "cong-suat-dien.svg" },
    { ten: "Đo suất điện động và điện trở trong của pin", lop: "11", bai: "Bài 24, 26", tep: "vl11-nguon-dien.html", anh: "nguon-dien.svg" },
    { ten: "Pin quả chanh thắp sáng LED – suất điện động, điện trở trong", lop: "11", bai: "Bài 24, 26", tep: "vl11-pin-chanh.html", anh: "pin-chanh.svg" },
    { ten: "Cấu trúc của chất – sự chuyển thể (3D)", lop: "12", bai: "Bài 1", tep: "vl12-cau-truc-chat.html", anh: "cau-truc-chat.svg" },
    { ten: "Giọt mực loang trong nước nóng và nước lạnh", lop: "12", bai: "Bài 1", tep: "vl12-muc-nong-lanh.html", anh: "muc-nong-lanh.svg" },
    { ten: "Nội năng – định luật I của nhiệt động lực học", lop: "12", bai: "Bài 2", tep: "vl12-dinh-luat-1.html", anh: "dinh-luat-1.svg" },
    { ten: "Nén nhanh không khí làm bông bốc cháy – bật lửa khí nén", lop: "12", bai: "Bài 2", tep: "vl12-nen-khi-dot-bong.html", anh: "nen-khi-dot-bong.svg" },
    { ten: "Thang nhiệt độ Celsius, Kelvin, Fahrenheit", lop: "12", bai: "Bài 3", tep: "vl12-thang-nhiet-do.html", anh: "thang-nhiet-do.svg" },
    { ten: "Đun nóng nước đá – nhiệt dung riêng, nhiệt nóng chảy, nhiệt hoá hơi", lop: "12", bai: "Bài 4–6", tep: "vl12-chuyen-the.html", anh: "chuyen-the.svg" },
    { ten: "Đun nước và dầu bằng hai bếp giống nhau – nhiệt dung riêng", lop: "12", bai: "Bài 4", tep: "vl12-nuoc-va-dau.html", anh: "nuoc-va-dau.svg" },
    { ten: "Bóng bay chứa nước hơ trên nến không vỡ", lop: "12", bai: "Bài 4", tep: "vl12-bong-nuoc-nen.html", anh: "bong-nuoc-nen.svg" },
    { ten: "Thực hành: nhiệt lượng kế, oát kế – đo c, λ, L", lop: "12", bai: "Bài 4, 5, 6", tep: "vl12-nhiet-luong-ke.html", anh: "nhiet-luong-ke.svg" },
    { ten: "Chuyển động Brown", lop: "12", bai: "Bài 8", tep: "vl12-chuyen-dong-brown.html", anh: "chuyen-dong-brown.svg" },
    { ten: "Định luật Boyle và định luật Charles (khí lí tưởng)", lop: "12", bai: "Bài 9–10", tep: "vl12-khi-li-tuong.html", anh: "khi-li-tuong.svg" },
    { ten: "Quả trứng chui vào chai – áp suất khí giảm khi nguội", lop: "12", bai: "Bài 9, 10", tep: "vl12-trung-vao-chai.html", anh: "trung-vao-chai.svg" },
    { ten: "Bóng bay trên miệng chai nhúng nước nóng, nước đá – định luật Charles", lop: "12", bai: "Bài 10", tep: "vl12-bong-bay-mieng-chai.html", anh: "bong-bay-mieng-chai.svg" },
    { ten: "Lon nhôm bẹp khi úp vào nước lạnh – hơi nước ngưng tụ, áp suất khí quyển", lop: "12", bai: "Bài 6, 9", tep: "vl12-lon-bep.html", anh: "lon-bep.svg" },
    { ten: "Nước sôi ở nhiệt độ thường khi kéo pittông xi lanh", lop: "12", bai: "Bài 6", tep: "vl12-soi-xi-lanh.html", anh: "soi-xi-lanh.svg" },
    { ten: "Úp cốc lên ngọn nến trong đĩa nước – vì sao nước dâng?", lop: "12", bai: "Bài 10, 11", tep: "vl12-nen-trong-coc.html", anh: "nen-trong-coc.svg" },
    { ten: "Quả bóng bay trong chuông hút chân không – định luật Boyle", lop: "12", bai: "Bài 9", tep: "vl12-bong-bay-chuong-hut.html", anh: "bong-bay-chuong-hut.svg" },
    { ten: "Người nhái Descartes – bóp chai nước, ống nhỏ giọt lặn xuống", lop: "12", bai: "Bài 9", tep: "vl12-nguoi-nhai.html", anh: "nguoi-nhai.svg" },
    { ten: "Xi lanh – áp kế – đồ thị p-V (3D)", lop: "12", bai: "Bài 9–11", tep: "vl12-xi-lanh-pv.html", anh: "xi-lanh-pv.svg" },
    { ten: "Phương trình trạng thái của khí lí tưởng", lop: "12", bai: "Bài 11", tep: "vl12-phuong-trinh-trang-thai.html", anh: "phuong-trinh-trang-thai.svg" },
    { ten: "Áp suất khí theo mô hình động học phân tử", lop: "12", bai: "Bài 12", tep: "vl12-ap-suat-khi.html", anh: "ap-suat-khi.svg" },
    { ten: "Từ trường của nam châm, dòng điện thẳng, ống dây", lop: "12", bai: "Bài 14", tep: "vl12-tu-truong.html", anh: "tu-truong.svg" },
    { ten: "Thí nghiệm Oersted – dòng điện làm lệch kim la bàn", lop: "12", bai: "Bài 14", tep: "vl12-oersted-la-ban.html", anh: "oersted-la-ban.svg" },
    { ten: "Từ trường nam châm – cảm ứng điện từ (3D)", lop: "12", bai: "Bài 14, 16", tep: "vl12-cam-ung-dien-tu.html", anh: "cam-ung-dien-tu.svg" },
    { ten: "Định luật Lenz – nam châm rơi trong ống đồng", lop: "12", bai: "Bài 16", tep: "vl12-lenz-ong-dong.html", anh: "lenz-ong-dong.svg" },
    { ten: "Nam châm dao động trên lò xo trong ống dây – điện kế", lop: "12", bai: "Bài 16", tep: "vl12-nam-cham-lo-xo.html", anh: "nam-cham-lo-xo.svg" },
    { ten: "Dòng điện Foucault – con lắc tấm nhôm qua nam châm", lop: "12", bai: "Bài 16, 18", tep: "vl12-dong-foucault.html", anh: "dong-foucault.svg" },
    { ten: "Vòng nhảy Thomson – cảm ứng điện từ, định luật Lenz", lop: "12", bai: "Bài 16", tep: "vl12-vong-nhay-thomson.html", anh: "vong-nhay-thomson.svg" },
    { ten: "Lực từ lên dây dẫn mang dòng điện – cảm ứng từ", lop: "12", bai: "Bài 14–15", tep: "vl12-luc-tu.html", anh: "luc-tu.svg" },
    { ten: "Động cơ điện một chiều – tách lớp từng bộ phận (3D)", lop: "12", bai: "Bài 15", tep: "vl12-dong-co-dien.html", anh: "dong-co-dien.svg" },
    { ten: "Động cơ đơn cực – pin, nam châm, khung dây tự quay", lop: "12", bai: "Bài 15", tep: "vl12-dong-co-don-cuc.html", anh: "dong-co-don-cuc.svg" },
    { ten: "Từ thông – Máy phát điện xoay chiều", lop: "12", bai: "Bài 16–17", tep: "vl12-may-phat-dien.html", anh: "may-phat-dien.svg" },
    { ten: "Máy biến áp", lop: "12", bai: "Bài 18", tep: "vl12-may-bien-ap.html", anh: "may-bien-ap.svg" },
    { ten: "Mô hình sóng điện từ", lop: "12", bai: "Bài 19", tep: "vl12-song-dien-tu.html", anh: "song-dien-tu.svg" },
    { ten: "Điện thoại trong hộp kim loại mất sóng – lồng Faraday", lop: "12", bai: "Bài 19", tep: "vl12-long-faraday.html", anh: "long-faraday.svg" },
    { ten: "Cấu trúc hạt nhân (3D)", lop: "12", bai: "Bài 21", tep: "vl12-cau-truc-hat-nhan.html", anh: "cau-truc-hat-nhan.svg" },
    { ten: "Độ hụt khối – năng lượng liên kết hạt nhân", lop: "12", bai: "Bài 22", tep: "vl12-nang-luong-lien-ket.html", anh: "nang-luong-lien-ket.svg" },
    { ten: "Phản ứng phân hạch dây chuyền – hệ số nhân nơtron k", lop: "12", bai: "Bài 22, 24", tep: "vl12-phan-hach-day-chuyen.html", anh: "phan-hach-day-chuyen.svg" },
    { ten: "Lò phản ứng hạt nhân – thanh điều khiển (3D)", lop: "12", bai: "Bài 22, 24", tep: "vl12-lo-phan-ung.html", anh: "lo-phan-ung.svg" },
    { ten: "Hiện tượng phóng xạ – Chu kì bán rã", lop: "12", bai: "Bài 23", tep: "vl12-phong-xa.html", anh: "phong-xa.svg" },
    { ten: "Tia phóng xạ α, β, γ – đâm xuyên và lệch trong điện trường", lop: "12", bai: "Bài 23, 25", tep: "vl12-tia-phong-xa.html", anh: "tia-phong-xa.svg" },
    { ten: "Buồng mây – thấy đường đi của hạt phóng xạ", lop: "12", bai: "Bài 23", tep: "vl12-buong-may.html", anh: "buong-may.svg" },
    { ten: "Máy đếm Geiger – số đếm phóng xạ giảm theo khoảng cách", lop: "12", bai: "Bài 23, 25", tep: "vl12-may-dem-geiger.html", anh: "may-dem-geiger.svg" },
  ];
  // xếp theo lớp rồi theo số bài nhỏ nhất (chuyên đề xếp sau các bài), giữ nguyên thứ tự khi trùng bài
  MO_PHONG_TU.forEach(function (t, i) { t._i = i; });
  MO_PHONG_TU.sort(function (a, b) {
    const so = function (t) { const m = /Bài (\d+)/.exec(t.bai || ""); return (/Chuyên đề/.test(t.bai || "") ? 1000 : 0) + (m ? +m[1] : 999); };
    return (+a.lop - +b.lop) || (so(a) - so(b)) || (a._i - b._i);
  });
  function theMoPhong(t) {
    return '<a class="the-tn the-tn--tu ' + mauMon("Vật lý", t.lop) + '" href="mo-phong/' + esc(t.tep) + '"><span class="the-tn__anh">' +
      '<img loading="lazy" alt="" src="mo-phong/anh/' + esc(t.anh) + '"></span>' +
      '<span class="the-tn__chu"><span class="nhan-moi">Song ngữ · có phiếu học tập' + (typeof GLT_VIDEO_THAT !== "undefined" && GLT_VIDEO_THAT[t.tep.replace(/\.html$/, "")] ? " · ▶ có video thật" : "") + '</span><b>' + esc(t.ten) + '</b><span class="phu">Lớp ' + esc(t.lop) + (typeof gltChuong === "function" && gltChuong(t.lop, t.bai) ? " · Chương " + gltChuong(t.lop, t.bai).so : "") + " · " + esc(t.bai) + "</span></span></a>";
  }
  function luoiMoPhong(lop, dsTN) {
    // Lớp 10, 11, 12: mọi mô phỏng của trang theo lớp. Mục HSG: mô phỏng của trang đã thay cho PhET trong mục đó.
    const tep = [];
    dsTN.forEach(function (t) { if (t.thay && tep.indexOf(t.thay) < 0) tep.push(t.thay); });
    const tu = MO_PHONG_TU.filter(function (t) { return /^1[012]$/.test(lop) ? t.lop === lop : tep.indexOf(t.tep) >= 0; });
    const con = dsTN.filter(function (t) { return !t.thay; });
    if (!tu.length) return luoiThiNghiem(con);
    return '<div class="luoi-tn">' + tu.map(theMoPhong).join("") + con.map(theThiNghiem).join("") + "</div>";
  }

  /* ----- Thí nghiệm ảo (mô phỏng PhET tiếng Việt) ----- */
  const PHET = "https://phet.colorado.edu/sims/html/";
  function theThiNghiem(t) {
    return '<a class="the-tn ' + mauMon("Vật lý", t.lop) + '" href="#/thi-nghiem/' + esc(t.slug) + '"><span class="the-tn__anh">' +
      '<img loading="lazy" alt="" src="' + PHET + t.phet + "/latest/" + t.phet + '-600.png"></span>' +
      '<span class="the-tn__chu"><b>' + esc(t.ten) + '</b><span class="phu">' + esc(tenLop(t)) + (t.chuDe ? " · " + esc(t.chuDe) : "") + "</span></span></a>";
  }
  function luoiThiNghiem(ds, rong) {
    return ds.length ? '<div class="luoi-tn">' + ds.map(theThiNghiem).join("") + "</div>" : '<div class="trong">' + esc(rong || "Chưa có thí nghiệm ảo ở mục này.") + "</div>";
  }
  function hopLopTN(lop) {
    return function (t) { return lop.indexOf("HSG-") === 0 ? laHSG(lop.slice(4))(t) : t.lop === lop; };
  }
  function trangThiNghiem(phu) {
    if (phu) {
      const t = dsThiNghiem.find(function (x) { return x.slug === phu; });
      if (!t) return khongThay();
      if (t.thay && /^[a-z0-9-]+\.html$/.test(t.thay)) { location.replace("mo-phong/" + t.thay); return '<p class="phu">Đang mở mô phỏng song ngữ…</p>'; }
      document.title = t.ten + " - Thí nghiệm ảo - " + THONG_TIN.tenTrang;
      const link = PHET + t.phet + "/latest/" + t.phet + "_vi.html";
      const khac = dsPhet.filter(function (x) { return x !== t && x.lop === t.lop && capCua(x) === capCua(t); });
      return '<a class="quay-lai" href="#/thi-nghiem">‹ Mô phỏng – Thí nghiệm ảo</a>' + dauMuc(t.ten, "Vật lý · " + tenLop(t) + (t.chuDe ? " · " + t.chuDe : "")) +
        (t.moTa ? '<p class="xem__mota">' + esc(t.moTa) + "</p>" : "") +
        '<div class="khung-tn"><iframe src="' + link + '" title="' + esc(t.ten) + '" allowfullscreen></iframe></div>' +
        '<p class="phu">Mô phỏng của PhET, Đại học Colorado Boulder (miễn phí, giấy phép CC-BY). Trên điện thoại nên xoay ngang màn hình hoặc mở toàn màn hình.</p>' +
        '<a class="nut" target="_blank" rel="noopener" href="' + link + '">Mở toàn màn hình ↗</a>' +
        (khac.length ? '<div style="height:32px"></div>' + khoi("Thí nghiệm khác của " + tenLop(t), luoiThiNghiem(khac)) : "");
    }
    document.title = "Mô phỏng – Thí nghiệm ảo - " + THONG_TIN.tenTrang;
    const nhom = [["10", "Vật lý 10"], ["11", "Vật lý 11"], ["12", "Vật lý 12"], ["HSG-THCS", "Ôn thi HSG THCS"], ["HSG-THPT", "Ôn thi HSG THPT"]];
    return'<a class="quay-lai" href="#/vat-ly">‹ Vật lý</a>' + dauMuc("Mô phỏng – Thí nghiệm ảo Vật lý", "Em tự thay đổi thông số, đo đạc, quan sát hiện tượng và rút ra quy luật. Mọi mô phỏng do Góc Lý - Tin tự viết theo bài SGK chương trình GDPT 2018, có phiếu học tập Việt – Anh; nhiều bài có hình 3D xoay được và nút xem 2D cho máy yếu. Chạy ngay trên máy tính và điện thoại, không cần cài đặt.") +
      '<p><a class="nut nut--phu" href="#/thi-nghiem-thuc-te">Xem video thí nghiệm thật ›</a></p>' +
      '<div class="loc"><div class="loc__hang"><span class="loc__ten">Khối</span>' +
      [["", "Tất cả"]].concat(nhom.filter(function (n) { return dsThiNghiem.some(hopLopTN(n[0])); })).map(function (n) {
        return '<button type="button" class="chip" data-loc="lop" data-giatri="' + n[0] + '" aria-pressed="' + (boLoc.lop === n[0]) + '">' + esc(n[1].replace("Vật lý ", "Lớp ").replace("Ôn thi ", "")) + "</button>";
      }).join("") + "</div></div>" +
      nhom.filter(function (n) { return (!boLoc.lop || boLoc.lop === n[0]) && dsThiNghiem.some(hopLopTN(n[0])); }).map(function (n) {
        return khoi(n[1], luoiMoPhong(n[0], dsThiNghiem.filter(hopLopTN(n[0]))));
      }).join("");
  }


  /* ----- Thí nghiệm thực tế: video thí nghiệm thật trên YouTube theo bài (danh sách trong thi-nghiem-thuc-te.js) ----- */
  const dsTNThat = (typeof THI_NGHIEM_THUC_TE === "undefined" ? [] : THI_NGHIEM_THUC_TE).filter(function (t) { return t && /^[A-Za-z0-9_-]{11}$/.test(String(t.yt || "")); });
  const TRANG_TN_THAT = [
    ["https://sciencedemonstrations.fas.harvard.edu/", "Harvard – Natural Sciences Lecture Demonstrations", "Thư viện thí nghiệm biểu diễn Vật lí thật của Đại học Harvard, có ảnh và video, tiếng Anh."],
    ["https://www.iop.org/explore-physics", "Institute of Physics – Explore physics", "Viện Vật lí Anh: mục “Do Try This at Home” có video ngắn và hướng dẫn tự làm thí nghiệm ở nhà, tiếng Anh."]
  ];
  function theTNThat(t) {
    return '<a class="the-tn ' + mauMon("Vật lý", t.lop) + '" href="#/thi-nghiem-thuc-te/' + esc(t.yt) + '"><span class="the-tn__anh">' +
      '<img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + esc(t.yt) + '/hqdefault.jpg"></span>' +
      '<span class="the-tn__chu"><span class="nhan-moi">Video thí nghiệm thật' + (t.vi ? " · tiếng Việt" : "") + (t.dai ? " · " + esc(t.dai) : "") + '</span><b>' + esc(t.ten) + '</b><span class="phu">Vật lý ' + esc(t.lop) + " · " + esc(t.tenBai) + "</span></span></a>";
  }
  function trangTNThat(phu) {
    if (phu) {
      const t = dsTNThat.find(function (x) { return x.yt === phu; });
      if (!t) return khongThay();
      document.title = t.ten + " - Thí nghiệm thực tế - " + THONG_TIN.tenTrang;
      const khac = dsTNThat.filter(function (x) { return x !== t && x.lop === t.lop; });
      return '<a class="quay-lai" href="#/thi-nghiem-thuc-te">‹ Thí nghiệm thực tế</a>' + dauMuc(t.ten, "Vật lý " + t.lop + " · " + t.tenBai) +
        (t.tenEn ? '<p class="xem__mota">' + esc(t.tenEn) + "</p>" : "") +
        '<div class="khung-tn"><iframe src="' + linkNhung(esc(t.yt), docPhuDe() === "en" ? "en" : "vi") + '" title="' + esc(t.ten) + '" allowfullscreen></iframe></div>' +
        '<p class="phu">Chưa có phụ đề tiếng Việt? Bấm bánh răng ⚙ trên video → Phụ đề → Tự động dịch → Tiếng Việt.</p>' +
        '<p class="phu">Nguồn: ' + esc(t.nguon) + '. Video mở từ YouTube; xem nội dung gốc trên kênh của tác giả.</p>' +
        '<div class="hang-nut"><a class="nut" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + esc(t.yt) + '">Mở trên YouTube ↗</a>' +
        (/^vl1[012]-bai\d+$/.test(t.tep) ? '<a class="nut nut--phu" href="bai-giang/' + esc(t.tep) + '.html">Xem bài giảng ›</a>' : "") + "</div>" +
        (khac.length ? '<div style="height:32px"></div>' + khoi("Thí nghiệm thật khác của Vật lý " + t.lop, '<div class="luoi-tn">' + khac.map(theTNThat).join("") + "</div>") : "");
    }
    document.title = "Thí nghiệm thực tế - " + THONG_TIN.tenTrang;
    const nhom = ["10", "11", "12"].filter(function (l) { return dsTNThat.some(function (t) { return t.lop === l; }); });
    return '<a class="quay-lai" href="#/vat-ly">‹ Vật lý</a>' + dauMuc("Thí nghiệm thực tế Vật lý", "Video thí nghiệm thật theo từng bài Vật lí 10, 11, 12, chọn từ các kênh uy tín và đã kiểm tra, có video tiếng Việt. Xem video thật trước, rồi tự làm lại bằng mô phỏng của trang để đo đạc.") +
      '<div class="loc"><div class="loc__hang"><span class="loc__ten">Khối</span>' + [["", "Tất cả"]].concat(nhom.map(function (l) { return [l, "Lớp " + l]; })).map(function (n) {
        return '<button type="button" class="chip" data-loc="lop" data-giatri="' + n[0] + '" aria-pressed="' + (boLoc.lop === n[0]) + '">' + esc(n[1]) + "</button>";
      }).join("") + "</div></div>" +
      nhom.filter(function (l) { return !boLoc.lop || boLoc.lop === l; }).map(function (l) {
        return khoi("Vật lý " + l, '<div class="luoi-tn">' + dsTNThat.filter(function (t) { return t.lop === l; }).map(theTNThat).join("") + "</div>");
      }).join("") +
      khoi("Trang thí nghiệm thật uy tín", '<div class="lien-ket">' + TRANG_TN_THAT.map(function (x) {
        return '<a class="lien-ket__muc" target="_blank" rel="noopener" href="' + esc(x[0]) + '"><b>' + esc(x[1]) + " ↗</b><span>" + esc(x[2]) + "</span></a>";
      }).join("") + "</div>") +
      '<a class="nut nut--phu" href="#/thi-nghiem">Sang Mô phỏng – Thí nghiệm ảo ›</a>';
  }

  /* ----- Trang web hay: các trang học tương tác miễn phí (danh sách trong trang-hay.js, cộng HOC_TIENG_ANH) ----- */
  function trangWebHay() {
    document.title = "Trang web hay - " + THONG_TIN.tenTrang;
    const ds = (typeof TRANG_HAY === "undefined" ? [] : TRANG_HAY).filter(function (x) { return x && /^https:\/\//.test(x.link); });
    const nhom = [];
    ds.forEach(function (x) { if (nhom.indexOf(x.nhom) < 0) nhom.push(x.nhom); });
    const anh = (typeof HOC_TIENG_ANH === "undefined" ? [] : HOC_TIENG_ANH).filter(function (x) {
      return x && /^https:\/\//.test(x.link) && !ds.some(function (y) { return y.link.replace(/\/$/, "") === x.link.replace(/\/$/, ""); });
    });
    function the(x) {
      return '<a class="lien-ket__muc ' + mauMon(x.mon === "STEM" ? "Tin học" : x.mon, "") + '" target="_blank" rel="noopener" href="' + esc(linkAnToan(x.link)) + '"><b>' + esc(x.ten) + ' ↗</b>' +
        '<span>' + esc(x.moTa) + '</span><span class="phu" lang="en"><i>' + esc(x.moTaEn || "") + '</i></span>' +
        (x.ghiChu ? '<span class="phu">' + esc(x.ghiChu) + "</span>" : "") + "</a>";
    }
    return dauMuc("Trang web hay", "Các trang học tương tác miễn phí cho học sinh và giáo viên Lý – Tin, đã mở kiểm tra trước khi đưa lên. Useful free interactive websites for Physics and Computer Science.") +
      nhom.map(function (n) { return khoi(n, '<div class="lien-ket">' + ds.filter(function (x) { return x.nhom === n; }).map(the).join("") + "</div>"); }).join("") +
      (anh.length ? khoi("Học thêm bằng tiếng Anh", '<div class="lien-ket">' + anh.map(function (x) {
        return '<a class="lien-ket__muc ' + mauMon(x.mon, "") + '" target="_blank" rel="noopener" href="' + esc(linkAnToan(x.link)) + '"><b>' + esc(x.ten) + ' ↗</b><span class="phu">' + esc(x.mon + " · " + x.moTa) + "</span></a>";
      }).join("") + "</div>") : "") +
      '<p class="phu">Các trang này do tác giả khác làm; Góc Lý Tin chỉ đặt liên kết. Thầy cô, các em thấy trang nào hay, gửi ở mục Hỏi – Đáp để thầy xem và thêm vào.</p>';
  }

  /* ----- Xem điểm cả lớp (cho giáo viên): đọc tệp CSV tải từ trang tính Diem, xử lí ngay trên máy, không gửi đi đâu ----- */
  function docCSV(chu) {
    const hang = []; let o = [], f = "", trong = false;
    for (let i = 0; i < chu.length; i++) {
      const c = chu[i];
      if (trong) { if (c === '"') { if (chu[i + 1] === '"') { f += '"'; i++; } else trong = false; } else f += c; continue; }
      if (c === '"') trong = true; else if (c === ",") { o.push(f); f = ""; } else if (c === "\n" || c === "\r") { if (c === "\r" && chu[i + 1] === "\n") i++; o.push(f); hang.push(o); o = []; f = ""; } else f += c;
    }
    if (f || o.length) { o.push(f); hang.push(o); }
    return hang.filter(function (h) { return h.some(function (x) { return x.trim(); }); });
  }
  let duLieuDiem = null;
  function trangXemDiem() {
    document.title = "Xem điểm cả lớp - " + THONG_TIN.tenTrang;
    return dauMuc("Xem điểm cả lớp (dành cho thầy cô)", "Xem điểm học sinh nộp qua trang theo lớp, theo đề. Dữ liệu chỉ đọc trên máy này, không gửi đi đâu và không sửa trang tính gốc.") +
      khoi("Cách lấy tệp điểm", '<ol class="buoc"><li>Mở trang tính “Điểm trắc nghiệm online – Góc Lý Tin” trên Google Drive, chọn trang <b>Diem</b>.</li><li>Chọn <b>Tệp → Tải xuống → Giá trị được phân tách bằng dấu phẩy (.csv)</b>.</li><li>Chọn tệp vừa tải ở ô dưới đây.</li></ol>' +
        '<p><input type="file" id="tep-diem" accept=".csv,text/csv"></p><p class="phu" id="bao-diem" role="status"></p>') +
      '<div id="kq-diem"></div>';
  }
  function soTrungBinh(a) { return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : 0; }
  function veXemDiem() {
    const o = document.getElementById("kq-diem"); if (!o || !duLieuDiem) return;
    const d = duLieuDiem, chonLop = boLoc.lopDiem || "", chonDe = boLoc.deDiem || "";
    const lopDs = duyNhatChu(d.map(function (x) { return x.lop; })), deDs = duyNhatChu(d.filter(function (x) { return !chonLop || x.lop === chonLop; }).map(function (x) { return x.de; }));
    const loc = d.filter(function (x) { return (!chonLop || x.lop === chonLop) && (!chonDe || x.de === chonDe); });
    const nhom = {};
    loc.forEach(function (x) { const k = x.lop + "\u0001" + x.de; (nhom[k] = nhom[k] || []).push(x); });
    const tongHop = Object.keys(nhom).sort().map(function (k) {
      const ds = nhom[k], hs = {}; ds.forEach(function (x) { const t = x.ten.toLowerCase(); if (!hs[t] || x.diem > hs[t].diem) hs[t] = x; });
      const cao = Object.keys(hs).map(function (t) { return hs[t].diem; });
      return [ds[0].lop, ds[0].de, ds.length, cao.length, soDiem(soTrungBinh(cao)), soDiem(Math.max.apply(null, cao)), soDiem(Math.min.apply(null, cao)), cao.filter(function (v) { return v < 5; }).length];
    });
    const hsDs = {}; loc.forEach(function (x) { const t = x.lop + "\u0001" + x.ten.toLowerCase() + "\u0001" + x.de; if (!hsDs[t] || x.diem > hsDs[t].diem) hsDs[t] = Object.assign({ lan: 0 }, x); hsDs[t].lan = (hsDs[t].lan || 0) + 1; });
    const chon = function (ten, kieu, ds, gt) { return '<label>' + esc(ten) + ' <select data-loc-diem="' + kieu + '"><option value="">Tất cả</option>' + ds.map(function (x) { return '<option' + (x === gt ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select></label> "; };
    o.innerHTML = '<div class="loc">' + chon("Lớp", "lop", lopDs, chonLop) + chon("Đề", "de", deDs, chonDe) + "</div>" +
      '<div class="so-lieu">' + [[loc.length, "lượt nộp"], [duyNhatChu(loc.map(function (x) { return x.lop + x.ten.toLowerCase(); })).length, "học sinh"], [soDiem(soTrungBinh(loc.map(function (x) { return x.diem; }))), "điểm trung bình các lượt"]].map(function (x) { return "<div><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></div>"; }).join("") + "</div>" +
      khoi("Tổng hợp theo lớp và đề (lấy điểm cao nhất của mỗi em)", '<div class="bang-cuon"><table class="bang-kq"><thead><tr><th>Lớp</th><th>Đề</th><th>Lượt</th><th>Số em</th><th>TB</th><th>Cao nhất</th><th>Thấp nhất</th><th>Dưới 5</th></tr></thead><tbody>' +
        tongHop.map(function (h) { return "<tr>" + h.map(function (x) { return "<td>" + esc(x) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>") +
      khoi("Từng học sinh", '<div class="bang-cuon"><table class="bang-kq"><thead><tr><th>Lớp</th><th>Họ và tên</th><th>Đề</th><th>Điểm cao nhất</th><th>Số lần làm</th><th>Chi tiết lần cao nhất</th></tr></thead><tbody>' +
        Object.keys(hsDs).sort(function (a, b) { return hsDs[a].diem - hsDs[b].diem; }).map(function (k) { const x = hsDs[k];
          return '<tr' + (x.diem < 5 ? ' class="duoi-5"' : "") + "><td>" + esc(x.lop) + "</td><td>" + esc(x.ten) + "</td><td>" + esc(x.de) + "</td><td><b>" + soDiem(x.diem) + "</b></td><td>" + x.lan + "</td><td class=\"phu\">" + esc(x.chiTiet) + "</td></tr>"; }).join("") + "</tbody></table></div>" +
        '<p class="phu">Xếp từ điểm thấp lên để thầy cô thấy ngay em cần kèm thêm. Các dòng tên “TEST” là bài nộp thử.</p>');
    o.querySelectorAll("[data-loc-diem]").forEach(function (s) { s.addEventListener("change", function () { if (s.dataset.locDiem === "lop") { boLoc.lopDiem = s.value; boLoc.deDiem = ""; } else boLoc.deDiem = s.value; veXemDiem(); }); });
  }
  function duyNhatChu(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }).sort(function (x, y) { return x.localeCompare(y, "vi"); }); }
  function ganXemDiem() {
    const tep = document.getElementById("tep-diem"); if (!tep) return;
    if (duLieuDiem) veXemDiem();
    tep.addEventListener("change", function () {
      const f = tep.files && tep.files[0], bao = document.getElementById("bao-diem"); if (!f) return;
      const r = new FileReader();
      r.onload = function () {
        const h = docCSV(String(r.result).replace(/^\uFEFF/, ""));
        if (h.length < 2) { bao.textContent = "Tệp không có dòng điểm nào."; return; }
        const dau = h[0].map(function (x) { return x.trim().toLowerCase(); });
        const cot = function (re) { return dau.findIndex(function (x) { return re.test(x); }); };
        const c = { ten: cot(/họ và tên|họ tên/), lop: cot(/^lớp$/), de: cot(/^đề$/), diem: cot(/điểm/), chiTiet: cot(/chi tiết/) };
        if (c.ten < 0 || c.lop < 0 || c.de < 0 || c.diem < 0) { bao.textContent = "Không nhận ra các cột Họ và tên, Lớp, Đề, Điểm. Thầy cô kiểm tra lại đã tải đúng trang Diem chưa."; return; }
        duLieuDiem = h.slice(1).map(function (x) { return { ten: (x[c.ten] || "").trim(), lop: (x[c.lop] || "").trim().toUpperCase(), de: (x[c.de] || "").trim(), diem: Number(String(x[c.diem] || "").replace(",", ".")) || 0, chiTiet: c.chiTiet >= 0 ? (x[c.chiTiet] || "") : "" }; }).filter(function (x) { return x.ten; });
        bao.textContent = "Đã đọc " + duLieuDiem.length + " lượt nộp từ tệp " + f.name + ".";
        boLoc.lopDiem = ""; boLoc.deDiem = ""; veXemDiem();
      };
      r.readAsText(f, "utf-8");
    });
  }

  /* ----- Kết quả của em (lưu trên trình duyệt của máy đang dùng) ----- */
  const KHOA_LS = "lich-su-lam-bai";
  function docLichSu() { const d = docLuu(KHOA_LS); return Array.isArray(d) ? d : []; }
  function ghiLichSu(muc) { const ds = docLichSu(); ds.unshift(muc); ghiLuu(KHOA_LS, ds.slice(0, 300)); }
  function diemCaoNhat(slug) {
    let m = null;
    docLichSu().forEach(function (x) { if (x.slug === slug && (m === null || x.diem > m)) m = x.diem; });
    return m;
  }
  // Gợi ý ôn tập: lấy lần làm gần nhất của mỗi đề, đề dưới 7 điểm thì nên làm lại; thêm điểm trung bình theo môn – lớp.
  function goiYOnTap(ds) {
    const ganNhat = {}, dauTien = {};
    ds.forEach(function (x) { if (!ganNhat[x.slug]) ganNhat[x.slug] = x; dauTien[x.slug] = x; });
    const can = Object.keys(ganNhat).map(function (k) { return ganNhat[k]; })
      .filter(function (x) { return (Number(x.diem) || 0) < 7 && dsDe.some(function (y) { return y.slug === x.slug; }); })
      .sort(function (a, b) { return (Number(a.diem) || 0) - (Number(b.diem) || 0); }).slice(0, 8);
    const nhom = {};
    Object.keys(ganNhat).forEach(function (k) {
      const x = ganNhat[k], t = (x.mon || "") + " " + (x.lop || "");
      (nhom[t] = nhom[t] || { ten: t, so: 0, tong: 0, tien: 0 });
      nhom[t].so++; nhom[t].tong += Number(x.diem) || 0; nhom[t].tien += (Number(x.diem) || 0) - (Number(dauTien[k].diem) || 0);
    });
    const dsNhom = Object.keys(nhom).map(function (k) { return nhom[k]; });
    return khoi("Gợi ý ôn tập · What to review",
      (can.length ? "<p>Lần gần nhất em làm các đề này chưa được 7 điểm. Em xem lại bài học rồi làm lại nhé:</p><ul class=\"ds-on\">" +
        can.map(function (x) { return '<li><a href="#/lam-bai/' + esc(x.slug) + '">' + esc(x.ten) + "</a><span class=\"phu\"> · " + esc(x.mon + " · " + x.lop) + " · lần gần nhất " + soDiem(Number(x.diem) || 0) + " điểm</span></li>"; }).join("") + "</ul>"
        : "<p>Tốt lắm! Lần gần nhất em làm đề nào cũng đạt từ 7 điểm. Em thử thêm đề mới hoặc đề từ vựng tiếng Anh nhé.</p>") +
      (dsNhom.length ? '<div class="bang-cuon"><table class="bang-kq"><thead><tr><th>Môn · Lớp</th><th>Số đề đã làm</th><th>Điểm TB (lần gần nhất)</th><th>Tiến bộ so với lần đầu</th></tr></thead><tbody>' +
        dsNhom.map(function (n) { const tb = n.tong / n.so, tien = n.tien / n.so;
          return "<tr><td>" + esc(n.ten) + "</td><td>" + n.so + '</td><td class="bang-kq__diem' + mucDiem(tb) + '">' + soDiem(tb) + "</td><td>" + (tien > 0.05 ? "▲ +" + soDiem(tien) : tien < -0.05 ? "▼ " + soDiem(tien) : "–") + "</td></tr>"; }).join("") +
        "</tbody></table></div>" : ""));
  }
  // màu điểm: dưới 5 đỏ, 5 đến dưới 8 vàng cam, từ 8 xanh
  function mucDiem(d) { return d < 5 ? " bang-kq__diem--thap" : d < 8 ? " bang-kq__diem--vua" : ""; }
  function trangKetQua() {
    document.title = "Kết quả của em - " + THONG_TIN.tenTrang;
    const ds = docLichSu();
    const dau = dauMuc("Kết quả của em", "Các bài em đã làm trên máy này, mới nhất ở trên. Kết quả chỉ lưu trong trình duyệt của máy đang dùng, người khác không xem được.");
    if (!ds.length) return dau + '<div class="trong">Em chưa làm bài trắc nghiệm nào trên máy này. Làm thử một đề rồi quay lại đây xem tiến bộ của mình nhé!</div>' +
      '<a class="nut" href="#/vat-ly/12">Thi thử tốt nghiệp THPT ›</a>';
    const deDaLam = duyNhat(ds, "slug");
    const tb = ds.reduce(function (s, x) { return s + (Number(x.diem) || 0); }, 0) / ds.length;
    const cao = ds.reduce(function (m, x) { return Math.max(m, Number(x.diem) || 0); }, 0);
    return dau +
      '<div class="so-lieu">' + [[ds.length, "lần làm bài"], [deDaLam.length, "đề đã làm"], [soDiem(tb), "điểm trung bình"], [soDiem(cao), "điểm cao nhất"]].map(function (x) {
        return "<div><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></div>";
      }).join("") + "</div>" + goiYOnTap(ds) +
      khoi("Lịch sử làm bài", '<div class="bang-cuon"><table class="bang-kq"><thead><tr><th>Ngày</th><th>Đề</th><th>Điểm</th><th>Thời gian làm</th></tr></thead><tbody>' +
        ds.map(function (x) {
          const d = dsDe.find(function (y) { return y.slug === x.slug; });
          const ngay = new Date(x.luc);
          return "<tr><td>" + esc(ngay.toLocaleDateString("vi-VN")) + '<span class="phu"> ' + esc(ngay.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })) + "</span></td>" +
            "<td>" + (d ? '<a href="#/lam-bai/' + esc(d.slug) + '">' + esc(x.ten) + "</a>" : esc(x.ten)) + '<span class="phu"> · ' + esc(x.mon + " · " + x.lop) + "</span></td>" +
            '<td class="bang-kq__diem' + mucDiem(Number(x.diem) || 0) + '">' + soDiem(Number(x.diem) || 0) + "</td><td>" + esc(Math.floor((x.giay || 0) / 60) + " phút " + ((x.giay || 0) % 60) + " giây") + "</td></tr>";
        }).join("") + "</tbody></table></div>") +
      '<button type="button" class="nut nut--phu" data-xoa-ls="1">Xóa lịch sử trên máy này</button>';
  }

  /* ----- Chạy Python ngay trên trang (Pyodide) ----- */
  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  let pyHua = null;
  function napPython() {
    if (!pyHua) {
      pyHua = new Promise(function (ok, loi) {
        const s = document.createElement("script");
        s.src = PYODIDE + "pyodide.js";
        s.integrity = "sha384-i3R37b3tF+HWudsUf1VSEOY2YxwSNMqY8DQa9Z0O3xh+NkJ9o+yjcGyIi5huj+nB";
        s.crossOrigin = "anonymous";
        s.onload = function () { window.loadPyodide({ indexURL: PYODIDE }).then(ok, loi); };
        s.onerror = function () { loi(new Error("Không tải được Python")); };
        document.head.appendChild(s);
      });
      pyHua.catch(function () { pyHua = null; });
    }
    return pyHua;
  }
  function khungPython(ma) {
    return '<div class="py-khung"><textarea class="py-ma" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Mã Python" rows="' +
      Math.min(18, Math.max(6, String(ma).split("\n").length + 1)) + '">' + esc(ma) + "</textarea>" +
      '<details class="py-vao-k"><summary>Dữ liệu vào cho lệnh input() (mỗi dòng một giá trị)</summary><textarea class="py-vao" rows="3" spellcheck="false" aria-label="Dữ liệu vào"></textarea></details>' +
      '<div class="hang-nut"><button type="button" class="nut nut--nho" data-py="chay">▶ Chạy</button><button type="button" class="nut nut--nho nut--phu" data-py="xoa">Xóa kết quả</button></div>' +
      '<pre class="py-kq" aria-live="polite" hidden></pre></div>';
  }
  function chayPython(khung) {
    const oKq = khung.querySelector(".py-kq"), nut = khung.querySelector('[data-py="chay"]');
    const ma = khung.querySelector(".py-ma").value;
    const vao = khung.querySelector(".py-vao").value.replace(/\r/g, "").replace(/\n+$/, "");
    const dong = vao ? vao.split("\n") : [];
    let iDong = 0;
    oKq.hidden = false;
    oKq.className = "py-kq";
    oKq.textContent = pyHua ? "Đang chạy…" : "Đang tải Python về máy (chỉ lần đầu, khoảng 10–30 giây)…";
    nut.disabled = true;
    napPython().then(function (py) {
      let ra = "";
      py.setStdout({ batched: function (s) { ra += s + "\n"; } });
      py.setStderr({ batched: function (s) { ra += s + "\n"; } });
      py.setStdin({ stdin: function () { return iDong < dong.length ? dong[iDong++] : undefined; } });
      return py.runPythonAsync(ma, { globals: py.toPy({}) }).then(function () {
        oKq.textContent = ra || "(Chương trình chạy xong, không in ra gì.)";
      }, function (e) {
        // Chỉ giữ phần lỗi thuộc chương trình của em (bỏ các dòng nội bộ của Pyodide).
        const dongLoi = String(e && e.message || e).trim().split("\n");
        const tu = dongLoi.findIndex(function (x) { return /File "<exec>"/.test(x); });
        const thongBao = tu >= 0 ? (/SyntaxError|IndentationError/.test(dongLoi[dongLoi.length - 1]) ? "" : "Traceback (most recent call last):\n") + dongLoi.slice(tu).join("\n") : dongLoi.join("\n");
        oKq.className = "py-kq py-kq--loi";
        oKq.textContent = ra + thongBao + (/EOFError/.test(thongBao) ? "\n\n→ Chương trình cần dữ liệu vào: em gõ vào ô \"Dữ liệu vào\" phía trên, mỗi dòng một giá trị." : "");
      });
    }).catch(function () {
      oKq.className = "py-kq py-kq--loi";
      oKq.textContent = "Chưa tải được Python. Em kiểm tra kết nối mạng rồi bấm Chạy lại.";
    }).then(function () { nut.disabled = false; });
  }
  // Chương trình mẫu: [tên, mã, dữ liệu vào].
  const MAU_PY = [
    ["Chào bạn", 'ten = input("Tên em là: ")\nprint("Xin chào", ten)\nprint("Chúc em học tốt Python!")', "An"],
    ["Tổng 1 đến n", "n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    s = s + i\nprint(\"Tổng =\", s)", "100"],
    ["Số nguyên tố", "n = int(input())\nla_nt = n >= 2\nfor i in range(2, int(n ** 0.5) + 1):\n    if n % i == 0:\n        la_nt = False\n        break\nprint(n, \"là số nguyên tố\" if la_nt else \"không là số nguyên tố\")", "97"],
    ["Phương trình bậc hai", "import math\na, b, c = map(float, input().split())\ndelta = b * b - 4 * a * c\nif delta < 0:\n    print(\"Vô nghiệm\")\nelse:\n    x1 = (-b + math.sqrt(delta)) / (2 * a)\n    x2 = (-b - math.sqrt(delta)) / (2 * a)\n    print(\"x1 =\", x1, \"; x2 =\", x2)", "1 -3 2"],
    ["Vật lý: rơi tự do", "g = 9.8\nfor t in range(0, 6):\n    s = g * t * t / 2\n    v = g * t\n    print(f\"t = {t} s: quãng đường {s:.1f} m, vận tốc {v:.1f} m/s\")", ""]
  ];
  function trangPython() {
    document.title = "Chạy Python trực tuyến - " + THONG_TIN.tenTrang;
    return dauMuc("Chạy Python trực tuyến", "Viết và chạy chương trình Python ngay trên trang, không cần cài đặt. Chương trình có lệnh input() thì gõ dữ liệu vào ô \"Dữ liệu vào\", mỗi dòng một giá trị.") +
      '<div class="loc"><div class="loc__hang"><span class="loc__ten">Mẫu</span>' + MAU_PY.map(function (m, i) {
        return '<button type="button" class="chip" data-py-mau="' + i + '">' + esc(m[0]) + "</button>";
      }).join("") + "</div></div>" + khungPython(MAU_PY[4][1]) +
      '<p class="phu">Python chạy trong trình duyệt của em (Pyodide). Lần đầu cần tải khoảng 10 MB. Nếu chương trình lặp vô hạn, trang sẽ bị treo: em tải lại trang là được.</p>';
  }
  // Thêm nút "Chạy thử" dưới các đoạn mã Python trong bài học song ngữ.
  function ganNutChayPython(el) {
    el.querySelectorAll("pre.ma code.language-python").forEach(function (c) {
      const pre = c.closest("pre");
      if (!pre || (pre.nextElementSibling && pre.nextElementSibling.classList.contains("py-mo"))) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nut nut--nho nut--phu py-mo";
      b.dataset.py = "mo";
      b.textContent = "▶ Chạy thử đoạn mã này";
      pre.after(b);
    });
  }

  /* ----- Bài học song ngữ ----- */
  function dongBai(b) {
    return '<li class="' + mauMon(b.mon, b.lop) + '"><span class="ds__loai">Bài học</span>' +
      '<span class="ds__ten"><b>' + esc(b.ten) + '</b><span class="phu">' + esc(b.mon) + " · " + esc(tenLop(b)) + (b.tenEn ? " · " + esc(b.tenEn) : "") + "</span></span>" +
      (b.tep ? '<a class="ds__mo" href="#/bai/' + esc(b.slug) + '">Đọc bài ›</a>' : '<span class="sap-co">Sắp có</span>') + "</li>";
  }
  // Các nhóm của trang Học song ngữ: 6 lớp + khóa tiếng Anh cho giáo viên (lop: "GV").
  const NHOM_SN = [
    { khoa: "vat-ly-10", mon: "Vật lý", lop: "10", ten: "Vật lý 10" },
    { khoa: "vat-ly-11", mon: "Vật lý", lop: "11", ten: "Vật lý 11" },
    { khoa: "vat-ly-12", mon: "Vật lý", lop: "12", ten: "Vật lý 12" },
    { khoa: "tin-hoc-10", mon: "Tin học", lop: "10", ten: "Tin học 10" },
    { khoa: "tin-hoc-11", mon: "Tin học", lop: "11", ten: "Tin học 11" },
    { khoa: "tin-hoc-12", mon: "Tin học", lop: "12", ten: "Tin học 12" },
    { khoa: "giao-vien", mon: "Tiếng Anh", lop: "GV", ten: "Dạy bằng tiếng Anh" }
  ];
  function khoaSN(b) { return b.lop === "GV" ? "giao-vien" : duongMon(b.mon) + "-" + b.lop; }
  function nhomSN(khoa) { return NHOM_SN.find(function (n) { return n.khoa === khoa; }); }
  function veLaiBai(b) { return b && b.lop === "GV" ? "#/giao-vien" : b && nhomSN(khoaSN(b)) ? "#/song-ngu/" + khoaSN(b) : "#/song-ngu"; }
  function tenVeLaiBai(b) { const n = b && nhomSN(khoaSN(b)); return n ? n.ten : "Học song ngữ"; }

  /* ----- Trang Học song ngữ: bài học song ngữ + từ điển thuật ngữ ----- */
  function theTu(t) {
    return window.BaiHoc.theThuatNgu(t, "tv-the " + mauMon(t.mon, t.lop), '<div class="tv-nhan" lang="vi">' + esc(t.mon + " " + t.lop) + "</div>");
  }
  function luoiTu(ds) {
    return '<div class="bh-the-ds" id="tv-ds">' + ds.map(function (t) {
      return theTu(t).replace("<article ", '<article data-tim="' + esc(boDau(t.en + " " + t.vi)) + '" ');
    }).join("") + "</div>";
  }
  function trangSongNgu(phu) {
    if (phu) return trangNhomSN(phu);
    document.title = "Học song ngữ - " + THONG_TIN.tenTrang;
    const tu = TV.filter(hopSongNgu);
    const gv = window.GiaoVien;
    return dauMuc("Học song ngữ Việt – Anh", "Học Vật lý và Tin học bằng hai ngôn ngữ: đọc bài ở chế độ Tiếng Việt, English hoặc Song ngữ; tra thuật ngữ và bấm loa để nghe phát âm. Chọn lớp để vào học.") +
      khoi("Vật lý", '<div class="thu-muc thu-muc--ba">' + NHOM_SN.filter(function (n) { return n.mon === "Vật lý"; }).map(theNhomSN).join("") + "</div>") +
      khoi("Tin học", '<div class="thu-muc thu-muc--ba">' + NHOM_SN.filter(function (n) { return n.mon === "Tin học"; }).map(theNhomSN).join("") + "</div>") +
      khoi("Dạy bằng tiếng Anh (dành cho giáo viên)", '<a class="gv-the-lon" href="#/giao-vien"><span class="thu-muc__cap">Giáo viên</span>' +
        "<h2>Dạy bằng tiếng Anh</h2><p>Lộ trình tự học để thầy cô Vật lý, Tin học tự tin dạy song ngữ: từ câu nói trong lớp học, đọc số – công thức, đến giảng bài theo môn và lên lớp thật với kịch bản tiết dạy mẫu.</p>" +
        '<ol class="gv-chang-ngan"><li><b>Làm quen</b><span>chào lớp, giao nhiệm vụ</span></li><li><b>Trong lớp học</b><span>hỏi đáp, khen, sửa lỗi</span></li><li><b>Theo môn</b><span>Vật lý hoặc Tin học</span></li><li><b>Lên lớp thật</b><span>kịch bản tiết dạy, tự đánh giá</span></li></ol>' +
        '<span class="phu">' + (gv ? gv.soBai + " bài luyện · " + gv.soCau + " câu · kiểm tra đầu vào · luyện nghe – nói – viết · nhắc lịch học" : "") + '</span><span class="thu-muc__vao">Bắt đầu học ›</span></a>') +
      khoi("Từ điển thuật ngữ Lý – Tin", '<div class="loc">' + hangLoc("Môn", "mon", ["Vật lý", "Tin học"]) + hangLoc("Lớp", "lop", ["10", "11", "12"]) + "</div>" + tuDienHTML(tu), "", "", "tu-dien") +
      (tu.length >= 4 ? khoi("Đố vui từ vựng", doVuiBatDauHTML(tu.length)) : "") +
      taiNguyenEnHTML();
  }
  function theNhomSN(n) {
    const bai = dsBai.filter(function (b) { return khoaSN(b) === n.khoa; }).length;
    const tu = TV.filter(function (t) { return t.mon === n.mon && t.lop === n.lop; }).length;
    const gv = n.lop === "GV";
    return '<a class="thu-muc__the ' + mauMon(n.mon, n.lop) + (gv ? " thu-muc__the--gv" : "") + '" href="' + (gv ? "#/giao-vien" : "#/song-ngu/" + n.khoa) + '"><span class="thu-muc__cap">' + esc(gv ? "Giáo viên" : "Lớp " + n.lop) + "</span>" +
      "<h2>" + esc(n.ten) + "</h2><p>" + esc(gv ? "Lộ trình tự học cho thầy cô chưa quen tiếng Anh: kiểm tra đầu vào, luyện nghe – nói – viết, ôn tập thông minh, nhắc lịch." : "Bài học song ngữ theo sách giáo khoa, thuật ngữ và đố vui từ vựng.") + "</p>" +
      '<span class="phu">' + (gv && window.GiaoVien ? window.GiaoVien.soBai + " bài luyện · " + window.GiaoVien.soCau + " câu · " + bai + " bài đọc" : bai + " bài · " + tu + " thuật ngữ") + '</span><span class="thu-muc__vao">Vào học ›</span></a>';
  }
  // Trang của một lớp (hoặc khóa giáo viên): bài học xếp theo chương, thuật ngữ, đố vui.
  function trangNhomSN(khoa) {
    const n = nhomSN(khoa);
    if (!n) return khongThay();
    const gv = n.lop === "GV";
    document.title = n.ten + " - Song ngữ - " + THONG_TIN.tenTrang;
    boLoc.mon = gv ? "" : n.mon;
    boLoc.lop = n.lop;
    const bai = dsBai.filter(function (b) { return khoaSN(b) === khoa; }).sort(function (a, b) {
      return (Number(a.soBai) || 999) - (Number(b.soBai) || 999) || b.thuTu - a.thuTu;
    });
    const chuong = duyNhat(bai.map(function (b) { return { c: b.chuong || "Bài học" }; }), "c");
    const tu = TV.filter(hopSongNgu);
    return '<a class="quay-lai" href="#/song-ngu">‹ Học song ngữ</a>' +
      dauMuc(n.ten + (gv ? "" : " – Song ngữ Việt – Anh"), gv
        ? "Khóa học dành cho thầy cô Vật lý, Tin học chưa quen tiếng Anh: bắt đầu từ cách đọc số, đọc công thức, câu nói trong lớp học… Mỗi bài có chế độ Song ngữ (tiếng Việt đặt cạnh tiếng Anh) và nút loa để nghe phát âm từng câu."
        : "Mỗi bài có 3 chế độ: Tiếng Việt, English và Song ngữ (hai thứ tiếng đặt cạnh nhau), kèm thẻ thuật ngữ có phát âm.") +
      (gv ? '<div class="song-ngu-gt"><p><b>Cách học gợi ý:</b> đọc bài ở chế độ <b>Song ngữ</b>; bấm loa ở các thẻ cuối bài, nghe và nói theo 3 lần; mỗi tuần học 1 bài và dùng thử vài câu trong giờ dạy.</p></div><div style="height:24px"></div>' : "") +
      (bai.length ? chuong.map(function (c) {
        return khoi(c, '<ul class="ds">' + bai.filter(function (b) { return (b.chuong || "Bài học") === c; }).map(dongBai).join("") + "</ul>");
      }).join("") : khoi("Bài học", '<div class="trong">Bài học song ngữ của ' + esc(n.ten) + " đang được biên soạn theo sách giáo khoa mới, sắp có.</div>")) +
      (gv ? "" : khoi("Thuật ngữ " + n.ten, tuDienHTML(tu), "", "", "tu-dien")) +
      (tu.length >= 4 ? khoi("Đố vui từ vựng", doVuiBatDauHTML(tu.length)) : "") +
      taiNguyenEnHTML();
  }
  function tuDienHTML(tu) {
    return tu.length
        ? '<div class="tv-cong-cu"><input type="search" id="tim-tu" placeholder="Tìm thuật ngữ (tiếng Việt hoặc tiếng Anh)…" aria-label="Tìm thuật ngữ">' +
          '<button type="button" class="chip" id="nut-an-nghia" aria-pressed="false">Tự kiểm tra: che nghĩa</button>' +
          '<span class="tv-dem" id="tv-dem">' + tu.length + " thuật ngữ</span></div>" + luoiTu(tu)
        : '<div class="trong">Chưa có thuật ngữ ở mục này.</div>';
  }
  // Tài nguyên học bằng tiếng Anh (danh sách trong noi-dung.js, mục HOC_TIENG_ANH).
  function taiNguyenEnHTML() {
    const ds = (typeof HOC_TIENG_ANH === "undefined" ? [] : HOC_TIENG_ANH).filter(function (x) {
      return linkAnToan(x.link) && (!boLoc.mon || x.mon === boLoc.mon);
    });
    if (!ds.length) return "";
    return khoi("Học thêm bằng tiếng Anh", '<p class="phu" style="margin-top:-6px">Các trang học miễn phí, uy tín của nước ngoài, dùng để luyện đọc và nghe Vật lý, Tin học bằng tiếng Anh.</p><div class="lien-ket">' +
      ds.map(function (x) {
        return '<a class="lien-ket__muc ' + mauMon(x.mon, "") + '" target="_blank" rel="noopener" href="' + esc(linkAnToan(x.link)) + '"><b>' + esc(x.ten) + ' ↗</b><span class="phu">' + esc(x.mon + " · " + x.moTa) + "</span></a>";
      }).join("") + "</div>");
  }

  /* ----- Đố vui từ vựng (trang Học song ngữ) ----- */
  let doVui = null;
  function hopSongNgu(x) { return (!boLoc.mon || x.mon === boLoc.mon) && (!boLoc.lop || x.lop === boLoc.lop); }
  function doVuiBatDauHTML() {
    return '<div class="do-vui" id="do-vui"><p>Mỗi lượt 10 câu: chọn nghĩa đúng của thuật ngữ (theo môn, lớp em đang chọn ở trên). Trả lời xong, bấm loa để nghe phát âm.</p>' +
      '<div class="hang-nut"><button type="button" class="nut" data-dv="en-vi">Anh → Việt</button><button type="button" class="nut nut--phu" data-dv="vi-en">Việt → Anh</button></div></div>';
  }
  function xuLyDoVui(lenh) {
    const o = document.getElementById("do-vui");
    if (!o) return;
    if (lenh === "en-vi" || lenh === "vi-en") {
      const kho = TV.filter(hopSongNgu);
      if (kho.length < 4) return;
      doVui = { chieu: lenh, kho: kho, ds: tronDs(kho).slice(0, Math.min(10, kho.length)), i: 0, dung: 0, daChon: false };
      veDoVui();
    } else if (lenh === "tiep" && doVui) {
      doVui.i++; doVui.daChon = false; veDoVui();
    } else if (lenh === "lai" && doVui) {
      xuLyDoVui(doVui.chieu);
    } else if (lenh === "ve") {
      doVui = null; o.outerHTML = doVuiBatDauHTML();
    } else if (lenh.indexOf("chon-") === 0 && doVui && !doVui.daChon) {
      const g = doVui, q = g.ds[g.i], chon = g.lc[Number(lenh.slice(5))];
      g.daChon = true;
      if (chon === q) g.dung++;
      o.querySelectorAll("[data-dv^='chon-']").forEach(function (b) {
        const t = g.lc[Number(b.dataset.dv.slice(5))];
        b.disabled = true;
        if (t === q) b.classList.add("tc-nut--dung");
        else if (t === chon) b.classList.add("tc-nut--sai");
      });
      o.querySelector(".do-vui__sau").innerHTML = '<p class="tc-goi-y">' + (chon === q ? "Đúng rồi! " : "Chưa đúng. ") +
        "<b lang=\"en\">" + esc(q.en) + "</b> " + (q.ipa ? esc(q.ipa) + " " : "") + "= <b>" + esc(q.vi) + "</b> " + window.BaiHoc.nutNghe(q.en) + "</p>" +
        (q.ghiChu ? '<p class="phu">' + TN.dongChu(q.ghiChu) + "</p>" : "") +
        '<button type="button" class="nut nut--nho" data-dv="tiep">' + (g.i + 1 < g.ds.length ? "Câu tiếp ›" : "Xem kết quả ›") + "</button>";
      toan(o);
      window.BaiHoc.phatAm(q.en);
    }
  }
  function veDoVui() {
    const g = doVui, o = document.getElementById("do-vui");
    if (!g || !o) return;
    if (g.i >= g.ds.length) {
      o.innerHTML = '<div class="do-vui__kq"><b>' + g.dung + "/" + g.ds.length + "</b><span>câu đúng</span></div><p>" +
        (g.dung === g.ds.length ? "Tuyệt vời! Em nhớ hết các thuật ngữ." : g.dung >= g.ds.length * 0.7 ? "Tốt lắm! Ôn thêm vài từ nữa là thuộc hết." : "Em xem lại Từ điển thuật ngữ ở trên rồi chơi lại nhé.") + "</p>" +
        '<div class="hang-nut"><button type="button" class="nut" data-dv="lai">Chơi lại</button><button type="button" class="nut nut--phu" data-dv="ve">Đổi chiều</button></div>';
      return;
    }
    const q = g.ds[g.i];
    const khac = tronDs(g.kho.filter(function (t) { return t !== q && t.en !== q.en && t.vi !== q.vi; }));
    const cungMon = khac.filter(function (t) { return t.mon === q.mon; });
    g.lc = tronDs([q].concat((cungMon.length >= 3 ? cungMon : khac).slice(0, 3)));
    const hoiEn = g.chieu === "en-vi";
    o.innerHTML = '<div class="tro-choi__dau"><b>Câu ' + (g.i + 1) + "/" + g.ds.length + '</b><span class="phu">Đúng: ' + g.dung + "</span></div>" +
      '<div class="do-vui__hoi"' + (hoiEn ? ' lang="en"' : "") + "><b>" + esc(hoiEn ? q.en : q.vi) + "</b>" +
      (hoiEn ? (q.ipa ? ' <span class="bh-ipa">' + esc(q.ipa) + "</span> " : " ") + window.BaiHoc.nutNghe(q.en) : "") + "</div>" +
      '<p class="phu">' + (hoiEn ? "Nghĩa tiếng Việt là gì?" : "Tiếng Anh là gì?") + "</p>" +
      '<div class="tc-lc">' + g.lc.map(function (t, i) {
        return '<button type="button" class="tc-nut" data-dv="chon-' + i + '"' + (hoiEn ? "" : ' lang="en"') + '><span class="lc__nhan">' + "ABCD"[i] + '</span><span class="lc__chu">' + esc(hoiEn ? t.vi : t.en) + "</span></button>";
      }).join("") + '</div><div class="do-vui__sau"></div>';
  }
  let baiDangDoc = null;
  function trangBai(slug) {
    const b = dsBai.find(function (x) { return x.slug === slug && x.tep; });
    if (!b) return khongThay();
    document.title = b.ten + " - " + THONG_TIN.tenTrang;
    return '<a class="quay-lai" href="' + veLaiBai(b) + '">‹ ' + esc(tenVeLaiBai(b)) + '</a><div id="bai-hoc" data-slug="' + esc(slug) + '"><p class="phu">Đang tải bài học…</p></div>';
  }
  function moBai(slug) {
    const b = dsBai.find(function (x) { return x.slug === slug && x.tep; });
    if (!b || !window.BaiHoc) return;
    fetch(b.tep + (b.tep.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now())
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (bai) {
        const h = document.getElementById("bai-hoc");
        if (!h || h.dataset.slug !== slug) return;
        baiDangDoc = bai;
        veBaiDangDoc();
      })
      .catch(function () {
        const h = document.getElementById("bai-hoc");
        if (h) h.innerHTML = '<div class="loi"><h2>Chưa tải được bài học</h2><p>Kiểm tra kết nối mạng, hoặc kiểm tra tệp ' + esc(b.tep) + " có đúng định dạng JSON không.</p></div>";
      });
  }
  function veBaiDangDoc() {
    const h = document.getElementById("bai-hoc");
    if (!h || !baiDangDoc) return;
    const cheDo = window.BaiHoc.docCheDo();
    h.innerHTML = window.BaiHoc.nutCheDo(cheDo) + '<article class="bai-hoc">' + window.BaiHoc.ve(baiDangDoc, cheDo) + "</article>";
    if (!window.BaiHoc.coPhatAm()) h.querySelectorAll(".bh-nghe").forEach(function (n) { n.hidden = true; });
    toan(h);
    ganNutChayPython(h);
  }

  /* ----- Mẩu giao diện ----- */
  function theVideo(v) {
    const mau = mauMon(v.mon, v.lop);
    const chu = '<div class="the-video__chu"><h3>' + esc(v.ten) + '</h3><div class="phu">' +
      esc(v.mon) + " · " + esc(tenLop(v)) + (v.chuDe ? " · " + esc(v.chuDe) : "") + "</div></div>";
    if (!v.id) {
      return '<div class="the-video ' + mau + '"><div class="anh-video">Sắp có video</div>' + chu + "</div>";
    }
    return '<a class="the-video ' + mau + '" href="#/video/' + esc(v.slug) + '"><div class="anh-video">' +
      '<img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg"><span class="nut-phat"></span></div>' + chu + "</a>";
  }
  function luoiVideo(ds, rong) {
    return ds.length ? '<div class="luoi-video">' + ds.map(theVideo).join("") + "</div>" : '<div class="trong">' + esc(rong || "Chưa có video ở mục này.") + "</div>";
  }
  function dongTaiLieu(t) {
    const link = linkAnToan(t.link);
    const nut = driveId(link) ? '<a class="ds__mo" href="#/doc/' + esc(t.slug) + '">Đọc trực tuyến ›</a>'
      : link ? '<a class="ds__mo" target="_blank" rel="noopener" href="' + esc(link) + '">Mở tài liệu ↗</a>'
      : '<span class="sap-co">Sắp có</span>';
    return '<li class="' + mauMon(t.mon, t.lop) + '"><span class="ds__loai">' + esc(t.loai || "Tài liệu") + "</span>" +
      '<span class="ds__ten"><b>' + esc(t.ten) + '</b><span class="phu">' + esc(t.mon) + " · " + esc(tenLop(t)) + "</span></span>" + nut + "</li>";
  }
  function dsTL(ds, rong) {
    return ds.length ? '<ul class="ds">' + ds.map(dongTaiLieu).join("") + "</ul>" : '<div class="trong">' + esc(rong || "Chưa có tài liệu ở mục này.") + "</div>";
  }
  function dongDe(d) {
    const thiThu = laThiThu(d), cao = diemCaoNhat(d.slug);
    return '<li class="' + (thiThu ? "mau-hsg" : mauMon(d.mon, d.lop)) + '"><span class="ds__loai">' + esc(thiThu ? "Thi thử" : (d.loai || "Luyện tập")) + "</span>" +
      '<span class="ds__ten"><b>' + esc(d.ten) + '</b><span class="phu">' + esc(d.mon) + " · " + esc(tenLop(d)) +
      (d.thoiGian ? " · " + esc(d.thoiGian) + " phút" : "") + "</span>" +
      (cao !== null ? '<span class="diem-cao">Điểm cao nhất của em: ' + soDiem(Number(cao) || 0) + "</span>" : "") + "</span>" +
      (d.tep ? '<a class="ds__mo" href="#/lam-bai/' + esc(d.slug) + '">Làm bài ›</a>' : '<span class="sap-co">Sắp có</span>') + "</li>";
  }
  function dsDeHTML(ds, rong) {
    return ds.length ? '<ul class="ds">' + ds.map(dongDe).join("") + "</ul>" : '<div class="trong">' + esc(rong || "Chưa có đề ở mục này.") + "</div>";
  }
  /* Đề thi thử trên Azota (DE_AZOTA trong noi-dung.js): mở ở thẻ mới. Đề có tên riêng thì mỗi đề một dòng,
     đề chỉ có số thì gom theo bộ (bo) thành các nút. */
  const AZ = typeof DE_AZOTA === "undefined" ? { goc: "", nhom: [] } : DE_AZOTA;
  const dsAzota = [];
  AZ.nhom.forEach(function (n) {
    n.de.forEach(function (d) {
      const trang = linkDeTrang(d.tep);
      const link = trang || (/^[a-z0-9]+$/i.test(String(d.ma || "")) ? linkAnToan(AZ.goc + d.ma) : "");
      if (link) dsAzota.push({ mon: n.mon || "Vật lý", nhom: n.id, tenNhom: n.ten, so: d.so, bo: d.bo || "", ten: d.ten || "", link: link, trang: !!trang });
    });
  });
  function dongAzota(d) {
    return '<li class="mau-hsg"><span class="ds__loai">Đề số ' + esc(d.so) + '</span><span class="ds__ten"><b>' + esc(d.ten) +
      '</b><span class="phu">' + esc(d.mon) + ' · Lớp 12 · 50 phút</span></span>' +
      '<a class="ds__mo"' + (d.trang ? "" : ' target="_blank" rel="noopener"') + ' href="' + esc(d.link) + '" aria-label="Làm đề số ' + esc(d.so + ", " + d.ten) + '">Làm bài ' + (d.trang ? "›" : "↗") + "</a></li>";
  }
  function nhomAzota(n) {
    const de = dsAzota.filter(function (d) { return d.nhom === n.id; });
    if (!de.length) return "";
    const le = de.filter(function (d) { return d.ten; }), theoBo = de.filter(function (d) { return !d.ten; });
    return '<div class="de-azota" id="' + esc(n.id) + '"><h3>' + esc(n.ten) + ' <span class="phu">(' + de.length + " đề)</span></h3>" +
      '<ul class="ds">' + le.map(dongAzota).join("") + duyNhat(theoBo, "bo").map(function (bo) {
        const cung = theoBo.filter(function (d) { return d.bo === bo; });
        return '<li class="mau-hsg ds__bo"><span class="ds__ten"><b>' + esc(bo) + '</b><span class="phu">' + esc(cung[0].mon) + ' · Lớp 12 · ' + cung.length + " đề · 50 phút mỗi đề</span></span>" +
          '<span class="ds__de">' + cung.map(function (d) {
            return '<a class="nut-de"' + (d.trang ? "" : ' target="_blank" rel="noopener"') + ' href="' + esc(d.link) + '" aria-label="' + esc(bo + ", đề " + d.so) + '">' + esc(d.so) + "</a>";
          }).join("") + "</span></li>";
      }).join("") + "</ul></div>";
  }
  function coAzota(mon) { return dsAzota.filter(function (d) { return d.mon === mon; }).length; }
  function deAzotaHTML(mon) {
    if (!coAzota(mon)) return "";
    const nhomMon = AZ.nhom.filter(function (n) { return (n.mon || "Vật lý") === mon; }), laLy = mon === "Vật lý";
    return '<p class="de-azota__gt">Đề có dấu <b>›</b> làm ngay trên trang này: ghi họ tên và lớp rồi bấm <b>Bắt đầu làm bài</b>. Nộp bài xong xem được điểm, đáp án và gợi ý từng bước. ' +
      (laLy ? "Đề có dấu <b>↗</b> mở trên Azota (không cần tài khoản). Ôn cách bấm máy: <a href=\"casio-580vnx.html\"><b>Bấm máy Casio fx-580VN X cho bài Vật lí ›</b></a></p>" : "</p>") +
      "<p><a class=\"nut\" style=\"margin-top:0\" href=\"luyen-muc-do.html" + (laLy ? "" : "?mon=tin") + "\">Luyện theo mức độ: nhận biết, thông hiểu, vận dụng ›</a></p>" +
      '<div class="muc-luc">' + nhomMon.map(function (n) {
        return '<button type="button" class="chip" data-cuon="' + esc(n.id) + '">' + esc(n.ten) + "</button>";
      }).join("") + "</div>" + nhomMon.map(nhomAzota).join("");
  }
  /* Đề kiểm tra định kì trên Azota (DE_DINH_KI trong noi-dung.js): mỗi kì kiểm tra của một lớp là một dòng, mỗi đề là một nút. */
  const dsDinhKi = [];
  (typeof DE_DINH_KI === "undefined" ? [] : DE_DINH_KI).forEach(function (k) {
    (k.de || []).forEach(function (d) {
      const trang = linkDeTrang(d.tep);
      const link = trang || (/^[a-z0-9]+$/i.test(String(d.ma || "")) ? linkAnToan((AZ.goc || "https://thptanthoi.azota.vn/de-thi/") + d.ma) : "");
      if (link) dsDinhKi.push({ ki: k, so: d.so, link: link, trang: !!trang });
    });
  });
  function dongKi(k) {
    const de = dsDinhKi.filter(function (d) { return d.ki === k; });
    return '<li class="' + mauMon(k.mon, k.lop) + ' ds__bo"><span class="ds__ten"><b>' + esc(k.ten + (k.nam ? " (" + k.nam + ")" : "")) + '</b><span class="phu">' + esc(k.mon) + " · Lớp " + esc(k.lop) + " · " + de.length + " đề" +
      (k.ghiChu ? " · " + esc(k.ghiChu) : "") + '</span></span><span class="ds__de">' + de.map(function (d) {
        return '<a class="nut-de"' + (d.trang ? "" : ' target="_blank" rel="noopener"') + ' href="' + esc(d.link) + '" aria-label="' + esc(k.ten + " " + k.mon + " " + k.lop + ", đề " + d.so) + '">Đề ' + esc(d.so) + "</a>";
      }).join("") + "</span></li>";
  }
  function dinhKiHTML(mon, lop) {
    const ki = duyNhat(dsDinhKi, "ki").filter(function (k) { return k.mon === mon && k.lop === lop; });
    if (!ki.length) return '<div class="trong">Đề kiểm tra định kì đang được biên soạn, sắp có.</div>';
    const coTrang = dsDinhKi.some(function (d) { return d.trang && ki.indexOf(d.ki) >= 0; });
    return '<p class="de-azota__gt">Đề ôn tập theo ma trận đề kiểm tra' + (coTrang ? ". Một số đề làm ngay trên trang này (nộp xong xem điểm, đáp án và gợi ý từng bước); các đề còn lại mở trên Azota: " : ", mở trên Azota. ") +
      'bấm <b>Bắt đầu thi</b>, ghi họ tên kèm lớp (ví dụ: Nguyễn Văn A - ' + esc(lop) + "A1) rồi làm bài; không cần tài khoản. " +
      'Nộp bài xong xem được điểm, đáp án và lời giải.</p><ul class="ds">' + ki.map(dongKi).join("") + "</ul>";
  }
  function trangThiThu(mon) {
    const goc = "#/" + (mon === "Vật lý" ? "vat-ly" : "tin-hoc") + "/12";
    document.title = "Thi thử tốt nghiệp THPT môn " + mon + " - " + THONG_TIN.tenTrang;
    const tai = dsDe.filter(function (d) { return d.mon === mon && d.lop === "12" && laThiThu(d) && !laDinhKi(d); });
    return '<a class="quay-lai" href="' + goc + '">‹ ' + esc(mon) + " 12</a>" +
      dauMuc("Thi thử tốt nghiệp THPT môn " + mon, "Mỗi đề 28 câu, 50 phút, theo cấu trúc đề thi tốt nghiệp THPT" + (mon === "Tin học" ? ", định hướng Tin học ứng dụng" : "") + ".") +
      deAzotaHTML(mon) + (tai.length ? khoi(mon === "Tin học" ? "Đề chính thức" : "Đề làm ngay trên trang", dsDeHTML(tai)) : "");
  }

  // Trang lớp: xếp đề theo số bài (Bài 1, 2, 3...). Bài có nhiều đề ("Bài N – Đề K. Tên") gom vào một dòng,
  // mỗi đề là một nút, để danh sách không dài quá.
  const R_DE_BAI = /^Bài\s+(\d+)\s*(?:[–-]\s*Đề\s+(\d+))?\s*[.:]\s*(.*)$/;
  function dongNhomDe(n) {
    const d0 = n.de[0].d;
    const cungTG = n.de.every(function (x) { return x.d.thoiGian === d0.thoiGian; });
    return '<li class="' + mauMon(d0.mon, d0.lop) + '"><span class="ds__loai">' + esc(d0.loai || "Luyện tập") + "</span>" +
      '<span class="ds__ten"><b>Bài ' + n.so + ". " + esc(n.ten) + '</b><span class="phu">' + esc(d0.mon) + " · " + esc(tenLop(d0)) +
      " · " + n.de.length + " đề" + (cungTG && d0.thoiGian ? " · " + esc(d0.thoiGian) + " phút mỗi đề" : "") + "</span></span>" +
      '<span class="ds__de">' + n.de.map(function (x, i) {
        const ten = "Đề " + (x.soDe || i + 1), cao = diemCaoNhat(x.d.slug);
        const diem = cao !== null ? soDiem(Number(cao) || 0) : "";
        return '<a class="nut-de" href="#/lam-bai/' + esc(x.d.slug) + '" aria-label="Bài ' + n.so + ", " + ten +
          (diem ? ", điểm cao nhất của em " + diem : "") + '">' + ten + (diem ? "<small>" + diem + " đ</small>" : "") + "</a>";
      }).join("") + "</span></li>";
  }
  function dsDeTheoBai(ds, rong) {
    const nhom = {}, so = [], khac = [];
    ds.forEach(function (d) {
      const m = String(d.ten).match(R_DE_BAI);
      if (!m) { khac.push(d); return; }
      const k = Number(m[1]);
      if (!nhom[k]) { nhom[k] = { so: k, ten: m[3], de: [] }; so.push(k); }
      nhom[k].de.push({ d: d, soDe: m[2] ? Number(m[2]) : 0 });
    });
    if (!so.length) return dsDeHTML(ds, rong);
    so.sort(function (a, b) { return a - b; });
    return '<ul class="ds">' + so.map(function (k) {
      const n = nhom[k];
      n.de.sort(function (a, b) { return a.soDe - b.soDe || a.d.thuTu - b.d.thuTu; });
      return n.de.length > 1 ? dongNhomDe(n) : dongDe(n.de[0].d);
    }).join("") + khac.map(dongDe).join("") + "</ul>";
  }
  function khoi(tieuDe, noiDung, link, chuLink, id) {
    return '<section class="khoi"' + (id ? ' id="' + id + '"' : "") + '><div class="khoi__dau"><h2>' + esc(tieuDe) + "</h2>" +
      (link ? '<a href="' + esc(link) + '"' + (/^https?:/.test(link) ? ' target="_blank" rel="noopener"' : "") + ">" + chuLink + "</a>" : "") +
      "</div>" + noiDung + "</section>";
  }
  function dauMuc(tieuDe, moTa) {
    return '<div class="dau-muc"><h1>' + esc(tieuDe) + "</h1>" + (moTa ? "<p>" + esc(moTa) + "</p>" : "") + "</div>";
  }
  function hangLoc(ten, khoa, luaChon) {
    const nut = [["", "Tất cả"]].concat(luaChon.map(function (x) { return [x, khoa === "lop" ? "Lớp " + x : x]; }));
    return '<div class="loc__hang"><span class="loc__ten">' + ten + "</span>" + nut.map(function (n) {
      return '<button type="button" class="chip" data-loc="' + khoa + '" data-giatri="' + esc(n[0]) + '" aria-pressed="' + (boLoc[khoa] === n[0]) + '">' + esc(n[1]) + "</button>";
    }).join("") + "</div>";
  }
  function duyNhat(ds, khoa) {
    return ds.map(function (x) { return x[khoa]; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
  }

  /* ----- Các trang ----- */
  let boLoc = { lop: "", loai: "", mon: "" };

  /* Trang chủ: gom mọi đề kiểm tra định kì (DE_DINH_KI) một chỗ để học sinh vào là thấy đề của lớp mình. */
  function kiemTraHocKiHTML() {
    const ki = duyNhat(dsDinhKi, "ki");
    if (!ki.length) return "";
    return khoi("Kiểm tra học kì", '<p class="de-azota__gt">Chọn đúng lớp của em rồi bấm số đề. Ghi họ tên và lớp (ví dụ: Nguyễn Văn A - 10A1) trước khi làm. ' +
      "Đề làm trên trang này nộp xong xem được điểm, đáp án, lời giải và điểm tự gửi về cho thầy; đề mở trên Azota thì nộp trên Azota.</p>" +
      '<ul class="ds">' + ki.map(dongKi).join("") + "</ul>", "", "", "kiem-tra-hoc-ki");
  }
  function trangChu() {
    document.title = THONG_TIN.tenTrang;
    return '<section class="mo-dau"><div><h1>Học <em>Vật lý</em>, <b>Tin học</b> và chinh phục đề HSG</h1>' +
      "<p>" + esc(THONG_TIN.khauHieu) + "</p>" +
      '<p class="mo-dau__gv">' + esc(THONG_TIN.giaoVien) + " · " + esc(THONG_TIN.truong) + "</p>" +
      '<div class="hang-nut mo-dau__nut"><a class="nut" href="#/vat-ly/12">Thi thử tốt nghiệp THPT ›</a><a class="nut nut--phu" href="#/hsg">Ôn thi học sinh giỏi ›</a></div>' +
      "</div>" + hinhSong() + "</section>" +
      kiemTraHocKiHTML() +
      '<section class="ba-cua" aria-label="Các môn học">' +
      cua("mau-ly", "Vật lý", "#/vat-ly", "Trắc nghiệm online có chấm điểm, tài liệu bài giảng, video và thi thử tốt nghiệp THPT.") +
      cua("mau-tin", "Tin học", "#/tin-hoc", "Lập trình Python, cơ sở dữ liệu, tin học ứng dụng; trắc nghiệm online và thi thử.") +
      cua("mau-cn", "Công nghệ", "#/cong-nghe", "Định hướng công nghiệp: thiết kế, cơ khí, điện – điện tử; bài giảng, mô phỏng và thi thử.") +
      '<article class="cua mau-hsg"><h2><a href="#/hsg">Ôn thi HSG</a></h2><p>Video chuyên đề, tài liệu và đề thi học sinh giỏi cấp THCS và THPT.</p>' +
      '<div class="cua__lop"><a href="#/hsg/thcs">HSG THCS</a><a href="#/hsg/thpt">HSG THPT</a></div></article></section>' +
      khoi("Học song ngữ Việt – Anh", '<div class="song-ngu-gt"><p>Đọc bài Vật lý, Tin học bằng tiếng Việt, tiếng Anh hoặc song ngữ. Tra ' + TV.length +
        " thuật ngữ Lý – Tin, bấm loa nghe phát âm và tự kiểm tra từ vựng.</p>" +
        '<a class="nut" href="#/song-ngu">Vào học song ngữ ›</a></div>') +
      khoi("Công cụ học tập", '<div class="lien-ket">' + [
        ["#/giao-vien", "Dạy bằng tiếng Anh (giáo viên)", "Lộ trình tự học miễn phí để dạy Lý – Tin song ngữ: nghe, nói, chép chính tả, kịch bản tiết dạy"],
        ["#/thi-nghiem", "Mô phỏng – Thí nghiệm ảo Vật lý", MO_PHONG_TU.length + " mô phỏng song ngữ tự viết" + (dsPhet.length ? " và " + dsPhet.length + " mô phỏng PhET tiếng Việt" : "") + ", tự làm thí nghiệm ngay trên trang"],
        ["#/python", "Chạy Python trực tuyến", "Viết và chạy chương trình Python không cần cài đặt"],
        ["#/ket-qua", "Kết quả của em", "Xem lại điểm các bài đã làm và theo dõi tiến bộ"],
        ["#/xem-diem", "Xem điểm cả lớp (giáo viên)", "Đọc tệp điểm tải từ trang tính: tổng hợp theo lớp, theo đề, em nào dưới 5"],
        ["#/tro-choi", "Leo tháp kiến thức", "Trò chơi trả lời nhanh 15 câu hỏi"]
      ].map(function (x) {
        return '<a class="lien-ket__muc" href="' + x[0] + '"><b>' + esc(x[1]) + ' ›</b><span class="phu">' + esc(x[2]) + "</span></a>";
      }).join("") + "</div>") +
      khoi("Thi thử tốt nghiệp THPT", '<div class="thi-thu-mon">' + (coAzota("Vật lý") ? '<a class="nut" href="#/vat-ly/thi-thu">' + coAzota("Vật lý") + " đề thi thử Vật lý ›</a>" : "") + (coAzota("Tin học") ? '<a class="nut" href="#/tin-hoc/thi-thu">' + coAzota("Tin học") + " đề thi thử Tin học ›</a>" : "") + '<a class="nut nut--phu" href="#/vat-ly/12">Vật lý 12 ›</a><a class="nut nut--phu" href="#/tin-hoc/12">Tin học 12 ›</a></div>' +
        dsDeHTML(dsDe.filter(function (x) { return laThiThu(x) && !laDinhKi(x); }).slice(0, 5), "Đề thi thử đang được biên soạn, sắp có."), "", "", "thi-thu") +
      khoi("Video mới đăng", luoiVideo(dsVideo.slice(0, 4)), "#/video", "Xem tất cả") +
      (dsDe.some(function (d) { return !laThiThu(d) && !laDinhKi(d); }) ? khoi("Trắc nghiệm luyện tập mới", dsDeHTML(dsDe.filter(function (d) { return !laThiThu(d) && !laDinhKi(d); }).slice(0, 5))) : "") +
      (dsTaiLieu.length ? khoi("Tài liệu mới", dsTL(dsTaiLieu.slice(0, 6))) : "") +
      lienKetHTML();
  }
  function lienKetHTML() {
    const ds = LK.filter(function (x) { return linkAnToan(x.link); });
    if (!ds.length) return "";
    return khoi("Liên kết hữu ích", '<div class="lien-ket">' + ds.map(function (x) {
      return '<a class="lien-ket__muc" target="_blank" rel="noopener" href="' + esc(linkAnToan(x.link)) + '"><b>' + esc(x.ten) + " ↗</b>" +
        (x.moTa ? '<span class="phu">' + esc(x.moTa) + "</span>" : "") + "</a>";
    }).join("") + "</div>");
  }
  function cua(mau, ten, link, moTa) {
    return '<article class="cua ' + mau + '"><h2><a href="' + link + '">' + ten + "</a></h2><p>" + moTa + '</p><div class="cua__lop">' +
      ["10", "11", "12"].map(function (l) { return '<a href="' + link + "/" + l + '">Lớp ' + l + "</a>"; }).join("") + "</div></article>";
  }
  function hinhSong() {
    return '<svg viewBox="0 0 440 200" role="img" aria-label="Sóng hình sin chuyển dần thành các bit 0 và 1">' +
      '<defs><pattern id="o" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#e3dccd"/></pattern></defs>' +
      '<rect width="440" height="200" rx="10" fill="#fff"/><rect width="440" height="200" rx="10" fill="url(#o)"/>' +
      '<path d="M0 100 Q30 20 60 100 T120 100 T180 100 T240 100" fill="none" stroke="#c8441b" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M240 100H262V50H302V150H342V50H382V150H440" fill="none" stroke="#0b7a75" stroke-width="4" stroke-linejoin="round"/>' +
      '<g font-family="Consolas,monospace" font-size="20" font-weight="700" fill="#0b7a75" text-anchor="middle"><text x="282" y="40">1</text><text x="322" y="175">0</text><text x="362" y="40">1</text><text x="410" y="175">0</text></g>' +
      "</svg>";
  }
  function trangMon(mon, phu) {
    if (mon === "Vật lý" && phu === "mo-phong") return trangThiNghiem("");
    if (mon === "Vật lý" && phu === "thi-nghiem-that") return trangTNThat("");
    if (phu === "thi-thu" && coAzota(mon)) return trangThiThu(mon);
    if (phu) return ["10", "11", "12"].indexOf(phu) >= 0 ? trangLop(mon, phu) : khongThay();
    document.title = mon + " - " + THONG_TIN.tenTrang;
    return dauMuc(mon, "Chọn khối lớp để vào học.") + '<div class="thu-muc thu-muc--ba">' + ["10", "11", "12"].map(function (l) {
      const hop = function (x) { return x.mon === mon && x.lop === l; };
      return '<a class="thu-muc__the ' + mauMon(mon, l) + '" href="#/' + duongMon(mon) + "/" + l + '"><span class="thu-muc__cap">Lớp ' + l + "</span>" +
        "<h2>" + esc(mon + " " + l) + "</h2><p>" + (l === "12" ? "Trắc nghiệm online, tài liệu, video và thi thử tốt nghiệp THPT." : "Trắc nghiệm online, tài liệu bài giảng và video.") + "</p>" +
        '<span class="phu">' + dsDe.filter(hop).length + " đề · " + dsTaiLieu.filter(hop).length + " tài liệu · " + dsVideo.filter(hop).length + " video</span>" +
        '<span class="thu-muc__vao">Vào lớp ' + l + " ›</span></a>";
    }).join("") + "</div>" + (mon === "Vật lý" ? '<div style="height:24px"></div><div class="thu-muc">' +
      '<a class="thu-muc__the mau-ly" href="#/thi-nghiem"><span class="thu-muc__cap">Thí nghiệm ảo</span><h2>Mô phỏng Vật lý</h2><p>' + MO_PHONG_TU.length + ' mô phỏng song ngữ tự viết theo từng bài lớp 10, 11, 12, tự làm thí nghiệm ngay trên trang.</p><span class="thu-muc__vao">Vào Mô phỏng ›</span></a>' +
      '<a class="thu-muc__the mau-ly" href="#/thi-nghiem-thuc-te"><span class="thu-muc__cap">Video</span><h2>Thí nghiệm thật</h2><p>Video thí nghiệm thật theo từng bài, chọn từ các kênh uy tín.</p><span class="thu-muc__vao">Xem thí nghiệm thật ›</span></a></div>' : "");
  }
  // Trang lớp: mục "Bài giảng" — mỗi bài một dòng: ▶ Vào dạy (bài giảng trình chiếu song ngữ), Tóm tắt, Trò chơi, Đề 1/2.
  // Lấy từ TAI_LIEU loai "Bài giảng song ngữ" / "Lý thuyết" ("Bài N. Tên ...") và đề "Bài N – Đề K. Tên" cùng số bài.
  function mucBaiGiang(mon, lop, tlLop, de, baiLop) {
    const bai = {};
    function lay(k) { return bai[k] || (bai[k] = { so: k, ten: "", day: "", tomTat: "", de: [] }); }
    tlLop.forEach(function (t) {
      const m = String(t.ten).match(/^Bài\s+(\d+)\.\s*(.*)$/), link = linkAnToan(t.link);
      if (!m || !link) return;
      const b = lay(Number(m[1]));
      if (t.loai === "Bài giảng song ngữ" && /-moi\.html$/.test(link)) { b.moi = link; } /* bài soạn lại theo khung 6 bước, hiện cạnh bài cũ */
      else if (t.loai === "Bài giảng song ngữ") { b.day = link; b.ten = m[2].replace(/\s*[–-]\s*Bài giảng song ngữ.*$/, ""); }
      else if (t.loai === "Lý thuyết") { b.tomTat = b.tomTat || link; if (!b.ten) b.ten = m[2].replace(/\s*[–-]\s*Tóm tắt.*$/, ""); }
    });
    de.forEach(function (d) {
      const m = String(d.ten).match(R_DE_BAI);
      if (!m || !d.tep) return;
      const b = lay(Number(m[1]));
      b.de.push({ d: d, soDe: m[2] ? Number(m[2]) : 0 });
      if (!b.ten) b.ten = m[3];
    });
    if (mon === "Vật lý") (baiLop || []).forEach(function (x) { /* Vật lí: trang bài học bai/*.json làm nút Tóm tắt cho bài đã có */
      const so = Number(x.soBai), b = bai[so];
      if (b && x.tep && x.slug && !b.tomTat) b.tomTat = "#/bai/" + x.slug;
    });
    const so = Object.keys(bai).map(Number).sort(function (x, y) { return x - y; });
    if (!so.some(function (k) { return bai[k].day; })) return "";
    return '<p class="bg-gt">Bấm <b>▶ Vào dạy</b> để mở ngay bài giảng trình chiếu song ngữ (có câu hỏi nhanh, trò chơi chia đội trong bài). ' +
      'Nút <b>✨ Bài giảng mới</b> mở bài soạn lại theo khung 6 bước (khởi động, khám phá, phân tích, kiến thức, AI, luyện tập); bài ▶ Vào dạy là bản cũ, vẫn giữ để thầy cô chọn. ' +
      'Bên cạnh mỗi bài: ' + (mon === "Vật lý" ? '<b>📘 KHBD</b> (kế hoạch bài dạy song ngữ cho giáo viên), ' : "") + '<b>Tóm tắt</b>, <b>Trò chơi</b> Leo tháp kiến thức và các <b>Đề</b> trắc nghiệm cho học sinh.</p>' +
      '<ul class="ds ds--bg">' + so.map(function (k) {
        const b = bai[k];
        b.de.sort(function (x, y) { return x.soDe - y.soDe; });
        return '<li class="' + mauMon(mon, lop) + '"><span class="ds__loai">Bài ' + k + '</span><span class="ds__ten"><b>' + esc(b.ten) + "</b></span>" +
          '<span class="ds__de">' +
          (b.day ? '<a class="nut-de nut-day" href="' + esc(b.day) + '">▶ Vào dạy</a>' : '<span class="nut-de nut-de--tat">Chưa có bài giảng</span>') +
          (mon === "Vật lý" && /(^|\/)bai-giang\/vl1[0-2]-bai\d\d\.html$/.test(b.day) ? '<a class="nut-de" href="' + esc("bai-giang/ke-hoach.html?b=" + b.day.match(/(vl1[0-2]-bai\d\d)\.html$/)[1]) + '" title="Kế hoạch bài dạy song ngữ (in được, tải Word)">📘 KHBD</a>' : "") +
          (b.moi ? '<a class="nut-de nut-day" href="' + esc(b.moi) + '" title="' + (mon === "Vật lý" ? 'Bài giảng soạn lại theo khung 6 bước của Góc Lý Tin: thí nghiệm thật, mô phỏng, xử lí số liệu, AI' : 'Bài giảng soạn lại theo khung 6 bước của Góc Lý Tin: tình huống thực tế, chạy mã trên trang tự học, kiểm thử, AI') + '">✨ Bài giảng mới</a>' +
            (/((?:vl|tin)1[0-2]-bai\d\d-moi)\.html$/.test(b.moi) ? '<a class="nut-de" href="' + esc("bai-giang/ke-hoach.html?b=" + b.moi.match(/((?:vl|tin)1[0-2]-bai\d\d-moi)\.html$/)[1]) + '" title="Kế hoạch bài dạy của bài mới">📘 KHBD mới</a>' : "") : "") +
          (b.tomTat ? '<a class="nut-de" href="' + esc(b.tomTat) + '">Tóm tắt</a>' : "") +
          (b.de.length ? '<a class="nut-de" href="#/tro-choi/' + esc(b.de[0].d.slug) + '">Trò chơi</a>' : "") +
          b.de.map(function (x, i) { return '<a class="nut-de" href="#/lam-bai/' + esc(x.d.slug) + '">Đề ' + (x.soDe || i + 1) + "</a>"; }).join("") +
          "</span></li>";
      }).join("") + "</ul>";
  }
  // Vật lí 10: chuyên đề học tập (3 chuyên đề, 10 bài) – bài giảng khung Góc Lý Tin + KHBD, soạn từ KHBD tổ, đối chiếu sách chuyên đề.
  const CHUYEN_DE_10 = [
    { so: 1, ten: "Chuyên đề 1. Vật lí trong một số ngành nghề", bai: [
      [1, "Sơ lược về sự phát triển của vật lí học", "vl10-cd01-moi"],
      [2, "Giới thiệu các lĩnh vực nghiên cứu trong vật lí học", "vl10-cd02-moi"],
      [3, "Giới thiệu các ứng dụng của vật lí trong một số ngành nghề", "vl10-cd03-moi"]
    ] },
    { so: 2, ten: "Chuyên đề 2. Trái Đất và bầu trời", bai: [
      [4, "Xác định phương hướng", "vl10-cd04-moi"],
      [5, "Đặc điểm chuyển động nhìn thấy của một số thiên thể trên nền trời sao", "vl10-cd05-moi"],
      [6, "Nhật thực, nguyệt thực, thuỷ triều", "vl10-cd06-moi"]
    ] },
    { so: 3, ten: "Chuyên đề 3. Vật lí với giáo dục về bảo vệ môi trường", bai: [
      [7, "Sự cần thiết phải bảo vệ môi trường", "vl10-cd07-moi"],
      [8, "Tác động của việc sử dụng năng lượng hiện nay đối với môi trường, kinh tế và khí hậu Việt Nam", "vl10-cd08-moi"],
      [9, "Sơ lược về các chất gây ô nhiễm môi trường", "vl10-cd09-moi"],
      [10, "Năng lượng tái tạo và một số công nghệ thu năng lượng tái tạo", "vl10-cd10-moi"]
    ] }
  ];
  function mucChuyenDe() {
    if (!CHUYEN_DE_10.some(function (c) { return c.bai.length; })) return "";
    return '<p class="bg-gt">Ba chuyên đề học tập Vật lí 10 (35 tiết). Bấm <b>▶ Vào dạy</b> để trình chiếu bài song ngữ, <b>📘 KHBD</b> để xem, in hoặc tải kế hoạch bài dạy.</p>' +
      CHUYEN_DE_10.map(function (c) {
        return '<h3 class="cd-ten">' + esc(c.ten) + "</h3>" + (c.bai.length ? '<ul class="ds ds--bg">' + c.bai.map(function (b) {
          return '<li class="' + mauMon("Vật lý", "10") + '"><span class="ds__loai">Bài ' + b[0] + '</span><span class="ds__ten"><b>' + esc(b[1]) + "</b></span>" +
            '<span class="ds__de"><a class="nut-de nut-day" href="bai-giang/' + b[2] + '.html">▶ Vào dạy</a>' +
            '<a class="nut-de" href="bai-giang/ke-hoach.html?b=' + b[2] + '" title="Kế hoạch bài dạy (in được, tải Word)">📘 KHBD</a></span></li>';
        }).join("") + "</ul>" : '<div class="trong">Đang soạn, sắp có.</div>');
      }).join("");
  }
  function trangLop(mon, lop) {
    document.title = mon + " " + lop + " - " + THONG_TIN.tenTrang;
    const hop = function (x) { return x.mon === mon && x.lop === lop; };
    const de = dsDe.filter(hop);
    const muc = [];
    const baiLop = dsBai.filter(hop);
    let tlLop = dsTaiLieu.filter(hop);
    const baiGiang = mucBaiGiang(mon, lop, tlLop, de.filter(function (d) { return !laThiThu(d) && !laDinhKi(d); }), baiLop);
    if (baiGiang) {
      muc.push(["bai-giang", "Bài giảng", baiGiang]);
      tlLop = tlLop.filter(function (t) { return t.loai !== "Bài giảng song ngữ"; });
    }
    if (mon === "Vật lý" && lop === "10") { const cd = mucChuyenDe(); if (cd) muc.push(["chuyen-de", "Chuyên đề học tập", cd]); }
    if (lop === "12") muc.push(["thi-thu", "Thi thử tốt nghiệp THPT", dsDeHTML(de.filter(function (x) { return laThiThu(x) && !laDinhKi(x); }), "Đề thi thử đang được biên soạn, sắp có.") + deAzotaHTML(mon)]);
    muc.push(["kiem-tra-dinh-ki", "Kiểm tra định kì", dinhKiHTML(mon, lop)]);
    muc.push(["trac-nghiem", "Trắc nghiệm luyện tập", dsDeTheoBai(de.filter(function (d) { return !laThiThu(d) && !laDinhKi(d); }), "Đề luyện tập đang được biên soạn, sắp có.")]);
    muc.push(["tai-lieu", "Tài liệu bài giảng", baiLop.length || tlLop.length
      ? (baiLop.length ? '<ul class="ds">' + baiLop.map(dongBai).join("") + "</ul>" : "") + (tlLop.length ? (baiLop.length ? '<div style="height:12px"></div>' : "") + dsTL(tlLop) : "")
      : '<div class="trong">Tài liệu bài giảng đang được cập nhật.</div>']);
    const vdLop = dsVideo.filter(hop);
    if (vdLop.length || !baiGiang) muc.push(["video", "Video bài giảng", luoiVideo(vdLop, "Video bài giảng sắp có.")]);
    const tnLop = mon === "Vật lý" ? dsThiNghiem.filter(function (t) { return t.lop === lop; }) : [];
    if (tnLop.length) muc.push(["thi-nghiem", "Mô phỏng – Thí nghiệm ảo", luoiMoPhong(lop, tnLop)]);
    if (mon === "Tin học") muc.push(["python", "Chạy Python trực tuyến", '<div class="song-ngu-gt"><p>Viết và chạy thử chương trình Python ngay trên trang, không cần cài đặt; có sẵn chương trình mẫu.</p><a class="nut" href="#/python">Mở trình chạy Python ›</a></div>']);
    return '<a class="quay-lai" href="#/' + duongMon(mon) + '">‹ ' + esc(mon) + "</a>" +
      dauMuc(mon + " " + lop, baiGiang ? "Mở bài giảng để dạy ngay; bên cạnh mỗi bài có tóm tắt, trò chơi và đề trắc nghiệm cho học sinh." : lop === "12" ? "Luyện trắc nghiệm, đọc bài giảng, xem video và thi thử tốt nghiệp THPT ngay trên trang." : "Luyện trắc nghiệm, đọc bài giảng và xem video ngay trên trang.") +
      '<nav class="muc-luc" aria-label="Các phần của lớp">' + muc.map(function (m) {
        return '<button type="button" class="chip" data-cuon="' + m[0] + '">' + esc(m[1]) + "</button>";
      }).join("") +
      ["10", "11", "12"].filter(function (l) { return l !== lop; }).map(function (l) {
        return '<a class="muc-luc__lop" href="#/' + duongMon(mon) + "/" + l + '">' + esc(mon) + " " + l + " ›</a>";
      }).join("") + "</nav>" +
      muc.map(function (m) { return khoi(m[1], m[2], "", "", m[0]); }).join("");
  }
  function docTaiLieu(slug) {
    const t = dsTaiLieu.find(function (x) { return x.slug === slug; });
    const id = t && driveId(t.link);
    if (!id) return khongThay();
    document.title = t.ten + " - " + THONG_TIN.tenTrang;
    const veLai = t.lop === "HSG" ? "#/hsg/" + capCua(t).toLowerCase() : "#/" + duongMon(t.mon) + "/" + t.lop;
    return '<a class="quay-lai" href="' + veLai + '">‹ Quay lại</a>' + dauMuc(t.ten, t.mon + " · " + tenLop(t)) +
      '<div class="khung-doc"><iframe src="https://drive.google.com/file/d/' + id + '/preview" title="' + esc(t.ten) + '" allow="autoplay"></iframe></div>' +
      '<a class="nut" target="_blank" rel="noopener" href="' + esc(linkAnToan(t.link)) + '">Mở trong Google Drive ↗</a>';
  }

  /* ----- Làm bài trắc nghiệm online ----- */
  let baiThi = null;
  function docLuu(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function ghiLuu(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  function khoaLuu(slug) { return "bai-thi:" + slug; }
  function dungDongHo() { if (baiThi && baiThi.dongHo) { clearInterval(baiThi.dongHo); baiThi.dongHo = 0; } }
  function hop() { return document.getElementById("bai-thi"); }
  function soPhut(d, de) { return Number(d.thoiGian) || de.thoiGian || 0; }
  function veLaiDe(d) { return d.lop === "HSG" ? "#/hsg/" + capCua(d).toLowerCase() : "#/" + duongMon(d.mon) + "/" + d.lop; }
  // Vẽ công thức (KaTeX) và tô màu mã (Prism). KaTeX bỏ qua <pre>, <code> nên dấu $ trong mã giữ nguyên.
  // Số thập phân dấu phẩy (3,14) không bị KaTeX chèn dấu cách; chữ tiếng Việt trong công thức hiện thẳng, liền.
  const toanVN = function (m) { m = String(m).normalize ? String(m).normalize("NFC") : String(m); return m.replace(/\\text\{([^{}]*)\}/g, function (t, a) { return a.indexOf("\u00B7") < 0 ? t : a.split("\u00B7").map(function (p) { return p ? "\\text{" + p + "}" : ""; }).join("\\cdot "); }).replace(/\\mspace\{([^}]*)\}/g, "\\mkern$1").replace(/\\cdotp(?![A-Za-z])/g, "\\cdot ").replace(/\\,(\s*)\^/g, "\\,{}^").replace(/(\\text\{ \}|([0-9}\)])\\ )((?:cm|mm|km|kg|ms|kJ|MJ|kN|kPa|MPa|Pa|kW|kV|mA|atm|mol|mT|Wb|kHz|MHz|Hz|MeV|eV|m|g|s|J|N|K|W|V|A|T|L|l)(?:\/(?:cm|mm|km|kg|ms|kJ|MJ|kN|kPa|MPa|Pa|kW|kV|mA|atm|mol|mT|Wb|kHz|MHz|Hz|MeV|eV|m|g|s|J|N|K|W|V|A|T|L|l))?)(?![A-Za-z\u00C0-\u1EF9])/g, function (t, a, b, u) { return (b || "") + "\\,\\mathrm{" + u + "}"; }).replace(/(\d),(?=\{?\d)/g, "$1{,}").replace(/[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u017F\u01A0\u01A1\u01AF\u01B0\u1E00-\u1EFF]*[\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u017F\u01A0\u01A1\u01AF\u01B0\u1E00-\u1EFF][A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u017F\u01A0\u01A1\u01AF\u01B0\u1E00-\u1EFF]*(?:\s+[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u017F\u01A0\u01A1\u01AF\u01B0\u1E00-\u1EFF]*[\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u017F\u01A0\u01A1\u01AF\u01B0\u1E00-\u1EFF][A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u017F\u01A0\u01A1\u01AF\u01B0\u1E00-\u1EFF]*)*/g, function (t) { return "\\text{" + t + "}"; }); };
  function toan(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"],
        preProcess: toanVN,
        throwOnError: false
      });
    } else {
      window.addEventListener("load", function () { if (window.renderMathInElement) toan(el); }, { once: true });
    }
    if (window.Prism && window.Prism.highlightAllUnder) window.Prism.highlightAllUnder(el);
  }
  function soDiem(x) { return String(Math.round(x * 100) / 100).replace(".", ","); }
  function dongHoChu(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }
  function ghiBai() {
    const b = baiThi;
    ghiLuu(khoaLuu(b.d.slug), { traLoi: b.traLoi, hetLuc: b.hetLuc, batDauLuc: b.batDauLuc, ten: b.ten, lop: b.lop, thuTu: b.thuTu || null });
  }
  // Trộn đề: mặc định bật; tắt bằng tron: false trong noi-dung.js hoặc dòng "Trộn: không" trong tệp đề.
  function coTron(b) { return b.d.tron !== false && b.de.tron !== false && !!TN.taoThuTu; }
  function hoanVi(ds, n) {
    if (Array.isArray(ds) && ds.length === n) return ds;
    const a = [];
    for (let i = 0; i < n; i++) a.push(i);
    return a;
  }
  function cauTheoThuTu(p, pi) {
    const tt = baiThi.thuTu;
    return hoanVi(tt && tt.cau ? tt.cau[pi] : null, p.cau.length);
  }
  function lcTheoThuTu(c, k) {
    const tt = baiThi.thuTu;
    return hoanVi(tt && tt.lc ? tt.lc[k] : null, c.luaChon.length);
  }

  // tep có thể là một tệp hoặc danh sách tệp (ví dụ phần chung + phần riêng), được ghép thành một đề.
  function taiDe(d) {
    const dsTep = Array.isArray(d.tep) ? d.tep : [d.tep];
    return Promise.all(dsTep.map(function (t) {
      return fetch(t + (t.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now())
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); });
    })).then(function (cac) { return cac.join("\n\n"); });
  }

  /* ----- Hỏi – Đáp ----- */
  function trangHoiDap() {
    document.title = "Hỏi – Đáp - " + THONG_TIN.tenTrang;
    const coLink = !!linkNhanDiem();
    return dauMuc("Hỏi – Đáp", "Em có thắc mắc về bài học, bài tập hay đề thi? Gửi câu hỏi cho thầy, câu trả lời sẽ được đăng ở đây.") +
      (coLink ? '<form class="the-bat-dau hoi-form" id="form-hoi" autocomplete="off">' +
        '<div class="hai-o"><label>Họ và tên<input id="hoi-ten" maxlength="80" required></label><label>Lớp<input id="hoi-lop" maxlength="20" required></label></div>' +
        '<label class="hoi-mon">Môn<select id="hoi-mon"><option>Vật lý</option><option>Tin học</option><option>Ôn thi HSG</option><option>Khác</option></select></label>' +
        '<label class="hoi-cau">Câu hỏi của em<textarea id="hoi-noi-dung" rows="4" maxlength="1500" required placeholder="Ghi rõ bài nào, câu nào và em vướng ở đâu…"></textarea></label>' +
        '<label class="bay" aria-hidden="true">Để trống ô này<input id="hoi-web" tabindex="-1" autocomplete="off"></label>' +
        '<p class="phu">Trên trang chỉ hiện lớp của người hỏi, không hiện họ tên.</p>' +
        '<p id="hoi-bao" class="gui-diem" role="status"></p><button type="submit" class="nut">Gửi câu hỏi</button></form>' : "") +
      khoi("Câu hỏi đã được trả lời", '<div id="ds-hoi-dap"><p class="phu">' + (coLink ? "Đang tải…" : "Chưa có câu hỏi nào.") + "</p></div>");
  }
  function napHoiDap() {
    const o = document.getElementById("ds-hoi-dap"), url = linkNhanDiem();
    if (!o || !url) return;
    fetch(url + "?loai=hoidap&t=" + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (kq) {
        const ds = (kq && kq.ds) || [];
        if (!document.body.contains(o)) return;
        o.innerHTML = ds.length ? ds.map(function (x) {
          return '<article class="hoi-dap"><div class="phu">' + esc(x.ngay) + (x.lop ? " · Học sinh lớp " + esc(x.lop) : "") + (x.mon ? " · " + esc(x.mon) : "") + "</div>" +
            '<p class="hoi-dap__hoi"><b>Hỏi:</b> ' + TN.dinhDang(x.cauHoi) + '</p><div class="hoi-dap__tra"><b>Thầy trả lời:</b> ' + TN.dinhDang(x.traLoi) + "</div></article>";
        }).join("") : '<div class="trong">Chưa có câu hỏi nào được trả lời. Em hãy là người đầu tiên đặt câu hỏi!</div>';
        toan(o);
      })
      .catch(function () { if (document.body.contains(o)) o.innerHTML = '<div class="trong">Chưa tải được danh sách câu hỏi. Em thử tải lại trang sau.</div>'; });
  }
  function guiCauHoi(e) {
    e.preventDefault();
    const url = linkNhanDiem(), bao = document.getElementById("hoi-bao");
    const gt = function (id) { return document.getElementById(id).value.trim(); };
    const goi = { loai: "hoi", ten: gt("hoi-ten"), lop: gt("hoi-lop"), mon: gt("hoi-mon"), cauHoi: gt("hoi-noi-dung"), web: gt("hoi-web") };
    if (!goi.ten || !goi.lop || goi.cauHoi.length < 10) { bao.className = "gui-diem gui-diem--loi"; bao.textContent = "Em hãy ghi họ tên, lớp và câu hỏi (ít nhất 10 kí tự)."; return; }
    const nut = e.target.querySelector("button[type=submit]");
    nut.disabled = true;
    bao.className = "gui-diem"; bao.textContent = "Đang gửi…";
    fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(goi) })
      .then(function () {
        bao.className = "gui-diem gui-diem--xong";
        bao.textContent = "Đã gửi câu hỏi. Thầy sẽ trả lời sớm, em quay lại trang này để xem nhé!";
        document.getElementById("hoi-noi-dung").value = "";
      })
      .catch(function () { bao.className = "gui-diem gui-diem--loi"; bao.textContent = "Chưa gửi được (mạng có vấn đề). Em thử lại nhé."; })
      .then(function () { nut.disabled = false; });
  }

  /* ----- Bộ đếm lượt truy cập ----- */
  function demLuotTruyCap() {
    const url = linkNhanDiem();
    if (!url) return;
    let daDem = false;
    try { daDem = sessionStorage.getItem("da-dem-luot") === "1"; } catch (e) { /* bỏ qua */ }
    fetch(url + "?loai=luot&tang=" + (daDem ? "0" : "1") + "&t=" + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (kq) {
        if (!kq || typeof kq.tong !== "number") return;
        try { sessionStorage.setItem("da-dem-luot", "1"); } catch (e) { /* bỏ qua */ }
        const o = document.createElement("span");
        o.className = "chan-trang__luot";
        o.textContent = "Lượt truy cập: " + kq.tong.toLocaleString("vi-VN");
        document.querySelector(".chan-trang__hang").appendChild(o);
      })
      .catch(function () { /* không hiện bộ đếm nếu lỗi */ });
  }

  /* ----- Trò chơi Leo tháp kiến thức ----- */
  const BAC = 15, MOC = [5, 10];
  let troChoi = null;
  function deChoiDuoc() { return dsDe.filter(function (d) { return d.tep; }); }
  function trangTroChoi(phu) {
    if (phu) {
      const d = deChoiDuoc().find(function (x) { return x.slug === phu; });
      if (!d) return khongThay();
      document.title = "Leo tháp kiến thức - " + d.ten;
      return '<div id="tro-choi" data-slug="' + esc(phu) + '"><p class="phu">Đang chuẩn bị câu hỏi…</p></div>';
    }
    document.title = "Leo tháp kiến thức - " + THONG_TIN.tenTrang;
    const ds = deChoiDuoc();
    return dauMuc("Leo tháp kiến thức", "Trả lời đúng liên tiếp để leo lên đỉnh tháp " + BAC + " bậc. Bậc " + MOC.join(" và ") + " là mốc an toàn. Mỗi lượt có 3 quyền trợ giúp: 50:50, Hỏi cả lớp và Hỏi bạn thân.") +
      khoi("Chọn bộ câu hỏi", ds.length ? locTroChoiHtml(ds) + '<ul class="ds" id="tc-ds">' + ds.map(function (d) {
        return '<li class="' + mauMon(d.mon, d.lop) + '" data-mon="' + esc(d.mon) + '" data-lop="' + esc(d.lop) + '" data-tim="' + esc(cumTu(d.ten + " " + d.mon + " " + tenLop(d))) + '"><span class="ds__loai">' + esc(d.mon) + '</span><span class="ds__ten"><b>' + esc(d.ten) + '</b><span class="phu">' + esc(tenLop(d)) + "</span></span>" +
          '<a class="ds__mo" href="#/tro-choi/' + esc(d.slug) + '">Chơi ›</a></li>';
      }).join("") + "</ul>" : '<div class="trong">Chưa có bộ câu hỏi nào.</div>');
  }
  // Bộ lọc danh sách trò chơi (hàng trăm bộ câu hỏi): lọc theo môn, lớp và tìm theo tên đề, không tải lại trang.
  function locTroChoiHtml(ds) {
    const nhom = function (ten, khoa, ca) {
      return '<div class="loc__hang"><span class="loc__ten">' + ten + "</span>" + [["", "Tất cả"]].concat(ca).map(function (n, i) {
        return '<button type="button" class="chip" data-loc-tc="' + khoa + '" data-giatri="' + esc(n[0]) + '" aria-pressed="' + (i === 0) + '">' + esc(n[1]) + "</button>";
      }).join("") + "</div>";
    };
    const mon = duyNhat(ds, "mon").map(function (m) { return [m, m]; });
    const lop = duyNhat(ds, "lop").sort().map(function (l) { return [l, /^\d+$/.test(l) ? "Lớp " + l : l === "HSG" ? "Ôn thi HSG" : l === "GV" ? "Giáo viên" : l]; });
    return '<div class="loc" id="tc-loc">' + nhom("Môn", "mon", mon) + nhom("Lớp", "lop", lop) + "</div>" +
      '<div class="tv-cong-cu"><input type="search" id="tim-tc" placeholder="Tìm theo tên đề, trường, thầy cô…" aria-label="Tìm bộ câu hỏi"><span class="phu" id="tc-dem">' + ds.length + " bộ câu hỏi</span></div>";
  }
  function locTroChoi() {
    const chon = function (k) { const b = document.querySelector('[data-loc-tc="' + k + '"][aria-pressed="true"]'); return b ? b.dataset.giatri : ""; };
    const mon = chon("mon"), lop = chon("lop"), o = document.getElementById("tim-tc"), cum = o ? cumTu(o.value) : "";
    let dem = 0;
    document.querySelectorAll("#tc-ds > li").forEach(function (li) {
      const hien = (!mon || li.dataset.mon === mon) && (!lop || li.dataset.lop === lop) && (!cum || li.dataset.tim.indexOf(cum) >= 0);
      li.hidden = !hien;
      if (hien) dem++;
    });
    const d = document.getElementById("tc-dem");
    if (d) d.textContent = dem ? dem + " bộ câu hỏi" : "Không có bộ câu hỏi phù hợp";
  }
  function tronDs(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function moTroChoi(slug) {
    const d = deChoiDuoc().find(function (x) { return x.slug === slug; });
    if (!d || !TN) return;
    taiDe(d).then(function (text) {
      const h = document.getElementById("tro-choi");
      if (!h || h.dataset.slug !== slug) return;
      const de = TN.phanTich(text);
      const cau = [];
      de.phan.forEach(function (p) { p.cau.forEach(function (c) { if (c.loai === "mc" && c.luaChon.length >= 2 && c.luaChon.some(function (o) { return o.dung; })) cau.push(c); }); });
      if (cau.length < 3) { h.innerHTML = '<div class="trong">Bộ câu hỏi này có quá ít câu nhiều lựa chọn để chơi. Em chọn bộ khác nhé.</div><a class="nut" href="#/tro-choi">Chọn bộ khác</a>'; return; }
      troChoi = { d: d, ds: tronDs(cau).slice(0, BAC), bac: 0, troGiup: { "5050": true, lop: true, ban: true }, an: [], ketThuc: false, dongHo: 0 };
      veCauTroChoi();
    }).catch(function () {
      const h = document.getElementById("tro-choi");
      if (h) h.innerHTML = '<div class="loi"><h2>Chưa tải được câu hỏi</h2><p>Kiểm tra kết nối mạng rồi tải lại trang.</p></div>';
    });
  }
  function moc(bac) { let m = 0; MOC.forEach(function (x) { if (bac >= x) m = x; }); return m; }
  function thapHTML() {
    const g = troChoi, tong = g.ds.length;
    let s = '<ol class="thap" reversed>';
    for (let i = tong; i >= 1; i--) {
      s += '<li class="' + (i === g.bac + 1 && !g.ketThuc ? "thap--dang " : "") + (i <= g.bac ? "thap--qua " : "") + (MOC.indexOf(i) >= 0 ? "thap--moc" : "") + '"><span>Bậc ' + i + "</span>" + (MOC.indexOf(i) >= 0 ? "<em>mốc an toàn</em>" : "") + (i === tong ? "<em>đỉnh tháp</em>" : "") + "</li>";
    }
    return s + "</ol>";
  }
  function dungDongHoTroChoi() { if (troChoi && troChoi.dongHo) { clearInterval(troChoi.dongHo); troChoi.dongHo = 0; } }
  function veCauTroChoi() {
    const g = troChoi, h = document.getElementById("tro-choi");
    if (!g || !h) return;
    dungDongHoTroChoi();
    const c = g.ds[g.bac];
    g.thuTu = c.luaChon.map(function (o, i) { return i; });
    if (!TN.nhacPhuongAn(c.loiGiai)) g.thuTu = tronDs(g.thuTu);
    g.an = [];
    h.innerHTML = '<a class="quay-lai" href="#/tro-choi">‹ Chọn bộ khác</a>' +
      '<div class="tro-choi"><div class="tro-choi__chinh">' +
      '<div class="tro-choi__dau"><b>Câu ' + (g.bac + 1) + "/" + g.ds.length + '</b><span class="dong-ho" id="tc-gio">30</span></div>' +
      '<div class="cau"><div class="cau__de">' + TN.dinhDang(c.deBai) + "</div>" +
      c.hinh.map(function (x) { return linkAnToan(x) || /^[\w./-]+$/.test(x) ? '<img class="cau__hinh" alt="Hình minh họa" src="' + esc(x) + '">' : ""; }).join("") +
      '<div class="tc-lc">' + g.thuTu.map(function (li, vt) {
        return '<button type="button" class="tc-nut" data-tc="chon" data-li="' + li + '"><span class="lc__nhan">' + "ABCDEFGH"[vt] + '</span><span class="lc__chu">' + TN.dinhDang(c.luaChon[li].noiDung) + "</span></button>";
      }).join("") + '</div></div><div id="tc-tro-giup-kq"></div>' +
      '<div class="tc-tro-giup">' +
      '<button type="button" class="nut nut--phu" data-tc="5050"' + (g.troGiup["5050"] ? "" : " disabled") + ">50:50</button>" +
      '<button type="button" class="nut nut--phu" data-tc="lop"' + (g.troGiup.lop ? "" : " disabled") + ">Hỏi cả lớp</button>" +
      '<button type="button" class="nut nut--phu" data-tc="ban"' + (g.troGiup.ban ? "" : " disabled") + ">Hỏi bạn thân</button>" +
      '<button type="button" class="nut nut--phu" data-tc="dung">Dừng cuộc chơi</button></div></div>' +
      '<aside class="tro-choi__thap">' + thapHTML() + "</aside></div>";
    toan(h);
    let con = 30;
    g.dongHo = setInterval(function () {
      const o = document.getElementById("tc-gio");
      if (!o) { dungDongHoTroChoi(); return; }
      con--;
      o.textContent = con;
      o.classList.toggle("dong-ho--gap", con <= 10);
      if (con <= 0) { dungDongHoTroChoi(); ketThucTroChoi("het-gio"); }
    }, 1000);
  }
  function chonTroChoi(li) {
    const g = troChoi;
    if (!g || g.khoa) return;
    g.khoa = true;
    dungDongHoTroChoi();
    const c = g.ds[g.bac], dung = c.luaChon.findIndex(function (o) { return o.dung; });
    document.querySelectorAll(".tc-nut").forEach(function (b) {
      b.disabled = true;
      const x = Number(b.dataset.li);
      if (x === dung) b.classList.add("tc-nut--dung");
      else if (x === li) b.classList.add("tc-nut--sai");
    });
    setTimeout(function () {
      g.khoa = false;
      if (li === dung) {
        g.bac++;
        if (g.bac >= g.ds.length) ketThucTroChoi("thang");
        else veCauTroChoi();
      } else ketThucTroChoi("sai");
    }, 1400);
  }
  function troGiup(loai) {
    const g = troChoi;
    if (!g || !g.troGiup[loai]) return;
    g.troGiup[loai] = false;
    const c = g.ds[g.bac], dung = c.luaChon.findIndex(function (o) { return o.dung; });
    const kq = document.getElementById("tc-tro-giup-kq");
    const nhan = function (li) { return "ABCDEFGH"[g.thuTu.indexOf(li)]; };
    if (loai === "5050") {
      const sai = tronDs(g.thuTu.filter(function (li) { return li !== dung && g.an.indexOf(li) < 0; })).slice(0, Math.max(0, g.thuTu.length - 2));
      sai.forEach(function (li) { g.an.push(li); const b = document.querySelector('.tc-nut[data-li="' + li + '"]'); if (b) { b.disabled = true; b.classList.add("tc-nut--an"); } });
      kq.innerHTML = '<p class="tc-goi-y">Đã bỏ bớt ' + sai.length + " phương án sai.</p>";
    } else if (loai === "lop") {
      const con = g.thuTu.filter(function (li) { return g.an.indexOf(li) < 0; });
      const diem = {};
      let tong = 0;
      con.forEach(function (li) { diem[li] = (li === dung ? 45 : 0) + Math.random() * 30; tong += diem[li]; });
      kq.innerHTML = '<div class="tc-bieu-do">' + g.thuTu.map(function (li) {
        const pt = con.indexOf(li) < 0 ? 0 : Math.round(diem[li] / tong * 100);
        return '<div class="tc-cot"><span>' + pt + '%</span><i style="height:' + Math.max(2, pt) + 'px"></i><b>' + nhan(li) + "</b></div>";
      }).join("") + '</div><p class="tc-goi-y">Cả lớp đã bình chọn. Ý kiến số đông chưa chắc đã đúng!</p>';
    } else if (loai === "ban") {
      const con = g.thuTu.filter(function (li) { return g.an.indexOf(li) < 0; });
      const chacChan = Math.random() < 0.8;
      const goiY = chacChan ? dung : tronDs(con.filter(function (li) { return li !== dung; }))[0];
      kq.innerHTML = '<p class="tc-goi-y">Bạn thân: "Mình nghĩ là <b>' + nhan(goiY === undefined ? dung : goiY) + "</b>, " + (chacChan ? "khá chắc đấy!" : "nhưng không chắc lắm…") + '"</p>';
    }
    const nut = document.querySelector('[data-tc="' + loai + '"]');
    if (nut) nut.disabled = true;
  }
  function ketThucTroChoi(lyDo) {
    const g = troChoi, h = document.getElementById("tro-choi");
    if (!g || !h || g.ketThuc) return;
    g.ketThuc = true;
    dungDongHoTroChoi();
    const datDuoc = lyDo === "thang" || lyDo === "dung" ? g.bac : moc(g.bac);
    const loi = { thang: "Xuất sắc! Em đã lên tới đỉnh tháp!", dung: "Em đã dừng cuộc chơi an toàn.", sai: "Tiếc quá, câu trả lời chưa đúng.", "het-gio": "Hết 30 giây rồi!" }[lyDo];
    const c = g.ds[Math.min(g.bac, g.ds.length - 1)];
    h.innerHTML = '<a class="quay-lai" href="#/tro-choi">‹ Chọn bộ khác</a><div class="tro-choi"><div class="tro-choi__chinh">' +
      '<section class="ket-qua"><div class="ket-qua__diem"><b>' + datDuoc + "</b><span>/ " + g.ds.length + " bậc</span></div><div><h1>" + esc(loi) + "</h1>" +
      "<p>Em giữ được <b>bậc " + datDuoc + "</b> trên tháp kiến thức của bộ câu hỏi <b>" + esc(g.d.ten) + "</b>.</p>" +
      ((lyDo === "sai" || lyDo === "het-gio") && c.loiGiai ? '<details class="loi-giai"><summary>Xem lời giải câu vừa rồi</summary><div>' + TN.dinhDang(TN.doiChuChon(c.loiGiai, g.thuTu)) + "</div></details>" : "") +
      '<div class="hang-nut"><button type="button" class="nut" data-tc="choi-lai">Chơi lại</button><a class="nut nut--phu" href="#/tro-choi">Chọn bộ khác</a></div></div></section></div>' +
      '<aside class="tro-choi__thap">' + thapHTML() + "</aside></div>";
    toan(h);
    window.scrollTo(0, 0);
  }

  function trangLamBai(slug) {
    const d = dsDe.find(function (x) { return x.slug === slug && x.tep; });
    if (!d) return khongThay();
    document.title = d.ten + " - " + THONG_TIN.tenTrang;
    return '<div id="bai-thi" data-slug="' + esc(slug) + '"><p class="phu">Đang tải đề…</p></div>';
  }
  function moDe(slug) {
    const d = dsDe.find(function (x) { return x.slug === slug && x.tep; });
    if (!d || !TN) return;
    const dsTep = Array.isArray(d.tep) ? d.tep : [d.tep];
    taiDe(d)
      .then(function (text) {
        const h = hop();
        if (!h || h.dataset.slug !== slug) return;
        const de = TN.phanTich(text);
        if (de.loi.length) {
          h.innerHTML = '<a class="quay-lai" href="' + veLaiDe(d) + '">‹ Quay lại</a><div class="loi"><h2>Đề này đang có lỗi định dạng</h2><p>Thầy/cô sửa tệp ' + esc(d.tep) + " theo các ghi chú sau:</p><ul>" +
            de.loi.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul></div>";
          return;
        }
        baiThi = { d: d, de: de, traLoi: {}, hetLuc: 0, batDauLuc: 0, ten: "", lop: "", dongHo: 0 };
        manHinhBatDau();
      })
      .catch(function () {
        const h = hop();
        if (h) h.innerHTML = '<div class="loi"><h2>Chưa tải được đề</h2><p>Kiểm tra kết nối mạng rồi tải lại trang. Nếu vẫn lỗi, kiểm tra tệp đề: ' + esc(dsTep.join(", ")) + "</p></div>";
      });
  }
  function manHinhBatDau() {
    const b = baiThi, d = b.d, de = b.de, phut = soPhut(d, de);
    const luu = docLuu(khoaLuu(d.slug));
    hop().innerHTML = '<a class="quay-lai" href="' + veLaiDe(d) + '">‹ Quay lại</a>' +
      dauMuc(d.ten, d.mon + " · " + tenLop(d) + " · " + (d.loai || "Luyện tập")) +
      '<div class="the-bat-dau"><ul class="tom-tat">' +
      de.phan.map(function (p) { return "<li><b>" + esc(p.ten || "Câu hỏi") + "</b>: " + p.cau.length + " câu</li>"; }).join("") +
      "<li><b>Thời gian</b>: " + (phut ? phut + " phút, hết giờ bài tự nộp" : "không giới hạn") + "</li>" +
      (coTron(b) ? "<li>Thứ tự câu hỏi và phương án được trộn riêng cho mỗi em.</li>" : "") + "</ul>" +
      '<div class="hai-o"><label>Họ và tên<input id="ten-hs" autocomplete="name" value="' + esc(luu ? luu.ten : "") + '"></label>' +
      '<label>Lớp<input id="lop-hs" value="' + esc(luu ? luu.lop : "") + '"></label></div>' +
      (linkNhanDiem() ? '<p class="ghi-chu-diem">Điểm của em sẽ tự gửi cho thầy/cô sau khi nộp bài, nên hãy ghi đúng họ tên và lớp.</p>' : "") +
      '<p class="canh-bao-bd" id="loi-bd" role="alert"></p>' +
      '<p class="phu">Cách tính điểm theo đề tốt nghiệp THPT: câu nhiều lựa chọn đúng 0,25 điểm; câu đúng/sai đúng 1, 2, 3, 4 ý được 0,1 / 0,25 / 0,5 / 1 điểm; câu trả lời ngắn đúng ' +
      soDiem(de.diemTL) + " điểm. Điểm cuối quy về thang 10.</p>" +
      '<div class="hang-nut">' + (luu ? '<button type="button" class="nut" data-bai="tiep">Làm tiếp bài đang dở</button>' : "") +
      '<button type="button" class="nut' + (luu ? " nut--phu" : "") + '" data-bai="batdau">' + (luu ? "Làm lại từ đầu" : "Bắt đầu làm bài") + "</button></div></div>";
  }
  function batDau(tiep) {
    const b = baiThi, phut = soPhut(b.d, b.de);
    const luu = tiep ? docLuu(khoaLuu(b.d.slug)) : null;
    const giaTri = function (id) { const o = document.getElementById(id); return o ? o.value.trim() : ""; };
    b.ten = giaTri("ten-hs") || (luu && luu.ten) || "";
    b.lop = giaTri("lop-hs") || (luu && luu.lop) || "";
    if (linkNhanDiem() && (!b.ten || !b.lop)) {
      const o = document.getElementById("loi-bd");
      if (o) o.textContent = "Em hãy nhập họ tên và lớp để thầy/cô nhận được điểm.";
      const o2 = document.getElementById(b.ten ? "lop-hs" : "ten-hs");
      if (o2) o2.focus();
      return;
    }
    if (luu) {
      b.traLoi = luu.traLoi || {};
      b.hetLuc = luu.hetLuc || 0;
      b.batDauLuc = luu.batDauLuc || Date.now();
      b.thuTu = luu.thuTu || null;
    } else {
      b.traLoi = {};
      b.batDauLuc = Date.now();
      b.hetLuc = phut ? b.batDauLuc + phut * 60000 : 0;
      b.thuTu = coTron(b) ? TN.taoThuTu(b.de) : null;
    }
    ghiBai();
    if (b.hetLuc && Date.now() >= b.hetLuc) { nopBai(); return; }
    manHinhLamBai();
  }
  function cauLamBai(c, k, so) {
    const t = baiThi.traLoi[k];
    let o = "";
    if (c.loai === "mc") {
      o = '<div class="lua-chon">' + lcTheoThuTu(c, k).map(function (li, vt) {
        const l = c.luaChon[li];
        return '<label class="lc"><input type="radio" name="q' + k + '" data-k="' + k + '" value="' + li + '"' + (Number(t) === li && t !== null && t !== undefined && t !== "" ? " checked" : "") + ">" +
          '<span class="lc__nhan">' + "ABCDEFGH"[vt] + '</span><span class="lc__chu">' + TN.dinhDang(l.noiDung) + "</span></label>";
      }).join("") + "</div>";
    } else if (c.loai === "ds") {
      o = '<table class="bang-ds"><thead><tr><th>Ý</th><th>Nội dung</th><th>Đúng</th><th>Sai</th></tr></thead><tbody>' +
        c.y.map(function (y, yi) {
          const v = t ? t[yi] : undefined;
          return "<tr><td>" + y.nhan + ")</td><td>" + TN.dinhDang(y.noiDung) + "</td>" +
            '<td><input type="radio" name="q' + k + "-" + yi + '" data-k="' + k + '" data-y="' + yi + '" value="1"' + (v === true ? " checked" : "") + ' aria-label="Ý ' + y.nhan + ' đúng"></td>' +
            '<td><input type="radio" name="q' + k + "-" + yi + '" data-k="' + k + '" data-y="' + yi + '" value="0"' + (v === false ? " checked" : "") + ' aria-label="Ý ' + y.nhan + ' sai"></td></tr>';
        }).join("") + "</tbody></table>";
    } else if (c.loai === "tu") {
      o = '<label class="tra-loi-ngan tu-luan">Bài làm nháp của em (không chấm điểm; nộp bài xong em đối chiếu với lời giải)<textarea rows="5" data-k="' + k + '">' + esc(t || "") + "</textarea></label>";
    } else {
      o = '<label class="tra-loi-ngan">Đáp án của em <input type="text" autocomplete="off" spellcheck="false" data-k="' + k + '" value="' + esc(t || "") + '"></label>';
    }
    return '<article class="cau" id="cau-' + k + '"><h3>Câu ' + esc(so) + '</h3><div class="cau__de">' + TN.dinhDang(c.deBai) + "</div>" +
      c.hinh.map(function (h) { return linkAnToan(h) || /^[\w./-]+$/.test(h) ? '<img class="cau__hinh" alt="Hình minh họa" src="' + esc(h) + '">' : ""; }).join("") + o + "</article>";
  }
  function manHinhLamBai() {
    const b = baiThi;
    hop().innerHTML = '<h1 class="ten-de">' + esc(b.d.ten) + '</h1><p class="phu">' + esc(b.ten || "Học sinh") + (b.lop ? " · Lớp " + esc(b.lop) : "") + "</p>" +
      b.de.phan.map(function (p, pi) {
        return '<section class="phan-thi">' + (p.ten ? "<h2>" + esc(p.ten) + "</h2>" : "") +
          cauTheoThuTu(p, pi).map(function (ci, vt) { return cauLamBai(p.cau[ci], pi + "-" + ci, vt + 1); }).join("") + "</section>";
      }).join("") +
      '<div class="thanh-thi"><span class="dong-ho" id="dong-ho"></span><span id="da-lam" class="phu"></span>' +
      '<span id="xac-nhan" class="xac-nhan"></span><button type="button" class="nut" data-bai="nop">Nộp bài</button></div>';
    toan(hop());
    demDaLam();
    dungDongHo();
    const chay = function () {
      const o = document.getElementById("dong-ho");
      if (!o) { dungDongHo(); return; }
      if (b.hetLuc) {
        const con = b.hetLuc - Date.now();
        o.textContent = "Còn " + dongHoChu(con);
        o.classList.toggle("dong-ho--gap", con < 5 * 60000);
        if (con <= 0) nopBai();
      } else {
        o.textContent = "Đã làm " + dongHoChu(Date.now() - b.batDauLuc);
      }
    };
    chay();
    b.dongHo = setInterval(chay, 1000);
    window.scrollTo(0, 0);
  }
  function demDaLam() {
    const b = baiThi;
    let xong = 0, tong = 0;
    b.de.phan.forEach(function (p, pi) {
      p.cau.forEach(function (c, ci) { tong++; if (TN.daLam(c, b.traLoi[pi + "-" + ci])) xong++; });
    });
    const o = document.getElementById("da-lam");
    if (o) o.textContent = "Đã làm " + xong + "/" + tong + " câu";
    return [xong, tong];
  }
  function hoiNop() {
    const dem = demDaLam(), o = document.getElementById("xac-nhan");
    if (!o) return;
    o.innerHTML = (dem[0] < dem[1] ? "Còn " + (dem[1] - dem[0]) + " câu chưa làm. " : "") + "Nộp bài ngay? " +
      '<button type="button" class="nut nut--nho" data-bai="xacnhan">Nộp</button> <button type="button" class="nut nut--nho nut--phu" data-bai="huy">Làm tiếp</button>';
  }
  function nopBai() {
    const b = baiThi;
    if (!b || b.daNop) return;
    b.daNop = true;
    dungDongHo();
    const kq = TN.cham(b.de, b.traLoi);
    const luc = new Date();
    ghiLuu(khoaLuu(b.d.slug), null);
    const giay = Math.max(0, Math.round((luc.getTime() - b.batDauLuc) / 1000));
    ghiLichSu({ slug: b.d.slug, ten: b.d.ten, mon: b.d.mon, lop: tenLop(b.d), diem: kq.diem10, luc: luc.getTime(), giay: giay });
    manHinhKetQua(kq, luc);
    b.goiDiem = {
      ten: b.ten, lop: b.lop, mon: b.d.mon, khoi: tenLop(b.d), de: b.d.ten, loai: b.d.loai || "Luyện tập",
      diem: kq.diem10,
      chiTiet: kq.phan.map(function (p) { return (p.ten ? p.ten.split(/[.:]/)[0].trim() : "Kết quả") + ": đúng " + p.soDung + "/" + p.soCau; }).join("; "),
      thoiGianLam: Math.floor(giay / 60) + " phút " + (giay % 60) + " giây"
    };
    guiDiem();
  }

  /* ----- Gửi điểm về Google Sheets của thầy/cô ----- */
  function linkNhanDiem() {
    const s = linkAnToan(THONG_TIN.linkNhanDiem);
    return /^https:\/\/script\.google(usercontent)?\.com\//.test(s) ? s : "";
  }
  function guiDiem() {
    const b = baiThi, o = document.getElementById("gui-diem"), url = linkNhanDiem();
    if (!b || !b.goiDiem || !o || !url) return;
    o.className = "gui-diem";
    o.textContent = "Đang gửi điểm cho thầy/cô…";
    fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(b.goiDiem) })
      .then(function () {
        if (baiThi !== b) return;
        o.className = "gui-diem gui-diem--xong";
        o.textContent = "Đã gửi điểm cho thầy/cô.";
      })
      .catch(function () {
        if (baiThi !== b) return;
        o.className = "gui-diem gui-diem--loi";
        o.innerHTML = 'Chưa gửi được điểm (mạng có vấn đề). <button type="button" class="nut nut--nho" data-bai="guilai">Gửi lại</button> Nếu vẫn không được, em chụp màn hình kết quả gửi thầy/cô.';
      });
  }
  function cauKetQua(c, k, ct, so) {
    const t = baiThi.traLoi[k];
    let o = "";
    if (c.loai === "mc") {
      o = '<div class="lua-chon">' + lcTheoThuTu(c, k).map(function (li, vt) {
        const l = c.luaChon[li];
        const chon = t !== undefined && t !== null && t !== "" && Number(t) === li;
        return '<div class="lc' + (l.dung ? " lc--dung" : chon ? " lc--sai" : "") + '"><span class="lc__nhan">' + "ABCDEFGH"[vt] + '</span><span class="lc__chu">' + TN.dinhDang(l.noiDung) + "</span>" +
          (chon ? '<span class="lc__ghi">Em chọn</span>' : l.dung ? '<span class="lc__ghi">Đáp án</span>' : "") + "</div>";
      }).join("") + "</div>";
    } else if (c.loai === "ds") {
      o = '<table class="bang-ds"><thead><tr><th>Ý</th><th>Nội dung</th><th>Em chọn</th><th>Đáp án</th></tr></thead><tbody>' +
        c.y.map(function (y, yi) {
          const v = t ? t[yi] : undefined, coChon = v === true || v === false;
          return '<tr class="' + (!coChon ? "" : v === y.dung ? "dong--dung" : "dong--sai") + '"><td>' + y.nhan + ")</td><td>" + TN.dinhDang(y.noiDung) + "</td>" +
            "<td>" + (coChon ? (v ? "Đúng" : "Sai") : "—") + "</td><td><b>" + (y.dung ? "Đúng" : "Sai") + "</b></td></tr>";
        }).join("") + "</tbody></table>";
    } else if (c.loai === "tu") {
      o = t && String(t).trim() ? '<div class="tl-ket-qua">Bài làm nháp của em:<div class="tu-luan__bai">' + esc(t).replace(/\n/g, "<br>") + "</div></div>" : "";
    } else {
      o = '<p class="tl-ket-qua">Em trả lời: <b>' + esc(t && String(t).trim() ? t : "—") + "</b> · Đáp án: <b>" + esc(String(c.dapAn).split(/[|;]/)[0]) + "</b></p>";
    }
    const nhan = { dung: "Đúng", "mot-phan": "Đúng một phần", sai: "Sai", bo: "Chưa làm", tu: "Tự luận" }[ct.trangThai];
    return '<article class="cau cau--' + ct.trangThai + '"><h3>Câu ' + esc(so) + ' <span class="nhan-kq">' + nhan + (ct.trangThai === "tu" ? " · tự đối chiếu với lời giải" : " · " + soDiem(ct.diem) + "/" + soDiem(ct.toiDa) + " điểm") + "</span></h3>" +
      '<div class="cau__de">' + TN.dinhDang(c.deBai) + "</div>" +
      c.hinh.map(function (h) { return linkAnToan(h) || /^[\w./-]+$/.test(h) ? '<img class="cau__hinh" alt="Hình minh họa" src="' + esc(h) + '">' : ""; }).join("") + o +
      loiGiaiTungBuoc(c.loai === "mc" ? Object.assign({}, c, { loiGiai: TN.doiChuChon(c.loiGiai, lcTheoThuTu(c, k)) }) : c) + "</article>";
  }
  /* Gợi ý từng bước: mở lần lượt từng bước của lời giải, đáp án để cuối. */
  function loiGiaiTungBuoc(c) {
    if (!c.loiGiai) return "";
    const hinh = (c.hinhGiai || []).map(function (h) { return linkAnToan(h) || /^[\w./-]+$/.test(h) ? '<img class="cau__hinh" alt="Hình minh họa lời giải" src="' + esc(h) + '">' : ""; }).join("");
    const g = TN.buocGiai(c.loiGiai);
    if (!g.buoc.length) return '<details class="loi-giai"><summary>Xem lời giải</summary><div>' + TN.dinhDang(c.loiGiai) + hinh + "</div></details>";
    const n = g.buoc.length + (g.ket || hinh ? 1 : 0);
    return '<div class="goi-y" data-mo="0" data-n="' + n + '"><p class="goi-y__dau">Gợi ý từng bước · <span>Đọc một gợi ý rồi thử tự làm tiếp trước khi mở gợi ý sau.</span></p>' +
      g.buoc.map(function (b, i) { return '<div class="goi-y__buoc" hidden><b class="goi-y__so">Gợi ý ' + (i + 1) + "</b>" + TN.dinhDang(b) + "</div>"; }).join("") +
      (g.ket || hinh ? '<div class="goi-y__buoc goi-y__ket" hidden><b class="goi-y__so">Đáp án</b>' + TN.dinhDang(g.ket) + hinh + "</div>" : "") +
      '<div class="hang-nut goi-y__nut"><button type="button" class="nut nut--nho" data-goiy="tiep">' + (g.buoc.length ? "Xem gợi ý 1" : "Xem đáp án") + '</button>' +
      (n > 1 ? ' <button type="button" class="nut nut--nho nut--phu" data-goiy="het">Xem cả lời giải</button>' : "") + "</div></div>";
  }
  function moGoiY(hop, het) {
    const cac = hop.querySelectorAll(".goi-y__buoc");
    let mo = Number(hop.dataset.mo) || 0;
    if (het) mo = cac.length; else mo = Math.min(cac.length, mo + 1);
    for (let i = 0; i < mo; i++) cac[i].hidden = false;
    hop.dataset.mo = mo;
    const tiep = hop.querySelector('[data-goiy="tiep"]'), nutHet = hop.querySelector('[data-goiy="het"]');
    if (mo >= cac.length) { const h = hop.querySelector(".goi-y__nut"); if (h) h.remove(); return; }
    const sau = cac[mo];
    tiep.textContent = sau.classList.contains("goi-y__ket") ? "Xem đáp án" : "Xem gợi ý " + (mo + 1);
    if (nutHet && mo === cac.length - 1) nutHet.remove();
  }
  function manHinhKetQua(kq, luc) {
    const b = baiThi, d = b.d;
    const lam = luc.getTime() - b.batDauLuc;
    hop().innerHTML = '<a class="quay-lai" href="' + veLaiDe(d) + '">‹ Quay lại</a>' +
      '<section class="ket-qua"><div class="ket-qua__diem"><b>' + soDiem(kq.diem10) + "</b><span>/ 10 điểm</span></div><div>" +
      "<h1>" + esc(d.ten) + "</h1><p><b>" + esc(b.ten || "Học sinh") + "</b>" + (b.lop ? " · Lớp " + esc(b.lop) : "") + "</p>" +
      '<p class="phu">Nộp lúc ' + luc.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) + " ngày " + luc.toLocaleDateString("vi-VN") +
      " · Thời gian làm " + dongHoChu(lam).replace(":", " phút ") + " giây</p>" +
      (linkNhanDiem() ? '<p id="gui-diem" class="gui-diem" role="status"></p>' : "") +
      '<ul class="tom-tat">' + kq.phan.map(function (p) {
        return "<li><b>" + esc(p.ten || "Kết quả") + "</b>: đúng " + p.soDung + "/" + p.soCau + " câu · " + soDiem(p.diem) + "/" + soDiem(p.toiDa) + " điểm</li>";
      }).join("") + "</ul>" +
      '<div class="hang-nut"><button type="button" class="nut" data-bai="lamlai">Làm lại đề này</button><a class="nut nut--phu" href="' + veLaiDe(d) + '">Chọn đề khác</a>' +
      '<a class="nut nut--phu" href="#/ket-qua">Kết quả của em ›</a></div></div></section>' +
      '<h2 class="xem-lai">Xem lại bài làm</h2>' +
      b.de.phan.map(function (p, pi) {
        return '<section class="phan-thi">' + (p.ten ? "<h2>" + esc(p.ten) + "</h2>" : "") +
          cauTheoThuTu(p, pi).map(function (ci, vt) { const k = pi + "-" + ci; return cauKetQua(p.cau[ci], k, kq.chiTiet[k], vt + 1); }).join("") + "</section>";
      }).join("");
    toan(hop());
    window.scrollTo(0, 0);
  }
  function laHSG(cap) {
    return function (x) { return x.lop === "HSG" && (!cap || capCua(x) === cap); };
  }
  function demBai(cap) {
    const v = dsVideo.filter(laHSG(cap)).length, t = dsTaiLieu.filter(laHSG(cap)).length;
    return v + " video · " + t + " tài liệu";
  }
  function trangHSG(phu) {
    const cap = String(phu || "").toUpperCase();
    if (cap === "THCS" || cap === "THPT") return thuMucHSG(cap);
    if (phu) return khongThay();
    document.title = "Ôn thi HSG - " + THONG_TIN.tenTrang;
    return dauMuc("Ôn thi học sinh giỏi", "Chọn cấp học để xem video, chuyên đề và đề thi.") +
      '<div class="thu-muc">' + ["THCS", "THPT"].map(function (c) {
        return '<a class="thu-muc__the" href="#/hsg/' + c.toLowerCase() + '"><span class="thu-muc__cap">' + c + "</span>" +
          "<h2>" + esc(THU_MUC[c].ten) + "</h2><p>" + esc(THU_MUC[c].moTa) + '</p><span class="phu">' + demBai(c) + "</span>" +
          '<span class="thu-muc__vao">Vào thư mục ›</span></a>';
      }).join("") + "</div>" +
      '<p class="phu"><a href="casio-580vnx.html"><b>Bấm máy Casio fx-580VN X cho bài Vật lí ›</b></a> SOLVE, CALC, hằng số, hồi quy, số phức tổng hợp dao động.</p>' +
      (LO.length ? khoi("Lộ trình ôn luyện", '<ol class="lo-trinh">' + LO.map(function (b) { return "<li><h3>" + esc(b.buoc) + "</h3><p>" + esc(b.moTa) + "</p></li>"; }).join("") + "</ol>") : "");
  }
  // Video có trường "nhom" (ví dụ chữa đề luyện thi) hiện thành khối riêng dưới các chuyên đề.
  function nhomVideo(ds) {
    return duyNhat(ds.filter(function (v) { return v.nhom; }), "nhom").map(function (n) {
      const cac = ds.filter(function (v) { return v.nhom === n; });
      const lk = linkAnToan((cac.find(function (v) { return v.nhomLink; }) || {}).nhomLink);
      return khoi(n, luoiVideo(cac), lk, "Xem trên YouTube ↗");
    }).join("");
  }
  function thuMucHSG(cap) {
    const tm = THU_MUC[cap];
    document.title = tm.ten + " - " + THONG_TIN.tenTrang;
    const hop = function (x) { return laHSG(cap)(x) && (!boLoc.mon || x.mon === boLoc.mon); };
    const tatCa = dsTaiLieu.filter(laHSG(cap));
    const tl = dsTaiLieu.filter(hop).filter(function (x) { return !boLoc.loai || x.loai === boLoc.loai; });
    const video = dsVideo.filter(hop).sort(theoThuTuHoc);
    const playlist = linkAnToan(tm.playlist);
    const khac = cap === "THCS" ? "THPT" : "THCS";
    // Chỉ hiện bộ lọc Môn khi thư mục có cả bài Vật lý và Tin học.
    const coHaiMon = duyNhat(dsVideo.concat(dsTaiLieu).filter(laHSG(cap)), "mon").length > 1;
    return '<a class="quay-lai" href="#/hsg">‹ Ôn thi HSG</a>' + dauMuc(tm.ten, tm.moTa) +
      (coHaiMon ? '<div class="loc">' + hangLoc("Môn", "mon", ["Vật lý", "Tin học"]) + "</div>" : "") +
      khoi("Video bài giảng", luoiVideo(video.filter(function (v) { return !v.nhom; })), playlist, "Xem trên YouTube ↗") +
      nhomVideo(video) +
      khoi("Chuyên đề và đề thi", (tatCa.length ? '<div class="loc">' + hangLoc("Loại", "loai", duyNhat(tatCa, "loai")) + "</div>" : "") + dsTL(tl)) +
      (dsThiNghiem.some(laHSG(cap)) ? khoi("Thí nghiệm ảo", luoiMoPhong("HSG", dsThiNghiem.filter(laHSG(cap)))) : "") +
      '<a class="nut" href="#/hsg/' + khac.toLowerCase() + '">Sang thư mục ' + esc(THU_MUC[khac].ten) + " ›</a>";
  }
  function trangVideo() {
    document.title = "Video bài giảng - " + THONG_TIN.tenTrang;
    const ds = dsVideo.filter(function (v) {
      const lop = boLoc.lop;
      const hopLop = !lop || (lop.indexOf("HSG-") === 0 ? laHSG(lop.slice(4))(v) : v.lop === lop);
      return (!boLoc.mon || v.mon === boLoc.mon) && hopLop;
    });
    return dauMuc("Video bài giảng", "Tất cả video của Vật lý, Tin học và Ôn thi HSG.") +
      '<div class="loc">' + hangLoc("Môn", "mon", ["Vật lý", "Tin học"]) +
      '<div class="loc__hang"><span class="loc__ten">Khối</span>' +
      [["", "Tất cả"], ["10", "Lớp 10"], ["11", "Lớp 11"], ["12", "Lớp 12"], ["HSG-THCS", "HSG THCS"], ["HSG-THPT", "HSG THPT"]].map(function (n) {
        return '<button type="button" class="chip" data-loc="lop" data-giatri="' + n[0] + '" aria-pressed="' + (boLoc.lop === n[0]) + '">' + n[1] + "</button>";
      }).join("") + "</div></div>" + luoiVideo(ds);
  }
  // Phụ đề video: "tat", "vi" hoặc "en" (nhớ lựa chọn trên máy học sinh).
  function docPhuDe() { try { const x = localStorage.getItem("phu-de"); return x === "vi" || x === "en" ? x : "tat"; } catch (e) { return "tat"; } }
  function linkNhung(id, phuDe) {
    return "https://www.youtube-nocookie.com/embed/" + id + "?rel=0" +
      (phuDe === "tat" ? "" : "&cc_load_policy=1&cc_lang_pref=" + phuDe + "&hl=" + phuDe);
  }
  function xemVideo(slug) {
    const v = dsVideo.find(function (x) { return x.slug === slug && x.id; });
    if (!v) return khongThay();
    document.title = v.ten + " - " + THONG_TIN.tenTrang;
    const taiLieu = linkAnToan(v.taiLieu);
    const cungNhom = v.lop === "HSG"
      ? function (x) { return laHSG(capCua(v))(x) && (x.nhom || "") === (v.nhom || ""); }
      : function (x) { return x.mon === v.mon && x.lop === v.lop; };
    // Bài trước / bài tiếp theo theo thứ tự học trong cùng thư mục (hoặc cùng khối lớp).
    const nhom = dsVideo.filter(function (x) { return x.id && (x === v || cungNhom(x)); }).sort(theoThuTuHoc);
    const vt = nhom.indexOf(v), truoc = nhom[vt - 1], sau = nhom[vt + 1];
    const keTiep = truoc || sau ? '<nav class="bai-ke" aria-label="Chuyển bài">' +
      (truoc ? '<a class="bai-ke__muc" href="#/video/' + esc(truoc.slug) + '"><span class="phu">‹ Bài trước</span><b>' + esc(truoc.ten) + "</b></a>" : "") +
      (sau ? '<a class="bai-ke__muc bai-ke__muc--sau" href="#/video/' + esc(sau.slug) + '"><span class="phu">Bài tiếp theo ›</span><b>' + esc(sau.ten) + "</b></a>" : "") + "</nav>" : "";
    const cungCD = v.chuDe ? nhom.filter(function (x) { return x !== v && x.chuDe === v.chuDe; }) : [];
    const lienQuan = cungCD.length ? cungCD : dsVideo.filter(function (x) { return x !== v && x.id && cungNhom(x); }).sort(v.lop === "HSG" ? theoThuTuHoc : theoNgay).slice(0, 8);
    const tenLienQuan = cungCD.length ? "Cùng " + v.chuDe.split(" - ")[0].split(".")[0] : v.lop === "HSG" ? "Cùng thư mục " + THU_MUC[capCua(v)].ten : "Video cùng khối";
    const veLai = v.lop === "HSG" ? ["#/hsg/" + capCua(v).toLowerCase(), "Thư mục " + THU_MUC[capCua(v)].ten] : ["#/video", "Tất cả video"];
    const phuDe = docPhuDe();
    return '<div class="xem"><a class="quay-lai" href="' + veLai[0] + '">‹ ' + esc(veLai[1]) + '</a><div class="khung-phat">' +
      '<iframe id="khung-video" data-id="' + v.id + '" src="' + linkNhung(v.id, phuDe) + '" title="' + esc(v.ten) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>' +
      '<div class="phu-de" role="group" aria-label="Phụ đề"><span class="loc__ten">Phụ đề / Subtitles</span>' +
      [["tat", "Tắt"], ["vi", "Tiếng Việt"], ["en", "English"]].map(function (x) {
        return '<button type="button" class="chip" data-phu-de="' + x[0] + '" aria-pressed="' + (phuDe === x[0]) + '">' + x[1] + "</button>";
      }).join("") + "</div>" +
      '<p class="phu phu-de__ghi" id="ghi-phu-de"' + (phuDe === "en" ? "" : " hidden") + '>Phụ đề tiếng Anh do YouTube dịch tự động từ tiếng Việt nên có chỗ chưa chuẩn, nhất là công thức. Nếu chưa thấy phụ đề tiếng Anh: bấm ⚙ (Cài đặt) trên video → Phụ đề → Tự động dịch → English.</p>' +
      "<h1>" + esc(v.ten) + "</h1>" + (v.tenEn ? '<p class="xem__en" lang="en">' + esc(v.tenEn) + "</p>" : "") +
      '<div class="phu">' + esc(v.mon) + " · " + esc(tenLop(v)) + (v.chuDe ? " · " + esc(v.chuDe) : "") + "</div>" +
      (v.moTa ? '<p class="xem__mota">' + esc(v.moTa) + "</p>" : "") +
      (taiLieu ? '<a class="nut" target="_blank" rel="noopener" href="' + esc(taiLieu) + '">Tải tài liệu kèm theo ↗</a>' : "") + keTiep + "</div>" +
      (lienQuan.length ? '<div style="height:32px"></div>' + khoi(tenLienQuan, luoiVideo(lienQuan), veLai[0], esc(veLai[1]) + " ›") : "");
  }
  function timKiem(q) {
    document.title = "Tìm kiếm - " + THONG_TIN.tenTrang;
    const tu = boDau(q).split(/\s+/).filter(Boolean);
    const khop = function (x) {
      const chu = boDau([x.ten, x.tenEn, x.mon, x.lop, x.lop === "HSG" ? capCua(x) : "", x.chuDe, x.loai].join(" "));
      return tu.length > 0 && tu.every(function (t) { return chu.indexOf(t) >= 0; });
    };
    const v = dsVideo.filter(khop), t = dsTaiLieu.filter(khop), d = dsDe.filter(khop);
    const bh = dsBai.filter(function (x) { return khop(Object.assign({}, x, { chuDe: x.tenEn })); });
    const tv = TV.filter(function (x) {
      return tu.length > 0 && boDau(x.en + " " + x.vi).indexOf(cumTu(q)) >= 0;
    });
    const tn = dsPhet.filter(function (x) { return khop(Object.assign({}, x, { loai: x.moTa })); });
    const az = dsAzota.filter(function (x) { return khop({ ten: "Đề thi thử số " + x.so + " " + x.ten + " " + x.bo, mon: x.mon, lop: "12", chuDe: x.tenNhom, loai: "Thi thử tốt nghiệp THPT Azota" }); });
    const kt = duyNhat(dsDinhKi, "ki").filter(function (k) { return khop({ ten: k.ten, mon: k.mon, lop: k.lop, chuDe: "Kiểm tra định kì học kì", loai: "Đề kiểm tra Azota" }); });
    const tong = kt.length + az.length + v.length + t.length + d.length + bh.length + tv.length + tn.length;
    return dauMuc('Kết quả cho "' + q + '"', tong + " kết quả") +
      (tn.length ? khoi("Thí nghiệm ảo", luoiThiNghiem(tn)) : "") +
      (tv.length ? khoi("Thuật ngữ Việt – Anh", '<div class="bh-the-ds">' + tv.slice(0, 12).map(theTu).join("") + "</div>", "#/song-ngu", "Từ điển thuật ngữ ›") : "") +
      (bh.length ? khoi("Bài học", '<ul class="ds">' + bh.map(dongBai).join("") + "</ul>") : "") +
      (d.length ? khoi("Trắc nghiệm online", dsDeHTML(d)) : "") +
      (kt.length ? khoi("Kiểm tra định kì", '<ul class="ds">' + kt.map(dongKi).join("") + "</ul>") : "") +
      (az.length ? khoi("Đề thi thử tốt nghiệp THPT", '<ul class="ds">' + az.slice(0, 40).map(function (x) {
        return dongAzota(Object.assign({}, x, { ten: x.ten || x.bo + " – " + x.tenNhom }));
      }).join("") + "</ul>", az[0].mon === "Tin học" ? "#/tin-hoc/thi-thu" : "#/vat-ly/thi-thu", "Xem tất cả ›") : "") +
      (v.length ? khoi("Video", luoiVideo(v)) : "") + (t.length ? khoi("Tài liệu", dsTL(t)) : "") +
      (tong ? "" : '<div class="trong">Không tìm thấy bài phù hợp. Thử từ khóa ngắn hơn.</div>');
  }
  function lienHe() {
    document.title = "Liên hệ - " + THONG_TIN.tenTrang;
    const zalo = String(THONG_TIN.zalo || "").trim();
    const mail = String(THONG_TIN.email || "").trim();
    const ds = [
      ["YouTube", linkAnToan(THONG_TIN.youtube)],
      ["Facebook", linkAnToan(THONG_TIN.facebook)],
      ["Zalo", linkAnToan(zalo) || (zalo ? "https://zalo.me/" + zalo.replace(/\D/g, "") : "")],
      ["Email", mail ? "mailto:" + mail : ""]
    ].filter(function (x) { return x[1]; });
    return dauMuc("Liên hệ", THONG_TIN.giaoVien + " · " + THONG_TIN.truong) + "<p>" + esc(THONG_TIN.gioiThieu) + "</p>" +
      (mail ? '<p class="lien-he__mail">Em có thắc mắc hoặc muốn gửi bài cho thầy, hãy viết email về địa chỉ <a href="mailto:' + esc(mail) + '"><b>' + esc(mail) + "</b></a>. " +
        'Câu hỏi về bài học, em cũng có thể gửi ở mục <a href="#/hoi-dap">Hỏi – Đáp</a>.</p>' : "") +
      (ds.length ? '<div class="lien-he">' + ds.map(function (x) {
        const thu = x[1].indexOf("mailto:") === 0;
        return '<a class="nut" style="margin:0"' + (thu ? "" : ' target="_blank" rel="noopener"') + ' href="' + esc(x[1]) + '">' + x[0] + "</a>";
      }).join("") + "</div>" : "") +
      '<div style="height:32px"></div>' + lienKetHTML();
  }
  function khongThay() {
    document.title = "Không tìm thấy - " + THONG_TIN.tenTrang;
    return dauMuc("Không tìm thấy trang này") + '<a class="nut" href="#/">Về trang chủ</a>';
  }


  /* ----- Công nghệ (định hướng công nghiệp): dữ liệu trong cong-nghe/du-lieu.js, mô phỏng trong cong-nghe/mo-phong.js ----- */
  const CN = typeof CONG_NGHE === "undefined" ? {} : CONG_NGHE;
  const CN_MP = typeof CN_MO_PHONG === "undefined" ? {} : CN_MO_PHONG;
  function soBaiCN(l) { return CN[l] ? CN[l].chuong.reduce(function (n, c) { return n + c.bai.length; }, 0) : 0; }
  function theMoPhongCN(k) {
    const m = CN_MP[k];
    return '<a class="thu-muc__the mau-cn" href="cong-nghe/' + esc(m.tep) + '"><span class="thu-muc__cap">Lớp ' + esc(m.lop) + " · " + esc(m.bai) + "</span><h2>" + esc(m.ten) + "</h2><p>" + esc(m.moTa) + '</p><span class="thu-muc__vao">Mở mô phỏng ›</span></a>';
  }
  function trangCongNghe(phu) {
    const deCN = dsDe.filter(function (d) { return d.mon === "Công nghệ"; });
    if (phu === "mo-phong") {
      document.title = "Mô phỏng Công nghệ - " + THONG_TIN.tenTrang;
      return '<a class="quay-lai" href="#/cong-nghe">‹ Công nghệ</a>' + dauMuc("Mô phỏng Công nghệ", "Mô phỏng song song với bài học, tự viết, chạy ngay trên trang.") +
        '<div class="thu-muc">' + Object.keys(CN_MP).map(theMoPhongCN).join("") + "</div>";
    }
    if (phu === "thi-thu") {
      document.title = "Thi thử tốt nghiệp Công nghệ - " + THONG_TIN.tenTrang;
      return '<a class="quay-lai" href="#/cong-nghe">‹ Công nghệ</a>' + dauMuc("Thi thử tốt nghiệp THPT môn Công nghệ (định hướng công nghiệp)", "Mỗi đề 24 câu nhiều lựa chọn và 4 câu đúng/sai, 50 phút, theo cấu trúc đề thi tốt nghiệp THPT từ năm 2025.") +
        dsDeHTML(deCN, "Đề dự đoán đang được biên soạn, sắp có.");
    }
    if (CN[phu]) {
      const k = CN[phu];
      document.title = k.ten + " - " + THONG_TIN.tenTrang;
      const mpLop = Object.keys(CN_MP).filter(function (x) { return CN_MP[x].lop === phu; });
      const deLop = deCN.filter(function (d) { return d.lop === phu; });
      return '<a class="quay-lai" href="#/cong-nghe">‹ Công nghệ</a>' + dauMuc(k.ten, "Bấm ▶ Vào dạy để trình chiếu (khung 16:9, bấm chuột để hiện từng ý), 📘 KHBD để xem, in kế hoạch bài dạy; Tóm tắt để xem nhanh ý chính.") +
        '<nav class="muc-luc">' + ["10", "11", "12"].filter(function (l) { return l !== phu && CN[l]; }).map(function (l) { return '<a class="muc-luc__lop" href="#/cong-nghe/' + l + '">Công nghệ ' + l + " ›</a>"; }).join("") + "</nav>" +
        k.chuong.map(function (c) {
          return khoi(c.ten, '<ul class="ds ds--bg">' + c.bai.map(function (b) {
            const mp = b.mp && CN_MP[b.mp];
            return '<li class="mau-cn cn-bai"><span class="ds__loai">Bài ' + b.so + '</span><span class="ds__ten"><b>' + esc(b.ten) + "</b>" + (b.tiet ? '<span class="phu"> · ' + b.tiet + " tiết</span>" : "") + "</span>" +
              '<span class="ds__de"><a class="nut-de nut-day" href="cong-nghe/bai.html?b=' + phu + "-" + b.so + '">▶ Vào dạy</a>' +
              '<a class="nut-de" href="cong-nghe/bai.html?b=' + phu + "-" + b.so + '&khbd=1">📘 KHBD</a>' +
              (mp ? '<a class="nut-de" href="cong-nghe/' + esc(mp.tep) + '">Mô phỏng</a>' : "") +
              ((typeof CN_VIDEO !== "undefined" && CN_VIDEO[phu + "-" + b.so]) || []).map(function (v) { return '<a class="nut-de" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + esc(v[0]) + '" title="' + esc(v[1] + " – " + v[2]) + '">▶ Video thật</a>'; }).join("") + "</span>" +
              '<details class="cn-tt"><summary>Tóm tắt</summary><ul>' + b.y.map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + "</ul></details></li>";
          }).join("") + "</ul>");
        }).join("") +
        (mpLop.length ? khoi("Mô phỏng", '<div class="thu-muc">' + mpLop.map(theMoPhongCN).join("") + "</div>") : "") +
        (phu === "12" ? khoi("Thi thử tốt nghiệp THPT", dsDeHTML(deCN, "Đề dự đoán đang được biên soạn, sắp có.")) : deLop.length ? khoi("Đề kiểm tra", dsDeHTML(deLop)) : "");
    }
    if (phu) return khongThay();
    document.title = "Công nghệ - " + THONG_TIN.tenTrang;
    return dauMuc("Công nghệ (định hướng công nghiệp)", "Thiết kế và công nghệ, Công nghệ cơ khí, Công nghệ điện – điện tử: bài giảng trình chiếu, kế hoạch bài dạy, mô phỏng và đề thi thử tốt nghiệp THPT.") +
      '<div class="thu-muc thu-muc--ba">' + ["10", "11", "12"].filter(function (l) { return CN[l]; }).map(function (l) {
        return '<a class="thu-muc__the mau-cn" href="#/cong-nghe/' + l + '"><span class="thu-muc__cap">Lớp ' + l + "</span><h2>" + esc(CN[l].ten.replace(/^Công nghệ \d+ – /, "")) + "</h2><p>" + soBaiCN(l) + " bài giảng trình chiếu và KHBD" + (l === "12" ? ", thi thử tốt nghiệp THPT" : "") + '.</p><span class="thu-muc__vao">Vào lớp ' + l + " ›</span></a>";
      }).join("") + "</div>" +
      '<div style="height:24px"></div><div class="thu-muc">' +
      '<a class="thu-muc__the mau-cn" href="#/cong-nghe/mo-phong"><span class="thu-muc__cap">Thí nghiệm ảo</span><h2>Mô phỏng Công nghệ</h2><p>' + Object.keys(CN_MP).length + ' mô phỏng: động cơ 4 kì, cổng logic, mạch chỉnh lưu…</p><span class="thu-muc__vao">Vào Mô phỏng ›</span></a>' +
      '<a class="thu-muc__the mau-cn" href="#/cong-nghe/thi-thu"><span class="thu-muc__cap">Lớp 12</span><h2>Thi thử tốt nghiệp THPT</h2><p>' + (deCN.length ? deCN.length + " đề dự đoán" : "Đề dự đoán") + ' theo cấu trúc 24 câu nhiều lựa chọn + 4 câu đúng/sai.</p><span class="thu-muc__vao">Làm đề ›</span></a></div>';
  }

  /* ----- Điều hướng ----- */
  function phanDuong() {
    let chuoi = location.hash.replace(/^#\/?/, "");
    try { chuoi = decodeURIComponent(chuoi); } catch (e) { /* giữ nguyên */ }
    const i = chuoi.indexOf("/");
    return i < 0 ? [chuoi, ""] : [chuoi.slice(0, i), chuoi.slice(i + 1)];
  }
  function veTrang() {
    const d = phanDuong(), ten = d[0], phu = d[1];
    if (ten === "") return trangChu();
    if (ten === "vat-ly") return trangMon("Vật lý", phu);
    if (ten === "tin-hoc") return trangMon("Tin học", phu);
    if (ten === "cong-nghe") return trangCongNghe(phu);
    if (ten === "hsg") return trangHSG(phu);
    if (ten === "video") return phu ? xemVideo(phu) : trangVideo();
    if (ten === "tim") return timKiem(phu);
    if (ten === "lien-he") return lienHe();
    if (ten === "lam-bai") return trangLamBai(phu);
    if (ten === "hoi-dap") return trangHoiDap();
    if (ten === "bai") return trangBai(phu);
    if (ten === "tro-choi") return trangTroChoi(phu);
    if (ten === "doc") return docTaiLieu(phu);
    if (ten === "song-ngu") return trangSongNgu(phu);
    if (ten === "thi-nghiem") return trangThiNghiem(phu);
    if (ten === "thi-nghiem-thuc-te") return trangTNThat(phu);
    if (ten === "trang-hay") return trangWebHay();
    if (ten === "xem-diem") return trangXemDiem();
    if (ten === "ket-qua") return trangKetQua();
    if (ten === "python") return trangPython();
    if (ten === "giao-vien") return window.GiaoVien ? window.GiaoVien.trang(phu) : khongThay();
    return khongThay();
  }
  function hienThi() {
    dungDongHo();
    baiThi = null;
    baiDangDoc = null;
    dungDongHoTroChoi();
    troChoi = null;
    doVui = null;
    app.innerHTML = veTrang();
    const d = phanDuong();
    let ten = d[0];
    if (ten === "lam-bai" || ten === "doc" || ten === "bai") {
      const x = (ten === "lam-bai" ? dsDe : ten === "bai" ? dsBai : dsTaiLieu).find(function (y) { return y.slug === d[1]; });
      ten = !x ? "" : d[0] === "bai" ? "song-ngu" : x.lop === "HSG" ? "hsg" : duongMon(x.mon);
    }
    if (ten === "thi-nghiem" || ten === "thi-nghiem-thuc-te") ten = "vat-ly"; /* Mô phỏng, Thí nghiệm thật nằm trong mục Vật lí */
    document.querySelectorAll(".menu a").forEach(function (a) {
      if (a.dataset.trang === ten) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (d[0] === "lam-bai" && hop()) moDe(d[1]);
    if (d[0] === "bai" && document.getElementById("bai-hoc")) moBai(d[1]);
    if (d[0] === "tro-choi" && d[1] && document.getElementById("tro-choi")) moTroChoi(d[1]);
    if (d[0] === "giao-vien" && window.GiaoVien) window.GiaoVien.sauKhiVe();
    if (d[0] === "song-ngu" || d[0] === "tim") {
      toan(app);
      if (!window.BaiHoc.coPhatAm()) app.querySelectorAll(".bh-nghe").forEach(function (n) { n.hidden = true; });
    }
    if (d[0] === "hoi-dap") {
      const f = document.getElementById("form-hoi");
      if (f) f.addEventListener("submit", guiCauHoi);
      napHoiDap();
    }
    if (d[0] === "xem-diem") ganXemDiem();
  }

  function datLocTheoDuong() {
    boLoc = { lop: "", loai: "", mon: "" };
  }

  window.addEventListener("hashchange", function () {
    datLocTheoDuong();
    hienThi();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  });

  // Ghi lại câu trả lời khi học sinh chọn hoặc gõ đáp án.
  function ghiTraLoi(e) {
    const o = e.target;
    if (!baiThi || !o.dataset || o.dataset.k === undefined) return;
    const k = o.dataset.k, tl = baiThi.traLoi;
    if (o.type === "radio" && o.dataset.y !== undefined) {
      const ds = Array.isArray(tl[k]) ? tl[k] : [];
      ds[Number(o.dataset.y)] = o.value === "1";
      tl[k] = ds;
    } else if (o.type === "radio") {
      tl[k] = Number(o.value);
    } else {
      tl[k] = o.value;
    }
    ghiBai();
    demDaLam();
  }
  app.addEventListener("change", ghiTraLoi);
  // Phím Tab trong ô viết mã Python: chèn 4 dấu cách thay vì chuyển sang ô khác.
  app.addEventListener("keydown", function (e) {
    const o = e.target;
    if (e.key !== "Tab" || e.shiftKey || !o.classList || !o.classList.contains("py-ma")) return;
    e.preventDefault();
    const dau = o.selectionStart, cuoi = o.selectionEnd;
    o.value = o.value.slice(0, dau) + "    " + o.value.slice(cuoi);
    o.selectionStart = o.selectionEnd = dau + 4;
  });
  app.addEventListener("input", function (e) {
    if (e.target.id === "tim-tu") { locTuVung(e.target.value); return; }
    if (e.target.id === "tim-tc") { locTroChoi(); return; }
    if (e.target.type === "text" || e.target.tagName === "TEXTAREA") ghiTraLoi(e);
  });
  // Tìm thuật ngữ theo cả cụm từ (không dấu), ví dụ "gia toc" khớp "gia tốc" nhưng không khớp "giao thức".
  function cumTu(q) { return boDau(q).trim().replace(/\s+/g, " "); }
  function locTuVung(q) {
    const cum = cumTu(q);
    let dem = 0;
    document.querySelectorAll("#tv-ds [data-tim]").forEach(function (o) {
      const hien = o.dataset.tim.indexOf(cum) >= 0;
      o.hidden = !hien;
      if (hien) dem++;
    });
    const o = document.getElementById("tv-dem");
    if (o) o.textContent = dem ? dem + " thuật ngữ" : "Không tìm thấy thuật ngữ phù hợp";
  }

  app.addEventListener("click", function (e) {
    const locTc = e.target.closest("[data-loc-tc]");
    if (locTc) {
      document.querySelectorAll('[data-loc-tc="' + locTc.dataset.locTc + '"]').forEach(function (b) { b.setAttribute("aria-pressed", String(b === locTc)); });
      locTroChoi();
      return;
    }
    const ngonNgu = e.target.closest("[data-ngon-ngu]");
    if (ngonNgu && baiDangDoc) {
      window.BaiHoc.ghiCheDo(ngonNgu.dataset.ngonNgu);
      veBaiDangDoc();
      const lai = app.querySelector('[data-ngon-ngu="' + ngonNgu.dataset.ngonNgu + '"]');
      if (lai) lai.focus();
      return;
    }
    const nghe = e.target.closest("[data-doc]");
    if (nghe) { window.BaiHoc.phatAm(nghe.dataset.doc); return; }
    // Từ điển thuật ngữ: che nghĩa để tự kiểm tra, bấm vào thẻ để xem nghĩa.
    if (e.target.closest("#nut-an-nghia")) {
      const ds = document.getElementById("tv-ds"), nutAn = document.getElementById("nut-an-nghia");
      const an = !ds.classList.contains("tv-ds--an");
      ds.classList.toggle("tv-ds--an", an);
      ds.querySelectorAll(".bh-the--lo").forEach(function (x) { x.classList.remove("bh-the--lo"); });
      nutAn.setAttribute("aria-pressed", String(an));
      nutAn.textContent = an ? "Đang che nghĩa: bấm vào thẻ để xem" : "Tự kiểm tra: che nghĩa";
      return;
    }
    const theTuVung = e.target.closest(".tv-ds--an .bh-the");
    if (theTuVung) { theTuVung.classList.toggle("bh-the--lo"); return; }
    // Chọn phụ đề video
    const nutPhuDe = e.target.closest("[data-phu-de]");
    if (nutPhuDe) {
      const pd = nutPhuDe.dataset.phuDe, f = document.getElementById("khung-video");
      try { localStorage.setItem("phu-de", pd); } catch (loi) { /* bỏ qua */ }
      if (f) f.src = linkNhung(f.dataset.id, pd);
      app.querySelectorAll("[data-phu-de]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === nutPhuDe)); });
      const ghi = document.getElementById("ghi-phu-de");
      if (ghi) ghi.hidden = pd !== "en";
      return;
    }
    // Đố vui từ vựng
    const dv = e.target.closest("[data-dv]");
    if (dv) { xuLyDoVui(dv.dataset.dv); return; }
    // Chạy Python
    const py = e.target.closest("[data-py]");
    if (py) {
      const v = py.dataset.py;
      if (v === "mo") {
        const pre = py.previousElementSibling, ma = pre ? pre.textContent : "";
        const o = document.createElement("div");
        o.innerHTML = khungPython(ma.replace(/\n$/, ""));
        py.replaceWith(o.firstChild);
      } else {
        const khung = py.closest(".py-khung");
        if (khung && v === "chay") chayPython(khung);
        if (khung && v === "xoa") { const k = khung.querySelector(".py-kq"); k.textContent = ""; k.hidden = true; }
      }
      return;
    }
    const mauPy = e.target.closest("[data-py-mau]");
    if (mauPy) {
      const m = MAU_PY[Number(mauPy.dataset.pyMau)], khung = app.querySelector(".py-khung");
      if (m && khung) {
        khung.querySelector(".py-ma").value = m[1];
        khung.querySelector(".py-vao").value = m[2];
        khung.querySelector(".py-vao-k").open = !!m[2];
        const k = khung.querySelector(".py-kq"); k.textContent = ""; k.hidden = true;
      }
      return;
    }
    // Xóa lịch sử làm bài: bấm hai lần để chắc chắn.
    const xoaLS = e.target.closest("[data-xoa-ls]");
    if (xoaLS) {
      if (xoaLS.dataset.xoaLs === "2") { ghiLuu(KHOA_LS, null); hienThi(); }
      else { xoaLS.dataset.xoaLs = "2"; xoaLS.textContent = "Bấm lần nữa để xóa hẳn lịch sử"; }
      return;
    }
    const tc = e.target.closest("[data-tc]");
    if (tc && troChoi) {
      const v = tc.dataset.tc;
      if (v === "chon") chonTroChoi(Number(tc.dataset.li));
      else if (v === "dung") ketThucTroChoi("dung");
      else if (v === "choi-lai") moTroChoi(troChoi.d.slug);
      else troGiup(v);
      return;
    }
    const gy = e.target.closest("[data-goiy]");
    if (gy) {
      const hopGy = gy.closest(".goi-y");
      if (hopGy) moGoiY(hopGy, gy.dataset.goiy === "het");
      return;
    }
    const viec = e.target.closest("[data-bai]");
    if (viec && baiThi) {
      const v = viec.dataset.bai;
      if (v === "batdau") batDau(false);
      else if (v === "tiep") batDau(true);
      else if (v === "nop") hoiNop();
      else if (v === "huy") document.getElementById("xac-nhan").innerHTML = "";
      else if (v === "xacnhan") nopBai();
      else if (v === "guilai") guiDiem();
      else if (v === "lamlai") { baiThi.daNop = false; baiThi.traLoi = {}; baiThi.goiDiem = null; baiThi.thuTu = null; manHinhBatDau(); window.scrollTo(0, 0); }
      return;
    }
    const cuon = e.target.closest("[data-cuon]");
    if (cuon) {
      const dich = document.getElementById(cuon.dataset.cuon);
      if (dich) dich.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const nut = e.target.closest(".chip");
    if (!nut || !nut.dataset.loc) return;
    const khoa = nut.dataset.loc, gt = nut.dataset.giatri;
    boLoc[khoa] = gt;
    hienThi();
    const lai = app.querySelector('.chip[data-loc="' + khoa + '"][data-giatri="' + gt + '"]');
    if (lai) lai.focus();
  });

  // Phím tắt dành cho thầy/cô: Ctrl + Shift + E mở Công cụ thêm bài.
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey && e.shiftKey && !e.altKey && (e.key === "E" || e.key === "e" || e.code === "KeyE")) {
      e.preventDefault();
      location.href = "them-bai.html";
    }
  });

  document.getElementById("form-tim").addEventListener("submit", function (e) {
    e.preventDefault();
    const o = document.getElementById("o-tim");
    const q = o.value.trim();
    if (q) location.hash = "#/tim/" + encodeURIComponent(q);
  });

  /* ----- Phần chung ----- */
  const ten = String(THONG_TIN.tenTrang || "");
  const cat = ten.indexOf(" - ");
  document.getElementById("logo").innerHTML = cat > 0 ? esc(ten.slice(0, cat)) + " <span>" + esc(ten.slice(cat + 3)) + "</span>" : esc(ten);
  document.getElementById("chan-ten").textContent = ten + " · " + THONG_TIN.giaoVien + " · " + THONG_TIN.truong;
  const thuGV = String(THONG_TIN.email || "").trim();
  const mxh = [["YouTube", linkAnToan(THONG_TIN.youtube)], ["Facebook", linkAnToan(THONG_TIN.facebook)], ["Email", thuGV ? "mailto:" + thuGV : ""]].filter(function (x) { return x[1]; });
  if (mxh.length) {
    const o = document.createElement("span");
    o.className = "chan-trang__mxh";
    o.innerHTML = mxh.map(function (x) {
      return x[0] === "Email" ? '<a href="' + esc(x[1]) + '">' + esc(thuGV) + "</a>" : '<a target="_blank" rel="noopener" href="' + esc(x[1]) + '">' + x[0] + " ↗</a>";
    }).join(" · ");
    document.getElementById("chan-ten").after(o);
  }
  if (THONG_TIN.thongBao) {
    document.getElementById("thong-bao").innerHTML = '<div class="bang-tin">' + esc(THONG_TIN.thongBao) + "</div>";
  }
  datLocTheoDuong();
  hienThi();
  demLuotTruyCap();
})();

// Cho trang dùng được khi mạng yếu/mất mạng (xem sw.js)
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(function () {});
