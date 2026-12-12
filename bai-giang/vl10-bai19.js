/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 19. Lực cản và lực nâng
   Nguồn:
   - Danh sách PowerPoint (ppt.json) không có tệp cho bài này; thư mục "LÝ 10" trên Drive cũng không có
     (chỉ có "Bai 19.1 ÔN TẬP HK1 KNTT.pptx" – bài ôn tập, không phải bài này).
     Tìm trên Drive của thầy thấy "Bai 19 - Lực cản và lực nâng.pptx" (thư mục khác, cùng bộ với "Bai 18 - Luc ma sat.pptx")
     – đã đọc phần chữ và dùng làm tham khảo: lực cản (tên lửa, xe đạp, nhảy dù, tàu thuỷ; vật thuôn cản nhỏ),
     Câu 1 (ô tô nào cản nhỏ hơn), lực nâng (khinh khí cầu, máy bay, tàu thuyền), Câu 2 (chuồn chuồn), Câu 3 (khí cầu
     lơ lửng), Câu 4 (máy bay 500 tấn bay ngang đều), Câu 5 (khác biệt lực cản – lực nâng).
     Phần còn lại soạn theo SGK Vật lí 10 KNTT và Phụ lục I.
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 17; năng lực số 5.3.NC1a, 2.4.NC1a, 1.1.NC1b; mục tiêu tích hợp AI
     (AI thiết kế tối ưu khí động học, tiết kiệm năng lượng); khung 3439 NLd, NLa.
   - Trang bài học bai/vl10-b19-luc-can-luc-nang.json (tên tiếng Anh, thuật ngữ, ví dụ khối sắt, nhảy dù F_c = kv²).
   Hình: dùng lại ../bai/hinh/vl10-b19-toc-do-gioi-han.svg, ../bai/hinh/vl10-b19-noi-chim.svg;
   hình mới tự vẽ trong thư mục vl10-bai19/ (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Tỉ lệ lực cản tấm phẳng : hình cầu : giọt nước ≈ 100% : 40% : 4% (hình hinh-dang-luc-can.svg) lấy theo hệ số cản
     thường gặp (≈ 1,2 : 0,47 : 0,04), là số gần đúng để minh hoạ.
   - Thí nghiệm rơi tờ giấy và bảng số liệu để trống cho học sinh điền; không có số liệu mẫu.
   - Bài nhảy dù dùng giả thiết F_c = kv² (theo trang bài học), vượt mức SGK một chút – có thể giao cho học sinh khá.
   - Hoạt động CFD có AI (NLd): trường không có phần mềm thì dùng bảng kết quả mô phỏng giả định ở slide 18 (minh hoạ).
   - Tàu ngầm: lặn/nổi nhờ thay đổi trọng lượng (két dằn) so với lực đẩy Ác-si-mét; khi đang chạy, bánh lái độ sâu tạo lực
     nâng động lực học – nội dung này giải thích thêm để phân biệt hai loại lực theo yêu cầu Phụ lục I. */
window.BAI_GIANG = {
  ma: "vl10-bai19",
  tomTat: "../#/bai/bai-19-luc-can-va-luc-nang",
  tieuDe: { vi: "Bài 19. Lực cản và lực nâng", en: "Lesson 19. Drag and lift" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Động lực học", en: "Chapter 3. Dynamics" },
      tieu: { vi: "Bài 19. Lực cản và lực nâng", en: "Lesson 19. Drag and lift" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 17 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 17 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start Lesson 19: drag and lift.", "Hôm nay chúng ta học Bài 19: Lực cản và lực nâng."],
        ["How can a plane of five hundred tonnes stay in the air? Let's find out.", "Vì sao chiếc máy bay 500 tấn có thể bay trên không? Cùng tìm hiểu."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 19, please.", "Các em mở sách đến Bài 19."],
        ["Take out two sheets of paper for an experiment.", "Các em lấy ra hai tờ giấy để làm thí nghiệm."]
      ],
      tu: [["drag", "/dræɡ/", "lực cản (của chất lưu)"], ["lift", "/lɪft/", "lực nâng"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 17). Tiết 1: khởi động (tờ giấy), I. Lực cản của chất lưu – hình dạng, tốc độ, tốc độ giới hạn; thí nghiệm rơi các vật hình dạng khác nhau; mô phỏng dòng chảy; bài tập nhảy dù (slide 1–11). Tiết 2: II. Lực nâng – cánh máy bay, lực đẩy Ác-si-mét, phân biệt hai loại lực; bài tập; dự án STEM trực tuyến; AI trong thiết kế khí động học; trò chơi; củng cố (slide 12–22). Không có PowerPoint trong thư mục LÝ 10 – tham khảo bộ “Bai 19 - Lực cản và lực nâng.pptx” trên Drive của thầy và SGK."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Nêu được khái niệm lực cản khi vật chuyển động trong chất lưu (nước hoặc không khí).", en: "State what drag is when an object moves through a fluid (water or air)." },
          { vi: "Thảo luận được: độ lớn lực cản phụ thuộc hình dạng vật và tốc độ chuyển động.", en: "Discuss how drag depends on the shape of the object and its speed." },
          { vi: "Nêu được khái niệm lực nâng của chất lưu tác dụng lên vật chuyển động.", en: "State what lift is: a force from a fluid on a moving object." },
          { vi: "Phân biệt được lực đẩy Ác-si-mét (do chênh lệch áp suất tĩnh) và lực nâng do chất lưu tác dụng lên vật đang chuyển động.", en: "Tell the difference between the Archimedes upthrust (from a static pressure difference) and the lift on a moving object." }
        ], so: true },
        { p: { vi: "**Năng lực**: lấy ví dụ (chim bay, máy bay, tàu ngầm) và vẽ vectơ lực cản, lực nâng; giải thích vì sao dạng khí động học (giọt nước) giảm lực cản; làm thí nghiệm rơi các vật hình dạng khác nhau; giải thích vì sao máy bay bay được; giải bài tập đơn giản.", en: "**Skills**: give examples (birds, planes, submarines) and draw drag and lift vectors; explain why an aerodynamic (teardrop) shape reduces drag; do an experiment with falling objects of different shapes; explain how a plane flies; solve simple problems." } },
        { p: { vi: "**Phẩm chất**: hứng thú với hàng không, hàng hải; tỉ mỉ khi quan sát, vẽ sơ đồ lực; ý thức bảo vệ môi trường – giảm lực cản giúp tiết kiệm nhiên liệu, giảm phát thải khí nhà kính.", en: "**Attitudes**: enjoy topics about planes and ships; be careful when observing and drawing force diagrams; care for the environment – less drag saves fuel and cuts greenhouse gas emissions." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["We will learn two forces from fluids: drag and lift.", "Chúng ta học hai lực do chất lưu tác dụng: lực cản và lực nâng."]
      ],
      hoiGV: [["What is a fluid? Give two examples.", "Chất lưu là gì? Cho hai ví dụ.", "A liquid or a gas – water, air (chất lỏng hoặc chất khí)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["fluid", "/ˈfluːɪd/", "chất lưu"], ["aerodynamic", "/ˌeərəʊdaɪˈnæmɪk/", "khí động học"], ["upthrust", "/ˈʌpθrʌst/", "lực đẩy Ác-si-mét"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý."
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
            [{ vi: "5.3.NC1a", en: "5.3.NC1a" }, { vi: "Dùng phần mềm mô phỏng dòng chảy để tự rút ra vì sao hình giọt nước giảm lực cản không khí.", en: "Use flow-simulation software to find out for yourself why a teardrop shape reduces air drag." }],
            [{ vi: "2.4.NC1a", en: "2.4.NC1a" }, { vi: "Hợp tác trực tuyến thiết kế dự án STEM nhỏ: mô hình máy bay hoặc tàu ngầm (lực nâng, lực đẩy Ác-si-mét).", en: "Work together online on a small STEM project: a model plane or submarine (lift, upthrust)." }],
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm, lọc tư liệu đa phương tiện về lực nâng khi máy bay cất cánh hoặc lực cản lên vận động viên đua xe.", en: "Search for and filter media about lift at take-off or drag on racing cyclists." }],
            [{ vi: "AI", en: "AI" }, { vi: "Vai trò của AI trong thiết kế tối ưu khí động học, tiết kiệm năng lượng, phát triển bền vững.", en: "How AI helps optimise aerodynamic design, save energy and support sustainable development." }],
            [{ vi: "NLd · NLa", en: "NLd · NLa" }, { vi: "Kiểm thử, điều chỉnh tham số hình dạng trong phần mềm mô phỏng (CFD) có AI để giảm cản, tăng nâng; phân tích vai trò AI trong thiết kế phương tiện xanh (máy bay, ô tô điện).", en: "Test and adjust shape settings in AI-assisted simulation (CFD) software to reduce drag and increase lift; analyse how AI helps design green vehicles (planes, electric cars)." }]
          ]
        } }
      ],
      giang: [
        ["Today we use simulations, online teamwork and AI.", "Hôm nay ta dùng mô phỏng, làm việc nhóm trực tuyến và AI."],
        ["Engineers use the same tools to design cars and planes.", "Kĩ sư cũng dùng những công cụ này để thiết kế ô tô và máy bay."]
      ],
      hoiGV: [["Why do electric cars have smooth, rounded shapes?", "Vì sao ô tô điện thường có dáng tròn trịa, trơn láng?", "To reduce air drag and travel further on one charge (giảm lực cản, đi xa hơn)."]],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["CFD", "/ˌsiː ef ˈdiː/", "mô phỏng động lực học chất lưu bằng máy tính"], ["sustainable", "/səˈsteɪnəbl/", "bền vững"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (5.3.NC1a, 2.4.NC1a, 1.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLd, NLa). Thực hiện ở slide 9 (mô phỏng dòng chảy), slide 17 (dự án STEM, tìm tư liệu) và slide 18 (AI). CFD = Computational Fluid Dynamics."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Tờ giấy nào chạm đất trước?", en: "Which sheet of paper lands first?" },
      khoi: [
        { p: { vi: "Lấy hai tờ giấy giống hệt nhau (cùng khối lượng). Vo tròn một tờ, để phẳng tờ kia. Thả cùng lúc từ cùng một độ cao.", en: "Take two identical sheets of paper (same mass). Crumple one into a ball and keep the other flat. Drop them at the same time from the same height." } },
        { hoi: {
          cau: { vi: "Kết quả nào xảy ra?", en: "What happens?" },
          chon: [{ vi: "Tờ vo tròn chạm đất trước", en: "The crumpled ball lands first" }, { vi: "Tờ phẳng chạm đất trước", en: "The flat sheet lands first" }, { vi: "Hai tờ chạm đất cùng lúc", en: "They land at the same time" }],
          dung: 0,
          giai: { vi: "Cùng trọng lượng nhưng tờ phẳng có mặt cản rộng nên chịu lực cản của không khí lớn hơn, rơi chậm hơn.", en: "Same weight, but the flat sheet has a wide frontal area, so the air resistance is bigger and it falls more slowly." }
        } },
        { p: { vi: "Vậy không khí đã tác dụng lực gì lên tờ giấy? Lực đó phụ thuộc vào gì?", en: "So what force does the air put on the paper? What does it depend on?" } }
      ],
      giang: [
        ["Both sheets have the same mass and the same weight.", "Hai tờ giấy có cùng khối lượng và cùng trọng lượng."],
        ["But the flat one falls slowly. The air pushes back on it.", "Nhưng tờ phẳng rơi chậm. Không khí cản lại nó."]
      ],
      hoiGV: [["If there were no air, which would land first?", "Nếu không có không khí, tờ nào chạm đất trước?", "They would land together – free fall (cùng lúc, rơi tự do)."]],
      lenh: [["Stand up and drop them on my signal: three, two, one, go!", "Đứng lên, thả theo hiệu lệnh: ba, hai, một, thả!"]],
      tu: [["crumple", "/ˈkrʌmpl/", "vo tròn, vò nhàu"], ["sheet of paper", "/ʃiːt əv ˈpeɪpə(r)/", "tờ giấy"], ["air resistance", "/eə rɪˈzɪstəns/", "lực cản của không khí"]],
      meo: "Liên hệ Bài 10 (rơi tự do): trong chân không mọi vật rơi như nhau; trong không khí, hình dạng quyết định. Câu hỏi cuối dẫn vào mục I."
    },

    /* ===== 5. I.1 Lực cản ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Lực cản của chất lưu", en: "Period 1 · I. Drag in a fluid" },
      tieu: { vi: "I. Lực cản của chất lưu", en: "I. Drag in a fluid" },
      khoi: [
        { ghiNho: [
          { vi: "Chất lỏng và chất khí gọi chung là **chất lưu**.", en: "Liquids and gases are called **fluids**." },
          { vi: "Vật chuyển động trong chất lưu chịu **lực cản** F⃗_c của chất lưu: có tác dụng tương tự lực ma sát, làm chuyển động của vật chậm lại.", en: "An object moving through a fluid feels a **drag force** F⃗_c. It acts like friction and slows the object down." },
          { vi: "F⃗_c ngược chiều chuyển động của vật so với chất lưu.", en: "F⃗_c is opposite to the motion of the object relative to the fluid." }
        ] },
        { ds: [
          { vi: "Tên lửa, máy bay bay trong không khí; người đi xe đạp; người nhảy dù; tàu thuỷ chạy trên nước; người bơi.", en: "Rockets and planes flying through air; a cyclist; a skydiver; a ship in water; a swimmer." },
          { vi: "Cùng tốc độ, lực cản của nước lớn hơn nhiều lực cản của không khí (đi bộ dưới nước rất khó).", en: "At the same speed, water drag is much bigger than air drag (walking in water is hard)." }
        ] },
        { hoi: {
          cau: { vi: "Một người đạp xe về phía bắc, trời lặng gió. Lực cản của không khí lên người có hướng", en: "A cyclist rides north on a calm day. The air drag on the cyclist points" },
          chon: [{ vi: "về phía nam", en: "south" }, { vi: "về phía bắc", en: "north" }, { vi: "thẳng đứng lên trên", en: "straight up" }],
          dung: 0,
          giai: { vi: "Lực cản ngược chiều chuyển động so với không khí.", en: "Drag is opposite to the motion relative to the air." }
        } }
      ],
      giang: [
        ["Water and air are both fluids. They can flow.", "Nước và không khí đều là chất lưu. Chúng có thể chảy."],
        ["When you move through a fluid, it pushes against you. That is drag.", "Khi em chuyển động trong chất lưu, nó cản lại em. Đó là lực cản."]
      ],
      hoiGV: [
        ["Why is it hard to run in a swimming pool?", "Vì sao chạy trong bể bơi rất khó?", "Water drag is much bigger than air drag (lực cản của nước lớn)."],
        ["Is drag always harmful?", "Lực cản lúc nào cũng có hại sao?", "No – a parachute uses drag to land safely (dù dùng lực cản để tiếp đất an toàn)."]
      ],
      lenh: [["Draw a car moving to the right and show the drag force.", "Vẽ ô tô chạy sang phải và biểu diễn lực cản."]],
      tu: [["drag", "/dræɡ/", "lực cản"], ["fluid", "/ˈfluːɪd/", "chất lưu"], ["rocket", "/ˈrɒkɪt/", "tên lửa"], ["skydiver", "/ˈskaɪdaɪvə(r)/", "người nhảy dù"]],
      meo: "Theo PowerPoint tham khảo, mục “01 Lực cản của chất lưu” (tác dụng tương tự ma sát; ví dụ tên lửa, xe đạp, nhảy dù, tàu thuỷ) và SGK. Yêu cầu học sinh biểu diễn vectơ lực cản (yêu cầu năng lực Phụ lục I)."
    },

    /* ===== 6. I.2 Hình dạng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Lực cản của chất lưu", en: "Period 1 · I. Drag in a fluid" },
      tieu: { vi: "Lực cản phụ thuộc hình dạng của vật", en: "Drag depends on the shape" },
      khoi: [
        { hinh: "vl10-bai19/hinh-dang-luc-can.svg", w: 800, h: 400, alt: "So sánh lực cản của tấm phẳng, hình cầu và giọt nước cùng diện tích mặt cản: khoảng 100%, 40%, 4%",
          chu: { vi: "Cùng diện tích mặt cản, cùng tốc độ: vật càng thuôn, lực cản càng nhỏ.", en: "Same frontal area, same speed: the more streamlined, the smaller the drag." } },
        { hoi: {
          cau: { vi: "Hai ô tô cùng khối lượng, cùng tốc độ: ô tô A có dáng thuôn, mũi xe vát; ô tô B có dáng hộp vuông. Ô tô nào chịu lực cản của không khí nhỏ hơn?", en: "Two cars have the same mass and speed: car A is streamlined with a sloping front; car B is box-shaped. Which car has less air drag?" },
          chon: [{ vi: "Ô tô A", en: "Car A" }, { vi: "Ô tô B", en: "Car B" }, { vi: "Bằng nhau", en: "The same" }],
          dung: 0,
          giai: { vi: "Hình dạng càng thuôn thì lực cản càng nhỏ.", en: "The more streamlined the shape, the smaller the drag." }
        } }
      ],
      giang: [
        ["A flat plate stops the air. A teardrop lets the air flow round it smoothly.", "Tấm phẳng chặn dòng khí. Giọt nước để dòng khí chảy êm quanh nó."],
        ["That is why fast vehicles have streamlined shapes.", "Vì vậy các phương tiện chạy nhanh có dáng thuôn."]
      ],
      hoiGV: [["Name three animals with streamlined bodies.", "Kể ba loài vật có thân hình thuôn.", "Fish, dolphins, birds, penguins (cá, cá heo, chim, chim cánh cụt)."]],
      lenh: [["Look at the bars. Compare the sphere with the teardrop.", "Nhìn các cột. So sánh hình cầu với giọt nước."]],
      tu: [["streamlined", "/ˈstriːmlaɪnd/", "có dạng thuôn"], ["teardrop", "/ˈtɪədrɒp/", "giọt nước"], ["frontal area", "/ˈfrʌntl ˈeəriə/", "diện tích mặt cản"]],
      meo: "Câu hỏi theo PowerPoint tham khảo, “Câu 1: ô tô nào chịu lực cản nhỏ hơn” (hình hai ô tô của PowerPoint không đọc được → mô tả bằng lời; đáp án ô tô A, dáng thuôn). Hình tự vẽ; tỉ lệ 100% : 40% : 4% là số gần đúng (hệ số cản ≈ 1,2 : 0,47 : 0,04)."
    },

    /* ===== 7. I.3 Tốc độ ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Lực cản của chất lưu", en: "Period 1 · I. Drag in a fluid" },
      tieu: { vi: "Lực cản phụ thuộc tốc độ · Tốc độ giới hạn", en: "Drag depends on speed · Terminal velocity" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b19-toc-do-gioi-han.svg", w: 520, h: 400, alt: "Đồ thị tốc độ của người nhảy dù tăng chậm dần tới tốc độ giới hạn 50 m/s",
              chu: { vi: "Người nhảy dù chưa bung dù: v tăng chậm dần tới v_gh ≈ 50 m/s.", en: "A skydiver before the parachute opens: v rises more and more slowly to a terminal velocity of about 50 m/s." } } ],
          [ { ds: [
            { vi: "Vật chuyển động càng nhanh, lực cản càng lớn (ở tốc độ lớn, tốc độ gấp đôi thì lực cản của không khí tăng khoảng 4 lần).", en: "The faster an object moves, the bigger the drag (at high speed, doubling the speed makes air drag about 4 times bigger)." },
            { vi: "Vật rơi: lúc đầu F_c nhỏ, vật rơi nhanh dần; v tăng → F_c tăng → a = (P − F_c)/m giảm.", en: "A falling object: at first F_c is small and it speeds up; as v grows, F_c grows, so a = (P − F_c)/m gets smaller." },
            { vi: "Khi **F_c = P**: hợp lực bằng 0, vật rơi đều với **tốc độ giới hạn** v_gh.", en: "When **F_c = P**: the net force is zero and the object falls at a constant **terminal velocity**." },
            { vi: "Bung dù: mặt cản rất rộng → F_c lớn → người giảm tốc tới v_gh mới khoảng 5 m/s, tiếp đất an toàn.", en: "The parachute opens: a huge frontal area → large drag → the skydiver slows to a new terminal velocity of about 5 m/s and lands safely." }
          ] } ]
        ] }
      ],
      giang: [
        ["The faster you go, the bigger the drag.", "Em đi càng nhanh, lực cản càng lớn."],
        ["When drag equals weight, the skydiver stops speeding up.", "Khi lực cản bằng trọng lượng, người nhảy dù không tăng tốc nữa."],
        ["This constant speed is called the terminal velocity.", "Tốc độ không đổi này gọi là tốc độ giới hạn."]
      ],
      hoiGV: [
        ["Put your hand out of a moving bus window. When do you feel a bigger push?", "Đưa tay ra cửa xe buýt đang chạy (khi an toàn). Lúc nào em thấy lực đẩy lớn hơn?", "When the bus goes faster (khi xe chạy nhanh hơn)."],
        ["Why do raindrops not hurt us, even after falling a thousand metres?", "Vì sao hạt mưa rơi từ độ cao hàng nghìn mét mà không làm ta đau?", "Air drag limits their speed to a few metres per second (tốc độ giới hạn nhỏ)."]
      ],
      lenh: [["Describe the graph in three steps.", "Mô tả đồ thị theo ba giai đoạn."]],
      tu: [["terminal velocity", "/ˈtɜːmɪnl vəˈlɒsəti/", "tốc độ giới hạn"], ["parachute", "/ˈpærəʃuːt/", "dù"], ["constant", "/ˈkɒnstənt/", "không đổi"]],
      meo: "Theo PowerPoint tham khảo (lực cản phụ thuộc tốc độ; ví dụ nhảy dù) và trang bài học (đồ thị tốc độ giới hạn, dùng lại). Câu “tốc độ gấp đôi, lực cản khoảng gấp 4” đúng gần đúng cho vật chuyển động nhanh trong không khí (F_c ≈ kv²), nêu như “em có biết”. Không yêu cầu học sinh tính bằng công thức này nếu SGK không có."
    },

    /* ===== 8. Thí nghiệm ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Lực cản của chất lưu", en: "Period 1 · I. Drag in a fluid" },
      tieu: { vi: "Thí nghiệm nhóm: Rơi các vật có hình dạng khác nhau", en: "Group experiment: Objects of different shapes falling" },
      khoi: [
        { cot: [
          [ { ds: [
            { vi: "Dụng cụ: 4 tờ giấy A4 giống nhau, thước mét, đồng hồ bấm giây (trên điện thoại).", en: "Equipment: 4 identical A4 sheets, a metre rule, a stopwatch (on a phone)." },
            { vi: "Tạo 4 hình dạng: (1) tờ phẳng; (2) gấp làm 4; (3) vo tròn; (4) gấp thành hình nón.", en: "Make 4 shapes: (1) a flat sheet; (2) folded into 4; (3) a crumpled ball; (4) a cone." },
            { vi: "Thả từng vật từ độ cao 2 m (đứng trên sàn, giơ tay cao); đo thời gian rơi 3 lần, lấy trung bình.", en: "Drop each one from 2 m (stand on the floor and raise your arm); time the fall 3 times and find the mean." },
            { vi: "Có thể quay video chuyển động chậm bằng điện thoại để đọc thời gian chính xác hơn.", en: "You can film in slow motion with a phone to read the time more accurately." }
          ], so: true } ],
          [ { bang: {
            dau: [{ vi: "Hình dạng", en: "Shape" }, { vi: "t₁ (s)", en: "t₁ (s)" }, { vi: "t₂ (s)", en: "t₂ (s)" }, { vi: "t₃ (s)", en: "t₃ (s)" }, { vi: "t_TB (s)", en: "mean t (s)" }],
            hang: [
              [{ vi: "(1) Phẳng", en: "(1) Flat" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }],
              [{ vi: "(2) Gấp làm 4", en: "(2) Folded" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }],
              [{ vi: "(3) Vo tròn", en: "(3) Ball" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }],
              [{ vi: "(4) Hình nón", en: "(4) Cone" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }]
            ]
          } },
            { p: { vi: "**Thảo luận:** Cùng khối lượng, vì sao thời gian rơi khác nhau? Sắp xếp các vật theo lực cản tăng dần. Hình dạng nào “khí động học” nhất?", en: "**Discuss:** Same mass – why are the times different? Put the shapes in order of increasing drag. Which shape is the most aerodynamic?" } } ]
        ] }
      ],
      giang: [
        ["All four objects have the same mass. Only the shape is different.", "Bốn vật có cùng khối lượng. Chỉ khác hình dạng."],
        ["Measure carefully and write down every result honestly.", "Đo cẩn thận và ghi trung thực mọi kết quả."]
      ],
      hoiGV: [
        ["Why do we keep the mass the same?", "Vì sao phải giữ khối lượng như nhau?", "To change only one factor – the shape (chỉ thay đổi một yếu tố)."],
        ["Which one falls slowest? Why?", "Vật nào rơi chậm nhất? Vì sao?", "Usually the flat sheet – the biggest frontal area, the biggest drag (tờ phẳng)."]
      ],
      lenh: [["Work in groups of four. One drops, one times, two record.", "Làm theo nhóm bốn. Một bạn thả, một bạn bấm giờ, hai bạn ghi."]],
      tu: [["stopwatch", "/ˈstɒpwɒtʃ/", "đồng hồ bấm giây"], ["cone", "/kəʊn/", "hình nón"], ["slow motion", "/sləʊ ˈməʊʃn/", "quay chậm"]],
      meo: "Theo yêu cầu năng lực Phụ lục I: “thực hiện thí nghiệm hoặc thảo luận nhóm để khảo sát sự rơi của các vật có hình dạng khác nhau trong không khí”. Bảng để trống để học sinh điền số đo thật. Tờ phẳng có thể rơi chao đảo – đó cũng là một quan sát đáng thảo luận. Phương án khác: nặn đất nặn cùng khối lượng thành hình cầu, hình dẹt, giọt nước, thả trong ống nước cao. An toàn: không đứng lên bàn ghế."
    },

    /* ===== 9. Mô phỏng dòng chảy ===== */
    {
      phut: 5,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Mô phỏng dòng chảy: vì sao giọt nước cản ít?", en: "Flow simulation: why does a teardrop have little drag?" },
      khoi: [
        { hinh: "vl10-bai19/dong-chay.svg", w: 800, h: 380, alt: "Đường dòng quanh tấm phẳng tạo vùng xoáy rộng phía sau; quanh giọt nước dòng chảy êm và khép lại phía sau",
          chu: { vi: "Phía sau tấm phẳng là vùng xoáy rộng; phía sau giọt nước dòng khí khép lại êm.", en: "Behind the flat plate there is a wide wake of eddies; behind the teardrop the air closes smoothly." } },
        { ds: [
          { vi: "Mở phần mềm/ứng dụng mô phỏng ống khí động do giáo viên chuẩn bị; đặt lần lượt tấm phẳng, hình cầu, giọt nước vào dòng khí. **[5.3.NC1a]**", en: "Open the wind-tunnel simulation prepared by your teacher; put a flat plate, a sphere and a teardrop into the air flow one by one. **[5.3.NC1a]**" },
          { vi: "Quan sát đường dòng, vùng xoáy; ghi lại lực cản mà phần mềm hiển thị; tự rút ra kết luận và chụp màn hình làm minh chứng.", en: "Watch the streamlines and the eddies; note the drag shown by the software; draw your own conclusion and save a screenshot as evidence." },
          { vi: "Kết luận: vùng xoáy phía sau vật càng rộng → lực cản càng lớn; dạng giọt nước giữ dòng chảy êm nên lực cản nhỏ.", en: "Conclusion: the wider the wake behind an object, the bigger the drag; a teardrop keeps the flow smooth, so the drag is small." }
        ] }
      ],
      giang: [
        ["Look at the lines. They show how the air flows.", "Nhìn các đường. Chúng cho biết không khí chảy như thế nào."],
        ["Behind the plate, the air swirls. Those eddies waste energy and cause drag.", "Phía sau tấm phẳng, không khí xoáy. Các xoáy đó làm hao năng lượng và gây lực cản."]
      ],
      hoiGV: [["Why is the back of a teardrop long and pointed?", "Vì sao phần đuôi giọt nước dài và nhọn?", "So the air can close smoothly behind it without eddies (để dòng khí khép lại êm, không xoáy)."]],
      lenh: [["Change the shape and watch what happens to the eddies.", "Thay đổi hình dạng và quan sát các xoáy thay đổi thế nào."]],
      tu: [["streamline", "/ˈstriːmlaɪn/", "đường dòng"], ["eddy", "/ˈedi/", "xoáy"], ["wake", "/weɪk/", "vùng xoáy phía sau vật"], ["wind tunnel", "/ˈwɪnd tʌnl/", "ống khí động"]],
      meo: "Hoạt động năng lực số 5.3.NC1a (Phụ lục I/III). Hình là sơ đồ minh hoạ, không phải kết quả mô phỏng thật. Thầy/cô chọn phần mềm/ứng dụng mô phỏng dòng chảy phù hợp, kiểm tra trước trên máy của lớp. Không có máy tính: thổi máy sấy tóc (gió nhẹ) vào vật, đặt dải giấy mỏng hoặc sợi len phía sau để thấy vùng xoáy."
    },

    /* ===== 10. Vận dụng ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · Vận dụng", en: "Period 1 · Applying it" },
      tieu: { vi: "Giảm lực cản – tăng lực cản trong đời sống", en: "Reducing and increasing drag in real life" },
      khoi: [
        { bang: {
          dau: [{ vi: "Muốn giảm lực cản", en: "To reduce drag" }, { vi: "Muốn tăng lực cản", en: "To increase drag" }],
          hang: [
            [{ vi: "Ô tô, tàu cao tốc, máy bay có dáng thuôn", en: "Streamlined cars, fast trains, planes" }, { vi: "Dù rộng cho người nhảy dù", en: "A wide parachute for a skydiver" }],
            [{ vi: "Vận động viên đua xe đạp cúi rạp người, đội mũ hình giọt nước", en: "Racing cyclists crouch low and wear teardrop helmets" }, { vi: "Dù hãm phanh phía sau máy bay, xe đua khi hạ cánh, về đích", en: "Brake parachutes behind landing planes and drag cars" }],
            [{ vi: "Thân cá, chim có dạng thuôn", en: "Fish and birds have streamlined bodies" }, { vi: "Chim xoè rộng cánh, đuôi khi sắp đậu", en: "Birds spread their wings and tail to land" }]
          ]
        } },
        { p: { vi: "**Bảo vệ môi trường:** giảm lực cản → động cơ cần ít lực đẩy hơn → tiết kiệm nhiên liệu, giảm khí thải CO₂.", en: "**Caring for the environment:** less drag → the engine needs less thrust → less fuel and less CO₂." } },
        { hoi: {
          cau: { vi: "Vì sao trên đường cao tốc, xe chạy càng nhanh càng tốn nhiên liệu cho mỗi kilômét?", en: "On a motorway, why does a car use more fuel per kilometre when it goes faster?" },
          chon: [{ vi: "Lực cản của không khí tăng nhanh theo tốc độ", en: "Air drag increases quickly with speed" }, { vi: "Trọng lượng xe tăng", en: "The car's weight increases" }, { vi: "Ma sát nghỉ tăng", en: "Static friction increases" }],
          dung: 0,
          giai: { vi: "Tốc độ lớn → lực cản lớn → động cơ phải tạo lực đẩy lớn hơn.", en: "Higher speed → bigger drag → the engine must push harder." }
        } }
      ],
      giang: [
        ["Engineers reduce drag to save fuel and protect the environment.", "Kĩ sư giảm lực cản để tiết kiệm nhiên liệu và bảo vệ môi trường."],
        ["Sometimes we want more drag, like a parachute.", "Đôi khi ta cần lực cản lớn, như chiếc dù."]
      ],
      hoiGV: [["How can you, as a cyclist, reduce drag?", "Là người đi xe đạp, em giảm lực cản bằng cách nào?", "Crouch low, wear tight clothes, ride behind others (cúi người, mặc đồ gọn, đi sau người khác)."]],
      lenh: [["Add one more example to each column.", "Thêm một ví dụ vào mỗi cột."]],
      tu: [["crouch", "/kraʊtʃ/", "cúi rạp người"], ["helmet", "/ˈhelmɪt/", "mũ bảo hiểm"], ["emission", "/iˈmɪʃn/", "khí thải, sự phát thải"]],
      meo: "Theo yêu cầu Phụ lục I: “phân tích vai trò của hình dạng vật thể đối với lực cản không khí” và phẩm chất “ý thức bảo vệ môi trường”. Câu hỏi đường cao tốc: chỉ nói định tính."
    },

    /* ===== 11. Bài tập nhảy dù ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · Bài tập", en: "Period 1 · Problem" },
      tieu: { vi: "Bài tập: Tốc độ giới hạn của người nhảy dù", en: "Problem: A skydiver's terminal velocity" },
      khoi: [
        { p: { vi: "Người nhảy dù cùng dụng cụ có khối lượng 80 kg. Giả sử lực cản của không khí F_c = kv²; chưa bung dù k = 0,32 kg/m; đã bung dù k = 32 kg/m; g = 10 m/s². Tính tốc độ giới hạn trong hai trường hợp.", en: "A skydiver and equipment have a mass of 80 kg. Assume the air drag is F_c = kv²; with the parachute closed k = 0.32 kg/m; open, k = 32 kg/m; g = 10 m/s². Find the terminal velocity in both cases." } },
        { ds: [
          { vi: "P = mg = 80 · 10 = 800 N. Tốc độ giới hạn: F_c = P ⇒ kv² = P ⇒ v_gh = √(P/k).", en: "P = mg = 80 × 10 = 800 N. At terminal velocity: F_c = P, so kv² = P and v = √(P/k)." },
          { vi: "Chưa bung dù: v_gh = √(800/0,32) = √2 500 = **50 m/s** (180 km/h).", en: "Parachute closed: v = √(800/0.32) = √2500 = **50 m/s** (180 km/h)." },
          { vi: "Đã bung dù: v_gh = √(800/32) = √25 = **5 m/s** – an toàn để tiếp đất.", en: "Parachute open: v = √(800/32) = √25 = **5 m/s** – safe for landing." }
        ] },
        { hoi: {
          cau: { vi: "Người nhảy dù đang rơi đều với tốc độ giới hạn. Hợp lực tác dụng lên người bằng", en: "A skydiver is falling at terminal velocity. The net force on the skydiver is" },
          chon: [{ vi: "0", en: "0" }, { vi: "800 N, hướng xuống", en: "800 N, downwards" }, { vi: "800 N, hướng lên", en: "800 N, upwards" }],
          dung: 0,
          giai: { vi: "Rơi đều: a = 0 nên hợp lực bằng 0 (F_c = P).", en: "Constant speed: a = 0, so the net force is zero (F_c = P)." }
        } }
      ],
      giang: [
        ["At terminal velocity, drag equals weight.", "Ở tốc độ giới hạn, lực cản bằng trọng lượng."],
        ["A bigger k means a smaller terminal velocity.", "k càng lớn thì tốc độ giới hạn càng nhỏ."]
      ],
      hoiGV: [["The parachute makes k one hundred times bigger. How many times smaller is the terminal velocity?", "Dù làm k tăng 100 lần. Tốc độ giới hạn giảm bao nhiêu lần?", "10 times, because v = √(P/k) (10 lần)."]],
      lenh: [["Work with your partner. You have three minutes.", "Làm cùng bạn bên cạnh. Các em có ba phút."]],
      tu: [["assume", "/əˈsjuːm/", "giả sử"], ["square root", "/ˌskweə ˈruːt/", "căn bậc hai"]],
      meo: "Bài lấy từ trang bài học bai/vl10-b19 (Ví dụ 3), giả thiết F_c = kv² do đề cho. Đã tính lại: 800/0,32 = 2 500 → 50 m/s; 800/32 = 25 → 5 m/s. Câu trắc nghiệm dành cho cả lớp; phần tính dành cho học sinh khá. Kết thúc tiết 1."
    },

    /* ===== 12. II. Lực nâng ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Lực nâng", en: "Period 2 · II. Lift" },
      tieu: { vi: "II. Lực nâng của chất lưu", en: "II. Lift from a fluid" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai19/canh-may-bay.svg", w: 800, h: 410, alt: "Dòng khí qua cánh máy bay bị đẩy xuống, cánh chịu lực nâng hướng lên; máy bay bay ngang chịu bốn lực: lực nâng, trọng lực, lực đẩy, lực cản",
              chu: { vi: "Cánh đẩy dòng khí xuống, không khí đẩy cánh lên: lực nâng F_n.", en: "The wing pushes the air down; the air pushes the wing up: the lift F_n." } } ],
          [ { ghiNho: [
            { vi: "Khi vật chuyển động trong chất lưu (hoặc chất lưu chảy qua vật), chất lưu có thể tác dụng lên vật một lực có thành phần hướng lên, gọi là **lực nâng** F⃗_n.", en: "When an object moves through a fluid (or a fluid flows past it), the fluid can push on it with a force that has an upward part, called **lift** F⃗_n." },
              { vi: "Lực nâng phụ thuộc hình dạng, góc nghiêng của vật và tăng khi tốc độ tăng.", en: "Lift depends on the shape and tilt of the object, and grows with speed." }
          ] },
            { ds: [
              { vi: "Chim vỗ cánh, lượn: cánh tạo lực nâng.", en: "Birds flap and glide: their wings make lift." },
              { vi: "Chuồn chuồn bay lượn không rơi nhờ lực nâng của không khí lên cánh.", en: "A dragonfly hovers without falling thanks to the lift of the air on its wings." }
            ] } ]
        ] }
      ],
      giang: [
        ["A moving wing pushes the air down. The air pushes the wing up. That is lift.", "Cánh đang chuyển động đẩy không khí xuống. Không khí đẩy cánh lên. Đó là lực nâng."],
        ["This is Newton's third law again.", "Đây lại là định luật III Newton."]
      ],
      hoiGV: [
        ["Why doesn't a dragonfly fall?", "Vì sao con chuồn chuồn không bị rơi?", "The air gives lift to its wings (lực nâng của không khí lên cánh)."],
        ["Put your flat hand out of a car window and tilt it up a little. What do you feel?", "Đưa bàn tay phẳng ra cửa xe (khi an toàn) và nghiêng lên một chút. Em cảm thấy gì?", "The hand is pushed up – lift (tay bị đẩy lên)."]
      ],
      lenh: [["Draw the four forces on a plane in level flight.", "Vẽ bốn lực tác dụng lên máy bay bay ngang."]],
      tu: [["lift", "/lɪft/", "lực nâng"], ["wing", "/wɪŋ/", "cánh"], ["dragonfly", "/ˈdræɡənflaɪ/", "chuồn chuồn"], ["thrust", "/θrʌst/", "lực đẩy (của động cơ)"]],
      meo: "Theo PowerPoint tham khảo, mục “02 Lực nâng của chất lưu” và “Câu 2” (chuồn chuồn bay lượn không rơi do lực nâng của không khí). Giải thích lực nâng bằng định luật III (cánh đẩy khí xuống), tránh giải thích sai kiểu “không khí ở trên và dưới phải gặp nhau cùng lúc”. Hình tự vẽ."
    },

    /* ===== 13. Máy bay bay được ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Lực nâng", en: "Period 2 · II. Lift" },
      tieu: { vi: "Vì sao máy bay bay được dù có lực cản?", en: "How can a plane fly in spite of drag?" },
      khoi: [
        { ds: [
          { vi: "Cánh máy bay: mặt trên cong hơn mặt dưới, hơi chếch lên so với hướng bay → làm dòng khí lệch xuống → lực nâng hướng lên.", en: "A wing is more curved on top and tilted slightly up → it turns the air downwards → an upward lift." },
          { vi: "Động cơ tạo **lực đẩy** để thắng lực cản; tốc độ đủ lớn thì lực nâng đủ lớn.", en: "The engines make **thrust** to beat the drag; at a high enough speed, the lift is big enough." },
          { vi: "Cất cánh: chạy đà trên đường băng đến khi **F_n > P**. Bay ngang đều: **F_n = P**, lực đẩy = lực cản.", en: "Take-off: speed up along the runway until **F_n > P**. Level flight at constant speed: **F_n = P** and thrust = drag." }
        ] },
        { hoi: {
          cau: { vi: "Máy bay khối lượng 500 tấn bay ngang ở độ cao ổn định với tốc độ không đổi; g = 10 m/s². Lực nâng tác dụng lên máy bay bằng", en: "A 500-tonne plane flies level at a steady height and constant speed; g = 10 m/s². The lift on the plane is" },
          chon: [{ vi: "5 · 10⁶ N", en: "5 × 10⁶ N" }, { vi: "5 · 10³ N", en: "5 × 10³ N" }, { vi: "5 · 10⁵ N", en: "5 × 10⁵ N" }, { vi: "0", en: "0" }],
          dung: 0,
          giai: { vi: "Bay ngang đều: F_n = P = mg = 5 · 10⁵ kg · 10 m/s² = 5 · 10⁶ N.", en: "Level flight: F_n = P = mg = 5 × 10⁵ kg × 10 m/s² = 5 × 10⁶ N." }
        } }
      ],
      giang: [
        ["A plane needs speed to make enough lift. That is why it runs along the runway.", "Máy bay cần tốc độ để có đủ lực nâng. Vì vậy nó phải chạy đà trên đường băng."],
        ["In level flight, lift balances weight and thrust balances drag.", "Khi bay ngang đều, lực nâng cân bằng trọng lực, lực đẩy cân bằng lực cản."]
      ],
      hoiGV: [
        ["Change 500 tonnes into kilograms.", "Đổi 500 tấn ra kilôgam.", "500 000 kg = 5 × 10⁵ kg."],
        ["Why do planes take off into the wind?", "Vì sao máy bay thường cất cánh ngược chiều gió?", "The air flows faster over the wings, so there is more lift at a lower ground speed (tốc độ so với không khí lớn hơn)."]
      ],
      lenh: [["Show me the answer on your mini-board.", "Giơ bảng con ghi đáp án."]],
      tu: [["take off", "/teɪk ɒf/", "cất cánh"], ["runway", "/ˈrʌnweɪ/", "đường băng"], ["level flight", "/ˈlevl flaɪt/", "bay ngang"], ["tonne", "/tʌn/", "tấn"]],
      meo: "Theo PowerPoint tham khảo, “Câu 4” (máy bay 500 tấn, bay ngang, g = 10 → F_n = 5 · 10⁶ N; đã tính lại) và yêu cầu Phụ lục I “giải thích nguyên lí giúp máy bay bay lên nhờ lực nâng dù phải chịu lực cản không khí”."
    },

    /* ===== 14. Lực đẩy Ác-si-mét ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Lực nâng", en: "Period 2 · II. Lift" },
      tieu: { vi: "Lực đẩy Ác-si-mét – khinh khí cầu, tàu thuyền, tàu ngầm", en: "Archimedes upthrust – balloons, ships, submarines" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b19-noi-chim.svg", w: 520, h: 420, alt: "Ba bình nước: vật chìm khi P lớn hơn FA, lơ lửng khi P bằng FA, nổi khi đã nổi P bằng FA",
              chu: { vi: "So sánh P và F_A: chìm, lơ lửng, nổi.", en: "Compare P and F_A: sinking, suspended, floating." } } ],
          [ { ghiNho: [
            { vi: "Vật trong chất lỏng (hoặc chất khí) chịu **lực đẩy Ác-si-mét**: thẳng đứng, hướng lên, **F_A = ρgV** (ρ: khối lượng riêng của chất lưu; V: thể tích phần chất lưu bị vật chiếm chỗ).", en: "An object in a liquid (or a gas) feels the **Archimedes upthrust**: vertical, upwards, **F_A = ρgV** (ρ: density of the fluid; V: volume of fluid displaced)." },
            { vi: "Nguyên nhân: áp suất chất lưu tăng theo độ sâu → mặt dưới bị ép mạnh hơn mặt trên.", en: "Cause: fluid pressure grows with depth, so the bottom is pushed harder than the top." }
          ] },
            { ds: [
              { vi: "Khinh khí cầu lơ lửng: lực đẩy Ác-si-mét của không khí cân bằng trọng lực (F_A = P).", en: "A hovering hot-air balloon: the upthrust of the air balances its weight (F_A = P)." },
              { vi: "Tàu thuyền nổi: thân rỗng chiếm chỗ nhiều nước → F_A lớn.", en: "Ships float: the hollow hull displaces a lot of water → large F_A." },
              { vi: "Tàu ngầm: bơm nước vào/ra két dằn để thay đổi trọng lượng → lặn xuống/nổi lên.", en: "Submarines: pump water into or out of ballast tanks to change their weight → dive or surface." }
            ] } ]
        ] }
      ],
      giang: [
        ["You learnt the Archimedes upthrust in grade eight.", "Các em đã học lực đẩy Ác-si-mét ở lớp 8."],
        ["It comes from the pressure difference between the bottom and the top.", "Nó do chênh lệch áp suất giữa mặt dưới và mặt trên."]
      ],
      hoiGV: [
        ["Draw the forces on a hot-air balloon that hovers.", "Vẽ các lực tác dụng lên khí cầu đang lơ lửng.", "Weight down, upthrust up, the same length (P xuống, F_A lên, dài bằng nhau)."],
        ["How does a fish go up and down in water?", "Cá bơi lên, lặn xuống bằng cách nào?", "It changes the volume of its swim bladder (thay đổi thể tích bong bóng)."]
      ],
      lenh: [["Write the formula and the meaning of each letter.", "Viết công thức và ý nghĩa từng đại lượng."]],
      tu: [["upthrust", "/ˈʌpθrʌst/", "lực đẩy Ác-si-mét (buoyant force)"], ["density", "/ˈdensəti/", "khối lượng riêng"], ["hot-air balloon", "/ˌhɒt ˈeə bəluːn/", "khinh khí cầu"], ["submarine", "/ˌsʌbməˈriːn/", "tàu ngầm"], ["ballast tank", "/ˈbæləst tæŋk/", "két dằn"]],
      meo: "Theo PowerPoint tham khảo, mục “02 Lực nâng” (khinh khí cầu lơ lửng, tàu thuyền nổi nhờ lực đẩy Archimedes) và “Câu 3” (biểu diễn lực tác dụng lên khí cầu lơ lửng). Hình dùng lại từ trang bài học (nhãn tiếng Việt). Nhắc lại kiến thức KHTN 8, không đi sâu."
    },

    /* ===== 15. Phân biệt ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · II. Lực nâng", en: "Period 2 · II. Lift" },
      tieu: { vi: "Phân biệt lực đẩy Ác-si-mét và lực nâng động lực học", en: "Upthrust or dynamic lift?" },
      khoi: [
        { hinh: "vl10-bai19/ac-si-met-va-luc-nang.svg", w: 800, h: 410, alt: "Bên trái: vật trong nước chịu áp lực ở mặt dưới lớn hơn mặt trên nên có lực đẩy Ác-si-mét kể cả khi đứng yên. Bên phải: cánh chuyển động trong không khí chịu lực nâng",
          chu: { vi: "Lực đẩy Ác-si-mét có cả khi vật đứng yên; lực nâng chỉ có khi vật chuyển động so với chất lưu.", en: "Upthrust acts even at rest; lift acts only when the object moves relative to the fluid." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Lực đẩy Ác-si-mét", en: "Archimedes upthrust" }, { vi: "Lực nâng (động lực học)", en: "Dynamic lift" }],
          hang: [
            [{ vi: "Nguyên nhân", en: "Cause" }, { vi: "Chênh lệch áp suất tĩnh theo độ sâu", en: "Static pressure difference with depth" }, { vi: "Chất lưu chảy qua vật đang chuyển động", en: "Fluid flowing past a moving object" }],
            [{ vi: "Khi vật đứng yên?", en: "At rest?" }, { vi: "Có", en: "Yes" }, { vi: "Không", en: "No" }],
            [{ vi: "Phụ thuộc", en: "Depends on" }, { vi: "ρ, V phần chìm", en: "ρ and the volume displaced" }, { vi: "Tốc độ, hình dạng, góc nghiêng", en: "Speed, shape, tilt" }],
            [{ vi: "Ví dụ", en: "Examples" }, { vi: "Khinh khí cầu, tàu thuỷ, tàu ngầm lặn/nổi", en: "Balloons, ships, a submarine diving or surfacing" }, { vi: "Máy bay, chim, bánh lái độ sâu của tàu ngầm khi đang chạy", en: "Planes, birds, a submarine's diving planes while moving" }]
          ]
        } }
      ],
      giang: [
        ["Upthrust is there even if nothing moves. Lift needs motion.", "Lực đẩy Ác-si-mét có cả khi không có gì chuyển động. Lực nâng cần chuyển động."],
        ["A submarine uses both: upthrust to dive or surface, and lift from its diving planes when it moves.", "Tàu ngầm dùng cả hai: lực đẩy Ác-si-mét để lặn, nổi và lực nâng từ bánh lái độ sâu khi đang chạy."]
      ],
      hoiGV: [
        ["A plane is parked on the runway. Is there lift on it? Is there upthrust?", "Máy bay đỗ trên đường băng. Có lực nâng không? Có lực đẩy Ác-si-mét không?", "No lift; a very small upthrust from the air (không có lực nâng; lực đẩy Ác-si-mét của không khí rất nhỏ)."],
        ["Why can a hot-air balloon stay up without moving, but a plane cannot?", "Vì sao khí cầu đứng yên vẫn lơ lửng còn máy bay thì không?", "The balloon uses upthrust; the plane needs lift, which needs speed."]
      ],
      lenh: [["Copy the table into your notebook.", "Chép bảng vào vở."]],
      tu: [["static pressure", "/ˈstætɪk ˈpreʃə(r)/", "áp suất tĩnh"], ["dynamic", "/daɪˈnæmɪk/", "động lực học, khi chuyển động"], ["diving plane", "/ˈdaɪvɪŋ pleɪn/", "bánh lái độ sâu (tàu ngầm)"]],
      meo: "Đúng yêu cầu Phụ lục I: “phân biệt lực đẩy Ác-si-mét (do chênh lệch áp suất tĩnh) và lực nâng do chất lưu tác dụng lên vật đang chuyển động”, ví dụ chim bay, máy bay, tàu ngầm. Hình tự vẽ (sơ đồ minh hoạ)."
    },

    /* ===== 16. Bài tập ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Bài tập", en: "Period 2 · Problem" },
      tieu: { vi: "Bài tập: Khối sắt treo vào lực kế nhúng trong nước", en: "Problem: An iron block on a force meter in water" },
      khoi: [
        { p: { vi: "Khối sắt thể tích 200 cm³ treo vào lực kế. ρ_sắt = 7 800 kg/m³; ρ_nước = 1 000 kg/m³; g = 10 m/s². a) Số chỉ lực kế khi khối sắt ở ngoài không khí? b) Lực đẩy Ác-si-mét và số chỉ lực kế khi khối sắt nhúng chìm hoàn toàn trong nước?", en: "An iron block of volume 200 cm³ hangs on a force meter. Density of iron 7800 kg/m³; water 1000 kg/m³; g = 10 m/s². a) What does the meter read in air? b) Find the upthrust and the reading when the block is fully under water." } },
        { ds: [
          { vi: "V = 200 cm³ = 2 · 10⁻⁴ m³.", en: "V = 200 cm³ = 2 × 10⁻⁴ m³." },
          { vi: "a) P = ρ_sắt·g·V = 7 800 · 10 · 2 · 10⁻⁴ = **15,6 N**.", en: "a) P = 7800 × 10 × 2 × 10⁻⁴ = **15.6 N**." },
          { vi: "b) F_A = ρ_nước·g·V = 1 000 · 10 · 2 · 10⁻⁴ = **2 N**; số chỉ lực kế: 15,6 − 2 = **13,6 N**.", en: "b) F_A = 1000 × 10 × 2 × 10⁻⁴ = **2 N**; the reading: 15.6 − 2 = **13.6 N**." }
        ] }
      ],
      giang: [
        ["First change cubic centimetres into cubic metres.", "Trước hết đổi xăng-ti-mét khối ra mét khối."],
        ["The upthrust makes the reading smaller.", "Lực đẩy Ác-si-mét làm số chỉ lực kế giảm."]
      ],
      hoiGV: [["Does the upthrust depend on the density of iron?", "Lực đẩy Ác-si-mét có phụ thuộc khối lượng riêng của sắt không?", "No – only on the water's density and the volume (không, chỉ phụ thuộc ρ nước và V)."]],
      lenh: [["Solve it in your notebook. Two minutes.", "Giải vào vở. Hai phút."]],
      tu: [["cubic metre", "/ˌkjuːbɪk ˈmiːtə(r)/", "mét khối"], ["fully under water", "/ˈfʊli ˌʌndə ˈwɔːtə(r)/", "chìm hoàn toàn"]],
      meo: "Bài lấy từ trang bài học bai/vl10-b19 (Ví dụ 1). Đã tính lại: 7 800 · 10 · 0,0002 = 15,6 N; 1 000 · 10 · 0,0002 = 2 N; 13,6 N."
    },

    /* ===== 17. Dự án STEM ===== */
    {
      phut: 4,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Dự án STEM nhỏ: Máy bay giấy hoặc tàu ngầm chai nhựa", en: "Mini STEM project: A paper plane or a bottle submarine" },
      khoi: [
        { ds: [
          { vi: "Chọn một đề tài: (A) máy bay giấy bay xa nhất – thay đổi hình dạng cánh, góc nghiêng; (B) tàu ngầm bằng chai nhựa lặn, nổi nhờ bơm/xả nước (lực đẩy Ác-si-mét).", en: "Choose a topic: (A) the furthest-flying paper plane – change the wing shape and tilt; (B) a plastic-bottle submarine that dives and surfaces by taking in or pushing out water (upthrust)." },
          { vi: "Hợp tác trực tuyến: chia việc, lên kế hoạch, ghi kết quả đo trong một tài liệu/bảng tính dùng chung của nhóm; ghi rõ ai làm gì. **[2.4.NC1a]**", en: "Work together online: share jobs, make a plan and record results in a shared group document or spreadsheet; note who does what. **[2.4.NC1a]**" },
          { vi: "Tìm tư liệu đa phương tiện (ảnh, video) minh hoạ lực nâng khi máy bay cất cánh hoặc lực cản lên vận động viên đua xe; dùng từ khoá phù hợp, chọn nguồn tin cậy, ghi nguồn. **[1.1.NC1b]**", en: "Find media (photos, videos) showing lift at take-off or drag on racing cyclists; use good keywords, choose reliable sources, give credit. **[1.1.NC1b]**" },
          { vi: "Sản phẩm: mô hình + báo cáo 3–5 slide (vẽ các lực, giải thích, số liệu thử nghiệm). Trình bày tuần sau.", en: "Product: the model + a 3–5 slide report (force diagrams, explanation, test data). Present next week." }
        ], so: true }
      ],
      giang: [
        ["Your group will build and test a model.", "Nhóm em sẽ chế tạo và thử nghiệm một mô hình."],
        ["Plan together online and share your data.", "Lên kế hoạch cùng nhau trực tuyến và chia sẻ số liệu."]
      ],
      hoiGV: [["Which force keeps a paper plane up? Which force makes the bottle submarine rise?", "Lực nào giữ máy bay giấy trên không? Lực nào làm tàu ngầm chai nhựa nổi lên?", "Lift; the Archimedes upthrust (lực nâng; lực đẩy Ác-si-mét)."]],
      lenh: [["Choose your group leader and your topic now.", "Bây giờ chọn nhóm trưởng và đề tài."]],
      tu: [["model", "/ˈmɒdl/", "mô hình"], ["shared document", "/ʃeəd ˈdɒkjumənt/", "tài liệu dùng chung"], ["test", "/test/", "thử nghiệm"]],
      meo: "Hoạt động theo năng lực số 2.4.NC1a và 1.1.NC1b (Phụ lục I/III). Trên lớp: giao nhiệm vụ (4 phút); làm ở nhà, trình bày tiết sau. Lớp dùng công cụ trực tuyến mà nhà trường cho phép (thư mục chung của lớp). Tàu ngầm chai nhựa: chai có lỗ nhỏ, ống dẫn khí để thổi/hút – nhắc an toàn, dùng nước sạch."
    },

    /* ===== 18. AI ===== */
    {
      phut: 5,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "AI thiết kế phương tiện xanh", en: "AI designs green vehicles" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai19/ai-khi-dong-hoc.svg", w: 800, h: 420, alt: "Vòng lặp: tham số hình dạng, mô phỏng dòng chảy, AI dự đoán lực cản và lực nâng, điều chỉnh hình dạng; đồ thị lực cản giảm dần qua các lần thử",
              chu: { vi: "AI giúp thử rất nhiều hình dạng trên máy tính trước khi làm mô hình thật.", en: "AI helps test a huge number of shapes in a computer before building a real model." } } ],
          [ { bang: {
            dau: [{ vi: "Thiết kế (minh hoạ)", en: "Design (illustrative)" }, { vi: "Lực cản (tương đối)", en: "Drag (relative)" }],
            hang: [
              [{ vi: "Thân hộp, đuôi cụt", en: "Box body, blunt tail" }, { vi: "100", en: "100" }],
              [{ vi: "Mũi vát", en: "Sloping nose" }, { vi: "80", en: "80" }],
              [{ vi: "Mũi vát + đuôi thuôn dài", en: "Sloping nose + long tapered tail" }, { vi: "65", en: "65" }]
            ]
          } },
            { ds: [
              { vi: "**[NLd]** Kiểm thử: thay một tham số (mũi, đuôi, góc cánh) mỗi lần, ghi lực cản/lực nâng mà phần mềm báo, chọn thiết kế tốt nhất.", en: "**[NLd]** Test: change one setting at a time (nose, tail, wing angle), record the drag or lift the software shows, pick the best design." },
              { vi: "Kết quả AI vẫn phải kiểm chứng bằng thí nghiệm thật (ống khí động, chạy thử).", en: "AI results must still be checked with real tests (wind tunnel, test drives)." },
              { vi: "**[NLa]** Giảm cản → ít nhiên liệu/điện hơn → ít khí nhà kính: AI góp phần làm máy bay, ô tô điện “xanh” hơn.", en: "**[NLa]** Less drag → less fuel or electricity → fewer greenhouse gases: AI helps make planes and electric cars greener." }
            ] } ]
        ] }
      ],
      giang: [
        ["Engineers use AI to try thousands of shapes in a computer.", "Kĩ sư dùng AI để thử hàng nghìn hình dạng trên máy tính."],
        ["Change one thing at a time, then compare the drag.", "Mỗi lần thay đổi một yếu tố, rồi so sánh lực cản."],
        ["But a computer model is not reality. We must test it for real.", "Nhưng mô hình máy tính chưa phải thực tế. Ta phải thử nghiệm thật."]
      ],
      hoiGV: [
        ["Why should we change only one setting at a time?", "Vì sao mỗi lần chỉ nên thay đổi một tham số?", "So we know which change caused the result (biết thay đổi nào gây ra kết quả)."],
        ["How does less drag help the environment?", "Giảm lực cản giúp bảo vệ môi trường như thế nào?", "Less energy is needed, so fewer emissions (tốn ít năng lượng, ít phát thải)."]
      ],
      lenh: [["Discuss in pairs: which design would you choose and why?", "Thảo luận theo cặp: em chọn thiết kế nào và vì sao?"]],
      tu: [["optimise", "/ˈɒptɪmaɪz/", "tối ưu hoá"], ["greenhouse gas", "/ˈɡriːnhaʊs ɡæs/", "khí nhà kính"], ["electric car", "/ɪˌlektrɪk ˈkɑː(r)/", "ô tô điện"], ["parameter", "/pəˈræmɪtə(r)/", "tham số"]],
      meo: "Theo mục tiêu tích hợp AI và khung 3439 (NLd: kiểm thử, điều chỉnh tham số hình dạng trong phần mềm CFD tích hợp AI để giảm cản, tăng nâng; NLa: vai trò AI trong thiết kế phương tiện vận tải xanh). Bảng ba thiết kế và đồ thị là SỐ LIỆU MINH HOẠ, dùng khi lớp không có phần mềm. Nếu có phần mềm mô phỏng phù hợp, cho học sinh tự thay tham số và ghi số liệu thật."
    },

    /* ===== 19. Hộp quà bí mật ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Lực cản của chất lưu KHÔNG phụ thuộc vào", en: "Fluid drag does NOT depend on" },
              chon: ["hình dạng vật / the shape", "tốc độ / the speed", "màu sắc của vật / the colour", "loại chất lưu / the type of fluid"], dung: 2,
              dap: { vi: "Lực cản phụ thuộc hình dạng, tốc độ, chất lưu; không phụ thuộc màu sắc.", en: "Drag depends on shape, speed and the fluid, not on colour." } },
            { cau: { vi: "Máy bay bay ngang đều, lực đẩy của động cơ là 2 · 10⁵ N. Lực cản của không khí bằng bao nhiêu?", en: "A plane flies level at constant speed with an engine thrust of 2 × 10⁵ N. What is the air drag?" },
              dap: { vi: "2 · 10⁵ N (chuyển động thẳng đều: lực đẩy cân bằng lực cản).", en: "2 × 10⁵ N (constant velocity: thrust balances drag)." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Lực nào giúp khinh khí cầu lơ lửng trong không khí?", en: "Which force keeps a hot-air balloon hovering?" },
              chon: ["Lực đẩy Ác-si-mét / Upthrust", "Lực nâng động lực học / Dynamic lift", "Lực ma sát / Friction", "Lực căng / Tension"], dung: 0,
              dap: { vi: "Lực đẩy Ác-si-mét của không khí cân bằng trọng lực.", en: "The upthrust of the air balances the weight." } },
            { cau: { vi: "Vì sao máy bay phải chạy đà trên đường băng trước khi cất cánh?", en: "Why must a plane speed up along the runway before take-off?" },
              dap: { vi: "Lực nâng tăng theo tốc độ; chỉ khi tốc độ đủ lớn thì F_n > P.", en: "Lift grows with speed; only at a high enough speed is F_n > P." } },
            { cau: { vi: "Nêu một điểm khác nhau giữa lực cản và lực nâng.", en: "Give one difference between drag and lift." },
              dap: { vi: "Lực cản ngược hướng chuyển động, cản trở chuyển động; lực nâng có thành phần hướng lên, giúp vật bay/nổi khi chuyển động trong chất lưu.", en: "Drag is opposite to the motion and slows it; lift has an upward part that helps the object fly or stay up as it moves through the fluid." } },
            { cau: { vi: "Vật thể tích 0,5 dm³ chìm hoàn toàn trong nước (ρ = 1 000 kg/m³, g = 10 m/s²). Lực đẩy Ác-si-mét bằng", en: "An object of volume 0.5 dm³ is fully under water (ρ = 1000 kg/m³, g = 10 m/s²). The upthrust is" },
              chon: ["5 N", "0,5 N / 0.5 N", "50 N", "5 000 N / 5000 N"], dung: 0,
              dap: { vi: "F_A = 1 000 · 10 · 0,5 · 10⁻³ = 5 N.", en: "F_A = 1000 × 10 × 0.5 × 10⁻³ = 5 N." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: Ở tốc độ giới hạn, lực cản bằng trọng lượng.", en: "Say it in English: At terminal velocity, drag equals weight." },
              dap: { vi: "“At terminal velocity, the drag force equals the weight.”", en: "“At terminal velocity, the drag force equals the weight.”" } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have twenty seconds to discuss with your team.", "Các em có 20 giây để bàn với đội."]],
      tu: [["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Hộp 5 và 6 theo PowerPoint tham khảo (“Câu 5”: khác biệt lực cản – lực nâng) và câu tự kiểm tra của trang bài học (máy bay chạy đà; vật 0,5 dm³ → 5 N, đã tính lại)."
    },

    /* ===== 20. Ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["drag", "lực cản"],
            ["lift", "lực nâng"],
            ["fluid", "chất lưu"],
            ["streamlined", "có dạng thuôn"],
            ["terminal velocity", "tốc độ giới hạn"],
            ["upthrust", "lực đẩy Ác-si-mét"],
            ["parachute", "dù"],
            ["wing", "cánh"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["Which two forces act on a plane horizontally?", "Hai lực nào tác dụng lên máy bay theo phương ngang?", "Thrust and drag (lực đẩy và lực cản)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"]],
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
            { vi: "Lực cản của chất lưu luôn ngược chiều chuyển động của vật so với chất lưu.", en: "Fluid drag is always opposite to the motion of the object relative to the fluid.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Vật càng thuôn thì lực cản càng lớn.", en: "The more streamlined an object is, the bigger the drag.", dung: false,
              giai: { vi: "Sai. Vật càng thuôn, lực cản càng nhỏ.", en: "False. More streamlined means less drag." } },
            { vi: "Khi đạt tốc độ giới hạn, vật rơi đều.", en: "At terminal velocity, an object falls at a constant speed.", dung: true,
              giai: { vi: "Đúng: F_c = P, a = 0.", en: "True: F_c = P, a = 0." } },
            { vi: "Lực nâng lên cánh máy bay vẫn có khi máy bay đứng yên trên đường băng.", en: "There is lift on the wings even when the plane is parked on the runway.", dung: false,
              giai: { vi: "Sai. Lực nâng chỉ có khi có dòng khí chảy qua cánh.", en: "False. Lift needs air flowing past the wing." } },
            { vi: "Lực đẩy Ác-si-mét có cả khi vật đứng yên trong chất lỏng.", en: "The upthrust acts even when an object is at rest in a liquid.", dung: true,
              giai: { vi: "Đúng – do chênh lệch áp suất tĩnh.", en: "True – it comes from the static pressure difference." } },
            { vi: "Máy bay bay ngang đều thì lực đẩy của động cơ lớn hơn lực cản.", en: "In level flight at constant speed, the thrust is bigger than the drag.", dung: false,
              giai: { vi: "Sai. Chuyển động thẳng đều: lực đẩy bằng lực cản.", en: "False. Constant velocity: thrust equals drag." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh."
    },

    /* ===== 22. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Lực cản của chất lưu ngược chiều chuyển động; tăng theo tốc độ; phụ thuộc hình dạng – dạng thuôn (giọt nước) cản ít.", en: "Fluid drag is opposite to the motion; it grows with speed and depends on shape – a streamlined (teardrop) shape has little drag." },
          { vi: "Vật rơi trong không khí: khi F_c = P, vật rơi đều với tốc độ giới hạn.", en: "Falling through air: when F_c = P, the object falls at terminal velocity." },
          { vi: "Lực nâng: chất lưu tác dụng lên vật đang chuyển động (cánh máy bay, cánh chim); tăng theo tốc độ.", en: "Lift: a force from a fluid on a moving object (plane wings, bird wings); it grows with speed." },
          { vi: "Lực đẩy Ác-si-mét F_A = ρgV: do chênh lệch áp suất tĩnh, có cả khi vật đứng yên.", en: "Upthrust F_A = ρgV: from a static pressure difference; it acts even at rest." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Làm dự án STEM nhóm (slide 17), trình bày tuần sau.", en: "Do the group STEM project (slide 17) and present it next week." },
          { vi: "Một quả bóng đặc khối lượng 1 kg, thể tích 1,2 dm³ thả vào nước (ρ = 1 000 kg/m³, g = 10 m/s²). Bóng nổi hay chìm? (Đáp số: nổi, vì F_A khi ngập = 12 N > P = 10 N)", en: "A solid ball of mass 1 kg and volume 1.2 dm³ is put in water (ρ = 1000 kg/m³, g = 10 m/s²). Does it float or sink? (Answer: it floats, because the upthrust when fully under water is 12 N > P = 10 N)" },
          { vi: "Làm bài tập SGK Bài 19; ôn tập chương III.", en: "Do the textbook exercises for Lesson 19; revise Chapter 3." }
        ] }
      ],
      giang: [
        ["Let's sum up. Fluids give two forces: drag and lift.", "Cùng tổng kết. Chất lưu tác dụng hai lực: lực cản và lực nâng."],
        ["Remember the difference between upthrust and dynamic lift.", "Nhớ phân biệt lực đẩy Ác-si-mét và lực nâng động lực học."],
        ["Thank you, class. See you next time!", "Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [["Name one way people reduce drag and one way they increase it.", "Nêu một cách con người giảm lực cản và một cách tăng lực cản.", "Streamlined cars; parachutes (xe dáng thuôn; dù)."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["revise", "/rɪˈvaɪz/", "ôn tập"]],
      meo: "Tóm tắt theo Phụ lục I, PowerPoint tham khảo và trang bài học. Bài về nhà lấy từ câu tự kiểm tra 4 của trang bài học; đã tính lại: F_A = 1 000 · 10 · 1,2 · 10⁻³ = 12 N > 10 N."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 20. Một số ví dụ về cách giải các bài toán thuộc phần động lực học.", en: "See you in Lesson 20. Worked examples of dynamics problems." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
