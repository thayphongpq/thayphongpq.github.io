/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 3 Thuc hanh tinh sai so trong phep do - ghi ket qua do.pptx" (Google Drive) –
     đã đọc phần chữ: ôn Bài 2 (dùng ở Bài 2), I. Phép đo trực tiếp – gián tiếp (bình chia độ, cân; Phiếu 1 – đo tốc độ
     xe ô tô đồ chơi), II.1 Phân loại sai số (VD1 Hình 3.3 hai thước; VD2 Hình 3.2; VD3 Hình 3.4 cân trái cây),
     Phiếu 2 (cách tính sai số), Phiếu 3 (sai số phép đo gián tiếp), quy tắc làm tròn, các bước làm bài toán sai số,
     Luyện tập Câu 3 (Bảng 3.1: 5 lần đo s, t), Câu 1 (t = 2,2458 s; Δt = 0,00256 s), Câu 2 (a = 51 ± 1 cm, b = 49 ± 1 cm).
     Công thức (Equation) bị mất → dựng lại theo SGK KNTT. Mọi số liệu tính lại bằng máy (Python).
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 2;
     năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b03-sai-so-phep-do.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b03-sai-so.svg (chữ tiếng Việt); hình mới vl10-bai03/hai-thuoc.svg (VD1, vẽ lại
   theo ý Hình 3.3, bút chì dài 7,3 cm là số liệu minh hoạ), vl10-bai03/du-lieu-dau-ra.svg (sơ đồ NLd).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học.
   Kí hiệu: giá trị trung bình Ā, s̄, t̄, v̄ (dấu gạch trên); sai số dụng cụ ΔA_dc (en: instrument error).
   Thầy/cô nên kiểm tra lại:
   - Câu 3 (Bảng 3.1): PowerPoint ghi kết quả "0,6514 ± 0,00218 (m)", "3,514 ± 0,0218 (s)" (chưa làm tròn sai số). Ở đây
     làm tròn theo quy tắc: s = 0,6514 ± 0,0022 m; t = 3,514 ± 0,022 s (2 chữ số có nghĩa) hoặc 0,651 ± 0,002 m;
     3,51 ± 0,02 s (1 chữ số có nghĩa); v = 0,1854 ± 0,0018 m/s. Sai số dụng cụ lấy bằng nửa độ chia nhỏ nhất
     (0,0005 m; 0,005 s) như PowerPoint.
   - PowerPoint có một dòng "a. = 0,25 cm; b. = 0,05 cm" sau Phiếu 2 (không rõ ví dụ) – không đưa vào; VD1 dùng
     0,5 cm và 0,05 cm theo slide VD1 của PowerPoint.
   - Bảng dụng cụ đo (slide 6): độ chia nhỏ nhất là giá trị thường gặp ở phòng thí nghiệm, thầy/cô đối chiếu thiết bị
     của trường. */
window.BAI_GIANG = {
  ma: "vl10-bai03",
  tomTat: "../#/bai/bai-3-thuc-hanh-tinh-sai-so-trong-phep-do-ghi-ket-qua-do",
  tieuDe: { vi: "Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo", en: "Lesson 3. Practical: calculating measurement errors and recording results" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương I. Mở đầu", en: "Chapter 1. Introduction" },
      tieu: { vi: "Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo", en: "Lesson 3. Practical: calculating measurement errors and recording results" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 1 tiết · Tuần 2 (theo kế hoạch giáo dục)", en: "Time: 1 period · Week 2 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn Lesson 3: measurement errors.", "Chào cả lớp. Hôm nay chúng ta học Bài 3: sai số trong phép đo."],
        ["No measurement is perfect. Today you will learn how to find the error and write the result correctly.", "Không phép đo nào hoàn hảo. Hôm nay các em sẽ học cách tính sai số và ghi kết quả cho đúng."]
      ],
      lenh: [["Open your textbooks to Lesson 3, please.", "Các em mở sách đến Bài 3."], ["Take out your calculators.", "Các em lấy máy tính cầm tay ra."]],
      tu: [["measurement", "/ˈmeʒəmənt/", "phép đo"], ["error", "/ˈerə(r)/", "sai số"], ["result", "/rɪˈzʌlt/", "kết quả"]],
      meo: "Bài 1 tiết (Phụ lục III: tuần 2). Tiến trình: khởi động → I. Phép đo trực tiếp, gián tiếp → II.1 Sai số hệ thống, ngẫu nhiên → II.2 Cách tính sai số, ghi kết quả → II.3 Sai số gián tiếp → thực hành, xử lí số liệu Câu 3 → năng lực số (bảng tính), AI (chất lượng dữ liệu) → luyện tập → tổng kết (slide 1–17; slide 18–19 là phần thêm). Nếu thiếu giờ: slide 14 (bảng tính) làm mẫu 2 phút, giao nhóm hoàn thành ở nhà; slide 6 (dụng cụ đo) cho học sinh tự đọc. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Phát biểu được định nghĩa phép đo; phân biệt phép đo trực tiếp và phép đo gián tiếp.", en: "Define a measurement; tell a direct measurement from an indirect one." },
          { vi: "Nắm được sai số hệ thống, sai số ngẫu nhiên, sai số tuyệt đối, sai số tỉ đối.", en: "Understand systematic error, random error, absolute error and relative error." },
          { vi: "Nhận dạng được chữ số có nghĩa khi ghi kết quả đo.", en: "Recognise significant figures when you record a result." }
        ], so: true },
        { p: { vi: "**Năng lực**: phân biệt hai loại sai số; tính sai số tuyệt đối, tỉ đối; viết đúng kết quả đo; dùng dụng cụ đo độ dài, lực, thời gian, nhiệt độ, khối lượng; xác định sai số của phép đo gián tiếp.", en: "**Skills**: tell the two kinds of error apart; calculate absolute and relative errors; write results correctly; use instruments for length, force, time, temperature and mass; find the error of an indirect measurement." } },
        { p: { vi: "**Phẩm chất**: trung thực, khách quan khi ghi số liệu – không sửa số liệu cho “đẹp”; nghiêm túc, bảo quản thiết bị đo.", en: "**Attitudes**: be honest and objective with your data – never change numbers to make them “nice”; work seriously and look after the instruments." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["Remember: write down what you really measure. Never change your data.", "Nhớ nhé: ghi đúng những gì em thật sự đo được. Không bao giờ sửa số liệu."]
      ],
      hoiGV: [["Why is it wrong to change your data to make it look nice?", "Vì sao sửa số liệu cho “đẹp” là sai?", "It is dishonest and the result is no longer true (không trung thực, kết quả không còn đúng)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["direct measurement", "/dəˈrekt ˈmeʒəmənt/", "phép đo trực tiếp"], ["indirect measurement", "/ˌɪndəˈrekt ˈmeʒəmənt/", "phép đo gián tiếp"], ["significant figure", "/sɪɡˈnɪfɪkənt ˈfɪɡə(r)/", "chữ số có nghĩa"]],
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
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Tổ chức, lưu trữ, truy xuất số liệu đo trong bảng tính.", en: "Organise, store and find your measurement data in a spreadsheet." }],
            [{ vi: "5.1.NC1a", en: "5.1.NC1a" }, { vi: "Nhận ra và xử lí sự cố kĩ thuật khi dùng máy tính cầm tay, phần mềm tính toán.", en: "Find and fix technical problems with calculators and calculation software." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Chọn công cụ số phù hợp để tính sai số tuyệt đối, tỉ đối chính xác.", en: "Choose suitable digital tools to calculate absolute and relative errors accurately." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Hiểu khâu thu thập, xử lí dữ liệu trong phát triển AI; đánh giá hiệu quả công cụ tính toán số khi xử lí sai số.", en: "Understand data collection and processing in AI development; judge how well digital tools handle errors." }],
            [{ vi: "NLd", en: "NLd" }, { vi: "Liên hệ mục tiêu đo – dữ liệu thu thập – kết quả đầu ra của một hệ thống xử lí số liệu.", en: "Link the goal of a measurement, the data collected and the output of a simple data-processing system." }]
          ]
        } }
      ],
      giang: [
        ["Today we use a calculator and a spreadsheet to find errors.", "Hôm nay chúng ta dùng máy tính cầm tay và bảng tính để tính sai số."],
        ["Good data gives good results. This is also true for AI.", "Dữ liệu tốt cho kết quả tốt. Điều này cũng đúng với AI."]
      ],
      tu: [["spreadsheet", "/ˈspredʃiːt/", "bảng tính"], ["data", "/ˈdeɪtə/", "dữ liệu, số liệu"], ["output", "/ˈaʊtpʊt/", "đầu ra"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 14 (bảng tính, sự cố máy tính) và slide 15 (chất lượng dữ liệu, sơ đồ mục tiêu – dữ liệu – đầu ra)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 2,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Ba bạn đo, ba kết quả – ai đúng?", en: "Three students, three results – who is right?" },
      khoi: [
        { p: { vi: "Ba bạn cùng đo chiều dài một quyển sách bằng một thước, được: **24,1 cm; 24,3 cm; 24,2 cm**. Vì sao kết quả khác nhau? Ta nên ghi chiều dài quyển sách thế nào?", en: "Three students measure the length of the same book with the same ruler: **24.1 cm, 24.3 cm, 24.2 cm**. Why are the results different? How should we write the length of the book?" } },
        { hoi: {
          cau: { vi: "Cách ghi nào hợp lí nhất?", en: "Which is the best way to write the result?" },
          chon: [{ vi: "24,2 ± 0,1 cm", en: "24.2 ± 0.1 cm" }, { vi: "24,3 cm vì lớn nhất", en: "24.3 cm because it is the largest" }, { vi: "24,1 cm vì đo trước", en: "24.1 cm because it was first" }],
          dung: 0,
          giai: { vi: "Lấy giá trị trung bình (24,2 cm) và ghi kèm sai số. Hôm nay ta học cách tính sai số đó.", en: "Take the mean (24.2 cm) and write it with an error. Today we learn how to calculate that error." }
        } }
      ],
      giang: [
        ["Three students measure one book. They get three different numbers.", "Ba bạn đo một quyển sách. Các bạn được ba số khác nhau."],
        ["Nobody is cheating. Every measurement has an error.", "Không ai gian lận cả. Phép đo nào cũng có sai số."]
      ],
      hoiGV: [["Why are the three results different?", "Vì sao ba kết quả khác nhau?", "The ruler, the eyes, the way we put the ruler… (dụng cụ, mắt nhìn, cách đặt thước…)."]],
      lenh: [["Guess first, then we will check.", "Đoán trước đã, rồi chúng ta kiểm tra."]],
      tu: [["mean", "/miːn/", "giá trị trung bình"], ["guess", "/ɡes/", "đoán"]],
      meo: "Tình huống khởi động do người soạn đặt (số liệu minh hoạ); trung bình (24,1 + 24,3 + 24,2) : 3 = 24,2 cm; sai số ngẫu nhiên trung bình (0,1 + 0,1 + 0) : 3 ≈ 0,07 cm, cộng sai số dụng cụ 0,05 cm (thước chia mm) ≈ 0,1 cm."
    },

    /* ===== 5. I. Phép đo trực tiếp và gián tiếp ===== */
    {
      phut: 3,
      hd: { vi: "I. Phép đo trực tiếp và gián tiếp", en: "I. Direct and indirect measurements" },
      tieu: { vi: "Phép đo trực tiếp và phép đo gián tiếp", en: "Direct and indirect measurements" },
      khoi: [
        { p: { vi: "**Phép đo** một đại lượng vật lí là phép so sánh nó với đại lượng cùng loại được chọn làm đơn vị. Ví dụ: đo thể tích bằng **bình chia độ** (dụng cụ đo), đo khối lượng bằng **cân**.", en: "**Measuring** a physical quantity means comparing it with a quantity of the same kind chosen as the unit. Examples: measure volume with a **measuring cylinder** (the instrument), mass with a **balance**." } },
        { bang: {
          dau: [{ vi: "Phép đo trực tiếp", en: "Direct measurement" }, { vi: "Phép đo gián tiếp", en: "Indirect measurement" }],
          hang: [
            [{ vi: "Giá trị đọc **trực tiếp** trên dụng cụ đo.", en: "We read the value **directly** on the instrument." }, { vi: "Giá trị xác định **qua công thức** từ các đại lượng đo trực tiếp.", en: "We find the value **with a formula** from directly measured quantities." }],
            [{ vi: "Ví dụ: khối lượng (cân), thể tích (bình chia độ), quãng đường (thước), thời gian (đồng hồ).", en: "Examples: mass (balance), volume (measuring cylinder), distance (ruler), time (clock)." }, { vi: "Ví dụ: khối lượng riêng **D = m / V**; tốc độ **v = s / t**.", en: "Examples: density **D = m / V**; speed **v = s / t**." }]
          ]
        } },
        { p: { vi: "**Phiếu 1 – Câu 2.** Đo tốc độ xe ô tô đồ chơi chỉ bằng thước và đồng hồ bấm giây: chọn vạch xuất phát; bấm giờ từ lúc xe chạy đến lúc dừng; đo quãng đường bằng thước; tính **v = s / t**. Đo s, t là phép đo **trực tiếp**; đo v là phép đo **gián tiếp**.", en: "**Worksheet 1 – Question 2.** Measure the speed of a toy car with only a ruler and a stopwatch: choose a start line; time the car from start to stop; measure the distance with the ruler; calculate **v = s / t**. Measuring s and t is **direct**; finding v is **indirect**." } }
      ],
      giang: [
        ["A direct measurement: we read the number on the instrument.", "Phép đo trực tiếp: ta đọc số trên dụng cụ đo."],
        ["An indirect measurement: we calculate it with a formula.", "Phép đo gián tiếp: ta tính bằng công thức."],
        ["Speed is an indirect measurement because v equals s divided by t.", "Tốc độ là phép đo gián tiếp vì v bằng s chia t."]
      ],
      hoiGV: [
        ["Is measuring your height with a tape measure direct or indirect?", "Đo chiều cao bằng thước dây là trực tiếp hay gián tiếp?", "Direct (trực tiếp)."],
        ["Is finding the area of the classroom from its length and width direct or indirect?", "Tính diện tích lớp học từ chiều dài và chiều rộng là trực tiếp hay gián tiếp?", "Indirect – S = a · b (gián tiếp)."]
      ],
      lenh: [["Work in pairs. Complete Worksheet 1.", "Làm theo cặp. Hoàn thành Phiếu học tập 1."]],
      tu: [["instrument", "/ˈɪnstrəmənt/", "dụng cụ đo"], ["measuring cylinder", "/ˈmeʒərɪŋ ˈsɪlɪndə(r)/", "bình chia độ"], ["balance", "/ˈbæləns/", "cân"], ["density", "/ˈdensəti/", "khối lượng riêng"]],
      meo: "Theo PowerPoint của thầy, slide “I. Phép đo trực tiếp và phép đo gián tiếp” (bình chia độ, cân; Câu 1; khối lượng riêng) và Phiếu học tập số 1 – Câu 2 (phương án đo tốc độ xe ô tô đồ chơi, a–d). Công thức trong PowerPoint bị mất → D = m/V, v = s/t."
    },

    /* ===== 6. Dụng cụ đo cơ bản ===== */
    {
      phut: 2,
      hd: { vi: "I. Phép đo trực tiếp và gián tiếp", en: "I. Direct and indirect measurements" },
      tieu: { vi: "Một số dụng cụ đo cơ bản", en: "Some basic measuring instruments" },
      khoi: [
        { bang: {
          dau: [{ vi: "Đại lượng", en: "Quantity" }, { vi: "Dụng cụ", en: "Instrument" }, { vi: "Độ chia nhỏ nhất (thường gặp)", en: "Smallest division (typical)" }, { vi: "Sai số dụng cụ ≈ ½ độ chia nhỏ nhất", en: "Instrument error ≈ ½ division" }],
          hang: [
            [{ vi: "Độ dài", en: "Length" }, { vi: "Thước kẻ, thước dây", en: "Ruler, tape measure" }, { vi: "1 mm", en: "1 mm" }, { vi: "0,5 mm", en: "0.5 mm" }],
            [{ vi: "Lực", en: "Force" }, { vi: "Lực kế", en: "Newton meter" }, { vi: "0,1 N", en: "0.1 N" }, { vi: "0,05 N", en: "0.05 N" }],
            [{ vi: "Thời gian", en: "Time" }, { vi: "Đồng hồ bấm giây, đồng hồ đo thời gian hiện số", en: "Stopwatch, digital timer" }, { vi: "0,01 s", en: "0.01 s" }, { vi: "0,005 s", en: "0.005 s" }],
            [{ vi: "Nhiệt độ", en: "Temperature" }, { vi: "Nhiệt kế", en: "Thermometer" }, { vi: "1 °C", en: "1 °C" }, { vi: "0,5 °C", en: "0.5 °C" }],
            [{ vi: "Khối lượng", en: "Mass" }, { vi: "Cân điện tử", en: "Electronic balance" }, { vi: "0,1 g", en: "0.1 g" }, { vi: "0,05 g", en: "0.05 g" }]
          ]
        } },
        { p: { vi: "Trước khi đo: xem **giới hạn đo** và **độ chia nhỏ nhất**, hiệu chỉnh về số 0.", en: "Before measuring: check the **range** and the **smallest division**, and set the instrument to zero." } }
      ],
      giang: [
        ["Each instrument has a range and a smallest division.", "Mỗi dụng cụ đo có giới hạn đo và độ chia nhỏ nhất."],
        ["The instrument error is usually half of the smallest division.", "Sai số dụng cụ thường bằng một nửa độ chia nhỏ nhất."]
      ],
      hoiGV: [["A thermometer has a smallest division of 1 °C. What is its instrument error?", "Nhiệt kế có độ chia nhỏ nhất 1 °C. Sai số dụng cụ là bao nhiêu?", "0.5 °C."]],
      lenh: [["Look at the instrument on your desk. Find its smallest division.", "Quan sát dụng cụ trên bàn. Tìm độ chia nhỏ nhất của nó."]],
      tu: [["smallest division", "/ˈsmɔːlɪst dɪˈvɪʒn/", "độ chia nhỏ nhất"], ["newton meter", "/ˈnjuːtn ˈmiːtə(r)/", "lực kế"], ["stopwatch", "/ˈstɒpwɒtʃ/", "đồng hồ bấm giây"]],
      meo: "Theo Phụ lục I (“Sử dụng được một số dụng cụ thí nghiệm cơ bản để đo độ dài, lực, thời gian, nhiệt độ, khối lượng”). Độ chia nhỏ nhất là giá trị thường gặp (số liệu minh hoạ) – cho học sinh xem dụng cụ thật của trường và ghi lại. Với dụng cụ hiện số, sai số dụng cụ lấy theo nhà sản xuất (thường là một đơn vị của chữ số cuối)."
    },

    /* ===== 7. Sai số hệ thống ===== */
    {
      phut: 3,
      hd: { vi: "II. Sai số phép đo", en: "II. Measurement errors" },
      tieu: { vi: "1a. Sai số hệ thống", en: "1a. Systematic error" },
      khoi: [
        { ghiNho: [{ vi: "**Sai số hệ thống**: có tính quy luật, lặp lại ở tất cả các lần đo.", en: "**Systematic error**: follows a pattern and is repeated in every measurement." }] },
        { cot: [
          [ { ds: [
              { vi: "Nguyên nhân: dụng cụ đo (chưa hiệu chỉnh về số 0…); độ chia nhỏ nhất của dụng cụ (**sai số dụng cụ**, thường bằng ½ độ chia nhỏ nhất).", en: "Causes: the instrument (not set to zero…); its smallest division (**instrument error**, usually ½ of the smallest division)." },
              { vi: "Hạn chế: chọn dụng cụ chính xác, độ chia nhỏ nhất và giới hạn đo phù hợp; hiệu chỉnh dụng cụ trước khi đo.", en: "Reduce it: choose an accurate instrument with a suitable division and range; set the instrument to zero before measuring." }
            ] },
            { hoi: {
              cau: { vi: "VD1: Để đo chiều dài bút chì chính xác hơn, nên dùng thước nào?", en: "Example 1: To measure the pencil more accurately, which ruler should you use?" },
              chon: [{ vi: "Thước b (chia 1 mm)", en: "Ruler b (1 mm divisions)" }, { vi: "Thước a (chia 1 cm)", en: "Ruler a (1 cm divisions)" }],
              dung: 0,
              giai: { vi: "Sai số dụng cụ: thước a 0,5 cm; thước b 0,05 cm → thước b chính xác hơn.", en: "Instrument error: ruler a 0.5 cm; ruler b 0.05 cm → ruler b is more accurate." }
            } } ],
          [ { hinh: "vl10-bai03/hai-thuoc.svg", w: 800, h: 390, alt: "Hai thước đo bút chì: thước chia 1 cm và thước chia 1 mm",
              chu: { vi: "VD1 (ý Hình 3.3 SGK): thước a chia 1 cm, thước b chia 1 mm.", en: "Example 1 (idea of textbook Figure 3.3): ruler a has 1 cm divisions, ruler b has 1 mm divisions." } } ]
        ] }
      ],
      giang: [
        ["A systematic error repeats in every measurement.", "Sai số hệ thống lặp lại ở mọi lần đo."],
        ["For example, a scale that is not set to zero always gives a wrong reading.", "Ví dụ, cân chưa chỉnh về số 0 luôn cho số chỉ sai."],
        ["Ruler b has smaller divisions, so it is more accurate.", "Thước b có độ chia nhỏ hơn nên chính xác hơn."]
      ],
      hoiGV: [["How can we reduce a systematic error?", "Làm thế nào để hạn chế sai số hệ thống?", "Set the instrument to zero; choose a better instrument (hiệu chỉnh; chọn dụng cụ phù hợp)."]],
      lenh: [["Look at the two rulers and compare.", "Nhìn hai thước và so sánh."]],
      tu: [["systematic error", "/ˌsɪstəˈmætɪk ˈerə(r)/", "sai số hệ thống"], ["instrument error", "/ˈɪnstrəmənt ˈerə(r)/", "sai số dụng cụ"], ["set to zero", "/set tə ˈzɪərəʊ/", "hiệu chỉnh về số 0"]],
      meo: "Theo PowerPoint của thầy, slide “1. Phân loại sai số – a. Sai số hệ thống” và VD1 (Hình 3.3: sai số dụng cụ thước a 0,5 cm, thước b 0,05 cm → dùng thước b). Hình hai thước vẽ lại, chiều dài bút chì 7,3 cm là số liệu minh hoạ."
    },

    /* ===== 8. Sai số ngẫu nhiên ===== */
    {
      phut: 2,
      hd: { vi: "II. Sai số phép đo", en: "II. Measurement errors" },
      tieu: { vi: "1b. Sai số ngẫu nhiên", en: "1b. Random error" },
      khoi: [
        { ghiNho: [{ vi: "**Sai số ngẫu nhiên**: do sai sót, phản xạ của người đo hoặc yếu tố ngẫu nhiên bên ngoài; nguyên nhân không rõ ràng; làm kết quả **phân tán** quanh giá trị trung bình. Hạn chế: **đo nhiều lần, lấy giá trị trung bình**.", en: "**Random error**: comes from the observer's mistakes and reactions or from random outside factors; the cause is not clear; the results **scatter** around the mean. Reduce it: **measure many times and take the mean**." }] },
        { bang: {
          dau: [{ vi: "Tình huống (SGK)", en: "Situation (textbook)" }, { vi: "Nguyên nhân sai số", en: "Cause of error" }, { vi: "Cách hạn chế", en: "How to reduce it" }],
          hang: [
            [{ vi: "VD2a – đo bút chì", en: "Ex 2a – measuring a pencil" }, { vi: "Chưa đặt đầu bút đúng vạch số 0", en: "The pencil end is not at the zero mark" }, { vi: "Đặt một đầu vật trùng vạch 0", en: "Put one end exactly at zero" }],
            [{ vi: "VD2b – đọc thước", en: "Ex 2b – reading a ruler" }, { vi: "Hướng đặt mắt chưa đúng", en: "Eye in the wrong position" }, { vi: "Đặt mắt vuông góc với vạch chia", en: "Look straight at the mark" }],
            [{ vi: "VD2c, VD3 – cân", en: "Ex 2c, Ex 3 – a scale" }, { vi: "Chưa hiệu chỉnh cân về 0; đĩa cân lệch; nhìn kim lệch", en: "Scale not at zero; pan not level; looking at the needle from the side" }, { vi: "Hiệu chỉnh về 0; đặt cân thăng bằng; nhìn trực diện kim", en: "Set to zero; level the pan; look straight at the needle" }]
          ]
        } }
      ],
      giang: [
        ["A random error has no clear pattern. Sometimes the result is bigger, sometimes smaller.", "Sai số ngẫu nhiên không có quy luật rõ ràng. Lúc kết quả lớn hơn, lúc nhỏ hơn."],
        ["To reduce it, we measure many times and take the mean.", "Để hạn chế, ta đo nhiều lần rồi lấy giá trị trung bình."]
      ],
      hoiGV: [["Why do we measure five times instead of once?", "Vì sao đo năm lần thay vì một lần?", "To reduce random error (để hạn chế sai số ngẫu nhiên)."]],
      lenh: [["Look at Figure 3.2 in your textbook.", "Quan sát Hình 3.2 trong SGK."]],
      tu: [["random error", "/ˈrændəm ˈerə(r)/", "sai số ngẫu nhiên"], ["scatter", "/ˈskætə(r)/", "phân tán"], ["observer", "/əbˈzɜːvə(r)/", "người đo, người quan sát"]],
      meo: "Theo PowerPoint của thầy, slide “b. Sai số ngẫu nhiên”, VD2 (Hình 3.2: chưa đặt đầu bút đúng vạch 0; hướng mắt chưa đúng; chưa hiệu chỉnh cân) và VD3 (Hình 3.4: cân túi trái cây – hiệu chỉnh về 0, đặt đĩa cân thăng bằng, mắt nhìn trực diện kim). PowerPoint xếp VD2a, VD2c, VD3 vào nguyên nhân gây sai số nói chung (có ý thuộc sai số hệ thống như cân chưa chỉnh 0)."
    },

    /* ===== 9. Cách tính sai số phép đo trực tiếp ===== */
    {
      phut: 4,
      hd: { vi: "II. Sai số phép đo", en: "II. Measurement errors" },
      tieu: { vi: "2. Cách xác định sai số của phép đo trực tiếp (Phiếu 2)", en: "2. Finding the error of a direct measurement (Worksheet 2)" },
      khoi: [
        { cot: [
          [ { ds: [
              { vi: "Giá trị trung bình: **Ā = (A₁ + A₂ + … + Aₙ) / n**", en: "Mean value: **Ā = (A₁ + A₂ + … + Aₙ) / n**" },
              { vi: "Sai số tuyệt đối mỗi lần đo: **ΔAᵢ = |Ā − Aᵢ|**", en: "Absolute error of each reading: **ΔAᵢ = |Ā − Aᵢ|**" },
              { vi: "Sai số tuyệt đối trung bình (sai số ngẫu nhiên): **ΔĀ = (ΔA₁ + ΔA₂ + … + ΔAₙ) / n**", en: "Mean absolute error (random error): **ΔĀ = (ΔA₁ + ΔA₂ + … + ΔAₙ) / n**" },
              { vi: "Sai số dụng cụ **ΔA_dc** ≈ ½ độ chia nhỏ nhất (thước kẻ, cân, bình chia độ…).", en: "Instrument error **ΔA_dc** ≈ ½ of the smallest division (ruler, scale, measuring cylinder…)." },
              { vi: "Sai số tuyệt đối của phép đo: **ΔA = ΔĀ + ΔA_dc**", en: "Absolute error of the measurement: **ΔA = ΔĀ + ΔA_dc**" }
            ], so: true } ],
          [ { hinh: "../bai/hinh/vl10-b03-sai-so.svg", w: 520, h: 420, alt: "Năm lần đo thời gian nằm quanh giá trị trung bình 0,400 s, kết quả 0,400 ± 0,002 s",
              chu: { vi: "Ví dụ: 5 lần đo t nằm quanh t̄ = 0,400 s; kết quả t = 0,400 ± 0,002 s.", en: "Example: 5 readings of t scatter around t̄ = 0.400 s; result t = 0.400 ± 0.002 s." } } ]
        ] }
      ],
      giang: [
        ["Step one: find the mean. Step two: find the difference for each reading.", "Bước một: tính giá trị trung bình. Bước hai: tính độ lệch của từng lần đo."],
        ["Step three: find the mean of these differences. This is the random error.", "Bước ba: tính trung bình các độ lệch. Đó là sai số ngẫu nhiên."],
        ["Finally, add the instrument error.", "Cuối cùng, cộng thêm sai số dụng cụ."]
      ],
      hoiGV: [
        ["Why do we use the absolute value in ΔAᵢ?", "Vì sao dùng giá trị tuyệt đối trong ΔAᵢ?", "Errors are positive; otherwise they cancel out (sai số luôn dương, nếu không chúng triệt tiêu nhau)."],
        ["How do you read “ΔA” in English?", "Đọc “ΔA” bằng tiếng Anh thế nào?", "Delta A."]
      ],
      lenh: [["Copy the formulas into your notebook.", "Chép các công thức vào vở."]],
      tu: [["absolute error", "/ˈæbsəluːt ˈerə(r)/", "sai số tuyệt đối"], ["mean value", "/miːn ˈvæljuː/", "giá trị trung bình"], ["reading", "/ˈriːdɪŋ/", "số đo, số chỉ"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập số 2 (giá trị trung bình, sai số tuyệt đối mỗi lần đo, sai số tuyệt đối trung bình, sai số dụng cụ bằng nửa độ chia nhỏ nhất, sai số tuyệt đối = sai số ngẫu nhiên + sai số dụng cụ). Công thức bị mất khi đọc → viết lại theo SGK. Hình dùng lại từ trang bài học (ví dụ đồng hồ hiện số)."
    },

    /* ===== 10. Sai số tỉ đối, cách ghi kết quả ===== */
    {
      phut: 3,
      hd: { vi: "II. Sai số phép đo", en: "II. Measurement errors" },
      tieu: { vi: "Sai số tỉ đối và cách ghi kết quả đo", en: "Relative error and how to write the result" },
      khoi: [
        { cot: [
          [ { ghiNho: [
              { vi: "Sai số tỉ đối: **δA = (ΔA / Ā) · 100%** – cho biết mức độ chính xác của phép đo (δA càng nhỏ càng chính xác).", en: "Relative error: **δA = (ΔA / Ā) · 100%** – it shows how accurate the measurement is (the smaller δA, the more accurate)." },
              { vi: "Ghi kết quả: **A = Ā ± ΔA**", en: "Write the result: **A = Ā ± ΔA**" }
            ] },
            { ds: [
              { vi: "ΔA lấy 1 (tối đa 2) chữ số có nghĩa; Ā viết đến **cùng hàng thập phân** với ΔA.", en: "Round ΔA to 1 (at most 2) significant figures; write Ā to the **same decimal place** as ΔA." },
              { vi: "Làm tròn: chữ số bỏ đi < 5 → giữ nguyên (4,134 → 4,13 hoặc 4,1); ≥ 5 → tăng 1 đơn vị (4,168 → 4,17 hoặc 4,2).", en: "Rounding: dropped digit < 5 → keep (4.134 → 4.13 or 4.1); ≥ 5 → add one (4.168 → 4.17 or 4.2)." },
              { vi: "Chữ số có nghĩa: tính từ chữ số khác 0 đầu tiên bên trái. Ví dụ 0,0350 có 3 chữ số có nghĩa.", en: "Significant figures start from the first non-zero digit on the left. Example: 0.0350 has 3 significant figures." }
            ] } ],
          [ { hoi: {
              cau: { vi: "Đo được l̄ = 25,36 cm, Δl = 0,12 cm. Cách ghi đúng (ΔA lấy 1 chữ số có nghĩa) là", en: "You get l̄ = 25.36 cm and Δl = 0.12 cm. The correct result (Δl to 1 significant figure) is" },
              chon: [{ vi: "l = 25,4 ± 0,1 cm", en: "l = 25.4 ± 0.1 cm" }, { vi: "l = 25,36 ± 0,1 cm", en: "l = 25.36 ± 0.1 cm" }, { vi: "l = 25 ± 0,12 cm", en: "l = 25 ± 0.12 cm" }],
              dung: 0,
              giai: { vi: "Δl ≈ 0,1 cm (hàng phần mười) → l̄ làm tròn đến hàng phần mười: 25,4 cm.", en: "Δl ≈ 0.1 cm (tenths) → round l̄ to tenths: 25.4 cm." }
            } },
            { hoi: {
              cau: { vi: "Số 0,0350 có bao nhiêu chữ số có nghĩa?", en: "How many significant figures does 0.0350 have?" },
              chon: [{ vi: "3", en: "3" }, { vi: "5", en: "5" }, { vi: "2", en: "2" }],
              dung: 0,
              giai: { vi: "Các chữ số 3, 5, 0 (số 0 ở cuối phần thập phân có nghĩa).", en: "The digits 3, 5 and 0 (the final zero after the decimal point counts)." }
            } } ]
        ] }
      ],
      giang: [
        ["The relative error tells us how accurate the measurement is.", "Sai số tỉ đối cho biết phép đo chính xác đến mức nào."],
        ["We write the result as A equals A bar plus or minus delta A.", "Ta ghi kết quả là A bằng A trung bình cộng trừ đenta A."],
        ["The mean and the error must end at the same decimal place.", "Giá trị trung bình và sai số phải kết thúc ở cùng một hàng thập phân."]
      ],
      hoiGV: [["Which is more accurate: δ = 0.5% or δ = 2%?", "Phép đo nào chính xác hơn: δ = 0,5% hay δ = 2%?", "0.5% (sai số tỉ đối nhỏ hơn)."]],
      lenh: [["Round these numbers on your mini-board.", "Làm tròn các số này trên bảng con."]],
      tu: [["relative error", "/ˈrelətɪv ˈerə(r)/", "sai số tỉ đối"], ["round", "/raʊnd/", "làm tròn"], ["decimal place", "/ˈdesɪml pleɪs/", "hàng thập phân"], ["plus or minus", "/plʌs ɔː ˈmaɪnəs/", "cộng trừ (±)"]],
      meo: "Theo PowerPoint của thầy, slide “Nêu cách xác định sai số tỉ đối… cách ghi giá trị A” và “4. Cách ghi kết quả đo” (quy tắc làm tròn: 4,134 → 4,13 hoặc 4,1; 4,168 → 4,17 hoặc 4,2). Câu 25,36 ± 0,12 lấy theo trang bài học."
    },

    /* ===== 11. Sai số phép đo gián tiếp ===== */
    {
      phut: 3,
      hd: { vi: "II. Sai số phép đo", en: "II. Measurement errors" },
      tieu: { vi: "3. Sai số của phép đo gián tiếp (Phiếu 3) – các bước giải", en: "3. Errors in indirect measurements (Worksheet 3) – the steps" },
      khoi: [
        { cot: [
          [ { ghiNho: [
              { vi: "**Tổng hoặc hiệu:** F = X + Y hoặc F = X − Y → **ΔF = ΔX + ΔY** (cộng sai số tuyệt đối).", en: "**Sum or difference:** F = X + Y or F = X − Y → **ΔF = ΔX + ΔY** (add the absolute errors)." },
              { vi: "**Tích hoặc thương:** F = X · Y hoặc F = X / Y → **δF = δX + δY** (cộng sai số tỉ đối).", en: "**Product or quotient:** F = X · Y or F = X / Y → **δF = δX + δY** (add the relative errors)." },
              { vi: "Sau đó: **ΔF = δF · F̄**.", en: "Then: **ΔF = δF · F̄**." }
            ] } ],
          [ { bang: {
              dau: [{ vi: "Phép đo trực tiếp", en: "Direct measurement" }, { vi: "Phép đo gián tiếp", en: "Indirect measurement" }],
              hang: [
                [{ vi: "B1: tính Ā", en: "S1: find Ā" }, { vi: "B1: tính F̄ theo công thức (từ các giá trị trung bình)", en: "S1: find F̄ with the formula (use the means)" }],
                [{ vi: "B2: tính ΔAᵢ và ΔĀ", en: "S2: find ΔAᵢ and ΔĀ" }, { vi: "B2: tính ΔF (tổng, hiệu) hoặc δF (tích, thương) rồi ΔF", en: "S2: find ΔF (sum, difference) or δF (product, quotient), then ΔF" }],
                [{ vi: "B3: ΔA = ΔĀ + ΔA_dc", en: "S3: ΔA = ΔĀ + ΔA_dc" }, { vi: "B3: ghi F = F̄ ± ΔF", en: "S3: write F = F̄ ± ΔF" }],
                [{ vi: "B4: ghi A = Ā ± ΔA", en: "S4: write A = Ā ± ΔA" }, { vi: "—", en: "—" }]
              ]
            } } ]
        ] },
        { hoi: {
          cau: { vi: "Diện tích hình chữ nhật S = a · b, biết δa = 1%, δb = 2%. Sai số tỉ đối δS là", en: "The area of a rectangle is S = a · b, with δa = 1% and δb = 2%. The relative error δS is" },
          chon: [{ vi: "3%", en: "3%" }, { vi: "2%", en: "2%" }, { vi: "1%", en: "1%" }, { vi: "0,5%", en: "0.5%" }],
          dung: 0,
          giai: { vi: "Tích → cộng sai số tỉ đối: δS = 1% + 2% = 3%.", en: "Product → add relative errors: δS = 1% + 2% = 3%." }
        } }
      ],
      giang: [
        ["For a sum or a difference, add the absolute errors.", "Với tổng hoặc hiệu, cộng các sai số tuyệt đối."],
        ["For a product or a quotient, add the relative errors.", "Với tích hoặc thương, cộng các sai số tỉ đối."]
      ],
      hoiGV: [["Speed v = s / t. Which rule do we use?", "Tốc độ v = s / t. Ta dùng quy tắc nào?", "Quotient → δv = δs + δt (thương → cộng sai số tỉ đối)."]],
      lenh: [["Work in pairs. Complete Worksheet 3.", "Làm theo cặp. Hoàn thành Phiếu học tập 3."]],
      tu: [["sum", "/sʌm/", "tổng"], ["difference", "/ˈdɪfrəns/", "hiệu"], ["product", "/ˈprɒdʌkt/", "tích"], ["quotient", "/ˈkwəʊʃnt/", "thương"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập số 3 (sai số tuyệt đối của tổng, hiệu; sai số tỉ đối của tích, thương) và slide “Các bước làm bài toán tính sai số” (trực tiếp B1–B4, gián tiếp B1–B3). Công thức bị mất → viết lại theo SGK. Câu δS lấy theo trang bài học."
    },

    /* ===== 12. Thực hành: bảng số liệu Câu 3 ===== */
    {
      phut: 4,
      hd: { vi: "Thực hành · Practical", en: "Practical" },
      tieu: { vi: "Thực hành: Đo thời gian chuyển động của xe đồ chơi (Bảng 3.1)", en: "Practical: Timing a toy car (Table 3.1)" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Dụng cụ:** xe đồ chơi chạy pin, thước có độ chia nhỏ nhất 1 mm, đồng hồ đo thời gian có độ chia nhỏ nhất 0,01 s.", en: "**Equipment:** a battery toy car, a ruler with 1 mm divisions, a timer with 0.01 s divisions." } },
            { ds: [
              { vi: "Đánh dấu điểm A (xe xuất phát, v_A = 0) và điểm B.", en: "Mark point A (the car starts from rest, v_A = 0) and point B." },
              { vi: "Đo quãng đường s = AB bằng thước; ghi vào bảng.", en: "Measure the distance s = AB with the ruler; record it." },
              { vi: "Thả xe tại A, đo thời gian t xe đi từ A đến B.", en: "Release the car at A and time it from A to B." },
              { vi: "Lặp lại 5 lần; ghi **trung thực** từng số đo.", en: "Repeat 5 times; record every reading **honestly**." }
            ], so: true },
            { p: { vi: "**An toàn:** tắt công tắc xe khi không đo; không để xe lao khỏi bàn; cất pin đúng nơi quy định.", en: "**Safety:** switch the car off between runs; don't let it fall off the bench; put batteries in the right place." } } ],
          [ { bang: {
              dau: [{ vi: "Lần đo", en: "Trial" }, { vi: "s (m)", en: "s (m)" }, { vi: "Δs (m)", en: "Δs (m)" }, { vi: "t (s)", en: "t (s)" }, { vi: "Δt (s)", en: "Δt (s)" }],
              hang: [
                [{ vi: "1", en: "1" }, { vi: "0,649", en: "0.649" }, { vi: "0,0024", en: "0.0024" }, { vi: "3,49", en: "3.49" }, { vi: "0,024", en: "0.024" }],
                [{ vi: "2", en: "2" }, { vi: "0,651", en: "0.651" }, { vi: "0,0004", en: "0.0004" }, { vi: "3,51", en: "3.51" }, { vi: "0,004", en: "0.004" }],
                [{ vi: "3", en: "3" }, { vi: "0,654", en: "0.654" }, { vi: "0,0026", en: "0.0026" }, { vi: "3,54", en: "3.54" }, { vi: "0,026", en: "0.026" }],
                [{ vi: "4", en: "4" }, { vi: "0,653", en: "0.653" }, { vi: "0,0016", en: "0.0016" }, { vi: "3,53", en: "3.53" }, { vi: "0,016", en: "0.016" }],
                [{ vi: "5", en: "5" }, { vi: "0,650", en: "0.650" }, { vi: "0,0014", en: "0.0014" }, { vi: "3,50", en: "3.50" }, { vi: "0,014", en: "0.014" }],
                [{ vi: "**Trung bình**", en: "**Mean**" }, { vi: "**s̄ = 0,6514**", en: "**s̄ = 0.6514**" }, { vi: "**Δs̄ = 0,00168**", en: "**Δs̄ = 0.00168**" }, { vi: "**t̄ = 3,514**", en: "**t̄ = 3.514**" }, { vi: "**Δt̄ = 0,0168**", en: "**Δt̄ = 0.0168**" }]
              ]
            } } ]
        ] }
      ],
      giang: [
        ["Now it's your turn to measure. Work in groups of four.", "Bây giờ đến lượt các em đo. Làm việc nhóm bốn người."],
        ["Measure the distance once carefully and the time five times.", "Đo quãng đường cẩn thận và đo thời gian năm lần."],
        ["Write down every number. Do not change any data.", "Ghi lại mọi con số. Không sửa bất kì số liệu nào."]
      ],
      hoiGV: [["Why are the five times not the same?", "Vì sao năm lần đo thời gian không giống nhau?", "Our reaction, the car, the surface… random errors (phản xạ, xe, mặt bàn… sai số ngẫu nhiên)."]],
      lenh: [["One student releases the car, one times it, one records.", "Một bạn thả xe, một bạn bấm giờ, một bạn ghi chép."], ["Switch off the car after each run.", "Tắt xe sau mỗi lần chạy."]],
      tu: [["trial", "/ˈtraɪəl/", "lần đo, lần thử"], ["record", "/rɪˈkɔːd/", "ghi lại"], ["release", "/rɪˈliːs/", "thả"]],
      meo: "Theo PowerPoint của thầy, “Luyện tập – Củng cố Câu 3” (Bảng 3.1, Hình 3.1: thước độ chia nhỏ nhất 1 mm, đồng hồ 0,01 s, 5 lần đo; số liệu s, t lấy đúng PowerPoint). Đã tính lại: s̄ = 3,257 : 5 = 0,6514 m; tổng Δsᵢ = 0,0084 → Δs̄ = 0,00168 m; t̄ = 17,57 : 5 = 3,514 s; tổng Δtᵢ = 0,084 → Δt̄ = 0,0168 s. Nếu lớp có xe đồ chơi: cho nhóm đo thật, dùng bảng này làm mẫu."
    },

    /* ===== 13. Xử lí số liệu Câu 3 ===== */
    {
      phut: 4,
      hd: { vi: "Thực hành · Practical", en: "Practical" },
      tieu: { vi: "Xử lí số liệu: sai số, tốc độ trung bình, ghi kết quả", en: "Processing the data: errors, average speed, results" },
      khoi: [
        { ds: [
          { vi: "**a. Nguyên nhân** sai khác giữa các lần đo: đặc điểm, cấu tạo dụng cụ; điều kiện thí nghiệm chưa chuẩn; thao tác khi đo.", en: "**a. Causes** of the differences: the instruments; the conditions are not perfect; how we measure." },
          { vi: "**b. Sai số tuyệt đối:** Δs = Δs̄ + Δs_dc = 0,00168 + 0,0005 = 0,00218 m; Δt = Δt̄ + Δt_dc = 0,0168 + 0,005 = 0,0218 s.", en: "**b. Absolute errors:** Δs = Δs̄ + Δs_dc = 0.00168 + 0.0005 = 0.00218 m; Δt = Δt̄ + Δt_dc = 0.0168 + 0.005 = 0.0218 s." },
          { vi: "**c. Kết quả đo** (sai số lấy 2 chữ số có nghĩa): **s = 0,6514 ± 0,0022 m**; **t = 3,514 ± 0,022 s**.", en: "**c. Results** (errors to 2 significant figures): **s = 0.6514 ± 0.0022 m**; **t = 3.514 ± 0.022 s**." },
          { vi: "**d. Tốc độ trung bình:** v̄ = s̄ / t̄ = 0,6514 / 3,514 ≈ 0,1854 m/s.", en: "**d. Average speed:** v̄ = s̄ / t̄ = 0.6514 / 3.514 ≈ 0.1854 m/s." },
          { vi: "**e. Sai số tỉ đối:** δs = 0,00218 / 0,6514 ≈ 0,33%; δt = 0,0218 / 3,514 ≈ 0,62%; δv = δs + δt ≈ 0,96%.", en: "**e. Relative errors:** δs = 0.00218 / 0.6514 ≈ 0.33%; δt = 0.0218 / 3.514 ≈ 0.62%; δv = δs + δt ≈ 0.96%." },
          { vi: "**f. Kết quả v:** Δv = δv · v̄ ≈ 0,0096 · 0,1854 ≈ 0,0018 m/s → **v = 0,1854 ± 0,0018 m/s**.", en: "**f. Result for v:** Δv = δv · v̄ ≈ 0.0096 · 0.1854 ≈ 0.0018 m/s → **v = 0.1854 ± 0.0018 m/s**." }
        ] },
        { p: { vi: "Nếu lấy sai số 1 chữ số có nghĩa: s = 0,651 ± 0,002 m; t = 3,51 ± 0,02 s; v = 0,185 ± 0,002 m/s.", en: "With errors to 1 significant figure: s = 0.651 ± 0.002 m; t = 3.51 ± 0.02 s; v = 0.185 ± 0.002 m/s." } }
      ],
      giang: [
        ["Add the instrument error to the random error.", "Cộng sai số dụng cụ vào sai số ngẫu nhiên."],
        ["Speed is a quotient, so we add the relative errors of s and t.", "Tốc độ là một thương, nên ta cộng sai số tỉ đối của s và t."],
        ["The final result is zero point one eight five four, plus or minus zero point zero zero one eight metres per second.", "Kết quả cuối cùng là 0,1854 ± 0,0018 m/s."]
      ],
      hoiGV: [
        ["Which is more accurate here: the distance or the time?", "Ở đây đại lượng nào đo chính xác hơn: quãng đường hay thời gian?", "The distance – δs ≈ 0.33% < δt ≈ 0.62% (quãng đường)."],
        ["How could we make the time measurement more accurate?", "Làm sao đo thời gian chính xác hơn?", "Use light gates and a digital timer; measure more times (dùng cổng quang, đo nhiều lần hơn)."]
      ],
      lenh: [["Check each step with your calculator.", "Kiểm tra từng bước bằng máy tính cầm tay."]],
      tu: [["average speed", "/ˈævərɪdʒ spiːd/", "tốc độ trung bình"], ["accurate", "/ˈækjərət/", "chính xác"], ["light gate", "/laɪt ɡeɪt/", "cổng quang điện"]],
      meo: "Theo PowerPoint của thầy, Câu 3 các ý a–f. PowerPoint ghi “0,6514 ± 0,00218 (m)”, “3,514 ± 0,0218 (s)” (chưa làm tròn sai số); ở đây làm tròn theo quy tắc ghi kết quả. Tính lại bằng máy: v̄ = 0,185373 m/s; δs = 0,3347%; δt = 0,6204%; δv = 0,9550%; Δv = 0,00177 m/s."
    },

    /* ===== 14. Năng lực số: bảng tính ===== */
    {
      phut: 3,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Hoạt động: Tính sai số bằng bảng tính", en: "Activity: Calculate errors with a spreadsheet" },
      khoi: [
        { cot: [
          [ { ds: [
              { vi: "Nhập số liệu: cột A lần đo, cột B giá trị s (B2:B6). Đặt tên trang tính, lưu tệp theo tên nhóm. **[1.3.NC1a]**", en: "Enter the data: column A for the trial, column B for s (B2:B6). Name the sheet and save the file with your group name. **[1.3.NC1a]**" },
              { vi: "Giá trị trung bình: `=AVERAGE(B2:B6)` (ô B7).", en: "Mean: `=AVERAGE(B2:B6)` (cell B7)." },
              { vi: "Độ lệch từng lần: `=ABS(B2-$B$7)` rồi kéo xuống; sai số ngẫu nhiên `=AVERAGE(C2:C6)` (hoặc `=AVEDEV(B2:B6)`).", en: "Each difference: `=ABS(B2-$B$7)`, then fill down; random error `=AVERAGE(C2:C6)` (or `=AVEDEV(B2:B6)`)." },
              { vi: "Sai số tuyệt đối: cộng sai số dụng cụ 0,0005; sai số tỉ đối = Δs / s̄ (định dạng %). **[5.2.NC1b]**", en: "Absolute error: add the instrument error 0.0005; relative error = Δs / s̄ (percentage format). **[5.2.NC1b]**" }
            ], so: true } ],
          [ { p: { vi: "**Sự cố thường gặp** **[5.1.NC1a]**", en: "**Common problems** **[5.1.NC1a]**" } },
            { ds: [
              { vi: "Máy tính bỏ dấu phẩy thành dấu chấm (hoặc ngược lại) → bảng tính hiểu số là chữ: kiểm tra cài đặt vùng (máy tiếng Việt dùng dấu `;` giữa các đối số).", en: "Decimal comma vs decimal point → the spreadsheet reads numbers as text: check the region setting (Vietnamese settings use `;` between arguments)." },
              { vi: "Máy tính cầm tay để chế độ làm tròn (Fix) → kết quả bị làm tròn sớm: chuyển về Norm.", en: "The calculator is in Fix mode → results are rounded too early: switch back to Norm." },
              { vi: "Gõ nhầm một số đo → sai cả kết quả: luôn đối chiếu lại với phiếu ghi tay.", en: "One number typed wrongly → the whole result is wrong: always compare with your paper record." }
            ] } ]
        ] }
      ],
      giang: [
        ["A spreadsheet can calculate the mean and the errors in seconds.", "Bảng tính có thể tính giá trị trung bình và sai số trong vài giây."],
        ["But the computer only does what you type. Check your data and your settings.", "Nhưng máy chỉ làm theo những gì em gõ. Hãy kiểm tra số liệu và cài đặt."]
      ],
      hoiGV: [
        ["Does the spreadsheet give the same mean as your calculator?", "Bảng tính có cho cùng giá trị trung bình như máy tính cầm tay không?", "Yes, s̄ = 0.6514 m (có)."],
        ["What does the dollar sign in $B$7 do?", "Dấu $ trong $B$7 có tác dụng gì?", "It keeps the cell fixed when we fill down (giữ cố định ô khi kéo công thức)."]
      ],
      lenh: [["Open a new spreadsheet and type in the data.", "Mở bảng tính mới và nhập số liệu."], ["Save your file with your group's name.", "Lưu tệp bằng tên nhóm."]],
      tu: [["formula", "/ˈfɔːmjələ/", "công thức"], ["cell", "/sel/", "ô (bảng tính)"], ["fill down", "/fɪl daʊn/", "kéo (sao chép) công thức xuống"], ["setting", "/ˈsetɪŋ/", "cài đặt"]],
      meo: "Theo năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b (Phụ lục I/III). Hàm AVERAGE, ABS, AVEDEV có trong Excel và Google Trang tính; AVEDEV trả về trung bình độ lệch tuyệt đối so với giá trị trung bình, đúng bằng ΔĀ. Không có máy tính: làm bằng máy tính cầm tay (chế độ thống kê nếu máy có), giáo viên chiếu bảng tính mẫu. Thiếu giờ: làm mẫu cột s, giao nhóm làm cột t ở nhà."
    },

    /* ===== 15. AI: chất lượng dữ liệu ===== */
    {
      phut: 3,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "Dữ liệu tốt – kết quả tốt: bài học cho AI", en: "Good data, good results: a lesson for AI" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai03/du-lieu-dau-ra.svg", w: 800, h: 330, alt: "Sơ đồ mục tiêu, dữ liệu, xử lí, đầu ra; dữ liệu sai cho kết quả sai",
              chu: { vi: "Mục tiêu – dữ liệu – xử lí – đầu ra. **[NLd]**", en: "Goal – data – processing – output. **[NLd]**" } } ],
          [ { p: { vi: "Một bạn ghi nhầm lần đo thứ 6: **0,605 m** (đúng ra là 0,650 m). Với 6 số liệu này:", en: "A student records a 6th reading wrongly: **0.605 m** (it should be 0.650 m). With these 6 readings:" } },
            { ds: [
              { vi: "s̄ ≈ 0,6437 m (thay vì 0,6514 m); Δs ≈ 0,0129 + 0,0005 ≈ **0,013 m** – lớn gấp khoảng 6 lần so với 0,0022 m.", en: "s̄ ≈ 0.6437 m (not 0.6514 m); Δs ≈ 0.0129 + 0.0005 ≈ **0.013 m** – about 6 times bigger than 0.0022 m." },
              { vi: "AI cũng vậy: mô hình học từ dữ liệu sai, thiếu, lệch sẽ dự đoán sai. Khâu **thu thập và làm sạch dữ liệu** rất quan trọng. **[NLc]**", en: "AI is the same: a model trained on wrong, missing or biased data makes wrong predictions. **Collecting and cleaning data** is very important. **[NLc]**" },
              { vi: "Phần mềm tính rất nhanh và không nhầm phép tính, nhưng **không tự biết** số liệu nhập vào sai.", en: "Software calculates fast and without arithmetic mistakes, but it **cannot tell** that the input data are wrong." }
            ] } ]
        ] }
      ],
      giang: [
        ["One wrong number can spoil the whole result.", "Một số liệu sai có thể làm hỏng cả kết quả."],
        ["AI models learn from data. If the data are bad, the predictions are bad.", "Mô hình AI học từ dữ liệu. Dữ liệu xấu thì dự đoán cũng sai."],
        ["So we check our data before we process it.", "Vì vậy ta kiểm tra số liệu trước khi xử lí."]
      ],
      hoiGV: [
        ["How can you spot the wrong reading in the table?", "Làm sao phát hiện số liệu sai trong bảng?", "It is far from the others; compare with the paper record (lệch xa các số khác; đối chiếu bản ghi tay)."],
        ["Should we delete a reading just because it is different? Why not?", "Có nên xoá một số đo chỉ vì nó khác các số khác không? Vì sao?", "No – only if we find a real mistake; otherwise it is dishonest (không, chỉ bỏ khi tìm được lỗi thật)."]
      ],
      lenh: [["Discuss in pairs: what are the goal, the data and the output here?", "Thảo luận cặp: ở đây mục tiêu, dữ liệu và đầu ra là gì?"]],
      tu: [["data quality", "/ˈdeɪtə ˈkwɒləti/", "chất lượng dữ liệu"], ["prediction", "/prɪˈdɪkʃn/", "dự đoán"], ["clean data", "/kliːn ˈdeɪtə/", "làm sạch dữ liệu"], ["train (a model)", "/treɪn/", "huấn luyện (mô hình)"]],
      meo: "Theo mục tiêu tích hợp AI (chất lượng dữ liệu đầu vào quyết định độ tin cậy của mô hình dự đoán) và khung 3439 NLc, NLd (Phụ lục I/III). Số liệu tính lại: 6 số liệu (thêm 0,605) → s̄ = 0,64367 m, Δs̄ = 0,01289 m, Δs = 0,01339 m ≈ 0,013 m. Nhấn mạnh phẩm chất trung thực: chỉ loại số liệu khi có bằng chứng ghi nhầm, ghi rõ lí do."
    },

    /* ===== 16. Luyện tập: Câu 1, Câu 2 ===== */
    {
      phut: 3,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Luyện tập: Câu 1 và Câu 2", en: "Practice: Questions 1 and 2" },
      khoi: [
        { p: { vi: "**Câu 1.** Đo thời gian đi hết quãng đường s: t̄ = 2,2458 s, Δt = 0,00256 s. Viết kết quả khi: a) Δt lấy 1 chữ số có nghĩa; b) Δt lấy 2 chữ số có nghĩa.", en: "**Question 1.** Timing a distance s: t̄ = 2.2458 s, Δt = 0.00256 s. Write the result when: a) Δt has 1 significant figure; b) Δt has 2 significant figures." } },
        { p: { vi: "→ a) Δt ≈ 0,003 s → **t = 2,246 ± 0,003 s**; b) Δt ≈ 0,0026 s → **t = 2,2458 ± 0,0026 s**.", en: "→ a) Δt ≈ 0.003 s → **t = 2.246 ± 0.003 s**; b) Δt ≈ 0.0026 s → **t = 2.2458 ± 0.0026 s**." } },
        { hoi: {
          cau: { vi: "**Câu 2.** Hai đoạn thẳng a = 51 ± 1 cm, b = 49 ± 1 cm. Đại lượng nào có sai số tỉ đối lớn nhất?", en: "**Question 2.** Two lengths: a = 51 ± 1 cm, b = 49 ± 1 cm. Which quantity has the largest relative error?" },
          chon: [{ vi: "A. a + b", en: "A. a + b" }, { vi: "B. a − b", en: "B. a − b" }, { vi: "C. a × b", en: "C. a × b" }, { vi: "D. a / b", en: "D. a / b" }],
          dung: 1,
          giai: { vi: "a + b = 100 ± 2 cm → 2%; a − b = 2 ± 2 cm → 100%; a × b và a / b: δ = 1/51 + 1/49 ≈ 4,0%. Lớn nhất: a − b.", en: "a + b = 100 ± 2 cm → 2%; a − b = 2 ± 2 cm → 100%; a × b and a / b: δ = 1/51 + 1/49 ≈ 4.0%. The largest: a − b." }
        } }
      ],
      giang: [
        ["In question one, round the error first, then round the mean to the same decimal place.", "Ở câu một, làm tròn sai số trước, rồi làm tròn giá trị trung bình đến cùng hàng thập phân."],
        ["In question two, a difference of two close numbers has a very large relative error.", "Ở câu hai, hiệu của hai số gần nhau có sai số tỉ đối rất lớn."]
      ],
      hoiGV: [["Why is the relative error of a − b so large?", "Vì sao sai số tỉ đối của a − b lớn như vậy?", "The errors add up (2 cm) but the result is very small (2 cm) (sai số cộng lại nhưng kết quả rất nhỏ)."]],
      lenh: [["Work alone for two minutes, then check with your partner.", "Làm cá nhân hai phút, rồi kiểm tra với bạn bên cạnh."]],
      tu: [["significant figure", "/sɪɡˈnɪfɪkənt ˈfɪɡə(r)/", "chữ số có nghĩa"], ["largest", "/ˈlɑːdʒɪst/", "lớn nhất"]],
      meo: "Theo PowerPoint của thầy, “Luyện tập – Củng cố” Câu 1 (đáp án a. 2,246 ± 0,003 s; b. 2,2458 ± 0,0026 s – khớp với tính lại) và Câu 2 (a = 51 ± 1 cm, b = 49 ± 1 cm; PowerPoint không ghi đáp án → đã tính: đáp án B, δ(a − b) = 100%)."
    },

    /* ===== 17. Tổng kết và nhiệm vụ về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Phép đo trực tiếp: đọc trên dụng cụ; phép đo gián tiếp: tính qua công thức.", en: "Direct: read on the instrument; indirect: calculate with a formula." },
          { vi: "Sai số hệ thống (hiệu chỉnh, chọn dụng cụ phù hợp) và sai số ngẫu nhiên (đo nhiều lần, lấy trung bình).", en: "Systematic error (set to zero, choose a suitable instrument) and random error (measure many times, take the mean)." },
          { vi: "**ΔA = ΔĀ + ΔA_dc**; **δA = ΔA / Ā · 100%**; ghi **A = Ā ± ΔA**.", en: "**ΔA = ΔĀ + ΔA_dc**; **δA = ΔA / Ā · 100%**; write **A = Ā ± ΔA**." },
          { vi: "Tổng, hiệu: cộng sai số tuyệt đối; tích, thương: cộng sai số tỉ đối.", en: "Sum, difference: add absolute errors; product, quotient: add relative errors." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Hoàn thành báo cáo thực hành: bảng số liệu, tính sai số, kết quả s, t, v (nộp kèm tệp bảng tính của nhóm).", en: "Finish the practical report: data table, error calculations, results for s, t and v (hand in with your group's spreadsheet)." },
          { vi: "Đo 5 lần thời gian em đi bộ 10 m; tính t̄, Δt, δt và ghi kết quả (đồng hồ bấm giây có độ chia nhỏ nhất 0,01 s).", en: "Time yourself walking 10 m five times; find t̄, Δt, δt and write the result (stopwatch with 0.01 s divisions)." },
          { vi: "Đọc trước Bài 4. Độ dịch chuyển và quãng đường đi được.", en: "Read Lesson 4. Displacement and distance travelled." }
        ] }
      ],
      giang: [
        ["Let's sum up. Every measurement has an error.", "Cùng tổng kết. Phép đo nào cũng có sai số."],
        ["Write the result as the mean plus or minus the error.", "Ghi kết quả là giá trị trung bình cộng trừ sai số."],
        ["Thank you, class. See you next time!", "Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [
        ["What is the difference between absolute and relative error?", "Sai số tuyệt đối và sai số tỉ đối khác nhau thế nào?", "Absolute error has a unit; relative error is a percentage and shows accuracy (sai số tuyệt đối có đơn vị; tỉ đối là phần trăm)."]
      ],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["practical report", "/ˈpræktɪkl rɪˈpɔːt/", "báo cáo thực hành"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Tổng kết theo các bước làm bài toán sai số trong PowerPoint của thầy. Mẫu báo cáo: mục đích; dụng cụ; bảng số liệu (như slide 12); xử lí số liệu (như slide 13); nhận xét nguyên nhân sai số và cách khắc phục. Trang bai/vl10-b03-sai-so-phep-do có thêm ví dụ, câu tự kiểm tra để giao thêm."
    },

    /* ---- Thêm: hộp quà ---- */
    {
      them: true, phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Đo khối lượng riêng D = m / V là phép đo trực tiếp hay gián tiếp?", en: "Is finding density D = m / V a direct or an indirect measurement?" },
              chon: ["gián tiếp / indirect", "trực tiếp / direct"], dung: 0,
              dap: { vi: "Gián tiếp – tính qua công thức từ m và V đo trực tiếp.", en: "Indirect – calculated from m and V, which are measured directly." } },
            { cau: { vi: "Cân chưa chỉnh về số 0 gây ra loại sai số nào?", en: "A scale not set to zero causes which kind of error?" },
              chon: ["sai số hệ thống / systematic", "sai số ngẫu nhiên / random"], dung: 0,
              dap: { vi: "Sai số hệ thống – lặp lại ở mọi lần đo.", en: "Systematic – it is repeated in every measurement." } },
            { cau: { vi: "Thước có độ chia nhỏ nhất 1 mm. Sai số dụng cụ là bao nhiêu?", en: "A ruler has 1 mm divisions. What is the instrument error?" },
              chon: ["0,5 mm / 0.5 mm", "1 cm", "0,1 mm / 0.1 mm", "2 mm"], dung: 0,
              dap: { vi: "Một nửa độ chia nhỏ nhất: 0,5 mm.", en: "Half the smallest division: 0.5 mm." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Làm tròn 4,168 đến hàng phần trăm.", en: "Round 4.168 to two decimal places." },
              dap: { vi: "4,17 (chữ số bỏ đi là 8 ≥ 5).", en: "4.17 (the dropped digit 8 ≥ 5)." } },
            { cau: { vi: "s = 0,500 ± 0,001 m; t = 0,400 ± 0,002 s. Tính δv của v = s / t.", en: "s = 0.500 ± 0.001 m; t = 0.400 ± 0.002 s. Find δv for v = s / t." },
              dap: { vi: "δv = 0,001/0,500 + 0,002/0,400 = 0,2% + 0,5% = 0,7%.", en: "δv = 0.001/0.500 + 0.002/0.400 = 0.2% + 0.5% = 0.7%." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “A = Ā ± ΔA”.", en: "Read aloud in English: “A = Ā ± ΔA”." },
              dap: { vi: "“A equals A bar plus or minus delta A.”", en: "“A equals A bar plus or minus delta A.”" } },
            { cau: { vi: "Vì sao mô hình AI cần dữ liệu huấn luyện chính xác?", en: "Why does an AI model need accurate training data?" },
              dap: { vi: "Dữ liệu sai → mô hình học sai → dự đoán sai (giống số liệu đo sai cho kết quả sai).", en: "Wrong data → the model learns wrongly → wrong predictions (like wrong measurements give wrong results)." } }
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
      meo: "Phần thêm, dùng khi còn giờ hoặc đầu tiết sau để ôn. Hộp 6 lấy theo ví dụ trang bài học (đã tính lại: 0,2% + 0,5% = 0,7%)."
    },

    /* ---- Thêm: ghép thẻ ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["direct measurement", "phép đo trực tiếp"],
            ["indirect measurement", "phép đo gián tiếp"],
            ["systematic error", "sai số hệ thống"],
            ["random error", "sai số ngẫu nhiên"],
            ["absolute error", "sai số tuyệt đối"],
            ["relative error", "sai số tỉ đối"],
            ["mean value", "giá trị trung bình"],
            ["significant figure", "chữ số có nghĩa"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["Which error can we reduce by measuring many times?", "Sai số nào hạn chế được bằng cách đo nhiều lần?", "Random error (sai số ngẫu nhiên)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"]],
      meo: "Phần thêm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 4. Độ dịch chuyển và quãng đường đi được.", en: "See you in Lesson 4. Displacement and distance travelled." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
