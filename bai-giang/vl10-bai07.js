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
     cùng nội dung ôn tập. */
window.BAI_GIANG = {
  ma: "vl10-bai07",
  tomTat: "../#/bai/bai-7-do-thi-do-dich-chuyen-thoi-gian",
  tieuDe: { vi: "Bài 7. Đồ thị độ dịch chuyển – thời gian", en: "Lesson 7. Displacement–time graphs" },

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
      meo: "Bài 2 tiết (Phụ lục III: tuần 6). Tiết 1: khởi động (ô chữ ôn Bài 4–5), I. Chuyển động thẳng (Câu 1 – bạn A), II.1 Cách vẽ đồ thị d – t, dạng đồ thị, hoạt động vẽ đồ thị bằng bảng tính (slide 1–9). Tiết 2: II.2 Sử dụng đồ thị (người bơi – 8 câu hỏi), III. Vận tốc và độ dốc, luyện tập câu 1–2, hoạt động AI, trò chơi, củng cố, nhiệm vụ về nhà (slide 10–19). Tiến trình bám theo PowerPoint của thầy (mục I, II, III)."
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
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 3.1.NC1a, 3.2.NC1a, 2.2.NC1a; mục tiêu AI: nhận diện mẫu và dự báo xu hướng từ dữ liệu đồ thị; khung 3439 NLc, NLa). Thực hiện ở slide 9 (vẽ đồ thị bằng bảng tính, chia sẻ) và slide 15 (kiểm chứng kết luận của AI)."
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
        ["Is the size of the instantaneous velocity equal to the instantaneous speed?", "Độ lớn vận tốc tức thời có bằng tốc độ tức thời không?", "Yes (có, bằng nhau)."],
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
          { vi: "Tốc độ bằng độ lớn vận tốc, quãng đường bằng độ lớn độ dịch chuyển **chỉ khi** vật chuyển động thẳng, không đổi chiều.", en: "Speed = size of velocity and distance = size of displacement **only when** the object moves in a straight line without turning back." }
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
      meo: "Theo PowerPoint của thầy, mục “II.2 Sử dụng đồ thị độ dịch chuyển – thời gian” câu 1 – 3 (O – A: 50 m trong 25 s; A → B không bơi từ giây 25 đến 35; từ giây 35 đến 60 bơi ngược chiều dương). Hình 7.2 vẽ lại theo toạ độ dùng trong lời giải PowerPoint. Chi tiết “bể dài 50 m” là giả thiết minh hoạ cho câu hỏi học sinh."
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
        { p: { vi: "**Câu 8.** Tính hệ số góc (độ dốc) của đường biểu diễn OA ở Hình 7.2, so sánh với vận tốc trong khoảng thời gian này.", en: "**Question 8.** Find the gradient of OA in Figure 7.2 and compare it with the velocity in this time." } },
        { p: { vi: "Độ dốc OA = Δd / Δt = (50 − 0) / (25 − 0) = **2 m/s** = vận tốc ở câu 1 → **độ dốc = v**.", en: "Gradient of OA = Δd / Δt = (50 − 0) / (25 − 0) = **2 m/s** = the velocity in question 1 → **gradient = v**." } },
        { ghiNho: [
          { vi: "**v = Δd / Δt = (d₂ − d₁) / (t₂ − t₁)** = độ dốc của đồ thị d – t.", en: "**v = Δd / Δt = (d₂ − d₁) / (t₂ − t₁)** = the gradient of the d–t graph." },
          { vi: "**Kết luận:** Độ dốc của đồ thị độ dịch chuyển – thời gian trong chuyển động thẳng cho biết **vận tốc** của vật.", en: "**Conclusion:** The gradient of the displacement–time graph of straight-line motion gives the **velocity** of the object." }
        ] },
        { hoi: {
          cau: { vi: "Độ dốc của đoạn BC (Hình 7.2) bằng", en: "The gradient of BC (Figure 7.2) is" },
          chon: [{ vi: "−1 m/s", en: "−1 m/s" }, { vi: "1 m/s", en: "1 m/s" }, { vi: "0", en: "0" }, { vi: "2 m/s", en: "2 m/s" }],
          dung: 0,
          giai: { vi: "(25 − 50) / (60 − 35) = −25 / 25 = −1 m/s – đúng bằng vận tốc ở câu 5.", en: "(25 − 50) / (60 − 35) = −25 / 25 = −1 m/s – the same as the velocity in question 5." }
        } }
      ],
      giang: [
        ["The gradient is rise over run: delta d over delta t.", "Độ dốc là độ tăng theo chiều đứng chia độ tăng theo chiều ngang: Δd chia Δt."],
        ["For a d–t graph, the gradient is the velocity.", "Với đồ thị d – t, độ dốc chính là vận tốc."]
      ],
      hoiGV: [["What is the gradient of AB? What does it mean?", "Độ dốc của AB bằng bao nhiêu? Ý nghĩa?", "0 – the swimmer is at rest (bằng 0, người đó đứng yên)."]],
      lenh: [["Draw a gradient triangle on OA.", "Vẽ tam giác độ dốc trên đoạn OA."]],
      tu: [["rise over run", "/raɪz ˈəʊvə rʌn/", "độ tăng đứng / độ tăng ngang"], ["gradient triangle", "/ˈɡreɪdiənt ˈtraɪæŋɡl/", "tam giác độ dốc"]],
      meo: "Theo PowerPoint của thầy, câu 8 và slide “III. Vận tốc và đồ thị độ dịch chuyển – thời gian – KẾT LUẬN: Độ dốc của đồ thị d – t trong chuyển động thẳng cho biết vận tốc chuyển động của vật”. Công thức độ dốc dựng lại theo SGK."
    },

    /* ===== 13. Luyện tập câu 1 ===== */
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

    /* ===== 14. Luyện tập câu 2 ===== */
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

    /* ===== 15. AI: nhận diện mẫu và kiểm chứng ===== */
    {
      phut: 5,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "AI đọc đồ thị: con người kiểm chứng", en: "AI reads a graph: people check it" },
      khoi: [
        { p: { vi: "Đưa bảng số liệu của bạn A (slide 7) cho một trợ lí AI và hỏi: “Mô tả chuyển động và dự báo d tại t = 350 s.” Câu trả lời mẫu (giáo viên soạn để luyện tập):", en: "Give A's data table (slide 7) to an AI assistant and ask: “Describe the motion and predict d at t = 350 s.” A sample answer (written by the teacher for practice):" } },
        { p: { vi: "“Đường xu hướng tuyến tính khớp tốt các điểm, vậy bạn A chuyển động thẳng đều với v ≈ 800 / 300 ≈ 2,67 m/s. Tại t = 350 s: d ≈ 2,67 · 350 ≈ 933 m.”", en: "“A linear trendline fits the points well, so A moves uniformly with v ≈ 800 / 300 ≈ 2.67 m/s. At t = 350 s: d ≈ 2.67 × 350 ≈ 933 m.”" } },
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
      meo: "Theo mục tiêu tích hợp AI của Phụ lục I/III (nhận diện mẫu, dự báo xu hướng chuyển động từ dữ liệu đồ thị) và khung 3439 NLc (đánh giá hiệu quả của AI khi vẽ, khớp hàm), NLa (vai trò của con người xác thực kết luận AI). Câu trả lời “AI” là mẫu do giáo viên soạn có cài lỗi – không cần mạng. Nếu có mạng: cho học sinh hỏi một trợ lí AI thật và đối chiếu với độ dốc tính được ở slide 9. Đã tính: 800/300 = 2,667; 2,67 · 350 = 934,5 ≈ 933 m (dùng 800/300 · 350 = 933,3)."
    },

    /* ===== 16. Hộp quà bí mật ===== */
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

    /* ===== 17. Củng cố: ghép thẻ ===== */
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

    /* ===== 18. Đúng hay sai (thêm) ===== */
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

    /* ===== 19. Tổng kết và nhiệm vụ về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Chuyển động thẳng là chuyển động có quỹ đạo là đường thẳng; tốc độ = độ lớn vận tốc, s = |d| chỉ khi không đổi chiều.", en: "Straight-line motion has a straight path; speed = size of velocity and s = |d| only without turning back." },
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
          { vi: "Học bài, làm bài tập SGK; xem trước Bài 8. Chuyển động biến đổi.", en: "Revise, do the textbook exercises and read Lesson 8 (changing motion)." }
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
