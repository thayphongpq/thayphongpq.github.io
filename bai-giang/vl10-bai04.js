/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 4. Độ dịch chuyển và quãng đường đi được
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 4 Do dich chuyen và quang duong di duoc - chinh sua.pptx" (Google Drive) –
     đã đọc phần chữ. Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10 KNTT;
     các phiếu học tập 1–6, bài tập 1 và nhiệm vụ về nhà lấy đúng theo PowerPoint, mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 3;
     năng lực số 1.1.NC1b, 5.2.NC1b, 5.3.NC1a; mục tiêu tích hợp AI (bản đồ số, định vị GPS); khung 3439 NLc, NLb.
   - Trang bài học bai/vl10-b04-do-dich-chuyen.json (tên tiếng Anh của bài, thuật ngữ, ví dụ).
   Hình: dùng lại ../bai/hinh/vl10-b04-dich-chuyen-quang-duong.svg, ../bai/hinh/vl10-b04-tong-hop-vuong-goc.svg;
   hình mới tự vẽ trong thư mục vl10-bai04/ (vẽ lại để minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Hình ngã tư (Phiếu 1): PowerPoint chỉ còn đáp án “vị trí của ô tô là điểm B” khi ô tô đi về hướng Bắc → hình vẽ lại
     đặt B ở phía Bắc, A, C, D ở ba hướng còn lại, cùng cách O 100 m; nhãn có thể khác hình SGK.
   - Hà Nội – Hải Phòng: PowerPoint ghi “Hải Phòng ở phía Đông, cách khoảng 106 km”. Tính theo toạ độ (Hà Nội ≈ 21°02′B,
     105°51′Đ; Hải Phòng ≈ 20°51′B, 106°41′Đ) thì khoảng cách theo đường thẳng ≈ 89 km, hướng đông hơi lệch nam;
     106 km gần với quãng đường đi theo đường bộ. Slide ghi cả hai, thầy/cô chọn số theo SGK.
   - Phiếu 2 (Hình 4.3): PowerPoint mất hình; lời giải giữ đúng PowerPoint (11 − 8 = 3 h; 3 · 40 = 120 km), vị trí ghi là
     “cách vị trí lúc 8 h 120 km theo chiều chuyển động”; PowerPoint có chữ “4 giờ” là lỗi gõ (đúng là 3 giờ).
   - Phiếu 6 (hai người đi xe đạp): PowerPoint cho s₁ = 8 km, s₂ = d = 5,7 km → hình vẽ lại với AB = BC = 4 km, AB ⊥ BC
     (√32 ≈ 5,66 km); nếu hình SGK khác, sửa theo SGK.
   - Hình 4.4 (A, B, C, D của bạn Nhật) và hình ba đường đi (so sánh quãng đường): vẽ lại không có số đo, thứ tự quãng đường
     2 – 1 – 3 theo PowerPoint. */
window.BAI_GIANG = {
  ma: "vl10-bai04",
  tomTat: "../#/bai/bai-4-do-dich-chuyen-va-quang-duong-di-duoc",
  tieuDe: { vi: "Bài 4. Độ dịch chuyển và quãng đường đi được", en: "Lesson 4. Displacement and distance travelled" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương II. Động học", en: "Chapter 2. Kinematics" },
      tieu: { vi: "Bài 4. Độ dịch chuyển và quãng đường đi được", en: "Lesson 4. Displacement and distance travelled" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 3 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 3 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start Chapter 2: Kinematics. Kinematics describes how things move.", "Hôm nay chúng ta bắt đầu Chương II: Động học. Động học mô tả vật chuyển động như thế nào."],
        ["Our first lesson is Lesson 4: displacement and distance travelled.", "Bài đầu tiên là Bài 4: Độ dịch chuyển và quãng đường đi được."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 4, please.", "Các em mở sách đến Bài 4."],
        ["Take out your notebooks, a ruler and a calculator.", "Các em lấy vở, thước kẻ và máy tính cầm tay ra."]
      ],
      tu: [["displacement", "/dɪsˈpleɪsmənt/", "độ dịch chuyển"], ["distance travelled", "/ˈdɪstəns ˈtrævld/", "quãng đường đi được"], ["kinematics", "/ˌkɪnɪˈmætɪks/", "động học"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 3). Tiết 1: khởi động (3 tình huống), Phiếu 1 (ô tô ở ngã tư), I. Vị trí của vật – thời điểm – hệ quy chiếu, Phiếu 2, II. Độ dịch chuyển, Phiếu 3 (slide 1–10). Tiết 2: III. Phân biệt độ dịch chuyển và quãng đường (Phiếu 4, 5), IV. Tổng hợp độ dịch chuyển (Phiếu 6, Bài tập 1), hoạt động bản đồ số/GPS, luyện tập, củng cố (slide 11–24). Nếu thiếu giờ: hoạt động đo bằng bản đồ số (slide 18) làm mẫu 3 phút rồi giao về nhà – đúng nhiệm vụ về nhà trong PowerPoint. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Từ hình ảnh hoặc ví dụ thực tiễn, định nghĩa được độ dịch chuyển.", en: "Define displacement from pictures or real-life examples." },
          { vi: "Phân biệt được quãng đường đi được và độ dịch chuyển.", en: "Tell the difference between distance travelled and displacement." },
          { vi: "Xác định được độ dịch chuyển tổng hợp bằng cách cộng các vectơ dịch chuyển thành phần.", en: "Find the resultant displacement by adding the component displacement vectors." }
        ], so: true },
        { p: { vi: "**Năng lực**: giải bài toán tìm quãng đường và độ dịch chuyển trong các tình huống khác nhau; xác định vị trí một địa điểm trên bản đồ theo toạ độ và hướng; vẽ sơ đồ chuyển động minh hoạ độ dịch chuyển.", en: "**Skills**: solve problems on distance and displacement in different situations; locate a place on a map from coordinates and directions; draw a motion diagram that shows the displacement." } },
        { p: { vi: "**Phẩm chất**: hứng thú tìm hiểu các hiện tượng di chuyển trong thực tế; khách quan, trung thực, nghiêm túc khi xử lí số liệu và thảo luận.", en: "**Attitudes**: enjoy finding out about real-life motion; be objective, honest and serious when you handle data and discuss." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["The key word is displacement. It is different from distance travelled.", "Từ khoá là độ dịch chuyển. Nó khác với quãng đường đi được."],
        ["We will also add displacements, like adding arrows.", "Chúng ta cũng sẽ cộng các độ dịch chuyển, giống như cộng các mũi tên."]
      ],
      hoiGV: [["Is “walking 100 m” enough to tell where you are? Make a guess.", "“Đi 100 m” đã đủ để biết em ở đâu chưa? Em thử đoán.", "No – we also need the direction (chưa, cần biết thêm hướng)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["define", "/dɪˈfaɪn/", "định nghĩa"], ["resultant displacement", "/rɪˈzʌltənt dɪsˈpleɪsmənt/", "độ dịch chuyển tổng hợp"], ["motion diagram", "/ˈməʊʃn ˈdaɪəɡræm/", "sơ đồ chuyển động"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Chỉ đọc lướt; cuối bài quay lại kiểm tra."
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
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm, lọc thông tin: tìm toạ độ, bản đồ và dữ liệu dịch chuyển trên môi trường số.", en: "Search and filter: find coordinates, maps and displacement data online." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Chọn và dùng công cụ số (Google Maps, phần mềm mô phỏng) để xác định vị trí một địa điểm theo toạ độ.", en: "Choose and use digital tools (Google Maps, simulations) to locate a place from its coordinates." }],
            [{ vi: "5.3.NC1a", en: "5.3.NC1a" }, { vi: "Dùng công nghệ số để vẽ sơ đồ chuyển động, mô hình minh hoạ độ dịch chuyển.", en: "Use digital technology to draw motion diagrams and models of displacement." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Dùng thành thạo ứng dụng có tích hợp AI (bản đồ số, định vị GPS) để xác định vị trí, hướng di chuyển và mô tả độ dịch chuyển.", en: "Use apps with AI (digital maps, GPS) to find positions and directions and to describe displacement." }],
            [{ vi: "NLb", en: "NLb" }, { vi: "Tôn trọng quyền riêng tư dữ liệu vị trí khi dùng công cụ định vị.", en: "Respect the privacy of location data when you use location tools." }]
          ]
        } }
      ],
      giang: [
        ["Maps on your phone use GPS and AI. They can show where you are and the best route.", "Bản đồ trên điện thoại dùng GPS và AI. Nó cho biết em đang ở đâu và đường đi tốt nhất."],
        ["Your location is private data. Be careful when you share it.", "Vị trí của em là dữ liệu riêng tư. Hãy cẩn thận khi chia sẻ."]
      ],
      hoiGV: [["Which map app do you use? What can it do?", "Em dùng ứng dụng bản đồ nào? Nó làm được gì?", "Google Maps… – find a place, show a route, measure distance (tìm địa điểm, chỉ đường, đo khoảng cách)."]],
      tu: [["coordinates", "/kəʊˈɔːdɪnəts/", "toạ độ"], ["location", "/ləʊˈkeɪʃn/", "vị trí, địa điểm"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 1.1.NC1b, 5.2.NC1b, 5.3.NC1a; mục tiêu AI: dùng ứng dụng có yếu tố AI như bản đồ số, GPS; khung 3439 NLc, NLb). Thực hiện ở slide 6 (toạ độ địa lí), slide 18 (đo trên bản đồ số) và slide 19 (GPS, AI, quyền riêng tư)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 6,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Em sẽ chỉ đường thế nào?", en: "How would you give directions?" },
      khoi: [
        { p: { vi: "Chia lớp thành 3 nhóm, mỗi nhóm một tình huống (2 phút thảo luận, 1 phút trình bày):", en: "Three groups, one situation each (2 minutes to discuss, 1 minute to report):" } },
        { ds: [
          { vi: "**Nhóm 1:** Em đang đứng dưới gốc cây gần cổng trường, chờ bố mẹ lên đón. Nêu cách chỉ **vị trí chính xác** để bố mẹ đến đón.", en: "**Group 1:** You are standing under a tree near the school gate, waiting for your parents. How do you tell them your **exact position**?" },
          { vi: "**Nhóm 2:** Nêu cách **chỉ đường** từ trường đến nhà của em.", en: "**Group 2:** How do you **give directions** from school to your home?" },
          { vi: "**Nhóm 3:** Nêu cách xác định **thời điểm** khi em đi đến trường.", en: "**Group 3:** How do you find the **time** when you arrive at school?" }
        ], so: true },
        { hoi: {
          cau: { vi: "Để chỉ vị trí của em cho bố mẹ, cách nào rõ ràng nhất?", en: "Which is the clearest way to tell your parents where you are?" },
          chon: [
            { vi: "“Con đứng dưới gốc cây, cách cổng trường 20 m về phía bên trái.”", en: "“I'm under the tree, 20 m to the left of the school gate.”" },
            { vi: "“Con đứng gần trường.”", en: "“I'm near the school.”" },
            { vi: "“Con đứng dưới một gốc cây.”", en: "“I'm under a tree.”" }
          ],
          dung: 0,
          giai: { vi: "Cần một vật mốc (cổng trường), khoảng cách (20 m) và hướng (bên trái).", en: "We need a reference object (the gate), a distance (20 m) and a direction (to the left)." }
        } }
      ],
      giang: [
        ["Imagine your parents come to pick you up. How do you tell them where you are?", "Hãy tưởng tượng bố mẹ đến đón em. Em chỉ cho bố mẹ em đang ở đâu thế nào?"],
        ["Good answers use a landmark, a distance and a direction.", "Câu trả lời tốt dùng một vật mốc, một khoảng cách và một hướng."],
        ["To give a time, we need a starting time and a clock.", "Để nói thời điểm, ta cần một mốc thời gian và đồng hồ."]
      ],
      hoiGV: [
        ["Group 1, what is your reference object?", "Nhóm 1, vật mốc của nhóm em là gì?", "The school gate (cổng trường)."],
        ["Group 3, what time do you leave home, and how long does the trip take?", "Nhóm 3, em đi lúc mấy giờ và đi hết bao lâu?", "For example, I leave at 6 o'clock and it takes 1 hour, so I arrive at 7 (đi lúc 6 h, mất 1 h, đến lúc 7 h)."]
      ],
      lenh: [["Work in three groups. You have two minutes.", "Làm việc theo ba nhóm. Các em có hai phút."], ["Group 1, please report.", "Nhóm 1 trình bày."]],
      tu: [["landmark", "/ˈlændmɑːk/", "mốc, địa danh dễ nhận"], ["direction", "/dəˈrekʃn/", "hướng"], ["give directions", "/ɡɪv dəˈrekʃnz/", "chỉ đường"]],
      meo: "Theo PowerPoint của thầy, slide mở đầu: 3 tình huống cho Nhóm 1, 2, 3 (chỉ vị trí đứng dưới gốc cây gần cổng trường, chỉ đường từ trường về nhà, xác định thời điểm đến trường). Không chốt kiến thức ngay; ghi các từ khoá học sinh nói (vật mốc, khoảng cách, hướng, giờ xuất phát) lên góc bảng để dùng ở mục I."
    },

    /* ===== 5. Phiếu học tập số 1 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · Khởi động", en: "Period 1 · Warm-up" },
      tieu: { vi: "Phiếu học tập số 1: Ô tô ở ngã tư", en: "Worksheet 1: A car at a crossroads" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai04/nga-tu.svg", w: 800, h: 440, alt: "Ngã tư O với bốn điểm A, B, C, D cách O 100 m theo bốn hướng; ô tô đi tới O với tốc độ 36 km/h",
              chu: { vi: "Ngã tư có 4 hướng Đông, Tây, Nam, Bắc (hình vẽ lại, minh hoạ).", en: "A crossroads with four directions: east, west, south and north (redrawn)." } } ],
          [ { p: { vi: "Một ô tô đi tới điểm O của một ngã tư có 4 hướng Đông, Tây, Nam, Bắc với tốc độ không đổi 36 km/h. Nếu ô tô đi tiếp thì sau 10 s: a) quãng đường đi tiếp của ô tô là bao nhiêu mét? b) Vị trí của ô tô ở điểm nào trên hình?", en: "A car reaches point O of a crossroads at a constant speed of 36 km/h. It goes on for 10 s. a) How many metres does it travel? b) Which point on the picture is it at?" } },
            { ds: [
              { vi: "a) 36 km/h = 10 m/s → s = 10 · 10 = **100 m**.", en: "a) 36 km/h = 10 m/s → s = 10 × 10 = **100 m**." },
              { vi: "b) **Chưa xác định được** vị trí, vì chưa biết **hướng** chuyển động: A, B, C, D đều cách O 100 m.", en: "b) We **cannot tell yet**, because we do not know the **direction**: A, B, C and D are all 100 m from O." }
            ] } ]
        ] }
      ],
      giang: [
        ["Thirty-six kilometres per hour is ten metres per second. In ten seconds, the car goes one hundred metres.", "36 km/h là 10 m/s. Trong 10 giây, ô tô đi được 100 m."],
        ["But where is the car? We don't know. It can turn left, turn right or go straight on.", "Nhưng ô tô ở đâu? Ta chưa biết. Nó có thể rẽ trái, rẽ phải hoặc đi thẳng."],
        ["So the distance alone is not enough. We need the direction too.", "Vậy chỉ quãng đường thì chưa đủ. Ta cần cả hướng nữa."]
      ],
      hoiGV: [
        ["To know the position of an object, which physical quantity do we need?", "Để biết vị trí của vật, ta cần quan tâm đến đại lượng vật lí nào?", "A quantity with both length and direction – displacement (cần đại lượng cho biết cả độ dài và hướng – độ dịch chuyển)."]
      ],
      lenh: [["Work in pairs. Answer a) and b).", "Làm theo cặp. Trả lời câu a) và b)."]],
      tu: [["crossroads", "/ˈkrɒsrəʊdz/", "ngã tư"], ["go straight on", "/ɡəʊ streɪt ɒn/", "đi thẳng"], ["turn left / right", "/tɜːn left raɪt/", "rẽ trái / phải"]],
      meo: "Theo PowerPoint của thầy, “Phiếu học tập số 1” (đáp án: a) 100 m; b) chưa thể xác định vì chưa biết hướng chuyển động; câu hỏi dẫn: cần quan tâm đến đại lượng vật lí nào?). Hình vẽ lại để minh hoạ; ở slide 9 dùng lại hình này với giả thiết ô tô đi về hướng Bắc → điểm B."
    },

    /* ===== 6. I. Vị trí của vật ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Vị trí của vật chuyển động tại các thời điểm", en: "Period 1 · I. Position of a moving object at different times" },
      tieu: { vi: "1. Xác định vị trí của vật", en: "1. Locating an object" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Để xác định vị trí của vật, ta cần:**", en: "**To locate an object, we need to:**" } },
            { ds: [
              { vi: "Chọn một vật làm gốc (**vật mốc**).", en: "Choose an object as the origin (a **reference object**)." },
              { vi: "Gắn vào vật mốc một trục toạ độ Ox (chuyển động thẳng) hoặc hệ toạ độ Oxy (chuyển động trên mặt phẳng).", en: "Attach an axis Ox (straight-line motion) or a coordinate system Oxy (motion on a plane) to it." },
              { vi: "Các giá trị trên trục toạ độ lấy theo một **tỉ lệ** xác định.", en: "Mark values on the axes with a fixed **scale**." }
            ], so: true },
            { ghiNho: [{ vi: "Hệ toạ độ địa lí: gốc là vật mốc; trục hoành nối hai hướng **Tây – Đông**; trục tung nối hai hướng **Nam – Bắc**.", en: "Geographic coordinates: the origin is the reference object; the horizontal axis joins **west – east**; the vertical axis joins **south – north**." }] } ],
          [ { p: { vi: "**Ví dụ:** Dùng bản đồ Việt Nam và hệ toạ độ địa lí, xác định vị trí của Hải Phòng so với Hà Nội.", en: "**Example:** Use a map of Viet Nam to find the position of Hai Phong relative to Ha Noi." } },
            { bang: {
              dau: [{ vi: "Thành phố", en: "City" }, { vi: "Vĩ độ", en: "Latitude" }, { vi: "Kinh độ", en: "Longitude" }],
              hang: [
                [{ vi: "Hà Nội", en: "Ha Noi" }, { vi: "≈ 21°02′ Bắc", en: "≈ 21°02′ N" }, { vi: "≈ 105°51′ Đông", en: "≈ 105°51′ E" }],
                [{ vi: "Hải Phòng", en: "Hai Phong" }, { vi: "≈ 20°51′ Bắc", en: "≈ 20°51′ N" }, { vi: "≈ 106°41′ Đông", en: "≈ 106°41′ E" }]
              ]
            } },
            { p: { vi: "→ Hải Phòng nằm ở **phía Đông** (hơi lệch về phía Nam) so với Hà Nội, cách khoảng 89 km theo đường thẳng (đi đường bộ khoảng 106 km).", en: "→ Hai Phong is to the **east** of Ha Noi (a little to the south), about 89 km away in a straight line (about 106 km by road)." } } ]
        ] }
      ],
      giang: [
        ["To give a position, first choose a reference object. Then draw axes and choose a scale.", "Để chỉ vị trí, trước hết chọn vật mốc. Rồi vẽ các trục và chọn tỉ lệ."],
        ["On a map, the x-axis goes from west to east and the y-axis goes from south to north.", "Trên bản đồ, trục x đi từ tây sang đông, trục y đi từ nam lên bắc."],
        ["Hai Phong is east of Ha Noi, about ninety kilometres away in a straight line.", "Hải Phòng ở phía đông Hà Nội, cách khoảng 90 km theo đường thẳng."]
      ],
      hoiGV: [
        ["Which city has a bigger longitude, Ha Noi or Hai Phong? What does it mean?", "Thành phố nào có kinh độ lớn hơn? Điều đó cho biết gì?", "Hai Phong – it is further east (Hải Phòng, nằm xa hơn về phía đông)."],
        ["Why is the road distance longer than the straight-line distance?", "Vì sao quãng đường đi bằng đường bộ dài hơn khoảng cách theo đường thẳng?", "Roads are not straight (đường không thẳng)."]
      ],
      lenh: [["Look at the map of Viet Nam in your textbook.", "Nhìn bản đồ Việt Nam trong sách."]],
      tu: [["reference object", "/ˈrefrəns ˈɒbdʒɪkt/", "vật mốc"], ["coordinate system", "/kəʊˈɔːdɪnət ˈsɪstəm/", "hệ toạ độ"], ["latitude", "/ˈlætɪtjuːd/", "vĩ độ"], ["longitude", "/ˈlɒŋɡɪtjuːd/", "kinh độ"]],
      meo: "Theo PowerPoint của thầy, slide “I. Vị trí của vật chuyển động tại các thời điểm” và ví dụ Hà Nội – Hải Phòng. PowerPoint ghi “phía Đông, cách khoảng 106 km”; toạ độ tính lại cho khoảng cách đường thẳng ≈ 89 km (106 km gần với đường bộ) – thầy/cô chọn số theo SGK. Năng lực số 1.1.NC1b: cho học sinh tra toạ độ hai thành phố bằng Google Maps (nhấp chuột phải vào địa điểm → hiện vĩ độ, kinh độ)."
    },

    /* ===== 7. Thời điểm và hệ quy chiếu ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Vị trí của vật chuyển động tại các thời điểm", en: "Period 1 · I. Position of a moving object at different times" },
      tieu: { vi: "2. Xác định thời điểm – Hệ quy chiếu", en: "2. Finding the time – Frame of reference" },
      khoi: [
        { p: { vi: "Để xác định thời điểm, phải chọn **gốc thời gian** rồi đo thời gian từ thời điểm gốc đến thời điểm cần xác định.", en: "To find a time, choose a **time origin**, then measure the time from the origin to the moment you need." } },
        { p: { vi: "**Ví dụ:** Em đi học lúc t₀ = 6 h (gốc thời gian), đi hết Δt = 1 h → thời điểm em tới trường là t = t₀ + Δt = **7 h**.", en: "**Example:** You leave home at t₀ = 6 h (the time origin) and the trip takes Δt = 1 h → you arrive at t = t₀ + Δt = **7 h**." } },
        { ghiNho: [{ vi: "**Hệ quy chiếu** = vật mốc + hệ toạ độ gắn với vật mốc + mốc thời gian + đồng hồ đo thời gian.", en: "**Frame of reference** = reference object + coordinate system attached to it + time origin + clock." }] },
        { hoi: {
          cau: { vi: "Thành phần nào KHÔNG thuộc hệ quy chiếu?", en: "Which is NOT part of a frame of reference?" },
          chon: [{ vi: "Tốc độ của vật", en: "The speed of the object" }, { vi: "Vật mốc", en: "A reference object" }, { vi: "Mốc thời gian và đồng hồ", en: "A time origin and a clock" }, { vi: "Hệ toạ độ", en: "A coordinate system" }],
          dung: 0,
          giai: { vi: "Hệ quy chiếu gồm vật mốc, hệ toạ độ, mốc thời gian và đồng hồ; tốc độ là đại lượng ta đo được nhờ hệ quy chiếu.", en: "A frame of reference has a reference object, a coordinate system, a time origin and a clock. Speed is what we measure with it." }
        } }
      ],
      giang: [
        ["To say when something happens, we need a time origin and a clock.", "Để nói sự việc xảy ra lúc nào, ta cần mốc thời gian và đồng hồ."],
        ["A coordinate system plus a time origin and a clock make a frame of reference.", "Hệ toạ độ cùng với mốc thời gian và đồng hồ tạo thành hệ quy chiếu."]
      ],
      hoiGV: [["Is “7 o'clock” a time or a time interval? And “1 hour”?", "“7 giờ” là thời điểm hay khoảng thời gian? Còn “1 giờ đồng hồ”?", "7 o'clock is a time (thời điểm); 1 hour is a time interval (khoảng thời gian)."]],
      lenh: [["Copy the definition of a frame of reference.", "Chép định nghĩa hệ quy chiếu vào vở."]],
      tu: [["time origin", "/taɪm ˈɒrɪdʒɪn/", "mốc (gốc) thời gian"], ["frame of reference", "/freɪm əv ˈrefrəns/", "hệ quy chiếu"], ["time interval", "/taɪm ˈɪntəvl/", "khoảng thời gian"]],
      meo: "Theo PowerPoint của thầy, slide “phải chọn gốc thời gian… t₀ = 6 h, Δt = 1 h, thời điểm em tới trường là 7 h” và sơ đồ “Hệ toạ độ + mốc thời gian và đồng hồ đo thời gian = Hệ quy chiếu”. Nhắc lại tình huống Nhóm 3 ở phần khởi động."
    },

    /* ===== 8. Phiếu học tập số 2 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Vị trí của vật chuyển động tại các thời điểm", en: "Period 1 · I. Position of a moving object at different times" },
      tieu: { vi: "Phiếu học tập số 2", en: "Worksheet 2" },
      khoi: [
        { p: { vi: "Xác định vị trí của vật A trên trục Ox (Hình 4.3 SGK) tại thời điểm 11 h. Biết lúc 8 h vật ở vị trí A, vật chuyển động thẳng, mỗi giờ đi được 40 km.", en: "Find the position of object A on the Ox axis (textbook, Figure 4.3) at 11 h. At 8 h it is at point A. It moves in a straight line and travels 40 km every hour." } },
        { ds: [
          { vi: "Thời gian vật chuyển động: 11 − 8 = **3 h**.", en: "Time of motion: 11 − 8 = **3 h**." },
          { vi: "1 giờ vật đi được 40 km → 3 giờ vật đi được 3 · 40 = **120 km**.", en: "In 1 hour it travels 40 km → in 3 hours it travels 3 × 40 = **120 km**." },
          { vi: "→ Lúc 11 h, vật cách vị trí lúc 8 h **120 km** theo chiều chuyển động (đọc toạ độ trên trục Ox của Hình 4.3).", en: "→ At 11 h the object is **120 km** from its 8 h position, in the direction of motion (read the coordinate on the Ox axis in Figure 4.3)." }
        ], so: true },
        { hoi: {
          cau: { vi: "Lúc 8 h vật ở gốc O, chuyển động theo chiều dương, mỗi giờ đi 40 km. Lúc 9 h 30 min toạ độ của vật là", en: "At 8 h an object is at O. It moves in the positive direction, 40 km every hour. At 9:30 its coordinate is" },
          chon: [{ vi: "60 km", en: "60 km" }, { vi: "40 km", en: "40 km" }, { vi: "80 km", en: "80 km" }, { vi: "−60 km", en: "−60 km" }],
          dung: 0,
          giai: { vi: "Δt = 1,5 h → x = 40 · 1,5 = 60 km.", en: "Δt = 1.5 h → x = 40 × 1.5 = 60 km." }
        } }
      ],
      giang: [
        ["First find the time of motion: eleven minus eight is three hours.", "Trước hết tìm thời gian chuyển động: 11 trừ 8 bằng 3 giờ."],
        ["Then multiply: three times forty is one hundred and twenty kilometres.", "Sau đó nhân: 3 nhân 40 bằng 120 km."]
      ],
      hoiGV: [["What do we need to know besides the distance?", "Ngoài quãng đường, ta cần biết thêm gì?", "The starting position and the direction of motion (vị trí ban đầu và chiều chuyển động)."]],
      lenh: [["Work individually. Then check with your partner.", "Làm cá nhân, rồi kiểm tra chéo với bạn bên cạnh."]],
      tu: [["axis", "/ˈæksɪs/", "trục"], ["positive direction", "/ˈpɒzətɪv dəˈrekʃn/", "chiều dương"]],
      meo: "Theo PowerPoint của thầy, “Phiếu học tập số 2” (lời giải: thời gian 11 − 8 = 3 h; 1 giờ đi 40 km; 3 · 40 = 120 km). PowerPoint có chữ “4 giờ vật di chuyển được” là lỗi gõ (đúng là 3 giờ). Hình 4.3 bị mất khi đọc PowerPoint: khi dạy, chiếu Hình 4.3 SGK để học sinh đọc toạ độ cụ thể."
    },

    /* ===== 9. II. Độ dịch chuyển ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · II. Độ dịch chuyển", en: "Period 1 · II. Displacement" },
      tieu: { vi: "Độ dịch chuyển là gì?", en: "What is displacement?" },
      khoi: [
        { cot: [
          [ { p: { vi: "Quay lại Phiếu 1: muốn biết ô tô ở đâu, ta phải biết thêm **hướng chuyển động**. Nếu ô tô đi về hướng **Bắc** thì sau 10 s ô tô ở **điểm B**.", en: "Back to Worksheet 1: to know where the car is, we need its **direction**. If the car goes **north**, after 10 s it is at **point B**." } },
            { ghiNho: [
              { vi: "**Độ dịch chuyển** là đại lượng **vectơ**, vừa cho biết **độ dài** vừa cho biết **hướng** của sự thay đổi vị trí của vật. Kí hiệu d⃗; đơn vị: m.", en: "**Displacement** is a **vector**. It gives both the **length** and the **direction** of the change in position. Symbol: d⃗; unit: m." },
              { vi: "Biểu diễn bằng mũi tên nối **vị trí đầu** với **vị trí cuối**, độ dài tỉ lệ với độ lớn độ dịch chuyển.", en: "We draw it as an arrow from the **initial position** to the **final position**; its length is in scale with the size of the displacement." }
            ] } ],
          [ { p: { vi: "Vật chuyển động thẳng trên trục Ox:", en: "For straight-line motion along Ox:" } },
            { ghiNho: [{ vi: "**d = x₂ − x₁**", en: "**d = x₂ − x₁**" }] },
            { ds: [
              { vi: "x₁: toạ độ vị trí đầu; x₂: toạ độ vị trí cuối.", en: "x₁: initial coordinate; x₂: final coordinate." },
              { vi: "d > 0: dịch chuyển theo chiều dương; d < 0: theo chiều âm; d = 0: vật trở về vị trí đầu.", en: "d > 0: moves in the positive direction; d < 0: in the negative direction; d = 0: back at the start." }
            ] },
            { hoi: {
              cau: { vi: "Vật đi từ x₁ = 5 m đến x₂ = −1 m. Độ dịch chuyển là", en: "An object moves from x₁ = 5 m to x₂ = −1 m. Its displacement is" },
              chon: [{ vi: "−6 m", en: "−6 m" }, { vi: "6 m", en: "6 m" }, { vi: "4 m", en: "4 m" }, { vi: "−4 m", en: "−4 m" }],
              dung: 0,
              giai: { vi: "d = x₂ − x₁ = −1 − 5 = −6 m (ngược chiều dương).", en: "d = x₂ − x₁ = −1 − 5 = −6 m (in the negative direction)." }
            } } ]
        ] }
      ],
      giang: [
        ["Displacement tells us how far and in which direction the position changes.", "Độ dịch chuyển cho biết vị trí thay đổi bao xa và theo hướng nào."],
        ["It is a vector. We draw an arrow from the start to the end.", "Nó là một vectơ. Ta vẽ mũi tên từ điểm đầu đến điểm cuối."],
        ["On a straight line, d equals x two minus x one. It can be positive, negative or zero.", "Trên đường thẳng, d bằng x₂ trừ x₁. Nó có thể dương, âm hoặc bằng không."]
      ],
      hoiGV: [
        ["Is displacement a scalar or a vector?", "Độ dịch chuyển là đại lượng vô hướng hay vectơ?", "A vector (vectơ)."],
        ["When is the displacement zero?", "Khi nào độ dịch chuyển bằng 0?", "When the object comes back to its starting point (khi vật trở về vị trí ban đầu)."]
      ],
      lenh: [["Underline the key words: length and direction.", "Gạch chân từ khoá: độ dài và hướng."]],
      tu: [["vector", "/ˈvektə(r)/", "vectơ"], ["initial position", "/ɪˈnɪʃl pəˈzɪʃn/", "vị trí đầu"], ["final position", "/ˈfaɪnl pəˈzɪʃn/", "vị trí cuối"], ["negative", "/ˈneɡətɪv/", "âm"]],
      meo: "Theo PowerPoint của thầy, slide “II. Độ dịch chuyển” (cần biết thêm hướng chuyển động; ô tô đi hướng Bắc → điểm B; độ dịch chuyển vừa cho biết độ dài vừa cho biết hướng; chú ý: là đại lượng vectơ, có thể dương, âm, bằng 0; biểu diễn bằng mũi tên). Công thức d = x₂ − x₁ bổ sung theo SGK (công thức trong PowerPoint bị mất khi đọc)."
    },

    /* ===== 10. Phiếu học tập số 3 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · II. Độ dịch chuyển", en: "Period 1 · II. Displacement" },
      tieu: { vi: "Phiếu học tập số 3: Đọc độ dịch chuyển trên bản đồ", en: "Worksheet 3: Reading displacements on a map" },
      khoi: [
        { p: { vi: "Hãy xác định các độ dịch chuyển mô tả ở Hình 4.5 trong toạ độ địa lí.", en: "Describe the displacements in Figure 4.5 using geographic directions." } },
        { hinh: "vl10-bai04/cac-do-dich-chuyen.svg", w: 800, h: 400, alt: "Bốn mũi tên: d1 200 m hướng Bắc, d2 200 m hướng Đông Bắc, d3 300 m hướng Đông, d4 100 m hướng Tây; thước tỉ lệ 100 m",
          chu: { vi: "Hình vẽ lại theo Hình 4.5 SGK (tỉ lệ: đoạn thẳng nhỏ ứng với 100 m).", en: "Redrawn from Figure 4.5 (scale: the short bar = 100 m)." } },
        { bang: {
          dau: [{ vi: "d⃗₁", en: "d⃗₁" }, { vi: "d⃗₂", en: "d⃗₂" }, { vi: "d⃗₃", en: "d⃗₃" }, { vi: "d⃗₄", en: "d⃗₄" }],
          hang: [[{ vi: "200 m, hướng Bắc", en: "200 m, north" }, { vi: "200 m, hướng Đông Bắc", en: "200 m, north-east" }, { vi: "300 m, hướng Đông", en: "300 m, east" }, { vi: "100 m, hướng Tây", en: "100 m, west" }]]
        } }
      ],
      giang: [
        ["Measure each arrow with your ruler and compare it with the scale bar.", "Đo từng mũi tên bằng thước và so với thước tỉ lệ."],
        ["Always give two things: the size and the direction. For example, two hundred metres north.", "Luôn nêu hai thứ: độ lớn và hướng. Ví dụ, 200 m hướng Bắc."]
      ],
      hoiGV: [["Is “300 m” a complete answer for d₃? What is missing?", "“300 m” đã là câu trả lời đầy đủ cho d₃ chưa? Còn thiếu gì?", "No, the direction is missing: 300 m east (chưa, thiếu hướng: 300 m hướng Đông)."]],
      lenh: [["Use your ruler to measure the arrows.", "Dùng thước đo các mũi tên."]],
      tu: [["north-east", "/ˌnɔːθ ˈiːst/", "Đông Bắc"], ["scale bar", "/skeɪl bɑː(r)/", "thước tỉ lệ"], ["size (magnitude)", "/ˈmæɡnɪtjuːd/", "độ lớn"]],
      meo: "Theo PowerPoint của thầy, “Phiếu học tập số 3” (đáp án: d₁ = 200 m Bắc, d₂ = 200 m Đông Bắc, d₃ = 300 m Đông, d₄ = 100 m Tây). Hình 4.5 bị mất khi đọc nên vẽ lại đúng theo đáp án. Hết Tiết 1: giao học sinh đọc trước mục III."
    },

    /* ===== 11. III. Phiếu học tập số 4 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Phân biệt độ dịch chuyển và quãng đường đi được", en: "Period 2 · III. Displacement and distance travelled" },
      tieu: { vi: "Phiếu học tập số 4: Đường đi của bạn Nhật", en: "Worksheet 4: Nhat's journeys" },
      khoi: [
        { p: { vi: "Trên một đoạn đường thẳng có: A – nhà bạn Nhật, B – trạm xe buýt, C – nhà hàng, D – trường học (Hình 4.4). Chọn chiều dương từ A đến D. Xác định độ dịch chuyển của Nhật khi:", en: "On a straight road: A is Nhat's home, B is a bus stop, C is a restaurant and D is the school (Figure 4.4). The positive direction is from A to D. Find Nhat's displacement when he goes:" } },
        { hinh: "vl10-bai04/nhat-abcd.svg", w: 800, h: 330, alt: "Trục thẳng A, B, C, D; mũi tên d1 từ A đến B, d2 từ A đến D, d3 từ D về B",
          chu: { vi: "Quỹ đạo chuyển động của bạn Nhật (vẽ lại theo Hình 4.4).", en: "Nhat's path (redrawn from Figure 4.4)." } },
        { ds: [
          { vi: "a) Nhà → trạm xe buýt: **d₁ = AB > 0** (cùng chiều dương).", en: "a) Home → bus stop: **d₁ = AB > 0** (positive direction)." },
          { vi: "b) Nhà → trường học: **d₂ = AD > 0**.", en: "b) Home → school: **d₂ = AD > 0**." },
          { vi: "c) Trường học → trạm xe buýt: **d₃ = DB < 0** (ngược chiều dương), độ lớn bằng DB.", en: "c) School → bus stop: **d₃ = DB < 0** (negative direction); its size is DB." }
        ] }
      ],
      giang: [
        ["We choose the positive direction from A to D.", "Ta chọn chiều dương từ A đến D."],
        ["Going from the school back to the bus stop is the negative direction, so the displacement is negative.", "Đi từ trường về trạm xe buýt là ngược chiều dương, nên độ dịch chuyển mang dấu âm."]
      ],
      hoiGV: [["What does the minus sign of d₃ tell us?", "Dấu trừ của d₃ cho biết điều gì?", "Nhat moves in the negative direction, from D towards A (Nhật đi ngược chiều dương)."]],
      lenh: [["Draw the three arrows in your notebook.", "Vẽ ba mũi tên vào vở."]],
      tu: [["bus stop", "/ˈbʌs stɒp/", "trạm xe buýt"], ["path", "/pɑːθ/", "quỹ đạo, đường đi"]],
      meo: "Theo PowerPoint của thầy, “Phiếu học tập số 4” (chọn chiều dương từ A đến D: d₁ = AB > 0; d₂ = AD > 0; d₃ = DB < 0). Hình 4.4 vẽ lại không ghi số đo vì PowerPoint chỉ còn chữ; nếu SGK có số đo, cho học sinh tính thêm giá trị cụ thể."
    },

    /* ===== 12. So sánh ba đường đi ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · III. Phân biệt độ dịch chuyển và quãng đường đi được", en: "Period 2 · III. Displacement and distance travelled" },
      tieu: { vi: "Ba đường đi – một độ dịch chuyển", en: "Three paths – one displacement" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai04/ba-duong-di.svg", w: 800, h: 380, alt: "Ba đường đi từ M đến N: đường 2 thẳng, đường 1 gấp khúc thấp, đường 3 gấp khúc dài; cùng mũi tên độ dịch chuyển MN",
              chu: { vi: "Ba chuyển động từ M đến N (hình minh hoạ).", en: "Three motions from M to N (illustration)." } } ],
          [ { ds: [
            { vi: "1. So sánh: quãng đường từ ngắn đến dài: **2 – 1 – 3**; độ dịch chuyển: **bằng nhau** (cùng điểm đầu, điểm cuối).", en: "1. Compare: distance from shortest to longest: **2 – 1 – 3**; displacement: **the same** (same start and end points)." },
            { vi: "2. Độ lớn độ dịch chuyển bằng quãng đường đi được khi vật **chuyển động thẳng, không đổi chiều** (đường 2).", en: "2. The size of the displacement equals the distance travelled when the object **moves in a straight line without turning back** (path 2)." }
          ], so: true } ]
        ] }
      ],
      giang: [
        ["All three paths start at M and end at N. So they have the same displacement.", "Cả ba đường đều bắt đầu ở M và kết thúc ở N. Vì vậy chúng có cùng độ dịch chuyển."],
        ["But the distances are different. Path two is the shortest.", "Nhưng quãng đường khác nhau. Đường số 2 ngắn nhất."]
      ],
      hoiGV: [["Does displacement depend on the path?", "Độ dịch chuyển có phụ thuộc vào đường đi không?", "No, only on the initial and final positions (không, chỉ phụ thuộc vị trí đầu và cuối)."]],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh trong một phút."]],
      tu: [["shortest", "/ˈʃɔːtɪst/", "ngắn nhất"], ["turn back", "/tɜːn bæk/", "đổi chiều, quay lại"]],
      meo: "Theo PowerPoint của thầy, hai câu hỏi so sánh quãng đường và độ dịch chuyển của ba chuyển động (đáp án: quãng đường từ ngắn đến dài 2 – 1 – 3, độ dịch chuyển bằng nhau; bằng nhau khi vật chuyển động thẳng, không đổi chiều). Hình SGK bị mất nên vẽ lại minh hoạ, giữ đúng thứ tự 2 – 1 – 3."
    },

    /* ===== 13. Bảng phân biệt ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · III. Phân biệt độ dịch chuyển và quãng đường đi được", en: "Period 2 · III. Displacement and distance travelled" },
      tieu: { vi: "Độ dịch chuyển khác quãng đường đi được thế nào?", en: "How is displacement different from distance travelled?" },
      khoi: [
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Quãng đường đi được s", en: "Distance travelled s" }, { vi: "Độ dịch chuyển d⃗", en: "Displacement d⃗" }],
          hang: [
            [{ vi: "Loại đại lượng", en: "Type" }, { vi: "Vô hướng", en: "Scalar" }, { vi: "Vectơ", en: "Vector" }],
            [{ vi: "Cho biết", en: "Tells us" }, { vi: "Độ dài đường đi thực tế", en: "The length of the real path" }, { vi: "Độ dài và hướng thay đổi vị trí", en: "The length and direction of the change in position" }],
            [{ vi: "Giá trị", en: "Value" }, { vi: "Luôn ≥ 0", en: "Always ≥ 0" }, { vi: "Trên trục Ox: dương, âm hoặc 0", en: "On Ox: positive, negative or 0" }],
            [{ vi: "Phụ thuộc", en: "Depends on" }, { vi: "Đường đi", en: "The path" }, { vi: "Chỉ vị trí đầu và vị trí cuối", en: "Only the initial and final positions" }]
          ]
        } },
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b04-dich-chuyen-quang-duong.svg", w: 520, h: 380, alt: "Đi 400 m về phía đông rồi quay lại 100 m: quãng đường 500 m, độ dịch chuyển 300 m",
              chu: { vi: "s = 400 + 100 = 500 m; d = 300 m hướng đông.", en: "s = 400 + 100 = 500 m; d = 300 m east." } } ],
          [ { ghiNho: [{ vi: "Luôn có **s ≥ |d|**. Dấu “=” khi vật chuyển động thẳng, không đổi chiều.", en: "Always **s ≥ |d|**. They are equal when the object moves in a straight line without turning back." }] },
            { hoi: {
              cau: { vi: "Vận động viên chạy đúng 3 vòng sân 400 m rồi dừng ở vạch xuất phát. Quãng đường s và độ dịch chuyển d là", en: "An athlete runs exactly 3 laps of a 400 m track and stops at the start line. The distance s and the displacement d are" },
              chon: [{ vi: "s = 1 200 m; d = 0", en: "s = 1 200 m; d = 0" }, { vi: "s = 1 200 m; d = 1 200 m", en: "s = 1 200 m; d = 1 200 m" }, { vi: "s = 0; d = 1 200 m", en: "s = 0; d = 1 200 m" }, { vi: "s = 400 m; d = 0", en: "s = 400 m; d = 0" }],
              dung: 0,
              giai: { vi: "s = 3 · 400 = 1 200 m; vị trí cuối trùng vị trí đầu nên d = 0.", en: "s = 3 × 400 = 1 200 m; the final position is the initial position, so d = 0." }
            } } ]
        ] }
      ],
      giang: [
        ["Distance travelled is a scalar. Displacement is a vector.", "Quãng đường đi được là đại lượng vô hướng. Độ dịch chuyển là đại lượng vectơ."],
        ["The distance is never smaller than the size of the displacement.", "Quãng đường không bao giờ nhỏ hơn độ lớn của độ dịch chuyển."]
      ],
      hoiGV: [["Can the distance travelled be negative?", "Quãng đường đi được có thể âm không?", "No, it is always zero or positive (không, luôn ≥ 0)."]],
      lenh: [["Copy the table into your notebook.", "Chép bảng vào vở."]],
      tu: [["scalar", "/ˈskeɪlə(r)/", "vô hướng"], ["lap", "/læp/", "vòng (đường chạy)"], ["track", "/træk/", "đường chạy"]],
      meo: "Bảng tổng kết mục III theo SGK và trang bài học bai/vl10-b04-do-dich-chuyen (ví dụ 400 m đông, quay lại 100 m). Câu 3 vòng sân lấy từ câu tự kiểm tra của trang bài học (s = 1 200 m, d = 0)."
    },

    /* ===== 14. Phiếu học tập số 5 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Phân biệt độ dịch chuyển và quãng đường đi được", en: "Period 2 · III. Displacement and distance travelled" },
      tieu: { vi: "Phiếu học tập số 5: Chuyến đi của bạn A", en: "Worksheet 5: A's trip" },
      khoi: [
        { p: { vi: "Bạn A đi xe đạp từ nhà qua trạm xăng, tới siêu thị mua đồ rồi quay về nhà cất đồ, sau đó đi xe đến trường. Chọn gốc toạ độ ở nhà, trục Ox trùng đường đi từ nhà tới trường. Tính quãng đường và độ dịch chuyển: (1) từ trạm xăng tới siêu thị; (2) cả chuyến đi.", en: "A cycles from home past a petrol station to a supermarket, goes back home with the shopping, then cycles to school. The origin is at home; Ox runs from home to school. Find the distance and the displacement (1) from the petrol station to the supermarket; (2) for the whole trip." } },
        { hinh: "vl10-bai04/chuyen-di-ban-a.svg", w: 800, h: 340, alt: "Trục Ox: nhà 0, trạm xăng 400 m, siêu thị 800 m, trường 1200 m; ba đoạn đi 800 m, về 800 m, đi 1200 m",
          chu: { vi: "Sơ đồ chuyển động của bạn A (vẽ lại theo số liệu trong PowerPoint).", en: "Motion diagram of A's trip (redrawn from the data in the slides)." } },
        { bang: {
          dau: [{ vi: "Chuyển động", en: "Motion" }, { vi: "Quãng đường s (m)", en: "Distance s (m)" }, { vi: "Độ dịch chuyển d (m)", en: "Displacement d (m)" }],
          hang: [
            [{ vi: "Từ trạm xăng đến siêu thị", en: "Petrol station → supermarket" }, { vi: "s_TS = 800 − 400 = 400", en: "s_PS = 800 − 400 = 400" }, { vi: "d_TS = 800 − 400 = 400", en: "d_PS = 800 − 400 = 400" }],
            [{ vi: "Cả chuyến đi", en: "Whole trip" }, { vi: "s = 800 + 800 + 1 200 = 2 800", en: "s = 800 + 800 + 1 200 = 2 800" }, { vi: "d = 1 200 − 0 = 1 200", en: "d = 1 200 − 0 = 1 200" }]
          ]
        } },
        { p: { vi: "→ Đoạn trạm xăng – siêu thị: vật chuyển động thẳng, không đổi chiều nên **s = d**; cả chuyến đi có đổi chiều nên **s > d**.", en: "→ Petrol station to supermarket: straight line, no turning back, so **s = d**; the whole trip turns back, so **s > d**." } }
      ],
      giang: [
        ["For the whole trip, add all the pieces: eight hundred plus eight hundred plus twelve hundred.", "Với cả chuyến đi, cộng tất cả các đoạn: 800 cộng 800 cộng 1 200."],
        ["For the displacement, only look at the start and the end: home and school.", "Với độ dịch chuyển, chỉ nhìn điểm đầu và điểm cuối: nhà và trường."]
      ],
      hoiGV: [["Why is the displacement of the whole trip only 1 200 m?", "Vì sao độ dịch chuyển cả chuyến đi chỉ là 1 200 m?", "It starts at home (x = 0) and ends at school (x = 1 200 m) (điểm đầu là nhà, điểm cuối là trường)."]],
      lenh: [["Copy Table 4.1 and fill it in.", "Kẻ Bảng 4.1 vào vở và điền kết quả."]],
      tu: [["petrol station", "/ˈpetrəl ˈsteɪʃn/", "trạm xăng"], ["supermarket", "/ˈsuːpəmɑːkɪt/", "siêu thị"], ["whole trip", "/həʊl trɪp/", "cả chuyến đi"]],
      meo: "Theo PowerPoint của thầy, “Phiếu học tập số 5” (Bảng 4.1: s_TS = 400, d_TS = 400, s = 2 800, d = 1 200; kết luận: bằng nhau khi chuyển động thẳng, không đổi chiều). Vị trí trạm xăng 400 m, siêu thị 800 m, trường 1 200 m suy ra từ lời giải PowerPoint. Năng lực 5.3.NC1a: có thể cho học sinh vẽ lại sơ đồ này bằng phần mềm vẽ hoặc trang chiếu."
    },

    /* ===== 15. IV. Tổng hợp độ dịch chuyển ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · IV. Tổng hợp độ dịch chuyển", en: "Period 2 · IV. Adding displacements" },
      tieu: { vi: "Độ dịch chuyển tổng hợp", en: "Resultant displacement" },
      khoi: [
        { cot: [
          [ { ghiNho: [{ vi: "Độ dịch chuyển tổng hợp bằng **tổng vectơ** các độ dịch chuyển thành phần: **d⃗ = d⃗₁ + d⃗₂**", en: "The resultant displacement is the **vector sum** of the component displacements: **d⃗ = d⃗₁ + d⃗₂**" }] },
            { bang: {
              dau: [{ vi: "Trường hợp", en: "Case" }, { vi: "Độ lớn d", en: "Size d" }],
              hang: [
                [{ vi: "d⃗₁, d⃗₂ cùng hướng", en: "Same direction" }, { vi: "d = d₁ + d₂", en: "d = d₁ + d₂" }],
                [{ vi: "d⃗₁, d⃗₂ ngược hướng", en: "Opposite directions" }, { vi: "d = |d₁ − d₂|, hướng theo vectơ lớn hơn", en: "d = |d₁ − d₂|, in the direction of the bigger one" }],
                [{ vi: "d⃗₁ ⊥ d⃗₂", en: "At right angles" }, { vi: "d = √(d₁² + d₂²)", en: "d = √(d₁² + d₂²)" }]
              ]
            } } ],
          [ { hinh: "../bai/hinh/vl10-b04-tong-hop-vuong-goc.svg", w: 520, h: 420, alt: "Đi 6 km về hướng bắc rồi 8 km về hướng đông; độ dịch chuyển tổng hợp 10 km",
              chu: { vi: "6 km Bắc rồi 8 km Đông: d = √(6² + 8²) = 10 km.", en: "6 km north, then 8 km east: d = √(6² + 8²) = 10 km." } } ]
        ] }
      ],
      giang: [
        ["To add displacements, put the arrows tip to tail.", "Để cộng các độ dịch chuyển, đặt các mũi tên nối đuôi nhau."],
        ["The resultant goes from the start of the first arrow to the tip of the last arrow.", "Vectơ tổng đi từ gốc mũi tên đầu tiên đến ngọn mũi tên cuối cùng."],
        ["At right angles, use Pythagoras' theorem.", "Khi vuông góc, dùng định lí Pythagore."]
      ],
      hoiGV: [["Six kilometres north, then eight kilometres east. Is the displacement fourteen kilometres?", "6 km hướng Bắc rồi 8 km hướng Đông. Độ dịch chuyển có phải là 14 km không?", "No: √(6² + 8²) = 10 km; 14 km is the distance travelled (không, 14 km là quãng đường)."]],
      lenh: [["Draw the arrows tip to tail.", "Vẽ các mũi tên nối đuôi nhau."]],
      tu: [["vector sum", "/ˈvektə sʌm/", "tổng vectơ"], ["tip to tail", "/tɪp tə teɪl/", "nối đuôi (ngọn nối gốc)"], ["at right angles", "/ət raɪt ˈæŋɡlz/", "vuông góc"]],
      meo: "Theo PowerPoint của thầy, mục “IV. Tổng hợp độ dịch chuyển” và trang bài học (ba trường hợp: cùng hướng, ngược hướng, vuông góc). Công thức cộng vectơ dựng lại theo SGK vì Equation bị mất khi đọc PowerPoint."
    },

    /* ===== 16. Phiếu học tập số 6 ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · IV. Tổng hợp độ dịch chuyển", en: "Period 2 · IV. Adding displacements" },
      tieu: { vi: "Phiếu học tập số 6: Hai người đi xe đạp", en: "Worksheet 6: Two cyclists" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai04/hai-nguoi-xe-dap.svg", w: 800, h: 400, alt: "A lên B 4 km hướng Bắc, B sang C 4 km hướng Đông; AC khoảng 5,7 km",
              chu: { vi: "Hình vẽ lại: AB = BC = 4 km, AB ⊥ BC.", en: "Redrawn: AB = BC = 4 km, AB ⊥ BC." } } ],
          [ { p: { vi: "Hai người đi xe đạp từ A đến C: người thứ nhất đi A → B → C; người thứ hai đi thẳng A → C. Cả hai về đích cùng lúc. a) Tính quãng đường và độ dịch chuyển của mỗi người. b) So sánh, nhận xét.", en: "Two cyclists ride from A to C. Cyclist 1 goes A → B → C; cyclist 2 goes straight from A to C. They arrive at the same time. a) Find each cyclist's distance and displacement. b) Compare them." } },
            { bang: {
              dau: [{ vi: "", en: "" }, { vi: "Người thứ nhất", en: "Cyclist 1" }, { vi: "Người thứ hai", en: "Cyclist 2" }],
              hang: [
                [{ vi: "Quãng đường", en: "Distance" }, { vi: "s₁ = 4 + 4 = 8 km", en: "s₁ = 4 + 4 = 8 km" }, { vi: "s₂ = AC ≈ 5,7 km", en: "s₂ = AC ≈ 5.7 km" }],
                [{ vi: "Độ dịch chuyển", en: "Displacement" }, { vi: "d₁ = AC ≈ 5,7 km", en: "d₁ = AC ≈ 5.7 km" }, { vi: "d₂ = AC ≈ 5,7 km", en: "d₂ = AC ≈ 5.7 km" }]
              ]
            } },
            { p: { vi: "b) Hai người có **cùng độ dịch chuyển**; người thứ nhất đi **quãng đường dài hơn**.", en: "b) They have **the same displacement**; cyclist 1 travels **a longer distance**." } } ]
        ] }
      ],
      giang: [
        ["Both cyclists start at A and finish at C, so their displacements are the same.", "Cả hai bắt đầu ở A và kết thúc ở C, nên độ dịch chuyển như nhau."],
        ["AC equals the square root of four squared plus four squared, about five point seven kilometres.", "AC bằng căn của 4 bình cộng 4 bình, khoảng 5,7 km."]
      ],
      hoiGV: [["They arrive at the same time. Who rides faster?", "Hai người về đích cùng lúc. Ai đạp xe nhanh hơn?", "Cyclist 1 – a longer distance in the same time (người thứ nhất, đi đường dài hơn trong cùng thời gian)."]],
      lenh: [["Fill in the table in your group.", "Điền bảng theo nhóm."]],
      tu: [["cyclist", "/ˈsaɪklɪst/", "người đi xe đạp"], ["square root", "/skweə ruːt/", "căn bậc hai"]],
      meo: "Theo PowerPoint của thầy, “Phiếu học tập số 6” (đáp án: s₁ = 8 km, s₂ = 5,7 km, d₁ = d₂ = 5,7 km; cùng độ dịch chuyển, người thứ nhất đi quãng đường dài hơn). Hình vẽ lại với AB = BC = 4 km vuông góc cho khớp đáp án (√32 ≈ 5,66 km); đối chiếu với hình SGK. Câu hỏi “ai nhanh hơn” chuẩn bị cho Bài 5."
    },

    /* ===== 17. Bài tập 1 ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · IV. Tổng hợp độ dịch chuyển", en: "Period 2 · IV. Adding displacements" },
      tieu: { vi: "Bài tập 1: Tổng hợp hai độ dịch chuyển ngược hướng", en: "Problem 1: Adding opposite displacements" },
      khoi: [
        { p: { vi: "Biết d⃗₁ là độ dịch chuyển 10 m về phía đông, d⃗₂ là độ dịch chuyển 6 m về phía tây. Xác định độ dịch chuyển tổng hợp: a) d⃗₁ + d⃗₂; b) d⃗₁ + 3d⃗₂.", en: "d⃗₁ is a displacement of 10 m east and d⃗₂ is 6 m west. Find the resultant displacement: a) d⃗₁ + d⃗₂; b) d⃗₁ + 3d⃗₂." } },
        { cot: [
          [ { hinh: "vl10-bai04/bai-tap-1.svg", w: 800, h: 360, alt: "a) 10 m đông cộng 6 m tây được 4 m đông; b) 10 m đông cộng 18 m tây được 8 m tây",
              chu: { vi: "Cộng vectơ nối đuôi trên cùng một đường thẳng.", en: "Adding vectors tip to tail along one line." } } ],
          [ { ds: [
            { vi: "d⃗₁ và d⃗₂ ngược chiều.", en: "d⃗₁ and d⃗₂ are in opposite directions." },
            { vi: "a) d = d₁ − d₂ = 10 − 6 = **4 m, hướng đông**.", en: "a) d = d₁ − d₂ = 10 − 6 = **4 m, east**." },
            { vi: "b) 3d₂ = 18 m (tây) → d = 3d₂ − d₁ = 18 − 10 = **8 m, hướng tây**.", en: "b) 3d₂ = 18 m (west) → d = 3d₂ − d₁ = 18 − 10 = **8 m, west**." }
          ] } ]
        ] }
      ],
      giang: [
        ["The two displacements are opposite, so we subtract.", "Hai độ dịch chuyển ngược chiều nên ta lấy hiệu."],
        ["The resultant points in the direction of the bigger one.", "Vectơ tổng hướng theo vectơ lớn hơn."]
      ],
      hoiGV: [["In b), why is the answer west, not east?", "Ở câu b, vì sao kết quả hướng tây chứ không phải đông?", "Because 3d₂ = 18 m is bigger than d₁ = 10 m (vì 18 m > 10 m)."]],
      lenh: [["Two students, come to the board, please.", "Mời hai bạn lên bảng."]],
      tu: [["subtract", "/səbˈtrækt/", "trừ"], ["opposite", "/ˈɒpəzɪt/", "ngược (chiều)"]],
      meo: "Theo PowerPoint của thầy, “Bài tập 1” (đáp án: a) d = d₁ − d₂ = 4 m hướng đông; b) d = 3d₂ − d₁ = 8 m hướng tây). Đã tính lại."
    },

    /* ===== 18. Hoạt động năng lực số: bản đồ số ===== */
    {
      phut: 5,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Hoạt động: Đo quãng đường và độ dịch chuyển bằng bản đồ số", en: "Activity: Measure distance and displacement with a digital map" },
      khoi: [
        { cot: [
          [ { ds: [
            { vi: "Mở Google Maps, tìm trường em. Nhấp chuột phải (hoặc chạm giữ) vào cổng trường → đọc **vĩ độ, kinh độ**. **[1.1.NC1b]**", en: "Open Google Maps and find your school. Right-click (or long-press) the gate → read its **latitude and longitude**. **[1.1.NC1b]**" },
            { vi: "Chọn điểm thứ hai là một nơi công cộng gần trường (chợ, bưu điện…). Dùng **“Đo khoảng cách”** để đo đoạn thẳng nối hai điểm → **độ lớn độ dịch chuyển d**; xem hướng trên la bàn bản đồ. **[5.2.NC1b]**", en: "Choose a second point, a public place near school (a market, a post office…). Use **“Measure distance”** for the straight line between them → **size of the displacement d**; read the direction from the map compass. **[5.2.NC1b]**" },
            { vi: "Bấm **“Chỉ đường”** (đi bộ hoặc xe đạp) → bản đồ cho **quãng đường s** theo đường đi thật.", en: "Tap **“Directions”** (walking or cycling) → the map gives the **distance s** along the real route." },
            { vi: "Vẽ sơ đồ: chụp màn hình, vẽ mũi tên d⃗ và đường đi s bằng công cụ vẽ hoặc trang chiếu; ghi s, d, hướng. **[5.3.NC1a]**", en: "Make a diagram: take a screenshot, draw the arrow d⃗ and the route s with a drawing tool or slides; write s, d and the direction. **[5.3.NC1a]**" }
          ], so: true } ],
          [ { bang: {
              dau: [{ vi: "Đại lượng", en: "Quantity" }, { vi: "Kết quả mẫu", en: "Sample result" }],
              hang: [
                [{ vi: "Độ dịch chuyển d (đo đoạn thẳng)", en: "Displacement d (straight line)" }, { vi: "1,2 km, hướng Đông Bắc", en: "1.2 km, north-east" }],
                [{ vi: "Quãng đường s (chỉ đường)", en: "Distance s (route)" }, { vi: "1,6 km", en: "1.6 km" }],
                [{ vi: "Kiểm tra", en: "Check" }, { vi: "s ≥ d ✔", en: "s ≥ d ✔" }]
              ]
            } },
            { p: { vi: "Số liệu mẫu (minh hoạ). Không có mạng: dùng bản đồ giấy có thước tỉ lệ, đo bằng thước kẻ.", en: "Sample data (for illustration). No internet: use a paper map with a scale bar and a ruler." } } ]
        ] }
      ],
      giang: [
        ["The straight line on the map gives the displacement. The route gives the distance travelled.", "Đoạn thẳng trên bản đồ cho độ dịch chuyển. Lộ trình chỉ đường cho quãng đường đi được."],
        ["Check your result: the distance must be bigger than or equal to the displacement.", "Kiểm tra kết quả: quãng đường phải lớn hơn hoặc bằng độ dịch chuyển."]
      ],
      hoiGV: [["Your map says s = 1.6 km and d = 1.9 km. Is it possible?", "Bản đồ cho s = 1,6 km và d = 1,9 km. Có thể xảy ra không?", "No – s cannot be smaller than d; you measured the wrong points (không thể, đã đo sai điểm)."]],
      lenh: [["Work in groups of four. One student uses the map, one writes the results.", "Nhóm 4 bạn: một bạn thao tác bản đồ, một bạn ghi kết quả."], ["Save your screenshot with your group's name.", "Lưu ảnh chụp màn hình bằng tên nhóm."]],
      tu: [["measure distance", "/ˈmeʒə ˈdɪstəns/", "đo khoảng cách"], ["route", "/ruːt/", "lộ trình"], ["screenshot", "/ˈskriːnʃɒt/", "ảnh chụp màn hình"]],
      meo: "Hoạt động theo năng lực số của Phụ lục I/III (1.1.NC1b, 5.2.NC1b, 5.3.NC1a) và yêu cầu “xác định được vị trí của một địa điểm trên bản đồ dựa trên toạ độ và hướng”, “vẽ được sơ đồ chuyển động”. Trên lớp: giáo viên làm mẫu 3–5 phút trên máy chiếu; học sinh làm đầy đủ ở nhà với lộ trình nhà – trường (đúng nhiệm vụ về nhà trong PowerPoint). Cách đo trên Google Maps máy tính: nhấp chuột phải → “Đo khoảng cách”; điện thoại: chạm giữ để thả ghim → “Đo khoảng cách”. Số liệu trong bảng là số liệu minh hoạ."
    },

    /* ===== 19. GPS, AI và quyền riêng tư ===== */
    {
      phut: 3,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "GPS, AI và dữ liệu vị trí của em", en: "GPS, AI and your location data" },
      khoi: [
        { ds: [
          { vi: "**GPS** xác định toạ độ (vĩ độ, kinh độ) của điện thoại từ tín hiệu vệ tinh; bản đồ số dùng **AI** để gợi ý lộ trình, dự đoán thời gian đi theo mật độ giao thông. **[NLc]**", en: "**GPS** finds the phone's coordinates (latitude, longitude) from satellite signals; digital maps use **AI** to suggest routes and predict travel time from traffic. **[NLc]**" },
          { vi: "Bản đồ cho **quãng đường theo lộ trình** (s); muốn có **độ dịch chuyển** (d), em phải đo đoạn thẳng nối điểm đầu – điểm cuối và nêu hướng.", en: "The map gives the **route distance** (s); for the **displacement** (d) you must measure the straight line from start to end and give the direction." },
          { vi: "**Quyền riêng tư:** không đăng công khai toạ độ, ảnh chụp bản đồ có vị trí nhà em; chỉ chia sẻ vị trí với người tin cậy; tắt chia sẻ vị trí khi không cần. **[NLb]**", en: "**Privacy:** do not post your home coordinates or map screenshots of your home in public; share your location only with people you trust; turn off location sharing when you do not need it. **[NLb]**" }
        ] },
        { hoi: {
          cau: { vi: "Một ứng dụng bản đồ báo: “Từ nhà đến trường: 3,2 km”. Bạn Minh kết luận độ dịch chuyển là 3,2 km. Nhận xét nào đúng?", en: "A map app says: “Home to school: 3.2 km”. Minh says the displacement is 3.2 km. Which comment is right?" },
          chon: [
            { vi: "Chưa chắc: 3,2 km là quãng đường theo lộ trình; độ dịch chuyển ≤ 3,2 km và cần có hướng", en: "Not sure: 3.2 km is the route distance; the displacement is ≤ 3.2 km and needs a direction" },
            { vi: "Đúng, ứng dụng có AI nên luôn cho độ dịch chuyển", en: "Right, the app has AI, so it always gives the displacement" },
            { vi: "Độ dịch chuyển luôn lớn hơn 3,2 km", en: "The displacement is always more than 3.2 km" }
          ],
          dung: 0,
          giai: { vi: "Lộ trình thường không thẳng nên s ≥ d; độ dịch chuyển phải đo theo đoạn thẳng và kèm hướng. Con người phải kiểm tra kết quả của công cụ.", en: "Routes are rarely straight, so s ≥ d; the displacement is the straight line plus a direction. People must check what the tool says." }
        } }
      ],
      giang: [
        ["GPS tells the map where you are. AI helps the map choose a route.", "GPS cho bản đồ biết em đang ở đâu. AI giúp bản đồ chọn lộ trình."],
        ["The number on the route is a distance, not a displacement.", "Con số trên lộ trình là quãng đường, không phải độ dịch chuyển."],
        ["Your location is private. Think before you share it.", "Vị trí của em là riêng tư. Hãy suy nghĩ trước khi chia sẻ."]
      ],
      hoiGV: [["Who can see your location when you share it on social media?", "Khi em chia sẻ vị trí lên mạng xã hội, ai có thể thấy?", "Maybe many strangers – so be careful (có thể rất nhiều người lạ – cần cẩn thận)."]],
      lenh: [["Check the location settings on your phone at home.", "Về nhà kiểm tra cài đặt vị trí trên điện thoại của em."]],
      tu: [["GPS", "/ˌdʒiː piː ˈes/", "hệ thống định vị toàn cầu"], ["satellite", "/ˈsætəlaɪt/", "vệ tinh"], ["share", "/ʃeə(r)/", "chia sẻ"]],
      meo: "Theo mục tiêu tích hợp AI của Phụ lục I/III (dùng ứng dụng có yếu tố AI như bản đồ số, định vị GPS để xác định vị trí và hướng) và khung 3439 NLc, NLb (quyền riêng tư dữ liệu vị trí). Nhấn mạnh vai trò kiểm tra của con người: công cụ đưa ra con số, học sinh phải biết đó là quãng đường hay độ dịch chuyển."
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
            { cau: { vi: "Đại lượng nào là đại lượng vectơ?", en: "Which quantity is a vector?" },
              chon: ["quãng đường / distance travelled", "độ dịch chuyển / displacement", "thời gian / time", "khối lượng / mass"], dung: 1,
              dap: { vi: "Độ dịch chuyển có độ lớn và hướng.", en: "Displacement has a size and a direction." } },
            { cau: { vi: "Vật đi từ x = −2 m đến x = 6 m rồi quay lại x = 3 m. Tính quãng đường và độ dịch chuyển.", en: "An object moves from x = −2 m to x = 6 m, then back to x = 3 m. Find the distance and the displacement." },
              dap: { vi: "s = 8 + 3 = 11 m; d = 3 − (−2) = 5 m (chiều dương).", en: "s = 8 + 3 = 11 m; d = 3 − (−2) = 5 m (positive direction)." } },
            { cau: { vi: "Đi 300 m về hướng Đông rồi 400 m về hướng Bắc. Độ lớn độ dịch chuyển là", en: "Walk 300 m east, then 400 m north. The size of the displacement is" },
              chon: ["700 m", "500 m", "100 m", "350 m"], dung: 1,
              dap: { vi: "d = √(300² + 400²) = 500 m.", en: "d = √(300² + 400²) = 500 m." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Ô tô đi 5 km về hướng Nam rồi 12 km về hướng Tây. Tính quãng đường và độ lớn độ dịch chuyển.", en: "A car goes 5 km south, then 12 km west. Find the distance and the size of the displacement." },
              dap: { vi: "s = 5 + 12 = 17 km; d = √(5² + 12²) = 13 km.", en: "s = 5 + 12 = 17 km; d = √(5² + 12²) = 13 km." } },
            { cau: { vi: "Hệ quy chiếu gồm những gì? (Trả lời bằng tiếng Anh được 2 điểm)", en: "What makes a frame of reference?" },
              dap: { vi: "Vật mốc, hệ toạ độ gắn với vật mốc, mốc thời gian và đồng hồ.", en: "A reference object, a coordinate system attached to it, a time origin and a clock." } },
            { cau: { vi: "Khi nào độ lớn độ dịch chuyển bằng quãng đường đi được?", en: "When is the size of the displacement equal to the distance travelled?" },
              chon: ["Khi vật chuyển động thẳng, không đổi chiều / In a straight line without turning back", "Khi vật quay về chỗ cũ / When it comes back to the start", "Luôn luôn / Always"], dung: 0,
              dap: { vi: "Chỉ khi vật chuyển động thẳng và không đổi chiều.", en: "Only when it moves in a straight line without turning back." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: d = x₂ − x₁", en: "Read aloud in English: d = x₂ − x₁" },
              dap: { vi: "“The displacement equals x two minus x one.”", en: "“The displacement equals x two minus x one.”" } }
          ]
        } }
      ],
      giang: [
        ["It's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have twenty seconds to discuss with your team.", "Các em có 20 giây để bàn với đội."], ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]],
      tu: [["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Hộp 2, 3, 5 lấy từ ví dụ và câu tự kiểm tra của trang bài học bai/vl10-b04-do-dich-chuyen; các hộp khác ôn ý chính của bài. Đã tính lại mọi đáp số (11 m, 5 m; 500 m; 17 km, 13 km). Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”."
    },

    /* ===== 21. Vận dụng (thêm) ===== */
    {
      them: true, phut: 3,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "Vận dụng: Độ dịch chuyển quanh em", en: "Displacement around you" },
      khoi: [
        { ds: [
          { vi: "**Chạy bền quanh sân trường:** chạy nhiều vòng có quãng đường lớn nhưng về đúng vạch xuất phát thì độ dịch chuyển bằng 0.", en: "**Running round the schoolyard:** many laps give a long distance, but if you finish at the start line the displacement is 0." },
          { vi: "**Đi thang máy:** từ tầng 1 lên tầng 5 rồi xuống tầng 3 – quãng đường 6 tầng, độ dịch chuyển 2 tầng hướng lên.", en: "**A lift:** from floor 1 up to floor 5, then down to floor 3 – the distance is 6 floors, the displacement is 2 floors up." },
          { vi: "**Tàu thuyền, máy bay:** dùng toạ độ địa lí và hướng (Đông, Tây, Nam, Bắc) để mô tả độ dịch chuyển.", en: "**Ships and planes:** use geographic coordinates and directions (east, west, south, north) to describe displacement." }
        ] },
        { hoi: {
          cau: { vi: "Đi thang máy từ tầng 2 lên tầng 8 rồi xuống tầng 4 (mỗi tầng cao 3 m). Quãng đường và độ dịch chuyển là", en: "A lift goes from floor 2 up to floor 8, then down to floor 4 (each floor is 3 m high). The distance and the displacement are" },
          chon: [{ vi: "s = 30 m; d = 6 m hướng lên", en: "s = 30 m; d = 6 m up" }, { vi: "s = 6 m; d = 30 m", en: "s = 6 m; d = 30 m" }, { vi: "s = 30 m; d = 30 m", en: "s = 30 m; d = 30 m" }, { vi: "s = 18 m; d = 12 m hướng lên", en: "s = 18 m; d = 12 m up" }],
          dung: 0,
          giai: { vi: "s = (6 + 4) tầng · 3 m = 30 m; d = (4 − 2) tầng · 3 m = 6 m, hướng lên.", en: "s = (6 + 4) floors × 3 m = 30 m; d = (4 − 2) floors × 3 m = 6 m, up." }
        } }
      ],
      giang: [
        ["Think about a lift. It goes up and down, but the displacement only depends on the first and last floors.", "Hãy nghĩ về thang máy. Nó lên rồi xuống, nhưng độ dịch chuyển chỉ phụ thuộc tầng đầu và tầng cuối."],
        ["Where else do you see displacement in daily life?", "Em còn thấy độ dịch chuyển ở đâu trong đời sống?"]
      ],
      hoiGV: [["You walk to the canteen and come back to class. What is your displacement?", "Em đi xuống căng tin rồi quay về lớp. Độ dịch chuyển của em bằng bao nhiêu?", "Zero (bằng 0)."]],
      lenh: [["Give me one more example from your life.", "Cho thầy/cô thêm một ví dụ từ cuộc sống của em."]],
      tu: [["lift", "/lɪft/", "thang máy"], ["floor", "/flɔː(r)/", "tầng"]],
      meo: "Phần thêm, dùng khi còn giờ hoặc giao về nhà. Ví dụ thang máy là ví dụ minh hoạ, đã tính lại: s = 10 tầng · 3 m = 30 m; d = 2 tầng · 3 m = 6 m."
    },

    /* ===== 22. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["displacement", "độ dịch chuyển"],
            ["distance travelled", "quãng đường đi được"],
            ["frame of reference", "hệ quy chiếu"],
            ["reference object", "vật mốc"],
            ["coordinate system", "hệ toạ độ"],
            ["time origin", "mốc thời gian"],
            ["resultant displacement", "độ dịch chuyển tổng hợp"],
            ["initial position", "vị trí đầu"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is the difference between distance travelled and displacement?", "Quãng đường đi được và độ dịch chuyển khác nhau thế nào?", "Distance is the length of the path (scalar); displacement is the change in position with a direction (vector)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm."
    },

    /* ===== 23. Đúng hay sai (thêm) ===== */
    {
      them: true, phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Độ dịch chuyển là đại lượng vectơ.", en: "Displacement is a vector.", dung: true,
              giai: { vi: "Đúng: có độ lớn và hướng.", en: "True: it has a size and a direction." } },
            { vi: "Quãng đường đi được có thể âm.", en: "Distance travelled can be negative.", dung: false,
              giai: { vi: "Sai. Quãng đường luôn ≥ 0.", en: "False. Distance is always ≥ 0." } },
            { vi: "Độ dịch chuyển phụ thuộc vào đường đi của vật.", en: "Displacement depends on the path of the object.", dung: false,
              giai: { vi: "Sai. Chỉ phụ thuộc vị trí đầu và vị trí cuối.", en: "False. It only depends on the initial and final positions." } },
            { vi: "Vật quay về đúng vị trí xuất phát thì độ dịch chuyển bằng 0.", en: "If an object comes back to its starting point, its displacement is zero.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Luôn có s ≥ |d|.", en: "Always s ≥ |d|.", dung: true,
              giai: { vi: "Đúng; bằng nhau khi chuyển động thẳng, không đổi chiều.", en: "True; equal for straight-line motion without turning back." } },
            { vi: "Hai độ dịch chuyển 3 m và 4 m vuông góc cho độ dịch chuyển tổng hợp 7 m.", en: "Two displacements of 3 m and 4 m at right angles give a resultant of 7 m.", dung: false,
              giai: { vi: "Sai. d = √(3² + 4²) = 5 m.", en: "False. d = √(3² + 4²) = 5 m." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."], ["Time's up! Show your answers.", "Hết giờ! Giơ đáp án lên."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"], ["statement", "/ˈsteɪtmənt/", "câu phát biểu"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh để được cộng điểm."
    },

    /* ===== 24. Ghi nhớ và nhiệm vụ về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Hệ quy chiếu = vật mốc + hệ toạ độ + mốc thời gian + đồng hồ.", en: "Frame of reference = reference object + coordinate system + time origin + clock." },
          { vi: "Độ dịch chuyển d⃗: vectơ từ vị trí đầu đến vị trí cuối; trên trục Ox: **d = x₂ − x₁** (dương, âm hoặc 0).", en: "Displacement d⃗: a vector from the initial to the final position; on Ox: **d = x₂ − x₁** (positive, negative or 0)." },
          { vi: "Quãng đường s: độ dài đường đi, luôn ≥ 0; **s ≥ |d|**, bằng nhau khi chuyển động thẳng, không đổi chiều.", en: "Distance s: the length of the path, always ≥ 0; **s ≥ |d|**, equal for straight-line motion without turning back." },
          { vi: "Tổng hợp: **d⃗ = d⃗₁ + d⃗₂** – cùng hướng cộng, ngược hướng trừ, vuông góc dùng √(d₁² + d₂²).", en: "Adding: **d⃗ = d⃗₁ + d⃗₂** – same direction: add; opposite: subtract; at right angles: √(d₁² + d₂²)." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Dùng bản đồ (số hoặc giấy), tính **độ dịch chuyển và quãng đường từ nhà em đến trường**; vẽ sơ đồ chuyển động. Không ghi địa chỉ nhà, chỉ ghi số đo và hướng.", en: "Use a map (digital or paper) to find the **displacement and the distance from your home to school**; draw a motion diagram. Do not write your address – only the measurements and the direction." },
          { vi: "Một người đi 6 km về hướng Đông rồi 8 km về hướng Bắc. Tính quãng đường và độ dịch chuyển. (Đáp số: 14 km; 10 km)", en: "A person walks 6 km east, then 8 km north. Find the distance and the displacement. (Answer: 14 km; 10 km)" },
          { vi: "Đọc trước Bài 5. Tốc độ và vận tốc.", en: "Read Lesson 5. Speed and velocity." }
        ] }
      ],
      giang: [
        ["Let's sum up. Distance travelled is a scalar. Displacement is a vector.", "Cùng tổng kết. Quãng đường đi được là đại lượng vô hướng. Độ dịch chuyển là đại lượng vectơ."],
        ["Tonight, use a map to measure your way to school.", "Tối nay, hãy dùng bản đồ đo đường đến trường của em."],
        ["Thank you, class. See you next time!", "Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [
        ["What does displacement tell us?", "Độ dịch chuyển cho biết gì?", "How far and in which direction the position changes (độ dài và hướng thay đổi vị trí)."],
        ["When is s equal to d?", "Khi nào s bằng d?", "Straight-line motion without turning back (chuyển động thẳng, không đổi chiều)."]
      ],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Nhiệm vụ về nhà lấy đúng theo PowerPoint của thầy (“Tính độ dịch chuyển và quãng đường từ nhà em đến trường bằng bản đồ”), gắn với hoạt động năng lực số slide 18 và lưu ý quyền riêng tư (NLb). Bài 6 km – 8 km đã tính lại: s = 14 km, d = √(6² + 8²) = 10 km (hướng Bắc lệch Đông, tan α = 6/8 so với hướng Bắc). Trang bai/vl10-b04-do-dich-chuyen có câu tự kiểm tra để giao thêm."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 5. Tốc độ và vận tốc.", en: "See you in Lesson 5. Speed and velocity." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
