/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 7. Đồ thị độ dịch chuyển – thời gian
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 7 Do thi do dich chuyen - thoi gian.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và đồ thị trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10 KNTT và theo số liệu
     còn trong PowerPoint (bảng d – t của bạn A, toạ độ các điểm A, B, C của người bơi, bảng Luyện tập câu 1,
     lời giải Luyện tập câu 2); mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 6;
     năng lực số 3.1.NC1a, 3.2.NC1a, 2.2.NC1a; mục tiêu tích hợp AI (nhận diện mẫu, dự báo xu hướng); khung 3439 NLc, NLa.
   - Trang bài học bai/vl10-b07-do-thi-dich-chuyen.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b07-do-thi-nhieu-doan.svg; đồ thị mới tự vẽ trong thư mục vl10-bai07/
   (vẽ lại theo số liệu PowerPoint/SGK, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Hình 7.1 (nhà – trường – siêu thị): theo lời giải PowerPoint, trường cách nhà 1 000 m, siêu thị nằm giữa, cách nhà 800 m.
   - Hình 7.2 (người bơi): vẽ lại theo toạ độ PowerPoint dùng trong lời giải: O(0 s; 0 m), A(25 s; 50 m), B(35 s; 50 m),
     C(60 s; 25 m) – khớp mọi đáp số (giây 40: 45 m; giây 45: 40 m).
   - Câu 6 (từ giây 45 đến 60): PowerPoint viết “s = d = 40 − 25 = 15 m”; slide ghi rõ s = 15 m, d = −15 m, tốc độ 1 m/s,
     vận tốc −1 m/s (người bơi theo chiều âm).
   - Luyện tập câu 2: đồ thị vẽ lại theo lời giải PowerPoint (0–2 s: 0 → 4 m; 2–4 s đứng yên; 4–9 s: 4 m → −1 m; 9–10 s
     đứng yên). PowerPoint có câu “từ giây 4 đến giây 10 chuyển động ngược lại” và “từ giây 9 đến 10 dừng lại” – slide ghi
     4–9 s chuyển động ngược chiều dương, 9–10 s đứng yên.
   - Khởi động: PowerPoint dùng trò “Vòng quay may mắn” (9 ô, câu hỏi ôn Bài 4–5) → chuyển thành ô chữ tiếng Anh SLOPE
     cùng nội dung ôn tập.
   Rà soát 13/12/2026: đối chiếu lời giải SGK KNTT (vietjack.com): Hình 7.1 (trường 1 000 m, siêu thị cách nhà 800 m), Bảng 7.1,
     Hình 7.2 (người bơi, bể dài 50 m), Hoạt động 1, 2 trang 36 – mọi đáp số khớp, không phải sửa số liệu. Sửa: “size of velocity”
     → “magnitude of velocity” (3 chỗ); câu AI ghi d ≈ (800/300)·350 ≈ 933 m (trước ghi 2,67·350, lệch 934,5); ghi chú “bể 50 m” là của SGK.
     Hình mới: vl10-bai07/nha-truong-sieu-thi.svg (slide 5, trục Ox nhà – siêu thị – trường), vl10-bai07/tam-giac-do-doc.svg
     (slide 12, tam giác độ dốc OA, BC); câu hỏi nhanh slide 12 đổi sang độ dốc đoạn 250 – 300 s của bạn A (−4 m/s) vì hình đã
     cho đáp số BC. Thêm slide 13 (thí nghiệm, them): mô phỏng oPhysics k4 (đặt a = 0) + video Flipping Physics Mjnu5ePzXDM;
     slide sau lùi 1 số (tổng 21 slide). Thêm khbd 8 hoạt động. Thầy xem lại: độ dài video Flipping Physics (chưa đo, chỉ
     chiếu đoạn đi bộ); thứ tự câu người bơi theo PowerPoint (câu 6 = giây 45 – 60, câu 7 = cả quá trình) khác thứ tự SGK. */
window.BAI_GIANG = {
  ma: "vl10-bai07",
  tomTat: "../#/bai/bai-7-do-thi-do-dich-chuyen-thoi-gian",
  tieuDe: { vi: "Bài 7. Đồ thị độ dịch chuyển – thời gian", en: "Lesson 7. Displacement–time graphs" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl10-bai07.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 6 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa, bảng phấn; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng oPhysics và video (slide 13).", en: "Computer, TV (or projector), speakers, chalkboard; this bilingual slideshow; Internet for the oPhysics simulation and the video (slide 13)." },
        { vi: "Bảng phụ hoặc giấy kẻ ô khổ lớn vẽ sẵn hệ trục d – t; thước dài; phấn màu để vẽ tam giác độ dốc.", en: "A large sheet of graph paper with d–t axes; a long ruler; coloured chalk for gradient triangles." },
        { vi: "Máy tính có bảng tính (Excel/Google Trang tính) để làm mẫu vẽ đồ thị và hàm SLOPE; nhóm lớp trực tuyến hoặc thư mục chung để học sinh nộp ảnh/tệp.", en: "A computer with a spreadsheet (Excel/Google Sheets) to demonstrate the graph and the SLOPE function; an online class group or shared folder for students' files." },
        { vi: "Thẻ ✔/✘ cho trò chơi Đúng hay sai; câu trả lời mẫu của “AI” (in sẵn hoặc chiếu ở slide 16).", en: "✔/✘ cards for True or false; the sample “AI” answer (printed or on slide 16)." }
      ],
      hs: [
        { vi: "SGK Vật lí 10 (Kết nối tri thức), vở ghi, giấy kẻ ô, thước, bút chì, máy tính cầm tay.", en: "Physics 10 textbook, notebook, graph paper, ruler, pencil, calculator." },
        { vi: "Ôn Bài 4, Bài 5 (độ dịch chuyển, quãng đường, tốc độ, vận tốc); mỗi nhóm một điện thoại hoặc máy tính có bảng tính (nếu có).", en: "Review Lessons 4 and 5 (displacement, distance, speed, velocity); one phone or computer with a spreadsheet per group (if available)." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu và khởi động", en: "Warm-up" }, slide: [1, 4], tiet: 1,
        mucTieu: { vi: "Ôn tốc độ, vận tốc, độ dịch chuyển (Bài 4, 5); tạo hứng thú; làm quen với từ gradient/slope.", en: "Review speed, velocity and displacement; get interested; meet the words gradient and slope." },
        noiDung: { vi: "Mục tiêu bài học, năng lực số và AI; ô chữ 5 hàng, từ khoá SLOPE.", en: "Objectives, digital skills and AI; a 5-row crossword with the keyword SLOPE." },
        sanPham: { vi: "Các đáp án SPEED, VELOCITY, COORDINATE, DISPLACEMENT, VECTOR; từ khoá SLOPE; dự đoán “đường nằm ngang = đứng yên”.", en: "The answers SPEED, VELOCITY, COORDINATE, DISPLACEMENT, VECTOR; the keyword SLOPE; a guess that a flat line means at rest." },
        toChuc: {
          chuyenGiao: "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số (slide 1–3, 4 phút); chia lớp 2 đội, phổ biến luật ô chữ (slide 4): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm.",
          thucHien: "Các đội lần lượt chọn hàng, nghe gợi ý, thảo luận 15 giây, giơ tay trả lời và đánh vần bằng tiếng Anh (“Spell the word, please.”).",
          baoCao: "Đội trả lời đúng đánh vần từ; GV mở hàng, cộng điểm; đội đoán được từ khoá SLOPE được thưởng điểm. GV hỏi thêm hai câu ở phần hỏi học sinh (vận tốc tức thời, ví dụ chuyển động thẳng).",
          ketLuan: "GV chốt từ khoá SLOPE (độ dốc) và đặt vấn đề: “Độ dốc của đồ thị cho ta biết gì về chuyển động?” để vào bài (7 phút)."
        } },
      { ten: { vi: "Hình thành kiến thức I: Chuyển động thẳng (bạn A đi học và đi siêu thị)", en: "Straight-line motion" }, slide: [5, 6], tiet: 1,
        mucTieu: { vi: "Tính quãng đường, độ dịch chuyển, tốc độ, vận tốc trong chuyển động thẳng một chiều và có đổi chiều; nêu được khi nào s = d, tốc độ = độ lớn vận tốc.", en: "Find distance, displacement, speed and velocity with and without turning back; say when s = d and speed = magnitude of velocity." },
        noiDung: { vi: "Câu hỏi SGK trang 34 (Hình 7.1): nhà → trường, trường → siêu thị; khái niệm chuyển động thẳng; nhận xét s – d, tốc độ – vận tốc.", en: "Textbook question p. 34 (Figure 7.1); straight-line motion; distance vs displacement, speed vs velocity." },
        sanPham: { vi: "Bảng kết quả: 1 000 m; 1 000 m; 250 s; 4 m/s; 4 m/s và 200 m; −200 m; 50 s; 4 m/s; −4 m/s; câu trả lời nhanh s = 400 m, d = 200 m.", en: "The table: 1 000 m; 1 000 m; 250 s; 4 m/s; 4 m/s and 200 m; −200 m; 50 s; 4 m/s; −4 m/s; quick question s = 400 m, d = 200 m." },
        toChuc: {
          chuyenGiao: "GV chiếu Hình 7.1 vẽ trên trục Ox (slide 5), giao học sinh làm theo cặp điền bảng trong 4 phút (“Work in pairs. Fill in the table.”).",
          thucHien: "Học sinh dùng máy tính cầm tay tính thời gian, tốc độ, vận tốc; GV đi quanh lớp nhắc chọn chiều dương từ nhà đến trường.",
          baoCao: "Hai cặp lên bảng điền hai cột; lớp nhận xét dấu của d và v ở đoạn trường → siêu thị; cả lớp chọn đáp án câu hỏi nhanh (slide 6).",
          ketLuan: "GV chốt khái niệm chuyển động thẳng và nhận xét: chỉ khi chuyển động thẳng không đổi chiều thì s = d và tốc độ bằng độ lớn vận tốc; học sinh chép ghi nhớ (13 phút)."
        } },
      { ten: { vi: "Hình thành kiến thức II.1: Cách vẽ đồ thị d – t, đọc hình dạng đồ thị; vẽ đồ thị bằng bảng tính (năng lực số)", en: "Drawing d–t graphs; reading their shape; spreadsheet graphs" }, slide: [7, 9], tiet: 1,
        mucTieu: { vi: "Vẽ được đồ thị d – t từ bảng số liệu; nhận biết đồ thị chuyển động thẳng đều là đoạn thẳng; mô tả chuyển động từ hình dạng đồ thị; dùng bảng tính vẽ đồ thị, tính độ dốc và chia sẻ (3.1.NC1a, 3.2.NC1a, 2.2.NC1a).", en: "Draw a d–t graph from data; recognise that uniform motion gives a straight line; describe motion from the shape; use a spreadsheet to plot, find the slope and share." },
        noiDung: { vi: "d = v·t giống y = a·x; Bảng 7.1 (bạn A), tỉ lệ 1 cm ↔ 200 m, 1 cm ↔ 50 s; ba dạng đoạn đồ thị: đi lên, nằm ngang, đi xuống; bảng tính: biểu đồ phân tán, hàm SLOPE.", en: "d = v·t like y = a·x; Table 7.1; scales; three shapes: up, flat, down; spreadsheet scatter chart and SLOPE." },
        sanPham: { vi: "Đồ thị d – t của bạn A trên giấy kẻ ô; bảng “hình dạng – chuyển động”; tệp/ảnh đồ thị bảng tính với v = 4 m/s và −4 m/s gửi vào nhóm lớp.", en: "A's d–t graph on graph paper; the shape–motion table; a spreadsheet graph with v = 4 m/s and −4 m/s shared in the class group." },
        toChuc: {
          chuyenGiao: "GV hỏi “d = v·t giống hàm số nào trong Toán?”, giao học sinh vẽ đồ thị bạn A theo tỉ lệ (slide 7, 8 phút); chiếu đồ thị nhiều đoạn, yêu cầu điền bảng hình dạng – chuyển động (slide 8); làm mẫu bảng tính 3 phút và giao nhiệm vụ nhóm (slide 9).",
          thucHien: "Học sinh vẽ tay cá nhân; cả lớp dùng tay diễn tả đi lên – nằm ngang – đi xuống; nhóm có máy nhập số liệu, chèn biểu đồ, dùng SLOPE; nhóm không có máy vẽ trên giấy và chụp ảnh.",
          baoCao: "Một học sinh vẽ trên bảng phụ; GV chiếu đồ thị chuẩn để so; một nhóm chiếu kết quả bảng tính, đọc v = 4 m/s và −4 m/s; các nhóm đăng ảnh/tệp vào nhóm lớp và góp ý một nhóm khác.",
          ketLuan: "GV chốt: đồ thị d – t của chuyển động thẳng đều là đoạn thẳng; đi lên v > 0, nằm ngang v = 0, đi xuống v < 0; càng dốc càng nhanh. Hết tiết 1; phần bảng tính chưa xong làm ở nhà (21 phút)."
        } },
      { ten: { vi: "Hình thành kiến thức II.2 và III: Sử dụng đồ thị (người bơi); độ dốc là vận tốc; góc thí nghiệm", en: "Using a d–t graph; the gradient is the velocity; experiment corner" }, slide: [10, 13], tiet: 2,
        mucTieu: { vi: "Đọc số liệu từ đồ thị, tính quãng đường, độ dịch chuyển, tốc độ, vận tốc trong các khoảng thời gian; hiểu độ dốc của đồ thị d – t là vận tốc; kiểm chứng bằng mô phỏng và video thật.", en: "Read data from a graph and find distance, displacement, speed and velocity; understand that the gradient of a d–t graph is the velocity; check with a simulation and a real video." },
        noiDung: { vi: "Hình 7.2 (người bơi trong bể dài 50 m): các câu 1 – 7; câu 8 và kết luận v = Δd/Δt = độ dốc; tam giác độ dốc; mô phỏng oPhysics (a = 0) và video đi bộ trước cảm biến chuyển động.", en: "Figure 7.2 (a swimmer in a 50 m pool): questions 1 – 7; question 8 and v = Δd/Δt = gradient; gradient triangles; the oPhysics simulation (a = 0) and a motion-sensor video." },
        sanPham: { vi: "Lời giải: 2 m/s; nghỉ 25 – 35 s; bơi ngược chiều dương; −1 m/s; Δd = −25 m, −1 m/s; giây 45 – 60: 1 m/s và −1 m/s; cả quá trình d = 25 m, v ≈ 0,42 m/s, tốc độ trung bình 1,25 m/s; độ dốc OA = 2 m/s, đoạn 250 – 300 s của bạn A = −4 m/s; dự đoán d = 10 m được mô phỏng xác nhận.", en: "Answers: 2 m/s; rest 25 – 35 s; negative direction; −1 m/s; −25 m and −1 m/s; 45 – 60 s: 1 m/s and −1 m/s; whole swim 25 m, ≈ 0.42 m/s, average speed 1.25 m/s; gradient of OA 2 m/s; A's last part −4 m/s; the 10 m prediction checked." },
        toChuc: {
          chuyenGiao: "GV chiếu Hình 7.2, yêu cầu “Tell the story of the graph” (slide 10); chia 4 nhóm, mỗi nhóm giải một câu 4 – 7 (slide 11, 6 phút); giao câu 8: tính độ dốc OA (slide 12); slide 13: yêu cầu ghi dự đoán trước khi chạy mô phỏng và xem video.",
          thucHien: "Học sinh kể chuyển động theo cặp bằng tiếng Anh; nhóm đọc toạ độ hai điểm, tính Δd, Δt; vẽ tam giác độ dốc vào vở; quan sát mô phỏng (đổi v = 2; −1; 0 m/s) và video, dùng tay diễn tả đồ thị.",
          baoCao: "Đại diện nhóm trình bày câu được giao; lớp chọn đáp án câu hỏi tốc độ trung bình (1,25 m/s) và độ dốc (−4 m/s); học sinh so dự đoán với kết quả mô phỏng.",
          ketLuan: "GV chốt: độ dốc của đồ thị d – t trong chuyển động thẳng cho biết vận tốc, v = Δd/Δt = (d₂ − d₁)/(t₂ − t₁); có đổi chiều thì tốc độ trung bình khác độ lớn vận tốc trung bình. Thiếu giờ thì bỏ slide 13 (phần thêm) hoặc chỉ chiếu video (18 phút, chưa tính slide 13)."
        } },
      { ten: { vi: "Luyện tập: vẽ và đọc đồ thị (Hoạt động 1, 2 SGK trang 36)", en: "Practice: draw and read graphs" }, slide: [14, 15], tiet: 2,
        mucTieu: { vi: "Vẽ đồ thị từ bảng số liệu xe đồ chơi; mô tả chuyển động, xác định vị trí, tốc độ, vận tốc, quãng đường, độ dịch chuyển từ đồ thị có đổi chiều.", en: "Plot a toy car's data; describe the motion and find positions, speeds, velocities, distance and displacement from a graph with turning back." },
        noiDung: { vi: "Câu 1: bảng d – t (1, 3, 5, 7, 7, 7 m); Câu 2: đồ thị xe điều khiển từ xa (Hình 7.4).", en: "Question 1: the d–t table; Question 2: the remote-control car graph (Figure 7.4)." },
        sanPham: { vi: "Đồ thị câu 1; v = 6/3 = 2 m/s; câu 2: vị trí 4 m, 4 m, 0, −1 m; tốc độ/vận tốc 2 m/s, 0, 1 m/s và −1 m/s; s = 9 m, d = −1 m.", en: "Question 1 graph; v = 6/3 = 2 m/s; Question 2: positions 4 m, 4 m, 0, −1 m; 2 m/s, 0, 1 m/s and −1 m/s; s = 9 m, d = −1 m." },
        toChuc: {
          chuyenGiao: "GV giao câu 1 cá nhân (slide 14, 5 phút), câu 2 theo nhóm 4 bạn, mỗi bạn một ý (slide 15, 7 phút).",
          thucHien: "Học sinh vẽ đồ thị vào giấy kẻ ô, tính vận tốc; nhóm thảo luận các ý a – d; GV nhắc lỗi lấy d = 7 m thay vì 7 − 1 = 6 m.",
          baoCao: "Một học sinh lên bảng trình bày câu 1; đại diện nhóm trình bày câu 2; lớp nhận xét.",
          ketLuan: "GV chốt cách đọc đồ thị: độ dịch chuyển = hiệu hai tung độ; quãng đường = cộng độ dài từng đoạn khi có đổi chiều (12 phút)."
        } },
      { ten: { vi: "Năng lực số và tích hợp AI: AI đọc đồ thị, con người kiểm chứng", en: "Digital skills and AI: AI reads a graph, people check it" }, slide: [16, 16], tiet: 2,
        mucTieu: { vi: "Nhận diện khả năng nhận diện mẫu, dự báo xu hướng của AI từ dữ liệu đồ thị; đánh giá việc khớp hàm của AI (NLc); xác định vai trò con người trong kiểm soát, xác thực kết luận AI (NLa).", en: "See how AI finds patterns and predicts from graph data; judge its curve fitting (NLc); see the human role in checking AI conclusions (NLa)." },
        noiDung: { vi: "Câu trả lời mẫu của “AI” cho bảng số liệu bạn A (khớp một đường thẳng, v ≈ 2,67 m/s, dự báo 933 m); tìm 3 lỗi.", en: "A sample “AI” answer for A's data (one straight line, v ≈ 2.67 m/s, a 933 m prediction); find three errors." },
        sanPham: { vi: "Ba lỗi được chỉ ra: khớp một đường cho hai đoạn (đúng là 4 m/s và −4 m/s); 800/300 là vận tốc trung bình; dự báo ngoài vùng dữ liệu thiếu bối cảnh.", en: "Three errors: one line for two parts (really 4 m/s and −4 m/s); 800/300 is the average velocity; a prediction outside the data without context." },
        toChuc: {
          chuyenGiao: "GV chiếu câu hỏi và câu trả lời mẫu của AI (slide 16), giao nhóm đôi tìm lỗi trong 3 phút (“Find the mistakes in the AI answer.”). Lớp có mạng có thể hỏi một trợ lí AI thật.",
          thucHien: "Học sinh đối chiếu với đồ thị và độ dốc đã tính ở slide 9, ghi lỗi vào vở.",
          baoCao: "Ba cặp, mỗi cặp nêu một lỗi; lớp bổ sung.",
          ketLuan: "GV chốt: AI giỏi nhận diện mẫu nhưng có thể chọn sai mô hình; con người chịu trách nhiệm kiểm chứng bằng kiến thức vật lí và bối cảnh (5 phút)."
        } },
      { ten: { vi: "Luyện tập, củng cố qua trò chơi", en: "Practice and review games" }, slide: [17, 19], tiet: 2,
        mucTieu: { vi: "Củng cố hình dạng đồ thị, công thức v = Δd/Δt và từ vựng tiếng Anh của bài.", en: "Review graph shapes, v = Δd/Δt and the English words of the lesson." },
        noiDung: { vi: "Hộp quà bí mật (7 hộp); ghép thẻ Anh – Việt; Đúng hay sai (phần thêm).", en: "Mystery boxes; match the cards; True or false (extra)." },
        sanPham: { vi: "Điểm các đội; các đáp án 2 m/s, −2 m/s, “A nhanh hơn”; cặp thẻ ghép đúng.", en: "Team scores; answers 2 m/s, −2 m/s, “A is faster”; correctly matched cards." },
        toChuc: {
          chuyenGiao: "GV chia 2 đội, tổ chức hộp quà bí mật (slide 17, 5 phút) và ghép thẻ (slide 18, 3 phút); còn giờ thì chơi Đúng hay sai (slide 19, 4 phút).",
          thucHien: "Các đội chọn hộp, thảo luận 20 giây, trả lời; mỗi đội cử một bạn lên ghép thẻ và đọc to từ tiếng Anh; cả lớp giơ thẻ ✔/✘.",
          baoCao: "Đội trả lời; GV mở đáp án, cộng điểm (tiếng Anh 2 điểm, tiếng Việt 1 điểm).",
          ketLuan: "GV sửa lỗi thường gặp: nhầm đoạn nằm ngang là chuyển động nhanh, nhầm quãng đường với tung độ điểm cuối (8 phút)."
        } },
      { ten: { vi: "Vận dụng, tổng kết và giao nhiệm vụ về nhà", en: "Real-life task, summary and homework" }, slide: [20, 21], tiet: 2,
        mucTieu: { vi: "Hệ thống kiến thức; vận dụng vẽ và mô tả đồ thị vận tốc – thời gian để chuẩn bị Bài 8.", en: "Sum up; draw and describe a velocity–time graph to prepare for Lesson 8." },
        noiDung: { vi: "Ghi nhớ của bài; nhiệm vụ vận dụng: bảng v – t (0, 5, 10, 15, 20, 25 m/s), vẽ đồ thị, mô tả chuyển động, so sánh độ biến đổi vận tốc.", en: "Key points; the v–t table task: draw, describe and compare the change in velocity." },
        sanPham: { vi: "Học sinh ghi nhiệm vụ; sản phẩm nộp tiết sau: đồ thị v – t (đường thẳng đi lên), nhận xét vận tốc tăng đều 5 m/s mỗi giây.", en: "Homework written down; next lesson: the v–t graph (a rising straight line), velocity rises 5 m/s every second." },
        toChuc: {
          chuyenGiao: "GV chiếu phần tổng kết (slide 20), gọi học sinh đọc to ba ý ghi nhớ bằng tiếng Anh; giao nhiệm vụ vận dụng và bài tập SGK.",
          thucHien: "Học sinh chép ghi nhớ, nhiệm vụ về nhà; trả lời nhanh câu hỏi “mỗi giây v thay đổi bao nhiêu?”.",
          baoCao: "Học sinh nộp đồ thị v – t và tệp bảng tính (nếu có) qua nhóm lớp trước tiết sau.",
          ketLuan: "GV nhận xét tiết học, dặn xem trước Bài 8. Chuyển động biến đổi. Gia tốc; chào lớp (slide 21, 2 phút)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương II. Động học", en: "Chapter 2. Kinematics" },
      tieu: { vi: "Bài 7. Đồ thị độ dịch chuyển – thời gian", en: "Lesson 7. Displacement–time graphs" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 6 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 6 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn Lesson 7: displacement–time graphs.", "Chào cả lớp. Hôm nay chúng ta học Bài 7: Đồ thị độ dịch chuyển – thời gian."],
        ["A graph is a picture of motion. One look tells us a lot.", "Đồ thị là bức tranh của chuyển động. Nhìn một lần biết được rất nhiều."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 7, please.", "Các em mở sách đến Bài 7."],
        ["Take out a ruler, a pencil and graph paper.", "Các em lấy thước, bút chì và giấy kẻ ô ra."]
      ],
      tu: [["graph", "/ɡrɑːf/", "đồ thị"], ["displacement–time graph", "/dɪsˈpleɪsmənt taɪm ɡrɑːf/", "đồ thị độ dịch chuyển – thời gian"], ["straight-line motion", "/streɪt laɪn ˈməʊʃn/", "chuyển động thẳng"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 6). Tiết 1: khởi động (ô chữ ôn Bài 4–5), I. Chuyển động thẳng (Câu 1 – bạn A), II.1 Cách vẽ đồ thị d – t, dạng đồ thị, hoạt động vẽ đồ thị bằng bảng tính (slide 1–9). Tiết 2: II.2 Sử dụng đồ thị (người bơi – 8 câu hỏi), III. Vận tốc và độ dốc, góc thí nghiệm (mô phỏng + video, slide 13, thêm), luyện tập câu 1–2, hoạt động AI, trò chơi, củng cố, nhiệm vụ về nhà (slide 10–20). Tiến trình bám theo PowerPoint của thầy (mục I, II, III)."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Nhận biết hình dạng đồ thị độ dịch chuyển – thời gian (d – t) trong chuyển động thẳng.", en: "Recognise the shape of a displacement–time (d–t) graph in straight-line motion." },
          { vi: "Từ đồ thị, mô tả tính chất chuyển động: thẳng đều, đứng yên, theo chiều dương hay chiều âm.", en: "Describe the motion from a graph: uniform, at rest, in the positive or the negative direction." },
          { vi: "Vẽ đồ thị d – t từ số liệu cho trước hoặc số liệu đo được.", en: "Draw a d–t graph from given or measured data." },
          { vi: "Hiểu và phân tích độ dốc của đồ thị để xác định vận tốc.", en: "Understand and use the gradient of the graph to find the velocity." }
        ], so: true },
        { p: { vi: "**Năng lực**: dùng đồ thị tính quãng đường, độ dịch chuyển, vận tốc; đọc chính xác số liệu từ đồ thị; vẽ đồ thị từ bảng dữ liệu thực tế; giải thích các vấn đề thực tiễn bằng đồ thị.", en: "**Skills**: use graphs to find distance, displacement and velocity; read data from graphs accurately; build graphs from real data tables; explain real situations with graphs." } },
        { p: { vi: "**Phẩm chất**: trung thực, khách quan khi ghi chép và vẽ đồ thị từ số liệu thực nghiệm; nghiêm túc khi học tập, thảo luận nhóm.", en: "**Attitudes**: be honest and objective when you record data and draw graphs; be serious in study and group work." } }
      ],
      giang: [
        ["Today you will draw graphs and read graphs.", "Hôm nay các em sẽ vẽ đồ thị và đọc đồ thị."],
        ["The key word is gradient, or slope. The slope of a d–t graph is the velocity.", "Từ khoá là độ dốc. Độ dốc của đồ thị d – t chính là vận tốc."]
      ],
      hoiGV: [["What does a flat line on a d–t graph mean? Make a guess.", "Đường nằm ngang trên đồ thị d – t có nghĩa là gì? Em thử đoán.", "The object is not moving (vật đứng yên)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["gradient", "/ˈɡreɪdiənt/", "độ dốc"], ["at rest", "/æt rest/", "đứng yên"], ["uniform motion", "/ˈjuːnɪfɔːm ˈməʊʃn/", "chuyển động đều"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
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
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Phát triển nội dung số: dùng bảng tính, phần mềm để vẽ, chỉnh sửa đồ thị d – t từ số liệu đo.", en: "Develop digital content: use a spreadsheet or software to draw and edit d–t graphs from measured data." }],
            [{ vi: "3.2.NC1a", en: "3.2.NC1a" }, { vi: "Tích hợp, tinh chỉnh dữ liệu thực nghiệm trong phần mềm phân tích video (Coach, Analise…) để có đồ thị chuyển động chính xác.", en: "Integrate and refine experimental data in video analysis software (Coach, Analise…) to get accurate motion graphs." }],
            [{ vi: "2.2.NC1a", en: "2.2.NC1a" }, { vi: "Chia sẻ đồ thị, báo cáo số với giáo viên và bạn qua công cụ số phù hợp để thảo luận.", en: "Share graphs and digital reports with your teacher and classmates using suitable digital tools." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Đưa dữ liệu thực nghiệm vào mô hình đồ thị số để AI nhận diện tính chất chuyển động (thẳng đều, đứng yên); đánh giá hiệu quả của AI khi vẽ và khớp hàm đồ thị.", en: "Put experimental data into digital graph models so AI can recognise the motion (uniform, at rest); judge how well AI draws and fits graphs." }],
            [{ vi: "NLa", en: "NLa" }, { vi: "Vai trò của con người: kiểm soát, xác thực kết luận AI đưa ra từ đồ thị chuyển động.", en: "The human role: control and check the conclusions AI makes from motion graphs." }]
          ]
        } }
      ],
      giang: [
        ["A spreadsheet can draw a graph in seconds.", "Bảng tính có thể vẽ đồ thị trong vài giây."],
        ["AI can find patterns in a graph, but people must check its conclusions.", "AI có thể nhận ra quy luật trong đồ thị, nhưng con người phải kiểm tra kết luận của nó."]
      ],
      hoiGV: [["Can a computer make a mistake when it draws a trendline?", "Máy tính có thể sai khi vẽ đường xu hướng không?", "Yes, if the data or the chosen model is wrong (có, nếu dữ liệu hoặc mô hình chọn sai)."]],
      tu: [["pattern", "/ˈpætn/", "mẫu, quy luật"], ["predict", "/prɪˈdɪkt/", "dự báo"], ["curve fitting", "/kɜːv ˈfɪtɪŋ/", "khớp hàm (đường cong)"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 3.1.NC1a, 3.2.NC1a, 2.2.NC1a; mục tiêu AI: nhận diện mẫu và dự báo xu hướng từ dữ liệu đồ thị; khung 3439 NLc, NLa). Thực hiện ở slide 9 (vẽ đồ thị bằng bảng tính, chia sẻ) và slide 16 (kiểm chứng kết luận của AI)."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 7,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Ô chữ may mắn: ôn Bài 4 và Bài 5", en: "Lucky crossword: review Lessons 4 and 5" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "SLOPE",
          hang: [
            { dap: "SPEED", vt: 0, goiY: { vi: "Tốc độ trung bình tính trong khoảng thời gian rất nhỏ là tốc độ tức thời: instantaneous … (đơn vị m/s).", en: "The average speed over a very short time is the instantaneous … (unit: m/s)." } },
            { dap: "VELOCITY", vt: 2, goiY: { vi: "Đại lượng vectơ = độ dịch chuyển : thời gian.", en: "The vector quantity = displacement ÷ time." } },
            { dap: "COORDINATE", vt: 1, goiY: { vi: "Độ dịch chuyển bằng độ biến thiên … của vật: d = x₂ − x₁.", en: "Displacement is the change in the … of the object: d = x₂ − x₁." } },
            { dap: "DISPLACEMENT", vt: 3, goiY: { vi: "Đại lượng cho biết độ dài và hướng của sự thay đổi vị trí.", en: "The quantity that gives the length and direction of a change in position." } },
            { dap: "VECTOR", vt: 1, goiY: { vi: "Vận tốc trung bình là đại lượng … (6 chữ cái).", en: "Average velocity is a … quantity (6 letters)." } }
          ],
          loiKet: { vi: "SLOPE – độ dốc: hôm nay ta dùng độ dốc của đồ thị để tìm vận tốc!", en: "SLOPE – today we use the slope of a graph to find the velocity!" }
        } }
      ],
      giang: [
        ["Let's warm up with a crossword. The questions review Lessons 4 and 5.", "Khởi động bằng ô chữ. Các câu hỏi ôn Bài 4 và Bài 5."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Is the magnitude of the instantaneous velocity equal to the instantaneous speed?", "Độ lớn vận tốc tức thời có bằng tốc độ tức thời không?", "Yes (có, bằng nhau)."],
        ["Give an example of straight-line motion.", "Nêu một ví dụ về chuyển động thẳng.", "A car on a straight road, a ball rolling on a straight track (xe trên đường thẳng, viên bi lăn trên máng thẳng)."]
      ],
      lenh: [["Divide into two teams.", "Chia lớp thành hai đội."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["slope", "/sləʊp/", "độ dốc"], ["coordinate", "/kəʊˈɔːdɪnət/", "toạ độ"]],
      meo: "Theo PowerPoint của thầy, trò “Vòng quay may mắn” (2 đội; các câu: tốc độ trung bình, tốc độ tức thời, độ dịch chuyển, vận tốc trung bình, vận tốc tức thời, ví dụ chuyển động thẳng; có ô may mắn). Ở đây chuyển thành ô chữ tiếng Anh SLOPE; hai câu hỏi trong phần hỏi học sinh giữ đúng hai câu cuối của vòng quay. Giữ luật 2 đội như PowerPoint."
    },

    /* ===== 5. I. Câu 1 – bạn A ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Chuyển động thẳng", en: "Period 1 · I. Straight-line motion" },
      tieu: { vi: "Bạn A đi học và đi siêu thị", en: "A goes to school and to the supermarket" },
      khoi: [
        { p: { vi: "Tính quãng đường, độ dịch chuyển, tốc độ, vận tốc của bạn A khi đi từ nhà đến trường và từ trường đến siêu thị (Hình 7.1: trường cách nhà 1 000 m, siêu thị nằm giữa, cách nhà 800 m). Coi chuyển động là đều, cứ 100 m bạn A đi hết 25 s. Chọn chiều dương từ nhà đến trường.", en: "Find A's distance, displacement, speed and velocity from home to school and from school to the supermarket (Figure 7.1: school is 1 000 m from home; the supermarket is between them, 800 m from home). The motion is uniform: A walks 100 m every 25 s. The positive direction is from home to school." } },
        { hinh: "vl10-bai07/nha-truong-sieu-thi.svg", w: 800, h: 260, alt: "Trục Ox: nhà ở 0 m, siêu thị ở 800 m, trường ở 1 000 m; mũi tên (1) nhà → trường d = +1 000 m, mũi tên (2) trường → siêu thị d = −200 m",
          chu: { vi: "Vị trí nhà, siêu thị, trường trên trục Ox (vẽ lại theo Hình 7.1, chiều dương từ nhà đến trường).", en: "Home, supermarket and school on the Ox axis (redrawn from Figure 7.1; positive direction from home to school)." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Nhà → trường", en: "Home → school" }, { vi: "Trường → siêu thị", en: "School → supermarket" }],
          hang: [
            [{ vi: "Quãng đường s", en: "Distance s" }, { vi: "1 000 m", en: "1 000 m" }, { vi: "1 000 − 800 = 200 m", en: "1 000 − 800 = 200 m" }],
            [{ vi: "Độ dịch chuyển d", en: "Displacement d" }, { vi: "1 000 m", en: "1 000 m" }, { vi: "−200 m (ngược chiều dương)", en: "−200 m (negative direction)" }],
            [{ vi: "Thời gian t", en: "Time t" }, { vi: "1 000 : 100 · 25 = 250 s", en: "1 000 ÷ 100 × 25 = 250 s" }, { vi: "200 : 100 · 25 = 50 s", en: "200 ÷ 100 × 25 = 50 s" }],
            [{ vi: "Tốc độ v_tb = s / t", en: "Speed = s / t" }, { vi: "4 m/s", en: "4 m/s" }, { vi: "4 m/s", en: "4 m/s" }],
            [{ vi: "Vận tốc v = d / t", en: "Velocity v = d / t" }, { vi: "4 m/s", en: "4 m/s" }, { vi: "−4 m/s", en: "−4 m/s" }]
          ]
        } }
      ],
      giang: [
        ["A walks one hundred metres in twenty-five seconds, so the speed is four metres per second.", "Bạn A đi 100 m hết 25 s, nên tốc độ là 4 m/s."],
        ["From school to the supermarket, A goes back. The displacement and the velocity are negative.", "Từ trường đến siêu thị, bạn A đi ngược lại. Độ dịch chuyển và vận tốc mang dấu âm."]
      ],
      hoiGV: [["Why is the speed positive but the velocity negative on the way to the supermarket?", "Vì sao trên đường đến siêu thị tốc độ dương mà vận tốc âm?", "Speed has no direction; velocity shows A moves in the negative direction (tốc độ không có hướng, vận tốc cho biết chiều)."]],
      lenh: [["Work in pairs. Fill in the table.", "Làm theo cặp. Điền bảng."]],
      tu: [["supermarket", "/ˈsuːpəmɑːkɪt/", "siêu thị"], ["go back", "/ɡəʊ bæk/", "đi ngược lại"]],
      meo: "Theo PowerPoint của thầy, “Câu 1” mục I (nhà → trường: s = d = 1 000 m; trường → siêu thị: s = 200 m, d = −200 m; công thức thời gian, tốc độ, vận tốc bị mất khi đọc, đã tính lại: 250 s, 4 m/s; 50 s, 4 m/s và −4 m/s). Vị trí siêu thị 800 m suy ra từ lời giải PowerPoint."
    },

    /* ===== 6. I. Chuyển động thẳng – nhận xét ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Chuyển động thẳng", en: "Period 1 · I. Straight-line motion" },
      tieu: { vi: "Chuyển động thẳng – nhận xét", en: "Straight-line motion – what we notice" },
      khoi: [
        { ghiNho: [{ vi: "**Chuyển động thẳng** là chuyển động có quỹ đạo là đường thẳng.", en: "**Straight-line motion** is motion along a straight path." }] },
        { ds: [
          { vi: "Vật chuyển động thẳng theo **một chiều không đổi** (chiều dương): **d = s**, vận tốc **v = v_tb** (bằng tốc độ).", en: "Moving in a straight line **in one direction** (the positive one): **d = s** and the velocity equals the speed." },
          { vi: "Vật **đổi chiều** (chuyển động ngược chiều dương): trong khoảng thời gian đó s > 0, tốc độ > 0 nhưng **d < 0**, **v = −v_tb < 0**.", en: "If the object **turns back** (moves in the negative direction): in that time s > 0 and speed > 0, but **d < 0** and **v = −speed < 0**." },
          { vi: "Tốc độ bằng độ lớn vận tốc, quãng đường bằng độ lớn độ dịch chuyển **chỉ khi** vật chuyển động thẳng, không đổi chiều.", en: "Speed = magnitude of velocity and distance = magnitude of displacement **only when** the object moves in a straight line without turning back." }
        ] },
        { hoi: {
          cau: { vi: "Xe đi thẳng 300 m theo chiều dương rồi quay lại 100 m. Nhận xét nào đúng cho cả chuyến?", en: "A car goes 300 m in the positive direction, then turns back 100 m. Which is true for the whole trip?" },
          chon: [{ vi: "s = 400 m; d = 200 m", en: "s = 400 m; d = 200 m" }, { vi: "s = d = 400 m", en: "s = d = 400 m" }, { vi: "s = 200 m; d = 400 m", en: "s = 200 m; d = 400 m" }],
          dung: 0,
          giai: { vi: "s = 300 + 100 = 400 m; d = 300 − 100 = 200 m (có đổi chiều nên s > d).", en: "s = 300 + 100 = 400 m; d = 300 − 100 = 200 m (it turns back, so s > d)." }
        } }
      ],
      giang: [
        ["Straight-line motion has a straight path.", "Chuyển động thẳng có quỹ đạo là đường thẳng."],
        ["If the object does not turn back, distance equals displacement and speed equals velocity.", "Nếu vật không đổi chiều, quãng đường bằng độ dịch chuyển và tốc độ bằng vận tốc."]
      ],
      hoiGV: [["What is straight-line motion?", "Thế nào là chuyển động thẳng?", "Motion along a straight line (chuyển động có quỹ đạo là đường thẳng)."]],
      lenh: [["Copy the key points into your notebook.", "Chép các ý chính vào vở."]],
      tu: [["path", "/pɑːθ/", "quỹ đạo"], ["turn back", "/tɜːn bæk/", "đổi chiều"]],
      meo: "Theo PowerPoint của thầy, mục “I. Chuyển động thẳng” (Câu 1: thế nào là chuyển động thẳng; Câu 2: nhận xét quãng đường – độ dịch chuyển, tốc độ – vận tốc khi chuyển động một chiều hoặc đổi chiều). PowerPoint viết “v = v” và “v = −v” (mất kí hiệu); ở đây ghi rõ v = v_tb (tốc độ) và v = −v_tb."
    },

    /* ===== 7. II.1 Cách vẽ đồ thị ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · II. Đồ thị độ dịch chuyển – thời gian trong chuyển động thẳng", en: "Period 1 · II. Displacement–time graphs" },
      tieu: { vi: "1. Cách vẽ đồ thị d – t trong chuyển động thẳng đều", en: "1. Drawing a d–t graph for uniform motion" },
      khoi: [
        { cot: [
          [ { p: { vi: "Chuyển động thẳng đều: **d = v·t** (v là hằng số) – giống hàm số **y = a·x** trong môn Toán → đồ thị d – t là **đường thẳng** đi qua gốc toạ độ (t ≥ 0).", en: "Uniform motion: **d = v·t** (v is constant) – like **y = a·x** in maths → the d–t graph is a **straight line** through the origin (t ≥ 0)." } },
            { bang: {
              dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "0", en: "0" }, { vi: "50", en: "50" }, { vi: "100", en: "100" }, { vi: "150", en: "150" }, { vi: "200", en: "200" }, { vi: "250", en: "250" }, { vi: "300", en: "300" }],
              hang: [[{ vi: "d (m)", en: "d (m)" }, { vi: "0", en: "0" }, { vi: "200", en: "200" }, { vi: "400", en: "400" }, { vi: "600", en: "600" }, { vi: "800", en: "800" }, { vi: "1 000", en: "1 000" }, { vi: "800", en: "800" }]]
            } },
            { ds: [
              { vi: "a) Lập bảng số liệu vào vở.", en: "a) Copy the data table into your notebook." },
              { vi: "b) Tỉ lệ: trục tung 1 cm ↔ 200 m; trục hoành 1 cm ↔ 50 s. Chấm các điểm (t; d) rồi nối.", en: "b) Scale: vertical axis 1 cm ↔ 200 m; horizontal axis 1 cm ↔ 50 s. Plot the points (t, d) and join them." }
            ] } ],
          [ { hinh: "vl10-bai07/do-thi-ban-a.svg", w: 800, h: 430, alt: "Đồ thị d theo t của bạn A: đoạn thẳng đi lên từ 0 đến 1000 m trong 250 s, rồi đi xuống 800 m tại 300 s",
              chu: { vi: "Đồ thị d – t của bạn A (vẽ từ bảng số liệu SGK).", en: "A's d–t graph (from the data table in the textbook)." } } ]
        ] }
      ],
      giang: [
        ["Displacement equals velocity times time. It looks like y equals a x in maths.", "Độ dịch chuyển bằng vận tốc nhân thời gian. Nó giống y = a·x trong Toán."],
        ["So the graph is a straight line. Time goes on the horizontal axis, displacement on the vertical axis.", "Vì vậy đồ thị là đường thẳng. Thời gian ở trục hoành, độ dịch chuyển ở trục tung."],
        ["After two hundred and fifty seconds, the line goes down. A walks back to the supermarket.", "Sau 250 giây, đường đi xuống. Bạn A đi ngược lại về siêu thị."]
      ],
      hoiGV: [
        ["What shape is the d–t graph of uniform motion?", "Đồ thị d – t của chuyển động thẳng đều có dạng gì?", "A straight line (đường thẳng / đoạn thẳng)."],
        ["Why does the graph go down after 250 s?", "Vì sao sau 250 s đồ thị đi xuống?", "A turns back, so d decreases (bạn A đổi chiều, d giảm)."]
      ],
      lenh: [["Draw the graph on graph paper. Label both axes with units.", "Vẽ đồ thị trên giấy kẻ ô. Ghi tên và đơn vị trên hai trục."]],
      tu: [["axis (axes)", "/ˈæksɪs ˈæksiːz/", "trục"], ["horizontal", "/ˌhɒrɪˈzɒntl/", "nằm ngang (trục hoành)"], ["vertical", "/ˈvɜːtɪkl/", "thẳng đứng (trục tung)"], ["plot", "/plɒt/", "chấm điểm, vẽ"]],
      meo: "Theo PowerPoint của thầy, mục “II.1 Cách vẽ đồ thị d – t trong chuyển động thẳng đều” (Câu 1: d = v.t giống y = a.x; Câu 2: bảng số liệu, tỉ lệ 1 cm ↔ 200 m và 1 cm ↔ 50 s). Đồ thị trong PowerPoint bị mất, vẽ lại từ bảng. Cho học sinh vẽ tay trước, sau đó mới làm bằng bảng tính (slide 9)."
    },

    /* ===== 8. Dạng đồ thị ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · II. Đồ thị độ dịch chuyển – thời gian trong chuyển động thẳng", en: "Period 1 · II. Displacement–time graphs" },
      tieu: { vi: "Đọc hình dạng đồ thị d – t", en: "Reading the shape of a d–t graph" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b07-do-thi-nhieu-doan.svg", w: 520, h: 372, alt: "Đồ thị d theo t ba đoạn: OA đi lên v = 2 m/s, AB nằm ngang đứng yên, BC đi xuống v = −2 m/s",
              chu: { vi: "OA: v > 0; AB: đứng yên; BC: v < 0.", en: "OA: v > 0; AB: at rest; BC: v < 0." } } ],
          [ { bang: {
              dau: [{ vi: "Hình dạng đoạn đồ thị", en: "Shape of the line" }, { vi: "Chuyển động", en: "Motion" }],
              hang: [
                [{ vi: "Đi lên (dốc lên)", en: "Going up" }, { vi: "Thẳng đều theo chiều dương, v > 0", en: "Uniform, positive direction, v > 0" }],
                [{ vi: "Nằm ngang", en: "Flat (horizontal)" }, { vi: "Đứng yên, v = 0", en: "At rest, v = 0" }],
                [{ vi: "Đi xuống (dốc xuống)", en: "Going down" }, { vi: "Thẳng đều ngược chiều dương, v < 0", en: "Uniform, negative direction, v < 0" }]
              ]
            } },
            { ghiNho: [{ vi: "Đồ thị d – t trong chuyển động thẳng đều có dạng **đoạn thẳng**. Đồ thị càng dốc, vật chuyển động càng nhanh.", en: "The d–t graph of uniform motion is a **straight line segment**. The steeper the line, the faster the object." }] },
            { hoi: {
              cau: { vi: "Trên đồ thị d – t, một đoạn nằm ngang cho biết vật", en: "On a d–t graph, a horizontal line means the object" },
              chon: [{ vi: "đứng yên", en: "is at rest" }, { vi: "chuyển động đều theo chiều dương", en: "moves uniformly in the positive direction" }, { vi: "chuyển động rất nhanh", en: "moves very fast" }],
              dung: 0,
              giai: { vi: "d không đổi theo thời gian → vật không dịch chuyển, v = 0.", en: "d does not change with time → no movement, v = 0." }
            } } ]
        ] }
      ],
      giang: [
        ["Up means positive direction. Flat means at rest. Down means negative direction.", "Đi lên là chiều dương. Nằm ngang là đứng yên. Đi xuống là chiều âm."],
        ["A steeper line means a faster object.", "Đường càng dốc thì vật càng nhanh."]
      ],
      hoiGV: [["Can a d–t graph be a vertical line? Why not?", "Đồ thị d – t có thể là đường thẳng đứng không? Vì sao?", "No – the object would move in zero time, which is impossible (không, vì vật không thể dịch chuyển trong thời gian bằng 0)."]],
      lenh: [["Use your arm to show: going up, flat, going down.", "Dùng tay diễn tả: đi lên, nằm ngang, đi xuống."]],
      tu: [["steep", "/stiːp/", "dốc"], ["flat", "/flæt/", "nằm ngang, phẳng"], ["segment", "/ˈseɡmənt/", "đoạn"]],
      meo: "Theo PowerPoint của thầy, slide “Đồ thị d – t trong chuyển động thẳng đều có dạng đoạn thẳng” (hai đồ thị v > 0 và v < 0); bổ sung trường hợp nằm ngang (đứng yên) theo yêu cầu Phụ lục I “mô tả được vật đang chuyển động thẳng đều, đứng yên, theo chiều dương/âm”. Hình dùng lại của trang bài học. Trò chơi “dùng tay diễn tả” giúp học sinh nhớ nhanh."
    },

    /* ===== 9. Năng lực số: vẽ đồ thị bằng bảng tính ===== */
    {
      phut: 7,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Hoạt động: Vẽ đồ thị d – t bằng bảng tính và chia sẻ", en: "Activity: Draw a d–t graph in a spreadsheet and share it" },
      khoi: [
        { cot: [
          [ { ds: [
            { vi: "Nhập cột A: t (s), cột B: d (m) – số liệu của bạn A (slide 7).", en: "Type t (s) in column A and d (m) in column B – A's data (slide 7)." },
            { vi: "Chọn dữ liệu → Chèn → Biểu đồ **phân tán có đường thẳng** (scatter with straight lines). Đặt tên trục, đơn vị, tiêu đề. **[3.1.NC1a]**", en: "Select the data → Insert → **Scatter chart with straight lines**. Add axis titles, units and a chart title. **[3.1.NC1a]**" },
            { vi: "Tính vận tốc từng đoạn: `=SLOPE(B2:B7, A2:A7)` cho 0 – 250 s; `=(B8-B7)/(A8-A7)` cho 250 – 300 s.", en: "Find the velocity of each part: `=SLOPE(B2:B7, A2:A7)` for 0 – 250 s; `=(B8-B7)/(A8-A7)` for 250 – 300 s." },
            { vi: "Có video chuyển động (xe đồ chơi, viên bi): dùng phần mềm phân tích video (Coach, Analise…) lấy số liệu, chỉnh thang đo, xuất đồ thị. **[3.2.NC1a]**", en: "With a video of a motion (a toy car, a ball): use video analysis software (Coach, Analise…) to get data, set the scale and export the graph. **[3.2.NC1a]**" },
            { vi: "Lưu ảnh đồ thị + tệp, chia sẻ vào thư mục/nhóm lớp; nhận xét đồ thị của một nhóm khác. **[2.2.NC1a]**", en: "Save the graph image and file, share them in the class folder or group; comment on another group's graph. **[2.2.NC1a]**" }
          ], so: true } ],
          [ { bang: {
              dau: [{ vi: "Đoạn", en: "Part" }, { vi: "Kết quả bảng tính", en: "Spreadsheet result" }],
              hang: [
                [{ vi: "0 – 250 s", en: "0 – 250 s" }, { vi: "v = 4 m/s", en: "v = 4 m/s" }],
                [{ vi: "250 – 300 s", en: "250 – 300 s" }, { vi: "v = (800 − 1 000) / 50 = −4 m/s", en: "v = (800 − 1 000) / 50 = −4 m/s" }]
              ]
            } },
            { p: { vi: "Không có máy tính: vẽ trên giấy kẻ ô, chụp ảnh gửi qua nhóm lớp.", en: "No computer: draw on graph paper, take a photo and send it to the class group." } } ]
        ] }
      ],
      giang: [
        ["Type the data, choose a scatter chart and label the axes.", "Nhập số liệu, chọn biểu đồ phân tán và ghi tên trục."],
        ["The spreadsheet gives the slope. The slope is the velocity.", "Bảng tính cho ra độ dốc. Độ dốc chính là vận tốc."],
        ["Share your graph and give feedback to another group.", "Chia sẻ đồ thị và góp ý cho một nhóm khác."]
      ],
      hoiGV: [["Is your spreadsheet graph the same as your hand-drawn graph?", "Đồ thị bảng tính có giống đồ thị em vẽ tay không?", "It should be the same shape; check the scales (phải cùng dạng; kiểm tra tỉ lệ)."]],
      lenh: [["Save your file with your group's name.", "Lưu tệp bằng tên nhóm."], ["Post your graph in the class group.", "Đăng đồ thị vào nhóm lớp."]],
      tu: [["scatter chart", "/ˈskætə tʃɑːt/", "biểu đồ phân tán"], ["axis title", "/ˈæksɪs ˈtaɪtl/", "tên trục"], ["feedback", "/ˈfiːdbæk/", "góp ý"]],
      meo: "Hoạt động theo năng lực số 3.1.NC1a, 3.2.NC1a, 2.2.NC1a của Phụ lục I/III. Trên lớp: giáo viên làm mẫu 3 phút; học sinh làm theo nhóm nếu có máy, nếu không thì giao về nhà và nộp ảnh/tệp qua nhóm lớp. Hàm SLOPE có trong Excel và Google Trang tính (máy cài tiếng Việt dùng dấu ;). Đã kiểm tra: SLOPE của 6 điểm đầu = 4 m/s. Hết Tiết 1."
    },

    /* ===== 10. II.2 Người bơi: câu 1–3 ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · II. Đồ thị độ dịch chuyển – thời gian trong chuyển động thẳng", en: "Period 2 · II. Displacement–time graphs" },
      tieu: { vi: "2. Sử dụng đồ thị: người bơi (câu 1 – 3)", en: "2. Using a graph: the swimmer (questions 1 – 3)" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai07/do-thi-nguoi-boi.svg", w: 800, h: 430, alt: "Đồ thị d theo t của người bơi: O đến A (25 s, 50 m), A đến B nằm ngang đến 35 s, B đến C đi xuống tới (60 s, 25 m)",
              chu: { vi: "Đồ thị d – t của một người bơi (vẽ lại theo Hình 7.2 SGK).", en: "The d–t graph of a swimmer (redrawn from Figure 7.2)." } } ],
          [ { ds: [
            { vi: "**1.** 25 s đầu: bơi thẳng O → A, không đổi chiều, d = 50 m → mỗi giây bơi **50 : 25 = 2 m**; v = 50 / 25 = **2 m/s**.", en: "**1.** First 25 s: straight from O to A, no turning, d = 50 m → **50 ÷ 25 = 2 m** each second; v = 50 / 25 = **2 m/s**." },
            { vi: "**2.** Đoạn AB nằm ngang: người đó **không bơi** từ giây 25 đến giây 35.", en: "**2.** AB is flat: the swimmer **does not swim** from 25 s to 35 s." },
            { vi: "**3.** Từ giây 35 đến giây 60 (BC đi xuống): bơi **ngược chiều dương**.", en: "**3.** From 35 s to 60 s (BC goes down): swims in the **negative direction**." }
          ], so: false } ]
        ] }
      ],
      giang: [
        ["Read the graph from left to right, like a story.", "Đọc đồ thị từ trái sang phải, như đọc một câu chuyện."],
        ["First the swimmer swims fifty metres, then rests, then swims back.", "Đầu tiên người đó bơi 50 m, rồi nghỉ, rồi bơi ngược lại."]
      ],
      hoiGV: [
        ["How long does the swimmer rest?", "Người đó nghỉ bao lâu?", "35 − 25 = 10 s."],
        ["The pool is 50 m long. Where is the swimmer at 25 s?", "Bể dài 50 m. Lúc 25 s người đó ở đâu?", "At the other end of the pool (ở đầu bên kia của bể)."]
      ],
      lenh: [["Tell the story of the graph to your partner in English.", "Kể câu chuyện của đồ thị cho bạn bên cạnh bằng tiếng Anh."]],
      tu: [["swimmer", "/ˈswɪmə(r)/", "người bơi"], ["rest", "/rest/", "nghỉ"], ["pool", "/puːl/", "bể bơi"]],
      meo: "Theo PowerPoint của thầy, mục “II.2 Sử dụng đồ thị độ dịch chuyển – thời gian” câu 1 – 3 (O – A: 50 m trong 25 s; A → B không bơi từ giây 25 đến 35; từ giây 35 đến 60 bơi ngược chiều dương). Hình 7.2 vẽ lại theo toạ độ dùng trong lời giải PowerPoint. Chi tiết “bể bơi dài 50 m” có trong đề SGK (Hình 7.2 – người bơi trong bể bơi dài 50 m). Lời giải SGK (6 câu + câu hỏi giây 45 – 60) khớp các đáp số trên: 2 m/s; −1 m/s; −25 m, −1 m/s; 25 m, ≈ 0,417 m/s (đối chiếu lời giải SGK trên vietjack.com, 13/12/2026)."
    },

    /* ===== 11. Người bơi: câu 4–7 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Đồ thị độ dịch chuyển – thời gian trong chuyển động thẳng", en: "Period 2 · II. Displacement–time graphs" },
      tieu: { vi: "Người bơi (câu 4 – 7)", en: "The swimmer (questions 4 – 7)" },
      khoi: [
        { ds: [
          { vi: "**4.** 20 s cuối: giây 40 có d₁ = 45 m, giây 60 có d₂ = 25 m → mỗi giây bơi (45 − 25) : 20 = **1 m**; v = (25 − 45) / 20 = **−1 m/s**.", en: "**4.** Last 20 s: at 40 s d₁ = 45 m, at 60 s d₂ = 25 m → **1 m** each second; v = (25 − 45) / 20 = **−1 m/s**." },
          { vi: "**5.** B → C: tại B d₁ = 50 m, t₁ = 35 s; tại C d₂ = 25 m, t₂ = 60 s → Δd = 25 − 50 = **−25 m**; v = −25 / 25 = **−1 m/s**.", en: "**5.** B → C: at B d₁ = 50 m, t₁ = 35 s; at C d₂ = 25 m, t₂ = 60 s → Δd = 25 − 50 = **−25 m**; v = −25 / 25 = **−1 m/s**." },
          { vi: "**6.** Từ giây 45 (d = 40 m) đến giây 60 (d = 25 m): Δt = 15 s, không đổi chiều → s = 15 m, d = −15 m; tốc độ = 15 / 15 = **1 m/s**, vận tốc = **−1 m/s**.", en: "**6.** From 45 s (d = 40 m) to 60 s (d = 25 m): Δt = 15 s, no turning → s = 15 m, d = −15 m; speed = 15 / 15 = **1 m/s**, velocity = **−1 m/s**." },
          { vi: "**7.** Cả quá trình (0 – 60 s): d = **25 m**; v = 25 / 60 ≈ **0,42 m/s**. (Quãng đường: s = 50 + 25 = 75 m.)", en: "**7.** Whole swim (0 – 60 s): d = **25 m**; v = 25 / 60 ≈ **0.42 m/s**. (Distance: s = 50 + 25 = 75 m.)" }
        ] },
        { hoi: {
          cau: { vi: "Tốc độ trung bình của người bơi trong cả 60 s là", en: "The swimmer's average speed over the whole 60 s is" },
          chon: [{ vi: "1,25 m/s", en: "1.25 m/s" }, { vi: "0,42 m/s", en: "0.42 m/s" }, { vi: "2 m/s", en: "2 m/s" }, { vi: "−1 m/s", en: "−1 m/s" }],
          dung: 0,
          giai: { vi: "v_tb = s / t = 75 / 60 = 1,25 m/s (khác vận tốc trung bình 0,42 m/s vì có đổi chiều).", en: "Speed = s / t = 75 / 60 = 1.25 m/s (not the same as the average velocity 0.42 m/s, because the swimmer turns back)." }
        } }
      ],
      giang: [
        ["Read two points on the line. Then use v equals delta d over delta t.", "Đọc hai điểm trên đường. Rồi dùng v = Δd / Δt."],
        ["The velocity is negative because the swimmer swims back.", "Vận tốc âm vì người đó bơi ngược lại."]
      ],
      hoiGV: [["Why is the average velocity (0.42 m/s) smaller than the average speed (1.25 m/s)?", "Vì sao vận tốc trung bình (0,42 m/s) nhỏ hơn tốc độ trung bình (1,25 m/s)?", "The swimmer turns back, so d = 25 m is smaller than s = 75 m (có đổi chiều nên d < s)."]],
      lenh: [["Each group solves one question, then reports.", "Mỗi nhóm giải một câu rồi trình bày."]],
      tu: [["read off", "/riːd ɒf/", "đọc (số liệu trên đồ thị)"], ["whole", "/həʊl/", "toàn bộ"]],
      meo: "Theo PowerPoint của thầy, câu 4 – 7 (giây 40: 45 m, giây 60: 25 m; B → C: Δd = −25 m; giây 45 đến 60: s = 15 m; cả quá trình d = 25 m). Các phép chia bị mất khi đọc PowerPoint, đã tính lại: 1 m, −1 m/s; −1 m/s; 1 m/s và −1 m/s; 25/60 = 0,4167 ≈ 0,42 m/s. Câu trắc nghiệm tốc độ trung bình (75/60 = 1,25 m/s) bổ sung để học sinh phân biệt."
    },

    /* ===== 12. III. Vận tốc và độ dốc ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Vận tốc và đồ thị độ dịch chuyển – thời gian", en: "Period 2 · III. Velocity and the d–t graph" },
      tieu: { vi: "Độ dốc của đồ thị d – t là vận tốc", en: "The gradient of a d–t graph is the velocity" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Câu 8.** Tính hệ số góc (độ dốc) của đường biểu diễn OA ở Hình 7.2, so sánh với vận tốc trong khoảng thời gian này.", en: "**Question 8.** Find the gradient of OA in Figure 7.2 and compare it with the velocity in this time." } },
        { p: { vi: "Độ dốc OA = Δd / Δt = (50 − 0) / (25 − 0) = **2 m/s** = vận tốc ở câu 1 → **độ dốc = v**.", en: "Gradient of OA = Δd / Δt = (50 − 0) / (25 − 0) = **2 m/s** = the velocity in question 1 → **gradient = v**." } },
        { ghiNho: [
          { vi: "**v = Δd / Δt = (d₂ − d₁) / (t₂ − t₁)** = độ dốc của đồ thị d – t.", en: "**v = Δd / Δt = (d₂ − d₁) / (t₂ − t₁)** = the gradient of the d–t graph." },
          { vi: "**Kết luận:** Độ dốc của đồ thị độ dịch chuyển – thời gian trong chuyển động thẳng cho biết **vận tốc** của vật.", en: "**Conclusion:** The gradient of the displacement–time graph of straight-line motion gives the **velocity** of the object." }
          ] },
          { hoi: {
            cau: { vi: "Đồ thị của bạn A (slide 7): độ dốc của đoạn từ 250 s đến 300 s bằng", en: "A's graph (slide 7): the gradient of the part from 250 s to 300 s is" },
            chon: [{ vi: "−4 m/s", en: "−4 m/s" }, { vi: "4 m/s", en: "4 m/s" }, { vi: "0", en: "0" }, { vi: "−200 m/s", en: "−200 m/s" }],
            dung: 0,
            giai: { vi: "(800 − 1 000) / (300 − 250) = −200 / 50 = −4 m/s – đúng bằng vận tốc từ trường đến siêu thị (slide 5).", en: "(800 − 1 000) / (300 − 250) = −200 / 50 = −4 m/s – the same as the velocity from school to the supermarket (slide 5)." }
          } } ],
          [ { hinh: "vl10-bai07/tam-giac-do-doc.svg", w: 800, h: 430, alt: "Đồ thị người bơi với tam giác độ dốc: OA có Δt = 25 s, Δd = 50 m, v = 2 m/s; AB nằm ngang v = 0; BC có Δt = 25 s, Δd = −25 m, v = −1 m/s",
              chu: { vi: "Tam giác độ dốc trên Hình 7.2: độ dốc = Δd / Δt = v.", en: "Gradient triangles on Figure 7.2: gradient = Δd / Δt = v." } } ]
        ] }
      ],
      giang: [
        ["The gradient is rise over run: delta d over delta t.", "Độ dốc là độ tăng theo chiều đứng chia độ tăng theo chiều ngang: Δd chia Δt."],
        ["For a d–t graph, the gradient is the velocity.", "Với đồ thị d – t, độ dốc chính là vận tốc."],
        ["A line going down has a negative gradient, so the velocity is negative.", "Đường đi xuống có độ dốc âm, nên vận tốc âm."]
      ],
      hoiGV: [["What is the gradient of BC? Compare it with question 5.", "Độ dốc của BC bằng bao nhiêu? So sánh với câu 5.", "(25 − 50) / (60 − 35) = −1 m/s, the same as the velocity in question 5 (−1 m/s, bằng vận tốc ở câu 5)."], ["What is the gradient of AB? What does it mean?", "Độ dốc của AB bằng bao nhiêu? Ý nghĩa?", "0 – the swimmer is at rest (bằng 0, người đó đứng yên)."]],
      lenh: [["Draw a gradient triangle on OA.", "Vẽ tam giác độ dốc trên đoạn OA."]],
      tu: [["rise over run", "/raɪz ˈəʊvə rʌn/", "độ tăng đứng / độ tăng ngang"], ["gradient triangle", "/ˈɡreɪdiənt ˈtraɪæŋɡl/", "tam giác độ dốc"]],
      meo: "Theo PowerPoint của thầy, câu 8 và slide “III. Vận tốc và đồ thị độ dịch chuyển – thời gian – KẾT LUẬN: Độ dốc của đồ thị d – t trong chuyển động thẳng cho biết vận tốc chuyển động của vật”. Công thức độ dốc dựng lại theo SGK."
    },

    /* ===== 13. Góc thí nghiệm: mô phỏng và video thật ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment corner" },
      tieu: { vi: "Đồ thị d – t của chuyển động thẳng đều: mô phỏng và video thật", en: "The d–t graph of uniform motion: a simulation and a real video" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Đồ thị chuyển động thẳng (oPhysics), đặt gia tốc a = 0", en: "Motion graphs (oPhysics) with acceleration a = 0" },
              url: "https://ophysics.com/k4.html",
              nguon: "oPhysics – Tom Walsh, miễn phí", kiem: "13/12/2026: WebFetch mở được, mô phỏng “Uniform Acceleration in One Dimension: Motion Graphs” (thanh trượt vị trí đầu, vận tốc đầu, gia tốc; đồ thị x – t, v – t, a – t)",
              ds: [
                { vi: "Đặt vị trí đầu 0 m, gia tốc 0, vận tốc đầu 2 m/s (như người bơi đoạn OA).", en: "Set the initial position to 0 m, the acceleration to 0 and the initial velocity to 2 m/s (like the swimmer on OA)." },
                { vi: "Dự đoán: đồ thị vị trí – thời gian có dạng gì? Sau 5 s vật ở đâu? (d = v·t = 10 m).", en: "Predict: what shape is the position–time graph? Where is the object after 5 s? (d = v·t = 10 m)." },
                { vi: "Chạy, quan sát đường thẳng; đổi vận tốc đầu thành −1 m/s và 0 → đường đi xuống, đường nằm ngang.", en: "Run it and see a straight line; change the initial velocity to −1 m/s and to 0 → a line going down, a flat line." },
                { vi: "Kết luận: độ dốc đồ thị x – t bằng vận tốc đã đặt.", en: "Conclude: the gradient of the x–t graph equals the velocity you set." }
              ],
              ghi: { vi: "Trong mô phỏng, vị trí kí hiệu x (gốc toạ độ tại vị trí đầu thì x = d).", en: "The simulation uses x for position (with the origin at the start, x = d)." }
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Đi bộ trước cảm biến chuyển động để vẽ đồ thị vị trí – thời gian (Flipping Physics)", en: "Walking in front of a motion sensor to make position–time graphs (Flipping Physics)" },
              yt: "Mjnu5ePzXDM",
              nguon: "YouTube – kênh Flipping Physics, miễn phí", kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Understanding and Walking Position as a function of Time Graphs”, tác giả Flipping Physics",
              ds: [
                { vi: "Trước khi xem: người đi xa dần cảm biến đều, đứng yên, đi lại gần thì đồ thị có dạng gì?", en: "Before watching: what does the graph look like when the person walks away steadily, stands still, walks back?" },
                { vi: "Xem video, so sánh với dự đoán: đi lên – nằm ngang – đi xuống; đi nhanh hơn thì đồ thị dốc hơn.", en: "Watch and compare with your prediction: up – flat – down; walking faster gives a steeper line." }
              ],
              ghi: { vi: "Video tiếng Anh: dừng ở mỗi đồ thị để học sinh nói “walking away / standing still / walking back”.", en: "The video is in English: pause at each graph so students can say “walking away / standing still / walking back”." }
            } }
          ]
        ] }
      ],
      giang: [
        ["Now let's see real d–t graphs from a simulation and from a motion sensor.", "Bây giờ ta xem đồ thị d – t thật từ một mô phỏng và từ một cảm biến chuyển động."],
        ["Set the acceleration to zero. Then the velocity stays the same, so the motion is uniform.", "Đặt gia tốc bằng không. Khi đó vận tốc không đổi, chuyển động là thẳng đều."],
        ["Predict the shape of the graph before we press Play.", "Hãy dự đoán dạng đồ thị trước khi bấm chạy."],
        ["In the video, a person walks in front of a sensor. The computer draws the graph at the same time.", "Trong video, một người đi bộ trước cảm biến. Máy tính vẽ đồ thị cùng lúc."]
      ],
      hoiGV: [
        ["With v = 2 m/s, where is the object after 5 s?", "Với v = 2 m/s, sau 5 s vật ở đâu?", "d = v·t = 2 × 5 = 10 m (cách vị trí đầu 10 m theo chiều dương)."],
        ["How should the person walk to make a flat line? A steeper line?", "Người đó phải đi thế nào để đồ thị nằm ngang? Dốc hơn?", "Stand still; walk faster (đứng yên; đi nhanh hơn)."],
        ["What does a line going down mean in the video?", "Trong video, đường đi xuống nghĩa là gì?", "The person walks back towards the sensor – negative velocity (người đi lại gần cảm biến – vận tốc âm)."]
      ],
      lenh: [
        ["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."],
        ["Use your arm to show the graph while you watch.", "Vừa xem vừa dùng tay diễn tả đồ thị."]
      ],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["motion sensor", "/ˈməʊʃn ˈsensə(r)/", "cảm biến chuyển động"], ["initial velocity", "/ɪˈnɪʃl vəˈlɒsəti/", "vận tốc đầu"], ["walk away", "/wɔːk əˈweɪ/", "đi ra xa"]],
      meo: "Slide thêm (sau mục III) để học sinh thấy đồ thị d – t “thật” (Phụ lục I: nhận biết hình dạng đồ thị, mô tả chuyển động đều/đứng yên/chiều dương – âm; vẽ đồ thị từ số liệu đo). Cần mạng: mô phỏng oPhysics mở ở tab mới; video bấm “▶ Mở ngay trên slide”. Mô phỏng có thêm đồ thị v – t và a – t: chỉ cho học sinh để ý đồ thị vị trí, giữ a = 0 (gia tốc học ở Bài 8). Đã tính: 2 m/s · 5 s = 10 m. Video Flipping Physics khá dài, chỉ chiếu đoạn đi bộ vẽ đồ thị. Không có mạng: cho một học sinh đi bộ trước lớp (đi đều – dừng – quay lại), cả lớp vẽ phác đồ thị d – t.",
      them: true
    },

    /* ===== 14. Luyện tập câu 1 ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Luyện tập – Câu 1: Vẽ và đọc đồ thị", en: "Practice – Question 1: Draw and read a graph" },
      khoi: [
        { bang: {
          dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "0", en: "0" }, { vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "3", en: "3" }, { vi: "4", en: "4" }, { vi: "5", en: "5" }],
          hang: [[{ vi: "d (m)", en: "d (m)" }, { vi: "1", en: "1" }, { vi: "3", en: "3" }, { vi: "5", en: "5" }, { vi: "7", en: "7" }, { vi: "7", en: "7" }, { vi: "7", en: "7" }]]
        } },
        { cot: [
          [ { hinh: "vl10-bai07/bai-tap-1.svg", w: 800, h: 430, alt: "Đồ thị d theo t: đi lên thẳng từ 1 m đến 7 m trong 3 s rồi nằm ngang tới 5 s",
              chu: { vi: "a) Đồ thị d – t của xe.", en: "a) The car's d–t graph." } } ],
          [ { ds: [
            { vi: "b) 0 – 3 s: xe chuyển động thẳng (đều) theo chiều dương; 3 – 5 s: xe **đứng yên**.", en: "b) 0 – 3 s: the car moves in a straight line (uniformly) in the positive direction; 3 – 5 s: the car is **at rest**." },
            { vi: "c) 3 s đầu: d = 7 − 1 = 6 m → **v = 6 / 3 = 2 m/s**.", en: "c) First 3 s: d = 7 − 1 = 6 m → **v = 6 / 3 = 2 m/s**." }
          ] } ]
        ] }
      ],
      giang: [
        ["At time zero, the displacement is one metre. Be careful!", "Tại thời điểm 0, độ dịch chuyển đã là 1 m. Cẩn thận nhé!"],
        ["So in the first three seconds, the car moves seven minus one, which is six metres.", "Vậy trong 3 giây đầu, xe dịch chuyển 7 − 1 = 6 m."]
      ],
      hoiGV: [["A student says v = 7 / 3 ≈ 2.3 m/s. What is the mistake?", "Một bạn tính v = 7 / 3 ≈ 2,3 m/s. Sai ở đâu?", "d must be 7 − 1 = 6 m, not 7 m (phải lấy hiệu 7 − 1)."]],
      lenh: [["Draw the graph first, then answer b) and c).", "Vẽ đồ thị trước rồi trả lời câu b, c."]],
      tu: [["describe", "/dɪˈskraɪb/", "mô tả"], ["stop", "/stɒp/", "dừng lại"]],
      meo: "Theo PowerPoint của thầy, “Luyện tập – Câu 1” (bảng d: 1, 3, 5, 7, 7, 7 m; t: 0 – 5 s; đáp án: 0 – 3 s chuyển động thẳng, 3 – 5 s đứng yên; d = 7 − 1 = 6 m). Đã tính lại v = 2 m/s."
    },

    /* ===== 15. Luyện tập câu 2 ===== */
    {
      phut: 7,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Luyện tập – Câu 2: Xe đi rồi quay lại", en: "Practice – Question 2: A car goes and comes back" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai07/bai-tap-2.svg", w: 800, h: 430, alt: "Đồ thị d theo t: 0 đến 2 s đi lên 4 m, 2 đến 4 s nằm ngang, 4 đến 9 s đi xuống tới −1 m, 9 đến 10 s nằm ngang",
              chu: { vi: "Đồ thị d – t của xe (vẽ lại theo lời giải).", en: "The car's d–t graph (redrawn from the answers)." } } ],
          [ { ds: [
            { vi: "a) 0 – 2 s: thẳng đều, chiều dương; 2 – 4 s: đứng yên; 4 – 9 s: thẳng đều **ngược chiều**; 9 – 10 s: dừng lại.", en: "a) 0 – 2 s: uniform, positive direction; 2 – 4 s: at rest; 4 – 9 s: uniform, **negative direction**; 9 – 10 s: stopped." },
            { vi: "b) Giây 2: cách điểm xuất phát 4 m; giây 4: 4 m; giây 8: trở về điểm xuất phát; giây 10: cách 1 m theo chiều âm.", en: "b) At 2 s: 4 m from the start; at 4 s: 4 m; at 8 s: back at the start; at 10 s: 1 m on the negative side." },
            { vi: "c) 0 – 2 s: tốc độ = vận tốc = 4 / 2 = **2 m/s**; 2 – 4 s: **0**; 4 – 8 s: tốc độ = 4 / 4 = **1 m/s**, vận tốc = (0 − 4) / 4 = **−1 m/s**.", en: "c) 0 – 2 s: speed = velocity = 4 / 2 = **2 m/s**; 2 – 4 s: **0**; 4 – 8 s: speed = 4 / 4 = **1 m/s**, velocity = (0 − 4) / 4 = **−1 m/s**." },
            { vi: "d) s = 4 + 4 + 1 = **9 m**; d = **−1 m**. Khác nhau vì xe chuyển động theo **hai chiều**.", en: "d) s = 4 + 4 + 1 = **9 m**; d = **−1 m**. They differ because the car moves in **both directions**." }
          ] } ]
        ] }
      ],
      giang: [
        ["Look at each part of the graph: up, flat, down, flat.", "Nhìn từng đoạn của đồ thị: đi lên, nằm ngang, đi xuống, nằm ngang."],
        ["The distance adds all the pieces. The displacement only looks at the start and the end.", "Quãng đường cộng tất cả các đoạn. Độ dịch chuyển chỉ xét điểm đầu và điểm cuối."]
      ],
      hoiGV: [["At which moment does the car pass its starting point again?", "Ở thời điểm nào xe đi qua lại điểm xuất phát?", "At 8 s (lúc 8 s)."]],
      lenh: [["Work in groups of four. Each student solves one part.", "Nhóm bốn bạn, mỗi bạn giải một ý."]],
      tu: [["starting point", "/ˈstɑːtɪŋ pɔɪnt/", "điểm xuất phát"], ["both directions", "/bəʊθ dəˈrekʃnz/", "cả hai chiều"]],
      meo: "Theo PowerPoint của thầy, “Luyện tập – Câu 2” (đáp án a, b, d giữ đúng; câu c PowerPoint mất công thức, đã tính lại: 2 m/s; 0; 1 m/s và −1 m/s). Đồ thị SGK bị mất khi đọc nên vẽ lại sao cho khớp mọi đáp án của PowerPoint (đoạn 4 – 9 s có v = −1 m/s). PowerPoint ghi “từ giây 4 đến giây 10 chuyển động ngược lại” và “từ giây 9 đến 10 dừng lại” – slide tách rõ 4 – 9 s và 9 – 10 s."
    },

    /* ===== 16. AI: nhận diện mẫu và kiểm chứng ===== */
    {
      phut: 5,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "AI đọc đồ thị: con người kiểm chứng", en: "AI reads a graph: people check it" },
      khoi: [
        { p: { vi: "Đưa bảng số liệu của bạn A (slide 7) cho một trợ lí AI và hỏi: “Mô tả chuyển động và dự báo d tại t = 350 s.” Câu trả lời mẫu (giáo viên soạn để luyện tập):", en: "Give A's data table (slide 7) to an AI assistant and ask: “Describe the motion and predict d at t = 350 s.” A sample answer (written by the teacher for practice):" } },
        { p: { vi: "“Đường xu hướng tuyến tính khớp tốt các điểm, vậy bạn A chuyển động thẳng đều với v ≈ 800 / 300 ≈ 2,67 m/s. Tại t = 350 s: d ≈ (800 / 300) · 350 ≈ 933 m.”", en: "“A linear trendline fits the points well, so A moves uniformly with v ≈ 800 / 300 ≈ 2.67 m/s. At t = 350 s: d ≈ (800 / 300) × 350 ≈ 933 m.”" } },
        { ds: [
          { vi: "Lỗi 1: khớp **một** đường thẳng cho cả hai đoạn. Thực tế có hai đoạn: v = 4 m/s (0 – 250 s) và v = −4 m/s (250 – 300 s). **[NLc]**", en: "Error 1: it fits **one** line to two parts. There are two parts: v = 4 m/s (0 – 250 s) and v = −4 m/s (250 – 300 s). **[NLc]**" },
          { vi: "Lỗi 2: 800 / 300 là vận tốc trung bình cả quá trình, không phải vận tốc của chuyển động đều.", en: "Error 2: 800 / 300 is the average velocity of the whole trip, not the velocity of a uniform motion." },
          { vi: "Lỗi 3: dự báo ngoài dữ liệu – bạn A đã đến siêu thị, có thể dừng lại. Chỉ con người biết bối cảnh để xác thực kết luận. **[NLa]**", en: "Error 3: a prediction outside the data – A has reached the supermarket and may stop. Only people know the context to check the conclusion. **[NLa]**" }
        ] }
      ],
      giang: [
        ["AI is good at finding patterns, but it can choose the wrong pattern.", "AI giỏi nhận ra quy luật, nhưng có thể chọn sai quy luật."],
        ["Look at the graph yourself. Is it one straight line or two?", "Hãy tự nhìn đồ thị. Đó là một đường thẳng hay hai đoạn?"],
        ["A prediction outside the data needs a human check.", "Dự báo ngoài vùng dữ liệu cần con người kiểm tra."]
      ],
      hoiGV: [
        ["Which conclusion of the AI can you check with the gradient?", "Kết luận nào của AI em kiểm tra được bằng độ dốc?", "The velocity: slopes are 4 m/s and −4 m/s, not 2.67 m/s (vận tốc từng đoạn)."],
        ["Who is responsible for the final answer: the AI or you?", "Ai chịu trách nhiệm về đáp án cuối cùng: AI hay em?", "We are (chúng ta)."]
      ],
      lenh: [["Find the mistakes in the AI answer.", "Tìm lỗi sai trong câu trả lời của AI."]],
      tu: [["trendline", "/ˈtrendlaɪn/", "đường xu hướng"], ["prediction", "/prɪˈdɪkʃn/", "dự báo"], ["context", "/ˈkɒntekst/", "bối cảnh"]],
      meo: "Theo mục tiêu tích hợp AI của Phụ lục I/III (nhận diện mẫu, dự báo xu hướng chuyển động từ dữ liệu đồ thị) và khung 3439 NLc (đánh giá hiệu quả của AI khi vẽ, khớp hàm), NLa (vai trò của con người xác thực kết luận AI). Câu trả lời “AI” là mẫu do giáo viên soạn có cài lỗi – không cần mạng. Nếu có mạng: cho học sinh hỏi một trợ lí AI thật và đối chiếu với độ dốc tính được ở slide 9. Đã tính: 800/300 = 2,667; (800/300) · 350 = 933,3 ≈ 933 m."
    },

    /* ===== 17. Hộp quà bí mật ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Đồ thị d – t của chuyển động thẳng đều có dạng gì?", en: "What shape is the d–t graph of uniform motion?" },
              chon: ["đoạn thẳng / a straight line", "đường cong / a curve", "đường tròn / a circle"], dung: 0,
              dap: { vi: "Đoạn thẳng (d = v·t).", en: "A straight line (d = v·t)." } },
            { cau: { vi: "Đồ thị d – t đi qua (2 s; 3 m) và (6 s; 11 m). Vận tốc là", en: "A d–t graph goes through (2 s, 3 m) and (6 s, 11 m). The velocity is" },
              chon: ["2 m/s", "1,83 m/s / 1.83 m/s", "4 m/s", "8 m/s"], dung: 0,
              dap: { vi: "v = (11 − 3) / (6 − 2) = 8 / 4 = 2 m/s.", en: "v = (11 − 3) ÷ (6 − 2) = 8 ÷ 4 = 2 m/s." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đồ thị d – t đi xuống cho biết điều gì?", en: "What does a d–t graph going down tell us?" },
              dap: { vi: "Vật chuyển động ngược chiều dương, v < 0.", en: "The object moves in the negative direction, v < 0." } },
            { cau: { vi: "Từ t = 10 s đến t = 30 s, d giảm từ 60 m xuống 20 m. Tính vận tốc.", en: "From t = 10 s to t = 30 s, d falls from 60 m to 20 m. Find the velocity." },
              dap: { vi: "v = (20 − 60) / (30 − 10) = −2 m/s.", en: "v = (20 − 60) ÷ (30 − 10) = −2 m/s." } },
            { cau: { vi: "Hai đường thẳng đi lên trên cùng đồ thị d – t, đường A dốc hơn đường B. Vật nào nhanh hơn?", en: "Two lines go up on the same d–t graph; line A is steeper than line B. Which object is faster?" },
              chon: ["A", "B", "Như nhau / The same"], dung: 0,
              dap: { vi: "A – đồ thị càng dốc, vận tốc càng lớn.", en: "A – the steeper the line, the bigger the velocity." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: v = Δd / Δt", en: "Read aloud in English: v = Δd / Δt" },
              dap: { vi: "“The velocity equals delta d over delta t.”", en: "“The velocity equals delta d over delta t.”" } }
          ]
        } }
      ],
      giang: [
        ["It's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have twenty seconds to discuss with your team.", "Các em có 20 giây để bàn với đội."]],
      tu: [["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Có hộp may mắn giống ô may mắn của “Vòng quay may mắn” trong PowerPoint. Số liệu là ví dụ minh hoạ, đã tính lại (8/4 = 2 m/s; −40/20 = −2 m/s)."
    },

    /* ===== 18. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["displacement–time graph", "đồ thị độ dịch chuyển – thời gian"],
            ["gradient", "độ dốc"],
            ["straight-line motion", "chuyển động thẳng"],
            ["uniform motion", "chuyển động đều"],
            ["at rest", "đứng yên"],
            ["horizontal axis", "trục hoành"],
            ["vertical axis", "trục tung"],
            ["trendline", "đường xu hướng"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does the gradient of a d–t graph tell us?", "Độ dốc của đồ thị d – t cho biết gì?", "The velocity (vận tốc)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Mỗi đội cử 1 bạn lên ghép; đội ghép nhanh và đọc đúng được cộng điểm."
    },

    /* ===== 19. Đúng hay sai (thêm) ===== */
    {
      them: true, phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Độ dốc của đồ thị d – t cho biết vận tốc của vật.", en: "The gradient of a d–t graph gives the velocity.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Đoạn đồ thị d – t nằm ngang nghĩa là vật chuyển động đều rất nhanh.", en: "A flat part of a d–t graph means the object moves very fast.", dung: false,
              giai: { vi: "Sai. Nằm ngang: vật đứng yên, v = 0.", en: "False. Flat: the object is at rest, v = 0." } },
            { vi: "Đồ thị d – t đi xuống thì vận tốc âm.", en: "If a d–t graph goes down, the velocity is negative.", dung: true,
              giai: { vi: "Đúng, vật chuyển động ngược chiều dương.", en: "True, the object moves in the negative direction." } },
            { vi: "Từ đồ thị d – t ta luôn đọc được quãng đường bằng tung độ điểm cuối.", en: "On a d–t graph, the distance always equals the final value of d.", dung: false,
              giai: { vi: "Sai. Nếu vật đổi chiều, quãng đường phải cộng từng đoạn (ví dụ Câu 2: s = 9 m, d = −1 m).", en: "False. If the object turns back, add up each part (Question 2: s = 9 m, d = −1 m)." } },
            { vi: "Chuyển động thẳng đều có d = v·t, giống hàm số y = a·x.", en: "Uniform motion has d = v·t, like the function y = a·x.", dung: true,
              giai: { vi: "Đúng.", en: "True." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ."
    },

    /* ===== 20. Tổng kết và nhiệm vụ về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Chuyển động thẳng là chuyển động có quỹ đạo là đường thẳng; tốc độ = độ lớn vận tốc, s = |d| chỉ khi không đổi chiều.", en: "Straight-line motion has a straight path; speed = magnitude of velocity and s = |d| only without turning back." },
          { vi: "Đồ thị d – t trong chuyển động thẳng đều có dạng **đoạn thẳng**: đi lên v > 0, nằm ngang v = 0, đi xuống v < 0.", en: "The d–t graph of uniform motion is a **straight line**: up v > 0, flat v = 0, down v < 0." },
          { vi: "**Độ dốc của đồ thị d – t = vận tốc**: v = Δd / Δt.", en: "**Gradient of the d–t graph = velocity**: v = Δd / Δt." }
        ] },
        { p: { vi: "**Về nhà (vận dụng):** Dựa vào bảng sau:", en: "**Homework:** Use this table:" } },
        { bang: {
          dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "0", en: "0" }, { vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "3", en: "3" }, { vi: "4", en: "4" }, { vi: "5", en: "5" }],
          hang: [[{ vi: "v (m/s)", en: "v (m/s)" }, { vi: "0", en: "0" }, { vi: "5", en: "5" }, { vi: "10", en: "10" }, { vi: "15", en: "15" }, { vi: "20", en: "20" }, { vi: "25", en: "25" }]]
        } },
        { ds: [
          { vi: "a) Vẽ đồ thị vận tốc – thời gian. b) Mô tả chuyển động (nhanh dần/chậm dần; đều/không đều). c) So sánh độ biến đổi vận tốc trong 1 s bất kì, trong 3 s đầu, trong 5 s.", en: "a) Draw the velocity–time graph. b) Describe the motion (speeding up or slowing down; steady or not). c) Compare the change in velocity in any 1 s, in the first 3 s and in 5 s." },
          { vi: "Học bài, làm bài tập SGK; xem trước Bài 8. Chuyển động biến đổi.", en: "Revise, do the textbook exercises and read Lesson 8 (non-uniform motion and acceleration)." }
        ] }
      ],
      giang: [
        ["Let's sum up. The gradient of a d–t graph is the velocity.", "Cùng tổng kết. Độ dốc của đồ thị d – t là vận tốc."],
        ["For homework, draw a velocity–time graph. It will lead us to Lesson 8.", "Về nhà, các em vẽ đồ thị vận tốc – thời gian. Nó dẫn ta tới Bài 8."],
        ["Thank you, class. See you next time!", "Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [["In the homework table, how much does v change every second?", "Trong bảng về nhà, mỗi giây v thay đổi bao nhiêu?", "5 m/s every second (tăng 5 m/s mỗi giây)."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["velocity–time graph", "/vəˈlɒsəti taɪm ɡrɑːf/", "đồ thị vận tốc – thời gian"], ["speed up", "/spiːd ʌp/", "nhanh dần"]],
      meo: "Theo PowerPoint của thầy, slide “Kết luận” và “Vận dụng – Nhiệm vụ” (bảng v – t: 0, 5, 10, 15, 20, 25 m/s; xem trước Bài 8). Đáp án gợi ý: chuyển động nhanh dần đều; mỗi 1 s vận tốc tăng 5 m/s, 3 s đầu tăng 15 m/s, 5 s tăng 25 m/s → vận tốc tăng đều theo thời gian."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 8. Chuyển động biến đổi. Gia tốc.", en: "See you in Lesson 8. Non-uniform motion. Acceleration." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
