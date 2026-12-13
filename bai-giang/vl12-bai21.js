/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương IV. Vật lí hạt nhân – Bài 21. Cấu trúc hạt nhân
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 28; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 1.2.NC1b, 3.1.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - CHƯA ĐỐI CHIẾU ĐƯỢC POWERPOINT: cả hai tệp "Bài 21 Cấu trúc hạt nhân Vật lý 12 KNTT.pptx" (bộ KGV, fileId 1CMqYn7jNfYnGoxsMpOAgEK5_8eMmDVd5)
     và "Bài 21 Cấu trúc hạt nhân Vật lý 12 KNTT (1).pptx" (bộ PPTVL 12, fileId 1eqLq42GIJExbSQB4ZhH1zqj_hbztZvUO) nặng khoảng 85 MB:
     công cụ đọc trả về rỗng, tải về bị từ chối (quá 10 MB). Không tìm thấy tệp Bài 21 khác trong hai thư mục.
     → Bài giảng soạn theo SGK Vật lí 12 Kết nối tri thức, Phụ lục I/III và trang bài học bai/vl12-b21-cau-truc-hat-nhan.json.
     Năm câu “kiểm tra bài cũ” ở đầu PowerPoint Bài 22 (cả hai bộ) chính là nội dung Bài 21 → dùng cho trắc nghiệm và trò chơi hộp quà (slide 8–15).
   - Hình mới vẽ trong vl12-bai21/ (thí nghiệm tán xạ α, hạt nhân rất nhỏ, mô hình nguyên tử helium, sơ đồ hệ thống AI nhận diện đồng vị).
   CẦN XEM LẠI (thầy xem lại):
   - Đã đối chiếu SGK (13/12/2026, qua lời giải SGK trên loigiaihay.com): số đếm ở vị trí bật ngược cỡ 10⁻⁴ số đếm ở vị trí đi thẳng
     (Hoạt động tr.92); công thức (21.1) R = 1,2·10⁻¹⁵·A^(1/3) m (tr.94). Thầy vẫn đối chiếu PowerPoint của thầy khi mở được tệp.
   - Tỉ lệ đồng vị chlorine (75,8% ³⁵Cl, 24,2% ³⁷Cl), carbon (≈ 98,9% ¹²C), uranium tự nhiên (≈ 99,3% ²³⁸U, ≈ 0,7% ²³⁵U) là số liệu
     quen thuộc (làm tròn), dùng ở phần vận dụng.
   - Phụ lục (năng lực số 1.1.NC1b) nói “khai thác video mô phỏng 3D”: trang không dùng video → hoạt động dùng mô phỏng PhET
     “Rutherford Scattering”, “Build an Atom” (học sinh tự tìm), có phương án không mạng.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Kí hiệu hạt nhân ᴬ_Z X viết bằng chữ số mũ/chỉ số Unicode, ví dụ ²³⁵₉₂U (số khối A ở trên, số hiệu nguyên tử Z ở dưới).
   Tiếng Việt dùng dấu phẩy thập phân (1,00728), tiếng Anh dùng dấu chấm (1.00728).
   Rà soát 13/12/2026: đối chiếu SGK KNTT tr.91–95 (vẫn CHƯA mở được PowerPoint); sửa cách nêu kết quả tán xạ theo Hoạt động tr.92,
   thêm câu hỏi SGK tr.92, 93, 94, 95 vào hoiGV/lệnh; mục II đổi tên “Nucleon và kí hiệu hạt nhân”, “III. Đồng vị” → “II.3. Đồng vị” cho khớp SGK; thêm slide 7 thí nghiệm
   (PhET Rutherford Scattering + video thật BackstageScience), đánh số lại slide 8–19; vẽ lại hat-nhan-nho.svg (quỹ đạo cũ bị lệch
   về phía hạt nhân – sai, nay là quỹ đạo đẩy Coulomb); thêm khbd. */
window.BAI_GIANG = {
  ma: "vl12-bai21",
  tomTat: "../#/bai/bai-21-cau-truc-hat-nhan",
  tieuDe: { vi: "Bài 21. Cấu trúc hạt nhân", en: "Lesson 21. The structure of the nucleus" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl12-bai21.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 28 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET, video thí nghiệm lá vàng và hoạt động năng lực số.", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation, the gold-foil video and the digital task." },
        { vi: "Ba hình mô hình nguyên tử in sẵn và bảng tiêu chí đánh giá (cho lớp không có mạng); thẻ A–D; bộ thẻ thuật ngữ.", en: "Three printed atom pictures and a checklist (for classes without Internet); A–D cards; word cards." }
      ],
      hs: [
        { vi: "SGK Vật lí 12 (Kết nối tri thức), vở ghi, máy tính cầm tay; ôn cấu tạo nguyên tử (Hoá học 10).", en: "Physics 12 textbook, notebook, calculator; review the structure of the atom (Chemistry 10)." },
        { vi: "Mỗi nhóm một điện thoại hoặc máy tính có Internet (nếu được phép) để chạy mô phỏng và tìm hình.", en: "One phone or computer with Internet per group (if allowed) for the simulation and the picture search." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu và ô chữ NUCLEUS", en: "Warm-up: objectives and the NUCLEUS crossword" }, slide: [1, 4], tiet: 1,
        mucTieu: { vi: "Tạo tình huống “nguyên tử đặc hay rỗng?”; ôn thuật ngữ nguyên tử bằng tiếng Anh; nắm mục tiêu, năng lực số và AI của bài.", en: "Raise the question “is an atom full or empty?”; review atom words in English; know the objectives, digital skills and AI goals." },
        noiDung: { vi: "Mục tiêu theo Phụ lục I; bảng năng lực số – AI; câu hỏi dự đoán về hạt bắn vào lá vàng; ô chữ 7 hàng, từ khoá NUCLEUS.", en: "Objectives; digital skills and AI; a prediction about bullets and gold foil; a 7-row crossword with the keyword NUCLEUS." },
        sanPham: { vi: "Dự đoán của học sinh ghi trên bảng; các từ của ô chữ và từ khoá NUCLEUS.", en: "Students' predictions on the board; the crossword answers and the keyword NUCLEUS." },
        toChuc: {
          chuyenGiao: "GV giới thiệu chương, bài và mục tiêu (slide 1–3, 4 phút); nêu câu hỏi dự đoán, chia lớp 4 đội, phổ biến luật ô chữ: trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 4, 5 phút).",
          thucHien: "Học sinh ghi dự đoán; các đội chọn hàng, nghe gợi ý, thảo luận 15 giây và đánh vần đáp án.",
          baoCao: "Đội trả lời đúng được mở hàng; đội tìm ra từ khoá NUCLEUS được thưởng điểm; GV ghi các dự đoán lên góc bảng.",
          ketLuan: "GV chốt từ khoá NUCLEUS (hạt nhân) và dẫn vào thí nghiệm của Rutherford để kiểm tra dự đoán."
        } },
      { ten: { vi: "Hình thành kiến thức 1: thí nghiệm tán xạ hạt α, sự tồn tại và kích thước hạt nhân", en: "Key ideas 1: alpha scattering, the existence and size of the nucleus" }, slide: [5, 7], tiet: 1,
        mucTieu: { vi: "Mô tả thí nghiệm tán xạ hạt α; rút ra sự tồn tại của hạt nhân và đánh giá kích thước hạt nhân; mô tả mô hình hành tinh nguyên tử; dùng mô phỏng kiểm chứng (1.1.NC1b, NLc).", en: "Describe alpha scattering; deduce that the nucleus exists and estimate its size; describe the planetary model; check with a simulation." },
        noiDung: { vi: "Sơ đồ thí nghiệm và Hoạt động SGK tr.92 (ý 1a–1c, 2); kích thước nguyên tử 10⁻¹⁰ m, hạt nhân 10⁻¹⁵ – 10⁻¹⁴ m; công thức (21.1) R = 1,2·10⁻¹⁵·A^(1/3) m, Câu hỏi tr.94; mô phỏng PhET và video lá vàng (phần thêm).", en: "The experiment and Activity p.92; sizes; formula (21.1) and Question p.94; the PhET simulation and the gold-foil video (extra)." },
        sanPham: { vi: "Câu trả lời Hoạt động tr.92; bán kính Al-27 ≈ 3,6·10⁻¹⁵ m, Au-197 ≈ 7,0·10⁻¹⁵ m; phiếu ghi kết quả mô phỏng của các cặp.", en: "Answers to Activity p.92; R(Al-27) ≈ 3.6 × 10⁻¹⁵ m, R(Au-197) ≈ 7.0 × 10⁻¹⁵ m; each pair's simulation notes." },
        toChuc: {
          chuyenGiao: "GV chiếu sơ đồ, giao nhóm trả lời Hoạt động tr.92 (slide 5, 8 phút); giao tính bán kính bằng công thức (21.1) (slide 6, 7 phút); slide 7: yêu cầu dự đoán trước, rồi chạy mô phỏng PhET hai mô hình và xem đoạn video (6 phút).",
          thucHien: "Nhóm quan sát sơ đồ, thảo luận vì sao hầu hết hạt đi thẳng, vì sao có hạt bật ngược; tính R bằng máy tính cầm tay; cặp đôi điều khiển mô phỏng và ghi kết quả.",
          baoCao: "Đại diện nhóm trả lời; lớp chọn đáp án câu hỏi nhanh; một cặp trình bày kết quả mô phỏng: chỉ mô hình Rutherford có hạt bật ngược.",
          ketLuan: "GV chốt: nguyên tử chủ yếu là khoảng trống; hạt nhân rất nhỏ, mang điện dương, chứa gần như toàn bộ khối lượng; R = 1,2·10⁻¹⁵·A^(1/3) m. Thiếu giờ thì bỏ slide 7 (phần thêm)."
        } },
      { ten: { vi: "Hình thành kiến thức 2: nucleon và kí hiệu hạt nhân", en: "Key ideas 2: nucleons and nuclear symbols" }, slide: [8, 9], tiet: 1,
        mucTieu: { vi: "Mô tả mô hình nguyên tử gồm proton, neutron, electron; biểu diễn kí hiệu hạt nhân ᴬ_Z X; tính số neutron N = A − Z.", en: "Describe the atom with protons, neutrons and electrons; write ᴬ_Z X; find N = A − Z." },
        noiDung: { vi: "Bảng điện tích, khối lượng của p, n, e; 1 amu = 1,66054·10⁻²⁷ kg, Câu hỏi tr.93; kí hiệu ᴬ_Z X, bảng ⁴₂He, ¹²₆C, ⁵⁶₂₆Fe, ²³⁵₉₂U; Câu hỏi 1 tr.95.", en: "A table of p, n, e; 1 amu, Question p.93; the symbol ᴬ_Z X and examples; Question 1 p.95." },
        sanPham: { vi: "Bảng p, n, e trong vở; m_p ≈ 1,007276 amu, m_n ≈ 1,008665 amu; kí hiệu ¹⁹⁷₇₉Au, ⁴₂He, ¹⁴₇N.", en: "The p, n, e table in notebooks; m_p and m_n in amu; the symbols for gold, helium and nitrogen." },
        toChuc: {
          chuyenGiao: "GV chiếu mô hình helium, giao học sinh chép bảng và làm Câu hỏi tr.93 (slide 8, 7 phút); giải thích kí hiệu, giao lệnh viết ba kí hiệu theo Câu hỏi 1 tr.95 (slide 9, 9 phút).",
          thucHien: "Học sinh đổi khối lượng ra amu bằng máy tính cầm tay; làm cá nhân rồi đổi vở kiểm tra chéo kí hiệu hạt nhân.",
          baoCao: "Học sinh lên bảng viết kí hiệu, đọc bằng tiếng Anh (“uranium-two-three-five”); lớp chọn đáp án câu hỏi nhanh.",
          ketLuan: "GV chốt: hạt nhân gồm Z proton và N = A − Z neutron; điện tích +Ze; nguyên tử trung hoà có Z electron. Hết tiết 1."
        } },
      { ten: { vi: "Hình thành kiến thức 3: tính số hạt và đồng vị", en: "Key ideas 3: counting particles and isotopes" }, slide: [10, 11], tiet: 2,
        mucTieu: { vi: "Tính số proton, neutron, điện tích hạt nhân và số hạt trong một lượng chất; nêu khái niệm đồng vị, đồng vị bền và phóng xạ.", en: "Count protons, neutrons, the nuclear charge and the particles in a sample; define isotopes, stable and radioactive isotopes." },
        noiDung: { vi: "Ví dụ 1: ²⁷₁₃Al, q = 2,08·10⁻¹⁸ C; 0,27 g nhôm có 7,83·10²² proton, 8,43·10²² neutron; II.3 đồng vị hydrogen, carbon, uranium; Câu hỏi 2 tr.95 (khối lượng riêng).", en: "Example 1 with aluminium; II.3 isotopes of hydrogen, carbon and uranium; Question 2 p.95 (density)." },
        sanPham: { vi: "Lời giải Ví dụ 1 trong vở; số neutron của các đồng vị trong bảng; câu trả lời Câu hỏi 2 tr.95.", en: "The solution to Example 1; the numbers of neutrons in the table; the answer to Question 2 p.95." },
        toChuc: {
          chuyenGiao: "GV giao Ví dụ 1, câu a làm chung, câu b làm cá nhân (slide 10, 7 phút); giao nhóm tìm số neutron trong bảng đồng vị và trả lời Câu hỏi 2 tr.95 (slide 11, 8 phút).",
          thucHien: "Học sinh tính số mol, số hạt bằng máy tính cầm tay; nhóm thảo luận đồng vị và vì sao nước nặng có khối lượng riêng lớn hơn nước thường.",
          baoCao: "Một học sinh trình bày câu b; đại diện nhóm trả lời; lớp chọn đáp án câu hỏi nhanh.",
          ketLuan: "GV chốt: đồng vị cùng Z, khác N (khác A), cùng tính chất hoá học; có đồng vị bền và đồng vị phóng xạ (Bài 23)."
        } },
      { ten: { vi: "Năng lực số và AI: đánh giá hình ảnh nguyên tử, hệ thống nhận diện đồng vị", en: "Digital skills and AI: judging atom pictures; an isotope-identification system" }, slide: [12, 13], tiet: 2,
        mucTieu: { vi: "Tìm và dùng mô phỏng (1.1.NC1b); đánh giá thông tin đa phương tiện (1.2.NC1b); mô tả cấu trúc đơn giản của một hệ thống AI: đầu vào – mô hình – đầu ra (NLd).", en: "Find and use simulations; judge multimedia sources; describe a simple AI system: input – model – output." },
        noiDung: { vi: "Tìm 3 hình mô hình nguyên tử, nhận xét tỉ lệ, nguồn; sơ đồ Input (Z, A) → Model (N = A − Z, so sánh Z) → Output; kiểm thử với (7, 14) và (6, 14).", en: "Find and judge 3 atom pictures; the Input → Model → Output diagram; test with (7, 14) and (6, 14)." },
        sanPham: { vi: "Bảng tiêu chí đánh giá 3 hình của mỗi nhóm; sơ đồ hệ thống và kết quả kiểm thử (có thể làm trên bảng tính).", en: "Each group's checklist for 3 pictures; the system diagram and test results (a spreadsheet is fine)." },
        toChuc: {
          chuyenGiao: "GV giao nhóm tìm và đánh giá hình theo bảng tiêu chí (slide 12, 7 phút); giao thiết kế quy tắc và kiểm thử hệ thống nhận diện đồng vị (slide 13, 6 phút). Lớp không có mạng: dùng hình in sẵn.",
          thucHien: "Nhóm dùng điện thoại hoặc máy tính tìm hình, ghi nguồn; viết quy tắc, thử với các cặp (Z, A), sửa quy tắc khi sai.",
          baoCao: "Hai nhóm trình bày hình “sai tỉ lệ” và sơ đồ hệ thống; lớp nhận xét độ tin cậy của nguồn.",
          ketLuan: "GV chốt: hình nguyên tử, kể cả hình 3D do máy tính và AI dựng, chỉ là mô hình; hệ thống AI cần dữ liệu vào đúng và phải được kiểm thử."
        } },
      { ten: { vi: "Luyện tập: trắc nghiệm và trò chơi hộp quà", en: "Practice: multiple choice and the mystery-box game" }, slide: [14, 15], tiet: 2,
        mucTieu: { vi: "Củng cố kí hiệu hạt nhân, số neutron, công thức bán kính, khái niệm đồng vị và thí nghiệm Rutherford.", en: "Practise nuclear symbols, numbers of neutrons, the radius formula, isotopes and Rutherford's experiment." },
        noiDung: { vi: "3 câu trắc nghiệm (R tỉ lệ A^(1/3); N của ²³⁸₉₂U = 146); 8 hộp quà về neutron, số khối, đồng vị, lá vàng, kích thước hạt nhân, điện tích ²⁷₁₃Al.", en: "3 multiple-choice questions; 8 mystery boxes." },
        sanPham: { vi: "Đáp án trắc nghiệm; điểm của các đội trong trò chơi.", en: "Answers to the questions; team scores in the game." },
        toChuc: {
          chuyenGiao: "GV chiếu từng câu trắc nghiệm, cho 30 giây mỗi câu (slide 14, 4 phút); tổ chức trò chơi hộp quà theo 4 đội (slide 15, 5 phút).",
          thucHien: "Học sinh chọn đáp án bằng thẻ A–D; các đội lần lượt chọn hộp và trả lời, có câu yêu cầu nói bằng tiếng Anh.",
          baoCao: "Học sinh giải thích đáp án; GV ghi điểm các đội.",
          ketLuan: "GV sửa lỗi thường gặp: nhầm A với Z, quên lấy căn bậc ba khi so sánh bán kính."
        } },
      { ten: { vi: "Vận dụng: đồng vị trong đời sống", en: "Application: isotopes in everyday life" }, slide: [16, 16], tiet: 2,
        mucTieu: { vi: "Giải thích các đặc điểm của đồng vị trong thực tế (Phụ lục I).", en: "Explain features of isotopes in real life." },
        noiDung: { vi: "Bảng ứng dụng ¹⁴C (định tuổi), ²³⁵U (nhiên liệu, làm giàu), ²H (nước nặng), ³⁵Cl – ³⁷Cl (nguyên tử khối trung bình ≈ 35,5).", en: "Uses of ¹⁴C, ²³⁵U, ²H, and the average atomic mass of chlorine." },
        sanPham: { vi: "Mỗi nhóm nêu số p, n và một ứng dụng của một đồng vị; phép tính 35·0,758 + 37·0,242 ≈ 35,5.", en: "Each group gives p, n and one use of an isotope; the chlorine calculation." },
        toChuc: {
          chuyenGiao: "GV giao mỗi nhóm chọn một đồng vị trong bảng (slide 16, 4 phút).",
          thucHien: "Nhóm thảo luận 1 phút, tính số p, n và chuẩn bị một câu tiếng Anh về ứng dụng.",
          baoCao: "Đại diện nhóm trình bày 20 giây; lớp bổ sung.",
          ketLuan: "GV chốt: tính chất hoá học giống nhau nhưng khối lượng và tính bền khác nhau làm các đồng vị có ứng dụng khác nhau."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review, summary and homework" }, slide: [17, 19], tiet: 2,
        mucTieu: { vi: "Ghi nhớ thuật ngữ tiếng Anh của bài; hệ thống hoá kiến thức; giao sản phẩm số 3.1.NC1a.", en: "Remember the English words; sum up the lesson; set the digital product." },
        noiDung: { vi: "Trò chơi ghép thẻ thuật ngữ; ba ý ghi nhớ; làm 3–5 slide về 3 hạt nhân; bài tập sách bài tập; chuẩn bị Bài 22.", en: "A matching game; three key points; 3–5 slides about 3 nuclei; workbook exercises; prepare Lesson 22." },
        sanPham: { vi: "Kết quả ghép thẻ; nội dung ghi nhớ trong vở; sản phẩm slide nộp trước buổi sau.", en: "The matching results; key points in notebooks; slides handed in before the next lesson." },
        toChuc: {
          chuyenGiao: "GV tổ chức ghép thẻ theo đội (slide 17, 3 phút); chiếu tổng kết, nêu tiêu chí chấm sản phẩm slide (slide 18, 2 phút).",
          thucHien: "Mỗi đội cử một bạn lên ghép thẻ; học sinh trả lời lại câu dự đoán đầu giờ.",
          baoCao: "Đội ghép nhanh nhất được cộng điểm; học sinh nhắc lại ba ý ghi nhớ.",
          ketLuan: "GV chốt bài, nhận xét tiết học và chào lớp (slide 19)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương IV. Vật lí hạt nhân", en: "Chapter IV. Nuclear physics" },
      tieu: { vi: "Bài 21. Cấu trúc hạt nhân", en: "Lesson 21. The structure of the nucleus" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 28 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 28 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we start Chapter IV: nuclear physics.", "Chào cả lớp. Hôm nay chúng ta bắt đầu Chương IV: Vật lí hạt nhân."],
        ["Lesson 21 is about the structure of the nucleus.", "Bài 21 tìm hiểu cấu trúc hạt nhân."],
        ["What is inside an atom? How small is the nucleus? Let's find out.", "Bên trong nguyên tử có gì? Hạt nhân nhỏ cỡ nào? Cùng tìm hiểu nhé."]
      ],
      lenh: [["Open your textbooks to Lesson 21, please.", "Các em mở sách đến Bài 21."], ["Work in groups of four.", "Làm việc theo nhóm 4 bạn."]],
      tu: [["nuclear physics", "/ˈnjuːkliə ˈfɪzɪks/", "vật lí hạt nhân"], ["nucleus", "/ˈnjuːkliəs/", "hạt nhân (số nhiều: nuclei)"], ["structure", "/ˈstrʌktʃə(r)/", "cấu trúc"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 28; dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Thí nghiệm tán xạ hạt α, thí nghiệm mô phỏng/video, II. Nucleon và kí hiệu hạt nhân (slide 4–9). Tiết 2: ví dụ tính số hạt, II.3. Đồng vị, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố, tổng kết (slide 10–19). CHƯA ĐỐI CHIẾU ĐƯỢC POWERPOINT của thầy (tệp quá lớn, công cụ không đọc được) – bài soạn theo SGK KNTT và phụ lục; thầy bổ sung hoạt động riêng nếu cần."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Rút ra được sự tồn tại và đánh giá được kích thước của hạt nhân từ kết quả thí nghiệm tán xạ hạt α (Rutherford).", en: "**Knowledge:** Use the results of Rutherford's alpha-particle scattering experiment to show that the nucleus exists and to estimate its size." },
          { vi: "**Kiến thức:** Biểu diễn được kí hiệu hạt nhân bằng số khối A (số nucleon) và số hiệu nguyên tử Z (số proton).", en: "**Knowledge:** Write the symbol of a nucleus with its mass number A (nucleon number) and atomic number Z (proton number)." },
          { vi: "**Kiến thức:** Mô tả được mô hình đơn giản của nguyên tử gồm proton, neutron (gọi chung là nucleon) và electron.", en: "**Knowledge:** Describe a simple model of the atom with protons, neutrons (together called nucleons) and electrons." },
          { vi: "**Năng lực:** Tính số hạt trong hạt nhân; giải thích đặc điểm của đồng vị trong thực tế.", en: "**Skills:** Calculate the numbers of particles in a nucleus; explain the features of isotopes in real life." },
          { vi: "**Phẩm chất:** Chăm học; có trách nhiệm khi thảo luận nhóm; trung thực khi ghi chép, xử lí dữ liệu.", en: "**Attitudes:** Study hard; be responsible in group discussion; record and process data honestly." }
        ], so: true },
        { p: { vi: "Nội dung: I. Thí nghiệm tán xạ hạt α · II. Nucleon và kí hiệu hạt nhân (II.1 Nucleon · II.2 Kí hiệu · II.3 Đồng vị)", en: "Outline: I. Alpha-particle scattering · II. Nucleons and nuclear symbols (II.1 Nucleons · II.2 Symbols · II.3 Isotopes)" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["We will see how scientists found the nucleus, and how small it is.", "Ta sẽ biết các nhà khoa học tìm ra hạt nhân thế nào và hạt nhân nhỏ cỡ nào."],
        ["Then we learn to read the symbol of a nucleus.", "Sau đó ta học cách đọc kí hiệu hạt nhân."]
      ],
      hoiGV: [["What particles do you already know inside an atom?", "Em đã biết những hạt nào trong nguyên tử?", "Protons, neutrons and electrons (Hoá học 10)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["mass number", "/mæs ˈnʌmbə(r)/", "số khối (A)"], ["atomic number", "/əˈtɒmɪk ˈnʌmbə(r)/", "số hiệu nguyên tử (Z)"], ["nucleon", "/ˈnjuːkliɒn/", "nucleon"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ."
    },

    /* ===== 3. Năng lực số & AI ===== */
    {
      phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm mô phỏng 3D về thí nghiệm tán xạ hạt α để hình dung kích thước hạt nhân.", en: "Search for 3D simulations of alpha scattering to picture the size of the nucleus." }],
            [{ vi: "1.2.NC1b", en: "1.2.NC1b" }, { vi: "Đánh giá dữ liệu từ tài liệu đa phương tiện: hình ảnh mô hình nguyên tử nào đúng, chỗ nào không theo tỉ lệ.", en: "Judge information from multimedia sources: which atom pictures are correct, and which are not to scale." }],
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Tạo nội dung số (slide) biểu diễn kí hiệu hạt nhân và các nucleon một cách trực quan.", en: "Make digital content (slides) that shows nuclear symbols and nucleons clearly." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Dùng phần mềm mô phỏng để hình dung thí nghiệm Rutherford; hiểu AI giúp nhà khoa học xây dựng mô hình nucleon thế nào.", en: "Use simulation software to picture Rutherford's experiment; understand how AI helps scientists build nucleon models." }],
            [{ vi: "AI – NLd", en: "AI – NLd" }, { vi: "Mô tả cấu trúc đơn giản của một hệ thống AI nhận diện đồng vị: đầu vào (A, Z) → mô hình (cấu tạo nucleon) → đầu ra (tính chất đồng vị).", en: "Describe a simple AI system that identifies isotopes: input (A, Z) → model (nucleon structure) → output (isotope features)." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: nhận thức được cách AI xử lí khối dữ liệu thực nghiệm khổng lồ để trực quan hoá cấu trúc vi mô và mô phỏng các tương tác trong hạt nhân.", en: "AI goal: understand how AI processes huge amounts of experimental data to show tiny structures and simulate interactions in the nucleus." } }
      ],
      giang: [
        ["In this lesson we also practise digital skills.", "Trong bài này, chúng ta cũng rèn năng lực số."],
        ["You will use a simulation, check pictures of atoms and make slides.", "Các em sẽ dùng mô phỏng, kiểm tra hình ảnh nguyên tử và làm slide."],
        ["We will also design a very simple isotope-finder system.", "Ta cũng thiết kế một hệ thống nhận diện đồng vị rất đơn giản."]
      ],
      hoiGV: [["Is a picture of an atom on the internet always correct?", "Hình nguyên tử trên mạng có luôn đúng không?", "No. Most pictures are not to scale (không, hầu hết không theo tỉ lệ)."]],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["to scale", "/tə skeɪl/", "theo tỉ lệ"], ["input / output", "/ˈɪnpʊt ˈaʊtpʊt/", "đầu vào / đầu ra"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 7 (mô phỏng PhET tán xạ α), slide 12 (đánh giá hình ảnh), slide 13 (hệ thống AI nhận diện đồng vị) và nhiệm vụ về nhà (slide 18)."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Nguyên tử “đặc” hay “rỗng”?", en: "Warm-up game: Is an atom “full” or “empty”?" },
      khoi: [
        { p: { vi: "**Câu hỏi:** Nếu bắn những “viên đạn” rất nhỏ vào một lá vàng mỏng, chúng sẽ bật lại hết hay đi xuyên qua? Đoán trước, giải ô chữ, rồi kiểm tra bằng thí nghiệm của Rutherford!", en: "**Question:** If we shoot tiny “bullets” at a thin gold foil, will they all bounce back or go through? Make a guess, solve the crossword, then check with Rutherford's experiment!" } },
        { troChoi: {
          loai: "oChu",
          tuKhoa: "NUCLEUS",
          hang: [
            { dap: "NEUTRON", vt: 0, goiY: { vi: "Hạt không mang điện trong nguyên tử.", en: "The particle with no charge in an atom." } },
            { dap: "URANIUM", vt: 0, goiY: { vi: "Nguyên tố có Z = 92, dùng làm nhiên liệu nhà máy điện hạt nhân.", en: "The element with Z = 92, used as fuel in nuclear power plants." } },
            { dap: "ELECTRON", vt: 3, goiY: { vi: "Hạt mang điện âm chuyển động quanh hạt nhân.", en: "The negative particle that moves around the nucleus." } },
            { dap: "GOLD", vt: 2, goiY: { vi: "Kim loại quý kí hiệu Au.", en: "The precious metal with the symbol Au." } },
            { dap: "CHARGE", vt: 5, goiY: { vi: "Điện tích (đại lượng đo bằng coulomb).", en: "The quantity measured in coulombs." } },
            { dap: "COULOMB", vt: 2, goiY: { vi: "Đơn vị của điện tích (kí hiệu C).", en: "The unit of electric charge (symbol C)." } },
            { dap: "MASS", vt: 2, goiY: { vi: "Khối lượng – đơn vị kg.", en: "It is measured in kg." } }
          ],
          loiKet: { vi: "NUCLEUS – hạt nhân: phần rất nhỏ ở tâm nguyên tử, chứa gần như toàn bộ khối lượng nguyên tử.", en: "NUCLEUS – the tiny centre of an atom that holds almost all of its mass." }
        } }
      ],
      giang: [
        ["Let's guess first: will tiny bullets bounce back from a gold foil, or go through?", "Đoán trước nhé: những viên đạn rất nhỏ bắn vào lá vàng sẽ bật lại hay đi xuyên qua?"],
        ["Now solve the crossword. The keyword is the topic of this chapter.", "Bây giờ giải ô chữ. Từ khoá là chủ đề của chương này."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["What is your guess?", "Em đoán thế nào?", "Write all guesses on the board; check them on the next slide (ghi lại để so sánh)."], ["What is the keyword?", "Từ khoá là gì?", "NUCLEUS (hạt nhân)."]],
      lenh: [["Team two, choose a row.", "Đội hai chọn hàng."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["gold foil", "/ɡəʊld fɔɪl/", "lá vàng"], ["charge", "/tʃɑːdʒ/", "điện tích"], ["guess", "/ɡes/", "đoán"]],
      meo: "Không đối chiếu được phần khởi động trong PowerPoint của thầy (tệp không đọc được) → khởi động theo câu hỏi tình huống dẫn vào thí nghiệm Rutherford, kết hợp ô chữ ôn kiến thức Hoá học 10 (nguyên tử, điện tích)."
    },

    /* ===== 5. I.1 Thí nghiệm tán xạ ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · I. Thí nghiệm tán xạ hạt α", en: "Period 1 · I. Alpha-particle scattering" },
      tieu: { vi: "I. Thí nghiệm tán xạ hạt alpha (Rutherford, 1911)", en: "I. The alpha-particle scattering experiment (Rutherford, 1911)" },
      khoi: [
        { cot: [
          [
            { hinh: "vl12-bai21/tan-xa-alpha.svg", w: 800, h: 420,
              alt: "Nguồn phóng ra chùm hạt alpha bắn vào lá vàng mỏng; màn huỳnh quang di chuyển quanh lá vàng; hầu hết hạt đi thẳng, một số lệch, rất ít bật ngược.",
              chu: { vi: "Sơ đồ thí nghiệm (minh hoạ, không theo tỉ lệ).", en: "Diagram of the experiment (not to scale)." } }
          ],
          [
            { ds: [
              { vi: "Hạt α (hạt nhân helium, mang điện dương) bắn vào lá vàng rất mỏng trong hộp chân không.", en: "Alpha particles (helium nuclei, positive) hit a very thin gold foil in a vacuum box." },
              { vi: "Đếm các đốm sáng trên màn huỳnh quang ở các góc khác nhau.", en: "Count the flashes on a fluorescent screen at different angles." },
              { vi: "**Kết quả:** hầu hết hạt α đi thẳng; một số ít bị lệch; rất ít hạt bật ngược lại – số đếm ở vị trí bật ngược chỉ cỡ 10⁻⁴ số đếm ở vị trí đi thẳng.", en: "**Results:** most alpha particles go straight through; a few are deflected; very few bounce back – the count at the bounce-back position is only about 10⁻⁴ of the count straight ahead." }
            ] }
          ]
        ] },
        { hoi: {
          cau: { vi: "Hầu hết hạt α đi thẳng qua lá vàng chứng tỏ", en: "Most alpha particles go straight through the foil. This shows that" },
          chon: [
            { vi: "nguyên tử có cấu tạo chủ yếu là khoảng trống.", en: "an atom is mostly empty space." },
            { vi: "lá vàng không có nguyên tử.", en: "the gold foil has no atoms." },
            { vi: "hạt α không mang điện.", en: "alpha particles have no charge." },
            { vi: "nguyên tử vàng mang điện âm.", en: "gold atoms are negative." }
          ],
          dung: 0,
          giai: { vi: "Hạt α đi qua mà không gặp vật cản đáng kể → phần lớn thể tích nguyên tử là khoảng trống.", en: "The particles meet almost nothing → most of the atom's volume is empty space." }
        } }
      ],
      giang: [
        ["Rutherford fired alpha particles at a very thin gold foil.", "Rutherford bắn các hạt alpha vào một lá vàng rất mỏng."],
        ["Most of them went straight through. A few were deflected. Some even bounced back!", "Hầu hết đi thẳng. Một số ít bị lệch. Có hạt còn bật ngược lại!"],
        ["Rutherford said it was like firing a shell at tissue paper and seeing it come back.", "Rutherford ví điều đó như bắn đạn pháo vào tờ giấy mỏng mà đạn lại bật về."]
      ],
      hoiGV: [
        ["Why did they use a very thin foil?", "Vì sao dùng lá vàng rất mỏng?", "So that each alpha particle meets only a few atoms (để hạt α chỉ đi qua ít lớp nguyên tử)."],
        ["Why was the experiment done in a vacuum?", "Vì sao làm thí nghiệm trong chân không?", "Air molecules would stop or scatter the alpha particles (không khí cản và làm lệch hạt α)."],
        ["Activity p.92: why are there the most flashes straight ahead?", "Hoạt động tr.92: vì sao đốm sáng ở vị trí đi thẳng nhiều nhất?", "Most of the atom is empty space, so most particles pass through without hitting anything (nguyên tử chủ yếu là khoảng trống)."],
        ["Why do some particles change direction? What does the count of 10⁻⁴ tell us?", "Vì sao một số hạt đổi hướng? Số đếm cỡ 10⁻⁴ cho biết gì?", "They pass close to a small, heavy, positive part and are repelled; so few do this that this part must be very small (lực đẩy của phần mang điện dương rất nhỏ, nặng)."]
      ],
      lenh: [["Look at the diagram and describe what happens to the alpha particles.", "Nhìn sơ đồ và mô tả điều xảy ra với các hạt alpha."]],
      tu: [["alpha particle", "/ˈælfə ˈpɑːtɪkl/", "hạt alpha"], ["scattering", "/ˈskætərɪŋ/", "sự tán xạ"], ["deflect", "/dɪˈflekt/", "làm lệch hướng"], ["fluorescent screen", "/flɔːˈresnt skriːn/", "màn huỳnh quang"]],
      meo: "Theo SGK KNTT mục I, tr.91–92 (Hoạt động tr.92, ý 1a–1c đưa vào hoiGV). Kiểm chứng bằng mô phỏng PhET “Rutherford Scattering” và video thí nghiệm thật ở slide 7. Câu nói của Rutherford (“bắn đạn pháo vào tờ giấy”) là giai thoại quen thuộc, kể để gây hứng thú."
    },

    /* ===== 6. I.2 Kết luận, kích thước ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Thí nghiệm tán xạ hạt α", en: "Period 1 · I. Alpha-particle scattering" },
      tieu: { vi: "Kết luận: hạt nhân tồn tại và rất nhỏ", en: "Conclusion: the nucleus exists and is very small" },
      khoi: [
        { hinh: "vl12-bai21/hat-nhan-nho.svg", w: 800, h: 360,
          alt: "Hai nguyên tử vàng phóng to, ở tâm là hạt nhân rất nhỏ; hạt alpha đi xa hạt nhân thì đi thẳng, đến rất gần hạt nhân thì bị lệch mạnh hoặc bật lại.",
          chu: { vi: "Hạt α chỉ bị lệch mạnh khi đi rất gần hạt nhân (lực đẩy tĩnh điện rất lớn).", en: "An alpha particle is deflected strongly only when it passes very close to a nucleus (a very large electric repulsion)." } },
        { ds: [
          { vi: "**Mô hình hành tinh nguyên tử (Rutherford):** ở tâm nguyên tử có một **hạt nhân** rất nhỏ, mang điện dương, chứa gần như toàn bộ khối lượng; các electron chuyển động quanh hạt nhân.", en: "**Rutherford's planetary model:** at the centre of the atom is a very small, positive **nucleus** that holds almost all the mass; electrons move around it." },
          { vi: "**Kích thước:** nguyên tử cỡ 10⁻¹⁰ m; hạt nhân cỡ 10⁻¹⁵ – 10⁻¹⁴ m → nhỏ hơn nguyên tử khoảng 10⁴ – 10⁵ lần. Gần đúng: **R ≈ 1,2·10⁻¹⁵·A^(1/3) (m)**.", en: "**Size:** an atom is about 10⁻¹⁰ m; a nucleus is about 10⁻¹⁵ – 10⁻¹⁴ m → 10⁴ – 10⁵ times smaller. Approximately: **R ≈ 1.2 × 10⁻¹⁵ × A^(1/3) (m)**." },
          { vi: "**So sánh:** nếu hạt nhân to bằng viên bi 1 cm thì nguyên tử to cỡ một sân bóng (khoảng 100 m – 1 km).", en: "**Comparison:** if a nucleus were a 1 cm marble, the atom would be the size of a football stadium (about 100 m – 1 km)." }
        ] },
        { hoi: {
          cau: { vi: "Bán kính gần đúng của hạt nhân ²⁷₁₃Al (27^(1/3) = 3) là", en: "The approximate radius of the nucleus ²⁷₁₃Al (27^(1/3) = 3) is" },
          chon: [
            { vi: "3,6·10⁻¹⁵ m", en: "3.6 × 10⁻¹⁵ m" },
            { vi: "3,6·10⁻¹⁰ m", en: "3.6 × 10⁻¹⁰ m" },
            { vi: "1,2·10⁻¹⁵ m", en: "1.2 × 10⁻¹⁵ m" },
            { vi: "32,4·10⁻¹⁵ m", en: "32.4 × 10⁻¹⁵ m" }
          ],
          dung: 0,
          giai: { vi: "R ≈ 1,2·10⁻¹⁵ · 3 = 3,6·10⁻¹⁵ m – nhỏ hơn bán kính nguyên tử (10⁻¹⁰ m) khoảng 3·10⁴ lần.", en: "R ≈ 1.2 × 10⁻¹⁵ × 3 = 3.6 × 10⁻¹⁵ m – about 3 × 10⁴ times smaller than the atom (10⁻¹⁰ m)." }
        } }
      ],
      giang: [
        ["Only particles that pass very close to a nucleus are pushed back strongly.", "Chỉ những hạt đi rất gần hạt nhân mới bị đẩy lại mạnh."],
        ["So the positive charge and almost all the mass are in a tiny nucleus.", "Vậy điện tích dương và gần như toàn bộ khối lượng tập trung ở một hạt nhân rất nhỏ."],
        ["The nucleus is ten thousand to one hundred thousand times smaller than the atom.", "Hạt nhân nhỏ hơn nguyên tử từ mười nghìn đến một trăm nghìn lần."]
      ],
      hoiGV: [
        ["Why do so few alpha particles bounce back?", "Vì sao rất ít hạt α bật ngược lại?", "The nucleus is so small that few particles come close to it (hạt nhân quá nhỏ nên ít hạt đến gần)."],
        ["What force pushes the alpha particle back?", "Lực nào đẩy hạt α lại?", "Electric (Coulomb) repulsion between two positive charges (lực đẩy Coulomb)."],
        ["Question p.94: use formula (21.1) to find the radius of a gold-197 nucleus.", "Câu hỏi tr.94: dùng công thức (21.1) tính bán kính hạt nhân vàng-197.", "R = 1.2 × 10⁻¹⁵ × 197^(1/3) ≈ 1.2 × 10⁻¹⁵ × 5.82 ≈ 7.0 × 10⁻¹⁵ m; compare with Table 21.1 (so sánh với Bảng 21.1)."]
      ],
      lenh: [["Compare the size of the atom and the nucleus with your partner.", "So sánh kích thước nguyên tử và hạt nhân với bạn bên cạnh."]],
      tu: [["planetary model", "/ˈplænətri ˈmɒdl/", "mô hình hành tinh"], ["repulsion", "/rɪˈpʌlʃn/", "lực đẩy"], ["radius", "/ˈreɪdiəs/", "bán kính"]],
      meo: "Theo SGK KNTT mục I và tr.94 (mô hình hành tinh nguyên tử – Hoạt động tr.92 ý 2; công thức (21.1) R = 1,2·10⁻¹⁵·A^(1/3) m, SGK lưu ý dùng tốt hơn với A > 12; Câu hỏi tr.94 cho học sinh kiểm tra công thức với Bảng 21.1). Tính lại: Al-27 → 3,6·10⁻¹⁵ m; Au-197 → 7,0·10⁻¹⁵ m. Phép so sánh viên bi – sân bóng chỉ để hình dung bậc độ lớn (10⁴ – 10⁵ lần)."
    },

    /* ===== 7. Thí nghiệm: mô phỏng và video thật ===== */
    {
      them: true,
      phut: 6,
      hd: { vi: "Tiết 1 · Thí nghiệm · Experiment", en: "Period 1 · Experiment" },
      tieu: { vi: "Kiểm chứng: bắn hạt α vào hai mô hình nguyên tử", en: "Check it: fire alpha particles at two atom models" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Tán xạ Rutherford (PhET)", en: "Rutherford Scattering (PhET)" },
              url: "https://phet.colorado.edu/sims/html/rutherford-scattering/latest/rutherford-scattering_all.html?locale=en",
              nguon: "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
              kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “Rutherford Scattering”",
              ds: [
                { vi: "Màn hình Plum Pudding Atom (mô hình Thomson): bật súng α, quan sát – các hạt có bật ngược không?", en: "Plum Pudding Atom screen (Thomson's model): turn on the alpha gun and watch – do any particles bounce back?" },
                { vi: "Màn hình Rutherford Atom: bật vết quỹ đạo (traces); hạt nào đi gần hạt nhân thì lệch mạnh, có hạt bật ngược.", en: "Rutherford Atom screen: turn on the traces; particles that pass close to the nucleus are deflected strongly, and some bounce back." },
                { vi: "Tăng số proton của hạt nhân hoặc năng lượng hạt α: góc lệch thay đổi thế nào?", en: "Increase the number of protons or the alpha energy: how does the deflection change?" },
                { vi: "Kết luận: chỉ mô hình có hạt nhân nhỏ, mang điện dương mới giải thích được hạt bật ngược.", en: "Conclude: only a model with a small, positive nucleus explains the particles that bounce back." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Thí nghiệm lá vàng thật (bản dựng lại)", en: "The real gold-foil experiment (a re-creation)" },
              yt: "XBqHkraf8iE",
              nguon: "YouTube – kênh BackstageScience, miễn phí",
              kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Rutherford Gold Foil Experiment - Backstage Science”, tác giả BackstageScience",
              ghi: { vi: "Video tiếng Anh; thầy/cô xem trước để chọn đoạn chiếu.", en: "The video is in English; preview it to choose the part to show." },
              ds: [
                { vi: "Hỏi trước khi xem: đặt máy đếm ở góc lớn thì số đếm nhiều hay ít?", en: "Ask before watching: with the detector at a large angle, will the count be high or low?" },
                { vi: "Quan sát nguồn α, lá vàng, buồng chân không và máy đếm; ghi lại số đếm ở các góc.", en: "Watch the alpha source, the gold foil, the vacuum chamber and the detector; note the counts at different angles." },
                { vi: "Kết luận: góc càng lớn, số đếm càng ít – đúng như kết quả của Rutherford.", en: "Conclude: the larger the angle, the lower the count – just like Rutherford's results." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's test the two models of the atom in a simulation.", "Cùng kiểm tra hai mô hình nguyên tử bằng mô phỏng."],
        ["In the plum pudding model, the alpha particles hardly change direction.", "Với mô hình bánh pudding, các hạt alpha hầu như không đổi hướng."],
        ["In Rutherford's model, a particle that comes very close to the nucleus bounces back.", "Với mô hình Rutherford, hạt đến rất gần hạt nhân thì bật ngược lại."],
        ["In the video, scientists repeat the real experiment with a detector.", "Trong video, các nhà khoa học làm lại thí nghiệm thật với máy đếm."]
      ],
      hoiGV: [
        ["Which model explains the particles that bounce back?", "Mô hình nào giải thích được hạt bật ngược?", "Rutherford's model: a tiny, positive nucleus (mô hình Rutherford – hạt nhân nhỏ, dương)."],
        ["Why does the count fall when the detector angle gets bigger?", "Vì sao góc đặt máy đếm càng lớn thì số đếm càng ít?", "Only particles that pass very close to a nucleus are deflected a lot, and there are very few of them (chỉ rất ít hạt đi đủ gần hạt nhân)."]
      ],
      lenh: [["Work in pairs. One student controls the simulation, the other records what happens.", "Làm theo cặp. Một bạn điều khiển mô phỏng, một bạn ghi lại kết quả."]],
      tu: [["trace", "/treɪs/", "vết (quỹ đạo)"], ["detector", "/dɪˈtektə(r)/", "máy dò, máy đếm"], ["vacuum chamber", "/ˈvækjuːm ˈtʃeɪmbə(r)/", "buồng chân không"]],
      meo: "Slide thêm (5–8 phút) để kiểm chứng kết luận của mục I và đáp ứng năng lực số 1.1.NC1b, NLc (dùng phần mềm mô phỏng). PhET mở nhúng trong trang trình chiếu; video thật mở qua YouTube (bản nhúng không cookie). Không có mạng: dùng lại Hình ở slide 5–6 và mô tả kết quả bằng lời."
    },

    /* ===== 8. II.1 Thành phần ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · II. Nucleon và kí hiệu hạt nhân", en: "Period 1 · II. Nucleons and nuclear symbols" },
      tieu: { vi: "II.1. Nguyên tử gồm proton, neutron và electron", en: "II.1. An atom has protons, neutrons and electrons" },
      khoi: [
        { cot: [
          [
            { hinh: "vl12-bai21/mo-hinh-nguyen-tu.svg", w: 800, h: 380,
              alt: "Mô hình nguyên tử helium-4: hạt nhân gồm 2 proton đỏ và 2 neutron xám, hai electron xanh chuyển động quanh.",
              chu: { vi: "Mô hình đơn giản (không theo tỉ lệ).", en: "A simple model (not to scale)." } }
          ],
          [
            { bang: {
              dau: [{ vi: "Hạt", en: "Particle" }, { vi: "Điện tích", en: "Charge" }, { vi: "Khối lượng", en: "Mass" }],
              hang: [
                [{ vi: "proton p", en: "proton p" }, { vi: "+e = +1,6·10⁻¹⁹ C", en: "+e = +1.6 × 10⁻¹⁹ C" }, { vi: "1,67262·10⁻²⁷ kg ≈ 1,00728 amu", en: "1.67262 × 10⁻²⁷ kg ≈ 1.00728 amu" }],
                [{ vi: "neutron n", en: "neutron n" }, { vi: "0", en: "0" }, { vi: "1,67493·10⁻²⁷ kg ≈ 1,00866 amu", en: "1.67493 × 10⁻²⁷ kg ≈ 1.00866 amu" }],
                [{ vi: "electron e", en: "electron e" }, { vi: "−e", en: "−e" }, { vi: "≈ 9,1·10⁻³¹ kg ≈ 0,00055 amu", en: "≈ 9.1 × 10⁻³¹ kg ≈ 0.00055 amu" }]
              ]
            } },
            { p: { vi: "Proton và neutron gọi chung là **nucleon**. Hạt nhân có điện tích **+Ze**. 1 amu = 1/12 khối lượng nguyên tử ¹²C ≈ 1,66054·10⁻²⁷ kg.", en: "Protons and neutrons are called **nucleons**. A nucleus has charge **+Ze**. 1 amu = 1/12 of the mass of a ¹²C atom ≈ 1.66054 × 10⁻²⁷ kg." } }
          ]
        ] },
        { hoi: {
          cau: { vi: "Hạt nhân nguyên tử được cấu tạo từ", en: "A nucleus is made of" },
          chon: [
            { vi: "nucleon và electron", en: "nucleons and electrons" },
            { vi: "proton và electron", en: "protons and electrons" },
            { vi: "neutron và electron", en: "neutrons and electrons" },
            { vi: "proton và neutron", en: "protons and neutrons" }
          ],
          dung: 3,
          giai: { vi: "Hạt nhân gồm proton và neutron (các nucleon); electron ở ngoài hạt nhân.", en: "A nucleus has protons and neutrons (nucleons); electrons are outside the nucleus." }
        } }
      ],
      giang: [
        ["The nucleus has protons and neutrons. We call them nucleons.", "Hạt nhân gồm proton và neutron. Ta gọi chung là nucleon."],
        ["A proton is positive. A neutron has no charge.", "Proton mang điện dương. Neutron không mang điện."],
        ["An electron is about eighteen hundred times lighter than a proton.", "Electron nhẹ hơn proton khoảng 1 800 lần."]
      ],
      hoiGV: [
        ["Why is almost all the mass of an atom in the nucleus?", "Vì sao gần như toàn bộ khối lượng nguyên tử nằm ở hạt nhân?", "Nucleons are about 1 800 times heavier than electrons (nucleon nặng gấp ~1 800 lần electron)."],
        ["Is a whole atom charged?", "Nguyên tử có mang điện không?", "No. It has Z protons and Z electrons, so it is neutral (trung hoà về điện)."],
        ["Question p.93: give the masses of the proton and the neutron in amu.", "Câu hỏi tr.93: tính khối lượng proton và neutron theo đơn vị amu.", "m_p ≈ 1.007276 amu, m_n ≈ 1.008665 amu (chia cho 1,66054·10⁻²⁷ kg)."]
      ],
      lenh: [["Copy the table into your notebook.", "Chép bảng vào vở."]],
      tu: [["proton", "/ˈprəʊtɒn/", "proton"], ["neutron", "/ˈnjuːtrɒn/", "neutron"], ["electron", "/ɪˈlektrɒn/", "electron"], ["atomic mass unit", "/əˈtɒmɪk mæs ˈjuːnɪt/", "đơn vị khối lượng nguyên tử (amu)"]],
      meo: "Theo SGK KNTT mục II.1 và Câu hỏi tr.93 (m_p ≈ 1,007276 amu; m_n ≈ 1,008665 amu; 1 amu = 1,66054·10⁻²⁷ kg). Khối lượng electron đổi ra amu: 9,109·10⁻³¹/1,66054·10⁻²⁷ ≈ 0,000549 amu. Câu hỏi nhanh lấy từ phần “kiểm tra bài cũ” của PowerPoint Bài 22 (câu 1)."
    },

    /* ===== 9. II.2 Kí hiệu ===== */
    {
      phut: 9,
      hd: { vi: "Tiết 1 · II. Nucleon và kí hiệu hạt nhân", en: "Period 1 · II. Nucleons and nuclear symbols" },
      tieu: { vi: "II.2. Kí hiệu hạt nhân ᴬ_Z X", en: "II.2. The nuclear symbol ᴬ_Z X" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**ᴬ_Z X** (ví dụ ¹²₆C): X là kí hiệu hoá học; số ở **trên** là **số khối A** (số nucleon); số ở **dưới** là **số hiệu nguyên tử Z** (số proton).", en: "**ᴬ_Z X** (for example ¹²₆C): X is the chemical symbol; the **top** number is the **mass number A** (number of nucleons); the **bottom** number is the **atomic number Z** (number of protons)." } },
            { p: { vi: "Số neutron: **N = A − Z**. Số electron của nguyên tử trung hoà = Z.", en: "Number of neutrons: **N = A − Z**. A neutral atom has Z electrons." } }
          ],
          [
            { bang: {
              dau: [{ vi: "Hạt nhân", en: "Nucleus" }, { vi: "Z (proton)", en: "Z (protons)" }, { vi: "N = A − Z", en: "N = A − Z" }],
              hang: [
                [{ vi: "⁴₂He", en: "⁴₂He" }, { vi: "2", en: "2" }, { vi: "2", en: "2" }],
                [{ vi: "¹²₆C", en: "¹²₆C" }, { vi: "6", en: "6" }, { vi: "6", en: "6" }],
                [{ vi: "⁵⁶₂₆Fe", en: "⁵⁶₂₆Fe" }, { vi: "26", en: "26" }, { vi: "30", en: "30" }],
                [{ vi: "²³⁵₉₂U", en: "²³⁵₉₂U" }, { vi: "92", en: "92" }, { vi: "143", en: "143" }]
              ]
            } }
          ]
        ] },
        { hoi: {
          cau: { vi: "Hạt nhân X có 13 proton và 14 neutron. Kí hiệu của X là", en: "Nucleus X has 13 protons and 14 neutrons. Its symbol is" },
          chon: [
            { vi: "¹⁴₁₃X", en: "¹⁴₁₃X" },
            { vi: "²⁷₁₃X", en: "²⁷₁₃X" },
            { vi: "²⁷₁₄X", en: "²⁷₁₄X" },
            { vi: "¹³₂₇X", en: "¹³₂₇X" }
          ],
          dung: 1,
          giai: { vi: "Z = 13; A = 13 + 14 = 27 → ²⁷₁₃X (đó là nhôm, ²⁷₁₃Al).", en: "Z = 13; A = 13 + 14 = 27 → ²⁷₁₃X (it is aluminium, ²⁷₁₃Al)." }
        } }
      ],
      giang: [
        ["The big number on top is the mass number A. It counts all the nucleons.", "Số ở trên là số khối A. Nó đếm tất cả nucleon."],
        ["The number at the bottom is the atomic number Z. It counts the protons.", "Số ở dưới là số hiệu nguyên tử Z. Nó đếm số proton."],
        ["To find the neutrons, subtract: N equals A minus Z.", "Muốn tìm số neutron, lấy hiệu: N bằng A trừ Z."]
      ],
      hoiGV: [
        ["How do we read ²³⁵₉₂U in English?", "Đọc ²³⁵₉₂U bằng tiếng Anh thế nào?", "“Uranium two three five” (uranium-235)."],
        ["Which number tells us the name of the element?", "Số nào cho biết tên nguyên tố?", "Z – the atomic number (Z, số thứ tự trong bảng tuần hoàn)."]
      ],
      lenh: [["Question p.95: write the symbols for gold (Z = 79, A = 197), helium (Z = 2, A = 4) and nitrogen (Z = 7, A = 14).", "Câu hỏi tr.95: viết kí hiệu hạt nhân vàng (Z = 79, A = 197), helium (Z = 2, A = 4) và nitrogen (Z = 7, A = 14)."]],
      tu: [["symbol", "/ˈsɪmbl/", "kí hiệu"], ["subtract", "/səbˈtrækt/", "trừ"], ["element", "/ˈelɪmənt/", "nguyên tố"]],
      meo: "Theo SGK KNTT mục II.2 và Câu hỏi 1 tr.95 (ý nghĩa N = A − Z; cách đọc Z, N từ kí hiệu). Ví dụ ²³⁵₉₂U, ⁵⁶₂₆Fe theo trang bài học. Đáp án lệnh: ¹⁹⁷₇₉Au, ⁴₂He, ¹⁴₇N. Câu hỏi nhanh lấy từ PowerPoint Bài 22, phần kiểm tra bài cũ (câu 5). Cách đọc tiếng Anh: “carbon-twelve”, “uranium-two-three-five”."
    },

    /* ===== 10. II.3 Ví dụ tính số hạt ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · II. Nucleon và kí hiệu hạt nhân", en: "Period 2 · II. Nucleons and nuclear symbols" },
      tieu: { vi: "Ví dụ: tính số hạt và điện tích", en: "Example: counting particles and charge" },
      khoi: [
        { p: { vi: "**Ví dụ 1.** Cho hạt nhân ²⁷₁₃Al. a) Tính số proton, neutron, nucleon; điện tích hạt nhân. b) Tính số proton và số neutron trong 0,27 g nhôm (N_A = 6,02·10²³ mol⁻¹, khối lượng mol ≈ 27 g/mol).", en: "**Example 1.** Nucleus ²⁷₁₃Al. a) Find the numbers of protons, neutrons and nucleons, and the charge of the nucleus. b) Find the numbers of protons and neutrons in 0.27 g of aluminium (N_A = 6.02 × 10²³ mol⁻¹, molar mass ≈ 27 g/mol)." } },
        { ds: [
          { vi: "**a)** Z = 13 proton; N = 27 − 13 = 14 neutron; A = 27 nucleon. Điện tích: q = Ze = 13 · 1,6·10⁻¹⁹ = **2,08·10⁻¹⁸ C**.", en: "**a)** Z = 13 protons; N = 27 − 13 = 14 neutrons; A = 27 nucleons. Charge: q = Ze = 13 × 1.6 × 10⁻¹⁹ = **2.08 × 10⁻¹⁸ C**." },
          { vi: "**b)** n = 0,27/27 = 0,01 mol → số hạt nhân: 0,01 · 6,02·10²³ = 6,02·10²¹.", en: "**b)** n = 0.27/27 = 0.01 mol → number of nuclei: 0.01 × 6.02 × 10²³ = 6.02 × 10²¹." },
          { vi: "Số proton: 13 · 6,02·10²¹ ≈ **7,83·10²² hạt**; số neutron: 14 · 6,02·10²¹ ≈ **8,43·10²² hạt**.", en: "Protons: 13 × 6.02 × 10²¹ ≈ **7.83 × 10²²**; neutrons: 14 × 6.02 × 10²¹ ≈ **8.43 × 10²²**." }
        ], so: true },
        { hoi: {
          cau: { vi: "Hạt nhân ⁴₂He có số hiệu nguyên tử và số neutron lần lượt là", en: "For the nucleus ⁴₂He, the atomic number and the number of neutrons are" },
          chon: [
            { vi: "2 và 2", en: "2 and 2" },
            { vi: "2 và 4", en: "2 and 4" },
            { vi: "4 và 2", en: "4 and 2" },
            { vi: "4 và 4", en: "4 and 4" }
          ],
          dung: 0,
          giai: { vi: "Z = 2; N = 4 − 2 = 2.", en: "Z = 2; N = 4 − 2 = 2." }
        } }
      ],
      giang: [
        ["First find the number of moles, then the number of nuclei.", "Trước hết tìm số mol, rồi tìm số hạt nhân."],
        ["Each aluminium nucleus has thirteen protons and fourteen neutrons.", "Mỗi hạt nhân nhôm có mười ba proton và mười bốn neutron."],
        ["Multiply to get the total numbers.", "Nhân lên để được tổng số hạt."]
      ],
      hoiGV: [
        ["What is Avogadro's number used for?", "Số Avogadro dùng để làm gì?", "To change moles into numbers of particles (đổi số mol ra số hạt)."],
        ["How many electrons are in 0.27 g of aluminium atoms?", "Trong 0,27 g nguyên tử nhôm có bao nhiêu electron?", "The same as protons: about 7.83 × 10²² (bằng số proton)."]
      ],
      lenh: [["Solve part b with your calculator.", "Giải câu b bằng máy tính cầm tay."]],
      tu: [["mole", "/məʊl/", "mol"], ["Avogadro's number", "/ˌævəˈɡɑːdrəʊz ˈnʌmbə(r)/", "số Avogadro"], ["molar mass", "/ˈməʊlə mæs/", "khối lượng mol"]],
      meo: "Ví dụ vận dụng theo yêu cầu “tính toán số lượng hạt trong hạt nhân” (Phụ lục I). Đã tính lại: 13·6,02·10²¹ = 7,826·10²²; 14·6,02·10²¹ = 8,428·10²². Câu hỏi nhanh lấy từ PowerPoint Bài 22, phần kiểm tra bài cũ (câu 4)."
    },

    /* ===== 11. II.3. Đồng vị ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · II.3. Đồng vị", en: "Period 2 · II.3. Isotopes" },
      tieu: { vi: "II.3. Đồng vị", en: "II.3. Isotopes" },
      khoi: [
        { p: { vi: "**Đồng vị** là những hạt nhân có **cùng số proton Z** nhưng **khác số neutron N** (do đó khác số khối A). Các đồng vị là cùng một nguyên tố, có tính chất hoá học gần như giống nhau.", en: "**Isotopes** are nuclei with the **same number of protons Z** but a **different number of neutrons N** (so a different mass number A). They are the same element and have almost the same chemical properties." } },
        { bang: {
          dau: [{ vi: "Nguyên tố", en: "Element" }, { vi: "Các đồng vị", en: "Isotopes" }, { vi: "Ghi chú", en: "Note" }],
          hang: [
            [{ vi: "Hydrogen", en: "Hydrogen" }, { vi: "¹₁H, ²₁H (deuterium), ³₁H (tritium)", en: "¹₁H, ²₁H (deuterium), ³₁H (tritium)" }, { vi: "³₁H là đồng vị phóng xạ", en: "³₁H is radioactive" }],
            [{ vi: "Carbon", en: "Carbon" }, { vi: "¹²₆C, ¹³₆C, ¹⁴₆C", en: "¹²₆C, ¹³₆C, ¹⁴₆C" }, { vi: "¹⁴₆C phóng xạ, dùng định tuổi cổ vật", en: "¹⁴₆C is radioactive, used for dating" }],
            [{ vi: "Uranium", en: "Uranium" }, { vi: "²³⁵₉₂U, ²³⁸₉₂U", en: "²³⁵₉₂U, ²³⁸₉₂U" }, { vi: "²³⁵U là nhiên liệu phân hạch", en: "²³⁵U is a fission fuel" }]
          ]
        } },
        { p: { vi: "Có **đồng vị bền** và **đồng vị phóng xạ** (không bền, tự biến đổi – học ở Bài 23).", en: "There are **stable isotopes** and **radioactive isotopes** (unstable, they change by themselves – Lesson 23)." } },
        { hoi: {
          cau: { vi: "Hai hạt nhân ¹²₆C và ¹⁴₆C có", en: "The nuclei ¹²₆C and ¹⁴₆C have" },
          chon: [
            { vi: "cùng số proton, khác số neutron.", en: "the same number of protons, different numbers of neutrons." },
            { vi: "cùng số neutron, khác số proton.", en: "the same number of neutrons, different numbers of protons." },
            { vi: "cùng số nucleon.", en: "the same number of nucleons." },
            { vi: "cùng khối lượng.", en: "the same mass." }
          ],
          dung: 0,
          giai: { vi: "Cùng Z = 6 (đều là carbon); N lần lượt là 6 và 8 → là hai đồng vị.", en: "Both have Z = 6 (carbon); N is 6 and 8 → they are isotopes." }
        } }
      ],
      giang: [
        ["Isotopes have the same number of protons but a different number of neutrons.", "Đồng vị có cùng số proton nhưng khác số neutron."],
        ["They are the same element, so they behave almost the same in chemistry.", "Chúng là cùng một nguyên tố nên tính chất hoá học gần như giống nhau."],
        ["Some isotopes are stable. Others are radioactive.", "Có đồng vị bền. Có đồng vị phóng xạ."]
      ],
      hoiGV: [
        ["How many neutrons does tritium have?", "Tritium có bao nhiêu neutron?", "3 − 1 = 2."],
        ["Are ¹⁴₆C and ¹⁴₇N isotopes? Why?", "¹⁴₆C và ¹⁴₇N có phải đồng vị không? Vì sao?", "No. They have different Z, so they are different elements (khác Z, là hai nguyên tố khác nhau)."],
        ["Question 2 p.95: why can substances of the same element have different densities?", "Câu hỏi 2 tr.95: vì sao các chất của cùng một nguyên tố có thể có khối lượng riêng khác nhau?", "They can be made of different isotopes with different masses, e.g. heavy water D₂O is about 1.1 g/cm³ (đồng vị khác khối lượng; nước nặng ≈ 1,1 g/cm³)."]
      ],
      lenh: [["Find the number of neutrons in each isotope in the table.", "Tìm số neutron của mỗi đồng vị trong bảng."]],
      tu: [["isotope", "/ˈaɪsətəʊp/", "đồng vị"], ["stable", "/ˈsteɪbl/", "bền"], ["radioactive", "/ˌreɪdiəʊˈæktɪv/", "phóng xạ"], ["deuterium", "/djuːˈtɪəriəm/", "đơteri"]],
      meo: "Theo SGK KNTT mục II.3 (SGK xếp đồng vị là ý 3 của mục II) và Câu hỏi 2 tr.95; trang bài học Bài 21 (đồng vị hydrogen; ¹²C – ¹⁴C). Nước nặng D₂O ≈ 1,11 g/cm³ so với nước thường 1,00 g/cm³. Câu hỏi nhanh và câu hoiGV thứ hai lấy ý từ PowerPoint Bài 22, phần kiểm tra bài cũ (câu 3: đồng vị cùng Z khác N)."
    },

    /* ===== 12. Năng lực số: mô phỏng, đánh giá hình ảnh ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Hoạt động số: mô phỏng tán xạ α và “soi” hình ảnh nguyên tử", en: "Digital task: simulate alpha scattering and check atom pictures" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**1. Tìm và dùng mô phỏng (1.1.NC1b, NLc)**", en: "**1. Find and use a simulation (1.1.NC1b, NLc)**" } },
            { ds: [
              { vi: "Tìm với từ khoá: “PhET Rutherford Scattering” hoặc “PhET Build an Atom”; chọn trang chính thức của PhET.", en: "Search: “PhET Rutherford Scattering” or “PhET Build an Atom”; choose the official PhET page." },
              { vi: "So sánh hạt α bắn vào mô hình “bánh pudding” (Thomson) và mô hình Rutherford: mô hình nào giải thích được hạt bật ngược?", en: "Compare alpha particles fired at the “plum pudding” model (Thomson) and at Rutherford's model: which explains the particles that bounce back?" },
              { vi: "Ghép proton, neutron, electron: quan sát A, Z, điện tích thay đổi thế nào.", en: "Build atoms from protons, neutrons and electrons: watch how A, Z and the charge change." }
            ], so: true }
          ],
          [
            { p: { vi: "**2. Đánh giá thông tin đa phương tiện (1.2.NC1b)**", en: "**2. Judge multimedia information (1.2.NC1b)**" } },
            { ds: [
              { vi: "Tìm 3 hình “mô hình nguyên tử” trên mạng (hoặc trong sách). Hình nào **không theo tỉ lệ**? Hình nào vẽ electron như hành tinh có quỹ đạo cố định?", en: "Find 3 “atom model” pictures online (or in books). Which are **not to scale**? Which draw electrons like planets on fixed orbits?" },
              { vi: "Nguồn có đáng tin không (trường đại học, tổ chức khoa học, SGK)? Có ghi tác giả, ngày đăng không?", en: "Is the source reliable (a university, a science organisation, the textbook)? Does it give an author and a date?" },
              { vi: "**AI (NLc):** máy tính và AI xử lí hàng triệu số liệu va chạm để dựng hình 3D – nhưng hình 3D vẫn chỉ là **mô hình**.", en: "**AI (NLc):** computers and AI process millions of collision data points to build 3D pictures – but a 3D picture is still only a **model**." }
            ], so: true }
          ]
        ] },
        { p: { vi: "Không có mạng: giáo viên in hoặc chiếu sẵn 3 hình nguyên tử; các nhóm nhận xét theo bảng tiêu chí: đúng thành phần – đúng tỉ lệ – nguồn tin cậy.", en: "No internet? The teacher shows 3 printed atom pictures; groups judge them with a checklist: correct particles – correct scale – reliable source." } }
      ],
      giang: [
        ["In the simulation, fire alpha particles at two models of the atom.", "Trong mô phỏng, bắn hạt alpha vào hai mô hình nguyên tử."],
        ["Only Rutherford's model makes some particles bounce back.", "Chỉ mô hình Rutherford làm một số hạt bật ngược lại."],
        ["Pictures of atoms are models. Most of them are not to scale.", "Hình nguyên tử là mô hình. Hầu hết không theo tỉ lệ."]
      ],
      hoiGV: [
        ["If we drew an atom to scale on this screen, could we see the nucleus?", "Nếu vẽ nguyên tử đúng tỉ lệ trên màn hình này, ta có thấy hạt nhân không?", "No, it would be far too small to see (không, quá nhỏ)."],
        ["How can you tell if a website is reliable?", "Làm sao biết một trang web đáng tin?", "Check the author, the organisation, the date, and compare with the textbook (xem tác giả, tổ chức, ngày, so với SGK)."]
      ],
      lenh: [["Work in groups. Each group checks three pictures.", "Làm việc nhóm. Mỗi nhóm kiểm tra ba hình."]],
      tu: [["plum pudding model", "/plʌm ˈpʊdɪŋ ˈmɒdl/", "mô hình “bánh pudding nho” (Thomson)"], ["reliable source", "/rɪˈlaɪəbl sɔːs/", "nguồn đáng tin cậy"], ["checklist", "/ˈtʃeklɪst/", "bảng tiêu chí"]],
      meo: "Hoạt động cho năng lực số 1.1.NC1b, 1.2.NC1b và khung 3439 NLc (Phụ lục I/III). Phụ lục nói “video mô phỏng 3D”: trang không dùng video → dùng mô phỏng tương tác PhET (học sinh tự tìm để rèn kĩ năng tìm kiếm; liên kết chính thức đã gắn ở slide 7 để đối chiếu). Mô hình Thomson chỉ giới thiệu để so sánh."
    },

    /* ===== 13. AI NLd: hệ thống nhận diện đồng vị ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · AI – NLd", en: "Period 2 · AI – NLd" },
      tieu: { vi: "Hoạt động AI: thiết kế hệ thống nhận diện đồng vị", en: "AI task: design an isotope-identification system" },
      khoi: [
        { hinh: "vl12-bai21/he-thong-ai-dong-vi.svg", w: 800, h: 300,
          alt: "Sơ đồ ba khối: Đầu vào (Z, A) → Mô hình (N = A − Z) → Đầu ra (tên nguyên tố, số neutron, có phải đồng vị không).",
          chu: { vi: "Cấu trúc tổng thể của hệ thống: Input → Model → Output.", en: "The overall structure: Input → Model → Output." } },
        { ds: [
          { vi: "**Đầu vào:** cặp (Z, A) của hai hạt nhân, ví dụ (6, 12) và (6, 14).", en: "**Input:** (Z, A) of two nuclei, for example (6, 12) and (6, 14)." },
          { vi: "**Mô hình (quy tắc):** N = A − Z; tra Z trong bảng tuần hoàn → tên nguyên tố; nếu Z bằng nhau và A khác nhau → đồng vị.", en: "**Model (rules):** N = A − Z; look up Z in the periodic table → element; same Z and different A → isotopes." },
          { vi: "**Đầu ra:** “carbon-12 (N = 6) và carbon-14 (N = 8) là đồng vị”.", en: "**Output:** “carbon-12 (N = 6) and carbon-14 (N = 8) are isotopes”." },
          { vi: "**Kiểm thử:** thử với (7, 14) và (6, 14). Hệ thống phải trả lời “không phải đồng vị”. Nếu sai → sửa quy tắc.", en: "**Test:** try (7, 14) and (6, 14). The system must say “not isotopes”. If it is wrong → fix the rules." }
        ], so: true }
      ],
      giang: [
        ["Every AI system has an input, a model and an output.", "Mọi hệ thống AI đều có đầu vào, mô hình và đầu ra."],
        ["Our input is Z and A. Our model uses N equals A minus Z.", "Đầu vào là Z và A. Mô hình dùng N bằng A trừ Z."],
        ["We must test the system with tricky examples.", "Ta phải kiểm thử hệ thống bằng những ví dụ dễ nhầm."]
      ],
      hoiGV: [
        ["Carbon-14 and nitrogen-14 have the same A. Are they isotopes?", "Carbon-14 và nitrogen-14 cùng A. Chúng có phải đồng vị không?", "No – different Z (không, khác Z)."],
        ["What could a real AI system add to the output?", "Một hệ thống AI thật có thể thêm gì vào đầu ra?", "Stable or radioactive, natural abundance, uses (bền hay phóng xạ, tỉ lệ trong tự nhiên, ứng dụng)."]
      ],
      lenh: [["Write the rules of your system in three lines.", "Viết quy tắc của hệ thống trong ba dòng."], ["Test it with your partner's examples.", "Kiểm thử bằng ví dụ của bạn bên cạnh."]],
      tu: [["periodic table", "/ˌpɪəriˈɒdɪk ˈteɪbl/", "bảng tuần hoàn"], ["rule", "/ruːl/", "quy tắc"], ["test", "/test/", "kiểm thử"]],
      meo: "Đáp ứng khung 3439 NLd (Phụ lục I/III: Input số A, Z – Model cấu tạo nucleon – Output tính chất đồng vị). Có thể làm trong bảng tính: cột Z, A; cột N = A − Z; cột so sánh =IF(AND(Z1=Z2;A1<>A2);\"đồng vị\";\"không\")."
    },

    /* ===== 14. Luyện tập: trắc nghiệm ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "Kí hiệu hạt nhân ᴬ_Z X cho biết", en: "The symbol ᴬ_Z X tells us" },
          chon: [
            { vi: "số hiệu nguyên tử và số khối.", en: "the atomic number and the mass number." },
            { vi: "nguyên tử khối trung bình.", en: "the average atomic mass." },
            { vi: "chỉ số khối.", en: "only the mass number." },
            { vi: "chỉ số hiệu nguyên tử.", en: "only the atomic number." }
          ],
          dung: 0,
          giai: { vi: "Z (số proton) và A (số nucleon).", en: "Z (protons) and A (nucleons)." }
        } },
        { hoi: {
          cau: { vi: "Hạt nhân A có số khối gấp 8 lần hạt nhân B. Bán kính hạt nhân A gấp", en: "Nucleus A has 8 times the mass number of nucleus B. The radius of A is" },
          chon: [
            { vi: "2 lần bán kính B", en: "2 times the radius of B" },
            { vi: "8 lần bán kính B", en: "8 times the radius of B" },
            { vi: "4 lần bán kính B", en: "4 times the radius of B" },
            { vi: "√8 lần bán kính B", en: "√8 times the radius of B" }
          ],
          dung: 0,
          giai: { vi: "R tỉ lệ với A^(1/3) → 8^(1/3) = 2.", en: "R is proportional to A^(1/3) → 8^(1/3) = 2." }
        } },
        { hoi: {
          cau: { vi: "Hạt nhân ²³⁸₉₂U có số neutron là", en: "The number of neutrons in ²³⁸₉₂U is" },
          chon: [{ vi: "92", en: "92" }, { vi: "238", en: "238" }, { vi: "146", en: "146" }, { vi: "330", en: "330" }],
          dung: 2,
          giai: { vi: "N = 238 − 92 = 146.", en: "N = 238 − 92 = 146." }
        } }
      ],
      giang: [["Work alone first, then check with your partner.", "Làm cá nhân trước, rồi kiểm tra với bạn bên cạnh."], ["Explain why you chose your answer.", "Giải thích vì sao em chọn đáp án đó."]],
      hoiGV: [["Why is the radius not 8 times bigger?", "Vì sao bán kính không lớn gấp 8 lần?", "Volume is proportional to A, and volume ∝ R³ (thể tích tỉ lệ với A)."]],
      lenh: [["You have four minutes.", "Các em có bốn phút."]],
      tu: [["proportional", "/prəˈpɔːʃənl/", "tỉ lệ thuận"], ["cube root", "/kjuːb ruːt/", "căn bậc ba"]],
      meo: "Câu 1 theo PowerPoint Bài 22, phần kiểm tra bài cũ (câu 2); câu 2 theo câu hỏi tự kiểm tra của trang bài học Bài 21 (câu 5); câu 3 bổ sung. Còn thời gian: đề luyện tập Bài 21 trên trang."
    },

    /* ===== 15. Luyện tập: hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Hạt nào không mang điện?", en: "Which particle has no charge?" },
              chon: ["Proton", "Electron", "Neutron", "Hạt α / alpha particle"], dung: 2,
              dap: { vi: "Neutron.", en: "The neutron." } },
            { cau: { vi: "Hạt nhân X có 14 neutron và 13 proton. Số khối của X là", en: "Nucleus X has 14 neutrons and 13 protons. Its mass number is" },
              chon: ["14", "13", "27", "1"], dung: 2,
              dap: { vi: "A = 13 + 14 = 27.", en: "A = 13 + 14 = 27." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đồng vị là những nguyên tử mà hạt nhân có", en: "Isotopes are atoms whose nuclei have" },
              chon: ["Cùng Z, cùng N / same Z, same N", "Khác Z, cùng N / different Z, same N", "Cùng Z, khác N / same Z, different N", "Cùng khối lượng / the same mass"], dung: 2,
              dap: { vi: "Cùng số proton Z, khác số neutron N.", en: "The same Z, different N." } },
            { cau: { vi: "Trong thí nghiệm Rutherford, hạt α được bắn vào", en: "In Rutherford's experiment, alpha particles were fired at" },
              chon: ["Lá vàng mỏng / a thin gold foil", "Tấm chì dày / a thick lead plate", "Lá nhôm dày / a thick aluminium plate", "Khí hydrogen / hydrogen gas"], dung: 0,
              dap: { vi: "Một lá vàng rất mỏng.", en: "A very thin gold foil." } },
            { cau: { vi: "Kích thước hạt nhân vào cỡ", en: "The size of a nucleus is about" },
              chon: ["10⁻¹⁰ m", "10⁻¹⁵ – 10⁻¹⁴ m", "10⁻⁶ m", "10⁻³ m"], dung: 1,
              dap: { vi: "10⁻¹⁵ – 10⁻¹⁴ m (nguyên tử cỡ 10⁻¹⁰ m).", en: "10⁻¹⁵ – 10⁻¹⁴ m (an atom is about 10⁻¹⁰ m)." } },
            { cau: { vi: "Hạt nhân ²⁷₁₃Al có điện tích bằng (e = 1,6·10⁻¹⁹ C)", en: "The charge of the nucleus ²⁷₁₃Al is (e = 1.6 × 10⁻¹⁹ C)" },
              chon: ["2,08·10⁻¹⁸ C / 2.08 × 10⁻¹⁸ C", "4,32·10⁻¹⁸ C / 4.32 × 10⁻¹⁸ C", "2,24·10⁻¹⁸ C / 2.24 × 10⁻¹⁸ C", "1,6·10⁻¹⁹ C / 1.6 × 10⁻¹⁹ C"], dung: 0,
              dap: { vi: "q = Ze = 13 · 1,6·10⁻¹⁹ = 2,08·10⁻¹⁸ C.", en: "q = Ze = 13 × 1.6 × 10⁻¹⁹ = 2.08 × 10⁻¹⁸ C." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Hạt nhân gồm proton và neutron.”", en: "Say this in English: a nucleus – protons – neutrons (make one sentence)." },
              dap: { vi: "“A nucleus is made of protons and neutrons.”", en: "“A nucleus is made of protons and neutrons.”" } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""], ["Can you explain your answer?", "Em giải thích được không?", ""]],
      lenh: [["You have ten seconds to discuss with your team.", "Các em có mười giây để bàn với đội."], ["Who will answer for your team?", "Ai trả lời thay cho đội?"]],
      tu: [["mystery box", "/ˈmɪstri bɒks/", "hộp quà bí mật"], ["lead", "/led/", "chì"]],
      meo: "Hộp 2 và hộp 4 theo PowerPoint Bài 22 (cả hai bộ), phần kiểm tra bài cũ về Bài 21 (câu 5, câu 3); các hộp khác soạn theo SGK."
    },

    /* ===== 16. Vận dụng ===== */
    {
      phut: 4,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: đồng vị trong đời sống", en: "Application: isotopes in everyday life" },
      khoi: [
        { bang: {
          dau: [{ vi: "Đồng vị", en: "Isotope" }, { vi: "Ứng dụng / đặc điểm", en: "Use / feature" }],
          hang: [
            [{ vi: "¹⁴₆C (phóng xạ)", en: "¹⁴₆C (radioactive)" }, { vi: "Xác định tuổi của cổ vật, hoá thạch có nguồn gốc sinh vật.", en: "Finding the age of ancient objects and fossils from living things." }],
            [{ vi: "²³⁵₉₂U (≈ 0,7% uranium tự nhiên)", en: "²³⁵₉₂U (≈ 0.7% of natural uranium)" }, { vi: "Nhiên liệu nhà máy điện hạt nhân; phải “làm giàu” vì ²³⁸U chiếm ≈ 99,3%.", en: "Fuel for nuclear power plants; it must be “enriched” because ²³⁸U is ≈ 99.3%." }],
            [{ vi: "²₁H (deuterium)", en: "²₁H (deuterium)" }, { vi: "Có trong nước nặng; là nhiên liệu của phản ứng tổng hợp hạt nhân (Bài 22).", en: "Found in heavy water; a fuel for nuclear fusion (Lesson 22)." }],
            [{ vi: "³⁵₁₇Cl (≈ 75,8%), ³⁷₁₇Cl (≈ 24,2%)", en: "³⁵₁₇Cl (≈ 75.8%), ³⁷₁₇Cl (≈ 24.2%)" }, { vi: "Nguyên tử khối trung bình ≈ 35 · 0,758 + 37 · 0,242 ≈ 35,5 → vì sao bảng tuần hoàn ghi Cl ≈ 35,5.", en: "Average atomic mass ≈ 35 × 0.758 + 37 × 0.242 ≈ 35.5 → why the periodic table shows Cl ≈ 35.5." }]
          ]
        } },
        { p: { vi: "**Nhiệm vụ:** Mỗi nhóm chọn một đồng vị, nêu số p, n và một ứng dụng (1 phút).", en: "**Task:** Each group chooses one isotope, gives its numbers of p and n and one use (1 minute)." } }
      ],
      giang: [
        ["Isotopes are very useful in real life.", "Đồng vị rất có ích trong đời sống."],
        ["Carbon-14 helps us find the age of old objects.", "Carbon-14 giúp xác định tuổi của đồ vật cổ."],
        ["Chlorine has two main isotopes, so its average atomic mass is about thirty-five point five.", "Chlorine có hai đồng vị chính nên nguyên tử khối trung bình khoảng 35,5."]
      ],
      hoiGV: [
        ["Why is the atomic mass of chlorine not a whole number?", "Vì sao nguyên tử khối của chlorine không phải số nguyên?", "It is an average of its isotopes (trung bình của các đồng vị)."],
        ["How many neutrons are in uranium-235?", "Uranium-235 có bao nhiêu neutron?", "235 − 92 = 143."]
      ],
      lenh: [["Present your isotope in one minute.", "Trình bày đồng vị của nhóm trong một phút."]],
      tu: [["dating", "/ˈdeɪtɪŋ/", "xác định niên đại"], ["fossil", "/ˈfɒsl/", "hoá thạch"], ["enrich", "/ɪnˈrɪtʃ/", "làm giàu"], ["heavy water", "/ˈhevi ˈwɔːtə(r)/", "nước nặng"]],
      meo: "Phần vận dụng theo yêu cầu “giải thích các đặc điểm của đồng vị trong thực tế” (Phụ lục I). Tỉ lệ đồng vị là số liệu quen thuộc đã làm tròn; phép tính Cl dùng số khối nên chỉ gần đúng (35,48 ≈ 35,5)."
    },

    /* ===== 17. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["nucleus", "hạt nhân"],
            ["nucleon", "nucleon (proton, neutron)"],
            ["mass number", "số khối"],
            ["atomic number", "số hiệu nguyên tử"],
            ["isotope", "đồng vị"],
            ["alpha-particle scattering", "tán xạ hạt alpha"],
            ["atomic mass unit", "đơn vị khối lượng nguyên tử"],
            ["gold foil", "lá vàng"],
            ["radioactive", "phóng xạ"],
            ["planetary model", "mô hình hành tinh"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What is the difference between mass number and atomic number?", "Số khối và số hiệu nguyên tử khác nhau thế nào?", "A counts nucleons; Z counts protons (A đếm nucleon, Z đếm proton)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read the word aloud, please.", "Em đọc to từ đó nhé."]],
      tu: [["match", "/mætʃ/", "ghép, nối"], ["review", "/rɪˈvjuː/", "ôn tập"]],
      meo: "Mỗi đội cử 1 bạn lên ghép, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 18. Tổng kết + về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Tổng kết và nhiệm vụ về nhà", en: "Summary and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Tán xạ hạt α: nguyên tử gần như rỗng; hạt nhân rất nhỏ (10⁻¹⁵ – 10⁻¹⁴ m), mang điện dương, chứa gần như toàn bộ khối lượng.", en: "Alpha scattering: an atom is almost empty; the nucleus is tiny (10⁻¹⁵ – 10⁻¹⁴ m), positive, and holds almost all the mass." },
          { vi: "Hạt nhân ᴬ_Z X gồm Z proton và N = A − Z neutron (các nucleon); điện tích +Ze; R ≈ 1,2·10⁻¹⁵·A^(1/3) m.", en: "Nucleus ᴬ_Z X: Z protons and N = A − Z neutrons (nucleons); charge +Ze; R ≈ 1.2 × 10⁻¹⁵ × A^(1/3) m." },
          { vi: "Đồng vị: cùng Z, khác N (khác A). 1 amu ≈ 1,66054·10⁻²⁷ kg.", en: "Isotopes: same Z, different N (different A). 1 amu ≈ 1.66054 × 10⁻²⁷ kg." }
        ] },
        { ds: [
          { vi: "**Sản phẩm số (3.1.NC1a):** làm 3–5 slide trình bày kí hiệu và thành phần (p, n, e) của 3 hạt nhân em chọn, có hình vẽ minh hoạ và ghi nguồn hình.", en: "**Digital product (3.1.NC1a):** make 3–5 slides that show the symbol and the particles (p, n, e) of 3 nuclei you choose, with pictures and their sources." },
          { vi: "Làm bài tập Bài 21 trong sách bài tập; làm đề luyện tập Bài 21 trên trang.", en: "Do the Lesson 21 exercises in the workbook; do the Lesson 21 practice test on the website." },
          { vi: "Chuẩn bị Bài 22. Phản ứng hạt nhân và năng lượng liên kết.", en: "Prepare Lesson 22. Nuclear reactions and binding energy." }
        ], so: true }
      ],
      giang: [
        ["Let's sum up. The nucleus is tiny but holds almost all the mass of the atom.", "Cùng tổng kết. Hạt nhân rất nhỏ nhưng chứa gần như toàn bộ khối lượng nguyên tử."],
        ["A tells us the nucleons, Z tells us the protons.", "A cho biết số nucleon, Z cho biết số proton."],
        ["For homework, make a few slides about three nuclei.", "Bài về nhà: làm vài slide về ba hạt nhân."]
      ],
      hoiGV: [["Back to our warm-up guess: why do most alpha particles go through the gold foil?", "Quay lại dự đoán đầu giờ: vì sao hầu hết hạt α đi xuyên qua lá vàng?", "The atom is mostly empty space (nguyên tử chủ yếu là khoảng trống)."]],
      lenh: [["Send your slides to me before the next lesson.", "Gửi slide cho thầy/cô trước buổi học sau."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["binding energy", "/ˈbaɪndɪŋ ˈenədʒi/", "năng lượng liên kết"]],
      meo: "Sản phẩm slide đáp ứng năng lực số 3.1.NC1a (Phụ lục I/III). Tiêu chí gợi ý: kí hiệu và số hạt đúng (5 điểm), hình minh hoạ rõ, có ghi “không theo tỉ lệ” (3 điểm), ghi nguồn (2 điểm)."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 22. Phản ứng hạt nhân và năng lượng liên kết.", en: "See you in Lesson 22. Nuclear reactions and binding energy." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
