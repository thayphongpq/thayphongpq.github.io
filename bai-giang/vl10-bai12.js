/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 12. Chuyển động ném
   Nguồn:
   - PowerPoint của thầy: "Bài 12. Chuyển động  ném.pptx" (Google Drive, khoảng 141 MB) – CHƯA ĐỐI CHIẾU ĐƯỢC PowerPoint:
     công cụ đọc trả về nội dung rỗng (tệp quá lớn, nhiều video). Thay vào đó đã đọc kế hoạch bài dạy của thầy cùng thư mục
     Drive: "Bài 12. Chuyển động ném.docx" (KHBD THPT An Thới, GV Lâm Thế Phong) → tiến trình, câu hỏi khởi động (nhảy xa),
     câu hỏi SGK trang 49–53, ví dụ viên bi 4 m/s – 45°, 5 câu trắc nghiệm, bài máy bay thả hàng 490 m – 100 m/s
     lấy theo KHBD; công thức bị mất khi đọc → dựng lại theo SGK Vật lí 10 KNTT; mọi đáp số đã tính lại.
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 10, lớp học; năng lực số 1.1.NC1b, 3.1.NC1a, 3.2.NC1a; mục tiêu tích hợp AI;
     khung 3439 NLc, NLa. (KHBD ghi tuần 11 – bài giảng theo Phụ lục III: tuần 10.)
   - Trang bài học bai/vl10-b12-chuyen-dong-nem.json (tên tiếng Anh, thuật ngữ, Ví dụ 1 ném ngang 45 m – 20 m/s).
   Hình: vl10-bai12/nem-ngang.svg, vl10-bai12/nem-xien.svg (bản sao song ngữ của ../bai/hinh/vl10-b12-nem-ngang.svg,
   vl10-b12-nem-xien.svg; nhãn tiếng Anh, độ cao kí hiệu H theo SGK); vl10-bai12/goc-nem.svg (ba quỹ đạo 30°, 45°, 60°
   cùng v₀ = 20 m/s, g = 9,8 m/s² – tính bằng công thức); vl10-bai12/tha-hang.svg (máy bay thả hàng 490 m – 100 m/s).
   Video khởi động và video thí nghiệm trong PowerPoint/KHBD được thay bằng mô tả và hình (trang không dùng video).
   Quy ước: slide `them: true` = phần thêm (có thể bỏ qua); `phut` = phút dự kiến (mỗi tiết ≈ 45 phút).
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Toàn bộ tiến trình chưa đối chiếu được với PowerPoint (chỉ đối chiếu KHBD) – nếu PowerPoint có ví dụ, hình khác, nên bổ sung.
   - Kí hiệu theo SGK: độ cao ném ngang H, tầm xa L, tầm cao H (ném xiên); số thứ tự công thức (12.1), (12.2) lấy theo KHBD.
   - Bảng số liệu phân tích video (slide 18) và số liệu ném tạ 13 m/s – 2 m (slide 16) là SỐ LIỆU MINH HOẠ.
   - Đáp án câu trắc nghiệm KHBD số 3 (“hai chuyển động thành phần hợp với nhau góc …”): KHBD mất kí hiệu góc; ở đây lấy 90°.
   Rà soát 13/12/2026: đã tính lại mọi số liệu (đúng); thay hai hình tiếng Việt bằng bản song ngữ trong vl10-bai12/; thêm hình
   máy bay thả hàng (slide 17); thêm slide 9 “Thí nghiệm” (phần thêm: video bộ thí nghiệm rơi – ném ngang + mô phỏng PhET
   Projectile Motion); đánh số lại các tham chiếu slide; thêm kế hoạch bài dạy (khbd, 8 hoạt động, 2 tiết). */
window.BAI_GIANG = {
  ma: "vl10-bai12",
  tomTat: "../#/bai/bai-12-chuyen-dong-nem",
  tieuDe: { vi: "Bài 12. Chuyển động ném", en: "Lesson 12. Projectile motion" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl10-bai12.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 10 theo kế hoạch giáo dục · lớp học",
    thietBi: {
      gv: [
        { vi: "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu chiếu video và mô phỏng PhET (slide 9) hoặc dùng công cụ AI (slide 19).", en: "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the video and the PhET simulation (slide 9) or the AI tool (slide 19)." },
        { vi: "Dụng cụ thí nghiệm nhanh: viên phấn, máy bay giấy (khởi động); cục tẩy, nắp chai, khay cát; ba viên bi cùng cỡ (sắt, thuỷ tinh, gỗ), tấm kính, thước (HĐ 1, HĐ 2 trang 51); bộ thí nghiệm ném ngang của trường nếu có.", en: "Quick demo kit: chalk, a paper plane (warm-up); an eraser, a bottle cap, a sand tray; three balls of the same size (steel, glass, wood), a glass plate, a ruler (Activities 1 and 2, p. 51); the school's projectile set if available." },
        { vi: "Phiếu học tập (bảng hai chuyển động thành phần, bài tập máy bay thả hàng); bảng số liệu phân tích video in sẵn.", en: "Worksheets (the two component motions, the aid-drop problem); a printed video-analysis data table." }
      ],
      hs: [
        { vi: "SGK Vật lí 10 (Kết nối tri thức), máy tính cầm tay, thước kẻ, vở ghi.", en: "Physics 10 textbook, calculator, ruler, notebook." },
        { vi: "Ôn Bài 10 (rơi tự do), Bài 8–9 (chuyển động biến đổi, gia tốc); đọc trước Bài 12; mỗi nhóm một điện thoại quay video nếu được phép (phần năng lực số, dự án).", en: "Review Lesson 10 (free fall) and Lessons 8–9 (acceleration); read Lesson 12; one phone per group to film, if allowed (digital skills, project)." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: mục tiêu và khởi động “nhảy xa”", en: "Warm-up: the long jump" }, slide: [1, 4], tiet: 1,
        mucTieu: { vi: "Tạo hứng thú; nêu vấn đề: những yếu tố nào quyết định thành tích nhảy xa (vận tốc đầu, góc ném).", en: "Spark interest; raise the question: what decides how far a long jumper goes (initial speed, launch angle)." },
        noiDung: { vi: "Mục tiêu bài học, năng lực số và AI; viên phấn rơi khỏi mép bàn, máy bay giấy; câu hỏi mở đầu SGK về nhảy xa.", en: "Objectives, digital skills and AI; chalk falling off a desk, a paper plane; the textbook's long-jump question." },
        sanPham: { vi: "Dự đoán của học sinh (tốc độ chạy đà, góc giậm nhảy) ghi ở góc bảng.", en: "Students' predictions (run-up speed, take-off angle) written in a corner of the board." },
        toChuc: {
          chuyenGiao: "GV giới thiệu bài, mục tiêu và năng lực số (slide 1–3, khoảng 4 phút); đẩy viên phấn khỏi mép bàn, ném máy bay giấy, nêu câu hỏi nhảy xa (slide 4).",
          thucHien: "Học sinh quan sát đường đi của vật, thảo luận cặp đôi 1 phút, chọn đáp án dự đoán.",
          baoCao: "Hai, ba học sinh nêu dự đoán; GV ghi lên góc bảng.",
          ketLuan: "GV chưa chốt đúng sai, nêu: bài học sẽ cho công cụ để trả lời; cuối bài (slide 22) quay lại kiểm chứng."
        } },
      { ten: { vi: "Hình thành kiến thức I: chuyển động ném ngang", en: "Horizontal projectile motion" }, slide: [5, 9], tiet: 1,
        mucTieu: { vi: "Mô tả được chuyển động ném ngang; phân tích thành hai chuyển động thành phần độc lập; rút ra t = √(2H/g), L = v₀√(2H/g), v khi chạm đất; đề xuất và thực hiện phương án kiểm tra kết luận.", en: "Describe horizontal projection; split it into two independent motions; derive t = √(2H/g), L = v₀√(2H/g) and the landing velocity; plan and carry out tests of the conclusions." },
        noiDung: { vi: "Thí nghiệm hai viên bi (Hình 12.1, 12.2); bảng hai chuyển động thành phần theo Ox, Oy; công thức (12.1), (12.2); kết luận 1, 2; HĐ 1, HĐ 2 trang 51; video và mô phỏng PhET (slide 9, phần thêm).", en: "The two-ball experiment (Figures 12.1, 12.2); the table of the two motions along Ox and Oy; formulas (12.1), (12.2); conclusions 1 and 2; Activities 1 and 2 on p. 51; the video and PhET simulation (slide 9, optional)." },
        sanPham: { vi: "Phiếu học tập hoàn chỉnh bảng Ox – Oy; công thức t, L, v; phương án thí nghiệm 3 bước của nhóm; nhận xét: tầm xa không phụ thuộc khối lượng.", en: "The completed Ox–Oy table; the formulas for t, L and v; each group's three-step plan; the finding that the range does not depend on mass." },
        toChuc: {
          chuyenGiao: "GV làm (hoặc mô tả) thí nghiệm hai viên bi, hỏi câu 1, 2 trang 49 (slide 5); giao phiếu học tập phân tích hai chuyển động thành phần (slide 6); hướng dẫn rút ra công thức (slide 7); giao nhóm 4 người đề xuất phương án kiểm tra kết luận 1, 2 (slide 8); nếu có mạng, chiếu video và mô phỏng PhET (slide 9).",
          thucHien: "Học sinh lắng nghe tiếng chạm đất, quan sát ảnh hoạt nghiệm; hoàn thành bảng theo cặp; nhóm viết phương án 3 bước; dự đoán tầm xa rồi kiểm tra bằng thí nghiệm trên bàn GV hoặc mô phỏng.",
          baoCao: "Đại diện cặp đọc kết quả bảng Ox – Oy; hai nhóm trình bày phương án; lớp chọn đáp án câu hỏi về ba viên bi.",
          ketLuan: "GV chốt: ném ngang = thẳng đều theo phương ngang + rơi tự do theo phương thẳng đứng; t chỉ phụ thuộc H; L = v₀√(2H/g) tăng theo v₀ và H, không phụ thuộc khối lượng; quỹ đạo là nửa parabol."
        } },
      { ten: { vi: "Luyện tập: bài tập ném ngang", en: "Practice: horizontal projection" }, slide: [10, 11], tiet: 1,
        mucTieu: { vi: "Vận dụng công thức tính thời gian rơi, tầm xa, vận tốc khi chạm đất của vật ném ngang.", en: "Use the formulas for the time of flight, range and landing velocity." },
        noiDung: { vi: "Ví dụ ném ngang từ độ cao 45 m với v₀ = 20 m/s; câu hỏi nhanh về ném ngang.", en: "Example: a horizontal throw from 45 m at 20 m/s; quick questions." },
        sanPham: { vi: "Lời giải ví dụ trong vở (t = 3 s, L = 60 m…); đáp án câu hỏi nhanh.", en: "The worked example in notebooks (t = 3 s, L = 60 m…); answers to the quick questions." },
        toChuc: {
          chuyenGiao: "GV giao ví dụ (slide 10), yêu cầu học sinh tự giải 3 phút trước khi xem lời giải; tổ chức câu hỏi nhanh (slide 11).",
          thucHien: "Học sinh làm cá nhân, so kết quả với bạn bên cạnh; chọn đáp án câu hỏi nhanh.",
          baoCao: "Một học sinh lên bảng trình bày; lớp giơ tay chọn đáp án.",
          ketLuan: "GV chốt các bước giải: chọn hệ trục → tính t từ H → tính L, vₓ, v_y → v; nhắc đơn vị và làm tròn; giao đọc trước phần ném xiên."
        } },
      { ten: { vi: "Hình thành kiến thức II–III: chuyển động ném xiên và ứng dụng", en: "Oblique projectile motion and applications" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Mô tả được chuyển động ném xiên; phân tích thành hai chuyển động thành phần; rút ra công thức tầm cao H, tầm xa L; nhận ra góc 45° cho tầm xa lớn nhất (cùng độ cao ném và rơi); nêu ứng dụng trong thể thao, cứu hộ, kĩ thuật.", en: "Describe oblique projection; split it into two motions; derive the maximum height H and range L; see that 45° gives the longest range (same launch and landing height); give applications in sport, rescue work and engineering." },
        noiDung: { vi: "Ví dụ ném xiên; phân tích v₀ₓ = v₀cos α, v₀y = v₀sin α; H = v₀²sin²α/(2g), L = v₀²sin 2α/g; ba quỹ đạo 30°, 45°, 60°; bài tập SGK trang 53 (viên bi 4 m/s, 45°); ứng dụng và ví dụ ném tạ.", en: "Examples; v₀ₓ = v₀cos α, v₀y = v₀sin α; H = v₀²sin²α/(2g), L = v₀²sin 2α/g; trajectories at 30°, 45°, 60°; the textbook problem on p. 53 (a marble at 4 m/s, 45°); applications and the shot-put example." },
        sanPham: { vi: "Bảng hai chuyển động thành phần của ném xiên; công thức H, L; lời giải bài tập trang 53; nhận xét về góc ném tối ưu.", en: "The table of the two motions; the formulas for H and L; the solution to the p. 53 problem; a conclusion on the best launch angle." },
        toChuc: {
          chuyenGiao: "GV nêu ví dụ ném xiên, hỏi trắc nghiệm nhanh (slide 12); giao nhóm phân tích hai chuyển động thành phần theo gợi ý tương tự ném ngang (slide 13); hướng dẫn rút ra H, L và so sánh ba góc ném (slide 14); giao bài tập trang 53 (slide 15); giới thiệu ứng dụng (slide 16).",
          thucHien: "Học sinh thảo luận nhóm, hoàn thành bảng; tính H, L cho ba góc ném rồi so với hình; giải bài tập trang 53 theo cặp.",
          baoCao: "Đại diện nhóm trình bày bảng phân tích; một học sinh trình bày lời giải bài tập; lớp nhận xét.",
          ketLuan: "GV chốt: ném xiên = thẳng đều theo phương ngang + ném lên (gia tốc −g) theo phương thẳng đứng; tại đỉnh v = v₀cos α ≠ 0; cùng v₀, góc 45° cho L lớn nhất, hai góc phụ nhau cho cùng L; thực tế có sức cản và điểm ném cao hơn nên góc tốt nhất thường nhỏ hơn 45°."
        } },
      { ten: { vi: "Luyện tập: máy bay thả hàng cứu trợ", en: "Practice: dropping aid from a plane" }, slide: [17, 17], tiet: 2,
        mucTieu: { vi: "Vận dụng công thức ném ngang vào bài toán thực tế; biết cần thả hàng trước khi tới mục tiêu.", en: "Apply the horizontal-projection formulas to a real problem; see why the aid must be released before the target." },
        noiDung: { vi: "Bài tập 1 (KHBD): máy bay bay ngang ở độ cao 490 m, 100 m/s thả gói hàng: t = 10 s, L = 1 000 m, v ≈ 140 m/s.", en: "Problem 1: a plane at 490 m and 100 m/s drops a package: t = 10 s, L = 1 000 m, v ≈ 140 m/s." },
        sanPham: { vi: "Lời giải trong vở; câu trả lời “gói hàng luôn ở ngay dưới máy bay”.", en: "Solutions in notebooks; the answer “the package stays right below the plane”." },
        toChuc: {
          chuyenGiao: "GV chiếu đề bài và hình máy bay thả hàng (slide 17), giao giải cá nhân trong 4 phút.",
          thucHien: "Học sinh giải vào vở; GV đi quanh hỗ trợ học sinh yếu.",
          baoCao: "Ba học sinh lần lượt trình bày ý a, b, c.",
          ketLuan: "GV chốt đáp số, nhấn mạnh: gói hàng có vận tốc ngang bằng máy bay nên phải thả trước làng một đoạn bằng tầm xa L."
        } },
      { ten: { vi: "Năng lực số và tích hợp AI: phân tích video, AI và góc ném tối ưu", en: "Digital skills and AI" }, slide: [18, 19], tiet: 2,
        mucTieu: { vi: "Biết dùng phần mềm phân tích video theo dõi vật và khớp số liệu với mô hình (3.2.NC1a, NLc); dùng công cụ AI hỗ trợ chọn góc ném, tìm kiếm, lọc và kiểm chứng thông tin (NLa, 1.1.NC1b).", en: "Use video-analysis software to track an object and fit the data with a model; use an AI tool to help choose the launch angle, and search, filter and check information." },
        noiDung: { vi: "Các bước quay video, đặt tỉ lệ, theo dõi tự động, xuất bảng x(t), y(t) (số liệu minh hoạ v₀ = 2,0 m/s, g = 9,8 m/s²); hỏi AI về góc ném tối ưu và kiểm chứng bằng công thức (≈ 42° khi điểm ném cao 2 m).", en: "Filming, setting the scale, auto-tracking, exporting x(t) and y(t) (illustrative data v₀ = 2.0 m/s, g = 9.8 m/s²); asking AI about the best launch angle and checking it with the formula (≈ 42° from a height of 2 m)." },
        sanPham: { vi: "Kết quả v₀, g tính từ bảng số liệu; nhận xét của nhóm về câu trả lời của AI (đúng ở điều kiện nào, cần kiểm chứng gì).", en: "v₀ and g from the data table; each group's comments on the AI's answer (when it is right, what to check)." },
        toChuc: {
          chuyenGiao: "GV giới thiệu quy trình phân tích video và bảng số liệu (slide 18); giao nhóm đặt câu hỏi cho công cụ AI (hoặc đọc câu trả lời mẫu) rồi kiểm chứng (slide 19).",
          thucHien: "Học sinh tính v₀ từ Δx, g từ y/t²; nhóm so sánh câu trả lời của AI với công thức và nguồn tin cậy.",
          baoCao: "Hai nhóm báo cáo kết quả tính và nhận xét về câu trả lời của AI.",
          ketLuan: "GV chốt: phần mềm và AI là công cụ hỗ trợ; kết quả phải được kiểm chứng bằng mô hình vật lí và số liệu đo; giao quay video ném ở nhà."
        } },
      { ten: { vi: "Củng cố (phần thêm): trắc nghiệm và trò chơi hộp quà", en: "Review (optional): quiz and mystery boxes" }, slide: [20, 21], tiet: 2,
        mucTieu: { vi: "Củng cố khái niệm, công thức ném ngang, ném xiên; rèn tính toán nhanh.", en: "Consolidate the ideas and formulas of horizontal and oblique projection; practise quick calculations." },
        noiDung: { vi: "5 câu trắc nghiệm theo KHBD; trò chơi hộp quà bí mật với các câu hỏi tính nhanh.", en: "Five quiz questions; the mystery-box game with quick calculations." },
        sanPham: { vi: "Đáp án đúng của học sinh; điểm thưởng của các nhóm.", en: "Students' answers; points for each group." },
        toChuc: {
          chuyenGiao: "Nếu còn thời gian, GV tổ chức trắc nghiệm (slide 20) và trò chơi hộp quà (slide 21); thiếu giờ thì giao về nhà.",
          thucHien: "Học sinh trả lời cá nhân hoặc theo nhóm, giơ thẻ đáp án.",
          baoCao: "Nhóm chọn hộp, trả lời; lớp nhận xét.",
          ketLuan: "GV chữa câu sai nhiều, nhắc lại công thức tương ứng."
        } },
      { ten: { vi: "Vận dụng: dự án “Ném xa nhất, cao nhất”, tổng kết và nhiệm vụ về nhà", en: "Applying: project, summary and homework" }, slide: [22, 25], tiet: 2,
        mucTieu: { vi: "Trả lời câu hỏi mở đầu về nhảy xa; vận dụng kiến thức vào dự án tìm điều kiện ném vật đạt độ cao, tầm xa lớn nhất; tổng kết bài; dùng thuật ngữ tiếng Anh.", en: "Answer the opening long-jump question; plan a project to find how to throw highest and farthest; sum up the lesson; use the English terms." },
        noiDung: { vi: "Quay lại dự đoán ở slide 4; giao dự án nhóm (dụng cụ tự tạo, quay video, poster điện tử – 3.1.NC1a); ghép thẻ thuật ngữ (phần thêm); tổng kết và bài tập về nhà.", en: "Back to the predictions on slide 4; the group project (home-made launcher, video, digital poster); matching the terms (optional); summary and homework." },
        sanPham: { vi: "Kế hoạch dự án của nhóm, hạn nộp báo cáo; sơ đồ tổng kết; bài tập về nhà.", en: "Each group's project plan and deadline; the summary; homework." },
        toChuc: {
          chuyenGiao: "GV nhắc lại dự đoán ở góc bảng, hỏi lại câu nhảy xa và giao dự án (slide 22); nếu còn thời gian cho ghép thẻ (slide 23); tổng kết và giao nhiệm vụ về nhà (slide 24–25).",
          thucHien: "Học sinh đối chiếu dự đoán với kết luận đã học; tự chọn nhóm, phân công nhiệm vụ dự án; ghi nhiệm vụ về nhà.",
          baoCao: "Một học sinh trả lời lại câu hỏi nhảy xa (vận tốc chạy đà và góc giậm nhảy); nhóm trưởng báo phân công.",
          ketLuan: "GV xác nhận đáp án mở đầu, nêu tiêu chí đánh giá dự án và hạn nộp; nhận xét tiết học."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương II. Động học", en: "Chapter 2. Kinematics" },
      tieu: { vi: "Bài 12. Chuyển động ném", en: "Lesson 12. Projectile motion" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 10 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 10 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we start Lesson 12: projectile motion.", "Chào cả lớp. Hôm nay chúng ta học Bài 12: Chuyển động ném."],
        ["A ball, a javelin, a jump in sport: they all move like projectiles.", "Quả bóng, cây lao, cú nhảy trong thể thao: đều chuyển động như vật bị ném."],
        ["We will learn how to find how long they fly and how far they go.", "Chúng ta sẽ học cách tìm thời gian bay và tầm xa của chúng."]
      ],
      lenh: [["Open your textbooks to Lesson 12, please.", "Các em mở sách đến Bài 12."], ["Take out a calculator.", "Các em lấy máy tính cầm tay ra."]],
      tu: [["projectile motion", "/prəˈdʒektaɪl ˈməʊʃn/", "chuyển động ném"], ["projectile", "/prəˈdʒektaɪl/", "vật bị ném"], ["trajectory", "/trəˈdʒektəri/", "quỹ đạo"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 10). Tiết 1: khởi động (nhảy xa), I. Chuyển động ném ngang: thí nghiệm, phân tích, thời gian rơi, tầm xa, thí nghiệm kiểm tra, thí nghiệm ảo và video (slide 9, phần thêm), ví dụ, câu hỏi nhanh (slide 1–11). Tiết 2: II. Chuyển động ném xiên: phân tích, tầm cao, tầm xa, ví dụ SGK trang 53, ứng dụng, hoạt động phân tích video và AI, luyện tập, vận dụng (slide 12–25). Thiếu giờ: thí nghiệm (slide 9), trắc nghiệm (slide 20), hộp quà (slide 21) và ghép thẻ (slide 23) bỏ qua; dự án (slide 22) giao về nhà. Tiến trình bám theo KHBD Bài 12 của thầy (PowerPoint chưa đọc được)."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Mô tả được đặc điểm của chuyển động ném ngang và ném xiên.", en: "Describe horizontal and oblique projectile motion." },
          { vi: "Phân tích chuyển động phức tạp thành hai chuyển động thành phần độc lập theo Ox (nằm ngang) và Oy (thẳng đứng).", en: "Split a complex motion into two independent motions along Ox (horizontal) and Oy (vertical)." },
          { vi: "Viết được các phương trình thành phần của lực, gia tốc, vận tốc và phương trình toạ độ.", en: "Write the component equations of force, acceleration and velocity, and the position equations." },
          { vi: "Xác định thời gian rơi, tầm xa L và tầm cao (độ cao cực đại) H.", en: "Find the time of flight, the range L and the maximum height H." }
        ], so: true },
        { p: { vi: "**Năng lực**: dùng phương pháp toạ độ giải bài toán chuyển động trong trọng trường; thực hiện dự án tìm điều kiện ném (ném tạ, ném lao, bóng rổ) để đạt độ cao hoặc tầm xa lớn nhất; vận dụng vào đời sống, kĩ thuật.", en: "**Skills**: use coordinates to solve motion problems under gravity; do a project to find how to throw (shot put, javelin, basketball) for the greatest height or range; apply it in real life and technology." } },
        { p: { vi: "**Phẩm chất**: hứng thú tìm tòi, liên hệ thực tế; trung thực, khách quan khi quan sát thí nghiệm và thu thập số liệu.", en: "**Attitudes**: be curious and link physics to real life; be honest and objective when you observe and collect data." } }
      ],
      giang: [
        ["Here are our objectives for these two periods.", "Đây là mục tiêu của hai tiết học."],
        ["The key idea: we split one motion into two simple motions.", "Ý chính: tách một chuyển động thành hai chuyển động đơn giản."]
      ],
      hoiGV: [["Which two simple motions have we learnt so far?", "Đến nay ta đã học hai chuyển động đơn giản nào?", "Uniform motion and free fall / uniformly accelerated motion (thẳng đều, rơi tự do)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["horizontal", "/ˌhɒrɪˈzɒntl/", "nằm ngang"], ["oblique", "/əˈbliːk/", "xiên"], ["range", "/reɪndʒ/", "tầm xa"], ["maximum height", "/ˈmæksɪməm haɪt/", "tầm cao"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý."
    },

    /* ===== 3. Năng lực số và AI ===== */
    {
      phut: 2,
      hd: { vi: "Năng lực số và AI · Digital skills and AI", en: "Digital skills and AI" },
      tieu: { vi: "Năng lực số và AI trong bài", en: "Digital skills and AI in this lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em làm gì", en: "What you do" }],
          hang: [
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm, lọc thông tin, hình ảnh, video về ném tạ, ném lao, bóng rổ.", en: "Search and filter information, pictures and videos about the shot put, the javelin and basketball." }],
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Tạo slide, poster điện tử trình bày kết quả nghiên cứu điều kiện ném xa nhất, cao nhất.", en: "Make slides or a digital poster to show your results on how to throw farthest or highest." }],
            [{ vi: "3.2.NC1a", en: "3.2.NC1a" }, { vi: "Dùng phần mềm phân tích video (Coach, Analise…) đưa dữ liệu từ video vào mô hình toán học để xác định quỹ đạo.", en: "Use video analysis software (Coach, Analise…) to put data from a video into a mathematical model of the trajectory." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Dùng phần mềm tự động theo dõi (tracking) vật và tích hợp dữ liệu vào mô hình toán học.", en: "Use software that tracks the object automatically and puts the data into a mathematical model." }],
            [{ vi: "NLa", en: "NLa" }, { vi: "Phân tích cách công cụ AI giúp con người chọn góc ném, vận tốc đầu tối ưu trong thể thao, kĩ thuật.", en: "Analyse how AI tools help people choose the best launch angle and initial speed in sport and technology." }]
          ]
        } }
      ],
      giang: [
        ["A phone camera and free software can track a flying ball.", "Camera điện thoại và phần mềm miễn phí có thể theo dõi quả bóng đang bay."],
        ["AI can predict a trajectory, but we check it with physics.", "AI có thể dự đoán quỹ đạo, nhưng ta kiểm chứng bằng vật lí."]
      ],
      hoiGV: [["Have you seen ball-tracking lines on TV in football or tennis?", "Em đã thấy đường theo dõi bóng trên TV trong bóng đá hay quần vợt chưa?", "Yes – computers track the ball from cameras (có – máy tính theo dõi bóng từ camera)."]],
      tu: [["video analysis", "/ˈvɪdiəʊ əˈnæləsɪs/", "phân tích video"], ["tracking", "/ˈtrækɪŋ/", "theo dõi (bám vật)"], ["model", "/ˈmɒdl/", "mô hình"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu AI, khung 3439 NLc, NLa). Thực hiện ở slide 18 (phân tích video – 3.2.NC1a, NLc), slide 19 (AI và góc ném tối ưu – NLa, 1.1.NC1b) và slide 22 (dự án, poster – 3.1.NC1a)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Nhảy xa: điều gì quyết định thành tích?", en: "Long jump: what decides how far you jump?" },
      khoi: [
        { ds: [
          { vi: "Thầy/cô đẩy viên phấn trượt khỏi mép bàn; ném một chiếc máy bay giấy. Quan sát đường đi của chúng.", en: "The teacher pushes a piece of chalk off the edge of the desk and throws a paper plane. Watch their paths." },
          { vi: "**Câu hỏi mở đầu (SGK):** Nhảy xa là một ví dụ về chuyển động ném. Theo em, những yếu tố nào có tính quyết định đến thành tích nhảy của vận động viên?", en: "**Opening question (textbook):** The long jump is an example of projectile motion. What factors decide how far an athlete jumps?" }
        ] },
        { hoi: {
          cau: { vi: "Dự đoán: yếu tố nào ảnh hưởng nhiều nhất đến thành tích nhảy xa?", en: "Predict: which factors matter most in the long jump?" },
          chon: [
            { vi: "Tốc độ chạy đà và góc giậm nhảy", en: "The run-up speed and the take-off angle" },
            { vi: "Màu áo của vận động viên", en: "The colour of the athlete's shirt" },
            { vi: "Chỉ có chiều cao của vận động viên", en: "Only the height of the athlete" }
          ],
          dung: 0,
          giai: { vi: "Theo KHBD: tốc độ chạy đà (vận tốc đầu) và góc giậm nhảy (góc ném). Cuối bài ta quay lại kiểm chứng.", en: "The run-up speed (initial velocity) and the take-off angle (launch angle). We will check this at the end of the lesson." }
        } }
      ],
      giang: [
        ["Watch the chalk. It leaves the desk and falls in a curve.", "Nhìn viên phấn. Nó rời bàn và rơi theo một đường cong."],
        ["What decides how far a long jumper goes? Make a guess.", "Điều gì quyết định vận động viên nhảy xa được bao xa? Hãy đoán."],
        ["Keep your answer. We will check it at the end of the lesson.", "Giữ câu trả lời. Cuối bài ta sẽ kiểm tra lại."]
      ],
      hoiGV: [
        ["Is the path of the chalk straight or curved?", "Đường đi của viên phấn thẳng hay cong?", "Curved (cong) – a parabola."],
        ["Can you name other examples of projectile motion?", "Em kể thêm ví dụ về chuyển động ném?", "A basketball shot, a volleyball serve, water from a hose (ném bóng rổ, giao bóng chuyền, tia nước)."]
      ],
      lenh: [["Watch carefully.", "Quan sát kĩ."], ["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh một phút."]],
      tu: [["long jump", "/ˈlɒŋ dʒʌmp/", "nhảy xa"], ["run-up", "/ˈrʌn ʌp/", "chạy đà"], ["take-off angle", "/ˈteɪk ɒf ˈæŋɡl/", "góc giậm nhảy"]],
      meo: "Theo KHBD của thầy, hoạt động khởi động: đẩy viên phấn rơi khỏi bàn, ném máy bay giấy; câu hỏi mở đầu về nhảy xa; dự kiến trả lời: tốc độ chạy đà và góc giậm nhảy. Video AI khởi động trong KHBD được thay bằng thao tác thật (trang không dùng video). Ghi các dự đoán lên góc bảng để slide 22 quay lại xác nhận."
    },

    /* ===== 5. Ném ngang: khái niệm, thí nghiệm ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Chuyển động ném ngang", en: "Period 1 · I. Horizontal projectile motion" },
      tieu: { vi: "Ném ngang là gì? Thí nghiệm hai viên bi", en: "What is horizontal projection? The two-ball experiment" },
      khoi: [
        { p: { vi: "**Chuyển động ném ngang**: vật được ném từ độ cao H với vận tốc đầu v⃗₀ theo **phương nằm ngang**, chỉ chịu tác dụng của trọng lực (bỏ qua sức cản không khí).", en: "**Horizontal projectile motion**: an object is thrown from a height H with an initial velocity v⃗₀ that is **horizontal**; only gravity acts on it (we ignore air resistance)." } },
        { p: { vi: "**Thí nghiệm:** cùng một độ cao, cùng lúc thả rơi viên bi B và ném ngang viên bi A. Ảnh hoạt nghiệm (Hình 12.1, 12.2 SGK) ghi vị trí hai bi sau những khoảng thời gian bằng nhau.", en: "**Experiment:** from the same height and at the same moment, ball B is dropped and ball A is thrown horizontally. A multi-flash photo (textbook Figures 12.1, 12.2) shows the two balls after equal time intervals." } },
        { ds: [
          { vi: "Câu 1 (tr. 49): Hai viên bi có chạm đất cùng lúc không? → **Có**.", en: "Question 1 (p. 49): Do the two balls hit the ground at the same time? → **Yes**." },
          { vi: "Câu 2 (tr. 49): Sau những khoảng thời gian bằng nhau, vị trí theo phương thẳng đứng của hai bi **như nhau** → theo phương thẳng đứng, bi A **rơi tự do**.", en: "Question 2 (p. 49): After equal time intervals, the two balls are always at **the same height** → vertically, ball A is **in free fall**." },
          { vi: "Chuyển động theo phương ngang **không ảnh hưởng** chuyển động theo phương thẳng đứng: hai chuyển động thành phần **độc lập**.", en: "The horizontal motion **does not affect** the vertical motion: the two component motions are **independent**." }
        ] }
      ],
      giang: [
        ["One ball is dropped. The other ball is thrown horizontally at the same time.", "Một viên bi được thả rơi. Viên kia được ném ngang cùng lúc."],
        ["Which ball hits the ground first? Listen: one sound only. They land together.", "Viên nào chạm đất trước? Nghe này: chỉ một tiếng. Chúng chạm đất cùng lúc."],
        ["So the vertical motion of the thrown ball is free fall.", "Vậy chuyển động theo phương thẳng đứng của viên bi bị ném là rơi tự do."]
      ],
      hoiGV: [
        ["Does the horizontal speed change the falling time?", "Vận tốc theo phương ngang có làm thay đổi thời gian rơi không?", "No (không)."],
        ["How can you hear that they land together?", "Làm sao nghe được hai bi chạm đất cùng lúc?", "We hear only one sound (chỉ nghe một tiếng chạm)."]
      ],
      lenh: [["Look at Figure 12.2 in your textbook.", "Xem Hình 12.2 trong sách."], ["Listen carefully.", "Lắng nghe kĩ."]],
      tu: [["multi-flash photo", "/ˌmʌlti ˈflæʃ ˈfəʊtəʊ/", "ảnh hoạt nghiệm"], ["independent", "/ˌɪndɪˈpendənt/", "độc lập"], ["initial velocity", "/ɪˈnɪʃl vəˈlɒsəti/", "vận tốc đầu"]],
      meo: "Theo KHBD, Nhiệm vụ 1: khái niệm ném ngang, video thí nghiệm hai viên bi, câu hỏi 1 và 2 trang 49 SGK, nhận xét từ ảnh hoạt nghiệm Hình 12.1, 12.2. Không dùng video: làm thí nghiệm thật (thước kẻ gạt hai viên bi ở mép bàn, hoặc bộ thí nghiệm ném ngang của trường) và cho học sinh nghe tiếng chạm đất."
    },

    /* ===== 6. Phân tích ném ngang ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Chuyển động ném ngang", en: "Period 1 · I. Horizontal projectile motion" },
      tieu: { vi: "Phân tích ném ngang thành hai chuyển động thành phần", en: "Splitting horizontal projection into two motions" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai12/nem-ngang.svg", w: 520, h: 480, alt: "Quỹ đạo ném ngang và hai chuyển động thành phần",
              chu: { vi: "v₀ = 10 m/s, H = 20 m, g = 10 m/s²: Δx đều nhau, Δy tăng dần.", en: "v₀ = 10 m/s, H = 20 m, g = 10 m/s²: equal Δx, growing Δy." } } ],
          [ { p: { vi: "Hệ trục: O tại điểm ném, Ox nằm ngang theo v⃗₀, Oy thẳng đứng **hướng xuống**; t = 0 lúc ném.", en: "Axes: O at the launch point, Ox horizontal along v⃗₀, Oy vertical and **pointing down**; t = 0 at launch." } },
            { bang: {
              dau: [{ vi: "", en: "" }, { vi: "Theo Ox", en: "Along Ox" }, { vi: "Theo Oy", en: "Along Oy" }],
              hang: [
                [{ vi: "Lực", en: "Force" }, { vi: "Fₓ = 0", en: "Fₓ = 0" }, { vi: "F_y = P = mg", en: "F_y = P = mg" }],
                [{ vi: "Gia tốc", en: "Acceleration" }, { vi: "aₓ = 0", en: "aₓ = 0" }, { vi: "a_y = g", en: "a_y = g" }],
                [{ vi: "Vận tốc", en: "Velocity" }, { vi: "vₓ = v₀", en: "vₓ = v₀" }, { vi: "v_y = g·t", en: "v_y = g·t" }],
                [{ vi: "Toạ độ", en: "Position" }, { vi: "x = v₀·t", en: "x = v₀·t" }, { vi: "y = ½·g·t²", en: "y = ½·g·t²" }],
                [{ vi: "Tính chất", en: "Type" }, { vi: "thẳng đều", en: "uniform motion" }, { vi: "rơi tự do", en: "free fall" }]
              ]
            } },
            { p: { vi: "Khử t: **y = g·x² / (2v₀²)** → quỹ đạo là **nửa đường parabol**.", en: "Remove t: **y = g·x² / (2v₀²)** → the trajectory is **half a parabola**." } } ]
        ] }
      ],
      giang: [
        ["We use two axes: x horizontal and y vertical, pointing down.", "Ta dùng hai trục: x nằm ngang, y thẳng đứng hướng xuống."],
        ["Along x there is no force, so the motion is uniform.", "Theo x không có lực, nên chuyển động là thẳng đều."],
        ["Along y there is gravity, so the object is in free fall.", "Theo y có trọng lực, nên vật rơi tự do."]
      ],
      hoiGV: [
        ["Remind me: what are the features of free fall?", "Nhắc lại: đặc điểm của rơi tự do là gì?", "Vertical, downwards, uniformly accelerated, same g for all objects at one place (thẳng đứng, từ trên xuống, nhanh dần đều, cùng gia tốc g)."],
        ["In the figure, why are the Δx equal?", "Trên hình, vì sao các Δx bằng nhau?", "Horizontal motion is uniform: vₓ = v₀ is constant (vₓ không đổi)."]
      ],
      lenh: [["Copy the table into your notebook.", "Chép bảng vào vở."]],
      tu: [["component", "/kəmˈpəʊnənt/", "thành phần"], ["parabola", "/pəˈræbələ/", "đường parabol"], ["uniform motion", "/ˈjuːnɪfɔːm ˈməʊʃn/", "chuyển động thẳng đều"]],
      meo: "Theo KHBD, Nhiệm vụ 2: lí do phân tích thành 2 chuyển động thành phần; (1) thành phần thẳng đứng – rơi tự do (CH1 nhắc lại đặc điểm rơi tự do); (2) thành phần nằm ngang (Hình 12.3, 12.4) – thẳng đều. Bảng lực – gia tốc – vận tốc – toạ độ theo yêu cầu Phụ lục I “viết được các phương trình thành phần của lực, gia tốc, vận tốc và phương trình toạ độ”. Hình dùng lại từ trang bài học (nhãn tiếng Việt; ở đó độ cao kí hiệu h)."
    },

    /* ===== 7. Thời gian rơi, tầm xa ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Chuyển động ném ngang", en: "Period 1 · I. Horizontal projectile motion" },
      tieu: { vi: "Thời gian rơi, tầm xa và vận tốc khi chạm đất", en: "Time of flight, range and landing velocity" },
      khoi: [
        { ghiNho: [
          { vi: "Thời gian rơi (12.1): **t = √(2H / g)** – chỉ phụ thuộc độ cao H, **không phụ thuộc v₀**.", en: "Time of flight (12.1): **t = √(2H / g)** – it depends only on the height H, **not on v₀**." },
          { vi: "Tầm xa (12.2): **L = v₀·t = v₀·√(2H / g)**", en: "Range (12.2): **L = v₀·t = v₀·√(2H / g)**" },
          { vi: "Vận tốc khi chạm đất: vₓ = v₀; v_y = g·t → **v = √(v₀² + (g·t)²) = √(v₀² + 2gH)**", en: "Landing velocity: vₓ = v₀; v_y = g·t → **v = √(v₀² + (g·t)²) = √(v₀² + 2gH)**" }
        ] },
        { ds: [
          { vi: "**Kết luận 1:** Cùng độ cao, vật nào được ném với vận tốc lớn hơn thì có tầm xa lớn hơn.", en: "**Conclusion 1:** From the same height, the object thrown faster has a longer range." },
          { vi: "**Kết luận 2:** Cùng vận tốc ném, vật nào được ném ở độ cao lớn hơn thì có tầm xa lớn hơn.", en: "**Conclusion 2:** With the same speed, the object thrown from a greater height has a longer range." }
        ] },
        { hoi: {
          cau: { vi: "Từ cùng một độ cao, ném ngang bi X với 2 m/s và bi Y với 4 m/s. So sánh thời gian rơi.", en: "From the same height, ball X is thrown horizontally at 2 m/s and ball Y at 4 m/s. Compare their falling times." },
          chon: [{ vi: "Bằng nhau", en: "They are equal" }, { vi: "Bi Y rơi lâu gấp đôi", en: "Y takes twice as long" }, { vi: "Bi X rơi lâu gấp đôi", en: "X takes twice as long" }],
          dung: 0,
          giai: { vi: "t = √(2H/g) không phụ thuộc v₀; bi Y chỉ bay xa gấp đôi.", en: "t = √(2H/g) does not depend on v₀; ball Y only goes twice as far." }
        } }
      ],
      giang: [
        ["The falling time depends only on the height.", "Thời gian rơi chỉ phụ thuộc độ cao."],
        ["The range is the horizontal speed times the falling time.", "Tầm xa bằng vận tốc ngang nhân thời gian rơi."],
        ["Throw faster or from higher, and the object goes further.", "Ném nhanh hơn hoặc từ cao hơn thì vật bay xa hơn."]
      ],
      hoiGV: [
        ["If you double the height, does the time double?", "Nếu tăng độ cao gấp đôi, thời gian rơi có tăng gấp đôi không?", "No, it is multiplied by √2 ≈ 1.41 (không, tăng √2 lần)."],
        ["What does the range depend on?", "Tầm xa phụ thuộc vào gì?", "v₀ and H (vận tốc ném và độ cao)."]
      ],
      tu: [["time of flight", "/taɪm əv flaɪt/", "thời gian bay (rơi)"], ["range", "/reɪndʒ/", "tầm xa"], ["height", "/haɪt/", "độ cao"]],
      meo: "Theo KHBD, Nhiệm vụ 2: câu hỏi 3 (sự phụ thuộc của thời gian rơi; ném các vật từ cùng độ cao), công thức (12.1), (12.2), CH4 nhận xét về tầm xa; Kết luận 1, 2 (HD1 trang 51). Công thức bị mất trong KHBD → viết lại theo SGK."
    },

    /* ===== 8. Thí nghiệm kiểm tra ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Chuyển động ném ngang", en: "Period 1 · I. Horizontal projectile motion" },
      tieu: { vi: "Đề xuất thí nghiệm kiểm tra kết luận", en: "Design an experiment to test the conclusions" },
      khoi: [
        { p: { vi: "**HĐ 1 (tr. 51) – Kiểm tra kết luận 1:** đặt cục tẩy và nắp chai ở mép bàn nhẵn nằm ngang, cạnh khay cát (vật không nảy, đo tầm xa chính xác). Búng hai vật với lực khác nhau (búng cục tẩy mạnh hơn) → đo tầm xa → vật có vận tốc đầu lớn hơn bay xa hơn.", en: "**Activity 1 (p. 51) – Test conclusion 1:** put an eraser and a bottle cap at the edge of a smooth, level desk next to a sand tray (objects do not bounce, so the range is easy to measure). Flick them with different forces (flick the eraser harder) → measure the ranges → the faster object goes further." } },
        { p: { vi: "**Kiểm tra kết luận 2:** búng cùng một vật với lực như nhau từ hai mặt bàn có độ cao khác nhau, so sánh tầm xa.", en: "**Test conclusion 2:** flick the same object with the same force from two desks of different heights and compare the ranges." } },
        { p: { vi: "**HĐ 2 (tr. 51):** dùng thước giữ ba viên bi cùng kích thước (sắt, thuỷ tinh, gỗ) trên tấm kính đặt nghiêng rồi nâng thước lên (Hình 12.5). Dự đoán tầm xa?", en: "**Activity 2 (p. 51):** hold three balls of the same size (steel, glass, wood) with a ruler on a sloping glass plate, then lift the ruler (Figure 12.5). Predict their ranges." } },
        { hoi: {
          cau: { vi: "Ba viên bi sắt, thuỷ tinh, gỗ rời mép bàn cùng độ cao, cùng vận tốc. Tầm xa của chúng", en: "Steel, glass and wooden balls leave the desk at the same height and speed. Their ranges are" },
          chon: [{ vi: "như nhau", en: "the same" }, { vi: "bi sắt xa nhất vì nặng nhất", en: "longest for steel because it is heaviest" }, { vi: "bi gỗ xa nhất vì nhẹ nhất", en: "longest for wood because it is lightest" }],
          dung: 0,
          giai: { vi: "L = v₀√(2H/g) không phụ thuộc khối lượng (bỏ qua sức cản).", en: "L = v₀√(2H/g) does not depend on mass (ignoring air resistance)." }
        } }
      ],
      giang: [
        ["How can we test these conclusions in class? Plan an experiment.", "Làm sao kiểm tra các kết luận này trên lớp? Hãy lập phương án thí nghiệm."],
        ["Change only one thing each time: the speed or the height.", "Mỗi lần chỉ thay đổi một yếu tố: vận tốc hoặc độ cao."],
        ["Mass does not change the range.", "Khối lượng không làm thay đổi tầm xa."]
      ],
      hoiGV: [
        ["Why do we use a sand tray?", "Vì sao dùng khay cát?", "The object does not bounce, so we can mark where it lands (vật không nảy, dễ đánh dấu điểm rơi)."],
        ["In the test for conclusion 2, what must stay the same?", "Khi kiểm tra kết luận 2, điều gì phải giữ nguyên?", "The initial speed (vận tốc đầu)."]
      ],
      lenh: [["Work in groups of four. Write your plan in three steps.", "Làm việc nhóm bốn người. Viết phương án thành ba bước."]],
      tu: [["eraser", "/ɪˈreɪzə(r)/", "cục tẩy"], ["bottle cap", "/ˈbɒtl kæp/", "nắp chai"], ["predict", "/prɪˈdɪkt/", "dự đoán"]],
      meo: "Theo KHBD: HD1 trang 51 (đề xuất phương án kiểm tra kết luận 1, 2 – cục tẩy, nắp chai, hố cát) và HD2 trang 51 (ba viên bi sắt, thuỷ tinh, gỗ; dự kiến: tầm xa như nhau). Phương án kiểm tra kết luận 2 diễn đạt lại cho gọn. Có thể làm nhanh trên bàn giáo viên."
    },

    /* ===== 9. Thí nghiệm (phần thêm) ===== */
    {
      them: true, phut: 6,
      hd: { vi: "Tiết 1 · Thí nghiệm · Experiment", en: "Period 1 · Experiment" },
      tieu: { vi: "Thí nghiệm thật và thí nghiệm ảo: ném ngang", en: "Real and virtual experiments: horizontal projection" },
      khoi: [
        { cot: [
          [ { thiNghiem: {
              ten: { vi: "Video: bộ thí nghiệm thả rơi – ném ngang hai viên bi", en: "Video: the falling bodies apparatus – drop one ball, project the other" },
              yt: "FHTcCT2b7Ko",
              ds: [
                { vi: "Bộ dụng cụ cùng lúc thả rơi một viên bi và bắn ngang viên bi kia từ cùng độ cao.", en: "The device drops one ball and projects the other horizontally at the same moment, from the same height." },
                { vi: "Dừng video trước lúc bật; cho lớp dự đoán viên nào chạm đất trước.", en: "Pause before the release; let the class predict which ball lands first." },
                { vi: "Xem tiếp, lắng nghe tiếng chạm đất: một tiếng hay hai tiếng? Chiếu lại nếu cần.", en: "Play on and listen to the landing: one sound or two? Replay if needed." },
                { vi: "Kết luận: thời gian rơi không phụ thuộc vận tốc ngang (t = √(2H/g)).", en: "Conclusion: the falling time does not depend on the horizontal speed (t = √(2H/g))." }
              ],
              nguon: "YouTube · lscphysics", ghi: { vi: "Nội dung chỉ xác nhận qua tiêu đề – thầy/cô xem trước.", en: "Content checked from the title only – preview it first." },
              kiem: "13/12/2026: oEmbed YouTube trả về tiêu đề “Falling bodies apparatus - projectile motion”, kênh lscphysics; chưa xem được thời lượng."
            } } ],
          [ { thiNghiem: {
              ten: { vi: "Mô phỏng PhET: Projectile Motion (màn hình Intro hoặc Lab)", en: "PhET simulation: Projectile Motion (Intro or Lab screen)" },
              url: "https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_all.html?locale=en",
              ds: [
                { vi: "Mục đích: kiểm tra kết luận 1, 2 và L = v₀√(2H/g). Tắt sức cản không khí, chỉnh góc nòng về 0°.", en: "Aim: check conclusions 1 and 2 and L = v₀√(2H/g). Turn air resistance off and set the cannon angle to 0°." },
                { vi: "H = 10 m: bắn với v₀ = 10, 15, 20 m/s → dự đoán L ≈ 14,3; 21,4; 28,6 m, đo bằng thước dây trong mô phỏng.", en: "H = 10 m: fire at v₀ = 10, 15, 20 m/s → predict L ≈ 14.3, 21.4, 28.6 m; measure with the tape measure." },
                { vi: "Giữ v₀ = 15 m/s, kéo nòng xuống H = 5 m → dự đoán L ≈ 15,1 m (t ≈ 1,01 s thay vì 1,43 s).", en: "Keep v₀ = 15 m/s, drag the cannon down to H = 5 m → predict L ≈ 15.1 m (t ≈ 1.01 s instead of 1.43 s)." },
                { vi: "Màn hình Lab: đổi khối lượng vật, giữ H và v₀ → tầm xa không đổi.", en: "Lab screen: change the mass, keep H and v₀ → the range does not change." }
              ],
              nguon: "PhET Interactive Simulations, University of Colorado Boulder",
              ghi: { vi: "PhET dùng g = 9,81 m/s². Chạy trên trình duyệt, không cần cài đặt; cần mạng.", en: "PhET uses g = 9.81 m/s². Runs in a browser, no installation; needs the Internet." },
              kiem: "13/12/2026: mở được trang mô phỏng, tiêu đề “Projectile Motion”."
            } } ]
        ] }
      ],
      giang: [
        ["Let's test the two conclusions with a real video and a simulation.", "Ta kiểm tra hai kết luận bằng một video thật và một mô phỏng."],
        ["First, listen: one sound means both balls land together.", "Trước hết, lắng nghe: một tiếng nghĩa là hai bi chạm đất cùng lúc."],
        ["In the simulation, change only one quantity each time and compare with the formula.", "Trong mô phỏng, mỗi lần chỉ thay đổi một đại lượng rồi so với công thức."]
      ],
      hoiGV: [
        ["Did the range increase when we doubled v₀ from 10 to 20 metres per second?", "Khi tăng v₀ gấp đôi, từ 10 lên 20 m/s, tầm xa thay đổi thế nào?", "It doubled: about 14.3 m → 28.6 m (tăng gấp đôi)."],
        ["Why is the range at H = 5 m not half of the range at H = 10 m?", "Vì sao tầm xa ở H = 5 m không bằng một nửa tầm xa ở H = 10 m?", "L is proportional to √H, so it falls by a factor √2 (L tỉ lệ với √H)."]
      ],
      lenh: [["Predict first, then run the simulation.", "Dự đoán trước, rồi mới chạy mô phỏng."], ["Write your results in a table.", "Ghi kết quả vào bảng."]],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["cannon", "/ˈkænən/", "khẩu pháo, nòng bắn"], ["tape measure", "/ˈteɪp ˌmeʒə(r)/", "thước dây"]],
      meo: "Phần thêm (6 phút), dùng khi có mạng, đặt sau phần đề xuất thí nghiệm (slide 8). Video: bộ thí nghiệm rơi – ném ngang (tương ứng thí nghiệm hai viên bi ở slide 5); đã kiểm tra tiêu đề qua oEmbed, chưa xem được nội dung và thời lượng – nên xem trước. Mô phỏng PhET Projectile Motion: số dự đoán đã tính với g = 9,81 m/s² (t = √(2H/g): H = 10 m → 1,428 s; H = 5 m → 1,010 s; L = v₀t: 14,28; 21,42; 28,56; 15,14 m). Tên nút và vị trí điều khiển trong mô phỏng (Intro/Lab, thước dây, đổi khối lượng) nên mở thử trước khi dạy. Không có mạng: làm thí nghiệm HĐ 1, HĐ 2 trên bàn giáo viên như slide 8."
    },

    /* ===== 10. Ví dụ ném ngang ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Chuyển động ném ngang", en: "Period 1 · I. Horizontal projectile motion" },
      tieu: { vi: "Ví dụ: ném ngang từ độ cao 45 m", en: "Example: a horizontal throw from 45 m" },
      khoi: [
        { p: { vi: "Từ độ cao 45 m, một viên bi được ném ngang với vận tốc đầu 20 m/s. Lấy g = 10 m/s², bỏ qua sức cản không khí. Tính thời gian rơi, tầm xa và vận tốc khi chạm đất.", en: "A ball is thrown horizontally at 20 m/s from a height of 45 m. Take g = 10 m/s² and ignore air resistance. Find the time of flight, the range and the landing velocity." } },
        { ds: [
          { vi: "Thời gian rơi: t = √(2H/g) = √(2 · 45 / 10) = √9 = **3 s**.", en: "Time of flight: t = √(2H/g) = √(2 × 45 / 10) = √9 = **3 s**." },
          { vi: "Tầm xa: L = v₀·t = 20 · 3 = **60 m**.", en: "Range: L = v₀·t = 20 × 3 = **60 m**." },
          { vi: "Khi chạm đất: vₓ = 20 m/s; v_y = g·t = 30 m/s → v = √(20² + 30²) = √1300 ≈ **36,1 m/s**.", en: "On landing: vₓ = 20 m/s; v_y = g·t = 30 m/s → v = √(20² + 30²) = √1300 ≈ **36.1 m/s**." },
          { vi: "Hướng: tan β = v_y / vₓ = 30/20 = 1,5 → β ≈ 56,3° so với phương ngang.", en: "Direction: tan β = v_y / vₓ = 30/20 = 1.5 → β ≈ 56.3° below the horizontal." }
        ], so: true }
      ],
      giang: [
        ["Step one: find the time from the height.", "Bước một: tìm thời gian từ độ cao."],
        ["Step two: multiply the horizontal speed by the time.", "Bước hai: nhân vận tốc ngang với thời gian."],
        ["Step three: add the two velocity components like vectors, with Pythagoras.", "Bước ba: tổng hợp hai thành phần vận tốc như vectơ, dùng định lí Pi-ta-go."]
      ],
      hoiGV: [["If v₀ is 40 metres per second, what are t and L?", "Nếu v₀ = 40 m/s thì t và L bằng bao nhiêu?", "t = 3 s (same), L = 120 m."]],
      lenh: [["Try it yourself first. Then compare with your partner.", "Tự làm trước. Sau đó so sánh với bạn bên cạnh."]],
      tu: [["Pythagoras' theorem", "/paɪˈθæɡərəs ˈθɪərəm/", "định lí Pi-ta-go"], ["below the horizontal", "/bɪˈləʊ ðə ˌhɒrɪˈzɒntl/", "dưới phương ngang"]],
      meo: "KHBD dành 3 phút cho học sinh tìm hiểu ví dụ SGK; ví dụ ở đây lấy theo trang bài học (Ví dụ 1), đã tính lại: √1300 ≈ 36,06 m/s; arctan 1,5 ≈ 56,3°. Có thể thay bằng ví dụ trong SGK."
    },

    /* ===== 11. Câu hỏi nhanh tiết 1 ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · Luyện tập nhanh", en: "Period 1 · Quick check" },
      tieu: { vi: "Câu hỏi nhanh: ném ngang", en: "Quick check: horizontal projection" },
      khoi: [
        { hoi: {
          cau: { vi: "Chuyển động thành phần theo phương nằm ngang của chuyển động ném ngang là", en: "The horizontal component of horizontal projectile motion is" },
          chon: [{ vi: "rơi tự do", en: "free fall" }, { vi: "nhanh dần đều", en: "uniformly accelerated motion" }, { vi: "thẳng đều", en: "uniform motion" }, { vi: "thẳng biến đổi đều", en: "uniformly varied motion" }],
          dung: 2,
          giai: { vi: "aₓ = 0 nên vₓ = v₀ không đổi: thẳng đều.", en: "aₓ = 0, so vₓ = v₀ is constant: uniform motion." }
        } },
        { hoi: {
          cau: { vi: "Bi A nặng gấp đôi bi B. Cùng lúc, ở cùng độ cao, A được thả rơi, B được ném ngang rất nhanh. Bỏ qua sức cản không khí.", en: "Ball A is twice as heavy as ball B. At the same time and height, A is dropped and B is thrown horizontally very fast. Ignore air resistance." },
          chon: [{ vi: "A chạm đất trước", en: "A lands first" }, { vi: "Hai bi chạm đất cùng lúc", en: "They land at the same time" }, { vi: "A chạm đất sau B", en: "A lands after B" }, { vi: "Chưa đủ thông tin", en: "Not enough information" }],
          dung: 1,
          giai: { vi: "Thời gian rơi t = √(2H/g) không phụ thuộc khối lượng và v₀.", en: "The falling time t = √(2H/g) depends on neither mass nor v₀." }
        } }
      ],
      giang: [
        ["Let's check what you have learnt in this period.", "Cùng kiểm tra những gì em đã học trong tiết này."],
        ["Choose your answer and explain it in one sentence.", "Chọn đáp án và giải thích bằng một câu."]
      ],
      hoiGV: [["Why does mass not matter?", "Vì sao khối lượng không quan trọng?", "Every object falls with the same g (mọi vật rơi tự do cùng gia tốc g)."]],
      lenh: [["Show me A, B, C or D with your fingers.", "Giơ ngón tay chọn A, B, C hoặc D."]],
      tu: [["heavy", "/ˈhevi/", "nặng"], ["at the same time", "/ət ðə seɪm taɪm/", "cùng lúc"]],
      meo: "Câu 1 và câu 4 trong phần luyện tập của KHBD (đáp án 1 – C, 4 – B). KHBD tổ chức bằng Quizizz hoặc PowerPoint tương tác; ở đây dùng câu hỏi bấm chọn trên slide. Có thể giao câu 5 KHBD (bi X ném ngang, bi Y thả rơi – chạm sàn cùng lúc) làm bài về nhà."
    },

    /* ===== 12. Ném xiên: khái niệm ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · II. Chuyển động ném xiên", en: "Period 2 · II. Oblique projectile motion" },
      tieu: { vi: "Ném xiên là gì?", en: "What is oblique projection?" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai12/nem-xien.svg", w: 520, h: 500, alt: "Quỹ đạo ném xiên với tầm cao H và tầm xa L",
              chu: { vi: "v₀ = 20 m/s, α = 60°, g = 10 m/s²: H = 15 m, L ≈ 34,6 m.", en: "v₀ = 20 m/s, α = 60°, g = 10 m/s²: H = 15 m, L ≈ 34.6 m." } } ],
          [ { p: { vi: "**Chuyển động ném xiên**: vật được ném với vận tốc đầu v⃗₀ hợp với phương ngang một góc α (**góc ném**), chỉ chịu tác dụng của trọng lực. Quỹ đạo là một **đường parabol**.", en: "**Oblique projectile motion**: an object is thrown with an initial velocity v⃗₀ at an angle α to the horizontal (the **launch angle**); only gravity acts on it. The trajectory is a **parabola**." } },
            { p: { vi: "Ví dụ (câu hỏi tr. 51): quả bóng chuyền, bóng rổ, quả cầu mây, chiếc máy bay giấy lúc đầu giờ…", en: "Examples (question, p. 51): a volleyball, a basketball, a sepak takraw ball, the paper plane at the start of the lesson…" } },
            { hoi: {
              cau: { vi: "Chuyển động nào là ném xiên?", en: "Which one is oblique projectile motion?" },
              chon: [{ vi: "Cú ném rổ từ vạch ba điểm", en: "A three-point basketball shot" }, { vi: "Viên phấn trượt khỏi mép bàn", en: "Chalk sliding off the edge of a desk" }, { vi: "Quả táo rơi từ cành", en: "An apple falling from a branch" }],
              dung: 0,
              giai: { vi: "Bóng rời tay với vận tốc hướng chếch lên → ném xiên. Viên phấn: ném ngang; quả táo: rơi tự do.", en: "The ball leaves the hand moving up at an angle → oblique. Chalk: horizontal projection; apple: free fall." }
            } } ]
        ] }
      ],
      giang: [
        ["Now the object is thrown at an angle, not horizontally.", "Bây giờ vật được ném chếch một góc, không phải nằm ngang."],
        ["The angle between v nought and the horizontal is the launch angle, alpha.", "Góc giữa v₀ và phương ngang là góc ném α."],
        ["The path is a full parabola: up, then down.", "Quỹ đạo là cả một parabol: đi lên rồi đi xuống."]
      ],
      hoiGV: [["Give one more example of oblique projection in sport.", "Kể thêm một ví dụ ném xiên trong thể thao.", "A football kick, a javelin, a shot put (đá bóng, ném lao, ném tạ)."]],
      tu: [["launch angle", "/ˈlɔːntʃ ˌæŋɡl/", "góc ném"], ["oblique projection", "/əˈbliːk prəˈdʒekʃn/", "ném xiên"], ["volleyball", "/ˈvɒlibɔːl/", "bóng chuyền"]],
      meo: "Theo KHBD, Nhiệm vụ 3: máy bay giấy đầu bài là ném xiên; khái niệm ném xiên; câu hỏi trang 51 “tìm thêm ví dụ” (dự kiến: bóng chuyền, bóng rổ, cầu mây). Hình dùng lại từ trang bài học."
    },

    /* ===== 13. Phân tích ném xiên ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Chuyển động ném xiên", en: "Period 2 · II. Oblique projectile motion" },
      tieu: { vi: "Phân tích chuyển động ném xiên", en: "Splitting oblique projection into two motions" },
      khoi: [
        { p: { vi: "Hệ trục: O tại điểm ném, Ox nằm ngang, Oy thẳng đứng **hướng lên**. Phân tích vận tốc đầu: **v₀ₓ = v₀·cos α; v₀ᵧ = v₀·sin α**.", en: "Axes: O at the launch point, Ox horizontal, Oy vertical and **pointing up**. Split the initial velocity: **v₀ₓ = v₀·cos α; v₀ᵧ = v₀·sin α**." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Theo Ox (nằm ngang)", en: "Along Ox (horizontal)" }, { vi: "Theo Oy (thẳng đứng)", en: "Along Oy (vertical)" }],
          hang: [
            [{ vi: "Gia tốc", en: "Acceleration" }, { vi: "aₓ = 0", en: "aₓ = 0" }, { vi: "a_y = −g", en: "a_y = −g" }],
            [{ vi: "Vận tốc", en: "Velocity" }, { vi: "vₓ = v₀·cos α (không đổi)", en: "vₓ = v₀·cos α (constant)" }, { vi: "v_y = v₀·sin α − g·t", en: "v_y = v₀·sin α − g·t" }],
            [{ vi: "Toạ độ", en: "Position" }, { vi: "x = v₀·cos α·t", en: "x = v₀·cos α·t" }, { vi: "y = v₀·sin α·t − ½·g·t²", en: "y = v₀·sin α·t − ½·g·t²" }],
            [{ vi: "Tính chất", en: "Type" }, { vi: "thẳng đều", en: "uniform motion" }, { vi: "như ném thẳng đứng lên: chậm dần đều rồi nhanh dần đều", en: "like a vertical throw upwards: slowing down, then speeding up" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Ném xiên với v₀ = 10 m/s, α = 30°. Thành phần vận tốc đầu theo phương ngang là", en: "Oblique throw with v₀ = 10 m/s, α = 30°. The horizontal component of the initial velocity is" },
          chon: [{ vi: "5 m/s", en: "5 m/s" }, { vi: "8,7 m/s", en: "8.7 m/s" }, { vi: "10 m/s", en: "10 m/s" }],
          dung: 1,
          giai: { vi: "v₀ₓ = 10·cos 30° ≈ 8,66 ≈ 8,7 m/s (v₀ᵧ = 10·sin 30° = 5 m/s).", en: "v₀ₓ = 10 × cos 30° ≈ 8.66 ≈ 8.7 m/s (v₀ᵧ = 10 × sin 30° = 5 m/s)." }
        } }
      ],
      giang: [
        ["First, split v nought into a horizontal part and a vertical part.", "Trước hết, tách v₀ thành phần nằm ngang và phần thẳng đứng."],
        ["Horizontally, nothing changes: uniform motion.", "Theo phương ngang không có gì thay đổi: thẳng đều."],
        ["Vertically, the object goes up, slows down, stops for a moment and falls back.", "Theo phương thẳng đứng, vật đi lên, chậm dần, dừng trong chốc lát rồi rơi xuống."]
      ],
      hoiGV: [
        ["Which component uses cosine and which uses sine?", "Thành phần nào dùng cos, thành phần nào dùng sin?", "Horizontal: cos α; vertical: sin α (α measured from the horizontal)."],
        ["Why is a_y negative here?", "Vì sao ở đây a_y âm?", "Oy points up, g points down (Oy hướng lên, g hướng xuống)."]
      ],
      tu: [["cosine", "/ˈkəʊsaɪn/", "côsin"], ["sine", "/saɪn/", "sin"], ["vertical throw", "/ˈvɜːtɪkl θrəʊ/", "ném thẳng đứng"]],
      meo: "Theo KHBD, Nhiệm vụ 4a: phân tích ném xiên thành hai chuyển động thành phần (tương tự ném ngang). Chú ý đổi chiều trục Oy (hướng lên) so với ném ngang (hướng xuống) – học sinh hay nhầm dấu."
    },

    /* ===== 14. Tầm cao, tầm xa ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Chuyển động ném xiên", en: "Period 2 · II. Oblique projectile motion" },
      tieu: { vi: "Tầm cao H và tầm xa L", en: "Maximum height H and range L" },
      khoi: [
        { cot: [
          [ { ghiNho: [
              { vi: "Lên đỉnh khi v_y = 0: **t₁ = v₀·sin α / g**", en: "At the top v_y = 0: **t₁ = v₀·sin α / g**" },
              { vi: "Tầm cao: **H = v₀²·sin²α / (2g)**", en: "Maximum height: **H = v₀²·sin²α / (2g)**" },
              { vi: "Thời gian bay (điểm ném, điểm rơi cùng độ cao): **T = 2t₁ = 2v₀·sin α / g**", en: "Time of flight (landing at the launch height): **T = 2t₁ = 2v₀·sin α / g**" },
              { vi: "Tầm xa: **L = v₀·cos α·T = v₀²·sin 2α / g**", en: "Range: **L = v₀·cos α·T = v₀²·sin 2α / g**" }
            ] } ],
          [ { ds: [
              { vi: "Cùng v₀: L lớn nhất khi sin 2α = 1 → **α = 45°**, L_max = v₀²/g.", en: "Same v₀: L is largest when sin 2α = 1 → **α = 45°**, L_max = v₀²/g." },
              { vi: "Hai góc phụ nhau (30° và 60°) cho **cùng tầm xa**; góc lớn hơn cho tầm cao lớn hơn.", en: "Two complementary angles (30° and 60°) give **the same range**; the bigger angle gives a greater height." },
              { vi: "Tại đỉnh: v_y = 0 nhưng **v = v₀·cos α ≠ 0**; gia tốc vẫn là g.", en: "At the top: v_y = 0 but **v = v₀·cos α ≠ 0**; the acceleration is still g." }
            ] } ]
        ] },
        { hinh: "vl10-bai12/goc-nem.svg", w: 800, h: 480, alt: "Ba quỹ đạo ném xiên với góc 30, 45, 60 độ cùng vận tốc đầu 20 m/s",
          chu: { vi: "v₀ = 20 m/s, g = 9,8 m/s²: 45° cho L ≈ 40,8 m; 30° và 60° cho L ≈ 35,3 m.", en: "v₀ = 20 m/s, g = 9.8 m/s²: 45° gives L ≈ 40.8 m; 30° and 60° give L ≈ 35.3 m." } }
      ],
      giang: [
        ["At the top, the vertical velocity is zero. Use this to find the maximum height.", "Ở đỉnh, vận tốc theo phương thẳng đứng bằng không. Dùng điều này để tìm tầm cao."],
        ["For the same speed, forty-five degrees gives the longest range.", "Với cùng vận tốc, góc 45 độ cho tầm xa lớn nhất."],
        ["Thirty and sixty degrees give the same range, but different heights.", "Góc 30 và 60 độ cho cùng tầm xa, nhưng tầm cao khác nhau."]
      ],
      hoiGV: [
        ["Is the speed zero at the top of the path?", "Ở đỉnh quỹ đạo, tốc độ có bằng không không?", "No, v = v₀·cos α (không)."],
        ["Which angle gives the same range as 20 degrees?", "Góc nào cho cùng tầm xa với góc 20°?", "70°, because sin 40° = sin 140° (70°)."]
      ],
      tu: [["complementary angles", "/ˌkɒmplɪˈmentri ˈæŋɡlz/", "hai góc phụ nhau"], ["time of flight", "/taɪm əv flaɪt/", "thời gian bay"], ["top of the path", "/tɒp əv ðə pɑːθ/", "đỉnh quỹ đạo"]],
      meo: "Theo KHBD, Nhiệm vụ 4b: công thức tầm cao, tầm xa dựa vào Hình 12.7 (công thức bị mất trong KHBD, viết lại theo SGK). Hình ba góc ném tự vẽ, số liệu đã tính: H = 5,10; 10,20; 15,31 m; L = 35,35; 40,82; 35,35 m. Công thức tầm xa chỉ dùng khi điểm ném và điểm rơi cùng độ cao."
    },

    /* ===== 15. Ví dụ SGK tr. 53 ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · II. Chuyển động ném xiên", en: "Period 2 · II. Oblique projectile motion" },
      tieu: { vi: "Bài tập (SGK tr. 53): bắn viên bi 4 m/s, góc 45°", en: "Problem (textbook p. 53): a marble launched at 4 m/s, 45°" },
      khoi: [
        { p: { vi: "Bắn một viên bi với vận tốc đầu 4 m/s, hướng lên theo phương xiên 45° so với phương ngang. Bỏ qua sức cản không khí; lấy g = 9,8 m/s².", en: "A marble is launched at 4 m/s, upwards at 45° to the horizontal. Ignore air resistance; take g = 9.8 m/s²." } },
        { bang: {
          dau: [{ vi: "Câu hỏi", en: "Question" }, { vi: "Lời giải", en: "Solution" }],
          hang: [
            [{ vi: "1. vₓ, v_y lúc bắn, sau 0,1 s, 0,2 s", en: "1. vₓ, v_y at launch, after 0.1 s and 0.2 s" }, { vi: "vₓ = 4·cos 45° = 2√2 ≈ 2,83 m/s (không đổi). v_y = 2,83 − 9,8t: lúc bắn 2,83 m/s; 0,1 s: 1,85 m/s; 0,2 s: 0,87 m/s.", en: "vₓ = 4 cos 45° = 2√2 ≈ 2.83 m/s (constant). v_y = 2.83 − 9.8t: at launch 2.83 m/s; 0.1 s: 1.85 m/s; 0.2 s: 0.87 m/s." }],
            [{ vi: "2a. Lúc đạt tầm cao", en: "2a. When it reaches the top" }, { vi: "v_y = 0 → t = 2,83 / 9,8 ≈ 0,289 s", en: "v_y = 0 → t = 2.83 / 9.8 ≈ 0.289 s" }],
            [{ vi: "2b. Tầm cao H", en: "2b. Maximum height H" }, { vi: "H = v₀²sin²α / (2g) = 16 · 0,5 / 19,6 ≈ 0,41 m", en: "H = v₀² sin²α / (2g) = 16 × 0.5 / 19.6 ≈ 0.41 m" }],
            [{ vi: "2c. Gia tốc ở đỉnh", en: "2c. Acceleration at the top" }, { vi: "Vẫn là g = 9,8 m/s², hướng thẳng đứng xuống", en: "Still g = 9.8 m/s², vertically downwards" }],
            [{ vi: "3. Vận tốc nhỏ nhất", en: "3. Minimum speed" }, { vi: "v = √(vₓ² + v_y²), vₓ không đổi → nhỏ nhất khi v_y = 0: tại đỉnh, t ≈ 0,289 s, v_min ≈ 2,83 m/s", en: "v = √(vₓ² + v_y²), vₓ is constant → smallest when v_y = 0: at the top, t ≈ 0.289 s, v_min ≈ 2.83 m/s" }],
            [{ vi: "4. Chạm sàn: thời điểm, vận tốc, tầm xa", en: "4. Landing: time, velocity, range" }, { vi: "T = 2 · 0,289 ≈ 0,577 s; v = 4 m/s, hướng xuống 45° so với phương ngang; L = v₀²sin 90° / g = 16 / 9,8 ≈ 1,63 m", en: "T = 2 × 0.289 ≈ 0.577 s; v = 4 m/s, 45° below the horizontal; L = v₀² sin 90° / g = 16 / 9.8 ≈ 1.63 m" }]
          ]
        } }
      ],
      giang: [
        ["Choose the axes first: x horizontal, y vertical, pointing up.", "Chọn hệ trục trước: x nằm ngang, y thẳng đứng hướng lên."],
        ["Apply the formulas to each direction separately.", "Áp dụng công thức cho từng phương riêng."],
        ["The marble lands with the same speed, four metres per second, but moving down.", "Viên bi chạm sàn với cùng tốc độ 4 m/s, nhưng hướng xuống."]
      ],
      hoiGV: [
        ["At which point is the speed smallest?", "Tốc độ nhỏ nhất ở điểm nào?", "At the top of the path (tại đỉnh quỹ đạo)."],
        ["Why is the landing time two times 0.289 seconds?", "Vì sao thời gian chạm sàn bằng 2 × 0,289 s?", "Going up and coming down take the same time (thời gian lên bằng thời gian xuống)."]
      ],
      lenh: [["Work in pairs. Group 1 does questions 1 and 2; group 2 does questions 3 and 4.", "Làm theo cặp. Nhóm 1 làm câu 1, 2; nhóm 2 làm câu 3, 4."], ["Come to the board and show your solution.", "Lên bảng trình bày lời giải."]],
      tu: [["marble", "/ˈmɑːbl/", "viên bi"], ["minimum", "/ˈmɪnɪməm/", "nhỏ nhất, cực tiểu"], ["land", "/lænd/", "chạm đất, rơi xuống"]],
      meo: "Theo KHBD, Nhiệm vụ 4: câu hỏi trang 53 SGK (viên bi 4 m/s, 45°), 5 phút đọc ví dụ, thảo luận nhóm đôi, 2 nhóm lên bảng; đáp số KHBD t = 0,289 s khớp. Đã tính lại: vₓ = v₀ᵧ = 2,828 m/s; v_y(0,1) = 1,848; v_y(0,2) = 0,868 m/s; H = 0,408 m; T = 0,577 s; L = 1,633 m (lấy g = 9,8 m/s²)."
    },

    /* ===== 16. Ứng dụng ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · III. Ứng dụng", en: "Period 2 · III. Applications" },
      tieu: { vi: "Chuyển động ném quanh em", en: "Projectile motion around you" },
      khoi: [
        { ds: [
          { vi: "**Thể thao:** ném tạ, ném lao, nhảy xa, ném rổ, sút bóng – chọn góc ném và vận tốc đầu phù hợp.", en: "**Sport:** shot put, javelin, long jump, basketball, football – choose a suitable launch angle and initial speed." },
          { vi: "**Thả hàng cứu trợ** từ máy bay bay ngang: phải thả **trước** khi tới ngay trên điểm cần thả, cách một đoạn bằng tầm xa L.", en: "**Dropping aid** from a plane flying horizontally: release it **before** the plane is above the target, one range L before it." },
          { vi: "**Vòi phun nước, vòi chữa cháy:** mỗi giọt nước chuyển động ném, dòng nước có dạng parabol; chỉnh góc vòi để phun xa hoặc cao.", en: "**Fountains, fire hoses:** each drop of water is a projectile, so the jet is a parabola; change the angle to spray farther or higher." }
        ] },
        { p: { vi: "Thực tế có sức cản không khí và điểm ném cao hơn điểm rơi, nên góc tốt nhất thường **nhỏ hơn 45°**. Ví dụ (bỏ qua sức cản, số liệu minh hoạ): ném tạ với v₀ = 13 m/s từ độ cao 2 m → góc tốt nhất ≈ 42° cho L ≈ 19,14 m; góc 45° chỉ cho L ≈ 19,05 m.", en: "In real life there is air resistance and the launch point is higher than the landing point, so the best angle is usually **less than 45°**. Example (no air resistance, illustrative data): a shot put at v₀ = 13 m/s from a height of 2 m → the best angle is about 42° (L ≈ 19.14 m); 45° gives a little less (19.05 m)." } }
      ],
      giang: [
        ["Projectile motion is everywhere: in sport, in rescue work and in fountains.", "Chuyển động ném có ở khắp nơi: thể thao, cứu hộ, đài phun nước."],
        ["The pilot must drop the box early, before the target.", "Phi công phải thả thùng hàng sớm, trước khi tới mục tiêu."]
      ],
      hoiGV: [["While the box falls, where is it compared with the plane?", "Khi thùng hàng rơi, nó ở đâu so với máy bay?", "Directly below the plane – same horizontal velocity (ngay bên dưới máy bay)."]],
      tu: [["shot put", "/ˈʃɒt pʊt/", "ném tạ (đẩy tạ)"], ["javelin", "/ˈdʒævlɪn/", "cây lao, ném lao"], ["fire hose", "/ˈfaɪə həʊz/", "vòi chữa cháy"]],
      meo: "Ứng dụng theo SGK và trang bài học; Phụ lục I yêu cầu “ứng dụng kiến thức vào các tình huống thực tế đời sống và kĩ thuật”. Ví dụ ném tạ là số liệu minh hoạ, đã tính bằng công thức tầm xa khi điểm ném cao h: góc tối ưu tan θ = v₀/√(v₀² + 2gh) → θ ≈ 42,0°. Không đưa số liệu kỉ lục để tránh sai."
    },

    /* ===== 17. Luyện tập: máy bay thả hàng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Luyện tập", en: "Period 2 · Practice" },
      tieu: { vi: "Bài tập 1: Máy bay thả hàng cứu trợ", en: "Problem 1: A plane drops aid" },
      khoi: [
        { p: { vi: "Một máy bay chở hàng bay ngang ở độ cao 490 m với vận tốc 100 m/s thì thả một gói hàng cứu trợ xuống một làng đang bị lũ lụt. Lấy g = 9,8 m/s², bỏ qua sức cản không khí. a) Sau bao lâu gói hàng chạm đất? b) Tầm xa của gói hàng? c) Vận tốc của gói hàng khi chạm đất?", en: "A cargo plane flies horizontally at 490 m and 100 m/s. It drops a package of aid to a flooded village. Take g = 9.8 m/s² and ignore air resistance. a) How long does the package take to reach the ground? b) What is its range? c) What is its velocity when it lands?" } },
        { cot: [
          [ { ds: [
            { vi: "a) t = √(2H/g) = √(2 · 490 / 9,8) = √100 = **10 s**.", en: "a) t = √(2H/g) = √(2 × 490 / 9.8) = √100 = **10 s**." },
            { vi: "b) L = v₀·t = 100 · 10 = **1 000 m**.", en: "b) L = v₀·t = 100 × 10 = **1 000 m**." },
            { vi: "c) vₓ = 100 m/s; v_y = g·t = 98 m/s → v = √(100² + 98²) = √19 604 ≈ **140 m/s**, hướng xuống, hợp với phương ngang góc β với tan β = 0,98 → β ≈ 44,4°.", en: "c) vₓ = 100 m/s; v_y = g·t = 98 m/s → v = √(100² + 98²) = √19 604 ≈ **140 m/s**, pointing down at β to the horizontal, tan β = 0.98 → β ≈ 44.4°." }
          ], so: true } ],
          [ { hinh: "vl10-bai12/tha-hang.svg", w: 560, h: 400, alt: "Máy bay bay ngang ở độ cao 490 m thả gói hàng, gói hàng rơi theo nửa parabol, tầm xa 1 000 m",
              chu: { vi: "Gói hàng luôn ở ngay dưới máy bay; chạm đất sau 10 s, cách điểm thả 1 000 m theo phương ngang.", en: "The package stays right below the plane; it lands after 10 s, 1 000 m ahead of the release point." } } ]
        ] }
      ],
      giang: [
        ["The package leaves the plane with the plane's horizontal velocity.", "Gói hàng rời máy bay với vận tốc ngang của máy bay."],
        ["So it is a horizontal projectile.", "Vì vậy nó chuyển động ném ngang."],
        ["The pilot must drop it one kilometre before the village.", "Phi công phải thả trước khi tới làng một ki-lô-mét."]
      ],
      hoiGV: [["If the plane flies at 50 metres per second, what is the range?", "Nếu máy bay bay 50 m/s thì tầm xa bằng bao nhiêu?", "t is still 10 s, so L = 500 m."]],
      lenh: [["Solve it in your notebook. You have four minutes.", "Giải vào vở. Các em có bốn phút."]],
      tu: [["cargo plane", "/ˈkɑːɡəʊ pleɪn/", "máy bay chở hàng"], ["flood", "/flʌd/", "lũ lụt"], ["package", "/ˈpækɪdʒ/", "gói hàng"]],
      meo: "Bài tập 1 trong phần luyện tập của KHBD (đáp số KHBD: t = 10 s, L = 1 000 m). Phần c KHBD mất công thức; đã tính: √(100² + 98²) = √19 604 ≈ 140,0 m/s; arctan 0,98 ≈ 44,4°. Hình vl10-bai12/tha-hang.svg vẽ đúng tỉ lệ (1 m = 0,4 px), các vị trí gói hàng sau mỗi 2,5 s: x = 250; 500; 750; 1 000 m, y = 30,6; 122,5; 275,6; 490 m."
    },

    /* ===== 18. Năng lực số: phân tích video ===== */
    {
      phut: 5,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Phân tích video quỹ đạo ném (3.2.NC1a, NLc)", en: "Video analysis of a projectile (3.2.NC1a, NLc)" },
      khoi: [
        { ds: [
          { vi: "Quay video ném ngang một quả bóng nhỏ khỏi mép bàn: điện thoại đặt cố định, vuông góc với mặt phẳng quỹ đạo; đặt một thước 1 m trong khung hình.", en: "Film a small ball rolling off the edge of a desk: keep the phone still and at right angles to the plane of the path; put a 1 m ruler in the picture." },
          { vi: "Mở video trong phần mềm phân tích video (Coach, Analise…): đặt tỉ lệ theo thước, đặt gốc O tại điểm ném.", en: "Open the video in video analysis software (Coach, Analise…): set the scale with the ruler and put the origin O at the launch point." },
          { vi: "Dùng chức năng **theo dõi tự động** (auto-tracking) để phần mềm đánh dấu vị trí quả bóng ở từng hình.", en: "Use **auto-tracking** so the software marks the ball in every frame." },
          { vi: "Xuất bảng x(t), y(t); khớp x(t) với đường thẳng (→ v₀) và y(t) với đường bậc hai (→ g/2). Dự đoán tầm xa rồi đo thật để so sánh.", en: "Export the x(t) and y(t) table; fit x(t) with a straight line (→ v₀) and y(t) with a quadratic (→ g/2). Predict the range, then measure it to compare." }
        ], so: true },
        { bang: {
          dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "0", en: "0" }, { vi: "0,1", en: "0.1" }, { vi: "0,2", en: "0.2" }, { vi: "0,3", en: "0.3" }, { vi: "0,4", en: "0.4" }],
          hang: [
            [{ vi: "x (m)", en: "x (m)" }, { vi: "0", en: "0" }, { vi: "0,20", en: "0.20" }, { vi: "0,40", en: "0.40" }, { vi: "0,60", en: "0.60" }, { vi: "0,80", en: "0.80" }],
            [{ vi: "y (m), hướng xuống", en: "y (m), downwards" }, { vi: "0", en: "0" }, { vi: "0,049", en: "0.049" }, { vi: "0,196", en: "0.196" }, { vi: "0,441", en: "0.441" }, { vi: "0,784", en: "0.784" }]
          ]
        } },
        { p: { vi: "Số liệu minh hoạ: Δx = 0,20 m sau mỗi 0,1 s → v₀ = 2,0 m/s; y / t² = 4,9 → g = 9,8 m/s².", en: "Illustrative data: Δx = 0.20 m every 0.1 s → v₀ = 2.0 m/s; y / t² = 4.9 → g = 9.8 m/s²." } }
      ],
      giang: [
        ["The software follows the ball for us, frame by frame.", "Phần mềm bám theo quả bóng giúp ta, từng hình một."],
        ["Then we fit the data with our physics model: a line for x and a parabola for y.", "Sau đó ta khớp số liệu với mô hình vật lí: đường thẳng cho x, parabol cho y."],
        ["If the model fits well, it can predict the range.", "Nếu mô hình khớp tốt, nó có thể dự đoán tầm xa."]
      ],
      hoiGV: [
        ["Why must the phone not move?", "Vì sao điện thoại không được di chuyển?", "The scale and the origin would change; the data would be wrong (tỉ lệ, gốc toạ độ thay đổi)."],
        ["From the table, is the horizontal motion uniform?", "Theo bảng, chuyển động theo phương ngang có đều không?", "Yes, Δx is the same every 0.1 s (có)."]
      ],
      lenh: [["Each group films one throw at home and sends the video to the class folder.", "Mỗi nhóm quay một lần ném ở nhà và gửi video vào thư mục lớp."]],
      tu: [["frame", "/freɪm/", "khung hình"], ["scale", "/skeɪl/", "tỉ lệ"], ["fit", "/fɪt/", "khớp (đường)"], ["auto-tracking", "/ˈɔːtəʊ ˌtrækɪŋ/", "theo dõi tự động"]],
      meo: "Năng lực số 3.2.NC1a và khung 3439 NLc (Phụ lục I/III): phần mềm phân tích video (Coach, Analise) theo dõi vật và tích hợp dữ liệu vào mô hình toán học. Có thể dùng phần mềm miễn phí tương tự. Bảng là SỐ LIỆU MINH HOẠ (x = 2,0t; y = 4,9t²), dùng khi lớp không có máy tính. Video quay làm ở nhà, nộp vào thư mục lớp."
    },

    /* ===== 19. AI và góc ném tối ưu ===== */
    {
      phut: 4,
      hd: { vi: "Tích hợp AI · AI link", en: "AI link" },
      tieu: { vi: "AI giúp chọn góc ném – em kiểm chứng (NLa, 1.1.NC1b)", en: "AI helps choose the launch angle – you check it (NLa, 1.1.NC1b)" },
      khoi: [
        { ds: [
          { vi: "**Tìm kiếm (1.1.NC1b):** dùng từ khoá cụ thể, ví dụ “góc ném tối ưu ném tạ”, “optimal launch angle shot put”; lọc nguồn tin cậy (trang giáo dục, liên đoàn thể thao, bài báo khoa học); ghi lại nguồn.", en: "**Search (1.1.NC1b):** use exact keywords, for example “optimal launch angle shot put”; filter reliable sources (education sites, sports federations, science articles); write down your sources." },
          { vi: "**Hỏi trợ lí AI:** “Ném tạ từ độ cao 2 m với vận tốc 13 m/s thì góc nào cho tầm xa lớn nhất?”", en: "**Ask an AI assistant:** “A shot is thrown from 2 m at 13 m/s. Which angle gives the longest range?”" },
          { vi: "**Kiểm chứng:** nếu AI trả lời “45°” là chưa đúng – công thức L = v₀²sin 2α / g chỉ đúng khi điểm ném và điểm rơi cùng độ cao. Tính thử hoặc dùng mô phỏng: góc ≈ 42° cho tầm xa lớn hơn.", en: "**Check:** if the AI says “45°”, it is not quite right – L = v₀² sin 2α / g is only true when the launch and landing points are at the same height. Calculate or use a simulation: about 42° gives a longer range." },
          { vi: "**NLa:** trong thể thao, kĩ thuật, hệ thống AI phân tích video, cảm biến để gợi ý góc ném, vận tốc đầu; con người vẫn quyết định và kiểm tra.", en: "**NLa:** in sport and technology, AI systems analyse videos and sensor data to suggest a launch angle and speed; people still decide and check." }
        ] },
        { hoi: {
          cau: { vi: "Vì sao phải kiểm chứng câu trả lời của AI bằng kiến thức vật lí?", en: "Why must we check an AI answer with physics?" },
          chon: [
            { vi: "AI có thể dùng mô hình không phù hợp với tình huống (ví dụ bỏ qua độ cao điểm ném)", en: "AI may use a model that does not fit the situation (for example, it ignores the launch height)" },
            { vi: "AI luôn sai", en: "AI is always wrong" },
            { vi: "Không cần, AI luôn đúng", en: "We don't need to; AI is always right" }
          ],
          dung: 0,
          giai: { vi: "AI hữu ích nhưng có thể sai giả thiết; kết quả cần được kiểm tra bằng công thức, mô phỏng hoặc thí nghiệm.", en: "AI is useful but may use wrong assumptions; check results with formulas, simulations or experiments." }
        } }
      ],
      giang: [
        ["AI can help athletes and engineers choose the best angle.", "AI có thể giúp vận động viên và kĩ sư chọn góc tốt nhất."],
        ["But every model has assumptions. We must check them.", "Nhưng mô hình nào cũng có giả thiết. Ta phải kiểm tra chúng."]
      ],
      hoiGV: [["What assumption does the formula L = v₀² sin 2α / g use?", "Công thức L = v₀² sin 2α / g dùng giả thiết gì?", "No air resistance; launch and landing at the same height (bỏ qua sức cản; điểm ném, điểm rơi cùng độ cao)."]],
      tu: [["assumption", "/əˈsʌmpʃn/", "giả thiết"], ["optimal", "/ˈɒptɪməl/", "tối ưu"], ["reliable source", "/rɪˈlaɪəbl sɔːs/", "nguồn tin cậy"]],
      meo: "Mục tiêu tích hợp AI và khung 3439 NLa (Phụ lục I/III): sự hỗ trợ của công cụ AI giúp quyết định góc ném, vận tốc đầu tối ưu; năng lực số 1.1.NC1b: tìm kiếm, lọc thông tin. Không có mạng: giáo viên đọc sẵn một câu trả lời mẫu “45°” để học sinh phản biện. Số liệu ≈ 42° đã tính (xem slide 16)."
    },

    /* ===== 20. Câu hỏi trắc nghiệm ===== */
    {
      them: true, phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trắc nghiệm: chuyển động ném", en: "Quiz: projectile motion" },
      khoi: [
        { hoi: {
          cau: { vi: "Công thức tính tầm xa của chuyển động ném xiên (điểm ném, điểm rơi cùng độ cao) là", en: "The range of an oblique projectile (landing at the launch height) is" },
          chon: [{ vi: "L = v₀²·sin 2α / g", en: "L = v₀² sin 2α / g" }, { vi: "L = v₀²·sin²α / (2g)", en: "L = v₀² sin²α / (2g)" }, { vi: "L = v₀·√(2H/g)", en: "L = v₀ √(2H/g)" }, { vi: "L = v₀·sin α / g", en: "L = v₀ sin α / g" }],
          dung: 0,
          giai: { vi: "v₀²sin²α/(2g) là tầm cao; v₀√(2H/g) là tầm xa ném ngang; v₀sin α/g là thời gian lên đỉnh.", en: "v₀² sin²α/(2g) is the maximum height; v₀√(2H/g) is the range of a horizontal throw; v₀ sin α/g is the time to the top." }
        } },
        { hoi: {
          cau: { vi: "Chuyển động ném được phân tích thành hai chuyển động thành phần theo hai phương hợp với nhau góc", en: "Projectile motion is split into two component motions along two directions at an angle of" },
          chon: [{ vi: "45°", en: "45°" }, { vi: "90°", en: "90°" }, { vi: "bất kì", en: "any angle" }, { vi: "180°", en: "180°" }],
          dung: 1,
          giai: { vi: "Ox nằm ngang và Oy thẳng đứng vuông góc với nhau.", en: "Ox (horizontal) and Oy (vertical) are at right angles." }
        } },
        { hoi: {
          cau: { vi: "Viên bi X được ném ngang; cùng lúc, cùng độ cao, viên bi Y (cùng kích thước, khối lượng gấp đôi) được thả rơi. Bỏ qua sức cản.", en: "Ball X is thrown horizontally; at the same time and height, ball Y (same size, twice the mass) is dropped. Ignore air resistance." },
          chon: [{ vi: "Y chạm sàn trước X", en: "Y lands before X" }, { vi: "X chạm sàn trước Y", en: "X lands before Y" }, { vi: "Y chạm sàn khi X mới đi nửa đường", en: "Y lands when X is only halfway" }, { vi: "X và Y chạm sàn cùng lúc", en: "X and Y land at the same time" }],
          dung: 3,
          giai: { vi: "Theo phương thẳng đứng cả hai đều rơi tự do từ cùng độ cao.", en: "Vertically, both are in free fall from the same height." }
        } }
      ],
      giang: [["Answer the three questions. Then explain your choice in English.", "Trả lời ba câu hỏi. Sau đó giải thích lựa chọn bằng tiếng Anh."]],
      hoiGV: [["Which formula gives the maximum height?", "Công thức nào cho tầm cao?", "H = v₀² sin²α / (2g)."]],
      lenh: [["You can also answer on Quizizz with your phone.", "Các em cũng có thể trả lời trên Quizizz bằng điện thoại."]],
      tu: [["quiz", "/kwɪz/", "câu đố, trắc nghiệm"], ["right angle", "/raɪt ˈæŋɡl/", "góc vuông"]],
      meo: "Phần thêm: câu 2, 3, 5 trắc nghiệm trong KHBD (đáp án KHBD: 2 – C, 3 – B, 5 – D; thứ tự phương án ở đây đã đổi). Câu 2 và câu 3 KHBD bị mất công thức, kí hiệu góc → dựng lại theo SGK (câu 3 lấy 90°). Dùng cho tiết ôn tập hoặc giao Quizizz về nhà."
    },

    /* ===== 21. Hộp quà ===== */
    {
      them: true, phut: 7,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Ném ngang từ độ cao 20 m (g = 10 m/s²). Thời gian rơi là", en: "A horizontal throw from 20 m (g = 10 m/s²). The time of flight is" },
              chon: ["1 s", "2 s", "4 s", "√2 s"], dung: 1,
              dap: { vi: "t = √(2 · 20 / 10) = √4 = 2 s.", en: "t = √(2 × 20 / 10) = √4 = 2 s." } },
            { cau: { vi: "Ném ngang từ độ cao 20 m với v₀ = 15 m/s (g = 10 m/s²). Tầm xa là", en: "A horizontal throw from 20 m at v₀ = 15 m/s (g = 10 m/s²). The range is" },
              chon: ["15 m", "30 m", "20 m", "60 m"], dung: 1,
              dap: { vi: "L = 15 · 2 = 30 m.", en: "L = 15 × 2 = 30 m." } },
            { cau: { vi: "Với cùng v₀, góc ném nào cho tầm xa lớn nhất (điểm ném, điểm rơi cùng độ cao)?", en: "With the same v₀, which launch angle gives the longest range (same launch and landing height)?" },
              chon: ["30°", "45°", "60°", "90°"], dung: 1,
              dap: { vi: "45°, vì sin 2α = 1.", en: "45°, because sin 2α = 1." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Ném xiên v₀ = 20 m/s, α = 30°, g = 10 m/s². Tính tầm cao H.", en: "Oblique throw: v₀ = 20 m/s, α = 30°, g = 10 m/s². Find the maximum height H." },
              dap: { vi: "H = 400 · 0,25 / 20 = 5 m.", en: "H = 400 × 0.25 / 20 = 5 m." } },
            { cau: { vi: "Tại đỉnh quỹ đạo ném xiên, vận tốc của vật bằng bao nhiêu?", en: "What is the velocity at the top of an oblique trajectory?" },
              dap: { vi: "v = v₀·cos α (nằm ngang), khác 0.", en: "v = v₀ cos α (horizontal), not zero." } },
            { cau: { vi: "Góc nào cho cùng tầm xa với góc 25° (cùng v₀)?", en: "Which angle gives the same range as 25° (same v₀)?" },
              chon: ["50°", "65°", "75°", "35°"], dung: 1,
              dap: { vi: "65°, vì 25° + 65° = 90° (hai góc phụ nhau).", en: "65°, because 25° + 65° = 90° (complementary angles)." } },
            { cau: { vi: "Nêu hai bước chính khi dùng phần mềm phân tích video để tìm v₀.", en: "Give two main steps to find v₀ with video analysis software." },
              dap: { vi: "Đặt tỉ lệ và gốc toạ độ; theo dõi tự động vị trí vật rồi khớp x(t) với đường thẳng, độ dốc là v₀.", en: "Set the scale and the origin; auto-track the object, then fit x(t) with a straight line – the slope is v₀." } }
          ]
        } }
      ],
      giang: [
        ["Let's play the mystery boxes. Each team chooses a box.", "Chơi trò hộp quà bí mật. Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have thirty seconds for each box.", "Mỗi hộp có ba mươi giây."]],
      tu: [["mystery box", "/ˈmɪstri bɒks/", "hộp quà bí mật"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Phần thêm, dùng khi còn giờ hoặc tiết ôn tập. Đáp số đã tính lại với g = 10 m/s²."
    },

    /* ===== 22. Vận dụng – dự án ===== */
    {
      phut: 2,
      hd: { vi: "Vận dụng · Project", en: "Apply · Project" },
      tieu: { vi: "Quay lại câu hỏi nhảy xa – Dự án “Ném xa nhất, cao nhất”", en: "Back to the long jump – Project “The farthest and the highest throw”" },
      khoi: [
        { p: { vi: "**Xác nhận dự đoán đầu bài:** thành tích nhảy xa phụ thuộc vào **vận tốc đầu** (tốc độ chạy đà) và **góc giậm nhảy** (góc ném): L = v₀²·sin 2α / g.", en: "**Check the opening guess:** the long jump depends on the **initial speed** (run-up speed) and the **take-off angle** (launch angle): L = v₀² sin 2α / g." } },
        { p: { vi: "**Dự án nhóm (1 tuần):** tìm điều kiện ném vật trong không khí (ném bóng, ném tạ, ném lao hoặc bóng rổ) để đạt tầm xa hoặc độ cao lớn nhất.", en: "**Group project (1 week):** find how to throw an object in air (a ball, a shot, a javelin or a basketball) to get the longest range or the greatest height." } },
        { ds: [
          { vi: "Tìm thông tin, video tham khảo (1.1.NC1b); ghi nguồn.", en: "Find information and videos (1.1.NC1b); note the sources." },
          { vi: "Làm thí nghiệm: giữ nguyên v₀, thay đổi góc ném (ví dụ 30°, 40°, 45°, 50°, 60°), đo tầm xa; quay video và phân tích (3.2.NC1a).", en: "Experiment: keep v₀ the same, change the launch angle (for example 30°, 40°, 45°, 50°, 60°), measure the range; film and analyse it (3.2.NC1a)." },
          { vi: "So sánh với công thức; giải thích sai lệch (sức cản, độ cao điểm ném).", en: "Compare with the formula; explain the differences (air resistance, launch height)." },
          { vi: "Trình bày bằng slide hoặc poster điện tử (3.1.NC1a); ghi số liệu trung thực.", en: "Present your results with slides or a digital poster (3.1.NC1a); record your data honestly." }
        ], so: true }
      ],
      giang: [
        ["Remember the long jump question? Now you can answer it with a formula.", "Nhớ câu hỏi nhảy xa chứ? Bây giờ các em trả lời được bằng công thức."],
        ["In your project, change only the angle. Keep the speed the same.", "Trong dự án, chỉ thay đổi góc. Giữ nguyên vận tốc."]
      ],
      hoiGV: [["How can you keep the initial speed the same in every throw?", "Làm sao giữ vận tốc đầu như nhau ở mọi lần ném?", "Use a simple launcher, e.g. a spring or a rubber band pulled the same length (dùng bệ bắn lò xo, dây chun kéo cùng độ dài)."]],
      lenh: [["Choose your group and your sport today.", "Hôm nay chọn nhóm và môn thể thao."]],
      tu: [["project", "/ˈprɒdʒekt/", "dự án"], ["launcher", "/ˈlɔːntʃə(r)/", "bệ bắn"], ["digital poster", "/ˈdɪdʒɪtl ˈpəʊstə(r)/", "poster điện tử"]],
      meo: "Theo KHBD, hoạt động vận dụng: xác nhận lại đáp án phần mở đầu (thành tích nhảy xa phụ thuộc góc nhảy), giao hoạt động trải nghiệm cuối bài SGK, học sinh tự chọn nhóm, nộp báo cáo. Nội dung dự án theo Phụ lục I (năng lực: dự án tìm điều kiện ném vật đạt độ cao, tầm xa lớn nhất) và năng lực số 1.1.NC1b, 3.1.NC1a, 3.2.NC1a. KHBD dùng dụng cụ tự tạo để bắn vật theo phương ngang, phương xiên."
    },

    /* ===== 23. Ghép thẻ ===== */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ghép thuật ngữ Anh – Việt", en: "Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["projectile motion", "chuyển động ném"],
            ["horizontal projection", "ném ngang"],
            ["oblique projection", "ném xiên"],
            ["trajectory", "quỹ đạo"],
            ["range", "tầm xa"],
            ["maximum height", "tầm cao"],
            ["launch angle", "góc ném"],
            ["initial velocity", "vận tốc đầu"]
          ]
        } }
      ],
      giang: [["Come to the board and match the cards. Read each word aloud.", "Lên bảng ghép thẻ. Đọc to từng từ."]],
      hoiGV: [["What shape is the trajectory of a projectile?", "Quỹ đạo của vật bị ném có dạng gì?", "A parabola (parabol)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Phần thêm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 24. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Chuyển động ném = hai chuyển động thành phần **độc lập**: thẳng đều theo Ox + chuyển động có gia tốc g theo Oy.", en: "Projectile motion = two **independent** motions: uniform motion along Ox + motion with acceleration g along Oy." },
          { vi: "Ném ngang: **t = √(2H/g)** (không phụ thuộc v₀); **L = v₀·√(2H/g)**; quỹ đạo nửa parabol.", en: "Horizontal: **t = √(2H/g)** (independent of v₀); **L = v₀·√(2H/g)**; half a parabola." },
          { vi: "Ném xiên: v₀ₓ = v₀cos α, v₀ᵧ = v₀sin α; **H = v₀²sin²α / (2g)**; **L = v₀²sin 2α / g**, lớn nhất khi α = 45°.", en: "Oblique: v₀ₓ = v₀ cos α, v₀ᵧ = v₀ sin α; **H = v₀² sin²α / (2g)**; **L = v₀² sin 2α / g**, largest at α = 45°." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Ôn lại Bài 12; làm bài tập SGK; hoàn thành dự án nhóm và video phân tích (slide 18, 22).", en: "Review Lesson 12; do the textbook exercises; finish the group project and the video analysis (slides 18, 22)." },
          { vi: "Một hòn đá được ném ngang từ độ cao 80 m với v₀ = 15 m/s (g = 10 m/s²). Tính thời gian rơi và tầm xa. (Đáp số: 4 s; 60 m)", en: "A stone is thrown horizontally from 80 m at v₀ = 15 m/s (g = 10 m/s²). Find the time of flight and the range. (Answer: 4 s; 60 m)" },
          { vi: "Đọc trước Bài 13. Tổng hợp và phân tích lực. Cân bằng lực.", en: "Read Lesson 13. Adding and resolving forces. Balanced forces." }
        ] }
      ],
      giang: [
        ["Let's sum up. Split the motion into two parts and solve each part.", "Cùng tổng kết. Tách chuyển động thành hai phần và giải từng phần."],
        ["Next lesson we study forces. Thank you, class!", "Bài sau ta học về lực. Cảm ơn cả lớp!"]
      ],
      hoiGV: [["Does the time of flight of a horizontal throw depend on v₀?", "Thời gian rơi của vật ném ngang có phụ thuộc v₀ không?", "No, only on H (không, chỉ phụ thuộc H)."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Hướng dẫn về nhà theo KHBD: xem lại kiến thức Bài 12, hoàn thành hoạt động trải nghiệm, giải bài tập SGK, xem trước Bài 13. Bài hòn đá đã tính: t = √(2·80/10) = 4 s; L = 15·4 = 60 m."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 13. Tổng hợp và phân tích lực. Cân bằng lực.", en: "See you in Lesson 13. Composition and resolution of forces. Equilibrium of forces." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
