/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 9. Giao tiếp an toàn trên Internet · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT tr.43–48 (qua trang tóm tắt tin-hoc/tin11-bai09.html); Quyết định 874/QĐ-BTTTT ngày 17/6/2021
   (Bộ Quy tắc ứng xử trên mạng xã hội). Chưa đối chiếu với tệp PowerPoint Bài 9 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT, chỉ mô tả việc làm; slide 16 (lừa đảo
   dùng AI: giả giọng, giả video) là mở rộng ngoài SGK. Số tài khoản, số thẻ trong bài đều là ví dụ của SGK (123 456 789…), không có thật.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai09/. */
window.BAI_GIANG = {
  ma: "tin11-bai09",
  tieuDe: { vi: "Bài 9. Giao tiếp an toàn trên Internet", en: "Lesson 9. Communicating safely on the Internet" },
  tomTat: "../tin-hoc/tin11-bai09.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab with Internet, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Một vài tin nhắn, thư lừa đảo mẫu (đã che thông tin thật) để học sinh phân tích.", en: "A few sample scam messages and emails (real details hidden) for students to analyse." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 9 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 9 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Nhớ lại Tin học 10, Bài 9 và Bài 11 (an toàn trên không gian mạng, ứng xử trên môi trường số).", en: "Review Informatics 10, Lessons 9 and 11 (online safety, behaviour in the digital environment)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 9 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và ba câu khẩu hiệu Slow down – Check – Stop, don't send. Lớp khá: Mức 3 – nhóm đóng vai nạn nhân và kẻ gian bằng tiếng Anh, người còn lại vận dụng ba nguyên tắc. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 9 in English. New classes: Level 1 – only the word list and the three slogans Slow down – Check – Stop, don't send. Stronger classes: Level 3 – groups role-play a scammer and a target in English while others apply the three rules. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 9; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "scam", am: "/skæm/", nghia: "trò lừa đảo", cau: "The prize message was a scam." },
        { tu: "scammer", am: "/ˈskæmə(r)/", nghia: "kẻ lừa đảo", cau: "Scammers often pretend to be the police." },
        { tu: "urgent", am: "/ˈɜːdʒənt/", nghia: "khẩn cấp, gấp", cau: "Scammers make everything sound urgent." },
        { tu: "verify", am: "/ˈverɪfaɪ/", nghia: "xác minh", cau: "Verify the phone number on the official website." },
        { tu: "fake website", am: "/feɪk ˈwebsaɪt/", nghia: "trang web giả mạo", cau: "A fake website often has many spelling mistakes." },
        { tu: "OTP (one-time password)", am: "/ˌəʊ tiː ˈpiː/", nghia: "mã OTP (mật khẩu dùng một lần)", cau: "Never share your OTP with anyone." },
        { tu: "digital citizen", am: "/ˈdɪdʒɪtl ˈsɪtɪzn/", nghia: "công dân số", cau: "A good digital citizen respects others online." },
        { tu: "code of conduct", am: "/kəʊd əv ˈkɒndʌkt/", nghia: "bộ quy tắc ứng xử", cau: "The code of conduct has four main rules." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Nhận ra dấu hiệu lừa đảo", en: "Spotting signs of a scam" }, mau: ["This message is suspicious because it asks me to pay now.", "The website has many spelling mistakes, so it may be fake."] },
          { chucNang: { vi: "Khuyên bạn cách xử lí", en: "Giving advice" }, mau: ["You should slow down and ask your parents first.", "Don't send any money until you verify it."] },
          { chucNang: { vi: "Nói về quy tắc ứng xử", en: "Talking about rules of behaviour" }, mau: ["We should share only official and positive information.", "We shouldn't use rude or hateful words online."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi phân tích tin nhắn lừa đảo mẫu, chạy chương trình tìm dấu hiệu đáng ngờ, đóng vai xử lí tình huống và lập bảng nên làm, không nên làm.", en: "Ss use English when they analyse sample scam messages, run the red-flag program, role-play situations and list do's and don'ts." }
      },
      c4: {
        content: { vi: "Ba nguyên tắc phòng tránh lừa đảo; bốn dạng lừa đảo thường gặp; bốn quy tắc ứng xử trên mạng xã hội; điều nên làm, không nên làm.", en: "Three rules against scams; four common types of scams; the four rules of the social media code of conduct; do's and don'ts." },
        communication: { vi: "Dùng mẫu câu ở mục b để chỉ ra dấu hiệu lừa đảo, khuyên bạn, nói về quy tắc ứng xử.", en: "Use the frames in b) to point out signs of a scam, give advice and talk about rules of behaviour." },
        cognition: { vi: "Phân tích tình huống, nhận ra dấu hiệu bất thường; vận dụng ba nguyên tắc; đánh giá một hành vi trên mạng là nên hay không nên.", en: "Analyse situations and spot unusual signs; apply the three rules; judge whether an online action is a do or a don't." },
        culture: { vi: "Trở thành công dân số có trách nhiệm; tôn trọng khác biệt vùng miền, tôn giáo, tuổi tác; bảo vệ người thân lớn tuổi khỏi lừa đảo.", en: "Become a responsible digital citizen; respect differences of region, religion and age; protect older relatives from scams." }
      },
      phieu: {
        tomTat: [
          "Scammers want money or to hurt their victims. They often make you feel that you must act urgently.",
          "Three rules: Slow down! Check now! Stop, don't send! Verify by finding the official contact yourself, not the one the caller gives.",
          "Common scams: fake tech support, good news (prizes that need a fee), bad news (fake officials asking for money) and fake shopping websites.",
          "The social media code of conduct has four rules: respect and obey the law; be healthy; keep information safe and secure; be responsible."
        ],
        viDu: {
          de: "A message says: You won a phone! Pay a 50,000 VND delivery fee now to get it.",
          buoc: [
            "Slow down – a prize you never entered and a fee to pay now are both warning signs.",
            "Check now – search the shop's official website or ask your family; there is no such programme.",
            "Stop, don't send – never pay a fee first to get a prize later."
          ]
        },
        cau: [
          { loai: "chon", de: "Which is NOT one of the three rules against scams?", chon: ["Slow down", "Check now", "Stop, don't send", "Pay quickly"], dung: 3, dap: "D. Pay quickly." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["scam", "trò lừa đảo"], ["verify", "xác minh"], ["urgent", "khẩn cấp"], ["digital citizen", "công dân số"]], dap: "1 – trò lừa đảo; 2 – xác minh; 3 – khẩn cấp; 4 – công dân số." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Real security warnings never ask you to pay immediately.", dung: true }, { en: "You should call the number the caller gives you to check.", dung: false }, { en: "Everything posted online can be deleted completely.", dung: false }, { en: "Cash on delivery is a safer way to pay online.", dung: true }], dap: "T – F – F – T." },
          { loai: "tinh", de: "A scammer asks for 20 phone cards of 200,000 VND and 20 cards of 500,000 VND. How much money is that?", dap: "20 × 200,000 + 20 × 500,000 = 14,000,000 VND." },
          { loai: "giaiThich", de: "Explain in English why scammers create a feeling of urgency.", dap: "So that the victim has no time to think clearly or check, and acts quickly." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 9, tr.43–48; Quyết định 874/QĐ-BTTTT (17/6/2021)."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được ba nguyên tắc và bốn dạng lừa đảo thường gặp.", en: "States the three rules and the four common types of scams." },
          { vi: "Vận dụng được ba nguyên tắc vào một tình huống cụ thể.", en: "Applies the three rules to a real situation." },
          { vi: "Nêu được bốn quy tắc ứng xử; phân biệt điều nên làm, không nên làm.", en: "States the four rules of behaviour; tells do's from don'ts." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng scam, verify, urgent trong câu.", en: "Uses scam, verify and urgent correctly in sentences." },
          { vi: "Đưa ra lời khuyên với should / shouldn't.", en: "Gives advice with should / shouldn't." }
        ],
        exit: [
          { vi: "Viết ba nguyên tắc phòng tránh lừa đảo bằng tiếng Anh.", en: "Write the three rules against scams in English." },
          { vi: "Viết một điều nên làm và một điều không nên làm khi dùng mạng xã hội.", en: "Write one do and one don't for using social media." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: vì sao cần kĩ năng an toàn trên mạng?", en: "Warm-up: why do we need online safety skills?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu ví dụ về rủi ro trên mạng.", en: "Know the objectives; meet the key words; give examples of online risks." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ví dụ về các kĩ năng cần có; kết quả ghép thẻ.", en: "Examples of the skills needed; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Give one example for each skill.", "Nêu một ví dụ cho mỗi kĩ năng."]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Talk in your group for two minutes.", "Thảo luận nhóm trong hai phút."]] },
          baoCao: { vi: "Nhóm nêu ví dụ.", en: "Groups share examples.", noi: [["Which skill does this example need?", "Ví dụ này cần kĩ năng nào?"]] },
          ketLuan: { vi: "GV dẫn vào bài: hôm nay học cách nhận biết lừa đảo và ứng xử văn minh.", en: "T leads in: today we learn to spot scams and behave well online.", noi: [["Let's learn to stay safe online.", "Cùng học cách an toàn trên mạng."]] }
        } },
      { ten: { vi: "Nhận biết và phòng tránh lừa đảo", en: "Spotting and avoiding scams" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu được ba nguyên tắc; nhận ra dấu hiệu lừa đảo hỗ trợ kĩ thuật và thông báo tin tốt.", en: "State the three rules; spot fake tech support and good-news scams." },
        noiDung: { vi: "Hoạt động 1; ba nguyên tắc; hai dạng lừa đảo đầu; chương trình Python tìm dấu hiệu đáng ngờ; Đúng/Sai.", en: "Activity 1; the three rules; the first two scam types; a Python red-flag finder; true/false." },
        sanPham: { vi: "Cách xử lí tình huống; kết quả chương trình.", en: "Ways to handle the situations; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu tình huống (slide 7), giảng ba nguyên tắc (slide 8) và hai dạng lừa đảo (slide 9), giao chạy chương trình (slide 10).", en: "T presents the situations (slide 7), explains the three rules (slide 8) and two scam types (slide 9), and sets the program task (slide 10).", noi: [["What would you do if you got this message?", "Nhận tin nhắn này em sẽ làm gì?"]] },
          thucHien: { vi: "HS thảo luận; chạy chương trình với tin nhắn mẫu và tin tự viết.", en: "Ss discuss; they run the program with sample and own messages.", noi: [["Paste a message and click Run.", "Dán tin nhắn rồi bấm Chạy."]] },
          baoCao: { vi: "Vài HS đọc dấu hiệu tìm được; cả lớp chơi Đúng/Sai (slide 11).", en: "Some Ss read the red flags they found; the class plays true/false (slide 11).", noi: [["Which red flags did you find?", "Em tìm được dấu hiệu nào?"]] },
          ketLuan: { vi: "GV chốt: Hãy chậm lại – Kiểm tra ngay – Dừng lại, không gửi.", en: "T concludes: Slow down – Check now – Stop, don't send.", noi: [["Remember the three rules.", "Nhớ ba nguyên tắc."]] }
        } },
      { ten: { vi: "Lừa đảo tin xấu, trang web giả và quy tắc ứng xử", en: "Bad-news scams, fake websites and the code of conduct" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nhận ra lừa đảo tin xấu, web giả; vận dụng ba nguyên tắc; nêu bốn quy tắc ứng xử, điều nên và không nên làm.", en: "Spot bad-news scams and fake websites; apply the three rules; state the four rules of behaviour and the do's and don'ts." },
        noiDung: { vi: "Hai dạng lừa đảo còn lại; tình huống tài khoản bạn hỏi vay tiền; Hình 9.1, 9.2, 9.3; lừa đảo dùng AI.", en: "The other two scam types; the friend's account asking for money; Figures 9.1–9.3; AI-powered scams." },
        sanPham: { vi: "Bảng ba nguyên tắc cho tình huống; danh sách nên làm, không nên làm bổ sung.", en: "A three-rule table for the situation; an extended list of do's and don'ts." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng hai dạng lừa đảo (slide 12), giao tình huống (slide 13), giảng quy tắc (slide 14), giao sắp xếp nên và không nên (slide 15), bàn về AI (slide 16).", en: "T explains two scam types (slide 12), sets the situation (slide 13), explains the rules (slide 14), sets the do's and don'ts task (slide 15) and discusses AI (slide 16).", noi: [["Your friend's account asks you for money. What do you do?", "Tài khoản bạn em hỏi vay tiền, em làm gì?"]] },
          thucHien: { vi: "Nhóm đóng vai, điền bảng ba nguyên tắc; sắp xếp thẻ nên, không nên làm.", en: "Groups role-play and fill in the three-rule table; they sort do and don't cards.", noi: [["Use should and shouldn't.", "Dùng should và shouldn't."]] },
          baoCao: { vi: "Nhóm trình bày; nhóm khác bổ sung.", en: "Groups present; others add ideas.", noi: [["Do you agree with this group?", "Em có đồng ý với nhóm bạn không?"]] },
          ketLuan: { vi: "GV chốt bốn quy tắc: tôn trọng, tuân thủ pháp luật; lành mạnh; an toàn, bảo mật thông tin; trách nhiệm.", en: "T concludes with the four rules: respect and obey the law; be healthy; keep information safe; be responsible.", noi: [["Think before you post.", "Nghĩ trước khi đăng."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ VERIFY.", en: "A 6-box game; the VERIFY crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá VERIFY.", en: "Mystery box answers; the keyword VERIFY." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; vận dụng SGK (tìm hiểu tình huống lừa đảo thực tế); chuẩn bị Bài 10.", en: "Key points; textbook application (research real scam cases); preparing for Lesson 10." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 10 (slide 20).", en: "T comments and asks Ss to prepare Lesson 10 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số", en: "Topic 3. Ethics, law and culture in the digital environment" },
      tieu: { vi: "Bài 9. Giao tiếp an toàn trên Internet", en: "Lesson 9. Communicating safely on the Internet" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn how to stay safe and polite online.", "Chào cả lớp. Hôm nay ta học cách an toàn và lịch sự trên mạng."],
        ["Lesson 9: Communicating safely on the Internet.", "Bài 9: Giao tiếp an toàn trên Internet."]
      ],
      lenh: [["Open your textbooks to page 43, please.", "Các em mở sách trang 43."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Nêu được một số dạng lừa đảo phổ biến trên không gian số và biện pháp phòng tránh.", en: "Name some common online scams and how to avoid them." },
          { vi: "Giao tiếp văn minh, phù hợp với quy tắc và văn hoá ứng xử trong môi trường số.", en: "Communicate politely, following the rules and culture of the digital environment." },
          { vi: "Chỉ ra dấu hiệu lừa đảo và khuyên bạn bằng tiếng Anh.", en: "Point out signs of a scam and give advice in English." }
        ] }
      ],
      giang: [["By the end of the lesson, you can protect yourself and your family from scams.", "Cuối bài, các em tự bảo vệ mình và gia đình khỏi lừa đảo."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Nhận biết, phòng tránh lừa đảo; bảo vệ thông tin cá nhân; ứng xử văn minh, có trách nhiệm trên mạng.", en: "Spot and avoid scams; protect personal information; behave politely and responsibly online." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết kẻ gian có thể dùng AI giả giọng, giả hình người quen; luôn xác minh qua kênh em đã biết.", en: "Know that scammers can use AI to fake the voice or face of someone you know; always verify through a channel you already know." }]
          ] } }
      ],
      giang: [["Being safe online is a skill for life, not only for this lesson.", "An toàn trên mạng là kĩ năng suốt đời, không chỉ cho bài học này."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["scam", "/skæm/", "trò lừa đảo"],
            ["scammer", "/ˈskæmə(r)/", "kẻ lừa đảo"],
            ["urgent", "/ˈɜːdʒənt/", "khẩn cấp, gấp"],
            ["verify", "/ˈverɪfaɪ/", "xác minh"],
            ["fake website", "/feɪk ˈwebsaɪt/", "trang web giả mạo"],
            ["OTP (one-time password)", "/ˌəʊ tiː ˈpiː/", "mã OTP (mật khẩu dùng một lần)"],
            ["digital citizen", "/ˈdɪdʒɪtl ˈsɪtɪzn/", "công dân số"],
            ["code of conduct", "/kəʊd əv ˈkɒndʌkt/", "bộ quy tắc ứng xử"]
          ] } }
      ],
      tu: [["verify", "/ˈverɪfaɪ/", "xác minh"], ["urgent", "/ˈɜːdʒənt/", "khẩn cấp"]],
      giang: [["Verify has the stress on the first syllable: VER-i-fy.", "Verify nhấn âm đầu: VER-i-fy."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Vì sao cần những kĩ năng này?", en: "Why do we need these skills?" },
      khoi: [
        { p: { vi: "Dùng Internet không đúng cách có thể gặp nhiều rủi ro: mất thông tin cá nhân, bị lừa đảo, quấy rối, gặp tin sai lệch, bị lôi kéo vào thử thách nguy hại… Nêu ví dụ cho thấy cần có các kĩ năng sau:", en: "Using the Internet in the wrong way brings many risks: losing personal information, scams, harassment, false information, dangerous challenges… Give examples that show we need these skills:" } },
        { ds: [
          { vi: "Kĩ năng **giao tiếp**.", en: "**Communication** skills." },
          { vi: "Kĩ năng **đối phó với dư luận** và vượt qua khủng hoảng.", en: "Skills to **deal with public opinion** and overcome a crisis." },
          { vi: "Kĩ năng **nhận biết và phòng tránh lừa đảo**.", en: "Skills to **spot and avoid scams**." }
        ] }
      ],
      giang: [["For example, a message from your best friend's account asks to borrow money urgently.", "Ví dụ: tài khoản mang tên bạn thân nhắn hỏi vay tiền gấp."]],
      hoiGV: [["A rumour about you spreads in the class group. What should you do?", "Lời đồn về em lan trong nhóm lớp, em nên làm gì?", "Bình tĩnh, giữ bằng chứng, chia sẻ với người thân, thầy cô."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["scam", "trò lừa đảo"],
          ["urgent", "khẩn cấp"],
          ["verify", "xác minh"],
          ["fake website", "trang web giả mạo"],
          ["digital citizen", "công dân số"],
          ["code of conduct", "bộ quy tắc ứng xử"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Hoạt động 1", en: "Period 1 · 1. Activity 1" },
      tieu: { vi: "Em sẽ xử lí thế nào?", en: "How would you handle these situations?" },
      khoi: [
        { so: [
          { vi: "Tin nhắn (thư, điện thoại, Facebook, Zalo, TikTok…) yêu cầu **chuyển tiền ngay** vào tài khoản số 123 456 789 nếu không muốn gặp rắc rối với bản thân hay cơ quan luật pháp.", en: "A message (email, phone, Facebook, Zalo, TikTok…) tells you to **transfer money now** to account 123 456 789 or face trouble with the law." },
          { vi: "Thư từ **địa chỉ lạ** yêu cầu mở tài liệu hoặc đường link đính kèm và làm theo hướng dẫn.", en: "An email from an **unknown address** asks you to open an attachment or a link and follow the instructions." }
        ] },
        { ghiNho: [
          { vi: "Không chuyển tiền ngay; tự tra cứu số điện thoại của cơ quan được nêu tên để hỏi; kể với bố mẹ, thầy cô.", en: "Don't transfer money; look up the named organisation's phone number yourself and ask; tell your parents and teachers." },
          { vi: "Không mở tệp, không bấm link lạ: chúng có thể chứa phần mềm độc hại (Tin học 10, Bài 9).", en: "Don't open unknown files or links: they may contain malware (Informatics 10, Lesson 9)." }
        ] }
      ],
      giang: [["Have you or someone you know ever received a message like this?", "Em hoặc người quen đã nhận tin nhắn như thế chưa?"]],
      hoiGV: [["Why does the message say you will be in trouble with the law?", "Vì sao tin nhắn doạ em gặp rắc rối với pháp luật?", "Để em sợ, vội vàng làm theo, không kịp suy nghĩ."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a. Ba nguyên tắc", en: "Period 1 · 1a. Three rules" },
      tieu: { vi: "Ba nguyên tắc phòng tránh lừa đảo", en: "Three rules to avoid scams" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai09/tin11-h09-0.svg", alt: "Ba nguyên tắc và lời dụ dỗ minh hoạ", chu: { vi: "Ba nguyên tắc và những lời dụ dỗ minh hoạ (SGK tr.44)", en: "The three rules and sample scam messages (textbook p.44)" } }],
          [{ p: { vi: "Kẻ lừa đảo nhắm tới **lợi ích tài chính** hoặc **gây hại tinh thần, thể xác**. Bình tĩnh nhìn lại, câu chuyện của chúng thường rất khó tin.", en: "Scammers want **money** or to **hurt you mentally or physically**. If you look calmly, their stories are hard to believe." } },
           { so: [
             { vi: "**Hãy chậm lại!** Kẻ gian tạo **cảm giác cấp bách** để em không kịp suy xét.", en: "**Slow down!** Scammers create a **sense of urgency** so you cannot think clearly." },
             { vi: "**Kiểm tra ngay!** Tự **tra cứu** số điện thoại, địa chỉ cơ quan mà người gửi mang danh để **xác minh trực tiếp**.", en: "**Check now!** **Look up** the phone number or address of the organisation yourself and **verify directly**." },
             { vi: "**Dừng lại, không gửi!** Mọi yêu cầu thanh toán, gửi tiền ngay đều phải đặt dấu hỏi.", en: "**Stop, don't send!** Question every request to pay or send money immediately." }
           ] }]
        ] }
      ],
      giang: [
        ["Slow down. Check now. Stop, don't send. Say it with me.", "Hãy chậm lại. Kiểm tra ngay. Dừng lại, không gửi. Nói cùng thầy."]
      ],
      hoiGV: [["Look at the third message. Which words create urgency?", "Ở tin nhắn thứ ba, từ nào tạo cảm giác cấp bách?", "“Đang cần rất gấp”."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Tình huống cụ thể", en: "Period 1 · 1b. Real situations" },
      tieu: { vi: "Lừa đảo hỗ trợ kĩ thuật và thông báo tin tốt", en: "Fake tech support and good-news scams" },
      khoi: [
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Hỗ trợ kĩ thuật", en: "Fake tech support" }, { vi: "Thông báo tin tốt", en: "Good news" }],
          hang: [
            [{ vi: "Thủ đoạn", en: "Trick" }, { vi: "Báo thiết bị gặp sự cố (không có thật), đòi trả tiền ngay để sửa.", en: "Says your device has a problem (it does not) and asks you to pay now to fix it." }, { vi: "Báo trúng thưởng, phiếu mua hàng giá trị cao nhưng phải nộp phí để nhận.", en: "Says you won a prize or a big voucher but must pay a fee to get it." }],
            [{ vi: "Hãy chậm lại", en: "Slow down" }, { vi: "Cảnh báo bảo mật thật **không bao giờ** đòi gọi điện hay trả tiền ngay; hãy cập nhật phần mềm bảo mật, quét virus.", en: "Real security warnings **never** ask you to call or pay now; update your security software and scan for viruses." }, { vi: "Hỏi ý kiến người hiểu biết: gia đình, bạn bè.", en: "Ask someone who knows: family or friends." }],
            [{ vi: "Kiểm tra ngay", en: "Check now" }, { vi: "Tìm tên công ty, số điện thoại kèm từ “lừa đảo”, “khiếu nại”; nhờ đơn vị uy tín.", en: "Search the company name or number with “scam” or “complaint”; use a trusted service." }, { vi: "Tìm thông tin về giải thưởng trên Internet; không có thông tin thì khả năng là lừa đảo.", en: "Search for the prize online; if there is nothing, it is probably a scam." }],
            [{ vi: "Dừng lại, không gửi", en: "Stop, don't send" }, { vi: "Đơn vị hợp pháp không đòi trả trước bằng thẻ điện thoại, chuyển khoản, tiền mã hoá.", en: "Real companies don't ask you to pay first with phone cards, bank transfers or crypto." }, { vi: "**Không bao giờ trả phí trước để nhận thưởng sau.**", en: "**Never pay a fee first to get a prize later.**" }]
          ] } }
      ],
      giang: [["A pop-up says your computer has a virus and gives a phone number. Do not call it.", "Cửa sổ báo máy nhiễm virus kèm số điện thoại: đừng gọi."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: tìm dấu hiệu đáng ngờ bằng Python", en: "Hands-on: finding red flags with Python" },
      khoi: [
        { so: [
          { vi: "Chương trình tìm các từ thường gặp trong tin lừa đảo (tiếng Anh) và nêu lí do đáng ngờ.", en: "The program looks for words often found in scam messages (in English) and gives the reason." },
          { vi: "Thử dán tin nhắn khác. Chương trình chỉ hỗ trợ: em vẫn phải tự áp dụng ba nguyên tắc.", en: "Try other messages. The program only helps: you still apply the three rules yourself." }
        ] },
        { py: "import re\nflags = {\n    \"urgent\": \"Creates urgency\", \"now\": \"Creates urgency\",\n    \"prize\": \"Too good to be true\", \"won\": \"Too good to be true\",\n    \"fee\": \"Asks you to pay first\", \"transfer\": \"Asks for money\",\n    \"otp\": \"Asks for a secret code\", \"password\": \"Asks for a secret code\",\n    \"police\": \"Uses a scary authority\", \"link\": \"Asks you to click a link\"\n}\nmessage = input(\"Paste a message: \").lower()\nwords = re.findall(r\"[a-z]+\", message)\nfound = sorted({flags[w] for w in words if w in flags})\nfor reason in found:\n    print(\"Red flag:\", reason)\nif len(found) >= 2:\n    print(\"Looks like a SCAM. Slow down, check now, stop - don't send!\")\nelif found:\n    print(\"Be careful. Check before you act.\")\nelse:\n    print(\"No red flags found. Still think before you act.\")", vao: "URGENT! You won a prize. Pay a small fee now and send us your OTP." }
      ],
      giang: [["This message has four red flags. That is enough to stop.", "Tin này có bốn dấu hiệu đáng ngờ: đủ để dừng lại."]],
      lenh: [["Click Run.", "Bấm Chạy."], ["Write your own message and test it.", "Tự viết tin nhắn và thử."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Cảnh báo bảo mật thật không bao giờ đòi trả tiền ngay.", en: "Real security warnings never ask you to pay immediately.", dung: true },
          { vi: "Phí nhận thưởng rất nhỏ so với giải thưởng thì nên trả.", en: "If the fee is tiny compared with the prize, you should pay it.", dung: false, giai: { vi: "Không bao giờ trả phí trước để nhận thưởng sau.", en: "Never pay a fee first to get a prize later." } },
          { vi: "Kẻ lừa đảo thường tạo cảm giác cấp bách.", en: "Scammers often create a sense of urgency.", dung: true },
          { vi: "Đơn vị hỗ trợ kĩ thuật thật hay đòi trả trước bằng thẻ cào điện thoại.", en: "Real tech support often asks you to pay first with phone cards.", dung: false, giai: { vi: "Đơn vị hợp pháp không đòi trả trước như vậy.", en: "Real companies don't ask for payment like this." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 1b. Tình huống cụ thể (tiếp)", en: "Period 2 · 1b. Real situations (continued)" },
      tieu: { vi: "Lừa đảo thông báo tin xấu và trang web giả mạo", en: "Bad-news scams and fake shopping websites" },
      khoi: [
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Thông báo tin xấu", en: "Bad news" }, { vi: "Web giả trang thương mại điện tử", en: "Fake shopping website" }],
          hang: [
            [{ vi: "Thủ đoạn", en: "Trick" }, { vi: "Tự xưng nhân viên cơ quan chức năng, cơ quan nhà nước, đòi nộp tiền ngay.", en: "Pretends to be an official or government worker and asks you to pay now." }, { vi: "Gửi link web giả, hàng “giá rẻ bất ngờ”, “miễn phí” để chiếm tiền trong thẻ, tài khoản.", en: "Sends a link to a fake site with “shockingly cheap” or “free” goods to steal money from cards and accounts." }],
            [{ vi: "Hãy chậm lại", en: "Slow down" }, { vi: "Đặt câu hỏi làm rõ; người gọi cáu kỉnh khi em chưa trả ngay → có thể là lừa đảo.", en: "Ask questions; if the caller gets angry when you don't pay at once, it may be a scam." }, { vi: "Không cung cấp thông tin thẻ, mật khẩu, **mã OTP** cho người lạ.", en: "Never give card details, passwords or **OTP codes** to strangers." }],
            [{ vi: "Kiểm tra ngay", en: "Check now" }, { vi: "**Không dùng thông tin liên hệ người gọi đưa**; tự tra số, trang web chính thức hoặc gọi đường dây nóng.", en: "**Don't use contact details the caller gives**; find the official number or website yourself, or call a hotline." }, { vi: "Kiểm tra liên kết, nội dung, đánh giá; web giả thường sơ sài, **nhiều lỗi chính tả**.", en: "Check the links, content and reviews; fake sites are often poor, with **many spelling mistakes**." }],
            [{ vi: "Dừng lại, không gửi", en: "Stop, don't send" }, { vi: "Không đồng ý giao dịch bất thường khi chưa có văn bản cụ thể để xác minh.", en: "Don't agree to unusual payments without official documents to check." }, { vi: "Chưa xác minh thì chưa trả; chọn **nhận hàng – trả tiền** nếu có thể.", en: "Don't pay before checking; choose **cash on delivery** if you can." }]
          ] } }
      ],
      giang: [["The police never ask you to transfer money over the phone.", "Công an không bao giờ yêu cầu chuyển tiền qua điện thoại."]],
      hoiGV: [["Why shouldn't you call the number the caller gives you?", "Vì sao không gọi lại số người gọi đưa?", "Số đó có thể là của chính kẻ gian."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · 3. Luyện tập · Thực hành", en: "Period 2 · 3. Practice · Hands-on" },
      tieu: { vi: "Tình huống: tài khoản bạn em hỏi vay tiền gấp", en: "Situation: your friend's account asks to borrow money" },
      khoi: [
        { p: { vi: "Em nhận tin nhắn Facebook từ tài khoản mang tên bạn: bạn cần tiền gấp, nhờ chuyển ngay vào số điện thoại lạ hoặc tài khoản ngân hàng mang tên bạn. Nhóm đóng vai và vận dụng ba nguyên tắc.", en: "You get a Facebook message from your friend's account: they need money urgently and ask you to send it now to a strange phone number or a bank account in their name. Role-play in groups and apply the three rules." } },
        { bang: {
          dau: [{ vi: "Nguyên tắc", en: "Rule" }, { vi: "Em làm gì?", en: "What do you do?" }],
          hang: [
            [{ vi: "Hãy chậm lại", en: "Slow down" }, { vi: "Chữ “gấp” là dấu hiệu; tự hỏi vì sao bạn chỉ nhắn mà không gọi.", en: "“Urgent” is a warning sign; ask why your friend only texts and doesn't call." }],
            [{ vi: "Kiểm tra ngay", en: "Check now" }, { vi: "Gọi hoặc gặp bạn qua **số em đã biết từ trước**, hỏi người thân của bạn; tài khoản có thể bị chiếm hoặc giả mạo.", en: "Call or meet your friend using **a number you already know**, or ask their family; the account may be hacked or fake." }],
            [{ vi: "Dừng lại, không gửi", en: "Stop, don't send" }, { vi: "Chưa xác minh thì không chuyển tiền, không gửi mã thẻ cào; nếu bị mạo danh, báo cho bạn.", en: "Don't send money or phone card codes until you verify; if it is fake, tell your friend." }]
          ] } }
      ],
      giang: [["One student is the scammer, one is the target. The others watch and give advice.", "Một bạn đóng kẻ gian, một bạn là nạn nhân; các bạn khác quan sát và góp ý."]],
      lenh: [["Use: You should… Don't…", "Dùng mẫu: You should… Don't…"]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Hoạt động 2", en: "Period 2 · 2. Activity 2" },
      tieu: { vi: "Bốn quy tắc ứng xử trên mạng xã hội", en: "Four rules of behaviour on social media" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai09/tin11-h09-1.svg", alt: "Bốn quy tắc ứng xử trong môi trường số", chu: { vi: "Hình 9.1. Quy tắc ứng xử trong môi trường số", en: "Figure 9.1. Rules of behaviour in the digital environment" } }],
          [{ p: { vi: "Theo **Quyết định 874/QĐ-BTTTT** (17/6/2021) về Bộ Quy tắc ứng xử trên mạng xã hội:", en: "From **Decision 874/QD-BTTTT** (17 June 2021), the social media code of conduct:" } },
           { so: [
             { vi: "**Tôn trọng, tuân thủ pháp luật**: tuân thủ luật Việt Nam, tôn trọng quyền và lợi ích hợp pháp của người khác.", en: "**Respect and obey the law**: follow Vietnamese law and respect others' legal rights." },
             { vi: "**Lành mạnh**: phù hợp giá trị đạo đức, văn hoá tốt đẹp của dân tộc.", en: "**Be healthy**: match the good moral and cultural values of the nation." },
             { vi: "**An toàn, bảo mật thông tin**: bảo vệ thông tin cá nhân và tổ chức.", en: "**Keep information safe and secure**: protect personal and organisational information." },
             { vi: "**Trách nhiệm**: chịu trách nhiệm về hành vi của mình; phối hợp với cơ quan chức năng khi được yêu cầu.", en: "**Be responsible**: take responsibility for your actions; work with the authorities when asked." }
           ] }]
        ] }
      ],
      giang: [["When you go online, you become a digital citizen, with rights and duties.", "Khi lên mạng, em trở thành công dân số, có quyền và có trách nhiệm."]],
      hoiGV: [["Is it OK to do everything the law does not forbid?", "Được làm mọi điều pháp luật không cấm có đúng không?", "Không, còn phải phù hợp đạo đức, văn hoá (quy tắc lành mạnh)."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · 2. Nên và không nên · Thực hành", en: "Period 2 · 2. Do's and don'ts · Hands-on" },
      tieu: { vi: "Nên làm và không nên làm khi tham gia mạng xã hội", en: "Do's and don'ts on social media" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai09/tin11-h09-2.svg", alt: "Năm điều nên làm", chu: { vi: "Hình 9.2. Một số điều nên làm", en: "Figure 9.2. Some things to do" } }],
          [{ hinh: "tin11-bai09/tin11-h09-3.svg", alt: "Năm điều không nên làm", chu: { vi: "Hình 9.3. Một số điều không nên làm", en: "Figure 9.3. Some things not to do" } }]
        ] },
        { p: { vi: "Mỗi lời nói, hình ảnh đưa lên mạng **chỉ trong chốc lát lan khắp thế giới**, không thể thu hồi hết. Nhóm bổ sung thêm hai điều nên làm và hai điều không nên làm.", en: "Every word and picture you post **spreads around the world in moments** and cannot be fully taken back. Each group adds two more do's and two more don'ts." } },
        { hoi: { cau: { vi: "Việc nào nên làm?", en: "Which one is a do?" }, chon: [{ vi: "Chia sẻ tin từ mọi nguồn", en: "Share news from any source" }, { vi: "Xin phép trước khi đăng ảnh của bạn", en: "Ask before posting a friend's photo" }, { vi: "Chê cách nói của vùng miền khác", en: "Mock how people from another region speak" }], dung: 1, giai: { vi: "Tôn trọng quyền riêng tư của bạn; chỉ chia sẻ tin chính thống; tôn trọng khác biệt.", en: "Respect friends' privacy; share only official news; respect differences." } } }
      ],
      giang: [["Use should and shouldn't: We should share official news. We shouldn't spread fake news.", "Dùng should và shouldn't: nên chia sẻ tin chính thống, không nên tung tin giả."]],
      lenh: [["Add two do's and two don'ts in your group.", "Nhóm bổ sung hai điều nên và hai điều không nên."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Lừa đảo dùng AI: giả giọng, giả video", en: "AI scams: fake voices and fake videos" },
      khoi: [
        { ds: [
          { vi: "Kẻ gian dùng AI tạo **giọng nói, video giả** (deepfake) của người thân, bạn bè để hỏi vay tiền.", en: "Scammers use AI to make **fake voices and videos** (deepfakes) of family or friends to ask for money." },
          { vi: "Dấu hiệu: cuộc gọi video ngắn, hình mờ, giật, lấy cớ mạng yếu, rồi giục chuyển tiền.", en: "Signs: a short, blurry or jerky video call, an excuse about a bad connection, then pressure to send money." },
          { vi: "Ba nguyên tắc vẫn đúng: **chậm lại**, **gọi lại qua số em đã biết**, **chưa xác minh thì không gửi**. Gia đình có thể thống nhất một “mật khẩu gia đình”.", en: "The three rules still work: **slow down**, **call back on a number you know**, **don't send until you verify**. Families can agree on a secret family password." }
        ] },
        { hoi: { cau: { vi: "Mẹ gọi video vài giây, hình mờ, nhờ chuyển tiền ngay cho số lạ. Em làm gì trước?", en: "“Mum” makes a few-second blurry video call asking you to send money to a strange account now. What do you do first?" }, chon: [{ vi: "Chuyển ngay vì đã thấy mặt mẹ", en: "Send it at once because you saw her face" }, { vi: "Gọi lại cho mẹ qua số điện thoại em vẫn lưu", en: "Call Mum back on the number you already have" }, { vi: "Gửi mã OTP để mẹ tự chuyển", en: "Send your OTP so she can do it" }], dung: 1, giai: { vi: "Hình và giọng có thể là AI giả; xác minh qua kênh đã biết.", en: "The face and voice may be AI fakes; verify through a known channel." } } }
      ],
      giang: [["Seeing is no longer believing. Always verify through a channel you already know.", "Thấy chưa chắc đã là thật; luôn xác minh qua kênh em đã biết."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể tên ba nguyên tắc phòng tránh lừa đảo.", en: "Name the three rules against scams." }, dap: { vi: "Hãy chậm lại; Kiểm tra ngay; Dừng lại, không gửi.", en: "Slow down; Check now; Stop, don't send." } },
          { cau: { vi: "Vì sao kẻ lừa đảo tạo cảm giác cấp bách?", en: "Why do scammers create urgency?" }, dap: { vi: "Để nạn nhân không kịp suy xét, kiểm tra.", en: "So the victim has no time to think or check." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Cách thanh toán nào an toàn hơn khi mua hàng qua mạng?", en: "Which payment is safer when shopping online?" }, chon: [{ vi: "Chuyển khoản trước", en: "Bank transfer first" }, { vi: "Nhận hàng – trả tiền", en: "Cash on delivery" }, { vi: "Gửi mã thẻ cào", en: "Send phone card codes" }], dung: 1, dap: { vi: "Nhận hàng – trả tiền.", en: "Cash on delivery." } },
          { cau: { vi: "Nêu bốn quy tắc ứng xử trên mạng xã hội.", en: "Name the four rules of the social media code of conduct." }, dap: { vi: "Tôn trọng, tuân thủ pháp luật; lành mạnh; an toàn, bảo mật thông tin; trách nhiệm.", en: "Respect and obey the law; be healthy; keep information safe and secure; be responsible." } },
          { cau: { vi: "Dấu hiệu nhận biết trang web giả mạo?", en: "What are signs of a fake website?" }, dap: { vi: "Giá rẻ bất thường, nội dung sơ sài, nhiều lỗi chính tả, liên kết hỏng, đánh giá giả.", en: "Unusually low prices, poor content, many spelling mistakes, broken links, fake reviews." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "VERIFY", hang: [
          { dap: "VIRUS", vt: 0, goiY: { vi: "Thấy cảnh báo lạ, hãy cập nhật phần mềm bảo mật và quét … (tiếng Anh).", en: "After a strange warning, update your security software and scan for this." } },
          { dap: "URGENT", vt: 3, goiY: { vi: "Khẩn cấp, gấp (tiếng Anh): kẻ gian luôn làm mọi thứ có vẻ như thế.", en: "Scammers make everything sound like this." } },
          { dap: "RESPECT", vt: 0, goiY: { vi: "Tôn trọng (tiếng Anh): quy tắc thứ nhất.", en: "The first rule: … and obey the law." } },
          { dap: "PRIZE", vt: 2, goiY: { vi: "Giải thưởng (tiếng Anh) trong lừa đảo tin tốt.", en: "Good-news scams promise you this." } },
          { dap: "FAKE", vt: 0, goiY: { vi: "Giả mạo (tiếng Anh): … website.", en: "A … website copies a famous shop." } },
          { dap: "PAY", vt: 2, goiY: { vi: "Không bao giờ … phí trước để nhận thưởng sau.", en: "Never … a fee first to get a prize later." } }
        ], loiKet: { vi: "VERIFY – Kiểm tra ngay trước khi làm theo bất kì yêu cầu nào.", en: "VERIFY – check before you follow any request." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Ba nguyên tắc: Hãy chậm lại; Kiểm tra ngay; Dừng lại, không gửi.", en: "Three rules: Slow down; Check now; Stop, don't send." },
          { vi: "Bốn dạng lừa đảo thường gặp: hỗ trợ kĩ thuật, tin tốt, tin xấu, web giả mạo.", en: "Four common scams: fake tech support, good news, bad news, fake websites." },
          { vi: "Bốn quy tắc ứng xử: tôn trọng, tuân thủ pháp luật; lành mạnh; an toàn, bảo mật thông tin; trách nhiệm.", en: "Four rules of behaviour: respect and obey the law; be healthy; keep information safe; be responsible." }
        ] },
        { so: [
          { vi: "Vận dụng: tìm hiểu một tình huống lừa đảo thực tế trên trang cơ quan nhà nước, báo chính thống; ghi bảng: thủ đoạn – chậm lại – kiểm tra – không gửi.", en: "Application: research a real scam case on government or official news sites; fill in a table: trick – slow down – check – don't send." },
          { vi: "Chia sẻ ba nguyên tắc với ông bà, bố mẹ.", en: "Share the three rules with your grandparents and parents." },
          { vi: "Hoàn thành Worksheet 9; chuẩn bị Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí.", en: "Finish Worksheet 9; prepare for Lesson 10. Storing data and using information for management." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí.", en: "See you in Lesson 10. Storing data and using information for management." } }],
      giang: [["Thank you, everyone. Stay safe online.", "Cảm ơn cả lớp. Hãy an toàn trên mạng."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Have you or your family received a strange message asking for money?", "Em hoặc gia đình đã từng nhận tin nhắn lạ đòi tiền chưa?", "Bất kì; khuyến khích kể ngắn, không nêu tên thật."]], "m": "Nhắc HS không kể thông tin cá nhân, số tài khoản khi chia sẻ."}, "7": {"l": [["Decide what you would do in each situation.", "Quyết định em sẽ làm gì trong từng tình huống."]], "t": [["scam", "/skæm/", "lừa đảo"], ["urgent", "/ˈɜːdʒənt/", "khẩn cấp"]]}, "8": {"g": [["Slow down, check now, and stop – don't send money or codes.", "Chậm lại, kiểm tra ngay, và dừng lại – không gửi tiền hay mã."]], "q": [["Why do scammers make you hurry?", "Vì sao kẻ lừa đảo bắt em vội vàng?", "So you do not have time to think or check (để em không kịp suy nghĩ, kiểm tra)."]], "t": [["verify", "/ˈverɪfaɪ/", "xác minh"]], "m": "Cho cả lớp đọc to ba nguyên tắc bằng tiếng Anh như khẩu hiệu."}, "9": {"t": [["tech support", "/tek səˈpɔːt/", "hỗ trợ kĩ thuật"], ["prize", "/praɪz/", "giải thưởng"]], "q": [["You won a prize but must pay a fee first. What is it?", "Em trúng thưởng nhưng phải nộp phí trước. Đó là gì?", "A good-news scam (lừa đảo tin vui)."]]}, "10": {"t": [["red flag", "/red flæɡ/", "dấu hiệu cảnh báo"]], "m": "Cho HS gõ một tin nhắn lừa đảo tự nghĩ ra để xem chương trình bắt được bao nhiêu dấu hiệu."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["A fake shop often has very low prices and asks you to pay first.", "Shop giả thường có giá rất rẻ và đòi chuyển tiền trước."]], "t": [["fake", "/feɪk/", "giả"]]}, "13": {"q": [["What should you do before lending money to your friend's account?", "Em nên làm gì trước khi cho tài khoản của bạn mượn tiền?", "Call your friend directly to check (gọi trực tiếp cho bạn để xác minh)."]], "m": "Đóng vai: một HS là kẻ lừa đảo nhắn tin, một HS từ chối và xác minh bằng tiếng Anh."}, "14": {"t": [["respect", "/rɪˈspekt/", "tôn trọng"]], "l": [["Read the four rules aloud with your partner.", "Đọc to bốn quy tắc cùng bạn bên cạnh."]]}, "15": {"q": [["Name one thing you should never post.", "Kể một điều không bao giờ nên đăng.", "Personal information like your address or ID card (thông tin cá nhân)."]]}, "16": {"g": [["Scammers can copy a voice with AI. Always call back on a number you know.", "Kẻ gian có thể giả giọng bằng AI. Luôn gọi lại số quen để kiểm tra."]], "t": [["deepfake", "/ˈdiːpfeɪk/", "video, giọng nói giả bằng AI"]], "m": "Khuyên HS thống nhất một câu hỏi bí mật với gia đình để xác minh khi nghi ngờ."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What are the three rules against scams?", "Ba nguyên tắc chống lừa đảo là gì?", "Slow down; check now; stop, don't send money or codes."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
