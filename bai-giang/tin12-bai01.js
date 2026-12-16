/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 1. Làm quen với Trí tuệ nhân tạo · 2 tiết (90 phút), khớp PPCT (2LT) · Chủ đề 1
   Nguồn: trang tóm tắt tin-hoc/tin12-bai01.html (theo SGK Tin học 12 KNTT); PPCT Tin học 12 của tổ (năng lực số 2.2.NC1a, 5.2.NC1a, 5.2.NC1b;
   AI 12.C3.1, 12.A1.2). Chưa đối chiếu với tệp PowerPoint Bài 1 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: thông tin trợ lí ảo (Cortana đã ngừng trên Windows, chuyển sang Copilot) là mở rộng, cần cập nhật khi dạy;
   slide 16 (AI tạo sinh, Teachable Machine) là mở rộng theo mã 12.C3.1 trong PPCT.
   Hai chương trình Python tự viết, chỉ để minh hoạ: bộ lọc thư rác "học" từ ví dụ có nhãn (đếm từ, không phải thuật toán của Gmail);
   hệ chuyên gia nhỏ nhận dạng con vật bằng luật "nếu… thì…" (thay cho ví dụ y tế MYCIN để tránh lời khuyên sức khoẻ).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai01/. */
window.BAI_GIANG = {
  ma: "tin12-bai01",
  tieuDe: { vi: "Bài 1. Làm quen với Trí tuệ nhân tạo", en: "Lesson 1. Getting to know artificial intelligence" },
  tomTat: "../tin-hoc/tin12-bai01.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Máy tính có Internet, ti vi (hoặc máy chiếu); điện thoại có trợ lí ảo để minh hoạ; bài giảng song ngữ này.", en: "A computer with Internet, TV (or projector); a phone with a virtual assistant for demos; this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 1 (Phụ lục 2, 3); thẻ tình huống “AI hay tự động hoá”.", en: "The vocabulary handout and Worksheet 1 (Appendices 2 and 3); AI-or-automation situation cards." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Ví dụ về một ứng dụng AI em đã dùng.", en: "An example of an AI app you have used." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên ứng dụng tiếng Anh và một phần Worksheet 1. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS trình bày một ứng dụng AI bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English app names and part of Worksheet 1. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss present an AI app in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 1; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "artificial intelligence", am: "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", nghia: "trí tuệ nhân tạo", cau: "Artificial intelligence lets computers do tasks that need human intelligence." },
        { tu: "automation", am: "/ˌɔːtəˈmeɪʃn/", nghia: "tự động hoá", cau: "An automatic door is automation, not AI." },
        { tu: "learn", am: "/lɜːn/", nghia: "học", cau: "A spam filter learns from emails marked as spam." },
        { tu: "reasoning", am: "/ˈriːzənɪŋ/", nghia: "suy luận", cau: "An expert system uses reasoning to reach a conclusion." },
        { tu: "perception", am: "/pəˈsepʃn/", nghia: "nhận thức, cảm nhận", cau: "A self-driving car uses perception to see the road." },
        { tu: "natural language", am: "/ˌnætʃrəl ˈlæŋɡwɪdʒ/", nghia: "ngôn ngữ tự nhiên", cau: "Virtual assistants understand natural language." },
        { tu: "narrow AI", am: "/ˌnærəʊ eɪ ˈaɪ/", nghia: "AI hẹp", cau: "A chess program is narrow AI." },
        { tu: "expert system", am: "/ˈekspɜːt ˌsɪstəm/", nghia: "hệ chuyên gia", cau: "MYCIN was an early expert system in medicine." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Định nghĩa", en: "Defining" }, mau: ["AI is the ability of computers to do intelligent tasks.", "Narrow AI is AI that does one specific task well."] },
          { chucNang: { vi: "Phân loại, so sánh", en: "Classifying and comparing" }, mau: ["This is automation because it follows a fixed rule.", "Unlike automation, AI can learn and adapt."] },
          { chucNang: { vi: "Nêu ví dụ", en: "Giving examples" }, mau: ["For example, face recognition unlocks my phone.", "Google Translate shows natural language understanding."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên ứng dụng (Google Translate, Siri, Alexa), tên đặc trưng (learning, reasoning, perception) và kết quả hai chương trình.", en: "Ss use English when they read app names (Google Translate, Siri, Alexa), feature names (learning, reasoning, perception) and the output of the two programs." }
      },
      c4: {
        content: { vi: "Khái niệm AI, Hội thảo Dartmouth 1956; năm đặc trưng: học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề; AI khác tự động hoá; AI hẹp và AI tổng quát; ứng dụng: MYCIN, ASIMO, Google Dịch, trợ lí ảo, nhận dạng khuôn mặt, chữ viết tay.", en: "The concept of AI and the 1956 Dartmouth workshop; five features: learning, reasoning, perception, language understanding, problem solving; AI versus automation; narrow and general AI; applications: MYCIN, ASIMO, Google Translate, virtual assistants, face and handwriting recognition." },
        communication: { vi: "Dùng mẫu câu ở mục b để định nghĩa, phân loại, nêu ví dụ.", en: "Use the frames in b) to define, classify and give examples." },
        cognition: { vi: "Phân biệt AI với tự động hoá; gắn ứng dụng với đặc trưng trí tuệ; đánh giá vai trò của con người khi dùng AI.", en: "Tell AI from automation; link apps with intelligent features; judge the human role when using AI." },
        culture: { vi: "AI trong đời sống Việt Nam: trợ lí ảo tiếng Việt, nhận dạng khuôn mặt khi điểm danh; dùng AI có trách nhiệm.", en: "AI in Vietnamese life: Vietnamese voice assistants, face recognition for attendance; using AI responsibly." }
      },
      phieu: {
        tomTat: [
          "Artificial intelligence (AI) is the ability of computers to do intelligent human tasks such as reading, understanding speech, translating, driving, learning and making decisions.",
          "The term AI was formally introduced at the Dartmouth workshop in 1956.",
          "AI has five main features: learning, reasoning, perception, language understanding and problem solving; automation only follows fixed rules.",
          "Narrow AI does one task well and is what we have today; general AI would do many intelligent tasks like humans and has not been achieved."
        ],
        viDu: {
          de: "Decide whether an automatic door is an AI application.",
          buoc: [
            "Step 1 – Describe what it does: a sensor sees a person and the door opens.",
            "Step 2 – Check the five features: it does not learn, reason or understand language.",
            "Step 3 – Conclude: it follows one fixed rule, so it is automation, not AI."
          ]
        },
        cau: [
          { loai: "chon", de: "Which of these is an AI application?", chon: ["A kettle that switches off when water boils", "A search engine that understands misspelt queries", "An automatic door", "A water wheel"], dung: 1, dap: "B. It understands natural language, reasons and learns from users." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["automation", "tự động hoá"], ["reasoning", "suy luận"], ["perception", "nhận thức"], ["narrow AI", "AI hẹp"]], dap: "1 – tự động hoá; 2 – suy luận; 3 – nhận thức; 4 – AI hẹp." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "General AI already exists in today's phones.", dung: false }, { en: "MYCIN was an expert system in medicine.", dung: true }, { en: "Face recognition mainly shows perception.", dung: true }, { en: "Every automatic device uses AI.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "How many years passed between the Dartmouth workshop and 2026?", dap: "2026 - 1956 = 70 years." },
          { loai: "giaiThich", de: "Explain in English why a chess program is called narrow AI.", dap: "It can play chess very well, even better than people, but it cannot do other intelligent tasks such as translating a sentence." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 1; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Giải thích được sơ lược khái niệm AI và năm đặc trưng chính.", en: "Explains the concept of AI and its five main features." },
          { vi: "Phân biệt được AI với tự động hoá, AI hẹp với AI tổng quát.", en: "Tells AI from automation, and narrow from general AI." },
          { vi: "Nêu được ví dụ ứng dụng AI và năng lực trí tuệ của nó.", en: "Gives examples of AI apps and the intelligence they show." }
        ],
        ngonNgu: [
          { vi: "Dùng This is … because … để phân loại.", en: "Uses This is … because … to classify." },
          { vi: "Dùng đúng learning, reasoning, perception, narrow AI.", en: "Uses learning, reasoning, perception and narrow AI correctly." }
        ],
        exit: [
          { vi: "Kể năm đặc trưng chính của AI.", en: "Name the five main features of AI." },
          { vi: "Vì sao cửa tự động không phải ứng dụng AI?", en: "Why is an automatic door not an AI application?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: AI quanh em", en: "Warm-up: AI around you" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu ví dụ ứng dụng AI đã biết.", en: "Know the objectives; meet the key words; give examples of AI apps." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Danh sách ứng dụng AI của lớp; kết quả ghép thẻ.", en: "The class list of AI apps; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Which AI apps do you use every day?", "Em dùng ứng dụng AI nào hằng ngày?"]] },
          thucHien: { vi: "Cặp đôi liệt kê ứng dụng AI; chơi ghép thẻ.", en: "Pairs list AI apps; they play the matching game.", noi: [["Write three apps in two minutes.", "Viết ba ứng dụng trong hai phút."]] },
          baoCao: { vi: "Vài cặp đọc danh sách; GV ghi lên bảng.", en: "Some pairs read their lists; T writes them on the board.", noi: [["I use face unlock on my phone.", "Em dùng mở khoá bằng khuôn mặt."]] },
          ketLuan: { vi: "GV dẫn vào câu hỏi: tất cả có phải AI không?", en: "T leads in: are they all AI?", noi: [["Let's find out what AI really is.", "Cùng tìm hiểu AI thực sự là gì."]] }
        } },
      { ten: { vi: "Khái niệm và đặc trưng của AI", en: "The concept and features of AI" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu khái niệm AI, năm đặc trưng; phân biệt AI với tự động hoá; AI hẹp và tổng quát.", en: "State the concept of AI and its five features; tell AI from automation; narrow and general AI." },
        noiDung: { vi: "Hoạt động 1; khái niệm, Dartmouth 1956; năm đặc trưng; chương trình lọc thư rác; AI hẹp, tổng quát; Đúng/Sai.", en: "Activity 1; the concept and Dartmouth 1956; five features; the spam filter program; narrow and general AI; true/false." },
        sanPham: { vi: "Câu trả lời Hoạt động 1; bảng đặc trưng.", en: "Answers to Activity 1; the feature table." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 và khái niệm (slide 7), năm đặc trưng (slide 8), chạy chương trình (slide 9), AI hẹp – tổng quát (slide 10).", en: "T sets Activity 1 and the concept (slide 7), five features (slide 8), runs the program (slide 9), narrow and general AI (slide 10).", noi: [["Does it learn? Does it reason?", "Nó có học không? Có suy luận không?"]] },
          thucHien: { vi: "Nhóm phân loại bốn tình huống; HS chạy chương trình, thêm ví dụ huấn luyện.", en: "Groups classify four situations; Ss run the program and add training examples.", noi: [["This is automation because it follows a fixed rule.", "Đây là tự động hoá vì làm theo quy tắc cố định."]] },
          baoCao: { vi: "Nhóm trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present; the class plays true/false (slide 11).", noi: [["Only B is AI.", "Chỉ B là AI."]] },
          ketLuan: { vi: "GV chốt khái niệm, năm đặc trưng, AI hẹp là AI hiện có.", en: "T sums up the concept, five features, and that today's AI is narrow AI.", noi: [["All real AI today is narrow AI.", "Mọi AI thực tế hiện nay là AI hẹp."]] }
        } },
      { ten: { vi: "Một số ứng dụng của AI; luyện tập, vận dụng", en: "AI applications; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nêu ví dụ ứng dụng AI và năng lực trí tuệ thể hiện; mô tả sơ bộ cách hoạt động.", en: "Give examples of AI apps and the intelligence they show; describe roughly how they work." },
        noiDung: { vi: "Bảng ứng dụng; chương trình hệ chuyên gia; luyện tập dịch máy, trợ lí ảo; vận dụng trợ lí ảo; AI tạo sinh và vai trò con người.", en: "The application table; the expert system program; practice on translation and assistants; the assistant project; generative AI and the human role." },
        sanPham: { vi: "Mô tả ứng dụng; bảng so sánh trợ lí ảo.", en: "App descriptions; an assistant comparison table." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu ứng dụng (slide 12), chạy chương trình (slide 13), mô tả hoạt động (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI tạo sinh (slide 16).", en: "T introduces the apps (slide 12), runs the program (slide 13), describes how they work (slide 14), sets practice and application (slide 15) and discusses generative AI (slide 16).", noi: [["Which feature does this app show?", "Ứng dụng này thể hiện đặc trưng nào?"]] },
          thucHien: { vi: "Nhóm chọn một ứng dụng, mô tả cách hoạt động; chạy hệ chuyên gia với dữ kiện khác.", en: "Groups pick an app and describe how it works; they run the expert system with other facts.", noi: [["First it…, then it…", "Đầu tiên nó…, sau đó nó…"]] },
          baoCao: { vi: "Nhóm trình bày ngắn.", en: "Groups give short presentations.", noi: [["Google Translate shows natural language understanding.", "Google Dịch thể hiện khả năng hiểu ngôn ngữ."]] },
          ketLuan: { vi: "GV chốt: AI hỗ trợ, con người ra quyết định.", en: "T sums up: AI helps, people decide.", noi: [["People stay in control.", "Con người luôn nắm quyền kiểm soát."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ NARROW.", en: "A 6-box game; the NARROW crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá NARROW.", en: "Mystery box answers; the keyword NARROW." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; tìm hiểu trợ lí ảo; chuẩn bị Bài 2.", en: "Key points; researching assistants; preparing for Lesson 2." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 2 (slide 20).", en: "T comments and asks Ss to prepare Lesson 2 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 1. Máy tính và xã hội tri thức", en: "Topic 1. Computers and the knowledge society" },
      tieu: { vi: "Bài 1. Làm quen với Trí tuệ nhân tạo", en: "Lesson 1. Getting to know artificial intelligence" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Welcome to Informatics 12.", "Chào cả lớp. Chào mừng các em đến với Tin học 12."],
        ["Our first topic is artificial intelligence, or AI.", "Chủ đề đầu tiên là trí tuệ nhân tạo, gọi tắt là AI."]
      ],
      lenh: [["Open your books to Lesson 1.", "Mở sách Bài 1."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Giải thích sơ lược khái niệm trí tuệ nhân tạo (AI) và các đặc trưng chính.", en: "Explain the concept of artificial intelligence (AI) and its main features." },
          { vi: "Phân biệt ứng dụng AI với thiết bị tự động hoá; AI hẹp với AI tổng quát.", en: "Tell AI apps from automatic devices, and narrow AI from general AI." },
          { vi: "Nêu ví dụ minh hoạ một số ứng dụng điển hình của AI.", en: "Give examples of typical AI applications." }
        ] }
      ],
      giang: [["By the end, you can tell real AI from simple automation.", "Cuối bài, các em phân biệt được AI thật với tự động hoá."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "2.2.NC1a · 5.2.NC1a · 5.2.NC1b", { vi: "Nhận biết, dùng công nghệ số và AI phù hợp nhu cầu.", en: "Recognise and use digital tools and AI that fit your needs." }],
            [{ vi: "AI", en: "AI" }, "12.C3.1 · 12.A1.2", { vi: "Biết công cụ miễn phí làm quen AI; phân tích vai trò của con người và AI khi ra quyết định.", en: "Know free tools for trying AI; analyse the roles of people and AI in decisions." }]
          ] } }
      ],
      giang: [["AI is a tool. You decide how to use it.", "AI là công cụ. Em quyết định cách dùng."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["artificial intelligence", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"],
            ["automation", "/ˌɔːtəˈmeɪʃn/", "tự động hoá"],
            ["learn", "/lɜːn/", "học"],
            ["reasoning", "/ˈriːzənɪŋ/", "suy luận"],
            ["perception", "/pəˈsepʃn/", "nhận thức, cảm nhận"],
            ["natural language", "/ˌnætʃrəl ˈlæŋɡwɪdʒ/", "ngôn ngữ tự nhiên"],
            ["narrow AI", "/ˌnærəʊ eɪ ˈaɪ/", "AI hẹp"],
            ["expert system", "/ˈekspɜːt ˌsɪstəm/", "hệ chuyên gia"]
          ] } }
      ],
      tu: [["artificial intelligence", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"], ["perception", "/pəˈsepʃn/", "nhận thức"]],
      giang: [["Intelligence: stress on the second syllable, in-TEL-li-gence.", "Intelligence: nhấn âm tiết thứ hai."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "AI quanh em", en: "AI around you" },
      khoi: [
        { cot: [
          [{ p: { vi: "AI không còn là chuyện khoa học viễn tưởng mà có mặt trong nhiều thiết bị, phần mềm hằng ngày. Em hãy nêu một vài ví dụ về ứng dụng AI mà em biết.", en: "AI is no longer science fiction; it is in many everyday devices and apps. Give some examples of AI applications you know." } },
          { ds: [
            { vi: "Trợ lí ảo hiểu lệnh bằng giọng nói.", en: "Virtual assistants that understand voice commands." },
            { vi: "Mở khoá điện thoại bằng khuôn mặt.", en: "Unlocking a phone with your face." },
            { vi: "YouTube, TikTok gợi ý video.", en: "YouTube and TikTok recommending videos." },
            { vi: "Robot hút bụi tự tìm đường.", en: "Robot vacuums finding their way." }
          ] }],
          [{ hoi: { cau: { vi: "Đèn cầu thang tự sáng khi có người đi qua có phải là AI không?", en: "Is a stair light that turns on when someone passes an AI application?" }, chon: [{ vi: "Có", en: "Yes" }, { vi: "Không, chỉ là tự động hoá", en: "No, it is only automation" }], dung: 1, giai: { vi: "Đèn chỉ làm theo một quy tắc cố định: cảm biến thấy người thì bật.", en: "It follows one fixed rule: the sensor detects a person, so it switches on." } } }]
        ] }
      ],
      giang: [["Not everything automatic is AI. Today we learn the difference.", "Không phải cái gì tự động cũng là AI. Hôm nay ta học sự khác nhau."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["automation", "tự động hoá"],
          ["learn", "học"],
          ["reasoning", "suy luận"],
          ["perception", "nhận thức"],
          ["narrow AI", "AI hẹp"],
          ["expert system", "hệ chuyên gia"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Khái niệm về AI", en: "Period 1 · 1. The concept of AI" },
      tieu: { vi: "Hoạt động 1 và khái niệm AI", en: "Activity 1 and the concept of AI" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 1.** Trường hợp nào **không** phải ứng dụng AI? Vì sao?", en: "**Activity 1.** Which cases are **not** AI applications? Why?" } },
          { so: [
            { vi: "Ấm đun nước tự ngắt điện khi nước sôi.", en: "A kettle that switches off when the water boils." },
            { vi: "Tìm kiếm thông tin trên Internet.", en: "Searching for information on the Internet." },
            { vi: "Cửa tự động mở khi có người tới.", en: "A door that opens when someone comes." },
            { vi: "Guồng nước tự quay đưa nước lên ruộng.", en: "A water wheel that turns to lift water to the fields." }
          ] },
          { p: { vi: "A, C, D chỉ là tự động hoá; B là AI: hiểu câu hỏi (kể cả gõ sai), suy luận trang nào phù hợp, học từ người dùng.", en: "A, C and D are only automation; B is AI: it understands queries (even misspelt), reasons about which pages fit best and learns from users." } }],
          [{ ghiNho: [{ vi: "**Trí tuệ nhân tạo (AI)** là khả năng của máy tính làm những công việc mang tính trí tuệ của con người như đọc chữ, hiểu tiếng nói, dịch thuật, lái xe, học và ra quyết định.", en: "**Artificial intelligence (AI)** is the ability of computers to do intelligent human tasks such as reading, understanding speech, translating, driving, learning and making decisions." }] },
          { p: { vi: "Thuật ngữ do **John McCarthy** đề xuất, chính thức đề cập tại **Hội thảo Dartmouth (Mỹ) năm 1956**.", en: "The term was proposed by **John McCarthy** and formally introduced at the **Dartmouth workshop (USA) in 1956**." } }]
        ] }
      ],
      giang: [["Ask: does it learn, reason or understand language? If not, it is automation.", "Hỏi: nó có học, suy luận, hiểu ngôn ngữ không? Nếu không, đó là tự động hoá."]],
      hoiGV: [["Why is the search engine AI?", "Vì sao máy tìm kiếm là AI?", "Hiểu ngôn ngữ tự nhiên, suy luận xếp hạng trang, học từ thói quen người dùng."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · a) Đặc trưng của AI", en: "Period 1 · a) Features of AI" },
      tieu: { vi: "Năm đặc trưng chính của AI", en: "Five main features of AI" },
      khoi: [
        { bang: {
          dau: [{ vi: "Đặc trưng", en: "Feature" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ", en: "Example" }],
          hang: [
            [{ vi: "Khả năng học", en: "Learning" }, { vi: "tự cải thiện từ dữ liệu, kinh nghiệm mới", en: "improves itself from new data and experience" }, { vi: "bộ lọc thư rác học từ thư bị đánh dấu", en: "a spam filter learns from marked emails" }],
            [{ vi: "Suy luận", en: "Reasoning" }, { vi: "dùng logic, tri thức rút ra kết luận", en: "uses logic and knowledge to conclude" }, { vi: "hệ chẩn đoán suy ra bệnh từ triệu chứng", en: "a diagnosis system infers illness from symptoms" }],
            [{ vi: "Nhận thức", en: "Perception" }, { vi: "cảm nhận môi trường qua cảm biến, camera", en: "senses the world with sensors and cameras" }, { vi: "xe tự lái nhận biết làn đường, biển báo", en: "a self-driving car sees lanes and signs" }],
            [{ vi: "Hiểu ngôn ngữ", en: "Language understanding" }, { vi: "hiểu, dùng ngôn ngữ tự nhiên", en: "understands and uses natural language" }, { vi: "Google Dịch, trợ lí ảo", en: "Google Translate, virtual assistants" }],
            [{ vi: "Giải quyết vấn đề", en: "Problem solving" }, { vi: "phân tích, tìm cách giải bài toán phức tạp", en: "analyses and solves complex problems" }, { vi: "chơi cờ, bản đồ tìm đường ngắn nhất", en: "chess, maps finding the shortest route" }]
          ] } },
        { hinh: "tin12-bai01/tin12-h01-1.svg", alt: "Sơ đồ các đặc trưng chính của AI", chu: { vi: "Các đặc trưng chính của AI (sơ đồ tóm tắt)", en: "The main features of AI (summary diagram)" } }
      ],
      giang: [["AI systems often combine several features at once.", "Hệ thống AI thường kết hợp nhiều đặc trưng cùng lúc."]],
      hoiGV: [["Which features does a virtual assistant combine?", "Trợ lí ảo kết hợp những đặc trưng nào?", "Hiểu ngôn ngữ (giọng nói), học thói quen người dùng, giải quyết yêu cầu."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: máy “học” lọc thư rác từ ví dụ (Python)", en: "Hands-on: a machine that learns to filter spam from examples (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình có sẵn 8 thư mẫu đã gắn nhãn spam (rác) hoặc ham (thư thường). Nó đếm từ trong từng loại để “học”.", en: "The program has 8 sample emails labelled spam or ham (normal). It counts the words in each group to learn." },
          { vi: "Gõ một thư mới (tiếng Anh, viết thường): chương trình đoán spam hay ham. Muốn dạy thêm, gõ: spam: nội dung hoặc ham: nội dung rồi một thư cần đoán, cách nhau dấu chấm phẩy.", en: "Type a new email (English, lower case): the program guesses spam or ham. To teach it more, type spam: text or ham: text, then the email to guess, separated by semicolons." }
        ] },
        { py: "mau = [(\"spam\", \"win a free prize now\"), (\"spam\", \"click here to claim your free money\"),\n       (\"spam\", \"cheap phone offer win now\"), (\"spam\", \"you won a prize click the link\"),\n       (\"ham\", \"meeting at school tomorrow morning\"), (\"ham\", \"can you send me the homework\"),\n       (\"ham\", \"see you at football practice\"), (\"ham\", \"mum says dinner is at seven\")]\nphan = [x.strip().lower() for x in input(\"Email (or spam: ... ; ham: ... ; email): \").split(\";\") if x.strip()]\nfor x in phan[:-1]:\n    if x.startswith((\"spam:\", \"ham:\")):\n        nhan, chu = x.split(\":\", 1)\n        mau.append((nhan, chu.strip()))\n        print(\"Learned a new\", nhan, \"example.\")\nthu = phan[-1] if phan else \"\"\ndem = {\"spam\": {}, \"ham\": {}}\nfor nhan, chu in mau:\n    for tu in chu.split():\n        dem[nhan][tu] = dem[nhan].get(tu, 0) + 1\ndiem = {\"spam\": 0, \"ham\": 0}\nfor tu in thu.split():\n    for nhan in diem:\n        diem[nhan] += dem[nhan].get(tu, 0)\nprint(f\"Training examples: {len(mau)}\")\nprint(f\"Spam score {diem['spam']}, ham score {diem['ham']}\")\nif diem[\"spam\"] == diem[\"ham\"]:\n    print(\"Not sure: the scores are equal. Give it more examples.\")\nelse:\n    print(\"Guess:\", \"SPAM\" if diem[\"spam\"] > diem[\"ham\"] else \"HAM (normal email)\")", vao: "free tickets for the football match click now" },
        { hoi: { cau: { vi: "Khi gõ thêm ví dụ có nhãn, kết quả đoán thay đổi mà không sửa chương trình. Đó là đặc trưng nào?", en: "Adding labelled examples changes the guesses without changing the code. Which feature is that?" }, chon: [{ vi: "Khả năng học", en: "Learning" }, { vi: "Nhận thức", en: "Perception" }, { vi: "Tự động hoá", en: "Automation" }], dung: 0, giai: { vi: "Cải thiện từ dữ liệu mới, không cần lập trình lại.", en: "It improves from new data without being reprogrammed." } } }
      ],
      giang: [["Real spam filters learn from millions of emails, but the idea is the same.", "Bộ lọc thật học từ hàng triệu thư, nhưng ý tưởng tương tự."]],
      lenh: [["Teach it two ham examples with football and free, then test again.", "Dạy nó hai ví dụ ham có football và free rồi thử lại."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · b), c) AI và tự động hoá; AI hẹp, AI tổng quát", en: "Period 1 · b), c) AI vs automation; narrow and general AI" },
      tieu: { vi: "AI khác tự động hoá thế nào? AI hẹp và AI tổng quát", en: "How AI differs from automation; narrow and general AI" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Tự động hoá", en: "Automation" }, { vi: "AI", en: "AI" }],
            hang: [
              [{ vi: "làm đúng thao tác định sẵn, lặp lại", en: "repeats preset actions" }, { vi: "thể hiện đặc trưng trí tuệ: học, suy luận…", en: "shows intelligent features: learning, reasoning…" }],
              [{ vi: "theo quy tắc cố định", en: "fixed rules" }, { vi: "thích nghi với tình huống mới", en: "adapts to new situations" }]
            ] } },
          { p: { vi: "AI có thể được dùng trong dây chuyền tự động để làm chúng “thông minh” hơn.", en: "AI can be added to automatic production lines to make them smarter." } }],
          [{ ds: [
            { vi: "**AI hẹp (AI yếu):** làm tốt một nhiệm vụ cụ thể (chơi cờ, nhận dạng khuôn mặt, dịch). Hầu hết AI hiện nay là AI hẹp.", en: "**Narrow AI (weak AI):** does one task well (chess, face recognition, translation). Almost all AI today is narrow AI." },
            { vi: "**AI tổng quát (AI mạnh):** tự học, thích nghi, làm nhiều loại việc trí tuệ như con người; là mục tiêu lâu dài, **chưa đạt được**.", en: "**General AI (strong AI):** learns, adapts and does many kinds of intelligent work like humans; a long-term goal, **not yet achieved**." }
          ] },
          { hinh: "tin12-bai01/tin12-h01-2.svg", alt: "Tự động hoá và AI; AI hẹp và AI tổng quát", chu: { vi: "Tự động hoá và AI; AI hẹp và AI tổng quát", en: "Automation and AI; narrow and general AI" } }]
        ] }
      ],
      giang: [["Narrow does not mean weak in skill: a chess AI beats world champions, but only at chess.", "AI hẹp không có nghĩa là kém: AI chơi cờ thắng vô địch thế giới, nhưng chỉ giỏi cờ."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Thiết bị nào “tự động” cũng có AI.", en: "Every automatic device has AI.", dung: false, giai: { vi: "Ấm điện, cửa tự động chỉ là tự động hoá.", en: "Kettles and automatic doors are only automation." } },
          { vi: "Thuật ngữ AI được chính thức đề cập năm 1956.", en: "The term AI was formally introduced in 1956.", dung: true },
          { vi: "AI tổng quát đã có trong điện thoại hiện nay.", en: "General AI is already in today's phones.", dung: false, giai: { vi: "Hiện mới có AI hẹp.", en: "Only narrow AI exists today." } },
          { vi: "Phần mềm dịch máy là ứng dụng AI.", en: "Machine translation software is an AI application.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Một số ứng dụng của AI", en: "Period 2 · 2. Some AI applications" },
      tieu: { vi: "Hoạt động 2: các ứng dụng AI tiêu biểu", en: "Activity 2: typical AI applications" },
      khoi: [
        { bang: {
          dau: [{ vi: "Ứng dụng", en: "Application" }, { vi: "Chức năng chính", en: "Main function" }, { vi: "Năng lực trí tuệ", en: "Intelligence shown" }],
          hang: [
            [{ vi: "MYCIN (ĐH Stanford, thập niên 1970)", en: "MYCIN (Stanford, 1970s)" }, { vi: "hệ chuyên gia y học: xác định vi khuẩn gây nhiễm trùng máu, đề xuất kháng sinh", en: "medical expert system: identifies bacteria in blood infections, suggests antibiotics" }, { vi: "suy luận dựa trên tri thức", en: "knowledge-based reasoning" }],
            [{ vi: "Robot ASIMO (Honda)", en: "ASIMO robot (Honda)" }, { vi: "đi lại, leo cầu thang, tránh vật cản; nhận dạng khuôn mặt, giọng nói", en: "walks, climbs stairs, avoids obstacles; recognises faces and voices" }, { vi: "nhận thức, hiểu ngôn ngữ", en: "perception, language" }],
            [{ vi: "Google Dịch", en: "Google Translate" }, { vi: "dịch văn bản, giọng nói, chữ trong ảnh", en: "translates text, speech and text in photos" }, { vi: "hiểu ngôn ngữ, học", en: "language, learning" }],
            [{ vi: "Trợ lí ảo (Siri, Alexa…)", en: "Virtual assistants (Siri, Alexa…)" }, { vi: "hiểu yêu cầu bằng giọng nói, tra cứu, đặt lịch, điều khiển thiết bị", en: "understand voice requests, look things up, set reminders, control devices" }, { vi: "hiểu ngôn ngữ, học", en: "language, learning" }],
            [{ vi: "Nhận dạng khuôn mặt, chữ viết tay", en: "Face and handwriting recognition" }, { vi: "mở khoá, điểm danh; chuyển chữ viết tay thành văn bản", en: "unlocking, attendance; turning handwriting into text" }, { vi: "nhận thức, học", en: "perception, learning" }]
          ] } }
      ],
      giang: [["MYCIN was built in the 1970s, long before smartphones.", "MYCIN ra đời từ thập niên 1970, trước điện thoại thông minh rất lâu."]],
      lenh: [["Each group chooses one application to describe.", "Mỗi nhóm chọn một ứng dụng để mô tả."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: hệ chuyên gia nhỏ dùng luật “nếu… thì…” (Python)", en: "Hands-on: a small expert system with if-then rules (Python)" },
      khoi: [
        { so: [
          { vi: "Giống ý tưởng MYCIN: tri thức được ghi thành luật; máy suy luận từ dữ kiện. Ví dụ này đoán con vật (không phải chẩn đoán bệnh).", en: "Like MYCIN: knowledge is written as rules and the machine reasons from facts. This example identifies animals (not illnesses)." },
          { vi: "Gõ các dữ kiện cách nhau dấu phẩy, chọn trong: feathers, fur, flies, swims, cannot fly, eats meat, stripes, long neck, milk.", en: "Type facts separated by commas from: feathers, fur, flies, swims, cannot fly, eats meat, stripes, long neck, milk." }
        ] },
        { py: "luat = [({\"feathers\"}, \"bird\"), ({\"fur\"}, \"mammal\"), ({\"milk\"}, \"mammal\"),\n        ({\"bird\", \"cannot fly\", \"swims\"}, \"penguin\"), ({\"bird\", \"flies\", \"eats meat\"}, \"eagle\"),\n        ({\"mammal\", \"eats meat\", \"stripes\"}, \"tiger\"), ({\"mammal\", \"long neck\"}, \"giraffe\"),\n        ({\"mammal\", \"swims\"}, \"dolphin\")]\ndu = {x.strip().lower() for x in input(\"Facts: \").split(\",\") if x.strip()}\ncon_vat = {\"penguin\", \"eagle\", \"tiger\", \"giraffe\", \"dolphin\"}\nmoi = True\nwhile moi:\n    moi = False\n    for neu, thi in luat:\n        if neu <= du and thi not in du:\n            print(\"IF\", \" AND \".join(sorted(neu)), \"THEN\", thi)\n            du.add(thi)\n            moi = True\nketqua = du & con_vat\nif ketqua:\n    print(\"Conclusion:\", \", \".join(sorted(ketqua)))\nelse:\n    print(\"No conclusion: add more facts.\")", vao: "feathers, cannot fly, swims" },
        { hoi: { cau: { vi: "Gõ fur, eats meat, stripes. Máy dùng mấy luật để kết luận?", en: "Type fur, eats meat, stripes. How many rules does it use?" }, chon: [{ vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "3", en: "3" }], dung: 1, giai: { vi: "fur → mammal; mammal + eats meat + stripes → tiger.", en: "fur → mammal; mammal + eats meat + stripes → tiger." } } }
      ],
      giang: [["The rules come from experts; the computer chains them together. That is reasoning.", "Luật do chuyên gia cung cấp; máy nối các luật lại. Đó là suy luận."]],
      lenh: [["Find facts that give giraffe.", "Tìm dữ kiện để ra hươu cao cổ."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Ứng dụng AI hoạt động thế nào?", en: "Period 2 · How do AI apps work?" },
      tieu: { vi: "Mô tả sơ bộ cách hoạt động", en: "A rough description of how they work" },
      khoi: [
        { ds: [
          { vi: "**MYCIN:** bác sĩ trả lời câu hỏi về triệu chứng, xét nghiệm; hệ thống dùng luật “nếu… thì…” suy ra vi khuẩn, đề xuất kháng sinh.", en: "**MYCIN:** a doctor answers questions about symptoms and tests; the system uses if-then rules to infer the bacteria and suggest antibiotics." },
          { vi: "**ASIMO:** camera, cảm biến và thuật toán AI giúp nhận biết người, vật, giữ thăng bằng, tránh vật cản.", en: "**ASIMO:** cameras, sensors and AI algorithms help it recognise people and objects, balance and avoid obstacles." },
          { vi: "**Google Dịch:** mô hình học máy học từ rất nhiều văn bản song ngữ để dịch sang ngôn ngữ đích.", en: "**Google Translate:** a machine learning model trained on huge amounts of bilingual text translates into the target language." },
          { vi: "**Trợ lí ảo:** giọng nói → văn bản → hiểu ý định → thực hiện → trả lời bằng giọng nói.", en: "**Virtual assistant:** speech → text → understand the intent → do the task → answer by voice." },
          { vi: "**Nhận dạng khuôn mặt:** tìm khuôn mặt, trích đặc điểm (khoảng cách hai mắt, mũi, cằm), so với dữ liệu đã lưu.", en: "**Face recognition:** finds the face, extracts features (eye distance, nose, chin) and compares them with stored data." }
        ] }
      ],
      giang: [["Use First, then, finally to describe the steps.", "Dùng First, then, finally để mô tả các bước."]],
      hoiGV: [["Describe a virtual assistant in three steps.", "Mô tả trợ lí ảo bằng ba bước.", "First it turns speech into text, then it understands the request, finally it answers."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Dịch máy, trợ lí ảo thể hiện năng lực trí tuệ nào?", en: "Which intelligence do translation and assistants show?" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** Dịch máy và trợ lí ảo thể hiện những năng lực trí tuệ nào?", en: "**Practice:** Which kinds of intelligence do machine translation and virtual assistants show?" } },
          { ds: [
            { vi: "Hiểu ngôn ngữ: hiểu câu nói, câu viết; trợ lí ảo còn nhận dạng giọng nói.", en: "Language: they understand spoken and written sentences; assistants also recognise speech." },
            { vi: "Học: dịch máy học từ văn bản song ngữ; trợ lí ảo học thói quen người dùng.", en: "Learning: translation learns from bilingual text; assistants learn users' habits." },
            { vi: "Suy luận: chọn nghĩa đúng theo ngữ cảnh; hiểu ý định, chọn cách đáp ứng.", en: "Reasoning: choosing the right meaning from context; understanding intent and choosing a response." }
          ] }],
          [{ p: { vi: "**Vận dụng:** tìm hiểu Siri (Apple), Cortana (Microsoft), Alexa (Amazon): chạy trên thiết bị nào, làm được gì?", en: "**Application:** research Siri (Apple), Cortana (Microsoft) and Alexa (Amazon): which devices, what can they do?" } },
          { bang: {
            dau: [{ vi: "Trợ lí", en: "Assistant" }, { vi: "Thiết bị", en: "Devices" }, { vi: "Việc làm được", en: "Tasks" }],
            hang: [
              ["Siri", "iPhone, iPad, Mac", { vi: "gọi điện, nhắc việc, mở ứng dụng", en: "calls, reminders, opening apps" }],
              ["Cortana", { vi: "Windows (đã ngừng)", en: "Windows (discontinued)" }, { vi: "lịch, thư; nay chuyển sang Copilot", en: "calendar, email; now replaced by Copilot" }],
              ["Alexa", { vi: "loa Echo", en: "Echo speakers" }, { vi: "phát nhạc, điều khiển nhà thông minh", en: "music, smart home control" }]
            ] } }]
        ] }
      ],
      giang: [["Check the latest information online; assistants change fast.", "Kiểm tra thông tin mới nhất trên mạng; trợ lí ảo thay đổi rất nhanh."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Tự thử AI và vai trò của con người", en: "Trying AI yourself and the human role" },
      khoi: [
        { ds: [
          { vi: "Công cụ miễn phí để làm quen AI: **Teachable Machine** (Google) dạy máy nhận dạng ảnh, âm thanh từ ví dụ của em; ML5.js, TensorFlow.js cho người lập trình.", en: "Free tools to try AI: **Teachable Machine** (Google) teaches a computer to recognise images or sounds from your examples; ML5.js and TensorFlow.js for programmers." },
          { vi: "AI gợi ý, con người quyết định: bác sĩ dùng MYCIN tham khảo nhưng tự kê đơn.", en: "AI suggests, people decide: a doctor uses MYCIN for advice but writes the prescription." },
          { vi: "AI tạo sinh (chatbot) cũng là AI hẹp: có thể trả lời sai, cần kiểm tra.", en: "Generative AI (chatbots) is also narrow AI: it can be wrong, so check it." }
        ] },
        { hoi: { cau: { vi: "AI điểm danh nhận nhầm bạn A là bạn B. Ai chịu trách nhiệm sửa?", en: "An attendance AI mistakes student A for student B. Who must fix it?" }, chon: [{ vi: "Không ai, AI luôn đúng", en: "No one, AI is always right" }, { vi: "Con người (giáo viên, người quản lí) kiểm tra và sửa", en: "People (teacher, manager) check and correct it" }, { vi: "Học sinh A tự chịu", en: "Student A must accept it" }], dung: 1, giai: { vi: "Con người nắm quyền kiểm soát (mã 12.A1.2).", en: "People stay in control (code 12.A1.2)." } } }
      ],
      giang: [["You can train your own small AI in a browser in five minutes.", "Em có thể dạy một AI nhỏ trên trình duyệt trong năm phút."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể năm đặc trưng chính của AI.", en: "Name the five main features of AI." }, dap: { vi: "Học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề.", en: "Learning, reasoning, perception, language understanding, problem solving." } },
          { cau: { vi: "Thuật ngữ AI ra đời ở đâu, năm nào?", en: "Where and when was the term AI introduced?" }, dap: { vi: "Hội thảo Dartmouth, 1956.", en: "The Dartmouth workshop, 1956." } },
          { cau: { vi: "Nhận dạng khuôn mặt thể hiện chủ yếu đặc trưng nào?", en: "Which feature does face recognition mainly show?" }, chon: [{ vi: "Nhận thức", en: "Perception" }, { vi: "Hiểu ngôn ngữ", en: "Language" }, { vi: "Suy luận", en: "Reasoning" }], dung: 0, dap: { vi: "Nhận thức (thị giác).", en: "Perception (vision)." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Robot ASIMO của hãng nào?", en: "Which company made ASIMO?" }, dap: { vi: "Honda (Nhật Bản).", en: "Honda (Japan)." } },
          { cau: { vi: "AI hẹp khác AI tổng quát thế nào?", en: "How does narrow AI differ from general AI?" }, dap: { vi: "AI hẹp làm tốt một việc; AI tổng quát làm nhiều việc như người, chưa có.", en: "Narrow AI does one task well; general AI would do many tasks like a person and does not exist yet." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "NARROW", hang: [
          { dap: "TRANSLATE", vt: 3, goiY: { vi: "Việc Google … làm: dịch.", en: "What Google … does with languages." } },
          { dap: "ASIMO", vt: 0, goiY: { vi: "Robot hình người của Honda.", en: "Honda's humanoid robot." } },
          { dap: "REASONING", vt: 0, goiY: { vi: "Suy luận.", en: "Using logic to reach a conclusion." } },
          { dap: "LEARNING", vt: 3, goiY: { vi: "Khả năng tự cải thiện từ dữ liệu.", en: "Improving from new data." } },
          { dap: "ROBOT", vt: 1, goiY: { vi: "Máy tự hành như ASIMO.", en: "A machine like ASIMO." } },
          { dap: "SOFTWARE", vt: 4, goiY: { vi: "Mục đích của AI là tạo ra … giúp máy có năng lực trí tuệ.", en: "AI aims to make … that gives computers intelligence." } }
        ], loiKet: { vi: "NARROW – mọi AI thực tế hiện nay đều là AI hẹp.", en: "NARROW – all real AI today is narrow AI." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "AI là khả năng của máy tính làm những công việc mang tính trí tuệ của con người; thuật ngữ ra đời năm 1956 (Dartmouth).", en: "AI is the ability of computers to do intelligent human tasks; the term dates from 1956 (Dartmouth)." },
          { vi: "Năm đặc trưng: học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề.", en: "Five features: learning, reasoning, perception, language understanding, problem solving." },
          { vi: "AI hẹp làm tốt một nhiệm vụ (đã có); AI tổng quát làm nhiều việc như người (chưa đạt được).", en: "Narrow AI does one task well (exists); general AI does many tasks like people (not achieved)." }
        ] },
        { so: [
          { vi: "Hoàn thành bảng so sánh ba trợ lí ảo và Worksheet 1.", en: "Finish the assistant comparison table and Worksheet 1." },
          { vi: "Làm đề luyện tập Bài 1 trên Góc Lý Tin.", en: "Do the Lesson 1 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống.", en: "Prepare for Lesson 2. AI in science and daily life." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống.", en: "See you in Lesson 2. AI in science and daily life." } }],
      giang: [["Thank you, everyone. Next time: how AI changes science and our lives.", "Cảm ơn cả lớp. Lần sau: AI thay đổi khoa học và cuộc sống thế nào."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"3": {"q": [["Which skill on this slide do you want to practise most?", "Em muốn luyện năng lực nào trên slide này nhất?", "Bất kì; khuyến khích HS nói bằng tiếng Anh: I want to practise…"]], "m": "Đọc nhanh bảng năng lực, không giảng sâu; chỉ cần HS biết hôm nay sẽ thử dùng AI có trách nhiệm."}, "5": {"g": [["Look at the pictures. Which of these things can learn?", "Các em nhìn hình. Thứ nào trong đây có thể học?"]], "q": [["Does the stair light learn anything new?", "Đèn cầu thang có học thêm điều gì mới không?", "No. It only follows one fixed rule (Không, nó chỉ theo một luật cố định)."]], "l": [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh một phút."]], "t": [["automation", "/ˌɔːtəˈmeɪʃn/", "tự động hoá"]], "m": "Gợi ý HS kể ví dụ ở nhà: cửa tự mở, máy giặt hẹn giờ (tự động hoá) và camera nhận diện khuôn mặt (AI)."}, "6": {"l": [["Work in groups of four. You have three minutes.", "Làm theo nhóm bốn bạn. Các em có ba phút."]], "m": "Nhóm xong trước đọc to từng cặp từ để cả lớp nghe phát âm."}, "7": {"g": [["AI is the ability of a computer to do tasks that need human intelligence.", "AI là khả năng của máy tính làm những việc cần trí tuệ con người."], ["The term AI was first used in 1956 at Dartmouth.", "Thuật ngữ AI được dùng lần đầu năm 1956 ở hội thảo Dartmouth."]], "q": [["Is a calculator an AI application? Why or why not?", "Máy tính bỏ túi có phải ứng dụng AI không? Vì sao?", "No. It follows fixed steps; it does not learn or reason (Không, nó làm theo bước cố định)."]], "t": [["intelligence", "/ɪnˈtelɪdʒəns/", "trí tuệ"], ["reasoning", "/ˈriːzənɪŋ/", "suy luận"]], "m": "Cho HS dùng câu khung: It is AI because it can… / It is not AI because it only…"}, "8": {"g": [["Perception means the computer can see or hear, for example with a camera or a microphone.", "Nhận thức nghĩa là máy tính nhìn hoặc nghe được, ví dụ qua camera, micro."]], "q": [["Which feature does a face-unlock phone show?", "Mở khoá bằng khuôn mặt thể hiện đặc trưng nào?", "Perception (nhận thức: nhận biết khuôn mặt qua camera)."], ["Which feature lets a chatbot answer your question?", "Đặc trưng nào giúp chatbot trả lời câu hỏi của em?", "Language understanding (hiểu ngôn ngữ tự nhiên)."]], "l": [["Copy the five features into your notebook.", "Chép năm đặc trưng vào vở."]], "t": [["perception", "/pəˈsepʃn/", "nhận thức"], ["problem solving", "/ˈprɒbləm ˌsɒlvɪŋ/", "giải quyết vấn đề"]], "m": "Mỗi đặc trưng cho HS tìm thêm một ví dụ quen thuộc trên điện thoại để nhớ lâu."}, "9": {"q": [["What is a label in this program?", "Nhãn trong chương trình này là gì?", "The answer we give for each example: spam or ham (câu trả lời đúng ta cho trước)."]], "t": [["label", "/ˈleɪbl/", "nhãn"], ["spam", "/spæm/", "thư rác"]], "m": "Nếu phòng máy không có mạng để tải Python trên trình duyệt, GV chạy mẫu trên máy chiếu và HS dự đoán kết quả."}, "10": {"g": [["Automation follows fixed rules. AI can learn and adapt.", "Tự động hoá làm theo luật cố định. AI có thể học và thích nghi."], ["General AI would do many different tasks like a person. It does not exist yet.", "AI tổng quát sẽ làm nhiều việc khác nhau như con người. Hiện chưa có."]], "q": [["Is a chess program narrow AI or general AI?", "Chương trình chơi cờ là AI hẹp hay AI tổng quát?", "Narrow AI – it is good at only one task (AI hẹp)."]], "t": [["narrow AI", "/ˈnærəʊ ˌeɪ ˈaɪ/", "AI hẹp"], ["general AI", "/ˈdʒenrəl ˌeɪ ˈaɪ/", "AI tổng quát"]], "m": "Dùng hình so sánh: tự động hoá = làm theo luật; AI = học từ dữ liệu. Nhấn mạnh AI hẹp không có nghĩa là yếu."}, "11": {"l": [["Hands up if you think it is true.", "Giơ tay nếu em nghĩ câu này đúng."]], "m": "Sau mỗi câu sai, mời một HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["ASIMO is a robot that can walk, climb stairs and recognise people.", "ASIMO là robot đi lại, leo cầu thang và nhận ra người."], ["Google Translate learns from huge amounts of bilingual text.", "Google Dịch học từ rất nhiều văn bản song ngữ."]], "q": [["Which application uses if-then rules from experts?", "Ứng dụng nào dùng luật nếu – thì của chuyên gia?", "MYCIN (hệ chuyên gia y tế)."]], "t": [["expert system", "/ˈekspɜːt ˌsɪstəm/", "hệ chuyên gia"], ["robot", "/ˈrəʊbɒt/", "rô-bốt"]], "m": "Chia mỗi nhóm một ứng dụng, 2 phút chuẩn bị, 1 phút trình bày bằng câu khung: It can… It uses…"}, "13": {"q": [["Where do the rules in an expert system come from?", "Luật trong hệ chuyên gia lấy từ đâu?", "From human experts (từ chuyên gia con người)."]], "t": [["rule", "/ruːl/", "luật"], ["fact", "/fækt/", "dữ kiện"]], "m": "Cho HS tự thêm một luật mới (ví dụ con vật thứ 4) để thấy hệ chuyên gia mở rộng được mà không cần học."}, "14": {"q": [["What does face recognition compare?", "Nhận dạng khuôn mặt so sánh những gì?", "The features of a face (eye distance, nose, chin) with stored data (đặc điểm khuôn mặt với dữ liệu đã lưu)."]], "l": [["Use first, then and finally.", "Dùng first, then và finally."]], "t": [["intent", "/ɪnˈtent/", "ý định"], ["face recognition", "/feɪs ˌrekəɡˈnɪʃn/", "nhận dạng khuôn mặt"]], "m": "Đây là slide luyện nói: mỗi HS mô tả một ứng dụng theo ba bước, các bạn nghe và sửa."}, "15": {"g": [["Machine translation shows language understanding.", "Dịch máy thể hiện năng lực hiểu ngôn ngữ."]], "q": [["Which two features does a virtual assistant need most?", "Trợ lí ảo cần nhất hai đặc trưng nào?", "Perception (hearing speech) and language understanding (nhận thức giọng nói, hiểu ngôn ngữ)."]], "m": "Nếu có mạng, cho HS thử dịch một câu tiếng Việt khó (thành ngữ) để thấy dịch máy vẫn có thể sai."}, "16": {"g": [["AI can make mistakes. A person must check the result.", "AI có thể sai. Con người phải kiểm tra kết quả."]], "q": [["Why must we check answers from a chatbot?", "Vì sao phải kiểm tra câu trả lời của chatbot?", "Because it can be wrong; people are responsible for decisions (có thể sai, người dùng chịu trách nhiệm)."]], "t": [["generative AI", "/ˈdʒenərətɪv ˌeɪ ˈaɪ/", "AI tạo sinh"], ["responsible", "/rɪˈspɒnsəbl/", "chịu trách nhiệm"]], "m": "Teachable Machine cần mạng và camera; nếu không có, GV chiếu video giới thiệu ngắn hoặc giao về nhà."}, "17": {"l": [["Choose a number from one to six.", "Chọn một số từ một đến sáu."]], "m": "Khuyến khích nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "18": {"q": [["What does the keyword NARROW remind us of?", "Từ khoá NARROW nhắc ta điều gì?", "Today's AI is narrow AI: good at one task only (AI ngày nay là AI hẹp)."]], "m": "Cho HS đọc to từng từ hàng ngang sau khi giải."}, "19": {"g": [["For homework, find one AI application in your home and describe it in three sentences.", "Về nhà, tìm một ứng dụng AI trong gia đình và mô tả bằng ba câu."]], "q": [["Name the five features of AI.", "Kể tên năm đặc trưng của AI.", "Learning, reasoning, perception, language understanding, problem solving."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng tiếng Anh trong một câu trước khi kết thúc."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
