/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương I. Vật lí nhiệt – Bài 4. Nhiệt dung riêng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 4–5; yêu cầu cần đạt,
     năng lực số 1.3.NC1a, 2.4.NC1a, 3.2.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "kenhgiaovien_b4_nhiet_dung_rieng.pptx" (khởi động đun dầu ăn và nước; các yếu tố ảnh hưởng đến nhiệt lượng;
     phiếu học tập 4 câu; Q = mcΔT, định nghĩa nhiệt dung riêng; Hoạt động 1–3 tr.21 với Bảng 4.1; thực hành đo nhiệt dung riêng của nước
     – mục đích, dụng cụ, phương án, 6 bước, đồ thị với hai điểm M, N; 7 câu luyện tập; câu đúng/sai về máy nước nóng năng lượng mặt trời).
   - PowerPoint bộ PPTVL 12 (thư mục "PPTVL 12"): tên tệp lệch số bài – "BÀI 5 NHIỆT DUNG RIÊNG.pptx" (fileId 1n1MsdenxQg4EOmUCTIBMlMvlXfgWDUok):
     danh mục dụng cụ, BẢNG SỐ LIỆU thí nghiệm (m = 0,15 kg; 7 lần đọc nhiệt độ, thời gian, công suất), công thức tính c, 6 câu trắc nghiệm,
     4 câu trả lời ngắn.
   - Trang bài học bai/vl12-b04-nhiet-dung-rieng.json (tên tiếng Anh, thuật ngữ). Bài này chưa có hình SVG trên trang → vẽ mới trong vl12-bai04/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV: kết quả thực hành chỉ còn “τM = 100 s, tM = 26 °C; τN = 400 s, tN = 33 °C; sai khác 240 (khoảng 5,7%)”, mất công suất P và khối lượng m
     → bài giảng KHÔNG bịa P, m: chỉ nêu công thức và kết quả khoảng 4 440 J/kg.K (= 4 200 + 240) như KGV. Các chấm đo trên đồ thị là minh hoạ.
   - Hoạt động AI dùng bảng số liệu của PPTVL 12. Tính lại bằng hồi quy tuyến tính: hệ số góc 0,0261 °C/s, P trung bình 15,54 W → c ≈ 3 970 J/kg.K
     (thấp hơn 4 200 khoảng 5%). Nếu chỉ lấy điểm đầu – cuối: c ≈ 4 340 J/kg.K. Kết quả nhỏ hơn 4 200 là điều lạ (hao phí nhiệt thường làm c đo được
     LỚN hơn) → dùng làm tình huống thảo luận về sai số; thầy xem lại nguồn gốc bảng số liệu này.
   - KGV, câu 6 (đồng): bảng gốc còn một dòng (40 W, 146 s) → tính lại c ≈ 382 J/kg.K, chọn đáp án 380 J/kg.K.
   - PPTVL 12: các câu có công thức/số liệu bị mất khi đọc (trắc nghiệm 1, 5, 6; trả lời ngắn 1 thiếu khối lượng) → bỏ. Tiêu đề lạc
     “HIỆN TƯỢNG PHẢN XẠ TOÀN PHẦN”, “Bài giảng Vật lí 10” là lỗi trong tệp gốc. Phần “điều kiện cân bằng nhiệt” (Q toả = Q thu) không có trong
     yêu cầu cần đạt Bài 4 → không đưa vào (dùng gián tiếp ở bài ấm nhôm).
   - KGV dùng video thí nghiệm → bỏ (không dùng video), thay bằng sơ đồ bố trí và đồ thị.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (4,2), tiếng Anh dùng dấu chấm (4.2). Không có video, không liên kết ngoài trang. */
window.BAI_GIANG = {
  ma: "vl12-bai04",
  tomTat: "../#/bai/bai-4-nhiet-dung-rieng",
  tieuDe: { vi: "Bài 4. Nhiệt dung riêng", en: "Lesson 4. Specific heat capacity" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương I. Vật lí nhiệt", en: "Chapter I. Thermal physics" },
      tieu: { vi: "Bài 4. Nhiệt dung riêng", en: "Lesson 4. Specific heat capacity" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 4–5 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 4–5 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we study Lesson 4: specific heat capacity.", "Chào cả lớp. Hôm nay chúng ta học Bài 4: Nhiệt dung riêng."],
        ["Why does oil get hot faster than water? Why is the sea breeze cool in the afternoon?", "Vì sao dầu nóng nhanh hơn nước? Vì sao buổi chiều có gió biển mát?"],
        ["We will learn one formula and then measure the specific heat capacity of water.", "Chúng ta học một công thức rồi đo nhiệt dung riêng của nước."]
      ],
      lenh: [["Open your textbooks to page 20, please.", "Các em mở sách trang 20."], ["Sit in your practical groups.", "Ngồi theo nhóm thực hành."]],
      tu: [["specific heat capacity", "/spəˈsɪfɪk hiːt kəˈpæsəti/", "nhiệt dung riêng"], ["heat", "/hiːt/", "nhiệt lượng"], ["measure", "/ˈmeʒə(r)/", "đo"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 4, 5, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Khái niệm nhiệt dung riêng (Q = mcΔT, Bảng 4.1, Hoạt động 1–3) (slide 4–10). Tiết 2: II. Thực hành đo nhiệt dung riêng của nước, hoạt động năng lực số và AI, luyện tập, vận dụng, củng cố, tổng kết (slide 11–22). Nếu phòng thí nghiệm không đủ bộ: giáo viên làm biểu diễn, các nhóm xử lí số liệu (bảng của PPTVL 12). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK, thực hành, luyện tập) và PPTVL 12 (dụng cụ, bảng số liệu, bài tập trả lời ngắn)."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Nêu được định nghĩa nhiệt dung riêng.", en: "**Knowledge:** State the definition of specific heat capacity." },
          { vi: "**Kiến thức:** Thảo luận để thiết kế hoặc lựa chọn phương án, thực hiện phương án, đo được nhiệt dung riêng bằng dụng cụ thực hành.", en: "**Knowledge:** Discuss, design or choose a plan, carry it out and measure specific heat capacity with practical apparatus." },
          { vi: "**Năng lực:** Vận dụng kiến thức để làm bài tập và giải thích một số vấn đề thực tế liên quan đến nhiệt lượng và sự thay đổi nhiệt độ.", en: "**Skills:** Use this knowledge to solve problems and explain everyday situations about heat and temperature change." },
          { vi: "**Phẩm chất:** Chăm học, chủ động nhận và thực hiện nhiệm vụ cá nhân/nhóm; trung thực, cẩn thận khi ghi kết quả thảo luận và số liệu thực hành.", en: "**Attitudes:** Study hard and take on individual and group tasks; record discussions and practical data honestly and carefully." }
        ], so: true },
        { p: { vi: "Nội dung: I. Khái niệm nhiệt dung riêng · II. Thực hành đo nhiệt dung riêng của nước", en: "Outline: I. Specific heat capacity · II. Practical: measuring the specific heat capacity of water" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["First, we define specific heat capacity. Then we measure it for water.", "Trước hết, ta định nghĩa nhiệt dung riêng. Sau đó đo nhiệt dung riêng của nước."]
      ],
      hoiGV: [["What do you need to measure in a practical?", "Trong bài thực hành, em cần đo những gì?", "Mass, temperature, time, power (khối lượng, nhiệt độ, thời gian, công suất)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["definition", "/ˌdefɪˈnɪʃn/", "định nghĩa"], ["practical", "/ˈpræktɪkl/", "bài thực hành"]],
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
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Tổ chức, lưu trữ dữ liệu thực hành đo nhiệt dung riêng và tính sai số trên thiết bị số.", en: "Organise and save the practical data and calculate the error on a digital device." }],
            [{ vi: "2.4.NC1a", en: "2.4.NC1a" }, { vi: "Đề xuất công cụ số (Google Slides, Padlet…) để cùng nhóm thảo luận, thiết kế phương án và cùng viết báo cáo.", en: "Suggest digital tools (Google Slides, Padlet…) to discuss, plan the experiment and write the report together." }],
            [{ vi: "3.2.NC1a", en: "3.2.NC1a" }, { vi: "Chỉnh sửa, tích hợp dữ liệu thực nghiệm vào kiến thức đã có để tạo báo cáo số về nhiệt lượng và sự thay đổi nhiệt độ.", en: "Edit and combine experimental data with what you know to make a digital report on heat and temperature change." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Hiểu quy trình: thu thập dữ liệu nhiệt độ → xử lí sai số → “huấn luyện” mô hình toán học (khớp đường thẳng) để tìm c; đánh giá phần mềm khớp hàm.", en: "Understand the process: collect temperature data → handle errors → “train” a mathematical model (fit a line) to find c; judge curve-fitting software." }],
            [{ vi: "AI – NLd", en: "AI – NLd" }, { vi: "Kiểm thử, điều chỉnh tham số đầu vào (khối lượng, thời gian đun) trong hệ thống mô phỏng để kết quả đo c chính xác hơn.", en: "Test and adjust the inputs (mass, heating time) in a simulation to make the measured c more accurate." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: nhận thức quy trình thu thập và xử lí dữ liệu thực nghiệm tự động trong thí nghiệm đo nhiệt lượng tương tự khâu huấn luyện mô hình trong AI.", en: "AI goal: see that collecting and processing experimental data automatically is like training a model in AI." } }
      ],
      giang: [
        ["Today we use digital tools to plan, record and report our practical.", "Hôm nay ta dùng công cụ số để lập kế hoạch, ghi số liệu và báo cáo thực hành."],
        ["We will also fit a line to data. This is like training a simple AI model.", "Ta cũng khớp đường thẳng với dữ liệu. Việc này giống huấn luyện một mô hình AI đơn giản."]
      ],
      hoiGV: [["What does an AI model learn from?", "Mô hình AI học từ đâu?", "From data (từ dữ liệu)."]],
      tu: [["curve fitting", "/kɜːv ˈfɪtɪŋ/", "khớp hàm, khớp đường cong"], ["train a model", "/treɪn ə ˈmɒdl/", "huấn luyện mô hình"], ["report", "/rɪˈpɔːt/", "báo cáo"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 14 (2.4, 1.3, 3.2) và slide 15 (NLc, NLd)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Dầu ăn hay nước nóng nhanh hơn?", en: "Which gets hot faster: cooking oil or water?" },
      khoi: [
        { p: { vi: "Dùng hai đèn cồn như nhau đun hai cốc thuỷ tinh đựng **cùng khối lượng** dầu ăn và nước, trong cùng **1 phút**. Đo nhiệt độ hai chất lỏng.", en: "Two identical spirit lamps heat two glass beakers with the **same mass** of cooking oil and of water, for the same **1 minute**. Measure the two temperatures." } },
        { p: { vi: "**Nhận xét:** nhiệt độ của dầu cao hơn nhiệt độ của nước. **Giải thích thế nào?**", en: "**Observation:** the oil is hotter than the water. **How can we explain this?**" } },
        { hoi: {
          cau: { vi: "Hai chất lỏng nhận nhiệt lượng như nhau. Dầu nóng lên nhiều hơn vì", en: "Both liquids get the same heat. The oil gets hotter because" },
          chon: [
            { vi: "dầu có khối lượng lớn hơn.", en: "the oil has a larger mass." },
            { vi: "để tăng 1 °C, cùng khối lượng dầu cần ít nhiệt lượng hơn nước.", en: "the same mass of oil needs less heat than water to warm up by 1 °C." },
            { vi: "đèn đun dầu mạnh hơn.", en: "the lamp under the oil is stronger." },
            { vi: "dầu sôi ở nhiệt độ thấp hơn.", en: "oil boils at a lower temperature." }
          ],
          dung: 1,
          giai: { vi: "Dầu và nước khác nhau về bản chất: dầu cần ít năng lượng nhiệt hơn để tăng 1 °C.", en: "Oil and water are different substances: oil needs less heat to rise by 1 °C." }
        } }
      ],
      giang: [
        ["We heat the same mass of oil and water for one minute.", "Ta đun cùng khối lượng dầu và nước trong một phút."],
        ["The oil becomes hotter. But both got the same heat. Why?", "Dầu nóng hơn. Nhưng cả hai nhận nhiệt lượng như nhau. Vì sao?"]
      ],
      hoiGV: [["In the kitchen, which heats up faster in a pan: oil or water?", "Trong bếp, chảo dầu hay nồi nước nóng nhanh hơn?", "Oil (dầu)."]],
      lenh: [["Make a guess with your partner.", "Đoán cùng bạn bên cạnh."]],
      tu: [["cooking oil", "/ˈkʊkɪŋ ɔɪl/", "dầu ăn"], ["spirit lamp", "/ˈspɪrɪt læmp/", "đèn cồn"], ["identical", "/aɪˈdentɪkl/", "giống hệt nhau"]],
      meo: "Theo PowerPoint KGV, slide “Khởi động” (đun dầu ăn và nước 1 phút) và phần “Nhận xét – Giải thích”. Không dùng video: có thể làm nhanh với hai cốc nhỏ và hai đèn cồn nếu có, hoặc mô tả bằng lời."
    },

    /* ===== 5. Khởi động: ô chữ ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "WATER",
          hang: [
            { dap: "WATT", vt: 0, goiY: { vi: "Đơn vị của công suất (kí hiệu W).", en: "The unit of power (symbol W)." } },
            { dap: "MASS", vt: 1, goiY: { vi: "Khối lượng – đo bằng cân, đơn vị kg.", en: "We measure it with a balance, in kg." } },
            { dap: "TEMPERATURE", vt: 0, goiY: { vi: "Nhiệt độ – đo bằng nhiệt kế.", en: "We measure it with a thermometer." } },
            { dap: "KELVIN", vt: 1, goiY: { vi: "Đơn vị nhiệt độ trong hệ SI (Bài 3).", en: "The SI unit of temperature (Lesson 3)." } },
            { dap: "IRON", vt: 1, goiY: { vi: "Kim loại kí hiệu Fe, dùng làm nồi, chảo.", en: "The metal Fe, used for pots and pans." } }
          ],
          loiKet: { vi: "WATER – nước: chất có nhiệt dung riêng rất lớn (4 200 J/kg.K), hôm nay ta đo đại lượng này!", en: "WATER – it has a very large specific heat capacity (4 200 J/kg·K). Today we measure it!" }
        } }
      ],
      giang: [["Let's play a crossword with five rows.", "Chơi ô chữ năm hàng nhé."], ["Answer in English to get two points.", "Trả lời bằng tiếng Anh được hai điểm."]],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "WATER (nước)."]],
      lenh: [["Team three, choose a row.", "Đội ba chọn hàng."]],
      tu: [["watt", "/wɒt/", "oát (W)"], ["mass", "/mæs/", "khối lượng"], ["iron", "/ˈaɪən/", "sắt"]],
      meo: "Trò chơi khởi động theo kết cấu bài. Các hàng là những đại lượng sẽ đo trong bài thực hành (công suất, khối lượng, nhiệt độ)."
    },

    /* ===== 6. I.1 Các yếu tố ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Nhiệt dung riêng", en: "Period 1 · I. Specific heat capacity" },
      tieu: { vi: "1. Nhiệt lượng cần cung cấp phụ thuộc vào gì?", en: "1. What does the heat needed depend on?" },
      khoi: [
        { bang: {
          dau: [{ vi: "Yếu tố", en: "Factor" }, { vi: "Ví dụ trong đời sống", en: "Everyday example" }],
          hang: [
            [{ vi: "Khối lượng của vật", en: "The mass of the object" }, { vi: "Đun sôi 10 lít nước lâu hơn đun 1 lít nước.", en: "Boiling 10 litres of water takes longer than boiling 1 litre." }],
            [{ vi: "Độ tăng nhiệt độ", en: "The temperature rise" }, { vi: "Đun cùng lượng nước tăng thêm 20 °C nhanh hơn tăng thêm 50 °C.", en: "Warming the same water by 20 °C is quicker than by 50 °C." }],
            [{ vi: "Chất làm vật", en: "The substance" }, { vi: "Làm nóng miếng sắt và miếng nhôm cùng khối lượng mất thời gian khác nhau.", en: "Heating the same mass of iron and of aluminium takes different times." }]
          ]
        } },
        { p: { vi: "Nhiệt lượng cần cung cấp **tỉ lệ thuận** với khối lượng m và độ tăng nhiệt độ ΔT, và phụ thuộc vào chất làm vật.", en: "The heat needed is **directly proportional** to the mass m and the temperature rise ΔT, and depends on the substance." } }
      ],
      giang: [
        ["The heat we need depends on three things.", "Nhiệt lượng cần cung cấp phụ thuộc vào ba yếu tố."],
        ["More mass needs more heat. A bigger temperature rise needs more heat.", "Khối lượng lớn hơn cần nhiều nhiệt hơn. Tăng nhiệt độ nhiều hơn cần nhiều nhiệt hơn."],
        ["And different substances need different amounts of heat.", "Và các chất khác nhau cần nhiệt lượng khác nhau."]
      ],
      hoiGV: [["Give one more example for each factor.", "Cho thêm một ví dụ cho mỗi yếu tố.", "e.g. a big pot of soup takes longer to heat (nồi canh to lâu sôi)."]],
      lenh: [["Work in pairs and find your own examples.", "Làm theo cặp và tìm ví dụ của riêng mình."]],
      tu: [["factor", "/ˈfæktə(r)/", "yếu tố"], ["directly proportional", "/dəˈrektli prəˈpɔːʃənl/", "tỉ lệ thuận"], ["temperature rise", "/ˈtemprətʃə raɪz/", "độ tăng nhiệt độ"]],
      meo: "Theo PowerPoint KGV, “Các yếu tố ảnh hưởng đến nhiệt lượng cần cung cấp cho vật” và bảng ví dụ; PPTVL 12 cùng ba yếu tố, thêm ý “tỉ lệ thuận”."
    },

    /* ===== 7. I.2 Q = mcΔT ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Nhiệt dung riêng", en: "Period 1 · I. Specific heat capacity" },
      tieu: { vi: "2. Hệ thức Q = mcΔT. Định nghĩa nhiệt dung riêng", en: "2. Q = mcΔT. Definition of specific heat capacity" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Q = mcΔT**", en: "**Q = mcΔT**" } },
            { ds: [
              { vi: "Q (J): nhiệt lượng vật nhận vào (hoặc toả ra).", en: "Q (J): the heat the object takes in (or gives out)." },
              { vi: "m (kg): khối lượng của vật.", en: "m (kg): the mass of the object." },
              { vi: "c (J/kg.K): nhiệt dung riêng của chất làm vật.", en: "c (J/kg·K): the specific heat capacity of the substance." },
              { vi: "ΔT (K): độ tăng nhiệt độ (ΔT = Δt, có thể tính bằng °C).", en: "ΔT (K): the temperature rise (ΔT = Δt, so °C also works)." }
            ] },
            { p: { vi: "**Định nghĩa:** Nhiệt dung riêng của một chất là nhiệt lượng cần cung cấp cho **1 kg** chất đó để nhiệt độ của nó tăng thêm **1 K** (1 °C). Kí hiệu **c**, đơn vị **J/kg.K**.", en: "**Definition:** The specific heat capacity of a substance is the heat needed to raise the temperature of **1 kg** of it by **1 K** (1 °C). Symbol **c**, unit **J/kg·K**." } }
          ],
          [
            { bang: {
              dau: [{ vi: "Chất (Bảng 4.1)", en: "Substance (Table 4.1)" }, { vi: "c (J/kg.K)", en: "c (J/kg·K)" }],
              hang: [
                [{ vi: "Nước", en: "Water" }, { vi: "4 200", en: "4 200" }],
                [{ vi: "Nước đá", en: "Ice" }, { vi: "2 100", en: "2 100" }],
                [{ vi: "Không khí", en: "Air" }, { vi: "1 000", en: "1 000" }],
                [{ vi: "Thuỷ tinh", en: "Glass" }, { vi: "840", en: "840" }],
                [{ vi: "Đất", en: "Soil" }, { vi: "800", en: "800" }],
                [{ vi: "Sắt", en: "Iron" }, { vi: "440", en: "440" }],
                [{ vi: "Đồng", en: "Copper" }, { vi: "380", en: "380" }],
                [{ vi: "Thuỷ ngân", en: "Mercury" }, { vi: "140", en: "140" }],
                [{ vi: "Chì", en: "Lead" }, { vi: "130", en: "130" }]
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Heat equals mass times specific heat capacity times temperature rise.", "Nhiệt lượng bằng khối lượng nhân nhiệt dung riêng nhân độ tăng nhiệt độ."],
        ["Specific heat capacity is the heat needed to warm one kilogram by one kelvin.", "Nhiệt dung riêng là nhiệt lượng cần để làm 1 kg chất nóng thêm 1 K."],
        ["Water has a very large value: 4 200 joules per kilogram per kelvin.", "Nước có giá trị rất lớn: 4 200 J/kg.K."]
      ],
      hoiGV: [
        ["What does “c of copper is 380 J/kg·K” mean?", "“c của đồng là 380 J/kg.K” nghĩa là gì?", "1 kg of copper needs 380 J to warm up by 1 K (1 kg đồng cần 380 J để nóng thêm 1 K)."],
        ["Which substance in the table heats up most easily?", "Chất nào trong bảng dễ nóng lên nhất?", "Lead, it has the smallest c (chì, c nhỏ nhất)."]
      ],
      lenh: [["Copy the formula and the definition.", "Chép công thức và định nghĩa."]],
      tu: [["per kilogram per kelvin", "/pə ˈkɪləɡræm pə ˈkelvɪn/", "trên kilôgam trên kelvin"], ["copper", "/ˈkɒpə(r)/", "đồng"], ["lead", "/led/", "chì"], ["soil", "/sɔɪl/", "đất"]],
      meo: "Theo PowerPoint KGV, slide “Ghi nhớ” (Q = mcΔT), “Định nghĩa nhiệt dung riêng” và “Bảng 4.1. Giá trị gần đúng nhiệt dung riêng của một số chất” (số liệu khớp giá trị thường dùng). Đọc đơn vị tiếng Anh: “joules per kilogram per kelvin”."
    },

    /* ===== 8. Phiếu học tập ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Nhiệt dung riêng", en: "Period 1 · I. Specific heat capacity" },
      tieu: { vi: "Phiếu học tập (thảo luận cặp đôi)", en: "Worksheet (pair work)" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Nhiệt lượng cần cung cấp cho vật để làm tăng nhiệt độ của nó **không** phụ thuộc vào", en: "1. The heat needed to warm an object does **not** depend on" },
          chon: [
            { vi: "khối lượng của vật.", en: "its mass." },
            { vi: "độ tăng nhiệt độ của vật.", en: "its temperature rise." },
            { vi: "tính chất của chất làm vật.", en: "the substance it is made of." },
            { vi: "kích thước ban đầu của vật.", en: "its starting size." }
          ],
          dung: 3,
          giai: { vi: "Q = mcΔT chỉ phụ thuộc m, c (chất) và ΔT.", en: "Q = mcΔT depends only on m, c (the substance) and ΔT." }
        } },
        { hoi: {
          cau: { vi: "2. Một thùng đựng 20 lít nước ở 20 °C (khối lượng riêng 1 000 kg/m³, c = 4 200 J/kg.K). Nhiệt lượng để nước tăng lên 70 °C là", en: "2. A tank holds 20 litres of water at 20 °C (density 1 000 kg/m³, c = 4 200 J/kg·K). The heat needed to warm it to 70 °C is" },
          chon: [
            { vi: "294 kJ.", en: "294 kJ." },
            { vi: "4 200 kJ.", en: "4 200 kJ." },
            { vi: "5 880 kJ.", en: "5 880 kJ." },
            { vi: "1 680 kJ.", en: "1 680 kJ." }
          ],
          dung: 1,
          giai: { vi: "m = 20 kg; Q = 20 · 4 200 · (70 − 20) = 4 200 000 J = 4 200 kJ.", en: "m = 20 kg; Q = 20 × 4 200 × (70 − 20) = 4 200 000 J = 4 200 kJ." }
        } },
        { hoi: {
          cau: { vi: "3. c(nước) = 4 200 J/kg.K, c(nước đá) = 2 100 J/kg.K. Phát biểu nào **không đúng**?", en: "3. c(water) = 4 200 J/kg·K, c(ice) = 2 100 J/kg·K. Which statement is **not correct**?" },
          chon: [
            { vi: "Để 1 kg nước tăng thêm 1 °C cần 4 200 J.", en: "1 kg of water needs 4 200 J to warm by 1 °C." },
            { vi: "Để 1 kg nước đá tăng thêm 1 °C cần 2 100 J.", en: "1 kg of ice needs 2 100 J to warm by 1 °C." },
            { vi: "Cùng khối lượng, nhận cùng nhiệt lượng thì độ tăng nhiệt độ của nước đá và nước như nhau.", en: "For the same mass and the same heat, ice and water warm up by the same amount." },
            { vi: "Cùng nhiệt lượng, cùng độ tăng nhiệt độ thì khối lượng nước đá gấp đôi khối lượng nước.", en: "For the same heat and the same temperature rise, the mass of ice is twice the mass of water." }
          ],
          dung: 2,
          giai: { vi: "Cùng m, cùng Q: ΔT tỉ lệ nghịch với c → nước đá tăng nhiệt độ gấp đôi nước.", en: "Same m and Q: ΔT is inversely proportional to c → the ice warms up twice as much." }
        } }
      ],
      giang: [["Discuss with your partner and choose the best answer.", "Thảo luận với bạn và chọn đáp án đúng nhất."], ["Show your working for question two.", "Trình bày cách tính câu 2."]],
      hoiGV: [["In question 2, why is the mass 20 kg?", "Câu 2, vì sao khối lượng là 20 kg?", "20 L = 0.02 m³; m = 1 000 × 0.02 = 20 kg."]],
      lenh: [["You have three minutes.", "Các em có ba phút."]],
      tu: [["worksheet", "/ˈwɜːkʃiːt/", "phiếu học tập"], ["density", "/ˈdensəti/", "khối lượng riêng"], ["inversely proportional", "/ˌɪnvɜːsli prəˈpɔːʃənl/", "tỉ lệ nghịch"]],
      meo: "Theo PowerPoint KGV, “Phiếu học tập” (đọc mục I SGK tr.20), câu 1, 3, 4; câu 2 của phiếu (chọn hệ thức) bị mất công thức khi đọc → đã thay bằng slide 7. Đáp án đã kiểm tra lại."
    },

    /* ===== 9. Hoạt động 1, 2 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Nhiệt dung riêng", en: "Period 1 · I. Specific heat capacity" },
      tieu: { vi: "Hoạt động 1, 2 (SGK): giải thích hiện tượng", en: "Activities 1 and 2 (textbook): explain" },
      khoi: [
        { p: { vi: "**Hoạt động 1:** Nhiệt dung riêng của nước lớn gấp hơn hai lần của dầu. Tại sao bộ tản nhiệt của **máy biến thế** dùng **dầu**, còn bộ tản nhiệt của **động cơ nhiệt** dùng **nước**?", en: "**Activity 1:** Water's specific heat capacity is more than twice that of oil. Why does a **transformer** use **oil** for cooling, while an **engine** uses **water**?" } },
        { ds: [
          { vi: "Máy biến thế có điện áp cao: dầu là **chất cách điện**, vừa giải nhiệt vừa dập hồ quang điện, chống ăn mòn kim loại.", en: "A transformer has high voltage: oil is an **electrical insulator**; it cools, stops electric arcs and protects the metal from corrosion." },
          { vi: "Động cơ nhiệt không cần cách điện: nước có c lớn, hấp thụ nhiều nhiệt mà nhiệt độ tăng ít, lại rẻ, dễ kiếm.", en: "An engine does not need insulation: water has a large c, so it takes in a lot of heat with a small temperature rise; it is also cheap and easy to find." }
        ] },
        { p: { vi: "**Hoạt động 2:** Dựa vào Bảng 4.1, giải thích vì sao ban ngày có gió mát thổi từ biển vào đất liền, ban đêm có gió thổi từ đất liền ra biển.", en: "**Activity 2:** Use Table 4.1 to explain why in the daytime a cool breeze blows from the sea to the land, and at night the wind blows from the land to the sea." } },
        { ds: [
          { vi: "c(đất) ≈ 800 J/kg.K, nhỏ hơn c(nước) khoảng 5 lần → ban ngày đất nóng nhanh hơn biển → không khí trên đất liền nóng hơn, nhẹ hơn, bốc lên, áp suất nhỏ hơn → gió thổi từ biển vào.", en: "c(soil) ≈ 800 J/kg·K, about 5 times smaller than c(water) → in the day the land warms up faster than the sea → the air over the land is warmer, lighter and rises, with lower pressure → the wind blows in from the sea." },
          { vi: "Ban đêm đất nguội nhanh hơn biển → ngược lại, gió thổi từ đất liền ra biển.", en: "At night the land cools faster than the sea → the opposite: the wind blows from the land to the sea." }
        ] }
      ],
      giang: [
        ["Oil does not conduct electricity, so it is safe in a transformer.", "Dầu không dẫn điện nên an toàn trong máy biến thế."],
        ["Soil heats up and cools down faster than sea water because its specific heat capacity is smaller.", "Đất nóng lên và nguội đi nhanh hơn nước biển vì nhiệt dung riêng nhỏ hơn."],
        ["That is why we have a sea breeze in the day and a land breeze at night.", "Vì thế ban ngày có gió biển, ban đêm có gió đất."]
      ],
      hoiGV: [
        ["Living on Phu Quoc island, when do you feel the sea breeze most?", "Sống ở đảo Phú Quốc, khi nào em thấy gió biển rõ nhất?", "On sunny afternoons (buổi chiều nắng)."],
        ["Why not use water in a transformer?", "Vì sao không dùng nước trong máy biến thế?", "Ordinary water conducts electricity – dangerous (nước thường dẫn điện, nguy hiểm)."]
      ],
      lenh: [["Groups 1 and 2 explain activity 1; groups 3 and 4 explain activity 2.", "Nhóm 1, 2 giải thích hoạt động 1; nhóm 3, 4 giải thích hoạt động 2."]],
      tu: [["transformer", "/trænsˈfɔːmə(r)/", "máy biến thế"], ["insulator", "/ˈɪnsjuleɪtə(r)/", "chất cách điện"], ["sea breeze", "/siː briːz/", "gió biển"], ["land breeze", "/lænd briːz/", "gió đất"]],
      meo: "Theo PowerPoint KGV, “Hoạt động 1 (SGK tr.21)” (sơ đồ tản nhiệt máy biến thế – động cơ nhiệt) và “Hoạt động 2 (SGK tr.21)” kèm giải thích. Liên hệ địa phương Phú Quốc: gió biển – gió đất."
    },

    /* ===== 10. Hoạt động 3 ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Nhiệt dung riêng", en: "Period 1 · I. Specific heat capacity" },
      tieu: { vi: "Hoạt động 3 (SGK): tính nhiệt lượng và thời gian đun", en: "Activity 3 (textbook): heat and heating time" },
      khoi: [
        { p: { vi: "Một thùng đựng 20 lít nước ở 20 °C (khối lượng riêng 1 000 kg/m³). a) Tính nhiệt lượng để nước tăng lên 70 °C. b) Dùng thiết bị điện công suất 2,5 kW, chỉ 80% điện năng dùng làm nóng nước. Tính thời gian đun.", en: "A tank holds 20 litres of water at 20 °C (density 1 000 kg/m³). a) Find the heat needed to warm it to 70 °C. b) A 2.5 kW electric heater is used, and only 80% of the electrical energy heats the water. Find the heating time." } },
        { bang: {
          dau: [{ vi: "Bước", en: "Step" }, { vi: "Lời giải", en: "Solution" }],
          hang: [
            [{ vi: "a)", en: "a)" }, { vi: "m = 20 kg; Q = mcΔT = 20 · 4 200 · (70 − 20) = **4,2·10⁶ J**", en: "m = 20 kg; Q = mcΔT = 20 × 4 200 × (70 − 20) = **4.2×10⁶ J**" }],
            [{ vi: "b) Điện năng cần", en: "b) Electrical energy" }, { vi: "A = Q / 0,8 = 4,2·10⁶ / 0,8 = 5,25·10⁶ J", en: "E = Q / 0.8 = 4.2×10⁶ / 0.8 = 5.25×10⁶ J" }],
            [{ vi: "Thời gian", en: "Time" }, { vi: "τ = A / P = 5,25·10⁶ / 2 500 = **2 100 s = 35 phút**", en: "τ = E / P = 5.25×10⁶ / 2 500 = **2 100 s = 35 minutes**" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Một miếng đồng 500 g ở 137 °C toả ra môi trường nhiệt lượng 19 kJ (c = 380 J/kg.K). Nhiệt độ lúc sau của nó là", en: "A 500 g piece of copper at 137 °C gives out 19 kJ of heat (c = 380 J/kg·K). Its final temperature is" },
          chon: [
            { vi: "100 °C.", en: "100 °C." },
            { vi: "37 °C.", en: "37 °C." },
            { vi: "47 °C.", en: "47 °C." },
            { vi: "27 °C.", en: "27 °C." }
          ],
          dung: 1,
          giai: { vi: "ΔT = Q/(mc) = 19 000/(0,5 · 380) = 100 °C → t = 137 − 100 = 37 °C.", en: "ΔT = Q/(mc) = 19 000/(0.5 × 380) = 100 °C → t = 137 − 100 = 37 °C." }
        } }
      ],
      giang: [
        ["First change litres to kilograms: 20 litres of water is 20 kilograms.", "Trước hết đổi lít ra kilôgam: 20 lít nước là 20 kg."],
        ["Only 80 per cent of the energy heats the water, so we divide by 0.8.", "Chỉ 80% năng lượng làm nóng nước, nên ta chia cho 0,8."],
        ["Time equals energy divided by power.", "Thời gian bằng năng lượng chia công suất."]
      ],
      hoiGV: [
        ["Where does the other 20 per cent of the energy go?", "20% năng lượng còn lại đi đâu?", "It heats the tank and the air (làm nóng thùng và không khí)."],
        ["In the copper problem, what is the temperature drop?", "Bài miếng đồng, nhiệt độ giảm bao nhiêu?", "100 °C."]
      ],
      lenh: [["One student solves part a, another solves part b on the board.", "Một em giải câu a, một em giải câu b trên bảng."]],
      tu: [["efficiency", "/ɪˈfɪʃnsi/", "hiệu suất"], ["electrical energy", "/ɪˈlektrɪkl ˈenədʒi/", "điện năng"], ["power", "/ˈpaʊə(r)/", "công suất"]],
      meo: "Theo PowerPoint KGV, “Hoạt động 3 (SGK tr.21)” – phần b bị mất công thức khi đọc, đã giải lại: 5,25·10⁶ J; 2 100 s = 35 phút. Câu trắc nghiệm theo PPTVL 12 (trả lời ngắn câu 2), đã tính lại: 37 °C. Dùng kí hiệu τ cho thời gian để khỏi nhầm với t (nhiệt độ) như SGK."
    },

    /* ===== 11. II. Thực hành – chuẩn bị ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "II. Thực hành đo nhiệt dung riêng của nước – chuẩn bị", en: "II. Practical: measuring the specific heat capacity of water – preparation" },
      khoi: [
        { hinh: "vl12-bai04/bo-tri-thi-nghiem.svg", w: 800, h: 380,
          alt: "Sơ đồ: biến thế nguồn nối oát kế có đo thời gian, nối dây điện trở trong nhiệt lượng kế chứa nước; nhiệt kế điện tử cắm vào nhiệt lượng kế; que khuấy; cân điện tử",
          chu: { vi: "Dụng cụ: (1) biến thế nguồn, (2) oát kế có đo thời gian, (3) nhiệt kế điện tử/cảm biến, (4) nhiệt lượng kế có dây điện trở, (5) cân điện tử, dây nối.", en: "Apparatus: (1) power supply, (2) wattmeter with timer, (3) electronic thermometer or sensor, (4) calorimeter with a heating wire, (5) electronic balance, leads." } },
        { ds: [
          { vi: "**Phương án:** từ Q = mcΔT → c = Q/(mΔT). Cần đo: m (cân), nhiệt độ đầu và sau (nhiệt kế), Q.", en: "**Plan:** from Q = mcΔT → c = Q/(mΔT). We measure: m (balance), the start and later temperatures (thermometer), and Q." },
          { vi: "Nước nhận nhiệt từ **dây điện trở** có dòng điện chạy qua; Q bằng **điện năng** cung cấp: Q = P·τ (P đọc trên oát kế, τ là thời gian đun).", en: "The water gets heat from the **heating wire** carrying a current; Q equals the **electrical energy** supplied: Q = P·τ (P from the wattmeter, τ is the heating time)." }
        ] }
      ],
      giang: [
        ["Our aim is to measure the specific heat capacity of water.", "Mục đích là đo nhiệt dung riêng của nước."],
        ["The heating wire gives energy to the water. The wattmeter tells us the power.", "Dây điện trở cung cấp năng lượng cho nước. Oát kế cho biết công suất."],
        ["Heat equals power times time.", "Nhiệt lượng bằng công suất nhân thời gian."]
      ],
      hoiGV: [
        ["Which quantities must we measure?", "Cần đo những đại lượng nào?", "Mass, temperatures, power and time (khối lượng, nhiệt độ, công suất, thời gian)."],
        ["Why does the calorimeter have a foam cover?", "Vì sao nhiệt lượng kế có vỏ xốp?", "To reduce heat loss to the air (giảm hao phí nhiệt)."]
      ],
      lenh: [["Each group checks its apparatus against the list.", "Mỗi nhóm kiểm tra dụng cụ theo danh sách."]],
      tu: [["calorimeter", "/ˌkæləˈrɪmɪtə(r)/", "nhiệt lượng kế"], ["wattmeter", "/ˈwɒtmiːtə(r)/", "oát kế"], ["heating wire", "/ˈhiːtɪŋ waɪə(r)/", "dây điện trở (đốt nóng)"], ["balance", "/ˈbæləns/", "cân"]],
      meo: "Theo PowerPoint KGV, mục II “1. Mục đích – 2. Dụng cụ – 3. Thiết kế phương án (Hoạt động SGK tr.21)” (chia lớp 6–8 nhóm) và danh mục dụng cụ của PPTVL 12. Sơ đồ vẽ lại, số trên màn hình chỉ minh hoạ."
    },

    /* ===== 12. Tiến hành ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "Tiến hành thí nghiệm", en: "Method" },
      khoi: [
        { ds: [
          { vi: "Đổ nước vào nhiệt lượng kế sao cho dây điện trở chìm hoàn toàn; xác định khối lượng nước.", en: "Pour water into the calorimeter until the heating wire is fully covered; find the mass of the water." },
          { vi: "Cắm đầu đo của nhiệt kế vào nhiệt lượng kế.", en: "Put the thermometer probe into the calorimeter." },
          { vi: "Nối oát kế với nhiệt lượng kế và nguồn điện.", en: "Connect the wattmeter to the calorimeter and the power supply." },
          { vi: "Bật nguồn điện.", en: "Switch on the power." },
          { vi: "Khuấy liên tục cho nước nóng đều. Cứ sau 1 phút, đọc công suất trên oát kế và nhiệt độ trên nhiệt kế, ghi vào bảng.", en: "Stir all the time so the water heats evenly. Every minute, read the power and the temperature and record them." },
          { vi: "Tắt nguồn điện.", en: "Switch off the power." }
        ], so: true },
        { bang: {
          dau: [{ vi: "τ (s)", en: "τ (s)" }, { vi: "60", en: "60" }, { vi: "120", en: "120" }, { vi: "180", en: "180" }, { vi: "…", en: "…" }],
          hang: [
            [{ vi: "t (°C)", en: "t (°C)" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }],
            [{ vi: "P (W)", en: "P (W)" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }]
          ]
        } },
        { p: { vi: "**An toàn:** dùng nguồn điện áp thấp theo hướng dẫn; không bật nguồn khi dây điện trở chưa ngập nước; không chạm tay ướt vào ổ điện.", en: "**Safety:** use a low-voltage supply as instructed; never switch on before the wire is under water; never touch sockets with wet hands." } }
      ],
      giang: [
        ["Follow the six steps. Stir all the time.", "Làm theo sáu bước. Khuấy liên tục."],
        ["Every minute, read the power and the temperature.", "Mỗi phút, đọc công suất và nhiệt độ."],
        ["Never switch on the power before the wire is under water.", "Không bao giờ bật nguồn khi dây điện trở chưa ngập nước."]
      ],
      hoiGV: [["Why must we stir the water?", "Vì sao phải khuấy nước?", "So the temperature is the same everywhere (để nhiệt độ đều)."]],
      lenh: [["One student reads, one student writes, one student stirs.", "Một bạn đọc số, một bạn ghi, một bạn khuấy."], ["Switch off the power when you finish.", "Tắt nguồn khi làm xong."]],
      tu: [["stir", "/stɜː(r)/", "khuấy"], ["switch on", "/swɪtʃ ɒn/", "bật"], ["switch off", "/swɪtʃ ɒf/", "tắt"], ["record", "/rɪˈkɔːd/", "ghi lại"]],
      meo: "Theo PowerPoint KGV, “4. Tiến hành thí nghiệm” (bước 1–6) và PPTVL 12 (mẫu bảng τ – t – P). KGV có “Video tham khảo” → bỏ. Phân công vai trong nhóm để rèn trách nhiệm và trung thực khi ghi số liệu."
    },

    /* ===== 13. Kết quả: đồ thị ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "Xử lí kết quả: đồ thị t – τ", en: "Results: the t – τ graph" },
      khoi: [
        { hinh: "vl12-bai04/do-thi.svg", w: 800, h: 400,
          alt: "Đồ thị nhiệt độ t theo thời gian τ: các điểm đo nằm gần một đường thẳng đi lên; hai điểm M (100 s; 26 °C) và N (400 s; 33 °C) trên đường thẳng",
          chu: { vi: "Vẽ đường thẳng đi gần nhất các điểm thực nghiệm; chọn hai điểm M, N trên đường thẳng (theo KGV; các chấm đo là minh hoạ).", en: "Draw the straight line closest to the points; choose two points M and N on the line (from the KGV slides; the dots are only an illustration)." } },
        { p: { vi: "Từ M đến N: Q = P·(τN − τM) = m·c·(tN − tM) → **c = P·(τN − τM) / [m·(tN − tM)]**, với τN − τM = 300 s, tN − tM = 7 °C.", en: "From M to N: Q = P·(τN − τM) = m·c·(tN − tM) → **c = P·(τN − τM) / [m·(tN − tM)]**, with τN − τM = 300 s and tN − tM = 7 °C." } },
        { p: { vi: "Kết quả tham khảo (KGV): khoảng **4 440 J/kg.K**, lệch 240 J/kg.K so với 4 200 J/kg.K (≈ 5,7%). Nguyên nhân: một phần điện năng làm nóng bình, dây, que khuấy và toả ra không khí → nhiệt lượng nước thực nhận nhỏ hơn P·τ → c đo được lớn hơn.", en: "Reference result (KGV): about **4 440 J/kg·K**, 240 J/kg·K above 4 200 J/kg·K (≈ 5.7%). Reason: some electrical energy heats the container, the wire and the stirrer, and escapes to the air → the water gets less than P·τ → the measured c is too big." } }
      ],
      giang: [
        ["Plot temperature against time. The points lie close to a straight line.", "Vẽ nhiệt độ theo thời gian. Các điểm nằm gần một đường thẳng."],
        ["Choose two points on the line, not two data points.", "Chọn hai điểm trên đường thẳng, không chọn hai điểm đo."],
        ["Our result is a little bigger than 4 200 because some heat is lost.", "Kết quả hơi lớn hơn 4 200 vì có hao phí nhiệt."]
      ],
      hoiGV: [
        ["Why do we use the line, not just two readings?", "Vì sao dùng đường thẳng chứ không chỉ hai số đo?", "The line uses all the data and reduces random errors (dùng mọi số liệu, giảm sai số ngẫu nhiên)."],
        ["How can we reduce heat loss?", "Làm sao giảm hao phí nhiệt?", "Use a lid and foam cover, stir, do not heat too long (đậy nắp, vỏ xốp, không đun quá lâu)."]
      ],
      lenh: [["Plot your own graph on graph paper or in a spreadsheet.", "Vẽ đồ thị của nhóm trên giấy kẻ ô hoặc trong bảng tính."]],
      tu: [["plot", "/plɒt/", "vẽ (đồ thị)"], ["best-fit line", "/best fɪt laɪn/", "đường thẳng khớp nhất"], ["heat loss", "/hiːt lɒs/", "hao phí nhiệt"], ["percentage error", "/pəˈsentɪdʒ ˈerə(r)/", "sai số tỉ đối (%)"]],
      meo: "Theo PowerPoint KGV, “5. Kết quả thí nghiệm – Hoạt động (SGK tr.22)”: τM = 100 s, tM = 26 °C; τN = 400 s, tN = 33 °C; sai khác 240 (khoảng 5,7%). PowerPoint mất công suất P và khối lượng m của ví dụ → bài giảng không ghi P, m; học sinh thay số của nhóm mình. Đã kiểm tra: 240/4 200 ≈ 5,7%."
    },

    /* ===== 14. Năng lực số: hợp tác & báo cáo ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · Năng lực số", en: "Period 2 · Digital skills" },
      tieu: { vi: "Hoạt động số: cùng thiết kế và viết báo cáo thực hành", en: "Digital task: plan and write the practical report together" },
      khoi: [
        { ds: [
          { vi: "**2.4.NC1a – Hợp tác:** mỗi nhóm mở một bảng Padlet hoặc một tệp Google Slides chung; mỗi bạn một việc: phương án, số liệu, đồ thị, nhận xét sai số.", en: "**2.4.NC1a – Collaborate:** each group opens a shared Padlet board or Google Slides file; each member has a job: plan, data, graph, error comment." },
          { vi: "**1.3.NC1a – Quản lí dữ liệu:** nhập bảng τ – t – P vào bảng tính; tính c và sai số tỉ đối δ = |c − 4 200| / 4 200 · 100%.", en: "**1.3.NC1a – Manage data:** enter the τ – t – P table in a spreadsheet; calculate c and the percentage error δ = |c − 4 200| / 4 200 × 100%." },
          { vi: "**3.2.NC1a – Báo cáo số:** ghép đồ thị, kết quả, so sánh với Bảng 4.1 và giải thích nguyên nhân sai số thành báo cáo 4–5 trang chiếu của nhóm.", en: "**3.2.NC1a – Digital report:** put the graph, the result, the comparison with Table 4.1 and the reasons for the error into a 4–5 slide group report." }
        ], so: true },
        { p: { vi: "Không có mạng: báo cáo trên giấy A3 theo đúng 4 mục; chụp ảnh nộp sau.", en: "No internet? Make the report on A3 paper with the same 4 parts, and send a photo later." } }
      ],
      giang: [
        ["Work together in one shared file. Everyone has a job.", "Cùng làm trong một tệp chung. Mỗi người một việc."],
        ["Calculate the percentage error in the spreadsheet.", "Tính sai số tỉ đối trong bảng tính."]
      ],
      hoiGV: [["Why is a shared file useful for group work?", "Tệp chung có ích gì khi làm nhóm?", "Everyone can edit at the same time and see each other's work (mọi người cùng sửa, cùng thấy)."]],
      lenh: [["Share the file with your teacher.", "Chia sẻ tệp cho thầy/cô."]],
      tu: [["shared file", "/ʃeəd faɪl/", "tệp dùng chung"], ["collaborate", "/kəˈlæbəreɪt/", "hợp tác"]],
      meo: "Hoạt động cho năng lực số 2.4.NC1a, 1.3.NC1a, 3.2.NC1a (Phụ lục I/III). Trên lớp chỉ giao việc và mở tệp; phần hoàn thiện báo cáo làm ở nhà (slide 22)."
    },

    /* ===== 15. AI: khớp hàm ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · AI – NLc, NLd", en: "Period 2 · AI – NLc, NLd" },
      tieu: { vi: "Hoạt động AI: “huấn luyện” mô hình đường thẳng để tìm c", en: "AI task: “train” a straight-line model to find c" },
      khoi: [
        { cot: [
          [
            { bang: {
              dau: [{ vi: "τ (s)", en: "τ (s)" }, { vi: "t (°C)", en: "t (°C)" }, { vi: "P (W)", en: "P (W)" }],
              hang: [
                [{ vi: "60", en: "60" }, { vi: "25,2", en: "25.2" }, { vi: "15,04", en: "15.04" }],
                [{ vi: "120", en: "120" }, { vi: "25,4", en: "25.4" }, { vi: "15,07", en: "15.07" }],
                [{ vi: "180", en: "180" }, { vi: "27,0", en: "27.0" }, { vi: "15,03", en: "15.03" }],
                [{ vi: "240", en: "240" }, { vi: "28,7", en: "28.7" }, { vi: "15,94", en: "15.94" }],
                [{ vi: "300", en: "300" }, { vi: "31,2", en: "31.2" }, { vi: "15,84", en: "15.84" }],
                [{ vi: "360", en: "360" }, { vi: "32,3", en: "32.3" }, { vi: "15,94", en: "15.94" }],
                [{ vi: "420", en: "420" }, { vi: "33,8", en: "33.8" }, { vi: "15,94", en: "15.94" }]
              ]
            } },
            { p: { vi: "m = 0,15 kg (bảng số liệu của PowerPoint PPTVL 12)", en: "m = 0.15 kg (data table from the PPTVL 12 slides)" } }
          ],
          [
            { ds: [
              { vi: "**Dữ liệu → mô hình:** bảng tính tìm đường thẳng t = k·τ + b khớp nhất (hàm `=SLOPE(B2:B8;A2:A8)` hoặc đường xu hướng): k ≈ 0,0261 °C/s.", en: "**Data → model:** the spreadsheet finds the best line t = k·τ + b (`=SLOPE(B2:B8,A2:A8)` or a trendline): k ≈ 0.0261 °C/s." },
              { vi: "**Tính c:** P trung bình ≈ 15,54 W → c = P/(m·k) = 15,54/(0,15 · 0,0261) ≈ **3 970 J/kg.K** (lệch ≈ 5% so với 4 200).", en: "**Find c:** mean P ≈ 15.54 W → c = P/(m·k) = 15.54/(0.15 × 0.0261) ≈ **3 970 J/kg·K** (≈ 5% from 4 200)." },
              { vi: "**So sánh:** chỉ lấy điểm đầu và cuối → c ≈ 4 340 J/kg.K. Khớp hàm dùng mọi điểm nên ít phụ thuộc vào một số đo sai.", en: "**Compare:** using only the first and last points → c ≈ 4 340 J/kg·K. Curve fitting uses every point, so one bad reading matters less." },
              { vi: "**NLd – kiểm thử tham số:** trong mô phỏng (hoặc bảng tính giả lập), thử đổi m và thời gian đun: m quá lớn → ΔT nhỏ, khó đọc; đun quá lâu → hao phí nhiệt tăng. Chọn bộ tham số cho sai số nhỏ nhất.", en: "**NLd – test the inputs:** in a simulation (or a spreadsheet model), change m and the heating time: too much water → small ΔT, hard to read; heating too long → more heat loss. Choose the inputs with the smallest error." }
            ] }
          ]
        ] }
      ],
      giang: [
        ["A computer can find the line that fits the data best. This is how many AI models learn.", "Máy tính có thể tìm đường thẳng khớp dữ liệu nhất. Nhiều mô hình AI học theo cách này."],
        ["The slope of the line tells us how fast the water warms up.", "Hệ số góc của đường thẳng cho biết nước nóng lên nhanh thế nào."],
        ["We still have to judge the result. Is it close to 4 200? Why not?", "Ta vẫn phải đánh giá kết quả. Có gần 4 200 không? Vì sao không?"]
      ],
      hoiGV: [
        ["Our c is smaller than 4 200. Heat loss should make it bigger. What else could be wrong?", "c tính được nhỏ hơn 4 200, trong khi hao phí nhiệt lẽ ra làm nó lớn hơn. Còn có thể sai ở đâu?", "Power readings changing, thermometer delay, wrong mass, the first reading too early (công suất dao động, nhiệt kế trễ, khối lượng sai…)."],
        ["Should we trust curve-fitting software without checking?", "Có nên tin phần mềm khớp hàm mà không kiểm tra?", "No; check the graph, the units and compare with known values (không, phải kiểm tra đồ thị, đơn vị, so với giá trị chuẩn)."]
      ],
      lenh: [["Type the data, insert a scatter chart and add a linear trendline.", "Nhập dữ liệu, chèn biểu đồ điểm và thêm đường xu hướng tuyến tính."]],
      tu: [["slope", "/sləʊp/", "hệ số góc, độ dốc"], ["trendline", "/ˈtrendlaɪn/", "đường xu hướng"], ["scatter chart", "/ˈskætə tʃɑːt/", "biểu đồ điểm"], ["parameter", "/pəˈræmɪtə(r)/", "tham số"]],
      meo: "Đáp ứng NLc, NLd (khung 3439) và mục tiêu AI (xử lí dữ liệu tự động ~ huấn luyện mô hình). Số liệu từ PowerPoint PPTVL 12; đã tính lại bằng hồi quy tuyến tính: k = 0,02607 °C/s, b = 22,83 °C, R² ≈ 0,976; P trung bình 15,54 W; c ≈ 3 974 J/kg.K; hai điểm đầu – cuối: 15,54 · 360/(0,15 · 8,6) ≈ 4 338 J/kg.K. Kết quả nhỏ hơn 4 200 là điểm đáng nghi của bảng số liệu gốc → dùng để học sinh tập đánh giá dữ liệu. Trong bảng tính tiếng Việt, dấu phân cách đối số có thể là “;” thay cho “,”."
    },

    /* ===== 16. Luyện tập: trắc nghiệm ===== */
    {
      phut: 3,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: bài toán nhiệt lượng", en: "Exercises: heat problems" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Thí nghiệm với miếng đồng 850 g: đốt nóng bằng công suất 40 W trong 146 s, nhiệt độ tăng từ 12 °C lên 30 °C. Nhiệt dung riêng của đồng xấp xỉ", en: "1. An 850 g copper block is heated at 40 W for 146 s; its temperature rises from 12 °C to 30 °C. Its specific heat capacity is about" },
          chon: [
            { vi: "380 J/kg.K.", en: "380 J/kg·K." },
            { vi: "880 J/kg.K.", en: "880 J/kg·K." },
            { vi: "140 J/kg.K.", en: "140 J/kg·K." },
            { vi: "800 J/kg.K.", en: "800 J/kg·K." }
          ],
          dung: 0,
          giai: { vi: "c = Pτ/(mΔT) = 40 · 146/(0,85 · 18) = 5 840/15,3 ≈ 382 J/kg.K ≈ 380 J/kg.K.", en: "c = Pτ/(mΔT) = 40 × 146/(0.85 × 18) = 5 840/15.3 ≈ 382 J/kg·K ≈ 380 J/kg·K." }
        } },
        { hoi: {
          cau: { vi: "2. Ấm nhôm 0,4 kg chứa 3 lít nước, nhận nhiệt lượng 740 kJ thì cả ấm và nước đạt 80 °C (c nhôm 880, c nước 4 200 J/kg.K). Nhiệt độ ban đầu là", en: "2. A 0.4 kg aluminium kettle holds 3 litres of water. After receiving 740 kJ of heat, the kettle and water reach 80 °C (c of aluminium 880, of water 4 200 J/kg·K). The starting temperature was" },
          chon: [
            { vi: "32 °C.", en: "32 °C." },
            { vi: "23 °C.", en: "23 °C." },
            { vi: "28 °C.", en: "28 °C." },
            { vi: "19 °C.", en: "19 °C." }
          ],
          dung: 1,
          giai: { vi: "Q = (0,4 · 880 + 3 · 4 200)·ΔT = 12 952·ΔT = 740 000 → ΔT ≈ 57,1 °C → t₀ ≈ 80 − 57,1 ≈ 23 °C.", en: "Q = (0.4 × 880 + 3 × 4 200)·ΔT = 12 952·ΔT = 740 000 → ΔT ≈ 57.1 °C → t₀ ≈ 80 − 57.1 ≈ 23 °C." }
        } }
      ],
      giang: [["In question two, both the kettle and the water get heat.", "Ở câu 2, cả ấm và nước đều nhận nhiệt."], ["Add the two heats together.", "Cộng hai nhiệt lượng lại."]],
      hoiGV: [["Why is the mass of water 3 kg?", "Vì sao khối lượng nước là 3 kg?", "3 litres of water have a mass of 3 kg."]],
      lenh: [["Solve on your own, then compare with your partner.", "Tự giải rồi so với bạn bên cạnh."]],
      tu: [["aluminium", "/ˌæljəˈmɪniəm/", "nhôm"], ["kettle", "/ˈketl/", "ấm đun nước"]],
      meo: "Theo PowerPoint KGV, luyện tập Câu 6 (đồng) và Câu 7 (ấm nhôm). Đã tính lại: 382 J/kg.K; ΔT = 57,13 °C, t₀ = 22,9 ≈ 23 °C."
    },

    /* ===== 17. Luyện tập: đúng/sai ===== */
    {
      phut: 3,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Đúng – sai: máy nước nóng năng lượng mặt trời", en: "True or false: a solar water heater" },
      khoi: [
        { p: { vi: "Hệ làm nóng nước bằng năng lượng mặt trời có hiệu suất chuyển đổi 25%; cường độ bức xạ lên bộ thu 1 000 W/m²; diện tích bộ thu 4 m²; c nước = 4 200 J/kg.K.", en: "A solar water heater has a conversion efficiency of 25%; the sunlight on the collector is 1 000 W/m²; the collector area is 4 m²; c of water = 4 200 J/kg·K." } },
        { troChoi: {
          loai: "dungSai", giay: 20,
          cau: [
            { vi: "Công suất bức xạ chiếu lên bộ thu là 4 200 W.", en: "The solar power on the collector is 4 200 W.", dung: false,
              giai: { vi: "Sai: 1 000 · 4 = 4 000 W.", en: "False: 1 000 × 4 = 4 000 W." } },
            { vi: "Trong 1 h, năng lượng mặt trời chiếu lên bộ thu là 14,4 MJ.", en: "In 1 hour, the solar energy on the collector is 14.4 MJ.", dung: true,
              giai: { vi: "Đúng: 4 000 · 3 600 = 14,4·10⁶ J.", en: "True: 4 000 × 3 600 = 14.4×10⁶ J." } },
            { vi: "Trong 1 h, phần năng lượng chuyển thành năng lượng nhiệt là 36 MJ.", en: "In 1 hour, 36 MJ becomes thermal energy.", dung: false,
              giai: { vi: "Sai: 25% · 14,4 = 3,6 MJ.", en: "False: 25% × 14.4 = 3.6 MJ." } },
            { vi: "Nếu làm nóng 30 kg nước thì sau 1 h nhiệt độ nước tăng thêm khoảng 28,6 °C.", en: "If it heats 30 kg of water, the temperature rises by about 28.6 °C in 1 hour.", dung: true,
              giai: { vi: "Đúng: ΔT = 3,6·10⁶/(30 · 4 200) ≈ 28,6 °C.", en: "True: ΔT = 3.6×10⁶/(30 × 4 200) ≈ 28.6 °C." } },
            { vi: "Vật làm bằng chất có nhiệt dung riêng nhỏ thì dễ nóng lên và cũng dễ nguội đi.", en: "An object made of a substance with a small specific heat capacity heats up and cools down easily.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Nhiệt dung riêng được kí hiệu là Q.", en: "Specific heat capacity has the symbol Q.", dung: false,
              giai: { vi: "Sai: kí hiệu là c; Q là nhiệt lượng.", en: "False: its symbol is c; Q is heat." } }
          ]
        } }
      ],
      giang: [["Listen and decide: true or false?", "Nghe và quyết định: đúng hay sai?"]],
      hoiGV: [["How many seconds are there in one hour?", "Một giờ có bao nhiêu giây?", "3 600 s."]],
      lenh: [["You have twenty seconds for each statement.", "Mỗi câu có hai mươi giây."]],
      tu: [["solar water heater", "/ˈsəʊlə ˈwɔːtə ˈhiːtə(r)/", "máy nước nóng năng lượng mặt trời"], ["collector", "/kəˈlektə(r)/", "bộ thu"]],
      meo: "Theo PowerPoint KGV, “Trắc nghiệm đúng – sai” (máy nước nóng năng lượng mặt trời) và luyện tập Câu 4 (hai phát biểu cuối). Đã tính lại: 4 000 W; 14,4 MJ; 3,6 MJ; 28,57 °C."
    },

    /* ===== 18. Luyện tập: hộp quà ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Đơn vị của nhiệt dung riêng là gì?", en: "What is the unit of specific heat capacity?" },
              chon: ["J/kg", "J/kg.K", "J.kg/K", "J/K"], dung: 1,
              dap: { vi: "J/kg.K (jun trên kilôgam trên kelvin).", en: "J/kg·K (joules per kilogram per kelvin)." } },
            { cau: { vi: "Công thức tính nhiệt lượng làm thay đổi nhiệt độ của vật là", en: "The formula for the heat that changes an object's temperature is" },
              chon: ["Q = UIt", "Q = λm", "Q = mcΔT", "Q = Lm"], dung: 2,
              dap: { vi: "Q = mcΔT.", en: "Q = mcΔT." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "Để đo nhiệt dung riêng của nước bằng bộ thí nghiệm có oát kế, **không cần** đo đại lượng nào?", en: "With a wattmeter set-up, which quantity do we **not** need to measure to find c of water?" },
              chon: ["Nhiệt độ nước / water temperature", "Thời gian đun / heating time", "Công suất / power", "Cường độ dòng điện / current"], dung: 3,
              dap: { vi: "Cường độ dòng điện (oát kế đã cho công suất).", en: "The current (the wattmeter already gives the power)." } },
            { cau: { vi: "Kim loại 1,5 kg nhận 35,91 kJ thì nóng từ 37 °C lên 100 °C. 1 kg kim loại này tăng 1 °C cần bao nhiêu nhiệt lượng?", en: "1.5 kg of a metal takes 35.91 kJ to warm from 37 °C to 100 °C. How much heat does 1 kg need to warm by 1 °C?" },
              chon: ["380 J", "440 J", "130 J", "900 J"], dung: 0,
              dap: { vi: "c = 35 910/(1,5 · 63) = 380 J/kg.K → 380 J.", en: "c = 35 910/(1.5 × 63) = 380 J/kg·K → 380 J." } },
            { cau: { vi: "Khối nhôm 5 kg (c = 900 J/kg.K) nguội từ 200 °C xuống 37 °C toả ra bao nhiêu nhiệt lượng?", en: "A 5 kg aluminium block (c = 900 J/kg·K) cools from 200 °C to 37 °C. How much heat does it give out?" },
              chon: ["0,73 MJ / 0.73 MJ", "7,3 MJ / 7.3 MJ", "0,17 MJ / 0.17 MJ", "0,90 MJ / 0.90 MJ"], dung: 0,
              dap: { vi: "Q = 5 · 900 · 163 = 733 500 J ≈ 0,73 MJ.", en: "Q = 5 × 900 × 163 = 733 500 J ≈ 0.73 MJ." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Nhiệt dung riêng của nước là 4 200 jun trên kilôgam trên kelvin.”", en: "Read aloud in English: the specific heat capacity of water." },
              dap: { vi: "“The specific heat capacity of water is four thousand two hundred joules per kilogram per kelvin.”", en: "“The specific heat capacity of water is four thousand two hundred joules per kilogram per kelvin.”" } }
          ]
        } }
      ],
      giang: [["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."]],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have ten seconds to discuss.", "Các em có mười giây để bàn."]],
      tu: [["current", "/ˈkʌrənt/", "cường độ dòng điện"]],
      meo: "Theo PowerPoint KGV (luyện tập Câu 1, 2, 5) và PPTVL 12 (trả lời ngắn Câu 3, 4). Đã tính lại: 35 910/(1,5 · 63) = 380; 5 · 900 · 163 = 733 500 J."
    },

    /* ===== 19. Vận dụng ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: nhiệt dung riêng quanh em", en: "Application: specific heat capacity around you" },
      khoi: [
        { bang: {
          dau: [{ vi: "Ví dụ", en: "Example" }, { vi: "Giải thích", en: "Explanation" }],
          hang: [
            [{ vi: "Nước làm mát động cơ xe máy, ô tô", en: "Water cools car and motorbike engines" }, { vi: "c lớn: hấp thụ nhiều nhiệt mà nóng lên ít.", en: "Large c: takes in a lot of heat with a small temperature rise." }],
            [{ vi: "Túi chườm nước nóng giữ ấm lâu", en: "A hot-water bottle stays warm for a long time" }, { vi: "Nước có c lớn nên toả nhiệt từ từ, nguội chậm.", en: "Water has a large c, so it gives out heat slowly and cools slowly." }],
            [{ vi: "Vùng ven biển, hải đảo ít chênh lệch nhiệt độ ngày – đêm hơn vùng sâu trong đất liền", en: "Coasts and islands have smaller day–night temperature changes than places far inland" }, { vi: "Nước biển có c lớn, nóng lên và nguội đi chậm, điều hoà nhiệt độ không khí.", en: "Sea water has a large c; it warms and cools slowly and keeps the air temperature steady." }],
            [{ vi: "Cát trên bãi biển buổi trưa nóng hơn nước biển", en: "At noon the beach sand is hotter than the sea" }, { vi: "Cát (gần với đất) có c nhỏ hơn nước nhiều.", en: "Sand (like soil) has a much smaller c than water." }]
          ]
        } },
        { p: { vi: "**Nhiệm vụ:** Tìm thêm một ví dụ trong thực tế liên quan đến nhiệt dung riêng và giải thích (trình bày 1 phút).", en: "**Task:** Find one more real example about specific heat capacity and explain it (1-minute talk)." } }
      ],
      giang: [
        ["Water is a great coolant because its specific heat capacity is large.", "Nước là chất làm mát tốt vì nhiệt dung riêng lớn."],
        ["At noon, the sand is hot but the sea is still cool. Why?", "Buổi trưa, cát nóng nhưng biển vẫn mát. Vì sao?"]
      ],
      hoiGV: [["Why is the sand hot at noon but cold at night?", "Vì sao cát buổi trưa nóng mà ban đêm lạnh?", "Small c: it heats and cools quickly (c nhỏ, nóng nhanh nguội nhanh)."]],
      lenh: [["Present your example in one minute.", "Trình bày ví dụ trong một phút."]],
      tu: [["coolant", "/ˈkuːlənt/", "chất làm mát"], ["hot-water bottle", "/ˌhɒt ˈwɔːtə ˈbɒtl/", "túi chườm nước nóng"], ["sand", "/sænd/", "cát"]],
      meo: "Theo PowerPoint KGV, phần “Vận dụng” (tìm ví dụ thực tế) và PPTVL 12 (ứng dụng trong thiết kế hệ thống làm mát, sưởi ấm). Ví dụ bãi biển gần gũi với học sinh Phú Quốc."
    },

    /* ===== 20. Củng cố: ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["specific heat capacity", "nhiệt dung riêng"],
            ["heat", "nhiệt lượng"],
            ["temperature rise", "độ tăng nhiệt độ"],
            ["calorimeter", "nhiệt lượng kế"],
            ["wattmeter", "oát kế"],
            ["heating wire", "dây điện trở"],
            ["best-fit line", "đường thẳng khớp nhất"],
            ["heat loss", "hao phí nhiệt"],
            ["percentage error", "sai số tỉ đối"],
            ["coolant", "chất làm mát"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Match the cards.", "Cùng ôn từ mới. Ghép các thẻ."]],
      hoiGV: [["What does a calorimeter do?", "Nhiệt lượng kế dùng để làm gì?", "It holds the water and reduces heat loss (đựng nước, giảm hao phí nhiệt)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 21. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Nhiệt dung riêng c của một chất là nhiệt lượng cần cung cấp cho 1 kg chất đó để nhiệt độ tăng thêm 1 K (1 °C). Đơn vị J/kg.K.", en: "The specific heat capacity c of a substance is the heat needed to raise the temperature of 1 kg of it by 1 K (1 °C). Unit J/kg·K." },
          { vi: "Nhiệt lượng làm thay đổi nhiệt độ của vật: Q = mcΔT.", en: "The heat that changes an object's temperature: Q = mcΔT." },
          { vi: "Đo c của nước: đun bằng dây điện trở, Q = P·τ; vẽ đồ thị t – τ, lấy hai điểm M, N trên đường thẳng: c = P(τN − τM)/[m(tN − tM)].", en: "Measuring c of water: heat it with a wire, Q = P·τ; plot t – τ, take two points M, N on the line: c = P(τN − τM)/[m(tN − tM)]." },
          { vi: "Nước có c rất lớn (4 200 J/kg.K): dùng làm mát, giữ nhiệt, điều hoà khí hậu.", en: "Water has a very large c (4 200 J/kg·K): it is used for cooling and keeping warm, and it keeps the climate mild." }
        ] },
        { p: { vi: "Quay lại khởi động: dầu nóng nhanh hơn nước vì nhiệt dung riêng của dầu nhỏ hơn.", en: "Back to the warm-up: oil heats up faster than water because its specific heat capacity is smaller." } }
      ],
      giang: [["Let's sum up. Remember Q equals m c delta T.", "Cùng tổng kết. Nhớ Q bằng m c delta T."]],
      hoiGV: [["Why did the oil get hotter than the water?", "Vì sao dầu nóng hơn nước?", "Oil has a smaller c (c của dầu nhỏ hơn)."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Theo PowerPoint KGV, slide “Em đã học”. Gọi lại dự đoán ở slide khởi động."
    },

    /* ===== 22. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Ôn tập kiến thức; hoàn thành bài tập phần Vận dụng, sách bài tập và đề luyện tập Bài 4 trên trang.", en: "Review the lesson; finish the Application task, the workbook and the Lesson 4 practice test on the website." },
          { vi: "**Báo cáo thực hành số (2.4, 1.3, 3.2.NC1a):** hoàn thiện báo cáo nhóm trên tệp chung: phương án, bảng số liệu, đồ thị, kết quả c, sai số tỉ đối, nguyên nhân sai số.", en: "**Digital practical report (2.4, 1.3, 3.2.NC1a):** finish the group report in the shared file: plan, data table, graph, c, percentage error, reasons for the error." },
          { vi: "**AI (NLc, NLd):** dùng bảng số liệu PPTVL 12, bỏ lần lượt từng điểm đo rồi khớp lại đường thẳng; nhận xét điểm nào ảnh hưởng nhiều nhất đến c.", en: "**AI (NLc, NLd):** with the PPTVL 12 data, leave out one point at a time and fit the line again; say which point changes c the most." },
          { vi: "Chuẩn bị Bài 5. Nhiệt nóng chảy riêng.", en: "Prepare Lesson 5. Specific latent heat of fusion." }
        ], so: true }
      ],
      giang: [["For homework, finish your group report and the fitting task.", "Bài về nhà: hoàn thiện báo cáo nhóm và bài khớp đường thẳng."], ["Next time: specific latent heat of fusion.", "Buổi sau: nhiệt nóng chảy riêng."]],
      hoiGV: [["What are the parts of your report?", "Báo cáo gồm những phần nào?", "Plan, data, graph, result, error (phương án, số liệu, đồ thị, kết quả, sai số)."]],
      lenh: [["Submit your report before the next lesson.", "Nộp báo cáo trước buổi học sau."]],
      tu: [["submit", "/səbˈmɪt/", "nộp"], ["specific latent heat of fusion", "/spəˈsɪfɪk ˈleɪtnt hiːt əv ˈfjuːʒn/", "nhiệt nóng chảy riêng"]],
      meo: "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (bài tập Vận dụng, SBT, xem trước Bài 5. Nhiệt nóng chảy riêng). Sản phẩm đáp ứng năng lực số 2.4, 1.3, 3.2.NC1a và NLc, NLd (Phụ lục I/III)."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 5. Nhiệt nóng chảy riêng.", en: "See you in Lesson 5. Specific latent heat of fusion." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
