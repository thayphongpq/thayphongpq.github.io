/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương I. Vật lí nhiệt – Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 3–4; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 5.2.NC1b, 1.3.NC1b; mục tiêu tích hợp AI; khung 3439 NLd, NLb.
   - PowerPoint bộ KGV: "kenhgiaovien_b3_thang_nhiet_do.pptx" (khởi động rửa tay nước nóng – lạnh, Hình 3.1; Câu hỏi 1–3 và thực hành
     hai cốc nước tr.17–18 với Bảng 3.1; Luyện tập nước đá; phiếu học tập về thang Celsius, Kelvin, nhiệt độ không tuyệt đối; công thức
     chuyển đổi; Luyện tập 2 – Hình 3.3; 7 câu trắc nghiệm; câu đúng/sai về nguyên tắc nhiệt kế; Vận dụng 1, 2 tr.20).
   - PowerPoint bộ PPTVL 12 (thư mục "PPTVL 12"): tên tệp lệch số bài – "BÀI 4 NHIỆT ĐỘ - THANG NHIỆT ĐỘ - NHIỆT KẾ.pptx"
     (fileId 1YRDDSpXzJ5TD8yKwIgEUzdHMO9cRPnZu): Celsius, Kelvin (tiểu sử), điểm ba của nước, phần III. Nhiệt kế (các loại, nguyên lí
     nhiệt kế thuỷ ngân – nhiệt kế điện trở, xử trí khi vỡ nhiệt kế thuỷ ngân), 10 câu trắc nghiệm, 4 câu đúng/sai.
   - Trang bài học bai/vl12-b03-nhiet-do.json (tên tiếng Anh, thuật ngữ); hình dùng lại: ../bai/hinh/vl12-b03-thang-nhiet-do.svg.
   Công cụ đọc PowerPoint chỉ trả chữ: hình thí nghiệm hai cốc nước và sơ đồ hệ thống AI được vẽ lại thành SVG trong vl12-bai03/.
   ĐÃ BỎ / ĐÃ SỬA so với PowerPoint (thầy xem lại):
   - PPTVL 12 ghi “Mỗi độ chia (1 K) bằng khoảng cách giữa hai nhiệt độ mốc” → sửa: 1 K bằng 1/273,16 khoảng cách từ 0 K đến nhiệt độ
     điểm ba của nước. PPTVL 12 ghi điểm ba “ở áp suất tiêu chuẩn” → sai (điểm ba ở áp suất khoảng 611 Pa), đã bỏ cụm này. Kí hiệu “0K”
     (độ Kelvin) → K (không có dấu độ).
   - PPTVL 12: các câu trắc nghiệm phải nhìn hình nhiệt kế (Câu 2, 4; đúng/sai Câu 3) → bỏ vì không có hình; tiêu đề lạc “SỰ RƠI TỰ DO”,
     “CẤU TRÚC CỦA CHẤT” là lỗi bố cục tệp gốc.
   - KGV ghi “Chuẩn bị Bài 4: Nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hoá hơi riêng” (theo bản sách khác) → sửa thành Bài 4. Nhiệt dung riêng.
   - Thang Fahrenheit (PPTVL 12, đúng/sai câu 2; phương án nhiễu của KGV câu 1) không có trong yêu cầu cần đạt → slide phần thêm.
   - Số liệu theo thời gian ở hoạt động năng lực số là SỐ LIỆU MINH HOẠ (khớp số đầu – cuối của Bảng 3.1).
   - KGV dùng video về độ không tuyệt đối → bỏ (không dùng video).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (273,15), tiếng Anh dùng dấu chấm (273.15). Không có video, không liên kết ngoài trang. */
window.BAI_GIANG = {
  ma: "vl12-bai03",
  tomTat: "../#/bai/bai-3-nhiet-do-thang-nhiet-do-nhiet-ke",
  tieuDe: { vi: "Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế", en: "Lesson 3. Temperature. Temperature scales – thermometers" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương I. Vật lí nhiệt", en: "Chapter I. Thermal physics" },
      tieu: { vi: "Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế", en: "Lesson 3. Temperature. Temperature scales – thermometers" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 3–4 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 3–4 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we study Lesson 3: temperature, temperature scales and thermometers.", "Chào cả lớp. Hôm nay chúng ta học Bài 3: Nhiệt độ. Thang nhiệt độ – nhiệt kế."],
        ["We will see which way heat flows, and learn the Celsius and Kelvin scales.", "Chúng ta tìm hiểu chiều truyền nhiệt, thang Celsius và thang Kelvin."],
        ["By the end, you will change temperatures from one scale to the other quickly.", "Cuối bài, các em sẽ chuyển đổi nhiệt độ giữa hai thang thật nhanh."]
      ],
      lenh: [["Open your textbooks to page 17, please.", "Các em mở sách trang 17."], ["Work in your groups of four or five.", "Làm việc theo nhóm 4–5 bạn."]],
      tu: [["temperature", "/ˈtemprətʃə(r)/", "nhiệt độ"], ["temperature scale", "/ˈtemprətʃə skeɪl/", "thang nhiệt độ"], ["thermometer", "/θəˈmɒmɪtə(r)/", "nhiệt kế"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 3, 4, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Sự truyền năng lượng nhiệt (thực hành hai cốc nước), hoạt động dữ liệu 1.3.NC1b, II.1 Thang Celsius, II.2 Thang Kelvin (slide 4–11). Tiết 2: nhiệt độ không tuyệt đối, chuyển đổi nhiệt độ, hoạt động số 1.1/5.2, III. Nhiệt kế, hoạt động AI, luyện tập, vận dụng, củng cố, tổng kết (slide 12–24; slide 14 là phần thêm). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK, thực hành, luyện tập, vận dụng) và PPTVL 12 (phần nhiệt kế, câu hỏi trắc nghiệm, đúng/sai). Trang SGK ghi theo PowerPoint KGV."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Nêu được: chênh lệch nhiệt độ giữa hai vật tiếp xúc cho biết chiều truyền năng lượng nhiệt; ở cùng nhiệt độ thì không có sự truyền năng lượng nhiệt.", en: "**Knowledge:** State that the temperature difference between two objects in contact shows the direction of heat flow; at the same temperature, no heat flows." },
          { vi: "**Kiến thức:** Định nghĩa được độ chia 1 °C (thang Celsius) và 1 K (thang Kelvin) dựa trên các điểm chuẩn; nêu được khái niệm nhiệt độ không tuyệt đối.", en: "**Knowledge:** Define one degree Celsius and one kelvin from the fixed points; describe absolute zero." },
          { vi: "**Kiến thức:** Chuyển đổi thành thạo nhiệt độ giữa thang Celsius và thang Kelvin.", en: "**Knowledge:** Convert temperatures between the Celsius and Kelvin scales fluently." },
          { vi: "**Năng lực:** Thực hiện thí nghiệm đơn giản và thảo luận để rút ra kết luận về sự truyền nhiệt.", en: "**Skills:** Do a simple experiment and discuss it to draw conclusions about heat transfer." },
          { vi: "**Phẩm chất:** Chăm học, chủ động tìm tòi tài liệu; trung thực, cẩn thận khi ghi kết quả thí nghiệm.", en: "**Attitudes:** Study hard and look for information; record experimental results honestly and carefully." }
        ], so: true },
        { p: { vi: "Nội dung: I. Sự truyền năng lượng nhiệt · II. Thang nhiệt độ (Celsius, Kelvin, chuyển đổi) · III. Nhiệt kế", en: "Outline: I. Heat transfer · II. Temperature scales (Celsius, Kelvin, conversion) · III. Thermometers" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["We learn which way heat flows between two objects.", "Ta học chiều truyền nhiệt giữa hai vật."],
        ["Then we learn two temperature scales and how to convert between them.", "Rồi ta học hai thang nhiệt độ và cách chuyển đổi giữa chúng."]
      ],
      hoiGV: [["Which temperature scale do we use every day in Viet Nam?", "Ở Việt Nam ta dùng thang nhiệt độ nào hằng ngày?", "The Celsius scale, °C (thang Celsius)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["absolute zero", "/ˈæbsəluːt ˈzɪərəʊ/", "nhiệt độ không tuyệt đối"], ["convert", "/kənˈvɜːt/", "chuyển đổi"], ["fixed point", "/fɪkst pɔɪnt/", "điểm chuẩn, mốc nhiệt độ"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực đặc thù – phẩm chất), chỉ rút gọn câu chữ."
    },

    /* ===== 3. Năng lực số & AI ===== */
    {
      phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Dùng kĩ thuật tìm kiếm để tra cứu thông tin về nhiệt độ không tuyệt đối và các điểm chuẩn của các thang nhiệt độ.", en: "Use search skills to find information about absolute zero and the fixed points of temperature scales." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng công cụ số (bảng tính, ứng dụng tính toán) để chuyển đổi nhiệt độ giữa thang Celsius và Kelvin.", en: "Use a digital tool (a spreadsheet or a calculator app) to convert temperatures between Celsius and Kelvin." }],
            [{ vi: "1.3.NC1b", en: "1.3.NC1b" }, { vi: "Tổ chức dữ liệu về sự truyền nhiệt giữa hai vật vào bảng tính có cấu trúc để phân tích quy luật cân bằng nhiệt.", en: "Organise data about heat transfer between two objects in a structured spreadsheet to study thermal equilibrium." }],
            [{ vi: "AI – NLd", en: "AI – NLd" }, { vi: "Đề xuất thiết kế đơn giản của hệ thống AI cảnh báo rủi ro nhiệt độ (cháy rừng, quá nhiệt máy móc) từ dữ liệu cảm biến và thuật toán ra quyết định.", en: "Suggest a simple design for an AI system that warns about temperature risks (forest fires, overheating machines) from sensor data and a decision algorithm." }],
            [{ vi: "AI – NLb", en: "AI – NLb" }, { vi: "Đánh giá nguyên tắc đạo đức AI (quyền riêng tư dữ liệu) khi dùng camera cảm biến nhiệt tích hợp AI ở nơi công cộng, trong y tế.", en: "Judge AI ethics (data privacy) when AI thermal cameras are used in public places or in hospitals." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: tìm hiểu cấu trúc của một hệ thống giám sát nhiệt độ thông minh tích hợp AI và trách nhiệm của con người trong việc kiểm soát dữ liệu nhiệt độ môi trường.", en: "AI goal: learn the structure of a smart AI temperature-monitoring system and the responsibility of people in controlling environmental temperature data." } }
      ],
      giang: [
        ["In this lesson we also practise digital skills.", "Trong bài này, chúng ta cũng rèn năng lực số."],
        ["You will search for information, build a temperature converter and organise data.", "Các em sẽ tìm kiếm thông tin, làm bộ chuyển đổi nhiệt độ và sắp xếp dữ liệu."],
        ["Finally, we will design a simple AI warning system and talk about privacy.", "Cuối cùng, ta thiết kế một hệ thống AI cảnh báo đơn giản và bàn về quyền riêng tư."]
      ],
      hoiGV: [["Where do we see AI and temperature together in real life?", "Trong thực tế, ở đâu có AI gắn với nhiệt độ?", "Smart air conditioners, fire warnings, thermal cameras (điều hoà thông minh, cảnh báo cháy, camera nhiệt)."]],
      tu: [["warning system", "/ˈwɔːnɪŋ ˈsɪstəm/", "hệ thống cảnh báo"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"], ["thermal camera", "/ˈθɜːml ˈkæmərə/", "camera cảm biến nhiệt"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 9 (1.3.NC1b), slide 15 (1.1.NC1b, 5.2.NC1b), slide 17 (NLd, NLb)."
    },

    /* ===== 4. Khởi động: rửa tay ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Rửa tay dưới vòi nước nóng – lạnh", en: "Washing your hands under a hot and cold tap" },
      khoi: [
        { p: { vi: "Nhờ điều chỉnh vòi nước (Hình 3.1), khi rửa tay ta cảm nhận được nước nóng hoặc lạnh. Thân nhiệt của tay khoảng 36 °C.", en: "By turning the tap (Figure 3.1), we can feel hot or cold water on our hands. Our hands are at about 36 °C." } },
        { p: { vi: "**Câu hỏi:** Năng lượng nhiệt đã truyền như thế nào giữa tay ta và nước trong mỗi trường hợp?", en: "**Question:** Which way does heat flow between your hands and the water in each case?" } },
        { bang: {
          dau: [{ vi: "Nước lạnh", en: "Cold water" }, { vi: "Nước nóng", en: "Hot water" }],
          hang: [[{ vi: "? → ?", en: "? → ?" }, { vi: "? → ?", en: "? → ?" }]]
        } }
      ],
      giang: [
        ["When you wash your hands, you can choose hot or cold water.", "Khi rửa tay, các em có thể chọn nước nóng hoặc lạnh."],
        ["With cold water your hands feel cold. With hot water they feel warm.", "Với nước lạnh, tay thấy lạnh. Với nước nóng, tay thấy ấm."],
        ["Which way does the heat go in each case?", "Nhiệt truyền theo chiều nào trong mỗi trường hợp?"]
      ],
      hoiGV: [
        ["With cold water, does heat go from your hand to the water, or from the water to your hand?", "Với nước lạnh, nhiệt truyền từ tay sang nước hay từ nước sang tay?", "From the hand to the water, so the hand feels cold (từ tay sang nước)."],
        ["With hot water?", "Với nước nóng thì sao?", "From the water to the hand, so it feels warm (từ nước sang tay)."]
      ],
      lenh: [["Discuss in pairs for one minute.", "Thảo luận theo cặp trong một phút."]],
      tu: [["tap", "/tæp/", "vòi nước"], ["heat flow", "/hiːt fləʊ/", "dòng nhiệt, chiều truyền nhiệt"], ["warm", "/wɔːm/", "ấm"]],
      meo: "Theo PowerPoint KGV, slide “Khởi động – Hình 3.1” và gợi ý: nước lạnh → nhiệt từ tay sang nước; nước nóng → nhiệt từ nước sang tay. Học sinh điền mũi tên vào bảng (tay → nước, nước → tay)."
    },

    /* ===== 5. Khởi động: ô chữ ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "KELVIN",
          hang: [
            { dap: "KINETIC", vt: 0, goiY: { vi: "Động năng tiếng Anh là ___ energy (7 chữ cái).", en: "The energy of motion: ___ energy (7 letters)." } },
            { dap: "FEVER", vt: 1, goiY: { vi: "Khi bị ___ (sốt), thân nhiệt cao hơn khoảng 37 °C.", en: "When you have a ___, your body temperature is above about 37 °C." } },
            { dap: "CELSIUS", vt: 2, goiY: { vi: "Thang nhiệt độ ta dùng hằng ngày, đơn vị °C.", en: "The temperature scale we use every day, unit °C." } },
            { dap: "VOLUME", vt: 0, goiY: { vi: "Thể tích – nội năng phụ thuộc nhiệt độ và đại lượng này (Bài 2).", en: "Internal energy depends on temperature and this quantity (Lesson 2)." } },
            { dap: "ICE", vt: 0, goiY: { vi: "Nước đá; nước đá tinh khiết đang tan ở 0 °C.", en: "Frozen water; pure melting ___ is at 0 °C." } },
            { dap: "SENSOR", vt: 2, goiY: { vi: "Cảm biến – bộ phận đo nhiệt độ của nhiệt kế điện tử.", en: "The part of an electronic thermometer that detects temperature." } }
          ],
          loiKet: { vi: "KELVIN – đơn vị nhiệt độ trong hệ SI, mang tên nhà vật lí Kelvin!", en: "KELVIN – the SI unit of temperature, named after the physicist Lord Kelvin!" }
        } }
      ],
      giang: [
        ["Let's play a crossword. Six rows, one secret keyword.", "Chơi ô chữ nhé. Sáu hàng ngang, một từ khoá bí mật."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "KELVIN – the SI unit of temperature (đơn vị nhiệt độ SI)."]],
      lenh: [["Team two, choose a row.", "Đội hai chọn hàng."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["kelvin", "/ˈkelvɪn/", "ken-vin (K)"], ["fever", "/ˈfiːvə(r)/", "sốt"], ["sensor", "/ˈsensə(r)/", "cảm biến"]],
      meo: "Trò chơi khởi động theo kết cấu bài. Hàng VOLUME, KINETIC ôn Bài 2; từ khoá dẫn vào thang Kelvin."
    },

    /* ===== 6. I. Thực hành ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Sự truyền năng lượng nhiệt", en: "Period 1 · I. Heat transfer" },
      tieu: { vi: "I. Sự truyền năng lượng nhiệt – thực hành", en: "I. Heat transfer – practical" },
      khoi: [
        { p: { vi: "**Câu hỏi 1 (SGK):** Đề xuất phương án thí nghiệm với dụng cụ ở trường để xác định chiều truyền năng lượng nhiệt giữa hai vật.", en: "**Question 1 (textbook):** Suggest an experiment with school apparatus to find the direction of heat flow between two objects." } },
        { hinh: "vl12-bai03/hai-coc.svg", w: 800, h: 360,
          alt: "Cốc thuỷ tinh (2) chứa nước nóng đặt trong cốc kim loại (1) chứa nước ở nhiệt độ phòng, mỗi cốc có một nhiệt kế; mũi tên nhiệt truyền từ cốc (2) sang cốc (1)",
          chu: { vi: "Thực hành (SGK): cốc kim loại (1), cốc thuỷ tinh (2), hai nhiệt kế.", en: "Practical (textbook): metal cup (1), glass cup (2), two thermometers." } },
        { ds: [
          { vi: "**Bước 1:** Đổ nước từ cùng một bình vào hai cốc; đo nhiệt độ ban đầu. Đặt cốc (2) vào cốc (1); sau 2 phút đo nhiệt độ hai cốc.", en: "**Step 1:** Pour water from the same jug into both cups; measure the starting temperatures. Put cup (2) inside cup (1); after 2 minutes, measure both again." },
          { vi: "**Bước 2:** Giữ nguyên nước cốc (1); thay nước cốc (2) bằng nước nóng; đo nhiệt độ ban đầu; đặt cốc (2) vào cốc (1); sau 2 phút đo lại.", en: "**Step 2:** Keep the water in cup (1); fill cup (2) with hot water; measure the starting temperatures; put cup (2) into cup (1); measure again after 2 minutes." }
        ] }
      ],
      giang: [
        ["We use two cups: a metal cup and a glass cup.", "Ta dùng hai cốc: một cốc kim loại và một cốc thuỷ tinh."],
        ["First, both cups have water at the same temperature. Then we use hot water in the glass cup.", "Đầu tiên, hai cốc có nước cùng nhiệt độ. Sau đó dùng nước nóng ở cốc thuỷ tinh."],
        ["Measure the temperatures at the start and after two minutes.", "Đo nhiệt độ lúc đầu và sau hai phút."]
      ],
      hoiGV: [
        ["Why do we use a metal cup on the outside?", "Vì sao cốc ngoài là cốc kim loại?", "Metal conducts heat well (kim loại dẫn nhiệt tốt)."],
        ["What do you predict for step 2?", "Em dự đoán kết quả bước 2 thế nào?", "Hot water cools down, cool water warms up (nước nóng nguội đi, nước lạnh ấm lên)."]
      ],
      lenh: [["Group leaders, collect the cups and thermometers.", "Nhóm trưởng nhận cốc và nhiệt kế."], ["Be careful with hot water.", "Cẩn thận với nước nóng."]],
      tu: [["metal cup", "/ˈmetl kʌp/", "cốc kim loại"], ["glass cup", "/ɡlɑːs kʌp/", "cốc thuỷ tinh"], ["in contact", "/ɪn ˈkɒntækt/", "tiếp xúc"]],
      meo: "Theo PowerPoint KGV, “Câu hỏi 1 (SGK tr.17)” và “Thực hành (SGK tr.18)” – chia lớp 4 nhóm. An toàn: nước nóng khoảng 40–50 °C là đủ. Nếu không đủ nhiệt kế, giáo viên làm biểu diễn và đọc số cho cả lớp."
    },

    /* ===== 7. Kết quả + CH2, CH3 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Sự truyền năng lượng nhiệt", en: "Period 1 · I. Heat transfer" },
      tieu: { vi: "Kết quả thí nghiệm (Bảng 3.1)", en: "Results (Table 3.1)" },
      khoi: [
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Ban đầu – cốc (1)", en: "Start – cup (1)" }, { vi: "Ban đầu – cốc (2)", en: "Start – cup (2)" }, { vi: "Sau 2 phút – cốc (1)", en: "After 2 min – cup (1)" }, { vi: "Sau 2 phút – cốc (2)", en: "After 2 min – cup (2)" }],
          hang: [
            [{ vi: "Bước 1", en: "Step 1" }, { vi: "22,5 °C", en: "22.5 °C" }, { vi: "22,5 °C", en: "22.5 °C" }, { vi: "22,5 °C", en: "22.5 °C" }, { vi: "22,5 °C", en: "22.5 °C" }],
            [{ vi: "Bước 2", en: "Step 2" }, { vi: "22,5 °C", en: "22.5 °C" }, { vi: "42,6 °C", en: "42.6 °C" }, { vi: "24,5 °C", en: "24.5 °C" }, { vi: "36,5 °C", en: "36.5 °C" }]
          ]
        } },
        { ds: [
          { vi: "**Câu hỏi 2:** Ở bước 1, dựa vào đâu để suy ra không có sự truyền năng lượng nhiệt? → Nhiệt độ hai cốc bằng nhau và không đổi sau 2 phút.", en: "**Question 2:** In step 1, how do we know no heat flowed? → The two cups had the same temperature, and it did not change after 2 minutes." },
          { vi: "**Câu hỏi 3:** Ở bước 2, dựa vào đâu để suy ra có sự truyền năng lượng nhiệt? → Cốc (2) giảm từ 42,6 °C xuống 36,5 °C, cốc (1) tăng từ 22,5 °C lên 24,5 °C: năng lượng nhiệt truyền từ cốc nóng sang cốc lạnh.", en: "**Question 3:** In step 2, how do we know heat flowed? → Cup (2) fell from 42.6 °C to 36.5 °C and cup (1) rose from 22.5 °C to 24.5 °C: heat flowed from the hot cup to the cold cup." }
        ] },
        { hoi: {
          cau: { vi: "Ở bước 2, sau 2 phút nhiệt độ hai cốc vẫn khác nhau. Nếu để lâu hơn nữa thì", en: "In step 2, after 2 minutes the two temperatures are still different. If we wait much longer," },
          chon: [
            { vi: "cốc (1) sẽ nóng hơn cốc (2).", en: "cup (1) will become hotter than cup (2)." },
            { vi: "nhiệt độ hai cốc tiến tới bằng nhau, rồi không còn truyền nhiệt giữa chúng.", en: "the two temperatures will become equal, and then no more heat will flow between them." },
            { vi: "nhiệt độ hai cốc không thay đổi nữa ngay lập tức.", en: "the temperatures will stop changing at once." },
            { vi: "nước trong cốc (2) sẽ sôi.", en: "the water in cup (2) will boil." }
          ],
          dung: 1,
          giai: { vi: "Nhiệt truyền đến khi hai vật cùng nhiệt độ (cân bằng nhiệt).", en: "Heat flows until both objects reach the same temperature (thermal equilibrium)." }
        } }
      ],
      giang: [
        ["In step one, the temperatures are equal and do not change. No heat flows.", "Ở bước một, nhiệt độ bằng nhau và không đổi. Không có truyền nhiệt."],
        ["In step two, the hot water cools down and the cool water warms up.", "Ở bước hai, nước nóng nguội đi, nước lạnh ấm lên."],
        ["So heat flows from the hotter object to the colder object.", "Vậy nhiệt truyền từ vật nóng hơn sang vật lạnh hơn."]
      ],
      hoiGV: [
        ["Cup (2) lost 6.1 degrees but cup (1) gained only 2 degrees. Why?", "Cốc (2) giảm 6,1 độ mà cốc (1) chỉ tăng 2 độ. Vì sao?", "Cup (1) has the metal cup and more water; some heat also goes to the air (cốc (1) có thêm cốc kim loại, nhiều nước hơn; một phần nhiệt ra không khí)."]
      ],
      lenh: [["Compare your group's results with the table.", "So sánh kết quả nhóm em với bảng."]],
      tu: [["result", "/rɪˈzʌlt/", "kết quả"], ["cool down", "/kuːl daʊn/", "nguội đi"], ["warm up", "/wɔːm ʌp/", "ấm lên"]],
      meo: "Theo PowerPoint KGV, “Bảng 3.1. Kết quả thí nghiệm” (số liệu tham khảo của SGK) và “Câu hỏi 2, 3 (SGK tr.18)”. Đã tính lại: cốc (2) giảm 42,6 − 36,5 = 6,1 °C; cốc (1) tăng 24,5 − 22,5 = 2,0 °C."
    },

    /* ===== 8. Ghi nhớ ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 1 · I. Sự truyền năng lượng nhiệt", en: "Period 1 · I. Heat transfer" },
      tieu: { vi: "Kết luận: chiều truyền năng lượng nhiệt", en: "Conclusion: the direction of heat flow" },
      khoi: [
        { ghiNho: [
          { vi: "Năng lượng nhiệt truyền từ vật có **nhiệt độ cao hơn** sang vật có **nhiệt độ thấp hơn**.", en: "Heat flows from the object at the **higher temperature** to the object at the **lower temperature**." },
          { vi: "Khi hai vật có cùng nhiệt độ, chúng ở trạng thái **cân bằng nhiệt**: không có sự truyền nhiệt lượng giữa chúng.", en: "When two objects have the same temperature, they are in **thermal equilibrium**: no heat flows between them." }
        ] },
        { p: { vi: "**Luyện tập (SGK):** Mùa nóng, ta dùng nước đá làm mát đồ uống. Năng lượng nhiệt truyền theo chiều nào? → Từ **đồ uống** sang **nước đá**; đồ uống mất năng lượng nhiệt nên nhiệt độ giảm, uống thấy mát.", en: "**Practice (textbook):** In hot weather we cool drinks with ice. Which way does heat flow? → From the **drink** to the **ice**; the drink loses heat, so its temperature falls and it tastes cool." } }
      ],
      giang: [
        ["Remember: heat always flows from hot to cold by itself.", "Ghi nhớ: nhiệt luôn tự truyền từ nóng sang lạnh."],
        ["When the temperatures are equal, the flow stops. We call this thermal equilibrium.", "Khi nhiệt độ bằng nhau, sự truyền nhiệt dừng lại. Ta gọi là cân bằng nhiệt."]
      ],
      hoiGV: [
        ["Does ice give “cold” to the drink?", "Đá có “truyền lạnh” cho đồ uống không?", "No. The drink gives heat to the ice (không, đồ uống truyền nhiệt cho đá)."]
      ],
      lenh: [["Copy the two key points into your notebook.", "Chép hai ý chính vào vở."]],
      tu: [["thermal equilibrium", "/ˈθɜːml ˌiːkwɪˈlɪbriəm/", "cân bằng nhiệt"], ["higher", "/ˈhaɪə(r)/", "cao hơn"], ["lower", "/ˈləʊə(r)/", "thấp hơn"]],
      meo: "Theo PowerPoint KGV, slide “Ghi nhớ” và “Luyện tập (SGK tr.18)”. Sửa quan niệm sai “truyền lạnh”: chỉ có năng lượng nhiệt truyền từ vật nóng sang vật lạnh."
    },

    /* ===== 9. Năng lực số 1.3.NC1b ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · Năng lực số", en: "Period 1 · Digital skills" },
      tieu: { vi: "Hoạt động số: sắp xếp dữ liệu truyền nhiệt trong bảng tính", en: "Digital task: organise heat-transfer data in a spreadsheet" },
      khoi: [
        { bang: {
          dau: [{ vi: "Thời gian (s)", en: "Time (s)" }, { vi: "Cốc (2) nóng (°C)", en: "Cup (2) hot (°C)" }, { vi: "Cốc (1) lạnh (°C)", en: "Cup (1) cool (°C)" }, { vi: "Chênh lệch (°C)", en: "Difference (°C)" }],
          hang: [
            [{ vi: "0", en: "0" }, { vi: "42,6", en: "42.6" }, { vi: "22,5", en: "22.5" }, { vi: "20,1", en: "20.1" }],
            [{ vi: "30", en: "30" }, { vi: "40,4", en: "40.4" }, { vi: "23,1", en: "23.1" }, { vi: "17,3", en: "17.3" }],
            [{ vi: "60", en: "60" }, { vi: "38,9", en: "38.9" }, { vi: "23,6", en: "23.6" }, { vi: "15,3", en: "15.3" }],
            [{ vi: "90", en: "90" }, { vi: "37,6", en: "37.6" }, { vi: "24,1", en: "24.1" }, { vi: "13,5", en: "13.5" }],
            [{ vi: "120", en: "120" }, { vi: "36,5", en: "36.5" }, { vi: "24,5", en: "24.5" }, { vi: "12,0", en: "12.0" }]
          ]
        } },
        { ds: [
          { vi: "**Bước 1 (1.3.NC1b):** nhập bảng; cột “Chênh lệch” dùng công thức `=B2-C2`; đặt tên cột rõ ràng, có đơn vị.", en: "**Step 1 (1.3.NC1b):** enter the table; in the “Difference” column use `=B2-C2`; give every column a clear name with its unit." },
          { vi: "**Bước 2:** chọn ba cột đầu, chèn biểu đồ đường (nhiệt độ – thời gian). Nhận xét: hai đường tiến lại gần nhau; chênh lệch nhiệt độ giảm dần → hệ tiến tới cân bằng nhiệt.", en: "**Step 2:** select the first three columns and insert a line chart (temperature – time). Comment: the two lines get closer; the difference gets smaller → the system approaches thermal equilibrium." }
        ], so: true },
        { p: { vi: "Số liệu minh hoạ (đầu và cuối khớp Bảng 3.1). Có thể dùng số đo của nhóm, đo mỗi 30 giây.", en: "Sample data (the first and last rows match Table 3.1). You can use your group's own readings every 30 seconds." } }
      ],
      giang: [
        ["Let's put the readings in a spreadsheet and draw a line chart.", "Nhập số đo vào bảng tính và vẽ biểu đồ đường."],
        ["Look: the hot line goes down, the cool line goes up. The gap gets smaller.", "Quan sát: đường nóng đi xuống, đường lạnh đi lên. Khoảng cách nhỏ dần."]
      ],
      hoiGV: [
        ["What will the difference be at thermal equilibrium?", "Khi cân bằng nhiệt, chênh lệch bằng bao nhiêu?", "Zero (bằng 0)."],
        ["Is the temperature change faster at the start or at the end?", "Nhiệt độ thay đổi nhanh hơn lúc đầu hay lúc sau?", "At the start, when the difference is large (lúc đầu, khi chênh lệch lớn)."]
      ],
      lenh: [["Insert a line chart and give it a title.", "Chèn biểu đồ đường và đặt tiêu đề."]],
      tu: [["line chart", "/laɪn tʃɑːt/", "biểu đồ đường"], ["column", "/ˈkɒləm/", "cột"], ["difference", "/ˈdɪfrəns/", "hiệu, chênh lệch"]],
      meo: "Hoạt động cho năng lực số 1.3.NC1b (Phụ lục I/III). Bảng là SỐ LIỆU MINH HOẠ (chỉ số đầu và cuối lấy từ Bảng 3.1 SGK). Không có máy tính: học sinh vẽ đồ thị trên giấy kẻ ô; có thể giao bước 2 về nhà."
    },

    /* ===== 10. II.1 Thang Celsius ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · II. Thang nhiệt độ", en: "Period 1 · II. Temperature scales" },
      tieu: { vi: "1. Thang nhiệt độ Celsius", en: "1. The Celsius scale" },
      khoi: [
        { ds: [
          { vi: "Hai mốc nhiệt độ: nhiệt độ **nóng chảy của nước đá tinh khiết** là **0 °C** và nhiệt độ **sôi của nước tinh khiết** là **100 °C** (ở áp suất tiêu chuẩn).", en: "Two fixed points: the **melting point of pure ice** is **0 °C** and the **boiling point of pure water** is **100 °C** (at standard pressure)." },
          { vi: "Khoảng giữa hai mốc chia thành **100 khoảng bằng nhau**; mỗi khoảng ứng với **1 °C** (vì vậy còn gọi là thang bách phân).", en: "The interval between them is divided into **100 equal parts**; each part is **1 °C** (so it is also called the centigrade scale)." },
          { vi: "Kí hiệu nhiệt độ: **t**, đơn vị **°C**. Nhiệt độ thấp hơn 0 °C mang giá trị âm.", en: "Symbol: **t**, unit **°C**. Temperatures below 0 °C are negative." }
        ] },
        { p: { vi: "Thang mang tên nhà thiên văn học người Thuỵ Điển Anders Celsius (1701–1744).", en: "The scale is named after the Swedish astronomer Anders Celsius (1701–1744)." } }
      ],
      giang: [
        ["The Celsius scale has two fixed points: ice melts at zero and water boils at one hundred degrees.", "Thang Celsius có hai mốc: nước đá tan ở 0 độ, nước sôi ở 100 độ."],
        ["We divide the gap into one hundred equal parts. Each part is one degree Celsius.", "Chia khoảng đó thành 100 phần bằng nhau. Mỗi phần là 1 độ C."]
      ],
      hoiGV: [
        ["Why must the water be pure?", "Vì sao nước phải tinh khiết?", "Impurities like salt change the melting and boiling points (tạp chất như muối làm thay đổi nhiệt độ nóng chảy, sôi)."],
        ["How do you read “−5 °C” in English?", "Đọc “−5 °C” bằng tiếng Anh thế nào?", "Minus five degrees Celsius."]
      ],
      lenh: [["Answer question 1 on the worksheet.", "Trả lời câu 1 trong phiếu học tập."]],
      tu: [["degree Celsius", "/dɪˈɡriː ˈselsiəs/", "độ C"], ["melting point", "/ˈmeltɪŋ pɔɪnt/", "nhiệt độ nóng chảy"], ["boiling point", "/ˈbɔɪlɪŋ pɔɪnt/", "nhiệt độ sôi"], ["pure", "/pjʊə(r)/", "tinh khiết"]],
      meo: "Theo PowerPoint KGV, “Phiếu học tập” câu 1 và slide “1. Thang nhiệt độ Celsius”; PPTVL 12 (tiểu sử Celsius 1701–1744, “thang bách phân”, giá trị âm). Hoạt động cặp đôi theo phiếu học tập 4 câu."
    },

    /* ===== 11. II.2 Thang Kelvin ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · II. Thang nhiệt độ", en: "Period 1 · II. Temperature scales" },
      tieu: { vi: "2. Thang nhiệt độ Kelvin (thang nhiệt độ tuyệt đối)", en: "2. The Kelvin scale (absolute temperature scale)" },
      khoi: [
        { ds: [
          { vi: "Mốc thứ nhất: **nhiệt độ không tuyệt đối**, định nghĩa là **0 K**.", en: "First fixed point: **absolute zero**, defined as **0 K**." },
          { vi: "Mốc thứ hai: **nhiệt độ điểm ba của nước** – nước đá, nước và hơi nước cùng tồn tại cân bằng – định nghĩa là **273,16 K** (bằng 0,01 °C).", en: "Second fixed point: **the triple point of water** – ice, water and water vapour exist together in equilibrium – defined as **273.16 K** (equal to 0.01 °C)." },
          { vi: "**1 K** bằng **1/273,16** khoảng cách giữa nhiệt độ không tuyệt đối và nhiệt độ điểm ba của nước. Độ lớn của 1 K bằng độ lớn của 1 °C.", en: "**1 K** is **1/273.16** of the interval between absolute zero and the triple point of water. One kelvin is the same size as one degree Celsius." },
          { vi: "Kí hiệu: **T**, đơn vị **K** (đọc là “ken-vin”, **không** viết °K). Kelvin là đơn vị nhiệt độ trong hệ SI.", en: "Symbol: **T**, unit **K** (say “kelvin”, **not** “degrees kelvin”, no ° sign). The kelvin is the SI unit of temperature." }
        ] },
        { p: { vi: "Thang mang tên nhà vật lí William Thomson – Huân tước Kelvin (1824–1907).", en: "The scale is named after the physicist William Thomson, Lord Kelvin (1824–1907)." } }
      ],
      giang: [
        ["The Kelvin scale starts at absolute zero, zero kelvin.", "Thang Kelvin bắt đầu từ nhiệt độ không tuyệt đối, 0 K."],
        ["The second point is the triple point of water: 273.16 kelvin.", "Mốc thứ hai là điểm ba của nước: 273,16 K."],
        ["One kelvin is the same size as one degree Celsius. We say kelvin, not degrees kelvin.", "1 K có độ lớn bằng 1 °C. Ta nói “kelvin”, không nói “độ kelvin”."]
      ],
      hoiGV: [
        ["What happens at the triple point of water?", "Ở điểm ba của nước có gì đặc biệt?", "Ice, water and vapour exist together (ba thể cùng tồn tại)."],
        ["Can a Kelvin temperature be negative?", "Nhiệt độ Kelvin có âm được không?", "No, the lowest is 0 K (không, thấp nhất là 0 K)."]
      ],
      lenh: [["Answer question 1 for the Kelvin scale.", "Trả lời câu 1 phần thang Kelvin."]],
      tu: [["triple point", "/ˈtrɪpl pɔɪnt/", "điểm ba"], ["water vapour", "/ˈwɔːtə ˈveɪpə(r)/", "hơi nước"], ["absolute temperature", "/ˈæbsəluːt ˈtemprətʃə(r)/", "nhiệt độ tuyệt đối"]],
      meo: "Theo PowerPoint KGV, “2. Thang nhiệt độ Kelvin” (Hình 3.4 – điểm ba của nước) và PPTVL 12 (tiểu sử Kelvin 1824–1907). Đã sửa PPTVL 12: 1 K = 1/273,16 khoảng cách hai mốc (gốc ghi thiếu); điểm ba KHÔNG ở áp suất tiêu chuẩn (khoảng 611 Pa). Thông tin thêm cho giáo viên: từ năm 2019, kelvin được định nghĩa lại theo hằng số Boltzmann; SGK vẫn dùng cách định nghĩa theo điểm ba – dạy theo SGK."
    },

    /* ===== 12. Nhiệt độ không tuyệt đối ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · II. Thang nhiệt độ", en: "Period 2 · II. Temperature scales" },
      tieu: { vi: "Nhiệt độ không tuyệt đối (0 K)", en: "Absolute zero (0 K)" },
      khoi: [
        { p: { vi: "**Nhiệt độ không tuyệt đối** là nhiệt độ mà tại đó **động năng chuyển động nhiệt của các phân tử bằng không** và **thế năng tương tác giữa chúng là tối thiểu**. Khi đó nội năng của hệ là tối thiểu. 0 K = −273,15 °C.", en: "**Absolute zero** is the temperature at which **the kinetic energy of thermal motion of the molecules is zero** and **their potential energy of interaction is at a minimum**. The internal energy of the system is then at its minimum. 0 K = −273.15 °C." } },
        { p: { vi: "**Phiếu học tập, câu 3:** Cách hiểu “Ở nhiệt độ không tuyệt đối, các chất không còn năng lượng nữa” có chính xác không? → **Không chính xác**: các chất vẫn có năng lượng (thế năng tương tác), nhưng ở mức tối thiểu.", en: "**Worksheet, question 3:** Is it right to say “At absolute zero, matter has no energy at all”? → **Not correct**: matter still has energy (potential energy of interaction), but at its minimum." } },
        { hoi: {
          cau: { vi: "Các vật không thể có nhiệt độ thấp hơn", en: "No object can have a temperature lower than" },
          chon: [
            { vi: "5 °C.", en: "5 °C." },
            { vi: "−250 °C.", en: "−250 °C." },
            { vi: "100 K.", en: "100 K." },
            { vi: "−273,15 °C.", en: "−273.15 °C." }
          ],
          dung: 3,
          giai: { vi: "−273,15 °C = 0 K là nhiệt độ không tuyệt đối, giới hạn thấp nhất.", en: "−273.15 °C = 0 K is absolute zero, the lowest limit." }
        } }
      ],
      giang: [
        ["At absolute zero, molecules have no kinetic energy of thermal motion.", "Ở nhiệt độ không tuyệt đối, phân tử không có động năng chuyển động nhiệt."],
        ["But they still have potential energy, at its lowest value.", "Nhưng chúng vẫn có thế năng, ở giá trị thấp nhất."],
        ["Nothing can be colder than absolute zero.", "Không gì có thể lạnh hơn nhiệt độ không tuyệt đối."]
      ],
      hoiGV: [["Is internal energy zero at absolute zero?", "Ở 0 K nội năng có bằng 0 không?", "No, it is at its minimum (không, nội năng tối thiểu)."]],
      lenh: [["Answer questions 2 and 3 on the worksheet.", "Trả lời câu 2 và 3 trong phiếu học tập."]],
      tu: [["minimum", "/ˈmɪnɪməm/", "tối thiểu"], ["thermal motion", "/ˈθɜːml ˈməʊʃn/", "chuyển động nhiệt"]],
      meo: "Theo PowerPoint KGV, phiếu học tập câu 2, 3 và slide “Nhiệt độ không tuyệt đối”; câu trắc nghiệm theo KGV (Câu 3). KGV có video về độ không tuyệt đối – bỏ (không dùng video); giáo viên có thể kể: các phòng thí nghiệm đã làm lạnh vật chất đến rất gần 0 K nhưng không đạt được 0 K."
    },

    /* ===== 13. Chuyển đổi ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Thang nhiệt độ", en: "Period 2 · II. Temperature scales" },
      tieu: { vi: "3. Chuyển đổi giữa thang Celsius và thang Kelvin", en: "3. Converting between Celsius and Kelvin" },
      khoi: [
        { cot: [
          [
            { hinh: "../bai/hinh/vl12-b03-thang-nhiet-do.svg", w: 560, h: 360,
              alt: "Hai nhiệt kế: thang Celsius và thang Kelvin; 100 °C ứng với 373 K, 0 °C ứng với 273 K, −273 °C ứng với 0 K; ΔT = Δt",
              chu: { vi: "So sánh hai thang (làm tròn 273).", en: "The two scales side by side (rounded to 273)." } }
          ],
          [
            { p: { vi: "0 K ứng với −273,15 °C, và 1 K = 1 °C về độ lớn, nên:", en: "0 K is −273.15 °C, and 1 K is the same size as 1 °C, so:" } },
            { p: { vi: "**T (K) = t (°C) + 273,15**  ·  **t (°C) = T (K) − 273,15**", en: "**T (K) = t (°C) + 273.15**  ·  **t (°C) = T (K) − 273.15**" } },
            { p: { vi: "Độ chênh lệch nhiệt độ như nhau ở hai thang: **ΔT (K) = Δt (°C)**. Khi tính gần đúng có thể dùng 273.", en: "A temperature difference is the same on both scales: **ΔT (K) = Δt (°C)**. For rough work we can use 273." } }
          ]
        ] },
        { bang: {
          dau: [{ vi: "Luyện tập 2 (Hình 3.3)", en: "Practice 2 (Figure 3.3)" }, { vi: "°C", en: "°C" }, { vi: "K", en: "K" }],
          hang: [
            [{ vi: "a", en: "a" }, { vi: "4 027", en: "4 027" }, { vi: "4 027 + 273 = **4 300**", en: "4 027 + 273 = **4 300**" }],
            [{ vi: "b", en: "b" }, { vi: "1 811 − 273 = **1 538**", en: "1 811 − 273 = **1 538**" }, { vi: "1 811", en: "1 811" }],
            [{ vi: "c", en: "c" }, { vi: "100", en: "100" }, { vi: "**373**", en: "**373**" }],
            [{ vi: "d", en: "d" }, { vi: "−183", en: "−183" }, { vi: "−183 + 273 = **90**", en: "−183 + 273 = **90**" }]
          ]
        } }
      ],
      giang: [
        ["To change Celsius to kelvin, add 273.15.", "Đổi từ độ C sang kelvin: cộng 273,15."],
        ["To change kelvin to Celsius, subtract 273.15.", "Đổi từ kelvin sang độ C: trừ 273,15."],
        ["A change of one degree Celsius is a change of one kelvin.", "Thay đổi 1 °C cũng là thay đổi 1 K."]
      ],
      hoiGV: [
        ["What is 27 °C in kelvin?", "27 °C bằng bao nhiêu kelvin?", "About 300 K (27 + 273 = 300)."],
        ["Prove the formula, question 4 on the worksheet.", "Chứng minh công thức, câu 4 phiếu học tập.", "0 K ↔ −273.15 °C and equal degree size, so T = t + 273.15 (cùng độ lớn độ chia)."]
      ],
      lenh: [["Fill in the missing values, rounded to whole numbers.", "Điền các giá trị còn thiếu, làm tròn đến hàng đơn vị."]],
      tu: [["add", "/æd/", "cộng"], ["subtract", "/səbˈtrækt/", "trừ"], ["round", "/raʊnd/", "làm tròn"]],
      meo: "Theo PowerPoint KGV, mục “3. Chuyển đổi giữa các thang nhiệt độ” và “Luyện tập 2 (SGK tr.19) – Hình 3.3”. PowerPoint chỉ còn bốn số đã cho (4027 °C, 1811 K, 100 °C, −183 °C), mất các ô “?” → đã tính lại với 273,15 rồi làm tròn: 4 300 K; 1 538 °C; 373 K; 90 K. Thầy đối chiếu tên vật/hiện tượng trên Hình 3.3 SGK nếu muốn nêu thêm."
    },

    /* ---- Thêm: thang Fahrenheit ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Mở rộng · Extension", en: "Extension" },
      tieu: { vi: "Em có biết: thang Fahrenheit (°F)", en: "Did you know? The Fahrenheit scale (°F)" },
      khoi: [
        { ds: [
          { vi: "Một số nước (như Hoa Kỳ) dùng thang Fahrenheit: nước đá tan ở **32 °F**, nước sôi ở **212 °F**; khoảng giữa chia 180 phần.", en: "Some countries (like the USA) use the Fahrenheit scale: ice melts at **32 °F**, water boils at **212 °F**; the interval has 180 parts." },
          { vi: "Công thức: **t(°F) = 1,8·t(°C) + 32**. Ví dụ: 37 °C → 1,8 · 37 + 32 = **98,6 °F**.", en: "Formula: **t(°F) = 1.8 × t(°C) + 32**. Example: 37 °C → 1.8 × 37 + 32 = **98.6 °F**." },
          { vi: "Chú ý: 1,8t + 32 là công thức đổi sang °F, **không** phải sang K.", en: "Note: 1.8t + 32 converts to °F, **not** to kelvin." }
        ] }
      ],
      giang: [["In the USA, people use degrees Fahrenheit. Water boils at 212 degrees Fahrenheit.", "Ở Hoa Kỳ, người ta dùng độ F. Nước sôi ở 212 °F."]],
      hoiGV: [["A weather app shows 86 °F. Is it hot?", "Ứng dụng thời tiết báo 86 °F. Trời có nóng không?", "Yes: (86 − 32)/1.8 = 30 °C (có, 30 °C)."]],
      tu: [["Fahrenheit", "/ˈfærənhaɪt/", "độ F (Fa-ren-hai)"]],
      meo: "Phần thêm, không có trong yêu cầu cần đạt: theo PowerPoint PPTVL 12 (đúng/sai câu 2: 32 °F, 212 °F) và phương án nhiễu của KGV câu 1. Hữu ích cho học sinh đọc tài liệu tiếng Anh, ứng dụng thời tiết của Mỹ."
    },

    /* ===== 15. Năng lực số 1.1 + 5.2 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Năng lực số", en: "Period 2 · Digital skills" },
      tieu: { vi: "Hoạt động số: tra cứu và làm bộ chuyển đổi nhiệt độ", en: "Digital task: search and build a temperature converter" },
      khoi: [
        { ds: [
          { vi: "**Bước 1 – Tìm kiếm (1.1.NC1b):** dùng từ khoá tiếng Anh có ngoặc kép: `\"absolute zero\" kelvin`, `\"triple point of water\"`. Lọc nguồn: ưu tiên trang của viện đo lường, trường đại học, từ điển bách khoa; ghi lại hai nguồn và đối chiếu số liệu (−273,15 °C; 273,16 K).", en: "**Step 1 – Search (1.1.NC1b):** use English keywords in quotes: `\"absolute zero\" kelvin`, `\"triple point of water\"`. Filter sources: prefer measurement institutes, universities, encyclopaedias; write down two sources and compare the numbers (−273.15 °C; 273.16 K)." },
          { vi: "**Bước 2 – Bộ chuyển đổi (5.2.NC1b):** trong bảng tính, cột A nhập t (°C), ô B2 gõ `=A2+273.15`, kéo xuống; thêm cột C đổi ngược `=B2-273.15` để kiểm tra.", en: "**Step 2 – Converter (5.2.NC1b):** in a spreadsheet, put t (°C) in column A, type `=A2+273.15` in B2 and fill down; add column C `=B2-273.15` to check backwards." },
          { vi: "**Bước 3:** dùng bộ chuyển đổi cho các giá trị: thân nhiệt 37 °C, nhiệt độ phòng 25 °C, ngăn đá −18 °C, nước sôi 100 °C.", en: "**Step 3:** use your converter for: body temperature 37 °C, room temperature 25 °C, a freezer −18 °C, boiling water 100 °C." }
        ], so: true },
        { bang: {
          dau: [{ vi: "t (°C)", en: "t (°C)" }, { vi: "37", en: "37" }, { vi: "25", en: "25" }, { vi: "−18", en: "−18" }, { vi: "100", en: "100" }],
          hang: [[{ vi: "T (K)", en: "T (K)" }, { vi: "310,15", en: "310.15" }, { vi: "298,15", en: "298.15" }, { vi: "255,15", en: "255.15" }, { vi: "373,15", en: "373.15" }]]
        } }
      ],
      giang: [
        ["Use quotation marks in your search to find the exact phrase.", "Dùng dấu ngoặc kép khi tìm kiếm để tìm đúng cụm từ."],
        ["Check the numbers in two reliable sources.", "Kiểm tra số liệu ở hai nguồn đáng tin cậy."],
        ["Then make a converter: one formula, then fill down.", "Rồi làm bộ chuyển đổi: một công thức, rồi kéo xuống."]
      ],
      hoiGV: [
        ["Why do we compare two sources?", "Vì sao phải đối chiếu hai nguồn?", "To check the information is correct (để chắc thông tin đúng)."],
        ["Why do we add column C?", "Vì sao thêm cột C?", "To check the formula: we should get the starting value back (để kiểm tra công thức)."]
      ],
      lenh: [["Work in pairs: one searches, one builds the spreadsheet.", "Làm theo cặp: một bạn tìm kiếm, một bạn làm bảng tính."]],
      tu: [["quotation marks", "/kwəʊˈteɪʃn mɑːks/", "dấu ngoặc kép"], ["source", "/sɔːs/", "nguồn"], ["fill down", "/fɪl daʊn/", "kéo (công thức) xuống"]],
      meo: "Hoạt động cho năng lực số 1.1.NC1b và 5.2.NC1b (Phụ lục I/III). Trang trình chiếu không nhúng liên kết ngoài – học sinh tự tìm theo từ khoá. Đã tính lại: 37 + 273,15 = 310,15; 25 → 298,15; −18 → 255,15; 100 → 373,15. Thiếu thời gian: làm bước 1 ở nhà."
    },

    /* ===== 16. III. Nhiệt kế ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Nhiệt kế", en: "Period 2 · III. Thermometers" },
      tieu: { vi: "III. Nhiệt kế", en: "III. Thermometers" },
      khoi: [
        { p: { vi: "Nhiệt kế đo nhiệt độ thông qua một **đại lượng vật lí thay đổi theo nhiệt độ** theo quy luật đã biết.", en: "A thermometer measures temperature through a **physical quantity that changes with temperature** in a known way." } },
        { bang: {
          dau: [{ vi: "Loại nhiệt kế", en: "Type" }, { vi: "Tính chất dùng để đo", en: "Property used" }],
          hang: [
            [{ vi: "Nhiệt kế chất lỏng (thuỷ ngân, rượu)", en: "Liquid-in-glass (mercury, alcohol)" }, { vi: "Sự dãn nở vì nhiệt của chất lỏng (độ cao cột chất lỏng)", en: "Thermal expansion of a liquid (the length of the liquid column)" }],
            [{ vi: "Nhiệt kế điện trở", en: "Resistance thermometer" }, { vi: "Điện trở của dây kim loại thay đổi theo nhiệt độ", en: "The resistance of a metal wire changes with temperature" }],
            [{ vi: "Cặp nhiệt điện", en: "Thermocouple" }, { vi: "Hiệu điện thế của cặp nhiệt điện", en: "The voltage of a thermocouple" }],
            [{ vi: "Nhiệt kế hồng ngoại", en: "Infrared thermometer" }, { vi: "Bức xạ hồng ngoại vật phát ra", en: "The infrared radiation an object gives out" }]
          ]
        } },
        { p: { vi: "**An toàn:** thuỷ ngân dễ bay hơi, rất độc. Nếu nhiệt kế thuỷ ngân vỡ: mở cửa cho thoáng; dùng băng dính/giấy cứng gom các hạt vào lọ thuỷ tinh đậy kín; **không** dùng chổi, máy hút bụi, **không** đổ xuống cống.", en: "**Safety:** mercury evaporates easily and is very toxic. If a mercury thermometer breaks: open the windows; collect the drops with sticky tape or card into a closed glass jar; do **not** use a broom or a vacuum cleaner, do **not** pour it down the drain." } }
      ],
      giang: [
        ["A thermometer uses something that changes with temperature.", "Nhiệt kế dùng một tính chất thay đổi theo nhiệt độ."],
        ["A mercury thermometer uses expansion. An electronic thermometer often uses resistance.", "Nhiệt kế thuỷ ngân dùng sự dãn nở. Nhiệt kế điện tử thường dùng điện trở."],
        ["Mercury is toxic. If a thermometer breaks, never use a broom or a vacuum cleaner.", "Thuỷ ngân độc. Nếu nhiệt kế vỡ, không dùng chổi hay máy hút bụi."]
      ],
      hoiGV: [
        ["Which thermometer do doctors use at school entrances to check many people quickly?", "Ở cổng trường, đo nhanh nhiều người thì dùng nhiệt kế nào?", "An infrared thermometer (nhiệt kế hồng ngoại)."],
        ["Why can't a mercury thermometer measure a steel furnace?", "Vì sao nhiệt kế thuỷ ngân không đo được lò luyện kim?", "The temperature is far above its range; glass and mercury cannot stand it (vượt giới hạn đo)."]
      ],
      lenh: [["Look at the table and name one thermometer at home.", "Xem bảng và kể tên một loại nhiệt kế ở nhà em."]],
      tu: [["mercury", "/ˈmɜːkjəri/", "thuỷ ngân"], ["thermocouple", "/ˈθɜːməʊkʌpl/", "cặp nhiệt điện"], ["infrared", "/ˌɪnfrəˈred/", "hồng ngoại"], ["toxic", "/ˈtɒksɪk/", "độc"]],
      meo: "Theo PowerPoint PPTVL 12, phần III. Nhiệt kế (các loại, bảng nguyên lí nhiệt kế thuỷ ngân – điện trở, “Xử trí khi nhiệt kế thuỷ ngân vỡ”) và câu đúng/sai của KGV về các tính chất dùng chế tạo nhiệt kế. PPTVL có ý “rắc bột lưu huỳnh” – để giáo viên nói thêm nếu cần."
    },

    /* ===== 17. AI – NLd, NLb ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · AI – NLd, NLb", en: "Period 2 · AI – NLd, NLb" },
      tieu: { vi: "Thiết kế hệ thống AI cảnh báo rủi ro nhiệt độ", en: "Design an AI temperature-risk warning system" },
      khoi: [
        { hinh: "vl12-bai03/he-thong-canh-bao.svg", w: 900, h: 340,
          alt: "Sơ đồ khối: đầu vào (cảm biến nhiệt độ, độ ẩm, gió, camera nhiệt, thời gian, địa điểm) → mô hình AI (học từ dữ liệu cũ, so với ngưỡng, mức rủi ro) → đầu ra (cảnh báo, chuông, bản đồ, dừng máy); con người kiểm tra và quyết định",
          chu: { vi: "Cấu trúc một hệ thống giám sát nhiệt độ thông minh (NLd).", en: "The structure of a smart temperature-monitoring system (NLd)." } },
        { ds: [
          { vi: "**NLd – nhóm thiết kế:** chọn một tình huống (cháy rừng ở rừng tràm; máy bơm nước quá nhiệt). Ghi: cảm biến nào? ngưỡng cảnh báo là bao nhiêu °C? nhiệt độ tăng nhanh thế nào thì báo động? ai nhận cảnh báo?", en: "**NLd – group design:** choose a case (a forest fire in a melaleuca forest; an overheating water pump). Write: which sensors? what warning limit in °C? how fast a rise sets off the alarm? who gets the warning?" },
          { vi: "**NLb – đạo đức AI:** camera nhiệt có AI ở sân bay, bệnh viện có thể nhận diện khuôn mặt người bị sốt. Ai được xem dữ liệu? lưu bao lâu? có cần thông báo cho mọi người không? Dữ liệu sức khoẻ là dữ liệu riêng tư cần được bảo vệ.", en: "**NLb – AI ethics:** AI thermal cameras at airports or hospitals can recognise the faces of people with a fever. Who can see the data? For how long is it kept? Should people be told? Health data are private and must be protected." }
        ] }
      ],
      giang: [
        ["An AI warning system has inputs, a model and outputs.", "Hệ thống AI cảnh báo có đầu vào, mô hình và đầu ra."],
        ["Sensors measure temperature. The model decides the risk level. The output is a warning.", "Cảm biến đo nhiệt độ. Mô hình quyết định mức rủi ro. Đầu ra là cảnh báo."],
        ["People must check the warnings and protect personal data.", "Con người phải kiểm tra cảnh báo và bảo vệ dữ liệu cá nhân."]
      ],
      hoiGV: [
        ["Why should the system look at how fast the temperature rises, not only its value?", "Vì sao hệ thống nên xét tốc độ tăng nhiệt độ, không chỉ giá trị?", "A fast rise can warn earlier, before the limit is reached (cảnh báo sớm hơn)."],
        ["Is it OK to keep thermal images of every student without telling them?", "Lưu ảnh nhiệt của mọi học sinh mà không báo có ổn không?", "No; people should be told, and data should be kept safe and deleted when not needed (không ổn)."]
      ],
      lenh: [["Each group draws its own system in three boxes.", "Mỗi nhóm vẽ hệ thống của mình thành ba khối."]],
      tu: [["risk", "/rɪsk/", "rủi ro"], ["limit", "/ˈlɪmɪt/", "ngưỡng, giới hạn"], ["overheat", "/ˌəʊvəˈhiːt/", "quá nhiệt"], ["ethics", "/ˈeθɪks/", "đạo đức"]],
      meo: "Đáp ứng NLd, NLb (khung 3439) và mục tiêu tích hợp AI (cấu trúc hệ thống giám sát nhiệt độ thông minh, trách nhiệm của con người) của Phụ lục I/III. Ví dụ rừng tràm gần gũi với Phú Quốc, U Minh. Không đưa ra ngưỡng nhiệt độ “chuẩn” nào – các nhóm tự đề xuất và giải thích lí do."
    },

    /* ===== 18. Luyện tập: trắc nghiệm ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm nhiều lựa chọn", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Công thức chuyển nhiệt độ từ thang Celsius sang thang Kelvin là", en: "1. The formula to convert Celsius to kelvin is" },
          chon: [
            { vi: "T(K) = t(°C) + 273.", en: "T(K) = t(°C) + 273." },
            { vi: "T(K) = 1,8t(°C) + 32.", en: "T(K) = 1.8t(°C) + 32." },
            { vi: "T(K) = t(°C) − 273.", en: "T(K) = t(°C) − 273." },
            { vi: "T(K) = 1,8t(°C) − 32.", en: "T(K) = 1.8t(°C) − 32." }
          ],
          dung: 0,
          giai: { vi: "T = t + 273 (gần đúng của 273,15). 1,8t + 32 là đổi sang °F.", en: "T = t + 273 (rounded from 273.15). 1.8t + 32 converts to °F." }
        } },
        { hoi: {
          cau: { vi: "2. Hai hệ ở trạng thái cân bằng nhiệt thì chúng nhất thiết phải", en: "2. Two systems in thermal equilibrium must" },
          chon: [
            { vi: "có cùng nhiệt độ.", en: "have the same temperature." },
            { vi: "chứa cùng một lượng nhiệt.", en: "contain the same amount of heat." },
            { vi: "có cùng khối lượng.", en: "have the same mass." },
            { vi: "được cấu tạo từ cùng một chất.", en: "be made of the same substance." }
          ],
          dung: 0,
          giai: { vi: "Cân bằng nhiệt nghĩa là cùng nhiệt độ.", en: "Thermal equilibrium means the same temperature." }
        } },
        { hoi: {
          cau: { vi: "3. Kết luận nào **không đúng** về thang Kelvin?", en: "3. Which statement about the Kelvin scale is **not correct**?" },
          chon: [
            { vi: "Kí hiệu nhiệt độ là T.", en: "The symbol of temperature is T." },
            { vi: "Nhiệt độ không tuyệt đối được định nghĩa là 0 K.", en: "Absolute zero is defined as 0 K." },
            { vi: "Nhiệt độ điểm ba của nước được định nghĩa là 273,16 K.", en: "The triple point of water is defined as 273.16 K." },
            { vi: "Mỗi độ chia bằng 1/100 khoảng cách giữa hai mốc của thang này.", en: "Each division is 1/100 of the interval between its two fixed points." }
          ],
          dung: 3,
          giai: { vi: "1 K bằng 1/273,16 khoảng cách từ 0 K đến điểm ba của nước, không phải 1/100.", en: "1 K is 1/273.16 of the interval from 0 K to the triple point, not 1/100." }
        } },
        { hoi: {
          cau: { vi: "4. Dự báo thời tiết: nhiệt độ ở Hà Nội từ 25 °C đến 29 °C. Theo thang Kelvin là (lấy 273)", en: "4. A forecast says Ha Noi will be 25 °C to 29 °C. In kelvin (use 273) this is" },
          chon: [
            { vi: "từ 302 K đến 306 K.", en: "302 K to 306 K." },
            { vi: "từ 298 K đến 302 K.", en: "298 K to 302 K." },
            { vi: "từ 290 K đến 294 K.", en: "290 K to 294 K." },
            { vi: "từ 295 K đến 299 K.", en: "295 K to 299 K." }
          ],
          dung: 1,
          giai: { vi: "25 + 273 = 298 K; 29 + 273 = 302 K.", en: "25 + 273 = 298 K; 29 + 273 = 302 K." }
        } }
      ],
      giang: [["Read each question and choose the best answer.", "Đọc từng câu và chọn đáp án đúng nhất."], ["Question three asks for the statement that is not correct.", "Câu 3 hỏi phát biểu không đúng."]],
      hoiGV: [["In question 1, what does 1.8t + 32 give?", "Ở câu 1, 1,8t + 32 cho ta đại lượng gì?", "Degrees Fahrenheit (độ F)."]],
      lenh: [["Show your answer with your fingers.", "Giơ ngón tay chọn đáp án."]],
      tu: [["forecast", "/ˈfɔːkɑːst/", "dự báo"], ["division", "/dɪˈvɪʒn/", "độ chia"]],
      meo: "Câu 1–3 theo PowerPoint KGV (Câu 1, 2, 4); câu 4 theo PowerPoint PPTVL 12 (Câu 1, sửa phương án D “295 K đến 399 K” – lỗi gõ – thành 295 K đến 299 K). Đáp án đã kiểm tra lại."
    },

    /* ===== 19. Luyện tập: đúng/sai ===== */
    {
      phut: 3,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trắc nghiệm đúng – sai: chọn nhiệt kế", en: "True or false: choosing a thermometer" },
      khoi: [
        { bang: {
          dau: [{ vi: "Loại nhiệt kế", en: "Thermometer" }, { vi: "Thang đo", en: "Range" }],
          hang: [
            [{ vi: "Thuỷ ngân", en: "Mercury" }, { vi: "−10 °C đến 110 °C", en: "−10 °C to 110 °C" }],
            [{ vi: "Rượu", en: "Alcohol" }, { vi: "−30 °C đến 60 °C", en: "−30 °C to 60 °C" }],
            [{ vi: "Kim loại", en: "Metal" }, { vi: "0 °C đến 400 °C", en: "0 °C to 400 °C" }],
            [{ vi: "Y tế", en: "Clinical" }, { vi: "34 °C đến 42 °C", en: "34 °C to 42 °C" }]
          ]
        } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Có thể dùng nhiệt kế thuỷ ngân trên để đo nhiệt độ nước đang sôi.", en: "The mercury thermometer can measure boiling water.", dung: true,
              giai: { vi: "Đúng: 100 °C nằm trong thang −10 °C đến 110 °C.", en: "True: 100 °C is inside −10 °C to 110 °C." } },
            { vi: "Có thể dùng nhiệt kế y tế để đo nhiệt độ không khí trong phòng.", en: "The clinical thermometer can measure room air.", dung: false,
              giai: { vi: "Sai: nhiệt độ phòng thường dưới 34 °C, ngoài thang đo.", en: "False: room temperature is usually below 34 °C, outside its range." } },
            { vi: "Có thể dùng nhiệt kế rượu để đo nhiệt độ của bàn là đang nóng.", en: "The alcohol thermometer can measure a hot iron.", dung: false,
              giai: { vi: "Sai: bàn là nóng hơn 60 °C nhiều; dùng nhiệt kế kim loại.", en: "False: a hot iron is far above 60 °C; use the metal thermometer." } },
            { vi: "Có thể chế tạo nhiệt kế dựa vào điện trở của dây kim loại thay đổi theo nhiệt độ.", en: "We can make a thermometer from the change of a metal wire's resistance with temperature.", dung: true,
              giai: { vi: "Đúng: nhiệt kế điện trở.", en: "True: a resistance thermometer." } },
            { vi: "Đơn vị đo nhiệt độ trong hệ SI là độ C (°C).", en: "The SI unit of temperature is the degree Celsius (°C).", dung: false,
              giai: { vi: "Sai: đơn vị SI là kelvin (K).", en: "False: the SI unit is the kelvin (K)." } },
            { vi: "Nước đá tinh khiết đang tan có nhiệt độ 273 °F.", en: "Pure melting ice is at 273 °F.", dung: false,
              giai: { vi: "Sai: 0 °C = 273,15 K = 32 °F.", en: "False: 0 °C = 273.15 K = 32 °F." } }
          ]
        } }
      ],
      giang: [["Look at the table. Then say true or false.", "Xem bảng rồi trả lời đúng hay sai."]],
      hoiGV: [["Which thermometer would you choose for a fridge?", "Em chọn nhiệt kế nào để đo trong tủ lạnh?", "Alcohol (−30 °C to 60 °C) (nhiệt kế rượu)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."], ["Show your cards!", "Giơ thẻ lên!"]],
      tu: [["range", "/reɪndʒ/", "thang đo, giới hạn đo"], ["clinical thermometer", "/ˈklɪnɪkl θəˈmɒmɪtə(r)/", "nhiệt kế y tế"]],
      meo: "Theo PowerPoint PPTVL 12 (đúng/sai câu 4 – bảng nhiệt kế; câu 1d; câu 2b) và KGV (đúng/sai về nguyên tắc nhiệt kế). Đáp án đã kiểm tra lại."
    },

    /* ===== 20. Luyện tập: hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Một vật được làm lạnh từ 25 °C xuống 5 °C. Nhiệt độ theo thang Kelvin giảm bao nhiêu?", en: "An object is cooled from 25 °C to 5 °C. By how much does its kelvin temperature fall?" },
              chon: ["30 K", "64 K", "20 K", "−20 K"], dung: 2,
              dap: { vi: "Giảm 20 K (ΔT = Δt).", en: "It falls by 20 K (ΔT = Δt)." } },
            { cau: { vi: "Theo thang Kelvin, nước đang sôi (ở áp suất tiêu chuẩn) có nhiệt độ khoảng", en: "On the Kelvin scale, boiling water (at standard pressure) is at about" },
              chon: ["273 K", "373 K", "212 K", "312 K"], dung: 1,
              dap: { vi: "100 + 273 = 373 K.", en: "100 + 273 = 373 K." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "Nhiệt kế đo từ 273 K đến 1 273 K. Phạm vi đo theo thang Celsius xấp xỉ là", en: "A thermometer reads from 273 K to 1 273 K. Its range in Celsius is about" },
              chon: ["0 °C đến 1 000 °C / 0 °C to 1 000 °C", "0 °C đến 100 °C / 0 °C to 100 °C", "273 °C đến 1 273 °C / 273 °C to 1 273 °C", "134 °C đến 689 °C / 134 °C to 689 °C"], dung: 0,
              dap: { vi: "273 − 273 = 0 °C; 1 273 − 273 = 1 000 °C.", en: "273 − 273 = 0 °C; 1 273 − 273 = 1 000 °C." } },
            { cau: { vi: "Nhiệt kế thuỷ ngân **không thể** đo được nhiệt độ nào?", en: "What can a mercury thermometer **not** measure?" },
              chon: ["Nước đá đang tan / melting ice", "Cơ thể người / the human body", "Khí quyển / the air", "Lò luyện kim / a steel furnace"], dung: 3,
              dap: { vi: "Lò luyện kim có nhiệt độ hàng nghìn độ, vượt xa giới hạn đo.", en: "A steel furnace is thousands of degrees, far above its range." } },
            { cau: { vi: "Theo thang Celsius, khoảng từ nhiệt độ nóng chảy của nước đá đến nhiệt độ sôi của nước được chia thành mấy phần?", en: "On the Celsius scale, how many parts lie between the melting point of ice and the boiling point of water?" },
              chon: ["10", "100", "180", "273"], dung: 1,
              dap: { vi: "100 phần bằng nhau, mỗi phần 1 °C.", en: "100 equal parts, each 1 °C." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Nhiệt truyền từ vật nóng hơn sang vật lạnh hơn.”", en: "Read aloud in English: the rule for the direction of heat flow." },
              dap: { vi: "“Heat flows from a hotter object to a colder object.”", en: "“Heat flows from a hotter object to a colder object.”" } }
          ]
        } }
      ],
      giang: [["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."], ["Answer in English to get two points.", "Trả lời bằng tiếng Anh được hai điểm."]],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have ten seconds to discuss.", "Các em có mười giây để bàn."]],
      tu: [["furnace", "/ˈfɜːnɪs/", "lò nung, lò luyện"], ["range", "/reɪndʒ/", "phạm vi đo"]],
      meo: "Theo PowerPoint KGV (Câu 5, 6, 7) và PPTVL 12 (Câu 9, 10). Đáp án đã kiểm tra lại."
    },

    /* ===== 21. Vận dụng ===== */
    {
      phut: 4,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng (SGK)", en: "Application (textbook)" },
      khoi: [
        { p: { vi: "**Vận dụng 1:** Bản tin thời tiết báo nhiệt độ trung bình ngày – đêm là 24 °C – 17 °C. Chênh lệch nhiệt độ này theo thang Kelvin là bao nhiêu? Nhận xét.", en: "**Application 1:** A weather report gives 24 °C by day and 17 °C at night. What is the difference in kelvin? Comment." } },
        { p: { vi: "→ Celsius: 24 − 17 = 7 °C. Kelvin: 297,15 − 290,15 = **7 K**. Chênh lệch nhiệt độ ở hai thang **bằng nhau**.", en: "→ Celsius: 24 − 17 = 7 °C. Kelvin: 297.15 − 290.15 = **7 K**. The difference is **the same** on both scales." } },
        { p: { vi: "**Vận dụng 2:** Ngày 22/01/1943 ở Spearfish (South Dakota, Hoa Kỳ), lúc 7 h 30 sáng nhiệt độ ngoài trời là −20 °C; hai phút sau tăng lên 7,2 °C. Tính tốc độ tăng nhiệt độ trung bình theo K/s.", en: "**Application 2:** On 22 January 1943 in Spearfish (South Dakota, USA), at 7:30 a.m. the air was −20 °C; two minutes later it was 7.2 °C. Find the average rate of temperature rise in K/s." } },
        { p: { vi: "→ ΔT = 7,2 − (−20) = 27,2 °C = 27,2 K; Δt = 2 · 60 = 120 s → 27,2 / 120 ≈ **0,23 K/s**.", en: "→ ΔT = 7.2 − (−20) = 27.2 °C = 27.2 K; time = 2 × 60 = 120 s → 27.2 / 120 ≈ **0.23 K/s**." } }
      ],
      giang: [
        ["A difference of seven degrees Celsius is seven kelvin.", "Chênh lệch 7 °C cũng là 7 K."],
        ["In Spearfish, the temperature rose more than twenty-seven degrees in just two minutes!", "Ở Spearfish, nhiệt độ tăng hơn 27 độ chỉ trong hai phút!"]
      ],
      hoiGV: [["Why didn't we need to add 273 in application 2?", "Vì sao ở vận dụng 2 không cần cộng 273?", "Because ΔT = Δt; we only need the difference (chỉ cần hiệu nhiệt độ)."]],
      lenh: [["Solve both problems in your notebook.", "Giải hai bài vào vở."]],
      tu: [["average rate", "/ˈævərɪdʒ reɪt/", "tốc độ trung bình"], ["weather report", "/ˈweðə rɪˈpɔːt/", "bản tin thời tiết"]],
      meo: "Theo PowerPoint KGV, “Vận dụng 1, 2 (SGK tr.20)”; đã tính lại: 7 K; 27,2/120 = 0,2267 ≈ 0,23 K/s. Lưu ý kí hiệu: trong SGK, Δt cũng dùng cho độ biến thiên nhiệt độ Celsius – ở đây viết rõ “thời gian = 120 s” để học sinh khỏi nhầm."
    },

    /* ===== 22. Củng cố: ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["temperature", "nhiệt độ"],
            ["thermal equilibrium", "cân bằng nhiệt"],
            ["absolute zero", "nhiệt độ không tuyệt đối"],
            ["triple point", "điểm ba"],
            ["kelvin", "ken-vin (K)"],
            ["degree Celsius", "độ C"],
            ["boiling point", "nhiệt độ sôi"],
            ["melting point", "nhiệt độ nóng chảy"],
            ["thermometer", "nhiệt kế"],
            ["thermocouple", "cặp nhiệt điện"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Match the cards.", "Cùng ôn từ mới. Ghép các thẻ."]],
      hoiGV: [["What is the SI unit of temperature?", "Đơn vị SI của nhiệt độ là gì?", "The kelvin, K."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Trò chơi củng cố theo kết cấu bài. Mỗi đội cử 1 bạn lên ghép; bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 23. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Năng lượng nhiệt truyền từ vật nhiệt độ cao sang vật nhiệt độ thấp; cùng nhiệt độ thì cân bằng nhiệt, không truyền nhiệt.", en: "Heat flows from higher to lower temperature; at the same temperature there is thermal equilibrium and no heat flow." },
          { vi: "Thang Celsius: 0 °C (nước đá tan), 100 °C (nước sôi), 1 °C = 1/100 khoảng cách hai mốc.", en: "Celsius: 0 °C (ice melts), 100 °C (water boils), 1 °C = 1/100 of the interval." },
          { vi: "Thang Kelvin: 0 K (không tuyệt đối), 273,16 K (điểm ba của nước), 1 K = 1/273,16 khoảng cách hai mốc; 1 K = 1 °C về độ lớn.", en: "Kelvin: 0 K (absolute zero), 273.16 K (triple point of water), 1 K = 1/273.16 of the interval; 1 K is the same size as 1 °C." },
          { vi: "T (K) = t (°C) + 273,15; ΔT = Δt. Nhiệt kế đo nhiệt độ qua một đại lượng phụ thuộc nhiệt độ.", en: "T (K) = t (°C) + 273.15; ΔT = Δt. A thermometer uses a quantity that depends on temperature." }
        ] },
        { p: { vi: "Quay lại khởi động: nước lạnh → nhiệt từ tay sang nước; nước nóng → nhiệt từ nước sang tay.", en: "Back to the warm-up: cold water → heat flows from your hand to the water; hot water → from the water to your hand." } }
      ],
      giang: [["Let's sum up the key points of today's lesson.", "Cùng tổng kết các ý chính của bài hôm nay."], ["Remember: T equals t plus 273.15.", "Nhớ: T bằng t cộng 273,15."]],
      hoiGV: [["What is 0 K in degrees Celsius?", "0 K bằng bao nhiêu độ C?", "−273.15 °C."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Theo PowerPoint KGV, slide “Tổng kết”. Gọi lại câu trả lời của học sinh ở slide khởi động."
    },

    /* ===== 24. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Ghi nhớ kiến thức; làm bài tập trong sách bài tập và đề luyện tập Bài 3 trên trang.", en: "Review the lesson; do the workbook exercises and the Lesson 3 practice test on the website." },
          { vi: "**Sản phẩm số:** hoàn thiện bảng tính dữ liệu truyền nhiệt có biểu đồ (1.3.NC1b) và bộ chuyển đổi °C ↔ K (5.2.NC1b); ghi hai nguồn đã tra cứu về nhiệt độ không tuyệt đối (1.1.NC1b).", en: "**Digital product:** finish the heat-transfer spreadsheet with its chart (1.3.NC1b) and the °C ↔ K converter (5.2.NC1b); list two sources you used about absolute zero (1.1.NC1b)." },
          { vi: "**AI (NLd, NLb):** hoàn thiện sơ đồ ba khối của hệ thống cảnh báo của nhóm, kèm hai quy tắc bảo vệ dữ liệu riêng tư.", en: "**AI (NLd, NLb):** finish your group's three-box warning system, with two rules to protect private data." },
          { vi: "Chuẩn bị Bài 4. Nhiệt dung riêng.", en: "Prepare Lesson 4. Specific heat capacity." }
        ], so: true }
      ],
      giang: [["For homework, finish your spreadsheet and your AI warning system.", "Bài về nhà: hoàn thiện bảng tính và hệ thống AI cảnh báo."], ["Next time: specific heat capacity.", "Buổi sau: nhiệt dung riêng."]],
      hoiGV: [["What will you bring next lesson?", "Buổi sau em mang theo gì?", "The spreadsheet file and the group design (tệp bảng tính và bản thiết kế nhóm)."]],
      lenh: [["Send your files before the next lesson.", "Gửi tệp trước buổi học sau."]],
      tu: [["homework", "/ˈhəʊmwɜːk/", "bài về nhà"], ["specific heat capacity", "/spəˈsɪfɪk hiːt kəˈpæsəti/", "nhiệt dung riêng"]],
      meo: "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (sửa tên bài sau theo SGK KNTT: Bài 4. Nhiệt dung riêng). Sản phẩm đáp ứng năng lực số 1.1, 1.3, 5.2 và NLd, NLb (Phụ lục I/III)."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 4. Nhiệt dung riêng.", en: "See you in Lesson 4. Specific heat capacity." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
