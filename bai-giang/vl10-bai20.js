/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 20. Một số ví dụ về cách giải các bài toán thuộc phần động lực học
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "bài 20 Một số ví dụ về cách giải bài toán động lực học.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10 KNTT;
     mọi đề bài lấy đúng chữ trong PowerPoint (khởi động “Vòng quay may mắn” 9 câu, các bước giải, ví dụ thùng hàng 50 kg,
     thùng gỗ 35 kg, hộp trượt trên tấm gỗ nghiêng, Bài tập 1–4 trang 82), mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 19;
     năng lực số 1.3.NC1a, 3.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI (mô hình dự báo nhiều tham số); khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b20-giai-bai-toan-dong-luc-hoc.json (tên tiếng Anh của bài, thuật ngữ, ví dụ thang máy).
   Hình: dùng lại ../bai/hinh/vl10-b20-thang-may.svg; vl10-bai20/mat-phang-nghieng.svg là bản sao đã sửa của ../bai/hinh/vl10-b20-mat-phang-nghieng.svg;
   hình mới tự vẽ trong thư mục vl10-bai20/ (sơ đồ lực minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu lực ma sát viết F_ms (như PowerPoint: Fms).
   Thầy/cô nên kiểm tra lại:
   - Ví dụ 2 (hộp trượt trên tấm gỗ dài 2 m): PowerPoint mất phần tính thời gian; đã tính lại a ≈ 3,20 m/s², t = √(2L/a) ≈ 1,12 s.
   - PowerPoint xếp Ví dụ 2 dưới mục “2. Bài toán xác định lực khi biết gia tốc”, nhưng thực chất là bài toán biết lực, tìm chuyển động;
     slide ghi đúng dạng và giữ thứ tự của PowerPoint.
   - Ví dụ hệ vật qua ròng rọc (slide 14) là ví dụ bổ sung theo yêu cầu cần đạt của Phụ lục I (số liệu tự đặt, đã tính lại), không có trong PowerPoint.
   - Slide thang máy (thêm) lấy ví dụ của trang bài học (g = 10 m/s²), không có trong PowerPoint.
   Rà soát 13/12/2026: đối chiếu đề và đáp số Bài tập 1–4 trang 82 SGK (lời giải vietjack.com): khớp (0,57 m/s²; 2,35 m/s², 4,7 m;
     20,3 N; 1,04 m/s², 30 N); tính lại mọi phép tính khác: đúng. Sửa hình: keo-chech.svg (F_ms dài bằng F cos α vì trượt đều),
     hai-vat.svg (F_ms2 = 2·F_ms1, ngắn hơn T), rong-roc.svg (T < P₂, F_ms < T, hai lực căng bằng nhau; viewBox cao 460);
     mat-phang-nghieng.svg (bản sao bỏ số liệu ví dụ khác, tiêu đề song ngữ). Thêm slide 15 (thí nghiệm, them): PhET
     “Forces and Motion: Basics” và video Dot Physics “Three Physics Methods to Measure the Coefficient of Friction”
     (rKUv8me-pKo); slide 16 bước 5 trỏ về slide 15. Thêm lenh slide 3, 18; thêm khbd (7 hoạt động).
     Từ slide 16 trở đi số slide tăng 1 so với bản trước. Thầy xem lại: nội dung chi tiết video Dot Physics (mới kiểm tra tiêu đề);
     thao tác màn hình Acceleration của PhET. */
window.BAI_GIANG = {
  ma: "vl10-bai20",
  tomTat: "../#/bai/bai-20-mot-so-vi-du-ve-cach-giai-cac-bai-toan-thuoc-phan-dong-luc-hoc",
  tieuDe: { vi: "Bài 20. Một số ví dụ về cách giải các bài toán thuộc phần động lực học", en: "Lesson 20. Worked examples of solving dynamics problems" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl10-bai20.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 19 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET và video (slide 15) và hoạt động AI (slide 17).", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 15) and the AI activity (slide 17)." },
        { vi: "Bảng phụ hoặc giấy A0 cho 4 nhóm; phiếu học tập Bài tập 1–4 trang 82 SGK; thước, phấn màu để vẽ vectơ lực.", en: "Four group boards or A0 sheets; a worksheet with Problems 1–4 (textbook page 82); a ruler and coloured chalk for force vectors." },
        { vi: "Có thể chuẩn bị: lực kế, khối gỗ, tấm gỗ làm mặt phẳng nghiêng để minh hoạ cách đo hệ số ma sát.", en: "Optional: a force meter, a wooden block and a board as a slope to show how to measure the coefficient of friction." }
      ],
      hs: [
        { vi: "SGK Vật lí 10 (Kết nối tri thức), vở ghi, thước, bút chì, máy tính cầm tay (chế độ độ – D).", en: "Physics 10 textbook, notebook, ruler, pencil, calculator (in degree mode)." },
        { vi: "Ôn ba định luật Newton, trọng lực, lực ma sát, lực căng (Bài 13–18); mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính).", en: "Review Newton's three laws, weight, friction and tension (Lessons 13–18); one phone or computer with a spreadsheet per group." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu và trò chơi “Vòng quay may mắn”", en: "Warm-up: objectives and the lucky wheel" }, slide: [1, 4], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu bài; ôn ba định luật Newton, lực ma sát, khối lượng – quán tính để chuẩn bị giải bài toán động lực học.", en: "Know the objectives; review Newton's laws, friction, mass and inertia before solving dynamics problems." },
        noiDung: { vi: "Mục tiêu theo Phụ lục I, năng lực số, AI; 9 câu hỏi ôn tập trong trò chơi (theo PowerPoint của thầy).", en: "Objectives, digital skills and AI; nine review questions in the game (from the teacher's PowerPoint)." },
        sanPham: { vi: "Câu trả lời 9 câu: F_ms = μmg; μ không đổi; P = mg; đặc điểm lực – phản lực; F tăng thì a tăng; quán tính; khối lượng đặc trưng cho mức quán tính; 10 m/s²; 90 N.", en: "Answers to the nine questions: F_ms = μmg; μ does not change; P = mg; action–reaction features; larger F, larger a; inertia; mass measures inertia; 10 m/s²; 90 N." },
        toChuc: {
          chuyenGiao: "GV chào lớp, giới thiệu bài và mục tiêu (slide 1–3, khoảng 4 phút); chia lớp 4 đội, phổ biến luật chơi: chọn số, trả lời trong 15 giây, tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 4).",
          thucHien: "Các đội lần lượt chọn hộp/số, thảo luận nhanh và trả lời; học sinh dùng máy tính cầm tay cho câu 8, 9.",
          baoCao: "Đội trả lời; GV mở đáp án, hỏi thêm “Which law explains this?” để học sinh gọi tên định luật Newton.",
          ketLuan: "GV chốt: gia tốc là cầu nối giữa lực và chuyển động; hôm nay dùng các định luật Newton để giải bài toán theo từng bước."
        } },
      { ten: { vi: "Hình thành kiến thức 1: Các bước giải bài toán động lực học; dạng 1 – biết lực, tìm gia tốc", en: "The steps for a dynamics problem; type 1 – from forces to acceleration" }, slide: [5, 6], tiet: 1,
        mucTieu: { vi: "Nêu được ba bước giải; vẽ được sơ đồ lực; chuyển phương trình vectơ thành phương trình đại số bằng cách chiếu lên Ox, Oy; giải bài toán biết lực tìm gia tốc.", en: "State the three steps; draw force diagrams; turn the vector equation into algebraic equations on Ox and Oy; find the acceleration from the forces." },
        noiDung: { vi: "Ba bước giải; quy tắc dấu hình chiếu; ví dụ thùng hàng 50 kg, lực đẩy 180 N, μ = 0,25, g = 9,8 m/s².", en: "The three steps; sign rules for components; the 50 kg crate, a 180 N push, μ = 0.25, g = 9.8 m/s²." },
        sanPham: { vi: "Ba bước trong vở; sơ đồ 4 lực; lời giải N = 490 N, F_ms = 122,5 N, a = 1,15 m/s².", en: "The three steps in notebooks; a four-force diagram; N = 490 N, F_ms = 122.5 N, a = 1.15 m/s²." },
        toChuc: {
          chuyenGiao: "GV trình bày ba bước (slide 5), yêu cầu học sinh chép (“Copy the three steps into your notebook.”); slide 6: giao học sinh vẽ lực trước (“Draw the forces in your notebook first.”), sau đó viết phương trình trên Ox, Oy.",
          thucHien: "Học sinh làm cá nhân 4 phút, so đáp số với bạn bên cạnh; GV đi quanh lớp kiểm tra sơ đồ lực (chỉ vẽ lực tác dụng LÊN vật).",
          baoCao: "Một học sinh vẽ sơ đồ lực trên bảng, một học sinh trình bày lời giải; lớp trả lời câu hỏi nhanh về hình chiếu của lực vuông góc với trục.",
          ketLuan: "GV chốt ba bước và dạng 1: biết lực → tính a → tìm v, s, t; nhấn mạnh N = mg chỉ đúng khi không có lực khác theo phương thẳng đứng."
        } },
      { ten: { vi: "Hình thành kiến thức 2: Dạng 2 – biết gia tốc, tìm lực; vật trượt trên mặt phẳng nghiêng", en: "Type 2 – from acceleration to force; an object on an inclined plane" }, slide: [7, 8], tiet: 1,
        mucTieu: { vi: "Giải bài toán biết chuyển động tìm lực; chọn trục dọc mặt nghiêng, phân tích trọng lực thành P sin α, P cos α; tìm gia tốc và thời gian trượt.", en: "Find a force from the motion; choose axes along a slope, resolve the weight into P sin α and P cos α; find the acceleration and the time." },
        noiDung: { vi: "Thùng gỗ 35 kg, μ = 0,3 (a = 0,2 m/s² và trượt đều); hộp trượt trên tấm gỗ dài 2 m nghiêng 30°, μ = 0,2.", en: "A 35 kg box, μ = 0.3 (a = 0.2 m/s² and constant velocity); a box on a 2 m board at 30°, μ = 0.2." },
        sanPham: { vi: "F = 109,9 N và 102,9 N; a = g(sin α − μ cos α) ≈ 3,2 m/s²; t ≈ 1,12 s.", en: "F = 109.9 N and 102.9 N; a = g(sin α − μ cos α) ≈ 3.2 m/s²; t ≈ 1.12 s." },
        toChuc: {
          chuyenGiao: "GV giao Ví dụ 1 dạng 2 theo cặp (“Work in pairs. You have three minutes.” – slide 7); slide 8: GV hướng dẫn chọn trục Ox dọc mặt nghiêng hướng xuống, yêu cầu học sinh tự phân tích trọng lực và giải.",
          thucHien: "Học sinh giải theo cặp; để máy tính ở chế độ độ; tính a rồi dùng L = ½at² tìm t.",
          baoCao: "Đại diện cặp trình bày; lớp trả lời câu hỏi nhanh “gia tốc có phụ thuộc khối lượng không?”.",
          ketLuan: "GV chốt dạng 2 và công thức a = g(sin α − μ cos α) (không phụ thuộc m); trượt đều thì hợp lực bằng 0. Hết tiết 1."
        } },
      { ten: { vi: "Luyện tập: thảo luận nhóm Bài tập 1–4 trang 82 SGK (mặt ngang, mặt nghiêng, kéo chếch, hệ hai vật)", en: "Practice: group work on textbook Problems 1–4, page 82" }, slide: [9, 13], tiet: 2,
        mucTieu: { vi: "Nhận dạng dạng bài; vận dụng ba bước cho mặt ngang, mặt nghiêng, lực kéo chếch và hệ vật nối bằng dây; nhận ra cặp lực tương tác (định luật III).", en: "Recognise problem types; use the three steps on a flat surface, a slope, an angled pull and two connected blocks; spot action–reaction pairs." },
        noiDung: { vi: "Bài 1: 55 kg, 220 N, μ = 0,35; Bài 2: sách trên bàn nghiêng 30°, μ = 0,3; Bài 3: kéo thùng sách 10 kg dây chếch 30°, μ = 0,2; Bài 4: m₁ = 5 kg, m₂ = 10 kg, F = 45 N, μ = 0,2; trò chơi hộp quà (thêm).", en: "Problem 1: 55 kg, 220 N, μ = 0.35; Problem 2: a book on a 30° desk, μ = 0.3; Problem 3: a 10 kg box pulled at 30°, μ = 0.2; Problem 4: 5 kg and 10 kg blocks, F = 45 N, μ = 0.2; mystery boxes (extra)." },
        sanPham: { vi: "Bảng phụ của 4 nhóm: 0,57 m/s²; 2,35 m/s² và 4,7 m; 20,3 N; 1,04 m/s² và T = 30 N.", en: "Four group boards: 0.57 m/s²; 2.35 m/s² and 4.7 m; 20.3 N; 1.04 m/s² and T = 30 N." },
        toChuc: {
          chuyenGiao: "GV chia 4 nhóm, mỗi nhóm một bài (slide 9): vẽ lực → viết phương trình Ox, Oy → giải → cử đại diện; thời gian 8 phút (“Get into your groups, please. You have eight minutes.”).",
          thucHien: "Nhóm làm trên bảng phụ (hoặc vẽ sơ đồ lực trên máy – 3.1.NC1a); nhóm xong sớm giải thêm bài của nhóm bên cạnh; GV hỗ trợ nhóm 3, 4 (bài khó).",
          baoCao: "Lần lượt từng nhóm trình bày 2 phút; GV chiếu lời giải slide 10–12 để đối chiếu; nếu còn giờ chơi hộp quà (slide 13).",
          ketLuan: "GV nhận xét, sửa lỗi thường gặp: quên N = mg − F sin α khi kéo chếch; vẽ lực tác dụng lên vật khác; chọn chiều dương khác nhau cho hai vật trong hệ."
        } },
      { ten: { vi: "Vận dụng: hệ vật liên kết qua ròng rọc; kiểm chứng lời giải bằng mô phỏng và thí nghiệm thật", en: "Objects joined over a pulley; checking answers with a simulation and a real experiment" }, slide: [14, 15], tiet: 2,
        mucTieu: { vi: "Giải bài toán hệ vật qua ròng rọc; dùng phần mềm mô phỏng kiểm chứng kết quả (5.2.NC1b); trung thực khi đối chiếu kết quả với thực nghiệm.", en: "Solve a pulley problem; check results with a simulation (5.2.NC1b); compare results with experiments honestly." },
        noiDung: { vi: "m₁ = 4 kg trên bàn (μ = 0,1), m₂ = 1 kg treo; mô phỏng PhET “Forces and Motion: Basics”; video đo hệ số ma sát (Dot Physics).", en: "m₁ = 4 kg on a table (μ = 0.1), m₂ = 1 kg hanging; PhET “Forces and Motion: Basics”; a video measuring the coefficient of friction (Dot Physics)." },
        sanPham: { vi: "a ≈ 1,18 m/s², T ≈ 8,62 N < P₂; dự đoán a = 2 m/s² được mô phỏng xác nhận; giải thích μ = tan α khi vật trượt đều.", en: "a ≈ 1.18 m/s², T ≈ 8.62 N < P₂; the 2 m/s² prediction confirmed by the simulation; why μ = tan α at constant velocity." },
        toChuc: {
          chuyenGiao: "GV giao ví dụ ròng rọc (slide 14): vẽ lực cho từng vật riêng; slide 15: yêu cầu ghi dự đoán gia tốc trước khi chạy mô phỏng.",
          thucHien: "Học sinh giải cá nhân; quan sát GV thao tác mô phỏng (hoặc nhóm tự thao tác nếu có máy); xem đoạn video đo ma sát bằng mặt nghiêng.",
          baoCao: "Một học sinh trình bày lời giải ròng rọc; lớp so dự đoán với số chỉ của mô phỏng; trả lời “Why are there errors?”.",
          ketLuan: "GV chốt: ròng rọc chỉ đổi hướng dây, lực căng triệt tiêu khi cộng phương trình; mô phỏng và thí nghiệm giúp kiểm chứng lời giải, số liệu thật luôn có sai số. Thiếu giờ: ví dụ ròng rọc giao về nhà, slide 15 bỏ qua."
        } },
      { ten: { vi: "Năng lực số và tích hợp AI: bảng tính dự đoán gia tốc; bài toán động lực học như một mô hình dự báo", en: "Digital skills and AI: a spreadsheet model; a dynamics problem as a prediction model" }, slide: [16, 17], tiet: 2,
        mucTieu: { vi: "Tổ chức và tính toán dữ liệu số trên bảng tính (1.3.NC1a); vẽ sơ đồ lực bằng phần mềm (3.1.NC1a); mô tả quy trình dữ liệu – thuật toán – đánh giá (NLc); điều chỉnh tham số μ, α (NLd); đánh giá lời giải của AI.", en: "Organise and calculate data in a spreadsheet; draw force diagrams with software; describe data – algorithm – evaluation; adjust μ and α; judge an AI solution." },
        noiDung: { vi: "Bảng tính α – μ – a với công thức =$E$1*(SIN(RADIANS(A2))-B2*COS(RADIANS(A2))); sơ đồ mô hình dự báo; câu trả lời “AI” mẫu có 2 lỗi.", en: "The α – μ – a spreadsheet; the prediction-model diagram; a sample “AI” answer with two mistakes." },
        sanPham: { vi: "Tệp bảng tính của nhóm (3,20; 2,35 m/s²…); nhận xét: α = 10° cho a âm → vật đứng yên; chỉ ra 2 lỗi của AI (đổi sin – cos; a không phụ thuộc m).", en: "Each group's spreadsheet (3.20; 2.35 m/s²…); the note that a negative a at 10° means the object stays at rest; the two AI mistakes (sine and cosine swapped; a does not depend on m)." },
        toChuc: {
          chuyenGiao: "GV hướng dẫn lập bảng tính (slide 16, nhóm 4 bạn, 6 phút; “Save your file with your group's name.”) và giao nhiệm vụ tìm lỗi trong câu trả lời AI (slide 17: “Find the mistakes in the AI answer.”).",
          thucHien: "Nhóm nhập công thức, kéo xuống, đối chiếu với Ví dụ 2, Bài 2; thay đổi α, μ quan sát a; đọc câu trả lời AI, kiểm tra nhanh bằng giới hạn a ≤ g sin α.",
          baoCao: "Nhóm đọc kết quả bảng tính; học sinh nêu hai lỗi của AI và cách phát hiện.",
          ketLuan: "GV chốt: bài toán động lực học là một mô hình dự báo (đầu vào – định luật II Newton – đầu ra); luôn kiểm chứng kết quả của AI bằng vật lí. Thiếu giờ: bảng tính làm ở nhà, nộp tệp."
        } },
      { ten: { vi: "Vận dụng thực tế (thang máy), củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Real life (a lift), review, summary and homework" }, slide: [18, 22], tiet: 2,
        mucTieu: { vi: "Vận dụng định luật II, III Newton giải thích số chỉ của cân trong thang máy; củng cố từ vựng và các công thức chính; giao nhiệm vụ về nhà.", en: "Use Newton's second and third laws to explain the scale reading in a lift; review the words and key formulas; give homework." },
        noiDung: { vi: "Thang máy: N = m(g + a) (720 N, 600 N, 480 N); trò chơi ghép thẻ, đúng/sai; phần ghi nhớ; bài về nhà (a = 4 m/s², t = 2 s).", en: "The lift: N = m(g + a) (720 N, 600 N, 480 N); matching cards, true or false; the summary; homework (a = 4 m/s², t = 2 s)." },
        sanPham: { vi: "Câu trả lời tình huống thang máy; kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.", en: "Answers about the lift; game results; homework written down." },
        toChuc: {
          chuyenGiao: "Nếu còn giờ, GV nêu tình huống thang máy (slide 18, phần thêm); tổ chức ghép thẻ (slide 19) và đúng/sai (slide 20, phần thêm); chiếu tổng kết (slide 21).",
          thucHien: "Học sinh thảo luận cặp về thang máy; mỗi đội cử một bạn lên ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ đúng/sai.",
          baoCao: "Học sinh trả lời; với câu sai, sửa thành câu đúng bằng tiếng Anh.",
          ketLuan: "GV tổng kết ba bước và các công thức mặt ngang, kéo chếch, mặt nghiêng, hệ vật; giao bài về nhà và đọc trước Bài 21; chào lớp (slide 22)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Động lực học", en: "Chapter 3. Dynamics" },
      tieu: { vi: "Bài 20. Một số ví dụ về cách giải các bài toán thuộc phần động lực học", en: "Lesson 20. Worked examples of solving dynamics problems" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 19 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 19 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn how to solve dynamics problems step by step.", "Hôm nay chúng ta học cách giải bài toán động lực học theo từng bước."],
        ["We will use Newton's laws and the forces we already know.", "Chúng ta sẽ dùng các định luật Newton và các lực đã học."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 20, please.", "Các em mở sách đến Bài 20."],
        ["Take out a ruler, a pencil and a calculator.", "Các em lấy thước, bút chì và máy tính cầm tay ra."]
      ],
      tu: [["dynamics", "/daɪˈnæmɪks/", "động lực học"], ["worked example", "/wɜːkt ɪɡˈzɑːmpl/", "ví dụ có lời giải"], ["step by step", "/step baɪ step/", "từng bước"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 19). Tiết 1: khởi động “Vòng quay may mắn”, I. Các bước giải chính, ví dụ biết lực tìm gia tốc (thùng 50 kg), ví dụ biết gia tốc tìm lực (thùng 35 kg), ví dụ hộp trượt trên mặt nghiêng (slide 1–8). Tiết 2: thảo luận nhóm Bài tập 1–4 trang 82, ví dụ hệ vật qua ròng rọc, hoạt động năng lực số và AI, củng cố, về nhà (slide 9–22). Slide đánh dấu “thêm” (hộp quà, thí nghiệm kiểm chứng, thang máy, đúng/sai) dùng khi còn giờ hoặc giao về nhà. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Hiểu các bước cơ bản giải bài toán động lực học: chọn hệ quy chiếu, phân tích lực, áp dụng các định luật Newton.", en: "Understand the basic steps for a dynamics problem: choose a frame of reference, identify the forces, apply Newton's laws." },
          { vi: "Xác định và vẽ sơ đồ các lực tác dụng lên vật hoặc hệ vật trong tình huống thực tế.", en: "Identify and draw the forces on an object or a system of objects in real situations." },
          { vi: "Dùng linh hoạt định luật II Newton (F = ma) và định luật III Newton để lập phương trình chuyển động.", en: "Use Newton's second law (F = ma) and third law to write the equations of motion." },
          { vi: "Giải bài tập vật chuyển động trên mặt phẳng ngang, mặt phẳng nghiêng, hệ vật liên kết qua ròng rọc.", en: "Solve problems on a horizontal surface, on an inclined plane and with objects joined over a pulley." }
        ], so: true },
        { p: { vi: "**Năng lực**: nhận dạng các dạng bài toán và các cặp lực tương tác; chuyển phương trình vectơ thành phương trình đại số bằng cách chiếu lên các trục; giải thích hiện tượng trong hệ nhiều vật, nhiều lực.", en: "**Skills**: recognise the types of problem and the action–reaction pairs; change a vector equation into algebraic equations by projecting it onto the axes; explain systems with many objects and many forces." } },
        { p: { vi: "**Phẩm chất**: chăm chỉ tìm cách giải tối ưu; tỉ mỉ khi vẽ sơ đồ lực và tính toán; trung thực khi đối chiếu kết quả với thực tiễn.", en: "**Attitudes**: work hard to find the best method; be careful when you draw forces and calculate; be honest when you compare your results with reality." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["The most important skill is drawing all the forces on an object.", "Kĩ năng quan trọng nhất là vẽ đủ các lực tác dụng lên vật."],
        ["Then we project Newton's second law onto two axes.", "Sau đó ta chiếu định luật II Newton lên hai trục."]
      ],
      hoiGV: [["What does Newton's second law say?", "Định luật II Newton phát biểu thế nào?", "The acceleration is proportional to the net force and inversely proportional to the mass: a⃗ = F⃗ / m."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["frame of reference", "/freɪm əv ˈrefrəns/", "hệ quy chiếu"], ["project (onto an axis)", "/prəˈdʒekt/", "chiếu (lên trục)"], ["pulley", "/ˈpʊli/", "ròng rọc"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Đọc lướt; cuối bài quay lại kiểm tra."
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
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Quản lí dữ liệu: nhập thông số lực, khối lượng vào bảng tính để tính gia tốc.", en: "Manage data: put forces and masses into a spreadsheet to calculate the acceleration." }],
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Phát triển nội dung số: vẽ sơ đồ phân tích lực, biểu diễn vectơ bằng phần mềm đồ hoạ hoặc trình chiếu.", en: "Create digital content: draw force diagrams and vectors with drawing or presentation software." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng công cụ số, phần mềm mô phỏng để kiểm chứng kết quả bài tập.", en: "Use digital tools and simulations to check the answers to problems." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Mô hình hoá bài toán như quy trình AI đơn giản: dữ liệu (F, m) → thuật toán (định luật Newton) → đánh giá kết quả (a); đánh giá phần mềm giải toán AI.", en: "Model a problem like a simple AI process: data (F, m) → algorithm (Newton's laws) → evaluate the result (a); judge AI maths solvers." }],
            [{ vi: "NLd", en: "NLd" }, { vi: "Mô tả các phần của một hệ mô phỏng; điều chỉnh tham số (hệ số ma sát, góc nghiêng) để dự đoán chuyển động.", en: "Describe the parts of a simulation; change parameters (coefficient of friction, angle) to predict the motion." }]
          ]
        } }
      ],
      giang: [
        ["A dynamics problem works like a small prediction model.", "Một bài toán động lực học hoạt động như một mô hình dự báo nhỏ."],
        ["We put in data, use Newton's laws, and get a prediction of the motion.", "Ta đưa dữ liệu vào, dùng định luật Newton và nhận được dự báo về chuyển động."]
      ],
      lenh: [["Look at the table. Which tool will you use today?", "Nhìn bảng. Hôm nay em sẽ dùng công cụ nào?"]],
      hoiGV: [["What are the inputs when we calculate the acceleration of a box?", "Khi tính gia tốc của thùng hàng, dữ liệu đầu vào là gì?", "The forces, the mass, the coefficient of friction, g (lực, khối lượng, hệ số ma sát, g)."]],
      tu: [["prediction", "/prɪˈdɪkʃn/", "dự báo, dự đoán"], ["parameter", "/pəˈræmɪtə(r)/", "tham số"], ["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Các năng lực này được thực hiện ở slide 15 (mô phỏng PhET kiểm chứng), slide 16 (bảng tính, vẽ sơ đồ lực, mô phỏng) và slide 17 (mô hình dự báo, đánh giá lời giải AI)."
    },

    /* ===== 4. Khởi động: Vòng quay may mắn ===== */
    {
      phut: 7,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi: Vòng quay may mắn – ôn định luật Newton và lực ma sát", en: "Game: Lucky wheel – review Newton's laws and friction" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Vật khối lượng m trượt trên mặt phẳng ngang, hệ số ma sát trượt μ, gia tốc trọng trường g. Lực ma sát trượt là", en: "An object of mass m slides on a horizontal surface. The coefficient of sliding friction is μ. The sliding friction force is" },
              chon: ["F_ms = μg", "F_ms = μm", "F_ms = μmg", "F_ms = mg"], dung: 2,
              dap: { vi: "F_ms = μN = μmg (trên mặt ngang N = P = mg).", en: "F_ms = μN = μmg (on a horizontal surface N = P = mg)." } },
            { cau: { vi: "Khi lực ép giữa hai mặt tiếp xúc tăng lên thì hệ số ma sát giữa hai mặt đó", en: "When the force pressing two surfaces together increases, the coefficient of friction" },
              chon: ["tăng lên / increases", "giảm đi / decreases", "không thay đổi / does not change", "không xác định được / cannot be found"], dung: 2,
              dap: { vi: "μ chỉ phụ thuộc vật liệu và tình trạng hai mặt tiếp xúc; lực ma sát tăng, μ không đổi.", en: "μ depends only on the materials and the surfaces; the friction force increases, μ stays the same." } },
            { cau: { vi: "Vật nằm yên trên mặt đất. Lực hấp dẫn của Trái Đất tác dụng lên vật có độ lớn", en: "An object rests on the ground. The gravitational force of the Earth on it is" },
              chon: ["lớn hơn trọng lượng / greater than its weight", "nhỏ hơn trọng lượng / less than its weight", "bằng trọng lượng / equal to its weight", "bằng 0 / zero"], dung: 2,
              dap: { vi: "Trọng lực chính là lực hấp dẫn của Trái Đất; độ lớn là trọng lượng P = mg.", en: "Weight is the Earth's gravitational force; its size is P = mg." } },
            { cau: { vi: "Cặp “lực và phản lực” trong định luật III Newton", en: "An action–reaction pair in Newton's third law" },
              chon: ["không cùng bản chất / are different kinds of force", "bằng nhau nhưng không cùng giá / are equal but not on the same line", "cùng bản chất / are the same kind of force", "tác dụng vào cùng một vật / act on the same object"], dung: 2,
              dap: { vi: "Lực và phản lực cùng bản chất, cùng giá, ngược chiều, bằng độ lớn, đặt vào hai vật khác nhau.", en: "They are the same kind of force, on the same line, opposite, equal in size, and act on two different objects." } },
            { cau: { vi: "Vật đang chuyển động có gia tốc, nếu lực tác dụng lên vật tăng lên thì gia tốc", en: "An object is accelerating. If the force on it increases, its acceleration becomes" },
              chon: ["nhỏ hơn / smaller", "lớn hơn / larger", "bằng 0 / zero", "không đổi / unchanged"], dung: 1,
              dap: { vi: "a = F / m: F tăng thì a tăng.", en: "a = F / m: a larger F gives a larger a." } },
            { cau: { vi: "Khi ô tô đột ngột phanh gấp, người ngồi trên xe", en: "When a car brakes suddenly, the passengers" },
              chon: ["ngã về phía sau / fall backwards", "chúi về phía trước / lurch forwards", "ngã sang bên / fall sideways", "dừng lại ngay / stop at once"], dung: 1,
              dap: { vi: "Do quán tính, người tiếp tục chuyển động về phía trước.", en: "Because of inertia, the passengers keep moving forwards." } },
            { cau: { vi: "Khối lượng là đại lượng đặc trưng cho tính chất nào của vật?", en: "Mass is a measure of which property of an object?" },
              chon: ["quán tính / inertia", "vận tốc / velocity", "cân nặng / heaviness", "gia tốc / acceleration"], dung: 0,
              dap: { vi: "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật.", en: "Mass measures the inertia of an object." } },
            { cau: { vi: "Vật khối lượng 5 kg chịu tác dụng của lực 50 N. Gia tốc của vật là", en: "A 5 kg object is acted on by a 50 N force. Its acceleration is" },
              chon: ["2 m/s²", "8 m/s²", "4 m/s²", "10 m/s²"], dung: 3,
              dap: { vi: "a = F / m = 50 / 5 = 10 m/s².", en: "a = F / m = 50 / 5 = 10 m/s²." } },
            { cau: { vi: "Một người đẩy thùng hàng 30 kg, gia tốc của thùng là 3 m/s². Lực đẩy có độ lớn", en: "A person pushes a 30 kg crate. Its acceleration is 3 m/s². The pushing force is" },
              chon: ["10 N", "90 N", "60 N", "120 N"], dung: 1,
              dap: { vi: "F = ma = 30 · 3 = 90 N (coi lực đẩy là hợp lực).", en: "F = ma = 30 × 3 = 90 N (taking the push as the net force)." } }
          ]
        } }
      ],
      giang: [
        ["Let's play the lucky wheel. There are nine questions about Newton's laws.", "Chúng ta chơi vòng quay may mắn. Có chín câu hỏi về các định luật Newton."],
        ["Each team chooses a number and answers the question.", "Mỗi đội chọn một số và trả lời câu hỏi."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which number do you choose?", "Đội em chọn số mấy?", ""],
        ["Which law explains this: Newton's first, second or third law?", "Định luật Newton nào giải thích điều này: I, II hay III?", "Q6: the first law (inertia); Q8, Q9: the second law; Q4: the third law."]
      ],
      lenh: [["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."], ["You have fifteen seconds to answer.", "Các em có mười lăm giây để trả lời."]],
      tu: [["inertia", "/ɪˈnɜːʃə/", "quán tính"], ["coefficient of friction", "/ˌkəʊɪˈfɪʃnt əv ˈfrɪkʃn/", "hệ số ma sát"], ["action–reaction pair", "/ˈækʃn riˈækʃn peə(r)/", "cặp lực – phản lực"]],
      meo: "Theo PowerPoint của thầy, trò “Vòng quay may mắn” 9 câu (ma sát trượt, hệ số ma sát, trọng lượng, định luật III, định luật II, quán tính, khối lượng, hai bài tính F = ma). Trên web dùng 9 hộp thay cho vòng quay; thầy/cô vẫn có thể dùng vòng quay trong PowerPoint rồi mở hộp tương ứng để xem đáp án. Câu 9: PowerPoint ghi phương án D là “120”, ở đây thêm đơn vị N."
    },

    /* ===== 5. I. Các bước giải chính ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Các bước giải chính", en: "Period 1 · I. Main steps" },
      tieu: { vi: "I. Các bước giải bài toán động lực học", en: "I. Steps for solving a dynamics problem" },
      khoi: [
        { cot: [
          [ { ds: [
            { vi: "**Bước 1.** Chọn vật khảo sát. Xác định và biểu diễn **tất cả** các lực tác dụng lên vật: trọng lực P⃗, phản lực N⃗ (nếu vật nằm trên một bề mặt), lực ma sát F⃗_ms, lực căng dây T⃗, lực kéo F⃗…", en: "**Step 1.** Choose the object. Find and draw **all** the forces on it: weight P⃗, normal force N⃗ (if it is on a surface), friction F⃗_ms, tension T⃗, pulling force F⃗…" },
            { vi: "**Bước 2.** Chọn hệ trục vuông góc Oxy: Ox cùng hướng chuyển động (hoặc cùng hướng lực kéo khi vật đứng yên). Phân tích các lực theo hai trục, áp dụng định luật II Newton trên từng trục.", en: "**Step 2.** Choose perpendicular axes Oxy: Ox in the direction of motion (or of the pulling force if the object is at rest). Resolve the forces along the axes and apply Newton's second law on each axis." },
            { vi: "**Bước 3.** Giải hệ phương trình (1), (2) để tìm gia tốc hoặc tìm lực.", en: "**Step 3.** Solve equations (1) and (2) to find the acceleration or the force." }
          ], so: false } ],
          [ { ghiNho: [
            { vi: "**F⃗₁ + F⃗₂ + … + F⃗ₙ = m·a⃗**", en: "**F⃗₁ + F⃗₂ + … + F⃗ₙ = m·a⃗**" },
            { vi: "Chiếu lên Ox: **F_x = m·a_x** (1)", en: "On Ox: **F_x = m·a_x** (1)" },
            { vi: "Chiếu lên Oy: **F_y = m·a_y** (2); vật chuyển động dọc Ox thì a_y = 0.", en: "On Oy: **F_y = m·a_y** (2); if the object moves along Ox, a_y = 0." },
            { vi: "Lực cùng chiều dương: hình chiếu dương; ngược chiều: âm; vuông góc với trục: bằng 0.", en: "A force in the positive direction has a positive component; opposite: negative; perpendicular to the axis: zero." }
          ] },
            { hoi: {
              cau: { vi: "Một lực vuông góc với trục Ox có hình chiếu lên Ox bằng", en: "A force perpendicular to the Ox axis has a component on Ox equal to" },
              chon: [{ vi: "0", en: "0" }, { vi: "độ lớn của lực", en: "the size of the force" }, { vi: "trừ độ lớn của lực", en: "minus the size of the force" }],
              dung: 0,
              giai: { vi: "Lực vuông góc với trục không có thành phần dọc trục đó.", en: "A perpendicular force has no part along that axis." }
            } } ]
        ] }
      ],
      giang: [
        ["Step one: choose the object and draw all the forces on it.", "Bước một: chọn vật và vẽ tất cả các lực tác dụng lên nó."],
        ["Step two: choose the axes. The x-axis usually points in the direction of motion.", "Bước hai: chọn hệ trục. Trục Ox thường hướng theo chiều chuyển động."],
        ["Write Newton's second law on each axis. Then solve the equations.", "Viết định luật II Newton trên từng trục. Sau đó giải hệ phương trình."]
      ],
      hoiGV: [
        ["Why do we choose Ox in the direction of motion?", "Vì sao chọn Ox cùng hướng chuyển động?", "Then a_y = 0 and the equations are simpler (khi đó a_y = 0, phương trình đơn giản hơn)."],
        ["Do we draw the force that the box exerts on the floor?", "Có vẽ lực mà thùng tác dụng lên sàn không?", "No – only forces acting ON the object (chỉ vẽ lực tác dụng LÊN vật)."]
      ],
      lenh: [["Copy the three steps into your notebook.", "Chép ba bước vào vở."]],
      tu: [["resolve a force", "/rɪˈzɒlv ə fɔːs/", "phân tích lực"], ["component", "/kəmˈpəʊnənt/", "thành phần, hình chiếu"], ["perpendicular", "/ˌpɜːpənˈdɪkjələ(r)/", "vuông góc"], ["tension", "/ˈtenʃn/", "lực căng"]],
      meo: "Theo PowerPoint của thầy, slide “I. Các bước giải chính” (3 bước; phương trình (1), (2) trên Ox, Oy bị mất khi đọc, đã viết lại theo SGK). Nhấn mạnh: chỉ vẽ lực do vật khác tác dụng LÊN vật khảo sát; gia tốc là “cầu nối” giữa lực và chuyển động (hai dạng bài toán ở slide sau)."
    },

    /* ===== 6. Dạng 1: biết lực, tìm gia tốc ===== */
    {
      phut: 9,
      hd: { vi: "Tiết 1 · 1. Biết lực, tìm gia tốc", en: "Period 1 · 1. From forces to acceleration" },
      tieu: { vi: "1. Bài toán xác định gia tốc khi biết lực tác dụng", en: "1. Finding the acceleration from the forces" },
      khoi: [
        { p: { vi: "**Ví dụ.** Một người đẩy thùng hàng khối lượng 50 kg trượt trên sàn nhà. Lực đẩy nằm ngang, độ lớn 180 N. Hệ số ma sát trượt giữa thùng và sàn là 0,25. Lấy g = 9,8 m/s². Tính gia tốc của thùng hàng.", en: "**Example.** A person pushes a 50 kg crate across the floor. The push is horizontal, 180 N. The coefficient of sliding friction is 0.25. Take g = 9.8 m/s². Find the acceleration of the crate." } },
        { cot: [
          [ { hinh: "vl10-bai20/thung-ngang.svg", w: 800, h: 400, alt: "Thùng hàng trên sàn ngang chịu lực đẩy F, trọng lực P, phản lực N, lực ma sát Fms; hệ trục Ox nằm ngang, Oy thẳng đứng",
              chu: { vi: "Thùng chịu 4 lực: P⃗, F⃗, N⃗, F⃗_ms.", en: "The crate has 4 forces: P⃗, F⃗, N⃗, F⃗_ms." } } ],
          [ { ds: [
            { vi: "Định luật II: F⃗ + P⃗ + N⃗ + F⃗_ms = m·a⃗", en: "Second law: F⃗ + P⃗ + N⃗ + F⃗_ms = m·a⃗" },
            { vi: "Ox: F − F_ms = m·a (1)", en: "Ox: F − F_ms = m·a (1)" },
            { vi: "Oy: N − P = 0 (2); F_ms = μN (3)", en: "Oy: N − P = 0 (2); F_ms = μN (3)" },
            { vi: "(2) → N = P = mg = 50 · 9,8 = 490 N", en: "(2) → N = P = mg = 50 × 9.8 = 490 N" },
            { vi: "F_ms = μN = 0,25 · 490 = 122,5 N", en: "F_ms = μN = 0.25 × 490 = 122.5 N" },
            { vi: "(1) → a = (F − F_ms) / m = (180 − 122,5) / 50 = **1,15 m/s²**, cùng chiều Ox.", en: "(1) → a = (F − F_ms) / m = (180 − 122.5) / 50 = **1.15 m/s²**, along Ox." }
          ] } ]
        ] }
      ],
      giang: [
        ["The crate has four forces: weight, the push, the normal force and friction.", "Thùng chịu bốn lực: trọng lực, lực đẩy, phản lực và lực ma sát."],
        ["On the y-axis, the normal force balances the weight. So N equals mg.", "Trên trục Oy, phản lực cân bằng trọng lực. Vậy N bằng mg."],
        ["On the x-axis, the push minus friction equals mass times acceleration.", "Trên trục Ox, lực đẩy trừ lực ma sát bằng khối lượng nhân gia tốc."]
      ],
      hoiGV: [
        ["Why is the normal force equal to the weight here?", "Vì sao ở đây phản lực bằng trọng lượng?", "The crate does not move up or down, so a_y = 0 (thùng không chuyển động theo phương thẳng đứng)."],
        ["What happens if the push is only 100 N?", "Nếu lực đẩy chỉ 100 N thì sao?", "100 N < 122.5 N: the crate does not start to slide if it was at rest (thùng không trượt nếu ban đầu đứng yên)."]
      ],
      lenh: [["Draw the forces in your notebook first.", "Vẽ các lực vào vở trước."], ["Check your answer with your partner.", "Kiểm tra đáp số với bạn bên cạnh."]],
      tu: [["crate", "/kreɪt/", "thùng hàng"], ["normal force", "/ˈnɔːml fɔːs/", "phản lực (pháp tuyến)"], ["sliding friction", "/ˈslaɪdɪŋ ˈfrɪkʃn/", "ma sát trượt"]],
      meo: "Theo PowerPoint của thầy, slide “1. Bài toán xác định gia tốc của vật khi biết lực tác dụng vào vật” (thùng 50 kg, 180 N, μ = 0,25). Đã tính lại: N = 490 N, F_ms = 122,5 N, a = 57,5 / 50 = 1,15 m/s². Câu hỏi 100 N: lưu ý học sinh rằng lực ma sát nghỉ cực đại thường lớn hơn hoặc bằng ma sát trượt."
    },

    /* ===== 7. Dạng 2: biết gia tốc, tìm lực ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · 2. Biết gia tốc, tìm lực", en: "Period 1 · 2. From acceleration to force" },
      tieu: { vi: "2. Bài toán xác định lực khi biết gia tốc – Ví dụ 1", en: "2. Finding a force from the acceleration – Example 1" },
      khoi: [
        { p: { vi: "Một người dùng dây kéo thùng gỗ 35 kg theo phương nằm ngang. Hệ số ma sát giữa sàn và đáy thùng là 0,3. Lấy g = 9,8 m/s². Tính lực kéo khi: a) thùng trượt với gia tốc 0,2 m/s²; b) thùng trượt đều.", en: "A person pulls a 35 kg wooden box horizontally with a rope. The coefficient of friction is 0.3. Take g = 9.8 m/s². Find the pulling force when: a) the box slides with an acceleration of 0.2 m/s²; b) the box slides at a constant velocity." } },
        { cot: [
          [ { ds: [
            { vi: "Ox: F − F_ms = m·a (1); Oy: N − P = 0 (2); F_ms = μN (3)", en: "Ox: F − F_ms = m·a (1); Oy: N − P = 0 (2); F_ms = μN (3)" },
            { vi: "(2) → N = mg → F_ms = μmg", en: "(2) → N = mg → F_ms = μmg" },
            { vi: "(1) → **F = m(a + μg)**", en: "(1) → **F = m(a + μg)**" },
            { vi: "a) F = 35 · (0,2 + 0,3 · 9,8) = 35 · 3,14 = **109,9 N**", en: "a) F = 35 × (0.2 + 0.3 × 9.8) = 35 × 3.14 = **109.9 N**" },
            { vi: "b) Trượt đều: a = 0 → F = 35 · 0,3 · 9,8 = **102,9 N**", en: "b) Constant velocity: a = 0 → F = 35 × 0.3 × 9.8 = **102.9 N**" }
          ] } ],
          [ { ghiNho: [
            { vi: "Lực ⇄ gia tốc a ⇄ chuyển động", en: "Forces ⇄ acceleration a ⇄ motion" },
            { vi: "Dạng 1: biết lực → tính a → tìm v, s, t.", en: "Type 1: know the forces → find a → find v, s, t." },
            { vi: "Dạng 2: biết chuyển động → tính a → tìm lực.", en: "Type 2: know the motion → find a → find the force." }
          ] },
            { hoi: {
              cau: { vi: "Thùng trượt đều trên sàn ngang dưới tác dụng của lực kéo nằm ngang. Khi đó", en: "A box slides at a constant velocity under a horizontal pull. Then" },
              chon: [{ vi: "F = F_ms", en: "F = F_ms" }, { vi: "F > F_ms", en: "F > F_ms" }, { vi: "F < F_ms", en: "F < F_ms" }],
              dung: 0,
              giai: { vi: "Trượt đều → a = 0 → F − F_ms = 0.", en: "Constant velocity → a = 0 → F − F_ms = 0." }
            } } ]
        ] }
      ],
      giang: [
        ["Now we know the acceleration, and we want the force.", "Bây giờ ta biết gia tốc và cần tìm lực."],
        ["The same equations work. We just solve for F.", "Vẫn các phương trình đó. Ta chỉ cần giải ra F."],
        ["Constant velocity means zero acceleration.", "Chuyển động đều nghĩa là gia tốc bằng không."]
      ],
      hoiGV: [
        ["Why is the force in part a larger than in part b?", "Vì sao lực ở câu a lớn hơn câu b?", "In part a the box also needs a net force m·a = 35 × 0.2 = 7 N (cần thêm hợp lực 7 N để tăng tốc)."]
      ],
      lenh: [["Work in pairs. You have three minutes.", "Làm theo cặp. Các em có ba phút."]],
      tu: [["constant velocity", "/ˈkɒnstənt vəˈlɒsəti/", "vận tốc không đổi (chuyển động đều)"], ["net force", "/net fɔːs/", "hợp lực"], ["rope", "/rəʊp/", "dây"]],
      meo: "Theo PowerPoint của thầy, slide “2. Bài toán xác định lực tác dụng vào vật khi biết gia tốc – Ví dụ 1” (thùng 35 kg, μ = 0,3). Đã tính lại: 35 · 3,14 = 109,9 N; 35 · 2,94 = 102,9 N. Hình vẽ giống slide trước (lực kéo thay cho lực đẩy). Khung ghi nhớ hai dạng bài toán theo SGK."
    },

    /* ===== 8. Ví dụ 2: mặt phẳng nghiêng ===== */
    {
      phut: 9,
      hd: { vi: "Tiết 1 · Mặt phẳng nghiêng", en: "Period 1 · Inclined plane" },
      tieu: { vi: "Ví dụ 2: Hộp gỗ trượt trên tấm gỗ nghiêng", en: "Example 2: A box slides down a sloping board" },
      khoi: [
        { p: { vi: "Hộp gỗ được thả trượt không vận tốc ban đầu từ đầu trên của tấm gỗ dài L = 2 m, nghiêng 30° so với phương ngang. Hệ số ma sát giữa đáy hộp và mặt gỗ là 0,2. Lấy g = 9,8 m/s². Sau bao lâu hộp trượt đến đầu dưới tấm gỗ?", en: "A box is released from rest at the top of a board L = 2 m long, at 30° to the horizontal. The coefficient of friction is 0.2. Take g = 9.8 m/s². How long does the box take to reach the bottom?" } },
        { cot: [
          [ { hinh: "vl10-bai20/mat-phang-nghieng.svg", w: 520, h: 500, alt: "Vật trên mặt phẳng nghiêng: trọng lực P phân tích thành P sin α dọc mặt nghiêng và P cos α vuông góc; phản lực N; lực ma sát Fms; trục Ox hướng xuống dốc",
              chu: { vi: "Phân tích P⃗ thành P sin α (dọc mặt nghiêng) và P cos α (vuông góc). N = P cos α.", en: "Resolve P⃗ into P sin α (along the slope) and P cos α (perpendicular). N = P cos α." } } ],
          [ { ds: [
            { vi: "Ox (xuống dốc): mg sin α − F_ms = m·a (1)", en: "Ox (down the slope): mg sin α − F_ms = m·a (1)" },
            { vi: "Oy: N − mg cos α = 0 (2) → F_ms = μmg cos α", en: "Oy: N − mg cos α = 0 (2) → F_ms = μmg cos α" },
            { vi: "→ **a = g(sin α − μ cos α)** = 9,8 · (0,5 − 0,2 · 0,866) ≈ **3,2 m/s²**", en: "→ **a = g(sin α − μ cos α)** = 9.8 × (0.5 − 0.2 × 0.866) ≈ **3.2 m/s²**" },
            { vi: "L = ½·a·t² → t = √(2L / a) = √(2 · 2 / 3,2) ≈ **1,12 s**", en: "L = ½·a·t² → t = √(2L / a) = √(2 × 2 / 3.2) ≈ **1.12 s**" }
          ] },
            { hoi: {
              cau: { vi: "Gia tốc của vật trượt trên mặt phẳng nghiêng có ma sát có phụ thuộc khối lượng của vật không?", en: "Does the acceleration of an object sliding down a rough slope depend on its mass?" },
              chon: [{ vi: "Không", en: "No" }, { vi: "Có, vật nặng hơn trượt nhanh hơn", en: "Yes, a heavier object is faster" }],
              dung: 0,
              giai: { vi: "a = g(sin α − μ cos α): không có m.", en: "a = g(sin α − μ cos α): there is no m." }
            } } ]
        ] }
      ],
      giang: [
        ["On a slope, we choose the x-axis along the slope, pointing down.", "Trên mặt nghiêng, ta chọn trục Ox dọc theo mặt nghiêng, hướng xuống."],
        ["We split the weight into two parts: P sine alpha and P cosine alpha.", "Ta phân tích trọng lực thành hai thành phần: P sin α và P cos α."],
        ["The acceleration is g times sine alpha minus mu cosine alpha.", "Gia tốc bằng g nhân (sin α trừ μ cos α)."]
      ],
      hoiGV: [
        ["Which part of the weight pulls the box down the slope?", "Thành phần nào của trọng lực kéo hộp trượt xuống?", "P sin α."],
        ["What is the acceleration if there is no friction?", "Nếu không có ma sát thì gia tốc bằng bao nhiêu?", "a = g sin α = 9.8 × 0.5 = 4.9 m/s²."]
      ],
      lenh: [["Use your calculator in degree mode.", "Để máy tính ở chế độ độ (D)."]],
      tu: [["inclined plane", "/ɪnˈklaɪnd pleɪn/", "mặt phẳng nghiêng"], ["slope", "/sləʊp/", "dốc, mặt dốc"], ["released from rest", "/rɪˈliːst frəm rest/", "thả không vận tốc đầu"]],
      meo: "Theo PowerPoint của thầy, slide “Ví dụ 2” (L = 2 m, 30°, μ = 0,2; PowerPoint xếp dưới mục 2 nhưng đây là dạng biết lực tìm chuyển động). PowerPoint mất phần cuối “s = L = …”; đã tính lại a = 3,2026 m/s², t = √(4/3,2026) = 1,1176 s ≈ 1,12 s. Hình vl10-bai20/mat-phang-nghieng.svg: bản sao hình chung của trang bài học, rà soát 13/12/2026 đã bỏ dòng số liệu của ví dụ khác, thêm tiêu đề song ngữ. Hết tiết 1."
    },

    /* ===== 9. Thảo luận nhóm ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · Vận dụng", en: "Period 2 · Practice" },
      tieu: { vi: "Thảo luận nhóm: Bài tập 1–4 (SGK trang 82)", en: "Group work: Problems 1–4 (textbook, page 82)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nhóm", en: "Group" }, { vi: "Bài", en: "Problem" }, { vi: "Dạng", en: "Type" }],
          hang: [
            [{ vi: "1", en: "1" }, { vi: "Đẩy thùng 55 kg trên mặt ngang", en: "Pushing a 55 kg box on a horizontal floor" }, { vi: "Biết lực → a", en: "Forces → a" }],
            [{ vi: "2", en: "2" }, { vi: "Quyển sách trượt trên bàn nghiêng", en: "A book slides down a sloping desk" }, { vi: "Biết lực → a, s", en: "Forces → a, s" }],
            [{ vi: "3", en: "3" }, { vi: "Kéo thùng sách bằng dây chếch lên", en: "Pulling a box of books with a rope at an angle" }, { vi: "Biết chuyển động → lực", en: "Motion → force" }],
            [{ vi: "4", en: "4" }, { vi: "Hai vật nối bằng dây trên sàn ngang", en: "Two blocks joined by a string on the floor" }, { vi: "Hệ vật → a, T", en: "System → a, T" }]
          ]
        } },
        { p: { vi: "Mỗi nhóm: vẽ hình phân tích lực → viết phương trình trên Ox, Oy → giải → cử đại diện trình bày (2 phút).", en: "Each group: draw the forces → write the equations on Ox and Oy → solve → one student presents (2 minutes)." } }
      ],
      giang: [
        ["Now you work in four groups. Each group solves one problem.", "Bây giờ các em làm việc bốn nhóm. Mỗi nhóm giải một bài."],
        ["Follow the three steps. Draw the forces first.", "Làm theo ba bước. Vẽ các lực trước."],
        ["You have eight minutes. Then one student from each group presents.", "Các em có tám phút. Sau đó mỗi nhóm cử một bạn trình bày."]
      ],
      hoiGV: [["Which problem is a type 2 problem?", "Bài nào thuộc dạng 2 (biết chuyển động, tìm lực)?", "Problem 3 – constant velocity, find the pulling force."]],
      lenh: [["Get into your groups, please.", "Các em về nhóm."], ["You have eight minutes.", "Các em có tám phút."], ["Group 1, please present your answer.", "Mời nhóm 1 trình bày."]],
      tu: [["group work", "/ɡruːp wɜːk/", "làm việc nhóm"], ["present", "/prɪˈzent/", "trình bày"]],
      meo: "Theo PowerPoint của thầy, slide “Vận dụng – Thảo luận nhóm” (Bài tập 1/82 – 4/82). Cho nhóm làm 8 phút trên bảng phụ hoặc vẽ sơ đồ lực trên máy (năng lực số 3.1.NC1a), sau đó chiếu lần lượt lời giải ở các slide 10–12. Nhóm làm xong sớm giải thêm bài của nhóm bên cạnh."
    },

    /* ===== 10. Bài 1 và Bài 2 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Vận dụng", en: "Period 2 · Practice" },
      tieu: { vi: "Bài 1 và Bài 2", en: "Problems 1 and 2" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Bài 1.** Đẩy thùng 55 kg theo phương ngang với lực 220 N. Hệ số ma sát trượt 0,35. Lấy g = 9,8 m/s². Tính gia tốc của thùng.", en: "**Problem 1.** A 55 kg box is pushed horizontally with a 220 N force. The coefficient of sliding friction is 0.35. Take g = 9.8 m/s². Find its acceleration." } },
            { ds: [
              { vi: "Oy: N = P = 55 · 9,8 = 539 N", en: "Oy: N = P = 55 × 9.8 = 539 N" },
              { vi: "F_ms = 0,35 · 539 = 188,65 N", en: "F_ms = 0.35 × 539 = 188.65 N" },
              { vi: "Ox: a = (220 − 188,65) / 55 = **0,57 m/s²**", en: "Ox: a = (220 − 188.65) / 55 = **0.57 m/s²**" }
            ] } ],
          [ { p: { vi: "**Bài 2.** Quyển sách được thả trượt trên mặt bàn nghiêng α = 30°, μ = 0,3. Lấy g = 9,8 m/s². Tính gia tốc và quãng đường đi được sau 2 s.", en: "**Problem 2.** A book is released on a desk sloping at α = 30°, μ = 0.3. Take g = 9.8 m/s². Find its acceleration and the distance after 2 s." } },
            { ds: [
              { vi: "a = g(sin α − μ cos α) = 9,8 · (0,5 − 0,3 · 0,866) ≈ **2,35 m/s²**", en: "a = g(sin α − μ cos α) = 9.8 × (0.5 − 0.3 × 0.866) ≈ **2.35 m/s²**" },
              { vi: "s = ½·a·t² = ½ · 2,35 · 2² = **4,7 m**", en: "s = ½·a·t² = ½ × 2.35 × 2² = **4.7 m**" }
            ] } ]
        ] },
        { hoi: {
          cau: { vi: "Ở Bài 2, nếu thay quyển sách bằng quyển sách nặng gấp đôi (cùng μ) thì gia tốc", en: "In Problem 2, if the book is twice as heavy (same μ), the acceleration" },
          chon: [{ vi: "không đổi", en: "stays the same" }, { vi: "tăng gấp đôi", en: "doubles" }, { vi: "giảm một nửa", en: "halves" }],
          dung: 0,
          giai: { vi: "a = g(sin α − μ cos α) không phụ thuộc khối lượng.", en: "a = g(sin α − μ cos α) does not depend on the mass." }
        } }
      ],
      giang: [
        ["Problem one is like the crate example. Only the numbers change.", "Bài một giống ví dụ thùng hàng. Chỉ thay số."],
        ["Problem two is like the sloping board. Use the same formula for a.", "Bài hai giống ví dụ tấm gỗ nghiêng. Dùng cùng công thức tính a."],
        ["Then use s equals half a t squared.", "Sau đó dùng s bằng một phần hai a t bình phương."]
      ],
      hoiGV: [["Why can we use s = ½at² in Problem 2?", "Vì sao ở Bài 2 dùng được s = ½at²?", "The book starts from rest (v₀ = 0) and a is constant (thả không vận tốc đầu, a không đổi)."]],
      lenh: [["Group 1 and Group 2, please present.", "Mời nhóm 1 và nhóm 2 trình bày."]],
      tu: [["distance", "/ˈdɪstəns/", "quãng đường"], ["twice as heavy", "/twaɪs əz ˈhevi/", "nặng gấp đôi"]],
      meo: "Theo PowerPoint của thầy, slide Bài 1 (55 kg, 220 N, μ = 0,35) và Bài 2 (sách, 30°, μ = 0,3). Đã tính lại: a₁ = 31,35 / 55 = 0,57 m/s²; a₂ = 2,3539 m/s² ≈ 2,35 m/s²; s = 4,7 m."
    },

    /* ===== 11. Bài 3: kéo chếch ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Vận dụng", en: "Period 2 · Practice" },
      tieu: { vi: "Bài 3: Kéo thùng sách bằng dây chếch lên", en: "Problem 3: Pulling a box of books with a rope at an angle" },
      khoi: [
        { p: { vi: "Học sinh dùng dây kéo thùng sách 10 kg trên sàn ngang. Dây chếch lên 30° so với phương ngang, μ = 0,2, g = 9,8 m/s². Tìm lực kéo để thùng chuyển động thẳng đều.", en: "A student pulls a 10 kg box of books across the floor. The rope is at 30° above the horizontal, μ = 0.2, g = 9.8 m/s². Find the pulling force for constant velocity." } },
        { cot: [
          [ { hinh: "vl10-bai20/keo-chech.svg", w: 800, h: 420, alt: "Thùng trên sàn ngang, lực kéo F chếch lên góc α, phân tích thành F cos α và F sin α; trọng lực P, phản lực N, lực ma sát Fms",
              chu: { vi: "Phân tích F⃗ thành F cos α (dọc Ox) và F sin α (dọc Oy).", en: "Resolve F⃗ into F cos α (along Ox) and F sin α (along Oy)." } } ],
          [ { ds: [
            { vi: "Ox: F cos α − F_ms = 0 (a = 0) (1)", en: "Ox: F cos α − F_ms = 0 (a = 0) (1)" },
            { vi: "Oy: N + F sin α − P = 0 (2) → N = P − F sin α", en: "Oy: N + F sin α − P = 0 (2) → N = P − F sin α" },
            { vi: "F_ms = μN = μ(P − F sin α)", en: "F_ms = μN = μ(P − F sin α)" },
            { vi: "→ **F = μmg / (cos α + μ sin α)**", en: "→ **F = μmg / (cos α + μ sin α)**" },
            { vi: "F = 0,2 · 10 · 9,8 / (0,866 + 0,2 · 0,5) = 19,6 / 0,966 ≈ **20,3 N**", en: "F = 0.2 × 10 × 9.8 / (0.866 + 0.2 × 0.5) = 19.6 / 0.966 ≈ **20.3 N**" }
          ] } ]
        ] }
      ],
      giang: [
        ["When we pull upwards at an angle, the normal force gets smaller.", "Khi kéo chếch lên, phản lực nhỏ đi."],
        ["So the friction force also gets smaller.", "Vì vậy lực ma sát cũng nhỏ đi."],
        ["Constant velocity means the forces balance on both axes.", "Chuyển động thẳng đều nghĩa là các lực cân bằng trên cả hai trục."]
      ],
      hoiGV: [
        ["Is N equal to mg here? Why not?", "Ở đây N có bằng mg không? Vì sao?", "No. F sin α lifts the box a little, so N = mg − F sin α."],
        ["If we pull horizontally, what force do we need?", "Nếu kéo theo phương ngang thì cần lực bao nhiêu?", "F = μmg = 19.6 N – a little less than 20.3 N here."]
      ],
      lenh: [["Group 3, please present.", "Mời nhóm 3 trình bày."]],
      tu: [["at an angle", "/ət ən ˈæŋɡl/", "chếch một góc"], ["horizontal", "/ˌhɒrɪˈzɒntl/", "nằm ngang"], ["balance", "/ˈbæləns/", "cân bằng"]],
      meo: "Theo PowerPoint của thầy, slide Bài 3 (10 kg, 30°, μ = 0,2). Công thức F bị mất khi đọc, đã dựng lại: F = μmg / (cos α + μ sin α) = 19,6 / 0,96603 = 20,29 N ≈ 20,3 N. Câu hỏi so sánh: kéo ngang cần 19,6 N, kéo chếch 30° cần 20,3 N (vì cos 30° làm giảm thành phần kéo nhiều hơn phần ma sát giảm) – có thể cho học sinh thử với α khác ở hoạt động bảng tính."
    },

    /* ===== 12. Bài 4: hệ hai vật ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · Hệ vật", en: "Period 2 · Connected objects" },
      tieu: { vi: "Bài 4: Hai vật nối với nhau bằng dây", en: "Problem 4: Two blocks joined by a string" },
      khoi: [
        { p: { vi: "Hai vật m₁ = 5 kg và m₂ = 10 kg nối bằng sợi dây không dãn, đặt trên sàn ngang. Kéo vật m₁ bằng lực nằm ngang F = 45 N. Hệ số ma sát giữa mỗi vật và sàn μ = 0,2, g = 9,8 m/s². Tính gia tốc mỗi vật và lực căng dây.", en: "Two blocks m₁ = 5 kg and m₂ = 10 kg are joined by a light inextensible string on a horizontal floor. Block m₁ is pulled with a horizontal force F = 45 N. μ = 0.2 for each block, g = 9.8 m/s². Find the acceleration and the tension in the string." } },
        { hinh: "vl10-bai20/hai-vat.svg", w: 800, h: 380, alt: "Hai vật m2 và m1 nối bằng dây trên sàn ngang; lực kéo F tác dụng vào m1; lực căng T1, T2; lực ma sát Fms1, Fms2",
          chu: { vi: "Dây không dãn: T₁ = T₂ = T; a₁ = a₂ = a.", en: "Inextensible string: T₁ = T₂ = T; a₁ = a₂ = a." } },
        { cot: [
          [ { ds: [
            { vi: "Vật 1 (Ox): F − T − μm₁g = m₁a (1)", en: "Block 1 (Ox): F − T − μm₁g = m₁a (1)" },
            { vi: "Vật 2 (Ox): T − μm₂g = m₂a (2)", en: "Block 2 (Ox): T − μm₂g = m₂a (2)" },
            { vi: "(1) + (2): **a = [F − μg(m₁ + m₂)] / (m₁ + m₂)**", en: "(1) + (2): **a = [F − μg(m₁ + m₂)] / (m₁ + m₂)**" }
          ] } ],
          [ { ds: [
            { vi: "a = (45 − 0,2 · 9,8 · 15) / 15 = 15,6 / 15 = **1,04 m/s²**", en: "a = (45 − 0.2 × 9.8 × 15) / 15 = 15.6 / 15 = **1.04 m/s²**" },
            { vi: "T = F − μm₁g − m₁a = 45 − 9,8 − 5,2 = **30 N**", en: "T = F − μm₁g − m₁a = 45 − 9.8 − 5.2 = **30 N**" },
            { vi: "Kiểm tra bằng (2): T = 10 · 1,04 + 0,2 · 10 · 9,8 = 10,4 + 19,6 = 30 N ✓", en: "Check with (2): T = 10 × 1.04 + 0.2 × 10 × 9.8 = 10.4 + 19.6 = 30 N ✓" }
          ] } ]
        ] }
      ],
      giang: [
        ["We write Newton's second law for each block separately.", "Ta viết định luật II Newton cho từng vật riêng."],
        ["The string is light and does not stretch, so both blocks have the same acceleration and the same tension.", "Dây nhẹ, không dãn nên hai vật có cùng gia tốc và lực căng như nhau."],
        ["Add the two equations. The tension cancels out.", "Cộng hai phương trình. Lực căng bị triệt tiêu."]
      ],
      hoiGV: [
        ["The floor exerts friction on m₂. What is the reaction force?", "Sàn tác dụng lực ma sát lên m₂. Phản lực của nó là lực nào?", "The friction force of m₂ on the floor: equal in size, opposite in direction, acting on the floor (Newton's third law)."],
        ["Why does the tension cancel when we add the equations?", "Vì sao lực căng triệt tiêu khi cộng hai phương trình?", "It is +T in one equation and −T in the other (một phương trình có +T, phương trình kia có −T)."]
      ],
      lenh: [["Group 4, please present.", "Mời nhóm 4 trình bày."], ["Check the answer with the second equation.", "Kiểm tra đáp số bằng phương trình thứ hai."]],
      tu: [["inextensible string", "/ˌɪnɪkˈstensəbl strɪŋ/", "dây không dãn"], ["system of objects", "/ˈsɪstəm əv ˈɒbdʒɪkts/", "hệ vật"], ["cancel out", "/ˈkænsl aʊt/", "triệt tiêu"]],
      meo: "Theo PowerPoint của thầy, slide Bài 4 (m₁ = 5 kg, m₂ = 10 kg, F = 45 N kéo vật m₁, μ = 0,2). Đã tính lại: a = 15,6 / 15 = 1,04 m/s²; T = 30 N (kiểm tra bằng phương trình của m₂). PowerPoint có lỗi gõ “Vật m1 chịu tác dụng của 4 lực” cho vật m₂ – ở đây đã sửa. Liên hệ định luật III: các cặp lực tương tác trong hệ (Phụ lục I, năng lực)."
    },

    /* ===== 13. Hộp quà (thêm) ===== */
    {
      them: true, phut: 6,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Vật 4 kg được kéo bằng lực ngang 12 N trên sàn, μ = 0,1, g = 10 m/s². Gia tốc của vật là", en: "A 4 kg object is pulled by a 12 N horizontal force, μ = 0.1, g = 10 m/s². Its acceleration is" },
              chon: ["3 m/s²", "2 m/s²", "1 m/s²", "0,2 m/s² / 0.2 m/s²"], dung: 1,
              dap: { vi: "F_ms = 0,1 · 40 = 4 N; a = (12 − 4) / 4 = 2 m/s².", en: "F_ms = 0.1 × 40 = 4 N; a = (12 − 4) / 4 = 2 m/s²." } },
            { cau: { vi: "Vật trượt không ma sát trên mặt nghiêng 30°, g = 9,8 m/s². Gia tốc là", en: "An object slides without friction on a 30° slope, g = 9.8 m/s². Its acceleration is" },
              chon: ["9,8 m/s² / 9.8 m/s²", "8,5 m/s² / 8.5 m/s²", "4,9 m/s² / 4.9 m/s²", "0"], dung: 2,
              dap: { vi: "a = g sin 30° = 9,8 · 0,5 = 4,9 m/s².", en: "a = g sin 30° = 9.8 × 0.5 = 4.9 m/s²." } },
            { cau: { vi: "Thùng 20 kg trượt đều trên sàn ngang dưới lực kéo ngang, μ = 0,25, g = 9,8 m/s². Lực kéo bằng bao nhiêu?", en: "A 20 kg box slides at a constant velocity under a horizontal pull, μ = 0.25, g = 9.8 m/s². What is the pulling force?" },
              dap: { vi: "a = 0 → F = μmg = 0,25 · 20 · 9,8 = 49 N.", en: "a = 0 → F = μmg = 0.25 × 20 × 9.8 = 49 N." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Xe 2 tấn đang chạy 15 m/s thì hãm phanh, đi thêm 30 m thì dừng. Bỏ qua lực cản khác. Lực hãm là", en: "A 2-tonne car moving at 15 m/s brakes and stops after 30 m. Ignore other resistance. The braking force is" },
              chon: ["7 500 N", "1 000 N", "3 750 N", "15 000 N"], dung: 0,
              dap: { vi: "a = (0 − 15²) / (2 · 30) = −3,75 m/s²; F = 2 000 · 3,75 = 7 500 N.", en: "a = (0 − 15²) / (2 × 30) = −3.75 m/s²; F = 2 000 × 3.75 = 7 500 N." } },
            { cau: { vi: "Kể ba bước chính giải bài toán động lực học (bằng tiếng Anh).", en: "Say the three main steps for solving a dynamics problem." },
              dap: { vi: "Choose the object and draw the forces → choose axes and write Newton's second law on each axis → solve the equations.", en: "Choose the object and draw the forces → choose axes and write Newton's second law on each axis → solve the equations." } }
          ]
        } }
      ],
      giang: [
        ["Time for the mystery boxes. Each team chooses a box.", "Đến trò hộp quà bí mật. Mỗi đội chọn một hộp."],
        ["Remember: draw the forces before you calculate.", "Nhớ: vẽ lực trước khi tính."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have thirty seconds for each box.", "Mỗi hộp các em có ba mươi giây."]],
      tu: [["braking force", "/ˈbreɪkɪŋ fɔːs/", "lực hãm"], ["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"]],
      meo: "Phần thêm (dùng khi còn giờ hoặc ôn đầu tiết sau). Các câu lấy từ câu hỏi tự kiểm tra của trang bài học, đã tính lại: 2 m/s²; 4,9 m/s²; 49 N; 7 500 N."
    },

    /* ===== 14. Hệ vật qua ròng rọc ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Hệ vật", en: "Period 2 · Connected objects" },
      tieu: { vi: "Ví dụ bổ sung: Hệ vật liên kết qua ròng rọc", en: "Extra example: Objects joined over a pulley" },
      khoi: [
        { p: { vi: "Vật m₁ = 4 kg nằm trên bàn ngang (μ = 0,1), nối bằng dây không dãn vắt qua ròng rọc ở mép bàn với vật m₂ = 1 kg treo thẳng đứng. Bỏ qua khối lượng dây, ròng rọc và ma sát ở ròng rọc; g = 9,8 m/s². Tính gia tốc và lực căng dây.", en: "Block m₁ = 4 kg is on a horizontal table (μ = 0.1). A light string over a pulley at the edge joins it to a hanging block m₂ = 1 kg. Ignore the mass of the string and pulley and friction in the pulley; g = 9.8 m/s². Find the acceleration and the tension." } },
        { cot: [
          [ { hinh: "vl10-bai20/rong-roc.svg", w: 800, h: 460, alt: "Vật m1 trên bàn nối qua ròng rọc ở mép bàn với vật m2 treo; lực căng T, lực ma sát Fms, trọng lực P2",
              chu: { vi: "m₁ chuyển động ngang, m₂ chuyển động thẳng đứng xuống; cùng độ lớn gia tốc a.", en: "m₁ moves sideways, m₂ moves down; both have the same size of acceleration a." } } ],
          [ { ds: [
            { vi: "Vật 1: T − μm₁g = m₁a (1)", en: "Block 1: T − μm₁g = m₁a (1)" },
            { vi: "Vật 2 (chiều dương hướng xuống): m₂g − T = m₂a (2)", en: "Block 2 (positive downwards): m₂g − T = m₂a (2)" },
            { vi: "(1) + (2): a = (m₂ − μm₁)g / (m₁ + m₂) = (1 − 0,4) · 9,8 / 5 ≈ **1,18 m/s²**", en: "(1) + (2): a = (m₂ − μm₁)g / (m₁ + m₂) = (1 − 0.4) × 9.8 / 5 ≈ **1.18 m/s²**" },
            { vi: "T = m₂(g − a) = 1 · (9,8 − 1,176) ≈ **8,62 N**", en: "T = m₂(g − a) = 1 × (9.8 − 1.176) ≈ **8.62 N**" }
          ] },
            { hoi: {
              cau: { vi: "Lực căng dây T so với trọng lượng P₂ của vật treo:", en: "Compare the tension T with the weight P₂ of the hanging block:" },
              chon: [{ vi: "T < P₂", en: "T < P₂" }, { vi: "T = P₂", en: "T = P₂" }, { vi: "T > P₂", en: "T > P₂" }],
              dung: 0,
              giai: { vi: "m₂ đi xuống nhanh dần: P₂ − T = m₂a > 0 nên T < P₂ (8,62 N < 9,8 N).", en: "m₂ speeds up downwards: P₂ − T = m₂a > 0, so T < P₂ (8.62 N < 9.8 N)." }
            } } ]
        ] }
      ],
      giang: [
        ["The pulley only changes the direction of the string.", "Ròng rọc chỉ đổi hướng của dây."],
        ["For each block, we choose the positive direction along its motion.", "Với mỗi vật, ta chọn chiều dương theo chiều chuyển động của vật đó."],
        ["Again, the tension cancels when we add the equations.", "Một lần nữa, lực căng triệt tiêu khi cộng các phương trình."]
      ],
      hoiGV: [["What is the smallest mass m₂ that makes the system start to move?", "Khối lượng m₂ nhỏ nhất bao nhiêu thì hệ bắt đầu chuyển động?", "m₂g > μm₁g → m₂ > μm₁ = 0.4 kg (coi ma sát nghỉ cực đại ≈ ma sát trượt)."]],
      lenh: [["Draw the forces on each block separately.", "Vẽ lực cho từng vật riêng."]],
      tu: [["pulley", "/ˈpʊli/", "ròng rọc"], ["hanging block", "/ˈhæŋɪŋ blɒk/", "vật treo"], ["light string", "/laɪt strɪŋ/", "dây nhẹ (khối lượng không đáng kể)"]],
      meo: "Ví dụ bổ sung theo Phụ lục I (“giải được bài tập… hệ vật liên kết qua ròng rọc”); PowerPoint không có, số liệu tự đặt. Đã tính lại: a = 5,88 / 5 = 1,176 m/s²; T = 8,624 N; kiểm tra (1): 8,624 − 3,92 = 4,704 = 4 · 1,176 ✓. Nếu thiếu giờ, giao về nhà."
    },

    /* ===== 15. Thí nghiệm: mô phỏng và video thật ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment corner" },
      tieu: { vi: "Kiểm chứng lời giải: mô phỏng PhET và thí nghiệm đo hệ số ma sát", en: "Check our answers: a PhET simulation and a friction experiment" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Lực và chuyển động: Cơ bản (PhET – màn hình Acceleration)", en: "Forces and Motion: Basics (PhET – Acceleration screen)" },
              url: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html?locale=en",
              nguon: "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
              kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “Forces and Motion: Basics”",
              ds: [
                { vi: "Chọn màn hình Acceleration; bật Forces, Values, Mass, Acceleration. Đặt thùng 50 kg, ma sát None.", en: "Choose the Acceleration screen; tick Forces, Values, Mass and Acceleration. Use the 50 kg crate with no friction." },
                { vi: "Dự đoán: lực đẩy 100 N thì a = F/m = 100/50 = 2 m/s². Đặt lực và kiểm tra số chỉ gia tốc.", en: "Predict: with a 100 N push, a = F/m = 100/50 = 2 m/s². Set the force and check the acceleration reading." },
                { vi: "Tăng ma sát: đọc lực ma sát F_ms trên màn hình, tính a = (F − F_ms)/m rồi so với số chỉ của mô phỏng.", en: "Add friction: read the friction force F_ms on the screen, work out a = (F − F_ms)/m and compare with the simulation." },
                { vi: "Kết luận: mô phỏng xác nhận cách giải ở Ox: F − F_ms = m·a.", en: "Conclusion: the simulation confirms our equation on Ox: F − F_ms = m·a." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Ba cách đo hệ số ma sát (thí nghiệm thật, kênh Dot Physics)", en: "Three physics methods to measure the coefficient of friction (Dot Physics)" },
              yt: "rKUv8me-pKo",
              nguon: "YouTube – kênh Dot Physics (Rhett Allain), miễn phí",
              kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Three Physics Methods to Measure the Coefficient of Friction”, tác giả Dot Physics",
              ghi: { vi: "Video tiếng Anh; thầy/cô xem trước, chọn đoạn đo bằng mặt phẳng nghiêng.", en: "The video is in English; preview it and choose the inclined-plane part." },
              ds: [
                { vi: "Quan sát cách đo: kéo vật trên mặt ngang bằng lực kế và đặt vật trên mặt nghiêng.", en: "Watch how friction is measured: pulling a block on a flat surface with a force meter, and putting it on a slope." },
                { vi: "Liên hệ: trượt đều trên mặt ngang thì F = F_ms = μmg; trên mặt nghiêng, vật trượt đều khi tan α = μ.", en: "Link it to our lesson: at constant velocity on a flat surface, F = F_ms = μmg; on a slope, the block slides at constant velocity when tan α = μ." },
                { vi: "Câu hỏi: kết quả đo thật có đúng bằng số trong sách không? Vì sao có sai số?", en: "Question: are real measurements exactly the textbook values? Why are there errors?" }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's check our answers with a simulation and a real experiment.", "Cùng kiểm chứng đáp số bằng một mô phỏng và một thí nghiệm thật."],
        ["First, predict the acceleration. Then set the force and read the screen.", "Trước hết, dự đoán gia tốc. Sau đó đặt lực và đọc màn hình."],
        ["In the video, a physicist measures the coefficient of friction in three ways.", "Trong video, một nhà vật lí đo hệ số ma sát bằng ba cách."],
        ["Real data always has some error. That is normal in science.", "Số liệu thật luôn có sai số. Điều đó bình thường trong khoa học."]
      ],
      hoiGV: [
        ["With no friction, a 100 N push on a 50 kg crate gives what acceleration?", "Không ma sát, đẩy thùng 50 kg bằng lực 100 N thì gia tốc bằng bao nhiêu?", "2 m/s² (a = F/m = 100/50)."],
        ["A block slides down a slope at constant velocity. What can you say about μ?", "Vật trượt đều xuống mặt nghiêng. Em rút ra gì về μ?", "a = 0 → sin α = μ cos α → μ = tan α (μ bằng tan góc nghiêng)."],
        ["Why do the simulation and the real experiment not give exactly the same numbers?", "Vì sao mô phỏng và thí nghiệm thật không cho số liệu giống hệt nhau?", "Real surfaces are not uniform and measurements have errors (bề mặt thật không đều, phép đo có sai số)."]
      ],
      lenh: [
        ["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."],
        ["Read the value on the screen aloud.", "Đọc to giá trị trên màn hình."]
      ],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["force meter", "/ˈfɔːs miːtə(r)/", "lực kế"], ["measurement error", "/ˈmeʒəmənt ˈerə(r)/", "sai số phép đo"], ["prediction", "/prɪˈdɪkʃn/", "dự đoán"]],
      meo: "Slide thêm (rà soát 13/12/2026) theo năng lực số 5.2.NC1b (dùng phần mềm mô phỏng kiểm chứng kết quả bài tập) và phẩm chất trung thực (đối chiếu kết quả với thực nghiệm) của Phụ lục I. PhET “Forces and Motion: Basics” không cho đặt μ bằng số nên chỉ kiểm chứng a = (F − F_ms)/m bằng giá trị lực ma sát hiển thị. Muốn kiểm chứng mặt phẳng nghiêng (Ví dụ 2, Bài 2): có thể mở thêm oPhysics “Static and Kinetic Friction on an Inclined Plane” (ophysics.com/f2.html, đã kiểm tra tiêu đề 13/12/2026, chỉ mở tab mới). Hệ thức μ = tan α khi vật trượt đều: đã kiểm tra từ a = g(sin α − μ cos α) = 0. Cần mạng; không có mạng thì bỏ qua slide này.",
      them: true
    },

    /* ===== 16. Năng lực số: bảng tính, sơ đồ lực, mô phỏng ===== */
    {
      phut: 6,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Hoạt động: Bảng tính dự đoán gia tốc trên mặt phẳng nghiêng", en: "Activity: A spreadsheet that predicts acceleration on a slope" },
      khoi: [
        { cot: [
          [ { ds: [
            { vi: "Mở bảng tính. Cột A: góc α (°); cột B: μ; ô E1: g = 9,8. **[1.3.NC1a]**", en: "Open a spreadsheet. Column A: angle α (°); column B: μ; cell E1: g = 9.8. **[1.3.NC1a]**" },
            { vi: "Cột C – gia tốc: `=$E$1*(SIN(RADIANS(A2))-B2*COS(RADIANS(A2)))` rồi kéo xuống.", en: "Column C – acceleration: `=$E$1*(SIN(RADIANS(A2))-B2*COS(RADIANS(A2)))`, then fill down." },
            { vi: "Kiểm tra với Ví dụ 2 (30°, μ = 0,2 → 3,20 m/s²) và Bài 2 (30°, μ = 0,3 → 2,35 m/s²).", en: "Check with Example 2 (30°, μ = 0.2 → 3.20 m/s²) and Problem 2 (30°, μ = 0.3 → 2.35 m/s²)." },
            { vi: "Vẽ sơ đồ lực của Bài 3 bằng phần mềm trình chiếu (hình khối, mũi tên, nhãn F⃗, P⃗, N⃗, F⃗_ms). **[3.1.NC1a]**", en: "Draw the forces for Problem 3 with presentation software (shapes, arrows, labels F⃗, P⃗, N⃗, F⃗_ms). **[3.1.NC1a]**" },
            { vi: "Kiểm chứng bằng phần mềm mô phỏng lực và chuyển động (PhET “Forces and Motion: Basics”, slide 15): đặt lực, khối lượng, đọc lực ma sát, so sánh gia tốc với công thức. **[5.2.NC1b]**", en: "Check with a forces-and-motion simulation (PhET “Forces and Motion: Basics”, slide 15): set the force and mass, read the friction force and compare the acceleration with the formula. **[5.2.NC1b]**" }
          ], so: true } ],
          [ { bang: {
              dau: [{ vi: "α (°)", en: "α (°)" }, { vi: "μ", en: "μ" }, { vi: "a (m/s²)", en: "a (m/s²)" }],
              hang: [
                [{ vi: "10", en: "10" }, { vi: "0,2", en: "0.2" }, { vi: "−0,23 → không trượt", en: "−0.23 → no sliding" }],
                [{ vi: "20", en: "20" }, { vi: "0,2", en: "0.2" }, { vi: "1,51", en: "1.51" }],
                [{ vi: "30", en: "30" }, { vi: "0,2", en: "0.2" }, { vi: "3,20", en: "3.20" }],
                [{ vi: "40", en: "40" }, { vi: "0,2", en: "0.2" }, { vi: "4,80", en: "4.80" }],
                [{ vi: "30", en: "30" }, { vi: "0,3", en: "0.3" }, { vi: "2,35", en: "2.35" }]
              ]
            } },
            { p: { vi: "Kết quả âm (α = 10°) không có nghĩa là vật trượt lên: vật thả không vận tốc đầu sẽ **đứng yên** (ma sát nghỉ giữ vật).", en: "A negative result (α = 10°) does not mean the object slides up: an object released from rest **stays at rest** (static friction holds it)." } } ]
        ] }
      ],
      giang: [
        ["Let's turn our formula into a small spreadsheet model.", "Cùng biến công thức thành một mô hình bảng tính nhỏ."],
        ["Change the angle or the coefficient of friction and watch the acceleration.", "Thay đổi góc hoặc hệ số ma sát và quan sát gia tốc."],
        ["Spreadsheets use radians, so we need the RADIANS function.", "Bảng tính dùng radian nên cần hàm RADIANS."]
      ],
      hoiGV: [
        ["What happens to the acceleration when the angle increases?", "Gia tốc thay đổi thế nào khi góc tăng?", "It increases (tăng)."],
        ["Why is a negative answer not real here?", "Vì sao đáp số âm ở đây không có thật?", "Friction cannot push the object up the slope; it just stays at rest (ma sát không đẩy vật lên dốc)."]
      ],
      lenh: [["Work in groups of four. Save your file with your group's name.", "Nhóm bốn bạn. Lưu tệp bằng tên nhóm."]],
      tu: [["cell", "/sel/", "ô (bảng tính)"], ["fill down", "/fɪl daʊn/", "kéo công thức xuống"], ["static friction", "/ˈstætɪk ˈfrɪkʃn/", "ma sát nghỉ"]],
      meo: "Hoạt động theo năng lực số của Phụ lục I/III (1.3.NC1a, 3.1.NC1a, 5.2.NC1b). Số liệu bảng đã tính lại (g = 9,8): 10° → −0,228; 20° → 1,510; 30° → 3,203; 40° → 4,798; 30°, μ = 0,3 → 2,354. Máy cài tiếng Việt dùng dấu ; trong công thức. Không có máy tính/mạng: học sinh tính 2–3 dòng bằng máy tính cầm tay, vẽ sơ đồ lực trên giấy; mô phỏng PhET đã kiểm tra liên kết ngày 13/12/2026 (slide 15). Nếu thiếu giờ: giao nhóm làm ở nhà, nộp tệp bảng tính và ảnh sơ đồ lực."
    },

    /* ===== 17. AI: mô hình dự báo ===== */
    {
      phut: 5,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "Bài toán động lực học – một mô hình dự báo", en: "A dynamics problem as a prediction model" },
      khoi: [
        { hinh: "vl10-bai20/du-bao-ai.svg", w: 800, h: 330, alt: "Sơ đồ: dữ liệu đầu vào m, F, μ, α, g → thuật toán định luật II Newton → kết quả a, v, s, t; vòng phản hồi đánh giá, điều chỉnh tham số",
          chu: { vi: "Dữ liệu → thuật toán → kết quả → đánh giá, điều chỉnh. **[NLc, NLd]**", en: "Data → algorithm → result → evaluate and adjust. **[NLc, NLd]**" } },
        { cot: [
          [ { p: { vi: "Hỏi một ứng dụng giải toán AI: “Hộp trượt trên mặt nghiêng 30°, μ = 0,2, g = 9,8 m/s². Tính gia tốc.” Câu trả lời mẫu (giáo viên soạn để minh hoạ):", en: "Ask an AI maths solver: “A box slides down a 30° slope, μ = 0.2, g = 9.8 m/s². Find the acceleration.” A sample answer (written by the teacher for practice):" } },
            { p: { vi: "“a = g(cos α − μ sin α) = 9,8 · (0,866 − 0,1) ≈ 7,51 m/s². Hộp càng nặng thì trượt càng nhanh.”", en: "“a = g(cos α − μ sin α) = 9.8 × (0.866 − 0.1) ≈ 7.51 m/s². A heavier box slides faster.”" } } ],
          [ { ds: [
            { vi: "Lỗi 1: đổi chỗ sin và cos. Đúng: a = g(sin α − μ cos α) ≈ **3,20 m/s²**.", en: "Error 1: sine and cosine are swapped. Correct: a = g(sin α − μ cos α) ≈ **3.20 m/s²**." },
            { vi: "Lỗi 2: a không phụ thuộc khối lượng.", en: "Error 2: a does not depend on the mass." },
            { vi: "Kiểm tra nhanh: không ma sát thì a ≤ g sin α = 4,9 m/s²; 7,51 > 4,9 → chắc chắn sai.", en: "Quick check: without friction a ≤ g sin α = 4.9 m/s²; 7.51 > 4.9 → it must be wrong." }
          ] } ]
        ] }
      ],
      giang: [
        ["A prediction model has inputs, an algorithm and outputs.", "Một mô hình dự báo có đầu vào, thuật toán và đầu ra."],
        ["Here the algorithm is Newton's second law.", "Ở đây thuật toán chính là định luật II Newton."],
        ["An AI solver can be fast, but we must check its answer with physics.", "Ứng dụng giải toán AI có thể nhanh, nhưng ta phải kiểm tra bằng vật lí."]
      ],
      hoiGV: [
        ["Which parameters can we change to make the box slide faster?", "Có thể điều chỉnh tham số nào để hộp trượt nhanh hơn?", "Increase α or decrease μ (tăng góc nghiêng hoặc giảm hệ số ma sát)."],
        ["How did we know 7.51 m/s² was wrong without solving again?", "Làm sao biết 7,51 m/s² sai mà không cần giải lại?", "It is larger than g sin α, the value with no friction (lớn hơn cả khi không có ma sát)."]
      ],
      lenh: [["Find the mistakes in the AI answer.", "Tìm lỗi sai trong câu trả lời của AI."]],
      tu: [["input", "/ˈɪnpʊt/", "đầu vào"], ["output", "/ˈaʊtpʊt/", "đầu ra"], ["AI solver", "/ˌeɪ ˈaɪ ˈsɒlvə(r)/", "ứng dụng giải toán AI"]],
      meo: "Theo mục tiêu tích hợp AI (nhận thức logic vận hành của mô hình dự báo nhiều tham số) và khung 3439 NLc (dữ liệu F, m – thuật toán định luật Newton – đánh giá kết quả a; đánh giá phần mềm giải toán AI), NLd (điều chỉnh μ, α). Câu trả lời “AI” là mẫu do giáo viên soạn có cài 2 lỗi; đã tính lại: g(cos 30° − 0,2 sin 30°) = 7,507 m/s² (sai), đúng 3,203 m/s². Có mạng: cho học sinh hỏi một ứng dụng AI thật rồi đối chiếu với bảng tính slide 16."
    },

    /* ===== 18. Vận dụng: thang máy (thêm) ===== */
    {
      them: true, phut: 4,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "Vận dụng: Đứng trên cân trong thang máy", en: "Real life: Standing on scales in a lift" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b20-thang-may.svg", w: 520, h: 510, alt: "Người 60 kg đứng trên cân trong thang máy đi lên nhanh dần đều với gia tốc 2 m/s²; cân chỉ 720 N",
              chu: { vi: "Thang máy đi lên nhanh dần đều, a = 2 m/s² (g = 10 m/s²).", en: "The lift speeds up going up, a = 2 m/s² (g = 10 m/s²)." } } ],
          [ { ds: [
            { vi: "Chọn Oy hướng lên: N − mg = ma → **N = m(g + a)**", en: "Take Oy upwards: N − mg = ma → **N = m(g + a)**" },
            { vi: "Đi lên nhanh dần (a = +2 m/s²): N = 60 · 12 = 720 N", en: "Going up and speeding up (a = +2 m/s²): N = 60 × 12 = 720 N" },
            { vi: "Đi thẳng đều (a = 0): N = 600 N", en: "Constant velocity (a = 0): N = 600 N" },
            { vi: "Đi lên chậm dần (a = −2 m/s²): N = 60 · 8 = 480 N", en: "Going up and slowing down (a = −2 m/s²): N = 60 × 8 = 480 N" }
          ] },
            { hoi: {
              cau: { vi: "Theo định luật III Newton, số chỉ của cân bằng", en: "By Newton's third law, the scale reading equals" },
              chon: [{ vi: "độ lớn lực người ép lên cân, bằng N", en: "the force of the person on the scale, equal to N" }, { vi: "luôn bằng mg", en: "always mg" }],
              dung: 0,
              giai: { vi: "Người ép lên cân một lực bằng N (cặp lực – phản lực), nên cân chỉ N = m(g + a).", en: "The person pushes on the scale with a force equal to N (action–reaction pair), so it reads N = m(g + a)." }
            } } ]
        ] }
      ],
      giang: [
        ["In a lift, the reading on the scales can change.", "Trong thang máy, số chỉ của cân có thể thay đổi."],
        ["When the lift speeds up going up, you feel heavier.", "Khi thang máy đi lên nhanh dần, em cảm thấy nặng hơn."],
        ["Your mass does not change. Only the normal force changes.", "Khối lượng của em không đổi. Chỉ phản lực thay đổi."]
      ],
      lenh: [["Work out the reading when the lift goes up and slows down.", "Tính số chỉ của cân khi thang máy đi lên chậm dần."]],
      hoiGV: [["When do you feel lighter in a lift?", "Khi nào em thấy mình nhẹ đi trong thang máy?", "When the acceleration points down: going down and speeding up, or going up and slowing down."]],
      tu: [["lift (elevator)", "/lɪft/", "thang máy"], ["apparent weight", "/əˈpærənt weɪt/", "trọng lượng biểu kiến"], ["scales", "/skeɪlz/", "cái cân"]],
      meo: "Phần thêm, lấy ví dụ thang máy của trang bài học (g = 10 m/s², đã tính lại 720 N, 600 N, 480 N); PowerPoint không có. Dùng để vận dụng định luật III Newton (Phụ lục I) hoặc giao về nhà."
    },

    /* ===== 19. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["dynamics", "động lực học"],
            ["normal force", "phản lực"],
            ["sliding friction", "ma sát trượt"],
            ["coefficient of friction", "hệ số ma sát"],
            ["inclined plane", "mặt phẳng nghiêng"],
            ["tension", "lực căng"],
            ["pulley", "ròng rọc"],
            ["component", "thành phần (hình chiếu)"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What are the forces on a box sliding on a floor?", "Thùng trượt trên sàn chịu những lực nào?", "Weight, normal force, friction (and the push or pull)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: đúng hay sai ---- */
    {
      them: true, phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Khi giải bài toán động lực học, ta vẽ cả lực mà vật tác dụng lên vật khác.", en: "In a dynamics problem, we also draw the forces that the object exerts on other objects.", dung: false,
              giai: { vi: "Sai. Chỉ vẽ các lực tác dụng LÊN vật khảo sát.", en: "False. Only draw the forces acting ON the object." } },
            { vi: "Vật trên mặt ngang chịu lực kéo ngang thì N = mg.", en: "For an object on a horizontal surface with a horizontal pull, N = mg.", dung: true,
              giai: { vi: "Đúng: chiếu lên Oy, N − P = 0.", en: "True: on Oy, N − P = 0." } },
            { vi: "Kéo vật bằng lực chếch lên thì phản lực của sàn lớn hơn mg.", en: "If we pull an object upwards at an angle, the normal force is larger than mg.", dung: false,
              giai: { vi: "Sai. N = mg − F sin α < mg.", en: "False. N = mg − F sin α < mg." } },
            { vi: "Gia tốc vật trượt trên mặt nghiêng có ma sát là a = g(sin α − μ cos α).", en: "The acceleration down a rough slope is a = g(sin α − μ cos α).", dung: true,
              giai: { vi: "Đúng (Ox hướng xuống dốc).", en: "True (Ox points down the slope)." } },
            { vi: "Vật chuyển động thẳng đều thì hợp lực tác dụng lên vật bằng 0.", en: "If an object moves at a constant velocity, the net force on it is zero.", dung: true,
              giai: { vi: "Đúng: a = 0 nên F⃗_hl = 0.", en: "True: a = 0, so the net force is zero." } },
            { vi: "Trong hệ hai vật nối bằng dây không dãn, hai vật có gia tốc khác nhau.", en: "Two objects joined by an inextensible string have different accelerations.", dung: false,
              giai: { vi: "Sai. Dây không dãn nên a₁ = a₂.", en: "False. The string does not stretch, so a₁ = a₂." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["Time's up! Show your answers.", "Hết giờ! Giơ đáp án lên."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh."
    },

    /* ===== 21. Ghi nhớ và nhiệm vụ về nhà ===== */
    {
      phut: 3,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Ba bước: chọn vật, vẽ lực → chọn Oxy, viết **ΣF⃗ = m·a⃗** và chiếu lên Ox, Oy → giải hệ phương trình.", en: "Three steps: choose the object, draw the forces → choose Oxy, write **ΣF⃗ = m·a⃗** and project it onto Ox, Oy → solve the equations." },
          { vi: "Mặt ngang, lực kéo ngang: **a = (F − μmg) / m**; kéo chếch góc α: N = mg − F sin α.", en: "Horizontal surface, horizontal pull: **a = (F − μmg) / m**; pull at angle α: N = mg − F sin α." },
          { vi: "Mặt nghiêng có ma sát: **a = g(sin α − μ cos α)**.", en: "Rough slope: **a = g(sin α − μ cos α)**." },
          { vi: "Hệ vật nối bằng dây không dãn: cùng a, cùng T; viết định luật II cho từng vật rồi cộng lại.", en: "Objects joined by an inextensible string: same a, same T; write the second law for each object, then add." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Hoàn thành bảng tính α – μ – a và sơ đồ lực Bài 3 (slide 16); ghi nhận xét về câu trả lời của AI (slide 17).", en: "Finish the α – μ – a spreadsheet and the force diagram for Problem 3 (slide 16); write comments on the AI answer (slide 17)." },
          { vi: "Ví dụ hệ vật qua ròng rọc (slide 14) nếu chưa làm xong.", en: "The pulley example (slide 14) if you have not finished it." },
          { vi: "Vật 2 kg trượt không vận tốc đầu trên mặt nghiêng dài 8 m, sin α = 0,6, μ = 0,25, g = 10 m/s². Tính a, thời gian trượt hết dốc. (Đáp số: 4 m/s²; 2 s)", en: "A 2 kg object slides from rest down an 8 m slope, sin α = 0.6, μ = 0.25, g = 10 m/s². Find a and the time to the bottom. (Answers: 4 m/s²; 2 s)" },
          { vi: "Đọc trước Bài 21. Moment lực. Cân bằng của vật rắn.", en: "Read Lesson 21. Moment of a force. Equilibrium of a rigid body." }
        ] }
      ],
      giang: [
        ["Let's sum up. Always draw the forces first.", "Cùng tổng kết. Luôn vẽ lực trước tiên."],
        ["Then project Newton's second law onto two axes and solve.", "Sau đó chiếu định luật II Newton lên hai trục và giải."],
        ["Next lesson, we will learn why forces can make objects turn. Thank you, class!", "Bài sau chúng ta sẽ học vì sao lực có thể làm vật quay. Cảm ơn cả lớp!"]
      ],
      hoiGV: [
        ["What is the first step of solving a dynamics problem?", "Bước đầu tiên giải bài toán động lực học là gì?", "Choose the object and draw all the forces on it."],
        ["What links forces and motion?", "Đại lượng nào là cầu nối giữa lực và chuyển động?", "The acceleration a (gia tốc)."]
      ],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Tổng kết theo các ý chính của PowerPoint (các bước giải, ví dụ mặt ngang, mặt nghiêng, hệ vật). Bài về nhà là Ví dụ 2 của trang bài học, đã tính lại: a = 10 · (0,6 − 0,25 · 0,8) = 4 m/s²; t = √(2 · 8 / 4) = 2 s."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 21. Moment lực. Cân bằng của vật rắn.", en: "See you in Lesson 21. Moment of a force. Equilibrium of a rigid body." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
