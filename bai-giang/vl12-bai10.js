/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương II. Khí lí tưởng – Bài 10. Định luật Charles
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 3 tiết, tuần 12–13; yêu cầu cần đạt,
     năng lực số 3.1.NC1a, 5.2.NC1b, 1.3.NC1b; mục tiêu tích hợp AI (mô hình dự báo ở nhiệt độ cực hạn); khung 3439 NLc, NLa.
   - PowerPoint bộ KGV: "bai 10_dinh_luat_charles.pptx" (khởi động so sánh sự nở vì nhiệt của rắn, lỏng, khí; quá trình đẳng áp; nghiên cứu của
     Charles – hệ số 1/273; Hoạt động tr.41 (đồ thị V – t, V – T); câu hỏi tr.42 (so sánh p₁, p₂; ví dụ); thí nghiệm 5 bước và 2 câu thảo luận có
     đáp án; Bài tập ví dụ tr.43; IV. Các định luật Boyle và Charles là gần đúng; trò chơi “Về đích” 5 câu; đúng/sai a–d; 2 bài vận dụng).
   - PowerPoint bộ PPTVL 12: "BÀI 10 --ĐỊNH LUẬT CHARLES_VL12 KNTT.pptx" (câu hỏi mở đầu; Charles 1746–1823, năm 1787; lời giải cách vẽ đồ thị
     V = V₀(1 + αt); dụng cụ: xi lanh 50 mL ĐCNN 1 mL, nhiệt kế điện tử…; BẢNG KẾT QUẢ thí nghiệm có số liệu; IV; định luật Dalton (mở rộng);
     10 câu trắc nghiệm; 3 câu trả lời ngắn).
   - Trang bài học bai/vl12-b10-dinh-luat-charles.json; hình dùng lại ../bai/hinh/vl12-b10-dang-ap.svg; hình mới trong vl12-bai10/
     (bố trí thí nghiệm, đồ thị V – t so sánh mô hình định luật và mô hình chỉ khớp số liệu).
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV, khởi động: bảng “độ tăng thể tích của 1 000 cm³ các chất khi nhiệt độ tăng 50 °C” bị mất số → bài giảng dùng SỐ LIỆU THAM KHẢO GẦN ĐÚNG
     (khí ≈ 183 cm³ = 1 000 · 50/273; rượu ≈ 58, dầu hoả ≈ 55, thuỷ ngân ≈ 9; sắt ≈ 1,8, nhôm ≈ 3,5 cm³), có ghi trên slide.
   - KGV có nhãn lạc “CHƯƠNG I: NĂNG LƯỢNG CƠ HỌC”, “bài 2”; PPTVL 12 có nhãn lạc “NHIỆT HOÁ HƠI RIÊNG” → bỏ.
   - Bảng kết quả PPTVL 12: tỉ số V/T lần 4 ghi “0,015” → tính lại 35/332,3 = 0,105. Tính lại cả bảng: 0,101; 0,099; 0,105; 0,105 (T = t + 273).
     Khớp hàm bằng python: V = 0,139·t + 26,87 (mL), R² ≈ 0,994 → kéo dài cắt trục t tại ≈ −193 °C (xa −273 °C) – dùng cho hoạt động đánh giá
     mô hình dự báo AI; mô hình định luật V = kT với k ≈ 0,103 mL/K.
   - Ví dụ ứng dụng trong KGV (“bơm xe đạp, nồi áp suất”) và PPTVL 12 (“nhiệt kế chất lỏng”, “hơi nước”, “nấu ăn”) không phải quá trình đẳng áp
     của chất khí → bài giảng thay bằng khinh khí cầu, bóng bay ra nắng (gần đúng), bóng bàn móp nhúng nước nóng (gần đúng), thí nghiệm xi lanh.
   - KGV, đúng/sai câu d nói về phương trình trạng thái (Bài 11) → thay bằng câu về độ không tuyệt đối. Đáp án bài giảng: a Đ, b Đ, c S.
   - PPTVL 12: trắc nghiệm Câu 1, 2, 5, 6 và 3 câu trả lời ngắn mất công thức/hình/số liệu → bỏ. Phần Định luật Dalton (mở rộng) không thuộc
     yêu cầu cần đạt → không đưa vào.
   - Không dùng video; thí nghiệm mô tả bằng sơ đồ và bảng số liệu.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (6,1), tiếng Anh dùng dấu chấm (6.1). Không có video, không liên kết ngoài trang. */
window.BAI_GIANG = {
  ma: "vl12-bai10",
  tomTat: "../#/bai/bai-10-dinh-luat-charles",
  tieuDe: { vi: "Bài 10. Định luật Charles", en: "Lesson 10. Charles's law" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương II. Khí lí tưởng", en: "Chapter II. Ideal gases" },
      tieu: { vi: "Bài 10. Định luật Charles", en: "Lesson 10. Charles's law" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 3 tiết · Tuần 12–13 (theo kế hoạch giáo dục)", en: "Time: 3 periods · Weeks 12–13 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we study Lesson 10: Charles's law.", "Chào cả lớp. Hôm nay chúng ta học Bài 10: Định luật Charles."],
        ["Last lesson we kept the temperature constant. Today we keep the pressure constant.", "Bài trước ta giữ nhiệt độ không đổi. Hôm nay ta giữ áp suất không đổi."],
        ["How does the volume of a gas change when it gets hotter?", "Thể tích chất khí thay đổi thế nào khi nóng lên?"]
      ],
      lenh: [["Open your textbooks to page 40, please.", "Các em mở sách trang 40."], ["Sit in your practical groups.", "Các em ngồi theo nhóm thực hành."]],
      tu: [["Charles's law", "/ˈtʃɑːlzɪz lɔː/", "định luật Charles"], ["isobaric", "/ˌaɪsəʊˈbærɪk/", "đẳng áp"], ["absolute temperature", "/ˈæbsəluːt ˈtemprətʃə(r)/", "nhiệt độ tuyệt đối"]],
      meo: "Bài 3 tiết (Phụ lục III: tuần 12–13, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I.1 Quá trình đẳng áp, I.2 Nghiên cứu của Charles, I.3 Định luật Charles (slide 4–9). Tiết 2: đường đẳng áp và độ không tuyệt đối, II. Thí nghiệm minh hoạ, III. Bài tập ví dụ (slide 10–14). Tiết 3: IV. Định luật gần đúng, năng lực số/AI, luyện tập, vận dụng, củng cố (slide 15–24). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK có trả lời, trò chơi “Về đích”, bài vận dụng) và PPTVL 12 (lời giải cách vẽ đồ thị, bảng kết quả thí nghiệm, trắc nghiệm)."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Thực hiện được thí nghiệm minh hoạ và nêu được định luật Charles: khi giữ không đổi áp suất của một khối lượng khí xác định thì thể tích của khí tỉ lệ với nhiệt độ tuyệt đối của nó.", en: "**Knowledge:** Do a demonstration experiment and state Charles's law: for a fixed mass of gas at constant pressure, the volume is proportional to its absolute temperature." },
          { vi: "**Kiến thức:** Vận dụng định luật Charles để giải bài tập cơ bản và giải thích hiện tượng thực tế liên quan đến quá trình đẳng áp.", en: "**Knowledge:** Use Charles's law to solve basic problems and explain real phenomena of isobaric processes." },
          { vi: "**Năng lực:** Thiết kế phương án, lựa chọn dụng cụ, thực hiện thí nghiệm khảo sát mối quan hệ giữa V và T khi p không đổi.", en: "**Skills:** Plan, choose apparatus and do an experiment on how V and T are related at constant p." },
          { vi: "**Phẩm chất:** Chăm học, chủ động nghiên cứu tài liệu; trung thực, có trách nhiệm khi ghi chép số liệu, thảo luận nhóm.", en: "**Attitudes:** Study hard and read actively; be honest and responsible when recording data and working in groups." }
        ], so: true },
        { p: { vi: "Nội dung: I. Định luật Charles · II. Thí nghiệm minh hoạ định luật Charles · III. Bài tập · IV. Các định luật Boyle và Charles là các định luật gần đúng", en: "Outline: I. Charles's law · II. A demonstration experiment · III. Problems · IV. Boyle's and Charles's laws are approximate laws" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["We will heat and cool air in a syringe and measure its volume.", "Ta sẽ làm nóng và làm lạnh không khí trong xi lanh và đo thể tích."],
        ["We will find that the volume is proportional to the absolute temperature.", "Ta sẽ thấy thể tích tỉ lệ thuận với nhiệt độ tuyệt đối."]
      ],
      hoiGV: [["What is the absolute temperature of 0 °C?", "0 °C ứng với nhiệt độ tuyệt đối bao nhiêu?", "About 273 K (khoảng 273 K)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["proportional", "/prəˈpɔːʃənl/", "tỉ lệ thuận"], ["demonstration", "/ˌdemənˈstreɪʃn/", "minh hoạ"], ["approximate", "/əˈprɒksɪmət/", "gần đúng"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ. Bốn mục nội dung theo cả hai bộ PowerPoint."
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
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Tạo, chỉnh sửa báo cáo thực hành số, có đồ thị đẳng áp vẽ từ số liệu thực nghiệm.", en: "Make and edit a digital practical report with an isobaric graph drawn from your data." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng cảm biến nhiệt độ/thể tích nối máy tính như giải pháp công nghệ nâng cao độ chính xác khi kiểm chứng định luật.", en: "Use temperature/volume sensors connected to a computer as a technology solution for more accurate testing of the law." }],
            [{ vi: "1.3.NC1b", en: "1.3.NC1b" }, { vi: "Sắp xếp dữ liệu thực nghiệm vào bảng có cấu trúc để phân tích quan hệ tỉ lệ thuận giữa V và T.", en: "Put the experimental data in a structured table to analyse the direct proportion between V and T." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Dùng công cụ AI/mô phỏng dự báo V theo T; đánh giá mô hình dự báo so với kết quả quan sát.", en: "Use AI tools or simulations to predict V from T; judge the predictions against what we observe." }],
            [{ vi: "AI – NLa", en: "AI – NLa" }, { vi: "Phân tích ảnh hưởng của hệ thống AI điều khiển nhiệt độ tự động trong nhà máy, công trình đến an toàn của con người.", en: "Analyse how AI systems that control temperature automatically in factories and buildings affect people's safety." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: vận dụng mô hình AI dự báo để xác định trạng thái khí ở những nhiệt độ cực hạn mà thực nghiệm khó thực hiện.", en: "AI goal: use predictive AI models to find the state of a gas at extreme temperatures that are hard to reach in experiments." } }
      ],
      giang: [
        ["We can only heat our syringe from about zero to sixty degrees Celsius.", "Ta chỉ đun xi lanh được từ khoảng 0 đến 60 °C."],
        ["Can a model predict the volume at minus one hundred degrees? We will test this.", "Một mô hình có dự báo được thể tích ở −100 °C không? Ta sẽ kiểm tra."]
      ],
      hoiGV: [["Why are very low temperatures hard to reach in class?", "Vì sao trên lớp khó tạo nhiệt độ rất thấp?", "We need special cooling equipment, e.g. liquid nitrogen (cần thiết bị làm lạnh đặc biệt)."]],
      tu: [["predict", "/prɪˈdɪkt/", "dự báo"], ["extreme", "/ɪkˈstriːm/", "cực hạn"], ["sensor", "/ˈsensə(r)/", "cảm biến"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 (NLc, NLa) trong Phụ lục I/III. Hoạt động cụ thể: slide 16 (3.1, 5.2, 1.3) và slide 17 (NLc, NLa)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Chất nào nở vì nhiệt nhiều nhất?", en: "Which substances expand most when heated?" },
      khoi: [
        { p: { vi: "Độ tăng thể tích của 1 000 cm³ mỗi chất khi nhiệt độ tăng thêm 50 °C (số liệu tham khảo, gần đúng):", en: "Volume increase of 1 000 cm³ of each substance when its temperature rises by 50 °C (approximate reference values):" } },
        { bang: {
          dau: [{ vi: "Chất rắn", en: "Solids" }, { vi: "Chất lỏng", en: "Liquids" }, { vi: "Chất khí", en: "Gases" }],
          hang: [
            [{ vi: "Sắt: ≈ 1,8 cm³", en: "Iron: ≈ 1.8 cm³" }, { vi: "Rượu: ≈ 58 cm³", en: "Alcohol: ≈ 58 cm³" }, { vi: "Không khí: ≈ 183 cm³", en: "Air: ≈ 183 cm³" }],
            [{ vi: "Nhôm: ≈ 3,5 cm³", en: "Aluminium: ≈ 3.5 cm³" }, { vi: "Dầu hoả: ≈ 55 cm³", en: "Kerosene: ≈ 55 cm³" }, { vi: "Oxygen: ≈ 183 cm³", en: "Oxygen: ≈ 183 cm³" }],
            [{ vi: "—", en: "—" }, { vi: "Thuỷ ngân: ≈ 9 cm³", en: "Mercury: ≈ 9 cm³" }, { vi: "Hơi nước: ≈ 183 cm³", en: "Water vapour: ≈ 183 cm³" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Đặc điểm nở vì nhiệt của chất khí khác hẳn chất rắn và chất lỏng ở chỗ", en: "How is the thermal expansion of gases very different from solids and liquids?" },
          chon: [
            { vi: "chất khí nở ít hơn.", en: "Gases expand less." },
            { vi: "chất khí nở nhiều hơn và các chất khí khác nhau nở như nhau.", en: "Gases expand much more, and different gases expand by the same amount." },
            { vi: "chất khí không nở vì nhiệt.", en: "Gases do not expand when heated." },
            { vi: "mỗi chất khí nở một khác.", en: "Each gas expands by a different amount." }
          ],
          dung: 1,
          giai: { vi: "Mọi chất khí tăng ≈ 183 cm³ (≈ 1 000 · 50/273), gấp nhiều lần chất lỏng, chất rắn. Charles đã phát hiện quy luật này.", en: "Every gas grows by ≈ 183 cm³ (≈ 1 000 × 50/273), many times more than liquids and solids. Charles found this rule." }
        } },
        { p: { vi: "**Câu hỏi mở đầu:** Khi giữ nguyên áp suất của một khối lượng khí xác định thì thể tích khí phụ thuộc thế nào vào nhiệt độ?", en: "**Big question:** If the pressure of a fixed mass of gas stays the same, how does its volume depend on its temperature?" } }
      ],
      giang: [
        ["Compare the three columns. Which state expands the most?", "So sánh ba cột. Thể nào nở nhiều nhất?"],
        ["All the gases expand by the same amount. That is surprising!", "Mọi chất khí nở như nhau. Thật bất ngờ!"],
        ["Today we find the rule behind this.", "Hôm nay ta tìm quy luật đằng sau điều này."]
      ],
      hoiGV: [["Why do we not fill a drink bottle to the very top?", "Vì sao không đổ đầy chai nước ngọt đến tận miệng?", "The liquid and gas inside expand when warm (chất lỏng, khí nở ra khi nóng)."]],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh một phút."]],
      tu: [["thermal expansion", "/ˈθɜːml ɪkˈspænʃn/", "sự nở vì nhiệt"], ["kerosene", "/ˈkerəsiːn/", "dầu hoả"], ["mercury", "/ˈmɜːkjəri/", "thuỷ ngân"]],
      meo: "Theo PowerPoint KGV, slide “Khởi động” (bảng độ tăng thể tích của 1 000 cm³ các chất khi tăng 50 °C – tệp gốc mất số liệu; bài giảng dùng số liệu tham khảo gần đúng, ghi rõ trên slide) và PPTVL 12, câu hỏi mở đầu."
    },

    /* ===== 5. Khởi động: ô chữ ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "CHARLES",
          hang: [
            { dap: "CELSIUS", vt: 0, goiY: { vi: "Thang nhiệt độ có nước đá tan ở 0 độ.", en: "The temperature scale on which ice melts at 0 degrees." } },
            { dap: "HYPERBOLA", vt: 0, goiY: { vi: "Dạng đường đẳng nhiệt trong hệ toạ độ (p, V) (Bài 9).", en: "The shape of an isotherm on (p, V) axes (Lesson 9)." } },
            { dap: "ABSOLUTE", vt: 0, goiY: { vi: "Nhiệt độ … tính bằng kelvin.", en: "… temperature is measured in kelvin." } },
            { dap: "PRESSURE", vt: 1, goiY: { vi: "Đại lượng được giữ không đổi trong bài hôm nay.", en: "The quantity we keep constant today." } },
            { dap: "BALLOON", vt: 2, goiY: { vi: "Quả bóng bay.", en: "A rubber toy filled with air or helium." } },
            { dap: "ISOTHERMAL", vt: 5, goiY: { vi: "Quá trình nhiệt độ không đổi (Bài 9).", en: "A process at constant temperature (Lesson 9)." } },
            { dap: "SYRINGE", vt: 0, goiY: { vi: "Xi lanh có pit-tông.", en: "A tube with a piston and a scale." } }
          ],
          loiKet: { vi: "CHARLES – nhà vật lí, hoá học người Pháp Jacques Charles (1746–1823), năm 1787 nghiên cứu sự thay đổi thể tích khí theo nhiệt độ.", en: "CHARLES – the French physicist and chemist Jacques Charles (1746–1823) studied in 1787 how gas volume changes with temperature." }
        } }
      ],
      giang: [["Let's play a crossword with seven rows.", "Chơi ô chữ bảy hàng nhé."], ["Answer in English to get two points.", "Trả lời bằng tiếng Anh được hai điểm."]],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "CHARLES."]],
      lenh: [["Team three, choose a row.", "Đội ba chọn hàng."]],
      tu: [["Celsius", "/ˈselsiəs/", "độ C"], ["absolute", "/ˈæbsəluːt/", "tuyệt đối"]],
      meo: "Trò chơi khởi động theo kết cấu bài. Thông tin về Charles (1746–1823, năm 1787) theo PowerPoint PPTVL 12."
    },

    /* ===== 6. I.1 Quá trình đẳng áp ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Định luật Charles", en: "Period 1 · I. Charles's law" },
      tieu: { vi: "1. Quá trình đẳng áp", en: "1. The isobaric process" },
      khoi: [
        { p: { vi: "Từ định nghĩa quá trình đẳng nhiệt, em hãy định nghĩa quá trình đẳng áp.", en: "From the definition of an isothermal process, define an isobaric process." } },
        { ghiNho: [
          { vi: "Quá trình biến đổi trạng thái của một khối lượng khí xác định khi **áp suất được giữ không đổi** gọi là **quá trình đẳng áp** (chỉ V và T thay đổi).", en: "A change of state of a fixed mass of gas at **constant pressure** is an **isobaric process** (only V and T change)." }
        ] },
        { p: { vi: "**Ví dụ:** khí trong xi lanh có pit-tông nhẹ, chuyển động tự do; khi đun nóng, khí nở ra đẩy pit-tông lên, áp suất khí luôn bằng áp suất bên ngoài.", en: "**Example:** gas in a cylinder with a light piston that moves freely; when heated, the gas expands and pushes the piston up, while its pressure always equals the outside pressure." } },
        { hoi: {
          cau: { vi: "Quá trình đẳng áp là quá trình biến đổi trạng thái của một khối lượng khí xác định khi giữ", en: "An isobaric process is a change of state of a fixed mass of gas at constant" },
          chon: [{ vi: "khối lượng không đổi.", en: "mass." }, { vi: "nhiệt độ không đổi.", en: "temperature." }, { vi: "thể tích không đổi.", en: "volume." }, { vi: "áp suất không đổi.", en: "pressure." }],
          dung: 3,
          giai: { vi: "Đẳng áp: áp suất không đổi.", en: "Isobaric: constant pressure." }
        } }
      ],
      giang: [
        ["Isobaric means the same pressure.", "Đẳng áp nghĩa là áp suất không đổi."],
        ["A free piston keeps the gas pressure equal to the air pressure outside.", "Pit-tông tự do giữ áp suất khí bằng áp suất không khí bên ngoài."]
      ],
      hoiGV: [["In an isobaric process, which two variables change?", "Trong quá trình đẳng áp, hai thông số nào thay đổi?", "Volume and temperature (thể tích và nhiệt độ)."]],
      lenh: [["Write the definition in your notebook.", "Ghi định nghĩa vào vở."]],
      tu: [["isobaric process", "/ˌaɪsəʊˈbærɪk ˈprəʊses/", "quá trình đẳng áp"], ["free piston", "/friː ˈpɪstən/", "pit-tông chuyển động tự do"]],
      meo: "Theo PowerPoint KGV (gợi ý định nghĩa từ quá trình đẳng nhiệt) và PPTVL 12 (định nghĩa quá trình đẳng áp); KGV trò chơi “Về đích” Câu 1 (đáp án D). Ví dụ xi lanh có pit-tông theo trang bài học."
    },

    /* ===== 7. I.2 Nghiên cứu của Charles ===== */
    {
      phut: 9,
      hd: { vi: "Tiết 1 · I. Định luật Charles", en: "Period 1 · I. Charles's law" },
      tieu: { vi: "2. Nghiên cứu của Charles", en: "2. Charles's research" },
      khoi: [
        { p: { vi: "Năm 1787, Charles làm thí nghiệm với nhiều chất khí khác nhau ở áp suất không đổi. Ông thấy: khi tăng nhiệt độ khí từ 0 °C tới t °C, độ tăng thể tích của một đơn vị thể tích khí khi tăng thêm một đơn vị nhiệt độ của **mọi chất khí đều bằng nhau và bằng 1/273**.", en: "In 1787 Charles did experiments with many gases at constant pressure. He found: when a gas is heated from 0 °C to t °C, the increase in volume per unit volume per degree is **the same for all gases and equals 1/273**." } },
        { ghiNho: [
          { vi: "(V − V₀)/(V₀·t) = α = 1/273 K⁻¹  →  **V = V₀(1 + αt)**", en: "(V − V₀)/(V₀·t) = α = 1/273 K⁻¹  →  **V = V₀(1 + αt)**" },
          { vi: "V₀: thể tích khí ở 0 °C; V: thể tích khí ở t °C; t: độ tăng nhiệt độ (tính từ 0 °C).", en: "V₀: gas volume at 0 °C; V: gas volume at t °C; t: the temperature rise (from 0 °C)." }
        ] },
        { ds: [
          { vi: "**Hoạt động 1 (SGK tr.41):** Giải thích cách vẽ đồ thị V = V₀(1 + αt). Hàm có dạng y = ax + b: khi t = 0 thì V = V₀; khi V = 0 thì t = −1/α = **−273 °C**. Vẽ đường thẳng qua hai điểm; đoạn từ −273 °C đến 0 °C vẽ nét đứt (thể tích không thể âm).", en: "**Activity 1 (p.41):** Explain how to draw V = V₀(1 + αt). It has the form y = ax + b: at t = 0, V = V₀; when V = 0, t = −1/α = **−273 °C**. Draw a line through the two points; from −273 °C to 0 °C use a dashed line (the volume cannot be negative)." },
          { vi: "Đường V – t **không đi qua gốc toạ độ** → V **không** tỉ lệ thuận với nhiệt độ Celsius.", en: "The V – t line **does not pass through the origin** → V is **not** proportional to the Celsius temperature." }
        ] },
        { hoi: {
          cau: { vi: "Một khối khí có thể tích 273 cm³ ở 0 °C. Đun nóng đẳng áp tới 10 °C, thể tích khí là", en: "A gas has a volume of 273 cm³ at 0 °C. It is heated at constant pressure to 10 °C. Its volume is" },
          chon: [{ vi: "283 cm³.", en: "283 cm³." }, { vi: "2 730 cm³.", en: "2 730 cm³." }, { vi: "276 cm³.", en: "276 cm³." }, { vi: "263 cm³.", en: "263 cm³." }],
          dung: 0,
          giai: { vi: "V = 273(1 + 10/273) = 273 + 10 = 283 cm³.", en: "V = 273(1 + 10/273) = 273 + 10 = 283 cm³." }
        } }
      ],
      giang: [
        ["Charles found the same number for every gas: one over two hundred and seventy-three.", "Charles tìm thấy cùng một con số cho mọi chất khí: 1/273."],
        ["The graph of V against Celsius temperature is a straight line, but it does not pass through zero.", "Đồ thị V theo nhiệt độ Celsius là đường thẳng nhưng không đi qua gốc."],
        ["If we extend it, it meets the temperature axis at minus 273 degrees Celsius.", "Kéo dài, nó cắt trục nhiệt độ tại −273 °C."]
      ],
      hoiGV: [
        ["Every gas gains 1/273 of its 0 °C volume for each degree. What is 50/273 of 1 000 cm³?", "Mỗi độ, khí tăng 1/273 thể tích ở 0 °C. 50/273 của 1 000 cm³ là bao nhiêu?", "About 183 cm³ – the number in the warm-up table (khoảng 183 cm³)."],
        ["Why is part of the line dashed?", "Vì sao một phần đường thẳng vẽ nét đứt?", "We cannot measure there: real gases liquefy before −273 °C (không đo được, khí hoá lỏng trước)."]
      ],
      lenh: [["Find the two points and draw the line in your notebook.", "Tìm hai điểm và vẽ đường thẳng vào vở."]],
      tu: [["unit volume", "/ˈjuːnɪt ˈvɒljuːm/", "một đơn vị thể tích"], ["straight line", "/streɪt laɪn/", "đường thẳng"], ["extend", "/ɪkˈstend/", "kéo dài"], ["dashed line", "/dæʃt laɪn/", "nét đứt"]],
      meo: "Theo PowerPoint KGV (thảo luận nhóm đôi: chứng minh công thức 10.1 diễn tả nhận xét của Charles; Hoạt động tr.41 a) và PPTVL 12 (nghiên cứu của Charles, lời giải cách vẽ đồ thị V = V₀(1 + αt)). Câu hỏi nhanh dựng từ KGV trò chơi “Về đích” Câu 2 (bình cầu 273 cm³). Bài giảng không ghi số thứ tự (10.1), (10.2) cho từng công thức để tránh lệch với SGK."
    },

    /* ===== 8. Đổi sang nhiệt độ Kelvin ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · I. Định luật Charles", en: "Period 1 · I. Charles's law" },
      tieu: { vi: "Đổi sang nhiệt độ Kelvin: V tỉ lệ thuận với T", en: "Change to kelvin: V is proportional to T" },
      khoi: [
        { p: { vi: "**Hoạt động 2 (SGK tr.41):** Chứng tỏ nếu đổi t sang nhiệt độ Kelvin T thì V tỉ lệ thuận với T.", en: "**Activity 2 (p.41):** Show that if we change t to the Kelvin temperature T, then V is proportional to T." } },
        { ds: [
          { vi: "V = V₀(1 + t/273) = V₀·(273 + t)/273.", en: "V = V₀(1 + t/273) = V₀·(273 + t)/273." },
          { vi: "Với T = t + 273 (K): V = (V₀/273)·T.", en: "With T = t + 273 (K): V = (V₀/273)·T." },
          { vi: "V₀/273 là hằng số → **V/T = hằng số**, tức V ~ T.", en: "V₀/273 is a constant → **V/T = constant**, so V ~ T." },
          { vi: "Đồ thị V – T là đường thẳng mà **đường kéo dài đi qua gốc toạ độ** (0 K).", en: "The V – T graph is a straight line whose **extension passes through the origin** (0 K)." }
        ], so: true },
        { hoi: {
          cau: { vi: "Một lượng khí lí tưởng biến đổi theo một đoạn thẳng có đường kéo dài qua gốc toạ độ trong hệ (V, T). Trong quá trình đó nhiệt độ tuyệt đối T", en: "An ideal gas changes along a line segment on (V, T) axes whose extension passes through the origin. In this process the absolute temperature T" },
          chon: [{ vi: "luôn luôn tăng.", en: "always rises." }, { vi: "tỉ lệ với thể tích khí.", en: "is proportional to the volume." }, { vi: "tỉ lệ với bình phương thể tích.", en: "is proportional to the volume squared." }, { vi: "là hằng số.", en: "is constant." }],
          dung: 1,
          giai: { vi: "Đường thẳng qua gốc: V/T = hằng số → T tỉ lệ với V (quá trình đẳng áp).", en: "A line through the origin: V/T = constant → T is proportional to V (isobaric process)." }
        } }
      ],
      giang: [
        ["Change Celsius to kelvin: T equals t plus 273.", "Đổi độ C sang kelvin: T bằng t cộng 273."],
        ["Then V equals a constant times T. The line now passes through the origin.", "Khi đó V bằng hằng số nhân T. Đường thẳng giờ đi qua gốc toạ độ."]
      ],
      hoiGV: [["What is the difference between the V – t graph and the V – T graph?", "Đồ thị V – t và V – T khác nhau thế nào?", "V – T passes through the origin; V – t meets the axis at −273 °C (V – T qua gốc; V – t cắt trục ở −273 °C)."]],
      lenh: [["Show the steps on the board.", "Trình bày các bước lên bảng."]],
      tu: [["kelvin", "/ˈkelvɪn/", "kelvin (K)"], ["directly proportional", "/dəˈrektli prəˈpɔːʃənl/", "tỉ lệ thuận"]],
      meo: "Theo PowerPoint KGV (Hoạt động SGK tr.41 b – V ~ T) và PPTVL 12 (lời giải từ hệ thức (10.2): V tỉ lệ thuận với T; trắc nghiệm Câu 8 – đáp án B). Dùng T = t + 273 như hai bộ PowerPoint."
    },

    /* ===== 9. I.3 Định luật Charles ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Định luật Charles", en: "Period 1 · I. Charles's law" },
      tieu: { vi: "3. Định luật Charles", en: "3. Charles's law" },
      khoi: [
        { ghiNho: [
          { vi: "**Định luật Charles:** Khi áp suất của một khối lượng khí xác định được giữ không đổi thì thể tích của khí tỉ lệ thuận với nhiệt độ tuyệt đối của nó.", en: "**Charles's law:** When the pressure of a fixed mass of gas is kept constant, its volume is directly proportional to its absolute temperature." },
          { vi: "**V/T = hằng số**  hay  **V₁/T₁ = V₂/T₂**  (T tính bằng K)", en: "**V/T = constant**  or  **V₁/T₁ = V₂/T₂**  (T in K)" }
        ] },
        { p: { vi: "**Giải thích bằng mô hình động học phân tử:** T tăng → phân tử chuyển động nhanh hơn, va chạm lên thành mạnh hơn; muốn áp suất không đổi thì mật độ phân tử phải giảm → thể tích khí tăng.", en: "**Kinetic model explanation:** T rises → molecules move faster and hit the walls harder; to keep the pressure the same, there must be fewer molecules per m³ → the volume grows." } },
        { hoi: {
          cau: { vi: "Hệ thức đúng của định luật Charles là", en: "The correct formula of Charles's law is" },
          chon: [{ vi: "V₁T₁ = V₂T₂.", en: "V₁T₁ = V₂T₂." }, { vi: "V/T = hằng số.", en: "V/T = constant." }, { vi: "VT = hằng số.", en: "VT = constant." }, { vi: "V/t = hằng số (t tính bằng °C).", en: "V/t = constant (t in °C)." }],
          dung: 1,
          giai: { vi: "V/T = hằng số với T là nhiệt độ tuyệt đối.", en: "V/T = constant, where T is the absolute temperature." }
        } }
      ],
      giang: [
        ["Charles's law: at constant pressure, V is proportional to T.", "Định luật Charles: ở áp suất không đổi, V tỉ lệ thuận với T."],
        ["V one over T one equals V two over T two. Always use kelvin!", "V₁/T₁ bằng V₂/T₂. Luôn dùng kelvin!"]
      ],
      hoiGV: [
        ["A student uses °C in V₁/T₁ = V₂/T₂. What goes wrong?", "Một bạn dùng °C trong V₁/T₁ = V₂/T₂. Sai ở đâu?", "Celsius is not absolute; the ratio is wrong (°C không phải nhiệt độ tuyệt đối, tỉ số sai)."],
        ["What must stay constant in Charles's law?", "Trong định luật Charles, đại lượng nào không đổi?", "The mass of gas and the pressure (khối lượng khí và áp suất)."]
      ],
      lenh: [["Read the law aloud together.", "Cả lớp đọc to định luật."]],
      tu: [["absolute temperature", "/ˈæbsəluːt ˈtemprətʃə(r)/", "nhiệt độ tuyệt đối"], ["ratio", "/ˈreɪʃiəʊ/", "tỉ số"]],
      meo: "Theo PowerPoint KGV (“Định luật”, biểu thức V₁/T₁ = V₂/T₂; trò chơi “Về đích” Câu 4 – đáp án B) và PPTVL 12 (phát biểu định luật). Giải thích phân tử theo trang bài học. Hết tiết 1."
    },

    /* ===== 10. Đường đẳng áp, độ không tuyệt đối ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · I. Định luật Charles", en: "Period 2 · I. Charles's law" },
      tieu: { vi: "Đường đẳng áp. Độ không tuyệt đối", en: "Isobars. Absolute zero" },
      khoi: [
        { cot: [
          [
            { hinh: "../bai/hinh/vl12-b10-dang-ap.svg", w: 560, h: 330,
              alt: "Hai đường thẳng trong hệ V – T kéo dài (nét đứt) đi qua gốc 0 K; đường dốc hơn ứng với p₁, đường thoải hơn ứng với p₂, p₂ > p₁",
              chu: { vi: "Hai đường đẳng áp của cùng một lượng khí, p₂ > p₁.", en: "Two isobars of the same gas, p₂ > p₁." } }
          ],
          [
            { ds: [
              { vi: "Đường biểu diễn V theo T khi p không đổi gọi là **đường đẳng áp**: đường thẳng mà đường kéo dài đi qua gốc toạ độ.", en: "The graph of V against T at constant p is an **isobar**: a straight line whose extension passes through the origin." },
              { vi: "**Câu hỏi tr.42:** kẻ một đường đẳng nhiệt (vuông góc với trục T), cắt hai đường đẳng áp tại V₁ > V₂. Cùng T, theo định luật Boyle V lớn thì p nhỏ → **p₁ < p₂**. Đường ở trên ứng với áp suất nhỏ hơn.", en: "**Question p.42:** draw an isotherm (perpendicular to the T axis); it cuts the two isobars at V₁ > V₂. At the same T, Boyle's law says a larger V means a smaller p → **p₁ < p₂**. The higher line has the lower pressure." },
              { vi: "**Độ không tuyệt đối (0 K ≈ −273 °C):** nhiệt độ mà thể tích khí lí tưởng (theo định luật) bằng 0; Kelvin lấy làm gốc thang nhiệt độ tuyệt đối. Thực tế, mọi chất khí hoá lỏng trước khi tới nhiệt độ này.", en: "**Absolute zero (0 K ≈ −273 °C):** the temperature at which the volume of an ideal gas (by the law) would be zero; Kelvin used it as the zero of the absolute scale. In reality every gas liquefies before reaching it." }
            ] }
          ]
        ] },
        { hoi: {
          cau: { vi: "Trên đồ thị V – T của cùng một lượng khí, đường đẳng áp nào ứng với áp suất lớn nhất?", en: "On a V – T graph of the same gas, which isobar has the highest pressure?" },
          chon: [{ vi: "Đường dốc nhất.", en: "The steepest line." }, { vi: "Đường thoải nhất (độ dốc nhỏ nhất).", en: "The least steep line." }, { vi: "Mọi đường như nhau.", en: "All lines are the same." }, { vi: "Đường không qua gốc.", en: "The line not through the origin." }],
          dung: 1,
          giai: { vi: "Độ dốc V/T càng nhỏ thì ở cùng T, V càng nhỏ → p càng lớn.", en: "A smaller slope V/T means a smaller V at the same T → a higher p." }
        } }
      ],
      giang: [
        ["An isobar is a straight line through the origin on a V–T graph.", "Đường đẳng áp là đường thẳng qua gốc trên đồ thị V–T."],
        ["At the same temperature, the lower line has a smaller volume, so a higher pressure.", "Ở cùng nhiệt độ, đường thấp hơn có thể tích nhỏ hơn nên áp suất lớn hơn."],
        ["Absolute zero is minus 273 degrees Celsius. Nothing can be colder.", "Độ không tuyệt đối là −273 °C. Không gì lạnh hơn được."]
      ],
      hoiGV: [
        ["Why can't a real gas reach zero volume?", "Vì sao khí thực không thể có thể tích bằng 0?", "It turns into a liquid first, and molecules have a size (nó hoá lỏng trước, phân tử có kích thước)."],
        ["Which line has the lower pressure: p₁ or p₂?", "Đường nào áp suất nhỏ hơn: p₁ hay p₂?", "p₁, the steeper one (p₁, đường dốc hơn)."]
      ],
      lenh: [["Draw a vertical line on the graph and compare V₁ and V₂.", "Kẻ một đường thẳng đứng trên đồ thị, so sánh V₁ và V₂."]],
      tu: [["isobar", "/ˈaɪsəʊbɑː(r)/", "đường đẳng áp"], ["absolute zero", "/ˈæbsəluːt ˈzɪərəʊ/", "độ không tuyệt đối"], ["slope", "/sləʊp/", "độ dốc"], ["liquefy", "/ˈlɪkwɪfaɪ/", "hoá lỏng"]],
      meo: "Theo PowerPoint KGV (tìm hiểu ý nghĩa độ không tuyệt đối; câu hỏi SGK tr.42 câu 1 có trả lời p₁ < p₂) và PPTVL 12 (đường đẳng áp, các áp suất khác nhau; trắc nghiệm Câu 2 về bốn đường đẳng áp – dựng lại dạng lời vì mất hình). Hình dùng lại từ trang bài học."
    },

    /* ===== 11. II. Thí nghiệm – dụng cụ, tiến hành ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · II. Thí nghiệm minh hoạ định luật Charles", en: "Period 2 · II. Demonstration experiment" },
      tieu: { vi: "II. Thí nghiệm minh hoạ: dụng cụ và các bước", en: "II. Demonstration experiment: apparatus and steps" },
      khoi: [
        { cot: [
          [
            { hinh: "vl12-bai10/thi-nghiem-charles.svg", w: 800, h: 400,
              alt: "Xi lanh có pit-tông, đầu bịt nút cao su, kẹp trên giá đỡ và nhúng trong cốc nước; đầu dò nhiệt kế điện tử nhúng cạnh xi lanh",
              chu: { vi: "Bộ thí nghiệm minh hoạ định luật Charles (theo Hình 10.3 SGK).", en: "Set-up to demonstrate Charles's law (after textbook Figure 10.3)." } }
          ],
          [
            { ds: [
              { vi: "**Dụng cụ:** xi lanh thuỷ tinh 50 mL, ĐCNN 1 mL; nhiệt kế điện tử; 3 cốc thuỷ tinh; nút cao su; giá đỡ; nước đá, nước ấm, nước nóng; dầu bôi trơn.", en: "**Apparatus:** a 50 mL glass syringe (division 1 mL); a digital thermometer; 3 glass beakers; a rubber stopper; a stand; ice water, warm water, hot water; lubricating oil." },
              { vi: "**Bước 1:** tra một chút dầu bôi trơn cho pit-tông di chuyển dễ; chỉnh pit-tông ở mức 30 mL, bịt đầu xi lanh bằng nút cao su.", en: "**Step 1:** put a little oil on the piston so it moves easily; set it at 30 mL and close the end with the rubber stopper." },
              { vi: "**Bước 2:** ghi nhiệt độ phòng và thể tích không khí trong xi lanh.", en: "**Step 2:** record the room temperature and the air volume in the syringe." },
              { vi: "**Bước 3:** đổ nước đá vào cốc (3).", en: "**Step 3:** pour ice water into beaker (3)." },
              { vi: "**Bước 4:** nhúng xi lanh và nhiệt kế vào cốc; sau khoảng 3 phút ghi V và t.", en: "**Step 4:** put the syringe and the thermometer in the beaker; after about 3 minutes record V and t." },
              { vi: "**Bước 5:** lần lượt dùng nước ấm (cốc 4) và nước nóng (cốc 5), làm như bước 4.", en: "**Step 5:** use warm water (beaker 4) and then hot water (beaker 5), and repeat step 4." },
              { vi: "**An toàn:** cẩn thận với nước nóng và dụng cụ thuỷ tinh.", en: "**Safety:** take care with hot water and glassware." }
            ] }
          ]
        ] }
      ],
      giang: [
        ["Oil the piston so it can move freely.", "Tra dầu cho pit-tông di chuyển tự do."],
        ["Wait three minutes in each beaker. The air needs time to reach the water temperature.", "Đợi ba phút ở mỗi cốc. Không khí cần thời gian để đạt nhiệt độ của nước."],
        ["Be careful with the hot water.", "Cẩn thận với nước nóng."]
      ],
      hoiGV: [
        ["Why do we oil the piston?", "Vì sao phải tra dầu cho pit-tông?", "To reduce friction so the piston moves freely and p stays equal to the air pressure (giảm ma sát để p luôn bằng áp suất khí quyển)."],
        ["Why do we wait three minutes?", "Vì sao đợi ba phút?", "So the air reaches thermal equilibrium with the water (để khí cân bằng nhiệt với nước)."]
      ],
      lenh: [["One student holds the timer, one reads the syringe, one records.", "Một bạn bấm giờ, một bạn đọc xi lanh, một bạn ghi."]],
      tu: [["rubber stopper", "/ˈrʌbə ˈstɒpə(r)/", "nút cao su"], ["digital thermometer", "/ˈdɪdʒɪtl θəˈmɒmɪtə(r)/", "nhiệt kế điện tử"], ["beaker", "/ˈbiːkə(r)/", "cốc thí nghiệm"], ["lubricating oil", "/ˈluːbrɪkeɪtɪŋ ɔɪl/", "dầu bôi trơn"]],
      meo: "Theo PowerPoint KGV (5 bước tiến hành) và PPTVL 12 (danh mục dụng cụ có ĐCNN). Hình vẽ lại theo Hình 10.3. Không có bộ thí nghiệm: dùng số liệu ở slide sau hoặc mô phỏng “Gas Properties” (PhET) chế độ giữ áp suất không đổi."
    },

    /* ===== 12. Kết quả thí nghiệm ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · II. Thí nghiệm minh hoạ định luật Charles", en: "Period 2 · II. Demonstration experiment" },
      tieu: { vi: "Kết quả thí nghiệm và thảo luận", en: "Results and discussion" },
      khoi: [
        { cot: [
          [
            { bang: {
              dau: [{ vi: "Lần", en: "Trial" }, { vi: "t (°C)", en: "t (°C)" }, { vi: "T (K)", en: "T (K)" }, { vi: "V (mL)", en: "V (mL)" }, { vi: "V/T (mL/K)", en: "V/T (mL/K)" }],
              hang: [
                [{ vi: "1", en: "1" }, { vi: "24,5", en: "24.5" }, { vi: "297,5", en: "297.5" }, { vi: "30", en: "30" }, { vi: "0,101", en: "0.101" }],
                [{ vi: "2", en: "2" }, { vi: "0,5", en: "0.5" }, { vi: "273,5", en: "273.5" }, { vi: "27", en: "27" }, { vi: "0,099", en: "0.099" }],
                [{ vi: "3", en: "3" }, { vi: "41,5", en: "41.5" }, { vi: "314,5", en: "314.5" }, { vi: "33", en: "33" }, { vi: "0,105", en: "0.105" }],
                [{ vi: "4", en: "4" }, { vi: "59,3", en: "59.3" }, { vi: "332,3", en: "332.3" }, { vi: "35", en: "35" }, { vi: "0,105", en: "0.105" }]
              ]
            } }
          ],
          [
            { ds: [
              { vi: "**Thảo luận 1:** tỉ số V/T ở các lần đo gần bằng nhau (≈ 0,10 mL/K); đồ thị V – T gần là đường thẳng hướng về gốc → phù hợp định luật Charles.", en: "**Discussion 1:** the ratio V/T is almost the same in every trial (≈ 0.10 mL/K); the V – T graph is nearly a straight line pointing to the origin → it agrees with Charles's law." },
              { vi: "**Thảo luận 2:** coi là quá trình đẳng áp vì pit-tông chuyển động tự do: khi cân bằng, áp suất khí trong xi lanh luôn bằng áp suất khí quyển.", en: "**Discussion 2:** we can treat it as isobaric because the piston moves freely: at equilibrium, the gas pressure always equals atmospheric pressure." },
              { vi: "**Sai số:** đọc V với ĐCNN 1 mL (sai số ≈ 3%), ma sát pit-tông, khí chưa kịp cân bằng nhiệt.", en: "**Errors:** reading V to 1 mL (≈ 3% error), piston friction, the air not yet at the water temperature." }
            ] }
          ]
        ] }
      ],
      giang: [
        ["Change each Celsius temperature to kelvin. Then divide V by T.", "Đổi từng nhiệt độ sang kelvin. Rồi chia V cho T."],
        ["The ratio is about zero point one each time.", "Tỉ số mỗi lần khoảng 0,1."],
        ["The piston moves freely, so the pressure stays the same as the air outside.", "Pit-tông chuyển động tự do nên áp suất bằng không khí bên ngoài."]
      ],
      hoiGV: [
        ["Which trial has the biggest difference? Why might that be?", "Lần nào lệch nhiều nhất? Có thể do đâu?", "Trials 3 and 4 (≈ 0.105): friction or reading errors (ma sát, sai số đọc)."],
        ["What is 1 mL as a percentage of 30 mL?", "1 mL bằng bao nhiêu phần trăm của 30 mL?", "About 3% (khoảng 3%)."]
      ],
      lenh: [["Plot V against T on graph paper.", "Vẽ đồ thị V theo T trên giấy kẻ ô li."]],
      tu: [["atmospheric pressure", "/ˌætməsˈferɪk ˈpreʃə(r)/", "áp suất khí quyển"], ["friction", "/ˈfrɪkʃn/", "ma sát"], ["thermal equilibrium", "/ˈθɜːml ˌiːkwɪˈlɪbriəm/", "cân bằng nhiệt"]],
      meo: "Bảng số liệu theo PowerPoint PPTVL 12; tỉ số V/T tính lại (tệp gốc ghi lần 4 là 0,015 – lỗi chữ, đúng là 0,105; lần 1: 30/297,5 = 0,1008). Hai câu thảo luận theo đáp án của KGV và PPTVL 12."
    },

    /* ===== 13. Phiếu học tập nhóm ===== */
    {
      phut: 12,
      hd: { vi: "Tiết 2 · Thực hành theo nhóm", en: "Period 2 · Group practical" },
      tieu: { vi: "Phiếu học tập: số liệu của nhóm em", en: "Worksheet: your group's data" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lần", en: "Trial" }, { vi: "Cốc", en: "Beaker" }, { vi: "t (°C)", en: "t (°C)" }, { vi: "T = t + 273 (K)", en: "T = t + 273 (K)" }, { vi: "V (mL)", en: "V (mL)" }, { vi: "V/T", en: "V/T" }],
          hang: [
            [{ vi: "1", en: "1" }, { vi: "Không khí phòng", en: "Room air" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "30", en: "30" }, { vi: "…", en: "…" }],
            [{ vi: "2", en: "2" }, { vi: "Nước đá (3)", en: "Ice water (3)" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }],
            [{ vi: "3", en: "3" }, { vi: "Nước ấm (4)", en: "Warm water (4)" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }],
            [{ vi: "4", en: "4" }, { vi: "Nước nóng (5)", en: "Hot water (5)" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }]
          ]
        } },
        { ds: [
          { vi: "Tính T và V/T; nhận xét V/T có gần không đổi không.", en: "Calculate T and V/T; is V/T nearly constant?" },
          { vi: "Vẽ đồ thị V – T (nhập vào bảng tính chung); kéo dài đường thẳng về phía gốc toạ độ.", en: "Plot V – T (type the data in the shared spreadsheet); extend the line towards the origin." },
          { vi: "Ghi trung thực số liệu đo được, kể cả khi không như mong đợi.", en: "Record your real readings honestly, even if they are not what you expected." }
        ], so: true }
      ],
      giang: [["Now each group does the experiment and fills in the worksheet.", "Bây giờ mỗi nhóm làm thí nghiệm và điền phiếu học tập."], ["Remember to add 273 to every Celsius temperature.", "Nhớ cộng 273 vào mỗi nhiệt độ Celsius."]],
      hoiGV: [["In which beaker is the volume smallest? Why?", "Ở cốc nào thể tích nhỏ nhất? Vì sao?", "Ice water: lowest T, so smallest V (nước đá: T thấp nhất nên V nhỏ nhất)."]],
      lenh: [["Type your data into the shared spreadsheet.", "Nhập số liệu vào bảng tính chung."], ["Clean up the water and glassware after the experiment.", "Dọn nước và dụng cụ thuỷ tinh sau thí nghiệm."]],
      tu: [["worksheet", "/ˈwɜːkʃiːt/", "phiếu học tập"], ["ice water", "/aɪs ˈwɔːtə(r)/", "nước đá"]],
      meo: "Theo PowerPoint KGV, bước 2 “ghi vào vở tương tự như Bảng 10.1”. Nhóm không có dụng cụ: dùng mô phỏng. Bảng này dùng tiếp cho hoạt động năng lực số (slide 16) – trung thực khi ghi số liệu (phẩm chất theo Phụ lục I)."
    },

    /* ===== 14. III. Bài tập ví dụ ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · III. Bài tập", en: "Period 2 · III. Problems" },
      tieu: { vi: "Bài tập ví dụ (SGK tr.43)", en: "Worked example (p.43)" },
      khoi: [
        { p: { vi: "Khi tăng nhiệt độ của một lượng khí xác định từ 32 °C lên 117 °C và giữ áp suất không đổi thì thể tích khí tăng thêm 1,7 lít. Tìm thể tích của lượng khí trước và sau khi tăng nhiệt độ.", en: "A fixed mass of gas is heated from 32 °C to 117 °C at constant pressure, and its volume increases by 1.7 litres. Find its volume before and after heating." } },
        { ds: [
          { vi: "**Quá trình:** áp suất không đổi → đẳng áp.", en: "**Process:** constant pressure → isobaric." },
          { vi: "**Trạng thái 1:** T₁ = 32 + 273 = 305 K; V₁ = ?  **Trạng thái 2:** T₂ = 117 + 273 = 390 K; V₂ = V₁ + 1,7 L.", en: "**State 1:** T₁ = 32 + 273 = 305 K; V₁ = ?  **State 2:** T₂ = 117 + 273 = 390 K; V₂ = V₁ + 1.7 L." },
          { vi: "**Định luật Charles:** V₁/305 = (V₁ + 1,7)/390 → 390V₁ = 305V₁ + 518,5 → 85V₁ = 518,5 → **V₁ = 6,1 L**; **V₂ = 7,8 L**.", en: "**Charles's law:** V₁/305 = (V₁ + 1.7)/390 → 390V₁ = 305V₁ + 518.5 → 85V₁ = 518.5 → **V₁ = 6.1 L**; **V₂ = 7.8 L**." }
        ], so: true },
        { hoi: {
          cau: { vi: "Khối khí dãn nở đẳng áp từ 20 °C đến 98 °C, thể tích tăng thêm 1,2 lít. Thể tích khối khí sau khi dãn nở là", en: "A gas expands at constant pressure from 20 °C to 98 °C and its volume grows by 1.2 litres. Its volume after expanding is" },
          chon: [{ vi: "1,5 lít.", en: "1.5 litres." }, { vi: "4,2 lít.", en: "4.2 litres." }, { vi: "5,7 lít.", en: "5.7 litres." }, { vi: "2,1 lít.", en: "2.1 litres." }],
          dung: 2,
          giai: { vi: "V₁/293 = (V₁ + 1,2)/371 → 78V₁ = 351,6 → V₁ ≈ 4,51 L → V₂ ≈ 5,7 L.", en: "V₁/293 = (V₁ + 1.2)/371 → 78V₁ = 351.6 → V₁ ≈ 4.51 L → V₂ ≈ 5.7 L." }
        } }
      ],
      giang: [
        ["First change both temperatures to kelvin.", "Trước hết đổi cả hai nhiệt độ sang kelvin."],
        ["Write V two as V one plus 1.7, then solve for V one.", "Viết V₂ bằng V₁ cộng 1,7, rồi giải tìm V₁."]
      ],
      hoiGV: [["Check: is 6.1 divided by 305 equal to 7.8 divided by 390?", "Kiểm tra: 6,1/305 có bằng 7,8/390 không?", "Yes, both are 0.02 L/K (đều bằng 0,02 L/K)."]],
      lenh: [["Solve the quick question on your own.", "Tự giải câu hỏi nhanh."]],
      tu: [["solve for", "/sɒlv fɔː(r)/", "giải tìm"], ["check", "/tʃek/", "kiểm tra"]],
      meo: "Theo PowerPoint KGV và PPTVL 12, “Bài tập ví dụ (SGK tr.43)” và lời giải (6,1 L; 7,8 L). Câu hỏi nhanh theo KGV trò chơi “Về đích” Câu 3 (đáp án C). Đã tính lại: 518,5/85 = 6,1; 351,6/78 = 4,508; 5,708 ≈ 5,7 L. Hết tiết 2."
    },

    /* ===== 15. IV. Các định luật gần đúng ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 3 · IV. Các định luật Boyle và Charles là gần đúng", en: "Period 3 · IV. Approximate laws" },
      tieu: { vi: "IV. Các định luật Boyle và Charles là các định luật gần đúng", en: "IV. Boyle's and Charles's laws are approximate laws" },
      khoi: [
        { ds: [
          { vi: "Hai định luật được rút ra từ thí nghiệm ở áp suất **không quá 10⁶ Pa** và nhiệt độ **không dưới 200 K**.", en: "Both laws come from experiments at pressures **up to 10⁶ Pa** and temperatures **not below 200 K**." },
          { vi: "Ở áp suất rất cao, nhiệt độ rất thấp, kết quả thí nghiệm không còn phù hợp với các định luật.", en: "At very high pressure and very low temperature, experiments no longer agree with these laws." },
          { vi: "**Khí lí tưởng** được định nghĩa là khí tuân theo đúng các định luật Boyle và Charles. Ở điều kiện thường, khí thực khác khí lí tưởng không nhiều nên vẫn áp dụng được khi không cần độ chính xác cao.", en: "An **ideal gas** is defined as a gas that obeys Boyle's and Charles's laws exactly. At ordinary conditions real gases are close to ideal, so we can still use the laws when high accuracy is not needed." }
        ] }
      ],
      giang: [
        ["These laws are not perfect. They work well at ordinary pressures and temperatures.", "Các định luật này không hoàn hảo. Chúng đúng tốt ở áp suất và nhiệt độ thường."],
        ["An ideal gas obeys them exactly. A real gas obeys them approximately.", "Khí lí tưởng tuân theo đúng. Khí thực tuân theo gần đúng."]
      ],
      hoiGV: [["Can we use Charles's law to predict the volume of air at −250 °C?", "Có dùng định luật Charles dự đoán thể tích không khí ở −250 °C được không?", "No, below 200 K the law fails; air liquefies (không, dưới 200 K định luật không còn đúng; không khí hoá lỏng)."]],
      tu: [["real gas", "/rɪəl ɡæs/", "khí thực"], ["obey", "/əˈbeɪ/", "tuân theo"], ["accuracy", "/ˈækjərəsi/", "độ chính xác"]],
      meo: "Theo PowerPoint KGV và PPTVL 12, mục IV (áp suất không quá 10⁶ Pa, nhiệt độ không dưới 200 K; định nghĩa khí lí tưởng). Dẫn trực tiếp sang hoạt động AI dự báo ở nhiệt độ cực hạn."
    },

    /* ===== 16. Năng lực số ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 3 · Năng lực số", en: "Period 3 · Digital skills" },
      tieu: { vi: "Hoạt động số: dữ liệu có cấu trúc, cảm biến, báo cáo", en: "Digital task: structured data, sensors, report" },
      khoi: [
        { ds: [
          { vi: "**1.3.NC1b – Tổ chức dữ liệu:** bảng tính chung có các cột Nhóm | t (°C) | T (K) = t + 273 | V (mL) | V/T; dùng công thức cho cột T và V/T; lọc, sắp xếp theo T để so sánh các nhóm.", en: "**1.3.NC1b – Organise data:** a shared spreadsheet with columns Group | t (°C) | T (K) = t + 273 | V (mL) | V/T; use formulas for T and V/T; filter and sort by T to compare groups." },
          { vi: "**5.2.NC1b – Giải pháp công nghệ:** cảm biến nhiệt độ (và cảm biến áp suất/vị trí pit-tông) nối máy tính ghi số liệu liên tục mỗi giây → nhiều điểm hơn, không phải đọc vạch bằng mắt, giảm sai số.", en: "**5.2.NC1b – Technology solution:** a temperature sensor (and a pressure or piston-position sensor) connected to a computer logs data every second → more points, no reading by eye, smaller errors." },
          { vi: "**3.1.NC1a – Báo cáo số:** tạo báo cáo (Google Docs/Slides) gồm mục đích, dụng cụ, bảng số liệu, đồ thị đẳng áp V – T chèn từ bảng tính, kết luận, nguyên nhân sai số.", en: "**3.1.NC1a – Digital report:** make a report (Google Docs or Slides) with aim, apparatus, data table, the V – T isobar graph inserted from the spreadsheet, conclusion, and causes of error." }
        ] },
        { p: { vi: "Không có máy tính: kẻ bảng và vẽ đồ thị trên giấy kẻ ô li; báo cáo trên giấy A3, chụp ảnh nộp sau.", en: "No computers? Draw the table and graph on graph paper; write the report on A3 paper and send a photo later." } }
      ],
      giang: [
        ["Put all groups' data in one table with clear columns.", "Đưa số liệu của tất cả các nhóm vào một bảng có các cột rõ ràng."],
        ["A sensor can record the temperature every second. That is more accurate than our eyes.", "Cảm biến ghi nhiệt độ mỗi giây. Chính xác hơn mắt ta."]
      ],
      hoiGV: [["What are two advantages of a data logger with sensors?", "Bộ ghi dữ liệu có cảm biến có hai ưu điểm gì?", "More data points and fewer reading errors (nhiều điểm đo hơn, ít sai số đọc)."]],
      lenh: [["Use a formula for the T column: =B2+273.", "Dùng công thức cho cột T: =B2+273."]],
      tu: [["data logger", "/ˈdeɪtə ˈlɒɡə(r)/", "bộ ghi dữ liệu"], ["column", "/ˈkɒləm/", "cột"], ["formula", "/ˈfɔːmjələ/", "công thức"]],
      meo: "Hoạt động cho năng lực số 1.3.NC1b, 5.2.NC1b, 3.1.NC1a (Phụ lục I/III)."
    },

    /* ===== 17. AI: dự báo ở nhiệt độ cực hạn ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 3 · AI – NLc, NLa", en: "Period 3 · AI – NLc, NLa" },
      tieu: { vi: "Hoạt động AI: mô hình dự báo có đáng tin ở nhiệt độ cực hạn?", en: "AI task: can a predictive model be trusted at extreme temperatures?" },
      khoi: [
        { hinh: "vl12-bai10/do-thi-vt.svg", w: 800, h: 400,
          alt: "Đồ thị V theo t (°C): bốn điểm số liệu từ 0 đến 60 °C; đường định luật Charles kéo dài tới 0 tại −273 °C; đường chỉ khớp số liệu kéo dài tới 0 tại khoảng −193 °C",
          chu: { vi: "Hai mô hình dự báo từ cùng bốn điểm đo: mô hình chỉ khớp số liệu và mô hình theo định luật Charles.", en: "Two predictive models from the same four points: a data-only fit and the Charles's-law model." } },
        { ds: [
          { vi: "**NLc – Dự báo:** mô hình “học” chỉ từ số liệu: V = 0,139·t + 26,9 (R² ≈ 0,99) → dự báo V = 0 ở ≈ **−193 °C**. Mô hình theo định luật V = 0,103·T → V = 0 ở **−273 °C**. Ở 300 °C: 68,7 mL so với 58,9 mL.", en: "**NLc – Predict:** a model that “learns” only from the data: V = 0.139·t + 26.9 (R² ≈ 0.99) → predicts V = 0 at ≈ **−193 °C**. The law-based model V = 0.103·T → V = 0 at **−273 °C**. At 300 °C: 68.7 mL versus 58.9 mL." },
          { vi: "**Đánh giá:** khớp tốt trong vùng đo (R² cao) **chưa chắc** dự báo đúng ngoài vùng đo; cần kết hợp định luật vật lí và nhớ giới hạn áp dụng (T ≥ 200 K, khí hoá lỏng).", en: "**Judge:** a good fit inside the measured range (high R²) does **not** guarantee good predictions outside it; combine the model with physics and remember the limits (T ≥ 200 K, gases liquefy)." },
          { vi: "**NLa – AI điều khiển nhiệt độ:** trong nhà máy, kho chứa khí, toà nhà, AI đọc cảm biến và tự bật làm mát, mở van… giúp an toàn hơn; nhưng nếu cảm biến hỏng hoặc mô hình dự báo sai ngoài vùng dữ liệu thì có thể nguy hiểm → cần con người giám sát, có báo động và chế độ dừng khẩn cấp.", en: "**NLa – AI temperature control:** in factories, gas stores and buildings, AI reads sensors and switches on cooling or opens valves automatically, which improves safety; but a broken sensor or a wrong prediction outside its data can be dangerous → people must supervise, with alarms and an emergency stop." }
        ] }
      ],
      giang: [
        ["Both models fit our four points well. But they disagree far away.", "Cả hai mô hình đều khớp tốt bốn điểm đo. Nhưng ở xa chúng khác nhau."],
        ["The data-only model says absolute zero is minus 193 degrees. That is wrong.", "Mô hình chỉ dựa vào số liệu nói độ không tuyệt đối là −193 °C. Điều đó sai."],
        ["Good AI uses data and physics together, and people still check the results.", "AI tốt dùng cả dữ liệu lẫn vật lí, và con người vẫn kiểm tra kết quả."]
      ],
      hoiGV: [
        ["Why does the data-only model give −193 °C?", "Vì sao mô hình chỉ dựa vào số liệu cho −193 °C?", "Small range (0–60 °C) and measurement errors; a small error in slope becomes big far away (vùng đo hẹp, sai số nhỏ ở độ dốc thành lớn khi kéo dài)."],
        ["Should an AI control system work without any human checks?", "Hệ thống AI điều khiển có nên hoạt động không cần con người kiểm tra?", "No; people must supervise and have an emergency stop (không; cần giám sát và nút dừng khẩn cấp)."]
      ],
      lenh: [["Add a linear trendline to your V – t chart and read where it crosses V = 0.", "Thêm đường xu hướng tuyến tính vào biểu đồ V – t và đọc chỗ cắt V = 0."]],
      tu: [["extrapolate", "/ɪkˈstræpəleɪt/", "ngoại suy, kéo dài"], ["supervise", "/ˈsuːpəvaɪz/", "giám sát"], ["emergency stop", "/ɪˈmɜːdʒənsi stɒp/", "dừng khẩn cấp"], ["valve", "/vælv/", "van"]],
      meo: "Đáp ứng NLc, NLa (khung 3439) và mục tiêu AI (dự báo ở nhiệt độ cực hạn). Đã tính bằng python với số liệu PPTVL 12: V = 0,13929·t + 26,869, R² = 0,994, giao trục −192,9 °C; mô hình qua gốc V = k·T, k = 0,10283 mL/K; dự báo ở 300 °C: 68,7 mL (khớp số liệu) và 58,9 mL (định luật); ở −100 °C: 12,9 mL và 17,8 mL. Có thể hỏi một chatbot AI “thể tích khí ở −300 °C” để học sinh phát hiện câu trả lời vô lí (dưới 0 K không tồn tại)."
    },

    /* ===== 18. Luyện tập: trắc nghiệm ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Định luật Charles cho biết hệ thức liên hệ giữa", en: "1. Charles's law gives the relation between" },
          chon: [
            { vi: "áp suất và nhiệt độ khi thể tích không đổi.", en: "pressure and temperature at constant volume." },
            { vi: "thể tích và nhiệt độ khi áp suất không đổi.", en: "volume and temperature at constant pressure." },
            { vi: "thể tích, áp suất và nhiệt độ của khí lí tưởng.", en: "volume, pressure and temperature of an ideal gas." },
            { vi: "thể tích và áp suất khi nhiệt độ không đổi.", en: "volume and pressure at constant temperature." }
          ],
          dung: 1,
          giai: { vi: "Charles: V và T, p không đổi.", en: "Charles: V and T, constant p." }
        } },
        { hoi: {
          cau: { vi: "2. Đối với một lượng khí xác định, quá trình nào sau đây là đẳng áp?", en: "2. For a fixed mass of gas, which process is isobaric?" },
          chon: [
            { vi: "Nhiệt độ tuyệt đối không đổi, thể tích tăng.", en: "Constant absolute temperature, volume rises." },
            { vi: "Nhiệt độ tuyệt đối tăng, thể tích tăng tỉ lệ thuận với nhiệt độ.", en: "Absolute temperature rises, volume rises in proportion." },
            { vi: "Nhiệt độ tuyệt đối giảm, thể tích tăng tỉ lệ nghịch với nhiệt độ.", en: "Absolute temperature falls, volume rises in inverse proportion." },
            { vi: "Nhiệt độ tuyệt đối không đổi, thể tích giảm.", en: "Constant absolute temperature, volume falls." }
          ],
          dung: 1,
          giai: { vi: "Đẳng áp: V/T = hằng số.", en: "Isobaric: V/T = constant." }
        } },
        { hoi: {
          cau: { vi: "3. Khi tăng nhiệt độ của một lượng khí từ 32 °C lên 104 °C, giữ áp suất không đổi, thể tích tăng thêm 1,2 lít. Thể tích trước khi tăng nhiệt độ là", en: "3. A gas is heated from 32 °C to 104 °C at constant pressure and its volume grows by 1.2 litres. Its volume before heating was" },
          chon: [{ vi: "5,1 lít.", en: "5.1 litres." }, { vi: "1,7 lít.", en: "1.7 litres." }, { vi: "6,3 lít.", en: "6.3 litres." }, { vi: "0,5 lít.", en: "0.5 litres." }],
          dung: 0,
          giai: { vi: "V₁/305 = (V₁ + 1,2)/377 → 72V₁ = 366 → V₁ ≈ 5,1 L.", en: "V₁/305 = (V₁ + 1.2)/377 → 72V₁ = 366 → V₁ ≈ 5.1 L." }
        } }
      ],
      giang: [["Remember: always change Celsius to kelvin.", "Nhớ: luôn đổi độ C sang kelvin."]],
      hoiGV: [["What is 104 °C in kelvin?", "104 °C bằng bao nhiêu kelvin?", "377 K."]],
      lenh: [["Show your answer cards: A, B, C or D.", "Giơ thẻ đáp án: A, B, C hoặc D."]],
      tu: [["relation", "/rɪˈleɪʃn/", "mối liên hệ"]],
      meo: "Theo PowerPoint PPTVL 12, trắc nghiệm Câu 10 (B), Câu 4 (B) và KGV trò chơi “Về đích” Câu 5 (A). Đã tính lại: 366/72 = 5,08 ≈ 5,1 L."
    },

    /* ===== 19. Luyện tập: hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Đổi 27 °C sang kelvin.", en: "Change 27 °C to kelvin." },
              chon: ["300 K", "246 K", "27 K", "273 K"], dung: 0,
              dap: { vi: "T = 27 + 273 = 300 K.", en: "T = 27 + 273 = 300 K." } },
            { cau: { vi: "Khí có thể tích 6 lít ở 27 °C, đun nóng đẳng áp tới 127 °C. Thể tích khí là", en: "A gas has 6 litres at 27 °C and is heated at constant pressure to 127 °C. Its volume is" },
              chon: ["8 lít / 8 L", "28,2 lít / 28.2 L", "4,5 lít / 4.5 L", "6,5 lít / 6.5 L"], dung: 0,
              dap: { vi: "V₂ = 6 · 400/300 = 8 lít.", en: "V₂ = 6 × 400/300 = 8 L." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "Bình cầu 270 cm³ nối ống ngang tiết diện 0,1 cm²; giọt thuỷ ngân cách đầu A 30 cm ở 0 °C. Hơ nóng tới 10 °C, giọt thuỷ ngân di chuyển bao xa? (p không đổi)", en: "A 270 cm³ flask joins a horizontal tube of cross-section 0.1 cm²; a mercury drop is 30 cm from end A at 0 °C. Heated to 10 °C, how far does the drop move? (constant p)" },
              chon: ["100 cm", "80 cm", "70 cm", "60 cm"], dung: 0,
              dap: { vi: "V₀ = 270 + 0,1 · 30 = 273 cm³; ở 283 K: V = 283 cm³ → ΔV = 10 cm³ → Δx = 10/0,1 = 100 cm.", en: "V₀ = 270 + 0.1 × 30 = 273 cm³; at 283 K: V = 283 cm³ → ΔV = 10 cm³ → Δx = 10/0.1 = 100 cm." } },
            { cau: { vi: "Nguyên nhân cơ bản gây ra áp suất của chất khí là gì?", en: "What is the basic cause of gas pressure?" },
              chon: ["Khí có thể tích lớn / large volume", "Phân tử va chạm nhau và va chạm thành bình / molecules hit each other and the walls", "Khí đựng trong bình / it is in a container", "Khí có khối lượng riêng nhỏ / low density"], dung: 1,
              dap: { vi: "Do phân tử khí chuyển động, va chạm vào nhau và vào thành bình.", en: "Moving gas molecules hit each other and the walls." } },
            { cau: { vi: "Định luật Charles áp dụng cho quá trình nào?", en: "Charles's law applies to which process?" },
              chon: ["Khí giãn nở tự do / free expansion", "Không trao đổi nhiệt / no heat exchange", "Bình kín không giãn nở / rigid closed container", "Áp suất không đổi / constant pressure"], dung: 3,
              dap: { vi: "Áp suất của khối khí không đổi.", en: "The gas pressure stays constant." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “V₁/T₁ = V₂/T₂”.", en: "Read aloud in English: V₁/T₁ = V₂/T₂." },
              dap: { vi: "“V one over T one equals V two over T two.”", en: "“V one over T one equals V two over T two.”" } }
          ]
        } }
      ],
      giang: [["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."]],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have ten seconds to discuss.", "Các em có mười giây để bàn."]],
      tu: [["cross-section", "/ˈkrɒs sekʃn/", "tiết diện"], ["flask", "/flɑːsk/", "bình cầu"]],
      meo: "Theo PowerPoint KGV trò chơi “Về đích” Câu 2 (bình cầu – đáp án 100 cm; tệp gốc viết nhầm “giọt thuỷ tinh”), PPTVL 12 trắc nghiệm Câu 7 (B), Câu 9 (D) và ví dụ của trang bài học (6 L, 27 °C → 127 °C). Đã tính lại: 8 L; ΔV = 10 cm³, Δx = 100 cm."
    },

    /* ===== 20. Luyện tập: đúng/sai ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 20,
          cau: [
            { vi: "Định luật Charles là định luật thu được từ kết quả thực nghiệm về chất khí.", en: "Charles's law comes from experimental results on gases.", dung: true,
              giai: { vi: "Đúng: Charles rút ra từ thí nghiệm (1787).", en: "True: Charles found it by experiment (1787)." } },
            { vi: "Đường biểu diễn quá trình đẳng áp trong hệ (V, T) là đường thẳng kéo dài đi qua gốc toạ độ.", en: "An isobaric process on (V, T) axes is a straight line whose extension passes through the origin.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Trong quá trình đẳng áp, thể tích của một lượng khí tỉ lệ nghịch với nhiệt độ tuyệt đối.", en: "In an isobaric process, the volume of a gas is inversely proportional to its absolute temperature.", dung: false,
              giai: { vi: "Sai: tỉ lệ thuận.", en: "False: directly proportional." } },
            { vi: "Trong quá trình đẳng áp, thể tích khí tỉ lệ thuận với nhiệt độ Celsius.", en: "In an isobaric process, the gas volume is proportional to the Celsius temperature.", dung: false,
              giai: { vi: "Sai: V = V₀(1 + αt), đường V – t không qua gốc.", en: "False: V = V₀(1 + αt); the V – t line does not pass through the origin." } },
            { vi: "Độ không tuyệt đối có giá trị khoảng −273 °C.", en: "Absolute zero is about −273 °C.", dung: true,
              giai: { vi: "Đúng: 0 K ≈ −273 °C.", en: "True: 0 K ≈ −273 °C." } },
            { vi: "Định luật Charles đúng chính xác với mọi chất khí ở mọi nhiệt độ.", en: "Charles's law is exactly true for every gas at every temperature.", dung: false,
              giai: { vi: "Sai: chỉ gần đúng (p ≤ 10⁶ Pa, T ≥ 200 K); khí lí tưởng mới tuân theo đúng.", en: "False: it is approximate (p ≤ 10⁶ Pa, T ≥ 200 K); only an ideal gas obeys it exactly." } }
          ]
        } }
      ],
      giang: [["Listen and decide: true or false?", "Nghe và quyết định: đúng hay sai?"]],
      hoiGV: [["Why is the V – t graph not a line through the origin?", "Vì sao đồ thị V – t không đi qua gốc?", "At 0 °C the volume is V₀, not zero (ở 0 °C thể tích là V₀, không phải 0)."]],
      lenh: [["You have twenty seconds for each statement.", "Mỗi câu có hai mươi giây."]],
      tu: [["experimental", "/ɪkˌsperɪˈmentl/", "thực nghiệm"]],
      meo: "Theo PowerPoint KGV, câu đúng/sai a–c (tệp gốc không có đáp án; bài giảng chọn Đ, Đ, S); câu d của KGV nói về phương trình trạng thái (Bài 11) nên thay bằng câu về nhiệt độ Celsius, độ không tuyệt đối và mục IV."
    },

    /* ===== 21. Vận dụng ===== */
    {
      phut: 6,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: bài toán và hiện tượng thực tế", en: "Application: problems and real phenomena" },
      khoi: [
        { p: { vi: "**1.** Thể tích của một lượng khí xác định tăng thêm 10% khi nhiệt độ được tăng tới 47 °C. Quá trình đẳng áp. Tìm nhiệt độ ban đầu.", en: "**1.** The volume of a fixed mass of gas rises by 10% when it is heated to 47 °C at constant pressure. Find the starting temperature." } },
        { p: { vi: "**Giải:** V₂ = 1,1V₁; T₂ = 320 K → T₁ = T₂·V₁/V₂ = 320/1,1 ≈ **291 K ≈ 18 °C**.", en: "**Solution:** V₂ = 1.1V₁; T₂ = 320 K → T₁ = T₂·V₁/V₂ = 320/1.1 ≈ **291 K ≈ 18 °C**." } },
        { p: { vi: "**2.** Khối khí 12 g có thể tích 4 lít ở 7 °C. Sau khi đun nóng đẳng áp, khối lượng riêng của khí là 1,2 g/lít. Tìm nhiệt độ của khí sau khi đun nóng.", en: "**2.** 12 g of gas has a volume of 4 litres at 7 °C. After heating at constant pressure, its density is 1.2 g/litre. Find its temperature after heating." } },
        { p: { vi: "**Giải:** V₂ = m/ρ = 12/1,2 = 10 L; T₁ = 280 K → T₂ = T₁·V₂/V₁ = 280 · 10/4 = **700 K (427 °C)**.", en: "**Solution:** V₂ = m/ρ = 12/1.2 = 10 L; T₁ = 280 K → T₂ = T₁·V₂/V₁ = 280 × 10/4 = **700 K (427 °C)**." } },
        { p: { vi: "**Hiện tượng:** khinh khí cầu – không khí trong khí cầu được đốt nóng ở áp suất khí quyển, nở ra, một phần thoát ra ngoài nên khí bên trong nhẹ hơn không khí xung quanh → khí cầu bay lên. Quả bóng bàn bị móp nhúng vào nước nóng phồng lại; bóng bay để ngoài nắng căng hơn (gần đúng đẳng áp).", en: "**Phenomena:** a hot-air balloon – the air inside is heated at atmospheric pressure, expands and some escapes, so the air inside is lighter than the air around → the balloon rises. A dented table-tennis ball put in hot water pops back out; a balloon in the sun gets bigger (roughly isobaric)." } }
      ],
      giang: [
        ["In problem two, first find the new volume from the density.", "Ở bài 2, trước hết tìm thể tích mới từ khối lượng riêng."],
        ["Why does a hot-air balloon rise? Hot air expands and becomes less dense.", "Vì sao khinh khí cầu bay lên? Không khí nóng nở ra và nhẹ hơn."]
      ],
      hoiGV: [
        ["What is the density of air in a hot-air balloon compared with the air outside?", "Khối lượng riêng không khí trong khinh khí cầu so với bên ngoài thế nào?", "Smaller, because the hot air takes up more volume (nhỏ hơn vì khí nóng chiếm thể tích lớn hơn)."],
        ["How do you fix a dented table-tennis ball?", "Làm sao sửa quả bóng bàn bị móp (không thủng)?", "Put it in hot water; the air inside expands (thả vào nước nóng, khí bên trong nở ra)."]
      ],
      lenh: [["Solve problem one on your own, then problem two in pairs.", "Tự giải bài 1, rồi làm bài 2 theo cặp."]],
      tu: [["hot-air balloon", "/ˌhɒt ˈeə bəˈluːn/", "khinh khí cầu"], ["dented", "/ˈdentɪd/", "bị móp"], ["table-tennis ball", "/ˈteɪbl tenɪs bɔːl/", "quả bóng bàn"]],
      meo: "Theo PowerPoint KGV và PPTVL 12, “Bài tập vận dụng” 1, 2 (tệp gốc mất công thức). Đã tính lại: 320/1,1 = 290,9 K ≈ 17,9 °C; 12/1,2 = 10 L, 280 · 10/4 = 700 K. Ví dụ ứng dụng trong hai bộ (bơm xe đạp, nồi áp suất, nhiệt kế chất lỏng, hơi nước) không phải quá trình đẳng áp của chất khí nên thay bằng khinh khí cầu, bóng bàn, bóng bay (câu hỏi SGK tr.42 câu 2)."
    },

    /* ===== 22. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["isobaric process", "quá trình đẳng áp"],
            ["isobar", "đường đẳng áp"],
            ["absolute temperature", "nhiệt độ tuyệt đối"],
            ["absolute zero", "độ không tuyệt đối"],
            ["directly proportional", "tỉ lệ thuận"],
            ["thermal expansion", "sự nở vì nhiệt"],
            ["extrapolate", "ngoại suy"],
            ["data logger", "bộ ghi dữ liệu"],
            ["hot-air balloon", "khinh khí cầu"],
            ["real gas", "khí thực"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Match the cards.", "Cùng ôn từ mới. Ghép các thẻ."]],
      hoiGV: [["What is absolute zero in degrees Celsius?", "Độ không tuyệt đối bằng bao nhiêu độ C?", "About −273 °C."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 23. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Quá trình đẳng áp: khối lượng khí xác định, áp suất không đổi.", en: "Isobaric process: fixed mass of gas, constant pressure." },
          { vi: "Nghiên cứu của Charles: V = V₀(1 + αt), α = 1/273 K⁻¹ như nhau với mọi chất khí.", en: "Charles's research: V = V₀(1 + αt), with α = 1/273 K⁻¹ for every gas." },
          { vi: "Định luật Charles: V tỉ lệ thuận với T; V/T = hằng số; V₁/T₁ = V₂/T₂ (T tính bằng K).", en: "Charles's law: V is directly proportional to T; V/T = constant; V₁/T₁ = V₂/T₂ (T in K)." },
          { vi: "Đường đẳng áp trong (V, T): đường thẳng kéo dài qua gốc; đường ở trên ứng với áp suất nhỏ hơn. 0 K ≈ −273 °C.", en: "An isobar on (V, T) axes is a straight line through the origin; the higher line has the lower pressure. 0 K ≈ −273 °C." },
          { vi: "Định luật Boyle và Charles là gần đúng (p ≤ 10⁶ Pa, T ≥ 200 K); khí lí tưởng tuân theo đúng.", en: "Boyle's and Charles's laws are approximate (p ≤ 10⁶ Pa, T ≥ 200 K); an ideal gas obeys them exactly." }
        ] },
        { p: { vi: "Trả lời câu hỏi mở đầu: giữ áp suất không đổi, thể tích khí tỉ lệ thuận với nhiệt độ tuyệt đối.", en: "Answer to the big question: at constant pressure, the volume of a gas is proportional to its absolute temperature." } }
      ],
      giang: [["Let's sum up. Remember: V over T is constant, and T must be in kelvin.", "Cùng tổng kết. Nhớ: V chia T không đổi, và T phải tính bằng kelvin."]],
      hoiGV: [["A gas is heated from 300 K to 600 K at constant pressure. What happens to V?", "Khí được đun nóng đẳng áp từ 300 K lên 600 K. V thế nào?", "It doubles (tăng gấp đôi)."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Tổng hợp từ các ghi nhớ, định luật và mục IV của hai bộ PowerPoint; trả lời câu hỏi mở đầu của PPTVL 12."
    },

    /* ===== 24. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Xem lại Bài 10; hoàn thành bài tập Sách bài tập Vật lí 12, phần Vận dụng và đề luyện tập Bài 10 trên trang.", en: "Review Lesson 10; finish the Physics 12 workbook exercises, the Application task and the Lesson 10 practice test on the website." },
          { vi: "**Báo cáo thực hành số (3.1.NC1a, 1.3.NC1b):** hoàn thiện báo cáo nhóm có bảng số liệu có cấu trúc, đồ thị V – T, tỉ số V/T trung bình và nguyên nhân sai số.", en: "**Digital practical report (3.1.NC1a, 1.3.NC1b):** finish the group report with a structured data table, the V – T graph, the mean V/T and the causes of error." },
          { vi: "**AI (NLc, NLa):** dùng số liệu của nhóm, khớp đường V – t và tìm nhiệt độ ứng với V = 0; so sánh với −273 °C và giải thích. Viết 3–5 câu: lợi ích và rủi ro của AI điều khiển nhiệt độ tự động trong một nhà máy.", en: "**AI (NLc, NLa):** with your group's data, fit a V – t line and find the temperature where V = 0; compare it with −273 °C and explain. Write 3–5 sentences on the benefits and risks of AI that controls temperature automatically in a factory." },
          { vi: "Chuẩn bị Bài 11. Phương trình trạng thái của khí lí tưởng.", en: "Prepare Lesson 11. The equation of state of an ideal gas." }
        ], so: true }
      ],
      giang: [["For homework, finish your report and the AI task.", "Bài về nhà: hoàn thiện báo cáo và nhiệm vụ AI."], ["Next time: the equation of state of an ideal gas.", "Buổi sau: phương trình trạng thái của khí lí tưởng."]],
      hoiGV: [["What graph must be in your report?", "Báo cáo cần đồ thị nào?", "The V – T graph (đồ thị V – T)."]],
      lenh: [["Submit your report before the next lesson.", "Nộp báo cáo trước buổi học sau."]],
      tu: [["submit", "/səbˈmɪt/", "nộp"], ["equation of state", "/ɪˈkweɪʒn əv steɪt/", "phương trình trạng thái"]],
      meo: "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (xem lại Bài 10, SBT, phần Vận dụng, xem trước Bài 11. Phương trình trạng thái của khí lí tưởng). Sản phẩm đáp ứng năng lực số 3.1.NC1a, 1.3.NC1b và NLc, NLa (Phụ lục I/III)."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 11. Phương trình trạng thái của khí lí tưởng.", en: "See you in Lesson 11. The equation of state of an ideal gas." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
