/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương I. Vật lí nhiệt – Bài 6. Nhiệt hoá hơi riêng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 6–7; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 5.2.NC1b, 3.2.NC1a; mục tiêu tích hợp AI (mô phỏng chuyển thể, dự báo thông số hệ thống nhiệt); khung 3439 NLc, NLd.
   - CHƯA ĐỐI CHIẾU ĐƯỢC POWERPOINT: tệp bộ KGV "kenhgiaovien_b6_nhiet_hoa_hoi_rieng.pptx" (fileId 1cOF5oaBitmeXXQO-PHzF5HQk3WfgD6JF, 53 MB)
     và các bản sao cùng dung lượng, cả tệp "Bài 6. Nhiệt hoá hơi riêng -KNTT.pptx", đều trả về nội dung rỗng khi đọc (tệp quá lớn để trích chữ).
     Bộ PPTVL 12: không tìm thấy tệp nào về nhiệt hoá hơi riêng trong thư mục "PPTVL 12" (đã tìm theo tên và nội dung).
     → Bài giảng soạn theo SGK Vật lí 12 Kết nối tri thức, phụ lục I/III và trang bài học bai/vl12-b06-nhiet-hoa-hoi-rieng.json (Bảng 6.1, ví dụ).
   - Tham khảo thêm tệp Word trong Drive của thầy "BAI 6. NHIET_HOA_HOI_RIENG.docx" (các bước thí nghiệm, mẫu bảng τ – P – m, đề ôn tập):
     lấy 5 câu trắc nghiệm và 3 câu trả lời ngắn, đã tính lại từng đáp số.
   CẦN XEM LẠI (thầy xem lại):
   - Bảng số liệu thực hành (τ, P, m) và đồ thị m – τ là SỐ LIỆU MINH HOẠ (không phải Bảng 6.2 của SGK): P ≈ 100 W, m giảm 35,3 g trong 840 s
     → L ≈ 2,38·10⁶ J/kg, lớn hơn 2,26·10⁶ khoảng 5%. Thầy thay bằng số liệu SGK/thực tế của lớp nếu có.
   - Các bước tiến hành theo tệp Word nói trên (7 bước, đọc P và m sau mỗi 2 phút) – nên đối chiếu lại với SGK tr.28–29 và PowerPoint KGV.
   - L của nước ở 50 °C (2,39·10⁶ J/kg) lấy theo trang bài học; nồi hấp tiệt trùng thường làm việc ở khoảng 121 °C (áp suất cao hơn khí quyển).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (2,26), tiếng Anh dùng dấu chấm (2.26). Không có video, không liên kết ngoài trang. */
window.BAI_GIANG = {
  ma: "vl12-bai06",
  tomTat: "../#/bai/bai-6-nhiet-hoa-hoi-rieng",
  tieuDe: { vi: "Bài 6. Nhiệt hoá hơi riêng", en: "Lesson 6. Specific latent heat of vaporization" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương I. Vật lí nhiệt", en: "Chapter I. Thermal physics" },
      tieu: { vi: "Bài 6. Nhiệt hoá hơi riêng", en: "Lesson 6. Specific latent heat of vaporization" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 6–7 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 6–7 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we study Lesson 6: specific latent heat of vaporization.", "Chào cả lớp. Hôm nay chúng ta học Bài 6: Nhiệt hoá hơi riêng."],
        ["How much heat turns one kilogram of boiling water into steam?", "Cần bao nhiêu nhiệt lượng để biến 1 kg nước sôi thành hơi?"],
        ["We will learn the formula and then measure it for water.", "Chúng ta học công thức rồi đo đại lượng này cho nước."]
      ],
      lenh: [["Open your textbooks to Lesson 6, please.", "Các em mở sách đến Bài 6."], ["Sit in your practical groups.", "Ngồi theo nhóm thực hành."]],
      tu: [["specific latent heat of vaporization", "/spəˈsɪfɪk ˈleɪtnt hiːt əv ˌveɪpəraɪˈzeɪʃn/", "nhiệt hoá hơi riêng"], ["vaporization", "/ˌveɪpəraɪˈzeɪʃn/", "sự hoá hơi"], ["steam", "/stiːm/", "hơi nước"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 6, 7, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Khái niệm nhiệt hoá hơi riêng (Q = Lm, Bảng 6.1, ví dụ), ứng dụng và tìm kiếm thông tin số, hoạt động AI (slide 2–10). Tiết 2: II. Thực hành đo nhiệt hoá hơi riêng của nước, thí nghiệm ảo, luyện tập, vận dụng, củng cố, tổng kết (slide 11–22). Chưa đối chiếu được PowerPoint KGV (tệp quá lớn, đọc ra rỗng) → soạn theo SGK và phụ lục; thầy nên lồng thêm hình ảnh từ PowerPoint của mình khi dạy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Nêu được định nghĩa nhiệt hoá hơi riêng.", en: "**Knowledge:** State the definition of specific latent heat of vaporization." },
          { vi: "**Kiến thức:** Thảo luận để thiết kế hoặc lựa chọn phương án, thực hiện phương án, đo được nhiệt hoá hơi riêng của nước bằng dụng cụ thực hành.", en: "**Knowledge:** Discuss, design or choose a plan, carry it out and measure the specific latent heat of vaporization of water with practical apparatus." },
          { vi: "**Năng lực:** Vận dụng kiến thức để giải bài tập và giải thích hiện tượng thực tế liên quan đến sự hoá hơi (sự bay hơi của nước biển, nồi hấp tiệt trùng…).", en: "**Skills:** Use this knowledge to solve problems and explain everyday examples of vaporization (sea water evaporating, autoclaves…)." },
          { vi: "**Phẩm chất:** Chăm học, chủ động tìm tòi tài liệu; có trách nhiệm trong hoạt động nhóm và trung thực khi thu thập, xử lí số liệu thực nghiệm.", en: "**Attitudes:** Study hard and look for information; be responsible in group work and honest when you collect and process data." }
        ], so: true },
        { p: { vi: "Nội dung: I. Khái niệm nhiệt hoá hơi riêng · II. Thực hành đo nhiệt hoá hơi riêng của nước", en: "Outline: I. Specific latent heat of vaporization · II. Practical: measuring the specific latent heat of vaporization of water" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["This lesson is like Lesson 5, but now the liquid turns into a gas.", "Bài này giống Bài 5, nhưng giờ chất lỏng chuyển thành chất khí."]
      ],
      hoiGV: [["What is the difference between melting and vaporization?", "Nóng chảy và hoá hơi khác nhau thế nào?", "Melting: solid → liquid; vaporization: liquid → gas (nóng chảy: rắn → lỏng; hoá hơi: lỏng → khí)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["liquid", "/ˈlɪkwɪd/", "chất lỏng"], ["gas", "/ɡæs/", "chất khí"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ; ví dụ nước biển bay hơi và nồi hấp tiệt trùng là ví dụ do phụ lục nêu."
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
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Dùng kĩ thuật tìm kiếm để khai thác thông tin, hình ảnh về ứng dụng của nhiệt hoá hơi (nồi hấp tiệt trùng…).", en: "Use search techniques to find information and pictures about uses of latent heat of vaporization (autoclaves…)." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng phần mềm thí nghiệm ảo để hình dung quá trình chuyển từ lỏng sang hơi.", en: "Use virtual lab software to picture the change from liquid to vapour." }],
            [{ vi: "3.2.NC1a", en: "3.2.NC1a" }, { vi: "Chỉnh sửa, tích hợp số liệu đo nhiệt hoá hơi vào kiến thức đã có để tạo báo cáo số giàu minh chứng.", en: "Edit and combine your measured data with what you know to make a digital report full of evidence." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Hiểu sơ lược cách AI dùng dữ liệu thực nghiệm để mô phỏng phân tử khi hoá hơi; đánh giá mô phỏng so với kết quả đo.", en: "Understand roughly how AI uses experimental data to simulate molecules during vaporization; judge a simulation against measured results." }],
            [{ vi: "AI – NLd", en: "AI – NLd" }, { vi: "Mô tả cấu trúc đơn giản của hệ thống AI dự báo năng lượng cần để hoá hơi từ khối lượng, áp suất.", en: "Describe the simple structure of an AI system that predicts the energy needed for vaporization from the mass and the pressure." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: nhận thức khả năng của AI trong mô phỏng các quá trình chuyển thể phức tạp và dự báo thông số kĩ thuật trong các hệ thống nhiệt công nghiệp.", en: "AI goal: see how AI can simulate complex changes of state and predict technical values in industrial heating systems." } }
      ],
      giang: [
        ["Today we search for information, use a virtual lab and make a digital report.", "Hôm nay ta tìm kiếm thông tin, dùng thí nghiệm ảo và làm báo cáo số."],
        ["We will also see how an AI system can predict energy, and how to check it.", "Ta cũng xem một hệ thống AI dự báo năng lượng thế nào và cách kiểm tra nó."]
      ],
      hoiGV: [["Can an AI prediction be wrong? How do we check it?", "Dự báo của AI có thể sai không? Kiểm tra bằng cách nào?", "Yes; compare with a formula and with measurements (có; so với công thức và số đo)."]],
      tu: [["virtual lab", "/ˈvɜːtʃuəl læb/", "phòng thí nghiệm ảo"], ["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["predict", "/prɪˈdɪkt/", "dự báo"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 9 (1.1.NC1b), slide 10 (NLc, NLd), slide 14 (5.2.NC1b, 3.2.NC1a)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Bỏng hơi nước hay bỏng nước sôi nặng hơn?", en: "Which burns worse: steam or boiling water?" },
      khoi: [
        { p: { vi: "Khi mở nắp nồi cơm điện hay nồi luộc, ta dễ bị **bỏng hơi nước** ở 100 °C. Người ta nói bỏng hơi nước thường nặng hơn bỏng nước sôi cũng ở 100 °C.", en: "When we open a rice cooker or a pot, we can get a **steam burn** at 100 °C. People say a steam burn is often worse than a burn from boiling water, also at 100 °C." } },
        { hoi: {
          cau: { vi: "Em dự đoán vì sao?", en: "What is your guess? Why?" },
          chon: [
            { vi: "Hơi nước nóng hơn 100 °C rất nhiều.", en: "Steam is much hotter than 100 °C." },
            { vi: "Khi gặp da, hơi nước ngưng tụ và toả thêm một nhiệt lượng rất lớn.", en: "On the skin, steam condenses and gives out a very large extra amount of heat." },
            { vi: "Nước sôi không truyền nhiệt.", en: "Boiling water does not transfer heat." },
            { vi: "Hơi nước có khối lượng lớn hơn.", en: "Steam has a larger mass." }
          ],
          dung: 1,
          giai: { vi: "Hơi nước ngưng tụ trên da toả ra nhiệt hoá hơi (rất lớn), rồi nước ngưng mới nguội đi. Ta sẽ tính ở slide 8.", en: "Steam condensing on the skin gives out the (very large) latent heat, and then the water cools down. We calculate it on slide 8." }
        } }
      ],
      giang: [
        ["Be careful when you open a rice cooker. The steam can burn you.", "Cẩn thận khi mở nồi cơm điện. Hơi nước có thể làm em bỏng."],
        ["Steam and boiling water are both at 100 degrees. Why is steam worse?", "Hơi nước và nước sôi đều ở 100 độ. Vì sao hơi nước nguy hiểm hơn?"]
      ],
      hoiGV: [["What happens to steam when it touches a cold surface?", "Hơi nước gặp bề mặt lạnh thì sao?", "It condenses into water drops (ngưng tụ thành giọt nước)."]],
      lenh: [["Make a guess with your partner.", "Đoán cùng bạn bên cạnh."]],
      tu: [["burn", "/bɜːn/", "vết bỏng; làm bỏng"], ["condense", "/kənˈdens/", "ngưng tụ"], ["rice cooker", "/raɪs ˈkʊkə(r)/", "nồi cơm điện"]],
      meo: "Tình huống khởi động soạn theo câu hỏi trong SGK/trang bài học (vì sao bỏng hơi nước nặng hơn bỏng nước sôi) do chưa đọc được PowerPoint KGV. Chỉ cho học sinh dự đoán; kết luận và số liệu ở slide 8."
    },

    /* ===== 5. Khởi động: ô chữ ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "STEAM",
          hang: [
            { dap: "SWEAT", vt: 0, goiY: { vi: "Mồ hôi – bay hơi trên da làm cơ thể mát.", en: "It evaporates from your skin and cools your body." } },
            { dap: "KETTLE", vt: 2, goiY: { vi: "Ấm đun nước.", en: "We boil water in it." } },
            { dap: "EVAPORATION", vt: 0, goiY: { vi: "Sự bay hơi – hoá hơi ở mặt thoáng chất lỏng.", en: "Vaporization at the surface of a liquid." } },
            { dap: "BALANCE", vt: 1, goiY: { vi: "Cái cân – dùng để đo khối lượng.", en: "We measure mass with it." } },
            { dap: "MERCURY", vt: 0, goiY: { vi: "Thuỷ ngân – kim loại lỏng, sôi ở 357 °C.", en: "A liquid metal that boils at 357 °C." } }
          ],
          loiKet: { vi: "STEAM – hơi nước: hôm nay ta tìm nhiệt lượng để biến nước thành hơi!", en: "STEAM – today we find the heat that turns water into steam!" }
        } }
      ],
      giang: [["Let's play a crossword with five rows.", "Chơi ô chữ năm hàng nhé."], ["Answer in English to get two points.", "Trả lời bằng tiếng Anh được hai điểm."]],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "STEAM (hơi nước)."]],
      lenh: [["Team one, choose a row.", "Đội một chọn hàng."]],
      tu: [["sweat", "/swet/", "mồ hôi"], ["kettle", "/ˈketl/", "ấm đun nước"], ["evaporation", "/ɪˌvæpəˈreɪʃn/", "sự bay hơi"]],
      meo: "Trò chơi khởi động theo kết cấu bài. Các hàng gắn với sự hoá hơi (mồ hôi, ấm đun, bay hơi) và dụng cụ thực hành (cân)."
    },

    /* ===== 6. I.1 Q = Lm ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Nhiệt hoá hơi riêng", en: "Period 1 · I. Specific latent heat of vaporization" },
      tieu: { vi: "1. Hệ thức tính nhiệt lượng làm chất lỏng hoá hơi", en: "1. The heat needed to vaporize a liquid" },
      khoi: [
        { hinh: "vl12-bai05/do-thi-chuyen-the.svg", w: 800, h: 400,
          alt: "Đồ thị nhiệt độ của nước theo thời gian nhận nhiệt: AB nước đá nóng lên; BC nóng chảy ở 0 độ C; CD nước nóng lên đến 100 độ C; DE nằm ngang ở 100 độ C khi nước sôi",
          chu: { vi: "Trên đoạn DE nước sôi: vẫn nhận nhiệt nhưng nhiệt độ không đổi; nhiệt lượng dùng để chuyển nước thành hơi.", en: "On DE the water boils: it still takes in heat but its temperature stays the same; the heat turns water into steam." } },
        { p: { vi: "Nhiệt lượng cần cung cấp cho một lượng chất lỏng hoá hơi hoàn toàn ở nhiệt độ không đổi phụ thuộc **khối lượng** và **bản chất** của chất lỏng, tỉ lệ thuận với khối lượng: **Q = Lm**", en: "The heat needed to vaporize a liquid completely at a constant temperature depends on its **mass** and its **substance**, and is directly proportional to the mass: **Q = Lm**" } },
        { ds: [
          { vi: "Q (J): nhiệt lượng cần cung cấp; m (kg): khối lượng chất lỏng hoá hơi; L (J/kg): nhiệt hoá hơi riêng của chất lỏng.", en: "Q (J): the heat supplied; m (kg): the mass of liquid that vaporizes; L (J/kg): the specific latent heat of vaporization of the liquid." }
        ] }
      ],
      giang: [
        ["Look at section DE. The water is boiling at 100 degrees.", "Nhìn đoạn DE. Nước đang sôi ở 100 độ."],
        ["The heat does not raise the temperature. It turns water into steam.", "Nhiệt lượng không làm tăng nhiệt độ. Nó biến nước thành hơi."],
        ["Heat equals L times mass.", "Nhiệt lượng bằng L nhân khối lượng."]
      ],
      hoiGV: [
        ["Compare Q = λm and Q = Lm. What is the same?", "So sánh Q = λm và Q = Lm. Điểm nào giống nhau?", "Both: heat for a change of state at constant temperature, proportional to mass (đều là nhiệt chuyển thể ở nhiệt độ không đổi, tỉ lệ với m)."],
        ["Is section DE longer or shorter than BC? Why?", "Đoạn DE dài hay ngắn hơn BC? Vì sao?", "Longer: L of water is much larger than λ of ice (dài hơn vì L của nước lớn hơn nhiều so với λ của nước đá)."]
      ],
      lenh: [["Copy the formula Q = Lm into your notebook.", "Chép công thức Q = Lm vào vở."]],
      tu: [["boil", "/bɔɪl/", "sôi, đun sôi"], ["boiling point", "/ˈbɔɪlɪŋ pɔɪnt/", "nhiệt độ sôi"], ["vapour", "/ˈveɪpə(r)/", "hơi"]],
      meo: "Theo SGK mục I.1 (hệ thức Q = Lm). Dùng lại đồ thị chuyển thể của Bài 5 (đoạn DE). Lưu ý: sự hoá hơi gồm bay hơi (ở mọi nhiệt độ, tại mặt thoáng) và sôi (ở nhiệt độ sôi, trong lòng chất lỏng)."
    },

    /* ===== 7. I.2 Định nghĩa, Bảng 6.1 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Nhiệt hoá hơi riêng", en: "Period 1 · I. Specific latent heat of vaporization" },
      tieu: { vi: "2. Định nghĩa nhiệt hoá hơi riêng", en: "2. Definition of specific latent heat of vaporization" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Định nghĩa:** Nhiệt hoá hơi riêng của một chất lỏng là nhiệt lượng cần để làm cho **1 kg** chất lỏng đó **hoá hơi hoàn toàn ở một nhiệt độ xác định**.", en: "**Definition:** The specific latent heat of vaporization of a liquid is the heat needed to turn **1 kg** of it **completely into vapour at a fixed temperature**." } },
            { p: { vi: "Kí hiệu: **L** · Đơn vị: **J/kg** · L = Q/m", en: "Symbol: **L** · Unit: **J/kg** · L = Q/m" } },
            { p: { vi: "Chất lỏng hoá hơi được ở nhiều nhiệt độ; thường L tăng khi nhiệt độ giảm. Nước: 2,26·10⁶ J/kg ở 100 °C; 2,39·10⁶ J/kg ở 50 °C.", en: "A liquid can vaporize at many temperatures; usually L gets larger as the temperature falls. Water: 2.26×10⁶ J/kg at 100 °C; 2.39×10⁶ J/kg at 50 °C." } }
          ],
          [
            { bang: {
              dau: [{ vi: "Chất lỏng (Bảng 6.1)", en: "Liquid (Table 6.1)" }, { vi: "Nhiệt độ sôi (°C)", en: "Boiling point (°C)" }, { vi: "L (J/kg)", en: "L (J/kg)" }],
              hang: [
                [{ vi: "Nước", en: "Water" }, { vi: "100", en: "100" }, { vi: "2,26·10⁶", en: "2.26×10⁶" }],
                [{ vi: "Rượu", en: "Alcohol (ethanol)" }, { vi: "78", en: "78" }, { vi: "0,857·10⁶", en: "0.857×10⁶" }],
                [{ vi: "Thuỷ ngân", en: "Mercury" }, { vi: "357", en: "357" }, { vi: "0,285·10⁶", en: "0.285×10⁶" }],
                [{ vi: "Ether", en: "Ether" }, { vi: "34,5", en: "34.5" }, { vi: "0,40·10⁶", en: "0.40×10⁶" }]
              ]
            } },
            { p: { vi: "Giá trị gần đúng ở nhiệt độ sôi, dưới áp suất tiêu chuẩn.", en: "Approximate values at the boiling point, at standard pressure." } }
          ]
        ] }
      ],
      giang: [
        ["L is the heat needed to turn one kilogram of liquid into vapour.", "L là nhiệt lượng cần để biến 1 kg chất lỏng thành hơi."],
        ["Water has a very large value: two point two six million joules per kilogram.", "Nước có giá trị rất lớn: 2,26 triệu jun trên kilôgam."],
        ["That is almost seven times the latent heat of fusion of ice.", "Gần gấp bảy lần nhiệt nóng chảy riêng của nước đá."]
      ],
      hoiGV: [
        ["What does “L of water is 2.26×10⁶ J/kg” mean?", "“L của nước là 2,26·10⁶ J/kg” nghĩa là gì?", "1 kg of water at 100 °C needs 2.26×10⁶ J to become steam (1 kg nước ở 100 °C cần 2,26·10⁶ J để hoá hơi hết)."],
        ["Which liquid in the table boils most easily?", "Chất lỏng nào trong bảng dễ sôi nhất?", "Ether: it boils at 34.5 °C (ether, sôi ở 34,5 °C)."]
      ],
      lenh: [["Copy the definition and the table.", "Chép định nghĩa và bảng."]],
      tu: [["alcohol", "/ˈælkəhɒl/", "rượu (cồn)"], ["mercury", "/ˈmɜːkjəri/", "thuỷ ngân"], ["fixed temperature", "/fɪkst ˈtemprətʃə(r)/", "nhiệt độ xác định"]],
      meo: "Theo SGK mục I.2 và Bảng 6.1 (giá trị theo trang bài học bai/vl12-b06). Đã kiểm tra: 2,26·10⁶ / 3,34·10⁵ ≈ 6,8 lần. Nhắc học sinh: định nghĩa L ghi “ở một nhiệt độ xác định” (không nhất thiết là nhiệt độ sôi)."
    },

    /* ===== 8. Ví dụ ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Nhiệt hoá hơi riêng", en: "Period 1 · I. Specific latent heat of vaporization" },
      tieu: { vi: "Ví dụ: tính nhiệt lượng và giải thích bỏng hơi nước", en: "Examples: calculating heat and explaining steam burns" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Ví dụ 1.** Tính nhiệt lượng cần để 10 kg nước ở 25 °C chuyển hoàn toàn thành hơi ở 100 °C (c = 4 200 J/kg.K; L = 2,26·10⁶ J/kg).", en: "**Example 1.** Find the heat needed to turn 10 kg of water at 25 °C completely into steam at 100 °C (c = 4 200 J/kg·K; L = 2.26×10⁶ J/kg)." } },
            { ds: [
              { vi: "Đun nóng đến 100 °C: Q₁ = mcΔT = 10 · 4 200 · 75 = 3,15·10⁶ J.", en: "Warm to 100 °C: Q₁ = mcΔT = 10 × 4 200 × 75 = 3.15×10⁶ J." },
              { vi: "Hoá hơi: Q₂ = Lm = 2,26·10⁶ · 10 = 2,26·10⁷ J.", en: "Vaporize: Q₂ = Lm = 2.26×10⁶ × 10 = 2.26×10⁷ J." },
              { vi: "Q = Q₁ + Q₂ = 2,575·10⁷ J ≈ **2,58·10⁷ J**; Q₂ lớn gấp khoảng 7 lần Q₁.", en: "Q = Q₁ + Q₂ = 2.575×10⁷ J ≈ **2.58×10⁷ J**; Q₂ is about 7 times Q₁." }
            ], so: true }
          ],
          [
            { p: { vi: "**Ví dụ 2.** So sánh nhiệt lượng toả ra khi 1 g hơi nước ở 100 °C và 1 g nước ở 100 °C chạm da rồi nguội đến 37 °C.", en: "**Example 2.** Compare the heat given out when 1 g of steam at 100 °C and 1 g of water at 100 °C touch the skin and cool to 37 °C." } },
            { ds: [
              { vi: "Nước: Q = mcΔT = 0,001 · 4 200 · 63 ≈ 265 J.", en: "Water: Q = mcΔT = 0.001 × 4 200 × 63 ≈ 265 J." },
              { vi: "Hơi nước: ngưng tụ Lm = 0,001 · 2,26·10⁶ = 2 260 J, rồi nguội thêm 265 J → Q ≈ 2 525 J.", en: "Steam: condensing gives Lm = 0.001 × 2.26×10⁶ = 2 260 J, then cooling gives 265 J more → Q ≈ 2 525 J." },
              { vi: "Hơi nước toả nhiệt gấp khoảng **9,5 lần** → bỏng nặng hơn.", en: "Steam gives out about **9.5 times** as much heat → a worse burn." }
            ], so: true }
          ]
        ] }
      ],
      giang: [
        ["First the water warms up to 100 degrees. Then it turns into steam.", "Trước hết nước nóng lên tới 100 độ. Sau đó chuyển thành hơi."],
        ["The second step needs about seven times more heat.", "Giai đoạn thứ hai cần nhiều nhiệt hơn khoảng bảy lần."],
        ["When steam condenses, it gives this heat back. That is why steam burns are serious.", "Khi hơi nước ngưng tụ, nó trả lại nhiệt này. Vì vậy bỏng hơi nước rất nặng."]
      ],
      hoiGV: [
        ["Why does a pot of water take so long to boil dry?", "Vì sao nồi nước đun cạn rất lâu?", "L of water is very large (L của nước rất lớn)."],
        ["What should you do when you open a pot of boiling water?", "Khi mở nắp nồi nước sôi em nên làm gì?", "Open the lid away from you and keep your face back (mở nắp hướng ra xa, lùi mặt lại)."]
      ],
      lenh: [["Solve example 1 in your notebook before you look at the answer.", "Giải ví dụ 1 vào vở trước khi xem đáp án."]],
      tu: [["condensation", "/ˌkɒndenˈseɪʃn/", "sự ngưng tụ"], ["scald", "/skɔːld/", "bỏng (do nước nóng, hơi nước)"], ["give out", "/ɡɪv aʊt/", "toả ra"]],
      meo: "Ví dụ 1 theo trang bài học (dạng ví dụ SGK). Ví dụ 2 soạn thêm để trả lời câu hỏi khởi động. Đã tính lại: 3 150 000 + 22 600 000 = 25 750 000 J; tỉ số 7,17; 2 260 + 264,6 = 2 524,6 J; tỉ số 9,54."
    },

    /* ===== 9. Ứng dụng + năng lực số 1.1 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · Ứng dụng · 1.1.NC1b", en: "Period 1 · Uses · 1.1.NC1b" },
      tieu: { vi: "Ứng dụng của nhiệt hoá hơi – tìm kiếm thông tin số", en: "Uses of latent heat of vaporization – searching for digital information" },
      khoi: [
        { bang: {
          dau: [{ vi: "Ứng dụng", en: "Use" }, { vi: "Vai trò của sự hoá hơi", en: "Role of vaporization" }],
          hang: [
            [{ vi: "Nồi hấp tiệt trùng (y tế)", en: "Autoclave (in hospitals)" }, { vi: "Hơi nước áp suất cao (khoảng 121 °C) ngưng tụ trên dụng cụ, truyền rất nhiều nhiệt, diệt vi khuẩn.", en: "High-pressure steam (about 121 °C) condenses on the tools, gives out a lot of heat and kills bacteria." }],
            [{ vi: "Máy điều hoà, tủ lạnh", en: "Air conditioners, fridges" }, { vi: "Chất làm lạnh hoá hơi trong dàn lạnh, thu nhiệt của không khí trong phòng.", en: "The refrigerant vaporizes in the indoor unit and takes heat from the room air." }],
            [{ vi: "Làm muối từ nước biển", en: "Making salt from sea water" }, { vi: "Nắng cung cấp nhiệt cho nước biển bay hơi, muối ở lại.", en: "Sunlight gives the heat for sea water to evaporate; the salt stays." }],
            [{ vi: "Đổ mồ hôi", en: "Sweating" }, { vi: "Mồ hôi bay hơi thu nhiệt của da, làm cơ thể mát.", en: "Sweat takes heat from the skin as it evaporates and cools the body." }]
          ]
        } },
        { p: { vi: "**1.1.NC1b:** mỗi nhóm tìm 1 hình ảnh và 3 thông tin về nồi hấp tiệt trùng (nhiệt độ, áp suất, thời gian hấp). Kĩ thuật: từ khoá chính xác (“nồi hấp tiệt trùng” + “nguyên lí”), dùng dấu ngoặc kép, lọc theo hình ảnh, ưu tiên trang của bệnh viện, trường đại học; ghi nguồn.", en: "**1.1.NC1b:** each group finds 1 picture and 3 facts about autoclaves (temperature, pressure, time). Tips: exact keywords (“autoclave” + “how it works”), quotation marks, the image filter, prefer hospital and university sites; write the source." } }
      ],
      giang: [
        ["Hospitals use steam to clean their tools. This machine is an autoclave.", "Bệnh viện dùng hơi nước để tiệt trùng dụng cụ. Thiết bị này là nồi hấp tiệt trùng."],
        ["Use exact keywords and check where the information comes from.", "Dùng từ khoá chính xác và kiểm tra thông tin đến từ đâu."]
      ],
      hoiGV: [
        ["Why is steam better than hot water for killing bacteria?", "Vì sao hơi nước diệt khuẩn tốt hơn nước nóng?", "Steam is hotter under pressure and gives out latent heat when it condenses (hơi nóng hơn khi có áp suất và toả nhiệt hoá hơi khi ngưng tụ)."],
        ["How do people in Phú Quốc and nearby coasts use evaporation?", "Người dân vùng biển dùng sự bay hơi thế nào?", "Drying fish and squid, making salt (phơi khô cá mực, làm muối)."]
      ],
      lenh: [["You have four minutes to search. Write the source of each fact.", "Các em có bốn phút để tìm. Ghi nguồn của từng thông tin."]],
      tu: [["autoclave", "/ˈɔːtəʊkleɪv/", "nồi hấp tiệt trùng"], ["refrigerant", "/rɪˈfrɪdʒərənt/", "chất làm lạnh"], ["bacteria", "/bækˈtɪəriə/", "vi khuẩn"], ["keyword", "/ˈkiːwɜːd/", "từ khoá"]],
      meo: "Theo SGK (ứng dụng: điều hoà, dàn lạnh, nồi hấp tiệt trùng, xử lí rác thải) và phụ lục (bay hơi của nước biển, nồi hấp). Hoạt động cho năng lực số 1.1.NC1b. Không có mạng: giáo viên chuẩn bị sẵn 3 phiếu thông tin in, học sinh lọc và chọn thông tin đáng tin."
    },

    /* ===== 10. AI: NLc, NLd ===== */
    {
      phut: 9,
      hd: { vi: "Tiết 1 · AI – NLc, NLd", en: "Period 1 · AI – NLc, NLd" },
      tieu: { vi: "Hoạt động AI: hệ thống dự báo năng lượng hoá hơi", en: "AI task: a system that predicts the energy for vaporization" },
      khoi: [
        { hinh: "vl12-bai06/he-thong-ai.svg", w: 800, h: 360,
          alt: "Sơ đồ khối: đầu vào (khối lượng, áp suất, nhiệt độ ban đầu, chất) đi vào mô hình AI học từ số liệu đo, cho kết quả năng lượng Q; mũi tên kiểm tra quay lại bằng công thức Q = mcΔT + Lm và số đo thực hành",
          chu: { vi: "NLd: cấu trúc đơn giản của một hệ thống AI dự báo năng lượng cần để hoá hơi.", en: "NLd: the simple structure of an AI system that predicts the energy needed for vaporization." } },
        { ds: [
          { vi: "**NLc:** AI có thể học từ dữ liệu thực nghiệm để mô phỏng chuyển động của các phân tử khi hoá hơi (phân tử nhanh thoát khỏi mặt thoáng). Mô phỏng chỉ đáng tin khi kết quả gần với số đo thật.", en: "**NLc:** AI can learn from experimental data to simulate molecules during vaporization (fast molecules escape from the surface). A simulation is trustworthy only if it agrees with real measurements." },
          { vi: "**Thử kiểm chứng:** giả sử một “hệ thống AI” dự báo: đun 2 kg nước từ 30 °C đến hoá hơi hết ở 100 °C cần 5,1·10⁶ J. Em tính lại: Q = 2 · 4 200 · 70 + 2,26·10⁶ · 2 = 5,108·10⁶ J ≈ 5,1·10⁶ J → dự báo khớp.", en: "**Check it:** suppose an “AI system” predicts that heating 2 kg of water from 30 °C and vaporizing it all at 100 °C needs 5.1×10⁶ J. You calculate: Q = 2 × 4 200 × 70 + 2.26×10⁶ × 2 = 5.108×10⁶ J ≈ 5.1×10⁶ J → the prediction agrees." },
          { vi: "Nếu áp suất tăng (như trong nồi hấp), nhiệt độ sôi tăng → mô hình phải có **áp suất** là một đầu vào.", en: "If the pressure rises (as in an autoclave), the boiling point rises → the model needs **pressure** as an input." }
        ] }
      ],
      giang: [
        ["An AI system has inputs, a model and an output.", "Một hệ thống AI có đầu vào, mô hình và đầu ra."],
        ["The model learns from measured data, like our practical data.", "Mô hình học từ số liệu đo, giống số liệu thực hành của chúng ta."],
        ["Always check the output with physics: Q equals m c delta T plus L m.", "Luôn kiểm tra đầu ra bằng vật lí: Q bằng m c delta T cộng L m."]
      ],
      hoiGV: [
        ["Which inputs does the system need? Why?", "Hệ thống cần những đầu vào nào? Vì sao?", "Mass, start temperature, pressure, substance – they change Q (khối lượng, nhiệt độ đầu, áp suất, chất – đều làm Q thay đổi)."],
        ["If the AI says 5.1×10⁵ J, what is wrong?", "Nếu AI cho 5,1·10⁵ J thì sai ở đâu?", "Ten times too small; maybe a wrong unit or L (nhỏ gấp 10 lần; có thể sai đơn vị hoặc sai L)."]
      ],
      lenh: [["In groups, draw your own block diagram for an air conditioner.", "Theo nhóm, vẽ sơ đồ khối của em cho một máy điều hoà."]],
      tu: [["input", "/ˈɪnpʊt/", "đầu vào"], ["output", "/ˈaʊtpʊt/", "đầu ra"], ["block diagram", "/blɒk ˈdaɪəɡræm/", "sơ đồ khối"], ["molecule", "/ˈmɒlɪkjuːl/", "phân tử"]],
      meo: "Hoạt động cho mục tiêu AI và khung 3439 NLc, NLd (Phụ lục I/III). “Hệ thống AI” chỉ là tình huống giả định để tập kiểm chứng. Đã tính: 588 000 + 4 520 000 = 5 108 000 J. Nhóm khá có thể thử nhập đề vào chatbot rồi so sánh với lời giải của mình. Không có mạng vẫn dạy được."
    },

    /* ===== 11. II. Thực hành – chuẩn bị ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "II. Thực hành đo nhiệt hoá hơi riêng của nước – chuẩn bị", en: "II. Practical: measuring the specific latent heat of vaporization of water – preparation" },
      khoi: [
        { hinh: "vl12-bai06/bo-tri-thi-nghiem.svg", w: 800, h: 380,
          alt: "Sơ đồ: biến thế nguồn nối oát kế có đo thời gian, nối dây điện trở trong nhiệt lượng kế mở nắp chứa nước nóng đang sôi; nhiệt kế chỉ 100 độ C; nhiệt lượng kế đặt trên cân điện tử chỉ 0,2448 kg; hơi nước bốc lên",
          chu: { vi: "Dụng cụ: (1) biến thế nguồn, (2) oát kế có đo thời gian, (3) nhiệt kế điện tử/cảm biến, (4) nhiệt lượng kế có dây điện trở, (5) cân điện tử, dây nối, một lượng nước nóng.", en: "Apparatus: (1) power supply, (2) wattmeter with timer, (3) electronic thermometer or sensor, (4) calorimeter with a heating wire, (5) electronic balance, leads, some hot water." } },
        { ds: [
          { vi: "**Mục đích:** xác định nhiệt hoá hơi riêng của nước ở nhiệt độ sôi.", en: "**Aim:** find the specific latent heat of vaporization of water at its boiling point." },
          { vi: "**Phương án:** từ Q = Lm → cần đo nhiệt lượng Q cung cấp cho nước đang sôi (Q = P·τ, lấy từ nguồn điện qua dây điện trở) và **khối lượng nước đã hoá hơi** m (hiệu số chỉ của cân).", en: "**Plan:** from Q = Lm → measure the heat Q given to the boiling water (Q = P·τ, from the supply through the heating wire) and the **mass of water that has vaporized** m (the drop in the balance reading)." }
        ] }
      ],
      giang: [
        ["The calorimeter stands on the balance. The lid is open, so the steam can escape.", "Nhiệt lượng kế đặt trên cân. Nắp mở để hơi nước thoát ra."],
        ["The balance reading goes down as the water boils away.", "Số chỉ của cân giảm dần khi nước sôi và hoá hơi."],
        ["Heat equals power times time.", "Nhiệt lượng bằng công suất nhân thời gian."]
      ],
      hoiGV: [
        ["Why do we start with hot water, not cold water?", "Vì sao dùng nước nóng chứ không dùng nước lạnh?", "To reach boiling quickly and save time (để nhanh sôi, tiết kiệm thời gian)."],
        ["Why must the lid be open?", "Vì sao phải mở nắp?", "So the steam leaves and the mass really decreases (để hơi thoát ra, khối lượng thực sự giảm)."]
      ],
      lenh: [["Each group checks its apparatus against the list.", "Mỗi nhóm kiểm tra dụng cụ theo danh sách."]],
      tu: [["calorimeter", "/ˌkæləˈrɪmɪtə(r)/", "nhiệt lượng kế"], ["wattmeter", "/ˈwɒtmiːtə(r)/", "oát kế"], ["electronic balance", "/ɪˌlekˈtrɒnɪk ˈbæləns/", "cân điện tử"]],
      meo: "Theo SGK mục II (mục đích, dụng cụ như Bài 4 – Hình 4.1, thiết kế phương án) và tệp Word “BAI 6. NHIET_HOA_HOI_RIENG.docx” trong Drive của thầy. Sơ đồ vẽ lại, số trên màn hình chỉ minh hoạ."
    },

    /* ===== 12. Tiến hành ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "Tiến hành thí nghiệm", en: "Method" },
      khoi: [
        { ds: [
          { vi: "Đặt nhiệt lượng kế lên cân. Đổ nước nóng vào nhiệt lượng kế; xác định khối lượng nước.", en: "Put the calorimeter on the balance. Pour hot water in; find the mass of the water." },
          { vi: "Tháo nắp bình ra khỏi nhiệt lượng kế.", en: "Take the lid off the calorimeter." },
          { vi: "Nối oát kế với dây điện trở và nguồn điện.", en: "Connect the wattmeter to the heating wire and the power supply." },
          { vi: "Đặt dây điện trở vào nhiệt lượng kế sao cho toàn bộ dây chìm trong nước.", en: "Put the heating wire in the calorimeter so it is fully under water." },
          { vi: "Bật nguồn điện.", en: "Switch on the power." },
          { vi: "Đun sôi nước. Khi nước đã sôi, cứ sau 2 phút đọc công suất trên oát kế và khối lượng trên cân, ghi vào bảng.", en: "Boil the water. Once it is boiling, every 2 minutes read the power and the mass, and record them." },
          { vi: "Tắt nguồn điện.", en: "Switch off the power." }
        ], so: true },
        { p: { vi: "**An toàn:** nước sôi và hơi nước gây bỏng – không cúi mặt trên miệng bình, dùng găng tay cách nhiệt; không để dây điện tì lên cân; tắt nguồn trước khi nước cạn để dây điện trở không bị hỏng.", en: "**Safety:** boiling water and steam burn – keep your face away from the top, use heat-proof gloves; do not let the leads press on the balance; switch off before the water level gets low so the wire is not damaged." } }
      ],
      giang: [
        ["Follow the seven steps. Start timing when the water is boiling.", "Làm theo bảy bước. Bắt đầu tính giờ khi nước đã sôi."],
        ["Every two minutes, read the power and the mass.", "Cứ hai phút, đọc công suất và khối lượng."],
        ["Keep your face away from the steam.", "Giữ mặt tránh xa hơi nước."]
      ],
      hoiGV: [
        ["Why do we start recording only after the water boils?", "Vì sao chỉ bắt đầu ghi số liệu khi nước đã sôi?", "Before that, heat also raises the temperature (trước đó nhiệt còn làm tăng nhiệt độ)."],
        ["Why must the leads not touch the balance?", "Vì sao dây nối không được tì lên cân?", "They push on the balance and change the reading (làm sai số chỉ của cân)."]
      ],
      lenh: [["Wear your gloves before you touch the calorimeter.", "Đeo găng tay trước khi chạm vào nhiệt lượng kế."], ["Switch off the power when you finish.", "Tắt nguồn khi làm xong."]],
      tu: [["lid", "/lɪd/", "nắp"], ["heat-proof gloves", "/ˈhiːt pruːf ɡlʌvz/", "găng tay cách nhiệt"], ["reading", "/ˈriːdɪŋ/", "số chỉ"]],
      meo: "Các bước theo tệp Word “BAI 6. NHIET_HOA_HOI_RIENG.docx” (7 bước, đọc P và m sau mỗi 2 phút); thầy đối chiếu lại với SGK và PowerPoint KGV. Phân vai: một bạn đọc oát kế, một bạn đọc cân, một bạn ghi."
    },

    /* ===== 13. Kết quả ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "Xử lí kết quả (số liệu minh hoạ)", en: "Results (illustrative data)" },
      khoi: [
        { cot: [
          [
            { bang: {
              dau: [{ vi: "τ (s)", en: "τ (s)" }, { vi: "P (W)", en: "P (W)" }, { vi: "m (kg)", en: "m (kg)" }],
              hang: [
                [{ vi: "0", en: "0" }, { vi: "100,4", en: "100.4" }, { vi: "0,2499", en: "0.2499" }],
                [{ vi: "120", en: "120" }, { vi: "100,1", en: "100.1" }, { vi: "0,2448", en: "0.2448" }],
                [{ vi: "240", en: "240" }, { vi: "99,8", en: "99.8" }, { vi: "0,2401", en: "0.2401" }],
                [{ vi: "360", en: "360" }, { vi: "100,3", en: "100.3" }, { vi: "0,2350", en: "0.2350" }],
                [{ vi: "480", en: "480" }, { vi: "100,0", en: "100.0" }, { vi: "0,2296", en: "0.2296" }],
                [{ vi: "600", en: "600" }, { vi: "99,7", en: "99.7" }, { vi: "0,2246", en: "0.2246" }],
                [{ vi: "720", en: "720" }, { vi: "100,2", en: "100.2" }, { vi: "0,2197", en: "0.2197" }],
                [{ vi: "840", en: "840" }, { vi: "99,9", en: "99.9" }, { vi: "0,2146", en: "0.2146" }]
              ]
            } }
          ],
          [
            { hinh: "vl12-bai06/do-thi-khoi-luong.svg", w: 800, h: 400,
              alt: "Đồ thị khối lượng nước m theo thời gian τ: các điểm nằm trên một đường thẳng đi xuống từ 0,2499 kg đến 0,2146 kg trong 840 s",
              chu: { vi: "Đồ thị m – τ khi nước sôi gần như một đường thẳng đi xuống.", en: "While the water boils, the m – τ graph is almost a straight line going down." } },
            { ds: [
              { vi: "P trung bình ≈ 100 W; khối lượng hoá hơi m = 0,2499 − 0,2146 = 0,0353 kg trong τ = 840 s.", en: "Mean P ≈ 100 W; vaporized mass m = 0.2499 − 0.2146 = 0.0353 kg in τ = 840 s." },
              { vi: "**L = P·τ / m** ≈ 100 · 840 / 0,0353 ≈ **2,38·10⁶ J/kg** (lớn hơn 2,26·10⁶ khoảng 5%).", en: "**L = P·τ / m** ≈ 100 × 840 / 0.0353 ≈ **2.38×10⁶ J/kg** (about 5% above 2.26×10⁶)." },
              { vi: "Vì một phần điện năng toả ra không khí, làm nóng bình → nước nhận ít hơn P·τ → L đo được lớn hơn.", en: "Some electrical energy escapes to the air and heats the container → the water gets less than P·τ → the measured L is too big." }
            ] }
          ]
        ] }
      ],
      giang: [
        ["The mass goes down at a steady rate. The graph is a straight line.", "Khối lượng giảm đều. Đồ thị là đường thẳng."],
        ["L equals power times time divided by the mass that has boiled away.", "L bằng công suất nhân thời gian chia khối lượng nước đã hoá hơi."],
        ["Our value is a little too big because some heat is lost.", "Giá trị đo hơi lớn vì có hao phí nhiệt."]
      ],
      hoiGV: [
        ["What does the slope of the m – τ graph tell us?", "Hệ số góc của đồ thị m – τ cho biết gì?", "How fast the water vaporizes, in kg/s (tốc độ hoá hơi, kg/s)."],
        ["How can we reduce the error?", "Làm sao giảm sai số?", "Use a foam cover, avoid draughts, use many points and a best-fit line (vỏ xốp, tránh gió, dùng nhiều điểm và đường khớp nhất)."]
      ],
      lenh: [["Calculate L with your group's data.", "Tính L với số liệu của nhóm em."]],
      tu: [["slope", "/sləʊp/", "hệ số góc"], ["boil away", "/bɔɪl əˈweɪ/", "sôi cạn dần, hoá hơi đi"], ["heat loss", "/hiːt lɒs/", "hao phí nhiệt"]],
      meo: "SỐ LIỆU MINH HOẠ (không phải bảng SGK) – thầy thay bằng số liệu SGK hoặc số liệu của lớp. Đã tính lại: P trung bình 100,05 W; hai điểm đầu – cuối: 100,05 · 840 / 0,0353 ≈ 2,381·10⁶ J/kg; hồi quy tuyến tính: hệ số góc −4,211·10⁻⁵ kg/s → L = 100,05 / 4,211·10⁻⁵ ≈ 2,376·10⁶ J/kg; sai khác ≈ 5%."
    },

    /* ===== 14. Năng lực số 5.2, 3.2 ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số", en: "Period 2 · Digital skills" },
      tieu: { vi: "Hoạt động số: thí nghiệm ảo và báo cáo số", en: "Digital task: virtual lab and digital report" },
      khoi: [
        { ds: [
          { vi: "**5.2.NC1b – Thí nghiệm ảo:** mở mô phỏng PhET “States of Matter: Basics” (cài sẵn bản ngoại tuyến), chọn nước, tăng nhiệt: quan sát các phân tử rời mặt thoáng khi chuyển sang thể khí, nhiệt độ dừng ở nhiệt độ sôi.", en: "**5.2.NC1b – Virtual lab:** open the PhET simulation “States of Matter: Basics” (offline copy), choose water and add heat: watch molecules leave the surface as it becomes a gas, and the temperature stop at the boiling point." },
          { vi: "**3.2.NC1a – Báo cáo số:** nhập bảng τ – P – m vào bảng tính, vẽ đồ thị m – τ và đường xu hướng; tích hợp kết quả L, sai số, ảnh chụp mô phỏng và thông tin nồi hấp (slide 9) thành báo cáo 4–5 trang chiếu có minh chứng.", en: "**3.2.NC1a – Digital report:** type the τ – P – m table into a spreadsheet, plot m – τ with a trendline; combine L, the error, a screenshot of the simulation and the autoclave facts (slide 9) into a 4–5 slide report with evidence." }
        ], so: true },
        { p: { vi: "**AI – NLc:** so sánh mô phỏng với thí nghiệm thật: mô phỏng cho thấy điều gì mà thí nghiệm không thấy được? Thí nghiệm cho số liệu nào mà mô phỏng không cho?", en: "**AI – NLc:** compare the simulation with the real practical: what does the simulation show that the practical cannot? What numbers does the practical give that the simulation does not?" } },
        { p: { vi: "Không có máy tính: giáo viên trình chiếu mô phỏng; báo cáo làm trên giấy A3.", en: "No computers? The teacher shows the simulation; groups make the report on A3 paper." } }
      ],
      giang: [
        ["In the simulation, you can see the molecules. In the real practical, you cannot.", "Trong mô phỏng em thấy được phân tử. Trong thí nghiệm thật thì không."],
        ["Put your graph, your result and your evidence into one report.", "Đưa đồ thị, kết quả và minh chứng vào một báo cáo."]
      ],
      hoiGV: [["Can a simulation replace a real experiment? Why?", "Mô phỏng có thay được thí nghiệm thật không? Vì sao?", "No; it helps us imagine, but real data are needed to check it (không; nó giúp hình dung, nhưng cần số liệu thật để kiểm chứng)."]],
      lenh: [["Take a screenshot of the simulation for your report.", "Chụp màn hình mô phỏng cho báo cáo."]],
      tu: [["screenshot", "/ˈskriːnʃɒt/", "ảnh chụp màn hình"], ["trendline", "/ˈtrendlaɪn/", "đường xu hướng"], ["evidence", "/ˈevɪdəns/", "minh chứng"]],
      meo: "Hoạt động cho năng lực số 5.2.NC1b, 3.2.NC1a và một phần NLc (Phụ lục I/III). Mô phỏng PhET có thể tải về máy trước (bản HTML ngoại tuyến) để lớp không có mạng vẫn dùng được. Báo cáo hoàn thiện ở nhà (slide 22)."
    },

    /* ===== 15. Luyện tập: trắc nghiệm ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Nhiệt hoá hơi riêng L của một chất cho biết", en: "1. The specific latent heat of vaporization L of a substance tells us" },
          chon: [
            { vi: "nhiệt lượng làm 1 kg chất tăng thêm 1 K.", en: "the heat to warm 1 kg by 1 K." },
            { vi: "nhiệt độ sôi của chất.", en: "its boiling point." },
            { vi: "nhiệt lượng làm 1 kg chất nóng chảy.", en: "the heat to melt 1 kg." },
            { vi: "nhiệt lượng cần để 1 kg chất lỏng hoá hơi hoàn toàn ở nhiệt độ xác định.", en: "the heat to vaporize 1 kg of liquid completely at a fixed temperature." }
          ],
          dung: 3,
          giai: { vi: "Đúng định nghĩa nhiệt hoá hơi riêng.", en: "This is the definition." }
        } },
        { hoi: {
          cau: { vi: "2. Cùng một chất lỏng ở cùng điều kiện, khối lượng hoá hơi gấp đôi thì nhiệt lượng cần", en: "2. For the same liquid and conditions, if twice the mass vaporizes, the heat needed" },
          chon: [
            { vi: "không đổi.", en: "stays the same." },
            { vi: "gấp đôi.", en: "doubles." },
            { vi: "gấp bốn.", en: "is four times." },
            { vi: "giảm hai lần.", en: "halves." }
          ],
          dung: 1,
          giai: { vi: "Q = Lm tỉ lệ thuận với m.", en: "Q = Lm is proportional to m." }
        } },
        { hoi: {
          cau: { vi: "3. Nếu bỏ qua hao phí nhiệt và dùng L = P·τ/m trong thí nghiệm thực tế, L tính được thường", en: "3. If we ignore heat loss and use L = P·τ/m in a real practical, the calculated L is usually" },
          chon: [
            { vi: "nhỏ hơn giá trị thật.", en: "smaller than the true value." },
            { vi: "bằng 0.", en: "zero." },
            { vi: "lớn hơn giá trị thật.", en: "larger than the true value." },
            { vi: "không phụ thuộc công suất.", en: "independent of the power." }
          ],
          dung: 2,
          giai: { vi: "P·τ lớn hơn nhiệt lượng nước thực nhận để hoá hơi → L bị đánh giá lớn hơn.", en: "P·τ is more than the heat the water really uses to vaporize → L comes out too big." }
        } },
        { hoi: {
          cau: { vi: "4. Khi xác định L từ đồ thị m – τ, nên dùng đoạn sôi ổn định thay vì đoạn ngay sau khi bật nguồn vì", en: "4. When finding L from the m – τ graph, we use the steady boiling part, not the part just after switching on, because" },
          chon: [
            { vi: "đầu thí nghiệm không đo được khối lượng.", en: "the mass cannot be measured at the start." },
            { vi: "đoạn đầu còn có năng lượng làm nóng hệ, chưa ổn định.", en: "at the start some energy still warms the system; it is not steady yet." },
            { vi: "nhiệt độ sôi luôn tăng.", en: "the boiling point always rises." },
            { vi: "hệ số góc chỉ có ở cuối.", en: "the slope exists only at the end." }
          ],
          dung: 1,
          giai: { vi: "Lúc đầu nhiệt lượng còn làm nóng nước, bình, dây; chỉ khi sôi ổn định mới dùng Q = Lm.", en: "At first the heat also warms the water, the container and the wire; Q = Lm applies only during steady boiling." }
        } }
      ],
      giang: [["Read each question carefully and choose one answer.", "Đọc kĩ từng câu và chọn một đáp án."]],
      hoiGV: [["In question 3, how could we correct for heat loss?", "Ở câu 3, làm sao hiệu chỉnh hao phí nhiệt?", "Use the useful power H·P instead of P (dùng công suất có ích H·P)."]],
      lenh: [["Show your answer cards on three: one, two, three!", "Giơ thẻ đáp án khi thầy/cô đếm đến ba: một, hai, ba!"]],
      tu: [["steady", "/ˈstedi/", "ổn định"], ["true value", "/truː ˈvæljuː/", "giá trị thật"]],
      meo: "Theo tệp Word “BAI 6. NHIET_HOA_HOI_RIENG.docx” trong Drive của thầy (Đề ôn tập số 01, Câu 5, 6, 8, 12; đáp án D, B, C, D – đã sắp lại phương án và kiểm tra)."
    },

    /* ===== 16. Luyện tập: trả lời ngắn ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: câu hỏi trả lời ngắn", en: "Exercises: short-answer questions" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Câu 1.** Ấm điện có công suất có ích 1 000 W đun nước đang sôi. Sau 5 phút, khối lượng nước giảm bao nhiêu kg? (L = 2,26·10⁶ J/kg)", en: "**Question 1.** An electric kettle with a useful power of 1 000 W heats boiling water. After 5 minutes, how much mass (kg) is lost? (L = 2.26×10⁶ J/kg)" } },
            { p: { vi: "m = P·τ / L = 1 000 · 300 / 2,26·10⁶ ≈ **0,13 kg**.", en: "m = P·τ / L = 1 000 × 300 / 2.26×10⁶ ≈ **0.13 kg**." } },
            { p: { vi: "**Câu 2.** 0,08 kg hơi nước ở 100 °C ngưng tụ hoàn toàn rồi nước ngưng nguội xuống 30 °C. Tính nhiệt lượng toả ra (kJ). (c = 4 200 J/kg.K)", en: "**Question 2.** 0.08 kg of steam at 100 °C condenses completely and the water cools to 30 °C. Find the heat given out (kJ). (c = 4 200 J/kg·K)" } },
            { p: { vi: "Q = Lm + mcΔT = 0,08 · 2,26·10⁶ + 0,08 · 4 200 · 70 = 180 800 + 23 520 = 204 320 J ≈ **204,3 kJ**.", en: "Q = Lm + mcΔT = 0.08 × 2.26×10⁶ + 0.08 × 4 200 × 70 = 180 800 + 23 520 = 204 320 J ≈ **204.3 kJ**." } }
          ],
          [
            { p: { vi: "**Câu 3.** Đun 0,5 kg nước từ 25 °C bằng nguồn 900 W, hiệu suất 75%, trong 900 s. Tính khối lượng nước hoá hơi (kg).", en: "**Question 3.** 0.5 kg of water at 25 °C is heated by a 900 W source with 75% efficiency for 900 s. Find the mass of water that vaporizes (kg)." } },
            { ds: [
              { vi: "Năng lượng có ích: 0,75 · 900 · 900 = 607 500 J.", en: "Useful energy: 0.75 × 900 × 900 = 607 500 J." },
              { vi: "Đun đến 100 °C: 0,5 · 4 200 · 75 = 157 500 J (đủ để sôi).", en: "Warming to 100 °C: 0.5 × 4 200 × 75 = 157 500 J (enough to boil)." },
              { vi: "Còn lại cho hoá hơi: 450 000 J → m = 450 000 / 2,26·10⁶ ≈ **0,199 kg**.", en: "Left for vaporizing: 450 000 J → m = 450 000 / 2.26×10⁶ ≈ **0.199 kg**." }
            ], so: true }
          ]
        ] }
      ],
      giang: [
        ["Change minutes into seconds first.", "Đổi phút ra giây trước."],
        ["In question 3, check that the water reaches 100 degrees before it boils away.", "Ở câu 3, kiểm tra nước đã lên tới 100 độ trước khi hoá hơi."]
      ],
      hoiGV: [["In question 3, what if the useful energy were only 100 000 J?", "Ở câu 3, nếu năng lượng có ích chỉ 100 000 J thì sao?", "Less than 157 500 J: the water does not boil, no water vaporizes in this model (chưa sôi, không có nước hoá hơi theo mô hình này)."]],
      lenh: [["Work in pairs. Write the final answer with its unit.", "Làm theo cặp. Ghi đáp số có đơn vị."]],
      tu: [["efficiency", "/ɪˈfɪʃnsi/", "hiệu suất"], ["useful energy", "/ˈjuːsfl ˈenədʒi/", "năng lượng có ích"]],
      meo: "Câu 1 theo câu hỏi tự kiểm tra của trang bài học; Câu 2, 3 theo tệp Word “BAI 6. NHIET_HOA_HOI_RIENG.docx” (Đề 01, trả lời ngắn Câu 4, 1). Đã tính lại: 0,1327 kg; 204 320 J; 0,1991 kg."
    },

    /* ===== 17. Luyện tập: hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Công thức tính nhiệt lượng làm chất lỏng hoá hơi hoàn toàn ở nhiệt độ không đổi là", en: "The formula for the heat to vaporize a liquid completely at a constant temperature is" },
              chon: ["Q = mcΔT", "Q = λm", "Q = Lm", "Q = UIt"], dung: 2,
              dap: { vi: "Q = Lm.", en: "Q = Lm." } },
            { cau: { vi: "Đơn vị của nhiệt hoá hơi riêng là", en: "The unit of specific latent heat of vaporization is" },
              chon: ["J/K", "J/kg", "J/(kg.K)", "W"], dung: 1,
              dap: { vi: "J/kg.", en: "J/kg." } },
            { cau: { vi: "Nhiệt lượng làm 0,2 kg nước ở 100 °C hoá hơi hoàn toàn là (L = 2,26·10⁶ J/kg)", en: "The heat to vaporize 0.2 kg of water at 100 °C completely is (L = 2.26×10⁶ J/kg)" },
              chon: ["4,52·10⁵ J / 4.52×10⁵ J", "4,52·10⁶ J / 4.52×10⁶ J", "1,13·10⁷ J / 1.13×10⁷ J", "2,26·10⁵ J / 2.26×10⁵ J"], dung: 0,
              dap: { vi: "Q = 2,26·10⁶ · 0,2 = 4,52·10⁵ J.", en: "Q = 2.26×10⁶ × 0.2 = 4.52×10⁵ J." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "Nhiệt lượng làm 2 kg rượu ở 78 °C hoá hơi hoàn toàn là (L = 0,857·10⁶ J/kg)", en: "The heat to vaporize 2 kg of alcohol at 78 °C completely is (L = 0.857×10⁶ J/kg)" },
              chon: ["0,43·10⁶ J / 0.43×10⁶ J", "1,71·10⁶ J / 1.71×10⁶ J", "4,52·10⁶ J / 4.52×10⁶ J", "0,857·10⁶ J / 0.857×10⁶ J"], dung: 1,
              dap: { vi: "Q = 0,857·10⁶ · 2 ≈ 1,71·10⁶ J.", en: "Q = 0.857×10⁶ × 2 ≈ 1.71×10⁶ J." } },
            { cau: { vi: "Trong thí nghiệm đo L, khối lượng m trong L = P·τ/m là", en: "In the practical, the mass m in L = P·τ/m is" },
              chon: ["khối lượng nước ban đầu / the starting mass of water", "khối lượng nước đã hoá hơi / the mass of water that vaporized", "khối lượng bình / the mass of the container", "khối lượng nước còn lại / the mass of water left"], dung: 1,
              dap: { vi: "Khối lượng nước đã hoá hơi = hiệu số chỉ của cân trước và sau.", en: "The vaporized mass = the drop in the balance reading." } },
            { cau: { vi: "Nhiệt hoá hơi riêng của nước ở 50 °C so với ở 100 °C thì", en: "Compared with 100 °C, L of water at 50 °C is" },
              chon: ["lớn hơn / larger", "nhỏ hơn / smaller", "bằng nhau / the same", "bằng 0 / zero"], dung: 0,
              dap: { vi: "Lớn hơn: 2,39·10⁶ J/kg so với 2,26·10⁶ J/kg.", en: "Larger: 2.39×10⁶ J/kg compared with 2.26×10⁶ J/kg." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Nhiệt hoá hơi riêng của nước là 2,26 nhân 10 mũ 6 jun trên kilôgam.”", en: "Read aloud in English: the specific latent heat of vaporization of water." },
              dap: { vi: "“The specific latent heat of vaporization of water is two point two six times ten to the six joules per kilogram.”", en: "“The specific latent heat of vaporization of water is two point two six times ten to the six joules per kilogram.”" } }
          ]
        } }
      ],
      giang: [["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."]],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have ten seconds to discuss.", "Các em có mười giây để bàn."]],
      tu: [["ethanol", "/ˈeθənɒl/", "etanol (cồn)"]],
      meo: "Câu hỏi soạn theo SGK (Bảng 6.1, Q = Lm) và tệp Word đề ôn tập Bài 6 (đơn vị J/kg). Đã tính lại: 4,52·10⁵ J; 1,714·10⁶ J."
    },

    /* ===== 18. Vận dụng ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: giải thích hiện tượng", en: "Application: explain these" },
      khoi: [
        { ds: [
          { vi: "Vì sao muốn làm muối nhanh, người ta chọn ngày nắng to, có gió và trải nước biển thành lớp mỏng?", en: "Why do salt makers choose hot, windy days and spread sea water in thin layers?" },
          { vi: "Vì sao sau khi tắm biển lên bờ, đứng trước gió ta thấy lạnh?", en: "Why do we feel cold in the wind after swimming in the sea?" },
          { vi: "Vì sao nồi hấp tiệt trùng dùng hơi nước áp suất cao chứ không chỉ luộc dụng cụ trong nước sôi?", en: "Why does an autoclave use high-pressure steam, not just boiling water?" }
        ], so: true },
        { p: { vi: "**Gợi ý:** sự bay hơi cần nhận nhiệt (Q = Lm); nhiệt độ cao, gió, diện tích mặt thoáng lớn làm bay hơi nhanh; hơi nước áp suất cao có nhiệt độ cao hơn 100 °C và toả nhiệt hoá hơi khi ngưng tụ.", en: "**Hints:** evaporation needs heat (Q = Lm); high temperature, wind and a large surface make it faster; high-pressure steam is hotter than 100 °C and gives out latent heat when it condenses." } }
      ],
      giang: [
        ["Sea water evaporates in the sun and leaves the salt behind.", "Nước biển bay hơi dưới nắng và để lại muối."],
        ["When water evaporates from your skin, it takes heat from you.", "Khi nước bay hơi khỏi da, nó lấy nhiệt của em."]
      ],
      hoiGV: [["Find one more example of vaporization at home.", "Tìm thêm một ví dụ về sự hoá hơi ở nhà.", "Drying clothes, a clay water jar keeping water cool (phơi quần áo, lu đất giữ nước mát)."]],
      lenh: [["Discuss in groups and present one answer.", "Thảo luận nhóm và trình bày một câu."]],
      tu: [["salt field", "/sɔːlt fiːld/", "ruộng muối"], ["surface area", "/ˈsɜːfɪs ˈeəriə/", "diện tích mặt thoáng"], ["windy", "/ˈwɪndi/", "có gió"]],
      meo: "Theo phụ lục (sự bay hơi của nước biển, ứng dụng trong nồi hấp tiệt trùng) và SGK. Ví dụ tắm biển gần gũi với học sinh Phú Quốc."
    },

    /* ===== 19. Củng cố: ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["specific latent heat of vaporization", "nhiệt hoá hơi riêng"],
            ["boiling point", "nhiệt độ sôi"],
            ["evaporation", "sự bay hơi"],
            ["condensation", "sự ngưng tụ"],
            ["steam", "hơi nước"],
            ["autoclave", "nồi hấp tiệt trùng"],
            ["air conditioner", "máy điều hoà nhiệt độ"],
            ["electronic balance", "cân điện tử"],
            ["virtual lab", "phòng thí nghiệm ảo"],
            ["input", "đầu vào"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Match the cards.", "Cùng ôn từ mới. Ghép các thẻ."]],
      hoiGV: [["Is evaporation the same as boiling?", "Bay hơi có giống sôi không?", "No; both are vaporization, but boiling happens at the boiling point inside the liquid (không; đều là hoá hơi, nhưng sôi xảy ra ở nhiệt độ sôi, trong lòng chất lỏng)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 20. Củng cố: đúng/sai ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Trong khi nước sôi ổn định, nhiệt độ của nước tăng đều.", en: "While water boils steadily, its temperature keeps rising.", dung: false,
              giai: { vi: "Sai: nhiệt độ gần như không đổi ở nhiệt độ sôi.", en: "False: it stays almost constant at the boiling point." } },
            { vi: "Hơi nước ngưng tụ toả ra nhiệt lượng Lm.", en: "Condensing steam gives out heat Lm.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Muốn tính nhiệt lượng toả ra khi hơi nước ngưng tụ rồi nguội đi, chỉ cần tính mcΔT.", en: "To find the heat given out when steam condenses and then cools, we only need mcΔT.", dung: false,
              giai: { vi: "Sai: thiếu phần Lm khi ngưng tụ.", en: "False: the Lm part for condensing is missing." } },
            { vi: "Để làm 1 kg nước ở 100 °C hoá hơi cần nhiều nhiệt hơn làm tan 1 kg nước đá ở 0 °C.", en: "Vaporizing 1 kg of water at 100 °C needs more heat than melting 1 kg of ice at 0 °C.", dung: true,
              giai: { vi: "Đúng: 2,26·10⁶ J > 3,34·10⁵ J.", en: "True: 2.26×10⁶ J > 3.34×10⁵ J." } },
            { vi: "Trong thí nghiệm đo L, nên lấy nhiều điểm và vẽ đường thẳng khớp nhất thay vì chỉ dùng hai điểm.", en: "In the practical, we should use many points and a best-fit line, not just two points.", dung: true,
              giai: { vi: "Đúng: giảm ảnh hưởng của sai số ngẫu nhiên.", en: "True: it reduces random errors." } },
            { vi: "Kết quả dự báo của một hệ thống AI luôn đúng, không cần kiểm tra.", en: "An AI system's prediction is always right and never needs checking.", dung: false,
              giai: { vi: "Sai: cần kiểm tra bằng công thức vật lí và số đo thực.", en: "False: check it with physics formulas and real measurements." } }
          ]
        } }
      ],
      giang: [["Listen and decide: true or false?", "Nghe và quyết định: đúng hay sai?"]],
      hoiGV: [["Correct the false statements.", "Sửa lại các câu sai.", "See the explanations (xem phần giải thích)."]],
      lenh: [["You have fifteen seconds for each statement.", "Mỗi câu có mười lăm giây."]],
      tu: [["random error", "/ˈrændəm ˈerə(r)/", "sai số ngẫu nhiên"]],
      meo: "Trò chơi củng cố; câu 3 và câu 5 theo phần đúng/sai của tệp Word đề ôn tập Bài 6 (Đề 01, Câu 3c, 4a); các câu còn lại tổng hợp từ bài."
    },

    /* ===== 21. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Nhiệt hoá hơi riêng L của một chất lỏng là nhiệt lượng cần để làm 1 kg chất lỏng đó hoá hơi hoàn toàn ở một nhiệt độ xác định. Đơn vị J/kg.", en: "The specific latent heat of vaporization L of a liquid is the heat needed to vaporize 1 kg of it completely at a fixed temperature. Unit J/kg." },
          { vi: "Nhiệt lượng làm chất lỏng hoá hơi hoàn toàn ở nhiệt độ không đổi: Q = Lm. Nước: L ≈ 2,26·10⁶ J/kg ở 100 °C.", en: "The heat to vaporize a liquid completely at constant temperature: Q = Lm. Water: L ≈ 2.26×10⁶ J/kg at 100 °C." },
          { vi: "Đo L của nước: đun nước đang sôi bằng dây điện trở, đo P, τ và khối lượng nước đã hoá hơi m: L = P·τ/m.", en: "Measuring L of water: heat boiling water with a wire, measure P, τ and the vaporized mass m: L = P·τ/m." },
          { vi: "Kiểm tra kết quả mô phỏng, dự báo của AI bằng công thức vật lí và số đo thực.", en: "Check AI simulations and predictions with physics formulas and real measurements." }
        ] },
        { p: { vi: "Quay lại khởi động: bỏng hơi nước nặng hơn vì hơi nước ngưng tụ trên da toả thêm nhiệt hoá hơi rất lớn.", en: "Back to the warm-up: steam burns are worse because condensing steam gives the skin a very large extra amount of latent heat." } }
      ],
      giang: [["Let's sum up. Remember: Q equals L m.", "Cùng tổng kết. Nhớ: Q bằng L m."]],
      hoiGV: [["Name the three “specific” quantities in this chapter.", "Kể tên ba đại lượng “riêng” trong chương này.", "c, λ, L (nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hoá hơi riêng)."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Tóm tắt theo SGK và trang bài học. Gọi lại câu hỏi khởi động. Câu hỏi về c, λ, L chuẩn bị cho Bài 7 (bài tập về vật lí nhiệt)."
    },

    /* ===== 22. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Ôn tập kiến thức; làm bài tập sách bài tập và đề luyện tập Bài 6 trên trang.", en: "Review the lesson; do the workbook exercises and the Lesson 6 practice test on the website." },
          { vi: "**Báo cáo số (3.2.NC1a, 5.2.NC1b, 1.1.NC1b):** hoàn thiện báo cáo nhóm: bảng số liệu, đồ thị m – τ, kết quả L và sai số, ảnh mô phỏng, thông tin nồi hấp có ghi nguồn.", en: "**Digital report (3.2.NC1a, 5.2.NC1b, 1.1.NC1b):** finish the group report: data table, m – τ graph, L and the error, a simulation screenshot, autoclave facts with sources." },
          { vi: "**AI (NLc, NLd):** vẽ sơ đồ khối (đầu vào – mô hình – đầu ra – kiểm tra) của một hệ thống AI dự báo điện năng cho máy điều hoà hoặc nồi hấp; nêu cách kiểm tra kết quả.", en: "**AI (NLc, NLd):** draw a block diagram (inputs – model – output – check) of an AI system that predicts the energy for an air conditioner or an autoclave; say how you would check its result." },
          { vi: "Chuẩn bị Bài 7. Bài tập về vật lí nhiệt: ôn lại Bài 1–6 và lập bảng hệ thống công thức.", en: "Prepare Lesson 7. Problems on thermal physics: review Lessons 1–6 and make a table of formulas." }
        ], so: true }
      ],
      giang: [["For homework, finish your report and your block diagram.", "Bài về nhà: hoàn thiện báo cáo và sơ đồ khối."], ["Next time we solve problems on the whole chapter.", "Buổi sau ta giải bài tập cả chương."]],
      hoiGV: [["Which formulas will you put in your table?", "Em sẽ đưa những công thức nào vào bảng?", "ΔU = A + Q, Q = mcΔT, Q = λm, Q = Lm, T = t + 273."]],
      lenh: [["Submit your report before the next lesson.", "Nộp báo cáo trước buổi học sau."]],
      tu: [["submit", "/səbˈmɪt/", "nộp"], ["formula", "/ˈfɔːmjələ/", "công thức"]],
      meo: "Sản phẩm đáp ứng năng lực số 3.2.NC1a, 5.2.NC1b, 1.1.NC1b và NLc, NLd (Phụ lục I/III). Bảng hệ thống công thức là chuẩn bị cho năng lực số 1.3.NC1b của Bài 7."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 7. Bài tập về vật lí nhiệt.", en: "See you in Lesson 7. Problems on thermal physics." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
