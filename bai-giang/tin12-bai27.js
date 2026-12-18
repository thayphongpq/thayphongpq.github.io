/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 27. Biểu mẫu trên trang web · Chủ đề 7. Ứng dụng tin học · 2 tiết (bài thực hành Google Forms, Google Sites)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai27.html (theo SGK Tin học 12 KNTT và bài giảng của thầy; hình do trang vẽ để tóm tắt).
   Tiếp tục dự án “Việt Nam – Vẻ đẹp tiềm ẩn” của Bài 23–26.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   tên lệnh Google Forms theo trang tóm tắt, có thể khác tuỳ phiên bản; mã nhúng iframe là mở rộng, nối với Bài 11.
   Hai chương trình Python tự viết, chỉ để minh hoạ: gợi ý loại câu hỏi và nhắc thông tin cá nhân không cần hỏi;
   tóm tắt câu trả lời bằng biểu đồ chữ như thẻ Câu trả lời.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai27/. */
window.BAI_GIANG = {
  ma: "tin12-bai27",
  tieuDe: { vi: "Bài 27. Biểu mẫu trên trang web", en: "Lesson 27. Forms on a website" },
  tomTat: "../tin-hoc/tin12-bai27.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 chuẩn bị, giao diện Google Forms, tạo biểu mẫu; tiết 2 nhúng vào trang, xem thống kê (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy nối Internet; ti vi (hoặc máy chiếu); bài giảng song ngữ này; trang web mẫu đã có trang Góp ý ở Bài 26.", en: "An Internet computer room; a TV (or projector); this bilingual slideshow; the sample site with a Feedback page from Lesson 26." },
        { vi: "Một biểu mẫu mẫu có sẵn vài câu trả lời để xem thống kê; phiếu từ vựng, Worksheet 27.", en: "A sample form with some responses to show the summary; the vocabulary handout, Worksheet 27." }
      ],
      hs: [
        { vi: "Tài khoản Google; trang web nhóm đã làm ở Bài 26; danh sách câu hỏi dự kiến.", en: "A Google account; the group site from Lesson 26; a draft list of questions." },
        { vi: "SGK Tin học 12 (Tin học ứng dụng), dàn ý của nhóm.", en: "Informatics 12 textbook (Applied Informatics), the group outline." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: HS đọc tên lệnh bằng tiếng Anh (Blank form, Add question, Required, Send, Responses, Link to Sheets), viết câu hỏi khảo sát bằng tiếng Anh và đọc kết quả thống kê; bảng từ (slide 4), Worksheet 27. Lớp mới làm quen: Mức 2 – giao diện tiếng Việt, đối chiếu tên tiếng Anh. Lớp chuyên sâu: Mức 4 – làm biểu mẫu hoàn toàn bằng tiếng Anh và báo cáo kết quả.", en: "Level 3: Ss read command names in English (Blank form, Add question, Required, Send, Responses, Link to Sheets), write survey questions in English and read the results; word list (slide 4), Worksheet 27. New classes: Level 2 – Vietnamese interface with English names alongside. Advanced classes: Level 4 – build the whole form in English and report the results." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 27; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "form", am: "/fɔːm/", nghia: "biểu mẫu", cau: "Fill in the form and click Submit." },
        { tu: "survey", am: "/ˈsɜːveɪ/", nghia: "khảo sát", cau: "We made a survey about our website." },
        { tu: "response", am: "/rɪˈspɒns/", nghia: "câu trả lời, phản hồi", cau: "We got twenty responses in one day." },
        { tu: "required", am: "/rɪˈkwaɪəd/", nghia: "bắt buộc", cau: "The score question is required." },
        { tu: "multiple choice", am: "/ˌmʌltɪpl ˈtʃɔɪs/", nghia: "trắc nghiệm (chọn một)", cau: "Use multiple choice for the favourite region." },
        { tu: "checkbox", am: "/ˈtʃekbɒks/", nghia: "hộp kiểm", cau: "Tick every checkbox that you like." },
        { tu: "linear scale", am: "/ˈlɪniə skeɪl/", nghia: "phạm vi tuyến tính (thang điểm)", cau: "Rate the site on a linear scale from 1 to 5." },
        { tu: "privacy", am: "/ˈprɪvəsi/", nghia: "quyền riêng tư", cau: "Respect privacy: ask only what you need." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Viết câu hỏi khảo sát", en: "Writing survey questions" }, mau: ["Which region do you like best?", "How would you rate our website?"] },
          { chucNang: { vi: "Giải thích lựa chọn loại câu hỏi", en: "Explaining a question type" }, mau: ["We use checkboxes because people can choose many answers.", "This question is required because we need it for the chart."] },
          { chucNang: { vi: "Báo cáo kết quả", en: "Reporting results" }, mau: ["Most people chose the Central Highlands.", "The average score is 4.3 out of 5."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi viết câu hỏi, giải thích loại câu hỏi và đọc biểu đồ thống kê.", en: "Ss use English to write questions, explain question types and read the summary charts." }
      },
      c4: {
        content: { vi: "Vai trò biểu mẫu; giao diện Google Forms; các loại câu hỏi; nhúng biểu mẫu vào Google Sites; xem thống kê phản hồi.", en: "The role of forms; the Google Forms window; question types; embedding a form in Google Sites; viewing response summaries." },
        communication: { vi: "Dùng mẫu câu ở mục b để viết câu hỏi, giải thích, báo cáo kết quả.", en: "Use the frames in b) to write questions, explain choices and report results." },
        cognition: { vi: "Chọn loại câu hỏi theo kiểu câu trả lời; quyết định câu nào bắt buộc; đọc và rút kết luận từ biểu đồ.", en: "Match question types to answer types; decide which questions are required; read charts and draw conclusions." },
        culture: { vi: "Tôn trọng quyền riêng tư người trả lời; lắng nghe ý kiến để cải thiện sản phẩm.", en: "Respect respondents' privacy; listen to feedback to improve the product." }
      },
      phieu: {
        tomTat: [
          "A form on a website collects information and opinions from visitors.",
          "Before making a form, decide its purpose and the questions; ask only what you need.",
          "Google Forms has Questions, Responses and Settings tabs; choose a question type for each question and switch on Required when needed.",
          "Embed the form: in Google Sites, Insert → Forms; or Send → < > to copy the embed code. Responses are summarised as charts and can go to Google Sheets."
        ],
        viDu: {
          de: "Make a Website feedback form and put it on the Feedback page.",
          buoc: [
            "Step 1 – forms.google.com → Blank form; type the title and a short description.",
            "Step 2 – Add five questions with suitable types; switch on Required for the region and the score.",
            "Step 3 – In Google Sites open the Feedback page, Insert → Forms → choose the form → Insert; resize and publish."
          ]
        },
        cau: [
          { loai: "chon", de: "Visitors may choose several kinds of media. Which question type fits?", chon: ["Multiple choice", "Checkboxes", "Short answer", "Linear scale"], dung: 1, dap: "B. Checkboxes." },
          { loai: "ghep", de: "Match each question with its type.", cap: [["Your name", "Short answer"], ["Other ideas", "Paragraph"], ["Score from 1 to 5", "Linear scale"], ["Province you live in (long list)", "Drop-down"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "After editing the form, you must insert it into the site again.", dung: false }, { en: "Required means people must answer before they can submit.", dung: true }, { en: "A feedback form should ask for a password.", dung: false }, { en: "Responses can be linked to a Google Sheets table.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "20 people answered. 9 chose the Central Highlands. What percentage is that?", dap: "9 / 20 × 100 = 45%." },
          { loai: "giaiThich", de: "Explain in English why you should not make every question required.", dap: "People may stop and not submit if they must answer personal or unneeded questions; only the questions you really need should be required." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 27; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được vai trò của biểu mẫu và việc cần chuẩn bị.", en: "States the role of a form and what to prepare." },
          { vi: "Tạo được biểu mẫu Google Forms với loại câu hỏi phù hợp.", en: "Creates a Google form with suitable question types." },
          { vi: "Nhúng được biểu mẫu vào trang; xem được thống kê phản hồi.", en: "Embeds the form in the site; views the response summary." }
        ],
        ngonNgu: [
          { vi: "Viết được câu hỏi khảo sát bằng tiếng Anh.", en: "Writes survey questions in English." },
          { vi: "Đọc được kết quả thống kê bằng tiếng Anh.", en: "Reads the results aloud in English." }
        ],
        exit: [
          { vi: "Phân biệt Trắc nghiệm và Hộp kiểm.", en: "What is the difference between multiple choice and checkboxes?" },
          { vi: "Nêu hai cách đưa biểu mẫu vào trang Google Sites.", en: "Name two ways to put a form on a Google Sites page." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: thu thập ý kiến người xem", en: "Warm-up: collecting visitors' opinions" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy cần biểu mẫu trên trang web.", en: "Know the objectives; meet the key words; see why a site needs a form." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý tưởng thu thập ý kiến; kết quả ghép thẻ.", en: "Ideas for collecting opinions; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How can we hear from our visitors?", "Làm sao biết ý kiến người xem?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["We can put a survey on the site.", "Ta đặt một phiếu khảo sát trên trang."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["Google Forms counts the answers for us.", "Google Forms tự đếm câu trả lời."]] },
          ketLuan: { vi: "GV chốt và giới thiệu Google Forms.", en: "T sums up and introduces Google Forms.", noi: [["Let's plan our feedback form.", "Cùng lên kế hoạch biểu mẫu góp ý."]] }
        } },
      { ten: { vi: "Chuẩn bị và tạo biểu mẫu", en: "Planning and creating a form" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Xác định mục đích, câu hỏi; biết giao diện Google Forms; tạo biểu mẫu với loại câu hỏi phù hợp.", en: "Set the purpose and questions; know the Google Forms window; create a form with suitable question types." },
        noiDung: { vi: "Nhiệm vụ 1; bảng giao diện, Hình 27.1; bốn bước tạo biểu mẫu, bảng loại câu hỏi; chương trình gợi ý loại câu hỏi.", en: "Task 1; the window table, Figure 27.1; four steps, the question type table; the question type program." },
        sanPham: { vi: "Biểu mẫu “Góp ý về trang web” năm câu hỏi.", en: "A five-question Website feedback form." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng chuẩn bị (slide 7), giao diện (slide 8), làm mẫu tạo biểu mẫu (slide 9), chạy chương trình (slide 10).", en: "T explains planning (slide 7) and the window (slide 8), demonstrates making a form (slide 9) and runs the program (slide 10).", noi: [["Choose the question type from the box on the right.", "Chọn loại câu hỏi ở hộp bên phải."]] },
          thucHien: { vi: "HS tạo biểu mẫu năm câu hỏi của nhóm.", en: "Ss build their group's five-question form.", noi: [["We use checkboxes for media.", "Nhóm em dùng hộp kiểm cho câu tư liệu."]] },
          baoCao: { vi: "Vài nhóm chiếu biểu mẫu; cả lớp chơi Đúng/Sai (slide 11).", en: "Some groups show their forms; the class plays true/false (slide 11).", noi: [["The score question is required.", "Câu điểm đánh giá là bắt buộc."]] },
          ketLuan: { vi: "GV chốt, nhắc không hỏi thông tin không cần.", en: "T sums up and reminds Ss not to ask for unneeded details.", noi: [["Ask only what you really need.", "Chỉ hỏi những gì thật cần."]] }
        } },
      { ten: { vi: "Nhúng biểu mẫu và xem thống kê", en: "Embedding the form and reading results" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nhúng biểu mẫu vào trang Google Sites; xem, đọc thống kê phản hồi.", en: "Embed the form in a Google Sites page; view and read the response summary." },
        noiDung: { vi: "Nhiệm vụ 2, hai cách nhúng, Hình 27.2; chương trình tóm tắt phản hồi; thẻ Câu trả lời; lỗi thường gặp; luyện tập, vận dụng.", en: "Task 2, two ways to embed, Figure 27.2; the response summary program; the Responses tab; common mistakes; practice and application." },
        sanPham: { vi: "Trang Góp ý có biểu mẫu hoạt động; nhận xét về thống kê thử.", en: "A Feedback page with a working form; comments on test results." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu nhúng (slide 12), chạy chương trình (slide 13), mở thẻ Câu trả lời (slide 14), lỗi (slide 15).", en: "T demonstrates embedding (slide 12), runs the program (slide 13), opens the Responses tab (slide 14) and shows mistakes (slide 15).", noi: [["Insert, Forms, choose the form, then Insert.", "Chèn, Biểu mẫu, chọn biểu mẫu, rồi Chèn."]] },
          thucHien: { vi: "HS nhúng biểu mẫu, các nhóm điền thử biểu mẫu của nhau, xem thống kê.", en: "Ss embed the form, fill in each other's forms and view the summaries.", noi: [["Most people chose the Central Highlands.", "Nhiều người chọn Tây Nguyên nhất."]] },
          baoCao: { vi: "Nhóm đọc kết quả thống kê bằng tiếng Anh.", en: "Groups read their results in English.", noi: [["The average score is 4.3 out of 5.", "Điểm trung bình 4,3 trên 5."]] },
          ketLuan: { vi: "GV nhận xét, giao luyện tập, vận dụng (slide 16).", en: "T comments and sets practice and application (slide 16).", noi: [["Use the results to improve your site.", "Dùng kết quả để cải thiện trang."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ FORM.", en: "A 6-box game; the FORM crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá FORM.", en: "Mystery box answers; the keyword FORM." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; hoàn thiện biểu mẫu; chuẩn bị Bài 28.", en: "Key points; finishing the form; preparing for Lesson 28." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 28 (slide 20).", en: "T comments and asks Ss to prepare Lesson 28 (slide 20).", noi: [["Next lesson we finish the whole website.", "Bài sau ta hoàn thiện cả trang web."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Ứng dụng tin học", en: "Topic 7. Applied informatics" },
      tieu: { vi: "Bài 27. Biểu mẫu trên trang web", en: "Lesson 27. Forms on a website" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Dự án: “Việt Nam – Vẻ đẹp tiềm ẩn” · Google Forms, Google Sites · 2 tiết", en: "Project: “Viet Nam – Hidden beauty” · Google Forms, Google Sites · 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today our website learns to listen.", "Chào cả lớp. Hôm nay trang web của ta biết lắng nghe."],
        ["Visitors will tell us what they think with a form.", "Người xem sẽ gửi ý kiến qua một biểu mẫu."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết vai trò của biểu mẫu trên trang web: thu thập thông tin, ý kiến của người xem.", en: "Know the role of a form on a website: collecting information and opinions." },
          { vi: "Tạo được biểu mẫu bằng Google Forms với các loại câu hỏi phù hợp.", en: "Create a form in Google Forms with suitable question types." },
          { vi: "Nhúng được biểu mẫu vào trang Google Sites.", en: "Embed the form in a Google Sites page." },
          { vi: "Xem được dữ liệu thống kê các câu trả lời.", en: "View the summary of the responses." }
        ] }
      ],
      giang: [["By the end, your site will have a working feedback form.", "Cuối bài, trang web của em có biểu mẫu góp ý hoạt động."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Thu thập, tổng hợp dữ liệu trực tuyến; bảo vệ dữ liệu cá nhân của người trả lời.", en: "Collect and summarise online data; protect respondents' personal data." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Có thể nhờ AI gợi ý câu hỏi khảo sát; em chọn lọc, sửa cho rõ và tôn trọng quyền riêng tư.", en: "You may ask AI to suggest survey questions; you choose, make them clear and respect privacy." }]
          ] } }
      ],
      giang: [["A good question is short and clear.", "Câu hỏi tốt thì ngắn và rõ."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["form", "/fɔːm/", "biểu mẫu"],
            ["survey", "/ˈsɜːveɪ/", "khảo sát"],
            ["response", "/rɪˈspɒns/", "câu trả lời, phản hồi"],
            ["required", "/rɪˈkwaɪəd/", "bắt buộc"],
            ["multiple choice", "/ˌmʌltɪpl ˈtʃɔɪs/", "trắc nghiệm (chọn một)"],
            ["checkbox", "/ˈtʃekbɒks/", "hộp kiểm"],
            ["linear scale", "/ˈlɪniə skeɪl/", "phạm vi tuyến tính (thang điểm)"],
            ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"]
          ] } }
      ],
      tu: [["response", "/rɪˈspɒns/", "câu trả lời, phản hồi"], ["linear scale", "/ˈlɪniə skeɪl/", "phạm vi tuyến tính (thang điểm)"]],
      giang: [["Each submitted form is one response.", "Mỗi lượt gửi biểu mẫu là một câu trả lời."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Làm sao biết người xem nghĩ gì?", en: "How do we know what visitors think?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Nhóm làm trang “Việt Nam – Vẻ đẹp tiềm ẩn” muốn biết người xem thích vùng miền nào, đánh giá trang web ra sao và có góp ý gì. Làm thế nào để thu thập ý kiến ngay trên trang web và tổng hợp nhanh?", en: "The Viet Nam site group wants to know which region visitors like, how they rate the site and what they suggest. How can they collect opinions on the site and summarise them quickly?" } }],
          [{ hoi: { cau: { vi: "Cách nào nhanh và tự tổng hợp được?", en: "Which way is quick and summarises itself?" }, chon: [{ vi: "Ghi email, người xem viết thư", en: "Show an email address for letters" }, { vi: "Đặt biểu mẫu Google Forms trên trang", en: "Put a Google form on the site" }, { vi: "Hỏi từng người qua điện thoại", en: "Phone each person" }], dung: 1, giai: { vi: "Biểu mẫu Google Forms đặt trên trang bằng Chèn → Biểu mẫu; câu trả lời tự tổng hợp thành biểu đồ và có thể chuyển sang Google Trang tính.", en: "A Google form goes on the page with Insert → Forms; responses become charts automatically and can go to Google Sheets." } } }]
        ] }
      ],
      giang: [["You have filled in online forms before. Where?", "Em đã từng điền biểu mẫu trực tuyến. Ở đâu?"]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["Trả lời ngắn", "họ tên, lớp, email"],
          ["Đoạn", "góp ý dài"],
          ["Trắc nghiệm", "chọn đúng một lựa chọn"],
          ["Hộp kiểm", "chọn một hoặc nhiều lựa chọn"],
          ["Phạm vi tuyến tính", "chấm điểm từ 1 đến 5"],
          ["Menu thả xuống", "chọn trong danh sách dài"]
        ] } }
      ],
      giang: [["Match each question type with its use.", "Ghép mỗi loại câu hỏi với công dụng."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Chuẩn bị biểu mẫu", en: "Period 1 · 1. Planning a form" },
      tieu: { vi: "Mục đích và nội dung câu hỏi", en: "Purpose and questions" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Biểu mẫu** là nơi người xem nhập hoặc chọn thông tin để gửi về chủ trang: đăng kí, khảo sát, góp ý, đặt hàng, liên hệ...", en: "A **form** is where visitors type or choose information to send to the site owner: sign-ups, surveys, feedback, orders, contact..." } },
          { ds: [
            { vi: "**Mục đích:** thu thập thông tin gì, để làm gì.", en: "**Purpose:** what information, and why." },
            { vi: "**Nội dung:** danh sách câu hỏi và kiểu câu trả lời; chỉ hỏi những gì thật cần.", en: "**Content:** the questions and answer types; ask only what you really need." }
          ] }],
          [{ p: { vi: "**Nhiệm vụ 1.** Thiết kế biểu mẫu “Góp ý về trang web”:", en: "**Task 1.** Design a “Website feedback” form:" } },
          { so: [
            { vi: "Họ và tên (không bắt buộc).", en: "Your name (optional)." },
            { vi: "Vùng miền bạn thích nhất (chọn một trong sáu).", en: "Your favourite region (one of six)." },
            { vi: "Tư liệu muốn bổ sung: ảnh, video, bản đồ, bài viết (chọn nhiều).", en: "Media to add: photos, videos, maps, articles (choose many)." },
            { vi: "Điểm đánh giá trang web từ 1 đến 5.", en: "Your score for the site from 1 to 5." },
            { vi: "Góp ý khác (trả lời dài).", en: "Other ideas (long answer)." }
          ] }]
        ] }
      ],
      giang: [["Plan on paper first: purpose, then questions.", "Lên kế hoạch trên giấy trước: mục đích, rồi câu hỏi."]],
      lenh: [["Write the five questions in English.", "Viết năm câu hỏi bằng tiếng Anh."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Giao diện Google Forms", en: "Period 1 · 2. The Google Forms window" },
      tieu: { vi: "Cửa sổ soạn biểu mẫu", en: "The form editor window" },
      khoi: [
        { cot: [
          [{ p: { vi: "Mở **forms.google.com** (hoặc Drive → Mới → Google Biểu mẫu); chọn biểu mẫu trống hoặc một mẫu có sẵn.", en: "Open **forms.google.com** (or Drive → New → Google Forms); choose a blank form or a template." } },
          { bang: {
            dau: [{ vi: "Thành phần", en: "Part" }, { vi: "Chức năng", en: "Use" }],
            hang: [
              [{ vi: "Thẻ Câu hỏi, Câu trả lời, Cài đặt", en: "Questions, Responses, Settings tabs" }, { vi: "Soạn câu hỏi; xem câu trả lời; thiết lập cách thu thập", en: "Write questions; see responses; set how answers are collected" }],
              [{ vi: "Ô tiêu đề và mô tả", en: "Title and description" }, { vi: "Tên biểu mẫu, lời giới thiệu ngắn", en: "The form name and a short intro" }],
              [{ vi: "Thanh công cụ bên phải", en: "Right toolbar" }, { vi: "Thêm câu hỏi, tiêu đề, hình, video, phần", en: "Add a question, title, image, video or section" }],
              [{ vi: "Bảng màu", en: "Palette icon" }, { vi: "Tuỳ chỉnh màu, phông, ảnh đầu", en: "Customise colours, fonts and header image" }],
              [{ vi: "Con mắt, nút Gửi", en: "Eye icon, Send button" }, { vi: "Xem trước; lấy liên kết, mã nhúng, gửi email", en: "Preview; get a link, embed code or send by email" }]
            ] } }],
          [{ hinh: "tin12-bai27/tin12-h27-1.svg", alt: "Cửa sổ soạn biểu mẫu Google Forms", chu: { vi: "Hình 27.1. Cửa sổ soạn biểu mẫu Google Forms", en: "Figure 27.1. The Google Forms editor window" } }]
        ] }
      ],
      giang: [["Forms are saved in your Google Drive automatically.", "Biểu mẫu tự lưu trong Google Drive của em."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 3. Tạo biểu mẫu mới", en: "Period 1 · 3. Creating a new form" },
      tieu: { vi: "Bốn bước và các loại câu hỏi", en: "Four steps and the question types" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Biểu mẫu trống**; gõ tiêu đề và mô tả.", en: "**Blank form**; type the title and description." },
            { vi: "Gõ câu hỏi, chọn loại ở hộp bên phải, nhập lựa chọn; bật **Bắt buộc** nếu cần.", en: "Type the question, choose its type on the right and add options; switch on **Required** if needed." },
            { vi: "**Thêm câu hỏi** (dấu +); Nhân bản để sao chép, thùng rác để xoá.", en: "**Add question** (the + sign); Duplicate to copy, the bin to delete." },
            { vi: "Bảng màu để tuỳ chỉnh giao diện; **Xem trước** để thử điền.", en: "The palette to customise; **Preview** to try it." }
          ] }],
          [{ bang: {
            dau: [{ vi: "Loại câu hỏi", en: "Type" }, { vi: "Dùng cho", en: "Used for" }],
            hang: [
              [{ vi: "Trả lời ngắn / Đoạn", en: "Short answer / Paragraph" }, { vi: "Họ tên / góp ý dài", en: "Name / long ideas" }],
              [{ vi: "Trắc nghiệm", en: "Multiple choice" }, { vi: "Chọn đúng một: vùng thích nhất", en: "Exactly one: favourite region" }],
              [{ vi: "Hộp kiểm", en: "Checkboxes" }, { vi: "Chọn nhiều: tư liệu muốn thêm", en: "Many: media to add" }],
              [{ vi: "Menu thả xuống", en: "Drop-down" }, { vi: "Danh sách dài: tỉnh, thành phố", en: "Long lists: provinces" }],
              [{ vi: "Phạm vi tuyến tính", en: "Linear scale" }, { vi: "Thang điểm 1–5", en: "A 1–5 score" }],
              [{ vi: "Lưới trắc nghiệm, lưới hộp kiểm", en: "Multiple choice grid, checkbox grid" }, { vi: "Nhiều tiêu chí cùng lúc", en: "Several criteria at once" }],
              [{ vi: "Ngày, Giờ / Tải tệp lên", en: "Date, Time / File upload" }, { vi: "Ngày tham quan / gửi ảnh (cần đăng nhập)", en: "Visit date / send a photo (sign-in needed)" }]
            ] } }]
        ] }
      ],
      giang: [["The type decides how people answer.", "Loại câu hỏi quyết định cách người xem trả lời."]],
      hoiGV: [["Which of the five questions should be required?", "Câu nào trong năm câu nên bắt buộc?", "Câu 2 (vùng miền) và câu 4 (điểm) – thông tin cần để thống kê."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Chọn loại câu hỏi (Python)", en: "Choosing question types (Python)" },
      khoi: [
        { p: { vi: "Gõ từng câu hỏi theo dạng `câu hỏi: kiểu trả lời`, cách nhau dấu chấm phẩy; kiểu là short, long, one, many, list, scale, grid, date hoặc file. Chương trình gợi ý loại câu hỏi Google Forms và nhắc khi hỏi thông tin cá nhân không cần thiết.", en: "Type each question as `question: answer kind`, separated by semicolons; the kind is short, long, one, many, list, scale, grid, date or file. The program suggests the Google Forms type and warns about unneeded personal details." } },
        { py: "# Choose a Google Forms question type for each question\ntypes = {\n    \"short\": \"Short answer\",\n    \"long\": \"Paragraph\",\n    \"one\": \"Multiple choice\",\n    \"many\": \"Checkboxes\",\n    \"list\": \"Drop-down\",\n    \"scale\": \"Linear scale\",\n    \"grid\": \"Multiple choice grid\",\n    \"date\": \"Date\",\n    \"file\": \"File upload\",\n}\nprivate = [\"phone\", \"address\", \"password\", \"id number\", \"birthday\"]\nline = input(\"question: answer kind (short/long/one/many/list/scale/grid/date/file); ... \")\nn = 0\nfor part in line.split(\";\"):\n    if \":\" not in part:\n        continue\n    q, kind = [x.strip() for x in part.rsplit(\":\", 1)]\n    n += 1\n    t = types.get(kind.lower(), \"?? unknown kind\")\n    print(str(n) + \". \" + q + \" -> \" + t)\n    low = q.lower()\n    for word in private:\n        if word in low:\n            if word == \"password\":\n                print(\"   STOP: a feedback form never asks for a password.\")\n            else:\n                print(\"   Think again: is this personal detail really needed?\")\n    if kind.lower() == \"file\":\n        print(\"   Note: people must sign in to Google to upload files.\")\nprint(\"Questions:\", n, \"- make only the questions you really need Required.\")", vao: "Your name: short; Favourite region: one; Media to add: many; Score for the site: scale; Other ideas: long; Phone number: short; Password: short" },
        { p: { vi: "Xoá hai câu bị nhắc rồi chạy lại.", en: "Remove the two flagged questions and run it again." } }
      ],
      giang: [["A feedback form never needs a password.", "Biểu mẫu góp ý không bao giờ cần mật khẩu."]],
      lenh: [["Check your group's questions with the program.", "Kiểm tra câu hỏi của nhóm bằng chương trình."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Câu hỏi tư liệu muốn bổ sung (chọn nhiều) nên dùng Trắc nghiệm.", en: "The media question (choose many) should use multiple choice.", dung: false, giai: { vi: "Trắc nghiệm chỉ chọn được một; chọn nhiều phải dùng Hộp kiểm.", en: "Multiple choice allows only one; choosing many needs checkboxes." } },
          { vi: "Bật Bắt buộc thì người xem phải trả lời câu đó mới gửi được.", en: "With Required on, people must answer that question to submit.", dung: true },
          { vi: "Nên bật Bắt buộc cho mọi câu, kể cả họ tên.", en: "Every question, even the name, should be required.", dung: false, giai: { vi: "Chỉ bắt buộc câu thật cần; nhiều người bỏ dở nếu phải khai tên.", en: "Only the questions you need; many people stop if they must give their name." } },
          { vi: "Biểu mẫu tạo xong tự lưu trong Google Drive.", en: "A new form is saved in Google Drive automatically.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 4. Nhúng biểu mẫu vào trang web", en: "Period 2 · 4. Embedding the form in the site" },
      tieu: { vi: "Nhiệm vụ 2: biểu mẫu trên trang Góp ý", en: "Task 2: the form on the Feedback page" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Cách 1 – lệnh Biểu mẫu:** mở trang Góp ý → **Chèn → Biểu mẫu** → chọn biểu mẫu → **Chèn**; kéo khung cho đủ cao; Xem trước để thử gửi.", en: "**Way 1 – the Forms command:** open the Feedback page → **Insert → Forms** → choose the form → **Insert**; drag the frame tall enough; Preview to test." } },
          { p: { vi: "**Cách 2 – mã nhúng:** Google Forms → **Gửi** → biểu tượng **< >** → sao chép mã; Google Sites → Chèn → Nhúng → Nhúng mã → dán → Tiếp theo → Chèn. Mã là một thẻ iframe (Bài 11):", en: "**Way 2 – embed code:** Google Forms → **Send** → the **< >** icon → copy the code; Google Sites → Insert → Embed → Embed code → paste → Next → Insert. The code is an iframe tag (Lesson 11):" } },
          { ma: "<iframe src=\"https://docs.google.com/forms/d/e/FORM-ID/viewform?embedded=true\"\n        width=\"640\" height=\"900\" frameborder=\"0\">Loading...</iframe>" }],
          [{ hinh: "tin12-bai27/tin12-h27-2.svg", alt: "Từ tạo biểu mẫu đến thu thập câu trả lời", chu: { vi: "Hình 27.2. Từ tạo biểu mẫu đến thu thập câu trả lời", en: "Figure 27.2. From creating a form to collecting responses" } },
          { p: { vi: "FORM-ID là chuỗi riêng của mỗi biểu mẫu; em sao chép nguyên mã, không gõ tay.", en: "FORM-ID is each form's own code; copy the whole code, do not type it." } }]
        ] }
      ],
      giang: [["Way one is easier; way two works on any website.", "Cách một dễ hơn; cách hai dùng được trên mọi trang web."]],
      lenh: [["Put your form on the Feedback page and test it.", "Đưa biểu mẫu vào trang Góp ý và thử gửi."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Tóm tắt câu trả lời (Python)", en: "Summarising responses (Python)" },
      khoi: [
        { p: { vi: "Gõ các vùng miền người xem chọn, cách nhau dấu phẩy, dấu `|`, rồi các điểm từ 1 đến 5. Chương trình đếm, tính phần trăm, vẽ biểu đồ bằng dấu `#` và tính điểm trung bình – giống thẻ Câu trả lời → Tóm tắt.", en: "Type the regions visitors chose, separated by commas, a `|`, then the scores from 1 to 5. The program counts, finds percentages, draws `#` bar charts and the average score – like Responses → Summary." } },
        { py: "# Summary of responses, like the Responses tab of Google Forms\nline = input(\"Favourite regions, ... | scores 1-5 ... \")\nif \"|\" not in line:\n    print(\"Example: Highlands, Mekong Delta | 5 4\")\nelse:\n    left, right = line.split(\"|\", 1)\n    votes = [v.strip() for v in left.split(\",\") if v.strip()]\n    counts = {}\n    for v in votes:\n        counts[v] = counts.get(v, 0) + 1\n    print(\"Favourite region (\" + str(len(votes)) + \" responses)\")\n    for name, c in sorted(counts.items(), key=lambda x: -x[1]):\n        pct = round(100 * c / len(votes))\n        print(\"  \" + name.ljust(15) + \"#\" * c + \" \" + str(c) + \" (\" + str(pct) + \"%)\")\n    scores = [int(s) for s in right.split() if s.isdigit() and 1 <= int(s) <= 5]\n    if scores:\n        print(\"Score: average\", round(sum(scores) / len(scores), 1), \"from\", len(scores), \"responses\")\n        for k in range(5, 0, -1):\n            print(\"  \" + str(k) + \": \" + \"#\" * scores.count(k))", vao: "Highlands, Central Coast, Highlands, Mekong Delta, Highlands, Central Coast, North East | 5 4 4 3 5 5 4" },
        { p: { vi: "Nhập câu trả lời thật của lớp và đọc kết quả bằng tiếng Anh.", en: "Enter your class's real answers and read the results in English." } }
      ],
      giang: [["Google Forms draws these charts for you.", "Google Forms tự vẽ các biểu đồ này cho em."]],
      lenh: [["Say one sentence about the results.", "Nói một câu về kết quả."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 5. Xem thống kê phản hồi", en: "Period 2 · 5. Viewing the responses" },
      tieu: { vi: "Thẻ Câu trả lời của Google Forms", en: "The Responses tab of Google Forms" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mục", en: "Item" }, { vi: "Cho em xem", en: "Shows you" }],
          hang: [
            [{ vi: "Tóm tắt", en: "Summary" }, { vi: "Biểu đồ tròn (trắc nghiệm), biểu đồ cột (hộp kiểm, thang điểm), danh sách câu trả lời chữ", en: "Pie charts (multiple choice), bar charts (checkboxes, scales), lists of text answers" }],
            [{ vi: "Câu hỏi", en: "Question" }, { vi: "Mọi câu trả lời của một câu hỏi", en: "All answers to one question" }],
            [{ vi: "Cá nhân", en: "Individual" }, { vi: "Từng lượt trả lời", en: "One response at a time" }],
            [{ vi: "Liên kết với Trang tính", en: "Link to Sheets" }, { vi: "Bảng tính: mỗi lượt một hàng, mỗi câu hỏi một cột; lọc, sắp xếp, tính toán", en: "A sheet: one row per response, one column per question; filter, sort, calculate" }],
            [{ vi: "Chấp nhận phản hồi", en: "Accepting responses" }, { vi: "Tắt khi muốn dừng nhận câu trả lời", en: "Switch off to stop collecting" }]
          ] } },
        { p: { vi: "Biểu mẫu đã nhúng luôn hiển thị phiên bản mới nhất: sửa trong Google Forms, không cần chèn lại.", en: "An embedded form always shows the latest version: edit it in Google Forms, no need to insert it again." } }
      ],
      giang: [["Read the charts, then decide how to improve the site.", "Đọc biểu đồ rồi quyết định cải thiện trang thế nào."]],
      hoiGV: [["Where do you calculate more with the answers?", "Muốn tính toán thêm trên câu trả lời thì làm ở đâu?", "Liên kết với Trang tính rồi dùng hàm, lọc, sắp xếp trong bảng tính."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Lỗi thường gặp", en: "Period 2 · Common mistakes" },
      tieu: { vi: "Lỗi thường gặp và cách khắc phục", en: "Common mistakes and fixes" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Mistake" }, { vi: "Cách khắc phục", en: "Fix" }],
          hang: [
            [{ vi: "Dùng Trắc nghiệm cho câu chọn nhiều", en: "Multiple choice for a choose-many question" }, { vi: "Dùng Hộp kiểm", en: "Use checkboxes" }],
            [{ vi: "Bắt buộc mọi câu, kể cả họ tên", en: "Every question required, even the name" }, { vi: "Chỉ bắt buộc câu thật cần", en: "Require only what you need" }],
            [{ vi: "Hỏi số điện thoại, địa chỉ nhà, mật khẩu", en: "Asking for phone, home address, password" }, { vi: "Bỏ đi; tôn trọng quyền riêng tư, không bao giờ hỏi mật khẩu", en: "Remove them; respect privacy, never ask for a password" }],
            [{ vi: "Sửa biểu mẫu rồi chèn lại vào trang", en: "Inserting the form again after editing" }, { vi: "Không cần: biểu mẫu nhúng tự cập nhật", en: "Not needed: the embedded form updates itself" }],
            [{ vi: "Khung quá thấp, không thấy nút Gửi", en: "The frame is too short; no Submit button" }, { vi: "Kéo khung cao hơn hoặc tăng height", en: "Make the frame taller or increase height" }]
          ] } }
      ],
      giang: [["Fill in your own form before you share it.", "Tự điền thử biểu mẫu trước khi chia sẻ."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Mẫu có sẵn và biểu mẫu của em", en: "Templates and your own form" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** xem các mẫu Thông tin liên hệ, Phản hồi sự kiện, Lời mời dự tiệc, Đơn đặt hàng; nhận xét mỗi mẫu dùng cho mục đích gì, gồm những loại câu hỏi nào.", en: "**Practice:** look at the Contact information, Event feedback, Party invite and Order form templates; say what each is for and which question types it uses." } }],
          [{ p: { vi: "**Vận dụng:** tạo biểu mẫu góp ý cho trang “Những bài ca đi cùng năm tháng”: ca khúc yêu thích (menu thả xuống), giai đoạn muốn bổ sung (hộp kiểm), đánh giá âm thanh – hình ảnh – bài viết (lưới), mức hài lòng 1–5 (bắt buộc), đề xuất (đoạn); nhúng vào trang Góp ý, xuất bản lại.", en: "**Application:** make a feedback form for “Songs through the years”: favourite song (drop-down), periods to add (checkboxes), sound – pictures – articles rating (grid), satisfaction 1–5 (required), suggestions (paragraph); embed it on a Feedback page and publish again." } }]
        ] }
      ],
      giang: [["Templates save time; change them to fit your site.", "Mẫu có sẵn giúp nhanh; sửa lại cho hợp trang của em."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Biểu mẫu trên trang web dùng để làm gì?", en: "What is a form on a website for?" }, dap: { vi: "Thu thập thông tin, ý kiến của người xem.", en: "Collecting information and opinions from visitors." } },
          { cau: { vi: "Chấm điểm trang web từ 1 đến 5 dùng loại câu hỏi nào?", en: "Which type lets people score the site from 1 to 5?" }, chon: [{ vi: "Đoạn", en: "Paragraph" }, { vi: "Phạm vi tuyến tính", en: "Linear scale" }, { vi: "Hộp kiểm", en: "Checkboxes" }], dung: 1, dap: { vi: "Phạm vi tuyến tính.", en: "Linear scale." } },
          { cau: { vi: "Kể ba thẻ của cửa sổ soạn biểu mẫu.", en: "Name the three tabs of the form editor." }, dap: { vi: "Câu hỏi, Câu trả lời, Cài đặt.", en: "Questions, Responses, Settings." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Nêu hai cách đưa biểu mẫu vào trang Google Sites.", en: "Name two ways to put a form on a Google Sites page." }, dap: { vi: "Chèn → Biểu mẫu; hoặc mã nhúng từ nút Gửi → < > rồi Chèn → Nhúng.", en: "Insert → Forms; or the embed code from Send → < >, then Insert → Embed." } },
          { cau: { vi: "Muốn tính toán thêm trên câu trả lời thì làm gì?", en: "How do you do more calculations with the answers?" }, dap: { vi: "Liên kết với Trang tính.", en: "Link to Sheets." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "FORM", hang: [
          { dap: "FILE", vt: 0, goiY: { vi: "Loại câu hỏi “Tải … lên”.", en: "The “… upload” question type." } },
          { dap: "SHORT", vt: 2, goiY: { vi: "… answer: trả lời một dòng.", en: "… answer: a one-line answer." } },
          { dap: "REQUIRED", vt: 0, goiY: { vi: "Công tắc buộc phải trả lời.", en: "The switch that makes an answer compulsory." } },
          { dap: "EMBED", vt: 1, goiY: { vi: "Đưa biểu mẫu vào trang bằng mã.", en: "Put the form on a page with code." } }
        ], loiKet: { vi: "FORM – biểu mẫu giúp trang web lắng nghe người xem.", en: "FORM – a form helps a website listen to visitors." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Biểu mẫu thu thập thông tin, ý kiến của người xem; trước khi tạo cần xác định mục đích và nội dung câu hỏi.", en: "A form collects visitors' information and opinions; plan its purpose and questions first." },
          { vi: "Google Forms: tiêu đề, mô tả; mỗi câu chọn loại phù hợp; bật Bắt buộc khi cần.", en: "Google Forms: title and description; a suitable type for each question; Required when needed." },
          { vi: "Nhúng: Chèn → Biểu mẫu, hoặc mã nhúng; xem phản hồi ở thẻ Câu trả lời, liên kết với Trang tính.", en: "Embed: Insert → Forms, or the embed code; see responses in the Responses tab and link to Sheets." }
        ] },
        { so: [
          { vi: "Hoàn thiện biểu mẫu góp ý trên trang của nhóm; mời ba người điền thử.", en: "Finish the feedback form on your group site; ask three people to try it." },
          { vi: "Làm bài Vận dụng “Những bài ca đi cùng năm tháng”.", en: "Do the application “Songs through the years”." },
          { vi: "Chuẩn bị Bài 28. Thực hành tổng hợp.", en: "Prepare for Lesson 28. Final practice." }
        ] }
      ],
      giang: [["Next lesson, we finish and publish the whole site.", "Bài sau, ta hoàn thiện và xuất bản cả trang web."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 28. Thực hành tổng hợp.", en: "See you in Lesson 28. Final practice." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["How can the site owner learn what visitors think?", "Chủ trang web biết ý kiến người xem bằng cách nào?", "By putting a feedback form on the site."]]}, "7": {"t": [["form", "/fɔːm/", "biểu mẫu"], ["survey", "/ˈsɜːveɪ/", "khảo sát"]]}, "8": {"l": [["Open forms.google.com and choose a blank form.", "Mở forms.google.com và chọn biểu mẫu trống."]]}, "9": {"t": [["multiple choice", "/ˌmʌltɪpl ˈtʃɔɪs/", "trắc nghiệm chọn một"], ["checkboxes", "/ˈtʃekbɒksɪz/", "hộp kiểm (chọn nhiều)"], ["required", "/rɪˈkwaɪəd/", "bắt buộc"]]}, "10": {"q": [["Which question type lets people score from 1 to 5?", "Kiểu câu hỏi nào cho chấm điểm từ 1 đến 5?", "Linear scale."]]}, "11": {"l": [["Write T or F on your mini whiteboard.", "Viết T hoặc F lên bảng con."]]}, "12": {"g": [["Open the Feedback page, choose Insert, then Forms, and pick your form.", "Mở trang Góp ý, chọn Insert, rồi Forms và chọn biểu mẫu."]]}, "14": {"t": [["response", "/rɪˈspɒns/", "câu trả lời"], ["summary", "/ˈsʌməri/", "tóm tắt"]]}, "15": {"m": "Nhắc HS không hỏi thông tin cá nhân không cần thiết (số điện thoại, địa chỉ nhà) trong biểu mẫu."}, "19": {"m": "Mời HS đọc một câu hỏi trong biểu mẫu của nhóm bằng tiếng Anh và nói kiểu câu hỏi đã chọn."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
