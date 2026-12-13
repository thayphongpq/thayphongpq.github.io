/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 15. Định luật 2 Newton
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 15 định luật II Niu ton.pptx" (Google Drive) – đã đọc phần chữ và xem
     ảnh các slide (chuyển sang PDF) để lấy lại công thức, đồ thị, đáp số bị mất khi đọc chữ.
     Khởi động “Đuổi hình bắt chữ” (QUÁN TÍNH, ĐỊNH LUẬT I NEWTON, KHỐI LƯỢNG, LỰC, GIA TỐC, NEWTON); hoạt động đẩy xe chở hàng;
     I. Định luật II Newton (bảng đại lượng – kí hiệu – đơn vị, 1 N = 1 kg·m/s²; bài tập VD 1, 2, 3); II. Khối lượng và quán tính
     (đồ thị F – a, m = 0,5 kg); III. Thí nghiệm minh hoạ (máng đệm khí, bảng kết quả, hoạt động nhóm 1+3, 2+4);
     luyện tập Câu 1–4 (hệ thức, quả bóng 0,5 kg, xe đồ chơi 20 N / 50 N, máy bay và đường băng).
   - PowerPoint Bài 16 của thầy ("Bai 16 Dinh luat III Niuton.ppt", phần ôn tập): bài “BT3” vật 5 kg trên mặt phẳng nghiêng 30°
     được dùng ở slide 19 vì Phụ lục I yêu cầu giải bài toán trên mặt phẳng nghiêng.
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 13, 14, địa điểm phòng thực hành; năng lực số 1.3.NC1a, 5.2.NC1b, 3.1.NC1b;
     mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b15-dinh-luat-2-newton.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b15-a-cung-huong-F.svg; vl10-bai15/hop-luc-thung-hang.svg chép từ ../bai/hinh/ rồi sửa nhãn;
   vl10-bai15/trong-luong-trai-dat-mat-trang.svg (slide 13), vl10-bai15/duong-bang.svg (slide 22) vẽ thêm khi rà soát;
   hình mới tự vẽ trong thư mục vl10-bai15/ (sơ đồ, đồ thị vẽ từ số liệu trong PowerPoint).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Bảng kết quả thí nghiệm giữ đúng số liệu PowerPoint. Với s = 0,5 m, a = 2s/t² = 1/t²: cột F = 2 N, t = 0,50 s cho
     a = 4,00 m/s² (PowerPoint ghi 4,03 – có thể do t đã làm tròn); các cột khác khớp (3,31; 2,44; 1,98≈1,99; 5,67).
   - Bài BT3 (mặt phẳng nghiêng) trong PowerPoint Bài 16 ghi Q = 43,25 N; tính lại 5 · 10 · √3/2 ≈ 43,3 N.
   Rà soát 13/12/2026: đối chiếu Phụ lục I, sửa mục tiêu cho đủ ý (giải thích, thực hiện thí nghiệm hoặc số liệu cho trước,
     7 đơn vị SI, thu thập số liệu, tác phong khoa học); thêm slide 15 thí nghiệm (2 video YouTube đã kiểm tra tiêu đề bằng oEmbed)
     và gắn liên kết PhET ở slide 17; đánh số lại slide 15–26; ghi chú 1/0,71² ≈ 1,98 ở slide 16; sửa hình: chép hình thùng hàng
     về vl10-bai15/ và sửa nhãn F_ms chồng chữ, bỏ kí tự mũi tên kết hợp (hiện thành ô vuông) ở mat-phang-nghieng.svg, thay “∝”
     bằng “~” ở do-thi-a-F-a-1m.svg; vẽ thêm hình Trái Đất – Mặt Trăng (slide 13) và đường băng (slide 22); thêm lenh slide 3; thêm khbd (8 hoạt động, 2 tiết).
   - Hoạt động AI (slide 18): “mô hình” a ≈ 1,93·F là giáo viên tự khớp từ 3 điểm của bảng để minh hoạ, không phải phần mềm thật.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
window.BAI_GIANG = {
  ma: "vl10-bai15",
  tomTat: "../#/bai/bai-15-dinh-luat-2-newton",
  tieuDe: { vi: "Bài 15. Định luật 2 Newton", en: "Lesson 15. Newton's second law" },

  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 13, 14 theo kế hoạch giáo dục · phòng thực hành",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho video thí nghiệm (slide 15) và mô phỏng PhET (slide 17).", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the experiment videos (slide 15) and the PhET simulation (slide 17)." },
        { vi: "Bộ thí nghiệm máng đệm khí: máng, xe trượt M = 200 g có tấm chắn sáng 10 cm, 10 quả nặng 50 g, 2 cổng quang, đồng hồ đo thời gian hiện số, ròng rọc, dây, bơm khí, cân điện tử.", en: "Air track set: track, 200 g glider with a 10 cm card, ten 50 g masses, two light gates, digital timer, pulley, string, air pump, electronic balance." },
        { vi: "Máy tính phòng thực hành có bảng tính (Excel/Google Sheets) và trình duyệt mở được PhET; phiếu học tập ghi bảng số liệu.", en: "Lab computers with a spreadsheet (Excel/Google Sheets) and a browser for PhET; worksheets with the data table." }
      ],
      hs: [
        { vi: "SGK Vật lí 10 (Kết nối tri thức), vở ghi, máy tính cầm tay, giấy kẻ ô li; ôn Bài 13 (tổng hợp lực) và Bài 14 (định luật 1 Newton).", en: "Physics 10 textbook, notebook, calculator, graph paper; review Lesson 13 (resultant force) and Lesson 14 (Newton's first law)." },
        { vi: "Chia 4 nhóm; mỗi nhóm dùng chung một máy tính ở phòng thực hành.", en: "Four groups; each group shares one lab computer." }
      ]
    },
    /* Theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT, Tập 1 – Lớp 10, Lesson 10) – rà soát 13/12/2026 */
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Chương III. Động lực học), báo cáo thí nghiệm và đồ thị bảng tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
        en: "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Chapter 3. Dynamics) and report the experiment and the spreadsheet graphs in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan." },
      nguonTu: "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 10, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
      tuVung: [
        { tu: "Newton's second law", am: "/ˈnjuːtənz ˈsekənd lɔː/", nghia: "Định luật 2 Newton", cau: "Newton's second law relates an object's acceleration to the resultant force acting on it and its mass." },
        { tu: "proportional", am: "/prəˈpɔːʃənl/", nghia: "tỉ lệ", cau: "For a constant mass, acceleration is proportional to the resultant force." },
        { tu: "mass", am: "/mæs/", nghia: "khối lượng", cau: "For a given resultant force, an object with a greater mass experiences a smaller acceleration." },
        { tu: "newton, N", am: "/ˈnjuːtən/", nghia: "niutơn (N), đơn vị của lực", cau: "One newton is the force that gives a 1 kg mass an acceleration of 1 m/s²." },
        { tu: "inversely proportional", am: "/ˌɪnˈvɜːsli prəˈpɔːʃənl/", nghia: "tỉ lệ nghịch", cau: "For a constant resultant force, acceleration is inversely proportional to mass." },
        { tu: "directly proportional", am: "/dəˈrektli prəˈpɔːʃənl/", nghia: "tỉ lệ thuận", cau: "For a constant mass, acceleration is directly proportional to the resultant force." },
        { tu: "linear relationship", am: "/ˈlɪniə rɪˈleɪʃnʃɪp/", nghia: "mối quan hệ tuyến tính", cau: "Newton's second law describes a linear relationship between resultant force and acceleration for a constant mass." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Phát biểu định luật", en: "Stating a law" }, mau: ["Newton's second law states that the acceleration of an object is directly proportional to the resultant force and inversely proportional to its mass.", "The acceleration is in the same direction as the resultant force."] },
          { chucNang: { vi: "Tính toán, nêu kết quả có đơn vị", en: "Calculating and giving a result with a unit" }, mau: ["The acceleration is F over m, which is … metres per second squared.", "The resultant force needed is … newtons."] },
          { chucNang: { vi: "Mô tả mối quan hệ và đồ thị", en: "Describing a relationship and a graph" }, mau: ["The graph is a straight line through the origin, so a is directly proportional to F.", "If the mass doubles, the acceleration is halved."] },
          { chucNang: { vi: "Nêu biến trong thí nghiệm", en: "Naming variables in an experiment" }, mau: ["The independent variable is …; the dependent variable is …; we keep … constant."] }
        ],
        through: { vi: "Học sinh nói và viết câu tiếng Anh khi phát biểu định luật theo GV, trình bày lời giải ví dụ, báo cáo đồ thị bảng tính (đường thẳng qua gốc, tỉ lệ thuận/nghịch), giải thích bài đường băng và trả lời phiếu ra lớp.", en: "Ss produce English when they repeat the law after T, present the worked examples, report their spreadsheet graphs (a straight line through the origin, directly/inversely proportional), explain the runway question and answer the exit ticket." }
      },
      c4: {
        content: { vi: "Định luật 2 Newton: a⃗ = F⃗/m, F = ma; gia tốc cùng hướng hợp lực, tỉ lệ thuận với hợp lực, tỉ lệ nghịch với khối lượng; 1 N = 1 kg·m/s²; khối lượng là thước đo mức quán tính; P = mg.", en: "Newton's second law: a⃗ = F⃗/m, F = ma; the acceleration is in the direction of the resultant force, directly proportional to it and inversely proportional to the mass; 1 N = 1 kg·m/s²; mass measures inertia; P = mg." },
        communication: { vi: "Dùng từ khoá và mẫu câu ở mục b để phát biểu định luật, nêu kết quả có đơn vị, mô tả đồ thị và các biến của thí nghiệm.", en: "Use the key words and the sentence frames in b) to state the law, give results with units, describe graphs and name the variables of the experiment." },
        cognition: { vi: "Lập luận tỉ lệ (gấp đôi lực, gấp đôi khối lượng); xử lí số liệu, vẽ và đọc đồ thị tuyến tính; đánh giá dự đoán của mô hình AI; giải bài toán động lực học nhiều bước.", en: "Reason with proportions (double the force, double the mass); process data, draw and read linear graphs; evaluate an AI model's predictions; solve multi-step dynamics problems." },
        culture: { vi: "An toàn giao thông: xe tải nặng cần lực hãm lớn và quãng đường dài; máy bay nặng cần đường băng dài; trung thực khoa học với số liệu.", en: "Road safety: heavy lorries need large braking forces and long distances; heavy planes need long runways; scientific honesty with data." }
      },
      phieu: {
        tomTat: [
          "Newton's second law: the acceleration of an object is directly proportional to the resultant force acting on it, is in the same direction as the resultant force, and is inversely proportional to its mass.",
          "Formula: a = F/m, or F = ma, where F is the resultant force (N), m is the mass (kg) and a is the acceleration (m/s²). 1 N = 1 kg·m/s².",
          "Mass is a measure of inertia, an object's resistance to changes in its motion."
        ],
        viDu: {
          de: "A resultant force of 20 N is applied to a trolley of mass 4 kg, initially at rest. Find the acceleration and the trolley's speed after 3 s.",
          buoc: [
            "Step 1 – Identify the known values: F = 20 N, m = 4 kg, v₀ = 0 (starts from rest), t = 3 s.",
            "Step 2 – Write the formulas: a = F/m (Newton's second law) and v = v₀ + at (uniformly accelerated motion).",
            "Step 3 – Substitute and conclude: a = 20/4 = 5 m/s²; v = 0 + 5 × 3 = 15 m/s. The trolley accelerates at 5 m/s² and reaches 15 m/s after 3 s."
          ]
        },
        cau: [
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["directly proportional", "tỉ lệ thuận"], ["inversely proportional", "tỉ lệ nghịch"], ["mass", "khối lượng"], ["linear relationship", "mối quan hệ tuyến tính"]], dap: "1 – tỉ lệ thuận; 2 – tỉ lệ nghịch; 3 – khối lượng; 4 – mối quan hệ tuyến tính." },
          { loai: "chon", de: "According to Newton's second law, if the resultant force on an object doubles while its mass stays the same, the acceleration", chon: ["stays the same.", "doubles.", "is halved.", "becomes zero."], dung: 1, dap: "B. For a constant mass, a is directly proportional to F, so doubling F doubles a." },
          { loai: "dien", de: "Fill in the blanks: (1) For a constant resultant force, acceleration is ______ proportional to mass. (2) One newton is the force that gives a mass of 1 ______ an acceleration of 1 m/s². (3) If object X has twice the mass of object Y and the same resultant force acts on both, ______ accelerates twice as fast.", dap: "(1) inversely; (2) kilogram (kg); (3) Y – a = F/m, so the smaller mass has the larger acceleration." },
          { loai: "dungSai", de: "A constant resultant force of 10 N is applied to a block of mass 2 kg, starting from rest, on a frictionless surface.", y: [
            { en: "The block's acceleration is 5 m/s².", dung: true },
            { en: "After 2 seconds, the block's speed is 10 m/s.", dung: true },
            { en: "If the mass of the block were doubled (4 kg) while the force stayed the same, the acceleration would also double.", dung: false },
            { en: "The direction of the block's acceleration is the same as the direction of the resultant force.", dung: true }
          ], dap: "a True: a = 10/2 = 5 m/s². b True: v = 0 + 5 × 2 = 10 m/s. c False: a = 10/4 = 2.5 m/s², the acceleration is halved. d True: a⃗ is always in the direction of the resultant force." },
          { loai: "dungSai", de: "Two carts, A (mass 1 kg) and B (mass 3 kg), are each pushed by the same resultant force of 6 N.", y: [
            { en: "Cart A accelerates at 6 m/s².", dung: true },
            { en: "Cart B accelerates at 2 m/s².", dung: true },
            { en: "Cart B accelerates faster than cart A because it has more mass.", dung: false },
            { en: "If the force on cart B were increased to 18 N, its acceleration would become 6 m/s², equal to cart A's original acceleration.", dung: true }
          ], dap: "a True: 6/1 = 6 m/s². b True: 6/3 = 2 m/s². c False: a greater mass gives a smaller acceleration. d True: 18/3 = 6 m/s²." },
          { loai: "tinh", de: "An object of mass 0.5 kg is acted on by a constant resultant force that changes its velocity from 2 m/s to 8 m/s in 3 s. Find (a) the acceleration and (b) the resultant force. Then (c) a car of mass 1 000 kg accelerates from rest to 20 m/s in 10 s: find the constant resultant force on it.", dap: "(a) a = (8 − 2)/3 = 2 m/s². (b) F = ma = 0.5 × 2 = 1 N. (c) a = (20 − 0)/10 = 2 m/s²; F = 1 000 × 2 = 2 000 N." },
          { loai: "giaiThich", de: "A loaded truck has a much greater mass than an empty car. Using Newton's second law, explain why the truck needs a much larger braking force than the car to achieve the same deceleration when stopping quickly on a highway.", dap: "F = ma. For the same deceleration a, the braking force is directly proportional to the mass. The truck's mass is much greater, so it needs a much larger braking force (for example, 10 times the mass needs 10 times the force). With the same braking force, the truck would decelerate less and need a longer stopping distance." },
          { loai: "giaiThich", de: "A trolley on a track is connected to a hanging mass by a light string passing over a pulley; a light gate measures the trolley's acceleration. To change the force, slotted masses are moved from the trolley to the hanger. (a) Identify the independent, dependent and controlled variables. (b) Explain why the total mass of the system should be kept constant. (c) State the relationship between the resultant force and the acceleration of the trolley.", dap: "(a) Independent: the resultant force (the weight of the hanging masses). Dependent: the acceleration. Controlled: the total mass of the system (trolley + hanging masses), the same track and the same friction. (b) The force accelerates the whole system, a = F/(M + m); if the total mass also changed, we could not tell whether the change in a was caused by F or by the mass. Moving masses from the trolley to the hanger changes F but keeps the total mass the same. (c) For a constant mass, a is directly proportional to F: the a–F graph is a straight line through the origin (a linear relationship)." }
        ],
        nguon: "Phiếu chuyển thể từ Worksheet Lesson 10, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); giữ ví dụ mẫu và câu 1, 3, 4, 5, 6, 7, 9 (câu 5 gộp vào câu tính; câu 9 viết lại bằng lời vì không có Hình 10.1), câu 2 chuyển thành ý (3) của câu điền khuyết; bỏ câu 8 (tên lửa) vì khi cất cánh phải tính cả trọng lực (F = lực đẩy − mg), dễ gây hiểu lầm nếu chỉ dùng F = ma; thêm câu nối cột; ví dụ mẫu đổi u thành v₀ theo kí hiệu SGK KNTT."
      },
      docCongThuc: [
        ["a = F/m", "a equals F over m", "Acceleration equals the resultant force divided by the mass."],
        ["F = ma", "F equals m a", "The resultant force equals mass times acceleration."],
        ["1 N = 1 kg·m/s²", "one newton equals one kilogram metre per second squared", "One newton gives a mass of one kilogram an acceleration of one metre per second squared."],
        ["a ∝ F", "a is directly proportional to F", "For a constant mass, doubling the force doubles the acceleration."],
        ["a ∝ 1/m", "a is inversely proportional to m", "For a constant force, doubling the mass halves the acceleration."],
        ["P = mg", "P equals m g", "Weight equals mass times the acceleration due to gravity."]
      ],
      danhGia: {
        vatLi: [
          { vi: "Phát biểu đúng định luật 2 Newton; nêu gia tốc cùng hướng hợp lực.", en: "States Newton's second law correctly and says that the acceleration is in the direction of the resultant force." },
          { vi: "Tính đúng a, F, m có đơn vị; kết hợp với công thức chuyển động biến đổi đều.", en: "Calculates a, F and m correctly with units and combines them with the equations of uniformly accelerated motion." },
          { vi: "Xử lí số liệu, đọc đồ thị a – F, a – 1/m và nêu đúng các biến của thí nghiệm.", en: "Processes data, reads the a–F and a–1/m graphs and names the variables of the experiment correctly." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng từ khoá: directly proportional, inversely proportional, mass, newton, linear relationship.", en: "Uses the key words correctly: directly proportional, inversely proportional, mass, newton, linear relationship." },
          { vi: "Đọc đúng “F equals m a”, “newtons”, “metres per second squared”; mô tả đồ thị bằng câu mẫu.", en: "Says “F equals m a”, “newtons” and “metres per second squared” correctly and describes a graph with a sentence frame." },
          { vi: "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.", en: "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost." }
        ],
        exit: [
          { vi: "Viết hệ thức định luật 2 Newton và đọc bằng tiếng Anh.", en: "Write the equation of Newton's second law and say it in English." },
          { vi: "Lực 12 N tác dụng lên vật 3 kg (bỏ qua ma sát). Tính gia tốc. (Đáp số: 4 m/s²)", en: "A 12 N resultant force acts on a 3 kg object. Find its acceleration. (Answer: 4 m/s²)" },
          { vi: "Viết một câu tiếng Anh dùng “directly proportional” hoặc “inversely proportional”.", en: "Write one English sentence with “directly proportional” or “inversely proportional”." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: mục tiêu, ô chữ ôn định luật 1 và hoạt động đẩy xe", en: "Warm-up: objectives, crossword and pushing a cart" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Ôn quán tính, định luật 1 Newton; tạo tình huống: gia tốc phụ thuộc lực và khối lượng thế nào?", en: "Review inertia and the first law; pose the question: how does acceleration depend on force and mass?" },
        noiDung: { vi: "Mục tiêu (slide 2), năng lực số và AI (slide 3), bảng từ vựng Lesson 10 (slide 4), ô chữ từ khoá NEWTON (slide 5), đẩy xe chở hàng (slide 6).", en: "Objectives (slide 2), digital skills and AI (slide 3), the Lesson 10 vocabulary list (slide 4), the NEWTON crossword (slide 5), pushing a cart (slide 6)." },
        sanPham: { vi: "Ô chữ hoàn chỉnh; dự đoán: cùng lực, xe nặng hơn có gia tốc nhỏ hơn; lực lớn hơn thì gia tốc lớn hơn.", en: "The finished crossword; predictions: same force, a heavier cart has a smaller acceleration; a bigger force gives a bigger acceleration." },
        toChuc: {
          chuyenGiao: { vi: "GV chào lớp, giới thiệu mục tiêu và mã năng lực số (slide 2–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); tổ chức trò chơi ô chữ theo 4 đội (slide 5, 4 phút); chiếu ba hình đẩy xe, hỏi gia tốc tăng hay giảm (slide 6, 4 phút).",
            en: "T greets the class and introduces the objectives and the digital-skill codes (slides 2–3, 4 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T runs the crossword for 4 teams (slide 5, 4 minutes); T shows three pictures of pushing a cart and asks whether the acceleration increases or decreases (slide 6, 4 minutes).",
            noi: [["Good morning, class. Today we learn Newton's second law.", "Chào cả lớp. Hôm nay chúng ta học định luật 2 Newton."], ["Here is the vocabulary list. Take two minutes to read the third column silently.", "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."], ["Look at the three pictures. Does the acceleration increase or decrease?", "Xem ba hình. Gia tốc tăng hay giảm?"]] },
          thucHien: { vi: "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội giơ tay trả lời từng hàng ô chữ; học sinh thảo luận cặp về ba hình đẩy xe.",
            en: "Ss read the vocabulary list and repeat the words after T; the teams raise their hands to answer each crossword row; Ss discuss the three cart pictures in pairs.",
            noi: [["Listen and repeat: proportional, inversely proportional, linear relationship.", "Nghe và nhắc lại: proportional, inversely proportional, linear relationship."], ["Which row do you choose? Spell the word, please.", "Đội em chọn hàng nào? Em đánh vần từ đó nhé."]] },
          baoCao: { vi: "Đại diện đội đọc từ khoá NEWTON; một số học sinh nêu dự đoán về gia tốc của xe.",
            en: "A team representative reads out the keyword NEWTON; some Ss give their predictions about the cart's acceleration.",
            noi: [["What is the keyword?", "Từ khoá là gì?"], ["What do you predict? Use “bigger” or “smaller”.", "Em dự đoán thế nào? Dùng “lớn hơn” hoặc “nhỏ hơn”."]] },
          ketLuan: { vi: "GV ghi các dự đoán lên góc bảng, dẫn vào mục I. Định luật 2 Newton.",
            en: "T writes the predictions in a corner of the board and leads in to Part I. Newton's second law.",
            noi: [["Let's check your predictions with Newton's second law.", "Cùng kiểm tra dự đoán bằng định luật 2 Newton."]] }
        } },
      { ten: { vi: "Hình thành kiến thức I: Định luật 2 Newton và đơn vị lực", en: "Newton's second law and the unit of force" }, slide: [7, 8], tiet: 1,
        mucTieu: { vi: "Phát biểu định luật 2 Newton, viết a = F/m, F = ma; định nghĩa 1 N và liên hệ với các đơn vị cơ bản SI.", en: "State the second law, write a = F/m and F = ma; define 1 N and link it to the SI base units." },
        noiDung: { vi: "Hướng của gia tốc và lực, a ~ F, a ~ 1/m, trường hợp nhiều lực; bảng đại lượng – kí hiệu – đơn vị, 1 N = 1 kg·m/s².", en: "Directions of a and F, a ∝ F, a ∝ 1/m, several forces; the quantity–symbol–unit table, 1 N = 1 kg·m/s²." },
        sanPham: { vi: "Phát biểu và hệ thức định luật 2 trong vở; đáp án câu trắc nghiệm; bảng đơn vị hoàn chỉnh.", en: "The law and its formula in notebooks; the quiz answer; the completed unit table." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu hình hai vật 2 kg và 4 kg chịu cùng lực 10 N, yêu cầu so sánh gia tốc (slide 7, 7 phút); yêu cầu điền bảng đơn vị và suy ra 1 N (slide 8, 5 phút).",
            en: "T shows two objects of 2 kg and 4 kg acted on by the same 10 N force and asks Ss to compare their accelerations (slide 7, 7 minutes); T asks Ss to complete the unit table and work out 1 N (slide 8, 5 minutes).",
            noi: [["The same force acts on both objects. Which one has the greater acceleration?", "Cùng một lực tác dụng lên hai vật. Vật nào có gia tốc lớn hơn?"], ["Work in pairs and complete the table of quantities, symbols and units.", "Làm theo cặp, hoàn thành bảng đại lượng, kí hiệu và đơn vị."]] },
          thucHien: { vi: "Học sinh tính a = 10/2 và 10/4, rút ra nhận xét; làm câu trắc nghiệm; điền bảng đơn vị theo cặp.",
            en: "Ss calculate a = 10/2 and 10/4 and draw a conclusion; they do the multiple-choice question; they complete the unit table in pairs.",
            noi: [["Ten divided by two is five metres per second squared.", "Mười chia hai bằng năm mét trên giây bình phương."]] },
          baoCao: { vi: "Học sinh phát biểu định luật bằng tiếng Việt và đọc câu tiếng Anh theo GV; một cặp trình bày bảng đơn vị.",
            en: "Ss state the law in Vietnamese and read the English version after T; one pair presents the unit table.",
            noi: [["Read after me: the acceleration is directly proportional to the resultant force and inversely proportional to the mass.", "Đọc theo thầy/cô: gia tốc tỉ lệ thuận với hợp lực và tỉ lệ nghịch với khối lượng."]] },
          ketLuan: { vi: "GV chốt phát biểu, hệ thức F⃗ = ma⃗ và định nghĩa 1 N; nhấn mạnh gia tốc cùng hướng với hợp lực.",
            en: "T finalises the statement, the equation F⃗ = ma⃗ and the definition of 1 N; T stresses that the acceleration is in the same direction as the resultant force.",
            noi: [["F equals m a. One newton is the force that gives a one-kilogram mass an acceleration of one metre per second squared.", "F bằng m nhân a. Một niutơn là lực truyền cho vật 1 kg gia tốc 1 m/s²."]] }
        } },
      { ten: { vi: "Luyện tập: bài tập ví dụ 1, 2, 3", en: "Practice: worked examples 1, 2 and 3" }, slide: [9, 10], tiet: 1,
        mucTieu: { vi: "Vận dụng a = F/m và các công thức chuyển động biến đổi đều để giải bài tập cơ bản.", en: "Use a = F/m and the equations of uniformly accelerated motion to solve basic problems." },
        noiDung: { vi: "VD 1: a = 0,36 m/s², t ≈ 16,67 s, F = 18 N; VD 2: a₂ = 1 m/s²; VD 3: 50 kg, 20 s, 120 m.", en: "Example 1: a = 0.36 m/s², t ≈ 16.67 s, F = 18 N; example 2: a₂ = 1 m/s²; example 3: 50 kg, 20 s, 120 m." },
        sanPham: { vi: "Lời giải ba bài tập trong vở, có tóm tắt đề và đổi đơn vị.", en: "Solutions to the three problems in notebooks, with given data and unit conversions." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu đề VD 1, hướng dẫn tóm tắt (slide 9, 5 phút); giao VD 2 cho nhóm 1, 2 và VD 3 cho nhóm 3, 4 (slide 10, 6 phút).",
            en: "T shows Example 1 and guides Ss to write the known values (slide 9, 5 minutes); T gives Example 2 to groups 1 and 2 and Example 3 to groups 3 and 4 (slide 10, 6 minutes).",
            noi: [["First, write down what you know and what you need to find.", "Trước tiên, ghi những gì đã biết và cần tìm."], ["Groups 1 and 2 do Example 2. Groups 3 and 4 do Example 3.", "Nhóm 1 và 2 làm Ví dụ 2. Nhóm 3 và 4 làm Ví dụ 3."]] },
          thucHien: { vi: "Học sinh làm cá nhân rồi thống nhất trong nhóm; GV đi quanh lớp hỗ trợ đổi đơn vị.",
            en: "Ss work alone and then agree within their group; T walks around and helps with unit conversions.",
            noi: [["Check your units. Grams must be changed into kilograms.", "Kiểm tra đơn vị. Phải đổi gam ra kilôgam."]] },
          baoCao: { vi: "Đại diện nhóm lên bảng trình bày; nhóm khác nhận xét.",
            en: "Group representatives present their solutions on the board; the other groups comment.",
            noi: [["Do you agree with group 1? Why or why not?", "Các em có đồng ý với nhóm 1 không? Vì sao?"]] },
          ketLuan: { vi: "GV chữa bài, chốt các bước giải bài toán động lực học: chọn chiều dương, tìm a, dùng công thức động học.",
            en: "T corrects the solutions and sums up the steps for a dynamics problem: choose the positive direction, find a, then use the equations of motion.",
            noi: [["Step one: choose the positive direction. Step two: find a. Step three: use the equations of motion.", "Bước một: chọn chiều dương. Bước hai: tìm a. Bước ba: dùng công thức chuyển động."]] }
        } },
      { ten: { vi: "Hình thành kiến thức II: Khối lượng và quán tính", en: "Mass and inertia" }, slide: [11, 11], tiet: 1,
        mucTieu: { vi: "Nêu được khối lượng là đại lượng đặc trưng cho mức quán tính; giải thích ví dụ thực tế.", en: "State that mass measures inertia; explain real-life examples." },
        noiDung: { vi: "Định nghĩa, tính chất của khối lượng; ví dụ kéo xe chở bao hàng, đẩy ô tô; câu hỏi máy bay chiến đấu.", en: "Definition and properties of mass; examples of pulling a loaded cart and pushing a car; the fighter plane question." },
        sanPham: { vi: "Câu trả lời của nhóm 1 + 2; định nghĩa trong vở.", en: "Answers from groups 1 + 2; the definition in notebooks." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu câu hỏi: vật nào khó thay đổi vận tốc hơn? Giao nhóm 1 + 2 thảo luận ví dụ (slide 11, 5 phút).",
            en: "T asks: which object is harder to speed up or slow down? Groups 1 + 2 discuss the examples (slide 11, 5 minutes).",
            noi: [["Which is harder to start moving: an empty cart or a loaded cart?", "Xe nào khó bắt đầu chuyển động hơn: xe rỗng hay xe chở đầy hàng?"]] },
          thucHien: { vi: "Nhóm thảo luận 2 phút, trả lời câu hỏi trên slide.",
            en: "Groups discuss for 2 minutes and answer the question on the slide.",
            noi: [["You have two minutes. Please start now.", "Các em có hai phút. Bắt đầu nào."]] },
          baoCao: { vi: "Đại diện nhóm trả lời; lớp bổ sung.",
            en: "A group representative answers; the class adds more ideas.",
            noi: [["Use this sentence: “An object with a greater mass has more inertia.”", "Dùng mẫu câu: “Vật có khối lượng lớn hơn thì quán tính lớn hơn.”"]] },
          ketLuan: { vi: "GV chốt định nghĩa, tính chất của khối lượng; hết tiết 1 giao nhóm 3 + 4 chuẩn bị đọc đồ thị F – a.",
            en: "T finalises the definition and the properties of mass; at the end of period 1, T asks groups 3 + 4 to prepare to read the F–a graph.",
            noi: [["Mass is a measure of inertia.", "Khối lượng là đại lượng đặc trưng cho mức quán tính."]] }
        } },
      { ten: { vi: "Hình thành kiến thức II (tiếp): đồ thị F – a và P = mg", en: "The F–a graph and P = mg" }, slide: [12, 13], tiet: 2,
        mucTieu: { vi: "Đọc đồ thị F – a để tìm khối lượng; xây dựng được P = mg từ định luật 2 và rơi tự do.", en: "Read the F–a graph to find the mass; derive P = mg from the second law and free fall." },
        noiDung: { vi: "Đồ thị F – a (m = 0,5 kg); P = mg, ví dụ 50 · 9,8 = 490 N.", en: "The F–a graph (m = 0.5 kg); P = mg, e.g. 50 × 9.8 = 490 N." },
        sanPham: { vi: "Đáp án C (0,5 kg); hệ thức P = mg và ví dụ trong vở.", en: "Answer C (0.5 kg); P = mg and the example in notebooks." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu đồ thị, yêu cầu nhóm 3 + 4 tìm khối lượng (slide 12, 3 phút); hỏi: vật rơi tự do có gia tốc g thì lực nào gây ra? (slide 13, 3 phút).",
            en: "T shows the graph and asks groups 3 + 4 to find the mass (slide 12, 3 minutes); T asks: a freely falling object has acceleration g – which force causes it? (slide 13, 3 minutes).",
            noi: [["Read one point on the graph and find the mass.", "Đọc một điểm trên đồ thị và tìm khối lượng."], ["An object falls freely with acceleration g. Which force causes this acceleration?", "Vật rơi tự do với gia tốc g. Lực nào gây ra gia tốc này?"]] },
          thucHien: { vi: "Nhóm 3 + 4 đọc điểm F = 0,5 N, a = 1,0 m/s²; cả lớp suy ra P = mg.",
            en: "Groups 3 + 4 read the point F = 0.5 N, a = 1.0 m/s²; the whole class derives P = mg." },
          baoCao: { vi: "Đại diện nhóm 3 + 4 trình bày cách đọc đồ thị; một học sinh viết P = mg lên bảng.",
            en: "A representative of groups 3 + 4 explains how they read the graph; one S writes P = mg on the board.",
            noi: [["How did you find the mass from the graph?", "Các em tìm khối lượng từ đồ thị thế nào?"]] },
          ketLuan: { vi: "GV chốt: độ dốc đồ thị F – a là khối lượng; P = mg; giao về nhà sơ đồ tư duy P – m (3.1.NC1b).",
            en: "T concludes: the gradient of the F–a graph is the mass; P = mg; homework: a mind map on weight and mass (3.1.NC1b).",
            noi: [["Weight equals mass times g: P equals m g.", "Trọng lượng bằng khối lượng nhân g: P = mg."]] }
        } },
      { ten: { vi: "Thí nghiệm minh hoạ, xử lí số liệu bằng bảng tính và kiểm chứng bằng PhET", en: "The experiment, spreadsheet data and the PhET test" }, slide: [14, 17], tiet: 2,
        mucTieu: { vi: "Bước đầu thiết kế phương án thí nghiệm; dùng số liệu và bảng tính rút ra a ~ F, a ~ 1/m; dùng mô phỏng kiểm chứng (1.3.NC1a, 5.2.NC1b).", en: "Start to design an experiment; use data and a spreadsheet to show a ∝ F and a ∝ 1/m; test with a simulation (1.3.NC1a, 5.2.NC1b)." },
        noiDung: { vi: "Bộ máng đệm khí, a = 2s/t²; slide thêm: video thí nghiệm thật; bảng số liệu 5 lần đo, tỉ số F/a và a(M + m); mô phỏng PhET Forces and Motion: Basics.", en: "The air track set, a = 2s/t²; extra: real experiment videos; the five-run data table, ratios F/a and a(M + m); PhET Forces and Motion: Basics." },
        sanPham: { vi: "Tệp bảng tính và đồ thị của nhóm; kết luận a tỉ lệ thuận với F, tỉ lệ nghịch với khối lượng; số liệu đọc từ mô phỏng.", en: "Each group's spreadsheet and graphs; the conclusion a ∝ F, a ∝ 1/m; data read from the simulation." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu dụng cụ, hỏi cách giữ lực mà đổi khối lượng (slide 14, 4 phút); nếu thiếu dụng cụ hoặc còn giờ, chiếu video (slide 15, 6 phút, phần thêm); giao nhóm 1 + 3 vẽ a theo F, nhóm 2 + 4 vẽ a theo 1/(M + m) (slide 16, 7 phút); giao làm mô phỏng theo cặp (slide 17, 4 phút).",
            en: "T introduces the apparatus and asks how to keep the force constant while changing the mass (slide 14, 4 minutes); if there is no kit or there is time, T plays the video (slide 15, 6 minutes, extra); groups 1 + 3 plot a against F and groups 2 + 4 plot a against 1/(M + m) (slide 16, 7 minutes); Ss do the simulation in pairs (slide 17, 4 minutes).",
            noi: [["What are the independent, dependent and controlled variables?", "Biến độc lập, biến phụ thuộc và biến kiểm soát là gì?"], ["Groups 1 and 3, plot a against F. Groups 2 and 4, plot a against one over the total mass.", "Nhóm 1 và 3 vẽ a theo F. Nhóm 2 và 4 vẽ a theo một chia tổng khối lượng."]] },
          thucHien: { vi: "Nhóm đo (hoặc dùng số liệu cho trước), nhập bảng tính, tính tỉ số, vẽ biểu đồ phân tán; cặp đôi chạy PhET với ma sát bằng 0, mỗi lần đổi một đại lượng.",
            en: "Groups take measurements (or use the given data), enter them into a spreadsheet, calculate the ratios and draw scatter graphs; pairs run PhET with zero friction, changing one quantity at a time.",
            noi: [["Change only one quantity at a time.", "Mỗi lần chỉ thay đổi một đại lượng."]] },
          baoCao: { vi: "Đại diện nhóm chiếu đồ thị, đọc tỉ số và kết luận; một cặp báo cáo gia tốc đọc được trong mô phỏng (100/50 = 2 m/s²).",
            en: "Group representatives show their graphs, read out the ratios and conclude; one pair reports the acceleration read from the simulation (100/50 = 2 m/s²).",
            noi: [["Is the graph a straight line through the origin? What does that tell you?", "Đồ thị có phải đường thẳng qua gốc toạ độ không? Điều đó cho biết gì?"]] },
          ketLuan: { vi: "GV khẳng định định luật 2 được kiểm chứng; nhấn mạnh trung thực với số liệu, giải thích sai số (t đã làm tròn, ma sát nhỏ).",
            en: "T confirms that the second law is verified; T stresses honesty with data and explains the errors (rounded times, small friction).",
            noi: [["For a constant mass, there is a linear relationship between force and acceleration.", "Với khối lượng không đổi, lực và gia tốc có mối quan hệ tuyến tính."]] }
        } },
      { ten: { vi: "Vận dụng: AI học từ dữ liệu và bài toán mặt phẳng ngang, mặt phẳng nghiêng", en: "AI learning from data; problems on a horizontal surface and an incline" }, slide: [18, 19], tiet: 2,
        mucTieu: { vi: "Hiểu quy trình AI đơn giản: dữ liệu → mô hình → dự đoán → đánh giá (NLc, NLd); giải bài toán động lực học trên mặt ngang và mặt nghiêng.", en: "Understand a simple AI process: data → model → prediction → check (NLc, NLd); solve dynamics problems on a horizontal surface and an incline." },
        noiDung: { vi: "Mô hình a ≈ 1,93·F khớp từ số liệu, so với a = F/m; thùng hàng 50 kg (a = 2 m/s²); vật 5 kg trên mặt nghiêng 30° (a = 5 m/s²).", en: "The fitted model a ≈ 1.93F compared with a = F/m; the 50 kg crate (a = 2 m/s²); the 5 kg block on a 30° incline (a = 5 m/s²)." },
        sanPham: { vi: "Dự đoán của mô hình và sai số phần trăm; hình vẽ lực và lời giải hai bài toán.", en: "The model's predictions and percentage error; force diagrams and solutions to the two problems." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu hai mô hình dự đoán gia tốc, yêu cầu so sánh với số liệu (slide 18, 5 phút); giao bài mặt nghiêng (giải mẫu) và bài thùng hàng (slide 19, 6 phút).",
            en: "T introduces two models that predict the acceleration and asks Ss to compare them with the data (slide 18, 5 minutes); T works through the incline problem and gives the crate problem (slide 19, 6 minutes).",
            noi: [["Use the model to predict the acceleration, then compare it with the data.", "Dùng mô hình dự đoán gia tốc rồi so sánh với số liệu."], ["Draw all the forces on the block first.", "Vẽ tất cả các lực tác dụng lên vật trước."]] },
          thucHien: { vi: "Học sinh tính dự đoán, sai số; vẽ lực, phân tích trọng lực thành P₁, P₂, áp dụng định luật 2.",
            en: "Ss calculate the predictions and the errors; they draw the forces, resolve the weight into P₁ and P₂ and apply the second law." },
          baoCao: { vi: "Một học sinh trình bày sai số mô hình; một học sinh lên bảng giải bài mặt nghiêng.",
            en: "One S presents the model's error; another S solves the incline problem on the board.",
            noi: [["What is the percentage error of the model?", "Sai số phần trăm của mô hình là bao nhiêu?"]] },
          ketLuan: { vi: "GV chốt: AI “học” quy luật từ dữ liệu nhưng cần đánh giá độ chính xác; các bước giải bài toán động lực học. Bài thùng hàng có thể giao về nhà.",
            en: "T concludes: an AI “learns” a rule from data, but its accuracy must be checked; T sums up the steps for dynamics problems. The crate problem can be homework.",
            noi: [["An AI model learns from data, but we must always check its predictions.", "Mô hình AI học từ dữ liệu, nhưng ta luôn phải kiểm tra dự đoán của nó."]] }
        } },
      { ten: { vi: "Luyện tập, vận dụng, củng cố và giao nhiệm vụ về nhà", en: "Practice, application, review and homework" }, slide: [20, 26], tiet: 2,
        mucTieu: { vi: "Củng cố định luật 2, khối lượng và quán tính; vận dụng giải thích thực tế (đường băng máy bay); ôn thuật ngữ Anh – Việt.", en: "Review the second law, mass and inertia; apply it to real life (runway length); review English–Vietnamese terms." },
        noiDung: { vi: "Phần thêm: quả bóng 0,5 kg; trò chơi hộp quà bí mật; máy bay và đường băng; ghép thuật ngữ; phần thêm: đúng hay sai; tổng kết và nhiệm vụ về nhà.", en: "Extra: the 0.5 kg ball; the mystery box game; planes and runways; matching terms; extra: true or false; summary and homework." },
        sanPham: { vi: "Đáp án trò chơi; lời giải thích về đường băng; bảng ghép thuật ngữ; nhiệm vụ về nhà ghi trong vở.", en: "Game answers; the runway explanation; matched terms; homework written in notebooks." },
        toChuc: {
          chuyenGiao: { vi: "GV tổ chức trò chơi hộp quà theo đội (slide 21, 5 phút); hỏi vì sao máy bay nặng cần đường băng dài (slide 22, 3 phút); cho các đội ghép thẻ để kiểm tra nhanh từ vựng (slide 23, 3 phút); slide 20 và 24 dùng khi còn giờ.",
            en: "T runs the mystery-box game for teams (slide 21, 5 minutes); T asks why a heavier plane needs a longer runway (slide 22, 3 minutes); the teams play card matching as a quick vocabulary check (slide 23, 3 minutes); slides 20 and 24 are used if there is time.",
            noi: [["Why does a heavier plane need a longer runway? Use F equals m a.", "Vì sao máy bay nặng hơn cần đường băng dài hơn? Dùng F = ma."], ["Let's check the key words. Match the English words with their meanings.", "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa của nó."]] },
          thucHien: { vi: "Các đội chọn hộp, trả lời câu hỏi; học sinh dùng a = F/m và v² = 2as để giải thích; mỗi đội cử một bạn ghép thẻ; học sinh viết phiếu ra lớp.",
            en: "The teams choose boxes and answer the questions; Ss use a = F/m and v² = 2as to explain; each team sends one S to match the cards; Ss write the exit ticket.",
            noi: [["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]] },
          baoCao: { vi: "Đội trả lời đúng được cộng điểm; học sinh đọc to các cặp thuật ngữ đã ghép; nộp phiếu ra lớp.",
            en: "Teams with correct answers get points; Ss read the matched pairs aloud and hand in the exit ticket.",
            noi: [["Well done! Now read the pairs aloud.", "Tốt lắm! Bây giờ đọc to các cặp từ."]] },
          ketLuan: { vi: "GV tổng kết bài (slide 25, 2 phút), giao nhiệm vụ: hoàn thành bảng tính, bài thùng hàng, bài ô tô 1 tấn, sơ đồ tư duy P – m; chào lớp (slide 26).",
            en: "T sums up the lesson (slide 25, 2 minutes) and gives homework: finish the spreadsheet, the crate problem, the 1-tonne car problem and the weight–mass mind map; T says goodbye (slide 26).",
            noi: [["F equals m a. Mass measures inertia. See you next lesson!", "F = ma. Khối lượng đặc trưng cho quán tính. Hẹn gặp lại buổi sau!"]] }
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Động lực học", en: "Chapter 3. Dynamics" },
      tieu: { vi: "Bài 15. Định luật 2 Newton", en: "Lesson 15. Newton's second law" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 13, 14 (theo kế hoạch giáo dục) · Phòng thực hành", en: "Time: 2 periods · Weeks 13 and 14 (teaching plan) · In the lab" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Newton's second law. It links force, mass and acceleration.", "Hôm nay chúng ta học định luật 2 Newton. Định luật nối lực, khối lượng và gia tốc."],
        ["It is one of the most important laws in physics.", "Đây là một trong những định luật quan trọng nhất của vật lí."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 15, please.", "Các em mở sách đến Bài 15."],
        ["Take out your notebooks and a calculator.", "Các em lấy vở và máy tính cầm tay ra."]
      ],
      tu: [["second law", "/ˈsekənd lɔː/", "định luật thứ hai"], ["acceleration", "/əkˌseləˈreɪʃn/", "gia tốc"], ["mass", "/mæs/", "khối lượng"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 13, 14; phòng thực hành). Tiết 1: từ vựng (slide 4, bảng từ Lesson 10 của tài liệu Bộ GD&ĐT), khởi động ô chữ, hoạt động đẩy xe, I. Định luật 2 Newton, đơn vị lực, bài tập VD 1–3, II. Khối lượng và quán tính (slide 1–11). Tiết 2: đồ thị F – a, P = mg, III. Thí nghiệm minh hoạ và xử lí số liệu bằng bảng tính, mô phỏng PhET, AI, bài toán mặt phẳng nghiêng, trò chơi, vận dụng, củng cố (slide 12–25). Slide 15 (video thí nghiệm) và các slide “Phần thêm” có thể bỏ qua nếu thiếu giờ. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Phát biểu được định luật 2 Newton và viết được hệ thức F = ma (hay a = F/m).", en: "State Newton's second law and write F = ma (or a = F/m)." },
          { vi: "Hiểu và giải thích được: gia tốc tỉ lệ thuận với lực, tỉ lệ nghịch với khối lượng; nêu được khối lượng đặc trưng cho mức quán tính.", en: "Understand and explain: acceleration is proportional to force and inversely proportional to mass; state that mass measures inertia." },
          { vi: "Xây dựng được P = mg; vận dụng mối liên hệ giữa đơn vị newton và 7 đơn vị cơ bản của hệ SI.", en: "Derive P = mg; use the link between the newton and the seven SI base units." }
        ], so: true },
        { p: { vi: "**Năng lực**: làm thí nghiệm hoặc dùng số liệu cho trước để rút ra a ∼ F và a ∼ 1/m; giải bài toán động lực học cơ bản (mặt phẳng ngang, mặt phẳng nghiêng); bước đầu thiết kế phương án thí nghiệm kiểm chứng.", en: "**Skills**: do an experiment or use given data to show a ∝ F and a ∝ 1/m; solve basic dynamics problems (horizontal surface, incline); start to design an experiment to test the law." } },
        { p: { vi: "**Phẩm chất**: hứng thú, nghiêm túc; trung thực, khách quan khi thu thập, xử lí số liệu; làm việc khoa học, tỉ mỉ khi tính toán vectơ.", en: "**Attitudes**: be interested and serious; be honest and objective when collecting and processing data; work scientifically and carefully with vectors." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["We will find out how force and mass change acceleration.", "Chúng ta sẽ tìm hiểu lực và khối lượng làm thay đổi gia tốc thế nào."],
        ["We will use real data and a spreadsheet, like scientists.", "Chúng ta sẽ dùng số liệu thật và bảng tính, như các nhà khoa học."]
      ],
      hoiGV: [["Which is easier to push: an empty trolley or a full one?", "Đẩy xe đẩy rỗng hay xe đẩy đầy hàng dễ hơn?", "An empty one – it has less mass (xe rỗng, khối lượng nhỏ hơn)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["proportional", "/prəˈpɔːʃənl/", "tỉ lệ thuận"], ["inversely proportional", "/ˌɪnvɜːsli prəˈpɔːʃənl/", "tỉ lệ nghịch"], ["SI base unit", "/ˌes ˈaɪ beɪs ˈjuːnɪt/", "đơn vị cơ bản SI"]],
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
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Quản lí dữ liệu: nhập, tổ chức số liệu F, m, a từ thí nghiệm (thật hoặc ảo) vào bảng tính và tính các tỉ số.", en: "Manage data: enter and organise F, m, a data from a real or virtual experiment in a spreadsheet and calculate ratios." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng phần mềm mô phỏng (PhET) kiểm chứng định luật 2: thay đổi lực, khối lượng và quan sát gia tốc.", en: "Use a simulation (PhET) to test the second law: change the force and the mass and watch the acceleration." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Thiết kế sơ đồ tư duy hoặc bảng hệ thống về mối liên hệ trọng lượng P – khối lượng m bằng công cụ trình chiếu.", en: "Design a mind map or a summary table about weight P and mass m with presentation software." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Quy trình phát triển AI đơn giản: thu thập dữ liệu (F, m, a) → xử lí → “huấn luyện” mô hình toán → đánh giá độ chính xác.", en: "A simple AI process: collect data (F, m, a) → process it → “train” a maths model → check its accuracy." }],
            [{ vi: "NLd", en: "NLd" }, { vi: "Mô tả cấu trúc một hệ thống mô phỏng: tham số đầu vào (F, m) → bộ tính toán → gia tốc hiển thị.", en: "Describe a simulation system: inputs (F, m) → calculation engine → acceleration on the screen." }]
          ]
        } }
      ],
      giang: [
        ["Today we use a spreadsheet and a simulation to test the law.", "Hôm nay chúng ta dùng bảng tính và mô phỏng để kiểm chứng định luật."],
        ["We will also see how an AI model learns from data, like F, m and a.", "Chúng ta cũng xem một mô hình AI học từ dữ liệu như F, m và a thế nào."]
      ],
      hoiGV: [["What is a simulation?", "Mô phỏng là gì?", "A computer model of a real experiment (mô hình thí nghiệm trên máy tính)."]],
      lenh: [["Look at the table and find the code for using PhET.", "Nhìn bảng và tìm mã năng lực ứng với việc dùng PhET."]],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["data set", "/ˈdeɪtə set/", "tập dữ liệu"], ["model", "/ˈmɒdl/", "mô hình"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 16 (bảng tính), 17 (PhET), 18 (AI) và nhiệm vụ về nhà (sơ đồ tư duy P – m)."
    },

    /* ===== 4. Từ vựng của bài (theo bảng từ vựng tài liệu Bộ GD&ĐT) ===== */
    {
      phut: 4,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài – đọc thầm cột “Dùng trong câu”", en: "Key words of the lesson – read the “Word in context” column" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ khoá", en: "Key word(s)" }, { vi: "Nghĩa", en: "Meaning" }, { vi: "Dùng trong câu", en: "Word in context" }],
          hang: [
            ["Newton's second law", "Định luật 2 Newton", "Newton's second law relates an object's acceleration to the resultant force acting on it and its mass."],
            ["proportional", "tỉ lệ", "For a constant mass, acceleration is proportional to the resultant force."],
            ["mass", "khối lượng", "For a given resultant force, an object with a greater mass experiences a smaller acceleration."],
            ["newton, N", "niutơn (N), đơn vị của lực", "One newton is the force that gives a 1 kg mass an acceleration of 1 m/s²."],
            ["inversely proportional", "tỉ lệ nghịch", "For a constant resultant force, acceleration is inversely proportional to mass."],
            ["directly proportional", "tỉ lệ thuận", "For a constant mass, acceleration is directly proportional to the resultant force."],
            ["linear relationship", "mối quan hệ tuyến tính", "Newton's second law describes a linear relationship between resultant force and acceleration for a constant mass."]
          ]
        } },
        { ghiNho: [
          { vi: "Mẫu câu: “Với khối lượng không đổi, gia tốc tỉ lệ thuận với hợp lực.”", en: "Useful language: “For a constant mass, the acceleration is directly proportional to the resultant force.”" },
          { vi: "Mẫu câu: “Hợp lực bằng khối lượng nhân gia tốc: F bằng m nhân a.”", en: "Useful language: “The resultant force equals mass times acceleration: F equals m a.”" },
          { vi: "Mẫu câu: “Hợp lực tác dụng lên xe là … niutơn.”", en: "Useful language: “The resultant force on the trolley is … newtons.”" }
        ] }
      ],
      giang: [
        ["Here is the vocabulary list for today. Take two minutes to read the “Word in context” column silently.", "Đây là bảng từ vựng của bài hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."],
        ["Listen and repeat: proportional, inversely proportional, linear relationship.", "Nghe và nhắc lại: proportional, inversely proportional, linear relationship."],
        ["You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.", "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."]
      ],
      hoiGV: [["Which word means “tỉ lệ nghịch”?", "Từ nào có nghĩa là “tỉ lệ nghịch”?", "Inversely proportional."], ["What is the unit of force?", "Đơn vị của lực là gì?", "The newton, N (niutơn)."]],
      lenh: [["Read the third column silently.", "Đọc thầm cột thứ ba."], ["Listen and repeat after me.", "Nghe và nhắc lại theo thầy/cô."], ["Keep this list on your desk.", "Để bảng từ này trên bàn."]],
      tu: [["proportional", "/prəˈpɔːʃənl/", "tỉ lệ"], ["inversely", "/ˌɪnˈvɜːsli/", "nghịch (tỉ lệ nghịch)"], ["linear", "/ˈlɪniə(r)/", "tuyến tính"], ["relationship", "/rɪˈleɪʃnʃɪp/", "mối quan hệ"]],
      meo: "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (proportional, inversely, linear relationship); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết (cả tiết 2, khi làm thí nghiệm và bảng tính); cuối bài kiểm tra nhanh 5 từ (mass, directly proportional, inversely proportional, newton, linear relationship) bằng trò chơi ghép thẻ (slide 23). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu dùng “resultant force”, bài giảng dùng “net force” – cùng nghĩa là hợp lực. Từ khoá lấy đúng bảng từ vựng Lesson 10 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi ô chữ: Ôn định luật 1 Newton", en: "Crossword: review Newton's first law" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "NEWTON",
          hang: [
            { dap: "INERTIA", vt: 1, goiY: { vi: "Tính chất bảo toàn trạng thái đứng yên hay chuyển động của vật (7 chữ cái).", en: "The property of an object to keep its state of rest or motion (7 letters)." } },
            { dap: "FORCE", vt: 4, goiY: { vi: "Đại lượng tác dụng vào vật làm vật bị biến dạng hoặc thay đổi vận tốc (5 chữ cái).", en: "It makes an object change shape or change its velocity (5 letters)." } },
            { dap: "WEIGHT", vt: 0, goiY: { vi: "Độ lớn của trọng lực tác dụng lên vật: trọng … (6 chữ cái).", en: "The size of the gravitational force on an object (6 letters)." } },
            { dap: "ACCELERATION", vt: 8, goiY: { vi: "Đại lượng cho biết mức độ nhanh chậm của sự thay đổi vận tốc (12 chữ cái).", en: "The quantity that tells how fast the velocity changes (12 letters)." } },
            { dap: "KILOGRAM", vt: 3, goiY: { vi: "Đơn vị của khối lượng – đại lượng chỉ lượng chất chứa trong vật (8 chữ cái).", en: "The unit of mass – the amount of matter in an object (8 letters)." } },
            { dap: "BALANCED", vt: 4, goiY: { vi: "Định luật 1: vật chịu các lực … (cân bằng) thì đứng yên hoặc chuyển động thẳng đều (8 chữ cái).", en: "First law: an object under … forces stays at rest or moves at constant velocity (8 letters)." } }
          ],
          loiKet: { vi: "NEWTON – tên nhà bác học gắn với chuyện quả táo rơi, cũng là đơn vị của lực!", en: "NEWTON – the scientist of the falling apple story, and the unit of force!" }
        } }
      ],
      giang: [
        ["Let's play a crossword. There are six rows and one secret keyword.", "Chúng ta chơi ô chữ. Có sáu hàng ngang và một từ khoá bí mật."],
        ["The words come from Lesson 14 and from your old lessons.", "Các từ thuộc Bài 14 và các bài đã học."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["What is the keyword?", "Từ khoá là gì?", "NEWTON."]
      ],
      lenh: [["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["crossword", "/ˈkrɒswɜːd/", "ô chữ"], ["keyword", "/ˈkiːwɜːd/", "từ khoá"]],
      meo: "Theo PowerPoint của thầy, trò “Đuổi hình bắt chữ” (6 câu: QUÁN TÍNH, ĐỊNH LUẬT I NEWTON, KHỐI LƯỢNG, LỰC, GIA TỐC, NEWTON). Ở đây chuyển thành ô chữ tiếng Anh có từ khoá NEWTON: INERTIA, FORCE, ACCELERATION giữ đúng gợi ý của PowerPoint; KHỐI LƯỢNG → KILOGRAM; ĐỊNH LUẬT I → BALANCED; thêm WEIGHT để đủ chữ W. Rà soát theo tài liệu tập huấn (13/12/2026): giảm từ 6 còn 4 phút để dành 4 phút cho slide 4 Từ vựng (tiết 1: 46 → 44 phút) – mỗi hàng khoảng 30 giây, đội chậm thì GV mở gợi ý chữ cái đầu."
    },

    /* ===== 5. Hoạt động đẩy xe ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · I. Định luật 2 Newton", en: "Period 1 · I. Newton's second law" },
      tieu: { vi: "Đẩy xe chở hàng: gia tốc tăng hay giảm?", en: "Pushing a trolley: more or less acceleration?" },
      khoi: [
        { p: { vi: "Đẩy một xe chở hàng cho nó chuyển động. Nhận xét gia tốc của xe tăng hay giảm, nếu:", en: "Push a shopping trolley to make it move. Does its acceleration increase or decrease if:" } },
        { bang: {
          dau: [{ vi: "Trường hợp", en: "Case" }, { vi: "Kết quả", en: "Result" }],
          hang: [
            [{ vi: "a) Giữ nguyên lực đẩy, khối lượng xe tăng lên", en: "a) The same push, more mass in the trolley" }, { vi: "gia tốc **giảm**", en: "acceleration **decreases**" }],
            [{ vi: "b) Giữ nguyên khối lượng, lực đẩy tăng lên", en: "b) The same mass, a bigger push" }, { vi: "gia tốc **tăng**", en: "acceleration **increases**" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Muốn xe đầy hàng có cùng gia tốc như xe rỗng, em phải làm gì?", en: "To give a full trolley the same acceleration as an empty one, what must you do?" },
          chon: [{ vi: "Đẩy mạnh hơn", en: "Push harder" }, { vi: "Đẩy nhẹ hơn", en: "Push more gently" }, { vi: "Đẩy như cũ", en: "Push the same" }],
          dung: 0,
          giai: { vi: "Khối lượng lớn hơn cần lực lớn hơn để có cùng gia tốc.", en: "A bigger mass needs a bigger force for the same acceleration." }
        } }
      ],
      giang: [
        ["Imagine you are in a supermarket with a trolley.", "Hãy tưởng tượng em ở siêu thị với một chiếc xe đẩy."],
        ["Same push, more mass: the trolley speeds up more slowly.", "Lực đẩy như cũ, khối lượng lớn hơn: xe tăng tốc chậm hơn."],
        ["Same mass, bigger push: the trolley speeds up faster.", "Khối lượng như cũ, lực đẩy lớn hơn: xe tăng tốc nhanh hơn."]
      ],
      hoiGV: [["So acceleration depends on which two quantities?", "Vậy gia tốc phụ thuộc vào hai đại lượng nào?", "Force and mass (lực và khối lượng)."]],
      lenh: [["Discuss with your partner and give your answer.", "Thảo luận với bạn bên cạnh và đưa ra câu trả lời."]],
      tu: [["trolley", "/ˈtrɒli/", "xe đẩy"], ["push", "/pʊʃ/", "đẩy, lực đẩy"], ["increase", "/ɪnˈkriːs/", "tăng"], ["decrease", "/dɪˈkriːs/", "giảm"]],
      meo: "Theo PowerPoint của thầy, slide “Đẩy một xe chở hàng…” (hình a, b, c; đáp án: a giảm, b tăng). Câu hỏi thêm dẫn tới ý “F tỉ lệ với m khi a như nhau”."
    },

    /* ===== 6. Định luật 2 Newton ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Định luật 2 Newton", en: "Period 1 · I. Newton's second law" },
      tieu: { vi: "Phát biểu định luật 2 Newton", en: "Newton's second law" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b15-a-cung-huong-F.svg", w: 520, h: 400, alt: "Cùng lực 10 N: vật 2 kg có gia tốc 5 m/s², vật 4 kg có gia tốc 2,5 m/s²",
              chu: { vi: "a⃗ cùng hướng F⃗; cùng lực, khối lượng gấp đôi thì gia tốc giảm một nửa.", en: "a⃗ is in the direction of F⃗; with the same force, double mass gives half the acceleration." } } ],
          [ { ghiNho: [
              { vi: "**Định luật 2 Newton:** Gia tốc của một vật có cùng hướng với lực tác dụng lên vật. Độ lớn của gia tốc tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật.", en: "**Newton's second law:** The acceleration of an object is in the direction of the force on it. Its size is proportional to the size of the force and inversely proportional to the mass of the object." },
              { vi: "**a⃗ = F⃗ / m**  hay  **F⃗ = m·a⃗**", en: "**a⃗ = F⃗ / m**  or  **F⃗ = m·a⃗**" },
              { vi: "Vật chịu nhiều lực: F⃗ là **hợp lực**, F⃗ = F⃗₁ + F⃗₂ + F⃗₃ + …", en: "With several forces, F⃗ is the **net force**: F⃗ = F⃗₁ + F⃗₂ + F⃗₃ + …" }
            ] },
            { p: { vi: "a⃗ ↑↑ F⃗ ; a ∼ F ; a ∼ 1/m", en: "a⃗ ↑↑ F⃗ ; a ∝ F ; a ∝ 1/m" } } ]
        ] },
        { hoi: {
          cau: { vi: "Hệ thức nào của định luật 2 Newton viết đúng?", en: "Which is the correct way to write Newton's second law?" },
          chon: [{ vi: "F⃗ = m·a", en: "F⃗ = m·a" }, { vi: "F⃗ = −m·a⃗", en: "F⃗ = −m·a⃗" }, { vi: "F⃗ = m·a⃗", en: "F⃗ = m·a⃗" }, { vi: "−F⃗ = m·a⃗", en: "−F⃗ = m·a⃗" }],
          dung: 2,
          giai: { vi: "Hai vế đều là vectơ và a⃗ cùng hướng F⃗ (m > 0): F⃗ = m·a⃗.", en: "Both sides are vectors and a⃗ is in the direction of F⃗ (m > 0): F⃗ = m·a⃗." }
        } }
      ],
      giang: [
        ["The acceleration is in the same direction as the force.", "Gia tốc cùng hướng với lực."],
        ["Double the force, double the acceleration. Double the mass, half the acceleration.", "Lực tăng gấp đôi, gia tốc tăng gấp đôi. Khối lượng tăng gấp đôi, gia tốc giảm một nửa."],
        ["We write F equals m a.", "Ta viết F bằng m nhân a."]
      ],
      hoiGV: [
        ["If the net force is zero, what is the acceleration? Which law is that?", "Nếu hợp lực bằng 0 thì gia tốc bằng bao nhiêu? Đó là định luật nào?", "Zero – the first law (a = 0, định luật 1)."],
        ["How do you read “F = ma” in English?", "Đọc “F = ma” bằng tiếng Anh thế nào?", "F equals m times a / Force equals mass times acceleration."]
      ],
      lenh: [["Copy the law and the formula into your notebook.", "Chép định luật và công thức vào vở."]],
      tu: [["in the direction of", "/ɪn ðə dəˈrekʃn əv/", "cùng hướng với"], ["net force", "/net fɔːs/", "hợp lực"], ["vector", "/ˈvektə(r)/", "vectơ"]],
      meo: "Theo PowerPoint của thầy, slide “Nhận xét mối liên hệ về hướng và độ lớn của vectơ gia tốc so với lực tác dụng” (a⃗ ↑↑ F⃗ và a ~ F; a ~ 1/m) và “I. Định luật II Newton” (phát biểu, a⃗ = F⃗/m, suy ra F⃗ = m.a⃗; nhiều lực: F⃗ = F⃗₁ + F⃗₂ + F⃗₃ + …). Câu trắc nghiệm là “Câu 1” trong PowerPoint (đổi thứ tự phương án)."
    },

    /* ===== 7. Đơn vị của lực ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Định luật 2 Newton", en: "Period 1 · I. Newton's second law" },
      tieu: { vi: "Đơn vị của lực: newton", en: "The unit of force: the newton" },
      khoi: [
        { cot: [
          [ { bang: {
              dau: [{ vi: "Đại lượng", en: "Quantity" }, { vi: "Kí hiệu", en: "Symbol" }, { vi: "Đơn vị", en: "Unit" }],
              hang: [
                [{ vi: "Gia tốc", en: "Acceleration" }, { vi: "a", en: "a" }, { vi: "m/s²", en: "m/s²" }],
                [{ vi: "Khối lượng", en: "Mass" }, { vi: "m", en: "m" }, { vi: "kg", en: "kg" }],
                [{ vi: "Lực", en: "Force" }, { vi: "F", en: "F" }, { vi: "N", en: "N" }]
              ]
            } },
            { ghiNho: [
              { vi: "**1 N = 1 kg · 1 m/s² = 1 kg·m/s²**", en: "**1 N = 1 kg × 1 m/s² = 1 kg·m/s²**" },
              { vi: "1 N là độ lớn của lực gây ra gia tốc 1 m/s² cho vật khối lượng 1 kg, theo hướng của lực.", en: "1 N is the force that gives a 1 kg mass an acceleration of 1 m/s² in the direction of the force." }
            ] } ],
          [ { p: { vi: "**Bảy đơn vị cơ bản của hệ SI:** mét (m), kilôgam (kg), giây (s), ampe (A), kelvin (K), mol (mol), candela (cd).", en: "**The seven SI base units:** metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd)." } },
            { p: { vi: "Newton là **đơn vị dẫn xuất**: N = kg·m·s⁻² (chỉ dùng 3 đơn vị cơ bản kg, m, s).", en: "The newton is a **derived unit**: N = kg·m·s⁻² (it uses only three base units: kg, m, s)." } },
            { hoi: {
              cau: { vi: "Biểu diễn đơn vị newton theo các đơn vị cơ bản của hệ SI.", en: "Write the newton in SI base units." },
              chon: [{ vi: "kg·m/s²", en: "kg·m/s²" }, { vi: "kg·m/s", en: "kg·m/s" }, { vi: "kg·s²/m", en: "kg·s²/m" }, { vi: "g·cm/s²", en: "g·cm/s²" }],
              dung: 0,
              giai: { vi: "F = m·a ⇒ [N] = [kg]·[m/s²] = kg·m/s².", en: "F = m·a ⇒ N = kg × m/s² = kg·m/s²." }
            } } ]
        ] }
      ],
      giang: [
        ["The unit of force is the newton. Its symbol is a capital N.", "Đơn vị của lực là newton, kí hiệu chữ N in hoa."],
        ["One newton gives one kilogram an acceleration of one metre per second squared.", "Một newton gây cho vật 1 kg gia tốc 1 mét trên giây bình phương."],
        ["The newton is a derived unit. It comes from three base units: kilogram, metre and second.", "Newton là đơn vị dẫn xuất, tạo từ ba đơn vị cơ bản: kilôgam, mét và giây."]
      ],
      hoiGV: [["How do you read “m/s²” in English?", "Đọc “m/s²” bằng tiếng Anh thế nào?", "Metres per second squared."]],
      lenh: [["Say the seven base units with your partner.", "Cùng bạn đọc bảy đơn vị cơ bản."]],
      tu: [["newton", "/ˈnjuːtən/", "niutơn (đơn vị lực)"], ["derived unit", "/dɪˈraɪvd ˈjuːnɪt/", "đơn vị dẫn xuất"], ["metre per second squared", "/ˈmiːtə pə ˈsekənd skweəd/", "mét trên giây bình phương"]],
      meo: "Theo PowerPoint của thầy, slide bảng “Đại lượng – Kí hiệu – Đơn vị”, “1 N = 1kg.1m/s²” và định nghĩa 1 N. Phần 7 đơn vị cơ bản SI thêm theo Phụ lục I (“mối liên hệ giữa các đơn vị dẫn xuất (như Newton) với 7 đơn vị cơ bản của hệ SI”) – học sinh đã gặp ở Bài 3."
    },

    /* ===== 8. Bài tập VD 1 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Định luật 2 Newton", en: "Period 1 · I. Newton's second law" },
      tieu: { vi: "Bài tập ví dụ 1", en: "Worked example 1" },
      khoi: [
        { p: { vi: "**Bài tập VD 1.** Một vật khối lượng 50 kg chuyển động thẳng nhanh dần đều không vận tốc đầu; sau khi đi được 50 m thì vật có vận tốc 6 m/s. Bỏ qua ma sát. a) Tính gia tốc và thời gian vật đi được quãng đường trên. b) Lực tác dụng lên vật là bao nhiêu?", en: "**Example 1.** A 50 kg object starts from rest and speeds up uniformly in a straight line. After 50 m its velocity is 6 m/s. Ignore friction. a) Find the acceleration and the time for those 50 m. b) What is the force on the object?" } },
        { cot: [
          [ { p: { vi: "**Tóm tắt:** m = 50 kg; v₀ = 0; s = 50 m; v = 6 m/s.", en: "**Given:** m = 50 kg; v₀ = 0; s = 50 m; v = 6 m/s." } } ],
          [ { ds: [
              { vi: "a) v² − v₀² = 2as ⇒ a = (6² − 0) / (2 · 50) = **0,36 m/s²**.", en: "a) v² − v₀² = 2as ⇒ a = (6² − 0) / (2 × 50) = **0.36 m/s²**." },
              { vi: "v = v₀ + at ⇒ t = (v − v₀) / a = 6 / 0,36 ≈ **16,67 s**.", en: "v = v₀ + at ⇒ t = (v − v₀) / a = 6 / 0.36 ≈ **16.67 s**." },
              { vi: "b) F = m·a = 50 · 0,36 = **18 N**.", en: "b) F = m·a = 50 × 0.36 = **18 N**." }
            ] } ]
        ] },
        { hoi: {
          cau: { vi: "Nếu lực tác dụng tăng gấp đôi (36 N), gia tốc của vật là", en: "If the force is doubled (36 N), the acceleration is" },
          chon: [{ vi: "0,18 m/s²", en: "0.18 m/s²" }, { vi: "0,36 m/s²", en: "0.36 m/s²" }, { vi: "0,72 m/s²", en: "0.72 m/s²" }],
          dung: 2,
          giai: { vi: "a = 36 / 50 = 0,72 m/s² (a tỉ lệ thuận với F).", en: "a = 36 / 50 = 0.72 m/s² (a is proportional to F)." }
        } }
      ],
      giang: [
        ["First, write down what we know.", "Trước hết, ghi các đại lượng đã cho."],
        ["We use v squared minus v nought squared equals two a s to find a.", "Ta dùng v² − v₀² = 2as để tìm a."],
        ["Then F equals m a: fifty times zero point three six is eighteen newtons.", "Sau đó F = ma: 50 nhân 0,36 bằng 18 N."]
      ],
      hoiGV: [["Which formula from Lesson 8 do we use first?", "Ta dùng công thức nào của Bài 8 trước?", "v² − v₀² = 2as."]],
      lenh: [["Solve part b by yourself.", "Tự giải ý b."]],
      tu: [["from rest", "/frəm rest/", "không vận tốc đầu"], ["uniformly", "/ˈjuːnɪfɔːmli/", "đều"], ["given", "/ˈɡɪvn/", "cho biết (tóm tắt)"]],
      meo: "Theo PowerPoint của thầy, “Bài tập VD 1” và hướng dẫn giải (a = 0,36 m/s²; t ≈ 16,67 s; F = 18 N) – đã tính lại: 36/100 = 0,36; 6/0,36 = 16,666…; 50 · 0,36 = 18."
    },

    /* ===== 9. Bài tập VD 2, VD 3 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Định luật 2 Newton", en: "Period 1 · I. Newton's second law" },
      tieu: { vi: "Bài tập ví dụ 2 và 3", en: "Worked examples 2 and 3" },
      khoi: [
        { cot: [
          [ { p: { vi: "**VD 2.** Dưới tác dụng của hợp lực 20 N, một chiếc xe đồ chơi chuyển động với gia tốc 0,4 m/s². Dưới tác dụng của hợp lực 50 N, xe chuyển động với gia tốc bao nhiêu?", en: "**Example 2.** A net force of 20 N gives a toy car an acceleration of 0.4 m/s². What acceleration does a net force of 50 N give?" } },
            { ds: [
              { vi: "m = F₁ / a₁ = F₂ / a₂ ⇒ a₂ = F₂·a₁ / F₁ = 50 · 0,4 / 20 = **1 m/s²**.", en: "m = F₁ / a₁ = F₂ / a₂ ⇒ a₂ = F₂·a₁ / F₁ = 50 × 0.4 / 20 = **1 m/s²**." },
              { vi: "(Khối lượng xe: m = 20 / 0,4 = 50 kg.)", en: "(Mass of the car: m = 20 / 0.4 = 50 kg.)" }
            ] } ],
          [ { p: { vi: "**VD 3.** Dưới tác dụng của một lực 20 N không đổi, một vật chuyển động với gia tốc 0,4 m/s². a) Tìm khối lượng của vật. b) Nếu vận tốc ban đầu là 2 m/s thì sau bao lâu vật đạt tốc độ 10 m/s và đi được quãng đường bao nhiêu?", en: "**Example 3.** A constant force of 20 N gives an object an acceleration of 0.4 m/s². a) Find its mass. b) If its initial velocity is 2 m/s, how long does it take to reach 10 m/s, and how far does it go?" } },
            { ds: [
              { vi: "a) m = F / a = 20 / 0,4 = **50 kg**.", en: "a) m = F / a = 20 / 0.4 = **50 kg**." },
              { vi: "b) t = (v − v₀) / a = (10 − 2) / 0,4 = **20 s**.", en: "b) t = (v − v₀) / a = (10 − 2) / 0.4 = **20 s**." },
              { vi: "s = (v² − v₀²) / (2a) = (100 − 4) / 0,8 = **120 m**.", en: "s = (v² − v₀²) / (2a) = (100 − 4) / 0.8 = **120 m**." }
            ] } ]
        ] }
      ],
      giang: [
        ["In example two, the mass does not change. So a is proportional to F.", "Ở ví dụ 2, khối lượng không đổi. Vậy a tỉ lệ thuận với F."],
        ["Fifty newtons is two point five times twenty newtons, so the acceleration is two point five times bigger.", "50 N gấp 2,5 lần 20 N nên gia tốc cũng lớn gấp 2,5 lần."],
        ["In example three, we use the formulas of uniformly accelerated motion.", "Ở ví dụ 3, ta dùng các công thức của chuyển động thẳng biến đổi đều."]
      ],
      hoiGV: [
        ["Check part b with another formula: s = v₀t + ½at².", "Kiểm tra ý b bằng công thức khác: s = v₀t + ½at².", "s = 2 × 20 + 0.5 × 0.4 × 20² = 40 + 80 = 120 m."]
      ],
      lenh: [["Groups 1 and 2: example 2. Groups 3 and 4: example 3.", "Nhóm 1, 2 làm VD 2; nhóm 3, 4 làm VD 3."]],
      tu: [["toy car", "/tɔɪ kɑː/", "xe đồ chơi"], ["initial velocity", "/ɪˈnɪʃl vəˈlɒsəti/", "vận tốc ban đầu"], ["uniformly accelerated motion", "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd ˈməʊʃn/", "chuyển động biến đổi đều"]],
      meo: "Theo PowerPoint của thầy, “Bài tập VD 2” (hướng dẫn: m = F₁/a₁ = F₂/a₂ ⇒ a₂ = 50·0,4/20 = 1 m/s²; cũng là “Câu 3” phần luyện tập) và “Bài tập VD 3” (PowerPoint không có lời giải; đã giải và kiểm tra lại: 50 kg; 20 s; 120 m)."
    },

    /* ===== 10. Khối lượng và quán tính ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · II. Khối lượng và quán tính", en: "Period 1 · II. Mass and inertia" },
      tieu: { vi: "Khối lượng – thước đo mức quán tính", en: "Mass measures inertia" },
      khoi: [
        { ghiNho: [
          { vi: "**Khối lượng** của vật là đại lượng đặc trưng cho **mức quán tính** của vật. Khối lượng càng lớn thì mức quán tính càng lớn và ngược lại.", en: "The **mass** of an object is the quantity that measures its **inertia**. The bigger the mass, the bigger the inertia, and the other way round." }
        ] },
        { cot: [
          [ { p: { vi: "**Tính chất của khối lượng**", en: "**Properties of mass**" } },
            { ds: [
              { vi: "Là đại lượng vô hướng, dương và không đổi đối với mỗi vật.", en: "It is a scalar, it is positive, and it does not change for each object." },
              { vi: "Có tính chất cộng: khối lượng của hệ bằng tổng khối lượng các vật.", en: "It is additive: the mass of a system is the sum of the masses." }
            ] } ],
          [ { p: { vi: "**Ví dụ:** ô tô tải chở nặng khó tăng tốc, khó dừng hơn ô tô con; đẩy xe chở bao hàng khó hơn xe rỗng. Ý nghĩa: cùng hợp lực mà hai vật có cùng gia tốc thì có khối lượng bằng nhau – cho phép so sánh khối lượng các vật làm bằng chất khác nhau.", en: "**Examples:** a loaded lorry is harder to speed up and stop than a car; a trolley with sacks is harder to push than an empty one. Meaning: if the same net force gives two objects the same acceleration, they have equal masses – so we can compare masses of different materials." } } ]
        ] },
        { hoi: {
          cau: { vi: "Vì sao máy bay chiến đấu thường được thiết kế nhẹ?", en: "Why are fighter planes designed to be light?" },
          chon: [{ vi: "Để có mức quán tính nhỏ, dễ thay đổi vận tốc (cơ động)", en: "So they have less inertia and can change velocity easily" }, { vi: "Để bay chậm hơn", en: "So they fly more slowly" }, { vi: "Để có quán tính lớn hơn", en: "So they have more inertia" }],
          dung: 0,
          giai: { vi: "Khối lượng nhỏ → quán tính nhỏ → cùng lực cho gia tốc lớn, dễ đổi hướng, tăng tốc.", en: "Small mass → small inertia → the same force gives a large acceleration, so it turns and speeds up easily." }
        } }
      ],
      giang: [
        ["Mass tells us how much inertia an object has.", "Khối lượng cho biết vật có mức quán tính bao nhiêu."],
        ["A heavy lorry has a lot of inertia. It is hard to start and hard to stop.", "Xe tải nặng có quán tính lớn. Khó cho chạy và khó dừng lại."],
        ["Mass is a positive scalar, and masses add up.", "Khối lượng là đại lượng vô hướng dương, và có tính cộng."]
      ],
      hoiGV: [["Give an example: a bigger mass means a bigger inertia. Why does it matter in real life?", "Nêu ví dụ khối lượng lớn thì quán tính lớn. Điều này có ý nghĩa gì trong thực tế?", "A loaded lorry needs a longer braking distance – drive slowly, keep distance (xe tải chở nặng cần quãng đường phanh dài)."]],
      lenh: [["Groups 1 and 2: give examples. Groups 3 and 4: read the graph on the next slide.", "Nhóm 1, 2: nêu ví dụ. Nhóm 3, 4: đọc đồ thị ở slide sau."]],
      tu: [["scalar", "/ˈskeɪlə(r)/", "vô hướng"], ["additive", "/ˈædətɪv/", "có tính cộng"], ["measure", "/ˈmeʒə(r)/", "đặc trưng, đo"]],
      meo: "Theo PowerPoint của thầy, “II. Khối lượng và quán tính – 1. Định nghĩa, 2. Tính chất”, thảo luận nhóm 1+2 (ví dụ: kéo xe chở bao hàng, đẩy ô tô) và “Ý nghĩa trong thực tiễn”. Câu máy bay chiến đấu là câu tự soạn để vận dụng. Hết tiết 1: giao nhóm 3+4 chuẩn bị đọc đồ thị."
    },

    /* ===== 11. Đồ thị F – a ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · II. Khối lượng và quán tính", en: "Period 2 · II. Mass and inertia" },
      tieu: { vi: "Đọc đồ thị: tìm khối lượng của vật", en: "Read the graph: find the mass" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai15/do-thi-F-a.svg", w: 800, h: 420, alt: "Đồ thị lực F theo gia tốc a là đường thẳng qua gốc; khi a = 1,0 m/s² thì F = 0,5 N",
              chu: { vi: "Đồ thị F theo a (Hình 15.1 trong PowerPoint, vẽ lại).", en: "Graph of F against a (redrawn from the PowerPoint)." } } ],
          [ { hoi: {
              cau: { vi: "Đồ thị biểu diễn mối liên hệ giữa lực tác dụng lên một vật và gia tốc gây ra. Khối lượng của vật là", en: "The graph shows the force on an object and the acceleration it causes. The mass of the object is" },
              chon: [{ vi: "1,0 kg", en: "1.0 kg" }, { vi: "2,0 kg", en: "2.0 kg" }, { vi: "0,5 kg", en: "0.5 kg" }, { vi: "1,5 kg", en: "1.5 kg" }],
              dung: 2,
              giai: { vi: "Khi F = 0,5 N thì a = 1,0 m/s² ⇒ m = F / a = 0,5 / 1,0 = 0,5 kg.", en: "When F = 0.5 N, a = 1.0 m/s² ⇒ m = F / a = 0.5 / 1.0 = 0.5 kg." }
            } },
            { p: { vi: "Đồ thị là đường thẳng qua gốc toạ độ ⇒ F tỉ lệ thuận với a; độ dốc = m.", en: "The graph is a straight line through the origin ⇒ F is proportional to a; the slope = m." } } ]
        ] }
      ],
      giang: [
        ["Find one clear point on the line.", "Tìm một điểm rõ ràng trên đường thẳng."],
        ["At one metre per second squared, the force is zero point five newtons.", "Tại 1 m/s², lực bằng 0,5 N."],
        ["So the mass is zero point five kilograms.", "Vậy khối lượng là 0,5 kg."]
      ],
      hoiGV: [["What does the slope of this graph tell us?", "Độ dốc của đồ thị này cho biết gì?", "The mass, m = F / a (khối lượng)."]],
      lenh: [["Group 3 and 4, present your answer.", "Nhóm 3 và 4 trình bày đáp án."]],
      tu: [["slope", "/sləʊp/", "độ dốc"], ["origin", "/ˈɒrɪdʒɪn/", "gốc toạ độ"], ["graph", "/ɡrɑːf/", "đồ thị"]],
      meo: "Theo PowerPoint của thầy, thảo luận nhóm 3+4 (đồ thị Hình 15.1, đáp án C: 0,5 kg; “Khi F = 0,5 N thì a = 1,0 m/s²”). Đồ thị vẽ lại theo đúng trục của PowerPoint (F trục đứng, a trục ngang)."
    },

    /* ===== 12. Trọng lượng P = mg ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · II. Khối lượng và quán tính", en: "Period 2 · II. Mass and inertia" },
      tieu: { vi: "Trọng lượng và khối lượng: P = mg", en: "Weight and mass: P = mg" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai15/trong-luong-trai-dat-mat-trang.svg", w: 640, h: 380, alt: "Vật 50 kg: trên Trái Đất g = 9,8 m/s², P = 490 N; trên Mặt Trăng g ≈ 1,6 m/s², P = 80 N; mũi tên vẽ theo tỉ lệ",
              chu: { vi: "Cùng m = 50 kg: P = mg phụ thuộc g.", en: "Same m = 50 kg: P = mg depends on g." } } ],
          [ { ds: [
              { vi: "Vật rơi tự do chỉ chịu trọng lực P⃗ và có gia tốc g⃗.", en: "A freely falling object has only its weight P⃗ acting on it, and its acceleration is g⃗." },
              { vi: "Áp dụng định luật 2: F⃗ = m·a⃗ ⇒ **P⃗ = m·g⃗**; độ lớn **P = mg** (g ≈ 9,8 m/s²).", en: "By the second law: F⃗ = m·a⃗ ⇒ **P⃗ = m·g⃗**; size **P = mg** (g ≈ 9.8 m/s²)." },
              { vi: "Khối lượng m (kg) không đổi; trọng lượng P (N) phụ thuộc g tại nơi đặt vật.", en: "Mass m (kg) does not change; weight P (N) depends on g at that place." }
            ] } ]
        ] },
        { hoi: {
          cau: { vi: "Một học sinh có khối lượng 50 kg. Lấy g = 9,8 m/s². Trọng lượng của bạn đó là", en: "A student has a mass of 50 kg. Take g = 9.8 m/s². The student's weight is" },
          chon: [{ vi: "50 N", en: "50 N" }, { vi: "490 N", en: "490 N" }, { vi: "5,1 N", en: "5.1 N" }, { vi: "59,8 N", en: "59.8 N" }],
          dung: 1,
          giai: { vi: "P = mg = 50 · 9,8 = 490 N.", en: "P = mg = 50 × 9.8 = 490 N." }
        } }
      ],
      giang: [
        ["A falling object has only one force on it: its weight.", "Vật rơi tự do chỉ chịu một lực: trọng lực."],
        ["Its acceleration is g. So the second law gives P equals m g.", "Gia tốc của nó là g. Vậy định luật 2 cho P = mg."],
        ["Mass is in kilograms. Weight is a force, in newtons.", "Khối lượng đo bằng kilôgam. Trọng lượng là lực, đo bằng newton."]
      ],
      hoiGV: [["On the Moon, g is smaller. Does your mass change? Does your weight change?", "Trên Mặt Trăng g nhỏ hơn. Khối lượng của em có đổi không? Trọng lượng có đổi không?", "Mass stays the same; weight is smaller (khối lượng không đổi, trọng lượng giảm)."]],
      lenh: [["Calculate your own weight.", "Tính trọng lượng của chính em."]],
      tu: [["weight", "/weɪt/", "trọng lượng"], ["free fall", "/friː fɔːl/", "rơi tự do"], ["gravitational acceleration", "/ˌɡrævɪˈteɪʃənl əkˌseləˈreɪʃn/", "gia tốc rơi tự do"]],
      meo: "Theo Phụ lục I (“xây dựng được mối quan hệ giữa trọng lượng P và khối lượng m: P = mg”). PowerPoint của thầy không có slide riêng cho ý này; dẫn dắt từ rơi tự do (Bài 10). Đã tính lại: 50 · 9,8 = 490 N; hình mới (rà soát 13/12/2026): trên Mặt Trăng g ≈ 1,6 m/s² ⇒ 50 · 1,6 = 80 N, dùng cho câu hỏi GV. Năng lực số 3.1.NC1b (sơ đồ tư duy P – m) giao về nhà."
    },

    /* ===== 13. Thí nghiệm: dụng cụ ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · III. Thí nghiệm minh hoạ", en: "Period 2 · III. Experiment" },
      tieu: { vi: "Thí nghiệm minh hoạ định luật 2 Newton", en: "An experiment to show the second law" },
      khoi: [
        { hinh: "vl10-bai15/dem-khi.svg", w: 800, h: 380, alt: "Máng đệm khí, xe trượt có tấm chắn sáng, hai cổng quang cách nhau 0,5 m, ròng rọc, quả nặng, đồng hồ đo thời gian hiện số, bơm khí",
          chu: { vi: "Bộ thí nghiệm máng đệm khí (sơ đồ minh hoạ).", en: "The air track set-up (diagram)." } },
        { ds: [
          { vi: "Xe trượt M = 200 g, buộc vào dây vắt qua ròng rọc (dây không giãn, khối lượng không đáng kể); hộp 10 quả nặng, mỗi quả m = 50 g.", en: "A glider M = 200 g is tied to a string over a pulley (the string does not stretch and has negligible mass); a box of ten 50 g masses." },
          { vi: "Hai cổng quang đặt cách nhau s = 0,5 m; tấm chắn sáng dài 10 cm; đồng hồ đo thời gian t xe đi từ cổng 1 đến cổng 2 (xe bắt đầu chuyển động tại cổng 1) ⇒ **a = 2s / t²**.", en: "Two light gates are s = 0.5 m apart; the card is 10 cm long; the timer measures the time t from gate 1 to gate 2 (the glider starts at gate 1) ⇒ **a = 2s / t²**." },
          { vi: "“Vật” là hệ gồm xe và các quả nặng: khối lượng (M + m), (M + 2m)…; lực kéo F là trọng lượng các quả nặng treo.", en: "The “object” is the glider plus the masses: mass (M + m), (M + 2m)…; the pulling force F is the weight of the hanging masses." }
        ] }
      ],
      giang: [
        ["The air track makes friction very small.", "Máng đệm khí làm ma sát rất nhỏ."],
        ["Two light gates and a timer measure the time between them.", "Hai cổng quang và đồng hồ đo thời gian xe đi giữa chúng."],
        ["From s and t, we find a: a equals two s over t squared.", "Từ s và t, ta tìm a: a = 2s / t²."]
      ],
      hoiGV: [
        ["Why do we blow air through the track?", "Vì sao phải thổi khí qua máng?", "To make a thin layer of air, so friction is very small (tạo lớp đệm khí, giảm ma sát)."],
        ["Design: how can we keep the force the same but change the mass?", "Thiết kế: làm sao giữ nguyên lực mà thay đổi khối lượng?", "Keep the same hanging masses and add masses on the glider (giữ quả nặng treo, đặt thêm quả nặng lên xe)."]
      ],
      lenh: [["Name each part of the set-up in English.", "Gọi tên từng bộ phận bằng tiếng Anh."], ["Do not touch the track when the pump is on.", "Không chạm vào máng khi bơm đang chạy."]],
      tu: [["air track", "/eə træk/", "máng đệm khí"], ["glider", "/ˈɡlaɪdə(r)/", "xe trượt"], ["light gate", "/laɪt ɡeɪt/", "cổng quang điện"], ["pulley", "/ˈpʊli/", "ròng rọc"]],
      meo: "Theo PowerPoint của thầy, “III. Thí nghiệm minh hoạ định luật II Newton” (dụng cụ (1)–(9): tấm chắn sáng, máng đệm khí, cổng quang 1, 2, ròng rọc, quả nặng, đồng hồ hiện số, cân điện tử, bơm khí; M = 200 g; 10 quả nặng 50 g; cổng quang cách 0,5 m; chắn sáng 10 cm). Công thức a = 2s/t² lấy từ bảng của PowerPoint (xe xuất phát từ nghỉ tại cổng 1). Câu hỏi “thiết kế” theo Phụ lục I: bước đầu thiết kế phương án thí nghiệm."
    },

    /* ===== 14. Thí nghiệm: xem video (thêm) ===== */
    {
      them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment" },
      tieu: { vi: "Xem thí nghiệm thật với máng đệm khí và cổng quang", en: "Watch the real experiment with an air track and light gates" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Thí nghiệm định luật 2 Newton với máng đệm khí và cổng quang", en: "Newton's second law with an air track and light gates" },
              yt: "7P5HHFYL7xo",
              nguon: "YouTube – kênh Kit Betts-Masters, miễn phí", kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Newton's Second Law Experiment with Air Track and Light Gates”, tác giả “Kit Betts-Masters”",
              ds: [
                { vi: "Quan sát: xe trượt trên máng đệm khí được quả nặng treo qua ròng rọc kéo; cổng quang đo thời gian để tính gia tốc.", en: "Watch: a glider on an air track is pulled by a hanging mass over a pulley; light gates measure times to find the acceleration." },
                { vi: "So sánh với bộ dụng cụ ở slide 14: gọi tên từng bộ phận bằng tiếng Anh.", en: "Compare with the set-up on slide 14: name each part in English." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Đo gia tốc bằng cổng quang (bài thực hành bắt buộc GCSE)", en: "Measuring acceleration with light gates (GCSE required practical)" },
              yt: "gqARRkgJSdM",
              nguon: "YouTube – kênh Lascells Science, miễn phí", kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “GCSE Physics Required Practical | Newton's Second Law - Calculating Acceleration using Light Gates”, tác giả “Lascells Science”",
              ds: [
                { vi: "Ghi lại: đại lượng nào được giữ không đổi, đại lượng nào được thay đổi, đại lượng nào được đo.", en: "Note down: which quantity is kept the same, which is changed and which is measured." },
                { vi: "Dự đoán: tăng lực kéo gấp đôi (khối lượng không đổi) thì gia tốc tăng gấp đôi.", en: "Predict: if the pulling force doubles (same mass), the acceleration doubles." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's watch the experiment before we work with the data.", "Cùng xem thí nghiệm trước khi xử lí số liệu."],
        ["Look for what is kept the same and what is changed.", "Chú ý xem đại lượng nào giữ nguyên, đại lượng nào thay đổi."]
      ],
      hoiGV: [
        ["In the video, what makes the glider speed up?", "Trong video, cái gì làm xe trượt tăng tốc?", "The weight of the hanging mass, through the string (trọng lượng quả nặng treo, truyền qua dây)."],
        ["Which variable is controlled when we test a against F?", "Khi khảo sát a theo F, biến nào được giữ không đổi?", "The total mass M + m (tổng khối lượng M + m)."]
      ],
      lenh: [["Watch carefully and take notes in your group.", "Quan sát kĩ và ghi chép theo nhóm."]],
      tu: [["variable", "/ˈveəriəbl/", "biến, đại lượng thay đổi"], ["control", "/kənˈtrəʊl/", "kiểm soát, giữ không đổi"], ["measure", "/ˈmeʒə(r)/", "đo"]],
      meo: "Phần thêm (rà soát 13/12/2026). Dùng khi phòng thực hành thiếu bộ máng đệm khí hoặc làm bổ sung sau khi học sinh tự làm. Hai video đã kiểm tra bằng YouTube oEmbed (chỉ xác nhận được tiêu đề và kênh, chưa xem hết nội dung) – thầy/cô nên xem trước và chọn đoạn 2–3 phút. Video tiếng Anh, có thể bật phụ đề."
    },

    /* ===== 15. Xử lí số liệu bằng bảng tính ===== */
    {
      phut: 7,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Xử lí số liệu bằng bảng tính", en: "Processing the data in a spreadsheet" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lực kéo F (N)", en: "Force F (N)" }, { vi: "1", en: "1" }, { vi: "1", en: "1" }, { vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "3", en: "3" }],
          hang: [
            [{ vi: "M + m (kg)", en: "M + m (kg)" }, { vi: "0,3", en: "0.3" }, { vi: "0,4", en: "0.4" }, { vi: "0,5", en: "0.5" }, { vi: "0,5", en: "0.5" }, { vi: "0,5", en: "0.5" }],
            [{ vi: "t (s)", en: "t (s)" }, { vi: "0,55", en: "0.55" }, { vi: "0,64", en: "0.64" }, { vi: "0,71", en: "0.71" }, { vi: "0,50", en: "0.50" }, { vi: "0,42", en: "0.42" }],
            [{ vi: "a = 2s/t² (m/s²)", en: "a = 2s/t² (m/s²)" }, { vi: "3,31", en: "3.31" }, { vi: "2,44", en: "2.44" }, { vi: "1,99", en: "1.99" }, { vi: "4,03", en: "4.03" }, { vi: "5,67", en: "5.67" }]
          ]
        } },
        { cot: [
          [ { hinh: "vl10-bai15/do-thi-a-F-a-1m.svg", w: 800, h: 400, alt: "Hai đồ thị: a theo F với M + m = 0,5 kg và a theo 1/(M + m) với F = 1 N, đều là đường thẳng qua gốc",
              chu: { vi: "Nhóm 1 + 3: a theo F. Nhóm 2 + 4: a theo 1/(M + m).", en: "Groups 1 + 3: a against F. Groups 2 + 4: a against 1/(M + m)." } } ],
          [ { ds: [
              { vi: "Nhập bảng vào bảng tính; cột a: `=2*0.5/C2^2`. **[1.3.NC1a]**", en: "Type the table into a spreadsheet; column a: `=2*0.5/C2^2`. **[1.3.NC1a]**" },
              { vi: "**Nhóm 1 + 3** (M + m = 0,5 kg): F/a = 1/1,99 ≈ 0,50; 2/4,03 ≈ 0,50; 3/5,67 ≈ 0,53 ≈ không đổi ⇒ **a ∼ F**.", en: "**Groups 1 + 3** (M + m = 0.5 kg): F/a = 1/1.99 ≈ 0.50; 2/4.03 ≈ 0.50; 3/5.67 ≈ 0.53 ≈ constant ⇒ **a ∝ F**." },
              { vi: "**Nhóm 2 + 4** (F = 1 N): a·(M + m) = 3,31·0,3 ≈ 0,99; 2,44·0,4 ≈ 0,98; 1,99·0,5 ≈ 1,00 ≈ 1 ⇒ **a ∼ 1/m**.", en: "**Groups 2 + 4** (F = 1 N): a(M + m) = 3.31 × 0.3 ≈ 0.99; 2.44 × 0.4 ≈ 0.98; 1.99 × 0.5 ≈ 1.00 ≈ 1 ⇒ **a ∝ 1/m**." }
            ] } ]
        ] }
      ],
      giang: [
        ["Type the data into a spreadsheet and let it calculate a.", "Nhập số liệu vào bảng tính và để bảng tính tính a."],
        ["Draw a scatter chart. Is it a straight line through the origin?", "Vẽ biểu đồ phân tán. Có phải là đường thẳng qua gốc toạ độ không?"],
        ["Yes. So acceleration is proportional to force, and inversely proportional to mass.", "Đúng. Vậy gia tốc tỉ lệ thuận với lực và tỉ lệ nghịch với khối lượng."]
      ],
      hoiGV: [
        ["Why are the ratios not exactly equal?", "Vì sao các tỉ số không bằng nhau tuyệt đối?", "Measurement errors and a little friction (sai số đo và còn ma sát nhỏ)."],
        ["Should we change the data to make the line perfect?", "Có nên sửa số liệu cho đồ thị thật thẳng không?", "No – we must be honest with data (không, phải trung thực với số liệu)."]
      ],
      lenh: [["Groups 1 and 3: graph a against F. Groups 2 and 4: graph a against 1/(M + m).", "Nhóm 1, 3 vẽ a theo F; nhóm 2, 4 vẽ a theo 1/(M + m)."], ["Save your file with your group's name.", "Lưu tệp bằng tên nhóm."]],
      tu: [["data", "/ˈdeɪtə/", "số liệu"], ["ratio", "/ˈreɪʃiəʊ/", "tỉ số"], ["scatter chart", "/ˈskætə tʃɑːt/", "biểu đồ phân tán"], ["error", "/ˈerə(r)/", "sai số"]],
      meo: "Theo PowerPoint của thầy, “Bảng ghi kết quả thí nghiệm” và “Hoạt động nhóm 1+3, 2+4” (kết luận: a tỉ lệ thuận với F, tỉ lệ nghịch với khối lượng). Số liệu giữ đúng PowerPoint; đã tính lại tỉ số: 0,503; 0,496; 0,529 và 0,993; 0,976; 0,995. Lưu ý: 2 · 0,5 / 0,50² = 4,00 (PowerPoint ghi 4,03) và 2 · 0,5 / 0,71² ≈ 1,98 (PowerPoint ghi 1,99) – công thức trong bảng tính sẽ cho 1,98 và 4,00; giải thích cho học sinh là do t trong bảng đã làm tròn. Năng lực số 1.3.NC1a. Không có máy tính: tính bằng máy tính cầm tay, vẽ đồ thị trên giấy kẻ ô. Đề cao tính trung thực khi xử lí số liệu (phẩm chất trong Phụ lục I)."
    },

    /* ===== 16. Mô phỏng PhET ===== */
    {
      phut: 4,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Kiểm chứng bằng mô phỏng PhET", en: "Testing the law with a PhET simulation" },
      khoi: [
        { ds: [
          { vi: "Mở mô phỏng PhET “Forces and Motion: Basics” (Lực và chuyển động: Cơ bản), chọn mục **Acceleration**; bật hiển thị lực, khối lượng, gia tốc; đặt ma sát bằng 0.", en: "Open the PhET simulation “Forces and Motion: Basics”, choose **Acceleration**; show forces, masses and acceleration; set friction to zero." },
          { vi: "**Thí nghiệm 1:** giữ khối lượng, đặt lực 50 N, 100 N, 150 N → ghi a.", en: "**Test 1:** keep the mass the same; use 50 N, 100 N, 150 N → write down a." },
          { vi: "**Thí nghiệm 2:** giữ lực 100 N, thêm vật để tăng khối lượng → ghi a.", en: "**Test 2:** keep the force at 100 N; add objects to increase the mass → write down a." },
          { vi: "Nhập vào bảng tính như slide trước, so sánh với kết quả thí nghiệm thật. **[5.2.NC1b]**", en: "Put the data in the spreadsheet as before and compare with the real experiment. **[5.2.NC1b]**" }
        ], so: true },
        { hoi: {
          cau: { vi: "Trong mô phỏng, khối lượng 50 kg, lực 100 N, không ma sát. Gia tốc hiển thị phải là", en: "In the simulation, the mass is 50 kg, the force is 100 N and there is no friction. The acceleration shown should be" },
          chon: [{ vi: "0,5 m/s²", en: "0.5 m/s²" }, { vi: "2 m/s²", en: "2 m/s²" }, { vi: "5 000 m/s²", en: "5 000 m/s²" }],
          dung: 1,
          giai: { vi: "a = F / m = 100 / 50 = 2 m/s².", en: "a = F / m = 100 / 50 = 2 m/s²." }
        } },
        { thiNghiem: {
          ten: { vi: "Lực và chuyển động: Cơ bản (PhET Forces and Motion: Basics)", en: "Forces and Motion: Basics (PhET)" },
          url: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html?locale=en",
          nguon: "PhET – University of Colorado Boulder, miễn phí", kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “Forces and Motion: Basics”",
          ds: [
            { vi: "Chọn màn hình Acceleration; đánh dấu Forces, Values, Masses, Acceleration; kéo thanh ma sát về None.", en: "Choose the Acceleration screen; tick Forces, Values, Masses and Acceleration; move the friction slider to None." }
          ]
        } }
      ],
      giang: [
        ["A simulation lets us change force and mass in a few seconds.", "Mô phỏng cho phép thay đổi lực và khối lượng chỉ trong vài giây."],
        ["Set friction to zero, then change one thing at a time.", "Đặt ma sát bằng 0, rồi mỗi lần chỉ thay đổi một đại lượng."]
      ],
      hoiGV: [["Why do we change only one quantity at a time?", "Vì sao mỗi lần chỉ thay đổi một đại lượng?", "To see clearly what causes the change (để thấy rõ nguyên nhân – phương pháp kiểm soát biến)."]],
      lenh: [["Work in pairs on one computer.", "Hai bạn dùng chung một máy tính."]],
      tu: [["friction", "/ˈfrɪkʃn/", "ma sát"], ["one at a time", "/wʌn ət ə taɪm/", "lần lượt từng cái"], ["compare", "/kəmˈpeə(r)/", "so sánh"]],
      meo: "Theo năng lực số 5.2.NC1b của Phụ lục I/III (dùng phần mềm mô phỏng như PhET). Liên kết mô phỏng đã gắn trong slide (rà soát 13/12/2026); nếu phòng thực hành mạng yếu, nên tải sẵn bản HTML5 về máy. Không có máy tính: giáo viên trình chiếu, học sinh ghi số và tính. Số liệu kiểm tra: 100/50 = 2 m/s²."
    },

    /* ===== 17. AI ===== */
    {
      phut: 5,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "AI học từ dữ liệu: dự đoán gia tốc", en: "AI learns from data: predicting acceleration" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Quy trình phát triển một mô hình AI đơn giản [NLc]:**", en: "**How a simple AI model is developed [NLc]:**" } },
            { ds: [
              { vi: "① Thu thập dữ liệu: các bộ (F, m, a) từ thí nghiệm.", en: "① Collect data: sets of (F, m, a) from experiments." },
              { vi: "② Xử lí: làm sạch, tính toán, sắp xếp trong bảng tính.", en: "② Process: clean, calculate and organise them in a spreadsheet." },
              { vi: "③ “Huấn luyện” mô hình: tìm công thức khớp với dữ liệu.", en: "③ “Train” a model: find a formula that fits the data." },
              { vi: "④ Đánh giá: dự đoán cho trường hợp mới rồi so với đo thật.", en: "④ Evaluate: predict a new case and compare with a real measurement." }
            ], so: true },
            { p: { vi: "**Cấu trúc mô phỏng [NLd]:** đầu vào (F, m) → bộ tính toán a = F/m → hiển thị gia tốc.", en: "**Structure of a simulation [NLd]:** inputs (F, m) → engine a = F/m → acceleration on screen." } } ],
          [ { bang: {
              dau: [{ vi: "Mô hình", en: "Model" }, { vi: "Học từ", en: "Learnt from" }, { vi: "Dự đoán F = 1 N, M + m = 0,3 kg", en: "Prediction F = 1 N, M + m = 0.3 kg" }],
              hang: [
                [{ vi: "A: a ≈ 1,93·F", en: "A: a ≈ 1.93·F" }, { vi: "3 điểm có M + m = 0,5 kg", en: "3 points with M + m = 0.5 kg" }, { vi: "1,93 m/s² ✘", en: "1.93 m/s² ✘" }],
                [{ vi: "B: a = F / m", en: "B: a = F / m" }, { vi: "cả F và m", en: "both F and m" }, { vi: "1 / 0,3 ≈ 3,33 m/s² ✔", en: "1 / 0.3 ≈ 3.33 m/s² ✔" }]
              ]
            } },
            { p: { vi: "Đo thật: **3,31 m/s²**. Mô hình A sai vì dữ liệu huấn luyện **thiếu biến m**; mô hình B sai lệch ≈ 0,7 %.", en: "Real measurement: **3.31 m/s²**. Model A is wrong because its training data **did not vary m**; model B is about 0.7 % off." } },
            { hoi: {
              cau: { vi: "Vì sao mô hình A dự đoán sai?", en: "Why does model A predict wrongly?" },
              chon: [{ vi: "Dữ liệu huấn luyện chỉ có một giá trị khối lượng", en: "Its training data had only one value of mass" }, { vi: "Máy tính tính nhầm", en: "The computer made a calculation mistake" }, { vi: "Định luật 2 Newton sai", en: "Newton's second law is wrong" }],
              dung: 0,
              giai: { vi: "Mô hình chỉ “học” được điều có trong dữ liệu. Muốn dự đoán đúng phải có dữ liệu đủ đa dạng (thay đổi cả F và m).", en: "A model only learns what is in its data. To predict well, the data must vary both F and m." }
            } } ]
        ] }
      ],
      giang: [
        ["An AI model learns patterns from data, like we learn a law from experiments.", "Mô hình AI học quy luật từ dữ liệu, giống như ta rút ra định luật từ thí nghiệm."],
        ["Model A only saw one mass, so it fails for a new mass.", "Mô hình A chỉ thấy một giá trị khối lượng nên dự đoán sai khi khối lượng thay đổi."],
        ["Good data and checking with real measurements are very important.", "Dữ liệu tốt và kiểm tra với số đo thật là rất quan trọng."]
      ],
      hoiGV: [["How can we improve model A?", "Làm thế nào để cải thiện mô hình A?", "Train it with data where the mass also changes (huấn luyện thêm dữ liệu có khối lượng thay đổi)."]],
      lenh: [["Calculate the percentage error of model B.", "Tính sai số phần trăm của mô hình B."]],
      tu: [["train a model", "/treɪn ə ˈmɒdl/", "huấn luyện mô hình"], ["predict", "/prɪˈdɪkt/", "dự đoán"], ["input", "/ˈɪnpʊt/", "đầu vào"], ["output", "/ˈaʊtpʊt/", "đầu ra"]],
      meo: "Theo mục tiêu tích hợp AI (AI dùng dữ liệu đầu vào lực, khối lượng để dự đoán gia tốc, tương tự huấn luyện mô hình dự báo) và khung 3439 NLc, NLd của Phụ lục I/III. Mô hình A là giáo viên tự khớp đường thẳng qua gốc với 3 điểm (1; 1,99), (2; 4,03), (3; 5,67): hệ số = Σ(F·a)/ΣF² = 27,06/14 ≈ 1,93. Sai lệch mô hình B: (3,333… − 3,31)/3,31 ≈ 0,7 %. Có thể làm trực tiếp trong bảng tính bằng hàm SLOPE."
    },

    /* ===== 18. Mặt phẳng nghiêng ===== */
    {
      phut: 6,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Bài toán động lực học: mặt phẳng ngang và mặt phẳng nghiêng", en: "Dynamics problems: horizontal surface and incline" },
      khoi: [
        { p: { vi: "**Các bước:** ① chọn vật, vẽ các lực; ② chọn hệ trục (Ox theo chiều chuyển động); ③ viết F⃗_hl = m·a⃗ rồi chiếu lên các trục; ④ giải, kết hợp công thức chuyển động.", en: "**Steps:** ① choose the object and draw the forces; ② choose axes (Ox along the motion); ③ write net F⃗ = m·a⃗ and take components; ④ solve, using the motion formulas." } },
        { cot: [
          [ { hinh: "vl10-bai15/hop-luc-thung-hang.svg", w: 520, h: 430, alt: "Thùng hàng 50 kg chịu lực kéo 150 N, ma sát 50 N, trọng lực và phản lực 500 N",
              chu: { vi: "Mặt ngang: a = (150 − 50) / 50 = 2 m/s².", en: "Horizontal: a = (150 − 50) / 50 = 2 m/s²." } } ],
          [ { hinh: "vl10-bai15/mat-phang-nghieng.svg", w: 800, h: 380, alt: "Vật 5 kg trên mặt phẳng nghiêng 30 độ, trọng lực phân tích thành P1 dọc mặt nghiêng và P2 vuông góc mặt nghiêng",
              chu: { vi: "Mặt nghiêng: P⃗ = P⃗₁ + P⃗₂.", en: "Incline: P⃗ = P⃗₁ + P⃗₂." } },
            { p: { vi: "**BT.** Vật 5 kg trên mặt phẳng nghiêng góc α = 30°, bỏ qua ma sát, g = 10 m/s². Tìm lực ép của vật lên mặt nghiêng và gia tốc của vật.", en: "**Problem.** A 5 kg block is on a 30° incline with no friction; g = 10 m/s². Find the force of the block on the incline and its acceleration." } },
            { ds: [
              { vi: "P = mg = 50 N. P₂ = P cos α = 50 · √3/2 ≈ **43,3 N** (lực ép = N).", en: "P = mg = 50 N. P₂ = P cos α = 50 × √3/2 ≈ **43.3 N** (force on the incline = N)." },
              { vi: "P₁ = P sin α = 50 · 0,5 = 25 N ⇒ **a = P₁ / m = 5 m/s²** (= g sin α).", en: "P₁ = P sin α = 50 × 0.5 = 25 N ⇒ **a = P₁ / m = 5 m/s²** (= g sin α)." }
            ] } ]
        ] }
      ],
      giang: [
        ["First draw all the forces on the object.", "Trước hết vẽ tất cả các lực tác dụng lên vật."],
        ["On the incline, split the weight into two parts: along the slope and into the slope.", "Trên mặt nghiêng, phân tích trọng lực thành hai thành phần: dọc mặt nghiêng và vuông góc mặt nghiêng."],
        ["The part along the slope makes the block accelerate.", "Thành phần dọc mặt nghiêng làm vật có gia tốc."]
      ],
      hoiGV: [["Does the mass matter for the acceleration on a smooth incline?", "Trên mặt nghiêng nhẵn, gia tốc có phụ thuộc khối lượng không?", "No: a = g sin α (không, a = g sin α)."]],
      lenh: [["Draw the forces before you calculate.", "Vẽ lực trước khi tính."]],
      tu: [["incline", "/ˈɪnklaɪn/", "mặt phẳng nghiêng"], ["component", "/kəmˈpəʊnənt/", "thành phần"], ["smooth", "/smuːð/", "nhẵn (không ma sát)"]],
      meo: "Theo Phụ lục I (giải bài toán động lực học trên mặt phẳng ngang, mặt phẳng nghiêng). Bài mặt nghiêng là “BT3” trong PowerPoint Bài 16 của thầy (PowerPoint ghi 43,25 N; tính lại 50 · 0,8660 = 43,30 N). Hình thùng hàng chép từ trang bài học về vl10-bai15/ và sửa nhãn F_ms bị chồng chữ (rà soát 13/12/2026). Thiếu giờ: giải mẫu bài mặt nghiêng, bài mặt ngang giao về nhà."
    },

    /* ---- Thêm: luyện tập ---- */
    {
      them: true, phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Luyện tập: Quả bóng và cầu thủ", en: "Practice: The football and the player" },
      khoi: [
        { hoi: {
          cau: { vi: "Một quả bóng khối lượng 0,5 kg đang nằm trên mặt đất. Cầu thủ đá bóng với lực 250 N; thời gian chân tác dụng vào bóng là 0,02 s. Quả bóng bay đi với tốc độ", en: "A 0.5 kg ball is at rest on the ground. A player kicks it with a force of 250 N; the foot touches the ball for 0.02 s. The ball flies off at" },
          chon: [{ vi: "0,01 m/s", en: "0.01 m/s" }, { vi: "0,1 m/s", en: "0.1 m/s" }, { vi: "2,5 m/s", en: "2.5 m/s" }, { vi: "10 m/s", en: "10 m/s" }],
          dung: 3,
          giai: { vi: "a = F/m = 250 / 0,5 = 500 m/s²; v = v₀ + at = 0 + 500 · 0,02 = 10 m/s.", en: "a = F/m = 250 / 0.5 = 500 m/s²; v = v₀ + at = 0 + 500 × 0.02 = 10 m/s." }
        } }
      ],
      giang: [["First find a with F = ma, then find v with v = v₀ + at.", "Tìm a bằng F = ma, rồi tìm v bằng v = v₀ + at."]],
      hoiGV: [["What is the initial velocity of the ball?", "Vận tốc ban đầu của quả bóng là bao nhiêu?", "Zero – it is at rest (bằng 0)."]],
      lenh: [["Work alone. You have two minutes.", "Làm cá nhân trong hai phút."]],
      tu: [["kick", "/kɪk/", "đá"], ["contact time", "/ˈkɒntækt taɪm/", "thời gian tiếp xúc"]],
      meo: "Phần thêm. “Câu 2” trong PowerPoint của thầy (đáp án D: 10 m/s; a = 500 m/s²) – đã tính lại."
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
            { cau: { vi: "Lực 4 N tác dụng lên vật 0,8 kg đang đứng yên, bỏ qua ma sát. Gia tốc của vật là", en: "A 4 N force acts on a 0.8 kg object at rest, with no friction. Its acceleration is" },
              chon: ["32 m/s²", "0,005 m/s² / 0.005 m/s²", "3,2 m/s² / 3.2 m/s²", "5 m/s²"], dung: 3,
              dap: { vi: "a = 4 / 0,8 = 5 m/s².", en: "a = 4 / 0.8 = 5 m/s²." } },
            { cau: { vi: "Đại lượng đặc trưng cho mức quán tính của vật là", en: "The quantity that measures the inertia of an object is" },
              chon: ["trọng lượng / weight", "khối lượng / mass", "vận tốc / velocity", "lực / force"], dung: 1,
              dap: { vi: "Khối lượng.", en: "Mass." } },
            { cau: { vi: "Đổi 1 N ra các đơn vị cơ bản của hệ SI.", en: "Write 1 N in SI base units." },
              dap: { vi: "1 N = 1 kg·m/s².", en: "1 N = 1 kg·m/s²." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Giữ nguyên lực, tăng khối lượng lên 2 lần thì gia tốc", en: "Same force, mass doubled: the acceleration" },
              chon: ["tăng 2 lần / doubles", "giảm 2 lần / halves", "không đổi / stays the same", "tăng 4 lần / is four times bigger"], dung: 1,
              dap: { vi: "a ∼ 1/m nên gia tốc giảm 2 lần.", en: "a ∝ 1/m, so the acceleration halves." } },
            { cau: { vi: "Tính trọng lượng của bao gạo 25 kg (g = 9,8 m/s²).", en: "Find the weight of a 25 kg bag of rice (g = 9.8 m/s²)." },
              dap: { vi: "P = 25 · 9,8 = 245 N.", en: "P = 25 × 9.8 = 245 N." } },
            { cau: { vi: "Ô tô 1 tấn tăng tốc từ nghỉ lên 20 m/s trong 10 s. Hợp lực tác dụng lên xe bằng bao nhiêu?", en: "A 1-tonne car speeds up from rest to 20 m/s in 10 s. What is the net force on it?" },
              dap: { vi: "a = 20/10 = 2 m/s²; F = 1 000 · 2 = 2 000 N.", en: "a = 20/10 = 2 m/s²; F = 1 000 × 2 = 2 000 N." } },
            { cau: { vi: "Nêu 4 bước của quy trình phát triển một mô hình AI đơn giản.", en: "Name the four steps of developing a simple AI model." },
              dap: { vi: "Thu thập dữ liệu → xử lí → huấn luyện mô hình → đánh giá độ chính xác.", en: "Collect data → process it → train the model → evaluate its accuracy." } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have twenty seconds to discuss with your team.", "Các em có 20 giây để bàn với đội."], ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]],
      tu: [["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Hộp 1 và hộp 2 là “Câu 5”, “Câu 7” trong PowerPoint Bài 16 của thầy (phần ôn định luật 2). Các hộp khác tự soạn ôn ý chính. Đã tính lại: 4/0,8 = 5; 25 · 9,8 = 245; 20/10 = 2, 1 000 · 2 = 2 000."
    },

    /* ===== 21. Vận dụng: máy bay ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "Vì sao máy bay càng nặng thì đường băng càng phải dài?", en: "Why do heavier planes need longer runways?" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai15/duong-bang.svg", w: 800, h: 320, alt: "Hai máy bay cùng lực đẩy và vận tốc cất cánh: máy bay khối lượng 2m có gia tốc bằng một nửa nên cần quãng đường chạy đà 2s",
              chu: { vi: "Khối lượng gấp đôi ⇒ gia tốc giảm một nửa ⇒ đường chạy đà dài gấp đôi.", en: "Twice the mass ⇒ half the acceleration ⇒ twice the take-off run." } } ],
          [ { ds: [
              { vi: "Để cất cánh, máy bay phải đạt vận tốc đủ lớn.", en: "To take off, a plane must reach a high enough speed." },
              { vi: "a = F / m: khối lượng m lớn thì gia tốc a nhỏ (với cùng lực đẩy).", en: "a = F / m: a large mass m gives a small acceleration a (for the same thrust)." },
              { vi: "v² − v₀² = 2as: muốn v đủ lớn mà a nhỏ thì quãng đường s phải lớn ⇒ đường băng dài.", en: "v² − v₀² = 2as: to reach a large v with a small a, the distance s must be large ⇒ a long runway." },
              { vi: "Khi hạ cánh, đường băng dài giúp máy bay đủ quãng đường để phanh, giảm vận tốc an toàn.", en: "When landing, a long runway gives the plane enough distance to brake safely." }
            ] } ]
        ] },
        { hoi: {
          cau: { vi: "Hai máy bay cùng lực đẩy, cùng vận tốc cất cánh. Máy bay A nặng gấp đôi máy bay B. Đường chạy đà của A so với B", en: "Two planes have the same thrust and the same take-off speed. Plane A has twice the mass of plane B. A's take-off run compared with B's is" },
          chon: [{ vi: "dài gấp đôi", en: "twice as long" }, { vi: "ngắn bằng một nửa", en: "half as long" }, { vi: "bằng nhau", en: "the same" }],
          dung: 0,
          giai: { vi: "a_A = a_B / 2; s = v² / (2a) ⇒ s_A = 2 s_B (bỏ qua lực cản).", en: "a_A = a_B / 2; s = v² / (2a) ⇒ s_A = 2 s_B (ignoring drag)." }
        } }
      ],
      giang: [
        ["A heavy plane has a small acceleration.", "Máy bay nặng có gia tốc nhỏ."],
        ["So it needs a long distance to reach take-off speed.", "Nên cần quãng đường dài để đạt vận tốc cất cánh."]
      ],
      hoiGV: [["Why do sports cars have powerful engines and light bodies?", "Vì sao xe đua có động cơ mạnh và thân xe nhẹ?", "Big F and small m give a big acceleration (F lớn, m nhỏ → a lớn)."]],
      lenh: [["Explain it to your partner in English.", "Giải thích cho bạn bên cạnh bằng tiếng Anh."]],
      tu: [["runway", "/ˈrʌnweɪ/", "đường băng"], ["take off", "/teɪk ɒf/", "cất cánh"], ["thrust", "/θrʌst/", "lực đẩy (động cơ)"]],
      meo: "Theo PowerPoint của thầy, “Câu 4. Tại sao máy bay khối lượng càng lớn thì đường băng phải càng dài?” (lời giải dùng a = F/m và v² − v₀² = 2as). Câu trắc nghiệm tự soạn, mô hình đơn giản bỏ qua lực cản. Hình đường băng vẽ mới (rà soát 13/12/2026) theo s = v²/(2a)."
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
            ["mass", "khối lượng"],
            ["directly proportional", "tỉ lệ thuận"],
            ["inversely proportional", "tỉ lệ nghịch"],
            ["newton (N)", "niutơn, đơn vị của lực"],
            ["linear relationship", "mối quan hệ tuyến tính"],
            ["acceleration", "gia tốc"],
            ["weight", "trọng lượng"],
            ["net force", "hợp lực"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is the difference between mass and weight?", "Khối lượng và trọng lượng khác nhau thế nào?", "Mass (kg) measures inertia; weight (N) is the force of gravity, P = mg."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Rà soát theo tài liệu tập huấn (13/12/2026): 5 cặp đầu (mass, directly proportional, inversely proportional, newton, linear relationship) là từ khoá của bảng từ vựng slide 4, nghĩa theo đúng bảng từ của tài liệu Bộ GD&ĐT (“proportional” cũ ghép “tỉ lệ thuận” đổi thành “directly proportional”) – đây là bước kiểm tra nhanh từ vựng cuối bài."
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
            { vi: "Gia tốc của vật luôn cùng hướng với hợp lực tác dụng lên vật.", en: "An object's acceleration is always in the direction of the net force.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Vật luôn chuyển động theo hướng của hợp lực.", en: "An object always moves in the direction of the net force.", dung: false,
              giai: { vi: "Sai. Gia tốc (không phải vận tốc) cùng hướng hợp lực; ví dụ xe đang phanh chuyển động ngược hướng lực hãm.", en: "False. The acceleration (not the velocity) is in the direction of the net force; a braking car moves against the braking force." } },
            { vi: "Khối lượng của vật càng lớn thì vật càng khó thay đổi vận tốc.", en: "The bigger the mass, the harder it is to change the velocity.", dung: true,
              giai: { vi: "Đúng: khối lượng đặc trưng cho mức quán tính.", en: "True: mass measures inertia." } },
            { vi: "Trọng lượng và khối lượng có cùng đơn vị.", en: "Weight and mass have the same unit.", dung: false,
              giai: { vi: "Sai. Trọng lượng đo bằng N, khối lượng đo bằng kg.", en: "False. Weight is in N, mass is in kg." } },
            { vi: "1 N = 1 kg·m/s².", en: "1 N = 1 kg·m/s².", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Mô hình AI dự đoán tốt cả những trường hợp không có trong dữ liệu huấn luyện.", en: "An AI model always predicts well for cases not in its training data.", dung: false,
              giai: { vi: "Sai. Mô hình chỉ học được từ dữ liệu; thiếu dữ liệu đa dạng thì dự đoán có thể sai.", en: "False. A model learns from its data; without varied data it can be wrong." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ. Câu 2 dựa trên “Câu 6” (phương án C) trong PowerPoint Bài 16 của thầy."
    },

    /* ===== 24. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "**Định luật 2 Newton:** a⃗ = F⃗ / m hay **F⃗ = m·a⃗**; a⃗ cùng hướng hợp lực F⃗; a ∼ F, a ∼ 1/m.", en: "**Newton's second law:** a⃗ = F⃗ / m or **F⃗ = m·a⃗**; a⃗ is in the direction of the net force; a ∝ F, a ∝ 1/m." },
          { vi: "**1 N = 1 kg·m/s²** (đơn vị dẫn xuất từ kg, m, s).", en: "**1 N = 1 kg·m/s²** (a unit derived from kg, m, s)." },
          { vi: "Khối lượng đặc trưng cho mức quán tính: vô hướng, dương, không đổi, có tính cộng.", en: "Mass measures inertia: a positive scalar, constant, additive." },
          { vi: "**P = mg**: trọng lượng (N) tỉ lệ với khối lượng (kg).", en: "**P = mg**: weight (N) is proportional to mass (kg)." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Làm sơ đồ tư duy hoặc bảng hệ thống “Trọng lượng P và khối lượng m” bằng PowerPoint/Canva (định nghĩa, đơn vị, dụng cụ đo, P = mg, ví dụ). **[3.1.NC1b]**", en: "Make a mind map or summary table “Weight P and mass m” in PowerPoint/Canva (definition, unit, measuring tool, P = mg, examples). **[3.1.NC1b]**" },
          { vi: "Hoàn thành tệp bảng tính và đồ thị của nhóm; bài thùng hàng trên mặt ngang (slide 19) nếu chưa làm.", en: "Finish your group's spreadsheet and graphs; the crate problem on the horizontal surface (slide 19) if not done." },
          { vi: "Ô tô 1 tấn đang chạy 72 km/h thì hãm phanh, đi thêm 500 m rồi dừng. Tính lực hãm. (Đáp số: a = −0,4 m/s²; F = −400 N, ngược chiều chuyển động)", en: "A 1-tonne car moving at 72 km/h brakes and stops after 500 m. Find the braking force. (Answer: a = −0.4 m/s²; F = −400 N, against the motion)" },
          { vi: "Đọc trước Bài 16. Định luật 3 Newton.", en: "Read Lesson 16. Newton's third law." }
        ] }
      ],
      giang: [
        ["Let's sum up. F equals m a. Force causes acceleration.", "Cùng tổng kết. F = ma. Lực gây ra gia tốc."],
        ["Mass measures inertia. Weight equals m g.", "Khối lượng đặc trưng cho quán tính. Trọng lượng P = mg."],
        ["Next lesson: Newton's third law. Thank you, class!", "Bài sau: định luật 3 Newton. Cảm ơn cả lớp!"]
      ],
      hoiGV: [["State Newton's second law in one sentence.", "Phát biểu định luật 2 Newton trong một câu.", "The acceleration is in the direction of the net force, proportional to it and inversely proportional to the mass."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["mind map", "/ˈmaɪnd mæp/", "sơ đồ tư duy"], ["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Bài tập ô tô 1 tấn là “BT2” trong PowerPoint Bài 16 của thầy (đã tính lại: v₀ = 20 m/s; a = −400/1 000 = −0,4 m/s²; F = 1 000 · (−0,4) = −400 N). Sơ đồ tư duy P – m theo năng lực số 3.1.NC1b của Phụ lục I/III."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 16. Định luật 3 Newton.", en: "See you in Lesson 16. Newton's third law." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
