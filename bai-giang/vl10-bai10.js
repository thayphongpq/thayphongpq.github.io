/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 10. Sự rơi tự do
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 10 Su roi tu do.pptx" (Google Drive) – CHƯA ĐỐI CHIẾU ĐƯỢC POWERPOINT:
     công cụ đọc trả về nội dung rỗng (đã thử 2 lần) và tệp lớn hơn 10 MB nên không tải về được. Bài giảng soạn theo
     SGK Vật lí 10 KNTT và Phụ lục I/III; mọi đáp số đã tính lại. Thầy/cô đối chiếu với PowerPoint của mình
     (khởi động, ví dụ, bài tập) và bổ sung nếu cần.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 9;
     năng lực số 4.1.NC1a, 1.3.NC1a, 5.3.NC1a; mục tiêu tích hợp AI (mô hình lí thuyết và thực tế có lực cản);
     khung 3439 NLc, NLb.
   - Trang bài học bai/vl10-b10-roi-tu-do.json (tên tiếng Anh của bài, thuật ngữ, ví dụ ảnh hoạt nghiệm).
   Hình (thư mục vl10-bai10/): ong-newton.svg, hoat-nghiem.svg (bản song ngữ chép từ ../bai/hinh/vl10-b10-*.svg),
   bo-do-g.svg (sơ đồ bộ đo g), roi-co-can.svg (đồ thị mô hình) – sơ đồ minh hoạ.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Toàn bộ tiến trình (chưa đối chiếu PowerPoint). Khởi động dùng ô chữ GRAVITY ôn Bài 8–9 do người soạn đặt.
   - Bảng số liệu slide 11 lấy theo Bảng 10.1 SGK (t = 0,1 … 0,5 s; s = 0,049 … 1,227 m – đối chiếu lời giải SGK trên loigiaihay.com);
     mô hình lực cản (slide 12, hệ số cản k = 0,1 m⁻¹) là MÔ HÌNH MINH HOẠ.
   - Giá trị g ở xích đạo ≈ 9,78 m/s², ở hai cực ≈ 9,83 m/s² là giá trị phổ biến; nếu SGK in bảng khác, dùng số liệu SGK.
   Rà soát 13/12/2026: rà lại vật lí, tiếng Anh, IPA, đáp số (đúng); mục tiêu bổ sung 2 ý năng lực còn thiếu so với Phụ lục I;
     slide 11 thay số liệu minh hoạ bằng Bảng 10.1 SGK (g ≈ 9,82 ± 0,01 m/s², kèm cột Δs từng 0,1 s); về nhà thêm bài tập SGK
     (rơi 3,1 s, g = 9,8 m/s²: 47,1 m; 30,4 m/s; 14,0 m trong 0,5 s cuối); hình ống Newton, ảnh hoạt nghiệm làm bản song ngữ
     (dùng kí hiệu s như bài); thêm slide 7 thí nghiệm (video BBC buồng chân không E43-CfukEgs + mô phỏng PhET Projectile
     Motion, màn hình Drag); thêm khbd (1 tiết, 7 hoạt động); khởi động 4′ → 3′ để tổng phút phần chính = 45′.
     Thầy xem lại: mốc thời gian đoạn thả bóng trong video BBC (chưa đặt bd/kt); bộ đo g ở slide 11 là sơ đồ minh hoạ,
     số liệu là của SGK (không nói rõ đo bằng bộ nào). */
window.BAI_GIANG = {
  ma: "vl10-bai10",
  tomTat: "../#/bai/bai-10-su-roi-tu-do",
  tieuDe: { vi: "Bài 10. Sự rơi tự do", en: "Lesson 10. Free fall" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl10-bai10.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "1 tiết (45 phút) · tuần 9 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu dùng video và mô phỏng (slide 7).", en: "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the video and the simulation (slide 7)." },
        { vi: "Dụng cụ thí nghiệm sự rơi trong không khí: giấy A4, đồng xu hoặc hòn sỏi, viên bi nhỏ, tấm bìa phẳng; dây dọi.", en: "Equipment for falling in air: A4 paper, coins or small stones, a small marble, a flat piece of card; a plumb line." },
        { vi: "Ống Newton và bơm chân không (nếu trường có); bộ thí nghiệm đo g (nam châm điện, cổng quang, đồng hồ hiện số, hộp công tắc) để giới thiệu.", en: "Newton's tube and a vacuum pump (if available); the g-measuring set (electromagnet, light gate, digital timer, switch box) to show the class." },
        { vi: "Phiếu học tập: Bảng 10.1 (t, s, Δs, g) để học sinh điền; thẻ Đúng/Sai; bộ thẻ từ vựng Anh – Việt.", en: "Worksheet: Table 10.1 (t, s, Δs, g) for students to complete; True/False cards; English–Vietnamese word cards." }
      ],
      hs: [
        { vi: "SGK Vật lí 10 (Kết nối tri thức), vở ghi, máy tính cầm tay.", en: "Physics 10 textbook, notebook, calculator." },
        { vi: "Mỗi cặp: hai tờ giấy giống nhau và một đồng xu (hoặc hòn sỏi); mỗi nhóm một điện thoại có bảng tính (Excel/Google Trang tính) nếu được phép.", en: "Each pair: two identical sheets of paper and a coin (or a small stone); one phone with a spreadsheet app per group, if allowed." },
        { vi: "Ôn Bài 9 (chuyển động thẳng biến đổi đều: v = v₀ + at; d = v₀t + ½at²; v² − v₀² = 2ad).", en: "Review Lesson 9 (uniformly accelerated motion: v = v₀ + at; d = v₀t + ½at²; v² − v₀² = 2ad)." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu và khởi động", en: "Warm-up" }, slide: [1, 4], tiet: 1,
        mucTieu: { vi: "Ôn công thức chuyển động thẳng biến đổi đều (Bài 9); tạo hứng thú; nêu vấn đề “vật nặng có luôn rơi nhanh hơn vật nhẹ?”.", en: "Review uniformly accelerated motion; get interested; raise the question “do heavy objects always fall faster?”." },
        noiDung: { vi: "Giới thiệu mục tiêu, năng lực số và AI; ô chữ 7 hàng ôn Bài 8–9, từ khoá GRAVITY.", en: "Objectives, digital skills and AI; a 7-row crossword reviewing Lessons 8–9, keyword GRAVITY." },
        sanPham: { vi: "Các từ của ô chữ và từ khoá GRAVITY; dự đoán của học sinh cho câu hỏi mở đầu.", en: "The crossword answers and the keyword GRAVITY; students' predictions for the opening question." },
        toChuc: {
          chuyenGiao: "GV chào lớp, nêu câu hỏi “Vật nặng có luôn rơi nhanh hơn vật nhẹ không?” (slide 1), giới thiệu mục tiêu và năng lực số (slide 2–3, 2 phút); chia lớp 4 đội, phổ biến luật ô chữ: trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 4).",
          thucHien: "Các đội chọn hàng, nghe gợi ý tiếng Anh, thảo luận 10–15 giây, giơ tay trả lời và đánh vần từ bằng tiếng Anh (khoảng 3 phút).",
          baoCao: "Đội trả lời đúng đọc to từ; GV mở hàng, cộng điểm; đội đoán được từ khoá GRAVITY được thưởng điểm.",
          ketLuan: "GV chốt: trọng lực (gravity) làm các vật rơi; ghi các dự đoán của học sinh lên góc bảng để kiểm tra ở hoạt động sau."
        } },
      { ten: { vi: "Hình thành kiến thức I: Sự rơi trong không khí và sự rơi tự do", en: "Falling in air and free fall" }, slide: [5, 7], tiet: 1,
        mucTieu: { vi: "Qua thí nghiệm, nhận biết ảnh hưởng của lực cản không khí; phát biểu định nghĩa sự rơi tự do; biết khi nào sự rơi được coi là rơi tự do.", en: "Through experiments, see the effect of air resistance; define free fall; know when a fall can be treated as free fall." },
        noiDung: { vi: "Ba thí nghiệm thả vật (tờ giấy – hòn sỏi, giấy phẳng – giấy vo tròn, viên bi – tấm bìa); ống Newton; video buồng chân không và mô phỏng có/không có lực cản (slide 7, phần thêm).", en: "Three dropping experiments; Newton's tube; a vacuum-chamber video and a simulation with and without air resistance (slide 7, optional)." },
        sanPham: { vi: "Bảng kết quả thí nghiệm; kết luận: vật rơi nhanh chậm khác nhau do lực cản không khí; định nghĩa rơi tự do; đáp án câu hỏi nhanh (hòn sỏi rơi từ bàn).", en: "The results table; the conclusion about air resistance; the definition of free fall; the quick-question answer (a stone falling from a desk)." },
        toChuc: {
          chuyenGiao: "GV giao các cặp làm 3 thí nghiệm thả vật từ độ cao khoảng 1,5 m (slide 5): “Drop them at the same time. Which one lands first?”; sau đó chiếu hình ống Newton (slide 6) và hỏi “What happens without air?”.",
          thucHien: "Học sinh làm thí nghiệm theo cặp 3 phút, ghi kết quả; quan sát hình ống Newton, mô tả bằng một câu tiếng Anh; nếu có mạng, xem video BBC và chạy mô phỏng PhET (slide 7), ghi dự đoán trước mỗi lần thả.",
          baoCao: "Đại diện 2–3 cặp báo cáo kết quả từng thí nghiệm; lớp chọn đáp án câu hỏi nhanh slide 5, slide 6; so sánh dự đoán với video.",
          ketLuan: "GV chốt: vật nặng không phải lúc nào cũng rơi nhanh hơn; nguyên nhân là lực cản không khí; rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực; trong không khí, vật nhỏ, nặng rơi từ độ cao không lớn coi như rơi tự do. Học sinh chép định nghĩa."
        } },
      { ten: { vi: "Hình thành kiến thức II: Đặc điểm, công thức rơi tự do và gia tốc g", en: "Features, equations and g" }, slide: [8, 10], tiet: 1,
        mucTieu: { vi: "Mô tả phương, chiều, tính chất của rơi tự do; viết và vận dụng v = gt, s = ½gt², v² = 2gs; nêu đặc điểm của g và sự thay đổi theo vị trí địa lí.", en: "Describe the line, direction and type of motion; write and use v = gt, s = ½gt², v² = 2gs; describe g and how it changes with place." },
        noiDung: { vi: "Dây dọi, ảnh hoạt nghiệm (5 – 15 – 25 m); ba công thức suy ra từ Bài 9 với v₀ = 0, a = g; g theo vĩ độ, độ cao; ví dụ hòn đá rơi từ 45 m.", en: "The plumb line, the stroboscopic photo; three equations from Lesson 9 with v₀ = 0, a = g; g and latitude, height; the 45 m example." },
        sanPham: { vi: "Ba công thức trong vở; câu hỏi nhanh 19,6 m/s; lời giải ví dụ: 3 s; 30 m/s; 25 m.", en: "The three equations in notebooks; the quick question 19.6 m/s; the example answers 3 s, 30 m/s, 25 m." },
        toChuc: {
          chuyenGiao: "GV cho học sinh cầm dây dọi, quan sát ảnh hoạt nghiệm (slide 8) và hỏi “Why do the gaps get bigger?”; giao nhiệm vụ: từ công thức Bài 9, thay v₀ = 0, a = g để viết công thức rơi tự do (slide 9); giao ví dụ 45 m làm cá nhân (slide 10).",
          thucHien: "Học sinh thảo luận cặp 1 phút về ảnh hoạt nghiệm; tự suy ra ba công thức (2 phút); giải ví dụ cá nhân 3 phút rồi so với bạn bên cạnh.",
          baoCao: "Một học sinh lên bảng viết ba công thức và đọc bằng tiếng Anh (“v equals g t…”); một học sinh trình bày lời giải ví dụ; lớp chọn đáp án câu hỏi nhanh.",
          ketLuan: "GV chốt đặc điểm (thẳng đứng, từ trên xuống, nhanh dần đều, cùng gia tốc g tại một nơi), ba công thức và giá trị g ≈ 9,8 m/s² (lớn nhất ở hai cực, nhỏ nhất ở xích đạo, giảm khi lên cao). Nhắc đổi đơn vị và chọn chiều dương hướng xuống."
        } },
      { ten: { vi: "Năng lực số và tích hợp AI: xử lí số liệu g; lí thuyết và thực tế", en: "Digital skills and AI" }, slide: [11, 12], tiet: 1,
        mucTieu: { vi: "Vận hành an toàn thiết bị đo (4.1.NC1a); tổ chức bảng số liệu, tính g trung bình và sai số (1.3.NC1a); phân biệt mô hình rơi tự do với thực tế có lực cản, hiểu cách AI phân tích video, trung thực với số liệu (5.3.NC1a, NLc, NLb).", en: "Use the measuring devices safely; organise data, find mean g and its error; compare the free-fall model with reality; understand AI video analysis; be honest with data." },
        noiDung: { vi: "Sơ đồ bộ đo g và quy tắc an toàn; Bảng 10.1 SGK: tính Δs và g = 2s/t² bằng bảng tính; đồ thị mô hình v – t có lực cản; quy trình AI phân tích video; câu hỏi về trung thực số liệu.", en: "The g-measuring set and safety rules; Table 10.1: Δs and g = 2s/t² in a spreadsheet; the v–t model with air resistance; AI video analysis; a question on honest data." },
        sanPham: { vi: "Phiếu Bảng 10.1 đã điền: g ≈ 9,82 ± 0,01 m/s²; nhận xét Δs tăng đều ≈ 0,1 m; câu trả lời đúng “báo cáo đúng 9,1 m/s² và giải thích”.", en: "The completed Table 10.1: g ≈ 9.82 ± 0.01 m/s²; the comment that Δs grows by ≈ 0.1 m; the correct answer “report 9.1 m/s² and explain”." },
        toChuc: {
          chuyenGiao: "GV giới thiệu bộ đo g và quy tắc an toàn (slide 11), phát phiếu Bảng 10.1, giao nhóm 4 tính Δs và g (bằng máy tính cầm tay hoặc bảng tính) trong 3 phút; sau đó chiếu đồ thị mô hình và quy trình AI (slide 12).",
          thucHien: "Nhóm chia nhau tính, nhập công thức `=2*B2/A2^2`, tính trung bình và sai số; quan sát hai đường trên đồ thị, trả lời “At the start, why are the two lines almost the same?”.",
          baoCao: "Hai nhóm đọc kết quả g và sai số; cả lớp so sánh; lớp chọn đáp án câu hỏi về trung thực số liệu.",
          ketLuan: "GV chốt: rơi tự do là nhanh dần đều (Δs tăng đều), g ≈ 9,8 m/s²; kết quả đo phải ghi kèm sai số; mô hình lí thuyết khác thực tế khi lực cản lớn; luôn báo cáo đúng số liệu và ghi rõ phần do AI tính. Lớp không có mạng/thiết bị: chỉ dùng phiếu và đồ thị trên slide."
        } },
      { ten: { vi: "Luyện tập", en: "Practice" }, slide: [13, 13], tiet: 1,
        mucTieu: { vi: "Vận dụng định nghĩa, công thức rơi tự do và đặc điểm của g vào câu hỏi ngắn; luyện nói thuật ngữ tiếng Anh.", en: "Use the definition, the equations and facts about g in short questions; practise the English terms." },
        noiDung: { vi: "Trò chơi hộp quà bí mật 8 hộp (định nghĩa, thời gian rơi 2 s, vận tốc 10 m/s, quãng đường từng giây, g ở xích đạo và hai cực, đọc công thức).", en: "An 8-box mystery game (definition, a 2 s fall, 10 m/s, distance in each second, g at the equator and poles, reading a formula aloud)." },
        sanPham: { vi: "Câu trả lời của các đội; điểm của các đội.", en: "Team answers and scores." },
        toChuc: {
          chuyenGiao: "GV tổ chức trò chơi theo 4 đội (slide 13): mỗi đội chọn một hộp, có 20 giây thảo luận; trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm.",
          thucHien: "Các đội lần lượt chọn hộp, giải nhanh trên nháp, cử một bạn trả lời.",
          baoCao: "Đội trả lời; GV mở đáp án và lời giải trên slide; đội khác bổ sung nếu sai.",
          ketLuan: "GV sửa lỗi thường gặp: quên v₀ = 0, nhầm quãng đường trong giây thứ n với quãng đường sau n giây, quên căn bậc hai khi tính t. Thiếu giờ chỉ chơi 4 hộp."
        } },
      { ten: { vi: "Vận dụng", en: "Real life" }, slide: [14, 14], tiet: 1,
        mucTieu: { vi: "Liên hệ sự rơi tự do với đời sống: đo độ sâu giếng, nhảy dù, thí nghiệm trên Mặt Trăng, an toàn khi ở trên cao.", en: "Link free fall to real life: well depth, skydiving, the Moon experiment, safety at heights." },
        noiDung: { vi: "Các tình huống thực tế trên slide 14 (phần thêm) và câu hỏi vì sao không thả đồ vật từ tầng cao.", en: "The real-life situations on slide 14 (optional) and why we never drop things from high floors." },
        sanPham: { vi: "Câu trả lời của học sinh; phép tính độ sâu giếng ≈ 19,6 m và vận tốc ≈ 19,8 m/s khi rơi từ 20 m.", en: "Students' answers; the well depth ≈ 19.6 m and the speed ≈ 19.8 m/s for a 20 m fall." },
        toChuc: {
          chuyenGiao: "GV nêu từng tình huống, yêu cầu học sinh giải thích bằng một câu tiếng Anh ngắn (slide 14).",
          thucHien: "Học sinh thảo luận cặp 1 phút, tính nhanh độ sâu giếng.",
          baoCao: "Một số học sinh trả lời; GV gọi thêm học sinh nhận xét.",
          ketLuan: "GV chốt: người nhảy dù đã bung dù không rơi tự do; trên Mặt Trăng mọi vật rơi như nhau; nhắc an toàn – không ném, thả đồ vật từ trên cao. Nếu hết giờ, giao slide này về nhà."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review and homework" }, slide: [15, 18], tiet: 1,
        mucTieu: { vi: "Hệ thống kiến thức và từ vựng; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà và chuẩn bị Bài 11.", en: "Sum up knowledge and vocabulary; quick check; give homework and prepare Lesson 11." },
        noiDung: { vi: "Ghép thẻ Anh – Việt 8 cặp; Đúng/Sai 5 câu (phần thêm); phần Ghi nhớ; bài tập về nhà (bài 80 m, bài SGK 3,1 s, quay video chậm), đọc trước Bài 11.", en: "Match 8 card pairs; 5 true/false statements (optional); the Remember box; homework (80 m problem, textbook 3.1 s problem, slow-motion video); read Lesson 11." },
        sanPham: { vi: "Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà (đáp số: 4 s; 40 m/s; 35 m và 47,1 m; 30,4 m/s; 14,0 m).", en: "Game results; homework written down (answers: 4 s; 40 m/s; 35 m and 47.1 m; 30.4 m/s; 14.0 m)." },
        toChuc: {
          chuyenGiao: "GV tổ chức ghép thẻ (slide 15), nếu còn thời gian chơi Đúng/Sai (slide 16), sau đó chiếu phần tổng kết (slide 17).",
          thucHien: "Mỗi đội cử một bạn lên ghép thẻ và đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai.",
          baoCao: "Đội nhanh và đúng nhất được khen; học sinh sửa lại câu sai bằng tiếng Anh.",
          ketLuan: "GV tổng kết ba ý chính và ba công thức, giao bài tập về nhà, dặn đọc Bài 11 và chuẩn bị mẫu báo cáo thực hành; chào lớp (slide 18)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương II. Động học", en: "Chapter 2. Kinematics" },
      tieu: { vi: "Bài 10. Sự rơi tự do", en: "Lesson 10. Free fall" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 1 tiết · Tuần 9 (theo kế hoạch giáo dục)", en: "Time: 1 period · Week 9 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 10: free fall.", "Hôm nay chúng ta học Bài 10: Sự rơi tự do."],
        ["Does a heavy object always fall faster than a light one? Let's find out.", "Vật nặng có luôn rơi nhanh hơn vật nhẹ không? Cùng tìm hiểu."]
      ],
      lenh: [["Open your textbooks to Lesson 10, please.", "Các em mở sách đến Bài 10."], ["Take out two sheets of paper and a small stone or a coin.", "Các em lấy hai tờ giấy và một hòn sỏi nhỏ hoặc đồng xu."]],
      tu: [["free fall", "/friː fɔːl/", "sự rơi tự do"], ["fall", "/fɔːl/", "rơi"]],
      meo: "Bài 1 tiết (Phụ lục III: tuần 9). Tiến trình (45′): mục tiêu, năng lực số (2′) → khởi động (3′) → I. Sự rơi trong không khí (5′) → II. Rơi tự do: định nghĩa, ống Newton (4′), đặc điểm (4′), công thức và g (5′), ví dụ (4′) → xử lí số liệu Bảng 10.1 (5′) → AI: lí thuyết và thực tế (4′) → luyện tập hộp quà (5′) → củng cố (2′) → về nhà (2′). Slide thí nghiệm (video, mô phỏng – slide 7), vận dụng và Đúng/Sai là phần thêm. CHƯA ĐỐI CHIẾU ĐƯỢC PowerPoint của thầy (tệp không đọc được) – soạn theo SGK KNTT và Phụ lục I/III. Bài 11 (thực hành đo g) sẽ làm thí nghiệm thật."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 1,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Phát biểu định nghĩa: rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực.", en: "State the definition: free fall is falling under the force of gravity only." },
          { vi: "Mô tả đặc điểm: phương thẳng đứng, chiều từ trên xuống, chuyển động thẳng nhanh dần đều.", en: "Describe its features: vertical, downwards, uniformly accelerated linear motion." },
          { vi: "Viết và vận dụng: v = gt; s = ½gt²; v² = 2gs. Nêu đặc điểm của g và sự thay đổi của g theo vị trí địa lí.", en: "Write and use: v = gt; s = ½gt²; v² = 2gs. Describe g and how it changes from place to place on Earth." },
          { vi: "Nhận biết ảnh hưởng của lực cản không khí; biết khi nào sự rơi được coi là rơi tự do.", en: "Recognise the effect of air resistance; know when a fall can be treated as free fall." }
        ], so: true },
        { p: { vi: "**Năng lực**: nhận biết, nêu được khái niệm và quy luật của sự rơi tự do; làm thí nghiệm đơn giản về các yếu tố ảnh hưởng đến sự rơi; giải bài tập rơi tự do, giải thích định tính sự khác nhau giữa rơi tự do và rơi có lực cản; tính g và sai số từ số liệu thực nghiệm. **Phẩm chất**: hứng thú; tỉ mỉ, khách quan, trung thực khi xử lí số liệu; bảo quản thiết bị.", en: "**Skills**: identify and state the concepts and laws of free fall; do simple experiments on what affects falling; solve free-fall problems and explain how free fall differs from falling with air resistance; calculate g and its error from data. **Attitudes**: be curious; be careful, objective and honest with data; take care of the equipment." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["We will learn three equations of free fall and the value of g.", "Chúng ta sẽ học ba công thức rơi tự do và giá trị của g."]
      ],
      hoiGV: [["What do you think g stands for?", "Theo em g là kí hiệu của đại lượng nào?", "The acceleration due to gravity (gia tốc rơi tự do)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["gravity", "/ˈɡrævəti/", "trọng lực, lực hấp dẫn"], ["air resistance", "/eə rɪˈzɪstəns/", "lực cản không khí"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
    },

    /* ===== 3. Năng lực số và AI ===== */
    {
      phut: 1,
      hd: { vi: "Năng lực số và AI · Digital skills and AI", en: "Digital skills and AI" },
      tieu: { vi: "Năng lực số và AI trong bài", en: "Digital skills and AI in this lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em làm gì", en: "What you do" }],
          hang: [
            [{ vi: "4.1.NC1a", en: "4.1.NC1a" }, { vi: "Bảo vệ thiết bị: vận hành an toàn nam châm điện, hộp công tắc, đồng hồ đo thời gian hiện số.", en: "Protect devices: use the electromagnet, the switch box and the digital timer safely." }],
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Quản lí dữ liệu: tổ chức bảng số liệu quãng đường – thời gian rơi, tính giá trị trung bình của g.", en: "Manage data: organise a table of falling distance and time; calculate the mean value of g." }],
            [{ vi: "5.3.NC1a", en: "5.3.NC1a" }, { vi: "Sáng tạo với công nghệ số: dùng mô phỏng hoặc video quay chậm minh hoạ sự khác nhau giữa rơi tự do và rơi có lực cản.", en: "Be creative with technology: use a simulation or a slow-motion video to show free fall and falling with air resistance." }],
            [{ vi: "AI", en: "AI" }, { vi: "Phân tích sự khác nhau giữa mô hình lí thuyết (rơi tự do) và thực tế (có lực cản) bằng mô phỏng.", en: "Analyse the difference between the theory (free fall) and reality (with air resistance) with a simulation." }],
            [{ vi: "NLc", en: "NLc" }, { vi: "Biết dùng phần mềm phân tích video có AI để tách ảnh hưởng của trọng lực và lực cản; hiểu cách AI xử lí hình ảnh để tính g.", en: "Use AI video analysis software to separate the effects of gravity and air resistance; understand how the AI uses images to find g." }],
            [{ vi: "NLb", en: "NLb" }, { vi: "Trung thực, có trách nhiệm khi dùng kết quả từ AI; không sửa số liệu để có g “đẹp”.", en: "Be honest and responsible with AI results; never change data to get a “nice” g." }]
          ]
        } }
      ],
      giang: [
        ["In this lesson, we work with real data and a computer model.", "Trong bài này, chúng ta làm việc với số liệu thật và một mô hình máy tính."],
        ["Honest data is more important than a nice answer.", "Số liệu trung thực quan trọng hơn một đáp số đẹp."]
      ],
      hoiGV: [["Why should we never change our data?", "Vì sao không bao giờ được sửa số liệu?", "Science needs honest results; changed data hides real errors (khoa học cần kết quả trung thực)."]],
      tu: [["digital timer", "/ˈdɪdʒɪtl ˈtaɪmə(r)/", "đồng hồ đo thời gian hiện số"], ["electromagnet", "/ɪˈlektrəʊmæɡnət/", "nam châm điện"], ["slow motion", "/sləʊ ˈməʊʃn/", "quay chậm"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLb). Thực hiện ở slide 7 (mô phỏng, video – 5.3.NC1a), slide 11 (đo g, bảng số liệu, an toàn thiết bị) và slide 12 (mô hình lực cản, AI phân tích video)."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Ô chữ: ôn Bài 8 – 9", en: "Crossword: review Lessons 8 – 9" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "GRAVITY",
          hang: [
            { dap: "GRAPH", vt: 0, goiY: { vi: "Đồ thị v – t (velocity–time …) giúp tìm gia tốc và độ dịch chuyển (5 chữ cái).", en: "A velocity–time … helps us find acceleration and displacement (5 letters)." } },
            { dap: "TRAPEZIUM", vt: 1, goiY: { vi: "Diện tích dưới đồ thị v – t của chuyển động biến đổi đều là diện tích hình …", en: "The area under the v–t graph of uniformly accelerated motion is the area of a …" } },
            { dap: "DISPLACEMENT", vt: 5, goiY: { vi: "d = v₀t + ½at² là công thức tính … (độ dịch chuyển).", en: "d = v₀t + ½at² gives the …" } },
            { dap: "VELOCITY", vt: 0, goiY: { vi: "v = v₀ + at là công thức tính … tức thời.", en: "v = v₀ + at gives the instantaneous …" } },
            { dap: "INITIAL", vt: 0, goiY: { vi: "v₀ là vận tốc ban đầu: … velocity.", en: "v₀ is the … velocity." } },
            { dap: "STRAIGHT", vt: 1, goiY: { vi: "Chuyển động thẳng biến đổi đều có quỹ đạo là đường …", en: "Uniformly accelerated linear motion has a … path." } },
            { dap: "UNIFORMLY", vt: 8, goiY: { vi: "Gia tốc không đổi: chuyển động … accelerated (biến đổi đều).", en: "Constant acceleration: … accelerated motion." } }
          ],
          loiKet: { vi: "GRAVITY – trọng lực: nguyên nhân làm mọi vật rơi!", en: "GRAVITY – the force that makes everything fall!" }
        } }
      ],
      giang: [
        ["Let's play a crossword. The words come from Lessons 8 and 9.", "Chúng ta chơi ô chữ. Các từ thuộc Bài 8 và Bài 9."],
        ["The keyword is the reason why things fall.", "Từ khoá là nguyên nhân làm các vật rơi."]
      ],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "GRAVITY (trọng lực)."]],
      lenh: [["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["crossword", "/ˈkrɒswɜːd/", "ô chữ"], ["keyword", "/ˈkiːwɜːd/", "từ khoá"]],
      meo: "Không đối chiếu được phần khởi động trong PowerPoint của thầy; ô chữ do người soạn đặt, ôn Bài 8–9 và dẫn vào bài (GRAVITY). Có thể thay bằng tình huống: thả cùng lúc một tờ giấy và một hòn sỏi – vật nào chạm đất trước?"
    },

    /* ===== 5. I. Sự rơi trong không khí ===== */
    {
      phut: 5,
      hd: { vi: "I. Sự rơi trong không khí", en: "I. Falling in air" },
      tieu: { vi: "I. Sự rơi trong không khí – Thí nghiệm", en: "I. Falling in air – Experiments" },
      khoi: [
        { p: { vi: "Thả cùng lúc, từ cùng một độ cao:", en: "Drop at the same time, from the same height:" } },
        { bang: {
          dau: [{ vi: "Thí nghiệm", en: "Experiment" }, { vi: "Kết quả", en: "Result" }],
          hang: [
            [{ vi: "1. Một tờ giấy phẳng và một hòn sỏi (đồng xu)", en: "1. A flat sheet of paper and a small stone (a coin)" }, { vi: "Hòn sỏi rơi nhanh hơn", en: "The stone falls faster" }],
            [{ vi: "2. Hai tờ giấy giống nhau, một tờ vo tròn", en: "2. Two identical sheets of paper, one screwed up into a ball" }, { vi: "Tờ vo tròn rơi nhanh hơn (cùng khối lượng!)", en: "The paper ball falls faster (same mass!)" }],
            [{ vi: "3. Một viên bi nhỏ và một tấm bìa phẳng nặng hơn viên bi", en: "3. A small marble and a flat piece of card that is heavier than the marble" }, { vi: "Viên bi (nhẹ hơn) vẫn có thể rơi nhanh hơn", en: "The lighter marble can still fall faster" }]
          ]
        } },
        { ghiNho: [
          { vi: "Vật nặng **không phải lúc nào** cũng rơi nhanh hơn vật nhẹ. Nguyên nhân làm các vật rơi nhanh, chậm khác nhau trong không khí là **lực cản của không khí**.", en: "Heavy objects do **not always** fall faster than light ones. Objects fall at different rates in air because of **air resistance**." }
        ] },
        { hoi: {
          cau: { vi: "Ở thí nghiệm 2, vì sao tờ giấy vo tròn rơi nhanh hơn?", en: "In experiment 2, why does the paper ball fall faster?" },
          chon: [{ vi: "Diện tích bề mặt nhỏ hơn nên lực cản không khí nhỏ hơn", en: "It has a smaller surface area, so less air resistance" }, { vi: "Nó nặng hơn", en: "It is heavier" }, { vi: "Trọng lực của nó lớn hơn", en: "Gravity on it is bigger" }],
          dung: 0,
          giai: { vi: "Hai tờ giấy cùng khối lượng; chỉ khác hình dạng → khác lực cản không khí.", en: "Both sheets have the same mass; only their shape differs → different air resistance." }
        } }
      ],
      giang: [
        ["Drop the two objects at the same time. Which one hits the floor first?", "Thả hai vật cùng lúc. Vật nào chạm sàn trước?"],
        ["The two sheets of paper have the same mass, but they fall differently.", "Hai tờ giấy có cùng khối lượng nhưng rơi khác nhau."],
        ["Air resistance makes the difference.", "Lực cản không khí tạo nên sự khác nhau."]
      ],
      hoiGV: [
        ["Do heavy objects always fall faster?", "Vật nặng có luôn rơi nhanh hơn không?", "No (không) – look at experiment 3."],
        ["What does air resistance depend on?", "Lực cản không khí phụ thuộc vào gì?", "Shape, surface area and speed (hình dạng, diện tích bề mặt, tốc độ)."]
      ],
      lenh: [["Work in pairs. Drop them from the same height.", "Làm theo cặp. Thả từ cùng một độ cao."], ["Listen: which one lands first?", "Nghe xem: vật nào chạm sàn trước?"]],
      tu: [["drop", "/drɒp/", "thả rơi"], ["surface area", "/ˈsɜːfɪs ˈeəriə/", "diện tích bề mặt"], ["marble", "/ˈmɑːbl/", "viên bi"]],
      meo: "Theo SGK KNTT, phần I. Sự rơi trong không khí (các thí nghiệm thả vật) và Phụ lục I (“qua thí nghiệm nhận biết ảnh hưởng của sức cản không khí”). Học sinh làm ngay tại chỗ với giấy và đồng xu/hòn sỏi; thả từ độ cao khoảng 1,5 m. Với thí nghiệm 3, giáo viên chuẩn bị tấm bìa đủ rộng."
    },

    /* ===== 6. Định nghĩa, ống Newton ===== */
    {
      phut: 4,
      hd: { vi: "II. Sự rơi tự do", en: "II. Free fall" },
      tieu: { vi: "1. Định nghĩa sự rơi tự do – Ống Newton", en: "1. What is free fall? – Newton's tube" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai10/ong-newton.svg", w: 560, h: 470, alt: "Ống Newton: có không khí bi rơi trước; hút hết không khí bi và lông chim rơi như nhau",
              chu: { vi: "Hút hết không khí → viên bi và lông chim rơi nhanh như nhau.", en: "Remove the air → the marble and the feather fall at the same rate." } } ],
          [ { ghiNho: [
              { vi: "**Sự rơi tự do** là sự rơi chỉ dưới tác dụng của **trọng lực**.", en: "**Free fall** is falling under the force of **gravity** only." },
              { vi: "Trong không khí, nếu lực cản rất nhỏ so với trọng lực (hòn đá, viên bi sắt rơi từ độ cao không lớn), coi như rơi tự do.", en: "In air, if air resistance is very small compared with gravity (a stone or an iron ball dropped from a small height), we can treat the fall as free fall." }
            ] },
            { hoi: {
              cau: { vi: "Trường hợp nào có thể coi là rơi tự do?", en: "Which fall can be treated as free fall?" },
              chon: [{ vi: "Hòn sỏi rơi từ bàn xuống sàn", en: "A stone falling from a desk to the floor" }, { vi: "Chiếc lá rơi từ cành cây", en: "A leaf falling from a tree" }, { vi: "Người nhảy dù đã bung dù", en: "A skydiver with an open parachute" }],
              dung: 0,
              giai: { vi: "Hòn sỏi nhỏ, nặng, rơi từ độ cao nhỏ: lực cản không đáng kể so với trọng lực.", en: "A small, heavy stone over a short height: air resistance is tiny compared with gravity." }
            } } ]
        ] }
      ],
      giang: [
        ["In Newton's tube with air, the marble falls first.", "Trong ống Newton còn không khí, viên bi rơi trước."],
        ["When we pump out the air, the marble and the feather fall together.", "Khi hút hết không khí, viên bi và lông chim rơi cùng nhau."],
        ["Free fall means falling under gravity only.", "Rơi tự do là rơi chỉ dưới tác dụng của trọng lực."]
      ],
      hoiGV: [["Why does the feather fall as fast as the marble in a vacuum?", "Vì sao trong chân không lông chim rơi nhanh như viên bi?", "No air resistance – only gravity acts (không còn lực cản)."]],
      lenh: [["Look at the picture and describe it in English.", "Nhìn hình và mô tả bằng tiếng Anh."]],
      tu: [["vacuum", "/ˈvækjuːm/", "chân không"], ["feather", "/ˈfeðə(r)/", "lông chim"], ["Newton's tube", "/ˈnjuːtnz tjuːb/", "ống Newton"]],
      meo: "Theo SGK KNTT, II.1 (định nghĩa) và thí nghiệm ống Newton. Hình: bản song ngữ của hình trang bài học. Nếu trường có ống Newton và bơm chân không: làm thí nghiệm thật; nếu không, chiếu video buồng chân không ở slide 7."
    },

    /* ===== 7. Thí nghiệm: video thật và mô phỏng ===== */
    {
      them: true,
      phut: 6,
      hd: { vi: "Tiết 1 · Thí nghiệm · Experiment", en: "Period 1 · Experiment corner" },
      tieu: { vi: "Rơi trong không khí và trong chân không: video thật và mô phỏng", en: "Falling in air and in a vacuum: a real video and a simulation" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Bóng bowling và lông vũ rơi trong buồng chân không lớn nhất thế giới (BBC)", en: "A bowling ball and feathers in the world's biggest vacuum chamber (BBC)" },
              yt: "E43-CfukEgs",
              nguon: "YouTube – kênh BBC (Human Universe, Brian Cox), miễn phí", dai: "~5 phút",
              ghi: { vi: "Video tiếng Anh; nếu thiếu giờ chỉ chiếu hai lần thả (có không khí, rồi chân không).", en: "The video is in English; if time is short, show only the two drops (with air, then in a vacuum)." },
              kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Brian Cox visits the world's biggest vacuum | Human Universe - BBC”, tác giả BBC",
              ds: [
                { vi: "Lần 1, buồng còn không khí: thả cùng lúc bóng bowling và chùm lông vũ. Dự đoán: vật nào chạm đất trước?", en: "Drop 1, with air in the chamber: the bowling ball and the feathers are released together. Predict: which lands first?" },
                { vi: "Lần 2, đã hút hết không khí: dự đoán lại trước khi xem.", en: "Drop 2, after the air is pumped out: predict again before you watch." },
                { vi: "Kết luận: trong chân không hai vật chạm đất cùng lúc → chỉ còn trọng lực → rơi tự do, cùng gia tốc g.", en: "Conclude: in a vacuum they land together → only gravity acts → free fall with the same acceleration g." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Mô phỏng: có và không có lực cản không khí (PhET, màn hình Drag)", en: "Simulation: with and without air resistance (PhET, Drag screen)" },
              url: "https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_all.html?locale=en",
              nguon: "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
              ghi: { vi: "Mô phỏng chuyển động ném; ở bài này chỉ dùng để so sánh mô hình lí thuyết và thực tế (Bài 12 dùng lại).", en: "A projectile simulation; here we only use it to compare the theory with reality (we use it again in Lesson 12)." },
              kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “Projectile Motion”",
              ds: [
                { vi: "Chọn màn hình Drag. Tắt Air Resistance, bắn một quả đạn: đây là mô hình lí thuyết (chỉ có trọng lực).", en: "Choose the Drag screen. Turn Air Resistance off and fire a cannonball: this is the theory (gravity only)." },
                { vi: "Bật Air Resistance, bắn lại với cùng góc và tốc độ. Dự đoán: quỹ đạo thay đổi thế nào?", en: "Turn Air Resistance on and fire again at the same angle and speed. Predict: how does the path change?" },
                { vi: "Tăng đường kính (diameter) hoặc giảm khối lượng (mass) rồi bắn lại: lực cản ảnh hưởng càng nhiều – giống tờ giấy so với hòn sỏi.", en: "Make the diameter bigger or the mass smaller and fire again: air resistance matters more – like a sheet of paper compared with a stone." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Now let's watch a real experiment in a huge vacuum chamber.", "Bây giờ chúng ta xem một thí nghiệm thật trong một buồng chân không khổng lồ."],
        ["First, there is air in the chamber. Then the air is pumped out.", "Lần đầu, buồng còn không khí. Sau đó không khí được hút hết."],
        ["Predict what will happen before each drop.", "Hãy dự đoán điều sẽ xảy ra trước mỗi lần thả."],
        ["In the simulation, we switch air resistance off and on and compare the two paths.", "Trong mô phỏng, chúng ta tắt rồi bật lực cản không khí và so sánh hai quỹ đạo."]
      ],
      hoiGV: [
        ["In a vacuum, which lands first: the bowling ball or the feathers?", "Trong chân không, bóng bowling hay lông vũ chạm đất trước?", "They land at the same time; only gravity acts (chạm đất cùng lúc vì chỉ có trọng lực)."],
        ["In the simulation, what happens to the path when air resistance is on?", "Trong mô phỏng, quỹ đạo thay đổi thế nào khi bật lực cản?", "It is lower and shorter (thấp hơn, ngắn hơn)."]
      ],
      lenh: [["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."], ["Watch carefully. Who can describe what happened?", "Quan sát kĩ. Ai mô tả được điều vừa xảy ra?"]],
      tu: [["vacuum chamber", "/ˈvækjuːm ˈtʃeɪmbə(r)/", "buồng chân không"], ["pump out", "/pʌmp aʊt/", "hút ra"], ["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["prediction", "/prɪˈdɪkʃn/", "dự đoán"]],
      meo: "Slide thêm, đặt ngay sau phần ống Newton (SGK: sự rơi trong không khí và trong chân không; Phụ lục I: “qua thí nghiệm nhận biết ảnh hưởng của sức cản không khí”; năng lực số 5.3.NC1a – dùng mô phỏng, video). Cần mạng: bấm “▶ Mở ngay trên slide” (video) hoặc mở mô phỏng PhET. Không có mạng: dùng hình ống Newton (slide 6) và thí nghiệm tờ giấy (slide 5). Video quay tại buồng chân không của NASA (Mỹ)."
    },

    /* ===== 8. Đặc điểm ===== */
    {
      phut: 4,
      hd: { vi: "II. Sự rơi tự do", en: "II. Free fall" },
      tieu: { vi: "2. Đặc điểm của chuyển động rơi tự do", en: "2. Features of free fall" },
      khoi: [
        { cot: [
          [ { ds: [
              { vi: "**Phương:** thẳng đứng (phương của dây dọi).", en: "**Line:** vertical (the line of a plumb line)." },
              { vi: "**Chiều:** từ trên xuống dưới.", en: "**Direction:** downwards." },
              { vi: "**Tính chất:** chuyển động thẳng nhanh dần đều.", en: "**Type:** uniformly accelerated linear motion (speeding up)." },
              { vi: "**Gia tốc:** tại một nơi gần mặt đất, mọi vật rơi tự do với cùng gia tốc **g ≈ 9,8 m/s²** (tính gần đúng lấy 10 m/s²).", en: "**Acceleration:** at one place near the Earth's surface, all objects in free fall have the same acceleration **g ≈ 9.8 m/s²** (often rounded to 10 m/s²)." }
            ] },
            { p: { vi: "Ảnh hoạt nghiệm: quãng đường rơi trong các giây liên tiếp 5 m, 15 m, 25 m – hiệu luôn bằng 10 m → nhanh dần đều.", en: "Stroboscopic photo: the distances in each second are 5 m, 15 m, 25 m – they always differ by 10 m → uniform acceleration." } } ],
          [ { hinh: "vl10-bai10/hoat-nghiem.svg", w: 540, h: 560, alt: "Ảnh hoạt nghiệm vật rơi tự do tại t = 0, 1, 2, 3 s với g = 10 m/s²",
              chu: { vi: "Ảnh hoạt nghiệm (g = 10 m/s²).", en: "A stroboscopic photo (g = 10 m/s²)." } } ]
        ] }
      ],
      giang: [
        ["A freely falling object moves vertically downwards.", "Vật rơi tự do chuyển động theo phương thẳng đứng, chiều từ trên xuống."],
        ["It speeds up uniformly. Its acceleration is g, about nine point eight metres per second squared.", "Nó nhanh dần đều. Gia tốc là g, khoảng 9,8 m/s²."],
        ["In each second, it falls ten metres more than in the second before.", "Mỗi giây sau, vật rơi được thêm 10 m so với giây trước."]
      ],
      hoiGV: [["Why do the gaps between the balls in the photo get bigger?", "Vì sao khoảng cách giữa các vị trí trong ảnh tăng dần?", "The ball speeds up (vật rơi nhanh dần)."]],
      lenh: [["Hold a string with a weight. That is a plumb line.", "Cầm sợi dây có treo vật nặng. Đó là dây dọi."]],
      tu: [["vertical", "/ˈvɜːtɪkl/", "thẳng đứng"], ["downwards", "/ˈdaʊnwədz/", "hướng xuống"], ["plumb line", "/plʌm laɪn/", "dây dọi"], ["stroboscopic photo", "/ˌstrəʊbəˈskɒpɪk ˈfəʊtəʊ/", "ảnh hoạt nghiệm"]],
      meo: "Theo SGK KNTT, II. Đặc điểm của chuyển động rơi tự do (phương, chiều, tính chất, gia tốc) và Phụ lục I. Hình ảnh hoạt nghiệm: bản song ngữ của hình trang bài học (g = 10 m/s²: 5 – 15 – 25 m). Số liệu thật của SGK (Bảng 10.1) dùng ở slide 11."
    },

    /* ===== 9. Công thức, g ===== */
    {
      phut: 5,
      hd: { vi: "II. Sự rơi tự do", en: "II. Free fall" },
      tieu: { vi: "3. Công thức rơi tự do. Gia tốc rơi tự do g", en: "3. Free-fall equations. The acceleration g" },
      khoi: [
        { cot: [
          [ { p: { vi: "Rơi tự do là chuyển động nhanh dần đều với v₀ = 0, a = g (chọn chiều dương hướng xuống, gốc thời gian lúc thả):", en: "Free fall is uniformly accelerated motion with v₀ = 0 and a = g (positive direction downwards, t = 0 when released):" } },
            { ghiNho: [
              { vi: "Vận tốc: **v = g·t**", en: "Velocity: **v = g·t**" },
              { vi: "Quãng đường rơi (độ cao): **s = ½·g·t²**", en: "Distance fallen (height): **s = ½·g·t²**" },
              { vi: "Không chứa t: **v² = 2·g·s**", en: "Without t: **v² = 2·g·s**" }
            ] } ],
          [ { ds: [
              { vi: "g phụ thuộc **vĩ độ**: ở xích đạo ≈ 9,78 m/s²; ở hai cực ≈ 9,83 m/s².", en: "g depends on **latitude**: about 9.78 m/s² at the equator and about 9.83 m/s² at the poles." },
              { vi: "g giảm khi lên **cao**.", en: "g gets smaller at greater **heights**." },
              { vi: "Thường lấy g = 9,8 m/s² (hoặc 10 m/s² nếu đề cho).", en: "We usually take g = 9.8 m/s² (or 10 m/s² if the problem says so)." }
            ] },
            { hoi: {
              cau: { vi: "Thả rơi tự do một vật, lấy g = 9,8 m/s². Vận tốc sau 2 s là", en: "An object falls freely, g = 9.8 m/s². Its velocity after 2 s is" },
              chon: [{ vi: "19,6 m/s", en: "19.6 m/s" }, { vi: "9,8 m/s", en: "9.8 m/s" }, { vi: "39,2 m/s", en: "39.2 m/s" }, { vi: "4,9 m/s", en: "4.9 m/s" }],
              dung: 0,
              giai: { vi: "v = g·t = 9,8 · 2 = 19,6 m/s.", en: "v = g·t = 9.8 × 2 = 19.6 m/s." }
            } } ]
        ] }
      ],
      giang: [
        ["Free fall starts from rest, so v nought is zero and a is g.", "Rơi tự do bắt đầu từ nghỉ nên v₀ = 0 và a = g."],
        ["So v equals g t, and s equals one half g t squared.", "Vì vậy v = gt và s = ½gt²."],
        ["The value of g is a little bigger at the poles than at the equator.", "Giá trị g ở hai cực lớn hơn một chút so với ở xích đạo."]
      ],
      hoiGV: [
        ["Which equation from Lesson 9 becomes v² = 2gs?", "Công thức nào ở Bài 9 trở thành v² = 2gs?", "v² − v₀² = 2ad with v₀ = 0, a = g, d = s."],
        ["Is g bigger in Ha Noi or at the North Pole?", "g ở Hà Nội hay ở Bắc Cực lớn hơn?", "At the North Pole (ở Bắc Cực)."]
      ],
      lenh: [["Copy the three equations.", "Chép ba công thức."]],
      tu: [["acceleration due to gravity", "/əkˌseləˈreɪʃn djuː tə ˈɡrævəti/", "gia tốc rơi tự do"], ["latitude", "/ˈlætɪtjuːd/", "vĩ độ"], ["equator", "/ɪˈkweɪtə(r)/", "xích đạo"], ["pole", "/pəʊl/", "cực"]],
      meo: "Theo SGK KNTT và Phụ lục I (v = gt; s = ½gt²; v² = 2gs; đặc điểm của g và sự thay đổi theo vị trí địa lí). Phụ lục ghi v² = 2gs; một số tài liệu dùng h thay s. Giá trị g ở xích đạo, hai cực là giá trị phổ biến – nếu SGK in khác, dùng số SGK."
    },

    /* ===== 10. Ví dụ ===== */
    {
      phut: 4,
      hd: { vi: "II. Sự rơi tự do", en: "II. Free fall" },
      tieu: { vi: "Ví dụ: Thả hòn đá từ độ cao 45 m", en: "Example: A stone dropped from 45 m" },
      khoi: [
        { p: { vi: "Thả rơi tự do một hòn đá từ độ cao 45 m. Lấy g = 10 m/s². a) Sau bao lâu hòn đá chạm đất? b) Vận tốc khi chạm đất? c) Quãng đường hòn đá rơi trong giây cuối cùng?", en: "A stone is dropped from a height of 45 m. Take g = 10 m/s². a) How long does it take to hit the ground? b) What is its velocity when it hits the ground? c) How far does it fall in the last second?" } },
        { ds: [
          { vi: "a) s = ½gt² → t = √(2s / g) = √(2·45 / 10) = √9 = **3 s**.", en: "a) s = ½gt² → t = √(2s / g) = √(2 × 45 ÷ 10) = √9 = **3 s**." },
          { vi: "b) v = g·t = 10 · 3 = **30 m/s** (kiểm tra: v² = 2gs = 900 → v = 30 m/s ✔).", en: "b) v = g·t = 10 × 3 = **30 m/s** (check: v² = 2gs = 900 → v = 30 m/s ✔)." },
          { vi: "c) Sau 2 s rơi được s₂ = ½·10·2² = 20 m → giây cuối: Δs = 45 − 20 = **25 m**.", en: "c) In the first 2 s it falls s₂ = ½ × 10 × 2² = 20 m → in the last second: Δs = 45 − 20 = **25 m**." }
        ] }
      ],
      giang: [
        ["To find the time, rearrange s equals one half g t squared.", "Để tìm thời gian, biến đổi s = ½gt²."],
        ["For the last second, subtract the distance in the first two seconds from the total.", "Với giây cuối, lấy tổng quãng đường trừ quãng đường rơi trong 2 giây đầu."]
      ],
      hoiGV: [["Look at the stroboscopic photo. Does 25 m match?", "Nhìn ảnh hoạt nghiệm. 25 m có khớp không?", "Yes – 5, 15, 25 m (khớp)."]],
      lenh: [["Try it yourself first, then compare.", "Tự làm trước, rồi so sánh."]],
      tu: [["hit the ground", "/hɪt ðə ɡraʊnd/", "chạm đất"], ["rearrange", "/ˌriːəˈreɪndʒ/", "biến đổi (công thức)"]],
      meo: "Ví dụ do người soạn đặt theo dạng bài SGK (thời gian rơi, vận tốc chạm đất, quãng đường giây cuối) vì chưa đối chiếu được PowerPoint. Đã tính lại: √9 = 3 s; 30 m/s; 45 − 20 = 25 m. Nếu lấy g = 9,8 m/s²: t = √(90/9,8) ≈ 3,03 s; v ≈ 29,7 m/s."
    },

    /* ===== 11. Đo g – năng lực số ===== */
    {
      phut: 5,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Đo gia tốc rơi tự do và xử lí số liệu (Bảng 10.1 SGK)", en: "Measuring g and processing the data (Table 10.1)" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai10/bo-do-g.svg", w: 800, h: 460, alt: "Bộ đo g: nam châm điện giữ bi thép, cổng quang cách quãng s, đồng hồ hiện số, hộp công tắc",
              chu: { vi: "Ngắt công tắc → nam châm nhả bi, đồng hồ bắt đầu đếm; bi qua cổng quang → đồng hồ dừng.", en: "Turn off the switch → the magnet releases the ball and the timer starts; the ball passes the light gate → the timer stops." } },
            { ds: [
              { vi: "**An toàn thiết bị [4.1.NC1a]:** kiểm tra điện áp nguồn, cắm đúng cổng; không để bi rơi trúng cổng quang; tắt nguồn nam châm khi không dùng.", en: "**Device safety [4.1.NC1a]:** check the supply voltage and plug into the right socket; do not let the ball hit the light gate; switch off the magnet when not in use." }
            ] } ],
          [ { p: { vi: "**Bảng 10.1 (SGK):** quãng đường rơi s của một viên bi sau các khoảng thời gian t.", en: "**Table 10.1 (textbook):** the distance s fallen by a ball after time t." } },
            { bang: {
              dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "s (m)", en: "s (m)" }, { vi: "Δs mỗi 0,1 s (m)", en: "Δs in each 0.1 s (m)" }, { vi: "g = 2s / t² (m/s²)", en: "g = 2s / t² (m/s²)" }],
              hang: [
                [{ vi: "0,1", en: "0.1" }, { vi: "0,049", en: "0.049" }, { vi: "0,049", en: "0.049" }, { vi: "9,80", en: "9.80" }],
                [{ vi: "0,2", en: "0.2" }, { vi: "0,197", en: "0.197" }, { vi: "0,148", en: "0.148" }, { vi: "9,85", en: "9.85" }],
                [{ vi: "0,3", en: "0.3" }, { vi: "0,441", en: "0.441" }, { vi: "0,244", en: "0.244" }, { vi: "9,80", en: "9.80" }],
                [{ vi: "0,4", en: "0.4" }, { vi: "0,785", en: "0.785" }, { vi: "0,344", en: "0.344" }, { vi: "9,81", en: "9.81" }],
                [{ vi: "0,5", en: "0.5" }, { vi: "1,227", en: "1.227" }, { vi: "0,442", en: "0.442" }, { vi: "9,82", en: "9.82" }]
              ]
            } },
            { p: { vi: "Δs tăng đều thêm khoảng 0,1 m (≈ g·τ² = 9,8·0,1² = 0,098 m) → **nhanh dần đều**. **Bảng tính [1.3.NC1a]:** D2 `=2*B2/A2^2`; trung bình `=AVERAGE(D2:D6)` ≈ **9,82 m/s²**; sai số tuyệt đối trung bình Δg ≈ 0,014 ≈ 0,01 m/s² → **g = 9,82 ± 0,01 m/s²**.", en: "Δs grows by about 0.1 m each time (≈ g·τ² = 9.8 × 0.1² = 0.098 m) → **uniformly accelerated**. **Spreadsheet [1.3.NC1a]:** D2 `=2*B2/A2^2`; mean `=AVERAGE(D2:D6)` ≈ **9.82 m/s²**; mean absolute error Δg ≈ 0.014 ≈ 0.01 m/s² → **g = 9.82 ± 0.01 m/s²**." } } ]
        ] }
      ],
      giang: [
        ["Look at Table 10.1. In each tenth of a second, the ball falls a little further.", "Nhìn Bảng 10.1. Sau mỗi 0,1 giây, viên bi rơi được xa hơn một chút."],
        ["The ball starts from rest, so g equals two s over t squared.", "Bi bắt đầu từ nghỉ nên g = 2s/t²."],
        ["Put the data in a spreadsheet and find the mean value of g.", "Nhập số liệu vào bảng tính và tính giá trị trung bình của g."],
        ["Handle the electromagnet and the timer with care.", "Sử dụng nam châm điện và đồng hồ cẩn thận."]
      ],
      hoiGV: [
        ["Why do we measure several times and at several distances?", "Vì sao phải đo nhiều lần, ở nhiều quãng đường?", "To reduce random errors and check the result (giảm sai số ngẫu nhiên)."],
        ["The values of g in the table are not all the same. Why?", "Các giá trị g trong bảng không hoàn toàn bằng nhau. Vì sao?", "Random errors in measuring s and t; also a little air resistance (sai số ngẫu nhiên khi đo s, t; lực cản nhỏ)."],
        ["How does the Δs column show uniform acceleration?", "Cột Δs cho thấy chuyển động nhanh dần đều như thế nào?", "In equal times, Δs increases by almost the same amount, about 0.1 m (trong các khoảng thời gian bằng nhau, Δs tăng thêm gần như không đổi)."]
      ],
      lenh: [["Do not drop the ball on the light gate.", "Không để bi rơi trúng cổng quang."], ["Write your results in the shared table.", "Ghi kết quả vào bảng chung."]],
      tu: [["light gate", "/laɪt ɡeɪt/", "cổng quang"], ["mean value", "/miːn ˈvæljuː/", "giá trị trung bình"], ["absolute error", "/ˈæbsəluːt ˈerə(r)/", "sai số tuyệt đối"]],
      meo: "Theo Phụ lục I (“tính g và xác định sai số từ số liệu thực nghiệm”) và năng lực số 4.1.NC1a, 1.3.NC1a. Số liệu: Bảng 10.1 SGK KNTT (Câu hỏi 2 mục II: chứng tỏ rơi tự do nhanh dần đều, tính gia tốc) – đối chiếu lời giải SGK trên loigiaihay.com (13/12/2026). Đã tính lại: 2·0,049/0,01 = 9,80; 2·0,197/0,04 = 9,85; 2·0,441/0,09 = 9,80; 2·0,785/0,16 = 9,8125; 2·1,227/0,25 = 9,816; trung bình 9,816 ≈ 9,82; Δg trung bình (0,016 + 0,034 + 0,016 + 0,003 + 0,000)/5 ≈ 0,014 ≈ 0,01 m/s². Δs: 0,049; 0,148; 0,244; 0,344; 0,442 (hiệu 0,099; 0,096; 0,100; 0,098). Sơ đồ bộ đo g là minh hoạ thiết bị (Bài 11 thực hành đo thật). Thiếu giờ: chỉ tính g ở 2 hàng đầu (SGK) rồi giao phần bảng tính về nhà."
    },

    /* ===== 12. AI: lí thuyết và thực tế ===== */
    {
      phut: 4,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "Lí thuyết (rơi tự do) và thực tế (có lực cản)", en: "Theory (free fall) and reality (with air resistance)" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai10/roi-co-can.svg", w: 800, h: 420, alt: "Đồ thị v – t: rơi tự do là đường thẳng; có lực cản thì vận tốc tiến tới khoảng 9,9 m/s",
              chu: { vi: "Mô hình máy tính (minh hoạ): có lực cản, vận tốc tăng chậm dần rồi gần như không đổi.", en: "A computer model (illustration): with air resistance, the velocity rises more slowly and then becomes almost constant." } } ],
          [ { ds: [
              { vi: "**AI phân tích video [NLc]:** tách từng khung hình → nhận diện vị trí vật (điểm ảnh) → đổi ra mét nhờ thước chuẩn → vẽ s theo t → khớp với s = ½gt² để tìm g. Nếu số liệu lệch khỏi đường lí thuyết → có lực cản.", en: "**AI video analysis [NLc]:** split the video into frames → find the object's position (pixels) → change to metres with a reference ruler → plot s against t → fit s = ½gt² to find g. If the data move away from the theory → there is air resistance." },
              { vi: "**Mô phỏng [5.3.NC1a]:** đổi hình dạng vật (bi sắt, quả cầu lông, tờ giấy) → so sánh với đường rơi tự do.", en: "**Simulation [5.3.NC1a]:** change the object (iron ball, shuttlecock, sheet of paper) → compare with the free-fall line." },
              { vi: "**Trung thực [NLb]:** báo cáo đúng g đo được (kể cả khi “xấu”), ghi rõ phần nào do AI tính.", en: "**Honesty [NLb]:** report the g you really measured (even if it is not “nice”), and say which parts the AI calculated." }
            ] },
            { hoi: {
              cau: { vi: "Một nhóm đo được g = 9,1 m/s² với quả cầu lông. Cách làm đúng là", en: "A group measures g = 9.1 m/s² with a shuttlecock. The right thing to do is" },
              chon: [{ vi: "Báo cáo đúng 9,1 m/s² và giải thích do lực cản không khí lớn", en: "Report 9.1 m/s² and explain that air resistance is large" }, { vi: "Sửa thành 9,8 m/s² cho “đẹp”", en: "Change it to 9.8 m/s² so it looks nice" }],
              dung: 0,
              giai: { vi: "Không gian lận số liệu; độ lệch chính là bằng chứng về lực cản.", en: "Never fake data; the difference is evidence of air resistance." }
            } } ]
        ] }
      ],
      giang: [
        ["The red line is the theory. The blue line is closer to real life for a light object.", "Đường đỏ là lí thuyết. Đường xanh gần với thực tế hơn đối với vật nhẹ."],
        ["An AI video tool finds the object in each frame and calculates its position.", "Công cụ AI phân tích video tìm vật trong từng khung hình và tính vị trí."],
        ["Always report your real results.", "Luôn báo cáo đúng kết quả thật."]
      ],
      hoiGV: [
        ["At the start, the two lines are almost the same. Why?", "Lúc đầu hai đường gần trùng nhau. Vì sao?", "The speed is small, so air resistance is small (vận tốc nhỏ nên lực cản nhỏ)."],
        ["Why does the AI need a ruler in the video?", "Vì sao AI cần thước trong video?", "To change pixels into metres (đổi điểm ảnh ra mét)."]
      ],
      lenh: [["Compare the two lines.", "So sánh hai đường."]],
      tu: [["frame", "/freɪm/", "khung hình"], ["pixel", "/ˈpɪksl/", "điểm ảnh"], ["shuttlecock", "/ˈʃʌtlkɒk/", "quả cầu lông"], ["honest", "/ˈɒnɪst/", "trung thực"]],
      meo: "Theo mục tiêu tích hợp AI (phân tích khác biệt lí thuyết – thực tế) và khung 3439 NLc, NLb; năng lực số 5.3.NC1a (Phụ lục I/III). Đồ thị là MÔ HÌNH MINH HOẠ a = g − k·v², k = 0,1 m⁻¹ (vận tốc giới hạn √(g/k) ≈ 9,9 m/s; tại 1 s: 7,5 m/s; 2 s: 9,5 m/s; 3 s: 9,85 m/s – đã tính lại). Có máy tính: dùng phần mềm phân tích video (ví dụ Tracker – có chế độ tự bám vật) với video điện thoại quay chậm; không có máy: chỉ phân tích đồ thị. Giá trị 9,1 m/s² ở câu hỏi là ví dụ."
    },

    /* ===== 13. Hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Sự rơi tự do là gì?", en: "What is free fall?" },
              dap: { vi: "Sự rơi chỉ dưới tác dụng của trọng lực.", en: "Falling under the force of gravity only." } },
            { cau: { vi: "Thả rơi tự do từ độ cao 20 m, g = 10 m/s². Thời gian rơi là", en: "An object is dropped from 20 m, g = 10 m/s². The time of fall is" },
              chon: ["2 s", "4 s", "1 s", "√2 s"], dung: 0,
              dap: { vi: "t = √(2·20/10) = √4 = 2 s.", en: "t = √(2 × 20 ÷ 10) = √4 = 2 s." } },
            { cau: { vi: "Vật rơi tự do 5 m (g = 10 m/s²). Vận tốc lúc đó là", en: "An object falls freely through 5 m (g = 10 m/s²). Its velocity then is" },
              chon: ["10 m/s", "50 m/s", "5 m/s", "100 m/s"], dung: 0,
              dap: { vi: "v² = 2gs = 100 → v = 10 m/s.", en: "v² = 2gs = 100 → v = 10 m/s." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Trong không khí, vì sao lông chim rơi chậm hơn viên bi?", en: "In air, why does a feather fall more slowly than a marble?" },
              dap: { vi: "Lực cản không khí tác dụng lên lông chim đáng kể so với trọng lượng của nó.", en: "Air resistance on the feather is large compared with its weight." } },
            { cau: { vi: "Quãng đường vật rơi tự do được trong giây thứ 1, 2, 3 (g = 10 m/s²)?", en: "How far does a freely falling object travel in the 1st, 2nd and 3rd second (g = 10 m/s²)?" },
              dap: { vi: "5 m, 15 m, 25 m (s sau 1, 2, 3 s là 5, 20, 45 m).", en: "5 m, 15 m, 25 m (s after 1, 2, 3 s is 5, 20, 45 m)." } },
            { cau: { vi: "g ở đâu lớn hơn: xích đạo hay hai cực?", en: "Where is g bigger: at the equator or at the poles?" },
              chon: ["xích đạo / the equator", "hai cực / the poles"], dung: 1,
              dap: { vi: "Hai cực (≈ 9,83 m/s²) lớn hơn xích đạo (≈ 9,78 m/s²).", en: "At the poles (≈ 9.83 m/s²), bigger than at the equator (≈ 9.78 m/s²)." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: s = ½gt²", en: "Read aloud in English: s = ½gt²" },
              dap: { vi: "“s equals one half g t squared.”", en: "“s equals one half g t squared.”" } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have twenty seconds to discuss with your team.", "Các em có 20 giây để bàn với đội."]],
      tu: [["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"]],
      meo: "Đã tính lại mọi đáp số: √4 = 2 s; √100 = 10 m/s; 5 – 15 – 25 m. Nếu thiếu giờ, chỉ chơi 4 hộp."
    },

    /* ---- Thêm: vận dụng ---- */
    {
      them: true, phut: 4,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "Vận dụng: Rơi tự do quanh em", en: "Real life: Free fall around you" },
      khoi: [
        { ds: [
          { vi: "**Đo độ sâu giếng (hoặc độ cao):** thả hòn sỏi, đo thời gian đến khi nghe tiếng chạm. t = 2 s → s ≈ ½·9,8·2² ≈ 19,6 m (bỏ qua thời gian âm truyền lên, nên kết quả hơi lớn hơn thực tế).", en: "**Measuring the depth of a well (or a height):** drop a stone and time it until you hear it land. t = 2 s → s ≈ ½ × 9.8 × 2² ≈ 19.6 m (we ignore the time for the sound to come back, so this is a little too big)." },
          { vi: "**Nhảy dù:** khi chưa bung dù, người rơi nhanh dần; bung dù → lực cản lớn, rơi chậm lại và chạm đất an toàn – không còn là rơi tự do.", en: "**Skydiving:** before the parachute opens, the skydiver speeds up; when it opens, air resistance is large, so they slow down and land safely – this is not free fall." },
          { vi: "**Trên Mặt Trăng** (không có không khí), búa và lông chim thả cùng lúc chạm đất cùng lúc – đã được phi hành gia Apollo 15 (1971) làm thử.", en: "**On the Moon** (no air), a hammer and a feather dropped together land together – an Apollo 15 astronaut tried it in 1971." },
          { vi: "**An toàn:** vật rơi từ trên cao có vận tốc lớn khi chạm đất – không ném, thả đồ vật từ tầng cao.", en: "**Safety:** an object falling from a great height hits the ground very fast – never throw or drop things from high floors." }
        ] }
      ],
      giang: [
        ["You can measure the depth of a well with a stone and a stopwatch.", "Em có thể đo độ sâu giếng bằng một hòn sỏi và đồng hồ bấm giây."],
        ["On the Moon there is no air, so a hammer and a feather fall together.", "Trên Mặt Trăng không có không khí nên búa và lông chim rơi cùng nhau."]
      ],
      hoiGV: [["Why is it dangerous to drop things from a high floor?", "Vì sao thả đồ vật từ tầng cao là nguy hiểm?", "v² = 2gs: from 20 m, v ≈ 20 m/s (vận tốc chạm đất rất lớn)."]],
      lenh: [["Never drop things from a balcony.", "Không bao giờ thả đồ vật từ ban công."]],
      tu: [["well", "/wel/", "cái giếng"], ["parachute", "/ˈpærəʃuːt/", "dù"], ["astronaut", "/ˈæstrənɔːt/", "phi hành gia"]],
      meo: "Phần thêm. Đã tính lại: ½·9,8·4 = 19,6 m; từ 20 m: v = √(2·9,8·20) ≈ 19,8 m/s. Sự kiện búa và lông chim trên Mặt Trăng do phi hành gia David Scott thực hiện trong chuyến Apollo 15 (1971)."
    },

    /* ===== 15. Củng cố: ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["free fall", "sự rơi tự do"],
            ["gravity", "trọng lực"],
            ["air resistance", "lực cản không khí"],
            ["vacuum", "chân không"],
            ["vertical", "thẳng đứng"],
            ["acceleration due to gravity", "gia tốc rơi tự do"],
            ["latitude", "vĩ độ"],
            ["light gate", "cổng quang"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What is the difference between free fall and falling in air?", "Rơi tự do khác rơi trong không khí thế nào?", "Free fall: gravity only; in air: gravity and air resistance."]],
      lenh: [["Read it aloud, please.", "Em đọc to nhé."]],
      tu: [["match", "/mætʃ/", "ghép"]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm."
    },

    /* ---- Thêm: đúng hay sai ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Vật nặng luôn rơi nhanh hơn vật nhẹ.", en: "Heavy objects always fall faster than light ones.", dung: false,
              giai: { vi: "Sai. Trong chân không mọi vật rơi nhanh như nhau.", en: "False. In a vacuum all objects fall at the same rate." } },
            { vi: "Rơi tự do là chuyển động thẳng nhanh dần đều.", en: "Free fall is uniformly accelerated linear motion.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Gia tốc rơi tự do như nhau ở mọi nơi trên Trái Đất.", en: "g is the same everywhere on Earth.", dung: false,
              giai: { vi: "Sai. g thay đổi theo vĩ độ và độ cao.", en: "False. g changes with latitude and height." } },
            { vi: "Người nhảy dù đã bung dù đang rơi tự do.", en: "A skydiver with an open parachute is in free fall.", dung: false,
              giai: { vi: "Sai. Lực cản không khí rất lớn.", en: "False. Air resistance is very large." } },
            { vi: "Vật rơi tự do có v² = 2gs.", en: "For free fall, v² = 2gs.", dung: true,
              giai: { vi: "Đúng (v₀ = 0, a = g).", en: "True (v₀ = 0, a = g)." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["Show me your card.", "Giơ thẻ lên nào."]],
      tu: [["statement", "/ˈsteɪtmənt/", "câu phát biểu"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ."
    },

    /* ===== 17. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Rơi trong không khí: các vật rơi nhanh, chậm khác nhau do **lực cản không khí**.", en: "In air, objects fall at different rates because of **air resistance**." },
          { vi: "**Rơi tự do**: rơi chỉ dưới tác dụng của trọng lực; phương thẳng đứng, chiều từ trên xuống, nhanh dần đều.", en: "**Free fall**: falling under gravity only; vertical, downwards, uniformly accelerated." },
          { vi: "**v = gt; s = ½gt²; v² = 2gs**; g ≈ 9,8 m/s², thay đổi theo vĩ độ và độ cao.", en: "**v = gt; s = ½gt²; v² = 2gs**; g ≈ 9.8 m/s², it changes with latitude and height." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Thả rơi một vật từ độ cao 80 m (g = 10 m/s²). Tính thời gian rơi, vận tốc chạm đất và quãng đường rơi trong giây cuối. (Đáp số: 4 s; 40 m/s; 35 m)", en: "An object is dropped from 80 m (g = 10 m/s²). Find the time of fall, the velocity on impact and the distance in the last second. (Answers: 4 s; 40 m/s; 35 m)" },
          { vi: "Bài tập SGK: thả một vật rơi tự do, sau 3,1 s vật chạm đất (g = 9,8 m/s²). a) Tính độ cao thả vật và vận tốc khi chạm đất. b) Tính quãng đường vật rơi trong 0,5 s cuối. (Đáp số: 47,1 m; 30,4 m/s; 14,0 m)", en: "Textbook exercise: an object falls freely and hits the ground after 3.1 s (g = 9.8 m/s²). a) Find the height and the velocity on impact. b) Find the distance it falls in the last 0.5 s. (Answers: 47.1 m; 30.4 m/s; 14.0 m)" },
          { vi: "Quay video chậm hai vật (bi và tờ giấy) rơi; viết 3 câu so sánh với mô hình rơi tự do.", en: "Film two falling objects (a marble and a sheet of paper) in slow motion; write 3 sentences comparing them with the free-fall model." },
          { vi: "Đọc trước Bài 11. Thực hành: Đo gia tốc rơi tự do; chuẩn bị mẫu báo cáo.", en: "Read Lesson 11. Practical: measuring free-fall acceleration; prepare the report form." }
        ] }
      ],
      giang: [
        ["Let's sum up. Free fall is falling under gravity only.", "Cùng tổng kết. Rơi tự do là rơi chỉ dưới tác dụng của trọng lực."],
        ["Next lesson, we will measure g in the lab. Thank you, class!", "Bài sau chúng ta đo g trong phòng thực hành. Cảm ơn cả lớp!"]
      ],
      hoiGV: [["What are the three equations of free fall?", "Ba công thức rơi tự do là gì?", "v = gt; s = ½gt²; v² = 2gs."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["on impact", "/ɒn ˈɪmpækt/", "lúc chạm đất"], ["report form", "/rɪˈpɔːt fɔːm/", "mẫu báo cáo"]],
      meo: "Bài về nhà đã tính lại: t = √(2·80/10) = 4 s; v = 40 m/s; giây cuối: 80 − ½·10·3² = 80 − 45 = 35 m. Bài SGK: s = ½·9,8·3,1² = 47,089 ≈ 47,1 m; v = 9,8·3,1 = 30,38 ≈ 30,4 m/s; 2,6 s đầu: ½·9,8·2,6² = 33,124 m → 0,5 s cuối: 47,089 − 33,124 = 13,965 ≈ 14,0 m. Trang bai/vl10-b10-roi-tu-do có câu tự kiểm tra để giao thêm."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 11. Thực hành: Đo gia tốc rơi tự do.", en: "See you in Lesson 11. Practical: measuring the acceleration of free fall." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
