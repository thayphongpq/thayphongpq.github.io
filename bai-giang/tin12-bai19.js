/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 19. Dịch vụ sửa chữa và bảo trì máy tính · Chủ đề 5. Hướng nghiệp với tin học · 2 tiết
   Nguồn: trang tóm tắt tin-hoc/tin12-bai19.html (theo SGK Tin học 12 KNTT và bài giảng của thầy).
   Chưa đối chiếu với tệp PowerPoint Bài 19 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   slide AI là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải; danh sách ngành học theo trang tóm tắt, thầy đối chiếu với các trường trong tỉnh.
   Hai chương trình Python tự viết, chỉ để minh hoạ: phân loại sự cố theo nhóm công việc ở Bảng 19.1 (tìm từ khoá tiếng Anh);
   so khớp kĩ năng của em với yêu cầu một tin tuyển dụng.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai19/. */
window.BAI_GIANG = {
  ma: "tin12-bai19",
  tieuDe: { vi: "Bài 19. Dịch vụ sửa chữa và bảo trì máy tính", en: "Lesson 19. Computer repair and maintenance services" },
  tomTat: "../tin-hoc/tin12-bai19.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 công việc, kiến thức và kĩ năng của nghề; tiết 2 nhu cầu nhân lực, ngành học, luyện tập (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Máy tính nối Internet; ti vi (hoặc máy chiếu); nếu có: một máy cũ đã tháo vỏ, RAM, ổ cứng, quạt để HS quan sát; bài giảng song ngữ này.", en: "A computer with Internet; TV (or projector); if possible an old opened computer, RAM, a hard drive and a fan for Ss to look at; this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 19 (Phụ lục 2, 3); vài tin tuyển dụng in sẵn.", en: "The vocabulary handout and Worksheet 19 (Appendices 2 and 3); some printed job ads." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Hỏi người thân hoặc cửa hàng gần nhà về một lần sửa máy tính.", en: "Ask a relative or a nearby shop about a computer repair." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: tên công việc và kĩ năng (repair, maintenance, upgrade, technical support) là tiếng Anh; HS đọc tin tuyển dụng ngắn bằng tiếng Anh; bảng từ (slide 4), Worksheet 19. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên công việc bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: job and skill names (repair, maintenance, upgrade, technical support) are English; Ss read short English job ads; word list (slide 4), Worksheet 19. New classes: Level 2 – teach in Vietnamese and read job names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 19; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "repair", am: "/rɪˈpeə/", nghia: "sửa chữa", cau: "We repair computers that have stopped working." },
        { tu: "maintenance", am: "/ˈmeɪntənəns/", nghia: "bảo trì", cau: "Regular maintenance keeps a computer running well." },
        { tu: "technician", am: "/tekˈnɪʃn/", nghia: "kĩ thuật viên", cau: "The technician replaced the fan." },
        { tu: "upgrade", am: "/ˌʌpˈɡreɪd/", nghia: "nâng cấp", cau: "We upgraded the hard drive to an SSD." },
        { tu: "recover", am: "/rɪˈkʌvə/", nghia: "khôi phục", cau: "She recovered the deleted file." },
        { tu: "malware", am: "/ˈmælweə/", nghia: "phần mềm độc hại", cau: "The scan removed the malware." },
        { tu: "troubleshoot", am: "/ˈtrʌblʃuːt/", nghia: "khắc phục sự cố", cau: "He troubleshoots network problems." },
        { tu: "technical support", am: "/ˈteknɪkl səˈpɔːt/", nghia: "hỗ trợ kĩ thuật", cau: "Technical support can help you remotely." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả công việc", en: "Describing a job" }, mau: ["A computer technician repairs and maintains hardware.", "She installs and updates software."] },
          { chucNang: { vi: "So sánh sửa chữa và bảo trì", en: "Comparing repair and maintenance" }, mau: ["Repair happens after a fault, but maintenance happens regularly.", "Maintenance prevents problems."] },
          { chucNang: { vi: "Nói về kĩ năng của bản thân", en: "Talking about your own skills" }, mau: ["I can install Windows, but I need to learn networking.", "I want to study computer engineering."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tin tuyển dụng, mô tả sự cố và trình bày báo cáo hướng nghiệp.", en: "Ss use English when they read job ads, describe faults and present their career reports." }
      },
      c4: {
        content: { vi: "Vai trò, công việc chính, kiến thức và kĩ năng của nghề sửa chữa, bảo trì máy tính; nhu cầu nhân lực; nhóm nghề và ngành học liên quan.", en: "The role, main jobs, knowledge and skills of computer repair and maintenance; the demand for workers; related jobs and study programmes." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả công việc, so sánh và nói về kĩ năng của mình.", en: "Use the frames in b) to describe jobs, compare and talk about your own skills." },
        cognition: { vi: "Phân loại sự cố theo nhóm công việc; so sánh yêu cầu tuyển dụng với bản thân.", en: "Sort faults into job groups; compare job requirements with yourself." },
        culture: { vi: "Đạo đức nghề nghiệp: trung thực, giữ bí mật dữ liệu khách hàng; cảnh giác lừa đảo giả danh hỗ trợ kĩ thuật.", en: "Work ethics: honesty and keeping customer data private; watching out for fake tech-support scams." }
      },
      phieu: {
        tomTat: [
          "Repair fixes a computer after a fault; maintenance is done regularly to prevent faults.",
          "Main jobs: hardware repair, software install and update, upgrades, data recovery, troubleshooting, malware protection, advice, user guidance, technical support.",
          "Knowledge: hardware, software and networks. Skills: learning, problem solving, communication, time management.",
          "Demand is rising because of more digital devices, fast-changing technology and remote support."
        ],
        viDu: {
          de: "A customer says: \"My laptop is slow and it gets very hot.\" Which jobs are needed?",
          buoc: [
            "Step 1 – Find the key words: slow, hot.",
            "Step 2 – Hot: clean and check the fan (hardware maintenance). Slow: check software, maybe upgrade to an SSD.",
            "Step 3 – Back up the data before any big change and explain the price honestly."
          ]
        },
        cau: [
          { loai: "chon", de: "Which job is maintenance, not repair?", chon: ["Replacing a broken hard drive", "Cleaning the fan every six months", "Fixing a computer that will not start", "Recovering a deleted file"], dung: 1, dap: "B. Cleaning the fan every six months." },
          { loai: "ghep", de: "Match each problem with the job it needs.", cap: [["Lots of pop-up ads", "malware protection"], ["A deleted homework file", "data recovery"], ["No Internet connection", "network troubleshooting"], ["The computer is too slow", "upgrade"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "You should back up data before reinstalling the operating system.", dung: true }, { en: "A technician may copy a customer's photos for fun.", dung: false }, { en: "Remote support creates new jobs.", dung: true }, { en: "You can open the case while the power is on.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "An ad lists 5 skills and you have 3. What is your match?", dap: "3 / 5 = 60%." },
          { loai: "giaiThich", de: "Explain in English why companies pay for regular maintenance.", dap: "A broken computer can stop work and lose data; regular maintenance finds problems early and costs less than a sudden failure." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 19; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Trình bày được vai trò và công việc chính của nghề.", en: "Explains the role and main jobs of the career." },
          { vi: "Nêu được kiến thức, kĩ năng cần có.", en: "States the knowledge and skills needed." },
          { vi: "Nêu được nhu cầu nhân lực và ngành học liên quan.", en: "States the demand for workers and related study programmes." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng maintenance, technician, troubleshoot.", en: "Reads maintenance, technician and troubleshoot correctly." },
          { vi: "So sánh bằng but; nói về bản thân bằng I can, I need to.", en: "Compares with but; talks about themselves with I can and I need to." }
        ],
        exit: [
          { vi: "Nêu một điểm khác nhau giữa sửa chữa và bảo trì.", en: "Give one difference between repair and maintenance." },
          { vi: "Kể ba công việc chính của nghề.", en: "Name three main jobs of the career." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: vì sao trả tiền bảo trì khi máy chưa hỏng?", en: "Warm-up: why pay for maintenance before a fault?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy giá trị của dịch vụ bảo trì.", en: "Know the objectives; meet the key words; see the value of maintenance services." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Why pay for maintenance if nothing is broken?", "Vì sao trả tiền bảo trì khi chưa có gì hỏng?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["Prevention is cheaper than repair.", "Phòng ngừa rẻ hơn sửa chữa."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["A broken computer stops the work.", "Máy hỏng thì công việc dừng lại."]] },
          ketLuan: { vi: "GV chốt và dẫn vào nghề sửa chữa, bảo trì máy tính.", en: "T sums up and leads in to the career.", noi: [["Today we explore this career.", "Hôm nay ta tìm hiểu nghề này."]] }
        } },
      { ten: { vi: "Vai trò, công việc, kiến thức và kĩ năng", en: "Role, jobs, knowledge and skills" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Phân biệt sửa chữa và bảo trì; nêu công việc chính, kiến thức và kĩ năng.", en: "Tell repair from maintenance; state the main jobs, knowledge and skills." },
        noiDung: { vi: "Vai trò; Bảng 19.1 và Hình 19.1; hoạt động thảo luận; Hình 19.2; chương trình phân loại sự cố.", en: "The role; Table 19.1 and Figure 19.1; the discussion activity; Figure 19.2; the fault-sorting program." },
        sanPham: { vi: "Sơ đồ công việc – kiến thức – kĩ năng của nhóm.", en: "Each group's jobs – knowledge – skills map." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng vai trò (slide 7), Bảng 19.1 (slide 8), nêu hoạt động thảo luận (slide 9), chạy chương trình (slide 10).", en: "T explains the role (slide 7) and Table 19.1 (slide 8), sets the discussion (slide 9) and runs the program (slide 10).", noi: [["Which knowledge does each job need?", "Mỗi công việc cần kiến thức gì?"]] },
          thucHien: { vi: "Nhóm thảo luận, mô tả sự cố bằng tiếng Anh cho chương trình.", en: "Groups discuss and describe faults in English for the program.", noi: [["Pop-up ads mean malware.", "Quảng cáo bật lên nghĩa là có mã độc."]] },
          baoCao: { vi: "Nhóm trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present; the class plays true/false (slide 11).", noi: [["A technician needs hardware, software and network knowledge.", "Kĩ thuật viên cần kiến thức phần cứng, phần mềm và mạng."]] },
          ketLuan: { vi: "GV chốt chín nhóm công việc và yêu cầu nghề.", en: "T sums up the nine job groups and the requirements.", noi: [["Skills matter as much as knowledge.", "Kĩ năng quan trọng không kém kiến thức."]] }
        } },
      { ten: { vi: "Nhu cầu nhân lực, ngành học và luyện tập", en: "Demand, study programmes and practice" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Giải thích nhu cầu nhân lực; nêu nhóm nghề, ngành học; đọc tin tuyển dụng.", en: "Explain the demand; state related jobs and programmes; read job ads." },
        noiDung: { vi: "Nhu cầu nhân lực; chương trình so khớp kĩ năng; nhóm nghề, ngành học, nơi làm việc; an toàn và đạo đức; luyện tập, vận dụng.", en: "Demand; the skill-matching program; jobs, programmes and workplaces; safety and ethics; practice and application." },
        sanPham: { vi: "Bảng so sánh tin tuyển dụng; dàn ý báo cáo hướng nghiệp.", en: "A job ad comparison table; a career report outline." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng nhu cầu nhân lực (slide 12), chạy chương trình (slide 13), giới thiệu ngành học (slide 14), an toàn (slide 15), giao luyện tập (slide 16).", en: "T explains the demand (slide 12), runs the program (slide 13), introduces the programmes (slide 14) and safety (slide 15) and sets the practice (slide 16).", noi: [["Compare the ad with what you can do.", "So sánh tin tuyển dụng với những gì em làm được."]] },
          thucHien: { vi: "Nhóm đọc tin tuyển dụng, lập bảng so sánh.", en: "Groups read job ads and make a comparison table.", noi: [["The big company wants English documents.", "Công ti lớn yêu cầu đọc tài liệu tiếng Anh."]] },
          baoCao: { vi: "Vài nhóm trình bày.", en: "Some groups present.", noi: [["A small shop needs practical skills.", "Cửa hàng nhỏ cần kĩ năng thực hành."]] },
          ketLuan: { vi: "GV chốt khác biệt giữa kĩ thuật viên và kĩ sư.", en: "T sums up how technicians and engineers differ.", noi: [["Choose the path that fits you.", "Chọn con đường phù hợp với em."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ HELP.", en: "A 6-box game; the HELP crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá HELP.", en: "Mystery box answers; the keyword HELP." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; báo cáo hướng nghiệp một trang; chuẩn bị Bài 20.", en: "Key points; a one-page career report; preparing for Lesson 20." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 20 (slide 20).", en: "T comments and asks Ss to prepare Lesson 20 (slide 20).", noi: [["Next lesson: IT administration careers.", "Bài sau: nhóm nghề quản trị công nghệ thông tin."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 5. Hướng nghiệp với tin học", en: "Topic 5. Careers in informatics" },
      tieu: { vi: "Bài 19. Dịch vụ sửa chữa và bảo trì máy tính", en: "Lesson 19. Computer repair and maintenance services" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Who fixes your computer when it breaks?", "Chào cả lớp. Ai sửa máy tính khi nó hỏng?"],
        ["Today we explore that job.", "Hôm nay ta tìm hiểu nghề đó."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Trình bày được vai trò và những công việc chính của nghề sửa chữa, bảo trì máy tính.", en: "Explain the role and main jobs of computer repair and maintenance." },
          { vi: "Nêu được yêu cầu về kiến thức, kĩ năng của người làm nghề.", en: "State the knowledge and skills the job needs." },
          { vi: "Biết nhu cầu nhân lực, nhóm nghề, ngành học liên quan; tự tìm hiểu thông tin hướng nghiệp.", en: "Know the demand, related jobs and programmes; find career information yourself." }
        ] }
      ],
      giang: [["Think about whether this career could suit you.", "Hãy nghĩ xem nghề này có hợp với em không."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Tra cứu tin tuyển dụng và trang tuyển sinh chính thức; nhận ra trang, cuộc gọi lừa đảo.", en: "Look up job ads and official admission pages; spot scam sites and calls." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Nhờ AI tóm tắt một tin tuyển dụng, rồi đối chiếu với tin gốc.", en: "Ask AI to sum up a job ad, then check it against the original." }]
          ] } }
      ],
      giang: [["Always check career facts on official websites.", "Luôn kiểm tra thông tin hướng nghiệp trên trang chính thức."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["repair", "/rɪˈpeə/", "sửa chữa"],
            ["maintenance", "/ˈmeɪntənəns/", "bảo trì"],
            ["technician", "/tekˈnɪʃn/", "kĩ thuật viên"],
            ["upgrade", "/ˌʌpˈɡreɪd/", "nâng cấp"],
            ["recover", "/rɪˈkʌvə/", "khôi phục"],
            ["malware", "/ˈmælweə/", "phần mềm độc hại"],
            ["troubleshoot", "/ˈtrʌblʃuːt/", "khắc phục sự cố"],
            ["technical support", "/ˈteknɪkl səˈpɔːt/", "hỗ trợ kĩ thuật"]
          ] } }
      ],
      tu: [["maintenance", "/ˈmeɪntənəns/", "bảo trì"], ["technician", "/tekˈnɪʃn/", "kĩ thuật viên"]],
      giang: [["Many IT job ads in Vietnam use these English words.", "Nhiều tin tuyển dụng CNTT ở Việt Nam dùng các từ tiếng Anh này."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Máy chưa hỏng, vì sao vẫn trả tiền bảo trì?", en: "Nothing is broken, so why pay for maintenance?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Nhiều cơ quan, doanh nghiệp, trường học trả phí hằng tháng hoặc hằng năm cho dịch vụ bảo trì máy tính định kì, dù máy chưa hỏng. Vì sao?", en: "Many offices, companies and schools pay a monthly or yearly fee for regular computer maintenance, even when nothing is broken. Why?" } }],
          [{ hoi: { cau: { vi: "Lí do chính là gì?", en: "What is the main reason?" }, chon: [{ vi: "Để máy chạy chậm hơn", en: "To make computers slower" }, { vi: "Phát hiện sớm hỏng hóc, tránh mất dữ liệu và ngừng việc", en: "To find faults early and avoid lost data and stopped work" }, { vi: "Vì luật bắt buộc", en: "Because the law says so" }], dung: 1, giai: { vi: "Vệ sinh, kiểm tra, cập nhật, quét virus, sao lưu giúp máy bền, nhanh, an toàn; phòng ngừa rẻ hơn khắc phục; nhiều đơn vị không có nhân viên kĩ thuật riêng.", en: "Cleaning, checking, updating, scanning and backing up keep computers lasting, fast and safe; prevention costs less; many places have no technician of their own." } } }]
        ] }
      ],
      giang: [["Prevention is better than cure.", "Phòng bệnh hơn chữa bệnh."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["repair", "sửa chữa"],
          ["maintenance", "bảo trì"],
          ["upgrade", "nâng cấp"],
          ["recover", "khôi phục"],
          ["malware", "phần mềm độc hại"],
          ["technician", "kĩ thuật viên"]
        ] } }
      ],
      giang: [["Match each English word with its meaning.", "Ghép mỗi từ tiếng Anh với nghĩa của nó."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1a. Vai trò", en: "Period 1 · 1a. The role" },
      tieu: { vi: "Sửa chữa và bảo trì", en: "Repair and maintenance" },
      khoi: [
        { p: { vi: "CNTT có mặt trong hầu hết lĩnh vực; nhu cầu dùng máy tính, thiết bị số ngày càng tăng. Dịch vụ sửa chữa, bảo trì giúp thiết bị hoạt động ổn định, an toàn, hiệu quả.", en: "IT is used in almost every field and more and more people use computers and digital devices. Repair and maintenance services keep devices stable, safe and efficient." } },
        { bang: {
          dau: ["—", { vi: "Sửa chữa", en: "Repair" }, { vi: "Bảo trì", en: "Maintenance" }],
          hang: [
            [{ vi: "Khi nào", en: "When" }, { vi: "Khi máy đã gặp sự cố, hỏng hóc", en: "After a fault or breakdown" }, { vi: "Định kì, cả khi máy chạy bình thường", en: "Regularly, even when it works well" }],
            [{ vi: "Mục đích", en: "Purpose" }, { vi: "Khắc phục lỗi, đưa máy trở lại hoạt động", en: "Fix the fault and get it working again" }, { vi: "Phòng ngừa hỏng hóc, duy trì hiệu năng", en: "Prevent faults and keep performance" }],
            [{ vi: "Ví dụ", en: "Example" }, { vi: "Thay ổ cứng hỏng, sửa lỗi không khởi động", en: "Replace a dead hard drive, fix a boot failure" }, { vi: "Vệ sinh quạt, kiểm tra nhiệt độ, cập nhật, sao lưu", en: "Clean the fan, check the temperature, update, back up" }]
          ] } }
      ],
      giang: [["Repair is after a problem; maintenance is before one.", "Sửa chữa là sau sự cố; bảo trì là trước sự cố."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Công việc chính", en: "Period 1 · 1b. Main jobs" },
      tieu: { vi: "Chín nhóm công việc của nghề", en: "Nine groups of jobs" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Công việc", en: "Job" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              [{ vi: "Sửa chữa, bảo trì phần cứng", en: "Repair and maintain hardware" }, { vi: "Vệ sinh, thay RAM, ổ cứng, nguồn, quạt", en: "Clean; replace RAM, drives, power supplies, fans" }],
              [{ vi: "Cài đặt, cập nhật phần mềm", en: "Install and update software" }, { vi: "Hệ điều hành, phần mềm văn phòng, bản vá", en: "Operating system, office apps, patches" }],
              [{ vi: "Nâng cấp phần cứng, phần mềm", en: "Upgrade hardware and software" }, { vi: "Thêm RAM, thay HDD bằng SSD", en: "Add RAM, swap an HDD for an SSD" }],
              [{ vi: "Khôi phục dữ liệu", en: "Recover data" }, { vi: "Lấy lại tệp bị xoá nhầm", en: "Get back a deleted file" }],
              [{ vi: "Khắc phục sự cố máy tính, mạng", en: "Troubleshoot computers and networks" }, { vi: "Máy treo, mất Internet, máy in mạng", en: "Freezes, no Internet, network printers" }],
              [{ vi: "Phòng chống virus, mã độc", en: "Protect against viruses and malware" }, { vi: "Cài, cập nhật phần mềm diệt virus", en: "Install and update antivirus software" }],
              [{ vi: "Tư vấn, hướng dẫn, hỗ trợ kĩ thuật", en: "Advice, user guidance, technical support" }, { vi: "Tư vấn cấu hình; hỗ trợ trực tiếp hoặc từ xa", en: "Suggest set-ups; help in person or remotely" }]
            ] } }],
          [{ hinh: "tin12-bai19/tin12-h19-1.svg", alt: "Chín nhóm công việc chính của nghề sửa chữa và bảo trì máy tính", chu: { vi: "Hình 19.1. Chín nhóm công việc chính", en: "Figure 19.1. Nine main groups of jobs" } }]
        ] }
      ],
      giang: [["The last row joins three jobs: advice, guidance and support.", "Hàng cuối gộp ba công việc: tư vấn, hướng dẫn và hỗ trợ."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1c. Kiến thức và kĩ năng", en: "Period 1 · 1c. Knowledge and skills" },
      tieu: { vi: "Người làm nghề cần biết gì, làm được gì?", en: "What must a technician know and be able to do?" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động.** Để làm tốt các công việc ở Bảng 19.1, cần những kiến thức và kĩ năng gì?", en: "**Activity.** What knowledge and skills do the jobs in Table 19.1 need?" } },
          { bang: {
            dau: [{ vi: "Yêu cầu", en: "Requirement" }, { vi: "Nội dung", en: "Details" }],
            hang: [
              [{ vi: "Phần cứng", en: "Hardware" }, { vi: "Bo mạch chủ, CPU, RAM, ổ đĩa, nguồn; kiểm tra, tháo lắp, thay thế", en: "Motherboard, CPU, RAM, drives, power; check, take apart, replace" }],
              [{ vi: "Phần mềm", en: "Software" }, { vi: "Cài đặt, cấu hình, sửa lỗi; loại bỏ mã độc", en: "Install, configure, fix; remove malware" }],
              [{ vi: "Mạng máy tính", en: "Networks" }, { vi: "Kết nối, cấu hình mạng cục bộ, Internet; xử lí nghẽn, mất kết nối", en: "Connect and set up LANs and the Internet; fix slow or lost connections" }],
              [{ vi: "Kĩ năng", en: "Skills" }, { vi: "Học hỏi, giải quyết vấn đề, giao tiếp, quản lí thời gian", en: "Learning, problem solving, communication, time management" }]
            ] } }],
          [{ hinh: "tin12-bai19/tin12-h19-2.svg", alt: "Yêu cầu về kiến thức và kĩ năng của nghề", chu: { vi: "Hình 19.2. Kiến thức và kĩ năng của nghề", en: "Figure 19.2. Knowledge and skills of the job" } },
          { p: { vi: "**Đạo đức nghề nghiệp:** trung thực khi báo giá, linh kiện; giữ bí mật dữ liệu khách hàng; tuân thủ an toàn điện.", en: "**Work ethics:** be honest about prices and parts; keep customer data private; follow electrical safety." } }]
        ] }
      ],
      giang: [["Technology changes fast, so a technician never stops learning.", "Công nghệ thay đổi nhanh nên kĩ thuật viên không ngừng học."]],
      hoiGV: [["Why is communication important for a technician?", "Vì sao kĩ năng giao tiếp quan trọng với kĩ thuật viên?", "Để hiểu đúng sự cố khách mô tả, giải thích cách sửa và giá cả, hướng dẫn người dùng."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Phân loại sự cố (Python)", en: "Sorting faults into jobs (Python)" },
      khoi: [
        { p: { vi: "Mô tả sự cố bằng một câu tiếng Anh. Chương trình tìm từ khoá, cho biết sự cố thuộc nhóm công việc nào ở Bảng 19.1 và nhắc một lưu ý an toàn.", en: "Describe a fault in one English sentence. The program finds key words, names the job group from Table 19.1 and gives a safety tip." } },
        { py: "# Help-desk triage: which job from Table 19.1 does a problem need?\nimport re\nJOBS = [\n    (\"Fix and maintain hardware\", [\"fan\", \"noise\", \"hot\", \"ram\", \"power\", \"beep\", \"dust\", \"screen\"]),\n    (\"Install and update software\", [\"install\", \"update\", \"office\", \"browser\", \"driver\"]),\n    (\"Upgrade hardware or software\", [\"slow\", \"upgrade\", \"ssd\", \"more ram\", \"old version\"]),\n    (\"Recover lost data\", [\"deleted\", \"lost\", \"recover\", \"file gone\"]),\n    (\"Fix computer or network problems\", [\"internet\", \"wifi\", \"network\", \"printer\", \"freeze\", \"won't start\", \"not start\"]),\n    (\"Protect against viruses and malware\", [\"virus\", \"malware\", \"pop-up\", \"popup\", \"ads\"]),\n]\nTIPS = {\n    \"Fix and maintain hardware\": \"Unplug the power before opening the case.\",\n    \"Upgrade hardware or software\": \"Check the old parts and back up data first.\",\n    \"Recover lost data\": \"Stop saving new files on that drive.\",\n    \"Install and update software\": \"Use licensed or legal free software only.\",\n    \"Fix computer or network problems\": \"Restart the device and check the cables first.\",\n    \"Protect against viruses and malware\": \"Disconnect from the network, then scan.\",\n}\nproblem = input(\"Describe the problem in English: \").lower()\nfound = []\nfor job, words in JOBS:\n    hits = [w for w in words if re.search(r\"\\b\" + re.escape(w) + r\"\\b\", problem)]\n    if hits:\n        found.append((job, hits))\nif not found:\n    print(\"Job: Technical support - ask the user more questions.\")\nelse:\n    for job, hits in found:\n        print(\"Job:\", job, \"(keywords:\", \", \".join(hits) + \")\")\n        print(\"  Safety tip:\", TIPS[job])\nif re.search(r\"\\b(remote|pay|transfer)\\b\", problem):\n    print(\"Warning: a caller asking for remote access or money may be a scam.\")", vao: "My laptop is slow and the fan makes a noise" },
        { p: { vi: "Thử: `I deleted my homework file`; `No internet and lots of pop-up ads`; `Someone called and asked for remote access`.", en: "Try: `I deleted my homework file`; `No internet and lots of pop-up ads`; `Someone called and asked for remote access`." } }
      ],
      giang: [["One problem can need two jobs.", "Một sự cố có thể cần hai công việc."]],
      lenh: [["Write your own fault and test it.", "Tự viết một sự cố và chạy thử."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Bảo trì chỉ làm khi máy đã hỏng.", en: "Maintenance is only done after a fault.", dung: false, giai: { vi: "Bảo trì làm định kì, cả khi máy chạy bình thường.", en: "Maintenance is regular, even when the computer works." } },
          { vi: "Thay ổ HDD bằng SSD là nâng cấp phần cứng.", en: "Replacing an HDD with an SSD is a hardware upgrade.", dung: true },
          { vi: "Người làm nghề chỉ cần kiến thức phần cứng.", en: "A technician only needs hardware knowledge.", dung: false, giai: { vi: "Cần cả phần mềm, mạng và các kĩ năng.", en: "Software, networks and skills are needed too." } },
          { vi: "Giữ bí mật dữ liệu khách hàng là đạo đức nghề nghiệp.", en: "Keeping customer data private is part of work ethics.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2a. Nhu cầu nhân lực", en: "Period 2 · 2a. Demand for workers" },
      tieu: { vi: "Vì sao nghề này ngày càng cần người?", en: "Why is this job in growing demand?" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Cách mạng công nghiệp lần thứ tư: máy tính, thiết bị số bùng nổ trong mọi gia đình, cơ quan, doanh nghiệp.", en: "The Fourth Industrial Revolution: computers and digital devices are everywhere in homes, offices and companies." },
            { vi: "Công nghệ phát triển nhanh: thiết bị phải liên tục nâng cấp, thay thế.", en: "Technology moves fast: devices must be upgraded and replaced often." },
            { vi: "Mô hình làm việc mới: chẩn đoán, sửa lỗi từ xa, hỗ trợ trực tuyến tạo thêm việc làm.", en: "New ways of working: remote diagnosis, remote repair and online support create new jobs." }
          ] }],
          [{ p: { vi: "**Nơi làm việc:** cửa hàng, trung tâm sửa chữa; bộ phận CNTT của cơ quan, trường học, bệnh viện, doanh nghiệp; công ti hỗ trợ từ xa; tự mở cửa hàng.", en: "**Workplaces:** repair shops and centres; IT teams in offices, schools, hospitals and companies; remote support companies; your own shop." } },
          { hoi: { cau: { vi: "Điều nào KHÔNG làm tăng nhu cầu nhân lực của nghề?", en: "Which does NOT raise the demand for this job?" }, chon: [{ vi: "Thiết bị số bùng nổ", en: "More digital devices" }, { vi: "Hỗ trợ từ xa phát triển", en: "More remote support" }, { vi: "Máy tính không bao giờ hỏng", en: "Computers that never break" }], dung: 2, giai: { vi: "Máy luôn cần bảo trì, nâng cấp; không có máy nào không bao giờ hỏng.", en: "Computers always need maintenance and upgrades; none of them never breaks." } } }]
        ] }
      ],
      giang: [["Every new device is a future customer.", "Mỗi thiết bị mới là một khách hàng tương lai."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Em hợp với tin tuyển dụng này đến đâu? (Python)", en: "How well do you match this job ad? (Python)" },
      khoi: [
        { p: { vi: "Gõ các kĩ năng tin tuyển dụng yêu cầu, dấu |, rồi các kĩ năng em đã có (cách nhau dấu phẩy, bằng tiếng Anh). Chương trình cho biết em đã có gì, cần học gì và mức phù hợp.", en: "Type the skills the ad asks for, a |, then the skills you have (comma-separated, in English). The program shows what you have, what to learn and your match." } },
        { py: "# Job ad matcher: compare a job ad's skills with your own skills\nline = input(\"Ad skills | your skills (comma-separated): \")\nif \"|\" not in line:\n    print(\"Use the form: ad skill, ad skill | my skill, my skill\")\nelse:\n    ad_part, me_part = line.split(\"|\", 1)\n    ad = [s.strip().lower() for s in ad_part.split(\",\") if s.strip()]\n    me = set(s.strip().lower() for s in me_part.split(\",\") if s.strip())\n    if not ad:\n        print(\"The ad lists no skills.\")\n    else:\n        have = [s for s in ad if s in me]\n        miss = [s for s in ad if s not in me]\n        score = round(100 * len(have) / len(ad))\n        print(\"You have:\", \", \".join(have) if have else \"none\")\n        print(\"To learn:\", \", \".join(miss) if miss else \"nothing\")\n        print(\"Match:\", str(score) + \"%\")\n        if score >= 80:\n            print(\"Good fit: you could apply.\")\n        elif score >= 50:\n            print(\"Close: learn the missing skills first.\")\n        else:\n            print(\"Not yet: a course or more practice would help.\")", vao: "hardware, windows, networking, customer care, english | hardware, windows, english" },
        { p: { vi: "Thử với một tin tuyển dụng thật mà nhóm em tìm được.", en: "Try it with a real job ad your group found." } }
      ],
      giang: [["The missing skills are your learning plan.", "Kĩ năng còn thiếu chính là kế hoạch học tập của em."]],
      lenh: [["Make a list of three skills you will learn this year.", "Lập danh sách ba kĩ năng em sẽ học năm nay."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2b. Nhóm nghề và ngành học", en: "Period 2 · 2b. Related jobs and programmes" },
      tieu: { vi: "Học gì để làm nghề này?", en: "What can you study for this career?" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Nhóm nghề:**", en: "**Related jobs:**" } },
          { ds: [
            { vi: "Kĩ thuật viên công nghệ thông tin", en: "IT technician" },
            { vi: "Kĩ sư công nghệ thông tin, kĩ sư kĩ thuật máy tính", en: "IT engineer, computer engineer" },
            { vi: "Kĩ sư truyền thông và mạng máy tính", en: "Network and communications engineer" },
            { vi: "Kĩ sư khoa học máy tính, hệ thống thông tin, công nghệ phần mềm", en: "Computer science, information systems and software engineers" }
          ] }],
          [{ p: { vi: "**Ngành học:**", en: "**Programmes:**" } },
          { ds: [
            { vi: "Trung cấp, cao đẳng, trường nghề: Kĩ thuật máy tính; Kĩ thuật sửa chữa, lắp ráp máy tính.", en: "Vocational schools and colleges: Computer engineering; Computer repair and assembly." },
            { vi: "Đại học: Kĩ thuật máy tính; Mạng máy tính; Khoa học máy tính; An toàn thông tin; Công nghệ phần mềm.", en: "University: Computer engineering; Computer networks; Computer science; Information security; Software engineering." }
          ] },
          { p: { vi: "**Câu hỏi.** Tra cứu cơ sở đào tạo ở địa phương em: ghi tên cơ sở, tên ngành, trình độ, thời gian học; lấy thông tin từ trang chính thức của trường.", en: "**Question.** Look up training places near you: note the school, the programme, the level and the length; use the school's official website." } }]
        ] }
      ],
      giang: [["You can start as a technician and grow into an engineer.", "Em có thể bắt đầu là kĩ thuật viên rồi phát triển thành kĩ sư."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · An toàn và đạo đức nghề", en: "Period 2 · Safety and work ethics" },
      tieu: { vi: "Làm nghề an toàn và trung thực", en: "Working safely and honestly" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Không tháo máy khi còn cắm điện; chạm vỏ kim loại hoặc đeo vòng chống tĩnh điện trước khi chạm linh kiện.", en: "Never open a computer while it is plugged in; touch the metal case or wear an anti-static strap before touching parts." },
            { vi: "Sao lưu dữ liệu trước khi cài lại hệ điều hành, thay ổ đĩa, sửa phân vùng.", en: "Back up data before reinstalling the system, changing drives or fixing partitions." },
            { vi: "Không xem, sao chép dữ liệu riêng của khách hàng; chỉ cài phần mềm có bản quyền hoặc miễn phí hợp pháp.", en: "Do not look at or copy customers' private data; install only licensed or legal free software." }
          ] }],
          [{ ghiNho: [{ vi: "Cảnh giác cuộc gọi, trang web giả danh “hỗ trợ kĩ thuật” yêu cầu cài phần mềm điều khiển từ xa hoặc chuyển tiền: đây là hình thức lừa đảo phổ biến.", en: "Beware of calls or websites pretending to be “tech support” that ask you to install remote-control software or send money: this is a common scam." }] },
          { hoi: { cau: { vi: "Vì sao phải sao lưu trước khi cài lại hệ điều hành?", en: "Why back up before reinstalling the operating system?" }, chon: [{ vi: "Để máy chạy nhanh hơn", en: "To make it faster" }, { vi: "Vì cài lại thường xoá dữ liệu ở phân vùng hệ thống", en: "Because reinstalling usually wipes the system partition" }, { vi: "Vì khách hàng yêu cầu", en: "Because customers ask for it" }], dung: 1, giai: { vi: "Sao lưu trước giúp không làm mất dữ liệu của khách hàng.", en: "Backing up first keeps the customer's data safe." } } }]
        ] }
      ],
      giang: [["Customers trust you with their data; never break that trust.", "Khách hàng giao dữ liệu cho em; đừng bao giờ phụ lòng tin đó."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Đọc tin tuyển dụng và viết báo cáo hướng nghiệp", en: "Reading job ads and writing a career report" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập.** Tìm vài tin tuyển dụng (kĩ thuật viên máy tính, IT helpdesk); lập bảng: vị trí, công việc, kiến thức, kĩ năng, đối chiếu bài học.", en: "**Practice.** Find some job ads (computer technician, IT helpdesk); make a table: position, tasks, knowledge, skills, compared with the lesson." } },
          { bang: {
            dau: [{ vi: "Nơi tuyển", en: "Employer" }, { vi: "Thường yêu cầu", en: "Usually asks for" }],
            hang: [
              [{ vi: "Cửa hàng, trung tâm nhỏ", en: "Small shop or centre" }, { vi: "Kiến thức cơ bản, thành thạo lắp đặt, sửa chữa (kĩ thuật viên)", en: "Basic knowledge, good hands-on skills (technician)" }],
              [{ vi: "Doanh nghiệp lớn", en: "Large company" }, { vi: "Kiến thức rộng, chuyên sâu, hệ thống lớn; tiếng Anh, chứng chỉ (kĩ sư)", en: "Broad, deep knowledge, large systems; English, certificates (engineer)" }]
            ] } },
          { p: { vi: "Không gửi thông tin cá nhân hay nộp tiền cho tin tuyển dụng không rõ nguồn gốc.", en: "Never send personal details or money to job ads of unknown origin." } }],
          [{ p: { vi: "**Vận dụng.** Báo cáo một trang A4 về một nghề dịch vụ CNTT em thích (lập trình viên, kiểm thử viên, phân tích dữ liệu…):", en: "**Application.** A one-page report on an IT service career you like (programmer, tester, data analyst…):" } },
          { so: [
            { vi: "Tên nghề và công việc chính.", en: "The job name and main tasks." },
            { vi: "Kiến thức, kĩ năng thiết yếu.", en: "Essential knowledge and skills." },
            { vi: "Ngành học liên quan.", en: "Related programmes." },
            { vi: "Nhu cầu nhân lực hiện nay và sắp tới.", en: "Demand now and in the near future." }
          ] }]
        ] }
      ],
      giang: [["Real job ads tell you what employers really want.", "Tin tuyển dụng thật cho biết nhà tuyển dụng thực sự cần gì."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể ba nhóm kiến thức của nghề.", en: "Name the three knowledge areas." }, dap: { vi: "Phần cứng, phần mềm, mạng máy tính.", en: "Hardware, software and networks." } },
          { cau: { vi: "Lấy lại tệp xoá nhầm là công việc gì?", en: "Getting back a deleted file is which job?" }, chon: [{ vi: "Nâng cấp", en: "Upgrade" }, { vi: "Khôi phục dữ liệu", en: "Data recovery" }, { vi: "Bảo trì", en: "Maintenance" }], dung: 1, dap: { vi: "Khôi phục dữ liệu.", en: "Data recovery." } },
          { cau: { vi: "Kể bốn kĩ năng quan trọng.", en: "Name four key skills." }, dap: { vi: "Học hỏi, giải quyết vấn đề, giao tiếp, quản lí thời gian.", en: "Learning, problem solving, communication, time management." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Một ngành học đại học liên quan?", en: "One related university programme?" }, dap: { vi: "Ví dụ: Kĩ thuật máy tính, Mạng máy tính, An toàn thông tin.", en: "For example computer engineering, computer networks, information security." } },
          { cau: { vi: "Cuộc gọi đòi cài phần mềm điều khiển từ xa và chuyển tiền là gì?", en: "A call asking for remote-control software and money is what?" }, dap: { vi: "Lừa đảo giả danh hỗ trợ kĩ thuật.", en: "A fake tech-support scam." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "HELP", hang: [
          { dap: "HARDWARE", vt: 0, goiY: { vi: "Phần cứng máy tính.", en: "The physical parts of a computer." } },
          { dap: "ETHICS", vt: 0, goiY: { vi: "Đạo đức nghề nghiệp.", en: "The moral rules of a job." } },
          { dap: "LAPTOP", vt: 0, goiY: { vi: "Máy tính xách tay.", en: "A portable computer." } },
          { dap: "UPGRADE", vt: 1, goiY: { vi: "Nâng cấp, ví dụ thêm RAM.", en: "Make better, for example add RAM." } }
        ], loiKet: { vi: "HELP – help desk: bộ phận hỗ trợ kĩ thuật.", en: "HELP – the help desk gives technical support." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Sửa chữa khắc phục sự cố; bảo trì định kì để phòng ngừa.", en: "Repair fixes faults; regular maintenance prevents them." },
          { vi: "Kiến thức phần cứng, phần mềm, mạng; kĩ năng học hỏi, giải quyết vấn đề, giao tiếp, quản lí thời gian; trung thực, giữ bí mật dữ liệu.", en: "Hardware, software and network knowledge; learning, problem solving, communication and time management; honesty and data privacy." },
          { vi: "Nhu cầu nhân lực tăng; học ở trường nghề, cao đẳng hoặc đại học.", en: "Demand is rising; study at vocational school, college or university." }
        ] },
        { so: [
          { vi: "Hoàn thành bảng so sánh tin tuyển dụng.", en: "Finish the job ad comparison table." },
          { vi: "Viết báo cáo hướng nghiệp một trang.", en: "Write the one-page career report." },
          { vi: "Chuẩn bị Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin.", en: "Prepare for Lesson 20. IT administration careers." }
        ] }
      ],
      giang: [["Talk with your family about your career ideas.", "Hãy trao đổi với gia đình về dự định nghề nghiệp của em."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin.", en: "See you in Lesson 20. IT administration careers." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Why pay for maintenance when nothing is broken?", "Vì sao trả tiền bảo trì khi chưa có gì hỏng?", "To prevent faults and save money later (phòng lỗi, tiết kiệm về sau)."]], "t": [["maintenance", "/ˈmeɪntənəns/", "bảo trì"]]}, "7": {"g": [["Repair fixes faults; maintenance keeps devices working well.", "Sửa chữa khắc phục lỗi; bảo trì giữ thiết bị hoạt động tốt."]], "t": [["repair", "/rɪˈpeə/", "sửa chữa"], ["fault", "/fɔːlt/", "lỗi, hỏng hóc"]]}, "8": {"l": [["Choose one job and give your own example.", "Chọn một công việc và nêu ví dụ của em."]]}, "9": {"t": [["technician", "/tekˈnɪʃn/", "kĩ thuật viên"], ["troubleshoot", "/ˈtrʌblʃuːt/", "khắc phục sự cố"]], "q": [["Why does a technician need English?", "Vì sao kĩ thuật viên cần tiếng Anh?", "Manuals and software are often in English (tài liệu, phần mềm thường bằng tiếng Anh)."]]}, "10": {"m": "Cho HS mô tả lỗi máy tính ở nhà bằng một câu tiếng Anh và nhập vào chương trình."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"t": [["demand", "/dɪˈmɑːnd/", "nhu cầu"]]}, "13": {"m": "Dùng tin tuyển dụng mẫu; khuyến khích HS ghi ra kĩ năng còn thiếu để học thêm."}, "14": {"q": [["Where can you study to become an IT technician?", "Em có thể học ở đâu để làm kĩ thuật viên CNTT?", "Vocational colleges or universities (cao đẳng, đại học)."]]}, "15": {"g": [["Always unplug the computer before you open it.", "Luôn rút điện trước khi mở máy."], ["Never look at customers' private files.", "Không bao giờ xem tệp riêng của khách hàng."]], "t": [["honest", "/ˈɒnɪst/", "trung thực"], ["unplug", "/ˌʌnˈplʌɡ/", "rút điện"]]}, "16": {"l": [["Find two job ads and write the skills they ask for.", "Tìm hai tin tuyển dụng và ghi các kĩ năng yêu cầu."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between repair and maintenance?", "Sửa chữa và bảo trì khác nhau thế nào?", "Repair fixes faults; maintenance prevents them."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
