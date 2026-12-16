/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống · 2 tiết (90 phút), khớp PPCT (2LT) · Chủ đề 1
   Nguồn: trang tóm tắt tin-hoc/tin12-bai02.html (theo SGK Tin học 12 KNTT); PPCT Tin học 12 của tổ (năng lực số 1.1.NC1a, 1.1.NC1b;
   AI 12.A1.1, 12.A2.1). Chưa đối chiếu với tệp PowerPoint Bài 2 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải theo nội dung bài, chưa có lời mô tả mã 12.A1.1, 12.A2.1 trong PPCT;
   các ví dụ như DeepMind, robot Grace, Google Maps là thông tin cập nhật nhanh, nên kiểm tra lại khi dạy.
   Hai chương trình Python tự viết, chỉ để minh hoạ: phát hiện giao dịch đáng ngờ bằng quy tắc so với lịch sử (không phải hệ thống
   của ngân hàng thật); tìm đường nhanh nhất khi có tắc đường (thuật toán Dijkstra trên bản đồ 5 điểm, ý tưởng giống ứng dụng bản đồ).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai02/. */
window.BAI_GIANG = {
  ma: "tin12-bai02",
  tieuDe: { vi: "Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống", en: "Lesson 2. Artificial intelligence in science and daily life" },
  tomTat: "../tin-hoc/tin12-bai02.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Máy tính có Internet, ti vi (hoặc máy chiếu); điện thoại có ứng dụng bản đồ để minh hoạ; bài giảng song ngữ này.", en: "A computer with Internet, TV (or projector); a phone with a maps app for demos; this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 2 (Phụ lục 2, 3); giấy A0 cho nhóm thảo luận nguy cơ của AI.", en: "The vocabulary handout and Worksheet 2 (Appendices 2 and 3); A0 paper for the group discussion on AI risks." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Một tin báo hoặc bài viết về ứng dụng AI em tìm được.", en: "A news item or article about an AI application you found." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên lĩnh vực tiếng Anh và một phần Worksheet 2. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – nhóm trình bày một nguy cơ của AI bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English field names and part of Worksheet 2. New classes: Level 1 – only the word list. Stronger classes: Level 3 – groups present one AI risk in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 2; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "machine learning", am: "/məˈʃiːn ˌlɜːnɪŋ/", nghia: "học máy", cau: "Machine learning finds patterns in data." },
        { tu: "computer vision", am: "/kəmˈpjuːtə ˌvɪʒn/", nghia: "thị giác máy tính", cau: "Computer vision reads number plates on cars." },
        { tu: "autonomous", am: "/ɔːˈtɒnəməs/", nghia: "tự hành, tự động", cau: "An autonomous car drives without a driver." },
        { tu: "personalise", am: "/ˈpɜːsənəlaɪz/", nghia: "cá nhân hoá", cau: "E-learning systems personalise lessons for each student." },
        { tu: "fraud", am: "/frɔːd/", nghia: "gian lận, lừa đảo", cau: "Banks use AI to detect fraud." },
        { tu: "deepfake", am: "/ˈdiːpfeɪk/", nghia: "video, giọng nói giả mạo", cau: "A deepfake can copy someone's voice." },
        { tu: "privacy", am: "/ˈprɪvəsi/", nghia: "quyền riêng tư", cau: "Do not share private photos with online AI tools to protect your privacy." },
        { tu: "bias", am: "/ˈbaɪəs/", nghia: "thiên vị, thiên lệch", cau: "AI trained on biased data can make unfair decisions." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Nêu ví dụ ứng dụng", en: "Giving examples of applications" }, mau: ["In healthcare, AI is used to analyse X-ray images.", "For example, banks use AI to detect fraud."] },
          { chucNang: { vi: "Cảnh báo nguy cơ", en: "Warning about risks" }, mau: ["One risk of AI is that people may lose their jobs.", "AI could be used to make deepfakes."] },
          { chucNang: { vi: "Đưa lời khuyên", en: "Giving advice" }, mau: ["We should check AI answers with reliable sources.", "You should never share your password with an AI tool."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên lĩnh vực (machine learning, computer vision), tên nguy cơ (fraud, deepfake, privacy, bias) và kết quả hai chương trình.", en: "Ss use English when they read field names (machine learning, computer vision), risk names (fraud, deepfake, privacy, bias) and the output of the two programs." }
      },
      c4: {
        content: { vi: "Năm lĩnh vực khoa học công nghệ của AI: học máy, xử lí ngôn ngữ tự nhiên, thị giác máy tính – nhận dạng, robot thông minh, điều khiển tự động; AI trong y tế, giáo dục, tài chính, sản xuất, giao thông, thương mại, nông nghiệp; sáu nguy cơ: mất việc làm, lừa đảo, quyền riêng tư, bất bình đẳng, đạo đức – trách nhiệm, vũ khí tự động; dùng AI có trách nhiệm.", en: "Five AI fields: machine learning, natural language processing, computer vision and recognition, intelligent robots, automatic control; AI in healthcare, education, finance, manufacturing, transport, commerce and agriculture; six risks: job loss, fraud, privacy, inequality, ethics and responsibility, autonomous weapons; using AI responsibly." },
        communication: { vi: "Dùng mẫu câu ở mục b để nêu ví dụ, cảnh báo, khuyên.", en: "Use the frames in b) to give examples, warn and advise." },
        cognition: { vi: "Phân loại ứng dụng theo lĩnh vực; cân nhắc lợi ích và nguy cơ; đề xuất cách dùng AI an toàn.", en: "Classify apps by field; weigh benefits against risks; suggest safe ways to use AI." },
        culture: { vi: "AI ở Việt Nam: ngân hàng cảnh báo giao dịch lạ, lừa đảo giả giọng người thân qua điện thoại; tôn trọng quyền riêng tư của người khác.", en: "AI in Vietnam: banks warning about unusual payments, scams that fake a relative's voice on the phone; respecting other people's privacy." }
      },
      phieu: {
        tomTat: [
          "AI is used in many areas: healthcare, education, finance and banking, manufacturing, transport, commerce, agriculture and science.",
          "Five AI fields are machine learning, natural language processing, computer vision and recognition, intelligent robots and automatic control.",
          "AI also brings risks: job loss, fraud and deepfakes, loss of privacy, inequality, ethical and responsibility problems, and autonomous weapons.",
          "To keep AI safe we need laws and ethical rules, transparency, data protection, and people must make the final decisions."
        ],
        viDu: {
          de: "A bank customer usually spends about 160 thousand dong per payment. A new payment of 5,000 thousand dong is made at 2 a.m. Should the AI flag it?",
          buoc: [
            "Step 1 – Compare the amount: 5,000 is about 31 times the average, far more than 3 times.",
            "Step 2 – Check the time: 2 a.m. is outside the usual hours of 6 a.m. to 10 p.m.",
            "Step 3 – Conclude: the payment is suspicious; the bank should ask the customer to confirm it."
          ]
        },
        cau: [
          { loai: "chon", de: "Turning handwriting in a photo into text belongs to which AI field?", chon: ["Machine learning only", "Computer vision and recognition", "Automatic control", "Intelligent robots"], dung: 1, dap: "B. The computer must see and recognise the letters in the image." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["fraud", "gian lận"], ["privacy", "quyền riêng tư"], ["deepfake", "video giả mạo"], ["bias", "thiên vị"]], dap: "1 – gian lận; 2 – quyền riêng tư; 3 – video giả mạo; 4 – thiên vị." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Banks use AI to find suspicious payments.", dung: true }, { en: "A chatbot answer is always correct.", dung: false }, { en: "Deepfakes can target anyone, not only IT workers.", dung: true }, { en: "AI should have full control of weapons.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "Without traffic, route A takes 15 minutes and route B takes 16 minutes. A jam adds 10 minutes to route A. Which route is faster now, and by how many minutes?", dap: "Route A: 15 + 10 = 25 minutes; route B: 16 minutes. Route B is faster by 9 minutes." },
          { loai: "giaiThich", de: "Explain in English why we should check information that a chatbot gives us.", dap: "A chatbot can make up information that sounds correct, so we should check it with reliable sources before we use it." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 2; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được ví dụ ứng dụng AI trong ít nhất năm lĩnh vực đời sống.", en: "Gives examples of AI in at least five areas of life." },
          { vi: "Gắn được ứng dụng với lĩnh vực khoa học công nghệ của AI.", en: "Links applications with AI fields." },
          { vi: "Nêu được các nguy cơ của AI và cách sử dụng AI có trách nhiệm.", en: "States the risks of AI and how to use AI responsibly." }
        ],
        ngonNgu: [
          { vi: "Dùng One risk of AI is … và We should … đúng ngữ cảnh.", en: "Uses One risk of AI is … and We should … correctly." },
          { vi: "Dùng đúng machine learning, fraud, deepfake, privacy.", en: "Uses machine learning, fraud, deepfake and privacy correctly." }
        ],
        exit: [
          { vi: "Kể ba lĩnh vực đời sống có ứng dụng AI, mỗi lĩnh vực một ví dụ.", en: "Name three areas of life that use AI, with one example each." },
          { vi: "Nêu một nguy cơ của AI và một việc em làm để tránh nó.", en: "State one AI risk and one thing you do to avoid it." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: AI có thay thế con người?", en: "Warm-up: will AI replace people?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu quan điểm về khả năng của AI.", en: "Know the objectives; meet the key words; give an opinion on what AI can do." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; hai quan điểm về AI; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; two views on AI; the matching game." },
        sanPham: { vi: "Ý kiến của HS về hai quan điểm; kết quả ghép thẻ.", en: "Ss' opinions on the two views; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu hai quan điểm (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), presents the two views (slide 5) and explains the matching game (slide 6).", noi: [["Do you agree with view 1 or view 2?", "Em đồng ý với quan điểm 1 hay 2?"]] },
          thucHien: { vi: "Cặp đôi thảo luận, chọn quan điểm và lí do; chơi ghép thẻ.", en: "Pairs discuss, choose a view and give reasons; they play the matching game.", noi: [["Give one reason for your choice.", "Nêu một lí do cho lựa chọn của em."]] },
          baoCao: { vi: "Hai cặp có ý kiến khác nhau trình bày.", en: "Two pairs with different views present.", noi: [["I agree with view 2 because AI has no feelings.", "Em đồng ý với quan điểm 2 vì AI không có cảm xúc."]] },
          ketLuan: { vi: "GV ghi nhận các ý kiến, dẫn vào bài: AI đang làm được gì trong đời sống?", en: "T accepts the views and leads in: what is AI doing in our lives today?", noi: [["Let's see where AI is used today.", "Cùng xem AI đang được dùng ở đâu."]] }
        } },
      { ten: { vi: "AI trong khoa học và đời sống", en: "AI in science and daily life" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu ví dụ ứng dụng AI trong các lĩnh vực khoa học, công nghệ và đời sống.", en: "Give examples of AI in science, technology and daily life." },
        noiDung: { vi: "Hoạt động 1; năm lĩnh vực khoa học công nghệ của AI; chương trình phát hiện giao dịch đáng ngờ; AI trong bảy lĩnh vực đời sống; Đúng/Sai.", en: "Activity 1; five AI fields; the suspicious payment program; AI in seven areas of life; true/false." },
        sanPham: { vi: "Danh sách lĩnh vực ứng dụng; kết quả chạy chương trình.", en: "A list of application areas; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), giới thiệu năm lĩnh vực (slide 8), chạy chương trình (slide 9), các lĩnh vực đời sống (slide 10).", en: "T sets Activity 1 (slide 7), introduces the five fields (slide 8), runs the program (slide 9) and presents the areas of life (slide 10).", noi: [["Which field does this example belong to?", "Ví dụ này thuộc lĩnh vực nào?"]] },
          thucHien: { vi: "Nhóm kể lĩnh vực đã đọc trên báo; HS chạy chương trình với các giao dịch khác.", en: "Groups list areas they read about in the news; Ss run the program with other payments.", noi: [["In healthcare, AI is used to…", "Trong y tế, AI được dùng để…"]] },
          baoCao: { vi: "Nhóm trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present; the class plays true/false (slide 11).", noi: [["This payment is suspicious because…", "Giao dịch này đáng ngờ vì…"]] },
          ketLuan: { vi: "GV chốt: nhờ máy tính mạnh, dữ liệu nhiều và học máy, AI có mặt ở hầu hết lĩnh vực.", en: "T sums up: thanks to powerful computers, big data and machine learning, AI is in almost every field.", noi: [["AI is everywhere, but it is still narrow AI.", "AI có mặt khắp nơi nhưng vẫn là AI hẹp."]] }
        } },
      { ten: { vi: "Cảnh báo về sự phát triển của AI; vận dụng", en: "Warnings about AI; application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nêu các nguy cơ của AI; đề xuất cách dùng AI an toàn, có trách nhiệm; nhận ra hành vi thông minh của ứng dụng bản đồ.", en: "State AI risks; suggest safe and responsible ways to use AI; recognise the smart behaviour of a maps app." },
        noiDung: { vi: "Câu hỏi 1; Hoạt động 2; bảng sáu nguy cơ; cách phát triển AI an toàn, lỗi thường gặp; chương trình tìm đường; luyện tập.", en: "Question 1; Activity 2; the six-risk table; safe AI development and common mistakes; the route program; practice." },
        sanPham: { vi: "Sơ đồ nguy cơ của nhóm (giấy A0); câu trả lời luyện tập.", en: "Groups' risk maps (A0 paper); answers to the practice questions." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Câu hỏi 1 và Hoạt động 2 (slide 12), bảng nguy cơ (slide 13), cách dùng AI an toàn (slide 14), chạy chương trình tìm đường (slide 15), giao luyện tập (slide 16).", en: "T asks Question 1 and sets Activity 2 (slide 12), shows the risk table (slide 13), safe use of AI (slide 14), runs the route program (slide 15) and sets the practice (slide 16).", noi: [["What could go wrong with AI?", "AI có thể gây ra điều gì không tốt?"]] },
          thucHien: { vi: "Nhóm vẽ sơ đồ nguy cơ, mỗi nguy cơ một ví dụ và một cách phòng tránh; HS chạy chương trình với tắc đường khác.", en: "Groups draw a risk map with one example and one way to prevent each risk; Ss run the program with other jams.", noi: [["One risk of AI is…; we should…", "Một nguy cơ của AI là…; chúng ta nên…"]] },
          baoCao: { vi: "Nhóm trình bày sơ đồ; HS trả lời câu hỏi luyện tập.", en: "Groups present their maps; Ss answer the practice questions.", noi: [["AI should not control weapons because…", "Không nên để AI điều khiển vũ khí vì…"]] },
          ketLuan: { vi: "GV chốt: lợi ích đi kèm nguy cơ; con người giữ quyền quyết định cuối cùng.", en: "T sums up: benefits come with risks; people keep the final decision.", noi: [["Use AI, but think for yourself.", "Dùng AI nhưng hãy tự suy nghĩ."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SAFETY.", en: "A 6-box game; the SAFETY crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SAFETY.", en: "Mystery box answers; the keyword SAFETY." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; tìm hiểu hành vi thông minh của Google Maps; chuẩn bị Bài 3.", en: "Key points; exploring Google Maps' smart behaviour; preparing for Lesson 3." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 3 (slide 20).", en: "T comments and asks Ss to prepare Lesson 3 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 1. Máy tính và xã hội tri thức", en: "Topic 1. Computers and the knowledge society" },
      tieu: { vi: "Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống", en: "Lesson 2. Artificial intelligence in science and daily life" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last lesson we learnt what AI is.", "Chào cả lớp. Bài trước ta đã học AI là gì."],
        ["Today we see where AI is used and what dangers it may bring.", "Hôm nay ta xem AI được dùng ở đâu và có thể mang lại nguy cơ gì."]
      ],
      lenh: [["Open your books to Lesson 2.", "Mở sách Bài 2."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Nêu được ví dụ minh hoạ việc AI đã và đang được ứng dụng trong nhiều lĩnh vực khoa học và đời sống.", en: "Give examples of how AI is used in many areas of science and daily life." },
          { vi: "Nêu được những cảnh báo về sự phát triển của AI trong tương lai.", en: "State warnings about the future development of AI." },
          { vi: "Có thái độ sử dụng AI đúng đắn, có trách nhiệm.", en: "Use AI properly and responsibly." }
        ] }
      ],
      giang: [["AI is a powerful tool. Powerful tools need careful users.", "AI là công cụ mạnh. Công cụ mạnh cần người dùng cẩn thận."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "1.1.NC1a · 1.1.NC1b", { vi: "Tìm kiếm, chọn lọc thông tin về ứng dụng AI trên báo chí, Internet.", en: "Search for and filter information about AI applications in the news and on the Internet." }],
            [{ vi: "AI", en: "AI" }, "12.A1.1 · 12.A2.1", { vi: "Nhận biết lợi ích và nguy cơ của AI; dùng AI có trách nhiệm, kiểm tra lại thông tin AI đưa ra.", en: "Recognise the benefits and risks of AI; use AI responsibly and check what it tells you." }]
          ] } }
      ],
      giang: [["When you search online, choose reliable sources.", "Khi tìm trên mạng, hãy chọn nguồn đáng tin cậy."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["machine learning", "/məˈʃiːn ˌlɜːnɪŋ/", "học máy"],
            ["computer vision", "/kəmˈpjuːtə ˌvɪʒn/", "thị giác máy tính"],
            ["autonomous", "/ɔːˈtɒnəməs/", "tự hành, tự động"],
            ["personalise", "/ˈpɜːsənəlaɪz/", "cá nhân hoá"],
            ["fraud", "/frɔːd/", "gian lận, lừa đảo"],
            ["deepfake", "/ˈdiːpfeɪk/", "video, giọng nói giả mạo"],
            ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"],
            ["bias", "/ˈbaɪəs/", "thiên vị, thiên lệch"]
          ] } }
      ],
      tu: [["autonomous", "/ɔːˈtɒnəməs/", "tự hành"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"]],
      giang: [["Autonomous: stress on the second syllable, au-TON-o-mous.", "Autonomous: nhấn âm tiết thứ hai."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "AI có thay thế hoàn toàn con người?", en: "Will AI completely replace people?" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Quan điểm 1:** AI sẽ ngày càng thông minh hơn và một ngày nào đó sẽ thay thế hoàn toàn con người.", en: "**View 1:** AI will get smarter and smarter and one day will completely replace people." },
            { vi: "**Quan điểm 2:** AI làm được nhiều việc nhưng không thể thay thế con người.", en: "**View 2:** AI can do many things but cannot replace people." }
          ] },
          { p: { vi: "Em đồng ý với quan điểm nào? Hãy giải thích.", en: "Which view do you agree with? Explain." } }],
          [{ hoi: { cau: { vi: "Lí do nào ủng hộ quan điểm 2?", en: "Which reason supports view 2?" }, chon: [{ vi: "AI tính toán rất nhanh", en: "AI calculates very fast" }, { vi: "AI hiện nay là AI hẹp, không có cảm xúc, ý thức", en: "Today's AI is narrow AI with no feelings or awareness" }, { vi: "AI không bao giờ mắc lỗi", en: "AI never makes mistakes" }], dung: 1, giai: { vi: "AI chỉ giỏi từng việc; con người đặt mục tiêu, giám sát và chịu trách nhiệm.", en: "AI is good at single tasks; people set goals, supervise and take responsibility." } } }]
        ] }
      ],
      giang: [["There is no single right answer. Give good reasons.", "Không có một đáp án duy nhất. Hãy đưa ra lí do thuyết phục."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["machine learning", "học máy"],
          ["computer vision", "thị giác máy tính"],
          ["autonomous", "tự hành"],
          ["fraud", "gian lận"],
          ["privacy", "quyền riêng tư"],
          ["bias", "thiên vị"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. AI trong khoa học và đời sống", en: "Period 1 · 1. AI in science and daily life" },
      tieu: { vi: "Hoạt động 1: lĩnh vực nào đang thay đổi nhờ AI?", en: "Activity 1: which areas are changing thanks to AI?" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 1.** Qua báo chí, Internet, em hãy kể một số lĩnh vực đang được thay đổi nhờ ứng dụng AI.", en: "**Activity 1.** From the news and the Internet, name some areas that AI is changing." } },
          { ds: [
            { vi: "Y tế, giáo dục, tài chính – ngân hàng, giao thông, sản xuất.", en: "Healthcare, education, finance and banking, transport, manufacturing." },
            { vi: "Thương mại – dịch vụ, nông nghiệp, nghiên cứu khoa học…", en: "Commerce and services, agriculture, scientific research…" }
          ] },
          { ghiNho: [{ vi: "Nhờ **máy tính ngày càng mạnh**, **dữ liệu ngày càng nhiều** và **học máy** phát triển, AI đã có mặt ở hầu hết các lĩnh vực.", en: "Thanks to **more powerful computers**, **more and more data** and advances in **machine learning**, AI is now in almost every field." }] }],
          [{ hinh: "tin12-bai02/tin12-h02-1.svg", alt: "Một số lĩnh vực ứng dụng AI", chu: { vi: "Một số lĩnh vực ứng dụng AI", en: "Some areas where AI is used" } }]
        ] }
      ],
      giang: [["Three things made AI grow fast: computing power, data and machine learning.", "Ba yếu tố giúp AI phát triển nhanh: sức mạnh tính toán, dữ liệu và học máy."]],
      hoiGV: [["Where did you read about AI this week?", "Tuần này em đọc về AI ở đâu?", "Báo điện tử, mạng xã hội, bản tin truyền hình…; nhắc HS chọn nguồn tin đáng tin cậy."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · a) Lĩnh vực khoa học, công nghệ của AI", en: "Period 1 · a) AI fields in science and technology" },
      tieu: { vi: "Năm lĩnh vực khoa học, công nghệ của AI", en: "Five AI fields in science and technology" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lĩnh vực", en: "Field" }, { vi: "Nội dung", en: "What it does" }, { vi: "Ví dụ", en: "Examples" }],
          hang: [
            [{ vi: "Học máy", en: "Machine learning" }, { vi: "máy tự rút ra quy luật từ dữ liệu để dự đoán, phân loại", en: "finds patterns in data to predict and classify" }, { vi: "lọc thư rác; gợi ý video, sản phẩm", en: "spam filters; video and product suggestions" }],
            [{ vi: "Xử lí ngôn ngữ tự nhiên", en: "Natural language processing" }, { vi: "hiểu và tạo ra ngôn ngữ của con người", en: "understands and produces human language" }, { vi: "dịch máy, trợ lí ảo, ChatGPT, Gemini, Copilot", en: "machine translation, assistants, ChatGPT, Gemini, Copilot" }],
            [{ vi: "Thị giác máy tính, nhận dạng", en: "Computer vision, recognition" }, { vi: "“nhìn” và hiểu ảnh, video", en: "sees and understands images and video" }, { vi: "nhận dạng khuôn mặt; chữ trong ảnh thành văn bản; đọc biển số xe", en: "face recognition; text in photos to text; reading number plates" }],
            [{ vi: "Robot thông minh", en: "Intelligent robots" }, { vi: "cảm biến + AI để nhận biết môi trường, giao tiếp", en: "sensors + AI to sense the world and communicate" }, { vi: "robot Grace (Hồng Kông) chăm sóc, trò chuyện với bệnh nhân", en: "the Grace robot (Hong Kong) cares for and talks with patients" }],
            [{ vi: "Điều khiển tự động", en: "Automatic control" }, { vi: "máy móc tự hoạt động, tự điều chỉnh", en: "machines run and adjust themselves" }, { vi: "xe tự lái; drone giao hàng, phun thuốc", en: "self-driving cars; drones that deliver or spray crops" }]
          ] } }
      ],
      giang: [["Many apps use several fields at once. A self-driving car uses vision, learning and control.", "Nhiều ứng dụng dùng cùng lúc nhiều lĩnh vực. Xe tự lái dùng thị giác, học máy và điều khiển."]],
      hoiGV: [["Which field does Google Drive use to turn a PDF photo into text?", "Google Drive chuyển ảnh, tệp PDF thành văn bản nhờ lĩnh vực nào?", "Thị giác máy tính – nhận dạng (nhận dạng chữ)."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: phát hiện giao dịch đáng ngờ như ngân hàng (Python)", en: "Hands-on: spotting suspicious payments like a bank (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình có lịch sử 10 lần thanh toán của một khách hàng (đơn vị nghìn đồng). Mỗi giao dịch mới được so với mức trung bình và giờ giao dịch.", en: "The program has a customer's last 10 payments (in thousand dong). Each new payment is compared with the average and the time of day." },
          { vi: "Gõ các giao dịch dạng số_tiền@giờ, cách nhau dấu phẩy, ví dụ 200@10. Giao dịch lớn hơn 3 lần trung bình hoặc ngoài khoảng 6 giờ – 22 giờ bị đánh dấu đáng ngờ; giao dịch bình thường được thêm vào lịch sử.", en: "Type payments as amount@hour, separated by commas, e.g. 200@10. A payment over 3 times the average or outside 6:00–22:00 is flagged; normal payments are added to the history." }
        ] },
        { py: "lich_su = [120, 85, 300, 150, 95, 210, 180, 60, 250, 130]\nvao = input(\"Payments (thousand dong @ hour), comma separated: \")\nfor muc in vao.split(\",\"):\n    muc = muc.strip()\n    if not muc:\n        continue\n    try:\n        tien, gio = muc.split(\"@\")\n        tien, gio = float(tien), int(gio)\n        if tien <= 0 or not 0 <= gio <= 23:\n            raise ValueError\n    except ValueError:\n        print(\"Skipped (use amount@hour, e.g. 200@10):\", muc)\n        continue\n    tb = sum(lich_su) / len(lich_su)\n    ly_do = []\n    if tien > 3 * tb:\n        ly_do.append(f\"{tien / tb:.1f} times the usual average ({tb:.0f})\")\n    if gio < 6 or gio > 22:\n        ly_do.append(f\"unusual hour ({gio}h)\")\n    if ly_do:\n        print(f\"{tien:.0f} at {gio}h -> SUSPICIOUS: \" + \"; \".join(ly_do))\n    else:\n        lich_su.append(tien)\n        print(f\"{tien:.0f} at {gio}h -> normal (added to history, {len(lich_su)} payments)\")", vao: "200@10, 5000@14, 150@2" },
        { hoi: { cau: { vi: "Mức trung bình thay đổi sau mỗi giao dịch bình thường. Điều này giống đặc điểm nào của học máy?", en: "The average changes after every normal payment. Which idea of machine learning is this like?" }, chon: [{ vi: "Rút ra quy luật từ dữ liệu mới", en: "Learning patterns from new data" }, { vi: "Hiểu ngôn ngữ tự nhiên", en: "Understanding natural language" }, { vi: "Điều khiển robot", en: "Controlling a robot" }], dung: 0, giai: { vi: "Càng có nhiều dữ liệu, “thói quen” của khách hàng được biết rõ hơn. Hệ thống thật dùng nhiều đặc điểm hơn (nơi giao dịch, thiết bị…).", en: "The more data, the better it knows the customer's habits. Real systems use many more features (location, device…)." } } }
      ],
      giang: [["Real banks look at many more clues, but the idea is the same: compare with usual behaviour.", "Ngân hàng thật xét nhiều dấu hiệu hơn, nhưng ý tưởng giống nhau: so với thói quen thường ngày."]],
      lenh: [["Try 900@8. Why is it flagged even though the time is normal?", "Thử 900@8. Vì sao bị đánh dấu dù giờ bình thường?"]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · b) AI trong các lĩnh vực đời sống", en: "Period 1 · b) AI in areas of daily life" },
      tieu: { vi: "AI trong đời sống", en: "AI in daily life" },
      khoi: [
        { ds: [
          { vi: "**Y tế:** phân tích ảnh X-quang, võng mạc, cắt lớp để phát hiện sớm bệnh; hỗ trợ chẩn đoán (như DeepMind của Google); rút ngắn thời gian nghiên cứu thuốc.", en: "**Healthcare:** analysing X-ray, retina and CT images to find diseases early; supporting diagnosis (like Google's DeepMind); speeding up drug research." },
          { vi: "**Giáo dục:** học trực tuyến cá nhân hoá: đề xuất bài phù hợp năng lực, chấm trắc nghiệm, chỉ ra phần kiến thức yếu.", en: "**Education:** personalised e-learning: suggesting suitable lessons, marking multiple-choice tests, showing weak topics." },
          { vi: "**Tài chính, ngân hàng:** phát hiện gian lận, giao dịch đáng ngờ; chatbot tư vấn; đánh giá rủi ro cho vay.", en: "**Finance and banking:** detecting fraud and suspicious payments; advice chatbots; assessing loan risk." },
          { vi: "**Sản xuất:** robot lắp ráp; camera AI loại sản phẩm lỗi; dự báo hỏng hóc máy.", en: "**Manufacturing:** assembly robots; AI cameras removing faulty products; predicting machine breakdowns." },
          { vi: "**Giao thông:** bản đồ gợi ý đường theo dữ liệu thời gian thực; xe tự lái; đèn tín hiệu thông minh.", en: "**Transport:** maps suggesting routes from real-time data; self-driving cars; smart traffic lights." },
          { vi: "**Thương mại, nông nghiệp, khoa học:** gợi ý sản phẩm, chatbot chăm sóc khách hàng; theo dõi cây trồng qua ảnh drone; dự báo thời tiết, nghiên cứu vũ trụ, sinh học.", en: "**Commerce, agriculture, science:** product suggestions and customer-care chatbots; checking crops with drone images; weather forecasting, space and biology research." }
        ] }
      ],
      giang: [["In every area, AI helps people. It does not decide alone.", "Ở mọi lĩnh vực, AI hỗ trợ con người, không tự quyết định một mình."]],
      hoiGV: [["How does AI personalise learning?", "AI cá nhân hoá việc học như thế nào?", "Phân tích kết quả từng HS, đề xuất bài phù hợp, chỉ ra phần còn yếu."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Chuyển chữ viết trong ảnh thành văn bản thuộc lĩnh vực thị giác máy tính – nhận dạng.", en: "Turning text in a photo into editable text belongs to computer vision and recognition.", dung: true },
          { vi: "Trong ngân hàng, AI chủ yếu dùng để in tiền.", en: "In banks, AI is mainly used to print money.", dung: false, giai: { vi: "AI dùng để phát hiện gian lận, tư vấn, đánh giá rủi ro.", en: "AI is used to detect fraud, give advice and assess risk." } },
          { vi: "Robot Grace được phát triển để chăm sóc, trò chuyện với bệnh nhân, người cao tuổi.", en: "The Grace robot was developed to care for and talk with patients and older people.", dung: true },
          { vi: "Ứng dụng bản đồ chỉ dùng bản đồ vẽ sẵn, không dùng dữ liệu thời gian thực.", en: "Maps apps only use fixed maps, not real-time data.", dung: false, giai: { vi: "Chúng dùng dữ liệu vị trí, tốc độ từ nhiều điện thoại để biết chỗ tắc.", en: "They use location and speed data from many phones to find jams." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Cảnh báo về sự phát triển của AI", en: "Period 2 · 2. Warnings about AI" },
      tieu: { vi: "Câu hỏi 1 và Hoạt động 2: mặt trái của AI", en: "Question 1 and Activity 2: the dark side of AI" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Câu hỏi 1.** Kể tên một số công cụ AI có khả năng đọc, hiểu và trả lời câu hỏi của người dùng.", en: "**Question 1.** Name some AI tools that can read, understand and answer users' questions." } },
          { ds: [
            { vi: "Máy tìm kiếm (Google, Bing); trợ lí ảo (Siri, Google Assistant, Alexa).", en: "Search engines (Google, Bing); virtual assistants (Siri, Google Assistant, Alexa)." },
            { vi: "Chatbot: ChatGPT, Gemini, Copilot; chatbot chăm sóc khách hàng của ngân hàng, cửa hàng.", en: "Chatbots: ChatGPT, Gemini, Copilot; customer-care chatbots of banks and shops." }
          ] }],
          [{ p: { vi: "**Hoạt động 2.** Bên cạnh lợi ích, sự phát triển của AI có thể gây ra những nguy cơ gì cho con người và xã hội?", en: "**Activity 2.** Besides the benefits, what risks can AI bring to people and society?" } },
          { hinh: "tin12-bai02/tin12-h02-2.svg", alt: "Lợi ích và nguy cơ của AI", chu: { vi: "Lợi ích và nguy cơ của AI", en: "Benefits and risks of AI" } }]
        ] }
      ],
      giang: [["Every group writes as many risks as possible in three minutes.", "Mỗi nhóm viết càng nhiều nguy cơ càng tốt trong ba phút."]],
      lenh: [["Draw your risk map on the A0 paper.", "Vẽ sơ đồ nguy cơ trên giấy A0."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · Các nguy cơ của AI", en: "Period 2 · The risks of AI" },
      tieu: { vi: "Sáu nguy cơ cần cảnh giác", en: "Six risks to watch out for" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nguy cơ", en: "Risk" }, { vi: "Giải thích, ví dụ", en: "Explanation and examples" }],
          hang: [
            [{ vi: "Mất việc làm, thay đổi nghề nghiệp", en: "Job loss, changing jobs" }, { vi: "robot, phần mềm AI thay người ở việc lặp lại (nhập liệu, trực tổng đài, lắp ráp); người lao động phải học kĩ năng mới", en: "robots and AI replace people in repetitive work (data entry, call centres, assembly); workers must learn new skills" }],
            [{ vi: "An ninh thông tin, lừa đảo", en: "Security, fraud" }, { vi: "giả giọng nói, video giả mạo (deepfake), tin giả, tấn công hệ thống; đưa dữ liệu sai cho hệ thống học máy", en: "fake voices, deepfake videos, fake news, cyberattacks; feeding wrong data to machine learning systems" }],
            [{ vi: "Quyền riêng tư", en: "Privacy" }, { vi: "dữ liệu khuôn mặt, vị trí, thói quen bị thu thập, giám sát, dùng sai mục đích", en: "face, location and habit data collected, watched or misused" }],
            [{ vi: "Bất bình đẳng xã hội, kinh tế", en: "Social and economic inequality" }, { vi: "lợi ích tập trung vào một số công ti, quốc gia; người không tiếp cận công nghệ bị tụt lại", en: "benefits go to a few companies and countries; people without access fall behind" }],
            [{ vi: "Đạo đức và trách nhiệm", en: "Ethics and responsibility" }, { vi: "quyết định thiên vị do dữ liệu thiên lệch; xe tự lái gây tai nạn thì ai chịu trách nhiệm?", en: "biased decisions from biased data; who is responsible if a self-driving car crashes?" }],
            [{ vi: "Vũ khí tự động, mất kiểm soát", en: "Autonomous weapons, loss of control" }, { vi: "giao cho AI quyền dùng vũ khí sát thương rất nguy hiểm; nguy cơ AI vượt tầm kiểm soát", en: "letting AI decide to use lethal weapons is very dangerous; AI could get out of human control" }]
          ] } }
      ],
      giang: [["Compare your risk map with this table. Which risks did you miss?", "So sơ đồ của nhóm với bảng này. Nhóm em còn thiếu nguy cơ nào?"]],
      hoiGV: [["Why can AI make biased decisions?", "Vì sao AI có thể ra quyết định thiên vị?", "Vì AI học từ dữ liệu; nếu dữ liệu thiên lệch thì kết quả cũng thiên lệch."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Phát triển và dùng AI an toàn", en: "Period 2 · Developing and using AI safely" },
      tieu: { vi: "Để AI phát triển an toàn", en: "Keeping AI safe" },
      khoi: [
        { cot: [
          [{ ghiNho: [
            { vi: "Xây dựng **luật pháp, quy tắc đạo đức** về AI; tăng cường **minh bạch và giám sát**.", en: "Make **laws and ethical rules** for AI; increase **transparency and supervision**." },
            { vi: "**Bảo vệ dữ liệu cá nhân**; con người luôn giữ **quyền quyết định cuối cùng**.", en: "**Protect personal data**; people always keep **the final decision**." }
          ] },
          { p: { vi: "Mỗi người dùng: kiểm tra lại thông tin AI đưa ra; không dùng AI để gian lận, lừa đảo hay xúc phạm người khác.", en: "Every user: check what AI tells you; never use AI to cheat, scam or insult others." } }],
          [{ p: { vi: "**Lỗi thường gặp**", en: "**Common mistakes**" } },
          { ds: [
            { vi: "Tin tuyệt đối câu trả lời của chatbot: AI có thể “bịa” thông tin nghe rất hợp lí.", en: "Fully trusting chatbot answers: AI can make up information that sounds right." },
            { vi: "Nghĩ chỉ người làm công nghệ mới cần quan tâm: lừa đảo giả giọng có thể nhắm vào bất kì ai.", en: "Thinking only IT people need to care: voice scams can target anyone." },
            { vi: "Đưa mật khẩu, số căn cước, ảnh riêng tư vào công cụ AI trực tuyến.", en: "Putting passwords, ID numbers or private photos into online AI tools." }
          ] }]
        ] }
      ],
      giang: [["If a relative calls asking for money urgently, hang up and call them back on their usual number.", "Nếu người thân gọi xin tiền gấp, hãy tắt máy và gọi lại số quen thuộc của họ."]],
      hoiGV: [["Question 2: name some risks of AI.", "Câu hỏi 2: nêu một số nguy cơ của AI.", "Mất việc làm; lừa đảo, tin giả; xâm phạm quyền riêng tư; bất bình đẳng; đạo đức, trách nhiệm; vũ khí tự động."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Vận dụng · Application", en: "Period 2 · Application" },
      tieu: { vi: "Vận dụng: chỉ đường “thông minh” như ứng dụng bản đồ (Python)", en: "Application: smart directions like a maps app (Python)" },
      khoi: [
        { so: [
          { vi: "Bản đồ có 5 điểm HOME (nhà), MARKET (chợ), PARK (công viên), BRIDGE (cầu), SCHOOL (trường) và thời gian đi mỗi đoạn (phút). Chương trình tìm đường nhanh nhất từ nhà đến trường.", en: "The map has 5 places: HOME, MARKET, PARK, BRIDGE, SCHOOL, with the minutes for each road. The program finds the fastest way from home to school." },
          { vi: "Gõ đoạn bị tắc và số phút chậm thêm, ví dụ MARKET-BRIDGE 10 (nhiều đoạn cách nhau dấu phẩy). Chương trình so sánh đường thường đi với đường tốt nhất lúc đó.", en: "Type a jammed road and the extra minutes, e.g. MARKET-BRIDGE 10 (several roads separated by commas). The program compares the usual route with the best route now." }
        ] },
        { py: "duong = {(\"HOME\", \"MARKET\"): 5, (\"HOME\", \"PARK\"): 7, (\"MARKET\", \"BRIDGE\"): 4,\n         (\"MARKET\", \"SCHOOL\"): 12, (\"PARK\", \"BRIDGE\"): 3, (\"BRIDGE\", \"SCHOOL\"): 6,\n         (\"PARK\", \"SCHOOL\"): 11}\ndef tim(cham):\n    ke = {}\n    for (a, b), t in duong.items():\n        t += cham.get((a, b), 0)\n        ke.setdefault(a, []).append((b, t))\n        ke.setdefault(b, []).append((a, t))\n    tot, truoc, xong = {\"HOME\": 0}, {}, set()\n    while len(xong) < len(tot):\n        u = min((n for n in tot if n not in xong), key=lambda n: tot[n])\n        xong.add(u)\n        for v, t in ke[u]:\n            if v not in tot or tot[u] + t < tot[v]:\n                tot[v], truoc[v] = tot[u] + t, u\n    di = [\"SCHOOL\"]\n    while di[-1] != \"HOME\":\n        di.append(truoc[di[-1]])\n    return \" -> \".join(reversed(di)), tot[\"SCHOOL\"]\ncham = {}\nfor muc in input(\"Traffic jams (ROAD minutes), e.g. MARKET-BRIDGE 10: \").split(\",\"):\n    p = muc.upper().split()\n    if not p:\n        continue\n    a, _, b = p[0].partition(\"-\")\n    k = (a, b) if (a, b) in duong else (b, a)\n    if len(p) != 2 or k not in duong or not p[1].isdigit():\n        print(\"Skipped:\", muc.strip())\n        continue\n    cham[k] = cham.get(k, 0) + int(p[1])\n    print(f\"Jam on {k[0]}-{k[1]}: +{p[1]} min\")\nr0, t0 = tim({})\nr1, t1 = tim(cham)\nprint(f\"Usual best route: {r0} ({t0} min)\")\nprint(f\"With live traffic: {r1} ({t1} min)\")\nprint(\"Route changed to avoid the jam.\" if r1 != r0 else \"Same route is still the fastest.\")", vao: "MARKET-BRIDGE 10" },
        { hoi: { cau: { vi: "Ứng dụng bản đồ thật biết đoạn đường nào đang tắc nhờ đâu?", en: "How does a real maps app know which roads are jammed?" }, chon: [{ vi: "Người dùng gọi điện báo cho công ti", en: "Users phone the company" }, { vi: "Dữ liệu vị trí, tốc độ từ rất nhiều điện thoại theo thời gian thực", en: "Real-time location and speed data from many phones" }, { vi: "Đoán ngẫu nhiên", en: "Random guessing" }], dung: 1, giai: { vi: "Ứng dụng còn dự đoán thời gian đến nơi, tự đổi đường, hiểu lệnh giọng nói, gợi ý địa điểm theo thói quen.", en: "Apps also predict arrival times, re-route, understand voice commands and suggest places from your habits." } } }
      ],
      giang: [["The program re-routes when a road is jammed, just like a maps app.", "Chương trình đổi đường khi có đoạn tắc, giống ứng dụng bản đồ."]],
      lenh: [["Find a jam that makes the program choose MARKET then SCHOOL.", "Tìm cách nhập tắc đường để chương trình chọn MARKET rồi SCHOOL."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập · Practice", en: "Period 2 · Practice" },
      tieu: { vi: "Luyện tập và dùng AI có trách nhiệm", en: "Practice and responsible AI use" },
      khoi: [
        { so: [
          { vi: "Kể tên một số ứng dụng AI tương tác với con người qua hình ảnh. (Mở khoá bằng khuôn mặt, phân tích ảnh y tế, tìm kiếm bằng hình ảnh, Google Lens dịch chữ trong ảnh, camera đọc biển số xe.)", en: "Name some AI apps that interact with people through images. (Face unlock, medical image analysis, image search, Google Lens translating text in photos, cameras reading number plates.)" },
          { vi: "Tại sao không nên giao cho AI toàn quyền điều khiển vũ khí sát thương? (AI không phán đoán đạo đức như người, có thể nhận nhầm mục tiêu, bị tấn công chiếm quyền; khó xác định trách nhiệm.)", en: "Why should AI not have full control of lethal weapons? (AI cannot judge right and wrong like people, may hit the wrong target, can be hacked; responsibility is unclear.)" }
        ] },
        { hoi: { cau: { vi: "Chatbot đưa ra một số liệu cho bài thuyết trình của em. Em nên làm gì?", en: "A chatbot gives you a figure for your presentation. What should you do?" }, chon: [{ vi: "Dùng ngay vì AI luôn đúng", en: "Use it at once because AI is always right" }, { vi: "Kiểm tra lại ở nguồn đáng tin cậy rồi mới dùng", en: "Check it with a reliable source before using it" }, { vi: "Gửi mật khẩu cho chatbot để nó tìm kĩ hơn", en: "Send the chatbot your password so it searches better" }], dung: 1, giai: { vi: "Dùng AI có trách nhiệm: kiểm tra thông tin, bảo vệ dữ liệu cá nhân.", en: "Responsible use: check information and protect personal data." } } }
      ],
      giang: [["AI can help you learn, but you must still think and check.", "AI giúp em học, nhưng em vẫn phải suy nghĩ và kiểm tra."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể năm lĩnh vực khoa học, công nghệ của AI.", en: "Name the five AI fields in science and technology." }, dap: { vi: "Học máy, xử lí ngôn ngữ tự nhiên, thị giác máy tính – nhận dạng, robot thông minh, điều khiển tự động.", en: "Machine learning, natural language processing, computer vision and recognition, intelligent robots, automatic control." } },
          { cau: { vi: "Trong ngân hàng, AI thường được dùng để phát hiện điều gì?", en: "What do banks often use AI to detect?" }, dap: { vi: "Gian lận, giao dịch đáng ngờ.", en: "Fraud and suspicious payments." } },
          { cau: { vi: "Deepfake là gì?", en: "What is a deepfake?" }, chon: [{ vi: "Video, giọng nói giả mạo do AI tạo ra", en: "A fake video or voice made by AI" }, { vi: "Một loại virus", en: "A kind of virus" }, { vi: "Một trợ lí ảo", en: "A virtual assistant" }], dung: 0, dap: { vi: "Video, giọng nói giả mạo do AI tạo ra.", en: "A fake video or voice made by AI." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Vì sao AI có thể ra quyết định thiên vị?", en: "Why can AI make biased decisions?" }, dap: { vi: "Vì AI học từ dữ liệu thiên lệch.", en: "Because it learns from biased data." } },
          { cau: { vi: "Nêu hai việc cần làm để AI phát triển an toàn.", en: "Name two things that keep AI development safe." }, dap: { vi: "Luật và quy tắc đạo đức; minh bạch, giám sát; bảo vệ dữ liệu cá nhân; con người giữ quyền quyết định.", en: "Laws and ethical rules; transparency and supervision; data protection; people keep the final decision." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SAFETY", hang: [
          { dap: "DRONES", vt: 5, goiY: { vi: "Thiết bị bay không người lái giao hàng, phun thuốc (số nhiều).", en: "Flying machines without pilots that deliver goods or spray crops (plural)." } },
          { dap: "GRACE", vt: 2, goiY: { vi: "Tên robot chăm sóc bệnh nhân ở Hồng Kông.", en: "The name of the patient-care robot in Hong Kong." } },
          { dap: "DEEPFAKE", vt: 4, goiY: { vi: "Video, giọng nói giả mạo do AI tạo ra.", en: "A fake video or voice made by AI." } },
          { dap: "HEALTH", vt: 1, goiY: { vi: "Lĩnh vực y tế, sức khoẻ.", en: "The area of medicine and care." } },
          { dap: "TRAFFIC", vt: 0, goiY: { vi: "Ứng dụng bản đồ phân tích dữ liệu … (giao thông) theo thời gian thực.", en: "Maps apps analyse real-time … data." } },
          { dap: "PRIVACY", vt: 6, goiY: { vi: "Quyền riêng tư.", en: "The right to keep your personal life private." } }
        ], loiKet: { vi: "SAFETY – phát triển và sử dụng AI an toàn, có trách nhiệm.", en: "SAFETY – develop and use AI safely and responsibly." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "AI được ứng dụng rộng rãi: y tế, giáo dục, tài chính – ngân hàng, sản xuất, giao thông, thương mại – dịch vụ, nông nghiệp, nghiên cứu khoa học.", en: "AI is widely used: healthcare, education, finance and banking, manufacturing, transport, commerce, agriculture, scientific research." },
          { vi: "Lĩnh vực của AI: học máy, xử lí ngôn ngữ tự nhiên, thị giác máy tính – nhận dạng, robot thông minh, điều khiển tự động.", en: "AI fields: machine learning, natural language processing, computer vision and recognition, intelligent robots, automatic control." },
          { vi: "Nguy cơ: mất việc làm, lừa đảo, quyền riêng tư, bất bình đẳng, đạo đức – trách nhiệm, vũ khí tự động. Cần phát triển và dùng AI có trách nhiệm.", en: "Risks: job loss, fraud, privacy, inequality, ethics and responsibility, autonomous weapons. AI must be developed and used responsibly." }
        ] },
        { so: [
          { vi: "Khi dùng Google Maps, tìm hiểu ứng dụng đã thể hiện những hành vi “thông minh” nào; hoàn thành Worksheet 2.", en: "Explore which smart behaviours Google Maps shows when you use it; finish Worksheet 2." },
          { vi: "Làm đề luyện tập Bài 2 trên Góc Lý Tin.", en: "Do the Lesson 2 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 3. Một số thiết bị mạng thông dụng.", en: "Prepare for Lesson 3. Common network devices." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 3. Một số thiết bị mạng thông dụng.", en: "See you in Lesson 3. Common network devices." } }],
      giang: [["Thank you, everyone. Next time we start a new topic: computer networks.", "Cảm ơn cả lớp. Lần sau ta bắt đầu chủ đề mới: mạng máy tính."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"g": [["Some people think AI will replace all workers. Others think AI is only a tool.", "Có người nghĩ AI sẽ thay thế mọi người lao động. Có người nghĩ AI chỉ là công cụ."]], "q": [["Which view do you agree with? Give one reason.", "Em đồng ý với quan điểm nào? Nêu một lí do.", "Bất kì, có lí do: I agree with view 2 because AI cannot be responsible for decisions."]], "l": [["Stand on the left if you agree with view 1, on the right for view 2.", "Đứng bên trái nếu đồng ý quan điểm 1, bên phải nếu quan điểm 2."]], "m": "Không chốt đúng sai ở đây; quay lại câu hỏi này ở cuối bài để HS tự điều chỉnh ý kiến."}, "7": {"l": [["Write three areas on your mini-board.", "Viết ba lĩnh vực lên bảng con."]], "m": "Ghi các lĩnh vực HS nêu lên bảng, rồi xếp vào hai nhóm: khoa học – công nghệ và đời sống."}, "8": {"g": [["Machine learning lets computers learn from data instead of fixed rules.", "Học máy giúp máy tính học từ dữ liệu thay vì luật cố định."], ["Computer vision lets computers understand images and videos.", "Thị giác máy tính giúp máy tính hiểu ảnh và video."]], "q": [["Which field does a self-driving car use most?", "Xe tự lái dùng nhiều nhất lĩnh vực nào?", "Computer vision and robotics, with machine learning (thị giác máy tính, rô-bốt, học máy)."], ["Which field helps a chatbot talk with you?", "Lĩnh vực nào giúp chatbot nói chuyện với em?", "Natural language processing (xử lí ngôn ngữ tự nhiên)."]], "t": [["natural language processing", "/ˈnætʃrəl ˈlæŋɡwɪdʒ ˈprəʊsesɪŋ/", "xử lí ngôn ngữ tự nhiên"], ["data mining", "/ˈdeɪtə ˌmaɪnɪŋ/", "khai phá dữ liệu"]], "m": "Mỗi lĩnh vực cho HS nối với một ứng dụng trên điện thoại của em để nhớ."}, "9": {"g": [["The program marks a payment as suspicious when it is much larger than usual.", "Chương trình đánh dấu khoản thanh toán đáng ngờ khi lớn hơn nhiều so với bình thường."]], "q": [["What does the program compare each payment with?", "Chương trình so sánh mỗi khoản thanh toán với gì?", "With the average of the customer's payments (với mức trung bình)."]], "t": [["suspicious", "/səˈspɪʃəs/", "đáng ngờ"], ["average", "/ˈævərɪdʒ/", "trung bình"]], "m": "Cho HS đổi ngưỡng (ví dụ 2 lần thành 3 lần trung bình) và nhận xét số giao dịch bị đánh dấu thay đổi ra sao."}, "10": {"g": [["In health care, AI helps doctors find diseases early from X-ray images.", "Trong y tế, AI giúp bác sĩ phát hiện sớm bệnh từ ảnh X-quang."], ["In education, AI can give each student exercises at the right level.", "Trong giáo dục, AI có thể giao bài tập vừa sức cho từng học sinh."]], "l": [["Choose one area and give one more example.", "Chọn một lĩnh vực và nêu thêm một ví dụ."]], "t": [["diagnosis", "/ˌdaɪəɡˈnəʊsɪs/", "chẩn đoán"], ["personalised", "/ˈpɜːsənəlaɪzd/", "cá nhân hoá"]], "m": "Liên hệ địa phương: camera giao thông, ứng dụng bản đồ, ứng dụng ngân hàng HS và gia đình đang dùng."}, "11": {"l": [["Show me thumbs up for true, thumbs down for false.", "Giơ ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["Every technology has a bright side and a dark side.", "Mọi công nghệ đều có mặt sáng và mặt tối."]], "q": [["Can you name one AI tool that answers questions?", "Em kể được một công cụ AI trả lời câu hỏi không?", "ChatGPT, Gemini, Claude, Copilot…"]], "m": "Hoạt động 2 cho nhóm liệt kê nhanh rủi ro trước khi xem slide 13."}, "13": {"g": [["A deepfake is a fake video or voice made by AI that looks real.", "Deepfake là video hoặc giọng nói giả do AI tạo ra trông như thật."]], "q": [["What should you do if you receive a video call from a 'relative' asking for money?", "Em làm gì nếu nhận video gọi từ 'người thân' xin tiền?", "Hang up and call the person back on a known number (tắt máy, gọi lại số quen để kiểm tra)."]], "t": [["deepfake", "/ˈdiːpfeɪk/", "giả mạo sâu (video, giọng nói)"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"], ["bias", "/ˈbaɪəs/", "thiên lệch"]], "m": "Nhấn mạnh tình huống lừa đảo có thật ở địa phương; khuyên HS dặn ông bà, cha mẹ cách kiểm tra."}, "14": {"q": [["What can students do to use AI safely?", "Học sinh có thể làm gì để dùng AI an toàn?", "Check information, protect personal data, do not copy AI work as your own (kiểm tra thông tin, bảo vệ dữ liệu cá nhân, không chép bài AI)."]], "t": [["transparency", "/trænsˈpærənsi/", "minh bạch"], ["regulation", "/ˌreɡjuˈleɪʃn/", "quy định"]], "m": "Cho HS đặt ba quy tắc dùng AI của lớp, viết bằng tiếng Anh, dán ở góc lớp."}, "15": {"g": [["The program finds the shortest way from home to school.", "Chương trình tìm đường ngắn nhất từ nhà đến trường."]], "q": [["Which road would you close to test the program?", "Em sẽ chặn con đường nào để thử chương trình?", "Bất kì; HS dự đoán đường mới trước khi chạy."]], "t": [["shortest path", "/ˈʃɔːtɪst pɑːθ/", "đường đi ngắn nhất"]], "m": "Nếu không có máy, vẽ bản đồ 5 điểm lên bảng và cho HS tìm đường bằng tay trước."}, "16": {"l": [["Work with your partner and answer the questions.", "Làm cùng bạn bên cạnh và trả lời các câu hỏi."]], "m": "Chọn 1–2 câu cho cả lớp, còn lại giao về nhà."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Will AI replace people? What do you think now?", "AI có thay thế con người không? Giờ em nghĩ sao?", "AI helps people but people must control and take responsibility (AI hỗ trợ, con người kiểm soát và chịu trách nhiệm)."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Quay lại câu hỏi ở slide 5 để HS so sánh ý kiến đầu giờ và cuối giờ."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
