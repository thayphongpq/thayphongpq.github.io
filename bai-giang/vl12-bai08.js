/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương II. Khí lí tưởng – Bài 8. Mô hình động học phân tử chất khí
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 10; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 3.1.NC1b, 5.2.NC1b; mục tiêu tích hợp AI (trực quan hoá chuyển động nhiệt, vi mô → vĩ mô); khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "bai 8_mo_hinh_khi lt.pptx" (khởi động mở lọ nước hoa; Hoạt động SGK tr.34–36 có gợi ý trả lời; Bảng 8.1;
     kết luận ba ý; mô hình khí lí tưởng; trò chơi “Theo dòng thời gian” 5 câu; câu đúng/sai a–d; vận dụng “bạn cuối lớp”; về nhà).
   - PowerPoint bộ PPTVL 12: "Bài 8- VL12 KNTT MO HINH DHPT CHAT KHI.pptx" (câu hỏi mở đầu “vì sao dùng mô hình khí lí tưởng để dự đoán
     các định luật chất khí”; CH1–CH7; chú ý về tốc độ trung bình, oxygen ở điều kiện chuẩn cỡ 400 m/s; 4 câu trắc nghiệm vận dụng;
     plasma; ô nhiễm không khí).
   - Trang bài học bai/vl12-b08-mo-hinh-khi.json (tên tiếng Anh, thuật ngữ). Bài này chưa có hình SVG → vẽ mới trong vl12-bai08/
     (sơ đồ thí nghiệm Hình 8.1, quỹ đạo hạt khói Hình 8.2 – vẽ minh hoạ, mô hình phân tử khí va chạm thành bình).
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV, Câu 1 “Theo dòng thời gian”: đáp án D (phân tử hoặc nguyên tử) đứng trước trong tệp gốc; theo kết luận SGK chọn A (phân tử).
   - KGV, câu đúng/sai a–d không có đáp án → bài giảng chọn: (a) Đ (viết lại: kích thước rất nhỏ so với khoảng cách), (b) S,
     (c) S (giữa hai va chạm phân tử chuyển động thẳng đều), (d) Đ. Thầy kiểm tra lại với SGV.
   - KGV: “khối lượng riêng của nước lớn gấp hơn 1 000 lần hơi nước” → bài giảng tính lại ở 100 °C, 1 atm: 958 kg/m³ và ≈ 0,6 kg/m³
     → gấp ≈ 1 600 lần; khoảng cách phân tử gấp ∛1600 ≈ 12 lần (khớp “hơn 10 lần” của KGV).
   - PPTVL 12: “7 triệu người tử vong mỗi năm do hạt bụi siêu nhỏ” → không chắc số liệu và cách quy cho bụi siêu nhỏ, bài giảng chỉ viết
     “hàng triệu ca tử vong sớm mỗi năm (WHO)”. Mục lạc “Bài 28. Cấu tạo chất…” là nội dung sách cũ trong tệp gốc → bỏ.
   - Không dùng video (KGV/PPTVL 12 có thể chiếu video Brown) → thay bằng sơ đồ và hoạt động mô phỏng tự tìm theo từ khoá.
   - Hoạt động AI dùng mô phỏng “Gas Properties” (PhET): không đưa số đo cụ thể, chỉ nêu xu hướng đúng theo lí thuyết (p tỉ lệ với số hạt
     khi V, T không đổi) để học sinh tự ghi số liệu.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,6), tiếng Anh dùng dấu chấm (0.6). Không có video, không liên kết ngoài trang. */
window.BAI_GIANG = {
  ma: "vl12-bai08",
  tomTat: "../#/bai/bai-8-mo-hinh-dong-hoc-phan-tu-chat-khi",
  tieuDe: { vi: "Bài 8. Mô hình động học phân tử chất khí", en: "Lesson 8. The kinetic molecular model of gases" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương II. Khí lí tưởng", en: "Chapter II. Ideal gases" },
      tieu: { vi: "Bài 8. Mô hình động học phân tử chất khí", en: "Lesson 8. The kinetic molecular model of gases" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 10 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 10 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we start Chapter II: ideal gases.", "Chào cả lớp. Hôm nay chúng ta bắt đầu Chương II: Khí lí tưởng."],
        ["Lesson 8 is the kinetic molecular model of gases.", "Bài 8 là Mô hình động học phân tử chất khí."],
        ["We cannot see gas molecules, but we can build a model to explain how a gas behaves.", "Ta không nhìn thấy phân tử khí, nhưng có thể xây dựng một mô hình để giải thích tính chất của chất khí."]
      ],
      lenh: [["Open your textbooks to page 34, please.", "Các em mở sách trang 34."], ["Sit in your groups of four.", "Các em ngồi theo nhóm bốn bạn."]],
      tu: [["ideal gas", "/aɪˈdiːəl ɡæs/", "khí lí tưởng"], ["kinetic molecular model", "/kɪˈnetɪk məˈlekjələ ˈmɒdl/", "mô hình động học phân tử"], ["gas molecule", "/ɡæs ˈmɒlɪkjuːl/", "phân tử khí"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 10, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Chuyển động và tương tác của các phân tử khí, II. Mô hình động học phân tử chất khí (slide 4–9). Tiết 2: III. Khí lí tưởng, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 10–20). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK có gợi ý trả lời, trò chơi) và PPTVL 12 (câu hỏi mở đầu, chú ý tốc độ trung bình, trắc nghiệm, ô nhiễm không khí)."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Phân tích được mô hình chuyển động Brown, từ đó nêu được các phân tử trong chất khí chuyển động hỗn loạn.", en: "**Knowledge:** Analyse the model of Brownian motion and state that gas molecules move randomly." },
          { vi: "**Kiến thức:** Từ kết quả thực nghiệm hoặc mô hình, thảo luận để nêu được các giả thuyết của thuyết động học phân tử chất khí.", en: "**Knowledge:** From experiments or models, discuss and state the assumptions of the kinetic theory of gases." },
          { vi: "**Năng lực:** Vận dụng kiến thức để làm bài tập và giải thích một số vấn đề thực tế liên quan đến tính chất của chất khí.", en: "**Skills:** Use this knowledge to solve exercises and explain some real problems about the properties of gases." },
          { vi: "**Phẩm chất:** Chăm học, chịu khó tìm tòi tài liệu; có trách nhiệm trong hoạt động nhóm; trung thực khi ghi kết quả thảo luận.", en: "**Attitudes:** Study hard and look for information; be responsible in group work; record discussion results honestly." }
        ], so: true },
        { p: { vi: "Nội dung: I. Chuyển động và tương tác của các phân tử khí · II. Mô hình động học phân tử chất khí · III. Khí lí tưởng", en: "Outline: I. Motion and interaction of gas molecules · II. The kinetic molecular model of gases · III. Ideal gases" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["First, we look at Brownian motion in air. It shows that gas molecules move randomly.", "Thứ nhất, ta xem chuyển động Brown trong không khí. Nó cho thấy phân tử khí chuyển động hỗn loạn."],
        ["Then we state the model of a gas and learn what an ideal gas is.", "Sau đó ta phát biểu mô hình chất khí và tìm hiểu thế nào là khí lí tưởng."]
      ],
      hoiGV: [["What do you remember about Brownian motion from Lesson 1?", "Em nhớ gì về chuyển động Brown ở Bài 1?", "Pollen grains in water move randomly because water molecules hit them (hạt phấn hoa trong nước chuyển động hỗn loạn do phân tử nước va chạm)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["Brownian motion", "/ˈbraʊniən ˈməʊʃn/", "chuyển động Brown"], ["random", "/ˈrændəm/", "hỗn loạn, ngẫu nhiên"], ["assumption", "/əˈsʌmpʃn/", "giả thuyết"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ. Ba mục nội dung theo cả hai bộ PowerPoint và SGK."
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
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Dùng kĩ thuật tìm kiếm để khai thác mô phỏng về chuyển động Brown và chuyển động hỗn loạn của phân tử khí; lọc nguồn tin cậy.", en: "Use search skills to find simulations of Brownian motion and the random motion of gas molecules; filter for reliable sources." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Tạo sơ đồ tư duy số hoặc bài trình chiếu hệ thống hoá các giả thuyết của thuyết động học phân tử chất khí.", en: "Make a digital mind map or slides that sum up the assumptions of the kinetic theory of gases." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng phần mềm mô phỏng để hình dung chuyển động của phân tử mà mắt thường không thấy được.", en: "Use simulation software to picture the motion of molecules that we cannot see." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Hiểu cách máy tính/AI xử lí rất nhiều dữ liệu vị trí, vận tốc phân tử để dựng mô hình chuyển động; đánh giá công cụ minh hoạ giả thuyết.", en: "Understand how a computer or AI handles huge data on molecular positions and velocities to build a model of motion; judge tools that illustrate the assumptions." }],
            [{ vi: "AI – NLd", en: "AI – NLd" }, { vi: "Kiểm thử, điều chỉnh tham số (số hạt, tốc độ hạt) trong mô phỏng để quan sát áp suất lên thành bình thay đổi.", en: "Test and change the inputs (number of particles, particle speed) in a simulation and watch the pressure on the walls change." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: dùng mô hình dự báo để trực quan hoá chuyển động nhiệt hỗn loạn; hiểu cách đi từ dữ liệu vi mô (từng phân tử) đến đại lượng vĩ mô (áp suất, nhiệt độ).", en: "AI goal: use predictive models to show random thermal motion; see how we go from micro data (each molecule) to macro quantities (pressure, temperature)." } }
      ],
      giang: [
        ["In this lesson you will search for a gas simulation and use it.", "Trong bài này các em sẽ tìm và sử dụng một mô phỏng chất khí."],
        ["A computer follows thousands of molecules. From their motion it works out the pressure.", "Máy tính theo dõi hàng nghìn phân tử. Từ chuyển động của chúng, nó tính ra áp suất."]
      ],
      hoiGV: [["Can we see one gas molecule with our eyes?", "Ta có nhìn thấy một phân tử khí bằng mắt không?", "No, it is far too small; we need models and simulations (không, quá nhỏ; cần mô hình, mô phỏng)."]],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["parameter", "/pəˈræmɪtə(r)/", "tham số"], ["mind map", "/ˈmaɪnd mæp/", "sơ đồ tư duy"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 12 (1.1, 5.2, 3.1) và slide 13 (NLc, NLd)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Mở nắp lọ nước hoa: em ngửi thấy gì?", en: "Open a bottle of perfume: what can you smell?" },
      khoi: [
        { p: { vi: "Giáo viên mở nắp một lọ nước hoa ở đầu lớp. Các em ngửi thấy mùi gì? **Tại sao?**", en: "The teacher opens a bottle of perfume at the front of the class. What can you smell? **Why?**" } },
        { hoi: {
          cau: { vi: "Vì sao sau một lúc cả lớp đều ngửi thấy mùi nước hoa?", en: "Why can the whole class smell the perfume after a while?" },
          chon: [
            { vi: "Vì không khí trong lớp đứng yên.", en: "Because the air in the room does not move." },
            { vi: "Vì các phân tử nước hoa chuyển động hỗn loạn, khuếch tán ra khắp phòng.", en: "Because perfume molecules move randomly and spread through the room." },
            { vi: "Vì các phân tử nước hoa rơi xuống sàn.", en: "Because perfume molecules fall to the floor." },
            { vi: "Vì lọ nước hoa nóng lên.", en: "Because the bottle gets hot." }
          ],
          dung: 1,
          giai: { vi: "Phân tử hơi nước hoa chuyển động hỗn loạn, không ngừng, va chạm với phân tử không khí và lan (khuếch tán) ra khắp phòng.", en: "Perfume vapour molecules move randomly and non-stop, hit air molecules and spread (diffuse) through the room." }
        } },
        { p: { vi: "**Câu hỏi mở đầu:** Chất khí gồm vô số phân tử ta không nhìn thấy. Tại sao có thể dùng một mô hình đơn giản (khí lí tưởng) để dự đoán các định luật về chất khí?", en: "**Big question:** A gas has countless molecules that we cannot see. Why can a simple model (the ideal gas) predict the laws of gases?" } }
      ],
      giang: [
        ["I open this bottle of perfume. Raise your hand when you can smell it.", "Thầy/cô mở lọ nước hoa. Em nào ngửi thấy mùi thì giơ tay."],
        ["The front rows smell it first. The back rows smell it later. Why?", "Các bàn đầu ngửi thấy trước, bàn cuối ngửi thấy sau. Vì sao?"],
        ["Keep the big question in mind. We will answer it at the end of the lesson.", "Hãy nhớ câu hỏi lớn này. Cuối bài ta sẽ trả lời."]
      ],
      hoiGV: [["Who can smell the perfume first: the front row or the back row?", "Bàn đầu hay bàn cuối ngửi thấy trước?", "The front row, because it is closer (bàn đầu, vì gần hơn)."]],
      lenh: [["Raise your hand when you can smell it.", "Giơ tay khi em ngửi thấy mùi."]],
      tu: [["perfume", "/ˈpɜːfjuːm/", "nước hoa"], ["smell", "/smel/", "ngửi, mùi"], ["diffuse", "/dɪˈfjuːz/", "khuếch tán"]],
      meo: "Theo PowerPoint KGV, slide “Khởi động” (mở nắp lọ nước hoa) và PPTVL 12, câu hỏi mở đầu “Tại sao có thể dùng mô hình khí lí tưởng để dự đoán các định luật thực nghiệm về chất khí?” – để treo đến slide Tổng kết."
    },

    /* ===== 5. Khởi động: ô chữ ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "BROWN",
          hang: [
            { dap: "BOILING", vt: 0, goiY: { vi: "Sự hoá hơi xảy ra cả ở bề mặt và trong lòng chất lỏng (Bài 1).", en: "Vaporisation at the surface and inside a liquid (Lesson 1)." } },
            { dap: "PRESSURE", vt: 1, goiY: { vi: "Đại lượng có đơn vị pascal (Pa).", en: "The quantity measured in pascals (Pa)." } },
            { dap: "SOLID", vt: 1, goiY: { vi: "Thể mà phân tử chỉ dao động quanh vị trí cân bằng cố định.", en: "The state in which molecules only vibrate about fixed positions." } },
            { dap: "WATER", vt: 0, goiY: { vi: "Chất có nhiệt dung riêng 4 200 J/kg.K (Bài 4).", en: "The substance with c = 4 200 J/kg·K (Lesson 4)." } },
            { dap: "KELVIN", vt: 5, goiY: { vi: "Đơn vị của nhiệt độ tuyệt đối (Bài 3).", en: "The unit of absolute temperature (Lesson 3)." } }
          ],
          loiKet: { vi: "BROWN – năm 1827, nhà thực vật học Robert Brown quan sát thấy hạt phấn hoa trong nước chuyển động hỗn loạn. Hôm nay: chuyển động Brown trong chất khí!", en: "BROWN – in 1827 the botanist Robert Brown saw pollen grains in water moving randomly. Today: Brownian motion in gases!" }
        } }
      ],
      giang: [["Let's play a crossword. Each row is a word from Chapter I.", "Chơi ô chữ nhé. Mỗi hàng là một từ ở Chương I."], ["Answer in English to get two points.", "Trả lời bằng tiếng Anh được hai điểm."]],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "BROWN (chuyển động Brown)."]],
      lenh: [["Team one, choose a row.", "Đội một chọn hàng."]],
      tu: [["boiling", "/ˈbɔɪlɪŋ/", "sự sôi"], ["pressure", "/ˈpreʃə(r)/", "áp suất"], ["pollen grain", "/ˈpɒlən ɡreɪn/", "hạt phấn hoa"]],
      meo: "Trò chơi khởi động theo kết cấu bài, ôn lại Chương I (Bài 1, 3, 4) và dẫn vào chuyển động Brown."
    },

    /* ===== 6. I.1 Chuyển động Brown trong chất khí ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Chuyển động và tương tác của các phân tử khí", en: "Period 1 · I. Motion and interaction of gas molecules" },
      tieu: { vi: "1. Chuyển động Brown trong chất khí", en: "1. Brownian motion in gases" },
      khoi: [
        { hinh: "vl12-bai08/thi-nghiem-brown.svg", w: 800, h: 380,
          alt: "Sơ đồ thí nghiệm: nguồn sáng chiếu qua thấu kính vào ống thuỷ tinh chứa khói; nhìn qua kính hiển vi đặt phía trên thấy các hạt khói sáng lấp lánh",
          chu: { vi: "Sơ đồ thí nghiệm quan sát chuyển động Brown trong không khí (theo Hình 8.1 SGK).", en: "Set-up for observing Brownian motion in air (after textbook Figure 8.1)." } },
        { p: { vi: "Chuyển động Brown không chỉ xảy ra trong chất lỏng mà **cả trong chất khí**.", en: "Brownian motion happens not only in liquids but **also in gases**." } },
        { ds: [
          { vi: "**Hoạt động 1 (SGK tr.34):** Dựa vào hình, mô tả thí nghiệm quan sát chuyển động Brown trong không khí.", en: "**Activity 1 (p.34):** Use the figure to describe the experiment for observing Brownian motion in air." },
          { vi: "**Gợi ý:** cho khói vào ống thuỷ tinh kín; chiếu sáng mạnh qua thấu kính; các hạt khói tán xạ ánh sáng nên nhìn qua kính hiển vi thấy chúng như những chấm sáng chuyển động không ngừng.", en: "**Hint:** put smoke into a closed glass cell; shine a bright light on it through a lens; smoke particles scatter the light, so through the microscope they look like bright dots that never stop moving." }
        ] }
      ],
      giang: [
        ["Look at the set-up. There is smoke in a small glass cell.", "Quan sát cách bố trí. Có khói trong một ống thuỷ tinh nhỏ."],
        ["Light shines on the smoke. We look through a microscope from above.", "Ánh sáng chiếu vào khói. Ta nhìn qua kính hiển vi từ phía trên."],
        ["We see tiny bright dots. They move all the time.", "Ta thấy những chấm sáng nhỏ. Chúng chuyển động liên tục."]
      ],
      hoiGV: [
        ["Why do we need a bright light?", "Vì sao cần chiếu sáng mạnh?", "Smoke particles scatter light, so we can see them as bright dots (hạt khói tán xạ ánh sáng, ta thấy chấm sáng)."],
        ["Do we see the air molecules themselves?", "Ta có thấy chính các phân tử không khí không?", "No, only the smoke particles that the air molecules hit (không, chỉ thấy hạt khói bị phân tử khí va chạm)."]
      ],
      lenh: [["Discuss in pairs for two minutes.", "Thảo luận theo cặp trong hai phút."]],
      tu: [["smoke particle", "/sməʊk ˈpɑːtɪkl/", "hạt khói"], ["microscope", "/ˈmaɪkrəskəʊp/", "kính hiển vi"], ["scatter", "/ˈskætə(r)/", "tán xạ"], ["glass cell", "/ɡlɑːs sel/", "ống (hộp) thuỷ tinh"]],
      meo: "Theo PowerPoint KGV và PPTVL 12 (CH1), Hoạt động SGK tr.34 câu 1, thảo luận nhóm đôi. Hình vẽ lại theo Hình 8.1 (công cụ đọc PowerPoint không lấy được hình). Không chiếu video: mô tả bằng sơ đồ."
    },

    /* ===== 7. Quỹ đạo hạt khói – kết luận ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Chuyển động và tương tác của các phân tử khí", en: "Period 1 · I. Motion and interaction of gas molecules" },
      tieu: { vi: "Hạt khói chuyển động thế nào? Kết luận", en: "How do smoke particles move? Conclusion" },
      khoi: [
        { cot: [
          [
            { hinh: "vl12-bai08/quy-dao-khoi.svg", w: 800, h: 380,
              alt: "Đường gấp khúc hỗn loạn nối các vị trí của một hạt khói sau những khoảng thời gian bằng nhau, từ điểm đầu đến điểm cuối",
              chu: { vi: "Quỹ đạo của một hạt khói (hình vẽ minh hoạ theo Hình 8.2).", en: "Path of a smoke particle (drawing after Figure 8.2)." } }
          ],
          [
            { ds: [
              { vi: "**Hoạt động 2:** Hạt khói rất nhỏ chuyển động hỗn loạn, không ngừng vì bị các phân tử không khí (chuyển động hỗn loạn) va chạm từ mọi phía – giống hạt phấn hoa trong nước.", en: "**Activity 2:** Tiny smoke particles move randomly and non-stop because randomly moving air molecules hit them from all sides – like pollen grains in water." },
              { vi: "**Hoạt động 3:** Hạt bụi trong tia nắng **không** chuyển động Brown: hạt bụi lớn, lực va chạm từ mọi phía gần như triệt tiêu; bụi rơi do trọng lực, bay lên do dòng đối lưu, đổi hướng do va chạm nhau.", en: "**Activity 3:** Dust in a sunbeam is **not** Brownian motion: dust is big, so the hits from all sides almost cancel; it falls because of gravity, rises with convection currents and changes direction when dust grains hit each other." }
            ] }
          ]
        ] },
        { ghiNho: [
          { vi: "Chất khí được cấu tạo từ các phân tử chuyển động hỗn loạn, không ngừng.", en: "A gas is made of molecules that move randomly and never stop." },
          { vi: "Nhiệt độ của khí càng cao thì tốc độ chuyển động hỗn loạn của các phân tử khí càng lớn (hạt khói chuyển động nhanh hơn khi không khí nóng lên).", en: "The higher the temperature of a gas, the faster its molecules move randomly (smoke particles move faster when the air is warmer)." },
          { vi: "**Chú ý:** “tốc độ phân tử” là tốc độ trung bình v̄ = (v₁ + v₂ + … + vₙ)/n, chỉ có ý nghĩa thống kê khi có rất nhiều phân tử. Ví dụ: ở điều kiện chuẩn (0 °C, 1 atm), phân tử oxygen có tốc độ trung bình cỡ 400 m/s.", en: "**Note:** “molecular speed” means the average speed v̄ = (v₁ + v₂ + … + vₙ)/n; it only has a statistical meaning for very many molecules. Example: at standard conditions (0 °C, 1 atm), oxygen molecules have an average speed of about 400 m/s." }
        ] }
      ],
      giang: [
        ["Look at the path of one smoke particle. It is a random zigzag.", "Quan sát quỹ đạo một hạt khói. Đó là đường gấp khúc hỗn loạn."],
        ["Air molecules hit it from all sides, again and again.", "Phân tử không khí va chạm vào nó từ mọi phía, liên tục."],
        ["A dust grain in a sunbeam is too big. Its motion is not Brownian motion.", "Hạt bụi trong tia nắng quá lớn. Chuyển động của nó không phải chuyển động Brown."]
      ],
      hoiGV: [
        ["What happens to the smoke particles when the air gets hotter?", "Khi không khí nóng lên, hạt khói chuyển động thế nào?", "They move faster (nhanh hơn)."],
        ["Why do we use the average speed of molecules?", "Vì sao dùng tốc độ trung bình của phân tử?", "Molecules have different speeds at the same time, and their speeds keep changing (các phân tử có tốc độ khác nhau và luôn thay đổi)."]
      ],
      lenh: [["Write the two conclusions in your notebook.", "Ghi hai kết luận vào vở."]],
      tu: [["path", "/pɑːθ/", "quỹ đạo, đường đi"], ["zigzag", "/ˈzɪɡzæɡ/", "gấp khúc"], ["convection current", "/kənˈvekʃn ˈkʌrənt/", "dòng đối lưu"], ["average speed", "/ˈævərɪdʒ spiːd/", "tốc độ trung bình"]],
      meo: "Theo PowerPoint KGV (gợi ý câu 2, câu 3, ghi nhớ) và PPTVL 12 (CH2, CH3, kết luận, “Chú ý” về tốc độ trung bình, oxygen cỡ 400 m/s). Kiểm tra: tốc độ trung bình của O₂ ở 0 °C tính theo lí thuyết ≈ 425 m/s, khớp “cỡ 400 m/s”. Quỹ đạo là hình vẽ minh hoạ, không phải số liệu đo."
    },

    /* ===== 8. I.2 Tương tác giữa các phân tử khí ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · I. Chuyển động và tương tác của các phân tử khí", en: "Period 1 · I. Motion and interaction of gas molecules" },
      tieu: { vi: "2. Tương tác giữa các phân tử khí", en: "2. Interaction between gas molecules" },
      khoi: [
        { ds: [
          { vi: "**Hoạt động 1 (SGK tr.35):** Hiện tượng chứng tỏ lực liên kết giữa các phân tử khí rất yếu: chất khí **dễ bị nén**; chất khí **lan toả** khắp không gian theo mọi hướng, luôn chiếm đầy bình chứa.", en: "**Activity 1 (p.35):** Signs that the forces between gas molecules are very weak: a gas is **easy to compress**; a gas **spreads out** in all directions and always fills its container." },
          { vi: "**Hoạt động 2:** Ở 100 °C, 1 atm: nước lỏng ≈ 958 kg/m³, hơi nước ≈ 0,6 kg/m³ → cùng một khối lượng, thể tích hơi gấp ≈ 1 600 lần thể tích lỏng.", en: "**Activity 2:** At 100 °C and 1 atm: liquid water ≈ 958 kg/m³, steam ≈ 0.6 kg/m³ → the same mass of steam takes up ≈ 1 600 times the volume of the liquid." },
          { vi: "Thể tích dành cho mỗi phân tử V ~ d³ (d: khoảng cách giữa các phân tử) → d tăng ∛1600 ≈ **12 lần**. Khoảng cách lớn nên lực liên kết rất yếu.", en: "The volume for each molecule is V ~ d³ (d: distance between molecules) → d grows by ∛1600 ≈ **12 times**. Large distances mean very weak forces." }
        ] },
        { ghiNho: [
          { vi: "Giữa các phân tử khí cũng có lực hút và lực đẩy, gọi chung là lực liên kết.", en: "Gas molecules also attract and repel each other; together these are called intermolecular forces." },
          { vi: "Khoảng cách giữa các phân tử ở thể khí rất lớn so với ở thể lỏng và thể rắn nên lực liên kết giữa chúng rất yếu.", en: "The distance between molecules in a gas is very large compared with liquids and solids, so the forces between them are very weak." }
        ] },
        { hoi: {
          cau: { vi: "Khi khoảng cách giữa các phân tử rất lớn thì giữa các phân tử", en: "When the distance between molecules is very large, between them" },
          chon: [
            { vi: "chỉ có lực hút.", en: "there is only attraction." },
            { vi: "chỉ có lực đẩy.", en: "there is only repulsion." },
            { vi: "có cả lực hút và lực đẩy, lực đẩy mạnh hơn.", en: "there are both forces, and repulsion is stronger." },
            { vi: "lực tương tác rất nhỏ, có thể coi như không đáng kể.", en: "the forces are very small and can be ignored." }
          ],
          dung: 3,
          giai: { vi: "Lực liên kết giảm rất nhanh khi khoảng cách tăng; ở thể khí, khi chưa va chạm, có thể bỏ qua.", en: "Intermolecular forces drop very fast as the distance grows; in a gas they can be ignored between collisions." }
        } }
      ],
      giang: [
        ["You can press the plunger of a closed syringe of air. The air is easy to compress.", "Em ấn được pit-tông của xi lanh kín chứa không khí. Không khí dễ bị nén."],
        ["The same mass of steam takes about one thousand six hundred times more space than water.", "Cùng khối lượng, hơi nước chiếm chỗ gấp khoảng một nghìn sáu trăm lần nước lỏng."],
        ["So the molecules are about twelve times farther apart, and the forces are very weak.", "Vậy các phân tử xa nhau gấp khoảng mười hai lần, và lực liên kết rất yếu."]
      ],
      hoiGV: [
        ["Can you compress water in a closed syringe as easily as air?", "Nén nước trong xi lanh kín có dễ như nén không khí không?", "No, water is very hard to compress (không, nước rất khó nén)."],
        ["Why do we take the cube root of 1 600?", "Vì sao lấy căn bậc ba của 1 600?", "Volume is proportional to distance cubed (thể tích tỉ lệ với lập phương khoảng cách)."]
      ],
      lenh: [["Use your calculator to find the cube root of 1 600.", "Dùng máy tính tìm căn bậc ba của 1 600."]],
      tu: [["compress", "/kəmˈpres/", "nén"], ["intermolecular force", "/ˌɪntəməˈlekjələ fɔːs/", "lực liên kết phân tử"], ["density", "/ˈdensəti/", "khối lượng riêng"], ["steam", "/stiːm/", "hơi nước"]],
      meo: "Theo PowerPoint KGV, Hoạt động SGK tr.35 (trả lời câu 1, 2; ghi nhớ) và PPTVL 12 (CH4, CH5; câu vận dụng 2 – đáp án D). KGV viết “gấp hơn 1 000 lần → khoảng cách hơn 10 lần”; bài giảng tính lại bằng số liệu cụ thể: 958/0,6 ≈ 1 597 ≈ 1 600; ∛1600 ≈ 11,7 ≈ 12. Có thể làm nhanh thí nghiệm nén xi lanh không khí và xi lanh nước."
    },

    /* ===== 9. II. Mô hình động học phân tử chất khí ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · II. Mô hình động học phân tử chất khí", en: "Period 1 · II. The kinetic molecular model of gases" },
      tieu: { vi: "II. Mô hình động học phân tử chất khí", en: "II. The kinetic molecular model of gases" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mô hình động học phân tử chất khí", en: "Kinetic molecular model of gases" }, { vi: "Thí nghiệm, hiện tượng thực tế (Bảng 8.1)", en: "Experiments and real phenomena (Table 8.1)" }],
          hang: [
            [{ vi: "Phân tử khí chuyển động hỗn loạn, không ngừng.", en: "Gas molecules move randomly and never stop." }, { vi: "Chuyển động Brown trong không khí.", en: "Brownian motion in air." }],
            [{ vi: "Kích thước phân tử khí rất nhỏ so với khoảng cách giữa chúng.", en: "Gas molecules are very small compared with the distances between them." }, { vi: "Chất khí dễ bị nén, dễ lan toả; khối lượng riêng của nước lớn hơn hơi nước hơn 1 000 lần.", en: "Gases are easy to compress and spread out; water is over 1 000 times denser than steam." }],
            [{ vi: "Khi chuyển động, phân tử khí va chạm với nhau và với thành bình.", en: "Moving gas molecules collide with each other and with the walls." }, { vi: "Chất khí gây áp suất lên mọi phía của thành bình (bơm bóng căng tròn đều).", en: "A gas pushes on every part of its container (a pumped ball is round and firm all over)." }]
          ]
        } },
        { hinh: "vl12-bai08/mo-hinh-khi.svg", w: 800, h: 380,
          alt: "Hộp chứa các phân tử khí với mũi tên vận tốc theo mọi hướng; một phân tử va chạm thành phải, mũi tên lực tác dụng lên thành; nhiều va chạm gây áp suất",
          chu: { vi: "Các phân tử khí chuyển động hỗn loạn, va chạm với thành bình → áp suất.", en: "Gas molecules move randomly and hit the walls → pressure." } },
        { ghiNho: [
          { vi: "**1.** Chất khí được cấu tạo từ các phân tử có kích thước rất nhỏ so với khoảng cách giữa chúng. Lực liên kết giữa các phân tử ở thể khí rất yếu so với ở thể lỏng và thể rắn.", en: "**1.** A gas is made of molecules that are very small compared with the distances between them. The forces between gas molecules are very weak compared with liquids and solids." },
          { vi: "**2.** Các phân tử khí chuyển động hỗn loạn, không ngừng. Chuyển động này càng nhanh thì nhiệt độ của khí càng cao.", en: "**2.** Gas molecules move randomly and never stop. The faster they move, the higher the temperature of the gas." },
          { vi: "**3.** Khi chuyển động hỗn loạn, các phân tử khí va chạm với nhau và với thành bình. Khi va chạm với thành bình, các phân tử khí tác dụng lực, gây **áp suất** lên thành bình.", en: "**3.** Moving randomly, gas molecules collide with each other and with the walls. When they hit the walls, they exert forces and produce **pressure** on the walls." }
        ] }
      ],
      giang: [
        ["Now we put the facts together. This is the kinetic molecular model of gases.", "Bây giờ ta tổng hợp các sự kiện. Đây là mô hình động học phân tử chất khí."],
        ["It has three ideas: tiny molecules far apart, random motion, and collisions with the walls.", "Mô hình có ba ý: phân tử rất nhỏ ở xa nhau, chuyển động hỗn loạn, và va chạm với thành bình."],
        ["Every hit pushes on the wall. Billions of hits every second make the pressure.", "Mỗi va chạm đẩy lên thành bình. Hàng tỉ va chạm mỗi giây tạo nên áp suất."]
      ],
      hoiGV: [
        ["Why does a gas push on the walls of its container?", "Vì sao chất khí gây áp suất lên thành bình?", "Molecules hit the walls and exert forces on them (phân tử va chạm và tác dụng lực lên thành bình)."],
        ["Why is a pumped football round and firm all over?", "Vì sao quả bóng được bơm căng tròn đều?", "Molecules hit every part of the inside wall, so the pressure acts in all directions (va chạm mọi chỗ, áp suất theo mọi phương)."]
      ],
      lenh: [["Complete Table 8.1 in your group.", "Các nhóm hoàn thành Bảng 8.1."]],
      tu: [["collide", "/kəˈlaɪd/", "va chạm"], ["container wall", "/kənˈteɪnə wɔːl/", "thành bình"], ["kinetic theory", "/kɪˈnetɪk ˈθɪəri/", "thuyết động học"]],
      meo: "Theo PowerPoint KGV, Hoạt động SGK tr.35 (Bảng 8.1, đáp án hai ô trống) và slide “Kết luận” ba ý; PPTVL 12, CH6 và câu hỏi “Vì sao chất khí gây áp suất lên thành bình?”. Ô thứ 3 của Bảng 8.1 do bài giảng điền (áp suất lên mọi phía) – thầy đối chiếu SGV. Hết tiết 1: giao 3.1.NC1b – làm sơ đồ tư duy số về ba ý của mô hình (slide 12)."
    },

    /* ===== 10. III. Khí lí tưởng ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · III. Khí lí tưởng", en: "Period 2 · III. Ideal gases" },
      tieu: { vi: "III. Khí lí tưởng", en: "III. Ideal gases" },
      khoi: [
        { p: { vi: "Để tìm hiểu tính chất của chất khí, người ta dùng một mô hình **đơn giản hơn khí thực** nhưng vẫn phản ánh được các đặc điểm cơ bản của nó:", en: "To study the properties of gases, we use a model that is **simpler than a real gas** but still shows its basic features:" } },
        { ds: [
          { vi: "Các phân tử khí được coi là **chất điểm**, không tương tác với nhau khi chưa va chạm.", en: "Gas molecules are treated as **point particles** that do not interact before they collide." },
          { vi: "Các phân tử khí tương tác khi va chạm với nhau và với thành bình; các va chạm này là **va chạm hoàn toàn đàn hồi**.", en: "Gas molecules interact only when they collide with each other or with the walls; these collisions are **perfectly elastic**." }
        ], so: true },
        { p: { vi: "Chất khí trong mô hình trên gọi là **khí lí tưởng**.", en: "A gas in this model is called an **ideal gas**." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Khí lí tưởng", en: "Ideal gas" }, { vi: "Khí thực", en: "Real gas" }],
          hang: [
            [{ vi: "Kích thước phân tử", en: "Size of molecules" }, { vi: "Bỏ qua (chất điểm)", en: "Ignored (point particles)" }, { vi: "Có kích thước", en: "Have a size" }],
            [{ vi: "Lực tương tác khi chưa va chạm", en: "Forces before collisions" }, { vi: "Không có", en: "None" }, { vi: "Có (rất yếu)", en: "Yes (very weak)" }],
            [{ vi: "Va chạm", en: "Collisions" }, { vi: "Hoàn toàn đàn hồi", en: "Perfectly elastic" }, { vi: "Gần đàn hồi", en: "Nearly elastic" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Mô hình khí lí tưởng **không** có giả thiết nào sau đây?", en: "Which is **not** an assumption of the ideal gas model?" },
          chon: [
            { vi: "Phân tử khí được coi là chất điểm.", en: "Gas molecules are point particles." },
            { vi: "Phân tử khí hút nhau mạnh khi ở xa nhau.", en: "Gas molecules attract each other strongly when far apart." },
            { vi: "Va chạm của phân tử với thành bình là hoàn toàn đàn hồi.", en: "Collisions with the walls are perfectly elastic." },
            { vi: "Phân tử chỉ tương tác khi va chạm.", en: "Molecules interact only when they collide." }
          ],
          dung: 1,
          giai: { vi: "Khí lí tưởng bỏ qua tương tác giữa các phân tử khi chưa va chạm.", en: "An ideal gas ignores the forces between molecules before they collide." }
        } }
      ],
      giang: [
        ["Real gases are complicated. So we use a simpler model: the ideal gas.", "Khí thực rất phức tạp. Vì vậy ta dùng mô hình đơn giản hơn: khí lí tưởng."],
        ["In an ideal gas, molecules are points. They only interact when they collide.", "Trong khí lí tưởng, phân tử là chất điểm. Chúng chỉ tương tác khi va chạm."],
        ["The collisions are perfectly elastic, so no kinetic energy is lost.", "Va chạm hoàn toàn đàn hồi nên không mất động năng."]
      ],
      hoiGV: [
        ["What does “perfectly elastic” mean?", "“Hoàn toàn đàn hồi” nghĩa là gì?", "The total kinetic energy is the same before and after the collision (tổng động năng trước và sau va chạm như nhau)."],
        ["When does a real gas behave almost like an ideal gas?", "Khi nào khí thực gần giống khí lí tưởng?", "At low pressure and not too low temperature (áp suất thấp, nhiệt độ không quá thấp)."]
      ],
      tu: [["point particle", "/pɔɪnt ˈpɑːtɪkl/", "chất điểm"], ["perfectly elastic collision", "/ˈpɜːfɪktli ɪˈlæstɪk kəˈlɪʒn/", "va chạm hoàn toàn đàn hồi"], ["real gas", "/rɪəl ɡæs/", "khí thực"]],
      meo: "Theo PowerPoint KGV (mục 03 Khí lí tưởng: trình bày mô hình, so sánh khí lí tưởng – khí thực) và PPTVL 12 (mô hình khí lí tưởng; “bỏ qua thể tích phân tử, bỏ qua tương tác khi chưa va chạm, va chạm hoàn toàn đàn hồi nên mô tả đơn giản hơn”). Ý “áp suất thấp, nhiệt độ không quá thấp” lấy từ trang bài học của trang web."
    },

    /* ===== 11. Hoạt động SGK tr.36 ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Khí lí tưởng", en: "Period 2 · III. Ideal gases" },
      tieu: { vi: "Dùng mô hình: giảm thể tích, áp suất thay đổi thế nào?", en: "Use the model: what happens to the pressure when the volume decreases?" },
      khoi: [
        { p: { vi: "**Hoạt động (SGK tr.36):** Một khối lượng khí xác định, giữ nguyên nhiệt độ, giảm thể tích bình chứa. Dùng mô hình động học phân tử chứng tỏ áp suất tăng. Tìm ví dụ thực tế.", en: "**Activity (p.36):** A fixed mass of gas is kept at the same temperature while the volume of its container decreases. Use the model to show that the pressure rises. Find a real example." } },
        { ds: [
          { vi: "Giảm thể tích **2 lần** → mật độ phân tử tăng 2 lần → số va chạm lên thành bình (trong mỗi giây, trên mỗi m²) tăng 2 lần.", en: "Halve the volume → the number of molecules per m³ doubles → the number of hits on the walls (per second, per m²) doubles." },
          { vi: "Nhiệt độ không đổi → tốc độ trung bình, động lượng trung bình của phân tử không đổi → lực của mỗi va chạm không đổi.", en: "The temperature stays the same → the average speed and momentum of the molecules stay the same → each hit gives the same force." },
          { vi: "→ Dự đoán: áp suất tăng **2 lần**. (Bài 9 sẽ kiểm chứng bằng thí nghiệm: định luật Boyle.)", en: "→ Prediction: the pressure **doubles**. (Lesson 9 will test this by experiment: Boyle's law.)" },
          { vi: "**Ví dụ:** bịt đầu bơm xe đạp rồi ấn pit-tông, càng ấn càng nặng tay; bóp quả bóng bay, bóng căng hơn.", en: "**Examples:** block the end of a bicycle pump and push the piston – it gets harder and harder; squeeze a balloon – it becomes tighter." }
        ], so: true }
      ],
      giang: [
        ["Halve the volume. The molecules are twice as crowded.", "Giảm thể tích một nửa. Các phân tử chen chúc gấp đôi."],
        ["They hit the wall twice as often, with the same force each time.", "Chúng va vào thành bình nhiều gấp đôi, mỗi lần với lực như cũ."],
        ["So the pressure doubles. We will test this in the next lesson.", "Vậy áp suất tăng gấp đôi. Bài sau ta sẽ kiểm chứng điều này."]
      ],
      hoiGV: [
        ["Why must the temperature stay the same?", "Vì sao nhiệt độ phải giữ không đổi?", "So that the speed of molecules and the force of each hit do not change (để tốc độ phân tử và lực mỗi va chạm không đổi)."],
        ["Block the end of a bicycle pump and push. What do you feel?", "Bịt đầu bơm xe đạp rồi ấn, em cảm thấy gì?", "It is harder to push because the pressure rises (nặng tay hơn vì áp suất tăng)."]
      ],
      lenh: [["Explain it to your partner in three steps.", "Giải thích cho bạn bên cạnh theo ba bước."]],
      tu: [["volume", "/ˈvɒljuːm/", "thể tích"], ["bicycle pump", "/ˈbaɪsɪkl pʌmp/", "bơm xe đạp"], ["piston", "/ˈpɪstən/", "pit-tông"]],
      meo: "Theo PowerPoint KGV, Hoạt động SGK tr.36 và phần trả lời (giảm thể tích 2 lần → mật độ, số va chạm tăng 2 lần; nhiệt độ không đổi → lực mỗi va chạm không đổi) và PPTVL 12, CH7. Đây là cầu nối sang Bài 9. Định luật Boyle."
    },

    /* ===== 12. Năng lực số: tìm kiếm & mô phỏng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Năng lực số", en: "Period 2 · Digital skills" },
      tieu: { vi: "Hoạt động số: tìm, dùng mô phỏng và hệ thống hoá", en: "Digital task: find and use a simulation, then sum up" },
      khoi: [
        { ds: [
          { vi: "**Bước 1 – Tìm kiếm (1.1.NC1b):** dùng từ khoá tiếng Anh “Brownian motion simulation”, “gas properties simulation”, thêm dấu ngoặc kép để tìm đúng cụm từ. Lọc nguồn: trang của trường đại học, tổ chức giáo dục (ví dụ PhET của Đại học Colorado); tránh trang đòi cài ứng dụng lạ.", en: "**Step 1 – Search (1.1.NC1b):** use English keywords “Brownian motion simulation”, “gas properties simulation”; put quotation marks around a phrase to find it exactly. Filter: choose sites of universities or education groups (e.g. PhET from the University of Colorado); avoid sites that ask you to install strange apps." },
          { vi: "**Bước 2 – Dùng mô phỏng (5.2.NC1b):** bơm khí vào hộp; quan sát phân tử chuyển động hỗn loạn, va chạm thành hộp; tăng nhiệt độ thấy phân tử chuyển động nhanh hơn.", en: "**Step 2 – Use it (5.2.NC1b):** pump gas into the box; watch the molecules move randomly and hit the walls; raise the temperature and see them move faster." },
          { vi: "**Bước 3 – Hệ thống hoá (3.1.NC1b):** làm sơ đồ tư duy số (hoặc 3 trang trình chiếu): nhánh 1 – chuyển động Brown; nhánh 2 – ba ý của mô hình; nhánh 3 – khí lí tưởng; chèn ảnh chụp màn hình mô phỏng và ghi nguồn.", en: "**Step 3 – Sum up (3.1.NC1b):** make a digital mind map (or 3 slides): branch 1 – Brownian motion; branch 2 – the three ideas of the model; branch 3 – the ideal gas; add screenshots of the simulation and write the source." }
        ], so: true },
        { p: { vi: "Không có mạng: dùng ba sơ đồ của bài; hoặc học sinh đóng vai “phân tử khí” chạy tự do trong một khung vẽ trên sân, va chạm “thành bình”; vẽ sơ đồ tư duy trên giấy rồi chụp ảnh nộp.", en: "No internet? Use the three diagrams in this lesson, or let students act as “gas molecules” running freely inside a frame drawn on the schoolyard and bumping into its “walls”; draw the mind map on paper and send a photo." } }
      ],
      giang: [
        ["Search with English keywords and choose a reliable site.", "Tìm bằng từ khoá tiếng Anh và chọn trang đáng tin cậy."],
        ["In the simulation, pump in some gas and watch the molecules.", "Trong mô phỏng, bơm một ít khí vào và quan sát các phân tử."],
        ["Then make a mind map with three branches.", "Sau đó làm sơ đồ tư duy có ba nhánh."]
      ],
      hoiGV: [
        ["How do you know a simulation website is reliable?", "Làm sao biết trang mô phỏng đáng tin cậy?", "Made by a university or education group, author shown, no strange downloads (do trường/tổ chức giáo dục làm, rõ tác giả, không bắt tải ứng dụng lạ)."],
        ["Are the molecules in the simulation real molecules?", "Phân tử trong mô phỏng có phải phân tử thật không?", "No, they are a model: very few, drawn as balls, slowed down (không, đó là mô hình)."]
      ],
      lenh: [["Work in pairs: one searches, one writes down the sources.", "Làm theo cặp: một bạn tìm, một bạn ghi nguồn."], ["Take a screenshot for your mind map.", "Chụp màn hình để đưa vào sơ đồ tư duy."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khoá"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"], ["screenshot", "/ˈskriːnʃɒt/", "ảnh chụp màn hình"], ["branch", "/brɑːntʃ/", "nhánh"]],
      meo: "Hoạt động cho năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1b (Phụ lục I/III). Trang trình chiếu không nhúng liên kết ngoài – học sinh tự tìm theo từ khoá (chính là kĩ năng 1.1). Bước 3 có thể giao về nhà nếu thiếu thời gian (xem slide Nhiệm vụ về nhà)."
    },

    /* ===== 13. AI: từ vi mô đến vĩ mô ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · AI – NLc, NLd", en: "Period 2 · AI – NLc, NLd" },
      tieu: { vi: "Hoạt động AI: từ dữ liệu từng phân tử đến áp suất", en: "AI task: from data on each molecule to pressure" },
      khoi: [
        { ds: [
          { vi: "**NLc – máy tính xử lí dữ liệu thế nào?** Mô phỏng lưu vị trí và vận tốc của hàng nghìn phân tử; sau mỗi bước thời gian rất ngắn, cập nhật chúng và đếm số va chạm, lực lên thành → **trung bình** thành áp suất (vi mô → vĩ mô). AI (học máy) có thể học từ rất nhiều dữ liệu như vậy để **dự báo nhanh** kết quả.", en: "**NLc – how does the computer handle data?** The simulation stores the position and velocity of thousands of molecules; after each tiny time step it updates them and counts the hits and forces on the walls → it **averages** them into a pressure (micro → macro). AI (machine learning) can learn from lots of such data to **predict** results quickly." },
          { vi: "**Ví dụ tính trung bình:** 4 phân tử có tốc độ 300, 400, 500, 600 m/s → v̄ = (300 + 400 + 500 + 600)/4 = **450 m/s**. Máy tính làm phép tính này cho hàng triệu phân tử.", en: "**Averaging example:** 4 molecules move at 300, 400, 500, 600 m/s → v̄ = (300 + 400 + 500 + 600)/4 = **450 m/s**. A computer does this for millions of molecules." }
        ] },
        { bang: {
          dau: [{ vi: "NLd – thử đổi tham số (V không đổi)", en: "NLd – change one input (constant V)" }, { vi: "Dự đoán theo mô hình", en: "Prediction from the model" }, { vi: "Em quan sát được", en: "What you see" }],
          hang: [
            [{ vi: "Tăng gấp đôi số hạt, giữ T", en: "Double the number of particles, keep T" }, { vi: "Số va chạm gấp đôi → p tăng ≈ 2 lần", en: "Twice as many hits → p about doubles" }, { vi: "…", en: "…" }],
            [{ vi: "Tăng nhiệt độ (hạt nhanh hơn), giữ số hạt", en: "Raise T (faster particles), keep the number" }, { vi: "Va chạm mạnh hơn, thường xuyên hơn → p tăng", en: "Harder, more frequent hits → p rises" }, { vi: "…", en: "…" }],
            [{ vi: "Rất ít hạt (ví dụ 5 hạt)", en: "Very few particles (e.g. 5)" }, { vi: "Số đo p dao động mạnh, khó đọc", en: "The p reading jumps around" }, { vi: "…", en: "…" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Vì sao với rất ít hạt, áp suất đo trong mô phỏng dao động mạnh?", en: "Why does the pressure in the simulation jump around when there are very few particles?" },
          chon: [
            { vi: "Vì mô phỏng bị lỗi.", en: "Because the simulation is broken." },
            { vi: "Vì áp suất là đại lượng trung bình, cần rất nhiều va chạm mới ổn định.", en: "Because pressure is an average and needs very many hits to be steady." },
            { vi: "Vì ít hạt thì nhiệt độ bằng 0.", en: "Because few particles means zero temperature." },
            { vi: "Vì các hạt không va chạm với thành.", en: "Because the particles do not hit the walls." }
          ],
          dung: 1,
          giai: { vi: "Áp suất (cũng như tốc độ trung bình) chỉ có ý nghĩa thống kê khi có rất nhiều phân tử.", en: "Pressure (like the average speed) only has a statistical meaning for very many molecules." }
        } }
      ],
      giang: [
        ["The computer follows every particle and counts every hit on the wall.", "Máy tính theo dõi từng hạt và đếm từng va chạm lên thành."],
        ["Then it takes an average. This average is the pressure we see.", "Sau đó nó lấy trung bình. Giá trị trung bình này là áp suất ta thấy."],
        ["Change one input at a time. Predict first, then test.", "Mỗi lần chỉ đổi một tham số. Dự đoán trước, rồi kiểm thử."]
      ],
      hoiGV: [
        ["Why should we change only one input at a time?", "Vì sao mỗi lần chỉ đổi một tham số?", "So we know which input causes the change (để biết tham số nào gây ra thay đổi)."],
        ["Does the result of the simulation prove the model?", "Kết quả mô phỏng có chứng minh được mô hình không?", "Not alone; it must agree with real experiments (chưa đủ, phải khớp với thí nghiệm thật)."]
      ],
      lenh: [["Fill in the last column with what you see.", "Điền cột cuối bằng kết quả em quan sát."]],
      tu: [["average", "/ˈævərɪdʒ/", "giá trị trung bình"], ["input", "/ˈɪnpʊt/", "đầu vào, tham số"], ["predict", "/prɪˈdɪkt/", "dự đoán, dự báo"], ["statistical", "/stəˈtɪstɪkl/", "thống kê"]],
      meo: "Đáp ứng NLc, NLd (khung 3439) và mục tiêu AI (vi mô → vĩ mô) của Phụ lục I/III. Dùng mô phỏng “Gas Properties” (PhET, có bản tải về chạy không cần mạng). Cột “Em quan sát được” để học sinh tự điền – không đưa số đo cụ thể. Nói đúng mức: mô phỏng PhET là thuật toán vật lí, không phải AI; AI học từ dữ liệu như vậy để dự báo. Ví dụ tốc độ trung bình theo trang bài học (450 m/s)."
    },

    /* ===== 14. Luyện tập: trắc nghiệm ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: Theo dòng thời gian", en: "Exercises: Along the timeline" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Chất khí được cấu tạo từ các …… có kích thước rất nhỏ so với khoảng cách giữa chúng.", en: "1. A gas is made of …… that are very small compared with the distances between them." },
          chon: [{ vi: "phân tử", en: "molecules" }, { vi: "nguyên tử", en: "atoms" }, { vi: "electron", en: "electrons" }, { vi: "hạt nhân", en: "nuclei" }],
          dung: 0,
          giai: { vi: "Theo mô hình động học phân tử: phân tử.", en: "In the kinetic molecular model: molecules." }
        } },
        { hoi: {
          cau: { vi: "2. Các phân tử khí chuyển động nhanh hơn trước thì nhiệt độ của khối khí", en: "2. If the gas molecules move faster than before, the temperature of the gas" },
          chon: [{ vi: "tăng lên.", en: "rises." }, { vi: "giảm đi.", en: "falls." }, { vi: "không đổi.", en: "stays the same." }, { vi: "không xác định được.", en: "cannot be known." }],
          dung: 0,
          giai: { vi: "Chuyển động càng nhanh thì nhiệt độ càng cao.", en: "The faster the motion, the higher the temperature." }
        } },
        { hoi: {
          cau: { vi: "3. Nội dung nào **không** phải là tính chất của phân tử khí?", en: "3. Which is **not** a property of gas molecules?" },
          chon: [
            { vi: "Chuyển động hỗn loạn, không ngừng.", en: "They move randomly and never stop." },
            { vi: "Nhiệt độ càng cao, chuyển động càng nhanh.", en: "The higher the temperature, the faster they move." },
            { vi: "Va chạm vào thành bình gây ra áp suất.", en: "Their hits on the walls cause pressure." },
            { vi: "Dao động quanh các vị trí cân bằng cố định.", en: "They vibrate about fixed positions." }
          ],
          dung: 3,
          giai: { vi: "Dao động quanh vị trí cân bằng cố định là đặc điểm của phân tử chất rắn.", en: "Vibrating about fixed positions describes molecules in a solid." }
        } }
      ],
      giang: [["Answer each question. Then tell us why.", "Trả lời từng câu, rồi giải thích vì sao."]],
      hoiGV: [["Which state has molecules that vibrate about fixed positions?", "Thể nào có phân tử dao động quanh vị trí cố định?", "Solid (thể rắn)."]],
      lenh: [["Show your answer cards: A, B, C or D.", "Giơ thẻ đáp án: A, B, C hoặc D."]],
      tu: [["property", "/ˈprɒpəti/", "tính chất"], ["vibrate", "/vaɪˈbreɪt/", "dao động"]],
      meo: "Theo PowerPoint KGV, trò chơi “Theo dòng thời gian” Câu 1, 2, 5 (Câu 3, 4 đưa vào hộp quà và đúng/sai). Câu 1: tệp gốc đặt đáp án “phân tử hoặc nguyên tử” ở đầu – bài giảng chọn “phân tử” theo kết luận SGK và đổi phương án nhiễu để chỉ có một đáp án đúng."
    },

    /* ===== 15. Luyện tập: đúng/sai ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 20,
          cau: [
            { vi: "Trong mô hình khí lí tưởng, kích thước phân tử rất nhỏ so với khoảng cách trung bình giữa chúng.", en: "In the ideal gas model, molecules are very small compared with the average distance between them.", dung: true,
              giai: { vi: "Đúng: phân tử được coi là chất điểm.", en: "True: they are treated as point particles." } },
            { vi: "Tổng thể tích của các phân tử khí đáng kể so với thể tích bình chứa.", en: "The total volume of the gas molecules is large compared with the container.", dung: false,
              giai: { vi: "Sai: tổng thể tích các phân tử rất nhỏ, bỏ qua được.", en: "False: it is tiny and can be ignored." } },
            { vi: "Giữa hai lần va chạm liên tiếp, phân tử khí lí tưởng chuyển động thẳng biến đổi đều.", en: "Between two collisions, an ideal gas molecule moves with uniform acceleration.", dung: false,
              giai: { vi: "Sai: không có lực tác dụng nên chuyển động thẳng đều.", en: "False: no force acts, so it moves in a straight line at constant speed." } },
            { vi: "Chuyển động của các phân tử khí tuân theo các định luật Newton.", en: "The motion of gas molecules obeys Newton's laws.", dung: true,
              giai: { vi: "Đúng: mô hình coi phân tử như chất điểm tuân theo cơ học Newton.", en: "True: the model treats molecules as particles that obey Newton's mechanics." } },
            { vi: "Khi va chạm với thành bình, phân tử khí không tương tác gì với thành bình.", en: "When a gas molecule hits the wall, it does not interact with the wall.", dung: false,
              giai: { vi: "Sai: phân tử tác dụng lực, truyền động lượng cho thành bình, gây áp suất.", en: "False: it exerts a force, gives momentum to the wall and causes pressure." } },
            { vi: "Hạt bụi bay trong tia nắng chiếu qua cửa sổ là chuyển động Brown.", en: "Dust moving in a sunbeam through a window is Brownian motion.", dung: false,
              giai: { vi: "Sai: hạt bụi quá lớn; nó chuyển động do trọng lực và dòng đối lưu.", en: "False: dust is too big; it moves because of gravity and convection." } },
            { vi: "Ở thể khí, các phân tử sắp xếp có trật tự.", en: "In a gas, the molecules are arranged in order.", dung: false,
              giai: { vi: "Sai: phân tử khí chuyển động hỗn loạn.", en: "False: gas molecules move randomly." } }
          ]
        } }
      ],
      giang: [["Listen and decide: true or false?", "Nghe và quyết định: đúng hay sai?"]],
      hoiGV: [["What kind of motion has no force acting on it?", "Vật không chịu lực nào thì chuyển động thế nào?", "Uniform straight-line motion (thẳng đều)."]],
      lenh: [["You have twenty seconds for each statement.", "Mỗi câu có hai mươi giây."]],
      tu: [["uniform motion", "/ˈjuːnɪfɔːm ˈməʊʃn/", "chuyển động đều"], ["momentum", "/məˈmentəm/", "động lượng"]],
      meo: "Theo PowerPoint KGV, câu đúng/sai a–d (tệp gốc không có đáp án; bài giảng chọn Đ, S, S, Đ – câu a viết lại theo SGK) và Câu 4 “Theo dòng thời gian”; PPTVL 12, câu vận dụng 4 (sắp xếp có trật tự – sai). Thầy kiểm tra lại câu a, d với SGV."
    },

    /* ===== 16. Luyện tập: hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Tính chất nào **không** phải của phân tử?", en: "Which is **not** a property of molecules?" },
              chon: ["Chuyển động không ngừng / never stop moving", "Giữa các phân tử có khoảng cách / have gaps between them", "Có lúc đứng yên, có lúc chuyển động / sometimes still, sometimes moving", "Càng nhanh thì nhiệt độ càng cao / faster means hotter"], dung: 2,
              dap: { vi: "Phân tử chuyển động không ngừng, không có lúc đứng yên.", en: "Molecules never stop moving." } },
            { cau: { vi: "Ở thể khí, lực tương tác giữa các phân tử", en: "In a gas, the forces between molecules are" },
              chon: ["rất mạnh / very strong", "rất yếu / very weak", "không có / zero", "mạnh hơn thể rắn / stronger than in solids"], dung: 1,
              dap: { vi: "Rất yếu.", en: "Very weak." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "Cùng khối lượng, thể tích hơi lớn gấp khoảng 1 000 lần thể tích lỏng. Khoảng cách giữa các phân tử gấp khoảng", en: "The same mass of vapour takes about 1 000 times the volume of the liquid. The distance between molecules is about" },
              chon: ["10 lần / 10 times", "100 lần / 100 times", "1 000 lần / 1 000 times", "3 lần / 3 times"], dung: 0,
              dap: { vi: "∛1000 = 10 lần.", en: "∛1000 = 10 times." } },
            { cau: { vi: "Giữ nhiệt độ không đổi, giảm thể tích khí 3 lần thì áp suất khí", en: "At constant temperature, the volume of a gas is cut to one third. The pressure" },
              chon: ["tăng 3 lần / triples", "giảm 3 lần / falls to 1/3", "tăng 9 lần / rises 9 times", "không đổi / stays the same"], dung: 0,
              dap: { vi: "Mật độ phân tử và số va chạm tăng 3 lần, lực mỗi va chạm không đổi → p tăng 3 lần.", en: "Three times as many molecules per m³ and hits; same force each hit → p triples." } },
            { cau: { vi: "Năm phân tử có tốc độ 200, 300, 400, 500, 600 m/s. Tốc độ trung bình là", en: "Five molecules move at 200, 300, 400, 500, 600 m/s. Their average speed is" },
              chon: ["400 m/s", "500 m/s", "2 000 m/s", "300 m/s"], dung: 0,
              dap: { vi: "v̄ = 2 000/5 = 400 m/s.", en: "v̄ = 2 000/5 = 400 m/s." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Các phân tử khí chuyển động hỗn loạn, không ngừng.”", en: "Read aloud in English: gas molecules and their motion." },
              dap: { vi: "“Gas molecules move randomly and never stop.”", en: "“Gas molecules move randomly and never stop.”" } }
          ]
        } }
      ],
      giang: [["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."]],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have ten seconds to discuss.", "Các em có mười giây để bàn."]],
      tu: [["mystery box", "/ˈmɪstri bɒks/", "hộp quà bí mật"]],
      meo: "Theo PowerPoint PPTVL 12, câu vận dụng 1 (đáp án C), 3 (đáp án B); KGV, Hoạt động tr.35 (khoảng cách hơn 10 lần) và tr.36 (đổi thành giảm 3 lần). Đã tính lại: ∛1000 = 10; (200 + 300 + 400 + 500 + 600)/5 = 400 m/s."
    },

    /* ===== 17. Vận dụng ===== */
    {
      phut: 4,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: chất khí quanh em", en: "Application: gases around you" },
      khoi: [
        { p: { vi: "**1. (KGV)** Mở nắp lọ nước hoa, vì sao các bạn ngồi cuối lớp chưa ngửi thấy mùi? Làm thế nào để các bạn ngửi thấy mà không thay đổi vị trí?", en: "**1.** After the perfume bottle is opened, why can't students at the back smell it yet? How can they smell it without moving anything?" } },
        { p: { vi: "**Gợi ý:** các phân tử nước hoa chưa kịp chuyển động tới cuối lớp. Cách: chờ thêm thời gian; tăng nhiệt độ phòng để phân tử chuyển động nhanh hơn; hoặc bật quạt tạo dòng không khí.", en: "**Hint:** the perfume molecules have not reached the back yet. Ways: wait longer; warm the room so the molecules move faster; or turn on a fan to make the air flow." } },
        { p: { vi: "**2. Ô nhiễm không khí:** khí thải, bụi mịn lan toả theo mọi hướng nhờ chuyển động hỗn loạn của phân tử khí và gió. Theo WHO, ô nhiễm không khí gây ra hàng triệu ca tử vong sớm mỗi năm; nó còn góp phần gây mưa axit và làm Trái Đất nóng lên. Em có thể làm gì? (đi xe buýt, xe đạp, trồng cây, không đốt rác…)", en: "**2. Air pollution:** exhaust gases and fine dust spread in all directions because of the random motion of gas molecules and wind. The WHO says air pollution causes millions of early deaths every year; it also adds to acid rain and global warming. What can you do? (take the bus, cycle, plant trees, don't burn rubbish…)" } },
        { p: { vi: "**Em có biết?** Plasma – “thể thứ tư” của chất – là chất khí bị ion hoá mạnh, gồm ion dương và electron tự do, dẫn điện được (tia sét, Mặt Trời).", en: "**Did you know?** Plasma – the “fourth state” of matter – is a strongly ionised gas of positive ions and free electrons that conducts electricity (lightning, the Sun)." } }
      ],
      giang: [
        ["Why can't the back row smell the perfume at first?", "Vì sao lúc đầu bàn cuối chưa ngửi thấy mùi nước hoa?"],
        ["Pollutants in the air also spread out in all directions.", "Chất gây ô nhiễm trong không khí cũng lan ra mọi hướng."],
        ["What can we do to keep the air clean?", "Chúng ta có thể làm gì để giữ không khí sạch?"]
      ],
      hoiGV: [
        ["Why does warming the room help?", "Vì sao làm ấm phòng lại giúp ngửi thấy nhanh hơn?", "Molecules move faster at higher temperature (nhiệt độ cao, phân tử chuyển động nhanh hơn)."],
        ["Name one way to reduce air pollution in Phu Quoc.", "Kể một cách giảm ô nhiễm không khí ở Phú Quốc.", "Use public transport or bicycles, don't burn rubbish, plant trees (đi xe buýt, xe đạp, không đốt rác, trồng cây)."]
      ],
      lenh: [["Discuss in your group and share one idea.", "Thảo luận nhóm và chia sẻ một ý tưởng."]],
      tu: [["air pollution", "/eə pəˈluːʃn/", "ô nhiễm không khí"], ["acid rain", "/ˈæsɪd reɪn/", "mưa axit"], ["public transport", "/ˈpʌblɪk ˈtrænspɔːt/", "giao thông công cộng"], ["plasma", "/ˈplæzmə/", "plasma"]],
      meo: "Theo PowerPoint KGV (vận dụng “bạn cuối lớp” có đáp án) và PPTVL 12 (ô nhiễm không khí, mưa axit, giao thông công cộng; plasma). Tệp PPTVL 12 ghi “7 triệu người tử vong mỗi năm do hạt bụi siêu nhỏ” – bài giảng chỉ ghi “hàng triệu ca tử vong sớm” để tránh số liệu không chắc. Phần plasma chỉ giới thiệu 1 ý."
    },

    /* ===== 18. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["Brownian motion", "chuyển động Brown"],
            ["random motion", "chuyển động hỗn loạn"],
            ["smoke particle", "hạt khói"],
            ["collision", "va chạm"],
            ["container wall", "thành bình"],
            ["pressure", "áp suất"],
            ["intermolecular force", "lực liên kết phân tử"],
            ["ideal gas", "khí lí tưởng"],
            ["point particle", "chất điểm"],
            ["perfectly elastic collision", "va chạm hoàn toàn đàn hồi"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Match the cards.", "Cùng ôn từ mới. Ghép các thẻ."]],
      hoiGV: [["What causes the pressure of a gas?", "Áp suất chất khí do đâu mà có?", "Molecules colliding with the walls (phân tử va chạm thành bình)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 19. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Chuyển động Brown của hạt khói chứng tỏ phân tử khí chuyển động hỗn loạn, không ngừng; nhiệt độ càng cao, chuyển động càng nhanh.", en: "The Brownian motion of smoke shows that gas molecules move randomly and never stop; the higher the temperature, the faster they move." },
          { vi: "Phân tử khí rất nhỏ so với khoảng cách giữa chúng; lực liên kết rất yếu.", en: "Gas molecules are tiny compared with the distances between them; the forces between them are very weak." },
          { vi: "Va chạm của phân tử khí với thành bình gây ra áp suất.", en: "Collisions of gas molecules with the walls cause pressure." },
          { vi: "Khí lí tưởng: phân tử là chất điểm, chỉ tương tác khi va chạm; va chạm hoàn toàn đàn hồi.", en: "Ideal gas: molecules are point particles that interact only when they collide; collisions are perfectly elastic." }
        ] },
        { p: { vi: "Trả lời câu hỏi mở đầu: mô hình khí lí tưởng giữ lại các đặc điểm cơ bản của khí thực (chuyển động hỗn loạn, va chạm gây áp suất) nhưng bỏ qua những yếu tố nhỏ (kích thước, lực khi chưa va chạm) nên tính toán đơn giản mà vẫn dự đoán đúng các định luật chất khí (Bài 9, 10, 11).", en: "Answer to the big question: the ideal gas model keeps the basic features of real gases (random motion, collisions causing pressure) but ignores small effects (molecular size, forces before collisions), so it is simple to use and still predicts the gas laws correctly (Lessons 9, 10, 11)." } }
      ],
      giang: [["Let's sum up the three ideas of the model and the ideal gas.", "Cùng tổng kết ba ý của mô hình và khí lí tưởng."], ["A simple model can still predict real laws.", "Một mô hình đơn giản vẫn dự đoán được các định luật thực tế."]],
      hoiGV: [["Why can a simple model predict the gas laws?", "Vì sao một mô hình đơn giản dự đoán được các định luật chất khí?", "It keeps the main features and ignores small effects (giữ đặc điểm chính, bỏ qua yếu tố nhỏ)."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["gas law", "/ɡæs lɔː/", "định luật chất khí"]],
      meo: "Tổng hợp từ ghi nhớ và kết luận của hai bộ PowerPoint; trả lời câu hỏi mở đầu của PPTVL 12."
    },

    /* ===== 20. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Xem lại kiến thức Bài 8; hoàn thành bài tập trong sách bài tập Vật lí 12 và đề luyện tập Bài 8 trên trang.", en: "Review Lesson 8; finish the exercises in the Physics 12 workbook and the Lesson 8 practice test on the website." },
          { vi: "**Sản phẩm số (3.1.NC1b, 1.1.NC1b):** hoàn thiện sơ đồ tư duy số về ba ý của mô hình động học phân tử và khí lí tưởng, có ảnh chụp mô phỏng và ghi nguồn.", en: "**Digital product (3.1.NC1b, 1.1.NC1b):** finish the digital mind map on the three ideas of the kinetic molecular model and the ideal gas, with simulation screenshots and sources." },
          { vi: "**AI (NLc, NLd):** trong mô phỏng, giữ nguyên số hạt và thể tích, tăng dần nhiệt độ; ghi 3 số đo áp suất và nhận xét xu hướng.", en: "**AI (NLc, NLd):** in the simulation, keep the number of particles and the volume, raise the temperature step by step; record 3 pressure readings and describe the trend." },
          { vi: "Chuẩn bị Bài 9. Định luật Boyle.", en: "Prepare Lesson 9. Boyle's law." }
        ], so: true }
      ],
      giang: [["For homework, finish your mind map and the simulation task.", "Bài về nhà: hoàn thiện sơ đồ tư duy và nhiệm vụ mô phỏng."], ["Next time: Boyle's law.", "Buổi sau: Định luật Boyle."]],
      hoiGV: [["What are the three branches of your mind map?", "Sơ đồ tư duy có ba nhánh nào?", "Brownian motion, the model, the ideal gas (chuyển động Brown, mô hình, khí lí tưởng)."]],
      lenh: [["Submit your mind map before the next lesson.", "Nộp sơ đồ tư duy trước buổi học sau."]],
      tu: [["submit", "/səbˈmɪt/", "nộp"], ["Boyle's law", "/ˈbɔɪlz lɔː/", "định luật Boyle"]],
      meo: "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (xem lại Bài 8, SBT, xem trước Bài 9. Định luật Boyle). Sản phẩm đáp ứng năng lực số 3.1, 1.1.NC1b và NLc, NLd (Phụ lục I/III)."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 9. Định luật Boyle.", en: "See you in Lesson 9. Boyle's law." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
