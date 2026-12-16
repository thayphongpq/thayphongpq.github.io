/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin · Chủ đề 5. Hướng nghiệp với tin học · 2 tiết
   Nguồn: trang tóm tắt tin-hoc/tin12-bai20.html (theo SGK Tin học 12 KNTT; bảng, hình, ví dụ do trang soạn để tóm tắt và mở rộng).
   Chưa đối chiếu với tệp PowerPoint Bài 20 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   slide AI là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải; quản trị CSDL và quản lí dự án là ví dụ mở rộng theo trang tóm tắt;
   tên luật (Luật An toàn thông tin mạng 2015, Luật An ninh mạng 2018) và tên cơ sở đào tạo theo trang tóm tắt, thầy đối chiếu giúp.
   Hai chương trình Python tự viết, chỉ để minh hoạ: ghép sự cố với nghề quản trị phụ trách (tìm từ khoá tiếng Anh);
   kiểm tra máy nào chưa cập nhật bản vá (gợi từ vụ WannaCry).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai20/. */
window.BAI_GIANG = {
  ma: "tin12-bai20",
  tieuDe: { vi: "Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin", en: "Lesson 20. IT administration careers" },
  tomTat: "../tin-hoc/tin12-bai20.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 công việc, kiến thức và kĩ năng; tiết 2 nhu cầu nhân lực, ngành học, luyện tập (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Máy tính nối Internet; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer with Internet; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 20 (Phụ lục 2, 3); thẻ tình huống sự cố cho các nhóm.", en: "The vocabulary handout and Worksheet 20 (Appendices 2 and 3); incident cards for the groups." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Ôn thiết bị mạng (Bài 3), giao thức mạng (Bài 4) và nghề sửa chữa máy tính (Bài 19).", en: "Revise network devices (Lesson 3), protocols (Lesson 4) and computer repair (Lesson 19)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: tên nghề (network administrator, security specialist, system administrator) và từ bảo mật là tiếng Anh; HS đọc tình huống ngắn bằng tiếng Anh; bảng từ (slide 4), Worksheet 20. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên nghề bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: job names (network administrator, security specialist, system administrator) and security words are English; Ss read short English cases; word list (slide 4), Worksheet 20. New classes: Level 2 – teach in Vietnamese and read job names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 20; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "administrator", am: "/ədˈmɪnɪstreɪtə/", nghia: "người quản trị", cau: "The network administrator set up the school Wi-Fi." },
        { tu: "security", am: "/sɪˈkjʊərəti/", nghia: "an ninh, bảo mật", cau: "Information security protects customer data." },
        { tu: "firewall", am: "/ˈfaɪəwɔːl/", nghia: "tường lửa", cau: "The firewall blocks strange traffic." },
        { tu: "patch", am: "/pætʃ/", nghia: "bản vá", cau: "Install the patch to close the hole." },
        { tu: "ransomware", am: "/ˈrænsəmweə/", nghia: "mã độc tống tiền", cau: "Ransomware locks your files and asks for money." },
        { tu: "backup", am: "/ˈbækʌp/", nghia: "bản sao lưu", cau: "We restored the data from a backup." },
        { tu: "monitor", am: "/ˈmɒnɪtə/", nghia: "giám sát", cau: "Admins monitor the system all day." },
        { tu: "digital transformation", am: "/ˈdɪdʒɪtl ˌtrænsfəˈmeɪʃn/", nghia: "chuyển đổi số", cau: "Digital transformation needs more IT staff." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả công việc", en: "Describing a job" }, mau: ["A network administrator sets up and monitors the network.", "A security specialist finds and fixes security holes."] },
          { chucNang: { vi: "Nói trước, trong, sau sự cố", en: "Before, during and after an incident" }, mau: ["Before an attack, we install patches and back up data.", "After the attack, we restore the system from a backup."] },
          { chucNang: { vi: "Đề xuất tuyển dụng", en: "Recommending a hire" }, mau: ["I would hire a security specialist because customer data was at risk.", "The company also needs a system administrator."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tình huống, ghép sự cố với nghề và khi đề xuất tuyển dụng.", en: "Ss use English when they read cases, match incidents to jobs and recommend hires." }
      },
      c4: {
        content: { vi: "Công việc chính của quản trị mạng, bảo mật hệ thống thông tin, quản trị và bảo trì hệ thống (mở rộng: quản trị CSDL, quản lí dự án); kiến thức, kĩ năng; nhu cầu nhân lực; ngành học.", en: "The main jobs of network administration, information security and system administration (extensions: database administration and project management); knowledge and skills; demand; study programmes." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả công việc, nói về sự cố và đề xuất tuyển dụng.", en: "Use the frames in b) to describe jobs, talk about incidents and recommend hires." },
        cognition: { vi: "Phân tích sự cố theo giai đoạn phòng ngừa – phát hiện – ứng phó – khôi phục.", en: "Analyse an incident by stages: prevent – detect – respond – recover." },
        culture: { vi: "Pháp luật về an toàn thông tin; đạo đức của người có quyền quản trị; chỉ dùng kiến thức tấn công để phòng thủ.", en: "Information security law; the ethics of people with admin rights; using attack knowledge only for defence." }
      },
      phieu: {
        tomTat: [
          "IT administrators keep an organisation's network, servers, data and services stable, safe and efficient.",
          "Main jobs: network administration, information security, system administration and maintenance; also database administration and IT project management.",
          "Knowledge: networks, systems, security and the law. Soft skills: communication, teamwork, time management, self-study, calm under pressure.",
          "Demand is rising because of digital transformation, online services and more cyber attacks."
        ],
        viDu: {
          de: "WannaCry locked files on unpatched Windows computers. What should administrators do?",
          buoc: [
            "Step 1 – Before: install patches, configure the firewall, back up data to a separate place.",
            "Step 2 – During: monitor traffic, isolate infected machines, tell the people affected.",
            "Step 3 – After: clean or reinstall systems, restore from backups, find the cause."
          ]
        },
        cau: [
          { loai: "chon", de: "Who sets up and monitors the school Wi-Fi?", chon: ["A database administrator", "A network administrator", "An IT project manager", "A programmer"], dung: 1, dap: "B. A network administrator." },
          { loai: "ghep", de: "Match each job with its main task.", cap: [["Network administrator", "configures network devices"], ["Security specialist", "finds unauthorized access"], ["System administrator", "updates servers and manages accounts"], ["Database administrator", "backs up and restores the database"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "WannaCry spread on computers that had not installed a patch.", dung: true }, { en: "Scanning someone else's system \"just to test\" is legal.", dung: false }, { en: "Administrators must keep backups in a separate place.", dung: true }, { en: "IT administration and programming are exactly the same job.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "A school has 40 computers and 10 are not patched. What percentage is at risk?", dap: "10 / 40 = 25%." },
          { loai: "giaiThich", de: "Explain in English why an administrator needs to know the law.", dap: "To follow the rules on information security and personal data, and to know the limits of their own rights." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 20; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Trình bày được công việc chính của các nghề quản trị.", en: "Explains the main jobs of IT administration." },
          { vi: "Nêu được kiến thức, kĩ năng cần có.", en: "States the knowledge and skills needed." },
          { vi: "Nêu được nhu cầu nhân lực và ngành học liên quan.", en: "States the demand and related programmes." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng administrator, security, firewall, ransomware.", en: "Reads administrator, security, firewall and ransomware correctly." },
          { vi: "Dùng before, during, after khi mô tả sự cố.", en: "Uses before, during and after to describe an incident." }
        ],
        exit: [
          { vi: "Kể ba nghề trong nhóm nghề quản trị.", en: "Name three IT administration jobs." },
          { vi: "Nêu một việc phòng ngừa mã độc tống tiền.", en: "Give one way to prevent ransomware." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: vụ WannaCry", en: "Warm-up: the WannaCry attack" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy vai trò của người quản trị.", en: "Know the objectives; meet the key words; see the role of administrators." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), kể vụ WannaCry và nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), tells the WannaCry story and asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Who could have stopped this attack?", "Ai có thể ngăn được vụ tấn công này?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["Someone should install the patches.", "Cần có người cài bản vá."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["Backups could save the data.", "Bản sao lưu có thể cứu dữ liệu."]] },
          ketLuan: { vi: "GV chốt và dẫn vào nhóm nghề quản trị.", en: "T sums up and leads in to IT administration careers.", noi: [["These people are IT administrators.", "Những người đó là người quản trị CNTT."]] }
        } },
      { ten: { vi: "Công việc, kiến thức và kĩ năng", en: "Jobs, knowledge and skills" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu công việc chính từng nghề; kiến thức, kĩ năng; phân tích sự cố.", en: "State each job's main tasks; knowledge and skills; analyse an incident." },
        noiDung: { vi: "Vai trò; Bảng 20.1 và Hình 20.1; yêu cầu kiến thức, kĩ năng; câu hỏi WannaCry và Hình 20.2; chương trình ghép sự cố.", en: "The role; Table 20.1 and Figure 20.1; knowledge and skills; the WannaCry question and Figure 20.2; the incident program." },
        sanPham: { vi: "Bảng nghề – công việc của nhóm; sơ đồ trước – trong – sau sự cố.", en: "Each group's job – task table; a before – during – after chart." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng Bảng 20.1 (slide 7), yêu cầu nghề (slide 8), câu hỏi WannaCry (slide 9), chạy chương trình (slide 10).", en: "T explains Table 20.1 (slide 7) and the requirements (slide 8), asks the WannaCry question (slide 9) and runs the program (slide 10).", noi: [["Who handles a slow network?", "Ai xử lí mạng chậm?"]] },
          thucHien: { vi: "Nhóm nhận thẻ sự cố, xác định nghề phụ trách.", en: "Groups take incident cards and decide which job handles each.", noi: [["This is a job for the security specialist.", "Đây là việc của chuyên gia bảo mật."]] },
          baoCao: { vi: "Nhóm trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present; the class plays true/false (slide 11).", noi: [["Before the attack, we patch and back up.", "Trước khi bị tấn công, ta vá lỗi và sao lưu."]] },
          ketLuan: { vi: "GV chốt ba công việc chính và bốn giai đoạn xử lí sự cố.", en: "T sums up the three main jobs and four incident stages.", noi: [["Prevent, detect, respond, recover.", "Phòng ngừa, phát hiện, ứng phó, khôi phục."]] }
        } },
      { ten: { vi: "Nhu cầu nhân lực, ngành học và vận dụng", en: "Demand, programmes and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Giải thích nhu cầu nhân lực; nêu ngành học; đề xuất nhân sự cho một tình huống.", en: "Explain the demand; state programmes; recommend staff for a case." },
        noiDung: { vi: "Hoạt động thảo luận nhu cầu; chương trình kiểm tra bản vá; Bảng 20.2; đạo đức và pháp luật; luyện tập, vận dụng.", en: "The demand discussion; the patch checker; Table 20.2; ethics and law; practice and application." },
        sanPham: { vi: "Đề xuất tuyển dụng cho công ti trực tuyến.", en: "A hiring proposal for the online company." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu hoạt động (slide 12), chạy chương trình (slide 13), giới thiệu ngành học (slide 14), đạo đức (slide 15), giao tình huống (slide 16).", en: "T sets the activity (slide 12), runs the program (slide 13), introduces programmes (slide 14) and ethics (slide 15) and sets the case (slide 16).", noi: [["Why does digital transformation need more admins?", "Vì sao chuyển đổi số cần thêm người quản trị?"]] },
          thucHien: { vi: "Nhóm thảo luận, viết đề xuất tuyển dụng.", en: "Groups discuss and write a hiring proposal.", noi: [["I would hire a security specialist first.", "Em sẽ tuyển chuyên gia bảo mật trước."]] },
          baoCao: { vi: "Vài nhóm trình bày đề xuất.", en: "Some groups present their proposals.", noi: [["Customer data comes first.", "Dữ liệu khách hàng được ưu tiên hàng đầu."]] },
          ketLuan: { vi: "GV chốt xu hướng nghề và yêu cầu đạo đức.", en: "T sums up career trends and ethics.", noi: [["Use your knowledge only to protect.", "Chỉ dùng kiến thức để bảo vệ."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ ADMIN.", en: "A 6-box game; the ADMIN crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá ADMIN.", en: "Mystery box answers; the keyword ADMIN." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; tra cứu cơ sở đào tạo; chuẩn bị Bài 21 Hội thảo hướng nghiệp.", en: "Key points; looking up training places; preparing for Lesson 21, the career workshop." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, giao nhóm chuẩn bị hội thảo (slide 20).", en: "T comments and asks groups to prepare the workshop (slide 20).", noi: [["Next lesson is our career workshop.", "Bài sau là hội thảo hướng nghiệp."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 5. Hướng nghiệp với tin học", en: "Topic 5. Careers in informatics" },
      tieu: { vi: "Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin", en: "Lesson 20. IT administration careers" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Every bank, hospital and school runs on computers.", "Chào cả lớp. Mọi ngân hàng, bệnh viện, trường học đều vận hành nhờ máy tính."],
        ["Today we meet the people who keep those systems safe.", "Hôm nay ta tìm hiểu những người giữ cho các hệ thống đó an toàn."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Trình bày được công việc chính của nhóm nghề quản trị: quản trị mạng, bảo mật hệ thống thông tin, quản trị và bảo trì hệ thống…", en: "Explain the main jobs in IT administration: network administration, information security, system administration and maintenance…" },
          { vi: "Nêu được yêu cầu về kiến thức, kĩ năng của người làm nghề.", en: "State the knowledge and skills these jobs need." },
          { vi: "Biết nhu cầu nhân lực, ngành học liên quan và nơi đào tạo.", en: "Know the demand, related programmes and where to study." }
        ] }
      ],
      giang: [["These jobs are some of the most wanted in IT today.", "Đây là một trong những nhóm nghề được cần nhiều nhất trong CNTT hiện nay."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Bảo vệ máy của mình: cập nhật bản vá, sao lưu, không mở tệp lạ; tra cứu ngành học trên trang chính thức.", en: "Protect your own device: install patches, back up, don't open strange files; look up programmes on official sites." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Tìm hiểu cách AI giúp giám sát hệ thống, phát hiện hành vi bất thường.", en: "Learn how AI helps monitor systems and spot unusual behaviour." }]
          ] } }
      ],
      giang: [["Admins now use AI tools to spot attacks early.", "Người quản trị nay dùng công cụ AI để phát hiện tấn công sớm."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["administrator", "/ədˈmɪnɪstreɪtə/", "người quản trị"],
            ["security", "/sɪˈkjʊərəti/", "an ninh, bảo mật"],
            ["firewall", "/ˈfaɪəwɔːl/", "tường lửa"],
            ["patch", "/pætʃ/", "bản vá"],
            ["ransomware", "/ˈrænsəmweə/", "mã độc tống tiền"],
            ["backup", "/ˈbækʌp/", "bản sao lưu"],
            ["monitor", "/ˈmɒnɪtə/", "giám sát"],
            ["digital transformation", "/ˈdɪdʒɪtl ˌtrænsfəˈmeɪʃn/", "chuyển đổi số"]
          ] } }
      ],
      tu: [["administrator", "/ədˈmɪnɪstreɪtə/", "người quản trị"], ["ransomware", "/ˈrænsəmweə/", "mã độc tống tiền"]],
      giang: [["People often say admin for administrator.", "Người ta thường nói tắt admin thay cho administrator."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Vụ mã độc tống tiền WannaCry", en: "The WannaCry ransomware attack" },
      khoi: [
        { cot: [
          [{ p: { vi: "Tháng 5/2017, WannaCry lây lan toàn cầu, mã hoá dữ liệu của hàng trăm nghìn máy tính và đòi tiền chuộc. Nhiều bệnh viện, doanh nghiệp phải tạm ngừng hoạt động. WannaCry khai thác lỗ hổng của Windows ở những máy chưa cập nhật bản vá.", en: "In May 2017 WannaCry spread around the world, locking the data on hundreds of thousands of computers and asking for a ransom. Many hospitals and companies had to stop work. It used a Windows hole on computers without the patch." } }],
          [{ hoi: { cau: { vi: "Ai có thể giúp tổ chức phòng tránh, khắc phục sự cố như vậy?", en: "Who can help an organisation prevent or fix such an incident?" }, chon: [{ vi: "Nhân viên bán hàng", en: "A salesperson" }, { vi: "Người làm nghề quản trị CNTT", en: "IT administrators" }, { vi: "Không ai cả", en: "Nobody" }], dung: 1, giai: { vi: "Quản trị hệ thống cập nhật bản vá, sao lưu; quản trị mạng cấu hình tường lửa, cô lập máy nhiễm; bảo mật đánh giá lỗ hổng, khôi phục hệ thống.", en: "System admins patch and back up; network admins set the firewall and isolate infected machines; security staff find holes and restore systems." } } }]
        ] }
      ],
      giang: [["One missing patch stopped hospitals around the world.", "Một bản vá bị thiếu đã làm ngừng hoạt động nhiều bệnh viện trên thế giới."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["administrator", "người quản trị"],
          ["firewall", "tường lửa"],
          ["patch", "bản vá"],
          ["ransomware", "mã độc tống tiền"],
          ["backup", "bản sao lưu"],
          ["monitor", "giám sát"]
        ] } }
      ],
      giang: [["Match each English word with its meaning.", "Ghép mỗi từ tiếng Anh với nghĩa của nó."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1a. Những công việc chính", en: "Period 1 · 1a. The main jobs" },
      tieu: { vi: "Các nghề trong nhóm nghề quản trị", en: "Jobs in IT administration" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Nghề", en: "Job" }, { vi: "Công việc chính", en: "Main tasks" }],
            hang: [
              [{ vi: "**Quản trị mạng**", en: "**Network administrator**" }, { vi: "Thiết lập, cấu hình mạng; bảo đảm an toàn mạng; theo dõi hiệu suất; xử lí sự cố.", en: "Set up and configure networks; keep them safe; monitor performance; fix problems." }],
              [{ vi: "**Bảo mật hệ thống thông tin**", en: "**Information security specialist**" }, { vi: "Phân tích rủi ro, triển khai biện pháp bảo mật; giám sát truy cập trái phép; xử lí sự cố, khôi phục.", en: "Analyse risks and put security in place; watch for unauthorized access; handle incidents and recover." }],
              [{ vi: "**Quản trị và bảo trì hệ thống**", en: "**System administrator**" }, { vi: "Quản lí máy chủ, hệ điều hành, dịch vụ; cài đặt, cập nhật, sao lưu; quản lí tài khoản, quyền.", en: "Manage servers, operating systems and services; install, update, back up; manage accounts and rights." }],
              [{ vi: "Quản trị CSDL", en: "Database administrator" }, { vi: "Vận hành hệ quản trị CSDL; tối ưu; sao lưu, phục hồi; phân quyền.", en: "Run the DBMS; tune it; back up and restore; set permissions." }],
              [{ vi: "Quản lí dự án CNTT", en: "IT project manager" }, { vi: "Lập kế hoạch, phân công, giám sát để đúng tiến độ, chi phí, chất lượng.", en: "Plan, assign and track work to stay on time, on budget and on quality." }]
            ] } }],
          [{ hinh: "tin12-bai20/tin12-h20-1.svg", alt: "Một số nghề trong nhóm nghề quản trị thuộc ngành Công nghệ thông tin", chu: { vi: "Hình 20.1. Một số nghề quản trị CNTT", en: "Figure 20.1. Some IT administration jobs" } },
          { p: { vi: "Ba nghề in đậm là trọng tâm; hai nghề còn lại là ví dụ mở rộng. Tổ chức nhỏ: một người làm nhiều việc; tổ chức lớn: mỗi việc một nhóm.", en: "The three bold jobs are the core; the other two are extra examples. In small organisations one person does several jobs; in big ones each job has a team." } }]
        ] }
      ],
      giang: [["Admins keep the system running, not just one computer.", "Người quản trị giữ cả hệ thống hoạt động, không chỉ một máy."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Kiến thức và kĩ năng", en: "Period 1 · 1b. Knowledge and skills" },
      tieu: { vi: "Người quản trị cần biết gì?", en: "What must an administrator know?" },
      khoi: [
        { bang: {
          dau: [{ vi: "Yêu cầu", en: "Requirement" }, { vi: "Nội dung", en: "Details" }],
          hang: [
            [{ vi: "Mạng máy tính", en: "Networks" }, { vi: "Cấu trúc, thiết bị mạng (Bài 3), giao thức (Bài 4); cấu hình, xử lí sự cố.", en: "Structure, devices (Lesson 3), protocols (Lesson 4); configuration and troubleshooting." }],
            [{ vi: "Hệ thống", en: "Systems" }, { vi: "Hệ điều hành máy chủ, dịch vụ (web, thư, lưu trữ), CSDL, sao lưu và phục hồi.", en: "Server operating systems, services (web, mail, storage), databases, backup and restore." }],
            [{ vi: "Bảo mật", en: "Security" }, { vi: "Tấn công phổ biến (mã độc, tống tiền, lừa đảo, DoS/DDoS) và cách phòng (tường lửa, mã hoá, xác thực, phân quyền, bản vá).", en: "Common attacks (malware, ransomware, phishing, DoS/DDoS) and defences (firewalls, encryption, authentication, permissions, patches)." }],
            [{ vi: "Pháp luật", en: "The law" }, { vi: "Luật An toàn thông tin mạng 2015, Luật An ninh mạng 2018; bảo vệ dữ liệu cá nhân.", en: "The 2015 Law on Network Information Security, the 2018 Cybersecurity Law; personal data protection." }],
            [{ vi: "Kĩ năng mềm", en: "Soft skills" }, { vi: "Giao tiếp, làm việc nhóm, quản lí thời gian, tự học, bình tĩnh khi khẩn cấp, đọc tài liệu tiếng Anh.", en: "Communication, teamwork, time management, self-study, staying calm in emergencies, reading English documents." }]
          ] } }
      ],
      giang: [["Most technical documents for admins are in English.", "Phần lớn tài liệu kĩ thuật cho người quản trị là tiếng Anh."]],
      hoiGV: [["Why must an admin stay calm?", "Vì sao người quản trị phải bình tĩnh?", "Khi bị tấn công hoặc hệ thống ngừng, quyết định vội vàng có thể làm mất dữ liệu hoặc lây lan sự cố."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · Phân tích sự cố WannaCry", en: "Period 1 · Analysing WannaCry" },
      tieu: { vi: "Trước, trong và sau một sự cố an ninh mạng", en: "Before, during and after a cyber incident" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Giai đoạn", en: "Stage" }, { vi: "Việc cần làm", en: "What to do" }],
            hang: [
              [{ vi: "Phòng ngừa", en: "Prevent" }, { vi: "Cập nhật bản vá; phần mềm chống mã độc; tường lửa; sao lưu định kì ở nơi tách biệt; hướng dẫn người dùng.", en: "Install patches; anti-malware; firewall; regular backups kept separately; train users." }],
              [{ vi: "Phát hiện", en: "Detect" }, { vi: "Giám sát hệ thống, lưu lượng mạng để thấy sớm hành vi bất thường.", en: "Monitor systems and traffic to spot unusual behaviour early." }],
              [{ vi: "Ứng phó", en: "Respond" }, { vi: "Cô lập (ngắt mạng) máy bị nhiễm; thông báo các bên liên quan.", en: "Isolate (disconnect) infected machines; inform the people affected." }],
              [{ vi: "Khôi phục", en: "Recover" }, { vi: "Làm sạch, cài lại; khôi phục từ bản sao lưu; phân tích nguyên nhân.", en: "Clean or reinstall; restore from backups; find the cause." }]
            ] } }],
          [{ hinh: "tin12-bai20/tin12-h20-2.svg", alt: "Công việc của người quản trị trước, trong và sau một sự cố an ninh mạng", chu: { vi: "Hình 20.2. Trước, trong và sau sự cố", en: "Figure 20.2. Before, during and after an incident" } }]
        ] }
      ],
      giang: [["A backup kept on the same network can be locked too.", "Bản sao lưu để chung mạng cũng có thể bị mã hoá."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Sự cố này do ai xử lí? (Python)", en: "Who handles this incident? (Python)" },
      khoi: [
        { p: { vi: "Mô tả sự cố bằng một câu tiếng Anh. Chương trình tìm từ khoá, cho biết nghề quản trị nào phụ trách và việc cần làm.", en: "Describe an incident in one English sentence. The program finds key words and names the admin job in charge and what to do." } },
        { py: "# Who should handle it? Match an incident to an IT administration job\nimport re\nROLES = [\n    (\"Network administrator\", [\"network\", \"wifi\", \"router\", \"internet\", \"traffic\", \"slow\"]),\n    (\"Information security specialist\", [\"attack\", \"hacker\", \"unauthorized\", \"ransomware\", \"virus\", \"leak\", \"phishing\"]),\n    (\"System administrator\", [\"server\", \"patch\", \"update\", \"backup\", \"account\", \"password\", \"down\"]),\n    (\"Database administrator\", [\"database\", \"data\", \"query\", \"records\"]),\n    (\"IT project manager\", [\"project\", \"deadline\", \"budget\", \"plan\"]),\n]\nSTEPS = {\n    \"Network administrator\": \"check devices and traffic, fix the connection\",\n    \"Information security specialist\": \"isolate infected machines, find the hole, report\",\n    \"System administrator\": \"restore from backup, install patches, check accounts\",\n    \"Database administrator\": \"restore the database, check permissions\",\n    \"IT project manager\": \"update the plan, assign people, track progress\",\n}\ntext = input(\"Describe the incident in English: \").lower()\nhits = 0\nfor role, words in ROLES:\n    found = [w for w in words if re.search(r\"\\b\" + w + r\"\\b\", text)]\n    if found:\n        hits += 1\n        print(role, \"(\" + \", \".join(found) + \"):\", STEPS[role])\nif hits == 0:\n    print(\"Not clear: ask more questions, then call the system administrator.\")\nelse:\n    print(hits, \"job(s) involved - big organisations have a team for each.\")", vao: "The website is slow and a hacker got unauthorized access to customer data" },
        { p: { vi: "Thử: `Ransomware locked the server`; `The school wifi is down`; `The project is behind its deadline`.", en: "Try: `Ransomware locked the server`; `The school wifi is down`; `The project is behind its deadline`." } }
      ],
      giang: [["Big incidents need several admins working together.", "Sự cố lớn cần nhiều người quản trị cùng phối hợp."]],
      lenh: [["Write an incident from the news and test it.", "Viết một sự cố trên báo và chạy thử."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Quản trị mạng cấu hình thiết bị mạng và theo dõi hiệu suất.", en: "Network admins configure devices and monitor performance.", dung: true },
          { vi: "Nghề quản trị và nghề lập trình là một.", en: "IT administration and programming are the same job.", dung: false, giai: { vi: "Liên quan nhưng khác trọng tâm: quản trị vận hành, bảo vệ hệ thống; lập trình viết phần mềm.", en: "Related but different: admins run and protect systems; programmers write software." } },
          { vi: "Cô lập máy bị nhiễm giúp mã độc không lây tiếp.", en: "Isolating infected machines stops malware spreading.", dung: true },
          { vi: "Người quản trị được xem mọi dữ liệu vì có quyền cao.", en: "Admins may read any data because they have high rights.", dung: false, giai: { vi: "Chỉ truy cập dữ liệu trong phạm vi công việc.", en: "Only data within their job." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2a. Nhu cầu nhân lực", en: "Period 2 · 2a. Demand for workers" },
      tieu: { vi: "Hoạt động: thảo luận về nhu cầu nhân lực", en: "Activity: discussing the demand" },
      khoi: [
        { cot: [
          [{ p: { vi: "Nhu cầu nhân lực của nhóm nghề quản trị hiện tại và tương lai gần thế nào?", en: "What is the demand for IT administrators now and in the near future?" } },
          { so: [
            { vi: "Chuyển đổi số ở mọi lĩnh vực: nhà nước, ngân hàng, y tế, giáo dục.", en: "Digital transformation in every field: government, banking, health, education." },
            { vi: "Thương mại điện tử, ứng dụng di động, dịch vụ trực tuyến, điện toán đám mây phát triển.", en: "E-commerce, mobile apps, online services and cloud computing are growing." },
            { vi: "Tấn công mạng ngày càng nhiều, tinh vi: cần chuyên gia an ninh mạng.", en: "Cyber attacks are more frequent and clever: security experts are needed." },
            { vi: "Nhiều dự án CNTT: cần người quản lí dự án.", en: "More IT projects: project managers are needed." }
          ] }],
          [{ p: { vi: "**Xu hướng:** quản trị hệ thống trên đám mây; tự động hoá bằng kịch bản (script), công cụ giám sát có AI; bảo vệ dữ liệu cá nhân ngày càng được coi trọng.", en: "**Trends:** cloud system administration; automation with scripts and AI monitoring tools; more focus on personal data protection." } },
          { ghiNho: [{ vi: "Nhu cầu đang tăng và dự báo còn tiếp tục tăng.", en: "Demand is rising and is expected to keep rising." }] }]
        ] }
      ],
      giang: [["Security experts are hard to find, so they are well paid.", "Chuyên gia bảo mật khó tìm nên thường được trả lương cao."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Máy nào chưa vá lỗi? (Python)", en: "Which machines are not patched? (Python)" },
      khoi: [
        { p: { vi: "Gõ danh sách máy theo dạng `tên yes/no` (đã cập nhật bản vá chưa), cách nhau dấu phẩy. Chương trình liệt kê máy chưa vá, tính tỉ lệ rủi ro và ưu tiên máy chủ.", en: "Type the machines as `name yes/no` (patched or not), separated by commas. The program lists unpatched machines, works out the risk and puts servers first." } },
        { py: "# Patch check: which machines are open to a known security hole?\nline = input(\"Machines (name yes/no for patched), comma-separated: \")\nok, risky, bad = [], [], []\nfor item in line.split(\",\"):\n    parts = item.split()\n    if len(parts) != 2 or parts[1].lower() not in (\"yes\", \"no\"):\n        if item.strip():\n            bad.append(item.strip())\n        continue\n    (ok if parts[1].lower() == \"yes\" else risky).append(parts[0])\ntotal = len(ok) + len(risky)\nfor b in bad:\n    print(\"Skipped:\", b, \"(write a name, then yes or no)\")\nif total == 0:\n    print(\"No machines to check.\")\nelse:\n    print(\"Patched:\", \", \".join(ok) if ok else \"none\")\n    print(\"Not patched:\", \", \".join(risky) if risky else \"none\")\n    pct = round(100 * len(risky) / total)\n    print(\"Risk:\", str(pct) + \"% of\", total, \"machine(s) are open to the hole\")\n    if risky:\n        print(\"Action: install the patch on\", \", \".join(risky) + \"; back up data first\")\n        if any(r.lower().startswith(\"server\") for r in risky):\n            print(\"Warning: a server is not patched - fix it first, it serves everyone\")\n    else:\n        print(\"All machines are patched. Keep checking every month.\")", vao: "pc1 yes, pc2 no, server1 no, pc3 yes" },
        { p: { vi: "Thử với phòng máy của lớp: 10 máy, vài máy chưa cập nhật.", en: "Try it with your lab: 10 computers, some not updated." } }
      ],
      giang: [["WannaCry only hurt the machines without the patch.", "WannaCry chỉ gây hại cho những máy chưa có bản vá."]],
      lenh: [["Which machine should the admin patch first, and why?", "Người quản trị nên vá máy nào trước, vì sao?"]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2b. Ngành học liên quan", en: "Period 2 · 2b. Related programmes" },
      tieu: { vi: "Học gì để làm nghề quản trị?", en: "What can you study for IT administration?" },
      khoi: [
        { bang: {
          dau: [{ vi: "Trình độ", en: "Level" }, { vi: "Ngành học, khoá học", en: "Programmes and courses" }],
          hang: [
            [{ vi: "Trung cấp, cao đẳng", en: "Vocational school, college" }, { vi: "Quản trị mạng máy tính; Quản trị cơ sở dữ liệu; Công nghệ thông tin", en: "Network administration; Database administration; Information technology" }],
            [{ vi: "Đại học", en: "University" }, { vi: "Mạng máy tính và truyền thông dữ liệu; An toàn thông tin; Hệ thống thông tin; Hệ thống thông tin quản lí; CNTT; Kĩ thuật máy tính", en: "Computer networks and data communications; Information security; Information systems; Management information systems; IT; Computer engineering" }],
            [{ vi: "Khoá ngắn hạn, chứng chỉ", en: "Short courses, certificates" }, { vi: "Quản trị mạng, hệ thống, an ninh mạng; chứng chỉ của các hãng", en: "Network, system and security courses; vendor certificates" }]
          ] } },
        { p: { vi: "**Câu hỏi.** Tra cứu cơ sở đào tạo ở địa phương em có các ngành trên; ghi tên cơ sở, ngành, trình độ, thời gian; dùng trang tuyển sinh chính thức.", en: "**Question.** Look up places near you that teach these programmes; note the school, programme, level and length; use official admission pages." } }
      ],
      giang: [["Look for names with network, security or information systems.", "Tìm các ngành có tên mạng máy tính, an toàn thông tin hoặc hệ thống thông tin."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Đạo đức và pháp luật", en: "Period 2 · Ethics and the law" },
      tieu: { vi: "Quyền cao đi kèm trách nhiệm lớn", en: "High rights come with great responsibility" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Đừng nhầm nghề quản trị (vận hành, bảo vệ hệ thống) với lập trình (viết phần mềm) hay sửa chữa máy đơn lẻ (Bài 19).", en: "Don't mix up IT administration (running and protecting systems) with programming (writing software) or repairing single computers (Lesson 19)." },
            { vi: "Kiến thức về tấn công chỉ dùng để phòng thủ. Tự ý dò quét, xâm nhập hệ thống của người khác là vi phạm pháp luật, dù chỉ “để thử”.", en: "Attack knowledge is for defence only. Scanning or breaking into someone else's system without permission is illegal, even “just to test”." },
            { vi: "Người quản trị không xem, sao chép dữ liệu ngoài phạm vi công việc.", en: "Admins do not read or copy data outside their job." }
          ] }],
          [{ hoi: { cau: { vi: "Vì sao người quản trị cần hiểu biết pháp luật?", en: "Why does an admin need to know the law?" }, chon: [{ vi: "Để tấn công đối thủ", en: "To attack competitors" }, { vi: "Để tuân thủ quy định về an toàn thông tin, dữ liệu cá nhân và biết giới hạn quyền hạn", en: "To follow information security and data rules and know the limits of their rights" }, { vi: "Không cần thiết", en: "It is not needed" }], dung: 1, giai: { vi: "Và để xử lí sự cố đúng quy định.", en: "And to handle incidents by the rules." } } }]
        ] }
      ],
      giang: [["Being trusted with the keys means never misusing them.", "Được giao chìa khoá thì không bao giờ được lạm dụng."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Công ti trực tuyến cần tuyển ai?", en: "Who should the online company hire?" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập.** Trình bày nhiệm vụ cụ thể của từng nghề kèm ví dụ: quản trị mạng – cấu hình Wi-Fi toàn trường; quản trị hệ thống – vá máy chủ hằng tháng; bảo mật – rà soát lỗ hổng website trường; quản trị CSDL – sao lưu CSDL điểm.", en: "**Practice.** Explain each job with an example: network admin – set up the school Wi-Fi; system admin – patch servers every month; security – check the school website for holes; DBA – back up the marks database." } }],
          [{ p: { vi: "**Vận dụng.** Website một công ti bán hàng trực tuyến thường chậm, có lúc ngừng, từng có dấu hiệu truy cập trái phép dữ liệu khách hàng. Em sẽ tuyển ai?", en: "**Application.** An online shop's website is often slow, sometimes down, and customer data may have been accessed without permission. Who would you hire?" } },
          { so: [
            { vi: "Chuyên gia bảo mật: ưu tiên hàng đầu vì liên quan dữ liệu khách hàng.", en: "A security specialist: the top priority because customer data is at risk." },
            { vi: "Quản trị mạng, quản trị hệ thống: theo dõi hiệu suất, nâng cấp, cân bằng tải, sao lưu.", en: "Network and system admins: monitor performance, upgrade, balance the load, back up." },
            { vi: "Công ti nhỏ: một quản trị hệ thống biết bảo mật, kết hợp thuê dịch vụ an ninh mạng.", en: "A small company: one system admin with security skills plus an outside security service." }
          ] }]
        ] }
      ],
      giang: [["Explain your choice with because.", "Giải thích lựa chọn của em bằng because."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể ba công việc chính của nhóm nghề quản trị.", en: "Name the three main admin jobs." }, dap: { vi: "Quản trị mạng; bảo mật hệ thống thông tin; quản trị và bảo trì hệ thống.", en: "Network administration; information security; system administration and maintenance." } },
          { cau: { vi: "Vì sao WannaCry lây được nhiều máy?", en: "Why did WannaCry infect so many computers?" }, chon: [{ vi: "Máy chưa cập nhật bản vá", en: "They had not installed the patch" }, { vi: "Máy quá mới", en: "They were too new" }, { vi: "Máy tắt nguồn", en: "They were switched off" }], dung: 0, dap: { vi: "Vì máy chưa cập nhật bản vá.", en: "Because they had not installed the patch." } },
          { cau: { vi: "Trường muốn Wi-Fi và máy chủ điểm ổn định, an toàn: cần ai?", en: "A school wants stable, safe Wi-Fi and a marks server: who?" }, dap: { vi: "Quản trị mạng và quản trị hệ thống (có kiến thức bảo mật).", en: "A network admin and a system admin (with security skills)." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Một ngành đại học liên quan?", en: "One related university programme?" }, dap: { vi: "Ví dụ: An toàn thông tin; Mạng máy tính và truyền thông dữ liệu; Hệ thống thông tin.", en: "For example information security, computer networks, information systems." } },
          { cau: { vi: "Ba lí do nhu cầu nhân lực tăng?", en: "Three reasons demand is rising?" }, dap: { vi: "Chuyển đổi số; dịch vụ trực tuyến, đám mây phát triển; tấn công mạng tăng.", en: "Digital transformation; growing online and cloud services; more cyber attacks." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "ADMIN", hang: [
          { dap: "PATCH", vt: 1, goiY: { vi: "Bản vá lỗ hổng phần mềm.", en: "An update that closes a hole." } },
          { dap: "DATABASE", vt: 0, goiY: { vi: "Cơ sở dữ liệu.", en: "An organised store of data." } },
          { dap: "MONITOR", vt: 0, goiY: { vi: "Giám sát hệ thống.", en: "Watch a system all the time." } },
          { dap: "FIREWALL", vt: 1, goiY: { vi: "Tường lửa chặn lưu lượng lạ.", en: "It blocks strange traffic." } },
          { dap: "NETWORK", vt: 0, goiY: { vi: "Mạng máy tính.", en: "Computers linked together." } }
        ], loiKet: { vi: "ADMIN – người quản trị.", en: "ADMIN – short for administrator." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Nhóm nghề quản trị giữ hệ thống thông tin ổn định, an toàn, hiệu quả: quản trị mạng, bảo mật, quản trị hệ thống (thêm: CSDL, dự án).", en: "IT administrators keep information systems stable, safe and efficient: network, security, system (also database and projects)." },
          { vi: "Kiến thức mạng, hệ thống, bảo mật, pháp luật; kĩ năng giao tiếp, làm việc nhóm, tự học.", en: "Knowledge of networks, systems, security and the law; communication, teamwork and self-study." },
          { vi: "Nhu cầu tăng do chuyển đổi số và tấn công mạng; ngành An toàn thông tin, Mạng máy tính, Hệ thống thông tin…", en: "Demand grows with digital transformation and cyber attacks; programmes such as information security, networks, information systems…" }
        ] },
        { so: [
          { vi: "Tra cứu cơ sở đào tạo ở địa phương.", en: "Look up local training places." },
          { vi: "Nhóm chọn một nghề ở Bài 19–20 để giới thiệu ở hội thảo.", en: "Each group picks a job from Lessons 19–20 to present at the workshop." },
          { vi: "Chuẩn bị Bài 21. Hội thảo hướng nghiệp.", en: "Prepare for Lesson 21. Career workshop." }
        ] }
      ],
      giang: [["Keep your own devices patched and backed up starting today.", "Từ hôm nay hãy cập nhật bản vá và sao lưu thiết bị của em."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 21. Hội thảo hướng nghiệp.", en: "See you in Lesson 21. Career workshop." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"g": [["WannaCry locked files on thousands of computers and asked for money.", "WannaCry khoá tệp trên hàng nghìn máy và đòi tiền chuộc."]], "t": [["ransomware", "/ˈrænsəmweə/", "mã độc tống tiền"]], "q": [["How could updating Windows have stopped WannaCry?", "Cập nhật Windows có thể ngăn WannaCry thế nào?", "The update fixed the security hole it used (vá lỗ hổng)."]]}, "7": {"t": [["network administrator", "/ˈnetwɜːk ədˈmɪnɪstreɪtə/", "quản trị mạng"], ["system administrator", "/ˈsɪstəm ədˈmɪnɪstreɪtə/", "quản trị hệ thống"]]}, "8": {"t": [["firewall", "/ˈfaɪəwɔːl/", "tường lửa"], ["patch", "/pætʃ/", "bản vá"]]}, "9": {"g": [["Before an attack, prevent it; during it, limit the damage; after it, recover and learn.", "Trước tấn công thì phòng ngừa; trong lúc thì hạn chế thiệt hại; sau đó khôi phục và rút kinh nghiệm."]], "t": [["prevent", "/prɪˈvent/", "phòng ngừa"], ["recover", "/rɪˈkʌvə/", "khôi phục"]]}, "10": {"m": "Cho HS mô tả một sự cố bằng tiếng Anh và đoán ai xử lí trước khi chạy chương trình."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"l": [["Discuss in pairs and give one reason for the demand.", "Thảo luận theo cặp, nêu một lí do của nhu cầu."]]}, "13": {"q": [["Why are unpatched machines dangerous for the whole network?", "Vì sao máy chưa vá nguy hiểm cho cả mạng?", "Malware can enter through them and spread (mã độc vào qua đó và lây lan)."]]}, "14": {"t": [["certificate", "/səˈtɪfɪkət/", "chứng chỉ"]]}, "15": {"g": [["Administrators have high rights, so they must be honest and keep secrets.", "Người quản trị có quyền cao nên phải trung thực, giữ bí mật."]], "t": [["ethics", "/ˈeθɪks/", "đạo đức nghề nghiệp"]]}, "16": {"l": [["Explain each job with an example from the company.", "Giải thích từng công việc bằng ví dụ ở công ty."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What should an administrator do after a cyber incident?", "Sau sự cố an ninh mạng, người quản trị nên làm gì?", "Recover the systems and learn from it."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
