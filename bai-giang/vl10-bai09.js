/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 9. Chuyển động thẳng biến đổi đều
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 9 Chuyen dong thang bien doi deu.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10 KNTT;
     mọi đề bài lấy đúng chữ trong PowerPoint, mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 8;
     năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1b; mục tiêu tích hợp AI (mô hình AI dự báo vị trí, vận tốc); khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-chuyen-dong-bien-doi-deu.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b08-nhanh-cham-dan.svg (chiều của a⃗ và v⃗), ../bai/hinh/vl10-b09-do-thi-v-t.svg;
   hình mới tự vẽ trong thư mục vl10-bai09/ (vẽ lại Hình 9.1, 9.2, 9.3b, 9.4, 9.5 của SGK theo số liệu/lời giải trong
   PowerPoint – sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Hình mở bài (ô tô và vận động viên, PHT số 1 Câu 3): hình và số liệu bị mất (PowerPoint chỉ còn "10 km/h = 25/9 m/s")
     → slide dùng SỐ LIỆU MINH HOẠ (ô tô tăng 10 km/h mỗi giây; người chạy giảm 1 m/s mỗi giây).
   - Hình 9.2 (bạn đi trong siêu thị): giá trị vận tốc (1 m/s; −0,5 m/s) là MINH HOẠ, vẽ khớp với lời mô tả trong PowerPoint.
   - Hình 9.4: PowerPoint ghi "từ giây 4 đến 6: tăng tốc với vận tốc −2 m/s; 6–9 s: đều với −2 m/s" nhưng lại tính
     d₃ = −4·3 = −12 m. Slide dùng v = −4 m/s cho 6–9 s (khớp d₃ = −12 m và đồ thị là một đoạn thẳng từ 0 đến 6 s,
     a = −2 m/s²). Thầy/cô đối chiếu Hình 9.4 SGK.
   - Hình 9.5 (chó con): mô tả trong PowerPoint có chỗ gõ nhầm ("từ giây 4 đến giây 8 dừng lại", "a = (0−3)/(7−4) = 2/2");
     slide sửa theo đồ thị: 7–8 s đứng yên, a = −1 m/s².
   - Trò khởi động: PowerPoint là trò "Đào vàng"; ở đây chuyển thành Hộp quà 6 hộp (4 câu của PowerPoint + 2 hộp vàng).
   - Số liệu đo vị trí xe trong hoạt động AI dự báo (slide 16) là SỐ LIỆU MINH HOẠ. */
window.BAI_GIANG = {
  ma: "vl10-bai09",
  tomTat: "../#/bai/bai-9-chuyen-dong-thang-bien-doi-deu",
  tieuDe: { vi: "Bài 9. Chuyển động thẳng biến đổi đều", en: "Lesson 9. Uniformly accelerated linear motion" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương II. Động học", en: "Chapter 2. Kinematics" },
      tieu: { vi: "Bài 9. Chuyển động thẳng biến đổi đều", en: "Lesson 9. Uniformly accelerated linear motion" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 8 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 8 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 9: uniformly accelerated linear motion.", "Hôm nay chúng ta học Bài 9: Chuyển động thẳng biến đổi đều."],
        ["The velocity changes by the same amount every second. That makes it easy to predict the motion.", "Vận tốc thay đổi một lượng như nhau mỗi giây. Nhờ vậy ta dễ dàng dự đoán chuyển động."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 9, please.", "Các em mở sách đến Bài 9."],
        ["Take out your notebooks, a ruler and a calculator.", "Các em lấy vở, thước và máy tính cầm tay ra."]
      ],
      tu: [["uniformly accelerated motion", "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd ˈməʊʃn/", "chuyển động biến đổi đều"], ["linear", "/ˈlɪniə(r)/", "thẳng"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 8). Tiết 1: khởi động (Đào vàng → hộp quà), PHT số 1, I. Gia tốc của chuyển động thẳng biến đổi đều, II. Vận tốc tức thời, III. Đồ thị v – t, PHT số 4 (siêu thị), hoạt động năng lực số (slide 1–10). Tiết 2: IV. Độ dịch chuyển (đồ thị, công thức, phương trình chuyển động), PHT số 2 Câu 4, luyện tập (chó con, vận động viên xe đạp), AI dự báo, vận dụng, củng cố (slide 11–21). Hộp quà luyện tập và Đúng/Sai là phần thêm. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Nêu được định nghĩa vận tốc tức thời; lấy ví dụ thực tế về chuyển động thẳng nhanh dần đều, chậm dần đều.", en: "Define instantaneous velocity; give real examples of uniform speeding up and uniform slowing down." },
          { vi: "Rút ra công thức a = Δv / Δt; nêu đặc điểm của vectơ gia tốc trong chuyển động nhanh dần đều, chậm dần đều.", en: "Derive a = Δv / Δt; describe the acceleration vector when an object speeds up or slows down uniformly." },
          { vi: "Hệ thống công thức: v = v₀ + at; d = v₀t + ½at²; x = x₀ + v₀t + ½at²; v² − v₀² = 2ad.", en: "Use the equations: v = v₀ + at; d = v₀t + ½at²; x = x₀ + v₀t + ½at²; v² − v₀² = 2ad." },
          { vi: "Vẽ, nhận dạng đồ thị v – t; tính độ dịch chuyển bằng diện tích dưới đồ thị v – t.", en: "Draw and read v–t graphs; find displacement from the area under a v–t graph." }
        ], so: true },
        { p: { vi: "**Năng lực**: phân biệt các loại chuyển động biến đổi đều qua vectơ gia tốc; chọn công thức phù hợp với từng tình huống; viết biểu thức vận tốc từ đồ thị v – t và ngược lại.", en: "**Skills**: tell the kinds of uniformly accelerated motion by the acceleration vector; choose the right equation for each situation; write the velocity equation from a v–t graph and the other way round." } },
        { p: { vi: "**Phẩm chất**: hứng thú, tự giác; liên hệ chuyển động trong đời sống (xe cộ, máy bay tăng tốc); cẩn thận, trung thực khi xử lí số liệu.", en: "**Attitudes**: be keen and independent; link motion to real life (cars and planes speeding up); be careful and honest with data." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["You will learn four equations of motion and how to use a v–t graph.", "Các em sẽ học bốn công thức chuyển động và cách dùng đồ thị v – t."]
      ],
      hoiGV: [["What does “uniformly” mean?", "“Uniformly” (đều) nghĩa là gì?", "In the same way all the time – here: the same change in velocity every second (thay đổi đều)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["equations of motion", "/ɪˈkweɪʒnz əv ˈməʊʃn/", "các công thức chuyển động"], ["velocity–time graph", "/vəˈlɒsəti taɪm ɡrɑːf/", "đồ thị vận tốc – thời gian"]],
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
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm, lọc thông tin, hình ảnh, video về chuyển động nhanh dần đều thực tế (máy bay cất cánh, xe tăng tốc).", en: "Search for and filter information, pictures and videos of real uniform speeding up (a plane taking off, a car speeding up)." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Chọn và dùng phần mềm mô phỏng chuyển động để nhận ra chiều của vectơ gia tốc khi nhanh dần đều, chậm dần đều.", en: "Choose and use motion simulation software to see the direction of the acceleration vector when speeding up or slowing down uniformly." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Thiết kế sơ đồ tư duy số hoặc slide trình bày các công thức chuyển động thẳng biến đổi đều.", en: "Design a digital mind map or slides about the equations of uniformly accelerated motion." }],
            [{ vi: "AI", en: "AI" }, { vi: "Dùng mô hình dự báo (Predictive AI) xác định vị trí, vận tốc của vật ở các thời điểm tương lai theo quy luật biến đổi đều.", en: "Use a predictive model (predictive AI) to find the future position and velocity of an object that accelerates uniformly." }],
            [{ vi: "NLc", en: "NLc" }, { vi: "Tuỳ chỉnh mô hình mô phỏng có sẵn để dự đoán toạ độ x; dùng công cụ AI hỗ trợ học tập để kiểm chứng các công thức.", en: "Customise a ready-made simulation model to predict the coordinate x; use AI study tools to check the equations." }],
            [{ vi: "NLd", en: "NLd" }, { vi: "Kiểm thử, điều chỉnh tham số (v₀, a) của mô hình để kết quả khớp với thực tế.", en: "Test the model and adjust its parameters (v₀, a) until the results match reality." }]
          ]
        } }
      ],
      giang: [
        ["Today we will also build a small prediction model in a spreadsheet.", "Hôm nay chúng ta còn xây dựng một mô hình dự báo nhỏ trên bảng tính."],
        ["A model is good only if it matches real data.", "Một mô hình chỉ tốt khi khớp với số liệu thực tế."]
      ],
      hoiGV: [["How can a map app predict when you will arrive?", "Ứng dụng bản đồ dự đoán giờ em đến nơi bằng cách nào?", "It uses your speed and the distance – a model (dùng tốc độ và quãng đường – một mô hình)."]],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["predict", "/prɪˈdɪkt/", "dự đoán, dự báo"], ["parameter", "/pəˈræmɪtə(r)/", "tham số"], ["mind map", "/maɪnd mæp/", "sơ đồ tư duy"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 10 (tìm kiếm, mô phỏng), slide 16 (mô hình dự báo), slide 18 (sơ đồ tư duy số – giao về nhà)."
    },

    /* ===== 4. Khởi động: Đào vàng → hộp quà ===== */
    {
      phut: 6,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi: Đào vàng – ôn Bài 8", en: "Game: Gold digging – review Lesson 8" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Thế nào là chuyển động biến đổi?", en: "What is non-uniform motion?" },
              dap: { vi: "Là chuyển động có vận tốc thay đổi.", en: "It is motion with a changing velocity." } },
            { qua: { vi: "Cục vàng to! Đội em được +2 điểm mà không cần trả lời.", en: "A big gold nugget! Your team gets two points without answering." } },
            { cau: { vi: "Đại lượng nào đặc trưng cho sự biến thiên nhanh, chậm của vận tốc? Kí hiệu và đơn vị?", en: "Which quantity describes how fast the velocity changes? Its symbol and unit?" },
              dap: { vi: "Gia tốc; kí hiệu a; đơn vị m/s².", en: "Acceleration; symbol a; unit m/s²." } },
            { cau: { vi: "Nêu một ví dụ vật chuyển động có tốc độ liên tục thay đổi.", en: "Give an example of an object whose speed keeps changing." },
              dap: { vi: "Xe bắt đầu chuyển động, tốc độ tăng dần (hoặc xe hãm phanh vào bến).", en: "A car starts to move and its speed increases (or a bus brakes at a stop)." } },
            { qua: { vi: "Cục vàng to! Đội em được +2 điểm mà không cần trả lời.", en: "A big gold nugget! Your team gets two points without answering." } },
            { cau: { vi: "Một ô tô cứ mỗi giây tăng thêm 10 km/h; một vận động viên cứ mỗi giây giảm 1 m/s. Hai chuyển động giống và khác nhau thế nào?", en: "A car goes 10 km/h faster every second; a runner goes 1 m/s slower every second. How are the two motions alike and different?" },
              dap: { vi: "Giống: vận tốc thay đổi những lượng bằng nhau sau những khoảng thời gian bằng nhau. Khác: ô tô nhanh dần, vận động viên chậm dần.", en: "Alike: the velocity changes by equal amounts in equal times. Different: the car speeds up, the runner slows down." } }
          ]
        } }
      ],
      giang: [
        ["Let's dig for gold! Choose a box. Two boxes have gold nuggets.", "Cùng đào vàng! Chọn một hộp. Hai hộp có cục vàng."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["Let's divide the class into two teams.", "Cả lớp chia thành hai đội."]],
      tu: [["gold", "/ɡəʊld/", "vàng"], ["dig", "/dɪɡ/", "đào"]],
      meo: "Theo PowerPoint của thầy, trò “Đào vàng” (các ô 20$, 50$, 100$, 150$; câu hỏi ôn Bài 8 và câu “hình ô tô, người… giống, khác nhau”). Ở đây chuyển thành 6 hộp (4 câu của PowerPoint + 2 hộp vàng); câu hình ô tô – người dùng số liệu minh hoạ vì hình bị mất. Hộp 6 dẫn vào bài."
    },

    /* ===== 5. PHT số 1 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Gia tốc", en: "Period 1 · I. Acceleration" },
      tieu: { vi: "Phiếu học tập số 1 – Câu 3: Tính gia tốc", en: "Worksheet 1 – Q3: Find the acceleration" },
      khoi: [
        { p: { vi: "Vận tốc của ô tô và vận động viên sau những khoảng thời gian bằng nhau (số liệu minh hoạ):", en: "The velocity of a car and a runner after equal time intervals (illustrative data):" } },
        { bang: {
          dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "0", en: "0" }, { vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "3", en: "3" }],
          hang: [
            [{ vi: "Ô tô (km/h)", en: "Car (km/h)" }, { vi: "0", en: "0" }, { vi: "10", en: "10" }, { vi: "20", en: "20" }, { vi: "30", en: "30" }],
            [{ vi: "Vận động viên (m/s)", en: "Runner (m/s)" }, { vi: "5", en: "5" }, { vi: "4", en: "4" }, { vi: "3", en: "3" }, { vi: "2", en: "2" }]
          ]
        } },
        { ds: [
          { vi: "Ô tô: mỗi giây Δv = 10 km/h = 25/9 m/s → a = 25/9 ≈ **2,78 m/s²** (không đổi).", en: "Car: every second Δv = 10 km/h = 25/9 m/s → a = 25/9 ≈ **2.78 m/s²** (constant)." },
          { vi: "Vận động viên: mỗi giây Δv = −1 m/s → a = **−1 m/s²** (không đổi).", en: "Runner: every second Δv = −1 m/s → a = **−1 m/s²** (constant)." },
          { vi: "Gia tốc không đổi → cả hai đều là **chuyển động thẳng biến đổi đều**.", en: "The acceleration is constant → both are **uniformly accelerated linear motion**." }
        ] }
      ],
      giang: [
        ["Look at the table. The car's velocity increases by ten kilometres per hour every second.", "Nhìn bảng. Vận tốc ô tô tăng 10 km/h mỗi giây."],
        ["The runner's velocity decreases by one metre per second every second.", "Vận tốc của vận động viên giảm 1 m/s mỗi giây."],
        ["In both cases, the acceleration does not change.", "Trong cả hai trường hợp, gia tốc không đổi."]
      ],
      hoiGV: [
        ["What is ten kilometres per hour in metres per second?", "10 km/h bằng bao nhiêu m/s?", "10 ÷ 3.6 = 25/9 ≈ 2.78 m/s."],
        ["Is the acceleration the same in every second?", "Gia tốc trong mỗi giây có như nhau không?", "Yes – it is constant (có, không đổi)."]
      ],
      lenh: [["Work in pairs.", "Làm việc theo cặp."]],
      tu: [["constant", "/ˈkɒnstənt/", "không đổi"], ["runner", "/ˈrʌnə(r)/", "người chạy, vận động viên chạy"]],
      meo: "Theo PowerPoint của thầy, “PHT số 1 – Câu 3” (tính gia tốc của ô tô, người chạy trong hình; “10 km/h = 25/9 m/s”; kết luận: là chuyển động thẳng biến đổi đều). Hình gốc bị mất → SỐ LIỆU MINH HOẠ; thầy/cô thay bằng số liệu hình SGK nếu khác. Đã tính lại 10 : 3,6 = 2,777… ≈ 2,78 m/s²."
    },

    /* ===== 6. I. Định nghĩa, vectơ gia tốc ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Gia tốc", en: "Period 1 · I. Acceleration" },
      tieu: { vi: "I. Gia tốc của chuyển động thẳng biến đổi đều", en: "I. Acceleration in uniformly accelerated linear motion" },
      khoi: [
        { cot: [
          [ { ghiNho: [
              { vi: "**Chuyển động thẳng biến đổi đều**: quỹ đạo thẳng, độ lớn vận tốc tăng đều hoặc giảm đều theo thời gian.", en: "**Uniformly accelerated linear motion**: a straight path; the size of the velocity increases or decreases at a steady rate." },
              { vi: "Nhanh dần đều: độ lớn vận tốc **tăng đều**; chậm dần đều: độ lớn vận tốc **giảm đều**.", en: "Uniform speeding up: the size of the velocity **increases steadily**; uniform slowing down: it **decreases steadily**." },
              { vi: "Gia tốc **không đổi** theo thời gian: **a = Δv / Δt = hằng số**.", en: "The acceleration is **constant**: **a = Δv / Δt = constant**." }
            ] },
            { ds: [
              { vi: "Nhanh dần đều: a⃗ **cùng chiều** v⃗ (a·v > 0).", en: "Uniform speeding up: a⃗ **in the same direction as** v⃗ (a·v > 0)." },
              { vi: "Chậm dần đều: a⃗ **ngược chiều** v⃗ (a·v < 0).", en: "Uniform slowing down: a⃗ **opposite to** v⃗ (a·v < 0)." }
            ] } ],
          [ { hinh: "../bai/hinh/vl10-b08-nhanh-cham-dan.svg", w: 520, h: 390, alt: "Vectơ gia tốc cùng chiều vận tốc khi nhanh dần, ngược chiều khi chậm dần",
              chu: { vi: "Chiều của a⃗ so với v⃗.", en: "The direction of a⃗ compared with v⃗." } },
            { hoi: {
              cau: { vi: "Ô tô hãm phanh, chạy chậm dần đều về phía Đông. Vectơ gia tốc hướng về phía", en: "A car brakes and slows down uniformly while moving east. The acceleration vector points" },
              chon: [{ vi: "Tây", en: "west" }, { vi: "Đông", en: "east" }, { vi: "Bắc", en: "north" }],
              dung: 0,
              giai: { vi: "Chậm dần đều: a⃗ ngược chiều v⃗ → hướng Tây.", en: "Slowing down uniformly: a⃗ is opposite to v⃗ → west." }
            } } ]
        ] }
      ],
      giang: [
        ["In this motion, the path is a straight line and the acceleration is constant.", "Trong chuyển động này, quỹ đạo là đường thẳng và gia tốc không đổi."],
        ["When it speeds up, acceleration and velocity point the same way.", "Khi nhanh dần, gia tốc và vận tốc cùng chiều."],
        ["When it slows down, they point opposite ways.", "Khi chậm dần, chúng ngược chiều."]
      ],
      hoiGV: [["Is a car in city traffic in uniformly accelerated motion? Why?", "Ô tô chạy trong phố đông có chuyển động biến đổi đều không? Vì sao?", "Usually not – its acceleration keeps changing (thường không, gia tốc luôn thay đổi)."]],
      lenh: [["Copy the definitions.", "Chép các định nghĩa."]],
      tu: [["steadily", "/ˈstedɪli/", "đều đặn"], ["path", "/pɑːθ/", "quỹ đạo, đường đi"], ["deceleration", "/ˌdiːseləˈreɪʃn/", "sự giảm tốc (chậm dần)"]],
      meo: "Theo PowerPoint của thầy, PHT số 1 Câu 1, Câu 2 và slide “I. Gia tốc của chuyển động thẳng biến đổi đều” (định nghĩa; a không đổi theo thời gian). Đặc điểm vectơ gia tốc theo Phụ lục I. Hình dùng lại từ trang bài học Bài 8."
    },

    /* ===== 7. II. Vận tốc tức thời ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · II. Vận tốc tức thời", en: "Period 1 · II. Instantaneous velocity" },
      tieu: { vi: "II. Vận tốc tức thời của chuyển động thẳng biến đổi đều", en: "II. Instantaneous velocity in uniformly accelerated motion" },
      khoi: [
        { p: { vi: "**Vận tốc tức thời** là vận tốc tại một thời điểm xác định (số chỉ tốc kế cho biết độ lớn của nó).", en: "**Instantaneous velocity** is the velocity at a particular moment (a speedometer shows its size)." } },
        { p: { vi: "**PHT số 2.** Từ a = (v − v₀) / (t − t₀):", en: "**Worksheet 2.** From a = (v − v₀) / (t − t₀):" } },
        { ghiNho: [
          { vi: "Chọn t₀ = 0: **v = v₀ + a·t**", en: "Choose t₀ = 0: **v = v₀ + a·t**" },
          { vi: "Vật bắt đầu chuyển động (v₀ = 0): **v = a·t**", en: "The object starts from rest (v₀ = 0): **v = a·t**" }
        ] },
        { hoi: {
          cau: { vi: "Xe bắt đầu chuyển động nhanh dần đều với a = 0,5 m/s². Vận tốc sau 20 s là", en: "A car starts from rest with a = 0.5 m/s². Its velocity after 20 s is" },
          chon: [{ vi: "10 m/s", en: "10 m/s" }, { vi: "40 m/s", en: "40 m/s" }, { vi: "20,5 m/s", en: "20.5 m/s" }, { vi: "100 m/s", en: "100 m/s" }],
          dung: 0,
          giai: { vi: "v = a·t = 0,5 · 20 = 10 m/s.", en: "v = a·t = 0.5 × 20 = 10 m/s." }
        } }
      ],
      giang: [
        ["Start from the acceleration formula and make v the subject.", "Bắt đầu từ công thức gia tốc và rút v ra."],
        ["We get v equals v nought plus a t.", "Ta được v bằng v không cộng a nhân t."],
        ["If the object starts from rest, v nought is zero, so v equals a t.", "Nếu vật bắt đầu từ trạng thái nghỉ, v₀ = 0 nên v = a·t."]
      ],
      hoiGV: [
        ["What does “from rest” mean?", "“From rest” nghĩa là gì?", "It starts with zero velocity (bắt đầu với v₀ = 0)."],
        ["Is v a linear function of t?", "v có phải là hàm bậc nhất của t không?", "Yes, v = v₀ + at (có)."]
      ],
      lenh: [["Make v the subject of the formula.", "Rút v từ công thức."]],
      tu: [["instantaneous velocity", "/ˌɪnstənˈteɪniəs vəˈlɒsəti/", "vận tốc tức thời"], ["from rest", "/frəm rest/", "từ trạng thái nghỉ"], ["v nought", "/viː nɔːt/", "v không (v₀)"]],
      meo: "Theo PowerPoint của thầy, PHT số 2 (Câu 1–3) và slide “II. Vận tốc tức thời của chuyển động thẳng biến đổi đều”: v = v₀ + a.t (1); v₀ = 0: v = a.t (2). Công thức bị mất khi đọc, viết lại theo SGK. Đọc “v₀” trong tiếng Anh: “v nought” hoặc “v zero”."
    },

    /* ===== 8. III. Đồ thị v–t ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · III. Đồ thị v – t", en: "Period 1 · III. The v–t graph" },
      tieu: { vi: "III. Đồ thị vận tốc – thời gian (PHT số 3)", en: "III. Velocity–time graphs (Worksheet 3)" },
      khoi: [
        { hinh: "vl10-bai09/ba-dang-do-thi.svg", w: 800, h: 310, alt: "Ba dạng đồ thị v – t: v = at; v = v₀ + at với a dương; v = v₀ + at với a âm",
          chu: { vi: "Hình 9.1 (vẽ lại): v là hàm bậc nhất của t → đồ thị v – t là đoạn thẳng.", en: "Figure 9.1 (redrawn): v is a linear function of t → the v–t graph is a straight line." } },
        { ds: [
          { vi: "a) v = a·t (v₀ = 0): nhanh dần đều. b) v = v₀ + a·t, a > 0: nhanh dần đều. c) v = v₀ + a·t, a < 0: chậm dần đều.", en: "a) v = a·t (v₀ = 0): speeding up. b) v = v₀ + a·t, a > 0: speeding up. c) v = v₀ + a·t, a < 0: slowing down." },
          { vi: "Độ dốc của đồ thị v – t bằng gia tốc: **a = Δv / Δt**.", en: "The slope of a v–t graph is the acceleration: **a = Δv / Δt**." }
        ] },
        { hoi: {
          cau: { vi: "Đồ thị v – t là một đường thẳng nằm ngang (song song trục t). Vật chuyển động", en: "A v–t graph is a horizontal line (parallel to the t-axis). The object is" },
          chon: [{ vi: "thẳng đều (a = 0)", en: "moving at constant velocity (a = 0)" }, { vi: "nhanh dần đều", en: "speeding up uniformly" }, { vi: "đứng yên", en: "at rest" }],
          dung: 0,
          giai: { vi: "Vận tốc không đổi → a = 0 (nếu đường nằm trên trục t, tức v = 0, thì vật đứng yên).", en: "The velocity does not change → a = 0 (if the line is on the t-axis, v = 0 and the object is at rest)." }
        } }
      ],
      giang: [
        ["The v–t graph of this motion is a straight line.", "Đồ thị v – t của chuyển động này là một đường thẳng."],
        ["A line going up means speeding up. A line going down means slowing down.", "Đường đi lên là nhanh dần. Đường đi xuống là chậm dần."],
        ["The slope of the line is the acceleration.", "Độ dốc của đường là gia tốc."]
      ],
      hoiGV: [["In graph b, where do you read v₀?", "Ở đồ thị b, đọc v₀ ở đâu?", "Where the line meets the v-axis (giao điểm với trục v)."]],
      lenh: [["Sketch the three graphs in your notebook.", "Vẽ phác ba đồ thị vào vở."]],
      tu: [["slope", "/sləʊp/", "độ dốc"], ["horizontal", "/ˌhɒrɪˈzɒntl/", "nằm ngang"], ["linear function", "/ˈlɪniə ˈfʌŋkʃn/", "hàm bậc nhất"]],
      meo: "Theo PowerPoint của thầy, slide “III. Đồ thị vận tốc – thời gian” và PHT số 3 Câu 4 (đồ thị a: v = at, nhanh dần đều; b: v = v₀ + at, a > 0, nhanh dần đều; c: v = v₀ + at, a < 0, chậm dần đều). Hình 9.1 vẽ lại dạng định tính. Lưu ý: đồ thị c có v > 0, a < 0."
    },

    /* ===== 9. PHT số 4: siêu thị ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · III. Đồ thị v – t", en: "Period 1 · III. The v–t graph" },
      tieu: { vi: "PHT số 4 – Câu 5: Mô tả chuyển động từ đồ thị", en: "Worksheet 4 – Q5: Describe the motion from a graph" },
      khoi: [
        { hinh: "vl10-bai09/sieu-thi.svg", w: 800, h: 380, alt: "Đồ thị v – t của một bạn đi trong siêu thị",
          chu: { vi: "Hình 9.2 (vẽ lại, số liệu minh hoạ): một bạn đi trong siêu thị.", en: "Figure 9.2 (redrawn, illustrative values): a student walking in a supermarket." } },
        { bang: {
          dau: [{ vi: "Thời gian", en: "Time" }, { vi: "Chuyển động", en: "Motion" }],
          hang: [
            [{ vi: "0 – 4 s", en: "0 – 4 s" }, { vi: "Đi đều (theo chiều dương)", en: "Walks at constant velocity (positive direction)" }],
            [{ vi: "4 – 6 s", en: "4 – 6 s" }, { vi: "Đi chậm dần (đều)", en: "Slows down (uniformly)" }],
            [{ vi: "6 – 7 s", en: "6 – 7 s" }, { vi: "Dừng lại (nghỉ)", en: "Stops (rests)" }],
            [{ vi: "7 – 8 s", en: "7 – 8 s" }, { vi: "Đi nhanh dần theo chiều âm", en: "Speeds up in the negative direction" }],
            [{ vi: "8 – 9 s", en: "8 – 9 s" }, { vi: "Đi đều theo chiều âm", en: "Walks at constant velocity in the negative direction" }],
            [{ vi: "9 – 10 s", en: "9 – 10 s" }, { vi: "Đi chậm dần theo chiều âm rồi dừng", en: "Slows down in the negative direction and stops" }]
          ]
        } }
      ],
      giang: [
        ["Read the graph from left to right, one part at a time.", "Đọc đồ thị từ trái sang phải, từng đoạn một."],
        ["A flat line above the axis means walking at a constant velocity.", "Đường nằm ngang phía trên trục nghĩa là đi đều."],
        ["Below the axis, the velocity is negative: the student walks back.", "Phía dưới trục, vận tốc âm: bạn đi ngược lại."]
      ],
      hoiGV: [
        ["When is the student not moving?", "Khi nào bạn ấy đứng yên?", "From 6 s to 7 s, and at t = 10 s (từ 6 s đến 7 s)."],
        ["From 7 s to 8 s, the acceleration is negative. Is the student slowing down?", "Từ 7 s đến 8 s gia tốc âm. Bạn đó có chậm dần không?", "No – v and a are both negative: speeding up (không, nhanh dần theo chiều âm)."]
      ],
      lenh: [["Describe each part to your partner in English.", "Mô tả từng đoạn cho bạn bên cạnh bằng tiếng Anh."]],
      tu: [["supermarket", "/ˈsuːpəmɑːkɪt/", "siêu thị"], ["negative direction", "/ˈneɡətɪv dəˈrekʃn/", "chiều âm"], ["at rest", "/ət rest/", "đứng yên"]],
      meo: "Theo PowerPoint của thầy, “PHT số 4 – Câu 5” (Hình 9.2; lời mô tả: 4 s đầu đi đều; 2 s tiếp chậm dần; 1 s dừng; 1 s nhanh dần theo chiều âm; 8–9 s đều theo chiều âm; 9–10 s chậm dần theo chiều âm và dừng). Hình bị mất, vẽ lại với giá trị minh hoạ 1 m/s và −0,5 m/s (thầy/cô đối chiếu Hình 9.2 SGK)."
    },

    /* ===== 10. Năng lực số: tìm kiếm, mô phỏng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · Năng lực số · Digital skills", en: "Period 1 · Digital skills" },
      tieu: { vi: "Hoạt động: Tìm ví dụ thực tế và quan sát vectơ gia tốc bằng mô phỏng", en: "Activity: Find real examples and watch the acceleration vector in a simulation" },
      khoi: [
        { ds: [
          { vi: "**Tìm kiếm [1.1.NC1b]:** dùng từ khoá chính xác, ví dụ `\"máy bay cất cánh\" gia tốc`, `airplane takeoff acceleration`; lọc theo nguồn tin cậy (trang giáo dục, nhà sản xuất); ghi lại nguồn.", en: "**Search [1.1.NC1b]:** use exact keywords, for example `\"airplane takeoff\" acceleration`; filter for reliable sources (education sites, makers); write down the source." },
          { vi: "**Mô phỏng [5.2.NC1b]:** chọn một phần mềm mô phỏng chuyển động có hiện mũi tên vận tốc và gia tốc (ví dụ mô phỏng PhET); đặt v₀ > 0, a > 0 rồi v₀ > 0, a < 0; quan sát chiều hai mũi tên.", en: "**Simulation [5.2.NC1b]:** choose a motion simulation that shows velocity and acceleration arrows (for example a PhET simulation); set v₀ > 0, a > 0, then v₀ > 0, a < 0; watch the two arrows." },
          { vi: "Ghi kết quả vào bảng: tình huống – chiều v⃗ – chiều a⃗ – nhanh/chậm dần.", en: "Record in a table: situation – direction of v⃗ – direction of a⃗ – speeding up or slowing down." }
        ], so: true },
        { hoi: {
          cau: { vi: "Trong mô phỏng, đặt v₀ = 5 m/s, a = −1 m/s². Sau 5 s, điều gì xảy ra?", en: "In the simulation, set v₀ = 5 m/s and a = −1 m/s². What happens after 5 s?" },
          chon: [{ vi: "Vật dừng lại (v = 0), sau đó chuyển động ngược chiều nếu a giữ nguyên", en: "The object stops (v = 0), then moves backwards if a stays the same" }, { vi: "Vật có v = 10 m/s", en: "The object has v = 10 m/s" }, { vi: "Vật đi đều mãi mãi", en: "The object moves at constant velocity forever" }],
          dung: 0,
          giai: { vi: "v = 5 + (−1)·5 = 0; sau đó v < 0: vật đổi chiều, nhanh dần theo chiều âm.", en: "v = 5 + (−1) × 5 = 0; after that v < 0: the object turns back and speeds up in the negative direction." }
        } }
      ],
      giang: [
        ["Use exact keywords and choose reliable sources.", "Dùng từ khoá chính xác và chọn nguồn tin cậy."],
        ["In the simulation, watch the two arrows: velocity and acceleration.", "Trong mô phỏng, quan sát hai mũi tên: vận tốc và gia tốc."]
      ],
      hoiGV: [["How do you know a website is reliable?", "Làm sao biết một trang web đáng tin cậy?", "Known author or organisation, date, sources, no adverts pretending to be facts (tác giả rõ, có nguồn)."]],
      lenh: [["Work in groups. One student searches, one runs the simulation, one writes.", "Làm nhóm: một bạn tìm kiếm, một bạn chạy mô phỏng, một bạn ghi chép."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khoá"], ["source", "/sɔːs/", "nguồn"], ["arrow", "/ˈærəʊ/", "mũi tên"]],
      meo: "Theo năng lực số 1.1.NC1b và 5.2.NC1b của Phụ lục I/III. Không có mạng: giáo viên chuẩn bị sẵn 2–3 hình/đoạn mô tả máy bay cất cánh, xe tăng tốc; thay mô phỏng bằng trò “mũi tên tay” (học sinh giơ tay chỉ chiều v và a). Có thể giao phần tìm kiếm về nhà, nộp kèm sơ đồ tư duy (slide 18). Đã tính lại: 5 + (−1)·5 = 0."
    },

    /* ===== 11. IV.1 Độ dịch chuyển bằng đồ thị ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · IV. Độ dịch chuyển", en: "Period 2 · IV. Displacement" },
      tieu: { vi: "1. Tính độ dịch chuyển bằng đồ thị v – t (PHT số 5)", en: "1. Displacement from a v–t graph (Worksheet 5)" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai09/hinh-thang.svg", w: 800, h: 440, alt: "Đồ thị v – t từ 4 m/s đến 16 m/s trong 6 s, diện tích hình thang 60 m",
              chu: { vi: "Hình 9.3b (vẽ lại): mỗi ô 2 m/s (trục tung), 1 s (trục hoành).", en: "Figure 9.3b (redrawn): each square is 2 m/s (vertical) and 1 s (horizontal)." } } ],
          [ { ds: [
              { vi: "Chuyển động đều: d = v·t = diện tích **hình chữ nhật** dưới đồ thị.", en: "Constant velocity: d = v·t = the area of the **rectangle** under the graph." },
              { vi: "Biến đổi đều: d = diện tích **hình thang** dưới đồ thị.", en: "Uniform acceleration: d = the area of the **trapezium** under the graph." },
              { vi: "a) v₀ = 4 m/s; v = 16 m/s; t = 6 s → d = (4 + 16)·6 / 2 = **60 m**.", en: "a) v₀ = 4 m/s; v = 16 m/s; t = 6 s → d = (4 + 16) × 6 ÷ 2 = **60 m**." },
              { vi: "b) Cứ mỗi 1 s, v tăng 2 m/s → a = Δv / Δt = 2 / 1 = **2 m/s²** (= (16 − 4) / 6). Gia tốc đọc được từ độ dốc đồ thị.", en: "b) Every 1 s, v increases by 2 m/s → a = Δv / Δt = 2 ÷ 1 = **2 m/s²** (= (16 − 4) ÷ 6). We read the acceleration from the slope." }
            ] } ]
        ] }
      ],
      giang: [
        ["The area under a v–t graph gives the displacement.", "Diện tích dưới đồ thị v – t cho ta độ dịch chuyển."],
        ["Here the shape is a trapezium. Add the two parallel sides, multiply by the height, divide by two.", "Ở đây hình là hình thang. Cộng hai đáy, nhân chiều cao, chia hai."],
        ["The slope of the same graph gives the acceleration.", "Độ dốc của cùng đồ thị cho ta gia tốc."]
      ],
      hoiGV: [
        ["What are the two parallel sides of the trapezium?", "Hai đáy của hình thang là gì?", "v₀ = 4 m/s and v = 16 m/s."],
        ["What does the height of the trapezium stand for?", "Chiều cao hình thang ứng với đại lượng nào?", "The time t = 6 s (thời gian)."]
      ],
      lenh: [["Count the squares to check your answer.", "Đếm ô để kiểm tra đáp số."]],
      tu: [["area under the graph", "/ˈeəriə ˈʌndə ðə ɡrɑːf/", "diện tích dưới đồ thị"], ["trapezium", "/trəˈpiːziəm/", "hình thang"], ["rectangle", "/ˈrektæŋɡl/", "hình chữ nhật"]],
      meo: "Theo PowerPoint của thầy, slide “IV. Độ dịch chuyển – 1. Tính độ dịch chuyển bằng đồ thị” và PHT số 5 Câu 1 (Hình 9.3b: v₀ = 4 m/s, v = 16 m/s, t = 6 s; mỗi ô 2 m/s, 1 s). Đã tính lại: (4 + 16)·6/2 = 60 m; a = 12/6 = 2 m/s². Tiếng Anh–Anh: trapezium; tiếng Anh–Mĩ: trapezoid."
    },

    /* ===== 12. IV.2 Công thức ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · IV. Độ dịch chuyển", en: "Period 2 · IV. Displacement" },
      tieu: { vi: "2. Tính độ dịch chuyển bằng công thức (PHT số 6)", en: "2. Displacement from the equations (Worksheet 6)" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Câu 2. Chứng minh:** d = diện tích hình thang = (v₀ + v)·t / 2 (1); v = v₀ + a·t (2). Thay (2) vào (1):", en: "**Q2. Proof:** d = area of the trapezium = (v₀ + v)·t / 2 (1); v = v₀ + a·t (2). Put (2) into (1):" } },
            { p: { vi: "d = (2v₀ + a·t)·t / 2 = **v₀t + ½at²**", en: "d = (2v₀ + a·t)·t / 2 = **v₀t + ½at²**" } },
            { p: { vi: "**Câu 3. Chứng minh:** từ (2): t = (v − v₀) / a. Thay vào d = (v₀ + v)·t / 2:", en: "**Q3. Proof:** from (2): t = (v − v₀) / a. Put it into d = (v₀ + v)·t / 2:" } },
            { p: { vi: "d = (v + v₀)(v − v₀) / (2a) → **v² − v₀² = 2ad**", en: "d = (v + v₀)(v − v₀) / (2a) → **v² − v₀² = 2ad**" } } ],
          [ { ghiNho: [
              { vi: "**v = v₀ + at**", en: "**v = v₀ + at**" },
              { vi: "**d = v₀t + ½at²**", en: "**d = v₀t + ½at²**" },
              { vi: "**v² − v₀² = 2ad**", en: "**v² − v₀² = 2ad**" },
              { vi: "Phương trình chuyển động (toạ độ): **x = x₀ + v₀t + ½at²** (vì d = x − x₀)", en: "Equation of motion (position): **x = x₀ + v₀t + ½at²** (because d = x − x₀)" }
            ] },
            { hoi: {
              cau: { vi: "Ô tô đang chạy 20 m/s thì hãm phanh với a = −4 m/s². Quãng đường đến khi dừng là", en: "A car at 20 m/s brakes with a = −4 m/s². Its stopping distance is" },
              chon: [{ vi: "50 m", en: "50 m" }, { vi: "5 m", en: "5 m" }, { vi: "100 m", en: "100 m" }, { vi: "80 m", en: "80 m" }],
              dung: 0,
              giai: { vi: "0 − 20² = 2·(−4)·d → d = 400 / 8 = 50 m.", en: "0 − 20² = 2 × (−4) × d → d = 400 ÷ 8 = 50 m." }
            } } ]
        ] }
      ],
      giang: [
        ["We can prove the displacement formula from the area of the trapezium.", "Ta có thể chứng minh công thức độ dịch chuyển từ diện tích hình thang."],
        ["If the time is not given, use v squared minus v nought squared equals two a d.", "Nếu đề không cho thời gian, dùng v² − v₀² = 2ad."],
        ["Choose the equation that has the quantities you know.", "Chọn công thức chứa các đại lượng em đã biết."]
      ],
      hoiGV: [
        ["Which equation does not contain time?", "Công thức nào không chứa thời gian?", "v² − v₀² = 2ad."],
        ["What is the difference between d and x?", "d và x khác nhau thế nào?", "x is the position (coordinate); d = x − x₀ is the change in position (x là toạ độ, d là độ dịch chuyển)."]
      ],
      lenh: [["Learn these four equations by heart.", "Học thuộc bốn công thức này."]],
      tu: [["prove", "/pruːv/", "chứng minh"], ["stopping distance", "/ˈstɒpɪŋ ˈdɪstəns/", "quãng đường dừng xe"], ["coordinate", "/kəʊˈɔːdɪnət/", "toạ độ"]],
      meo: "Theo PowerPoint của thầy, PHT số 6 Câu 2 (chứng minh d = v₀t + ½at²) và Câu 3 (chứng minh v² − v₀² = 2ad, công thức 9.5), slide “2. Tính độ dịch chuyển bằng công thức”. Phương trình x = x₀ + v₀t + ½at² theo Phụ lục I. Câu hỏi nhanh đã tính lại: 400/8 = 50 m. Lưu ý: trong chuyển động thẳng không đổi chiều, quãng đường s = |d|."
    },

    /* ===== 13. PHT số 2 – Câu 4 (Hình 9.4) ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · IV. Độ dịch chuyển", en: "Period 2 · IV. Displacement" },
      tieu: { vi: "Phiếu học tập – Câu 4: Dùng đồ thị Hình 9.4", en: "Worksheet – Q4: Use the graph in Figure 9.4" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai09/do-thi-9-4.svg", w: 800, h: 420, alt: "Đồ thị v – t: 8 m/s giảm về 0 lúc 4 s, đến −4 m/s lúc 6 s, giữ −4 m/s đến 9 s",
              chu: { vi: "Hình 9.4 (vẽ lại): diện tích phía dưới trục t mang dấu âm.", en: "Figure 9.4 (redrawn): the area below the t-axis is negative." } } ],
          [ { ds: [
              { vi: "a) 0 – 4 s: chậm dần đều từ 8 m/s về 0; 4 – 6 s: nhanh dần đều theo chiều âm đến −4 m/s; 6 – 9 s: đều theo chiều âm, v = −4 m/s.", en: "a) 0 – 4 s: slows down uniformly from 8 m/s to 0; 4 – 6 s: speeds up uniformly in the negative direction to −4 m/s; 6 – 9 s: constant velocity −4 m/s." },
              { vi: "b) d₁ = ½·8·4 = **16 m**; d₂ = ½·(−4)·2 = **−4 m**; d₃ = (−4)·3 = **−12 m**.", en: "b) d₁ = ½ × 8 × 4 = **16 m**; d₂ = ½ × (−4) × 2 = **−4 m**; d₃ = (−4) × 3 = **−12 m**." },
              { vi: "c) a₁ = (0 − 8) / 4 = **−2 m/s²**. d) a₂ = (−4 − 0) / 2 = **−2 m/s²**.", en: "c) a₁ = (0 − 8) ÷ 4 = **−2 m/s²**. d) a₂ = (−4 − 0) ÷ 2 = **−2 m/s²**." },
              { vi: "Kiểm tra bằng công thức: d₁ = 8·4 + ½(−2)·4² = 16 m; d₂ = 0·2 + ½(−2)·2² = −4 m ✔", en: "Check with the equations: d₁ = 8 × 4 + ½(−2) × 4² = 16 m; d₂ = 0 × 2 + ½(−2) × 2² = −4 m ✔" }
            ] } ]
        ] }
      ],
      giang: [
        ["Part of the graph is below the time axis. There the displacement is negative.", "Một phần đồ thị nằm dưới trục thời gian. Ở đó độ dịch chuyển âm."],
        ["From zero to six seconds, the graph is one straight line, so the acceleration is the same: minus two.", "Từ 0 đến 6 giây, đồ thị là một đoạn thẳng nên gia tốc như nhau: −2."]
      ],
      hoiGV: [
        ["What is the total displacement after 9 s?", "Độ dịch chuyển tổng cộng sau 9 s là bao nhiêu?", "16 − 4 − 12 = 0 m – back at the start (về chỗ cũ)."],
        ["And the total distance travelled?", "Còn tổng quãng đường đi được?", "16 + 4 + 12 = 32 m."]
      ],
      lenh: [["Check your answer with the equations.", "Kiểm tra đáp số bằng công thức."]],
      tu: [["time axis", "/taɪm ˈæksɪs/", "trục thời gian"], ["total", "/ˈtəʊtl/", "tổng cộng"]],
      meo: "Theo PowerPoint của thầy, “Phiếu học tập số 2 – Câu 4” (Hình 9.4; mô tả, d trong 4 s đầu, 2 s tiếp, 3 s cuối; a trong 4 s đầu và từ giây 4 đến 6; kiểm tra bằng công thức; PowerPoint có d₃ = −4.3 = −12 m). PowerPoint ghi “vận tốc −2 m/s” ở đoạn 4–6 s và 6–9 s, mâu thuẫn với d₃ = −12 m → slide dùng v = −4 m/s (khớp Hình 9.4 SGK theo trí nhớ của người soạn – thầy/cô đối chiếu SGK). Đã tính lại mọi số; câu hỏi giáo viên: tổng d = 0, tổng s = 32 m."
    },

    /* ===== 14. Bài tập 1: chú chó con ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Luyện tập · Practice", en: "Period 2 · Practice" },
      tieu: { vi: "Bài tập 1: Chú chó con chạy trong ngõ hẹp", en: "Problem 1: A puppy running in a narrow lane" },
      khoi: [
        { hinh: "vl10-bai09/cho-con.svg", w: 800, h: 400, alt: "Đồ thị v – t của chú chó con trong 10 s",
          chu: { vi: "a) Mô tả chuyển động. b) Tính quãng đường đi được và độ dịch chuyển sau 2 s, 4 s, 7 s, 10 s.", en: "a) Describe the motion. b) Find the distance travelled and the displacement after 2 s, 4 s, 7 s and 10 s." } },
        { bang: {
          dau: [{ vi: "Giai đoạn", en: "Stage" }, { vi: "Chuyển động", en: "Motion" }, { vi: "Sau t", en: "After t" }, { vi: "s (m)", en: "s (m)" }, { vi: "d (m)", en: "d (m)" }],
          hang: [
            [{ vi: "0 – 2 s", en: "0 – 2 s" }, { vi: "đều, v = 1 m/s", en: "constant, v = 1 m/s" }, { vi: "2 s", en: "2 s" }, { vi: "2", en: "2" }, { vi: "2", en: "2" }],
            [{ vi: "2 – 4 s", en: "2 – 4 s" }, { vi: "nhanh dần đều, a = 1 m/s²", en: "speeds up, a = 1 m/s²" }, { vi: "4 s", en: "4 s" }, { vi: "2 + 4 = 6", en: "2 + 4 = 6" }, { vi: "6", en: "6" }],
            [{ vi: "4 – 7 s", en: "4 – 7 s" }, { vi: "chậm dần đều, a = −1 m/s²", en: "slows down, a = −1 m/s²" }, { vi: "7 s", en: "7 s" }, { vi: "6 + 4,5 = 10,5", en: "6 + 4.5 = 10.5" }, { vi: "10,5", en: "10.5" }],
            [{ vi: "7 – 8 s", en: "7 – 8 s" }, { vi: "đứng yên", en: "at rest" }, { vi: "–", en: "–" }, { vi: "–", en: "–" }, { vi: "–", en: "–" }],
            [{ vi: "8 – 10 s", en: "8 – 10 s" }, { vi: "8–9 s: nhanh dần đều chiều âm (a = −1 m/s²); 9–10 s: đều, v = −1 m/s", en: "8–9 s: speeds up in the negative direction (a = −1 m/s²); 9–10 s: constant, v = −1 m/s" }, { vi: "10 s", en: "10 s" }, { vi: "10,5 + 0,5 + 1 = 12", en: "10.5 + 0.5 + 1 = 12" }, { vi: "10,5 − 0,5 − 1 = 9", en: "10.5 − 0.5 − 1 = 9" }]
          ]
        } },
        { p: { vi: "Kiểm tra bằng công thức, ví dụ 2 – 4 s: d = v₀t + ½at² = 1·2 + ½·1·2² = 4 m; 4 – 7 s: d = 3·3 + ½·(−1)·3² = 4,5 m ✔", en: "Check with the equations, for example 2 – 4 s: d = v₀t + ½at² = 1 × 2 + ½ × 1 × 2² = 4 m; 4 – 7 s: d = 3 × 3 + ½ × (−1) × 3² = 4.5 m ✔" } }
      ],
      giang: [
        ["Find the area of each part of the graph.", "Tính diện tích từng phần của đồ thị."],
        ["After eight seconds, the puppy runs back. The displacement gets smaller, but the distance gets bigger.", "Sau giây thứ 8, chó con chạy ngược lại. Độ dịch chuyển giảm nhưng quãng đường vẫn tăng."]
      ],
      hoiGV: [["Why is the distance after 10 s bigger than the displacement?", "Vì sao sau 10 s quãng đường lớn hơn độ dịch chuyển?", "The puppy changes direction (chó con đổi chiều chuyển động)."]],
      lenh: [["Each group does one stage, then we put the answers together.", "Mỗi nhóm làm một giai đoạn, sau đó ghép đáp số."]],
      tu: [["puppy", "/ˈpʌpi/", "chó con"], ["lane", "/leɪn/", "ngõ, làn"], ["stage", "/steɪdʒ/", "giai đoạn"]],
      meo: "Theo PowerPoint của thầy, “Bài tập 1” (Hình 9.5; đáp số s = d = 2 m, 6 m, 10,5 m; sau 10 s: s = 12 m, d = 9 m). Mô tả trong PowerPoint có chỗ gõ nhầm (“từ giây 4 đến giây 8: dừng lại”, “a = (0 − 3)/(7 − 4) = 2/2”, đơn vị “m/s” cho quãng đường) – slide đã sửa theo đồ thị. Đã tính lại: 1·2 = 2; (1 + 3)·2/2 = 4; 3·3/2 = 4,5; 8–9 s: ½·1·1 = 0,5; 9–10 s: 1."
    },

    /* ===== 15. Bài tập 2: vận động viên xe đạp ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập · Practice", en: "Period 2 · Practice" },
      tieu: { vi: "Bài tập 2: Vận động viên xe đạp qua vạch đích", en: "Problem 2: A cyclist crosses the finish line" },
      khoi: [
        { p: { vi: "Một vận động viên đua xe đạp đường dài vượt qua vạch đích với tốc độ 10 m/s, sau đó đi chậm dần đều thêm 20 m mới dừng lại. Coi chuyển động là thẳng. a) Tính gia tốc. b) Tính thời gian từ khi cán đích đến khi dừng. c) Tính vận tốc trung bình trên quãng đường dừng xe.", en: "A long-distance cyclist crosses the finish line at 10 m/s, then slows down uniformly for 20 m and stops. Take the motion as a straight line. a) Find the acceleration. b) Find the time from the finish line until the cyclist stops. c) Find the average velocity over the stopping distance." } },
        { ds: [
          { vi: "a) v² − v₀² = 2ad → 0 − 10² = 2·a·20 → a = −100 / 40 = **−2,5 m/s²**.", en: "a) v² − v₀² = 2ad → 0 − 10² = 2 × a × 20 → a = −100 ÷ 40 = **−2.5 m/s²**." },
          { vi: "b) Δt = Δv / a = (0 − 10) / (−2,5) = **4 s**.", en: "b) Δt = Δv ÷ a = (0 − 10) ÷ (−2.5) = **4 s**." },
          { vi: "c) v_tb = d / t = 20 / 4 = **5 m/s**.", en: "c) v_tb = d ÷ t = 20 ÷ 4 = **5 m/s**." }
        ] }
      ],
      giang: [
        ["We know v nought, v and d, but not t. Which equation do we use?", "Ta biết v₀, v và d, chưa biết t. Dùng công thức nào?"],
        ["We use v squared minus v nought squared equals two a d.", "Dùng v² − v₀² = 2ad."]
      ],
      hoiGV: [["Check part c another way.", "Kiểm tra câu c bằng cách khác.", "For uniform acceleration, v_tb = (v₀ + v) ÷ 2 = (10 + 0) ÷ 2 = 5 m/s."]],
      lenh: [["Write the given data first.", "Viết tóm tắt trước."]],
      tu: [["finish line", "/ˈfɪnɪʃ laɪn/", "vạch đích"], ["cyclist", "/ˈsaɪklɪst/", "người đi xe đạp, vận động viên xe đạp"]],
      meo: "Theo PowerPoint của thầy, “Bài tập 2” (đáp số a = −2,5 m/s²; 4 s; 5 m/s). Đã tính lại. Gợi ý thêm: với chuyển động biến đổi đều v_tb = (v₀ + v)/2."
    },

    /* ===== 16. AI dự báo ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · Tích hợp AI · AI", en: "Period 2 · AI" },
      tieu: { vi: "Mô hình dự báo: Xe sẽ ở đâu sau 8 giây?", en: "A prediction model: Where will the car be after 8 seconds?" },
      khoi: [
        { cot: [
          [ { p: { vi: "Vị trí một xe tăng tốc đo từ video (số liệu minh hoạ). Mô hình: **x = v₀t + ½at²** (x₀ = 0). Nhập vào bảng tính, ô C2: `=$F$1*A2+0.5*$F$2*A2^2` (F1 = v₀, F2 = a).", en: "The position of a car that speeds up, measured from a video (illustrative data). Model: **x = v₀t + ½at²** (x₀ = 0). In a spreadsheet, cell C2: `=$F$1*A2+0.5*$F$2*A2^2` (F1 = v₀, F2 = a)." } },
            { bang: {
              dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "x đo (m)", en: "x measured (m)" }, { vi: "Thử 1: v₀ = 2, a = 1", en: "Try 1: v₀ = 2, a = 1" }, { vi: "Thử 2: v₀ = 2, a = 1,2", en: "Try 2: v₀ = 2, a = 1.2" }],
              hang: [
                [{ vi: "1", en: "1" }, { vi: "2,7", en: "2.7" }, { vi: "2,5", en: "2.5" }, { vi: "2,6", en: "2.6" }],
                [{ vi: "2", en: "2" }, { vi: "6,3", en: "6.3" }, { vi: "6,0", en: "6.0" }, { vi: "6,4", en: "6.4" }],
                [{ vi: "3", en: "3" }, { vi: "11,5", en: "11.5" }, { vi: "10,5", en: "10.5" }, { vi: "11,4", en: "11.4" }],
                [{ vi: "4", en: "4" }, { vi: "17,5", en: "17.5" }, { vi: "16,0", en: "16.0" }, { vi: "17,6", en: "17.6" }],
                [{ vi: "5", en: "5" }, { vi: "25,1", en: "25.1" }, { vi: "22,5", en: "22.5" }, { vi: "25,0", en: "25.0" }]
              ]
            } } ],
          [ { ds: [
              { vi: "**Kiểm thử [NLd]:** thử 1 lệch dần (2,6 m ở t = 5 s) → tăng a; thử 2 lệch không quá 0,1 m → giữ.", en: "**Test [NLd]:** try 1 drifts away (2.6 m at t = 5 s) → increase a; try 2 is within 0.1 m → keep it." },
              { vi: "**Dự báo [NLc]:** t = 8 s: x = 2·8 + ½·1,2·8² = **54,4 m**; v = 2 + 1,2·8 = **11,6 m/s**.", en: "**Predict [NLc]:** t = 8 s: x = 2 × 8 + ½ × 1.2 × 8² = **54.4 m**; v = 2 + 1.2 × 8 = **11.6 m/s**." },
              { vi: "Hỏi trợ lí AI cùng câu hỏi, so sánh với kết quả trên; nếu khác → tìm xem AI hay mình sai ở bước nào.", en: "Ask an AI assistant the same question and compare. If the answers differ, find who made a mistake and in which step." },
              { vi: "Giới hạn: dự báo chỉ đúng khi a vẫn không đổi – nếu xe phanh, mô hình sai.", en: "Limit: the prediction is right only while a stays constant – if the car brakes, the model is wrong." }
            ] },
            { hoi: {
              cau: { vi: "Mô hình dự báo vị trí xe bị lệch ngày càng nhiều so với số đo. Nên làm gì?", en: "The model's predicted positions move further and further from the measurements. What should we do?" },
              chon: [{ vi: "Điều chỉnh tham số (v₀, a) rồi kiểm thử lại", en: "Adjust the parameters (v₀, a) and test again" }, { vi: "Sửa số đo cho khớp với mô hình", en: "Change the measurements to fit the model" }, { vi: "Tin mô hình, bỏ qua số đo", en: "Trust the model and ignore the data" }],
              dung: 0,
              giai: { vi: "Số liệu thật là chuẩn; mô hình phải được điều chỉnh để khớp thực tế, không sửa số liệu.", en: "Real data come first; we adjust the model to match reality, never the data." }
            } } ]
        ] }
      ],
      giang: [
        ["A prediction model uses an equation and some parameters.", "Mô hình dự báo dùng một công thức và một số tham số."],
        ["We test the model with real data and adjust the parameters.", "Ta kiểm thử mô hình bằng số liệu thật và điều chỉnh tham số."],
        ["When it fits well, we can use it to predict the future.", "Khi khớp tốt, ta dùng nó để dự báo tương lai."]
      ],
      hoiGV: [
        ["Why is try 2 better than try 1?", "Vì sao thử 2 tốt hơn thử 1?", "Its values are much closer to the measured values (gần số đo hơn)."],
        ["Can this model predict the car's position after 60 seconds?", "Mô hình này có dự báo được vị trí xe sau 60 giây không?", "Not reliably – the car will not keep the same acceleration for so long (không chắc, gia tốc khó giữ không đổi)."]
      ],
      lenh: [["Change a in cell F2 and watch the numbers.", "Đổi a ở ô F2 và quan sát các số."]],
      tu: [["model", "/ˈmɒdl/", "mô hình"], ["adjust", "/əˈdʒʌst/", "điều chỉnh"], ["predictive AI", "/prɪˈdɪktɪv ˌeɪ ˈaɪ/", "AI dự báo"]],
      meo: "Theo mục tiêu tích hợp AI (Predictive AI dự báo vị trí, vận tốc) và khung 3439 NLc (tuỳ chỉnh mô hình, dùng AI kiểm chứng công thức), NLd (kiểm thử, điều chỉnh v₀, a) của Phụ lục I/III. SỐ LIỆU MINH HOẠ, tạo từ x = 2t + 0,6t² có thêm sai số nhỏ. Đã tính lại: thử 1: 2,5; 6,0; 10,5; 16,0; 22,5; thử 2: 2,6; 6,4; 11,4; 17,6; 25,0; t = 8 s: 16 + 38,4 = 54,4 m; v = 11,6 m/s. Google Trang tính cài tiếng Việt có thể cần dấu ; thay dấu , trong hàm. Không có máy: tính tay 2 hàng."
    },

    /* ---- Thêm: hộp quà luyện tập ---- */
    {
      them: true, phut: 6,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "v₀ = 5 m/s, a = 2 m/s². Vận tốc sau 3 s là", en: "v₀ = 5 m/s, a = 2 m/s². The velocity after 3 s is" },
              chon: ["11 m/s", "6 m/s", "10 m/s", "30 m/s"], dung: 0,
              dap: { vi: "v = 5 + 2·3 = 11 m/s.", en: "v = 5 + 2 × 3 = 11 m/s." } },
            { cau: { vi: "Xe bắt đầu chạy với a = 0,5 m/s². Quãng đường đi được trong 20 s là", en: "A car starts from rest with a = 0.5 m/s². The distance in 20 s is" },
              chon: ["10 m", "100 m", "200 m", "5 m"], dung: 1,
              dap: { vi: "d = ½·0,5·20² = 100 m.", en: "d = ½ × 0.5 × 20² = 100 m." } },
            { cau: { vi: "Xe tăng tốc từ nghỉ đến 20 m/s trên quãng đường 100 m. Gia tốc của xe?", en: "A car speeds up from rest to 20 m/s over 100 m. Its acceleration?" },
              dap: { vi: "a = (20² − 0) / (2·100) = 2 m/s².", en: "a = (20² − 0) ÷ (2 × 100) = 2 m/s²." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đồ thị v – t là đường thẳng đi xuống, v > 0. Vật chuyển động thế nào?", en: "A v–t graph is a straight line going down, with v > 0. How does the object move?" },
              chon: ["chậm dần đều / slowing down uniformly", "nhanh dần đều / speeding up uniformly", "thẳng đều / constant velocity"], dung: 0,
              dap: { vi: "a < 0, v > 0 → a·v < 0: chậm dần đều.", en: "a < 0, v > 0 → a·v < 0: slowing down uniformly." } },
            { cau: { vi: "Ô tô chạy 72 km/h thì hãm phanh với a = −4 m/s². Quãng đường đến khi dừng?", en: "A car at 72 km/h brakes with a = −4 m/s². What is the stopping distance?" },
              dap: { vi: "v₀ = 20 m/s; d = (0 − 20²) / (2·(−4)) = 50 m.", en: "v₀ = 20 m/s; d = (0 − 20²) ÷ (2 × (−4)) = 50 m." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: v = v₀ + at", en: "Read aloud in English: v = v₀ + at" },
              dap: { vi: "“v equals v nought plus a t.”", en: "“v equals v nought plus a t.”" } },
            { cau: { vi: "Phương trình chuyển động x = 10 + 4t − t² (x: m, t: s). Tìm x₀, v₀, a và vận tốc lúc t = 2 s.", en: "The equation of motion is x = 10 + 4t − t² (x in m, t in s). Find x₀, v₀, a and the velocity at t = 2 s." },
              dap: { vi: "x₀ = 10 m; v₀ = 4 m/s; ½a = −1 → a = −2 m/s²; v = 4 − 2·2 = 0.", en: "x₀ = 10 m; v₀ = 4 m/s; ½a = −1 → a = −2 m/s²; v = 4 − 2 × 2 = 0." } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Choose the right equation first.", "Chọn đúng công thức trước."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have thirty seconds for each box.", "Mỗi hộp các em có 30 giây."]],
      tu: [["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"]],
      meo: "Phần thêm (Tiết 2 đã đủ thời lượng với các bài tập của PowerPoint). Dùng khi còn giờ hoặc tiết ôn tập. Đã tính lại mọi đáp số: 11; 100; 2; 50 m; x₀ = 10, v₀ = 4, a = −2, v(2) = 0."
    },

    /* ===== 18. Vận dụng ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · Vận dụng · Real life", en: "Period 2 · Real life" },
      tieu: { vi: "Vận dụng: Vận động viên xe đạp trên đường thẳng", en: "Real life: A cyclist on a straight road" },
      khoi: [
        { p: { vi: "Vận tốc của vận động viên tại mỗi thời điểm được ghi trong bảng. Vẽ đồ thị v – t (trên giấy hoặc bảng tính) và mô tả tính chất chuyển động.", en: "The table shows the cyclist's velocity at different times. Draw the v–t graph (on paper or in a spreadsheet) and describe the motion." } },
        { bang: {
          dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "0", en: "0" }, { vi: "5", en: "5" }, { vi: "10", en: "10" }, { vi: "15", en: "15" }, { vi: "20", en: "20" }, { vi: "25", en: "25" }, { vi: "30", en: "30" }, { vi: "35", en: "35" }, { vi: "40", en: "40" }, { vi: "45", en: "45" }, { vi: "50", en: "50" }],
          hang: [
            [{ vi: "v (m/s)", en: "v (m/s)" }, { vi: "5", en: "5" }, { vi: "5", en: "5" }, { vi: "8", en: "8" }, { vi: "9", en: "9" }, { vi: "10", en: "10" }, { vi: "10", en: "10" }, { vi: "10", en: "10" }, { vi: "12", en: "12" }, { vi: "14", en: "14" }, { vi: "16", en: "16" }, { vi: "16", en: "16" }]
          ]
        } },
        { p: { vi: "Gợi ý: 0–5 s đều; 5–10 s nhanh dần (a = 0,6 m/s²); 10–20 s nhanh dần (a = 0,2 m/s²); 20–30 s đều; 30–45 s nhanh dần đều (a = 0,4 m/s²); 45–50 s đều.", en: "Hint: 0–5 s constant; 5–10 s speeding up (a = 0.6 m/s²); 10–20 s speeding up (a = 0.2 m/s²); 20–30 s constant; 30–45 s uniform speeding up (a = 0.4 m/s²); 45–50 s constant." } },
        { p: { vi: "**Sản phẩm số [3.1.NC1b]:** thiết kế sơ đồ tư duy số (hoặc 3–4 slide) tóm tắt 4 công thức và 3 dạng đồ thị v – t của bài.", en: "**Digital product [3.1.NC1b]:** design a digital mind map (or 3–4 slides) that sums up the 4 equations and the 3 kinds of v–t graphs." } }
      ],
      giang: [
        ["Real motion often has several stages. Each stage can be uniform or uniformly accelerated.", "Chuyển động thực thường có nhiều giai đoạn. Mỗi giai đoạn có thể đều hoặc biến đổi đều."],
        ["Draw the graph at home and describe each stage.", "Ở nhà các em vẽ đồ thị và mô tả từng giai đoạn."]
      ],
      hoiGV: [["From 30 s to 45 s, is the acceleration constant? How do you know?", "Từ 30 s đến 45 s gia tốc có không đổi không? Vì sao?", "Yes – v increases by 2 m/s every 5 s (mỗi 5 s tăng 2 m/s)."]],
      lenh: [["Do this at home and send me your file.", "Làm ở nhà và gửi tệp cho thầy/cô."]],
      tu: [["stage", "/steɪdʒ/", "giai đoạn"], ["digital product", "/ˈdɪdʒɪtl ˈprɒdʌkt/", "sản phẩm số"]],
      meo: "Theo PowerPoint của thầy, phần “Vận dụng” (Bài 1: bảng vận tốc vận động viên xe đạp – vẽ đồ thị v – t, mô tả; Bài 2: xe máy theo đồ thị – bài tập trang 43 SGK). Gợi ý đã tính lại: (8 − 5)/5 = 0,6; (10 − 8)/10 = 0,2; (16 − 10)/15 = 0,4 m/s². Ghi chú: 10–20 s vận tốc tăng 1 m/s mỗi 5 s (đoạn 5–10 s tăng 3 m/s) nên 5–20 s không phải một đoạn biến đổi đều. Sơ đồ tư duy số theo năng lực 3.1.NC1b."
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
            ["uniformly accelerated motion", "chuyển động biến đổi đều"],
            ["instantaneous velocity", "vận tốc tức thời"],
            ["initial velocity", "vận tốc ban đầu"],
            ["velocity–time graph", "đồ thị vận tốc – thời gian"],
            ["area under the graph", "diện tích dưới đồ thị"],
            ["slope", "độ dốc"],
            ["from rest", "từ trạng thái nghỉ"],
            ["stopping distance", "quãng đường dừng xe"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What does the slope of a v–t graph tell us?", "Độ dốc của đồ thị v – t cho biết gì?", "The acceleration (gia tốc)."]],
      lenh: [["Read it aloud, please.", "Em đọc to nhé."]],
      tu: [["match", "/mætʃ/", "ghép"]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm."
    },

    /* ---- Thêm: đúng hay sai ---- */
    {
      them: true, phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Trong chuyển động thẳng biến đổi đều, gia tốc không đổi.", en: "In uniformly accelerated linear motion, the acceleration is constant.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Đồ thị v – t của chuyển động thẳng biến đổi đều là một đường cong.", en: "The v–t graph of uniformly accelerated motion is a curve.", dung: false,
              giai: { vi: "Sai. v = v₀ + at là hàm bậc nhất → đường thẳng.", en: "False. v = v₀ + at is linear → a straight line." } },
            { vi: "Diện tích dưới đồ thị v – t cho biết độ dịch chuyển.", en: "The area under a v–t graph gives the displacement.", dung: true,
              giai: { vi: "Đúng (phần dưới trục t mang dấu âm).", en: "True (the area below the t-axis is negative)." } },
            { vi: "Công thức v² − v₀² = 2ad có chứa thời gian t.", en: "The equation v² − v₀² = 2ad contains the time t.", dung: false,
              giai: { vi: "Sai. Đây là công thức không chứa t.", en: "False. It is the equation without t." } },
            { vi: "Chuyển động chậm dần đều thì a⃗ ngược chiều v⃗.", en: "When slowing down uniformly, a⃗ is opposite to v⃗.", dung: true,
              giai: { vi: "Đúng, a·v < 0.", en: "True, a·v < 0." } },
            { vi: "Vật xuất phát từ nghỉ thì d = ½at².", en: "For an object starting from rest, d = ½at².", dung: true,
              giai: { vi: "Đúng, vì v₀ = 0.", en: "True, because v₀ = 0." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["Show me your card.", "Giơ thẻ lên nào."]],
      tu: [["curve", "/kɜːv/", "đường cong"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ."
    },

    /* ===== 21. Ghi nhớ và nhiệm vụ về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Nội dung cần nắm – Nhiệm vụ về nhà", en: "Key points – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Chuyển động thẳng biến đổi đều: quỹ đạo thẳng, **a = hằng số**; nhanh dần đều: a⃗ cùng chiều v⃗; chậm dần đều: a⃗ ngược chiều v⃗.", en: "Uniformly accelerated linear motion: straight path, **a = constant**; speeding up: a⃗ same direction as v⃗; slowing down: a⃗ opposite to v⃗." },
          { vi: "**v = v₀ + at** – đồ thị v – t là đường thẳng, độ dốc = a.", en: "**v = v₀ + at** – the v–t graph is a straight line; its slope = a." },
          { vi: "**d = v₀t + ½at²** = diện tích dưới đồ thị v – t; **x = x₀ + v₀t + ½at²**.", en: "**d = v₀t + ½at²** = the area under the v–t graph; **x = x₀ + v₀t + ½at²**." },
          { vi: "**v² − v₀² = 2ad** (không chứa t).", en: "**v² − v₀² = 2ad** (no t)." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Học bài, làm bài tập trang 43 SGK (bảng vận động viên xe đạp, đồ thị xe máy).", en: "Revise the lesson and do the exercises on page 43 of the textbook (the cyclist table, the motorbike graph)." },
          { vi: "Hoàn thành sơ đồ tư duy số về các công thức (slide 18) và bảng tính mô hình dự báo (slide 16).", en: "Finish your digital mind map of the equations (slide 18) and the prediction spreadsheet (slide 16)." },
          { vi: "Xem trước Bài 10. Sự rơi tự do.", en: "Read Lesson 10. Free fall." }
        ] }
      ],
      giang: [
        ["Let's sum up the four equations of uniformly accelerated motion.", "Cùng tổng kết bốn công thức của chuyển động biến đổi đều."],
        ["Next lesson, we study free fall – a special case of this motion.", "Bài sau chúng ta học sự rơi tự do – một trường hợp riêng của chuyển động này."],
        ["Thank you, class. See you next time!", "Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [["Which equation do you use if you do not know the time?", "Không biết thời gian thì dùng công thức nào?", "v² − v₀² = 2ad."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["free fall", "/friː fɔːl/", "rơi tự do"]],
      meo: "Theo PowerPoint của thầy, slide “Nội dung cần nắm” (I – IV) và nhiệm vụ “Học bài và làm bài tập trang 43 SGK; xem trước Bài 10”. Trang bai/vl10-chuyen-dong-bien-doi-deu và 3 đề luyện tập Bài 9 trên trang để giao thêm."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 10. Sự rơi tự do.", en: "See you in Lesson 10. Free fall." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
