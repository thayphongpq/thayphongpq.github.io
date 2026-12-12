/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 34. Khối lượng riêng. Áp suất chất lỏng
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "BÀI 34 KHỐI-LƯỢNG-RIÊNG. ÁP-SUẤT-CHẤT-LỎNG.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10 KNTT;
     đề bài lấy đúng chữ trong PowerPoint (trò chơi Đào vàng, phiếu học tập 1–5, hoạt động trải nghiệm, SBT 34.7, 34.8),
     mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 34;
     năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1a; mục tiêu tích hợp AI (AI xử lí dữ liệu cảm biến áp suất: tàu ngầm, mực nước đập);
     khung 3439 NLc, NLa.
   - Trang bài học bai/vl10-b34-ap-suat-chat-long.json (tên tiếng Anh của bài, thuật ngữ, bảng khối lượng riêng, ví dụ thợ lặn).
   Hình: dùng lại ../bai/hinh/vl10-b34-ap-suat-do-sau.svg, ../bai/hinh/vl10-b34-binh-thong-nhau.svg;
   hình mới tự vẽ trong thư mục vl10-bai34/ (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: ρ (khối lượng riêng), F_N (áp lực), p (áp suất), p_a (áp suất khí quyển), h (độ sâu tính từ mặt thoáng).
   Thầy/cô nên kiểm tra lại:
   - Trò chơi “Đào vàng” (ôn Bài 33): PowerPoint không còn đáp án; ở đây chọn câu 1 B, câu 2 A, câu 3 D, câu 4 D
     (câu 2 phương án D trong PowerPoint bị chép nhầm “Định luật bảo toàn động lượng” – đã thay bằng phương án khác).
   - SBT 34.7: PowerPoint ghi áp suất khí quyển “1,1013.10⁵ Pa” – ở đây dùng 1,013·10⁵ Pa (giá trị chuẩn), thầy/cô đối chiếu SBT.
   - Phần “cấu trúc phân tử chất lỏng so với chất rắn, chất khí” và “dự đoán quan hệ nhiệt độ – thể tích – áp suất” là yêu cầu
     trong Phụ lục I nhưng không có trong PowerPoint: soạn ngắn 1 slide (slide 7).
   - Phiếu học tập 2, câu 2a (lực của chân em bé lên sàn): ghi “lực ma sát” theo PowerPoint; chân em bé đồng thời cũng ép lên sàn.
   - Số liệu cảm biến ở hoạt động AI là số liệu minh hoạ. */
window.BAI_GIANG = {
  ma: "vl10-bai34",
  tomTat: "../#/bai/bai-34-khoi-luong-rieng-ap-suat-chat-long",
  tieuDe: { vi: "Bài 34. Khối lượng riêng. Áp suất chất lỏng", en: "Lesson 34. Density. Liquid pressure" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương VII. Biến dạng của vật rắn. Áp suất chất lỏng", en: "Chapter 7. Deformation of solids. Pressure of liquids" },
      tieu: { vi: "Bài 34. Khối lượng riêng. Áp suất chất lỏng", en: "Lesson 34. Density. Liquid pressure" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 34 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 34 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we study Lesson 34: density and liquid pressure.", "Hôm nay chúng ta học Bài 34: Khối lượng riêng và áp suất chất lỏng."],
        ["Why do divers feel pain in their ears deep under water? Let's find out.", "Vì sao thợ lặn thấy đau tai khi lặn sâu? Cùng tìm hiểu."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 34, please.", "Các em mở sách đến Bài 34."],
        ["Take out your notebooks and a calculator.", "Các em lấy vở và máy tính cầm tay ra."]
      ],
      tu: [["density", "/ˈdensəti/", "khối lượng riêng"], ["pressure", "/ˈpreʃə(r)/", "áp suất"], ["liquid", "/ˈlɪkwɪd/", "chất lỏng"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 34). Tiết 1: khởi động “Đào vàng” (ôn Bài 33), I. Khối lượng riêng (phiếu học tập 1), cấu trúc phân tử chất lỏng (theo phụ lục), II. Áp lực và áp suất (phiếu học tập 2, 3) (slide 1–10). Tiết 2: III. Áp suất chất lỏng (phiếu học tập 4, 5), phương trình cơ bản của chất lưu đứng yên, kiểm chứng p = ρgh, bình thông nhau, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 11–24). Bài SBT 34.7, 34.8 là phần thêm – giao về nhà nếu thiếu giờ. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Nêu được khái niệm khối lượng riêng, áp lực và áp suất chất lỏng.", en: "State what density, pressing force and liquid pressure are." },
          { vi: "Giải thích được nội dung cơ bản của thuyết động học phân tử về cấu trúc sơ lược của chất lỏng so với chất rắn và chất khí.", en: "Explain the simple particle model of liquids compared with solids and gases." }
        ], so: true },
        { p: { vi: "**Năng lực**: giải bài toán thuỷ tĩnh đơn giản, tính sự thay đổi áp suất theo độ sâu; dùng khoảng cách, tương tác phân tử giải thích hình dạng, thể tích của chất lỏng; đề xuất mô hình minh hoạ áp suất chất lỏng; dự đoán quan hệ nhiệt độ, thể tích, áp suất và đề xuất cách kiểm chứng.", en: "**Skills**: solve simple problems on liquids at rest and on pressure changing with depth; use particle spacing and forces to explain the shape and volume of liquids; suggest models to show liquid pressure; predict links between temperature, volume and pressure and plan how to test them." } },
        { p: { vi: "**Phẩm chất**: chăm chỉ tìm tài liệu về ứng dụng áp suất; tỉ mỉ, khách quan khi đo và thiết kế thí nghiệm; có ý thức liên hệ áp suất chất lỏng với bảo vệ môi trường sông hồ, an toàn lao động.", en: "**Attitudes**: look for information on uses of pressure; be careful and objective when measuring and designing experiments; link liquid pressure to protecting rivers and lakes and to safety at work." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["We will learn three quantities: density, pressure and liquid pressure.", "Chúng ta học ba đại lượng: khối lượng riêng, áp suất và áp suất chất lỏng."]
      ],
      hoiGV: [["Which is heavier: one kilogram of iron or one kilogram of cotton?", "Cái nào nặng hơn: một ki-lô-gam sắt hay một ki-lô-gam bông?", "The same – both are 1 kg; iron is denser (bằng nhau; sắt có khối lượng riêng lớn hơn)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["particle", "/ˈpɑːtɪkl/", "hạt, phân tử"], ["depth", "/depθ/", "độ sâu"], ["at rest", "/æt rest/", "đứng yên"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Chỉ cần đọc lướt; cuối bài quay lại kiểm tra."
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
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Dùng kĩ thuật tìm kiếm để lấy tư liệu hình ảnh, video về ứng dụng áp suất chất lỏng (máy nâng thuỷ lực, tàu ngầm).", en: "Use search skills to find pictures and videos of uses of liquid pressure (hydraulic lifts, submarines)." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng phần mềm mô phỏng khảo sát áp suất theo độ sâu và khối lượng riêng chất lỏng, kiểm chứng dự đoán lí thuyết.", en: "Use a simulation to study how pressure changes with depth and density, and check your predictions." }],
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Thiết kế sơ đồ số hoặc infographic về cấu trúc phân tử chất lỏng so với chất rắn, chất khí để trình bày trước lớp.", en: "Design a digital diagram or an infographic of particles in liquids, solids and gases to present to the class." }],
            [{ vi: "AI", en: "AI" }, { vi: "Tìm hiểu cách AI xử lí dữ liệu cảm biến áp suất để điều khiển tàu ngầm hoặc giám sát mực nước đập thuỷ điện.", en: "Learn how AI uses pressure-sensor data to control submarines or watch the water level of dams." }],
            [{ vi: "NLc", en: "NLc" }, { vi: "Trình bày quy trình phát triển AI trong khí tượng thuỷ văn: thu thập dữ liệu áp suất/độ sâu → xử lí → dự báo lũ, sự cố tràn đập.", en: "Describe how an AI is built for water and weather work: collect pressure/depth data → process it → forecast floods or dam overflows." }],
            [{ vi: "NLa", en: "NLa" }, { vi: "Phân tích tầm quan trọng của an toàn và yếu tố nhân văn khi để AI ra quyết định điều tiết nước phục vụ cộng đồng.", en: "Explain why safety and care for people matter when AI helps decide how to release water for communities." }]
          ]
        } }
      ],
      giang: [
        ["In this lesson, we search for videos, use a simulation and look at AI in dams.", "Trong bài này, chúng ta tìm kiếm video, dùng mô phỏng và tìm hiểu AI ở các đập nước."],
        ["A pressure sensor at the bottom of a dam can tell us how deep the water is.", "Cảm biến áp suất ở đáy đập có thể cho biết nước sâu bao nhiêu."]
      ],
      hoiGV: [["Who should make the final decision to open the gates of a dam: AI or people?", "Ai nên quyết định cuối cùng việc mở cửa xả đập: AI hay con người?", "People, with help from AI – we discuss it in slide 18 (con người, có AI hỗ trợ)."]],
      tu: [["pressure sensor", "/ˈpreʃə ˈsensə(r)/", "cảm biến áp suất"], ["submarine", "/ˌsʌbməˈriːn/", "tàu ngầm"], ["dam", "/dæm/", "đập nước"], ["flood", "/flʌd/", "lũ lụt"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLa). Các năng lực này được thực hiện ở slide 7 (infographic cấu trúc phân tử), slide 17 (tìm kiếm tư liệu, mô phỏng) và slide 18 (AI với cảm biến áp suất ở đập thuỷ điện)."
    },

    /* ===== 4. Khởi động: Đào vàng ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi: Đào vàng (ôn Bài 33)", en: "Game: Dig for gold (review Lesson 33)" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Khi xét biến dạng đàn hồi kéo của vật rắn, có thể sử dụng trực tiếp", en: "To study the elastic stretching of a solid, we can use directly" },
              chon: ["Định luật III Newton / Newton's third law", "Định luật Hooke / Hooke's law", "Định luật II Newton / Newton's second law", "Định luật bảo toàn động lượng / conservation of momentum"], dung: 1,
              dap: { vi: "Định luật Hooke: F_đh = k·|Δl|.", en: "Hooke's law: F = k·|Δl|." } },
            { qua: { vi: "Cục vàng 100$! Đội em được +2 điểm mà không cần trả lời.", en: "A 100$ gold nugget! Your team gets two points without answering." } },
            { cau: { vi: "Định luật Hooke chỉ áp dụng được trong trường hợp nào?", en: "When can we use Hooke's law?" },
              chon: ["Trong giới hạn đàn hồi / within the elastic limit", "Với vật có khối lượng riêng nhỏ / for objects of low density", "Với vật hình trụ tròn / for round cylinders", "Với mọi lực / for any force"], dung: 0,
              dap: { vi: "Chỉ trong giới hạn mà vật rắn còn có tính đàn hồi.", en: "Only within the limit where the solid is still elastic." } },
            { cau: { vi: "Mức độ biến dạng của thanh rắn (bị kéo hoặc nén) phụ thuộc yếu tố nào?", en: "What does the amount of deformation of a solid bar (stretched or compressed) depend on?" },
              chon: ["Độ lớn lực tác dụng / the size of the force", "Độ dài ban đầu / the first length", "Tiết diện ngang / the cross-section", "Độ lớn lực và tiết diện ngang / the force and the cross-section"], dung: 3,
              dap: { vi: "Lực càng lớn, tiết diện càng nhỏ thì biến dạng càng nhiều.", en: "A bigger force and a smaller cross-section give more deformation." } },
            { qua: { vi: "Cục vàng 50$! Đội em được +1 điểm.", en: "A 50$ gold nugget! Your team gets one point." } },
            { cau: { vi: "Độ cứng của vật rắn hình trụ đồng chất phụ thuộc những yếu tố nào?", en: "What does the stiffness of a uniform solid cylinder depend on?" },
              chon: ["Chất liệu / the material", "Tiết diện / the cross-section", "Độ dài ban đầu / the first length", "Cả ba yếu tố trên / all three"], dung: 3,
              dap: { vi: "Độ cứng phụ thuộc chất liệu, tiết diện và độ dài ban đầu.", en: "Stiffness depends on the material, the cross-section and the first length." } }
          ]
        } }
      ],
      giang: [
        ["Let's dig for gold! Choose a box. Some boxes have gold in them.", "Cùng đào vàng! Chọn một ô. Có ô chứa vàng."],
        ["Answer the question about Lesson 33 to win points.", "Trả lời câu hỏi về Bài 33 để ghi điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn ô số mấy?", ""]],
      lenh: [["Each team has twenty seconds.", "Mỗi đội có 20 giây."], ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]],
      tu: [["gold", "/ɡəʊld/", "vàng"], ["cross-section", "/ˈkrɒs sekʃn/", "tiết diện ngang"], ["stiffness", "/ˈstɪfnəs/", "độ cứng"]],
      meo: "Theo PowerPoint của thầy, trò chơi “Đào vàng” (4 câu ôn Bài 33, các ô 10$–100$). Đáp án do giáo viên chọn vì PowerPoint không còn đáp án: câu 1 B, câu 2 A, câu 3 D, câu 4 D. Câu 2: phương án D của PowerPoint bị chép nhầm nên thay bằng “Với mọi lực”."
    },

    /* ===== 5. Khối lượng riêng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Khối lượng riêng", en: "Period 1 · I. Density" },
      tieu: { vi: "Khối lượng riêng", en: "Density" },
      khoi: [
        { cot: [
          [ { ghiNho: [
              { vi: "**Khối lượng riêng** của một chất là khối lượng của một đơn vị thể tích chất đó: **ρ = m / V**.", en: "The **density** of a substance is the mass of one unit of volume of it: **ρ = m / V**." },
              { vi: "ρ (đọc “rô”): kg/m³; m: khối lượng (kg); V: thể tích (m³). Chú ý: **1 g/cm³ = 1 000 kg/m³**.", en: "ρ (“rho”): kg/m³; m: mass (kg); V: volume (m³). Note: **1 g/cm³ = 1 000 kg/m³**." }
            ] },
            { hoi: {
              cau: { vi: "Khối nhôm có khối lượng 5,4 kg, thể tích 0,002 m³. Khối lượng riêng của nhôm là", en: "An aluminium block has a mass of 5.4 kg and a volume of 0.002 m³. Its density is" },
              chon: [{ vi: "2 700 kg/m³", en: "2 700 kg/m³" }, { vi: "10,8 kg/m³", en: "10.8 kg/m³" }, { vi: "270 kg/m³", en: "270 kg/m³" }],
              dung: 0,
              giai: { vi: "ρ = m/V = 5,4 / 0,002 = 2 700 kg/m³.", en: "ρ = m/V = 5.4 ÷ 0.002 = 2 700 kg/m³." }
            } } ],
          [ { bang: {
              dau: [{ vi: "Chất", en: "Substance" }, { vi: "ρ (kg/m³)", en: "ρ (kg/m³)" }],
              hang: [
                [{ vi: "Thuỷ ngân", en: "Mercury" }, { vi: "13 600", en: "13 600" }],
                [{ vi: "Sắt", en: "Iron" }, { vi: "7 800", en: "7 800" }],
                [{ vi: "Nhôm", en: "Aluminium" }, { vi: "2 700", en: "2 700" }],
                [{ vi: "Nước biển", en: "Sea water" }, { vi: "≈ 1 030", en: "≈ 1 030" }],
                [{ vi: "Nước", en: "Water" }, { vi: "1 000", en: "1 000" }],
                [{ vi: "Không khí (0 °C, 1 atm)", en: "Air (0 °C, 1 atm)" }, { vi: "≈ 1,29", en: "≈ 1.29" }]
              ]
            } } ]
        ] }
      ],
      giang: [
        ["Density tells us how much mass is in one cubic metre.", "Khối lượng riêng cho biết một mét khối chất có khối lượng bao nhiêu."],
        ["Density equals mass divided by volume. The unit is kilograms per cubic metre.", "Khối lượng riêng bằng khối lượng chia thể tích. Đơn vị là ki-lô-gam trên mét khối."],
        ["Iron has a much bigger density than water.", "Sắt có khối lượng riêng lớn hơn nước rất nhiều."]
      ],
      hoiGV: [
        ["What is the mass of one cubic metre of water?", "Một mét khối nước có khối lượng bao nhiêu?", "1 000 kg = 1 tonne (1 tấn)."],
        ["Change 13.6 g/cm³ into kg/m³.", "Đổi 13,6 g/cm³ ra kg/m³.", "13 600 kg/m³."]
      ],
      lenh: [["Copy the formula and the unit change.", "Chép công thức và cách đổi đơn vị."]],
      tu: [["volume", "/ˈvɒljuːm/", "thể tích"], ["cubic metre", "/ˈkjuːbɪk ˈmiːtə(r)/", "mét khối"], ["mercury", "/ˈmɜːkjəri/", "thuỷ ngân"], ["aluminium", "/ˌæləˈmɪniəm/", "nhôm"]],
      meo: "Theo PowerPoint của thầy: “I. Khối lượng riêng” (định nghĩa, công thức, đơn vị, chú ý 1 g/cm³ = 1 000 kg/m³). Công thức dựng lại theo SGK KNTT. Bảng giá trị theo trang bài học vl10-b34. Câu hỏi nhanh lấy từ Ví dụ 1 trang bài học (5,4 / 0,002 = 2 700 kg/m³)."
    },

    /* ===== 6. Phiếu học tập 1 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Khối lượng riêng", en: "Period 1 · I. Density" },
      tieu: { vi: "Phiếu học tập 1", en: "Worksheet 1" },
      khoi: [
        { p: { vi: "**Câu 1.** Tại sao khối lượng riêng của một chất lại phụ thuộc vào nhiệt độ?", en: "**Question 1.** Why does the density of a substance depend on temperature?" } },
        { p: { vi: "→ Từ ρ = m/V: với cùng khối lượng, ρ tỉ lệ nghịch với V. Thể tích của vật thay đổi theo nhiệt độ (nở ra khi nóng) nên khối lượng riêng phụ thuộc nhiệt độ.", en: "→ From ρ = m/V: for the same mass, ρ is inversely proportional to V. The volume changes with temperature (it expands when hot), so the density depends on temperature." } },
        { p: { vi: "**Câu 2.** Một hợp kim đồng và bạc có khối lượng riêng 10,3 g/cm³. Tính khối lượng bạc và đồng trong 100 g hợp kim. Biết khối lượng riêng của đồng 8,9 g/cm³, của bạc 10,4 g/cm³ (coi thể tích hợp kim bằng tổng thể tích hai kim loại).", en: "**Question 2.** A copper–silver alloy has a density of 10.3 g/cm³. Find the masses of silver and copper in 100 g of the alloy. Copper: 8.9 g/cm³; silver: 10.4 g/cm³ (take the alloy's volume as the sum of the two volumes)." } },
        { ds: [
          { vi: "Thể tích hợp kim: V = 100 / 10,3 ≈ 9,709 cm³.", en: "Volume of the alloy: V = 100 ÷ 10.3 ≈ 9.709 cm³." },
          { vi: "Gọi m₁ (đồng), m₂ (bạc): m₁ + m₂ = 100 (1); m₁/8,9 + m₂/10,4 = 9,709 (2).", en: "Let m₁ be copper and m₂ silver: m₁ + m₂ = 100 (1); m₁/8.9 + m₂/10.4 = 9.709 (2)." },
          { vi: "Giải hệ (1), (2): **m₁ ≈ 5,76 g** (đồng), **m₂ ≈ 94,24 g** (bạc).", en: "Solving (1) and (2): **m₁ ≈ 5.76 g** (copper), **m₂ ≈ 94.24 g** (silver)." }
        ], so: true }
      ],
      giang: [
        ["When something gets hot, its volume gets bigger, so its density gets smaller.", "Khi vật nóng lên, thể tích tăng nên khối lượng riêng giảm."],
        ["For the alloy, we write two equations: one for mass and one for volume.", "Với hợp kim, ta viết hai phương trình: một cho khối lượng, một cho thể tích."]
      ],
      hoiGV: [
        ["Check: is the alloy's density between 8.9 and 10.4 g/cm³?", "Kiểm tra: khối lượng riêng hợp kim có nằm giữa 8,9 và 10,4 g/cm³ không?", "Yes, 10.3 – close to silver, so it is mostly silver (gần bạc nên chủ yếu là bạc)."],
        ["Why does hot air rise?", "Vì sao không khí nóng bay lên?", "Its density is smaller than the cold air around it (khối lượng riêng nhỏ hơn)."]
      ],
      lenh: [["Solve the system of equations with your calculator.", "Giải hệ phương trình bằng máy tính cầm tay."]],
      tu: [["alloy", "/ˈælɔɪ/", "hợp kim"], ["copper", "/ˈkɒpə(r)/", "đồng"], ["silver", "/ˈsɪlvə(r)/", "bạc"], ["expand", "/ɪkˈspænd/", "nở ra"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập số 1 (câu 1 và câu 2; lời giải trong PowerPoint mất các phép tính). Đã giải lại: V = 9,7087 cm³; m₁ = 5,7605 g; m₂ = 94,2395 g; kiểm tra: 5,76/8,9 + 94,24/10,4 = 0,647 + 9,062 = 9,709 cm³ ✔."
    },

    /* ===== 7. Cấu trúc phân tử ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · Mở rộng theo phụ lục", en: "Period 1 · Extra (teaching plan)" },
      tieu: { vi: "Vì sao chất lỏng có thể tích xác định nhưng không có hình dạng riêng?", en: "Why does a liquid have a fixed volume but no shape of its own?" },
      khoi: [
        { hinh: "vl10-bai34/cau-truc-phan-tu.svg", w: 800, h: 380, alt: "Mô hình phân tử: chất rắn xếp sát, cố định; chất lỏng gần nhau, trượt qua nhau; chất khí xa nhau, chuyển động tự do",
          chu: { vi: "Mô hình sơ lược về sự sắp xếp phân tử trong chất rắn, lỏng, khí.", en: "A simple model of how particles are arranged in solids, liquids and gases." } },
        { cot: [
          [ { ds: [
              { vi: "Chất lỏng: các phân tử ở **gần nhau** (gần như chất rắn), lực tương tác khá mạnh → khó nén, **thể tích xác định**.", en: "Liquids: particles are **close together** (almost like solids) and attract quite strongly → hard to compress, **fixed volume**." },
              { vi: "Phân tử dao động quanh vị trí cân bằng **không cố định**, có thể trượt qua nhau → chất lỏng chảy, có **hình dạng của bình chứa**.", en: "Particles vibrate around positions that are **not fixed** and can slide past each other → liquids flow and take **the shape of the container**." },
              { vi: "Dự đoán: nhiệt độ tăng → phân tử chuyển động mạnh hơn, xa nhau hơn → thể tích tăng, ρ giảm. Kiểm chứng: đun nóng bình nước có ống nhỏ cắm qua nút, quan sát mực nước dâng.", en: "Prediction: higher temperature → particles move faster and further apart → volume increases, ρ falls. Test: heat a flask of water with a thin tube through the stopper and watch the level rise." }
            ] } ],
          [ { hoi: {
              cau: { vi: "Rót 200 mL nước từ cốc tròn sang chai vuông. Điều gì không đổi?", en: "You pour 200 mL of water from a round glass into a square bottle. What stays the same?" },
              chon: [{ vi: "Thể tích", en: "The volume" }, { vi: "Hình dạng", en: "The shape" }, { vi: "Cả hai đều thay đổi", en: "Both change" }],
              dung: 0,
              giai: { vi: "Chất lỏng giữ thể tích nhưng đổi hình dạng theo bình chứa.", en: "A liquid keeps its volume but takes the shape of its container." }
            } },
            { p: { vi: "Sản phẩm: infographic “Rắn – lỏng – khí” (sơ đồ số) trình bày trước lớp. **[3.1.NC1a]**", en: "Product: a “Solid – liquid – gas” infographic (a digital diagram) to present to the class. **[3.1.NC1a]**" } } ]
        ] }
      ],
      giang: [
        ["In a liquid, the particles are close together, but they can slide past each other.", "Trong chất lỏng, các phân tử ở gần nhau nhưng có thể trượt qua nhau."],
        ["So a liquid has a fixed volume, but it takes the shape of its container.", "Vì vậy chất lỏng có thể tích xác định nhưng có hình dạng của bình chứa."]
      ],
      hoiGV: [["Why is it hard to compress water but easy to compress air?", "Vì sao khó nén nước nhưng dễ nén không khí?", "Water particles are close; air particles are far apart (phân tử nước gần nhau, phân tử khí xa nhau)."]],
      lenh: [["Draw the three models in your notebook.", "Vẽ ba mô hình vào vở."]],
      tu: [["compress", "/kəmˈpres/", "nén"], ["container", "/kənˈteɪnə(r)/", "bình chứa"], ["slide past", "/slaɪd pɑːst/", "trượt qua"], ["vibrate", "/vaɪˈbreɪt/", "dao động"]],
      meo: "Theo phụ lục: Phụ lục I yêu cầu “giải thích nội dung cơ bản của thuyết động học phân tử về cấu trúc sơ lược của chất lỏng so với chất rắn và chất khí”, “vận dụng khoảng cách và tương tác phân tử để giải thích hình dạng và thể tích của chất lỏng”, “dự đoán mối quan hệ nhiệt độ, thể tích, áp suất… để đề xuất phương án kiểm chứng” – PowerPoint không có phần này nên soạn ngắn 1 slide (ôn kiến thức KHTN). Có thể giao infographic về nhà."
    },

    /* ===== 8. Áp lực ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · II. Áp lực và áp suất", en: "Period 1 · II. Pressing force and pressure" },
      tieu: { vi: "1. Áp lực – Phiếu học tập 2", en: "1. Pressing force – Worksheet 2" },
      khoi: [
        { ghiNho: [
          { vi: "**Áp lực** (F_N) là lực ép có phương vuông góc với mặt bị ép.", en: "A **pressing force** (F_N) is a force that pushes at right angles to a surface." }
        ] },
        { p: { vi: "**Câu 1 (Hình 34.2 SGK).** Tác dụng của áp lực phụ thuộc yếu tố nào? → Phụ thuộc **độ lớn áp lực** (vật càng nặng, tác dụng càng mạnh) và **diện tích bị ép** (cùng áp lực, diện tích càng lớn thì tác dụng càng yếu).", en: "**Question 1 (textbook Figure 34.2).** What does the effect of a pressing force depend on? → On **the size of the force** (a heavier object has a stronger effect) and on **the area pressed** (for the same force, a bigger area gives a weaker effect)." } },
        { p: { vi: "**Câu 2 (Hình 34.3 SGK).** Em bé kéo hộp đồ chơi trên sàn. Lực nào là lực đàn hồi, lực ma sát, áp lực?", en: "**Question 2 (textbook Figure 34.3).** A child pulls a toy box on the floor. Which force is an elastic force, a friction force, a pressing force?" } },
        { ds: [
          { vi: "a) Lực của chân em bé tác dụng lên sàn nhà → **lực ma sát**.", en: "a) The force of the child's feet on the floor → **friction**." },
          { vi: "b) Lực của tay em bé kéo hộp đồ chơi (qua sợi dây) → **lực đàn hồi**.", en: "b) The force of the child's hand pulling the box (through the string) → **elastic force**." },
          { vi: "c) Lực của hộp đồ chơi tác dụng lên sàn nhà → **áp lực**.", en: "c) The force of the toy box on the floor → **pressing force**." }
        ] }
      ],
      giang: [
        ["A pressing force pushes at right angles to a surface.", "Áp lực là lực ép vuông góc với mặt bị ép."],
        ["The box pushes down on the floor. That is a pressing force.", "Hộp đè xuống sàn. Đó là áp lực."]
      ],
      hoiGV: [
        ["Is the weight of a book on a table a pressing force on the table?", "Trọng lượng quyển sách có phải áp lực lên bàn không?", "The book's force on the table is (lực sách ép lên bàn mới là áp lực; nó bằng trọng lượng khi bàn nằm ngang)."]
      ],
      lenh: [["Work in pairs. Answer Worksheet 2.", "Làm theo cặp. Trả lời phiếu học tập 2."]],
      tu: [["pressing force", "/ˈpresɪŋ fɔːs/", "áp lực"], ["surface", "/ˈsɜːfɪs/", "bề mặt"], ["area", "/ˈeəriə/", "diện tích"]],
      meo: "Theo PowerPoint của thầy: Phiếu học tập số 2 (câu 1, câu 2) và “II.1. Áp lực” (khái niệm, các yếu tố). PowerPoint viết “độ mạnh của áp lực phụ thuộc vào khối lượng và diện tích bề mặt tiếp xúc”; ở đây diễn đạt chính xác hơn là “tác dụng của áp lực”. Câu 2a ghi theo PowerPoint (lực ma sát); có thể nói thêm chân em bé đồng thời ép lên sàn."
    },

    /* ===== 9. Áp suất, PHT 3 câu 1–2 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · II. Áp lực và áp suất", en: "Period 1 · II. Pressing force and pressure" },
      tieu: { vi: "2. Áp suất – Phiếu học tập 3", en: "2. Pressure – Worksheet 3" },
      khoi: [
        { ghiNho: [
          { vi: "**Áp suất** đặc trưng cho tác dụng của áp lực: **p = F_N / S**. F_N: áp lực (N); S: diện tích mặt bị ép (m²).", en: "**Pressure** describes the effect of a pressing force: **p = F_N / S**. F_N: pressing force (N); S: area pressed (m²)." },
          { vi: "Đơn vị: **paxcan (Pa)**, 1 Pa = 1 N/m². Ngoài ra: 1 atm = 1,013·10⁵ Pa.", en: "Unit: the **pascal (Pa)**, 1 Pa = 1 N/m². Also: 1 atm = 1.013 × 10⁵ Pa." }
        ] },
        { ds: [
          { vi: "**Câu 1.** Vì sao xe tăng nặng hơn ô tô nhiều lần vẫn chạy được trên đất bùn, còn ô tô bị sa lầy? → Bánh xích to rộng, diện tích tiếp xúc lớn hơn nhiều so với bánh ô tô → **áp suất lên mặt đất nhỏ** → xe tăng không lún.", en: "**Question 1.** Why can a tank, many times heavier than a car, drive on mud while the car gets stuck? → Its wide tracks touch a much bigger area than car tyres → **lower pressure on the ground** → the tank does not sink." },
          { vi: "**Câu 2.** Xẻng A (lưỡi rộng, bằng) và xẻng B (lưỡi nhọn): xẻng A diện tích tiếp xúc lớn → áp suất nhỏ → dùng để **xúc đất**; xẻng B diện tích nhỏ → áp suất lớn → dùng để **xén (cắt) đất**.", en: "**Question 2.** Spade A (wide, flat) and spade B (pointed): A touches a big area → low pressure → good for **scooping soil**; B touches a small area → high pressure → good for **cutting into soil**." }
        ] },
        { hoi: {
          cau: { vi: "Muốn tăng áp suất (ví dụ mài dao) ta làm thế nào?", en: "How do we increase pressure (for example, when we sharpen a knife)?" },
          chon: [{ vi: "Giảm diện tích bị ép", en: "Make the area smaller" }, { vi: "Tăng diện tích bị ép", en: "Make the area bigger" }],
          dung: 0,
          giai: { vi: "p = F/S: cùng lực, S nhỏ thì p lớn – lưỡi dao sắc, mũi đinh nhọn.", en: "p = F/S: for the same force, a smaller S gives a bigger p – sharp knives, pointed nails." }
        } }
      ],
      giang: [
        ["Pressure is force divided by area. The unit is the pascal.", "Áp suất bằng lực chia diện tích. Đơn vị là paxcan."],
        ["A tank has wide tracks, so its pressure on the mud is small.", "Xe tăng có bánh xích rộng nên áp suất lên bùn nhỏ."],
        ["A sharp knife has a tiny area, so its pressure is very big.", "Dao sắc có diện tích rất nhỏ nên áp suất rất lớn."]
      ],
      hoiGV: [["Why do houses have wide foundations?", "Vì sao móng nhà được làm rộng?", "To reduce the pressure on the ground (giảm áp suất lên nền đất)."]],
      lenh: [["Give one example of increasing pressure and one of reducing it.", "Cho một ví dụ tăng áp suất và một ví dụ giảm áp suất."]],
      tu: [["pascal", "/ˈpæskl/", "paxcan (Pa)"], ["tank tracks", "/tæŋk træks/", "bánh xích xe tăng"], ["spade", "/speɪd/", "cái xẻng"], ["foundation", "/faʊnˈdeɪʃn/", "móng nhà"]],
      meo: "Theo PowerPoint của thầy: “II.2. Áp suất” (p = F_N/S, đơn vị Pa) và Phiếu học tập số 3, câu 1 (xe tăng – Hình 34.5), câu 2 (hai xẻng – Hình 34.6, đáp án: A xúc đất, B xén đất). Hình SGK không có trên trang; thầy/cô cho học sinh mở SGK."
    },

    /* ===== 10. PHT 3 câu 3 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · II. Áp lực và áp suất", en: "Period 1 · II. Pressing force and pressure" },
      tieu: { vi: "Phiếu học tập 3, câu 3: Áp suất của người lên mặt đất", en: "Worksheet 3, Question 3: The pressure of a person on the ground" },
      khoi: [
        { p: { vi: "Một người nặng 50 kg đứng trên mặt đất nằm ngang. Diện tích tiếp xúc của mỗi bàn chân với đất là 0,015 m². Tính áp suất người đó tác dụng lên mặt đất khi: a) đứng cả hai chân; b) đứng một chân (g = 10 m/s²).", en: "A 50 kg person stands on flat ground. Each foot touches 0.015 m² of ground. Find the pressure on the ground when the person stands a) on both feet; b) on one foot (g = 10 m/s²)." } },
        { ds: [
          { vi: "Đứng trên mặt ngang: áp lực bằng trọng lực: F_N = P = m·g = 50 · 10 = 500 N.", en: "On flat ground, the pressing force equals the weight: F_N = P = m·g = 50 × 10 = 500 N." },
          { vi: "a) Hai chân: S = 2 · 0,015 = 0,03 m² → p = 500 / 0,03 ≈ **16 667 Pa ≈ 1,67·10⁴ Pa**.", en: "a) Both feet: S = 2 × 0.015 = 0.03 m² → p = 500 ÷ 0.03 ≈ **16 667 Pa ≈ 1.67 × 10⁴ Pa**." },
          { vi: "b) Một chân: S = 0,015 m² → p = 500 / 0,015 ≈ **33 333 Pa ≈ 3,33·10⁴ Pa** (gấp đôi).", en: "b) One foot: S = 0.015 m² → p = 500 ÷ 0.015 ≈ **33 333 Pa ≈ 3.33 × 10⁴ Pa** (twice as much)." }
        ], so: true },
        { hoi: {
          cau: { vi: "Đi qua lớp băng mỏng trên hồ, cách nào an toàn hơn?", en: "To cross thin ice on a lake, which is safer?" },
          chon: [{ vi: "Nằm bò ra để tăng diện tích tiếp xúc", en: "Lie down and crawl to spread your weight" }, { vi: "Nhảy lò cò một chân", en: "Hop on one foot" }],
          dung: 0,
          giai: { vi: "Cùng áp lực, diện tích lớn hơn → áp suất nhỏ hơn → băng ít bị vỡ.", en: "Same force, bigger area → smaller pressure → the ice is less likely to break." }
        } }
      ],
      giang: [
        ["When you stand on one foot, the area is half, so the pressure is twice as big.", "Khi đứng một chân, diện tích giảm một nửa nên áp suất gấp đôi."],
        ["Pressure is in pascals. Change the area to square metres first.", "Áp suất tính bằng paxcan. Đổi diện tích ra mét vuông trước."]
      ],
      hoiGV: [["Why do snowshoes or wide boots help people walk on soft ground?", "Vì sao giày đi tuyết, ủng đế rộng giúp đi trên đất mềm?", "Bigger area → smaller pressure (diện tích lớn, áp suất nhỏ)."]],
      lenh: [["Write the given data and the question first.", "Ghi tóm tắt (cho biết, hỏi) trước."]],
      tu: [["square metre", "/skweə ˈmiːtə(r)/", "mét vuông"], ["sink", "/sɪŋk/", "lún, chìm"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập số 3 câu 3 (có bảng “Cho biết – Hỏi”; F_N = 500 N). Đã tính lại: 500/0,03 = 16 666,7 Pa; 500/0,015 = 33 333,3 Pa. Hết tiết 1 ở slide này."
    },

    /* ===== 11. Sự tồn tại áp suất chất lỏng ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · III. Áp suất chất lỏng", en: "Period 2 · III. Liquid pressure" },
      tieu: { vi: "1. Sự tồn tại của áp suất chất lỏng – Phiếu học tập 4", en: "1. Liquids exert pressure – Worksheet 4" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Câu 1.** Dựa vào thí nghiệm bình cầu có các lỗ nhỏ ở thành bình (Hình 34.7 SGK), nói về sự tồn tại và đặc điểm của áp suất chất lỏng so với áp suất của vật rắn.", en: "**Question 1.** Use the experiment with a round flask with small holes (textbook Figure 34.7) to talk about liquid pressure and how it differs from the pressure of a solid." } },
            { ghiNho: [
              { vi: "Chất lỏng gây áp suất **theo mọi phương** lên đáy bình, thành bình và các vật ở trong lòng nó.", en: "A liquid exerts pressure **in all directions** on the bottom and walls of its container and on objects in it." },
              { vi: "Khác vật rắn: vật rắn chỉ gây áp suất theo phương của áp lực (do trọng lượng); áp suất chất lỏng do cả trọng lượng và chuyển động của các phân tử chất lỏng.", en: "Unlike a solid: a solid presses only along its force (because of its weight); liquid pressure comes from both the weight and the motion of the liquid's particles." }
            ] } ],
          [ { hinh: "vl10-bai34/binh-cau-lo.svg", w: 560, h: 440, alt: "Bình cầu chứa nước có nhiều lỗ nhỏ; ấn pít-tông, nước phun ra theo mọi hướng",
              chu: { vi: "Ấn pít-tông: nước phun ra từ mọi lỗ, theo mọi hướng.", en: "Push the piston: water squirts out of every hole, in every direction." } } ]
        ] }
      ],
      giang: [
        ["Look at the flask. Water comes out of all the holes, up, down and sideways.", "Nhìn bình cầu. Nước phun ra từ mọi lỗ, lên, xuống và sang ngang."],
        ["So a liquid pushes in all directions.", "Vậy chất lỏng ép theo mọi hướng."],
        ["A solid block only pushes down on the table.", "Một khối rắn chỉ ép xuống mặt bàn."]
      ],
      hoiGV: [["Why does a water bottle with a hole near the bottom squirt water sideways?", "Vì sao chai nước thủng lỗ gần đáy lại phun nước sang ngang?", "Liquid pressure acts on the walls too (áp suất chất lỏng tác dụng cả lên thành bình)."]],
      lenh: [["Make three holes in a plastic bottle at home and try it.", "Về nhà đục ba lỗ trên chai nhựa và thử."]],
      tu: [["flask", "/flɑːsk/", "bình cầu"], ["squirt", "/skwɜːt/", "phun ra"], ["in all directions", "/ɪn ɔːl dəˈrekʃnz/", "theo mọi hướng"]],
      meo: "Theo PowerPoint của thầy: Phiếu học tập số 4 câu 1 và “III.1. Sự tồn tại của áp suất chất lỏng”. Hình bình cầu vẽ lại (sơ đồ). Có thể làm nhanh bằng chai nhựa đục lỗ (nhắc giữ vệ sinh lớp)."
    },

    /* ===== 12. Công thức p = ρgh ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Áp suất chất lỏng", en: "Period 2 · III. Liquid pressure" },
      tieu: { vi: "2. Công thức tính áp suất chất lỏng", en: "2. The formula for liquid pressure" },
      khoi: [
        { cot: [
          [ { p: { vi: "**PHT 4, câu 2.** Khối chất lỏng đứng yên, khối lượng riêng ρ, hình trụ diện tích đáy S, chiều cao h. Chứng minh áp suất lên đáy bình là p = ρ·g·h.", en: "**Worksheet 4, Question 2.** A column of liquid at rest has density ρ, base area S and height h. Show that the pressure on the bottom is p = ρ·g·h." } },
            { ds: [
              { vi: "Thể tích: V = S·h → khối lượng m = ρ·V = ρ·S·h.", en: "Volume: V = S·h → mass m = ρ·V = ρ·S·h." },
              { vi: "Trọng lượng (bằng áp lực lên đáy): P = m·g = ρ·S·h·g.", en: "Weight (the pressing force on the bottom): P = m·g = ρ·S·h·g." },
              { vi: "Áp suất: p = P / S = **ρ·g·h**.", en: "Pressure: p = P / S = **ρ·g·h**." }
            ], so: true },
            { p: { vi: "ρ: khối lượng riêng chất lỏng (kg/m³); g: gia tốc trọng trường (m/s²); h: độ sâu tính từ mặt thoáng (m); p: Pa.", en: "ρ: density of the liquid (kg/m³); g: acceleration due to gravity (m/s²); h: depth below the free surface (m); p: Pa." } },
            { hoi: {
              cau: { vi: "Áp suất do nước gây ra ở độ sâu 10 m là (ρ = 1 000 kg/m³, g = 9,8 m/s²)", en: "The pressure caused by water at a depth of 10 m is (ρ = 1 000 kg/m³, g = 9.8 m/s²)" },
              chon: [{ vi: "98 000 Pa", en: "98 000 Pa" }, { vi: "9 800 Pa", en: "9 800 Pa" }, { vi: "980 Pa", en: "980 Pa" }],
              dung: 0,
              giai: { vi: "p = ρgh = 1 000 · 9,8 · 10 = 98 000 Pa (gần bằng 1 atm).", en: "p = ρgh = 1 000 × 9.8 × 10 = 98 000 Pa (close to 1 atm)." }
            } } ],
          [ { hinh: "vl10-bai34/cot-chat-long.svg", w: 560, h: 440, alt: "Cột chất lỏng hình trụ diện tích đáy S, chiều cao h trong bình; trọng lượng P đè lên đáy S",
              chu: { vi: "Trọng lượng cột chất lỏng đè lên diện tích S.", en: "The weight of the liquid column presses on the area S." } } ]
        ] }
      ],
      giang: [
        ["Imagine a column of liquid. Its weight presses on the bottom.", "Hãy tưởng tượng một cột chất lỏng. Trọng lượng của nó đè lên đáy."],
        ["Divide the weight by the area. The area cancels out. We get p equals rho g h.", "Chia trọng lượng cho diện tích. Diện tích triệt tiêu. Ta được p bằng rô g h."],
        ["Liquid pressure depends only on the density and the depth.", "Áp suất chất lỏng chỉ phụ thuộc khối lượng riêng và độ sâu."]
      ],
      hoiGV: [["Does the pressure depend on the area S?", "Áp suất có phụ thuộc diện tích S không?", "No – S cancels out (không, S bị triệt tiêu)."]],
      lenh: [["Do the proof in your notebook, step by step.", "Chứng minh từng bước vào vở."]],
      tu: [["free surface", "/friː ˈsɜːfɪs/", "mặt thoáng"], ["column", "/ˈkɒləm/", "cột"], ["cancel out", "/ˈkænsl aʊt/", "triệt tiêu"]],
      meo: "Theo PowerPoint của thầy: Phiếu học tập số 4 câu 2 (chứng minh p = ρgh, giải thích các đại lượng) và “III.2. Công thức tính áp suất của chất lỏng”. Công thức dựng lại theo SGK KNTT."
    },

    /* ===== 13. Phương trình cơ bản ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Áp suất chất lỏng", en: "Period 2 · III. Liquid pressure" },
      tieu: { vi: "3. Phương trình cơ bản của chất lưu đứng yên", en: "3. The basic equation for a fluid at rest" },
      khoi: [
        { cot: [
          [ { ghiNho: [
              { vi: "Áp suất tại độ sâu h: **p = p_a + ρ·g·h** (p_a: áp suất khí quyển trên mặt thoáng).", en: "Pressure at depth h: **p = p_a + ρ·g·h** (p_a: atmospheric pressure on the free surface)." },
              { vi: "Hai điểm chênh lệch độ sâu Δh: **Δp = ρ·g·Δh**. Các điểm cùng độ sâu có áp suất bằng nhau.", en: "Two points with a depth difference Δh: **Δp = ρ·g·Δh**. Points at the same depth have the same pressure." }
            ] },
            { p: { vi: "**Ví dụ:** thợ lặn ở độ sâu 20 m dưới nước biển (ρ = 1 030 kg/m³, p_a = 1,013·10⁵ Pa, g = 9,8 m/s²): p = 1,013·10⁵ + 1 030 · 9,8 · 20 = 101 300 + 201 880 = **303 180 Pa ≈ 3,03·10⁵ Pa** (khoảng 3 atm).", en: "**Example:** a diver 20 m under the sea (ρ = 1 030 kg/m³, p_a = 1.013 × 10⁵ Pa, g = 9.8 m/s²): p = 1.013 × 10⁵ + 1 030 × 9.8 × 20 = 101 300 + 201 880 = **303 180 Pa ≈ 3.03 × 10⁵ Pa** (about 3 atm)." } },
            { hoi: {
              cau: { vi: "Điểm B sâu hơn điểm A 2 m trong nước (ρ = 1 000 kg/m³, g = 9,8 m/s²). Áp suất tại B lớn hơn tại A", en: "Point B is 2 m deeper than point A in water (ρ = 1 000 kg/m³, g = 9.8 m/s²). The pressure at B is bigger than at A by" },
              chon: [{ vi: "19 600 Pa", en: "19 600 Pa" }, { vi: "2 000 Pa", en: "2 000 Pa" }, { vi: "1,013·10⁵ Pa", en: "1.013 × 10⁵ Pa" }],
              dung: 0,
              giai: { vi: "Δp = ρgΔh = 1 000 · 9,8 · 2 = 19 600 Pa.", en: "Δp = ρgΔh = 1 000 × 9.8 × 2 = 19 600 Pa." }
            } } ],
          [ { hinh: "../bai/hinh/vl10-b34-ap-suat-do-sau.svg", w: 520, h: 430, alt: "Bình nước: mặt thoáng chịu áp suất khí quyển pa; điểm A ở độ sâu h có p = pa + rho g h; mũi tên áp suất lên thành bình dài dần theo độ sâu",
              chu: { vi: "Càng xuống sâu, áp suất chất lỏng càng lớn.", en: "The deeper you go, the bigger the liquid pressure." } } ]
        ] }
      ],
      giang: [
        ["The air also presses on the surface of the water. We add the atmospheric pressure.", "Không khí cũng ép lên mặt nước. Ta cộng thêm áp suất khí quyển."],
        ["Every ten metres of water adds about one atmosphere.", "Cứ mỗi mười mét nước, áp suất tăng thêm khoảng một atmôtphe."]
      ],
      hoiGV: [["Why do divers come up slowly?", "Vì sao thợ lặn phải nổi lên từ từ?", "The pressure changes a lot; the body needs time to adjust (áp suất thay đổi lớn, cơ thể cần thời gian thích nghi)."]],
      lenh: [["Say the equation aloud: p equals p a plus rho g h.", "Đọc to: p bằng p a cộng rô g h."]],
      tu: [["atmospheric pressure", "/ˌætməsˈferɪk ˈpreʃə(r)/", "áp suất khí quyển"], ["fluid", "/ˈfluːɪd/", "chất lưu"], ["diver", "/ˈdaɪvə(r)/", "thợ lặn"]],
      meo: "Theo PowerPoint của thầy: “III.2” (p_a là áp suất khí quyển) và “III.3. Phương trình cơ bản của chất lưu đứng yên” (công thức mất khi đọc, dựng lại theo SGK KNTT). Ví dụ thợ lặn theo trang bài học vl10-b34, đã tính lại: 1030·9,8·20 = 201 880 Pa; tổng 303 180 Pa."
    },

    /* ===== 14. PHT 5 câu 1: khối lập phương ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · III. Áp suất chất lỏng", en: "Period 2 · III. Liquid pressure" },
      tieu: { vi: "Phiếu học tập 5, câu 1: Khối lập phương chìm trong nước", en: "Worksheet 5, Question 1: A cube partly under water" },
      khoi: [
        { p: { vi: "Khối lập phương cạnh 0,30 m chìm 2/3 trong nước (ρ = 1 000 kg/m³, g = 10 m/s²). Tính áp suất của nước lên mặt dưới khối lập phương; xác định phương, chiều, độ lớn của lực do áp suất này gây ra.", en: "A cube with sides of 0.30 m floats with 2/3 of it under water (ρ = 1 000 kg/m³, g = 10 m/s²). Find the water pressure on its bottom face, and the direction and size of the force from this pressure." } },
        { ds: [
          { vi: "Độ sâu mặt dưới: h = 2/3 · 0,30 = 0,20 m.", en: "Depth of the bottom face: h = 2/3 × 0.30 = 0.20 m." },
          { vi: "Áp suất do nước gây ra: p = ρ·g·h = 1 000 · 10 · 0,2 = **2 000 Pa**.", en: "Pressure caused by the water: p = ρ·g·h = 1 000 × 10 × 0.2 = **2 000 Pa**." },
          { vi: "Lực: phương **thẳng đứng**, chiều **từ dưới lên**, độ lớn F = p·S = 2 000 · 0,3 · 0,3 = **180 N** – chính là lực đẩy Archimedes: F_A = ρ·g·V = 1 000 · 10 · (0,3 · 0,3 · 0,2) = 180 N.", en: "Force: **vertical**, **upwards**, size F = p·S = 2 000 × 0.3 × 0.3 = **180 N** – this is the buoyant force: F_A = ρ·g·V = 1 000 × 10 × (0.3 × 0.3 × 0.2) = 180 N." }
        ], so: true },
        { hoi: {
          cau: { vi: "Nếu khối lập phương chìm sâu hơn (3/4 cạnh) thì áp suất lên mặt dưới", en: "If the cube sinks deeper (3/4 of its side), the pressure on its bottom face" },
          chon: [{ vi: "tăng", en: "increases" }, { vi: "giảm", en: "decreases" }, { vi: "không đổi", en: "stays the same" }],
          dung: 0,
          giai: { vi: "h lớn hơn → p = ρgh lớn hơn (h = 0,225 m → p = 2 250 Pa).", en: "Bigger h → bigger p = ρgh (h = 0.225 m → p = 2 250 Pa)." }
        } }
      ],
      giang: [
        ["Two thirds of the cube is under water, so the bottom is twenty centimetres deep.", "Hai phần ba khối chìm trong nước nên mặt dưới ở sâu 20 cm."],
        ["The water pushes the bottom face up. This force is the buoyant force.", "Nước đẩy mặt dưới lên. Lực này là lực đẩy Archimedes."]
      ],
      hoiGV: [["Why does the water push up on the bottom face?", "Vì sao nước đẩy mặt dưới lên trên?", "Liquid pressure acts in all directions, so also upwards (áp suất chất lỏng tác dụng theo mọi hướng)."]],
      lenh: [["Write the given data first.", "Ghi tóm tắt đề trước."]],
      tu: [["cube", "/kjuːb/", "khối lập phương"], ["buoyant force", "/ˈbɔɪənt fɔːs/", "lực đẩy Archimedes"], ["upwards", "/ˈʌpwədz/", "hướng lên"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập số 5 câu 1 (lời giải PowerPoint: 2 000 Pa; lực đẩy Archimedes 180 N, thẳng đứng, từ dưới lên; PowerPoint dùng g = 10 m/s²). Đã tính lại; câu hỏi nhanh: 1 000·10·0,225 = 2 250 Pa."
    },

    /* ===== 15. Kiểm chứng p = ρgh ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · III. Áp suất chất lỏng", en: "Period 2 · III. Liquid pressure" },
      tieu: { vi: "Phiếu học tập 5, câu 2 và Hoạt động trải nghiệm: Kiểm chứng p = ρgh", en: "Worksheet 5, Question 2 and a hands-on task: Check p = ρgh" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Phương án 1 (Hình 34.9 SGK):** ống thuỷ tinh (biết bán kính), sợi dây, đĩa nhựa tròn, bình chia độ.", en: "**Plan 1 (textbook Figure 34.9):** a glass tube (known radius), a string, a round plastic disc, a measuring cylinder." } },
            { ds: [
              { vi: "Đổ chất lỏng vào bình chia độ, ghi thể tích V₁.", en: "Pour liquid into the measuring cylinder; record V₁." },
              { vi: "Thả hệ ống + đĩa vào bình, ghi V₂ → thể tích chiếm chỗ V = V₂ − V₁.", en: "Put the tube and disc into the cylinder; record V₂ → displaced volume V = V₂ − V₁." },
              { vi: "Đo chiều cao h của phần ống chìm trong nước.", en: "Measure the depth h of the part of the tube under water." },
              { vi: "Tính lực đẩy F_A = ρ·g·V, rồi áp suất dưới đĩa p = F_A / S.", en: "Find the buoyant force F_A = ρ·g·V, then the pressure under the disc p = F_A / S." },
              { vi: "So sánh với p = ρ·g·h → hai kết quả trùng nhau (trong sai số).", en: "Compare with p = ρ·g·h → the two results agree (within errors)." }
            ], so: true } ],
          [ { p: { vi: "**Phương án 2 (Hoạt động trải nghiệm):** giá treo chỉnh được độ cao, lực kế, quả nặng, bình chia độ.", en: "**Plan 2 (hands-on task):** a stand with adjustable height, a force meter, a mass, a measuring cylinder." } },
            { ds: [
              { vi: "Treo quả nặng vào lực kế, nhúng chìm hoàn toàn ở độ sâu h; ghi số chỉ lực kế và h.", en: "Hang the mass on the force meter and put it fully under water at depth h; record the reading and h." },
              { vi: "Nâng giá treo lên (quả nặng vẫn chìm hoàn toàn), đọc lại số chỉ ở độ sâu h′.", en: "Raise the stand (the mass is still fully under water) and read the meter at depth h′." },
              { vi: "Dùng phương trình cơ bản của chất lưu đứng yên để giải thích kết quả.", en: "Use the basic equation for a fluid at rest to explain the result." }
            ] } ]
        ] }
      ],
      giang: [
        ["Scientists always test a formula with an experiment.", "Nhà khoa học luôn kiểm chứng công thức bằng thí nghiệm."],
        ["In plan two, the reading does not change when the mass is fully under water at a different depth.", "Ở phương án 2, số chỉ lực kế không đổi khi quả nặng chìm hoàn toàn ở độ sâu khác."]
      ],
      hoiGV: [["In plan 2, why does the reading stay the same at different depths?", "Ở phương án 2, vì sao số chỉ lực kế không đổi ở các độ sâu khác nhau?", "The pressure difference between the top and bottom of the mass is ρgΔh, with the same Δh (chênh lệch áp suất trên – dưới không đổi)."]],
      lenh: [["In groups, choose one plan and list the equipment.", "Theo nhóm, chọn một phương án và liệt kê dụng cụ."]],
      tu: [["measuring cylinder", "/ˈmeʒərɪŋ ˈsɪlɪndə(r)/", "bình chia độ"], ["displaced volume", "/dɪsˈpleɪst ˈvɒljuːm/", "thể tích bị chiếm chỗ"], ["stand", "/stænd/", "giá đỡ"]],
      meo: "Theo PowerPoint của thầy: Phiếu học tập số 5 câu 2 (các bước kiểm chứng bằng ống thuỷ tinh và đĩa nhựa) và “Hoạt động trải nghiệm” (lực kế, quả nặng, giá treo – đo ở hai độ sâu). Đáp ứng yêu cầu Phụ lục I “đề xuất thiết kế mô hình minh hoạ áp suất chất lỏng”. Nếu thiếu giờ: chỉ thảo luận phương án, giao nhóm làm và báo cáo bằng ảnh ở nhà."
    },

    /* ===== 16. Bình thông nhau ===== */
    {
      phut: 2,
      hd: { vi: "Tiết 2 · III. Áp suất chất lỏng", en: "Period 2 · III. Liquid pressure" },
      tieu: { vi: "Áp suất không phụ thuộc hình dạng bình – Bình thông nhau", en: "Pressure does not depend on the shape of the container – Communicating vessels" },
      khoi: [
        { cot: [
          [ { ds: [
              { vi: "Theo p = p_a + ρgh, áp suất chỉ phụ thuộc ρ và độ sâu h, **không phụ thuộc hình dạng bình**.", en: "From p = p_a + ρgh, the pressure depends only on ρ and the depth h, **not on the shape of the container**." },
              { vi: "**Bình thông nhau** chứa cùng một chất lỏng đứng yên: mặt thoáng ở các nhánh nằm trên **cùng một mặt phẳng ngang**.", en: "In **communicating vessels** with one liquid at rest, the free surfaces in all branches are at **the same horizontal level**." },
              { vi: "Ứng dụng: vòi ấm và thân ấm, ống thuỷ của thợ xây, tháp nước.", en: "Uses: a kettle and its spout, a builder's water level tube, water towers." }
            ] } ],
          [ { hinh: "../bai/hinh/vl10-b34-binh-thong-nhau.svg", w: 520, h: 420, alt: "Bình thông nhau ba nhánh khác hình dạng; mặt thoáng cùng độ cao; ba điểm A, B, C cùng độ sâu có áp suất bằng nhau",
              chu: { vi: "p_A = p_B = p_C: cùng độ sâu thì cùng áp suất.", en: "p_A = p_B = p_C: same depth, same pressure." } } ]
        ] }
      ],
      giang: [
        ["In communicating vessels, the water level is the same in every branch.", "Trong bình thông nhau, mực nước ở mọi nhánh bằng nhau."],
        ["The shape of the branch does not matter.", "Hình dạng của nhánh không quan trọng."]
      ],
      hoiGV: [["Why is the spout of a kettle as high as the top of the kettle?", "Vì sao vòi ấm phải cao bằng miệng ấm?", "If it were lower, water would spill out of the spout (mực nước trong vòi bằng trong ấm)."]],
      lenh: [["Look at points A, B and C. Compare their pressures.", "Nhìn ba điểm A, B, C. So sánh áp suất."]],
      tu: [["communicating vessels", "/kəˈmjuːnɪkeɪtɪŋ ˈveslz/", "bình thông nhau"], ["spout", "/spaʊt/", "vòi (ấm)"], ["level", "/ˈlevl/", "mực, độ cao"]],
      meo: "Theo SGK KNTT và trang bài học vl10-b34 (mục “Áp suất chất lỏng không phụ thuộc hình dạng bình”, bình thông nhau). PowerPoint không có slide riêng; trình bày nhanh 2 phút."
    },

    /* ===== 17. Năng lực số ===== */
    {
      phut: 4,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Hoạt động: Tìm tư liệu và khảo sát áp suất bằng mô phỏng", en: "Activity: Search for resources and explore pressure with a simulation" },
      khoi: [
        { cot: [
          [ { ds: [
              { vi: "Tìm tư liệu về máy nâng thuỷ lực, tàu ngầm: dùng từ khoá cụ thể (“hydraulic lift how it works”, “tàu ngầm áp suất độ sâu”), lọc theo loại (hình ảnh, video), ưu tiên nguồn giáo dục, khoa học; ghi lại nguồn. **[1.1.NC1b]**", en: "Search for hydraulic lifts and submarines: use exact keywords (“hydraulic lift how it works”), filter by type (images, videos), prefer educational and science sources, and write down the source. **[1.1.NC1b]**" },
              { vi: "Mở một mô phỏng áp suất chất lỏng (ví dụ PhET “Under Pressure”): đặt áp kế ở độ sâu 1 m, 2 m, 3 m với nước, rồi đổi chất lỏng; ghi bảng p theo h. **[5.2.NC1b]**", en: "Open a liquid-pressure simulation (for example PhET “Under Pressure”): put the pressure gauge at 1 m, 2 m, 3 m in water, then change the liquid; record p against h. **[5.2.NC1b]**" },
              { vi: "So sánh Δp mỗi mét với ρ·g: nước ≈ 9 800 Pa/m. Dự đoán trước, rồi kiểm chứng bằng mô phỏng.", en: "Compare Δp per metre with ρ·g: water ≈ 9 800 Pa/m. Predict first, then check with the simulation." }
            ], so: true } ],
          [ { bang: {
              dau: [{ vi: "h (m)", en: "h (m)" }, { vi: "ρgh – nước (Pa)", en: "ρgh – water (Pa)" }, { vi: "ρgh – ρ = 1 400 kg/m³ (Pa)", en: "ρgh – ρ = 1 400 kg/m³ (Pa)" }],
              hang: [
                [{ vi: "1", en: "1" }, { vi: "9 800", en: "9 800" }, { vi: "13 720", en: "13 720" }],
                [{ vi: "2", en: "2" }, { vi: "19 600", en: "19 600" }, { vi: "27 440", en: "27 440" }],
                [{ vi: "3", en: "3" }, { vi: "29 400", en: "29 400" }, { vi: "41 160", en: "41 160" }]
              ]
            } },
            { p: { vi: "Giá trị lí thuyết (g = 9,8 m/s²) để so với số đọc mô phỏng; mô phỏng hiển thị p = p_a + ρgh nên cần trừ p_a.", en: "Theory values (g = 9.8 m/s²) to compare with the simulation; the simulation shows p = p_a + ρgh, so subtract p_a." } } ]
        ] }
      ],
      giang: [
        ["Use good keywords and check the source of every picture or video.", "Dùng từ khoá tốt và kiểm tra nguồn của mỗi hình, video."],
        ["In the simulation, go down one metre at a time and read the pressure.", "Trong mô phỏng, mỗi lần xuống sâu một mét rồi đọc áp suất."],
        ["Does the pressure go up by the same amount each metre?", "Áp suất có tăng thêm một lượng như nhau sau mỗi mét không?"]
      ],
      hoiGV: [
        ["Which liquid gives a bigger pressure at the same depth?", "Ở cùng độ sâu, chất lỏng nào gây áp suất lớn hơn?", "The denser one (chất lỏng có ρ lớn hơn)."],
        ["How do you know a website is reliable?", "Làm sao biết một trang web đáng tin cậy?", "Known organisation, author, date, references (tổ chức uy tín, tác giả, ngày đăng, nguồn trích dẫn)."]
      ],
      lenh: [["Write the source under each picture you use.", "Ghi nguồn dưới mỗi hình em dùng."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khoá"], ["filter", "/ˈfɪltə(r)/", "lọc"], ["pressure gauge", "/ˈpreʃə ɡeɪdʒ/", "áp kế"], ["source", "/sɔːs/", "nguồn"]],
      meo: "Hoạt động theo năng lực số của Phụ lục I/III (1.1.NC1b: tìm kiếm, lọc tư liệu máy nâng thuỷ lực, tàu ngầm; 5.2.NC1b: phần mềm mô phỏng khảo sát áp suất theo độ sâu và khối lượng riêng, kiểm chứng dự đoán). Mô phỏng PhET “Under Pressure” đã có trên trang bài học vl10-b34 (không chèn liên kết ở đây). Không có mạng: học sinh tính bảng lí thuyết và vẽ đồ thị p theo h trên giấy. Đã tính lại: 1 000·9,8·h và 1 400·9,8·h."
    },

    /* ===== 18. AI ===== */
    {
      phut: 4,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "AI, cảm biến áp suất và an toàn đập thuỷ điện", en: "AI, pressure sensors and dam safety" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Quy trình phát triển AI dự báo lũ, tràn đập [NLc]:**", en: "**How an AI for flood and overflow forecasts is built [NLc]:**" } },
            { ds: [
              { vi: "**Thu thập dữ liệu:** cảm biến áp suất đặt ở đáy hồ đo Δp = p − p_a → mực nước h = Δp / (ρ·g); kèm lượng mưa, lưu lượng về hồ.", en: "**Collect data:** a pressure sensor at the bottom of the lake measures Δp = p − p_a → water depth h = Δp / (ρ·g); plus rainfall and inflow." },
              { vi: "**Xử lí dữ liệu:** lọc số đo lỗi, ghép theo thời gian; AI học từ dữ liệu nhiều năm.", en: "**Process the data:** remove bad readings, line them up in time; the AI learns from many years of data." },
              { vi: "**Dự báo:** mực nước sắp tới, nguy cơ lũ hạ du, nguy cơ tràn đập → đề xuất lịch xả.", en: "**Forecast:** the coming water level, the risk of floods downstream and of overflow → suggest when to release water." }
            ], so: true },
            { p: { vi: "Ví dụ (minh hoạ): Δp = 4,9·10⁵ Pa → h = 4,9·10⁵ / (1 000 · 9,8) = **50 m**.", en: "Example (illustrative): Δp = 4.9 × 10⁵ Pa → h = 4.9 × 10⁵ ÷ (1 000 × 9.8) = **50 m**." } } ],
          [ { p: { vi: "**Thảo luận [NLa]:** AI đề xuất xả lũ ngay lúc nửa đêm để bảo vệ đập. Cần thêm điều kiện gì?", en: "**Discuss [NLa]:** the AI suggests releasing water at midnight to protect the dam. What else is needed?" } },
            { ds: [
              { vi: "Cảnh báo sớm cho người dân vùng hạ du, đủ thời gian sơ tán.", en: "Warn people downstream early, with enough time to move to safety." },
              { vi: "Con người (cơ quan có thẩm quyền) kiểm tra và quyết định cuối cùng.", en: "People (the authorities) check and make the final decision." },
              { vi: "Xả từ từ, theo quy trình; ghi lại dữ liệu và quyết định để giải trình.", en: "Release slowly, following the rules; record the data and decisions to explain them later." }
            ] },
            { hoi: {
              cau: { vi: "Cảm biến báo áp suất ở đáy hồ bỗng giảm một nửa trong 1 phút, trời không mưa, không xả nước. Nên làm gì?", en: "The sensor suddenly shows half the pressure in one minute; there is no rain and no release. What should we do?" },
              chon: [{ vi: "Nghi cảm biến lỗi, kiểm tra bằng cảm biến/thước đo khác trước khi quyết định", en: "Suspect a faulty sensor; check with another sensor or gauge before deciding" }, { vi: "Tin ngay: mực nước đã giảm một nửa", en: "Believe it: the water level has halved" }],
              dung: 0,
              giai: { vi: "Mực nước không thể giảm một nửa trong 1 phút khi không xả → số liệu bất thường, cần kiểm chứng.", en: "The level cannot halve in one minute without a release → strange data, check it first." }
            } } ]
        ] }
      ],
      giang: [
        ["A pressure sensor can measure how deep the water is: h equals delta p over rho g.", "Cảm biến áp suất đo được nước sâu bao nhiêu: h bằng delta p chia rô g."],
        ["AI uses these data to forecast floods.", "AI dùng các dữ liệu này để dự báo lũ."],
        ["But people must check, warn others and make the final decision.", "Nhưng con người phải kiểm tra, cảnh báo và ra quyết định cuối cùng."]
      ],
      hoiGV: [["A submarine's pressure sensor reads Δp = 9.8 × 10⁵ Pa in sea water (ρ ≈ 1 030 kg/m³). About how deep is it?", "Cảm biến áp suất của tàu ngầm đo Δp = 9,8·10⁵ Pa trong nước biển (ρ ≈ 1 030 kg/m³). Tàu ở sâu khoảng bao nhiêu?", "h = 9.8 × 10⁵ ÷ (1 030 × 9.8) ≈ 97 m."]],
      lenh: [["In groups, draw the three steps: collect – process – forecast.", "Theo nhóm, vẽ ba bước: thu thập – xử lí – dự báo."]],
      tu: [["forecast", "/ˈfɔːkɑːst/", "dự báo"], ["downstream", "/ˌdaʊnˈstriːm/", "hạ du"], ["overflow", "/ˌəʊvəˈfləʊ/", "tràn"], ["authorities", "/ɔːˈθɒrətiz/", "cơ quan chức năng"]],
      meo: "Theo mục tiêu tích hợp AI (AI xử lí dữ liệu cảm biến áp suất để điều khiển tàu ngầm, giám sát mực nước đập thuỷ điện) và khung 3439: NLc (quy trình thu thập dữ liệu áp suất/độ sâu – xử lí – dự báo lũ, tràn đập), NLa (an toàn và yếu tố nhân văn khi AI điều tiết nước). Số liệu minh hoạ đã tính lại: 4,9·10⁵/9 800 = 50 m; 9,8·10⁵/(1 030·9,8) = 97,1 m. Liên hệ phẩm chất trách nhiệm (bảo vệ môi trường sông hồ, an toàn cộng đồng)."
    },

    /* ---- Thêm: SBT 34.7 ---- */
    {
      them: true, phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Bài 34.7 (SBT): Áp suất ở đáy bình", en: "Problem 34.7 (workbook): Pressure at the bottom of a container" },
      khoi: [
        { p: { vi: "Bình hình trụ, đáy nằm ngang diện tích 50 cm², chứa 1 L nước (ρ = 1 000 kg/m³, g = 9,8 m/s²). a) Tính độ chênh lệch áp suất giữa đáy bình và mặt thoáng. b) Tính áp suất ở đáy bình, biết p_a = 1,013·10⁵ Pa. c) Đặt lên mặt nước một pít-tông 2 kg vừa khít, trượt không ma sát. Tính áp suất ở đáy bình.", en: "A cylinder with a flat base of 50 cm² holds 1 L of water (ρ = 1 000 kg/m³, g = 9.8 m/s²). a) Find the pressure difference between the bottom and the free surface. b) Find the pressure at the bottom if p_a = 1.013 × 10⁵ Pa. c) A 2 kg piston that fits exactly is placed on the water and slides without friction. Find the pressure at the bottom." } },
        { ds: [
          { vi: "Chiều cao cột nước: h = V/S = 10⁻³ / (50·10⁻⁴) = 0,2 m.", en: "Height of the water: h = V/S = 10⁻³ ÷ (50 × 10⁻⁴) = 0.2 m." },
          { vi: "a) Δp = ρ·g·h = 1 000 · 9,8 · 0,2 = **1 960 Pa**.", en: "a) Δp = ρ·g·h = 1 000 × 9.8 × 0.2 = **1 960 Pa**." },
          { vi: "b) p = p_a + Δp = 101 300 + 1 960 = **103 260 Pa**.", en: "b) p = p_a + Δp = 101 300 + 1 960 = **103 260 Pa**." },
          { vi: "c) Pít-tông gây thêm áp suất m·g/S = 2 · 9,8 / 0,005 = 3 920 Pa → p = 103 260 + 3 920 = **107 180 Pa**.", en: "c) The piston adds m·g/S = 2 × 9.8 ÷ 0.005 = 3 920 Pa → p = 103 260 + 3 920 = **107 180 Pa**." }
        ], so: true }
      ],
      giang: [
        ["First find the height of the water from the volume and the area.", "Trước hết tìm chiều cao cột nước từ thể tích và diện tích."],
        ["The piston adds its own pressure, m g over S.", "Pít-tông cộng thêm áp suất của nó: m g chia S."]
      ],
      hoiGV: [["How many cubic metres is one litre?", "Một lít bằng bao nhiêu mét khối?", "10⁻³ m³ (0.001 m³)."]],
      lenh: [["Change cm² and litres into SI units first.", "Đổi cm² và lít ra đơn vị SI trước."]],
      tu: [["litre", "/ˈliːtə(r)/", "lít"], ["piston", "/ˈpɪstən/", "pít-tông"]],
      meo: "Theo PowerPoint của thầy, bài 34.7 (SBT Vật lí 10 KNTT, tr. 66). PowerPoint ghi p_a = “1,1013.10⁵ Pa” (nghi lỗi chép) – ở đây dùng 1,013·10⁵ Pa; nếu SBT ghi khác thì sửa đáp số b, c. Đã tính lại: h = 0,2 m; 1 960 Pa; 103 260 Pa; 3 920 Pa; 107 180 Pa. Phần thêm – giao về nhà nếu thiếu giờ."
    },

    /* ---- Thêm: SBT 34.8 ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Bài 34.8 (SBT): Số chỉ lực kế trong chất lỏng", en: "Problem 34.8 (workbook): A force meter reading in a liquid" },
      khoi: [
        { p: { vi: "Treo vật rắn hình trụ ngoài không khí, lực kế chỉ 150 N; nhúng chìm hoàn toàn trong nước, lực kế chỉ 90 N. Nhúng chìm hoàn toàn trong chất lỏng có ρ = 750 kg/m³ thì lực kế chỉ bao nhiêu? (g = 10 m/s², ρ_nước = 1 000 kg/m³)", en: "A solid cylinder hangs on a force meter: 150 N in air, 90 N fully under water. What does the meter read when the cylinder is fully in a liquid with ρ = 750 kg/m³? (g = 10 m/s², ρ_water = 1 000 kg/m³)" } },
        { ds: [
          { vi: "Ngoài không khí: P = 150 N.", en: "In air: P = 150 N." },
          { vi: "Trong nước: F_A = 150 − 90 = 60 N = ρ_nước·g·V → V = 60 / (1 000 · 10) = 0,006 m³.", en: "In water: F_A = 150 − 90 = 60 N = ρ_water·g·V → V = 60 ÷ (1 000 × 10) = 0.006 m³." },
          { vi: "Trong chất lỏng: F_A′ = 750 · 10 · 0,006 = 45 N → số chỉ F = 150 − 45 = **105 N**.", en: "In the liquid: F_A′ = 750 × 10 × 0.006 = 45 N → reading F = 150 − 45 = **105 N**." }
        ], so: true }
      ],
      giang: [
        ["The meter reads less in water because the water pushes the object up.", "Lực kế chỉ ít hơn trong nước vì nước đẩy vật lên."],
        ["A less dense liquid pushes up less, so the reading is bigger.", "Chất lỏng có khối lượng riêng nhỏ hơn đẩy lên ít hơn, nên số chỉ lớn hơn."]
      ],
      hoiGV: [["Without calculating: is the answer more or less than 90 N?", "Không tính, đoán: đáp số lớn hơn hay nhỏ hơn 90 N?", "More – the liquid is less dense than water (lớn hơn)."]],
      lenh: [["Find the volume first.", "Tìm thể tích vật trước."]],
      tu: [["reading", "/ˈriːdɪŋ/", "số chỉ"], ["fully submerged", "/ˈfʊli səbˈmɜːdʒd/", "chìm hoàn toàn"]],
      meo: "Theo PowerPoint của thầy, bài 34.8 (SBT Vật lí 10 KNTT, tr. 66; lời giải trong PowerPoint mất các phép tính). Đã giải lại: V = 0,006 m³; F_A′ = 45 N; số chỉ 105 N. Phần thêm – giao về nhà nếu thiếu giờ."
    },

    /* ===== 21. Hộp quà bí mật ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Đổi 13,6 g/cm³ ra kg/m³.", en: "Change 13.6 g/cm³ into kg/m³." },
              chon: ["13 600 kg/m³", "136 kg/m³", "0,0136 kg/m³ / 0.0136 kg/m³", "1 360 kg/m³"], dung: 0,
              dap: { vi: "1 g/cm³ = 1 000 kg/m³ → 13 600 kg/m³ (thuỷ ngân).", en: "1 g/cm³ = 1 000 kg/m³ → 13 600 kg/m³ (mercury)." } },
            { cau: { vi: "Một hộp nặng 60 N đặt trên mặt bàn, diện tích tiếp xúc 0,2 m². Áp suất lên mặt bàn là", en: "A 60 N box sits on a table with a contact area of 0.2 m². The pressure on the table is" },
              chon: ["300 Pa", "12 Pa", "30 Pa", "600 Pa"], dung: 0,
              dap: { vi: "p = F/S = 60 / 0,2 = 300 Pa.", en: "p = F/S = 60 ÷ 0.2 = 300 Pa." } },
            { cau: { vi: "Áp suất chất lỏng KHÔNG phụ thuộc vào", en: "Liquid pressure does NOT depend on" },
              chon: ["độ sâu / depth", "khối lượng riêng chất lỏng / density of the liquid", "hình dạng bình / shape of the container", "gia tốc trọng trường / g"], dung: 2,
              dap: { vi: "p = p_a + ρgh: không có hình dạng bình.", en: "p = p_a + ρgh: the shape is not in the formula." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Vì sao đập nước được xây chân rộng hơn đỉnh?", en: "Why is a dam wider at the bottom than at the top?" },
              dap: { vi: "Áp suất nước tăng theo độ sâu; phần dưới chịu áp suất lớn nhất nên phải dày, chắc nhất.", en: "Water pressure grows with depth; the bottom has the biggest pressure, so it must be thickest and strongest." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: p = p_a + ρgh", en: "Read aloud in English: p = p_a + ρgh" },
              dap: { vi: "“The pressure equals the atmospheric pressure plus rho g h.”", en: "“The pressure equals the atmospheric pressure plus rho g h.”" } },
            { cau: { vi: "Vì sao mũi kim, lưỡi dao phải nhọn, sắc?", en: "Why are needles pointed and knives sharp?" },
              dap: { vi: "Diện tích bị ép rất nhỏ → áp suất rất lớn với lực nhỏ.", en: "A tiny area → a very large pressure with a small force." } },
            { cau: { vi: "Áp suất do nước biển (ρ = 1 030 kg/m³, g = 9,8 m/s²) gây ra ở độ sâu 100 m khoảng", en: "The pressure caused by sea water (ρ = 1 030 kg/m³, g = 9.8 m/s²) at 100 m is about" },
              chon: ["1,01·10⁶ Pa / 1.01 × 10⁶ Pa", "1,01·10⁴ Pa / 1.01 × 10⁴ Pa", "1 030 Pa", "9,8·10⁵ Pa / 9.8 × 10⁵ Pa"], dung: 0,
              dap: { vi: "ρgh = 1 030 · 9,8 · 100 = 1 009 400 Pa ≈ 1,01·10⁶ Pa (khoảng 10 atm).", en: "ρgh = 1 030 × 9.8 × 100 = 1 009 400 Pa ≈ 1.01 × 10⁶ Pa (about 10 atm)." } }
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
      meo: "Các hộp ôn các ý chính của bài (khối lượng riêng, áp suất, áp suất chất lỏng, ứng dụng). Đã tính lại mọi đáp số: 60/0,2 = 300 Pa; 1 030·9,8·100 = 1 009 400 Pa. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”."
    },

    /* ===== 22. Vận dụng ===== */
    {
      phut: 2,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "Áp suất chất lỏng trong đời sống", en: "Liquid pressure in everyday life" },
      khoi: [
        { ds: [
          { vi: "**Máy nén thuỷ lực** (kích nâng ô tô, phanh dầu): chất lỏng truyền nguyên vẹn độ tăng áp suất; pít-tông lớn có diện tích gấp nhiều lần nên lực nâng lớn gấp bấy nhiêu lần.", en: "**Hydraulic presses** (car jacks, hydraulic brakes): the liquid passes on the pressure increase unchanged; the big piston has many times the area, so it gives many times the force." },
          { vi: "**Tàu ngầm, thợ lặn:** vỏ tàu dày, áo lặn chịu áp lực; nổi lên từ từ.", en: "**Submarines and divers:** thick hulls and diving suits; come up slowly." },
          { vi: "**Bảo vệ môi trường, an toàn lao động:** không lấn chiếm, đổ rác làm hỏng đê, kè; khi làm việc dưới nước sâu, giếng sâu phải có thiết bị bảo hộ.", en: "**Environment and work safety:** do not damage dykes and embankments with rubbish or building; people working in deep water or deep wells need safety equipment." }
        ] },
        { hoi: {
          cau: { vi: "Kích thuỷ lực có pít-tông nhỏ 2 cm², pít-tông lớn 200 cm². Lực 100 N ở pít-tông nhỏ nâng được lực bao nhiêu ở pít-tông lớn?", en: "A hydraulic jack has a small piston of 2 cm² and a big piston of 200 cm². A 100 N force on the small piston gives what force on the big one?" },
          chon: [{ vi: "10 000 N", en: "10 000 N" }, { vi: "1 N", en: "1 N" }, { vi: "200 N", en: "200 N" }],
          dung: 0,
          giai: { vi: "F₂ = F₁ · S₂/S₁ = 100 · 100 = 10 000 N.", en: "F₂ = F₁ × S₂/S₁ = 100 × 100 = 10 000 N." }
        } }
      ],
      giang: [
        ["A small force on a small piston can lift a car on a big piston.", "Lực nhỏ ở pít-tông nhỏ nâng được ô tô ở pít-tông lớn."],
        ["Respect water pressure: it can be dangerous for divers and for dams.", "Hãy tôn trọng áp suất nước: nó có thể nguy hiểm cho thợ lặn và cho đập."]
      ],
      hoiGV: [["Where have you seen a hydraulic jack?", "Em đã thấy kích thuỷ lực ở đâu?", "In a car repair shop (tiệm sửa xe)."]],
      lenh: [["Tell your partner one use of liquid pressure.", "Kể cho bạn một ứng dụng của áp suất chất lỏng."]],
      tu: [["hydraulic press", "/haɪˈdrɒlɪk pres/", "máy nén thuỷ lực"], ["jack", "/dʒæk/", "cái kích"], ["dyke", "/daɪk/", "đê"]],
      meo: "Liên hệ thực tế theo trang bài học vl10-b34 (máy nén thuỷ lực, tàu ngầm, thợ lặn) và phẩm chất trách nhiệm trong Phụ lục I (bảo vệ môi trường sông hồ, an toàn lao động). Đã tính lại: 200/2 = 100 → 10 000 N."
    },

    /* ===== 23. Ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["density", "khối lượng riêng"],
            ["pressure", "áp suất"],
            ["pressing force", "áp lực"],
            ["liquid pressure", "áp suất chất lỏng"],
            ["atmospheric pressure", "áp suất khí quyển"],
            ["depth", "độ sâu"],
            ["free surface", "mặt thoáng"],
            ["communicating vessels", "bình thông nhau"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is the unit of pressure?", "Đơn vị của áp suất là gì?", "The pascal, Pa = N/m² (paxcan)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 24. Ghi nhớ và nhiệm vụ về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Củng cố – Nhiệm vụ về nhà", en: "Summary – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Khối lượng riêng: khối lượng của một đơn vị thể tích: **ρ = m / V** (kg/m³; 1 g/cm³ = 1 000 kg/m³).", en: "Density: the mass of one unit of volume: **ρ = m / V** (kg/m³; 1 g/cm³ = 1 000 kg/m³)." },
          { vi: "Áp lực: lực ép vuông góc với mặt bị ép. Áp suất đặc trưng cho tác dụng của áp lực: **p = F_N / S** (Pa).", en: "Pressing force: a force at right angles to a surface. Pressure describes its effect: **p = F_N / S** (Pa)." },
          { vi: "Chất lỏng gây áp suất theo mọi phương lên đáy bình, thành bình và các vật trong lòng nó: **p = p_a + ρ·g·h**; Δp = ρ·g·Δh.", en: "A liquid presses in all directions on the bottom, the walls and objects in it: **p = p_a + ρ·g·h**; Δp = ρ·g·Δh." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Nhiệm vụ 1: tìm hiểu thêm một số ví dụ về khối lượng riêng, áp suất chất lỏng (ghi nguồn tư liệu).", en: "Task 1: find more examples of density and liquid pressure (write down your sources)." },
          { vi: "Nhiệm vụ 2: trả lời câu hỏi mục “Em có thể” (SGK trang 135); làm bài 34.7, 34.8 (SBT) nếu chưa làm.", en: "Task 2: answer the “You can” questions (textbook page 135); do Problems 34.7 and 34.8 (workbook) if not finished." },
          { vi: "Hoàn thành infographic “Rắn – lỏng – khí” của nhóm (slide 7).", en: "Finish your group's “Solid – liquid – gas” infographic (slide 7)." }
        ] }
      ],
      giang: [
        ["Let's sum up: density, pressure and liquid pressure.", "Cùng tổng kết: khối lượng riêng, áp suất và áp suất chất lỏng."],
        ["The deeper you go, the bigger the pressure. Thank you, class. See you next time!", "Càng xuống sâu, áp suất càng lớn. Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [
        ["What does liquid pressure depend on?", "Áp suất chất lỏng phụ thuộc vào gì?", "The density of the liquid and the depth (khối lượng riêng và độ sâu)."],
        ["How can you reduce pressure on soft ground?", "Làm sao giảm áp suất lên nền đất mềm?", "Make the area bigger (tăng diện tích bị ép)."]
      ],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Theo PowerPoint của thầy: “Củng cố” (3 ý: khối lượng riêng; áp lực và áp suất; áp suất chất lỏng) và “Nhiệm vụ về nhà” (nhiệm vụ 1, 2 – SGK tr. 135). Trang bai/vl10-b34-ap-suat-chat-long có câu tự kiểm tra để giao thêm."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở bài sau.", en: "See you in the next lesson." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
