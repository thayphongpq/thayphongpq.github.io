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
   Hình: dùng lại ../bai/hinh/vl10-b10-ong-newton.svg, ../bai/hinh/vl10-b10-hoat-nghiem.svg;
   hình mới tự vẽ trong thư mục vl10-bai10/: bo-do-g.svg (sơ đồ bộ đo g), roi-co-can.svg (đồ thị mô hình) – sơ đồ minh hoạ.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Toàn bộ tiến trình (chưa đối chiếu PowerPoint). Khởi động dùng ô chữ GRAVITY ôn Bài 8–9 do người soạn đặt.
   - Bảng số liệu đo g (slide 10) và mô hình lực cản (slide 11, hệ số cản k = 0,1 m⁻¹) là SỐ LIỆU MINH HOẠ.
   - Giá trị g ở xích đạo ≈ 9,78 m/s², ở hai cực ≈ 9,83 m/s² là giá trị phổ biến; nếu SGK in bảng khác, dùng số liệu SGK. */
window.BAI_GIANG = {
  ma: "vl10-bai10",
  tomTat: "../#/bai/bai-10-su-roi-tu-do",
  tieuDe: { vi: "Bài 10. Sự rơi tự do", en: "Lesson 10. Free fall" },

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
      meo: "Bài 1 tiết (Phụ lục III: tuần 9). Tiến trình: khởi động (4′) → I. Sự rơi trong không khí (5′) → II. Rơi tự do: định nghĩa, ống Newton (4′), đặc điểm (4′), công thức và g (5′), ví dụ (4′) → đo g, xử lí số liệu (5′) → AI: lí thuyết và thực tế (4′) → luyện tập hộp quà (5′) → củng cố (2′) → về nhà (2′). Slide vận dụng và Đúng/Sai là phần thêm. CHƯA ĐỐI CHIẾU ĐƯỢC PowerPoint của thầy (tệp không đọc được) – soạn theo SGK KNTT và Phụ lục I/III. Bài 11 (thực hành đo g) sẽ làm thí nghiệm thật."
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
        { p: { vi: "**Năng lực**: làm thí nghiệm đơn giản về sự rơi; giải bài tập rơi tự do; tính g và sai số từ số liệu thực nghiệm. **Phẩm chất**: hứng thú; tỉ mỉ, trung thực khi xử lí số liệu; bảo quản thiết bị.", en: "**Skills**: do simple falling experiments; solve free-fall problems; calculate g and its error from data. **Attitudes**: be curious; be careful and honest with data; take care of the equipment." } }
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
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLb). Thực hiện ở slide 10 (đo g, bảng số liệu, an toàn thiết bị) và slide 11 (mô hình lực cản, AI phân tích video)."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 4,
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
          [ { hinh: "../bai/hinh/vl10-b10-ong-newton.svg", w: 520, h: 440, alt: "Ống Newton: có không khí bi rơi trước; hút hết không khí bi và lông chim rơi như nhau",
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
      meo: "Theo SGK KNTT, II.1 (định nghĩa) và thí nghiệm ống Newton. Hình dùng lại từ trang bài học. Nếu trường có ống Newton và bơm chân không: làm thí nghiệm thật (phần thêm)."
    },

    /* ===== 7. Đặc điểm ===== */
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
          [ { hinh: "../bai/hinh/vl10-b10-hoat-nghiem.svg", w: 520, h: 545, alt: "Ảnh hoạt nghiệm vật rơi tự do tại t = 0, 1, 2, 3 s với g = 10 m/s²",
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
      meo: "Theo SGK KNTT, II. Đặc điểm của chuyển động rơi tự do (phương, chiều, tính chất, gia tốc) và Phụ lục I. Hình ảnh hoạt nghiệm dùng lại từ trang bài học (g = 10 m/s²: 5 – 15 – 25 m)."
    },

    /* ===== 8. Công thức, g ===== */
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

    /* ===== 9. Ví dụ ===== */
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

    /* ===== 10. Đo g – năng lực số ===== */
    {
      phut: 5,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Đo gia tốc rơi tự do và xử lí số liệu", en: "Measuring g and processing the data" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai10/bo-do-g.svg", w: 800, h: 460, alt: "Bộ đo g: nam châm điện giữ bi thép, cổng quang cách quãng s, đồng hồ hiện số, hộp công tắc",
              chu: { vi: "Ngắt công tắc → nam châm nhả bi, đồng hồ bắt đầu đếm; bi qua cổng quang → đồng hồ dừng.", en: "Turn off the switch → the magnet releases the ball and the timer starts; the ball passes the light gate → the timer stops." } },
            { ds: [
              { vi: "**An toàn thiết bị [4.1.NC1a]:** kiểm tra điện áp nguồn, cắm đúng cổng; không để bi rơi trúng cổng quang; tắt nguồn nam châm khi không dùng.", en: "**Device safety [4.1.NC1a]:** check the supply voltage and plug into the right socket; do not let the ball hit the light gate; switch off the magnet when not in use." }
            ] } ],
          [ { bang: {
              dau: [{ vi: "s (m)", en: "s (m)" }, { vi: "t (s)", en: "t (s)" }, { vi: "g = 2s / t² (m/s²)", en: "g = 2s / t² (m/s²)" }],
              hang: [
                [{ vi: "0,200", en: "0.200" }, { vi: "0,202", en: "0.202" }, { vi: "9,80", en: "9.80" }],
                [{ vi: "0,400", en: "0.400" }, { vi: "0,286", en: "0.286" }, { vi: "9,78", en: "9.78" }],
                [{ vi: "0,600", en: "0.600" }, { vi: "0,350", en: "0.350" }, { vi: "9,80", en: "9.80" }],
                [{ vi: "0,800", en: "0.800" }, { vi: "0,405", en: "0.405" }, { vi: "9,75", en: "9.75" }]
              ]
            } },
            { p: { vi: "**Bảng tính [1.3.NC1a]:** C2 `=2*A2/B2^2`; trung bình `=AVERAGE(C2:C5)` ≈ **9,78 m/s²**; sai số tuyệt đối trung bình Δg ≈ 0,02 m/s² → **g = 9,78 ± 0,02 m/s²** (số liệu minh hoạ).", en: "**Spreadsheet [1.3.NC1a]:** C2 `=2*A2/B2^2`; mean `=AVERAGE(C2:C5)` ≈ **9.78 m/s²**; mean absolute error Δg ≈ 0.02 m/s² → **g = 9.78 ± 0.02 m/s²** (illustrative data)." } } ]
        ] }
      ],
      giang: [
        ["The ball starts from rest, so g equals two s over t squared.", "Bi bắt đầu từ nghỉ nên g = 2s/t²."],
        ["Put the data in a spreadsheet and find the mean value of g.", "Nhập số liệu vào bảng tính và tính giá trị trung bình của g."],
        ["Handle the electromagnet and the timer with care.", "Sử dụng nam châm điện và đồng hồ cẩn thận."]
      ],
      hoiGV: [
        ["Why do we measure several times and at several distances?", "Vì sao phải đo nhiều lần, ở nhiều quãng đường?", "To reduce random errors and check the result (giảm sai số ngẫu nhiên)."],
        ["Our g is a little smaller than 9.8. What could cause this?", "g đo được nhỏ hơn 9,8 một chút. Nguyên nhân có thể là gì?", "Air resistance, the magnet releasing late, measuring s wrongly (lực cản, nam châm nhả chậm, đo s sai)."]
      ],
      lenh: [["Do not drop the ball on the light gate.", "Không để bi rơi trúng cổng quang."], ["Write your results in the shared table.", "Ghi kết quả vào bảng chung."]],
      tu: [["light gate", "/laɪt ɡeɪt/", "cổng quang"], ["mean value", "/miːn ˈvæljuː/", "giá trị trung bình"], ["absolute error", "/ˈæbsəluːt ˈerə(r)/", "sai số tuyệt đối"]],
      meo: "Theo Phụ lục I (“tính g và xác định sai số từ số liệu thực nghiệm”) và năng lực số 4.1.NC1a, 1.3.NC1a. SỐ LIỆU MINH HOẠ (tạo quanh g = 9,8 m/s²). Đã tính lại: 2·0,2/0,202² = 9,803; 0,8/0,286² = 9,780; 1,2/0,350² = 9,796; 1,6/0,405² = 9,755; trung bình 9,783; Δg trung bình 0,016 ≈ 0,02 m/s². Bài 11 thực hành đo thật với bộ thí nghiệm của trường."
    },

    /* ===== 11. AI: lí thuyết và thực tế ===== */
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

    /* ===== 12. Hộp quà ===== */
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

    /* ===== 14. Củng cố: ghép thẻ ===== */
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

    /* ===== 16. Tổng kết ===== */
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
      meo: "Bài về nhà đã tính lại: t = √(2·80/10) = 4 s; v = 40 m/s; giây cuối: 80 − ½·10·3² = 80 − 45 = 35 m. Trang bai/vl10-b10-roi-tu-do có câu tự kiểm tra để giao thêm."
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
