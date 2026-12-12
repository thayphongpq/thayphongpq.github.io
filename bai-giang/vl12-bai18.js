/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương III. Từ trường – Bài 18. Ứng dụng hiện tượng cảm ứng điện từ
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 24; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 2.2.NC1a, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLa, NLb.
   - PowerPoint bộ KGV: "VL12_KNTT_C3. Bai 18_ung_dung_ht_tu.pptx" (khởi động sạc không dây + PHT 1 “đã biết – muốn biết”; đặt vấn đề
     truyền tải điện; PHT 2 về máy biến áp (cấu tạo, lõi, nguyên tắc, chứng minh U₁/U₂ = N₁/N₂); PHT 3 về đàn ghi ta điện (6 câu);
     5 câu luyện tập; vận dụng: thiết kế mô hình phanh điện từ).
   - PowerPoint bộ PPTVL 12: "BÀI 18 - ỨNG DỤNG HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ (1).pptx" (fileId 1oafYmgiFyVvAR6LWIwhiTk8ccQxj6MRS): kiểm tra
     bài cũ (điền khuyết máy phát, đồ thị i – t); máy biến áp; sạc điện thoại không dây (Hình 18.2, 18.3); đàn ghi ta điện (độ to phụ thuộc
     biên độ dao động, N, S, B); “Một số ứng dụng” (máy phát điện, bếp từ, cảm biến, micro, dòng điện Foucault); trò chơi ô chữ (từ khoá FARADAY).
   - Trang bài học bai/vl12-b18-ung-dung-cam-ung-dien-tu.json; hình dùng lại: ../bai/hinh/vl12-b18-may-bien-ap.svg; hình mới trong vl12-bai18/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - PPTVL 12, phần “Một số ứng dụng” ghi lò vi sóng, chuông điện, loa, máy in laser hoạt động dựa trên cảm ứng điện từ → KHÔNG đúng
     (lò vi sóng: sóng điện từ làm nóng thức ăn; chuông điện: tác dụng từ của nam châm điện; loa điện động: lực từ lên cuộn dây có dòng điện;
     máy in laser: tĩnh điện) → bỏ; dùng ý này làm câu hỏi phân loại ở slide Vận dụng. Bỏ các lí do “âm nhạc” (độ sáng, ít nhiễu…) về dây thép.
   - KGV câu 4 (máy biến áp có các chốt m, n, p, q) mất hình → bỏ. KGV câu 5 tính lại: N₁ = 1 170 vòng (khớp đáp án B).
   - Phụ lục ghi “nhận thức tầm quan trọng của quy tắc an toàn khi sử dụng dòng điện xoay chiều” (nội dung SGK ở Bài 17, mục IV) → nhắc lại
     ngắn ở 1 slide gắn với bếp từ, sạc không dây (theo phụ lục). Dòng điện Foucault, bếp từ, phanh điện từ: theo phụ lục và PPTVL 12.
   - Bài 1 tiết nên phần trò chơi ô chữ, hộp quà được rút gọn; luyện tập thêm giao về nhà.
   - Bỏ tên/số điện thoại tác giả, quảng cáo bản quyền trong các tệp PowerPoint; không dùng video (KGV, PPTVL dùng video ghi ta điện).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm. Không có video, không liên kết ngoài trang. */
window.BAI_GIANG = {
  ma: "vl12-bai18",
  tomTat: "../#/bai/bai-18-ung-dung-hien-tuong-cam-ung-dien-tu",
  tieuDe: { vi: "Bài 18. Ứng dụng hiện tượng cảm ứng điện từ", en: "Lesson 18. Applications of electromagnetic induction" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Từ trường", en: "Chapter III. Magnetic field" },
      tieu: { vi: "Bài 18. Ứng dụng hiện tượng cảm ứng điện từ", en: "Lesson 18. Applications of electromagnetic induction" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 1 tiết · Tuần 24 (theo kế hoạch giáo dục)", en: "Time: 1 period · Week 24 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn Lesson 18: applications of electromagnetic induction.", "Chào cả lớp. Hôm nay chúng ta học Bài 18: Ứng dụng hiện tượng cảm ứng điện từ."],
        ["We will see how transformers, wireless chargers, electric guitars and induction cookers work.", "Ta sẽ tìm hiểu máy biến áp, sạc không dây, đàn ghi ta điện và bếp từ hoạt động thế nào."]
      ],
      lenh: [["Open your textbooks to Lesson 18, please.", "Các em mở sách Bài 18."]],
      tu: [["application", "/ˌæplɪˈkeɪʃn/", "ứng dụng"], ["transformer", "/trænsˈfɔːmə(r)/", "máy biến áp"], ["induction cooker", "/ɪnˈdʌkʃn ˈkʊkə(r)/", "bếp từ"]],
      meo: "Bài 1 tiết (Phụ lục III: tuần 24, lớp học; thiết bị: ti vi, máy tính). Phân bố 45 phút: mục tiêu, khởi động (8 phút) · I. Máy biến áp, sạc không dây (13 phút) · II. Đàn ghi ta điện (4 phút) · III. Dòng điện Foucault, an toàn (6 phút) · năng lực số/AI (3 phút) · luyện tập, vận dụng, củng cố, tổng kết (11 phút). Bài gộp hai bộ PowerPoint: KGV (PHT 1–3, luyện tập, vận dụng phanh điện từ) và PPTVL 12 (sạc không dây, một số ứng dụng, ô chữ FARADAY)."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Nhận thức được tầm quan trọng của việc tuân thủ quy tắc an toàn khi sử dụng dòng điện xoay chiều để bảo vệ tính mạng và tài sản.", en: "**Knowledge:** Understand why we must follow safety rules when using alternating current, to protect life and property." },
          { vi: "**Kiến thức:** Giải thích được một số ứng dụng đơn giản của hiện tượng cảm ứng điện từ (bếp từ, phanh từ tính, máy biến áp sơ lược…).", en: "**Knowledge:** Explain some simple applications of electromagnetic induction (induction cookers, magnetic brakes, a basic transformer…)." },
          { vi: "**Năng lực:** Thảo luận để nêu được một số ứng dụng của dòng điện xoay chiều trong cuộc sống hằng ngày và trong sản xuất công nghiệp.", en: "**Skills:** Discuss and name some uses of alternating current in daily life and in industry." },
          { vi: "**Phẩm chất:** Chăm học, có trách nhiệm trong thảo luận nhóm, tự giác chấp hành quy định an toàn điện.", en: "**Attitudes:** Study hard, be responsible in group discussions and follow electrical safety rules by yourself." }
        ], so: true },
        { p: { vi: "Nội dung: I. Máy biến áp (và sạc không dây) · II. Đàn ghi ta điện · III. Dòng điện Foucault và một số ứng dụng", en: "Outline: I. Transformers (and wireless chargers) · II. Electric guitars · III. Eddy currents and other applications" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["We will explain some devices that use electromagnetic induction, and we will remember the safety rules.", "Ta sẽ giải thích một số thiết bị dùng cảm ứng điện từ và nhớ lại quy tắc an toàn."]
      ],
      hoiGV: [["What do all these devices have in common?", "Các thiết bị này có điểm gì chung?", "A changing magnetic flux produces an induced current (từ thông biến thiên sinh ra dòng điện cảm ứng)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["magnetic brake", "/mæɡˈnetɪk breɪk/", "phanh từ tính"], ["safety rule", "/ˈseɪfti ruːl/", "quy tắc an toàn"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I, chỉ rút gọn câu chữ."
    },

    /* ===== 3. Năng lực số & AI ===== */
    {
      phut: 1,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm, lọc thông tin tin cậy về cơ chế hoạt động của bếp từ, máy biến áp.", en: "Search for and filter reliable information on how induction cookers and transformers work." }],
            [{ vi: "2.2.NC1a", en: "2.2.NC1a" }, { vi: "Chia sẻ nội dung số về quy tắc an toàn điện qua nền tảng phù hợp để tuyên truyền.", en: "Share digital content about electrical safety rules on a suitable platform to inform the community." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Tạo bài thuyết trình đa phương tiện giải thích ứng dụng của dòng điện Foucault.", en: "Make a multimedia presentation that explains uses of eddy (Foucault) currents." }],
            [{ vi: "AI – NLa", en: "AI – NLa" }, { vi: "Phân tích ảnh hưởng của hệ thống quản lí năng lượng thông minh (có AI) đến giảm hao phí điện và bảo vệ môi trường.", en: "Analyse how smart energy-management systems (with AI) reduce energy loss and protect the environment." }],
            [{ vi: "AI – NLb", en: "AI – NLb" }, { vi: "Đánh giá nguyên tắc đạo đức khi thu thập dữ liệu tiêu thụ điện của người dùng trong lưới điện thông minh (Smart Grid).", en: "Judge the ethical rules for collecting users' electricity data in a smart grid." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: tìm hiểu cách tích hợp AI vào thiết bị gia dụng thông minh (bếp từ) và hệ thống máy biến áp để nâng cao hiệu suất, bảo đảm an toàn điện.", en: "AI goal: learn how AI is built into smart home appliances (induction cookers) and transformer systems to raise efficiency and keep electricity safe." } }
      ],
      giang: [
        ["Today you will search for reliable information and share safety messages.", "Hôm nay các em sẽ tìm thông tin tin cậy và chia sẻ thông điệp an toàn."],
        ["We will also talk about AI in smart cookers and smart grids, and about privacy.", "Ta cũng bàn về AI trong bếp từ thông minh, lưới điện thông minh và quyền riêng tư."]
      ],
      tu: [["smart grid", "/smɑːt ɡrɪd/", "lưới điện thông minh"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"], ["efficiency", "/ɪˈfɪʃnsi/", "hiệu suất"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 12 và nhiệm vụ về nhà (slide 17)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 2,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Sạc không dây truyền điện bằng cách nào?", en: "How does a wireless charger send energy?" },
      khoi: [
        { p: { vi: "Sạc không dây ngày càng phổ biến: sạc điện thoại, đồng hồ thông minh, máy hút bụi… Không có dây nối, vậy **sạc hoạt động dựa trên hiện tượng nào** để truyền điện từ nguồn đến điện thoại?", en: "Wireless chargers are more and more common: for phones, smartwatches, vacuum cleaners… There is no wire, so **what phenomenon** carries energy from the supply to the phone?" } },
        { bang: {
          dau: [{ vi: "Phiếu học tập số 1", en: "Worksheet 1" }, { vi: "Nhóm em ghi", en: "Your group writes" }],
          hang: [
            [{ vi: "Điều em **đã biết** về sạc không dây (hình dạng, cách sạc, nguyên tắc…)", en: "What you **already know** about wireless charging (shape, how to use it, principle…)" }, { vi: "…", en: "…" }],
            [{ vi: "Điều em **muốn biết** về sạc không dây", en: "What you **want to know** about wireless charging" }, { vi: "…", en: "…" }]
          ]
        } }
      ],
      giang: [
        ["Look at a wireless charger. There is no wire between the pad and the phone.", "Quan sát sạc không dây. Không có dây nối giữa đế sạc và điện thoại."],
        ["How does the energy get into the phone? Write what you know and what you want to know.", "Năng lượng vào điện thoại bằng cách nào? Ghi điều đã biết và điều muốn biết."]
      ],
      hoiGV: [["Does a wireless charger work with a direct current in the pad?", "Sạc không dây có hoạt động nếu đế sạc dùng dòng điện không đổi không?", "Let students guess; answer later: no, the field must change (để học sinh dự đoán)."]],
      lenh: [["Fill in worksheet one in two minutes.", "Điền phiếu học tập số 1 trong hai phút."]],
      tu: [["wireless charger", "/ˈwaɪələs ˈtʃɑːdʒə(r)/", "sạc không dây"], ["charging pad", "/ˈtʃɑːdʒɪŋ pæd/", "đế sạc"]],
      meo: "Theo PowerPoint KGV (slide khởi động và Phiếu học tập số 1) và PPTVL 12 (tình huống mở đầu). Giữ lại PHT 1 để quay lại ở slide Tổng kết."
    },

    /* ===== 5. Ô chữ khởi động ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "FARADAY",
          hang: [
            { dap: "FLUX", vt: 0, goiY: { vi: "Đại lượng Φ = BScosα (tiếng Anh, 4 chữ cái).", en: "The quantity Φ = BS cos α (4 letters)." } },
            { dap: "TRANSFORMER", vt: 2, goiY: { vi: "Thiết bị làm tăng hoặc giảm điện áp xoay chiều.", en: "A device that raises or lowers an alternating voltage." } },
            { dap: "COPPER", vt: 5, goiY: { vi: "Kim loại thường dùng làm dây cuốn các cuộn dây (6 chữ cái).", en: "The metal usually used for the wire of coils (6 letters)." } },
            { dap: "TESLA", vt: 4, goiY: { vi: "Đơn vị của cảm ứng từ.", en: "The unit of the magnetic field." } },
            { dap: "INDUCTION", vt: 2, goiY: { vi: "Hiện tượng cảm ứng điện từ: electromagnetic …", en: "Electromagnetic …" } },
            { dap: "MAGNET", vt: 1, goiY: { vi: "Vật tạo ra từ trường, hút được sắt.", en: "An object that makes a magnetic field and attracts iron." } },
            { dap: "EDDY", vt: 3, goiY: { vi: "Dòng điện Foucault còn gọi là dòng điện xoáy: … current.", en: "Foucault currents are also called … currents." } }
          ],
          loiKet: { vi: "FARADAY – nhà vật lí phát hiện ra hiện tượng cảm ứng điện từ; mọi thiết bị trong bài hôm nay đều dựa trên định luật Faraday.", en: "FARADAY – the physicist who discovered electromagnetic induction; every device today works by Faraday's law." }
        } }
      ],
      giang: [["Let's play a crossword game. The keyword is a famous scientist.", "Chơi ô chữ nhé. Từ khoá là tên một nhà khoa học nổi tiếng."], ["Answer in English to get two points.", "Trả lời bằng tiếng Anh được hai điểm."]],
      hoiGV: [["Who is the scientist?", "Nhà khoa học đó là ai?", "Michael Faraday."]],
      lenh: [["Team one, choose a row.", "Đội một chọn hàng."]],
      tu: [["eddy current", "/ˈedi ˈkʌrənt/", "dòng điện xoáy (Foucault)"], ["copper", "/ˈkɒpə(r)/", "đồng"]],
      meo: "Theo PowerPoint PPTVL 12, trò chơi ô chữ từ khoá FARADAY (bản gốc tiếng Việt: Foucault, Tesla, từ trường, nam châm, dòng điện xoay chiều, cuộn dây…) – chuyển sang các hàng tiếng Anh. Nếu thiếu thời gian, chỉ chơi 3–4 hàng rồi mở từ khoá."
    },

    /* ===== 6. I. Máy biến áp – cấu tạo, nguyên tắc ===== */
    {
      phut: 5,
      hd: { vi: "I. Máy biến áp", en: "I. Transformers" },
      tieu: { vi: "I.1. Cấu tạo và nguyên tắc hoạt động của máy biến áp", en: "I.1. The structure of a transformer and how it works" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl12-b18-may-bien-ap.svg", w: 560, h: 330,
              alt: "Máy biến áp: lõi thép khép kín, cuộn sơ cấp N₁ vòng nối với điện áp U₁, cuộn thứ cấp N₂ vòng cho điện áp U₂; U₁/U₂ = N₁/N₂",
              chu: { vi: "Cấu tạo đơn giản của máy biến áp.", en: "A simple transformer." } } ],
          [ { ds: [
              { vi: "Hai cuộn dây có số vòng khác nhau (thường bằng đồng, phủ cách điện) quấn trên **một lõi kín**.", en: "Two coils with different numbers of turns (usually insulated copper wire) wound on **one closed core**." },
              { vi: "Lõi: các **lá sắt hoặc thép pha silicon ghép cách điện** với nhau (giảm hao phí do dòng Foucault).", en: "Core: **thin sheets of iron or silicon steel, insulated from each other** (to reduce loss from eddy currents)." },
              { vi: "**Cuộn sơ cấp** (N₁) nối với nguồn xoay chiều; **cuộn thứ cấp** (N₂) nối với tải tiêu thụ.", en: "The **primary coil** (N₁) is connected to the AC supply; the **secondary coil** (N₂) is connected to the load." }
            ] } ]
        ] },
        { p: { vi: "**Nguyên tắc:** dòng xoay chiều trong cuộn sơ cấp → từ trường biến thiên → **từ thông biến thiên trong lõi** → qua cuộn thứ cấp → **suất điện động cảm ứng** trong cuộn thứ cấp. Máy biến áp hoạt động dựa trên hiện tượng cảm ứng điện từ.", en: "**How it works:** AC in the primary coil → a changing magnetic field → **a changing flux in the core** → through the secondary coil → **an induced emf** in the secondary coil. A transformer works by electromagnetic induction." } }
      ],
      giang: [
        ["A transformer has two coils on one closed iron core.", "Máy biến áp có hai cuộn dây quấn trên một lõi sắt khép kín."],
        ["The alternating current in the primary coil makes a changing flux in the core.", "Dòng xoay chiều trong cuộn sơ cấp tạo ra từ thông biến thiên trong lõi."],
        ["This changing flux goes through the secondary coil and induces an emf there.", "Từ thông biến thiên này đi qua cuộn thứ cấp và gây ra suất điện động cảm ứng trong đó."]
      ],
      hoiGV: [
        ["Why is the core made of thin insulated sheets, not one solid block?", "Vì sao lõi làm bằng các lá mỏng cách điện mà không làm một khối liền?", "To reduce eddy currents and heat loss (giảm dòng Foucault, giảm hao phí)."],
        ["Does a transformer work with a battery (DC)?", "Máy biến áp có hoạt động với pin (dòng một chiều) không?", "No – a steady current gives no changing flux (không, vì từ thông không biến thiên)."]
      ],
      lenh: [["Work in groups and complete worksheet two, questions one to four.", "Làm nhóm, hoàn thành phiếu học tập số 2, câu 1 đến 4."]],
      tu: [["primary coil", "/ˈpraɪməri kɔɪl/", "cuộn sơ cấp"], ["secondary coil", "/ˈsekəndri kɔɪl/", "cuộn thứ cấp"], ["core", "/kɔː(r)/", "lõi"], ["insulated", "/ˈɪnsjuleɪtɪd/", "được cách điện"]],
      meo: "Theo PowerPoint KGV, đặt vấn đề truyền tải điện và PHT số 2 câu 1–4 (cấu tạo, đặc điểm lõi, sơ đồ nguyên tắc: dòng xoay chiều → cuộn sơ cấp → từ trường biến thiên → từ thông biến thiên → lõi → suất điện động cảm ứng → cuộn thứ cấp) và phần Kết luận; PPTVL 12 mục I.1, I.2."
    },

    /* ===== 7. I. Công thức máy biến áp ===== */
    {
      phut: 5,
      hd: { vi: "I. Máy biến áp", en: "I. Transformers" },
      tieu: { vi: "I.2. Công thức máy biến áp. Máy tăng áp, hạ áp", en: "I.2. The transformer equation. Step-up and step-down" },
      khoi: [
        { ds: [
          { vi: "Lõi kín: từ thông qua **mỗi vòng** của hai cuộn như nhau (Φ₀). Theo định luật Faraday: e₁ = −N₁Φ₀′, e₂ = −N₂Φ₀′ → **e₁/e₂ = N₁/N₂**.", en: "Closed core: the flux through **each turn** of both coils is the same (Φ₀). By Faraday's law: e₁ = −N₁Φ₀′, e₂ = −N₂Φ₀′ → **e₁/e₂ = N₁/N₂**." },
          { vi: "Máy biến áp lí tưởng (bỏ qua điện trở các cuộn dây): U₁ = E₁, U₂ = E₂.", en: "Ideal transformer (ignore the resistance of the coils): U₁ = E₁, U₂ = E₂." }
        ] },
        { ghiNho: [
          { vi: "**U₁/U₂ = N₁/N₂** (U₁, U₂: điện áp hiệu dụng). N₂ > N₁: máy **tăng áp**; N₂ < N₁: máy **hạ áp**.", en: "**U₁/U₂ = N₁/N₂** (U₁, U₂: r.m.s. voltages). N₂ > N₁: **step-up** transformer; N₂ < N₁: **step-down** transformer." }
        ] },
        { p: { vi: "**Ví dụ:** N₁ = 1 000 vòng, N₂ = 50 vòng, U₁ = 220 V → U₂ = U₁·N₂/N₁ = 220·50/1 000 = **11 V** (máy hạ áp). **Truyền tải điện:** tăng áp ở nhà máy để giảm hao phí trên đường dây, hạ áp ở nơi tiêu thụ xuống 220 V.", en: "**Example:** N₁ = 1 000 turns, N₂ = 50 turns, U₁ = 220 V → U₂ = U₁·N₂/N₁ = 220 × 50/1 000 = **11 V** (step-down). **Power transmission:** step up at the power station to reduce loss in the lines, step down to 220 V where people use it." } },
        { hoi: {
          cau: { vi: "Cần biến điện áp 220 V thành 110 V, cuộn thứ cấp có 500 vòng. Cuộn sơ cấp phải có", en: "To change 220 V into 110 V with 500 turns on the secondary, the primary needs" },
          chon: [{ vi: "1 000 vòng.", en: "1 000 turns." }, { vi: "250 vòng.", en: "250 turns." }, { vi: "500 vòng.", en: "500 turns." }, { vi: "2 200 vòng.", en: "2 200 turns." }],
          dung: 0,
          giai: { vi: "N₁ = N₂·U₁/U₂ = 500·220/110 = 1 000 vòng.", en: "N₁ = N₂·U₁/U₂ = 500 × 220/110 = 1 000 turns." }
        } }
      ],
      giang: [
        ["Each turn has the same flux, so the emf is proportional to the number of turns.", "Mỗi vòng có cùng từ thông nên suất điện động tỉ lệ với số vòng dây."],
        ["More turns on the secondary: step up. Fewer turns: step down.", "Cuộn thứ cấp nhiều vòng hơn: tăng áp; ít vòng hơn: hạ áp."],
        ["Power stations step the voltage up to send electricity far away with less loss.", "Nhà máy điện tăng áp để truyền điện đi xa với ít hao phí hơn."]
      ],
      hoiGV: [
        ["Which device lowers the high voltage of the power line to 220 V at home?", "Thiết bị nào hạ điện áp cao của đường dây xuống 220 V cho gia đình?", "A step-down transformer at the substation (máy hạ áp ở trạm biến áp)."],
        ["N₁ = 200, N₂ = 1 000. Step-up or step-down?", "N₁ = 200, N₂ = 1 000. Tăng áp hay hạ áp?", "Step-up, U₂ = 5U₁ (tăng áp)."]
      ],
      lenh: [["Prove the formula in worksheet two, question five.", "Chứng minh công thức ở câu 5 phiếu học tập số 2."]],
      tu: [["step-up transformer", "/ˈstep ʌp trænsˈfɔːmə(r)/", "máy tăng áp"], ["step-down transformer", "/ˈstep daʊn trænsˈfɔːmə(r)/", "máy hạ áp"], ["substation", "/ˈsʌbsteɪʃn/", "trạm biến áp"], ["ideal", "/aɪˈdiːəl/", "lí tưởng"]],
      meo: "Theo PowerPoint KGV, PHT số 2 câu 5 (chứng minh với máy biến áp lí tưởng) và PPTVL 12 (chứng minh từ e = −NΔΦ/Δt). Hai ví dụ lấy từ trang bài học vl12-b18 (đã tính lại: 11 V; 1 000 vòng)."
    },

    /* ===== 8. Sạc không dây ===== */
    {
      phut: 3,
      hd: { vi: "I. Máy biến áp", en: "I. Transformers" },
      tieu: { vi: "I.3. Sạc điện thoại không dây", en: "I.3. Wireless phone chargers" },
      khoi: [
        { hinh: "vl12-bai18/sac-khong-day.svg", w: 800, h: 400,
          alt: "Đế sạc có cuộn dây phẳng nối nguồn xoay chiều (như cuộn sơ cấp); điện thoại có cuộn dây phẳng nối với pin (như cuộn thứ cấp); từ trường biến thiên đi từ đế sạc lên điện thoại",
          chu: { vi: "Hai cuộn dây trong đế sạc và trong điện thoại (theo Hình 18.2, 18.3).", en: "The coils in the charging pad and in the phone (after Figures 18.2 and 18.3)." } },
        { p: { vi: "Sạc không dây hoạt động **như một máy biến áp không có lõi chung**: cuộn trong đế sạc có dòng xoay chiều (vai trò cuộn sơ cấp) → từ trường biến thiên → suất điện động cảm ứng trong cuộn sau lưng điện thoại (vai trò cuộn thứ cấp) → sạc pin. Hai cuộn phải đặt **sát và thẳng nhau**.", en: "A wireless charger works **like a transformer without a shared core**: the coil in the pad carries AC (like the primary) → a changing magnetic field → an induced emf in the coil at the back of the phone (like the secondary) → it charges the battery. The two coils must be **close and lined up**." } }
      ],
      giang: [
        ["The pad has a flat coil with alternating current. It acts like the primary coil.", "Đế sạc có cuộn dây phẳng mang dòng xoay chiều, đóng vai trò cuộn sơ cấp."],
        ["The phone has another flat coil. It acts like the secondary coil.", "Điện thoại có một cuộn dây phẳng khác, đóng vai trò cuộn thứ cấp."],
        ["If you move the phone away, the flux through its coil gets much smaller and charging stops.", "Nếu dịch điện thoại ra xa, từ thông qua cuộn của nó giảm mạnh và việc sạc dừng lại."]
      ],
      hoiGV: [["Why must you put the phone in the centre of the pad?", "Vì sao phải đặt điện thoại vào giữa đế sạc?", "So that most of the changing flux goes through the phone's coil (để từ thông biến thiên qua cuộn điện thoại lớn nhất)."]],
      lenh: [["Check your answer in worksheet one.", "Đối chiếu với câu trả lời ở phiếu học tập số 1."]],
      tu: [["flat coil", "/flæt kɔɪl/", "cuộn dây phẳng"], ["battery", "/ˈbætri/", "pin"]],
      meo: "Theo PowerPoint PPTVL 12, mục “Sạc điện thoại không dây” (Hình 18.2, 18.3) – trả lời câu hỏi khởi động của KGV. Sơ đồ là hình minh hoạ, không theo tỉ lệ."
    },

    /* ===== 9. II. Đàn ghi ta điện ===== */
    {
      phut: 4,
      hd: { vi: "II. Đàn ghi ta điện", en: "II. Electric guitars" },
      tieu: { vi: "II. Đàn ghi ta điện", en: "II. The electric guitar" },
      khoi: [
        { cot: [
          [ { hinh: "vl12-bai18/ghi-ta-dien.svg", w: 800, h: 420,
              alt: "Dây đàn bằng thép dao động phía trên cuộn dây cảm ứng có lõi là nam châm vĩnh cửu; đoạn dây bị từ hoá; dòng điện cảm ứng đưa tới máy tăng âm rồi ra loa",
              chu: { vi: "Cuộn dây cảm ứng dưới một dây đàn.", en: "A pickup coil under one string." } } ],
          [ { ds: [
              { vi: "**Cấu tạo:** thân đặc, 6 dây **thép**; dưới mỗi dây có một **cuộn dây cảm ứng** quấn quanh **nam châm vĩnh cửu**, nối với máy tăng âm và loa.", en: "**Parts:** a solid body, 6 **steel** strings; under each string is a **pickup coil** around a **permanent magnet**, connected to an amplifier and a loudspeaker." },
              { vi: "**Hoạt động:** đoạn dây thép trên nam châm bị **từ hoá**; gảy đàn → dây dao động → từ thông qua cuộn biến thiên → dòng điện cảm ứng **cùng tần số** với dây → máy tăng âm → loa.", en: "**How it works:** the steel above the magnet becomes **magnetised**; pluck the string → it vibrates → the flux through the coil changes → an induced current with **the same frequency** as the string → amplifier → loudspeaker." },
              { vi: "Gảy **mạnh** → biên độ lớn, từ thông biến thiên nhanh → |e| = |ΔΦ/Δt| lớn → âm **to** hơn.", en: "Pluck **harder** → larger amplitude, the flux changes faster → |e| = |ΔΦ/Δt| is larger → a **louder** sound." }
            ] } ]
        ] }
      ],
      giang: [
        ["An electric guitar has no sound box. So how do we hear it?", "Đàn ghi ta điện không có hộp cộng hưởng. Vậy làm sao ta nghe được?"],
        ["The steel string becomes a tiny magnet. When it vibrates, the flux in the coil changes.", "Dây thép trở thành một nam châm nhỏ. Khi dây dao động, từ thông qua cuộn dây thay đổi."],
        ["The induced current goes to the amplifier and the loudspeaker.", "Dòng điện cảm ứng được đưa tới máy tăng âm và loa."]
      ],
      hoiGV: [
        ["Why must the strings be made of steel, not nylon?", "Vì sao dây đàn phải bằng thép mà không bằng nylon?", "Steel can be magnetised; nylon cannot (thép bị từ hoá được, nylon thì không)."],
        ["Why does the guitar not need a sound box?", "Vì sao đàn không cần hộp cộng hưởng?", "The sound comes from the loudspeaker, driven by the induced current (âm phát ra từ loa)."]
      ],
      lenh: [["Answer worksheet three, questions four to six.", "Trả lời phiếu học tập số 3, câu 4 đến 6."]],
      tu: [["pickup", "/ˈpɪkʌp/", "cuộn cảm ứng (của đàn điện)"], ["amplifier", "/ˈæmplɪfaɪə(r)/", "máy tăng âm"], ["pluck", "/plʌk/", "gảy (đàn)"], ["magnetise", "/ˈmæɡnətaɪz/", "từ hoá"]],
      meo: "Theo PowerPoint KGV, PHT số 3 (6 câu: cấu tạo, cuộn cảm ứng, nguyên tắc, dây thép, không có hộp cộng hưởng, gảy mạnh/nhẹ) và phần Ghi nhớ; PPTVL 12 (độ to phụ thuộc biên độ, N, S, B). Đã bỏ các lí do âm nhạc không thuộc vật lí trong PPTVL. Không dùng video – nếu có, gảy thử một đàn ghi ta điện thật trong lớp."
    },

    /* ===== 10. III. Dòng điện Foucault ===== */
    {
      phut: 4,
      hd: { vi: "III. Dòng điện Foucault", en: "III. Eddy currents" },
      tieu: { vi: "III. Dòng điện Foucault: bếp từ, phanh điện từ", en: "III. Eddy currents: induction cookers, eddy-current brakes" },
      khoi: [
        { p: { vi: "Khối kim loại chuyển động trong từ trường hoặc đặt trong từ trường biến thiên → trong khối xuất hiện dòng điện cảm ứng khép kín gọi là **dòng điện Foucault** (dòng điện xoáy).", en: "When a piece of metal moves in a magnetic field or sits in a changing field, closed induced currents flow inside it: **eddy currents** (Foucault currents)." } },
        { hinh: "vl12-bai18/bep-tu-phanh.svg", w: 900, h: 420,
          alt: "a) Bếp từ: cuộn dây có dòng xoay chiều tần số cao dưới mặt kính, từ trường biến thiên qua đáy nồi thép sinh dòng Foucault làm nóng nồi. b) Phanh điện từ: đĩa kim loại quay qua khe nam châm điện, dòng Foucault trong đĩa sinh lực cản chuyển động",
          chu: { vi: "Hai ứng dụng có lợi của dòng điện Foucault.", en: "Two useful applications of eddy currents." } },
        { bang: {
          dau: [{ vi: "Có lợi", en: "Useful" }, { vi: "Có hại – cách hạn chế", en: "Harmful – how to reduce it" }],
          hang: [[
            { vi: "Bếp từ (đáy nồi nóng lên), lò cảm ứng nấu chảy kim loại, phanh điện từ của tàu hoả, xe tải nặng (không mài mòn má phanh)", en: "Induction cookers (the pot base heats up), induction furnaces for melting metal, eddy-current brakes on trains and heavy lorries (no brake-pad wear)" },
            { vi: "Làm nóng lõi máy biến áp, động cơ → hao phí điện năng. Hạn chế: lõi ghép từ nhiều lá thép mỏng cách điện", en: "Heats the cores of transformers and motors → energy loss. Reduce it: make the core from thin insulated steel sheets" }
          ]]
        } }
      ],
      giang: [
        ["In an induction cooker, the coil has a high-frequency alternating current.", "Trong bếp từ, cuộn dây có dòng điện xoay chiều tần số cao."],
        ["The changing field makes eddy currents in the bottom of the pot, so the pot gets hot – the glass top does not heat by itself.", "Từ trường biến thiên tạo dòng Foucault ở đáy nồi nên nồi nóng lên – mặt kính không tự nóng."],
        ["In a brake, eddy currents in a moving disc make a force that slows it down. This is Lenz's law.", "Trong phanh điện từ, dòng Foucault trong đĩa đang quay tạo ra lực làm nó chậm lại – đó là định luật Lenz."]
      ],
      hoiGV: [
        ["Why can't we use a glass pot on an induction cooker?", "Vì sao không dùng nồi thuỷ tinh trên bếp từ?", "Glass does not conduct, so no eddy currents flow (thuỷ tinh không dẫn điện)."],
        ["Why do transformer cores use thin insulated sheets?", "Vì sao lõi máy biến áp dùng các lá mỏng cách điện?", "To cut the paths of eddy currents and reduce heat loss (cản đường đi của dòng Foucault)."]
      ],
      lenh: [["Touch the glass top next to the pot after cooking – carefully!", "Sau khi nấu, chạm thử mặt kính cạnh nồi – cẩn thận!"]],
      tu: [["induction furnace", "/ɪnˈdʌkʃn ˈfɜːnɪs/", "lò cảm ứng"], ["eddy-current brake", "/ˈedi ˈkʌrənt breɪk/", "phanh điện từ"], ["pot", "/pɒt/", "nồi"]],
      meo: "Theo phụ lục (bếp từ, phanh từ tính) và PowerPoint PPTVL 12 (mục “Một số ứng dụng”: bếp từ, dòng điện Foucault); KGV đặt phanh điện từ ở phần Vận dụng. Mặt kính bếp có thể nóng do nhận nhiệt từ đáy nồi – nhắc an toàn. Bếp từ cần nồi có đáy nhiễm từ (thép, gang, inox nhiễm từ)."
    },

    /* ===== 11. An toàn ===== */
    {
      phut: 2,
      hd: { vi: "An toàn điện", en: "Electrical safety" },
      tieu: { vi: "Tuân thủ quy tắc an toàn khi dùng dòng điện xoay chiều", en: "Follow the safety rules for alternating current" },
      khoi: [
        { ds: [
          { vi: "Không chạm vào dây điện hở, không dùng tay ướt; ngắt điện khi có giông sét, thiên tai (nhắc lại Bài 17).", en: "Never touch bare wires or use wet hands; switch off the power in thunderstorms and disasters (from Lesson 17)." },
          { vi: "Bếp từ: dùng ổ cắm, dây dẫn chịu được công suất lớn; không đặt vật kim loại (dao, thìa) lên mặt bếp đang bật; mặt kính còn nóng sau khi nấu.", en: "Induction cookers: use a socket and cable that can take high power; never leave metal objects (knives, spoons) on a hob that is on; the glass stays hot after cooking." },
          { vi: "Sạc: dùng bộ sạc đạt chuẩn; không dùng thiết bị khi đang sạc nếu máy nóng; rút sạc khi không dùng.", en: "Chargers: use certified chargers; do not use a device that is getting hot while charging; unplug the charger when not in use." },
          { vi: "Tránh xa trạm biến áp, đường dây cao áp; tuân thủ biển báo “Nguy hiểm – điện cao thế”.", en: "Keep away from substations and high-voltage lines; obey the “Danger – high voltage” signs." }
        ], so: true }
      ],
      giang: [
        ["Safety first! Electricity can damage property and take lives.", "An toàn là trên hết! Điện có thể gây hại tài sản và tính mạng."],
        ["A spoon on an induction hob can get very hot because of eddy currents.", "Chiếc thìa đặt trên bếp từ có thể rất nóng do dòng Foucault."]
      ],
      hoiGV: [["Why is a metal spoon on a working induction hob dangerous?", "Vì sao thìa kim loại đặt trên bếp từ đang bật lại nguy hiểm?", "Eddy currents heat the spoon; you can burn your hand (dòng Foucault làm thìa nóng, gây bỏng)."]],
      lenh: [["Make a safety poster with your group at home.", "Về nhà làm áp phích an toàn điện theo nhóm."]],
      tu: [["hob", "/hɒb/", "mặt bếp"], ["certified", "/ˈsɜːtɪfaɪd/", "đạt chuẩn"], ["high voltage", "/haɪ ˈvəʊltɪdʒ/", "điện cao thế"]],
      meo: "Theo phụ lục: yêu cầu cần đạt Bài 18 có ý “nhận thức tầm quan trọng của việc tuân thủ quy tắc an toàn khi sử dụng dòng điện xoay chiều” (nội dung chính đã dạy ở Bài 17, mục IV) – chỉ nhắc lại, gắn với thiết bị trong bài. Sản phẩm áp phích dùng cho năng lực số 2.2.NC1a."
    },

    /* ===== 12. Năng lực số & AI ===== */
    {
      phut: 3,
      hd: { vi: "Năng lực số & AI", en: "Digital skills & AI" },
      tieu: { vi: "Hoạt động số: tìm nguồn tin cậy và bàn về lưới điện thông minh", en: "Digital task: find reliable sources and discuss smart grids" },
      khoi: [
        { ds: [
          { vi: "**Tìm kiếm (1.1.NC1b):** từ khoá “how an induction cooker works”, “transformer eddy current”. Ưu tiên trang của trường đại học, nhà sản xuất, tổ chức khoa học; đối chiếu ít nhất 2 nguồn; ghi lại địa chỉ nguồn.", en: "**Search (1.1.NC1b):** keywords “how an induction cooker works”, “transformer eddy current”. Choose sites of universities, manufacturers, science groups; check at least 2 sources; write down the sources." },
          { vi: "**AI trong thiết bị (NLa):** bếp từ thông minh tự giảm công suất khi nồi sôi, tự tắt khi nhấc nồi; trạm biến áp thông minh dự báo phụ tải, tránh quá tải → giảm hao phí, giảm phát thải.", en: "**AI in devices (NLa):** smart induction cookers lower the power when the pot boils and switch off when the pot is lifted; smart substations predict the load and avoid overloading → less loss, fewer emissions." },
          { vi: "**Đạo đức dữ liệu (NLb):** công tơ điện tử gửi dữ liệu tiêu thụ từng giờ. Dữ liệu này có thể cho biết khi nào nhà vắng người → cần: người dùng được biết và đồng ý, dữ liệu được bảo mật, chỉ dùng đúng mục đích.", en: "**Data ethics (NLb):** smart meters send hourly electricity data. This data can show when a house is empty → we need: users who know and agree, secure data, use only for the stated purpose." }
        ], so: true }
      ],
      giang: [
        ["Search in English and compare two reliable sources.", "Tìm kiếm bằng tiếng Anh và so sánh hai nguồn tin cậy."],
        ["Smart meters and AI can save energy, but they also collect data about our homes.", "Công tơ thông minh và AI có thể tiết kiệm năng lượng nhưng cũng thu thập dữ liệu về nhà ta."],
        ["Who should see this data? Discuss in your group.", "Ai được xem dữ liệu này? Thảo luận nhóm."]
      ],
      hoiGV: [
        ["What can a stranger learn from your hourly electricity data?", "Người lạ có thể biết gì từ dữ liệu điện từng giờ của nhà em?", "When the family sleeps, is away, which devices are used (giờ ngủ, lúc vắng nhà…)."],
        ["How does a smart grid help the environment?", "Lưới điện thông minh giúp môi trường thế nào?", "Less energy loss and better use of solar and wind power (giảm hao phí, dùng tốt điện mặt trời, gió)."]
      ],
      lenh: [["Write two sources you trust and say why.", "Ghi hai nguồn em tin cậy và giải thích vì sao."]],
      tu: [["smart meter", "/smɑːt ˈmiːtə(r)/", "công tơ điện tử thông minh"], ["consent", "/kənˈsent/", "sự đồng ý"], ["emission", "/iˈmɪʃn/", "sự phát thải"]],
      meo: "Hoạt động cho năng lực số 1.1.NC1b, mục tiêu AI và khung 3439 NLa, NLb (Phụ lục I/III). Ví dụ AI nêu ở mức chức năng (không nêu tên hãng); nhiều bếp từ dùng cảm biến nhiệt và mạch tự động, không phải lúc nào cũng là AI – nhắc học sinh phân biệt. Không có mạng: giáo viên đọc tình huống, học sinh thảo luận."
    },

    /* ===== 13. Luyện tập ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Lõi máy biến áp thường làm bằng", en: "1. The core of a transformer is usually made of" },
          chon: [{ vi: "lá thép hoặc bạc.", en: "steel or silver sheets." }, { vi: "lá sắt hoặc bạc pha silicon.", en: "iron or silicon silver sheets." }, { vi: "lá nhôm hoặc sắt.", en: "aluminium or iron sheets." }, { vi: "lá sắt hoặc thép pha silicon.", en: "iron or silicon steel sheets." }],
          dung: 3,
          giai: { vi: "Lõi gồm các lá sắt hoặc thép pha silicon ghép cách điện.", en: "The core is made of insulated sheets of iron or silicon steel." }
        } },
        { hoi: {
          cau: { vi: "2. Phát biểu nào **không đúng** về máy biến áp?", en: "2. Which statement about transformers is **not correct**?" },
          chon: [{ vi: "Gồm hai cuộn dây có cùng số vòng dây.", en: "It has two coils with the same number of turns." }, { vi: "Các cuộn dây thường làm bằng đồng, phủ lớp cách điện.", en: "The coils are usually insulated copper wire." }, { vi: "Hoạt động dựa trên hiện tượng cảm ứng điện từ.", en: "It works by electromagnetic induction." }, { vi: "Cuộn nối với tải tiêu thụ gọi là cuộn thứ cấp.", en: "The coil connected to the load is the secondary coil." }],
          dung: 0,
          giai: { vi: "Hai cuộn có số vòng KHÁC nhau thì mới thay đổi được điện áp.", en: "The coils have DIFFERENT numbers of turns, so the voltage can change." }
        } },
        { hoi: {
          cau: { vi: "3. Dòng điện cảm ứng trong ghi ta điện được đưa đến đâu để nghe được âm?", en: "3. Where does the induced current in an electric guitar go so we can hear it?" },
          chon: [{ vi: "Máy hạ áp.", en: "A step-down transformer." }, { vi: "Máy tăng áp.", en: "A step-up transformer." }, { vi: "Máy tăng âm.", en: "An amplifier." }, { vi: "Lõi thép.", en: "An iron core." }],
          dung: 2,
          giai: { vi: "Dòng điện cảm ứng được máy tăng âm khuếch đại rồi đưa ra loa.", en: "The amplifier makes the current stronger and sends it to the loudspeaker." }
        } },
        { hoi: {
          cau: { vi: "4. Cuộn sơ cấp N₁ vòng nối U₁ = 120 V thì U₂ = 100 V. Tăng thêm 150 vòng ở cuộn sơ cấp, bớt 150 vòng ở cuộn thứ cấp, nối U₁ = 160 V thì U₂ vẫn bằng 100 V. N₁ bằng", en: "4. The primary (N₁ turns) on 120 V gives U₂ = 100 V. Add 150 turns to the primary, remove 150 from the secondary, use 160 V: U₂ is still 100 V. N₁ is" },
          chon: [{ vi: "825 vòng.", en: "825 turns." }, { vi: "1 170 vòng.", en: "1 170 turns." }, { vi: "975 vòng.", en: "975 turns." }, { vi: "1 320 vòng.", en: "1 320 turns." }],
          dung: 1,
          giai: { vi: "N₂ = 5N₁/6. (N₂ − 150)/(N₁ + 150) = 100/160 → 160(5N₁/6 − 150) = 100(N₁ + 150) → (400/3 − 100)N₁ = 24 000 + 15 000 → N₁ = 1 170 vòng.", en: "N₂ = 5N₁/6. (N₂ − 150)/(N₁ + 150) = 100/160 → 160(5N₁/6 − 150) = 100(N₁ + 150) → (400/3 − 100)N₁ = 24 000 + 15 000 → N₁ = 1 170 turns." }
        } }
      ],
      giang: [["Read each question and choose the best answer.", "Đọc từng câu và chọn đáp án đúng nhất."], ["Question four is harder. Write two equations.", "Câu 4 khó hơn. Hãy viết hai phương trình."]],
      hoiGV: [["In question four, what is N₂ in terms of N₁?", "Ở câu 4, N₂ tính theo N₁ thế nào?", "N₂/N₁ = 100/120 → N₂ = 5N₁/6."]],
      lenh: [["Show your answer with your fingers.", "Giơ ngón tay chọn đáp án."]],
      tu: [["equation", "/ɪˈkweɪʒn/", "phương trình"], ["silicon steel", "/ˈsɪlɪkən stiːl/", "thép pha silicon"]],
      meo: "Bốn câu theo PowerPoint KGV (câu 1, 2, 3, 5); câu 4 (chốt m, n, p, q) bỏ vì mất hình. Câu 4 ở đây đã giải lại: N₁ = 1 170, N₂ = 975 (kiểm tra: 975/1 170 = 100/120; 825/1 320 = 100/160 ✓). Nếu thiếu thời gian, giao câu 4 về nhà."
    },

    /* ===== 14. Vận dụng ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: thiết bị nào dùng cảm ứng điện từ? Mô hình phanh điện từ", en: "Application: which devices use induction? A model eddy-current brake" },
      khoi: [
        { bang: {
          dau: [{ vi: "Dựa vào cảm ứng điện từ", en: "Uses electromagnetic induction" }, { vi: "Dựa vào hiện tượng khác", en: "Uses another effect" }],
          hang: [[
            { vi: "Máy phát điện, máy biến áp, sạc không dây, bếp từ, phanh điện từ, micro điện động, đàn ghi ta điện, cảm biến tốc độ bánh xe", en: "Generators, transformers, wireless chargers, induction cookers, eddy-current brakes, dynamic microphones, electric guitars, wheel-speed sensors" },
            { vi: "Lò vi sóng (sóng điện từ làm nóng), chuông điện (tác dụng từ của nam châm điện), máy in laser (tĩnh điện), bàn là (tác dụng nhiệt)", en: "Microwave ovens (heated by electromagnetic waves), electric bells (magnetic effect of an electromagnet), laser printers (static electricity), irons (heating effect)" }
          ]]
        } },
        { p: { vi: "**Dự án nhóm (về nhà):** mô tả cấu tạo, nguyên tắc hoạt động của **phanh điện từ** và làm mô hình: đĩa nhôm (hoặc đồng) quay trong khe giữa hai lõi thép của nam châm điện, nguồn một chiều, công tắc. Đóng công tắc → đĩa quay chậm dần.", en: "**Group project (at home):** describe the parts and working of an **eddy-current brake** and build a model: an aluminium (or copper) disc turning in the gap between the two steel cores of an electromagnet, a DC supply and a switch. Close the switch → the disc slows down." } }
      ],
      giang: [
        ["Not every electrical device uses induction. Sort them into two groups.", "Không phải thiết bị điện nào cũng dùng cảm ứng điện từ. Hãy xếp thành hai nhóm."],
        ["A microwave oven heats food with electromagnetic waves, not with induction.", "Lò vi sóng làm nóng thức ăn bằng sóng điện từ, không phải bằng cảm ứng điện từ."]
      ],
      hoiGV: [
        ["Does the disc in the model brake need to be magnetic?", "Đĩa trong mô hình phanh có cần nhiễm từ không?", "No, it only needs to conduct electricity – aluminium works (không, chỉ cần dẫn điện)."],
        ["What happens to the kinetic energy of the disc?", "Động năng của đĩa chuyển thành gì?", "It becomes heat in the disc (nhiệt năng)."]
      ],
      lenh: [["Sort the cards into two groups.", "Xếp các thẻ thành hai nhóm."]],
      tu: [["microwave oven", "/ˈmaɪkrəweɪv ˈʌvn/", "lò vi sóng"], ["dynamic microphone", "/daɪˈnæmɪk ˈmaɪkrəfəʊn/", "micro điện động"], ["electric bell", "/ɪˈlektrɪk bel/", "chuông điện"]],
      meo: "Bảng phân loại xây dựng từ PowerPoint PPTVL 12 (mục “Một số ứng dụng”) sau khi sửa lỗi: lò vi sóng, chuông điện, máy in laser KHÔNG dựa trên cảm ứng điện từ (loa điện động cũng chủ yếu dựa trên lực từ – không xếp vào bảng để tránh tranh cãi). Dự án phanh điện từ theo PowerPoint KGV, phần Vận dụng (cấu tạo và gợi ý vật liệu)."
    },

    /* ===== 15. Củng cố ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["transformer", "máy biến áp"],
            ["primary coil", "cuộn sơ cấp"],
            ["secondary coil", "cuộn thứ cấp"],
            ["step-up", "tăng áp"],
            ["step-down", "hạ áp"],
            ["eddy current", "dòng điện Foucault"],
            ["induction cooker", "bếp từ"],
            ["pickup coil", "cuộn dây cảm ứng (đàn điện)"],
            ["amplifier", "máy tăng âm"],
            ["wireless charger", "sạc không dây"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Match the cards.", "Cùng ôn từ mới. Ghép các thẻ."]],
      hoiGV: [["Which device has a primary and a secondary coil but no shared core?", "Thiết bị nào có cuộn sơ cấp, thứ cấp nhưng không có lõi chung?", "A wireless charger (sạc không dây)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 16. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Máy biến áp: hai cuộn dây quấn trên lõi kín; dựa trên cảm ứng điện từ; U₁/U₂ = N₁/N₂; chỉ hoạt động với dòng xoay chiều.", en: "Transformer: two coils on a closed core; works by induction; U₁/U₂ = N₁/N₂; works only with AC." },
          { vi: "Sạc không dây: cuộn trong đế sạc (sơ cấp) – cuộn trong điện thoại (thứ cấp).", en: "Wireless charger: the coil in the pad (primary) – the coil in the phone (secondary)." },
          { vi: "Đàn ghi ta điện: dây thép bị từ hoá dao động → từ thông qua cuộn cảm ứng biến thiên → dòng điện cùng tần số → máy tăng âm → loa.", en: "Electric guitar: the magnetised steel string vibrates → the flux in the pickup coil changes → a current with the same frequency → amplifier → loudspeaker." },
          { vi: "Dòng điện Foucault: có lợi (bếp từ, lò cảm ứng, phanh điện từ), có hại (nóng lõi máy) – hạn chế bằng lõi lá thép mỏng cách điện.", en: "Eddy currents: useful (induction cookers, furnaces, brakes), harmful (hot cores) – reduced with thin insulated steel sheets." },
          { vi: "Luôn tuân thủ quy tắc an toàn điện.", en: "Always follow electrical safety rules." }
        ] },
        { p: { vi: "Quay lại phiếu học tập số 1: em đã trả lời được điều “muốn biết” nào?", en: "Back to worksheet 1: which of your “want to know” questions can you answer now?" } }
      ],
      giang: [["Let's sum up. All these devices work because a changing flux induces a current.", "Cùng tổng kết. Mọi thiết bị này hoạt động vì từ thông biến thiên sinh ra dòng điện cảm ứng."]],
      hoiGV: [["What phenomenon does a wireless charger use?", "Sạc không dây dựa trên hiện tượng nào?", "Electromagnetic induction (cảm ứng điện từ)."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Theo phần Kết luận, Ghi nhớ của PowerPoint KGV và nội dung PPTVL 12. Quay lại PHT 1 (cột “muốn biết”)."
    },

    /* ===== 17. Về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Ôn tập kiến thức; hoàn thành bài tập trong sách bài tập và đề luyện tập Bài 18 trên trang.", en: "Review the lesson; finish the workbook exercises and the Lesson 18 practice test on the website." },
          { vi: "**Thuyết trình (3.1.NC1b):** làm bài trình chiếu đa phương tiện 3–5 slide giải thích một ứng dụng của dòng điện Foucault; ghi rõ nguồn tin (1.1.NC1b).", en: "**Presentation (3.1.NC1b):** make a 3–5 slide multimedia presentation explaining one use of eddy currents; list your sources (1.1.NC1b)." },
          { vi: "**Chia sẻ (2.2.NC1a):** làm áp phích số về an toàn điện, chia sẻ lên nhóm lớp hoặc trang của trường (có sự đồng ý của giáo viên).", en: "**Share (2.2.NC1a):** make a digital poster about electrical safety and share it in the class group or on the school page (with your teacher's permission)." },
          { vi: "Nhóm: mô hình phanh điện từ. Xem trước Bài 19. Điện từ trường. Mô hình sóng điện từ.", en: "Groups: the eddy-current brake model. Read Lesson 19. The electromagnetic field. The electromagnetic wave model." }
        ], so: true }
      ],
      giang: [["For homework, make your presentation and your safety poster.", "Bài về nhà: làm bài trình chiếu và áp phích an toàn."], ["Next time: the electromagnetic field and electromagnetic waves.", "Buổi sau: điện từ trường và sóng điện từ."]],
      hoiGV: [["Where will you share your poster?", "Em sẽ chia sẻ áp phích ở đâu?", "In the class group or on the school page (nhóm lớp, trang trường)."]],
      lenh: [["Submit your work before the next lesson.", "Nộp sản phẩm trước buổi học sau."]],
      tu: [["poster", "/ˈpəʊstə(r)/", "áp phích"], ["permission", "/pəˈmɪʃn/", "sự cho phép"]],
      meo: "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (ôn bài, SBT, xem trước Bài 19). Sản phẩm số đáp ứng 1.1.NC1b, 2.2.NC1a, 3.1.NC1b (Phụ lục I/III)."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 19. Điện từ trường. Mô hình sóng điện từ.", en: "See you in Lesson 19. The electromagnetic field. The electromagnetic wave model." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
