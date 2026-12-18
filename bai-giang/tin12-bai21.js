/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 21. Hội thảo hướng nghiệp · Chủ đề 5. Hướng nghiệp với tin học · 2 tiết (bài hoạt động theo nhóm)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai21.html (theo SGK Tin học 12 KNTT; hình do trang vẽ để tóm tắt).
   Chưa đối chiếu với tệp PowerPoint Bài 21 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   tiết 1 là chuẩn bị, tiết 2 là buổi hội thảo – thầy có thể tách xa hai tiết để HS có thời gian tìm thông tin;
   slide AI là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải; bảng ví dụ các lĩnh vực theo trang tóm tắt.
   Hai chương trình Python tự viết, chỉ để minh hoạ: đánh giá độ tin cậy của nguồn thông tin hướng nghiệp (theo tên miền và năm);
   tính điểm trung bình các nhóm theo phiếu đánh giá năm tiêu chí.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai21/. */
window.BAI_GIANG = {
  ma: "tin12-bai21",
  tieuDe: { vi: "Bài 21. Hội thảo hướng nghiệp", en: "Lesson 21. Career workshop" },
  tomTat: "../tin-hoc/tin12-bai21.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 tìm hiểu và chuẩn bị; tiết 2 tổ chức và đánh giá hội thảo (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng có máy tính nối Internet, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này.", en: "A room with Internet computers, a TV (or projector) and speakers; this bilingual slideshow." },
        { vi: "Phiếu từ vựng, Worksheet 21 (Phụ lục 2, 3) và phiếu đánh giá nhóm năm tiêu chí.", en: "The vocabulary handout, Worksheet 21 (Appendices 2 and 3) and the five-criterion group score sheet." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; điện thoại hoặc máy tính để tìm thông tin (nếu trường cho phép).", en: "Informatics 12 textbook (Applied Informatics), notebook; a phone or computer to search (if the school allows)." },
        { vi: "Ôn Bài 19, 20; hỏi người thân về một nghề có dùng CNTT.", en: "Revise Lessons 19 and 20; ask a relative about a job that uses IT." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: HS dùng tiếng Anh cho tên vai trò (presenter, moderator), tên công việc CNTT và mẫu câu trình bày; mỗi nhóm mở đầu hoặc kết thúc bài bằng 2–3 câu tiếng Anh; bảng từ (slide 4), Worksheet 21. Lớp mới làm quen: Mức 2 – trình bày tiếng Việt, tên công việc bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – cả hội thảo bằng tiếng Anh.", en: "Level 3: Ss use English for role names (presenter, moderator), IT job names and presentation phrases; each group opens or closes with 2–3 English sentences; word list (slide 4), Worksheet 21. New classes: Level 2 – present in Vietnamese with English job names. Advanced classes: Level 4 – the whole workshop in English." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 21; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "workshop", am: "/ˈwɜːkʃɒp/", nghia: "hội thảo", cau: "Our class holds a career workshop." },
        { tu: "career guidance", am: "/kəˈrɪə ˈɡaɪdns/", nghia: "hướng nghiệp", cau: "Career guidance helps you choose a job." },
        { tu: "presenter", am: "/prɪˈzentə/", nghia: "người trình bày", cau: "Each group has one presenter." },
        { tu: "moderator", am: "/ˈmɒdəreɪtə/", nghia: "người dẫn chương trình, điều phối", cau: "The moderator keeps the time." },
        { tu: "reliable", am: "/rɪˈlaɪəbl/", nghia: "đáng tin cậy", cau: "University websites are reliable sources." },
        { tu: "source", am: "/sɔːs/", nghia: "nguồn", cau: "Write the source of every number." },
        { tu: "copyright", am: "/ˈkɒpiraɪt/", nghia: "bản quyền", cau: "Respect copyright when you use pictures." },
        { tu: "evaluate", am: "/ɪˈvæljueɪt/", nghia: "đánh giá", cau: "We evaluate each group with a score sheet." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mở đầu bài trình bày", en: "Opening a talk" }, mau: ["Good morning. Our group will talk about IT jobs in banking.", "First, we explain the role of IT."] },
          { chucNang: { vi: "Giới thiệu công việc và yêu cầu", en: "Presenting jobs and requirements" }, mau: ["A data analyst finds patterns in customer data.", "You need SQL, Python and good English."] },
          { chucNang: { vi: "Hỏi – đáp", en: "Questions and answers" }, mau: ["Where can I study this?", "That's a good question. According to the university website, …"] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi mở đầu, kết thúc bài trình bày, khi hỏi – đáp và khi điều phối hội thảo.", en: "Ss use English to open and close their talks, in the Q&A and to run the workshop." }
      },
      c4: {
        content: { vi: "Nhân lực CNTT trong các ngành (y tế, công nghiệp, ngân hàng, giáo dục, thương mại, nông nghiệp); sáu câu hỏi khi tìm hiểu nghề; nguồn tin cậy; bốn bước tổ chức hội thảo.", en: "IT workers in many fields (health, industry, banking, education, trade, farming); six questions for exploring a job; reliable sources; four steps to run a workshop." },
        communication: { vi: "Dùng mẫu câu ở mục b để trình bày, hỏi – đáp và điều phối.", en: "Use the frames in b) to present, ask and answer and run the event." },
        cognition: { vi: "Chọn lọc, đánh giá nguồn; tóm tắt thông tin thành ý chính; đánh giá theo tiêu chí.", en: "Choose and judge sources; sum up information into key points; evaluate with criteria." },
        culture: { vi: "Tôn trọng bản quyền, ghi nguồn; làm việc nhóm; lắng nghe ý kiến khác; giữ thông tin cá nhân khi chia sẻ trên mạng.", en: "Respect copyright and cite sources; teamwork; listen to other views; keep personal details safe when sharing online." }
      },
      phieu: {
        tomTat: [
          "Almost every field needs IT workers: health, industry, banking, education, trade and farming.",
          "To explore a job, find: the field, the role of IT, the tasks, the requirements, where to study and job chances.",
          "Use reliable sources: school and university websites, job sites, official news; write the source and the year.",
          "Four steps: prepare, build the talk, hold the workshop, evaluate."
        ],
        viDu: {
          de: "Your group explores IT jobs in a hospital. Plan the talk.",
          buoc: [
            "Step 1 – Role of IT: electronic health records, online booking, health apps.",
            "Step 2 – Jobs and requirements: developers, network and database admins; skills, English, carefulness.",
            "Step 3 – Where to study and job chances, with the source and year of each fact."
          ]
        },
        cau: [
          { loai: "chon", de: "Which source is the most reliable for a programme's subjects?", chon: ["A forum post", "The university's official website", "A friend's message", "An old video"], dung: 1, dap: "B. The university's official website." },
          { loai: "ghep", de: "Match each field with an IT job.", cap: [["Health", "electronic health records"], ["Banking", "fraud detection"], ["Farming", "IoT sensors for watering"], ["Education", "online learning platforms"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Only software companies need IT workers.", dung: false }, { en: "Salaries and cut-off scores change every year, so write the year.", dung: true }, { en: "Copying whole web pages onto slides makes a good talk.", dung: false }, { en: "The moderator keeps the time and runs the Q&A.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "A group scores 8, 7, 9, 8 and 10. What is the average?", dap: "(8 + 7 + 9 + 8 + 10) / 5 = 8.4." },
          { loai: "giaiThich", de: "Explain in English why you should not post a person's phone number with your career poster.", dap: "It is personal information; sharing it without permission can put the person at risk." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 21; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Tìm được thông tin hướng nghiệp về một ngành có dùng nhân lực CNTT.", en: "Finds career information about a field that uses IT workers." },
          { vi: "Chọn lọc nguồn tin cậy, ghi nguồn.", en: "Chooses reliable sources and cites them." },
          { vi: "Chuẩn bị, tổ chức và đánh giá được buổi hội thảo.", en: "Prepares, runs and evaluates the workshop." }
        ],
        ngonNgu: [
          { vi: "Mở đầu hoặc kết thúc bài bằng 2–3 câu tiếng Anh.", en: "Opens or closes the talk with 2–3 English sentences." },
          { vi: "Hỏi và trả lời một câu bằng tiếng Anh.", en: "Asks and answers one question in English." }
        ],
        exit: [
          { vi: "Kể ba nguồn thông tin hướng nghiệp đáng tin cậy.", en: "Name three reliable career information sources." },
          { vi: "Nêu bốn bước tổ chức hội thảo.", en: "List the four steps of a workshop." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: bệnh viện, ngân hàng, nhà máy có cần người làm CNTT?", en: "Warm-up: do hospitals, banks and factories need IT staff?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy CNTT có mặt ở mọi ngành.", en: "Know the objectives; meet the key words; see that IT is in every field." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Does a hospital need IT workers?", "Bệnh viện có cần người làm CNTT không?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["Yes, for electronic health records.", "Có, để làm hồ sơ bệnh án điện tử."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["Banks need IT for mobile banking.", "Ngân hàng cần CNTT cho ngân hàng số."]] },
          ketLuan: { vi: "GV chốt và giao nhiệm vụ hội thảo.", en: "T sums up and sets the workshop task.", noi: [["Today we prepare a career workshop.", "Hôm nay ta chuẩn bị hội thảo hướng nghiệp."]] }
        } },
      { ten: { vi: "Tìm hiểu nghề và chuẩn bị hội thảo", en: "Exploring jobs and preparing the workshop" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu ví dụ nhân lực CNTT ở các ngành; biết sáu câu hỏi tìm hiểu nghề; chọn nguồn tin cậy; phân công nhóm.", en: "Give examples of IT workers in many fields; know the six questions; choose reliable sources; share roles in the group." },
        noiDung: { vi: "Ví dụ các lĩnh vực; sáu câu hỏi; bốn bước, Hình 21.1; Bước 1 và bảng nguồn; chương trình kiểm tra nguồn.", en: "Field examples; the six questions; four steps, Figure 21.1; Step 1 and the source table; the source checker." },
        sanPham: { vi: "Phiếu phân công nhóm; danh sách nguồn có ghi năm.", en: "The group role sheet; a source list with years." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng ví dụ (slide 7), sáu câu hỏi (slide 8), bốn bước và nguồn tin (slide 9), chạy chương trình (slide 10).", en: "T explains the examples (slide 7), the six questions (slide 8) and the four steps and sources (slide 9) and runs the program (slide 10).", noi: [["Every fact needs a source.", "Mỗi thông tin cần có nguồn."]] },
          thucHien: { vi: "Nhóm chọn lĩnh vực, phân vai, tìm thông tin.", en: "Groups pick a field, share roles and search.", noi: [["I'll be the presenter.", "Em sẽ là người trình bày."]] },
          baoCao: { vi: "Nhóm báo lĩnh vực và vai; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups report their field and roles; the class plays true/false (slide 11).", noi: [["Our group explores banking.", "Nhóm em tìm hiểu ngành ngân hàng."]] },
          ketLuan: { vi: "GV duyệt chủ đề, tránh trùng; giao hoàn thiện bài ở nhà.", en: "T approves topics, avoiding repeats, and sets the talk to finish at home.", noi: [["Practise your talk before the workshop.", "Tập trình bày trước buổi hội thảo."]] }
        } },
      { ten: { vi: "Tổ chức và đánh giá hội thảo", en: "Running and evaluating the workshop" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Trình bày, hỏi – đáp, đánh giá theo phiếu.", en: "Present, run the Q&A and evaluate with the score sheet." },
        noiDung: { vi: "Bước 2 và Hình 21.2; chương trình chấm điểm; Bước 3; Bước 4 và phiếu đánh giá; lỗi thường gặp; luyện tập, vận dụng.", en: "Step 2 and Figure 21.2; the scoring program; Step 3; Step 4 and the score sheet; common mistakes; practice and application." },
        sanPham: { vi: "Bài trình bày của các nhóm; phiếu đánh giá; biên bản hỏi – đáp.", en: "The group talks; score sheets; Q&A notes." },
        toChuc: {
          chuyenGiao: { vi: "GV nhắc dàn ý (slide 12), cách chấm (slide 13), trình tự hội thảo (slide 14), phiếu đánh giá (slide 15).", en: "T reminds Ss of the outline (slide 12), the scoring (slide 13), the order of events (slide 14) and the score sheet (slide 15).", noi: [["Each group has six minutes.", "Mỗi nhóm có sáu phút."]] },
          thucHien: { vi: "Người dẫn khai mạc; các nhóm trình bày; hỏi – đáp; thư kí ghi chép.", en: "The moderator opens; groups present; Q&A; the secretary takes notes.", noi: [["Good morning. Our group will talk about IT jobs in farming.", "Chào cả lớp. Nhóm em nói về nghề CNTT trong nông nghiệp."]] },
          baoCao: { vi: "Cả lớp chấm điểm, chương trình tính trung bình.", en: "The class scores the groups and the program averages them.", noi: [["Their content was clear and had sources.", "Nội dung của nhóm bạn rõ ràng và có nguồn."]] },
          ketLuan: { vi: "Người dẫn tổng kết; GV nhận xét, rút kinh nghiệm (slide 16).", en: "The moderator sums up; T comments and draws lessons (slide 16).", noi: [["Thank you all for your hard work.", "Cảm ơn các nhóm đã làm việc chăm chỉ."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SOURCE.", en: "A 6-box game; the SOURCE crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SOURCE.", en: "Mystery box answers; the keyword SOURCE." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; áp phích hoặc video hướng nghiệp; chuẩn bị Bài 22.", en: "Key points; a career poster or video; preparing for Lesson 22." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 22 (slide 20).", en: "T comments and asks Ss to prepare Lesson 22 (slide 20).", noi: [["Next lesson we connect digital devices.", "Bài sau ta thực hành kết nối thiết bị số."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 5. Hướng nghiệp với tin học", en: "Topic 5. Careers in informatics" },
      tieu: { vi: "Bài 21. Hội thảo hướng nghiệp", en: "Lesson 21. Career workshop" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today you are the career experts.", "Chào cả lớp. Hôm nay các em là chuyên gia hướng nghiệp."],
        ["Each group will present IT jobs in one field.", "Mỗi nhóm sẽ giới thiệu các nghề CNTT trong một lĩnh vực."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Tìm hiểu được thông tin hướng nghiệp về các ngành có dùng nhân lực CNTT: vai trò, công việc, yêu cầu.", en: "Find career information on fields that use IT workers: the role, tasks and requirements." },
          { vi: "Tìm kiếm, chọn lọc thông tin từ nguồn đáng tin cậy.", en: "Search for and choose information from reliable sources." },
          { vi: "Chuẩn bị, trình bày, tổ chức và đánh giá một buổi hội thảo hướng nghiệp.", en: "Prepare, present, run and evaluate a career workshop." }
        ] }
      ],
      giang: [["You will practise research, teamwork and public speaking.", "Các em sẽ luyện kĩ năng tìm hiểu, làm việc nhóm và nói trước đám đông."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Tìm, đánh giá nguồn tin; làm trang chiếu hoặc áp phích; tôn trọng bản quyền; chia sẻ an toàn.", en: "Find and judge sources; make slides or a poster; respect copyright; share safely." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Nhờ AI gợi ý dàn ý hoặc câu hỏi phỏng vấn, rồi tự kiểm chứng số liệu ở nguồn chính thức.", en: "Ask AI for an outline or interview questions, then check every number at an official source." }]
          ] } }
      ],
      giang: [["AI can be wrong about numbers, so always check the source.", "AI có thể sai số liệu, nên luôn kiểm tra nguồn."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["workshop", "/ˈwɜːkʃɒp/", "hội thảo"],
            ["career guidance", "/kəˈrɪə ˈɡaɪdns/", "hướng nghiệp"],
            ["presenter", "/prɪˈzentə/", "người trình bày"],
            ["moderator", "/ˈmɒdəreɪtə/", "người dẫn chương trình, điều phối"],
            ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"],
            ["source", "/sɔːs/", "nguồn"],
            ["copyright", "/ˈkɒpiraɪt/", "bản quyền"],
            ["evaluate", "/ɪˈvæljueɪt/", "đánh giá"]
          ] } }
      ],
      tu: [["moderator", "/ˈmɒdəreɪtə/", "người điều phối"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"]],
      giang: [["You will hear these words at every real conference.", "Em sẽ nghe các từ này ở mọi hội thảo thật."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Bệnh viện, ngân hàng, nhà máy có cần người làm CNTT?", en: "Do hospitals, banks and factories need IT workers?" },
      khoi: [
        { cot: [
          [{ p: { vi: "CNTT là một phần không thể thiếu của cuộc sống hiện đại, nên nhu cầu nhân lực CNTT không chỉ có ở công ti phần mềm hay viễn thông. Một bệnh viện, ngân hàng, nhà máy có cần người làm CNTT không? Họ làm gì?", en: "IT is part of modern life, so IT workers are not only needed in software or telecom companies. Does a hospital, a bank or a factory need IT workers? What do they do?" } }],
          [{ hoi: { cau: { vi: "Việc nào là của nhân lực CNTT trong ngân hàng?", en: "Which is a job for IT workers in a bank?" }, chon: [{ vi: "Đếm tiền mặt", en: "Counting cash" }, { vi: "Phát triển ứng dụng ngân hàng số, phát hiện gian lận", en: "Building mobile banking apps and detecting fraud" }, { vi: "Lau dọn quầy", en: "Cleaning the counter" }], dung: 1, giai: { vi: "Bệnh viện: hồ sơ bệnh án điện tử, đặt lịch khám; nhà máy: kết nối máy móc, phân tích dữ liệu sản xuất.", en: "Hospitals: electronic records, online booking; factories: connected machines, production data analysis." } } }]
        ] }
      ],
      giang: [["IT is everywhere, so IT jobs are everywhere.", "CNTT có ở khắp nơi nên nghề CNTT cũng có ở khắp nơi."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["Y tế", "hồ sơ bệnh án điện tử"],
          ["Ngân hàng", "phát hiện gian lận giao dịch"],
          ["Nông nghiệp", "cảm biến tưới tiêu tự động"],
          ["Giáo dục", "nền tảng học trực tuyến"],
          ["Thương mại", "website bán hàng"],
          ["Công nghiệp", "kết nối máy móc bằng IoT"]
        ] } }
      ],
      giang: [["Match each field with an IT job.", "Ghép mỗi lĩnh vực với một công việc CNTT."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Nhân lực CNTT trong các ngành", en: "Period 1 · 1. IT workers in many fields" },
      tieu: { vi: "CNTT trong y tế, công nghiệp và hơn thế", en: "IT in health, industry and beyond" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lĩnh vực", en: "Field" }, { vi: "Ứng dụng CNTT", en: "IT use" }, { vi: "Công việc của nhân lực CNTT", en: "IT workers' tasks" }],
          hang: [
            [{ vi: "Y tế", en: "Health" }, { vi: "Bệnh án điện tử, ứng dụng sức khoẻ", en: "Electronic records, health apps" }, { vi: "Xây dựng, vận hành hệ thống; phân tích dữ liệu nghiên cứu dược", en: "Build and run systems; analyse data for drug research" }],
            [{ vi: "Công nghiệp", en: "Industry" }, { vi: "Nhà máy số, Internet vạn vật", en: "Smart factories, Internet of Things" }, { vi: "Hệ thống số an toàn; phân tích dữ liệu sản xuất", en: "Safe digital systems; production data analysis" }],
            [{ vi: "Tài chính, ngân hàng", en: "Finance, banking" }, { vi: "Ngân hàng số, ví điện tử", en: "Mobile banking, e-wallets" }, { vi: "Phát triển FinTech; bảo mật, xác thực hai lớp; phát hiện gian lận", en: "FinTech apps; security, two-factor login; fraud detection" }],
            [{ vi: "Khoa học xã hội", en: "Social sciences" }, { vi: "Khảo sát trực tuyến, dữ liệu mạng xã hội", en: "Online surveys, social media data" }, { vi: "Phân tích dữ liệu, dùng AI tìm xu hướng", en: "Analyse data, use AI to find trends" }],
            [{ vi: "Nông nghiệp", en: "Farming" }, { vi: "Cảm biến, truy xuất nguồn gốc", en: "Sensors, traceability" }, { vi: "Lập trình hệ thống IoT; phần mềm truy xuất nông sản", en: "Program IoT systems; traceability software" }]
          ] } },
        { p: { vi: "**Câu hỏi.** Nêu thêm ví dụ ở giáo dục, thương mại hoặc lĩnh vực em quan tâm.", en: "**Question.** Give more examples in education, trade or a field you like." } }
      ],
      giang: [["Combine IT with another subject you love.", "Hãy kết hợp CNTT với một lĩnh vực khác mà em yêu thích."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Sáu câu hỏi khi tìm hiểu nghề", en: "Period 1 · Six questions for exploring a job" },
      tieu: { vi: "Tìm hiểu một ngành nghề có dùng nhân lực CNTT", en: "Exploring a field that uses IT workers" },
      khoi: [
        { bang: {
          dau: [{ vi: "Câu hỏi", en: "Question" }, { vi: "Ý cần tìm hiểu", en: "What to find" }],
          hang: [
            [{ vi: "Ngành, lĩnh vực đó là gì?", en: "What is the field?" }, { vi: "Tên ngành, sản phẩm, dịch vụ chính", en: "Its name, main products or services" }],
            [{ vi: "CNTT có vai trò gì?", en: "What does IT do there?" }, { vi: "Giúp làm việc nhanh, chính xác, an toàn hơn thế nào", en: "How it makes work faster, more accurate, safer" }],
            [{ vi: "Nhân lực CNTT làm gì?", en: "What do IT workers do?" }, { vi: "Lập trình, quản trị mạng, CSDL, phân tích dữ liệu, bảo mật, hỗ trợ kĩ thuật…", en: "Programming, network and database admin, data analysis, security, support…" }],
            [{ vi: "Cần những yêu cầu gì?", en: "What is required?" }, { vi: "Kiến thức, kĩ năng (ngoại ngữ, làm việc nhóm), phẩm chất (cẩn thận, trung thực)", en: "Knowledge, skills (languages, teamwork), qualities (careful, honest)" }],
            [{ vi: "Học ở đâu?", en: "Where can you study?" }, { vi: "Ngành học, trường đại học, cao đẳng, cơ sở nghề", en: "Programmes, universities, colleges, vocational schools" }],
            [{ vi: "Cơ hội việc làm ra sao?", en: "What are the job chances?" }, { vi: "Nhu cầu tuyển dụng, nơi làm việc, xu hướng (ghi nguồn số liệu)", en: "Hiring needs, workplaces, trends (cite the data source)" }]
          ] } }
      ],
      giang: [["These six questions are the outline of your talk.", "Sáu câu hỏi này chính là dàn ý bài trình bày của em."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Nhiệm vụ · Bước 1", en: "Period 1 · 2. The task · Step 1" },
      tieu: { vi: "Chuẩn bị hội thảo và chọn nguồn tin cậy", en: "Preparing the workshop and choosing reliable sources" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Chủ đề gợi ý:** “Nhân lực CNTT trong các ngành nghề – vai trò và công việc”. Mỗi nhóm một lĩnh vực.", en: "**Suggested theme:** “IT workers in many fields – roles and tasks”. One field per group." } },
          { hinh: "tin12-bai21/tin12-h21-1.svg", alt: "Bốn bước tổ chức hội thảo hướng nghiệp", chu: { vi: "Hình 21.1. Bốn bước tổ chức hội thảo", en: "Figure 21.1. Four steps to run a workshop" } },
          { ds: [
            { vi: "Phân vai: nhóm trưởng, người tìm tin, người làm trang chiếu, người trình bày, người ghi câu hỏi; lớp cử người dẫn chương trình và thư kí.", en: "Roles: leader, researchers, slide maker, presenter, question taker; the class picks a moderator and a secretary." },
            { vi: "Lập kế hoạch thời gian, địa điểm, thiết bị; có thể mời người đang làm nghề.", en: "Plan the time, place and equipment; you may invite someone who does the job." }
          ] }],
          [{ bang: {
            dau: [{ vi: "Nguồn", en: "Source" }, { vi: "Tìm được gì", en: "What you find" }],
            hang: [
              [{ vi: "Website trường đại học, cao đẳng", en: "University and college websites" }, { vi: "Ngành, chương trình, tuyển sinh", en: "Programmes, courses, admissions" }],
              [{ vi: "Trang tuyển dụng", en: "Job websites" }, { vi: "Vị trí, mô tả công việc, yêu cầu", en: "Positions, job descriptions, requirements" }],
              [{ vi: "Báo chí, cổng thông tin chính thức", en: "News and official portals" }, { vi: "Nhu cầu nhân lực, xu hướng", en: "Demand and trends" }],
              [{ vi: "Ngày hội tư vấn, hội chợ việc làm", en: "Admission days, job fairs" }, { vi: "Gặp người tư vấn, người làm nghề", en: "Meet advisers and workers" }],
              [{ vi: "Người thân, thầy cô, cựu học sinh", en: "Family, teachers, former students" }, { vi: "Kinh nghiệm thực tế", en: "Real experience" }]
            ] } },
          { p: { vi: "Mạng xã hội, diễn đàn chỉ để tham khảo; điểm chuẩn, lương đổi theo năm: ghi nguồn và thời điểm.", en: "Social media and forums are for reference only; cut-off scores and salaries change yearly: write the source and date." } }]
        ] }
      ],
      giang: [["No two groups should take the same field.", "Không để hai nhóm trùng lĩnh vực."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Nguồn này đáng tin đến đâu? (Python)", en: "How reliable is this source? (Python)" },
      khoi: [
        { p: { vi: "Gõ các nguồn theo dạng `tên-miền năm`, cách nhau dấu phẩy. Chương trình xếp loại theo tên miền (.edu.vn, .gov.vn là chính thức; mạng xã hội, diễn đàn chỉ tham khảo) và cảnh báo số liệu cũ.", en: "Type sources as `domain year`, separated by commas. The program rates them by domain (.edu.vn and .gov.vn are official; social media and forums are reference only) and warns about old data." } },
        { py: "# Career info source check: how far can we trust each source?\nYEAR = 2026\nSOCIAL = [\"facebook\", \"tiktok\", \"forum\", \"blog\", \"youtube\", \"group\"]\nline = input(\"Sources (website year), comma-separated: \")\ncount = 0\nfor item in line.split(\",\"):\n    parts = item.split()\n    if not parts:\n        continue\n    count += 1\n    site = parts[0].lower()\n    year = None\n    if len(parts) > 1 and parts[1].isdigit():\n        year = int(parts[1])\n    if site.endswith(\".gov.vn\") or site.endswith(\".edu.vn\") or site.endswith(\".edu\") or site.endswith(\".gov\"):\n        level = \"official - good to use\"\n    elif any(w in site for w in SOCIAL):\n        level = \"social media or forum - reference only, check with an official source\"\n    else:\n        level = \"check who runs it and when it was written\"\n    print(site + \":\", level)\n    if year is None:\n        print(\"   No year given: write down when the data is from.\")\n    elif YEAR - year >= 2:\n        print(\"   Data from\", year, \"may be out of date (salaries and cut-off scores change every year).\")\nif count == 0:\n    print(\"Type sources like: tuyensinh.abc.edu.vn 2026, career.forum.net 2021\")", vao: "tuyensinh.abc.edu.vn 2026, career.forum.net 2021, jobs.example.com" },
        { p: { vi: "Đây chỉ là quy tắc gợi ý: một trang .com vẫn có thể là trang chính thức của doanh nghiệp; luôn xem ai viết và viết khi nào.", en: "This is only a rule of thumb: a .com site can still be a company's official page; always check who wrote it and when." } }
      ],
      giang: [["Check your group's sources with the program.", "Kiểm tra các nguồn của nhóm em bằng chương trình."]],
      lenh: [["List three sources for your field, with years.", "Liệt kê ba nguồn cho lĩnh vực của nhóm, kèm năm."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Chỉ công ti phần mềm mới cần nhân lực CNTT.", en: "Only software companies need IT workers.", dung: false, giai: { vi: "Y tế, ngân hàng, nông nghiệp… đều cần.", en: "Health, banking, farming… all need them." } },
          { vi: "Thông tin trên diễn đàn cần đối chiếu nguồn chính thức.", en: "Forum information should be checked with official sources.", dung: true },
          { vi: "Không cần ghi năm của số liệu lương.", en: "You don't need to write the year of salary data.", dung: false, giai: { vi: "Lương, điểm chuẩn thay đổi theo năm.", en: "Salaries and cut-off scores change yearly." } },
          { vi: "Mỗi thành viên trong nhóm nên có một vai.", en: "Every group member should have a role.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 2. Bài trình bày", en: "Period 2 · Step 2. Building the talk" },
      tieu: { vi: "Bài trình bày 5–7 phút", en: "A 5–7 minute talk" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai21/tin12-h21-2.svg", alt: "Dàn ý gợi ý cho bài trình bày về một ngành nghề", chu: { vi: "Hình 21.2. Dàn ý bài trình bày", en: "Figure 21.2. A talk outline" } }],
          [{ ds: [
            { vi: "Chọn lọc ý chính; không chép nguyên trang web vào trang chiếu.", en: "Pick the key points; don't copy whole web pages onto slides." },
            { vi: "Mỗi trang chiếu một ý, chữ đủ lớn, có hình, sơ đồ.", en: "One idea per slide, big text, pictures and diagrams." },
            { vi: "Dùng hình được phép, ghi nguồn ở trang chiếu cuối.", en: "Use pictures you may use; list sources on the last slide." },
            { vi: "Tập trình bày, dự kiến câu hỏi.", en: "Rehearse and prepare for questions." }
          ] },
          { p: { vi: "Mẫu câu mở đầu: “Good morning. Our group will talk about IT jobs in …”", en: "Opening line: “Good morning. Our group will talk about IT jobs in …”" } }]
        ] }
      ],
      giang: [["Less text on the slide, more talking from you.", "Ít chữ trên trang chiếu, nhiều lời nói của em."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Chấm điểm các nhóm (Python)", en: "Scoring the groups (Python)" },
      khoi: [
        { p: { vi: "Sau mỗi bài, cả lớp chấm năm tiêu chí (0–10): nội dung, hình thức, trình bày, thảo luận, làm việc nhóm. Gõ `Nhóm: 5 điểm`, các nhóm cách nhau dấu |. Chương trình tính trung bình, xếp hạng và chỉ tiêu chí cần cải thiện.", en: "After each talk the class scores five criteria (0–10): content, design, delivery, discussion, teamwork. Type `Group: 5 scores`, with groups separated by |. The program averages, ranks and shows what to improve." } },
        { py: "# Workshop scoring: content, design, delivery, discussion, teamwork (0-10 each)\nCRIT = [\"content\", \"design\", \"delivery\", \"discussion\", \"teamwork\"]\nline = input(\"Group: 5 scores | Group: 5 scores ... \")\nresults = []\nfor part in line.split(\"|\"):\n    if \":\" not in part:\n        continue\n    name, nums = part.split(\":\", 1)\n    try:\n        s = [float(x) for x in nums.split()]\n    except ValueError:\n        print(\"Skipped\", name.strip(), \"- scores must be numbers\")\n        continue\n    if len(s) != 5 or min(s) < 0 or max(s) > 10:\n        print(\"Skipped\", name.strip(), \"- give five scores from 0 to 10\")\n        continue\n    avg = sum(s) / 5\n    weak = CRIT[s.index(min(s))]\n    results.append((avg, name.strip(), weak))\n    print(name.strip() + \": average\", round(avg, 1), \"- improve:\", weak)\nresults.sort(reverse=True)\nif results:\n    print(\"Ranking:\", \", \".join(n + \" (\" + str(round(a, 1)) + \")\" for a, n, w in results))\nelse:\n    print(\"Example: Health: 8 7 9 8 10 | Banking: 9 8 7 7 9\")", vao: "Health: 8 7 9 8 10 | Banking: 9 8 7 7 9" },
        { p: { vi: "Thứ tự điểm: content design delivery discussion teamwork.", en: "Score order: content design delivery discussion teamwork." } }
      ],
      giang: [["The weakest criterion tells you what to practise next time.", "Tiêu chí thấp nhất cho biết lần sau cần luyện gì."]],
      lenh: [["Enter the real scores from our workshop.", "Nhập điểm thật của buổi hội thảo."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 3. Tổ chức hội thảo", en: "Period 2 · Step 3. Holding the workshop" },
      tieu: { vi: "Trình tự buổi hội thảo", en: "The order of the workshop" },
      khoi: [
        { so: [
          { vi: "Người dẫn chương trình khai mạc, giới thiệu chủ đề, khách mời, trình tự các nhóm.", en: "The moderator opens and introduces the theme, guests and group order." },
          { vi: "Các nhóm lần lượt trình bày đúng thời lượng.", en: "Groups present in turn and keep to time." },
          { vi: "Thảo luận, hỏi – đáp; thư kí ghi câu hỏi và câu trả lời.", en: "Discussion and Q&A; the secretary notes questions and answers." },
          { vi: "Người dẫn tổng kết thông tin chính về các ngành nghề.", en: "The moderator sums up the key points about the jobs." }
        ] },
        { cot: [
          [{ p: { vi: "Hỏi: “Where can I study this?” · “What skills do I need?”", en: "Ask: “Where can I study this?” · “What skills do I need?”" } }],
          [{ p: { vi: "Đáp: “That's a good question. According to …”", en: "Answer: “That's a good question. According to …”" } }]
        ] }
      ],
      giang: [["Listen carefully and respect other opinions.", "Lắng nghe và tôn trọng ý kiến khác."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Bước 4. Đánh giá", en: "Period 2 · Step 4. Evaluation" },
      tieu: { vi: "Phiếu đánh giá và lỗi thường gặp", en: "The score sheet and common mistakes" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Tiêu chí", en: "Criterion" }, { vi: "Nội dung đánh giá", en: "What to check" }],
            hang: [
              [{ vi: "Nội dung", en: "Content" }, { vi: "Đúng chủ đề, đủ ý chính, chính xác, có nguồn", en: "On topic, all key points, accurate, sourced" }],
              [{ vi: "Hình thức", en: "Design" }, { vi: "Rõ, ít chữ, hình phù hợp, đúng bản quyền", en: "Clear, little text, suitable legal pictures" }],
              [{ vi: "Trình bày", en: "Delivery" }, { vi: "Rõ ràng, đúng giờ, tương tác", en: "Clear, on time, interactive" }],
              [{ vi: "Thảo luận", en: "Discussion" }, { vi: "Trả lời đúng trọng tâm, lắng nghe", en: "Answers to the point, listens" }],
              [{ vi: "Làm việc nhóm", en: "Teamwork" }, { vi: "Phân công hợp lí, ai cũng tham gia", en: "Fair roles, everyone takes part" }]
            ] } }],
          [{ ds: [
            { vi: "Chép nguyên văn đoạn dài: chữ nhỏ, khó theo dõi.", en: "Copying long passages: tiny text, hard to follow." },
            { vi: "Số liệu lương, điểm chuẩn không nguồn hoặc đã cũ.", en: "Salary or score data with no source or out of date." },
            { vi: "Lấy hình trên mạng không xem quyền sử dụng.", en: "Using web pictures without checking rights." },
            { vi: "Một bạn làm hết: cả nhóm không trả lời được câu hỏi.", en: "One person does everything: the group can't answer questions." }
          ] }]
        ] }
      ],
      giang: [["Give feedback kindly and honestly.", "Góp ý chân thành và tế nhị."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Tìm hiểu nghề em thích và chia sẻ", en: "Explore a job you like and share it" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập.** Tìm thông tin về một nghề có dùng nhân lực CNTT em thích (ví dụ phân tích dữ liệu trong ngân hàng) từ chương trình đào tạo và tin tuyển dụng; ghi theo sáu câu hỏi kèm nguồn; so sánh các nguồn với bạn.", en: "**Practice.** Find information on an IT-related job you like (for example data analysis in banking) from programmes and job ads; note it under the six questions with sources; compare sources with a friend." } }],
          [{ p: { vi: "**Vận dụng.** Chia sẻ thông tin hướng nghiệp dưới dạng áp phích hoặc video ngắn 2–3 phút.", en: "**Application.** Share career information as a poster or a 2–3 minute video." } },
          { ds: [
            { vi: "Ghi nguồn; chỉ dùng hình, nhạc được phép.", en: "Cite sources; use only pictures and music you may use." },
            { vi: "Xin phép trước khi đăng hình, lời nói của người khác.", en: "Ask permission before posting other people's pictures or words." },
            { vi: "Không để lộ số điện thoại, địa chỉ nhà.", en: "Don't show phone numbers or home addresses." }
          ] }]
        ] }
      ],
      giang: [["A good poster has a title, three key points and a picture.", "Áp phích tốt có tiêu đề, ba ý chính và một hình ảnh."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Nêu bốn bước tổ chức hội thảo.", en: "List the four workshop steps." }, dap: { vi: "Chuẩn bị → xây dựng bài trình bày → tổ chức → đánh giá.", en: "Prepare → build the talk → hold it → evaluate." } },
          { cau: { vi: "Nguồn nào đáng tin cậy nhất cho ngành học?", en: "Which source is best for programme details?" }, chon: [{ vi: "Bài đăng diễn đàn", en: "A forum post" }, { vi: "Website chính thức của trường", en: "The school's official website" }, { vi: "Tin nhắn của bạn", en: "A friend's message" }], dung: 1, dap: { vi: "Website chính thức của trường.", en: "The school's official website." } },
          { cau: { vi: "Hai công việc CNTT trong y tế?", en: "Two IT jobs in health?" }, dap: { vi: "Bệnh án điện tử; ứng dụng chăm sóc sức khoẻ; phân tích dữ liệu nghiên cứu dược.", en: "Electronic records; health apps; data analysis for drug research." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Người dẫn chương trình làm gì?", en: "What does the moderator do?" }, dap: { vi: "Khai mạc, giới thiệu, giữ thời gian, điều khiển hỏi – đáp, tổng kết.", en: "Opens, introduces, keeps time, runs the Q&A and sums up." } },
          { cau: { vi: "Có nên đưa thật nhiều chữ vào trang chiếu?", en: "Should slides have lots of text?" }, dap: { vi: "Không: mỗi trang một ý, ít chữ.", en: "No: one idea per slide, little text." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SOURCE", hang: [
          { dap: "SLIDE", vt: 0, goiY: { vi: "Trang chiếu.", en: "One page of a presentation." } },
          { dap: "POSTER", vt: 1, goiY: { vi: "Áp phích.", en: "A large printed picture with information." } },
          { dap: "QUESTION", vt: 1, goiY: { vi: "Câu hỏi trong phần hỏi – đáp.", en: "What the audience asks in the Q&A." } },
          { dap: "ROLE", vt: 0, goiY: { vi: "Vai trò của mỗi thành viên.", en: "Each member's job in the group." } },
          { dap: "COPYRIGHT", vt: 0, goiY: { vi: "Bản quyền hình ảnh, âm nhạc.", en: "The legal right to pictures and music." } },
          { dap: "EVALUATE", vt: 0, goiY: { vi: "Đánh giá theo tiêu chí.", en: "Judge with criteria." } }
        ], loiKet: { vi: "SOURCE – luôn ghi nguồn thông tin.", en: "SOURCE – always cite your sources." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Gần như mọi ngành đều cần nhân lực CNTT.", en: "Almost every field needs IT workers." },
          { vi: "Tìm hiểu nghề: vai trò CNTT, công việc, yêu cầu, nơi đào tạo, cơ hội việc làm.", en: "Explore a job: the role of IT, tasks, requirements, where to study, job chances." },
          { vi: "Bốn bước: chuẩn bị → bài trình bày → tổ chức → đánh giá; dùng nguồn tin cậy, ghi nguồn.", en: "Four steps: prepare → talk → hold → evaluate; use reliable sources and cite them." }
        ] },
        { so: [
          { vi: "Hoàn thiện bảng sáu câu hỏi về nghề em thích.", en: "Finish the six-question table on a job you like." },
          { vi: "Làm áp phích hoặc video hướng nghiệp.", en: "Make a career poster or video." },
          { vi: "Chuẩn bị Bài 22. Thực hành kết nối các thiết bị số.", en: "Prepare for Lesson 22. Connecting digital devices." }
        ] }
      ],
      giang: [["Career choices are yours; good information makes them easier.", "Chọn nghề là quyền của em; thông tin tốt giúp chọn dễ hơn."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 22. Thực hành kết nối các thiết bị số.", en: "See you in Lesson 22. Connecting digital devices." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Does a hospital need IT workers? Why?", "Bệnh viện có cần người làm CNTT không? Vì sao?", "Yes, to run patient records, equipment software and the network."]]}, "7": {"t": [["field", "/fiːld/", "lĩnh vực"], ["role", "/rəʊl/", "vai trò"]]}, "8": {"l": [["Use the six questions to explore one job.", "Dùng sáu câu hỏi để tìm hiểu một nghề."]], "t": [["requirement", "/rɪˈkwaɪəmənt/", "yêu cầu"]]}, "9": {"g": [["Official websites of universities and ministries are the most reliable sources.", "Trang chính thức của trường đại học và bộ là nguồn tin cậy nhất."]], "t": [["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]]}, "12": {"l": [["One idea per slide, please.", "Mỗi slide một ý thôi nhé."]], "t": [["outline", "/ˈaʊtlaɪn/", "dàn ý"]]}, "14": {"t": [["moderator", "/ˈmɒdəreɪtə/", "người dẫn chương trình"]], "l": [["Please keep to your time: seven minutes.", "Giữ đúng thời gian: bảy phút."]]}, "15": {"q": [["Why must we write the year of salary data?", "Vì sao phải ghi năm của số liệu lương?", "Salaries change over time; old data can mislead."]]}, "16": {"m": "Khuyến khích mỗi nhóm mở đầu và kết thúc bài trình bày bằng một câu tiếng Anh."}, "19": {"l": [["Ask the speakers one question in English.", "Hỏi người trình bày một câu bằng tiếng Anh."]], "m": "Gợi ý câu hỏi mẫu: What skills do you need for this job? Where can you study it?"}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
