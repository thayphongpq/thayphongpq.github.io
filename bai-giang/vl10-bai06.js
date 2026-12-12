/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 6. Thực hành: Đo tốc độ của vật chuyển động
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 6 Thực hành đo tốc độ của vật chuyển động.pptx" (Google Drive) – đã đọc
     phần chữ. Hình (Hình 6.5, 6.6…) bị mất khi đọc → dùng lại hình của trang bài học và vẽ thêm hình minh hoạ;
     bảng số liệu 6.1, 6.2 lấy đúng số trong PowerPoint, mọi phép tính sai số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 5;
     năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b06-thuc-hanh-do-toc-do.json (tên tiếng Anh của bài, MODE, nguyên nhân sai số, an toàn).
   Hình: dùng lại ../bai/hinh/vl10-b06-bo-tri-thi-nghiem.svg, ../bai/hinh/vl10-b06-dong-ho-hien-so.svg;
   hình mới tự vẽ trong thư mục vl10-bai06/ (băng giấy đồng hồ cần rung, sơ đồ hệ thống đo tự động).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Sai số: PowerPoint ghi cột “Sai số” = sai số ngẫu nhiên trung bình (Bảng 6.1: 0,002 s; Bảng 6.2: 0,001 s). Slide giữ
     số đó, rồi cộng thêm sai số dụng cụ 0,001 s theo Bài 3 SGK (Δt = Δt̄ + Δt_dc) để viết kết quả v = v̄ ± Δv. Nếu tổ chỉ
     dùng sai số ngẫu nhiên thì: v = 0,643 ± 0,002 m/s (Bảng 6.1).
   - PowerPoint kết luận “tốc độ trung bình gần bằng tốc độ tức thời, viên bi gần như chuyển động đều” (0,643 và 0,625 m/s).
     Thực tế bi lăn xuống máng nghiêng là nhanh dần; slide giữ nhận xét của PowerPoint và ghi chú thêm điều này.
   - PowerPoint câu 6: “đo tốc độ tức thời: MODE B”; slide ghi “MODE A hoặc MODE B” (tuỳ cổng nối ổ A hay ổ B) theo trang bài học.
   - Các bước “Đo tốc độ tức thời” trong PowerPoint thiếu bước 5–6 (chỉ có 1–4, 7–10) → slide đánh số lại liền mạch. */
window.BAI_GIANG = {
  ma: "vl10-bai06",
  tomTat: "../#/bai/bai-6-thuc-hanh-do-toc-do-cua-vat-chuyen-dong",
  tieuDe: { vi: "Bài 6. Thực hành: Đo tốc độ của vật chuyển động", en: "Lesson 6. Practical: Measuring the speed of a moving object" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương II. Động học", en: "Chapter 2. Kinematics" },
      tieu: { vi: "Bài 6. Thực hành: Đo tốc độ của vật chuyển động", en: "Lesson 6. Practical: Measuring the speed of a moving object" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 5 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 5 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today is a practical lesson.", "Chào cả lớp. Hôm nay là tiết thực hành."],
        ["We will measure the speed of a steel ball with a digital timer and photogates.", "Chúng ta sẽ đo tốc độ của một viên bi thép bằng đồng hồ đo thời gian hiện số và cổng quang điện."],
        ["Please work carefully and keep the equipment safe.", "Các em làm việc cẩn thận và giữ gìn thiết bị."]
      ],
      lenh: [
        ["Sit with your lab group, please.", "Các em ngồi theo nhóm thực hành."],
        ["Do not touch the equipment until I say so.", "Chưa chạm vào dụng cụ khi thầy/cô chưa cho phép."]
      ],
      tu: [["practical", "/ˈpræktɪkl/", "thực hành"], ["digital timer", "/ˈdɪdʒɪtl ˈtaɪmə(r)/", "đồng hồ đo thời gian hiện số"], ["photogate", "/ˈfəʊtəʊɡeɪt/", "cổng quang điện"]],
      meo: "Bài thực hành 2 tiết (Phụ lục III: tuần 5). Tiết 1: khởi động ôn Bài 4–5, I. Cách đo tốc độ trong phòng thí nghiệm, II. Dụng cụ đo thời gian (đồng hồ hiện số, đồng hồ cần rung), III. Dụng cụ, thiết kế phương án, phiếu học tập câu 1–4 (slide 1–11). Tiết 2: tiến hành đo tốc độ trung bình và tốc độ tức thời, xử lí số liệu (Bảng 6.1, 6.2), sai số, năng lực số/AI, luyện tập, báo cáo (slide 12–23). Chuẩn bị trước: mỗi nhóm 1 bộ thí nghiệm, phiếu báo cáo in sẵn. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Nắm vững nguyên lí hoạt động của các dụng cụ đo tốc độ thông dụng.", en: "Understand how common speed-measuring instruments work." },
          { vi: "Biết dùng thiết bị đo hiện đại: thước cặp đo đường kính vật; đồng hồ đo thời gian hiện số với cổng quang điện để đo thời gian.", en: "Use modern instruments: a vernier caliper to measure a diameter; a digital timer with photogates to measure time." }
        ], so: true },
        { p: { vi: "**Năng lực**: đề xuất, chọn phương án tối ưu đo tốc độ trung bình và tốc độ tức thời của viên bi thép; lắp ráp nhanh, chính xác bộ thí nghiệm (máng nghiêng, viên bi, cổng quang điện); thu thập dữ liệu, tính sai số; so sánh ưu, nhược điểm của các phương pháp đo (bấm giây thủ công – cổng quang điện).", en: "**Skills**: suggest and choose the best way to measure the average and instantaneous speed of a steel ball; set up the apparatus (ramp, ball, photogates) quickly and correctly; collect data and calculate errors; compare methods (hand stopwatch vs photogates)." } },
        { p: { vi: "**Phẩm chất**: khách quan, trung thực khi ghi chép, báo cáo số liệu; trách nhiệm, nghiêm túc khi làm việc nhóm và bảo quản thiết bị.", en: "**Attitudes**: be objective and honest when you record and report data; be responsible in group work and take care of the equipment." } }
      ],
      giang: [
        ["Today you will be scientists. You will measure, record and check your data.", "Hôm nay các em là nhà khoa học. Các em sẽ đo, ghi chép và kiểm tra số liệu."],
        ["Write down the real numbers you measure. Never change them.", "Ghi đúng số liệu em đo được. Không bao giờ sửa số liệu."]
      ],
      hoiGV: [["Which is more accurate: a hand stopwatch or a digital timer? Make a guess.", "Cách nào chính xác hơn: bấm giây bằng tay hay đồng hồ hiện số? Em thử đoán.", "The digital timer with photogates (đồng hồ hiện số với cổng quang điện)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["vernier caliper", "/ˈvɜːniə kəˈlɪpə(r)/", "thước cặp"], ["steel ball", "/stiːl bɔːl/", "viên bi thép"], ["error", "/ˈerə(r)/", "sai số"]],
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
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Quản lí dữ liệu: tổ chức, lưu trữ, truy xuất có hệ thống số liệu đọc từ đồng hồ hiện số.", en: "Manage data: organise, store and find again the readings from the digital timer." }],
            [{ vi: "5.1.NC1a", en: "5.1.NC1a" }, { vi: "Giải quyết vấn đề kĩ thuật: phát hiện, xử lí sự cố khi vận hành cổng quang điện, thước cặp để đo chính xác.", en: "Solve technical problems: find and fix problems with photogates and calipers to measure accurately." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng đồng hồ hiện số thay cho bấm giây thủ công để giảm sai số.", en: "Use a digital timer instead of a hand stopwatch to reduce errors." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Trình bày quy trình: thu thập dữ liệu từ cảm biến/cổng quang → xử lí số liệu → đánh giá kết quả; biết dùng ứng dụng đo tốc độ có thuật toán thông minh.", en: "Describe the process: collect data from sensors/photogates → process data → evaluate results; use speed apps with smart algorithms." }],
            [{ vi: "NLd", en: "NLd" }, { vi: "Mô tả hệ thống đo tự động: đầu vào (ngắt tia cổng quang) → đầu ra (tốc độ hiển thị).", en: "Describe an automatic system: input (the photogate beam is blocked) → output (the speed on the display)." }]
          ]
        } }
      ],
      giang: [
        ["A photogate is a sensor. It sends data to the timer very quickly and accurately.", "Cổng quang điện là một cảm biến. Nó gửi dữ liệu đến đồng hồ rất nhanh và chính xác."],
        ["AI tools also collect data, process it and check the results.", "Các công cụ AI cũng thu thập dữ liệu, xử lí và kiểm tra kết quả."]
      ],
      hoiGV: [["Where do you keep your lab data so you can find it again?", "Em lưu số liệu thí nghiệm ở đâu để tìm lại được?", "In a notebook and a spreadsheet file with a clear name (vở và tệp bảng tính đặt tên rõ ràng)."]],
      tu: [["sensor", "/ˈsensə(r)/", "cảm biến"], ["data", "/ˈdeɪtə/", "dữ liệu"], ["accurate", "/ˈækjərət/", "chính xác"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 10 (so sánh phương án), slide 17 (sự cố kĩ thuật), slide 18 (lưu dữ liệu bảng tính) và slide 19 (hệ thống đo tự động, quy trình AI)."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Ô chữ: ôn Bài 4 và Bài 5", en: "Crossword: review Lessons 4 and 5" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "SPEED",
          hang: [
            { dap: "SPEEDOMETER", vt: 0, goiY: { vi: "Dụng cụ trên xe máy cho biết tốc độ tức thời (11 chữ cái).", en: "The instrument on a motorbike that shows its instantaneous speed (11 letters)." } },
            { dap: "SLOPE", vt: 3, goiY: { vi: "Vận tốc tức thời = độ … của tiếp tuyến với đồ thị d – t.", en: "Instantaneous velocity = the … of the tangent to the d–t graph." } },
            { dap: "VECTOR", vt: 1, goiY: { vi: "Độ dịch chuyển và vận tốc là đại lượng …", en: "Displacement and velocity are … quantities." } },
            { dap: "AVERAGE", vt: 2, goiY: { vi: "Tốc độ … = quãng đường đi được : thời gian.", en: "… speed = distance travelled ÷ time." } },
            { dap: "DISPLACEMENT", vt: 0, goiY: { vi: "Đại lượng vectơ có gốc ở vị trí đầu, ngọn ở vị trí cuối: d = x₂ − x₁.", en: "A vector from the initial to the final position: d = x₂ − x₁." } }
          ],
          loiKet: { vi: "SPEED – tốc độ: hôm nay chúng ta sẽ đo nó!", en: "SPEED – today we will measure it!" }
        } }
      ],
      giang: [
        ["Let's review Lessons 4 and 5 with a crossword.", "Cùng ôn Bài 4 và Bài 5 bằng một ô chữ."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["What is the formula for average speed?", "Công thức tốc độ trung bình là gì?", "v_tb = s / t."],
        ["What is the keyword?", "Từ khoá là gì?", "SPEED (tốc độ)."]
      ],
      lenh: [["Each group chooses a row.", "Mỗi nhóm chọn một hàng."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["speedometer", "/spiːˈdɒmɪtə(r)/", "tốc kế"], ["tangent", "/ˈtændʒənt/", "tiếp tuyến"]],
      meo: "Theo PowerPoint của thầy, phần mở đầu là các câu hỏi ôn: định nghĩa tốc độ trung bình, tốc độ tức thời, độ dịch chuyển, vận tốc trung bình, vận tốc tức thời (độ dốc tiếp tuyến đồ thị d – t), vận tốc tổng hợp. Ở đây chuyển thành ô chữ tiếng Anh 5 hàng (từ khoá SPEED); sau mỗi hàng, hỏi lại định nghĩa tương ứng bằng tiếng Việt."
    },

    /* ===== 5. Đặt vấn đề ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Không có tốc kế thì đo tốc độ thế nào?", en: "How do we measure speed without a speedometer?" },
      khoi: [
        { ds: [
          { vi: "Người đi xe máy làm sao biết mình đang đi nhanh hay chậm tại một thời điểm? → Nhìn **tốc kế**.", en: "How does a motorcyclist know how fast they are going at a moment? → Look at the **speedometer**." },
          { vi: "Với những vật **không gắn tốc kế** (viên bi, xe đồ chơi, em khi chạy…), làm sao biết vật nhanh hay chậm tại một thời điểm?", en: "For objects **without a speedometer** (a ball, a toy car, you when you run…), how do we know how fast they move at a moment?" }
        ] },
        { hoi: {
          cau: { vi: "Muốn đo tốc độ của một vật, ta cần đo trực tiếp hai đại lượng nào?", en: "To find the speed of an object, which two quantities do we measure directly?" },
          chon: [{ vi: "Quãng đường và thời gian", en: "Distance and time" }, { vi: "Khối lượng và thời gian", en: "Mass and time" }, { vi: "Quãng đường và khối lượng", en: "Distance and mass" }],
          dung: 0,
          giai: { vi: "v = s / t: đo quãng đường s và thời gian t, rồi tính v (phép đo gián tiếp).", en: "v = s / t: measure the distance s and the time t, then calculate v (an indirect measurement)." }
        } }
      ],
      giang: [
        ["A speedometer tells the speed of a motorbike. But a steel ball has no speedometer.", "Tốc kế cho biết tốc độ của xe máy. Nhưng viên bi thép không có tốc kế."],
        ["So we measure the distance and the time, and then we calculate the speed.", "Vì vậy ta đo quãng đường và thời gian, rồi tính tốc độ."]
      ],
      hoiGV: [["Is speed a direct or an indirect measurement?", "Tốc độ là phép đo trực tiếp hay gián tiếp?", "Indirect – we calculate it from s and t (gián tiếp)."]],
      lenh: [["Think for thirty seconds, then tell your partner.", "Suy nghĩ 30 giây rồi nói với bạn bên cạnh."]],
      tu: [["indirect measurement", "/ˌɪndəˈrekt ˈmeʒəmənt/", "phép đo gián tiếp"]],
      meo: "Theo PowerPoint của thầy, slide “Người đi xe máy làm sao để biết được đang chuyển động nhanh hay chậm tại một thời điểm? – Tốc kế” và “Đối với những vật không gắn tốc kế…”. Nhắc lại Bài 3: tốc độ là phép đo gián tiếp."
    },

    /* ===== 6. I. Cách đo tốc độ trong phòng thí nghiệm ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Cách đo tốc độ trong phòng thí nghiệm", en: "Period 1 · I. Measuring speed in the lab" },
      tieu: { vi: "Mục đích và cách đo tốc độ", en: "Aim and method" },
      khoi: [
        { ghiNho: [{ vi: "**Mục đích:** Đo được tốc độ trung bình và tốc độ tức thời của vật chuyển động.", en: "**Aim:** Measure the average speed and the instantaneous speed of a moving object." }] },
        { p: { vi: "**Câu 1.** Để đo tốc độ chuyển động của một vật, ta cần đo những đại lượng nào?", en: "**Question 1.** To measure the speed of an object, what do we need to measure?" } },
        { p: { vi: "→ Đo **thời gian** và **quãng đường** chuyển động của vật.", en: "→ The **time** and the **distance** of the motion." } },
        { p: { vi: "**Câu 2.** Dùng dụng cụ gì để đo quãng đường và thời gian chuyển động của vật?", en: "**Question 2.** Which instruments do we use to measure the distance and the time?" } },
        { ds: [
          { vi: "Quãng đường: cho vật chuyển động trên một **máng thẳng có độ chia** (thước gắn trên máng).", en: "Distance: let the object move along a **straight track with a scale** (a ruler on the track)." },
          { vi: "Thời gian: dùng **đồng hồ bấm giây**; chính xác hơn là **đồng hồ đo thời gian hiện số** với cổng quang điện.", en: "Time: use a **stopwatch**; more accurate: a **digital timer** with photogates." }
        ] }
      ],
      giang: [
        ["Our aim is to measure two speeds: the average speed and the instantaneous speed.", "Mục đích là đo hai loại tốc độ: tốc độ trung bình và tốc độ tức thời."],
        ["We measure distance with a ruler on the track and time with a timer.", "Ta đo quãng đường bằng thước trên máng và đo thời gian bằng đồng hồ."]
      ],
      hoiGV: [["Why is a hand stopwatch not very accurate for a fast ball?", "Vì sao bấm giây bằng tay không chính xác lắm với viên bi chạy nhanh?", "Our reaction time is about 0.1–0.3 s (thời gian phản xạ của tay)."]],
      lenh: [["Discuss questions 1 and 2 in your group.", "Thảo luận câu 1 và câu 2 trong nhóm."]],
      tu: [["aim", "/eɪm/", "mục đích"], ["stopwatch", "/ˈstɒpwɒtʃ/", "đồng hồ bấm giây"], ["track", "/træk/", "máng (đường chạy)"]],
      meo: "Theo PowerPoint của thầy, mục “I. Cách đo tốc độ trong phòng thí nghiệm” (mục đích; câu 1, câu 2 và đáp án). Thời gian phản xạ 0,1–0,3 s là giá trị gần đúng thường gặp, chỉ dùng để giải thích."
    },

    /* ===== 7. II.1 Đồng hồ đo thời gian hiện số ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · II. Giới thiệu dụng cụ đo thời gian", en: "Period 1 · II. Instruments for measuring time" },
      tieu: { vi: "1. Đồng hồ đo thời gian hiện số", en: "1. The digital timer" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b06-dong-ho-hien-so.svg", w: 520, h: 510, alt: "Mặt đồng hồ đo thời gian hiện số: màn hình, nút MODE, RESET, ổ A, ổ B và các chế độ đo",
              chu: { vi: "Đồng hồ đo thời gian hiện số và các chế độ MODE.", en: "A digital timer and its MODE settings." } } ],
          [ { bang: {
              dau: [{ vi: "MODE", en: "MODE" }, { vi: "Đo gì", en: "What it measures" }],
              hang: [
                [{ vi: "A", en: "A" }, { vi: "Thời gian vật chắn cổng quang điện nối với ổ A", en: "The time the object blocks the gate in socket A" }],
                [{ vi: "B", en: "B" }, { vi: "Thời gian vật chắn cổng quang điện nối với ổ B", en: "The time the object blocks the gate in socket B" }],
                [{ vi: "A + B", en: "A + B" }, { vi: "Tổng hai khoảng thời gian vật chắn cổng A và cổng B", en: "The sum of the blocking times at gate A and gate B" }],
                [{ vi: "A ↔ B", en: "A ↔ B" }, { vi: "Thời gian vật đi từ cổng A tới cổng B", en: "The time the object takes from gate A to gate B" }],
                [{ vi: "T", en: "T" }, { vi: "Khoảng thời gian của từng chu kì dao động", en: "The time of each oscillation period" }]
              ]
            } },
            { p: { vi: "Nút **RESET**: đặt lại số chỉ về 0.000. Thang đo 9,999 s đọc được đến 0,001 s.", en: "The **RESET** button sets the reading back to 0.000. The 9.999 s range reads to 0.001 s." } },
            { hoi: {
              cau: { vi: "Đo thời gian viên bi đi từ cổng E (ổ A) đến cổng F (ổ B), chọn MODE nào?", en: "To time the ball from gate E (socket A) to gate F (socket B), which MODE do we choose?" },
              chon: [{ vi: "A ↔ B", en: "A ↔ B" }, { vi: "A + B", en: "A + B" }, { vi: "T", en: "T" }, { vi: "A", en: "A" }],
              dung: 0,
              giai: { vi: "MODE A ↔ B đo khoảng thời gian từ cổng A tới cổng B.", en: "MODE A ↔ B measures the time from gate A to gate B." }
            } } ]
        ] }
      ],
      giang: [
        ["The timer has five modes. Today we use A to B for the average speed and A or B for the instantaneous speed.", "Đồng hồ có năm chế độ. Hôm nay dùng A ↔ B để đo tốc độ trung bình và A hoặc B để đo tốc độ tức thời."],
        ["The photogate sends an infrared beam. When the ball blocks the beam, the timer starts or stops.", "Cổng quang điện phát một chùm tia hồng ngoại. Khi viên bi chắn tia, đồng hồ bắt đầu hoặc dừng đếm."],
        ["Always press RESET before each measurement.", "Luôn bấm RESET trước mỗi lần đo."]
      ],
      hoiGV: [["What does the timer read before you start?", "Trước khi đo, đồng hồ phải chỉ số mấy?", "0.000 – press RESET (0.000, bấm RESET)."]],
      lenh: [["Find the MODE button and the RESET button on your timer.", "Tìm nút MODE và nút RESET trên đồng hồ của nhóm."]],
      tu: [["mode", "/məʊd/", "chế độ"], ["socket", "/ˈsɒkɪt/", "ổ cắm"], ["infrared beam", "/ˌɪnfrəˈred biːm/", "chùm tia hồng ngoại"], ["reset", "/ˌriːˈset/", "đặt lại"]],
      meo: "Theo PowerPoint của thầy, mục “II. Giới thiệu dụng cụ đo thời gian” (MODE A, B, A + B, A ↔ B, T; nút RESET đặt về 0.000). Cho từng nhóm cầm đồng hồ thật, xoay núm MODE khi giáo viên đọc tên chế độ bằng tiếng Anh."
    },

    /* ===== 8. II.2 Đồng hồ cần rung ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · II. Giới thiệu dụng cụ đo thời gian", en: "Period 1 · II. Instruments for measuring time" },
      tieu: { vi: "2. Đồng hồ cần rung", en: "2. The ticker-tape timer" },
      khoi: [
        { hinh: "vl10-bai06/bang-giay-can-rung.svg", w: 800, h: 250, alt: "Băng giấy có các chấm, hai chấm liên tiếp cách nhau 0,02 s; chấm càng xa nhau xe càng nhanh",
          chu: { vi: "Băng giấy của đồng hồ cần rung (hình minh hoạ, theo ý Hình 6.5 SGK).", en: "The paper tape of a ticker-tape timer (illustration of the idea in Figure 6.5)." } },
        { ds: [
          { vi: "Cần rung đều đặn khoảng **50 lần trong 1 s**, đánh dấu các chấm trên băng giấy gắn vào xe chuyển động.", en: "The arm vibrates about **50 times per second** and prints dots on a paper tape attached to the moving trolley." },
          { vi: "Hai chấm liên tiếp cách nhau về thời gian **1 / 50 = 0,02 s**. Đo khoảng cách giữa các chấm → quãng đường xe đi được trong 0,02 s.", en: "Two dots next to each other are **1 / 50 = 0.02 s** apart. Measure the gap between dots → the distance the trolley moves in 0.02 s." }
        ] },
        { hoi: {
          cau: { vi: "Hai chấm liên tiếp cách nhau 1,2 cm. Tốc độ trung bình của xe trong khoảng đó là", en: "Two dots next to each other are 1.2 cm apart. The trolley's average speed in that interval is" },
          chon: [{ vi: "0,6 m/s", en: "0.6 m/s" }, { vi: "0,024 m/s", en: "0.024 m/s" }, { vi: "60 m/s", en: "60 m/s" }, { vi: "6 m/s", en: "6 m/s" }],
          dung: 0,
          giai: { vi: "v = 0,012 m / 0,02 s = 0,6 m/s.", en: "v = 0.012 m ÷ 0.02 s = 0.6 m/s." }
        } }
      ],
      giang: [
        ["The ticker-tape timer makes fifty dots every second.", "Đồng hồ cần rung tạo ra 50 chấm mỗi giây."],
        ["So the time between two dots is two hundredths of a second.", "Vậy thời gian giữa hai chấm là 0,02 giây."]
      ],
      hoiGV: [["The dots are getting further apart. What does that tell you?", "Các chấm ngày càng xa nhau. Điều đó cho biết gì?", "The trolley is speeding up (xe chuyển động nhanh dần)."]],
      lenh: [["Calculate the speed in your notebook.", "Tính tốc độ vào vở."]],
      tu: [["ticker-tape timer", "/ˈtɪkə teɪp ˈtaɪmə(r)/", "đồng hồ cần rung"], ["vibrate", "/vaɪˈbreɪt/", "rung"], ["trolley", "/ˈtrɒli/", "xe (thí nghiệm)"]],
      meo: "Theo PowerPoint của thầy, slide “Tìm hiểu đồng hồ cần rung” (rung đều khoảng 50 lần trong 1 s; khoảng cách giữa các chấm là quãng đường xe đi trong 0,02 s – Hình 6.5). Hình SGK bị mất, vẽ lại minh hoạ. Câu hỏi 1,2 cm là ví dụ minh hoạ, đã tính lại: 0,012 / 0,02 = 0,6 m/s."
    },

    /* ===== 9. III. Dụng cụ ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · III. Thực hành đo tốc độ chuyển động", en: "Period 1 · III. Measuring speed" },
      tieu: { vi: "Dụng cụ và bố trí thí nghiệm", en: "Apparatus and set-up" },
      khoi: [
        { cot: [
          [ { ds: [
            { vi: "Đồng hồ đo thời gian hiện số", en: "Digital timer" },
            { vi: "Cổng quang điện (2 cái: E, F)", en: "Photogates (two: E and F)" },
            { vi: "Nam châm điện (giữ và thả bi) và hộp công tắc", en: "Electromagnet (holds and releases the ball) and a switch box" },
            { vi: "Máng có giá đỡ, gắn thước đo", en: "A ramp on a stand, with a ruler" },
            { vi: "Viên bi thép", en: "A steel ball" },
            { vi: "Thước cặp đo đường kính viên bi", en: "A vernier caliper for the ball's diameter" }
          ], so: true },
            { p: { vi: "**An toàn:** cắm điện đúng điện áp; lắp giá, máng chắc chắn; đặt khay hứng bi ở cuối máng; tắt đồng hồ và nam châm điện khi làm xong.", en: "**Safety:** use the right voltage; fix the stand and ramp firmly; put a tray at the end to catch the ball; switch off the timer and the electromagnet when you finish." } } ],
          [ { hinh: "../bai/hinh/vl10-b06-bo-tri-thi-nghiem.svg", w: 520, h: 396, alt: "Máng nghiêng, nam châm điện giữ viên bi, hai cổng quang điện E và F cách nhau s, nối với đồng hồ hiện số MODE A↔B",
              chu: { vi: "Bố trí thí nghiệm (theo Hình 6.6 SGK).", en: "The set-up (after Figure 6.6 in the textbook)." } } ]
        ] }
      ],
      giang: [
        ["Let's check the apparatus. Group leaders, please tick each item.", "Kiểm tra dụng cụ. Nhóm trưởng đánh dấu từng món."],
        ["The electromagnet holds the ball. When we switch it off, the ball rolls down.", "Nam châm điện giữ viên bi. Khi ngắt điện, viên bi lăn xuống."],
        ["Put a tray at the end so the ball does not fall on the floor.", "Đặt khay ở cuối máng để bi không rơi xuống sàn."]
      ],
      hoiGV: [["Why do we use an electromagnet instead of our hand to release the ball?", "Vì sao dùng nam châm điện thả bi thay vì thả bằng tay?", "The ball starts from the same place with no push every time (bi xuất phát cùng vị trí, không bị đẩy)."]],
      lenh: [["Group leaders, check your equipment.", "Nhóm trưởng kiểm tra dụng cụ."], ["Raise your hand if something is missing.", "Giơ tay nếu thiếu dụng cụ."]],
      tu: [["electromagnet", "/ɪˌlektrəʊˈmæɡnət/", "nam châm điện"], ["ramp", "/ræmp/", "máng nghiêng"], ["apparatus", "/ˌæpəˈreɪtəs/", "bộ dụng cụ"], ["tray", "/treɪ/", "khay"]],
      meo: "Theo PowerPoint của thầy, mục “III. Thực hành đo tốc độ chuyển động – Dụng cụ” (đồng hồ đo thời gian hiện số, cổng quang điện, nam châm điện, máng có giá đỡ gắn thước đo, bi thép, giá đỡ, thước cặp). Phần an toàn theo trang bài học bai/vl10-b06-thuc-hanh-do-toc-do."
    },

    /* ===== 10. Thiết kế phương án ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · III. Thực hành đo tốc độ chuyển động", en: "Period 1 · III. Measuring speed" },
      tieu: { vi: "Thiết kế phương án đo và so sánh", en: "Design a method and compare" },
      khoi: [
        { ds: [
          { vi: "**Phương án 1:** máng thẳng có vạch chia, dùng **đồng hồ bấm giây** đo thời gian.", en: "**Method 1:** a straight track with a scale; time with a **stopwatch**." },
          { vi: "**Phương án 2:** dùng **đồng hồ đo thời gian hiện số** với cổng quang điện. **[5.2.NC1b]**", en: "**Method 2:** use a **digital timer** with photogates. **[5.2.NC1b]**" }
        ] },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Ưu điểm", en: "Advantages" }, { vi: "Nhược điểm", en: "Disadvantages" }],
          hang: [
            [{ vi: "Phương án 1", en: "Method 1" }, { vi: "Dễ thiết kế, ít tốn chi phí", en: "Easy to set up, cheap" }, { vi: "Sai số lớn: tay bấm đồng hồ lúc vật bắt đầu và kết thúc chuyển động không chính xác", en: "Large errors: we cannot press the stopwatch exactly when the object starts and stops" }],
            [{ vi: "Phương án 2", en: "Method 2" }, { vi: "Sai số nhỏ, kết quả chính xác hơn (đến 0,001 s), đo tự động bằng cổng quang điện", en: "Small errors, more accurate (to 0.001 s), automatic with photogates" }, { vi: "Chi phí cao, thiết bị cồng kềnh", en: "Expensive, bulky equipment" }]
          ]
        } }
      ],
      giang: [
        ["Method one is cheap, but our hands are slow. Method two is accurate, but it is expensive.", "Phương án 1 rẻ nhưng tay ta chậm. Phương án 2 chính xác nhưng đắt."],
        ["Today we choose method two.", "Hôm nay ta chọn phương án 2."]
      ],
      hoiGV: [["If you only have a phone, how can you measure the time better than with a stopwatch?", "Nếu chỉ có điện thoại, em đo thời gian thế nào cho tốt hơn bấm giây?", "Film the ball and count frames, or use a phone sensor app (quay video đếm khung hình hoặc dùng ứng dụng cảm biến)."]],
      lenh: [["Fill in the table in your group. You have three minutes.", "Điền bảng theo nhóm. Các em có ba phút."]],
      tu: [["advantage", "/ədˈvɑːntɪdʒ/", "ưu điểm"], ["disadvantage", "/ˌdɪsədˈvɑːntɪdʒ/", "nhược điểm"], ["expensive", "/ɪkˈspensɪv/", "đắt"]],
      meo: "Theo PowerPoint của thầy, slide “Thiết kế các phương án đo tốc độ và so sánh ưu, nhược điểm” (đáp án bảng giữ đúng PowerPoint; ý “thiết bị cồng kềnh” lấy từ phiếu học tập câu 2). Gắn năng lực số 5.2.NC1b: đồng hồ hiện số là giải pháp công nghệ thay bấm giây thủ công."
    },

    /* ===== 11. Phiếu học tập câu 1–4 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · III. Thực hành đo tốc độ chuyển động", en: "Period 1 · III. Measuring speed" },
      tieu: { vi: "Phiếu học tập: Câu 1 – 4", en: "Worksheet: Questions 1 – 4" },
      khoi: [
        { cot: [
          [ { p: { vi: "**1.** Làm thế nào để bi thép đi qua cổng quang điện?", en: "**1.** How do we make the steel ball pass through the photogate?" } },
            { p: { vi: "→ Đặt bi tại vị trí tiếp xúc với nam châm điện để bị giữ lại; nhấn nút công tắc kép để ngắt điện vào nam châm → bi lăn xuống, đi qua cổng quang điện.", en: "→ Put the ball against the electromagnet so it is held; press the switch to cut the current → the ball rolls down through the photogate." } },
            { p: { vi: "**2.** Dùng đồng hồ hiện số và cổng quang điện có ưu, nhược điểm gì?", en: "**2.** What are the advantages and disadvantages of a digital timer with photogates?" } },
            { p: { vi: "→ Ưu: đo chính xác đến phần nghìn giây, điều khiển bằng cổng quang điện. Nhược: đắt, cồng kềnh.", en: "→ Advantages: accurate to a thousandth of a second, controlled by photogates. Disadvantages: expensive and bulky." } } ],
          [ { p: { vi: "**3.** Xác định tốc độ trung bình của bi từ cổng E đến cổng F thế nào?", en: "**3.** How do we find the ball's average speed from gate E to gate F?" } },
            { ghiNho: [{ vi: "Đo quãng đường **s = EF** trên thước của máng; MODE **A ↔ B** đo thời gian t (ít nhất 3 lần): **v = s / t**", en: "Measure **s = EF** on the ramp's ruler; MODE **A ↔ B** gives t (at least 3 times): **v = s / t**" }] },
            { p: { vi: "**4.** Xác định tốc độ tức thời của bi khi đi qua cổng E hoặc F thế nào?", en: "**4.** How do we find the ball's instantaneous speed at gate E or F?" } },
            { ghiNho: [{ vi: "Đo đường kính **d** của bi bằng thước cặp; MODE **A** (hoặc **B**) đo thời gian t bi chắn cổng: **v = d / t**", en: "Measure the diameter **d** with the caliper; MODE **A** (or **B**) gives the time t the ball blocks the gate: **v = d / t**" }] } ]
        ] }
      ],
      giang: [
        ["For the average speed, we use the distance between the two gates.", "Với tốc độ trung bình, ta dùng khoảng cách giữa hai cổng."],
        ["For the instantaneous speed, we use the diameter of the ball, because the time is very short.", "Với tốc độ tức thời, ta dùng đường kính viên bi, vì thời gian rất ngắn."]
      ],
      hoiGV: [["Why can d / t be called an instantaneous speed?", "Vì sao d / t được coi là tốc độ tức thời?", "The time is very short (about 0.03 s), so the speed hardly changes (thời gian rất ngắn nên tốc độ gần như không đổi)."]],
      lenh: [["Each group answers one question, then we share.", "Mỗi nhóm trả lời một câu rồi chia sẻ."]],
      tu: [["diameter", "/daɪˈæmɪtə(r)/", "đường kính"], ["switch", "/swɪtʃ/", "công tắc"], ["block", "/blɒk/", "chắn"]],
      meo: "Theo PowerPoint của thầy, “Phiếu học tập” câu 1 – 4 và các bước trả lời (tốc độ trung bình: đo EF, đo thời gian ít nhất 3 lần, lập bảng, v = s/t; tốc độ tức thời: đo đường kính bi, đọc thời gian ở cổng E hoặc F, v = d/t). Hết Tiết 1: các nhóm lắp sẵn bộ thí nghiệm."
    },

    /* ===== 12. Tiến hành: đo tốc độ trung bình ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Tiến hành thí nghiệm", en: "Period 2 · Doing the experiment" },
      tieu: { vi: "Đo tốc độ trung bình (MODE A ↔ B)", en: "Measuring the average speed (MODE A ↔ B)" },
      khoi: [
        { ds: [
          { vi: "Bố trí thí nghiệm như Hình 6.6.", en: "Set up the apparatus as in Figure 6.6." },
          { vi: "Nới vít hãm, đặt cổng quang điện E cách chân phần gốc của máng nghiêng một khoảng thích hợp, vặn chặt.", en: "Loosen the screw, put gate E at a suitable distance from the top end of the ramp, and tighten it." },
          { vi: "Nối hai cổng E, F vào hai ổ cắm A, B ở mặt sau đồng hồ.", en: "Connect gates E and F to sockets A and B at the back of the timer." },
          { vi: "Đặt MODE ở chế độ **A ↔ B**.", en: "Set the MODE to **A ↔ B**." },
          { vi: "Dịch cổng F đến vị trí thích hợp, vặn chặt; đo quãng đường **s = EF**, ghi vào Bảng 6.1.", en: "Move gate F to a suitable place and tighten it; measure **s = EF** and write it in Table 6.1." },
          { vi: "Đặt viên bi tiếp xúc với nam châm điện N để bị giữ lại.", en: "Put the ball against the electromagnet N so it is held." },
          { vi: "Nhấn **RESET** để số chỉ về 0.000.", en: "Press **RESET** so the display reads 0.000." },
          { vi: "Nhấn nút hộp công tắc kép để ngắt điện vào nam châm: bi lăn xuống qua hai cổng.", en: "Press the switch to cut the current to the magnet: the ball rolls down through both gates." },
          { vi: "Ghi thời gian t hiển thị trên đồng hồ.", en: "Write down the time t on the display." },
          { vi: "Lặp lại bước 6 – 9 ba lần, ghi kết quả.", en: "Repeat steps 6 – 9 three times and record the results." }
        ], so: true }
      ],
      giang: [
        ["Follow the steps in order. Don't forget to press RESET every time.", "Làm theo đúng thứ tự các bước. Đừng quên bấm RESET mỗi lần."],
        ["Measure the distance between the two beams, not between the gate frames.", "Đo khoảng cách giữa hai tia sáng, không phải giữa hai khung cổng."]
      ],
      hoiGV: [["What happens if you forget to press RESET?", "Nếu quên bấm RESET thì sao?", "The timer may add the new time to the old one, so the reading is wrong (số chỉ cộng dồn, kết quả sai)."]],
      lenh: [["Start the experiment now. You have fifteen minutes for both parts.", "Bắt đầu thí nghiệm. Các em có 15 phút cho cả hai phần."], ["Record every reading in the table.", "Ghi mọi số đo vào bảng."]],
      tu: [["screw", "/skruː/", "vít"], ["tighten", "/ˈtaɪtn/", "vặn chặt"], ["record", "/rɪˈkɔːd/", "ghi lại"]],
      meo: "Theo PowerPoint của thầy, “Tiến hành thí nghiệm – Đo tốc độ trung bình” bước 1 – 10 (bước 10 trong PowerPoint: “dịch chuyển cổng quang điện ra xa dần nam châm điện, thực hiện lại các thao tác 6, 7, 8, 9 ba lần”). Thời gian đo thực tế ở slide 12 và 13 cộng lại khoảng 15 phút; nếu nhóm làm chậm, giảm còn 3 lần đo mỗi phần."
    },

    /* ===== 13. Tiến hành: đo tốc độ tức thời ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Tiến hành thí nghiệm", en: "Period 2 · Doing the experiment" },
      tieu: { vi: "Đo tốc độ tức thời (MODE A hoặc B)", en: "Measuring the instantaneous speed (MODE A or B)" },
      khoi: [
        { ds: [
          { vi: "Nới vít cổng quang điện, dịch đến vị trí thích hợp và vặn chặt.", en: "Loosen the photogate screw, move the gate to a suitable place and tighten it." },
          { vi: "Dùng **thước cặp** đo đường kính d của viên bi, ghi vào Bảng 6.2.", en: "Measure the ball's diameter d with the **vernier caliper**; write it in Table 6.2." },
          { vi: "Bật công tắc nguồn đồng hồ, vặn MODE về **A** (cổng nối ổ A) hoặc **B** (cổng nối ổ B).", en: "Switch on the timer; set MODE to **A** (gate in socket A) or **B** (gate in socket B)." },
          { vi: "Đặt viên bi tiếp xúc với nam châm điện N để bị giữ lại.", en: "Put the ball against the electromagnet N so it is held." },
          { vi: "Nhấn **RESET** để số chỉ về 0.000.", en: "Press **RESET** so the display reads 0.000." },
          { vi: "Nhấn nút hộp công tắc kép: bi lăn xuống, đi qua cổng quang điện.", en: "Press the switch: the ball rolls down through the photogate." },
          { vi: "Ghi thời gian t bi chắn cổng hiển thị trên đồng hồ.", en: "Write down the blocking time t on the display." },
          { vi: "Lặp lại bước 4 – 7 ba lần, ghi kết quả.", en: "Repeat steps 4 – 7 three times and record the results." }
        ], so: true },
        { p: { vi: "**Chú ý:** điều chỉnh độ cao cổng sao cho tia hồng ngoại đi qua **tâm** viên bi, nếu không đoạn bi chắn tia ngắn hơn d.", en: "**Note:** adjust the gate height so the infrared beam passes through the **centre** of the ball; otherwise the blocked length is shorter than d." } }
      ],
      giang: [
        ["Now we measure the instantaneous speed at one gate.", "Bây giờ ta đo tốc độ tức thời tại một cổng."],
        ["The beam must pass through the centre of the ball.", "Tia sáng phải đi qua tâm viên bi."]
      ],
      hoiGV: [["The beam is too high and only cuts the top of the ball. Is the measured time too long or too short?", "Tia sáng đặt quá cao, chỉ cắt phần đỉnh viên bi. Thời gian đo được dài hơn hay ngắn hơn thực tế?", "Too short – so the calculated speed is too big (ngắn hơn, nên tốc độ tính ra lớn hơn thực tế)."]],
      lenh: [["Read the caliper carefully: main scale first, then the vernier.", "Đọc thước cặp cẩn thận: thang chính trước, du xích sau."]],
      tu: [["centre", "/ˈsentə(r)/", "tâm"], ["main scale", "/meɪn skeɪl/", "thang chính"], ["vernier scale", "/ˈvɜːniə skeɪl/", "du xích"]],
      meo: "Theo PowerPoint của thầy, “Tiến hành thí nghiệm – Đo tốc độ tức thời” (PowerPoint có bước 1–4 và 7–10, thiếu 5–6; ở đây đánh số lại liền mạch 1–8, giữ đúng nội dung). Chú ý tia qua tâm viên bi lấy từ trang bài học (nguyên nhân sai số)."
    },

    /* ===== 14. Xử lí số liệu: công thức ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Báo cáo kết quả", en: "Period 2 · Reporting results" },
      tieu: { vi: "Cách xử lí số liệu và tính sai số", en: "Processing data and finding errors" },
      khoi: [
        { cot: [
          [ { p: { vi: "Đo t n lần (n = 3):", en: "Measure t n times (n = 3):" } },
            { ds: [
              { vi: "Giá trị trung bình: **t̄ = (t₁ + t₂ + t₃) / 3**", en: "Mean value: **t̄ = (t₁ + t₂ + t₃) / 3**" },
              { vi: "Sai số mỗi lần: **Δtᵢ = |t̄ − tᵢ|**", en: "Error of each reading: **Δtᵢ = |t̄ − tᵢ|**" },
              { vi: "Sai số ngẫu nhiên: **Δt̄ = (Δt₁ + Δt₂ + Δt₃) / 3**", en: "Random error: **Δt̄ = (Δt₁ + Δt₂ + Δt₃) / 3**" },
              { vi: "Sai số tuyệt đối: **Δt = Δt̄ + Δt_dc** (đồng hồ hiện số: Δt_dc = 0,001 s)", en: "Absolute error: **Δt = Δt̄ + Δt_inst** (digital timer: Δt_inst = 0.001 s)" }
            ] } ],
          [ { p: { vi: "Tốc độ (phép đo gián tiếp):", en: "Speed (indirect measurement):" } },
            { ghiNho: [
              { vi: "**v̄ = s̄ / t̄**", en: "**v̄ = s̄ / t̄**" },
              { vi: "Sai số tỉ đối: **δv = Δs / s̄ + Δt / t̄**", en: "Relative error: **δv = Δs / s̄ + Δt / t̄**" },
              { vi: "**Δv = δv · v̄**; kết quả: **v = v̄ ± Δv**", en: "**Δv = δv × v̄**; result: **v = v̄ ± Δv**" }
            ] } ]
        ] }
      ],
      giang: [
        ["First find the mean time. Then find how far each reading is from the mean.", "Trước hết tìm thời gian trung bình. Sau đó tìm mỗi lần đo lệch bao nhiêu so với trung bình."],
        ["For a quotient, we add the relative errors.", "Với một thương, ta cộng các sai số tỉ đối."]
      ],
      hoiGV: [["Why do we add the instrument error?", "Vì sao phải cộng thêm sai số dụng cụ?", "No instrument is perfect; the timer reads only to 0.001 s (dụng cụ có giới hạn độ chia)."]],
      lenh: [["Copy the formulas into your report.", "Chép các công thức vào báo cáo."]],
      tu: [["mean value", "/miːn ˈvæljuː/", "giá trị trung bình"], ["absolute error", "/ˈæbsəluːt ˈerə(r)/", "sai số tuyệt đối"], ["relative error", "/ˈrelətɪv ˈerə(r)/", "sai số tỉ đối"]],
      meo: "Công thức sai số theo Bài 3 SGK KNTT và trang bài học (PowerPoint chỉ còn số liệu, công thức bị mất). Δt_dc lấy bằng độ chia nhỏ nhất 0,001 s; Δs lấy theo PowerPoint (0,0005 m – nửa độ chia 1 mm của thước trên máng)."
    },

    /* ===== 15. Bảng 6.1 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Báo cáo kết quả", en: "Period 2 · Reporting results" },
      tieu: { vi: "Bảng 6.1: Tốc độ trung bình (số liệu mẫu)", en: "Table 6.1: Average speed (sample data)" },
      khoi: [
        { p: { vi: "s = 0,500 m; Δs = 0,0005 m; MODE A ↔ B.", en: "s = 0.500 m; Δs = 0.0005 m; MODE A ↔ B." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Lần 1", en: "Reading 1" }, { vi: "Lần 2", en: "Reading 2" }, { vi: "Lần 3", en: "Reading 3" }, { vi: "Trung bình", en: "Mean" }],
          hang: [
            [{ vi: "t (s)", en: "t (s)" }, { vi: "0,777", en: "0.777" }, { vi: "0,780", en: "0.780" }, { vi: "0,776", en: "0.776" }, { vi: "t̄ ≈ 0,778", en: "t̄ ≈ 0.778" }],
            [{ vi: "Δtᵢ (s)", en: "Δtᵢ (s)" }, { vi: "0,001", en: "0.001" }, { vi: "0,002", en: "0.002" }, { vi: "0,002", en: "0.002" }, { vi: "Δt̄ ≈ 0,002", en: "Δt̄ ≈ 0.002" }]
          ]
        } },
        { ds: [
          { vi: "Δt = Δt̄ + Δt_dc ≈ 0,002 + 0,001 = 0,003 s → **t = 0,778 ± 0,003 s**.", en: "Δt = Δt̄ + Δt_inst ≈ 0.002 + 0.001 = 0.003 s → **t = 0.778 ± 0.003 s**." },
          { vi: "v̄ = 0,500 / 0,778 ≈ **0,643 m/s**.", en: "v̄ = 0.500 ÷ 0.778 ≈ **0.643 m/s**." },
          { vi: "δv = 0,0005 / 0,500 + 0,003 / 0,778 ≈ 0,10% + 0,39% ≈ 0,49%; Δv ≈ 0,643 · 0,0049 ≈ 0,003 m/s.", en: "δv = 0.0005 / 0.500 + 0.003 / 0.778 ≈ 0.10% + 0.39% ≈ 0.49%; Δv ≈ 0.643 × 0.0049 ≈ 0.003 m/s." },
          { vi: "Kết quả: **v = 0,643 ± 0,003 m/s**.", en: "Result: **v = 0.643 ± 0.003 m/s**." }
        ] }
      ],
      giang: [
        ["The mean time is zero point seven seven eight seconds.", "Thời gian trung bình là 0,778 giây."],
        ["The average speed is about zero point six four three metres per second.", "Tốc độ trung bình khoảng 0,643 mét trên giây."]
      ],
      hoiGV: [["Which error is bigger here: the error of s or the error of t?", "Ở đây sai số nào lớn hơn: của s hay của t?", "The error of t (0.39% > 0.10%) (sai số của t)."]],
      lenh: [["Now use your own data and calculate in the same way.", "Bây giờ dùng số liệu của nhóm em và tính tương tự."]],
      tu: [["reading", "/ˈriːdɪŋ/", "số đo, lần đọc"], ["result", "/rɪˈzʌlt/", "kết quả"]],
      meo: "Số liệu lấy đúng PowerPoint của thầy (Bảng 6.1: s = 0,5 m; Δs = 0,0005 m; t = 0,777; 0,780; 0,776 s; trung bình 0,778 s; Δt₁ = 0,001, Δt₂ = 0,002, Δt₃ = 0,002 s; sai số 0,002 s). Đã tính lại: t̄ = 0,7777 ≈ 0,778 s; Δt̄ = 0,0017 ≈ 0,002 s; v̄ = 0,6427 m/s; δv = 0,49%; Δv = 0,0031 m/s. Nếu chỉ dùng sai số ngẫu nhiên 0,002 s (không cộng Δt_dc): δv = 0,36%, Δv ≈ 0,002 m/s."
    },

    /* ===== 16. Bảng 6.2 ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Báo cáo kết quả", en: "Period 2 · Reporting results" },
      tieu: { vi: "Bảng 6.2: Tốc độ tức thời (số liệu mẫu)", en: "Table 6.2: Instantaneous speed (sample data)" },
      khoi: [
        { p: { vi: "d = 0,020 m; Δd = 0,00002 m (thước cặp); MODE A.", en: "d = 0.020 m; Δd = 0.00002 m (caliper); MODE A." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Lần 1", en: "Reading 1" }, { vi: "Lần 2", en: "Reading 2" }, { vi: "Lần 3", en: "Reading 3" }, { vi: "Trung bình", en: "Mean" }],
          hang: [
            [{ vi: "t (s)", en: "t (s)" }, { vi: "0,033", en: "0.033" }, { vi: "0,032", en: "0.032" }, { vi: "0,031", en: "0.031" }, { vi: "t̄ = 0,032", en: "t̄ = 0.032" }],
            [{ vi: "Δtᵢ (s)", en: "Δtᵢ (s)" }, { vi: "0,001", en: "0.001" }, { vi: "0,000", en: "0.000" }, { vi: "0,001", en: "0.001" }, { vi: "Δt̄ ≈ 0,001", en: "Δt̄ ≈ 0.001" }]
          ]
        } },
        { ds: [
          { vi: "Δt ≈ 0,001 + 0,001 = 0,002 s; v̄ = 0,020 / 0,032 = **0,625 m/s**.", en: "Δt ≈ 0.001 + 0.001 = 0.002 s; v̄ = 0.020 ÷ 0.032 = **0.625 m/s**." },
          { vi: "δv = 0,00002 / 0,020 + 0,002 / 0,032 ≈ 0,1% + 6,3% = 6,4%; Δv ≈ 0,04 m/s → **v = 0,63 ± 0,04 m/s**.", en: "δv = 0.00002 / 0.020 + 0.002 / 0.032 ≈ 0.1% + 6.3% = 6.4%; Δv ≈ 0.04 m/s → **v = 0.63 ± 0.04 m/s**." },
          { vi: "**Nhận xét:** tốc độ trung bình (0,643 m/s) gần bằng tốc độ tức thời (0,625 m/s) → trong đoạn đo, viên bi gần như chuyển động đều.", en: "**Comment:** the average speed (0.643 m/s) is close to the instantaneous speed (0.625 m/s) → in this part of the ramp the ball moves almost uniformly." }
        ] }
      ],
      giang: [
        ["The blocking time is very short, so its relative error is big.", "Thời gian chắn cổng rất ngắn nên sai số tỉ đối lớn."],
        ["The two speeds are close, so the ball moves almost uniformly here.", "Hai tốc độ gần bằng nhau nên ở đoạn này bi gần như chuyển động đều."]
      ],
      hoiGV: [["Why is the relative error here (6.4%) much bigger than in Table 6.1 (0.49%)?", "Vì sao sai số tỉ đối ở đây (6,4%) lớn hơn nhiều so với Bảng 6.1 (0,49%)?", "t is only 0.032 s, so an error of 0.002 s is a big part of it (t rất nhỏ)."]],
      lenh: [["Compare your two speeds and write a comment.", "So sánh hai tốc độ của nhóm em và viết nhận xét."]],
      tu: [["uniform motion", "/ˈjuːnɪfɔːm ˈməʊʃn/", "chuyển động đều"], ["close to", "/kləʊs tuː/", "gần bằng"]],
      meo: "Số liệu lấy đúng PowerPoint của thầy (Bảng 6.2: d = 0,02 m; Δd = 0,00002 m; t = 0,033; 0,032; 0,031 s; trung bình 0,032 s; Δt = 0,001; 0,000; 0,001 s; sai số 0,001 s; nhận xét “tốc độ trung bình gần bằng tốc độ tức thời, viên bi gần như chuyển động đều”). Đã tính lại: v̄ = 0,625 m/s; δv = 6,35%; Δv = 0,040 m/s. Lưu ý thêm cho giáo viên: bi lăn xuống máng nghiêng thực chất nhanh dần; nếu đặt cổng ở vị trí khác nhau (bước 10), học sinh sẽ thấy tốc độ tức thời tăng dần – dẫn sang Bài 7, 8."
    },

    /* ===== 17. Sai số và chọn MODE ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Báo cáo kết quả", en: "Period 2 · Reporting results" },
      tieu: { vi: "Phiếu học tập: Câu 5 – 6 và xử lí sự cố", en: "Worksheet: Questions 5 – 6 and troubleshooting" },
      khoi: [
        { cot: [
          [ { p: { vi: "**5.** Yếu tố gây sai số và cách giảm sai số?", en: "**5.** What causes errors, and how can we reduce them?" } },
            { ds: [
              { vi: "Gây sai số: dụng cụ đo thời gian, đo quãng đường (độ chia có giới hạn); tia sáng không qua tâm bi; máng rung, không thẳng.", en: "Causes: the instruments for time and distance (limited scale divisions); the beam not through the ball's centre; a shaky or bent ramp." },
              { vi: "Giảm sai số: đo nhiều lần, làm cẩn thận, cải tiến bộ thí nghiệm.", en: "To reduce errors: repeat the measurements, work carefully, improve the apparatus." }
            ] },
            { p: { vi: "**6.** Đo tốc độ trung bình: MODE **A ↔ B**; đo tốc độ tức thời: MODE **A** hoặc **B**.", en: "**6.** Average speed: MODE **A ↔ B**; instantaneous speed: MODE **A** or **B**." } } ],
          [ { bang: {
              dau: [{ vi: "Sự cố", en: "Problem" }, { vi: "Cách xử lí", en: "Fix" }],
              hang: [
                [{ vi: "Đồng hồ không đếm", en: "The timer does not count" }, { vi: "Kiểm tra dây cổng cắm đúng ổ A/B, MODE đúng, đã bấm RESET", en: "Check the gate cables in A/B, the MODE and RESET" }],
                [{ vi: "Số chỉ cộng dồn", en: "The reading keeps adding up" }, { vi: "Bấm RESET trước mỗi lần đo", en: "Press RESET before each run" }],
                [{ vi: "Thời gian lệch nhiều giữa các lần", en: "Times differ a lot" }, { vi: "Thả bi bằng nam châm điện, siết chặt vít, máng không rung", en: "Release with the magnet, tighten screws, keep the ramp still" }],
                [{ vi: "Thước cặp chỉ khác 0 khi khép kín", en: "The caliper does not read 0 when closed" }, { vi: "Ghi sai số hệ thống và trừ đi", en: "Note the zero error and subtract it" }]
              ]
            } },
            { p: { vi: "**[5.1.NC1a]**", en: "**[5.1.NC1a]**" } } ]
        ] }
      ],
      giang: [
        ["If your timer does not work, check the cables, the mode and the reset button.", "Nếu đồng hồ không chạy, kiểm tra dây, chế độ đo và nút đặt lại."],
        ["Repeating the measurement reduces random errors.", "Đo lặp lại nhiều lần làm giảm sai số ngẫu nhiên."]
      ],
      hoiGV: [["Your three times are 0.777 s, 0.780 s and 0.950 s. What should you do?", "Ba lần đo được 0,777 s; 0,780 s và 0,950 s. Em nên làm gì?", "Check the set-up and measure again; 0.950 s is probably a mistake (kiểm tra lại và đo lại lần đó)."]],
      lenh: [["Tell me if your timer has a problem.", "Báo cho thầy/cô nếu đồng hồ của nhóm gặp sự cố."]],
      tu: [["troubleshooting", "/ˈtrʌblʃuːtɪŋ/", "xử lí sự cố"], ["zero error", "/ˈzɪərəʊ ˈerə(r)/", "sai số điểm 0"], ["cable", "/ˈkeɪbl/", "dây nối"]],
      meo: "Câu 5, 6 theo PowerPoint của thầy (sai số do dụng cụ đo thời gian, đo quãng đường; giảm sai số: đo nhiều lần, cẩn thận, cải tiến bộ thí nghiệm; MODE A ↔ B và MODE B – ở đây ghi “A hoặc B” vì tuỳ cổng nối ổ nào). Bảng xử lí sự cố bổ sung theo năng lực số 5.1.NC1a của Phụ lục I/III."
    },

    /* ===== 18. Năng lực số: lưu dữ liệu ===== */
    {
      phut: 4,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Hoạt động: Lưu và xử lí số liệu bằng bảng tính", en: "Activity: Store and process data in a spreadsheet" },
      khoi: [
        { cot: [
          [ { ds: [
            { vi: "Tạo tệp bảng tính, đặt tên rõ ràng: `Lop10A1_Nhom2_Bai6_v1`. Mỗi trang tính một phương án (Bảng 6.1, Bảng 6.2). **[1.3.NC1a]**", en: "Make a spreadsheet file with a clear name: `Class10A1_Group2_L6_v1`. One sheet per method (Table 6.1, Table 6.2). **[1.3.NC1a]**" },
            { vi: "Nhập t₁, t₂, t₃ vào B2:B4. Trung bình: `=AVERAGE(B2:B4)`; sai số từng lần: `=ABS($B$5-B2)`.", en: "Type t₁, t₂, t₃ in B2:B4. Mean: `=AVERAGE(B2:B4)`; error of each reading: `=ABS($B$5-B2)`." },
            { vi: "Tốc độ: `=0.5/B5`; ghi đơn vị trong tiêu đề cột: t (s), v (m/s).", en: "Speed: `=0.5/B5`; put units in the column headings: t (s), v (m/s)." },
            { vi: "Lưu tệp vào thư mục chung của lớp; không sửa số liệu gốc, chỉ thêm phiên bản mới (v2, v3…). **[5.2.NC1b]**", en: "Save the file in the class folder; never change raw data – add a new version (v2, v3…). **[5.2.NC1b]**" }
          ], so: true } ],
          [ { bang: {
              dau: [{ vi: "", en: "" }, { vi: "A", en: "A" }, { vi: "B", en: "B" }],
              hang: [
                [{ vi: "1", en: "1" }, { vi: "Lần đo", en: "Reading" }, { vi: "t (s)", en: "t (s)" }],
                [{ vi: "2", en: "2" }, { vi: "1", en: "1" }, { vi: "0,777", en: "0.777" }],
                [{ vi: "3", en: "3" }, { vi: "2", en: "2" }, { vi: "0,780", en: "0.780" }],
                [{ vi: "4", en: "4" }, { vi: "3", en: "3" }, { vi: "0,776", en: "0.776" }],
                [{ vi: "5", en: "5" }, { vi: "Trung bình", en: "Mean" }, { vi: "0,778", en: "0.778" }]
              ]
            } },
            { p: { vi: "Máy cài tiếng Việt có thể dùng dấu phẩy thập phân và dấu ; trong công thức.", en: "A computer set to Vietnamese may use decimal commas and ; in formulas." } } ]
        ] }
      ],
      giang: [
        ["Digital data must be organised. Use clear file names and clear column headings.", "Dữ liệu số phải được tổ chức. Đặt tên tệp và tiêu đề cột rõ ràng."],
        ["Never change your raw data. Save a new version instead.", "Không bao giờ sửa số liệu gốc. Hãy lưu phiên bản mới."]
      ],
      hoiGV: [["Why do we keep the raw data?", "Vì sao phải giữ lại số liệu gốc?", "To check our work and to be honest (để kiểm tra và trung thực)."]],
      lenh: [["Type your group's data into the spreadsheet.", "Nhập số liệu của nhóm vào bảng tính."], ["Save your file in the class folder.", "Lưu tệp vào thư mục của lớp."]],
      tu: [["raw data", "/rɔː ˈdeɪtə/", "số liệu gốc"], ["file name", "/faɪl neɪm/", "tên tệp"], ["version", "/ˈvɜːʃn/", "phiên bản"]],
      meo: "Hoạt động theo năng lực số 1.3.NC1a (tổ chức, lưu trữ, truy xuất dữ liệu từ đồng hồ hiện số) và 5.2.NC1b của Phụ lục I/III, gắn với phẩm chất trung thực khi ghi số liệu. Không có máy tính: kẻ bảng trên giấy, tính bằng máy tính cầm tay; nhập bảng tính ở nhà. Hàm AVERAGE, ABS có trong Excel và Google Trang tính; B5 là ô trung bình."
    },

    /* ===== 19. AI và hệ thống đo tự động ===== */
    {
      phut: 4,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "Hệ thống đo tự động và quy trình AI", en: "Automatic measurement and the AI process" },
      khoi: [
        { hinh: "vl10-bai06/he-thong-do-tu-dong.svg", w: 800, h: 330, alt: "Sơ đồ khối: đầu vào cổng quang bị chắn t = 0,032 s, xử lí v = d/t với d = 0,020 m, đầu ra 0,625 m/s; ba bước thu thập – xử lí – đánh giá",
          chu: { vi: "Đầu vào → xử lí → đầu ra; giống các bước phát triển một công cụ AI. **[NLc, NLd]**", en: "Input → processing → output; the same steps as building an AI tool. **[NLc, NLd]**" } },
        { ds: [
          { vi: "**Thu thập dữ liệu:** cổng quang điện (cảm biến) ghi thời điểm tia bị chắn và hết chắn.", en: "**Collect data:** the photogate (a sensor) records when the beam is blocked and unblocked." },
          { vi: "**Xử lí:** thuật toán tính t và v = d / t trong vài phần nghìn giây – nhanh và đều hơn tay người.", en: "**Process:** an algorithm calculates t and v = d / t in a few milliseconds – faster and steadier than a human hand." },
          { vi: "**Đánh giá:** con người so sánh nhiều lần đo, tính sai số, phát hiện số đo bất thường. Ứng dụng đo tốc độ có AI (ví dụ phân tích video) cũng cần được kiểm tra như vậy.", en: "**Evaluate:** people compare readings, find errors and spot strange values. Speed apps with AI (for example video analysis) need the same checks." }
        ] },
        { hoi: {
          cau: { vi: "Trong hệ thống đo bằng cổng quang điện, đâu là dữ liệu đầu vào?", en: "In a photogate system, what is the input data?" },
          chon: [{ vi: "Thời gian tia hồng ngoại bị chắn", en: "The time the infrared beam is blocked" }, { vi: "Số chỉ tốc độ trên màn hình", en: "The speed on the display" }, { vi: "Công thức v = d / t", en: "The formula v = d / t" }],
          dung: 0,
          giai: { vi: "Đầu vào là tín hiệu ngắt tia (thời gian chắn); công thức là phần xử lí; số trên màn hình là đầu ra.", en: "The input is the beam signal (blocking time); the formula is the processing; the number on the display is the output." }
        } }
      ],
      giang: [
        ["Every automatic system has three parts: input, processing and output.", "Mọi hệ thống tự động có ba phần: đầu vào, xử lí và đầu ra."],
        ["AI tools are built in the same way: collect data, process it, then evaluate the results.", "Công cụ AI cũng được xây dựng như vậy: thu thập dữ liệu, xử lí, rồi đánh giá kết quả."],
        ["Machines are fast, but people must still check the results.", "Máy móc nhanh, nhưng con người vẫn phải kiểm tra kết quả."]
      ],
      hoiGV: [["Why is the photogate more accurate than your hand?", "Vì sao cổng quang điện chính xác hơn tay em?", "It reacts in about a millisecond; our reaction time is about 0.1–0.3 s (phản ứng gần như tức thì)."]],
      lenh: [["Label the input, processing and output on your report.", "Ghi chú đầu vào, xử lí, đầu ra trong báo cáo."]],
      tu: [["input", "/ˈɪnpʊt/", "đầu vào"], ["output", "/ˈaʊtpʊt/", "đầu ra"], ["evaluate", "/ɪˈvæljueɪt/", "đánh giá"], ["millisecond", "/ˈmɪlisekənd/", "mili giây"]],
      meo: "Theo mục tiêu tích hợp AI (nhận thức sức mạnh của AI trong thu thập, xử lí dữ liệu tốc độ thời gian thực, chính xác cao so với phương pháp truyền thống) và khung 3439 NLc (quy trình thu thập – xử lí – đánh giá), NLd (thành phần hệ thống đo tự động, đầu vào ngắt cổng quang → đầu ra tốc độ hiển thị) của Phụ lục I/III. Số trên hình dùng số liệu Bảng 6.2 (0,020 / 0,032 = 0,625 m/s)."
    },

    /* ===== 20. Hộp quà bí mật ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Đo thời gian bi chắn một cổng quang điện nối với ổ A, chọn MODE nào?", en: "To time the ball blocking the gate in socket A, which MODE?" },
              chon: ["A", "A ↔ B", "A + B", "T"], dung: 0,
              dap: { vi: "MODE A.", en: "MODE A." } },
            { cau: { vi: "Hai cổng cách nhau 0,40 m, thời gian bi đi giữa hai cổng 0,50 s. Tốc độ trung bình là", en: "The gates are 0.40 m apart; the ball takes 0.50 s between them. The average speed is" },
              chon: ["0,80 m/s / 0.80 m/s", "1,25 m/s / 1.25 m/s", "0,20 m/s / 0.20 m/s", "0,90 m/s / 0.90 m/s"], dung: 0,
              dap: { vi: "v = 0,40 / 0,50 = 0,80 m/s.", en: "v = 0.40 ÷ 0.50 = 0.80 m/s." } },
            { cau: { vi: "Bi đường kính 2,0 cm chắn cổng trong 0,025 s. Tốc độ tức thời của bi là", en: "A 2.0 cm ball blocks the gate for 0.025 s. Its instantaneous speed is" },
              chon: ["0,8 m/s / 0.8 m/s", "80 m/s", "0,05 m/s / 0.05 m/s", "1,25 m/s / 1.25 m/s"], dung: 0,
              dap: { vi: "v = 0,020 / 0,025 = 0,8 m/s.", en: "v = 0.020 ÷ 0.025 = 0.8 m/s." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Ba lần đo: 0,250 s; 0,254 s; 0,252 s. Tính t̄ và Δt̄.", en: "Three readings: 0.250 s, 0.254 s, 0.252 s. Find t̄ and Δt̄." },
              dap: { vi: "t̄ = 0,252 s; Δtᵢ = 0,002; 0,002; 0 → Δt̄ ≈ 0,001 s.", en: "t̄ = 0.252 s; Δtᵢ = 0.002, 0.002, 0 → Δt̄ ≈ 0.001 s." } },
            { cau: { vi: "Đồng hồ cần rung tạo bao nhiêu chấm trong 1 s? Hai chấm liên tiếp cách nhau bao lâu?", en: "How many dots does a ticker-tape timer make in 1 s? How long between two dots?" },
              dap: { vi: "Khoảng 50 chấm; 0,02 s.", en: "About 50 dots; 0.02 s." } },
            { cau: { vi: "Nêu hai ưu điểm của đồng hồ hiện số so với bấm giây bằng tay (bằng tiếng Anh được 2 điểm).", en: "Give two advantages of a digital timer over a hand stopwatch." },
              dap: { vi: "Chính xác đến 0,001 s; tự động bắt đầu/dừng nhờ cổng quang, không phụ thuộc phản xạ của tay.", en: "Accurate to 0.001 s; starts and stops automatically with photogates, not with our reaction time." } },
            { cau: { vi: "Vì sao phải bấm RESET trước mỗi lần đo?", en: "Why do we press RESET before each run?" },
              dap: { vi: "Để số chỉ về 0.000, không cộng dồn thời gian lần trước.", en: "To set the display to 0.000 so the old time is not added." } }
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
      meo: "Các hộp ôn MODE, công thức v = s/t, v = d/t, cách tính sai số và đồng hồ cần rung. Số liệu là ví dụ minh hoạ, đã tính lại (0,40/0,50 = 0,80 m/s; 0,020/0,025 = 0,8 m/s; trung bình 0,252 s, Δt̄ = 0,0013 ≈ 0,001 s)."
    },

    /* ===== 21. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["digital timer", "đồng hồ đo thời gian hiện số"],
            ["photogate", "cổng quang điện"],
            ["electromagnet", "nam châm điện"],
            ["vernier caliper", "thước cặp"],
            ["ticker-tape timer", "đồng hồ cần rung"],
            ["absolute error", "sai số tuyệt đối"],
            ["relative error", "sai số tỉ đối"],
            ["mean value", "giá trị trung bình"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does a photogate do?", "Cổng quang điện làm nhiệm vụ gì?", "It sends a signal to start or stop the timer when the beam is blocked (gửi tín hiệu cho đồng hồ khi tia bị chắn)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Mỗi nhóm cử 1 bạn lên ghép; nhóm ghép nhanh và đọc đúng được cộng điểm."
    },

    /* ===== 22. Đúng hay sai (thêm) ===== */
    {
      them: true, phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "MODE A ↔ B đo thời gian vật đi từ cổng A tới cổng B.", en: "MODE A ↔ B measures the time from gate A to gate B.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Để đo tốc độ tức thời bằng một cổng quang điện, ta dùng quãng đường EF.", en: "To measure the instantaneous speed with one photogate, we use the distance EF.", dung: false,
              giai: { vi: "Sai. Dùng đường kính viên bi d: v = d / t.", en: "False. Use the ball's diameter d: v = d / t." } },
            { vi: "Đo nhiều lần rồi lấy trung bình giúp giảm sai số ngẫu nhiên.", en: "Repeating measurements and taking the mean reduces random errors.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Đồng hồ cần rung đánh dấu 2 chấm liên tiếp cách nhau 0,2 s.", en: "A ticker-tape timer makes two dots 0.2 s apart.", dung: false,
              giai: { vi: "Sai. Cách nhau 0,02 s (50 chấm/s).", en: "False. They are 0.02 s apart (50 dots per second)." } },
            { vi: "Bấm giây bằng tay luôn chính xác hơn đồng hồ hiện số.", en: "A hand stopwatch is always more accurate than a digital timer.", dung: false,
              giai: { vi: "Sai. Tay có thời gian phản xạ; đồng hồ hiện số đo đến 0,001 s.", en: "False. Hands have a reaction time; a digital timer reads to 0.001 s." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ (thường bài thực hành không đủ thời gian)."
    },

    /* ===== 23. Tổng kết và mẫu báo cáo ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Mẫu báo cáo thực hành", en: "What we learnt – Lab report" },
      khoi: [
        { ghiNho: [
          { vi: "Tốc độ trung bình: **v = s / t**, s = EF, MODE A ↔ B. Tốc độ tức thời: **v = d / t**, d là đường kính bi, MODE A hoặc B.", en: "Average speed: **v = s / t**, s = EF, MODE A ↔ B. Instantaneous speed: **v = d / t**, d = the ball's diameter, MODE A or B." },
          { vi: "Kết quả viết dạng **v = v̄ ± Δv**, với δv = Δs / s̄ + Δt / t̄.", en: "Write the result as **v = v̄ ± Δv**, with δv = Δs / s̄ + Δt / t̄." }
        ] },
        { p: { vi: "**Mẫu báo cáo (nộp theo nhóm):**", en: "**Lab report (one per group):**" } },
        { ds: [
          { vi: "Họ tên các thành viên, lớp, nhóm; mục đích thí nghiệm.", en: "Names, class and group; the aim of the experiment." },
          { vi: "Dụng cụ; sơ đồ bố trí thí nghiệm (vẽ tay hoặc vẽ bằng máy).", en: "Apparatus; a diagram of the set-up (by hand or on a computer)." },
          { vi: "Bảng 6.1, Bảng 6.2 với số liệu thật của nhóm; tính v̄, Δv; viết kết quả.", en: "Tables 6.1 and 6.2 with your real data; calculate v̄ and Δv; write the results." },
          { vi: "Nhận xét: so sánh tốc độ trung bình và tốc độ tức thời; nguyên nhân sai số; so sánh với bấm giây bằng tay.", en: "Comments: compare the average and instantaneous speeds; causes of error; compare with a hand stopwatch." },
          { vi: "Tệp bảng tính của nhóm (đặt tên đúng quy ước). Đọc trước Bài 7. Đồ thị độ dịch chuyển – thời gian.", en: "Your group's spreadsheet file (named correctly). Read Lesson 7. Displacement–time graphs." }
        ], so: true }
      ],
      giang: [
        ["Let's sum up. We measured two speeds with a digital timer and photogates.", "Cùng tổng kết. Chúng ta đã đo hai loại tốc độ bằng đồng hồ hiện số và cổng quang điện."],
        ["Please switch off the timer and put the equipment back carefully.", "Các em tắt đồng hồ và cất dụng cụ cẩn thận."],
        ["Hand in your lab report next lesson. Thank you, class!", "Nộp báo cáo thực hành vào buổi sau. Cảm ơn cả lớp!"]
      ],
      hoiGV: [["Which MODE do we use for the average speed?", "Đo tốc độ trung bình dùng MODE nào?", "A ↔ B."]],
      lenh: [["Switch off the timer and the electromagnet.", "Tắt đồng hồ và nam châm điện."], ["Put the equipment back in the box.", "Cất dụng cụ vào hộp."]],
      tu: [["lab report", "/læb rɪˈpɔːt/", "báo cáo thực hành"], ["hand in", "/hænd ɪn/", "nộp"]],
      meo: "Mẫu báo cáo theo yêu cầu bài thực hành (hướng dẫn soạn) và tiến trình PowerPoint (“Báo cáo kết quả thí nghiệm”). Dành 2 phút cuối để các nhóm tắt thiết bị, kiểm tra và trả dụng cụ (phẩm chất trách nhiệm, bảo quản thiết bị – Phụ lục I)."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 7. Đồ thị độ dịch chuyển – thời gian.", en: "See you in Lesson 7. Displacement–time graphs." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
