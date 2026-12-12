/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 2 Các qui tắc an toàn trong phòng thực hành Vật lý.pptx" (Google Drive) –
     đã đọc phần chữ: tai nạn trong phòng thí nghiệm (khởi động), Phiếu học tập 1–7 (thiết bị điện, nhiệt, quang; thao tác
     nguy hiểm; ampe kế; đồng hồ đa năng; nguy cơ cháy nổ), thảo luận hình phòng thí nghiệm, III. Quy tắc an toàn,
     biển cảnh báo và thiết bị bảo hộ, nhiệm vụ về nhà. Hình trong PowerPoint bị mất → mô tả bằng lời, dùng lại hình
     của trang bài học và vẽ thêm hình đồng hồ đa năng.
   - Đầu PowerPoint Bài 3 của thầy có phần ôn Bài 2 (biển báo, tình huống) → dùng cho trò Hộp quà.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 2;
     năng lực số 4.1.NC1a, 4.3.NC1a, 2.5.NC1a; mục tiêu tích hợp AI; khung 3439 NLb, NLa.
   - Trang bài học bai/vl10-b02-an-toan-thuc-hanh.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b02-bien-bao.svg, ../bai/hinh/vl10-b02-ki-hieu-dien.svg (chữ tiếng Việt);
   hình mới vl10-bai02/dong-ho-da-nang.svg (đồng hồ đa năng kiểu chung, không phải Hình 2.6 SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học.
   Thầy/cô nên kiểm tra lại:
   - Khởi động: PowerPoint có 2 tin tai nạn ở trường học (tên trường, năm); slide không ghi tên trường – thầy/cô chiếu
     ảnh, tin trong PowerPoint nếu muốn.
   - Hình đồng hồ đa năng vẽ theo kiểu thông dụng (OFF, DCV, ACV, DCA, Ω; lỗ 10A, COM, VΩmA); PowerPoint mô tả đồng
     hồ ở Hình 2.6 SGK (“vặn núm sang phải đo dòng điện, sang trái đo hiệu điện thế”) – vị trí núm có thể khác.
   - Ampe kế ở Phiếu 5: giới hạn đo 3 A theo PowerPoint (Hình 2.5 SGK). */
window.BAI_GIANG = {
  ma: "vl10-bai02",
  tomTat: "../#/bai/bai-2-cac-quy-tac-an-toan-trong-phong-thuc-hanh-vat-li",
  tieuDe: { vi: "Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí", en: "Lesson 2. Safety rules in the physics laboratory" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương I. Mở đầu", en: "Chapter 1. Introduction" },
      tieu: { vi: "Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí", en: "Lesson 2. Safety rules in the physics laboratory" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 1 tiết · Tuần 2 (theo kế hoạch giáo dục)", en: "Time: 1 period · Week 2 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn Lesson 2: safety rules in the physics laboratory.", "Chào cả lớp. Hôm nay chúng ta học Bài 2: Các quy tắc an toàn trong phòng thực hành Vật lí."],
        ["Safety comes first. A small mistake in the lab can hurt you or your friends.", "An toàn là trên hết. Một sơ suất nhỏ trong phòng thực hành có thể làm em hoặc bạn bè bị thương."]
      ],
      lenh: [["Open your textbooks to Lesson 2, please.", "Các em mở sách đến Bài 2."]],
      tu: [["safety", "/ˈseɪfti/", "an toàn"], ["laboratory (lab)", "/ləˈbɒrətri/", "phòng thí nghiệm, phòng thực hành"], ["rule", "/ruːl/", "quy tắc"]],
      meo: "Bài 1 tiết (Phụ lục III: tuần 2). Tiến trình: khởi động (2–3 phút) → I. An toàn khi sử dụng thiết bị (Phiếu 1–3) → II. Nguy cơ mất an toàn (Phiếu 4–7) → III. Quy tắc an toàn, biển báo, bảo hộ → năng lực số/AI → luyện tập → tổng kết (slide 1–15; slide 16 là phần thêm). Nếu thiếu giờ: Phiếu 2, 3 cho nhóm trình bày nhanh 1 phút/nhóm; slide 13 giao đọc ở nhà. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Nắm vững quy tắc an toàn khi dùng thiết bị điện, nhiệt, thuỷ tinh và quang học.", en: "Know the safety rules for electrical, heating, glass and optical equipment." },
          { vi: "Hiểu các nguy cơ gây mất an toàn cho người dùng và nguy cơ làm hỏng thiết bị đo nhạy cảm.", en: "Understand the dangers to users and the risks of damaging sensitive measuring instruments." },
          { vi: "Nắm được các quy định, quy tắc an toàn chung trong phòng thực hành.", en: "Know the general safety rules in the laboratory." }
        ], so: true },
        { p: { vi: "**Năng lực**: trao đổi về an toàn, phối hợp nhóm kiểm tra thiết bị và xử lí tình huống giả định; hiểu ý nghĩa biển cảnh báo; dùng đúng thiết bị bảo hộ; bảo vệ bản thân và cộng đồng.", en: "**Skills**: discuss safety; work in groups to check equipment and deal with imaginary situations; understand warning signs; use protective equipment correctly; protect yourself and others." } },
        { p: { vi: "**Phẩm chất**: nghiêm túc, kỉ luật, cẩn thận; có trách nhiệm bảo quản tài sản chung; trung thực báo cáo sự cố, hỏng hóc cho giáo viên.", en: "**Attitudes**: be serious, disciplined and careful; look after school property; honestly report accidents and damage to the teacher." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["If you break something, tell the teacher at once. Honesty keeps everyone safe.", "Nếu làm hỏng thứ gì, hãy báo ngay cho giáo viên. Trung thực giúp mọi người an toàn."]
      ],
      hoiGV: [["Why should you report a broken thermometer at once?", "Vì sao phải báo ngay khi làm vỡ nhiệt kế?", "Mercury is poisonous; others could get hurt (thuỷ ngân độc, người khác có thể bị thương)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["equipment", "/ɪˈkwɪpmənt/", "thiết bị"], ["risk", "/rɪsk/", "nguy cơ, rủi ro"], ["report", "/rɪˈpɔːt/", "báo cáo"]],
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
            [{ vi: "4.1.NC1a", en: "4.1.NC1a" }, { vi: "Bảo vệ thiết bị số và dữ liệu trong phòng thí nghiệm; hiểu rủi ro và biện pháp an toàn, bảo mật.", en: "Protect digital devices and data in the lab; know the risks and the safety and security measures." }],
            [{ vi: "4.3.NC1a", en: "4.3.NC1a" }, { vi: "Tránh rủi ro cho sức khoẻ thể chất, tinh thần khi dùng công nghệ số và thiết bị đo.", en: "Avoid risks to your physical and mental health when you use digital technology and measuring devices." }],
            [{ vi: "2.5.NC1a", en: "2.5.NC1a" }, { vi: "Ứng xử đúng mực khi trao đổi về an toàn trên môi trường số.", en: "Behave properly when you discuss safety online." }],
            [{ vi: "AI · NLb", en: "AI · NLb" }, { vi: "Nhận ra công cụ AI, thiết bị hiện đại vi phạm chuẩn mực đạo đức/an toàn; hiểu trách nhiệm của con người khi vận hành hệ thống tự động.", en: "Spot AI tools or modern lab devices that break ethical or safety rules; understand people's responsibility when running automatic systems." }],
            [{ vi: "NLa", en: "NLa" }, { vi: "Đưa yếu tố nhân văn và an toàn vào việc dùng công cụ công nghệ cao.", en: "Put people and safety first when using high-tech tools." }]
          ]
        } }
      ],
      giang: [
        ["Today's lab has digital devices too: sensors, data loggers and laptops.", "Phòng thực hành ngày nay có cả thiết bị số: cảm biến, bộ thu thập dữ liệu và máy tính xách tay."],
        ["We must keep both people and data safe.", "Chúng ta phải giữ an toàn cho cả con người và dữ liệu."]
      ],
      hoiGV: [["Name a digital device you might use in a physics lab.", "Kể tên một thiết bị số em có thể dùng trong phòng thực hành vật lí.", "A sensor, a digital timer, a laptop, a phone camera… (cảm biến, đồng hồ hiện số, máy tính…)."]],
      tu: [["data logger", "/ˈdeɪtə ˈlɒɡə(r)/", "bộ thu thập dữ liệu"], ["security", "/sɪˈkjʊərəti/", "bảo mật"], ["ethics", "/ˈeθɪks/", "đạo đức"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLb, NLa). Thực hiện ở slide 13 (thiết bị số, AI trong phòng thí nghiệm) và nhiệm vụ về nhà (slide 15)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Tai nạn trong phòng thí nghiệm – vì sao?", en: "Accidents in the lab – why do they happen?" },
      khoi: [
        { p: { vi: "Đã có học sinh bị bỏng khi làm thí nghiệm ở trường học. Theo em, nguyên nhân có thể là gì?", en: "Some students have been burnt during experiments at school. What could be the causes?" } },
        { p: { vi: "**Hãy kể tên một số thiết bị thí nghiệm mà em biết.**", en: "**Name some laboratory equipment you know.**" } },
        { bang: {
          dau: [{ vi: "Nhóm thiết bị", en: "Type" }, { vi: "Ví dụ", en: "Examples" }],
          hang: [
            [{ vi: "Thiết bị điện", en: "Electrical" }, { vi: "Nguồn điện, máy biến áp, ampe kế, vôn kế, đồng hồ đa năng", en: "Power supply, transformer, ammeter, voltmeter, multimeter" }],
            [{ vi: "Thiết bị quang", en: "Optical" }, { vi: "Đèn chiếu sáng, thấu kính, gương, màn ảnh", en: "Lamp, lens, mirror, screen" }],
            [{ vi: "Thiết bị nhiệt, thuỷ tinh", en: "Heating and glass" }, { vi: "Đèn cồn, nhiệt kế, ống nghiệm, cốc thuỷ tinh chịu nhiệt", en: "Spirit lamp, thermometer, test tube, heat-resistant beaker" }]
          ]
        } }
      ],
      giang: [
        ["Accidents can happen in a school lab.", "Tai nạn có thể xảy ra trong phòng thực hành ở trường."],
        ["Most accidents happen because people do not follow the rules.", "Phần lớn tai nạn xảy ra vì không tuân thủ quy tắc."],
        ["Let's name the equipment we use in a physics lab.", "Hãy kể tên các thiết bị dùng trong phòng thực hành vật lí."]
      ],
      hoiGV: [
        ["What could cause a burn in the lab?", "Điều gì có thể gây bỏng trong phòng thí nghiệm?", "A spirit lamp, hot water, hot glass… (đèn cồn, nước nóng, cốc nóng…)."],
        ["Have you ever used a spirit lamp?", "Em đã từng dùng đèn cồn chưa?", "Yes / No (có / chưa)."]
      ],
      lenh: [["Work in pairs. Write down three pieces of equipment in one minute.", "Làm theo cặp. Viết ba thiết bị trong một phút."]],
      tu: [["accident", "/ˈæksɪdənt/", "tai nạn"], ["burn", "/bɜːn/", "bỏng; làm bỏng"], ["spirit lamp", "/ˈspɪrɪt læmp/", "đèn cồn"], ["transformer", "/trænsˈfɔːmə(r)/", "máy biến áp"]],
      meo: "Theo PowerPoint của thầy, slide “Một số vụ tai nạn trong phòng thí nghiệm” (2 tin học sinh bị bỏng) và “Hãy kể tên một số thiết bị thí nghiệm mà em biết?” (thiết bị điện, quang, đèn cồn – ống nghiệm). Chiếu ảnh tin tức trong PowerPoint của thầy nếu muốn."
    },

    /* ===== 5. I.1 Thiết bị điện (Phiếu 1) ===== */
    {
      phut: 4,
      hd: { vi: "I. An toàn khi sử dụng thiết bị thí nghiệm", en: "I. Using laboratory equipment safely" },
      tieu: { vi: "Phiếu học tập 1: Thiết bị điện", en: "Worksheet 1: Electrical equipment" },
      khoi: [
        { cot: [
          [ { bang: {
              dau: [{ vi: "", en: "" }, { vi: "Máy biến áp", en: "Transformer" }, { vi: "Bộ chuyển đổi điện áp", en: "Voltage converter" }],
              hang: [
                [{ vi: "Chức năng", en: "Job" }, { vi: "Biến đổi điện áp, **chỉ** với điện áp xoay chiều", en: "Changes voltage, **only** alternating (AC)" }, { vi: "Biến đổi điện áp, dùng với cả một chiều và xoay chiều", en: "Changes voltage, for both DC and AC" }],
                [{ vi: "Ví dụ thông số", en: "Example rating" }, { vi: "— (xem nhãn trên máy)", en: "— (read the label)" }, { vi: "Đầu vào (input) 220 V → đầu ra (output) 110 V", en: "Input 220 V → output 110 V" }]
              ]
            } } ],
          [ { p: { vi: "**Nguy cơ mất an toàn, hỏng thiết bị:**", en: "**Dangers and damage:**" } },
            { ds: [
              { vi: "Để thiết bị gần nước, hoá chất, ánh nắng, vật dễ cháy nổ.", en: "Keeping devices near water, chemicals, sunlight or things that can burn or explode." },
              { vi: "Dây cắm lỏng lẻo → phóng tia lửa điện, chập điện.", en: "Loose plugs → sparks and short circuits." },
              { vi: "Dùng quá công suất → tổn hao điện năng, giảm tuổi thọ thiết bị.", en: "Using more than the rated power → wasted energy and a shorter life for the device." },
              { vi: "Máy biến áp: đặt núm điều chỉnh điện áp ở mức **thấp nhất** rồi tăng dần.", en: "Transformer: set the voltage knob to the **lowest** value first, then increase it slowly." }
            ] } ]
        ] },
        { ghiNho: [{ vi: "Quan sát kĩ kí hiệu và nhãn thông số trên thiết bị để dùng đúng chức năng, yêu cầu kĩ thuật.", en: "Read the symbols and the rating label carefully, so you use the device for the right job and in the right way." }] }
      ],
      giang: [
        ["Look at the label: input two hundred and twenty volts, output one hundred and ten volts.", "Nhìn nhãn: đầu vào 220 vôn, đầu ra 110 vôn."],
        ["A transformer only works with alternating current.", "Máy biến áp chỉ hoạt động với dòng điện xoay chiều."],
        ["Always start with the lowest voltage, then turn it up slowly.", "Luôn bắt đầu ở điện áp thấp nhất, rồi tăng từ từ."]
      ],
      hoiGV: [
        ["What is the output voltage of this converter?", "Điện áp đầu ra của bộ chuyển đổi này là bao nhiêu?", "110 V."],
        ["Why is a loose plug dangerous?", "Vì sao dây cắm lỏng lại nguy hiểm?", "It can make sparks and cause a short circuit (gây tia lửa điện, chập điện)."]
      ],
      lenh: [["Work in groups of four. Complete Worksheet 1.", "Nhóm bốn bạn. Hoàn thành Phiếu học tập 1."]],
      tu: [["input", "/ˈɪnpʊt/", "đầu vào"], ["output", "/ˈaʊtpʊt/", "đầu ra"], ["short circuit", "/ˌʃɔːt ˈsɜːkɪt/", "chập mạch, đoản mạch"], ["spark", "/spɑːk/", "tia lửa điện"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập 1 (4 câu: điện áp đầu ra; chức năng, giống – khác của máy biến áp và thiết bị biến đổi điện áp; bộ chuyển đổi dùng điện áp bao nhiêu; nguy cơ mất an toàn) và đáp án từng slide. Ô trống trong bảng: PowerPoint không ghi thông số máy biến áp."
    },

    /* ===== 6. I.2 Nhiệt và thuỷ tinh (Phiếu 2) ===== */
    {
      phut: 3,
      hd: { vi: "I. An toàn khi sử dụng thiết bị thí nghiệm", en: "I. Using laboratory equipment safely" },
      tieu: { vi: "Phiếu học tập 2: Thiết bị nhiệt và thuỷ tinh", en: "Worksheet 2: Heating and glass equipment" },
      khoi: [
        { bang: {
          dau: [{ vi: "Dụng cụ", en: "Equipment" }, { vi: "Đặc điểm", en: "Features" }, { vi: "Cần chú ý", en: "Be careful" }],
          hang: [
            [{ vi: "Nhiệt kế", en: "Thermometer" }, { vi: "Thuỷ tinh, dễ vỡ; chứa thuỷ ngân hoặc rượu", en: "Glass, breaks easily; contains mercury or alcohol" }, { vi: "Không làm rơi, vỡ – **thuỷ ngân rất độc**", en: "Do not drop or break it – **mercury is very poisonous**" }],
            [{ vi: "Bình thuỷ tinh chịu nhiệt", en: "Heat-resistant glass flask" }, { vi: "Chịu được nhiệt độ rất cao", en: "Can stand very high temperatures" }, { vi: "Không cầm trực tiếp bằng tay khi đang nóng", en: "Do not hold it with bare hands when it is hot" }],
            [{ vi: "Đèn cồn", en: "Spirit lamp" }, { vi: "Bầu thuỷ tinh đựng cồn, bấc sợi bông, nắp chụp", en: "Glass bottle of alcohol, cotton wick, cap" }, { vi: "Không kéo bấc quá dài; **không thổi tắt** (lửa bùng to hơn) – **đậy nắp** để tắt", en: "Don't pull the wick too long; **never blow it out** (the flame can flare up) – **put the cap on** to put it out" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Cách tắt đèn cồn an toàn là", en: "The safe way to put out a spirit lamp is to" },
          chon: [{ vi: "Đậy nắp đèn", en: "Put the cap on" }, { vi: "Thổi mạnh", en: "Blow on it hard" }, { vi: "Đổ nước vào", en: "Pour water on it" }],
          dung: 0,
          giai: { vi: "Đậy nắp làm ngọn lửa thiếu không khí và tắt.", en: "The cap cuts off the air, so the flame goes out." }
        } }
      ],
      giang: [
        ["A thermometer is made of glass. Some thermometers contain mercury, which is poisonous.", "Nhiệt kế làm bằng thuỷ tinh. Một số nhiệt kế chứa thuỷ ngân, là chất độc."],
        ["Never blow out a spirit lamp. Put the cap on.", "Không bao giờ thổi tắt đèn cồn. Hãy đậy nắp lại."]
      ],
      hoiGV: [["Why should you not hold a hot flask with your bare hands?", "Vì sao không cầm bình đang nóng bằng tay không?", "You can get burnt (có thể bị bỏng); use a holder or heat-proof gloves."]],
      lenh: [["Group 2, please present Worksheet 2.", "Nhóm 2 trình bày Phiếu học tập 2."]],
      tu: [["thermometer", "/θəˈmɒmɪtə(r)/", "nhiệt kế"], ["mercury", "/ˈmɜːkjəri/", "thuỷ ngân"], ["poisonous", "/ˈpɔɪzənəs/", "độc"], ["wick", "/wɪk/", "bấc (đèn)"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập 2 (Hình 2.2 SGK: nhiệt kế, bình thuỷ tinh chịu nhiệt, đèn cồn) và đáp án từng dụng cụ."
    },

    /* ===== 7. I.3 Thiết bị quang (Phiếu 3) ===== */
    {
      phut: 2,
      hd: { vi: "I. An toàn khi sử dụng thiết bị thí nghiệm", en: "I. Using laboratory equipment safely" },
      tieu: { vi: "Phiếu học tập 3: Thiết bị quang học", en: "Worksheet 3: Optical equipment" },
      khoi: [
        { bang: {
          dau: [{ vi: "Dụng cụ", en: "Equipment" }, { vi: "Sử dụng, bảo quản", en: "Use and storage" }],
          hang: [
            [{ vi: "Màn ảnh (trắng mờ, gắn trụ nhôm)", en: "Screen (white, on an aluminium stand)" }, { vi: "Để nơi khô thoáng, tránh bụi bẩn.", en: "Keep it in a dry place, away from dust." }],
            [{ vi: "Gương phẳng (thuỷ tinh, sắc, nhọn)", en: "Plane mirror (glass, sharp edges)" }, { vi: "Cẩn thận, tránh rơi vỡ.", en: "Handle with care; do not drop it." }],
            [{ vi: "Đèn chiếu sáng (kính tụ quang, vỏ hợp kim nhôm)", en: "Light source (condenser lens, aluminium case)" }, { vi: "Tránh rơi vỡ; để nơi khô thoáng, xa chất cháy nổ.", en: "Do not drop it; keep it dry, away from things that can burn." }],
            [{ vi: "Thấu kính (thuỷ tinh trong khung nhựa)", en: "Lens (glass in a plastic frame)" }, { vi: "Mỏng, dễ vỡ: cất gọn gàng sau khi dùng.", en: "Thin and fragile: put it away carefully after use." }]
          ]
        } },
        { ghiNho: [
          { vi: "**Điện:** đọc kí hiệu, nhãn thông số. **Nhiệt, thuỷ tinh:** có thể gây cháy nổ, nứt vỡ. **Quang:** dễ mốc, xước, nứt vỡ, dính bụi.", en: "**Electrical:** read the symbols and the rating label. **Heat and glass:** can cause fire or break. **Optical:** can get mouldy, scratched, cracked or dusty." }
        ] }
      ],
      giang: [
        ["Lenses and mirrors are made of glass. They break easily.", "Thấu kính và gương làm bằng thuỷ tinh. Chúng dễ vỡ."],
        ["Keep optical equipment dry and clean.", "Giữ thiết bị quang khô ráo và sạch sẽ."]
      ],
      hoiGV: [["Why do we keep lenses in a dry place?", "Vì sao cất thấu kính ở nơi khô ráo?", "To stop mould on the glass (để kính không bị mốc)."]],
      lenh: [["Group 3, please present Worksheet 3.", "Nhóm 3 trình bày Phiếu học tập 3."]],
      tu: [["lens", "/lenz/", "thấu kính"], ["plane mirror", "/pleɪn ˈmɪrə(r)/", "gương phẳng"], ["fragile", "/ˈfrædʒaɪl/", "dễ vỡ"], ["mould", "/məʊld/", "nấm mốc"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập 3 (Hình 2.3 SGK: màn ảnh, gương phẳng, đèn chiếu sáng, thấu kính) và slide tổng kết mục I (thiết bị điện; nhiệt và thuỷ tinh; thiết bị quang)."
    },

    /* ===== 8. II.1 Thao tác nguy hiểm (Phiếu 4) ===== */
    {
      phut: 4,
      hd: { vi: "II. Nguy cơ mất an toàn", en: "II. Dangers in the laboratory" },
      tieu: { vi: "1. Nguy cơ gây nguy hiểm cho người sử dụng (Phiếu 4)", en: "1. Dangers to users (Worksheet 4)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Thao tác sai (Hình 2.4 SGK)", en: "Wrong action (textbook Figure 2.4)" }, { vi: "Nguy cơ", en: "Danger" }],
          hang: [
            [{ vi: "Tay chạm phần kim loại của phích điện", en: "Touching the metal pins of a plug" }, { vi: "Bị điện giật", en: "Electric shock" }],
            [{ vi: "Rút phích điện bằng cách cầm dây, kéo xa phích", en: "Pulling out a plug by its cable" }, { vi: "Đứt dây điện", en: "The cable can break" }],
            [{ vi: "Cầm tay trần vào dây điện bị sờn", en: "Holding a worn cable with bare hands" }, { vi: "Rất dễ bị điện giật", en: "Very easy to get a shock" }],
            [{ vi: "Nhìn trực tiếp vào tia laser", en: "Looking straight into a laser beam" }, { vi: "Hại mắt", en: "Eye damage" }],
            [{ vi: "Đun nước: lửa đèn cồn to, kẹp cốc quá gần đèn", en: "Heating water: big flame, beaker too close to the lamp" }, { vi: "Hư hỏng thiết bị (nứt vỡ cốc), bỏng", en: "Damaged equipment (cracked beaker), burns" }]
          ]
        } },
        { p: { vi: "Thao tác nguy hiểm khác: để chất dễ cháy gần mạch điện; không đeo găng tay khi làm thí nghiệm nhiệt độ cao; thổi tắt đèn cồn; để hoá chất lộn xộn; để nước, dung dịch gần thiết bị điện.", en: "Other dangerous actions: flammable things near a circuit; no gloves for high-temperature experiments; blowing out a spirit lamp; untidy chemicals; water or liquids near electrical devices." } }
      ],
      giang: [
        ["Look at each picture. What is the person doing wrong?", "Nhìn từng hình. Người đó làm sai điều gì?"],
        ["Never touch the metal part of a plug. Never look into a laser beam.", "Không bao giờ chạm vào phần kim loại của phích cắm. Không bao giờ nhìn thẳng vào tia laser."],
        ["Pull the plug, not the cable.", "Cầm phích cắm để rút, không kéo dây."]
      ],
      hoiGV: [
        ["What is the right way to unplug a device?", "Cách rút phích điện đúng là gì?", "Hold the plug body and pull it out (cầm thân phích rồi rút)."],
        ["Can you name another dangerous action?", "Em kể thêm một thao tác nguy hiểm khác được không?", "Wet hands on a switch; running in the lab… (tay ướt chạm công tắc; chạy nhảy…)."]
      ],
      lenh: [["Look at the pictures and discuss in pairs.", "Quan sát hình và thảo luận theo cặp."]],
      tu: [["electric shock", "/ɪˈlektrɪk ʃɒk/", "điện giật"], ["plug", "/plʌɡ/", "phích cắm"], ["cable", "/ˈkeɪbl/", "dây điện"], ["laser beam", "/ˈleɪzə biːm/", "tia laser"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập 4 (Hình 2.4 SGK) và đáp án 5 hình, cùng slide “Một số thao tác sử dụng thiết bị thí nghiệm khác có thể gây nguy hiểm”. Chiếu Hình 2.4 từ SGK hoặc PowerPoint của thầy."
    },

    /* ===== 9. II.2 Hỏng thiết bị đo điện (Phiếu 5, 6) ===== */
    {
      phut: 4,
      hd: { vi: "II. Nguy cơ mất an toàn", en: "II. Dangers in the laboratory" },
      tieu: { vi: "2. Nguy cơ hỏng thiết bị đo điện (Phiếu 5, 6)", en: "2. Damaging electrical meters (Worksheets 5 and 6)" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Phiếu 5.** Ampe kế (Hình 2.5 SGK) có giới hạn đo **3 A**. Nếu đo dòng điện lớn hơn 3 A → ampe kế có thể bị hư hỏng.", en: "**Worksheet 5.** The ammeter (textbook Figure 2.5) has a range of **3 A**. If the current is more than 3 A, the ammeter can be damaged." } },
            { ghiNho: [{ vi: "Khi dùng thiết bị đo: chọn đúng thang đo, không nhầm lẫn khi thao tác.", en: "When you use a meter: choose the right range and do not mix up the settings." }] },
            { hoi: {
              cau: { vi: "Chưa biết giá trị hiệu điện thế cần đo, em chọn thang đo nào trước?", en: "You do not know the voltage yet. Which range do you choose first?" },
              chon: [{ vi: "Thang đo lớn nhất", en: "The largest range" }, { vi: "Thang đo nhỏ nhất", en: "The smallest range" }, { vi: "Thang đo dòng điện", en: "A current range" }],
              dung: 0,
              giai: { vi: "Chọn thang lớn nhất để kim (số chỉ) không vượt giới hạn, rồi giảm dần để đọc chính xác hơn.", en: "Start with the largest range so the reading does not go over the limit, then go down for a more accurate reading." }
            } } ],
          [ { hinh: "vl10-bai02/dong-ho-da-nang.svg", w: 800, h: 440, alt: "Đồng hồ đo điện đa năng: núm chọn OFF, DCV, ACV, DCA, Ω; lỗ cắm 10A, COM, VΩmA; 4 bước dùng an toàn",
              chu: { vi: "Phiếu 6: chọn đại lượng, thang đo và lỗ cắm que đo. DC: một chiều; AC: xoay chiều.", en: "Worksheet 6: choose the quantity, the range and the sockets for the probes. DC: direct current; AC: alternating current." } } ]
        ] }
      ],
      giang: [
        ["This ammeter can measure up to three amperes.", "Ampe kế này đo được tối đa 3 ampe."],
        ["If you are not sure, start with the largest range.", "Nếu chưa chắc, hãy bắt đầu với thang đo lớn nhất."],
        ["D C means direct current. A C means alternating current.", "DC là dòng điện một chiều. AC là dòng điện xoay chiều."]
      ],
      hoiGV: [
        ["What happens if you measure voltage on the current range?", "Điều gì xảy ra nếu đo hiệu điện thế ở thang đo dòng điện?", "The meter can be damaged, the fuse can blow (đồng hồ có thể hỏng, đứt cầu chì)."],
        ["Where do you put the black probe?", "Que đo màu đen cắm vào đâu?", "Into the COM socket (lỗ COM)."]
      ],
      lenh: [["Show me how you turn the knob.", "Em làm mẫu cách vặn núm chọn."]],
      tu: [["ammeter", "/ˈæmiːtə(r)/", "ampe kế"], ["multimeter", "/ˈmʌltimiːtə(r)/", "đồng hồ đo điện đa năng"], ["range", "/reɪndʒ/", "thang đo, giới hạn đo"], ["probe", "/prəʊb/", "que đo"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập 5 (giới hạn đo của ampe kế là 3 A; vượt giới hạn làm hỏng ampe kế), “2. Nguy cơ hỏng thiết bị đo điện” và Phiếu 6 (đồng hồ đa năng Hình 2.6; DC/AC). Hình đồng hồ tự vẽ theo kiểu thông dụng – vị trí núm có thể khác đồng hồ trong SGK; nếu có đồng hồ thật, cho học sinh cầm và vặn núm."
    },

    /* ===== 10. II.3 Cháy nổ (Phiếu 7) + thảo luận ===== */
    {
      phut: 3,
      hd: { vi: "II. Nguy cơ mất an toàn", en: "II. Dangers in the laboratory" },
      tieu: { vi: "3. Nguy cơ cháy nổ trong phòng thực hành (Phiếu 7)", en: "3. Fire and explosion risks (Worksheet 7)" },
      khoi: [
        { cot: [
          [ { ds: [
              { vi: "Để các kẹp điện gần nhau → **chập điện**.", en: "Crocodile clips touching each other → **short circuit**." },
              { vi: "Để chất dễ cháy gần mạch điện → tia lửa điện bén vào gây **cháy nổ**.", en: "Flammable materials near a circuit → sparks can start a **fire**." },
              { vi: "Không đeo găng tay cao su khi làm thí nghiệm nhiệt độ cao → **bỏng**.", en: "No protective gloves in high-temperature experiments → **burns**." }
            ] },
            { ghiNho: [{ vi: "Tuân thủ quy tắc phòng cháy chữa cháy và an toàn khi dùng hoá chất, chất dễ cháy nổ.", en: "Follow the fire safety rules and the rules for chemicals and flammable materials." }] } ],
          [ { p: { vi: "**Thảo luận nhóm:** Chỉ ra những điểm không an toàn trong hình phòng thí nghiệm (PowerPoint):", en: "**Group discussion:** Find the unsafe actions in the laboratory picture (in the slides):" } },
            { ds: [
              { vi: "Người phụ nữ cầm dây điện sai cách → dễ bị giật khi dây hở.", en: "The woman holds the cable the wrong way → shock if the cable is bare." },
              { vi: "Người đàn ông tay ướt cầm dây cắm vào ổ điện → dễ bị điện giật.", en: "The man plugs in a cable with wet hands → electric shock." },
              { vi: "Trên bàn có dao, dĩa sắc nhọn → dễ gây thương tích.", en: "Sharp knives and forks on the bench → injuries." },
              { vi: "Người đàn ông không đeo kính bảo hộ.", en: "The man is not wearing safety goggles." }
            ] } ]
        ] }
      ],
      giang: [
        ["Keep crocodile clips apart. If they touch, there is a short circuit.", "Giữ các kẹp cá sấu cách xa nhau. Nếu chạm nhau sẽ bị chập mạch."],
        ["Never touch electrical things with wet hands.", "Không bao giờ chạm vào đồ điện khi tay ướt."]
      ],
      hoiGV: [["Why are wet hands dangerous near electricity?", "Vì sao tay ướt nguy hiểm khi gần điện?", "Water conducts electricity (nước dẫn điện)."]],
      lenh: [["Find four unsafe things in the picture. You have one minute.", "Tìm bốn điểm không an toàn trong hình. Các em có một phút."]],
      tu: [["fire", "/ˈfaɪə(r)/", "đám cháy, lửa"], ["flammable", "/ˈflæməbl/", "dễ cháy"], ["crocodile clip", "/ˈkrɒkədaɪl klɪp/", "kẹp cá sấu"], ["safety goggles", "/ˈseɪfti ˈɡɒɡlz/", "kính bảo hộ"]],
      meo: "Theo PowerPoint của thầy, Phiếu học tập 7 (Hình 2.7 SGK), “3. Nguy cơ cháy nổ trong phòng thực hành” và slide “Thảo luận nhóm: chỉ ra những điểm không an toàn…” (4 ý). Chiếu hình từ PowerPoint của thầy."
    },

    /* ===== 11. III. Quy tắc an toàn ===== */
    {
      phut: 4,
      hd: { vi: "III. Quy tắc an toàn trong phòng thực hành", en: "III. Safety rules in the laboratory" },
      tieu: { vi: "Các quy tắc an toàn trong phòng thực hành", en: "Safety rules in the laboratory" },
      khoi: [
        { ds: [
          { vi: "Đọc kĩ hướng dẫn sử dụng; quan sát chỉ dẫn, kí hiệu trên thiết bị.", en: "Read the instructions; look at the signs and symbols on the equipment." },
          { vi: "Kiểm tra cẩn thận thiết bị, dụng cụ trước khi dùng.", en: "Check the equipment carefully before use." },
          { vi: "Chỉ làm thí nghiệm khi giáo viên cho phép.", en: "Do experiments only when the teacher allows you." },
          { vi: "Tắt công tắc nguồn trước khi cắm hoặc tháo thiết bị điện.", en: "Switch off the power before you plug in or unplug electrical equipment." },
          { vi: "Chỉ cắm vào nguồn có hiệu điện thế bằng hiệu điện thế định mức của dụng cụ.", en: "Plug a device only into a supply with the same voltage as its rated voltage." },
          { vi: "Bố trí dây điện gọn gàng, không vướng khi qua lại.", en: "Keep cables tidy so nobody trips over them." },
          { vi: "Không chạm trực tiếp vật, thiết bị có nhiệt độ cao khi không có dụng cụ bảo hộ.", en: "Do not touch hot objects or equipment without protection." },
          { vi: "Không để nước, dung dịch dẫn điện, dễ cháy gần thiết bị điện.", en: "Keep water, conducting liquids and flammable liquids away from electrical devices." },
          { vi: "Giữ khoảng cách an toàn khi nung nóng vật, thí nghiệm có vật bắn ra, tia laser.", en: "Keep a safe distance from heating, flying objects and laser beams." },
          { vi: "Vệ sinh, sắp xếp gọn gàng thiết bị; bỏ chất thải đúng nơi quy định.", en: "Clean up, put the equipment away tidily and put waste in the right place." }
        ], so: true },
        { ghiNho: [{ vi: "Có người bị điện giật: **không dùng tay không kéo** → ngắt nguồn điện hoặc dùng vật cách điện khô tách ra, báo giáo viên, sơ cứu.", en: "If someone gets an electric shock: **do not pull them with bare hands** → switch off the power or use a dry insulating object to move them away, tell the teacher, give first aid." }] }
      ],
      giang: [
        ["Here are ten safety rules. Let's read them together.", "Đây là mười quy tắc an toàn. Cùng đọc nhé."],
        ["Rule number three: do experiments only when the teacher allows you.", "Quy tắc số ba: chỉ làm thí nghiệm khi giáo viên cho phép."],
        ["If someone gets a shock, switch off the power first.", "Nếu có người bị điện giật, trước hết phải ngắt nguồn điện."]
      ],
      hoiGV: [
        ["Which rule do you think is the most important? Why?", "Theo em quy tắc nào quan trọng nhất? Vì sao?", "Free answer (học sinh tự trả lời)."],
        ["Why must we switch off the power before changing a circuit?", "Vì sao phải tắt nguồn trước khi lắp hoặc tháo mạch?", "To avoid electric shock and short circuits (tránh điện giật, chập mạch)."]
      ],
      lenh: [["Read the rules aloud, one student, one rule.", "Mỗi bạn đọc to một quy tắc."]],
      tu: [["switch off", "/swɪtʃ ɒf/", "tắt (công tắc)"], ["rated voltage", "/ˈreɪtɪd ˈvəʊltɪdʒ/", "hiệu điện thế định mức"], ["insulating", "/ˈɪnsjuleɪtɪŋ/", "cách điện"], ["first aid", "/ˌfɜːst ˈeɪd/", "sơ cứu"]],
      meo: "Theo PowerPoint của thầy, slide “III – Nêu các quy tắc an toàn trong phòng thực hành” (10 quy tắc, giữ nguyên ý). Ghi nhớ về xử lí điện giật lấy theo trang bài học."
    },

    /* ===== 12. Biển báo, kí hiệu, thiết bị bảo hộ ===== */
    {
      phut: 4,
      hd: { vi: "III. Quy tắc an toàn trong phòng thực hành", en: "III. Safety rules in the laboratory" },
      tieu: { vi: "Biển cảnh báo, kí hiệu và thiết bị bảo hộ", en: "Warning signs, symbols and protective equipment" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b02-bien-bao.svg", w: 520, h: 600, alt: "Bốn loại biển báo: cấm, cảnh báo, bắt buộc, chỉ dẫn",
              chu: { vi: "Biển cấm – cảnh báo – bắt buộc – chỉ dẫn.", en: "Prohibition – warning – mandatory – safe condition signs." } } ],
          [ { hinh: "../bai/hinh/vl10-b02-ki-hieu-dien.svg", w: 520, h: 520, alt: "Kí hiệu trên thiết bị điện: cực dương, cực âm, DC, AC, nối đất, điện áp cao",
              chu: { vi: "Kí hiệu trên thiết bị điện.", en: "Symbols on electrical equipment." } } ],
          [ { bang: {
              dau: [{ vi: "Biển / thiết bị", en: "Sign / equipment" }, { vi: "Ý nghĩa, công dụng", en: "Meaning, use" }],
              hang: [
                [{ vi: "Biển cảnh báo", en: "Warning signs" }, { vi: "Chất phóng xạ; chất dễ cháy; điện áp cao nguy hiểm chết người; chất độc; chất ăn mòn; chất độc môi trường", en: "Radioactive; flammable; danger – high voltage; toxic; corrosive; harmful to the environment" }],
                [{ vi: "Lối thoát hiểm", en: "Emergency exit" }, { vi: "Chỉ đường thoát khi có sự cố", en: "Shows the way out in an emergency" }],
                [{ vi: "Kính bảo hộ", en: "Safety goggles" }, { vi: "Bảo vệ mắt khỏi hoá chất độc hại", en: "Protect your eyes from harmful chemicals" }],
                [{ vi: "Áo bảo hộ", en: "Lab coat, protective clothing" }, { vi: "Bảo hộ cơ thể, chống hoá chất, chống nước", en: "Protects your body from chemicals and water" }],
                [{ vi: "Găng tay", en: "Gloves" }, { vi: "Chống hoá chất, chống khuẩn", en: "Protect against chemicals and germs" }]
              ]
            } } ]
        ] }
      ],
      giang: [
        ["A yellow triangle means danger. A red circle means you must not do something.", "Tam giác vàng nghĩa là nguy hiểm. Vòng tròn đỏ nghĩa là cấm làm điều gì đó."],
        ["A blue circle means you must do something, for example wear goggles.", "Vòng tròn xanh lam nghĩa là bắt buộc, ví dụ phải đeo kính bảo hộ."],
        ["A green sign shows the way to safety, like the emergency exit.", "Biển xanh lá chỉ dẫn nơi an toàn, như lối thoát hiểm."]
      ],
      hoiGV: [
        ["What does a lightning bolt in a yellow triangle mean?", "Tia sét trong tam giác vàng nghĩa là gì?", "Danger – high voltage (nguy hiểm, điện áp cao)."],
        ["What do D C and the wavy line (~) mean?", "DC và dấu sóng (~) nghĩa là gì?", "Direct current; alternating current (một chiều; xoay chiều)."]
      ],
      lenh: [["Point to the sign and say its meaning in English.", "Chỉ vào biển và nói ý nghĩa bằng tiếng Anh."]],
      tu: [["warning sign", "/ˈwɔːnɪŋ saɪn/", "biển cảnh báo"], ["prohibition sign", "/ˌprəʊɪˈbɪʃn saɪn/", "biển cấm"], ["radioactive", "/ˌreɪdiəʊˈæktɪv/", "phóng xạ"], ["emergency exit", "/ɪˈmɜːdʒənsi ˈeksɪt/", "lối thoát hiểm"]],
      meo: "Theo PowerPoint của thầy, slide “Thảo luận nhóm: Nêu ý nghĩa của mỗi biển cảnh báo và công dụng của mỗi trang thiết bị bảo hộ” (phóng xạ, dễ cháy, điện áp cao, chất độc, kính bảo hộ, áo bảo hộ, găng tay, chất độc môi trường, lối thoát hiểm, chất ăn mòn). Hai hình dùng lại từ trang bài học; chiếu biển báo thật trong PowerPoint của thầy."
    },

    /* ===== 13. Năng lực số và AI: thiết bị số, hệ thống tự động ===== */
    {
      phut: 3,
      hd: { vi: "Năng lực số và AI · Digital skills and AI", en: "Digital skills and AI" },
      tieu: { vi: "An toàn với thiết bị số, dữ liệu và hệ thống AI trong phòng thực hành", en: "Safety with digital devices, data and AI systems in the lab" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nội dung", en: "Topic" }, { vi: "Việc em làm", en: "What you do" }],
          hang: [
            [{ vi: "Bảo vệ thiết bị, dữ liệu **[4.1.NC1a]**", en: "Protect devices and data **[4.1.NC1a]**" }, { vi: "Để máy tính, cảm biến xa nước, nguồn nhiệt; không cắm USB lạ; lưu dự phòng số liệu đo; đặt mật khẩu, đăng xuất sau khi dùng.", en: "Keep laptops and sensors away from water and heat; don't use unknown USB sticks; back up your data; use a password and log out after use." }],
            [{ vi: "Sức khoẻ **[4.3.NC1a]**", en: "Health **[4.3.NC1a]**" }, { vi: "Ngồi đúng tư thế, nghỉ mắt khi nhìn màn hình lâu; không để sạc, pin quá nóng; dây sạc gọn gàng.", en: "Sit correctly and rest your eyes after long screen time; don't let chargers or batteries overheat; keep charging cables tidy." }],
            [{ vi: "Ứng xử trên mạng **[2.5.NC1a]**", en: "Behaviour online **[2.5.NC1a]**" }, { vi: "Không đăng ảnh, video bạn bị tai nạn khi chưa được đồng ý; kiểm chứng thông tin an toàn trước khi chia sẻ; bình luận lịch sự.", en: "Don't post photos or videos of an accident without permission; check safety information before you share it; comment politely." }],
            [{ vi: "Hệ thống tự động, AI **[NLb, NLa]**", en: "Automatic and AI systems **[NLb, NLa]**" }, { vi: "Luôn có người giám sát, biết vị trí nút dừng khẩn cấp; không tắt chức năng an toàn; camera AI không ghi hình học sinh khi chưa được phép.", en: "A person always supervises and knows where the emergency stop is; never switch off safety functions; AI cameras must not film students without permission." }]
          ]
        } },
        { hoi: {
          cau: { vi: "Một máy đo tự động có AI báo “mọi thứ an toàn” nhưng em ngửi thấy mùi khét từ ổ điện. Em làm gì?", en: "An AI-controlled measuring system says “everything is safe”, but you smell burning from the socket. What do you do?" },
          chon: [
            { vi: "Ngắt nguồn điện và báo ngay giáo viên", en: "Switch off the power and tell the teacher at once" },
            { vi: "Tin máy, tiếp tục làm thí nghiệm", en: "Trust the machine and carry on" },
            { vi: "Hỏi chatbot xem có sao không rồi mới làm gì", en: "Ask a chatbot first, then decide" }
          ],
          dung: 0,
          giai: { vi: "Con người chịu trách nhiệm khi vận hành hệ thống tự động; dấu hiệu nguy hiểm thật luôn được ưu tiên.", en: "People are responsible when they run automatic systems; real danger signs always come first." }
        } }
      ],
      giang: [
        ["Modern labs use sensors, laptops and even AI. They need safety rules too.", "Phòng thí nghiệm hiện đại dùng cảm biến, máy tính, thậm chí AI. Chúng cũng cần quy tắc an toàn."],
        ["A machine can be wrong. A person must always be in charge.", "Máy có thể sai. Con người luôn phải là người chịu trách nhiệm."]
      ],
      hoiGV: [
        ["Why should we back up our measurement data?", "Vì sao phải lưu dự phòng số liệu đo?", "The file can be lost or damaged (tệp có thể bị mất, hỏng)."],
        ["Is it OK to post a video of a classmate's accident? Why not?", "Đăng video tai nạn của bạn lên mạng có được không? Vì sao?", "No – it hurts the person and breaks their privacy (không, làm tổn thương bạn và xâm phạm riêng tư)."]
      ],
      lenh: [["Discuss in groups and choose the best answer.", "Thảo luận nhóm và chọn đáp án đúng nhất."]],
      tu: [["back up", "/bæk ʌp/", "sao lưu dự phòng"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"], ["emergency stop", "/ɪˈmɜːdʒənsi stɒp/", "nút dừng khẩn cấp"], ["supervise", "/ˈsuːpəvaɪz/", "giám sát"]],
      meo: "Theo năng lực số 4.1.NC1a, 4.3.NC1a, 2.5.NC1a, mục tiêu tích hợp AI (đạo đức, an toàn khi dùng thiết bị đo thông minh có AI, bảo vệ dữ liệu) và khung 3439 NLb, NLa (Phụ lục I/III). Tình huống “AI báo an toàn” là tình huống giả định do người soạn – không cần mạng. Nếu thiếu giờ: giao học sinh đọc bảng ở nhà, làm câu hỏi trắc nghiệm trên lớp."
    },

    /* ===== 14. Hộp quà bí mật ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật – Em xử lí thế nào?", en: "Game: Mystery boxes – What would you do?" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Để an toàn khi dùng thiết bị trong phòng thực hành, ta cần lưu ý điều gì?", en: "What should you remember to use lab equipment safely?" },
              dap: { vi: "Đọc kĩ hướng dẫn và kí hiệu trên thiết bị; thực hiện nghiêm túc quy định an toàn trong phòng thực hành.", en: "Read the instructions and symbols on the equipment; follow the lab safety rules seriously." } },
            { cau: { vi: "Biển hình tam giác vàng có tia sét có ý nghĩa gì?", en: "What does a yellow triangle with a lightning bolt mean?" },
              chon: ["Nguy hiểm điện / electrical danger", "Lối thoát hiểm / emergency exit", "Cấm lửa / no fire", "Từ trường mạnh / strong magnetic field"], dung: 0,
              dap: { vi: "Cảnh báo điện áp cao, nguy hiểm về điện.", en: "Danger – high voltage." } },
            { cau: { vi: "Bạn em định thổi tắt đèn cồn. Em khuyên bạn thế nào?", en: "Your friend wants to blow out a spirit lamp. What do you say?" },
              dap: { vi: "Không thổi – lửa có thể bùng to hơn; đậy nắp đèn để tắt.", en: "Don't blow – the flame can flare up; put the cap on." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Ampe kế có giới hạn đo 3 A. Đo dòng điện 5 A thì sao?", en: "An ammeter has a range of 3 A. What happens if you measure 5 A?" },
              chon: ["Ampe kế có thể hỏng / it can be damaged", "Kim chỉ 5 A / it reads 5 A", "Không sao / nothing happens"], dung: 0,
              dap: { vi: "Vượt giới hạn đo → ampe kế có thể bị hư hỏng.", en: "Above the range → the ammeter can be damaged." } },
            { cau: { vi: "Em thấy dây điện của thiết bị bị hở lõi đồng. Em làm gì?", en: "You see a cable with bare copper wire. What do you do?" },
              dap: { vi: "Không dùng thiết bị đó, không chạm vào; báo ngay cho giáo viên.", en: "Don't use or touch it; tell the teacher at once." } },
            { cau: { vi: "Đang sạc điện thoại để ghi số liệu, có nên vừa sạc vừa dùng gần cốc nước không?", en: "Your phone is charging while you record data. Should you use it next to a glass of water?" },
              chon: ["Không / No", "Có / Yes"], dung: 0,
              dap: { vi: "Tránh dùng thiết bị điện khi đang sạc và để xa nước.", en: "Avoid using devices while charging, and keep them away from water." } },
            { cau: { vi: "Nói bằng tiếng Anh: “Tắt nguồn trước khi tháo mạch.”", en: "Complete in English: “Switch off the power before you …”" },
              dap: { vi: "“Switch off the power before you take the circuit apart.”", en: "“Switch off the power before you take the circuit apart.”" } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each box has a safety situation.", "Đến trò hộp quà bí mật! Mỗi hộp là một tình huống an toàn."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have twenty seconds to discuss with your team.", "Các em có 20 giây để bàn với đội."], ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]],
      tu: [["situation", "/ˌsɪtʃuˈeɪʃn/", "tình huống"], ["bare wire", "/beə ˈwaɪə(r)/", "dây hở lõi"]],
      meo: "Hộp 1, 2, 7 lấy theo phần ôn Bài 2 ở đầu PowerPoint Bài 3 của thầy (Câu 1; Câu 2 biển báo; Câu 3 “tránh sử dụng các thiết bị điện khi đang sạc”). Các hộp khác ôn Phiếu 2, 5 và tình huống dây hở (trang bài học). Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”."
    },

    /* ===== 15. Tổng kết và nhiệm vụ về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Thiết bị điện: đọc kí hiệu, nhãn thông số; tắt nguồn trước khi lắp, tháo; chọn thang đo lớn nhất trước.", en: "Electrical: read the symbols and labels; switch off before changing a circuit; start with the largest range." },
          { vi: "Nhiệt, thuỷ tinh, quang: tránh rơi vỡ, bỏng; đậy nắp để tắt đèn cồn; giữ thiết bị quang khô, sạch.", en: "Heat, glass, optics: avoid breaking and burns; put the cap on a spirit lamp; keep optical parts dry and clean." },
          { vi: "Hiểu biển báo, dùng đúng thiết bị bảo hộ; gặp sự cố: ngắt nguồn, báo giáo viên, trung thực báo cáo hỏng hóc.", en: "Know the signs and use protective equipment; in an accident: switch off, tell the teacher, report damage honestly." },
          { vi: "Với thiết bị số, AI: bảo vệ dữ liệu, sức khoẻ; con người luôn giám sát và chịu trách nhiệm.", en: "With digital devices and AI: protect data and health; people always supervise and are responsible." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Theo nhóm: thiết kế bảng hướng dẫn các quy tắc an toàn tại phòng thí nghiệm Vật lí (song ngữ Anh – Việt, có biển báo), bằng phần mềm thiết kế hoặc trên giấy A3.", en: "In groups: design a bilingual poster of safety rules for the physics lab (with signs), using design software or on A3 paper." },
          { vi: "Chia sẻ sản phẩm trong nhóm lớp trực tuyến; góp ý lịch sự, không đăng ảnh có mặt bạn khi chưa được đồng ý. **[2.5.NC1a]**", en: "Share it in the class online group; give polite feedback and don't post photos of classmates without permission. **[2.5.NC1a]**" },
          { vi: "Đọc trước Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo; mang máy tính cầm tay.", en: "Read Lesson 3. Practical: calculating measurement errors and recording results; bring a calculator." }
        ] }
      ],
      giang: [
        ["Let's sum up. Safety first in the lab!", "Cùng tổng kết. An toàn là trên hết trong phòng thực hành!"],
        ["For homework, design a safety poster in English and Vietnamese.", "Về nhà, các em thiết kế áp phích an toàn bằng tiếng Anh và tiếng Việt."],
        ["Thank you, class. See you next time!", "Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [
        ["What is the first thing to do if someone gets an electric shock?", "Việc đầu tiên khi có người bị điện giật là gì?", "Switch off the power (ngắt nguồn điện)."],
        ["How do you put out a spirit lamp?", "Tắt đèn cồn thế nào?", "Put the cap on (đậy nắp)."]
      ],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["poster", "/ˈpəʊstə(r)/", "áp phích"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Theo PowerPoint của thầy, slide “Nhiệm vụ về nhà: Thiết kế bảng hướng dẫn các quy tắc an toàn tại phòng thí nghiệm Vật lí”. Thêm yêu cầu song ngữ và ứng xử trên mạng (năng lực số 2.5.NC1a)."
    },

    /* ---- Thêm: ghép thẻ ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["electric shock", "điện giật"],
            ["short circuit", "chập mạch"],
            ["spirit lamp", "đèn cồn"],
            ["thermometer", "nhiệt kế"],
            ["multimeter", "đồng hồ đo điện đa năng"],
            ["safety goggles", "kính bảo hộ"],
            ["warning sign", "biển cảnh báo"],
            ["emergency exit", "lối thoát hiểm"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]
      ],
      hoiGV: [["Can you make a sentence with “electric shock”?", "Em đặt câu với “electric shock” được không?", "Don't touch the cable with wet hands, or you may get an electric shock."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"]],
      meo: "Phần thêm, dùng khi còn giờ hoặc đầu tiết sau (ôn bài cũ). Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo.", en: "See you in Lesson 3. Practical: calculating measurement errors and recording results." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
