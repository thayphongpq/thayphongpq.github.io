/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 6. Giao tiếp và ứng xử trong không gian mạng · Chủ đề 3 · 2 tiết (PPCT 2LT)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai06.html (theo SGK Tin học 12 KNTT); PPCT Tin học 12 của tổ
   (năng lực số 1.1.NC1a, 2.1.NC1a, 2.3.NC1b; AI 12.A3.1, 12.B2.1, 12.B3.1).
   Chưa đối chiếu với tệp PowerPoint Bài 6 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: Luật An ninh mạng 2018 và Quyết định 874/QĐ-BTTTT (2021) là phần mở rộng của trang tóm tắt; slide AI (chatbot,
   nội dung do AI tạo) là phần mở rộng theo mã AI của PPCT; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải mã PPCT.
   Hai chương trình Python tự viết, chỉ để minh hoạ: kiểm tra tin nhắn trước khi gửi (chữ in hoa, dấu chấm than, từ thô lỗ, số điện thoại,
   mật khẩu) và kiểm tra các phần của một thư điện tử lịch sự. Danh sách từ thô lỗ chỉ là vài ví dụ tiếng Anh.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai06/. */
window.BAI_GIANG = {
  ma: "tin12-bai06",
  tieuDe: { vi: "Bài 6. Giao tiếp và ứng xử trong không gian mạng", en: "Lesson 6. Communication and behaviour in cyberspace" },
  tomTat: "../tin-hoc/tin12-bai06.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này; vài ảnh chụp bình luận mạng xã hội đã che tên.", en: "Computer, TV (or projector); this bilingual slideshow; a few social media comments with names hidden." },
        { vi: "Phiếu từ vựng và Worksheet 6 (Phụ lục 2, 3); giấy A0, bút dạ cho nhóm.", en: "The vocabulary handout and Worksheet 6 (Appendices 2 and 3); A0 paper and markers for groups." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Nhớ lại một lần học, họp trực tuyến hoặc nhắn tin nhóm lớp.", en: "Think of an online class, meeting or class group chat." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, bảng ưu, nhược điểm và tình huống bằng tiếng Anh, Worksheet 6. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS viết thư điện tử bằng tiếng Anh (slide 16). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, the pros and cons table and situations in English, Worksheet 6. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss write the email in English (slide 16). Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 6; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "cyberspace", am: "/ˈsaɪbəspeɪs/", nghia: "không gian mạng", cau: "People meet and talk in cyberspace every day." },
        { tu: "non-verbal cue", am: "/ˌnɒn ˈvɜːbl kjuː/", nghia: "tín hiệu phi ngôn ngữ", cau: "Text messages have no non-verbal cues." },
        { tu: "privacy", am: "/ˈprɪvəsi/", nghia: "quyền riêng tư", cau: "Respect other people's privacy." },
        { tu: "empathy", am: "/ˈempəθi/", nghia: "sự đồng cảm", cau: "Show empathy when a friend is sad." },
        { tu: "humane", am: "/hjuːˈmeɪn/", nghia: "nhân văn", cau: "A humane reply helps, not hurts." },
        { tu: "cyberbullying", am: "/ˈsaɪbəbʊliɪŋ/", nghia: "bắt nạt trên mạng", cau: "Report cyberbullying to a teacher." },
        { tu: "fake news", am: "/ˌfeɪk ˈnjuːz/", nghia: "tin giả", cau: "Check the source to avoid fake news." },
        { tu: "netiquette", am: "/ˈnetɪket/", nghia: "phép lịch sự trên mạng", cau: "Good netiquette means no shouting in capitals." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Nêu ưu điểm, nhược điểm", en: "Giving pros and cons" }, mau: ["One advantage is that we can talk anytime.", "A disadvantage is that we cannot see faces."] },
          { chucNang: { vi: "Khuyên nên, không nên", en: "Giving advice" }, mau: ["You should check the source before sharing.", "You shouldn't reply when you are angry."] },
          { chucNang: { vi: "Đề nghị lịch sự", en: "Making polite requests" }, mau: ["Could you lend me your notes, please?", "Would you mind sending me the photos?"] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tình huống, kết quả hai chương trình, và khi viết thư điện tử ở phần Vận dụng.", en: "Ss use English when they read the situations, the output of the two programs, and when they write the email in the application task." }
      },
      c4: {
        content: { vi: "Không gian mạng và các hình thức giao tiếp; ưu điểm, nhược điểm; tính nhân văn và ứng xử trong các tình huống cụ thể; viết thư điện tử lịch sự.", en: "Cyberspace and ways of communicating; pros and cons; humane behaviour in specific situations; writing a polite email." },
        communication: { vi: "Dùng mẫu câu ở mục b để nêu ưu, nhược điểm, khuyên và đề nghị.", en: "Use the frames in b) to give pros and cons, advice and requests." },
        cognition: { vi: "Phân biệt hành vi nhân văn và thiếu nhân văn; đánh giá tin trước khi chia sẻ; chọn cách xử lí tình huống.", en: "Tell humane from unkind behaviour; judge news before sharing; choose how to handle a situation." },
        culture: { vi: "Văn hoá ứng xử trên mạng của người Việt; Bộ Quy tắc ứng xử trên mạng xã hội; tôn trọng sự khác biệt vùng miền, tôn giáo, giới tính.", en: "Vietnamese online culture; the Code of Conduct on social networks; respecting differences in region, religion and gender." }
      },
      phieu: {
        tomTat: [
          "Cyberspace is where people communicate through digital media and online platforms: social networks, email, messaging, video calls, forums and blogs.",
          "Advantages: convenient, saves time and money, widens social connections, many tools.",
          "Disadvantages: no non-verbal cues, risks to security and privacy, weaker personal ties, technical problems.",
          "Humane behaviour: empathy, help, polite words, respect for privacy and other opinions; treat others as you want to be treated."
        ],
        viDu: {
          de: "A classmate posts an angry comment about you in the class group. What do you do?",
          buoc: [
            "Step 1 – Stay calm; do not reply while you are angry.",
            "Step 2 – Message your classmate privately and politely to understand the problem.",
            "Step 3 – If the comments continue or become bullying, save the evidence and tell your teacher."
          ]
        },
        cau: [
          { loai: "chon", de: "Which is NOT communication in cyberspace?", chon: ["Asking a university chatbot", "Joining an online class", "Video calling a relative", "Chatting with a friend in a cafe"], dung: 3, dap: "D. It is face-to-face communication." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["privacy", "quyền riêng tư"], ["empathy", "sự đồng cảm"], ["cyberbullying", "bắt nạt trên mạng"], ["fake news", "tin giả"]], dap: "1 – quyền riêng tư; 2 – sự đồng cảm; 3 – bắt nạt trên mạng; 4 – tin giả." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Writing in all capitals can look like shouting.", dung: true }, { en: "Anonymous accounts can say anything without legal risk.", dung: false }, { en: "You should check the source before sharing news.", dung: true }, { en: "Posting a friend's private message is fine if it is funny.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "A rumour is shared by 3 people, and each new person shares it with 3 more every hour. How many new people receive it in the third hour?", dap: "3 × 3 × 3 = 27 new people in the third hour; fake news spreads very fast." },
          { loai: "giaiThich", de: "Explain in English why misunderstandings happen more often in text messages.", dap: "Text messages have no facial expressions, gestures or tone of voice, so a joke can look serious or rude." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 6; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được khái niệm không gian mạng và các hình thức giao tiếp phổ biến.", en: "States what cyberspace is and its common ways of communicating." },
          { vi: "Nêu được ưu, nhược điểm của giao tiếp trong không gian mạng và cách tận dụng ưu điểm.", en: "States the pros and cons of online communication and how to use the advantages." },
          { vi: "Chọn được cách ứng xử nhân văn trong các tình huống cụ thể.", en: "Chooses humane behaviour in specific situations." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng should, shouldn't, could you…", en: "Uses should, shouldn't and could you… correctly." },
          { vi: "Dùng đúng privacy, empathy, cyberbullying, fake news.", en: "Uses privacy, empathy, cyberbullying and fake news correctly." }
        ],
        exit: [
          { vi: "Viết một ưu điểm, một nhược điểm của giao tiếp trên mạng.", en: "Write one advantage and one disadvantage of online communication." },
          { vi: "Viết một điều em sẽ làm trước khi chia sẻ một tin bài.", en: "Write one thing you will do before sharing a news post." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: học trực tuyến và học trực tiếp", en: "Warm-up: online and face-to-face learning" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu cảm nhận về học trực tuyến.", en: "Know the objectives; meet the key words; share views on online learning." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ưu, nhược điểm của học trực tuyến do HS nêu; kết quả ghép thẻ.", en: "Ss' pros and cons of online learning; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi khởi động (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the warm-up question (slide 5) and explains the matching game (slide 6).", noi: [["Have you ever studied online?", "Các em đã từng học trực tuyến chưa?"]] },
          thucHien: { vi: "Cặp đôi liệt kê ưu, nhược điểm; chơi ghép thẻ.", en: "Pairs list pros and cons; they play the matching game.", noi: [["One advantage is that we can watch the recording again.", "Một ưu điểm là xem lại được bản ghi."]] },
          baoCao: { vi: "Vài cặp trình bày.", en: "Some pairs present.", noi: [["A disadvantage is that the teacher cannot see our faces.", "Một nhược điểm là thầy không thấy nét mặt chúng em."]] },
          ketLuan: { vi: "GV dẫn vào khái niệm không gian mạng.", en: "T leads in to the idea of cyberspace.", noi: [["That online classroom is part of cyberspace.", "Lớp học trực tuyến đó là một phần của không gian mạng."]] }
        } },
      { ten: { vi: "Không gian mạng; ưu điểm và nhược điểm", en: "Cyberspace; advantages and disadvantages" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu khái niệm, các hình thức giao tiếp; nêu ưu, nhược điểm.", en: "Understand the idea and the ways of communicating; give pros and cons." },
        noiDung: { vi: "Hoạt động 1; khái niệm, hình thức; dịch vụ, phần mềm; bảng ưu, nhược điểm; chương trình kiểm tra tin nhắn; Đúng/Sai.", en: "Activity 1; the idea and the forms; services and apps; the pros and cons tables; the message checker; true/false." },
        sanPham: { vi: "Đáp án Hoạt động 1; bảng dịch vụ; kết quả chạy chương trình.", en: "Activity 1 answers; the services table; program results." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), giảng khái niệm (slide 8), ưu, nhược điểm (slide 9), chạy chương trình (slide 10).", en: "T sets Activity 1 (slide 7), explains the idea (slide 8), the pros and cons (slide 9) and runs the program (slide 10).", noi: [["Which of these happens in cyberspace?", "Trường hợp nào diễn ra trong không gian mạng?"]] },
          thucHien: { vi: "Cặp đôi làm Hoạt động 1, Câu hỏi 1; HS thử tin nhắn trên chương trình.", en: "Pairs do Activity 1 and Question 1; Ss test messages in the program.", noi: [["Zalo lets us send messages and make video calls.", "Zalo cho phép nhắn tin và gọi video."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["Capital letters look like shouting.", "Chữ in hoa trông như đang quát."]] },
          ketLuan: { vi: "GV chốt khái niệm, ưu và nhược điểm.", en: "T sums up the idea, the pros and the cons.", noi: [["Use the advantages and watch out for the risks.", "Tận dụng ưu điểm và cảnh giác với rủi ro."]] }
        } },
      { ten: { vi: "Tính nhân văn; tình huống; luyện tập, vận dụng", en: "Humane behaviour; situations; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nhận biết ứng xử nhân văn; xử lí tình huống; viết thư điện tử lịch sự.", en: "Recognise humane behaviour; handle situations; write a polite email." },
        noiDung: { vi: "Hoạt động 2; biểu hiện nhân văn; bảng tình huống; lỗi thường gặp; chương trình kiểm tra thư; luyện tập, vận dụng.", en: "Activity 2; signs of humane behaviour; the situations table; common mistakes; the email checker; practice and application." },
        sanPham: { vi: "Đáp án Hoạt động 2; cách xử lí tình huống; thư điện tử của HS.", en: "Activity 2 answers; ways to handle situations; Ss' emails." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 2 (slide 12), biểu hiện nhân văn (slide 13), tình huống (slide 14), chạy chương trình thư (slide 15), giao vận dụng (slide 16).", en: "T sets Activity 2 (slide 12), shows the signs of humane behaviour (slide 13), the situations (slide 14), runs the email checker (slide 15) and sets the task (slide 16).", noi: [["Which behaviour is not humane?", "Hành vi nào không nhân văn?"]] },
          thucHien: { vi: "Nhóm xử lí một tình huống; HS viết thư rồi kiểm tra bằng chương trình.", en: "Groups handle a situation; Ss write an email and check it with the program.", noi: [["You shouldn't reply when you are angry.", "Không nên trả lời khi đang bực."]] },
          baoCao: { vi: "Nhóm trình bày, HS đọc thư.", en: "Groups present; Ss read their emails.", noi: [["Could you lend me your notes, please?", "Cậu cho tớ mượn vở được không?"]] },
          ketLuan: { vi: "GV chốt nguyên tắc ứng xử.", en: "T sums up the rules of behaviour.", noi: [["Treat others as you want to be treated.", "Đối xử với người khác như mình muốn được đối xử."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ RESPECT.", en: "A 6-box game; the RESPECT crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá RESPECT.", en: "Mystery box answers; the keyword RESPECT." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; kể trải nghiệm giao tiếp trên mạng; chuẩn bị Bài 7.", en: "Key points; telling an online experience; preparing for Lesson 7." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 7 (slide 20).", en: "T comments and asks Ss to prepare Lesson 7 (slide 20).", noi: [["Next lesson we start making web pages.", "Bài sau chúng ta bắt đầu làm trang web."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số", en: "Topic 3. Ethics, law and culture in the digital environment" },
      tieu: { vi: "Bài 6. Giao tiếp và ứng xử trong không gian mạng", en: "Lesson 6. Communication and behaviour in cyberspace" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. You chat online every day.", "Chào cả lớp. Các em trò chuyện trên mạng mỗi ngày."],
        ["Today we learn to do it well and kindly.", "Hôm nay ta học cách làm điều đó tốt và tử tế."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết không gian mạng là gì và các hình thức giao tiếp phổ biến trong không gian mạng.", en: "Know what cyberspace is and the common ways of communicating in it." },
          { vi: "Nêu được ưu, nhược điểm của giao tiếp trong không gian mạng và vận dụng ưu điểm vào học tập, cuộc sống.", en: "State the pros and cons of online communication and use the advantages in study and life." },
          { vi: "Thể hiện được tính nhân văn khi giao tiếp, ứng xử trong không gian mạng.", en: "Behave humanely when communicating in cyberspace." }
        ] }
      ],
      giang: [["Think about the last message you sent. Was it kind?", "Nhớ lại tin nhắn gần nhất em gửi. Nó có tử tế không?"]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "1.1.NC1a · 2.1.NC1a · 2.3.NC1b", { vi: "Tìm, đánh giá thông tin trước khi chia sẻ; chọn công cụ giao tiếp phù hợp; tham gia cộng đồng mạng có trách nhiệm.", en: "Find and judge information before sharing; choose suitable tools; take part responsibly in online communities." }],
            [{ vi: "AI", en: "AI" }, "12.A3.1 · 12.B2.1 · 12.B3.1", { vi: "Nhận ra khi đang trò chuyện với chatbot; cẩn trọng với ảnh, video do AI tạo; dùng AI có đạo đức.", en: "Notice when you are talking to a chatbot; be careful with AI-made photos and videos; use AI ethically." }]
          ] } }
      ],
      giang: [["Sometimes the one answering you online is not a person but a chatbot.", "Đôi khi người trả lời em trên mạng không phải người mà là chatbot."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["cyberspace", "/ˈsaɪbəspeɪs/", "không gian mạng"],
            ["non-verbal cue", "/ˌnɒn ˈvɜːbl kjuː/", "tín hiệu phi ngôn ngữ"],
            ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"],
            ["empathy", "/ˈempəθi/", "sự đồng cảm"],
            ["humane", "/hjuːˈmeɪn/", "nhân văn"],
            ["cyberbullying", "/ˈsaɪbəbʊliɪŋ/", "bắt nạt trên mạng"],
            ["fake news", "/ˌfeɪk ˈnjuːz/", "tin giả"],
            ["netiquette", "/ˈnetɪket/", "phép lịch sự trên mạng"]
          ] } }
      ],
      tu: [["humane", "/hjuːˈmeɪn/", "nhân văn"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"]],
      giang: [["Humane: stress on the second syllable, hu-MANE.", "Humane: nhấn âm tiết thứ hai."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Học trực tuyến hay học trên lớp?", en: "Online or in the classroom?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Em đã từng học trực tuyến qua Zoom, Google Meet, Microsoft Teams… So với học trực tiếp, học trực tuyến có ưu điểm và nhược điểm gì?", en: "You have studied online with Zoom, Google Meet, Microsoft Teams… Compared with the classroom, what are the pros and cons?" } },
          { bang: {
            dau: [{ vi: "Ưu điểm", en: "Pros" }, { vi: "Nhược điểm", en: "Cons" }],
            hang: [
              [{ vi: "Học ở đâu cũng được, không mất thời gian đi lại", en: "Learn anywhere, no travel time" }, { vi: "Khó trao đổi bằng ánh mắt, cử chỉ", en: "Hard to use eye contact and gestures" }],
              [{ vi: "Ghi hình để xem lại; dễ chia sẻ tài liệu", en: "Record and replay; share files easily" }, { vi: "Phụ thuộc đường truyền, thiết bị; dễ mất tập trung", en: "Depends on the connection and devices; easy to lose focus" }],
              [{ vi: "Vẫn học được khi mưa bão, dịch bệnh", en: "Learning goes on in storms or epidemics" }, { vi: "Lộ đường dẫn, mật khẩu phòng học thì người lạ vào được", en: "A leaked link or password lets strangers in" }]
            ] } }],
          [{ hoi: { cau: { vi: "Điều khó nhất khi học trực tuyến theo SGK là gì?", en: "What is the hardest thing about online learning, according to the textbook?" }, chon: [{ vi: "Không có bài tập", en: "There is no homework" }, { vi: "Thầy trò khó nắm cảm xúc, mức độ hiểu bài của nhau", en: "Teachers and students cannot easily read each other's feelings and understanding" }, { vi: "Phải mặc đồng phục", en: "Wearing a uniform" }], dung: 1, giai: { vi: "Thiếu ánh mắt, cử chỉ nên khó hiểu nhau.", en: "Without eye contact and gestures, it is harder to understand each other." } } }]
        ] }
      ],
      giang: [["Tell your partner one thing you liked and one thing you disliked.", "Kể với bạn một điều em thích và một điều em không thích."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["cyberspace", "không gian mạng"],
          ["privacy", "quyền riêng tư"],
          ["empathy", "sự đồng cảm"],
          ["humane", "nhân văn"],
          ["cyberbullying", "bắt nạt trên mạng"],
          ["fake news", "tin giả"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1a. Khái niệm không gian mạng", en: "Period 1 · 1a. What is cyberspace?" },
      tieu: { vi: "Hoạt động 1. Đâu là giao tiếp trong không gian mạng?", en: "Activity 1. Which is communication in cyberspace?" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Hỏi đáp với chatbot tư vấn tuyển sinh trên trang web một trường đại học.", en: "Asking a university admissions chatbot on its website." },
            { vi: "Tham gia một lớp học trực tuyến.", en: "Joining an online class." },
            { vi: "Gọi điện video cho người thân ở xa.", en: "Video calling a relative far away." },
            { vi: "Hẹn bạn gặp nhau ở quán nước để trò chuyện.", en: "Meeting a friend at a cafe to chat." }
          ] },
          { p: { vi: "**Đáp án:** A, B, C diễn ra qua thiết bị số và Internet. D là giao tiếp trực tiếp, dù lời hẹn có thể gửi qua mạng.", en: "**Answer:** A, B and C happen through digital devices and the Internet. D is face to face, even if the invitation was sent online." } }],
          [{ p: { vi: "**Không gian mạng** (thế giới ảo) là môi trường nơi con người giao tiếp, trao đổi thông tin qua các phương tiện truyền thông dựa trên công nghệ số và nền tảng trực tuyến.", en: "**Cyberspace** (the virtual world) is where people communicate and exchange information through digital media and online platforms." } },
          { p: { vi: "Mở rộng: Luật An ninh mạng 2018 coi đây là nơi con người thực hiện các hành vi xã hội không bị giới hạn bởi không gian, thời gian, nên hành vi trên mạng cũng phải tuân theo pháp luật.", en: "Extra: the 2018 Cybersecurity Law sees it as a place for social behaviour without limits of space and time, so online behaviour must follow the law too." } }]
        ] }
      ],
      giang: [["Is a chat with a chatbot communication in cyberspace? Yes, it is.", "Trò chuyện với chatbot có phải giao tiếp trong không gian mạng không? Có."]],
      hoiGV: [["Why must online behaviour follow the law?", "Vì sao hành vi trên mạng phải tuân theo pháp luật?", "Vì lời nói, hành động trên mạng ảnh hưởng đến người thật ngoài đời."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a. Hình thức giao tiếp", en: "Period 1 · 1a. Ways of communicating" },
      tieu: { vi: "Các hình thức và công cụ giao tiếp trong không gian mạng", en: "Ways and tools of communicating in cyberspace" },
      khoi: [
        { p: { vi: "Mạng xã hội, thư điện tử, ứng dụng nhắn tin, gọi thoại và gọi video qua Internet, diễn đàn, blog, lớp học và họp trực tuyến.", en: "Social networks, email, messaging apps, Internet voice and video calls, forums, blogs, online classes and meetings." } },
        { bang: {
          dau: [{ vi: "Dịch vụ, phần mềm", en: "Service or app" }, { vi: "Khả năng chính", en: "Main features" }],
          hang: [
            ["Zalo", { vi: "Nhắn tin, gửi ảnh, video, tệp; gọi thoại, video; nhóm chat (ứng dụng của Việt Nam)", en: "Messages, photos, videos, files; voice and video calls; group chats (a Vietnamese app)" }],
            ["Facebook, Messenger", { vi: "Trang cá nhân, kết bạn, đăng bài, bình luận, nhóm; nhắn tin, gọi video", en: "Profiles, friends, posts, comments, groups; messages, video calls" }],
            ["Gmail, Outlook", { vi: "Gửi, nhận thư kèm tệp, lưu thư lâu dài", en: "Send and receive emails with files; keep them for a long time" }],
            ["Zoom, Google Meet, Microsoft Teams", { vi: "Họp, học trực tuyến bằng video; chia sẻ màn hình; ghi lại buổi họp", en: "Online meetings and classes by video; screen sharing; recording" }],
            ["Skype", { vi: "Gọi thoại, video, nhắn tin, gửi tệp, chia sẻ màn hình", en: "Voice and video calls, messages, files, screen sharing" }]
          ] } }
      ],
      giang: [["Which tool do you use most for school work?", "Em dùng công cụ nào nhiều nhất cho việc học?"]],
      lenh: [["Question 1: name two more apps and say what they can do.", "Câu hỏi 1: kể thêm hai ứng dụng và nêu khả năng của chúng."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Ưu điểm và nhược điểm", en: "Period 1 · 1b. Advantages and disadvantages" },
      tieu: { vi: "Ưu điểm và nhược điểm của giao tiếp trong không gian mạng", en: "Pros and cons of communicating in cyberspace" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Ưu điểm", en: "Advantage" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              [{ vi: "Thuận tiện", en: "Convenient" }, { vi: "Ở nhà vẫn hỏi bài thầy cô qua email", en: "Ask teachers by email from home" }],
              [{ vi: "Tiết kiệm thời gian, chi phí", en: "Saves time and money" }, { vi: "Gọi video cho người ở xa gần như miễn phí", en: "Video calls far away are almost free" }],
              [{ vi: "Mở rộng kết nối xã hội", en: "Wider social connections" }, { vi: "Tham gia cộng đồng học tập", en: "Join learning communities" }],
              [{ vi: "Công cụ đa dạng", en: "Many tools" }, { vi: "Văn bản, ảnh, video, biểu tượng cảm xúc, chia sẻ màn hình", en: "Text, photos, video, emojis, screen sharing" }]
            ] } },
          { bang: {
            dau: [{ vi: "Nhược điểm", en: "Disadvantage" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              [{ vi: "Thiếu tín hiệu phi ngôn ngữ", en: "No non-verbal cues" }, { vi: "Câu đùa bị hiểu là chê bai", en: "A joke is read as an insult" }],
              [{ vi: "Nguy cơ bảo mật, quyền riêng tư", en: "Security and privacy risks" }, { vi: "Thông tin bị lộ, bị lợi dụng lừa đảo", en: "Data leaked or used for scams" }],
              [{ vi: "Quan hệ kém chặt chẽ", en: "Weaker personal ties" }, { vi: "Quen nhiều nhưng ít gắn bó", en: "Many contacts, few close friends" }],
              [{ vi: "Sự cố kĩ thuật", en: "Technical problems" }, { vi: "Mất mạng, hết pin, lỗi phần mềm", en: "No network, flat battery, app errors" }]
            ] } }],
          [{ hinh: "tin12-bai06/tin12-h06-1.svg", alt: "Ưu điểm và nhược điểm của giao tiếp trong không gian mạng", chu: { vi: "Hình 6.1. Ưu điểm và nhược điểm của giao tiếp trong không gian mạng", en: "Figure 6.1. Pros and cons of communicating in cyberspace" } }]
        ] }
      ],
      giang: [["One advantage is convenience. A disadvantage is that we cannot see faces.", "Một ưu điểm là thuận tiện. Một nhược điểm là không thấy nét mặt."]],
      hoiGV: [["Which advantage and disadvantage do you agree with most? Why?", "Em tâm đắc ưu điểm, nhược điểm nào nhất? Vì sao?", "Ví dụ: hỏi bài mọi lúc; tin nhắn dễ bị hiểu sai ý."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Nghĩ trước khi gửi: kiểm tra tin nhắn (Python)", en: "Think before you send: a message checker (Python)" },
      khoi: [
        { p: { vi: "Gõ một tin nhắn (nên bằng tiếng Anh). Chương trình nhắc nếu thấy toàn chữ in hoa, nhiều dấu chấm than, từ thô lỗ, số điện thoại hoặc mật khẩu.", en: "Type a message (in English if you can). The program warns you about capitals, many exclamation marks, rude words, phone numbers or passwords." } },
        { py: "# Think before you post: check a message before sending it\nimport re\n\nmsg = input(\"Your message: \")\nproblems = []\nletters = [c for c in msg if c.isalpha()]\nupper = [c for c in letters if c.isupper()]\nif len(letters) >= 8 and len(upper) / len(letters) > 0.6:\n    problems.append(\"Mostly CAPITAL letters - it looks like shouting\")\nif msg.count(\"!\") >= 3:\n    problems.append(\"Too many exclamation marks - it may sound angry\")\nrude = [\"stupid\", \"idiot\", \"ugly\", \"loser\", \"shut up\"]\nfound = [w for w in rude if w in msg.lower()]\nif found:\n    problems.append(\"Unkind words: \" + \", \".join(found))\nif re.search(r\"0\\d{9}\", msg.replace(\" \", \"\").replace(\".\", \"\")):\n    problems.append(\"A phone number - is it yours to share?\")\nif \"password\" in msg.lower() or \"mat khau\" in msg.lower():\n    problems.append(\"A password - never send it\")\n\nif problems:\n    print(\"Wait! Before you send:\")\n    for i, p in enumerate(problems, 1):\n        print(\" \", i, p)\n    print(\"Calm down, rewrite it, then read it again.\")\nelse:\n    print(\"Looks polite and safe. Read it once more, then send.\")", vao: "YOU ARE SO LATE!!! call me 0912345678" },
        { p: { vi: "Sửa lại tin nhắn cho lịch sự rồi chạy lại đến khi chương trình báo an toàn. Chương trình chỉ kiểm tra vài dấu hiệu; lời lẽ tử tế vẫn là việc của em.", en: "Rewrite the message politely and run it again until it says safe. The program checks only a few signs; being kind is still up to you." } }
      ],
      giang: [["A computer can spot capitals. Only you can choose kind words.", "Máy tính phát hiện được chữ in hoa. Chỉ em mới chọn được lời tử tế."]],
      lenh: [["Rewrite the message so the program says it is safe.", "Viết lại tin nhắn để chương trình báo an toàn."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Gọi video cho người thân ở xa là giao tiếp trong không gian mạng.", en: "Video calling a relative is communication in cyberspace.", dung: true },
          { vi: "Giao tiếp trên mạng luôn hiểu nhau rõ hơn gặp mặt.", en: "Online, people always understand each other better than face to face.", dung: false, giai: { vi: "Thiếu tín hiệu phi ngôn ngữ nên dễ hiểu lầm.", en: "Without non-verbal cues, misunderstandings are easier." } },
          { vi: "Viết toàn chữ in hoa dễ bị hiểu là đang quát.", en: "Writing in all capitals can look like shouting.", dung: true },
          { vi: "Hành vi trên mạng không bị pháp luật điều chỉnh.", en: "The law does not apply to online behaviour.", dung: false, giai: { vi: "Luật An ninh mạng và các luật khác vẫn áp dụng.", en: "The Cybersecurity Law and other laws still apply." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Tính nhân văn", en: "Period 2 · 2. Being humane" },
      tieu: { vi: "Hoạt động 2. Đâu là ứng xử thiếu nhân văn?", en: "Activity 2. Which behaviour is not humane?" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Đăng ảnh bạn đang trong tư thế xấu để trêu.", en: "Posting an embarrassing photo of a friend as a joke." },
            { vi: "Dùng lời lẽ khiếm nhã khi phê phán một bài viết mình không đồng tình.", en: "Using rude words to criticise a post you disagree with." },
            { vi: "Khuyên bạn đừng đăng video cảnh học sinh đánh nhau lên mạng.", en: "Advising a friend not to post a video of students fighting." },
            { vi: "Chụp trang nhật kí của bạn rồi gửi cho người khác xem.", en: "Photographing a friend's diary and sending it to others." }
          ] },
          { p: { vi: "**Đáp án:** A, B, D thiếu nhân văn (làm bạn xấu hổ, thiếu tôn trọng, xâm phạm quyền riêng tư). C là nhân văn: không lan truyền bạo lực, bảo vệ người trong video.", en: "**Answer:** A, B and D are not humane (embarrassing, disrespectful, invading privacy). C is humane: it stops violence spreading and protects the people in the video." } }],
          [{ p: { vi: "**Tính nhân văn:** giúp đỡ nhau trong hoạn nạn, lắng nghe và chia sẻ, đặt mình vào vị trí người khác để hiểu và đồng cảm. Trên mạng không nhìn thấy nhau nên càng cần ứng xử có văn hoá.", en: "**Being humane:** helping others in trouble, listening and sharing, putting yourself in others' shoes. Online we cannot see each other, so good manners matter even more." } }]
        ] }
      ],
      giang: [["Before you post, ask: how would I feel if this were about me?", "Trước khi đăng, hãy hỏi: nếu điều này nói về mình thì mình thấy thế nào?"]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2a. Ứng xử nhân văn", en: "Period 2 · 2a. Humane behaviour" },
      tieu: { vi: "Biểu hiện của ứng xử nhân văn trong không gian mạng", en: "Signs of humane behaviour in cyberspace" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Cảm thông, thấu hiểu khó khăn của người khác.", en: "Show empathy and understand other people's problems." },
            { vi: "Giúp đỡ người gặp khó khăn: lời động viên, tin nhắn an ủi, kêu gọi giúp đỡ đúng địa chỉ.", en: "Help people in need: encouragement, comforting messages, calls for help through the right channels." },
            { vi: "Dùng ngôn từ đúng mực, lịch sự; không lăng mạ, không phân biệt giới tính, tôn giáo, vùng miền, ngoại hình.", en: "Use polite words; no insults, no discrimination by gender, religion, region or appearance." },
            { vi: "Tôn trọng quyền riêng tư và quan điểm khác với mình.", en: "Respect privacy and opinions different from yours." }
          ] },
          { p: { vi: "Cách rèn luyện: tự xem lại hành vi trực tuyến; bình tĩnh lắng nghe; học cách xử lí tình huống khó; cẩn trọng với ngôn từ; đối xử với người khác như mình muốn được đối xử.", en: "How to practise: review your online behaviour; listen calmly; learn to handle hard situations; choose words carefully; treat others as you want to be treated." } }],
          [{ hinh: "tin12-bai06/tin12-h06-2.svg", alt: "Biểu hiện của ứng xử nhân văn và bốn câu hỏi trước khi đăng, chia sẻ", chu: { vi: "Hình 6.2. Biểu hiện của ứng xử nhân văn và bốn câu hỏi trước khi đăng, chia sẻ", en: "Figure 6.2. Signs of humane behaviour and four questions before posting or sharing" } }]
        ] }
      ],
      giang: [["The golden rule: treat others as you want to be treated.", "Quy tắc vàng: đối xử với người khác như mình muốn được đối xử."]],
      hoiGV: [["A friend posts that they failed an exam. What humane reply can you write?", "Một bạn đăng là bị trượt bài thi. Em có thể bình luận nhân văn thế nào?", "Ví dụ: động viên, gợi ý cùng ôn tập, không chế giễu."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2b. Tình huống cụ thể", en: "Period 2 · 2b. Specific situations" },
      tieu: { vi: "Ứng xử nhân văn trong một số tình huống", en: "Humane behaviour in some situations" },
      khoi: [
        { bang: {
          dau: [{ vi: "Tình huống", en: "Situation" }, { vi: "Ứng xử nhân văn", en: "Humane behaviour" }],
          hang: [
            [{ vi: "Thảo luận trên diễn đàn, nhóm lớp", en: "Forum or class group discussion" }, { vi: "Lịch sự, bình tĩnh; góp ý vào vấn đề, không công kích cá nhân", en: "Be polite and calm; comment on the issue, not the person" }],
            [{ vi: "Thông tin cá nhân của người khác", en: "Other people's personal data" }, { vi: "Không chia sẻ ảnh, số điện thoại, tin nhắn riêng khi chưa được phép", en: "Do not share photos, phone numbers or private messages without permission" }],
            [{ vi: "Chia sẻ tin bài", en: "Sharing news" }, { vi: "Kiểm tra độ chính xác, nguồn gốc; không lan truyền tin giả", en: "Check accuracy and source; do not spread fake news" }],
            [{ vi: "Đăng bài", en: "Posting" }, { vi: "Lan toả người tốt, việc tốt; kêu gọi giúp đỡ qua kênh tin cậy", en: "Spread good stories; call for help through trusted channels" }],
            [{ vi: "Gặp hoặc bị bắt nạt trên mạng", en: "Seeing or facing cyberbullying" }, { vi: "Không hùa theo, không đáp trả; lưu bằng chứng, chặn, báo cáo; nói với thầy cô, cha mẹ", en: "Do not join in or hit back; save evidence, block, report; tell teachers or parents" }]
          ] } },
        { p: { vi: "Lỗi thường gặp: chia sẻ ngay khi đọc tiêu đề giật gân; trả lời khi đang bực; nghĩ tài khoản ẩn danh thì nói gì cũng được. Mở rộng: Bộ Quy tắc ứng xử trên mạng xã hội (Quyết định 874/QĐ-BTTTT, 2021): tôn trọng, tuân thủ pháp luật; lành mạnh; an toàn, bảo mật thông tin; trách nhiệm.", en: "Common mistakes: sharing after reading only a shocking headline; replying when angry; thinking an anonymous account can say anything. Extra: the Code of Conduct on social networks (Decision 874/QD-BTTTT, 2021): respect and obey the law; be healthy; be safe and secure; be responsible." } }
      ],
      giang: [["You shouldn't reply when you are angry. Wait, then write.", "Không nên trả lời khi đang bực. Hãy chờ rồi mới viết."]],
      lenh: [["Groups: choose one situation and act out a humane reply.", "Nhóm: chọn một tình huống và đóng vai cách trả lời nhân văn."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Kiểm tra thư điện tử lịch sự (Python)", en: "Polite email checker (Python)" },
      khoi: [
        { p: { vi: "Gõ thư tiếng Anh, các phần cách nhau dấu |: tiêu đề (bắt đầu bằng Subject:), lời chào, lí do và đề nghị, lời cảm ơn, chữ kí. Chương trình đánh dấu phần đã có.", en: "Type an English email with parts separated by |: subject (starting with Subject:), greeting, reason and request, thanks, signature. The program ticks the parts you have." } },
        { py: "# Polite email checker: parts are separated by |\ntext = input(\"Email (parts separated by |): \")\nparts = [p.strip() for p in text.split(\"|\") if p.strip()]\nlow = [p.lower() for p in parts]\n\ndef has(words, where):\n    return any(any(w in p for w in words) for p in where)\n\nchecks = [\n    (\"Subject line\", len(parts) > 0 and low[0].startswith(\"subject\")),\n    (\"Greeting\", any(low[1].startswith(w) for w in [\"dear\", \"hi\", \"hello\", \"chao\", \"kinh gui\"]) if len(low) > 1 else False),\n    (\"Reason and request\", has([\"could you\", \"can you\", \"please\", \"nho\", \"co the\"], low)),\n    (\"Thanks\", has([\"thank\", \"cam on\"], low)),\n    (\"Signature\", len(parts) >= 3 and len(parts[-1].split()) <= 4 and not has([\"thank\", \"cam on\"], low[-1:])),\n]\nscore = 0\nfor name, ok in checks:\n    print((\"[x] \" if ok else \"[ ] \") + name)\n    score += ok\nprint(\"Score:\", score, \"/ 5\")\nif text.isupper():\n    print(\"Tip: do not write in CAPITAL letters.\")\nif score == 5:\n    print(\"Ready to send. Check the address once more.\")\nelse:\n    print(\"Add the missing parts before sending.\")", vao: "Subject: Borrowing your notes | Hi Minh, | I was ill on Monday. Could you lend me your Maths notes? | Thank you so much! | Lan, 12A1" },
        { hoi: { cau: { vi: "Phần nào giúp người nhận biết thư nói về việc gì ngay khi chưa mở?", en: "Which part tells the reader what the email is about before opening it?" }, chon: [{ vi: "Chữ kí", en: "Signature" }, { vi: "Tiêu đề", en: "Subject" }, { vi: "Lời cảm ơn", en: "Thanks" }], dung: 1, giai: { vi: "Tiêu đề rõ ràng hiện ngay trong hộp thư.", en: "A clear subject shows in the inbox." } } }
      ],
      giang: [["Try removing the thanks. What happens to the score?", "Thử bỏ lời cảm ơn. Điểm thay đổi thế nào?"]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Kể trải nghiệm và viết thư nhờ mượn vở", en: "Tell an experience and write an email asking to borrow notes" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:**", en: "**Practice:**" } },
          { so: [
            { vi: "Kể một trải nghiệm giao tiếp trên mạng của em (ví dụ hỏi bài trong nhóm Zalo của lớp).", en: "Tell an online communication experience (e.g. asking for help in the class Zalo group)." },
            { vi: "Nêu ví dụ vận dụng lợi ích: học trực tuyến, làm việc từ xa, đặt lịch khám, gọi video cho người thân.", en: "Give examples of using the benefits: online learning, remote work, booking appointments, video calling relatives." }
          ] }],
          [{ p: { vi: "**Vận dụng:** Em bị ốm phải nghỉ học. Viết thư điện tử nhờ bạn cho mượn vở.", en: "**Application:** You were ill and missed school. Write an email asking a friend to lend you their notes." } },
          { ds: [
            { vi: "Có tiêu đề rõ, lời chào, lí do, đề nghị cụ thể, lời hứa, cảm ơn, chữ kí.", en: "Include a clear subject, greeting, reason, specific request, promise, thanks and signature." },
            { vi: "Không viết toàn chữ in hoa, không viết tắt khó hiểu; đọc lại trước khi gửi.", en: "No all-capitals, no confusing short forms; read it again before sending." },
            { vi: "Nhờ chụp vở thì gửi riêng, không đăng công khai.", en: "If you ask for photos of notes, send them privately, not publicly." }
          ] }]
        ] }
      ],
      giang: [["Could you lend me your notes, please? That is a polite request.", "Cậu cho tớ mượn vở được không? Đó là lời đề nghị lịch sự."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể bốn hình thức giao tiếp trong không gian mạng.", en: "Name four ways of communicating in cyberspace." }, dap: { vi: "Mạng xã hội, email, nhắn tin, gọi video, diễn đàn, blog…", en: "Social networks, email, messaging, video calls, forums, blogs…" } },
          { cau: { vi: "Thiếu tín hiệu phi ngôn ngữ gây ra điều gì?", en: "What do missing non-verbal cues cause?" }, dap: { vi: "Dễ hiểu lầm ý nhau.", en: "Misunderstandings." } },
          { cau: { vi: "Hành vi nào nên tránh?", en: "Which behaviour should you avoid?" }, chon: [{ vi: "Chia sẻ tấm gương sống đẹp", en: "Sharing a good role model story" }, { vi: "Chia sẻ thông tin cá nhân của người khác khi chưa được phép", en: "Sharing others' personal data without permission" }, { vi: "Tôn trọng ý kiến khác", en: "Respecting other opinions" }], dung: 1, dap: { vi: "Chia sẻ thông tin người khác khi chưa được phép.", en: "Sharing others' data without permission." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Trước khi chia sẻ tin bài, em cần làm gì?", en: "What should you do before sharing news?" }, dap: { vi: "Kiểm tra nguồn gốc, độ chính xác; cân nhắc có làm tổn thương ai không.", en: "Check the source and accuracy; think whether it could hurt anyone." } },
          { cau: { vi: "Bạn em bị chế giễu trên mạng. Em làm gì?", en: "Your friend is mocked online. What do you do?" }, dap: { vi: "Không hùa theo; động viên bạn; lưu bằng chứng, báo cáo; báo thầy cô, cha mẹ.", en: "Don't join in; support your friend; save evidence and report; tell teachers or parents." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "RESPECT", hang: [
          { dap: "PRIVACY", vt: 1, goiY: { vi: "Quyền riêng tư.", en: "Keeping personal things personal." } },
          { dap: "EMPATHY", vt: 0, goiY: { vi: "Sự đồng cảm.", en: "Understanding how others feel." } },
          { dap: "SOURCE", vt: 0, goiY: { vi: "Cần kiểm tra … của tin trước khi chia sẻ.", en: "Check the … of news before sharing." } },
          { dap: "POLITE", vt: 0, goiY: { vi: "Lịch sự.", en: "Using kind and proper words." } },
          { dap: "EMOJI", vt: 0, goiY: { vi: "Biểu tượng cảm xúc.", en: "A small picture that shows a feeling." } },
          { dap: "CAPITALS", vt: 0, goiY: { vi: "Chữ in hoa, dễ bị hiểu là đang quát.", en: "Letters that look like shouting." } },
          { dap: "CHATBOT", vt: 6, goiY: { vi: "Chương trình AI trò chuyện tự động.", en: "An AI program that chats automatically." } }
        ], loiKet: { vi: "RESPECT – tôn trọng là nền tảng của ứng xử nhân văn trên mạng.", en: "RESPECT – the basis of humane behaviour online." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Không gian mạng: nơi giao tiếp qua phương tiện truyền thông số và nền tảng trực tuyến.", en: "Cyberspace: where people communicate through digital media and online platforms." },
          { vi: "Ưu điểm: thuận tiện, tiết kiệm, mở rộng kết nối, công cụ đa dạng. Nhược điểm: thiếu tín hiệu phi ngôn ngữ, rủi ro bảo mật, quan hệ kém chặt chẽ, sự cố kĩ thuật.", en: "Pros: convenient, saves time and money, wider connections, many tools. Cons: no non-verbal cues, security risks, weaker ties, technical problems." },
          { vi: "Ứng xử nhân văn: tôn trọng, lịch sự, thấu hiểu, hỗ trợ; đối xử với người khác như mình muốn được đối xử.", en: "Humane behaviour: respect, politeness, empathy, help; treat others as you want to be treated." }
        ] },
        { so: [
          { vi: "Hoàn thành thư điện tử ở phần Vận dụng; làm Worksheet 6.", en: "Finish the application email; do Worksheet 6." },
          { vi: "Làm đề luyện tập Bài 6 trên Góc Lý Tin.", en: "Do the Lesson 6 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 7. HTML và cấu trúc trang web.", en: "Prepare for Lesson 7. HTML and the structure of a web page." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 7. HTML và cấu trúc trang web.", en: "See you in Lesson 7. HTML and the structure of a web page." } }],
      giang: [["Thank you, everyone. Be kind online.", "Cảm ơn cả lớp. Hãy tử tế trên mạng."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What is one thing you like and one thing you don't like about online classes?", "Một điều em thích và một điều không thích ở lớp học trực tuyến?", "Bất kì; khung: I like… because… / I don't like… because…"]], "m": "Ghi hai cột thuận lợi, khó khăn lên bảng; dùng lại ở slide 9."}, "7": {"l": [["Decide yes or no for each situation.", "Quyết định có hoặc không cho từng tình huống."]], "t": [["cyberspace", "/ˈsaɪbəspeɪs/", "không gian mạng"]]}, "8": {"g": [["We communicate in cyberspace through social networks, email, messaging apps and video calls.", "Ta giao tiếp trên không gian mạng qua mạng xã hội, email, ứng dụng nhắn tin, gọi video."]], "q": [["Which tool is best for a formal message to a teacher?", "Công cụ nào hợp nhất để gửi tin trang trọng cho thầy cô?", "Email."]], "t": [["forum", "/ˈfɔːrəm/", "diễn đàn"]]}, "9": {"g": [["Messages online can be misunderstood because people cannot see your face.", "Tin nhắn trực tuyến dễ bị hiểu lầm vì người đọc không thấy nét mặt."]], "t": [["advantage", "/ədˈvɑːntɪdʒ/", "ưu điểm"], ["disadvantage", "/ˌdɪsədˈvɑːntɪdʒ/", "nhược điểm"]], "m": "So sánh với hai cột HS đã nêu ở slide 5."}, "10": {"q": [["Why does writing in capital letters seem rude?", "Vì sao viết toàn chữ in hoa có vẻ thô lỗ?", "It looks like shouting (giống như đang quát)."]], "m": "Cho HS gõ thử một tin nhắn lịch sự và một tin nhắn thiếu lịch sự để so sánh cảnh báo."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"l": [["Discuss in groups and choose the behaviours that are not humane.", "Thảo luận nhóm, chọn các hành vi thiếu nhân văn."]], "t": [["cyberbullying", "/ˈsaɪbəbʊliɪŋ/", "bắt nạt trên mạng"]], "m": "Nhắc HS không nêu tên bạn thật khi kể tình huống."}, "13": {"g": [["Be kind, respect privacy, and think before you post.", "Hãy tử tế, tôn trọng quyền riêng tư và suy nghĩ trước khi đăng."]], "t": [["empathy", "/ˈempəθi/", "sự đồng cảm"], ["humane", "/hjuːˈmeɪn/", "nhân văn"]]}, "14": {"q": [["A classmate posts a sad status. What can you do?", "Một bạn đăng trạng thái buồn. Em có thể làm gì?", "Send a kind private message or tell a teacher if it is serious (nhắn riêng động viên, báo thầy cô nếu nghiêm trọng)."]], "m": "Cho từng nhóm đóng vai một tình huống trong bảng bằng tiếng Anh."}, "15": {"g": [["A polite email has a subject, a greeting, the message and a closing.", "Email lịch sự có tiêu đề, lời chào, nội dung và lời kết."]], "t": [["subject", "/ˈsʌbdʒɪkt/", "tiêu đề"], ["greeting", "/ˈɡriːtɪŋ/", "lời chào"]]}, "16": {"l": [["Write a short email to borrow a book from the library.", "Viết email ngắn mượn sách thư viện."]], "m": "Chọn 2 email tốt đọc to; sửa lỗi chung cho cả lớp."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Give two signs of humane behaviour online.", "Nêu hai biểu hiện ứng xử nhân văn trên mạng.", "Show empathy; respect privacy; use polite words."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
