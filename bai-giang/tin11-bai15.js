/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT, trang 73–76 (qua trang tóm tắt tin-hoc/tin11-bai15.html). Chưa đối chiếu với tệp PowerPoint Bài 15 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết, khớp ghi chú PPCT ngày 15/12); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI và bảo mật) là mở rộng.
   Bảng quyền guest/moderator/admin và các câu GRANT là ví dụ của trang tóm tắt (cú pháp MySQL); hai chương trình Python là mô phỏng tự soạn.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai15/. */
window.BAI_GIANG = {
  ma: "tin11-bai15",
  tieuDe: { vi: "Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu", en: "Lesson 15. Database system security and safety" },
  tomTat: "../tin-hoc/tin11-bai15.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 15 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 15 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn lại Bài 14: câu lệnh GRANT, REVOKE và CSDL music.", en: "Review Lesson 14: GRANT, REVOKE and the music database." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 15 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên các nhóm người dùng. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh chính sách bảo mật cho CSDL của lớp. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 15 in English. New classes: Level 1 – only the word list and the names of the user groups. Stronger classes: Level 3 – groups present a security policy for a class database in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 15; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "account", am: "/əˈkaʊnt/", nghia: "tài khoản", cau: "Each teacher has an account with a user name and a password." },
        { tu: "authenticate", am: "/ɔːˈθentɪkeɪt/", nghia: "xác thực", cau: "The DBMS authenticates you when you log in." },
        { tu: "permission", am: "/pəˈmɪʃn/", nghia: "quyền (được phép làm gì)", cau: "Guests only have permission to view the data." },
        { tu: "policy", am: "/ˈpɒləsi/", nghia: "chính sách", cau: "Our security policy says: never share your password." },
        { tu: "log", am: "/lɒɡ/", nghia: "nhật kí (hoạt động)", cau: "The log shows who changed the marks and when." },
        { tu: "incident", am: "/ˈɪnsɪdənt/", nghia: "sự cố", cau: "A power cut is an incident that can damage data." },
        { tu: "backup", am: "/ˈbækʌp/", nghia: "bản sao lưu; sao lưu", cau: "We make a backup of the database every night." },
        { tu: "restore", am: "/rɪˈstɔː(r)/", nghia: "khôi phục", cau: "After the disk failed, we restored the data from the backup." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Nêu quy định", en: "Stating rules" }, mau: ["Users must not share their passwords.", "Only the admin is allowed to drop a table."] },
          { chucNang: { vi: "Nêu nguyên nhân – cách khắc phục", en: "Giving causes and solutions" }, mau: ["If the power goes off suddenly, data may be damaged, so we use a UPS.", "To prevent data loss, we back up the database every day."] },
          { chucNang: { vi: "Phân biệt", en: "Distinguishing" }, mau: ["Security is about who can access data; safety is about not losing data.", "A backup is a copy; restoring means using that copy to get the data back."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc thông báo của chương trình kiểm tra quyền và chương trình sao lưu – khôi phục, khi đề xuất cách phân quyền cho trung tâm tiếng Anh và khi nêu sự cố – cách khắc phục.", en: "Ss use English when they read the messages of the permission-check and backup–restore programs, when they propose rights for the English centre and when they match incidents with solutions." }
      },
      c4: {
        content: { vi: "Bảo mật hệ CSDL: tài khoản, xác thực, phân quyền theo nhóm, chính sách bảo mật. An toàn dữ liệu: sự cố, cách hạn chế và khắc phục, sao lưu – khôi phục định kì.", en: "Database security: accounts, authentication, rights by group, security policy. Data safety: incidents, how to prevent and fix them, regular backup and restore." },
        communication: { vi: "Dùng mẫu câu ở mục b để nêu quy định, nêu nguyên nhân – cách khắc phục, phân biệt bảo mật với an toàn.", en: "Use the frames in b) to state rules, give causes and solutions and tell security from safety." },
        cognition: { vi: "Thiết kế bảng phân quyền theo nguyên tắc quyền tối thiểu; tính lượng dữ liệu mất theo chu kì sao lưu; đánh giá rủi ro.", en: "Design a rights table using least privilege; work out how much data is lost for a backup cycle; judge risks." },
        culture: { vi: "Có ý thức giữ tài khoản, tôn trọng dữ liệu cá nhân của người khác, cảnh giác với lừa đảo lấy mật khẩu.", en: "Take care of your account, respect other people's personal data and watch out for password scams." }
      },
      phieu: {
        tomTat: [
          "Database security means stopping access that is not allowed: people without rights cannot view, add, change or delete data.",
          "A DBMS gives each user an account, authenticates users when they log in, puts users into groups and gives each group only the rights it needs (GRANT, REVOKE).",
          "A security policy includes rules for users, rules about the network, hardware and software, a list of groups, accounts and rights, and monitoring with a log and an incident plan.",
          "Data safety means data is not wrong or lost when hardware or software fails. Besides a stable power supply and good equipment, the key measure is a regular backup, so data can be restored."
        ],
        viDu: {
          de: "A school backs up its marks database every Sunday night. The disk fails on Friday afternoon. Which marks are lost, and how could the school lose less?",
          buoc: [
            "Step 1 – The last backup was made on Sunday night, so the restored database is as it was on Sunday.",
            "Step 2 – All marks entered from Monday to Friday afternoon are lost (almost five school days).",
            "Step 3 – Back up more often (for example every night) and keep the copy on another device, so at most one day of changes is lost."
          ]
        },
        cau: [
          { loai: "chon", de: "Which statement gives a user the right to view every table of the music database?", chon: ["REVOKE SELECT ON music.* FROM 'guest';", "GRANT SELECT ON music.* TO 'guest';", "DELETE FROM music;", "CREATE USER music;"], dung: 1, dap: "B. GRANT SELECT ON music.* TO 'guest';" },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["authenticate", "xác thực"], ["permission", "quyền"], ["backup", "sao lưu"], ["restore", "khôi phục"]], dap: "1 – xác thực; 2 – quyền; 3 – sao lưu; 4 – khôi phục." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A strong password alone is enough to keep a database secure.", dung: false }, { en: "The group with the most rights should have the fewest people.", dung: true }, { en: "Keeping the backup on the same disk as the data is safe.", dung: false }, { en: "A log helps find unusual access.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "A shop backs up its database every 3 days (day 0, day 3, day 6, …). A virus destroys the data at the end of day 8. How many days of changes are lost?", dap: "The last backup was on day 6, so the changes of days 7 and 8 are lost: 2 days." },
          { loai: "giaiThich", de: "Explain in English why guests of a music website should not be allowed to delete songs.", dap: "Anyone can be a guest without logging in, so if guests could delete songs, any stranger could destroy the data and nobody would know who did it." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 15."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được thế nào là bảo mật hệ CSDL và các biện pháp: tài khoản, xác thực, phân quyền theo nhóm.", en: "Explains database security and its measures: accounts, authentication, rights by group." },
          { vi: "Kể được bốn nội dung của chính sách bảo mật.", en: "Lists the four parts of a security policy." },
          { vi: "Nêu được một số sự cố, cách hạn chế, khắc phục và vì sao phải sao lưu định kì.", en: "Names some incidents, how to prevent and fix them, and why regular backups matter." }
        ],
        ngonNgu: [
          { vi: "Dùng mẫu câu If …, … so … để nêu sự cố và cách khắc phục.", en: "Uses If …, … so … to give an incident and its solution." },
          { vi: "Dùng đúng account, permission, backup, restore.", en: "Uses account, permission, backup and restore correctly." }
        ],
        exit: [
          { vi: "Nêu một lí do khiến phân quyền vô tác dụng nếu người dùng thiếu ý thức.", en: "Give one reason why rights are useless if users are careless." },
          { vi: "Sao lưu và khôi phục khác nhau thế nào?", en: "How are backup and restore different?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: làm gì để CSDL an toàn?", en: "Warm-up: how do we keep a database safe?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu được ý tưởng ban đầu về bảo mật, an toàn.", en: "Know the objectives; meet the key words; give first ideas on security and safety." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động về các vụ đánh cắp dữ liệu; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question on data theft; the matching game." },
        sanPham: { vi: "Ý kiến của nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What should we do to keep a database secure and safe?", "Cần làm gì để CSDL được bảo mật và an toàn?"]] },
          thucHien: { vi: "Nhóm thảo luận, ghi ý vào hai cột Bảo mật và An toàn; chơi ghép thẻ.", en: "Groups discuss and write ideas in two columns, Security and Safety; they play the matching game.", noi: [["Write your ideas in two columns.", "Ghi ý vào hai cột."]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["Is that about security or safety?", "Ý đó thuộc bảo mật hay an toàn?"]] },
          ketLuan: { vi: "GV dẫn vào bài: bảo mật là chặn người không có quyền; an toàn là không để mất dữ liệu.", en: "T leads in: security stops people without rights; safety means not losing data.", noi: [["Security: who. Safety: not lost.", "Bảo mật: ai được vào. An toàn: không bị mất."]] }
        } },
      { ten: { vi: "Bảo mật: phân quyền và chính sách bảo mật", en: "Security: rights and a security policy" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Biết cách phân quyền theo nhóm người dùng; biết các quy định của chính sách bảo mật.", en: "Know how to give rights by user group; know the rules of a security policy." },
        noiDung: { vi: "Hoạt động 1 và Hình 15.1; tài khoản, xác thực, bảng quyền guest/moderator/admin; chương trình kiểm tra quyền; chính sách bảo mật; Đúng/Sai.", en: "Activity 1 and Figure 15.1; accounts, authentication, the guest/moderator/admin table; the permission-check program; the security policy; true/false." },
        sanPham: { vi: "Bảng bốn nhóm người dùng; kết quả chương trình.", en: "The four-group table; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 (slide 7), giảng phân quyền (slide 8), giao chạy chương trình (slide 9), giảng chính sách bảo mật (slide 10).", en: "T sets Activity 1 (slide 7), explains rights (slide 8), sets the program (slide 9) and explains the security policy (slide 10).", noi: [["Which group may add songs but not delete them?", "Nhóm nào được thêm bản nhạc nhưng không được xoá?"]] },
          thucHien: { vi: "Nhóm chia người dùng trang nhạc thành nhóm; HS chạy chương trình với các tài khoản, thao tác khác nhau.", en: "Groups divide the music site's users into groups; Ss run the program with different accounts and actions.", noi: [["Try a wrong password, then a forbidden action.", "Thử sai mật khẩu, rồi thử thao tác không được phép."]] },
          baoCao: { vi: "Nhóm trình bày bảng phân quyền; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present their rights table; the class plays true/false (slide 11).", noi: [["Read your table aloud.", "Đọc bảng của nhóm em."]] },
          ketLuan: { vi: "GV chốt: tài khoản → xác thực → kiểm tra quyền; mỗi người chỉ có quyền cần cho công việc; cần chính sách bảo mật bốn nội dung.", en: "T concludes: account → authentication → rights check; each person only gets the rights they need; a policy has four parts.", noi: [["Only the rights you need.", "Chỉ cấp quyền cần thiết."]] }
        } },
      { ten: { vi: "An toàn dữ liệu: sự cố, sao lưu và khôi phục", en: "Data safety: incidents, backup and restore" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nêu được sự cố, cách hạn chế, khắc phục; hiểu vai trò của sao lưu định kì; vận dụng phân quyền cho tình huống thực tế.", en: "Name incidents and how to prevent and fix them; understand regular backups; apply rights to a real case." },
        noiDung: { vi: "Hoạt động 2 và Hình 15.2; chương trình sao lưu – khôi phục với SQLite; sao lưu định kì; luyện tập và vận dụng (trung tâm tiếng Anh); AI.", en: "Activity 2 and Figure 15.2; the SQLite backup–restore program; regular backups; practice and application (the English centre); AI." },
        sanPham: { vi: "Bảng sự cố – cách khắc phục; kết quả chương trình; bảng phân quyền trung tâm tiếng Anh.", en: "The incident–solution table; the program output; the English centre rights table." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 2 (slide 12), giao chạy chương trình (slide 13), giảng sao lưu định kì (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T sets Activity 2 (slide 12), sets the program (slide 13), explains regular backups (slide 14), sets the practice and application (slide 15) and discusses AI (slide 16).", noi: [["Name one incident and how to deal with it.", "Kể một sự cố và cách xử lí."]] },
          thucHien: { vi: "HS chạy chương trình với y; nhóm lập bảng phân quyền trung tâm tiếng Anh.", en: "Ss run the program with y; groups make the English centre rights table.", noi: [["Which mark is lost after the restore?", "Sau khi khôi phục, điểm nào bị mất?"]] },
          baoCao: { vi: "Nhóm trình bày bảng phân quyền và câu GRANT; cả lớp nhận xét.", en: "Groups present their table and GRANT statements; the class comments.", noi: [["Does each teacher have only the rights they need?", "Mỗi giáo viên chỉ có quyền cần thiết chưa?"]] },
          ketLuan: { vi: "GV chốt: không loại bỏ được mọi sự cố; phải sao lưu định kì, cất bản sao ở nơi khác.", en: "T concludes: we cannot stop every incident; back up regularly and keep the copy somewhere else.", noi: [["Back up often, keep it far away.", "Sao lưu thường xuyên, cất ở nơi khác."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ BACKUP.", en: "A 6-box game; the BACKUP crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá BACKUP.", en: "Mystery box answers; the keyword BACKUP." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; chính sách bảo mật cho CSDL của lớp; chuẩn bị Bài 16.", en: "Key points; a security policy for the class database; preparing for Lesson 16." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 16 (slide 20).", en: "T comments and asks Ss to prepare Lesson 16 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", en: "Topic 4. Introduction to database systems" },
      tieu: { vi: "Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu", en: "Lesson 15. Database system security and safety" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn how to protect a database from bad people and from accidents.", "Chào cả lớp. Hôm nay ta học cách bảo vệ CSDL khỏi kẻ xấu và khỏi sự cố."],
        ["Lesson 15: database system security and safety. It is the last lesson of Topic 4.", "Bài 15: Bảo mật và an toàn hệ cơ sở dữ liệu, bài cuối của Chủ đề 4."]
      ],
      lenh: [["Open your textbooks to page 73, please.", "Các em mở sách trang 73."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết tầm quan trọng của việc bảo mật và bảo đảm an toàn cho hệ CSDL.", en: "Know why database security and safety matter." },
          { vi: "Biết cách phân quyền truy cập theo nhóm người dùng và một số quy định cần có trong chính sách bảo mật.", en: "Know how to give access rights by user group and some rules of a security policy." },
          { vi: "Biết một số sự cố làm mất an toàn dữ liệu, cách hạn chế, khắc phục và vai trò của sao lưu định kì.", en: "Know some incidents that put data at risk, how to prevent and fix them, and why regular backups matter." }
        ] }
      ],
      giang: [["Two big ideas today: security and safety.", "Hai ý lớn hôm nay: bảo mật và an toàn."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Thiết kế bảng phân quyền; chạy thử sao lưu – khôi phục với SQLite; giữ tài khoản và mật khẩu của mình an toàn.", en: "Design a rights table; try backup and restore with SQLite; keep your own account and password safe." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết AI giúp phát hiện truy cập bất thường nhưng kẻ xấu cũng dùng AI để lừa lấy mật khẩu.", en: "Know that AI helps spot unusual access, but criminals also use AI to trick people into giving passwords." }]
          ] } }
      ],
      giang: [["Security is not only for experts. Your own password is part of it.", "Bảo mật không chỉ là việc của chuyên gia. Mật khẩu của em cũng là một phần."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["account", "/əˈkaʊnt/", "tài khoản"],
            ["authenticate", "/ɔːˈθentɪkeɪt/", "xác thực"],
            ["permission", "/pəˈmɪʃn/", "quyền"],
            ["policy", "/ˈpɒləsi/", "chính sách"],
            ["log", "/lɒɡ/", "nhật kí hoạt động"],
            ["incident", "/ˈɪnsɪdənt/", "sự cố"],
            ["backup", "/ˈbækʌp/", "bản sao lưu; sao lưu"],
            ["restore", "/rɪˈstɔː(r)/", "khôi phục"]
          ] } }
      ],
      tu: [["authenticate", "/ɔːˈθentɪkeɪt/", "xác thực"], ["incident", "/ˈɪnsɪdənt/", "sự cố"]],
      giang: [["Authenticate: au-THEN-ti-cate, stress on the second part. Backup is a noun; back up is the verb.", "Authenticate nhấn âm thứ hai. Backup là danh từ; back up là động từ."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Làm gì để CSDL an toàn?", en: "How do we keep a database secure and safe?" },
      khoi: [
        { p: { vi: "Mỗi hệ CSDL phục vụ một hệ thống quản lí: bán vé máy bay, đặt phòng khách sạn, bệnh án, kết quả học tập, mạng xã hội… Gần đây có nhiều vụ đánh cắp dữ liệu, chiếm tài khoản mạng xã hội để lừa đảo; một phần do CSDL chưa được bảo vệ tốt. Theo em, cần làm gì?", en: "Every database serves a system: plane tickets, hotel rooms, medical records, school marks, social networks… Recently there have been many data thefts and stolen social media accounts used for scams, partly because databases were not well protected. What should we do?" } },
        { cot: [
          [{ ds: [
            { vi: "**Bảo mật**: ai được vào, được làm gì?", en: "**Security**: who can get in, and what can they do?" }
          ] }],
          [{ ds: [
            { vi: "**An toàn**: làm sao để dữ liệu không bị sai, bị mất?", en: "**Safety**: how do we keep data from being wrong or lost?" }
          ] }]
        ] }
      ],
      giang: [["Think of your house: a lock keeps strangers out; insurance helps after a fire.", "Nghĩ đến ngôi nhà: khoá cửa ngăn người lạ; bảo hiểm giúp khi cháy."]],
      hoiGV: [["Give one idea for each column.", "Nêu một ý cho mỗi cột.", "Bảo mật: tài khoản, phân quyền, giữ kín mật khẩu, ghi nhật kí. An toàn: nguồn điện ổn định, thay thiết bị kịp thời, chống virus, sao lưu định kì."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["account", "tài khoản"],
          ["password", "mật khẩu"],
          ["permission", "quyền"],
          ["log", "nhật kí"],
          ["backup", "sao lưu"],
          ["restore", "khôi phục"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Bảo mật hệ CSDL", en: "Period 1 · 1. Database security" },
      tieu: { vi: "Hoạt động 1. Phân quyền truy cập", en: "Activity 1. Access rights" },
      khoi: [
        { p: { vi: "Trang web âm nhạc dùng CSDL music (Bài 14). Mọi người dùng Internet được tìm kiếm, xem bản nhạc mà không cần đăng nhập. Một số người được thêm dữ liệu mới. Cần tổ chức quyền truy cập thế nào?", en: "A music website uses the music database (Lesson 14). Anyone on the Internet can search and view songs without logging in. Some people may add new data. How should we organise access?" } },
        { cot: [
          [{ hinh: "tin11-bai15/tin11-h15-1.svg", alt: "Bốn nhóm người dùng với tập quyền tăng dần", chu: { vi: "Hình 15.1. Phân quyền truy cập theo nhóm người dùng", en: "Figure 15.1. Access rights by user group" } }],
          [{ bang: {
            dau: [{ vi: "Nhóm", en: "Group" }, { vi: "Quyền", en: "Rights" }],
            hang: [
              [{ vi: "1 – Khách (không đăng nhập)", en: "1 – Guests (no login)" }, { vi: "Chỉ tìm kiếm, xem", en: "Search and view only" }],
              [{ vi: "2", en: "2" }, { vi: "Thêm bản nhạc, nhạc sĩ, ca sĩ; không sửa, xoá", en: "Add songs, composers, singers; no changing or deleting" }],
              [{ vi: "3", en: "3" }, { vi: "Sửa, xoá dữ liệu; không đổi cấu trúc bảng", en: "Change and delete data; no changes to table structure" }],
              [{ vi: "4", en: "4" }, { vi: "Toàn quyền, kể cả tạo bảng mới", en: "All rights, including creating tables" }]
            ] } }]
        ] },
        { p: { vi: "Nhóm 2, 3, 4 phải có tài khoản và đăng nhập thì hệ thống mới biết người đó thuộc nhóm nào.", en: "Groups 2, 3 and 4 need an account and must log in, so the system knows which group a person is in." } }
      ],
      giang: [["The more rights a group has, the fewer people it should have.", "Nhóm có quyền càng cao thì càng ít người."]],
      hoiGV: [["Why do guests not need an account?", "Vì sao khách không cần tài khoản?", "Khách chỉ xem, không thay đổi được dữ liệu, nên hệ thống không cần biết khách là ai."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · a) Phân quyền truy cập", en: "Period 1 · a) Access rights" },
      tieu: { vi: "Tài khoản, xác thực và cấp quyền", en: "Accounts, authentication and granting rights" },
      khoi: [
        { p: { vi: "**Bảo mật hệ CSDL** là ngăn chặn các truy cập không được phép: người không có quyền thì không xem, không thêm, sửa, xoá được dữ liệu.", en: "**Database security** means stopping access that is not allowed: people without rights cannot view, add, change or delete data." } },
        { cot: [
          [{ so: [
            { vi: "Mỗi người dùng có **tài khoản** (tên đăng nhập, mật khẩu); khi đăng nhập, hệ QTCSDL **xác thực** để biết là ai.", en: "Each user has an **account** (user name, password); at login the DBMS **authenticates** the user." },
            { vi: "Người dùng chia thành **nhóm**; mỗi nhóm, mỗi tài khoản có một số **quyền**. Hệ QTCSDL chỉ cho làm thao tác nằm trong quyền.", en: "Users are put into **groups**; each group or account has some **rights**. The DBMS only allows actions within those rights." },
            { vi: "Cấp, thu hồi quyền bằng `GRANT`, `REVOKE` hoặc giao diện phần mềm quản trị.", en: "Rights are given and taken back with `GRANT`, `REVOKE` or the admin software." }
          ] }],
          [{ bang: {
            dau: [{ vi: "Tài khoản", en: "Account" }, { vi: "Quyền (ví dụ)", en: "Rights (example)" }],
            hang: [
              ["guest", { vi: "Chỉ xem: SELECT", en: "View only: SELECT" }],
              ["moderator", { vi: "SELECT, INSERT, UPDATE, DELETE; không đổi cấu trúc bảng", en: "SELECT, INSERT, UPDATE, DELETE; no structure changes" }],
              ["admin", { vi: "Toàn quyền; cấp, thu hồi quyền cho người khác", en: "All rights; gives and takes back others' rights" }]
            ] } }]
        ] },
        { p: { vi: "`GRANT SELECT ON music.* TO 'guest';` · `GRANT SELECT, INSERT, UPDATE, DELETE ON music.* TO 'mod';` · `GRANT ALL PRIVILEGES ON music.* TO 'admin';`", en: "`GRANT SELECT ON music.* TO 'guest';` · `GRANT SELECT, INSERT, UPDATE, DELETE ON music.* TO 'mod';` · `GRANT ALL PRIVILEGES ON music.* TO 'admin';`" } }
      ],
      giang: [["Rule of thumb: give each person only the rights their job needs.", "Nguyên tắc: mỗi người chỉ được cấp quyền cần cho công việc."]],
      hoiGV: [
        ["Does a user with rights on music automatically get rights on other databases?", "Người có quyền trên music có tự động truy cập được CSDL khác không?", "Không. Quyền cấp cho từng đối tượng: music.* chỉ là các bảng của music."],
        ["Summarise the rights of moderator and admin.", "Tóm tắt quyền của moderator và admin.", "moderator: xem, thêm, sửa, xoá dòng; không đổi cấu trúc, không cấp quyền. admin: toàn quyền, cấp và thu hồi quyền."]
      ]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: hệ QTCSDL kiểm tra quyền thế nào?", en: "Hands-on: how does a DBMS check rights?" },
      khoi: [
        { so: [
          { vi: "Gõ một dòng gồm: tên đăng nhập, mật khẩu, thao tác. Ví dụ: `lan L@n2026 DROP`.", en: "Type one line: user name, password, action. Example: `lan L@n2026 DROP`." },
          { vi: "Thử: `khach - SELECT`, `khach - DELETE`, `lan sai123 INSERT`, `quantri Qt#9x DROP`. Xem nhật kí (log) cuối chương trình.", en: "Try: `khach - SELECT`, `khach - DELETE`, `lan sai123 INSERT`, `quantri Qt#9x DROP`. Read the log at the end." }
        ] },
        { py: "quyen = {\n    \"guest\": [\"SELECT\"],\n    \"mod\":   [\"SELECT\", \"INSERT\", \"UPDATE\", \"DELETE\"],\n    \"admin\": [\"SELECT\", \"INSERT\", \"UPDATE\", \"DELETE\", \"CREATE\", \"DROP\", \"GRANT\"]\n}\n# tài khoản: tên -> (mật khẩu, nhóm); khách không cần mật khẩu\ntaikhoan = {\n    \"khach\":   (\"-\", \"guest\"),\n    \"lan\":     (\"L@n2026\", \"mod\"),\n    \"quantri\": (\"Qt#9x\", \"admin\")\n}\nnhatki = []\n\nten, mk, thaotac = input(\"user password action: \").split()\nthaotac = thaotac.upper()\nif ten not in taikhoan or taikhoan[ten][0] != mk:\n    print(\"Login failed: wrong user name or password.\")\n    nhatki.append(ten + \" LOGIN FAILED\")\nelse:\n    nhom = taikhoan[ten][1]\n    print(\"Authenticated:\", ten, \"(group \" + nhom + \")\")\n    if thaotac in quyen[nhom]:\n        print(\"Allowed:\", thaotac)\n        nhatki.append(ten + \" \" + thaotac + \" OK\")\n    else:\n        print(\"Denied: group\", nhom, \"has no\", thaotac, \"right.\")\n        nhatki.append(ten + \" \" + thaotac + \" DENIED\")\nprint(\"Log:\", nhatki)", vao: "lan L@n2026 DROP" },
        { hoi: { cau: { vi: "Tài khoản lan muốn xoá bảng (DROP). Muốn cho phép, ai làm và dùng lệnh gì?", en: "Account lan wants to drop a table. Who can allow it, and with which statement?" }, chon: [{ vi: "lan tự gõ GRANT cho mình", en: "lan types GRANT for herself" }, { vi: "admin dùng GRANT DROP … TO 'lan'", en: "admin uses GRANT DROP … TO 'lan'" }, { vi: "Khách dùng REVOKE", en: "A guest uses REVOKE" }], dung: 1, giai: { vi: "Chỉ admin có quyền GRANT. Nhưng nên cân nhắc: lan có thật cần quyền xoá bảng?", en: "Only admin has the GRANT right. But think first: does lan really need to drop tables?" } } }
      ],
      giang: [["Two checks: who are you, then what may you do.", "Hai bước kiểm tra: em là ai, rồi em được làm gì."]],
      lenh: [["Run it four times with the four examples.", "Chạy bốn lần với bốn ví dụ."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · b) Chính sách bảo mật", en: "Period 1 · b) Security policy" },
      tieu: { vi: "Phân quyền thôi chưa đủ", en: "Rights alone are not enough" },
      khoi: [
        { so: [
          { vi: "Quy định về **ý thức, trách nhiệm của người dùng** với tài khoản và dữ liệu (giữ kín mật khẩu, không cho mượn tài khoản, đăng xuất khi dùng xong…).", en: "Rules on **users' responsibility** for their accounts and data (keep passwords secret, never lend your account, log out after use…)." },
          { vi: "Quy định về **an ninh mạng**, phần cứng, phần mềm được sử dụng.", en: "Rules on **network security**, the hardware and software used." },
          { vi: "**Danh sách nhóm người dùng, tài khoản** và quyền hạn của mỗi nhóm, mỗi tài khoản.", en: "A **list of user groups and accounts** and the rights of each." },
          { vi: "**Giám sát**, ghi nhật kí các hoạt động truy cập; có kế hoạch xử lí khi xảy ra sự cố.", en: "**Monitoring**: keep a log of access and have a plan for incidents." }
        ] },
        { p: { vi: "Mở rộng (không có trong SGK): mật khẩu mạnh, mã hoá dữ liệu nhạy cảm, đặt máy chủ CSDL riêng, không mở cổng mạng mặc định ra Internet, cập nhật bản vá.", en: "Extra (not in the textbook): strong passwords, encrypting sensitive data, a separate database server, no default ports open to the Internet, installing updates." } }
      ],
      giang: [["If you lend your account, the system thinks your friend is you.", "Cho mượn tài khoản thì hệ thống tưởng bạn em chính là em."]],
      hoiGV: [["Why keep a log?", "Ghi nhật kí để làm gì?", "Biết ai đã làm gì, lúc nào; phát hiện truy cập bất thường, tìm nguyên nhân khi có sự cố."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Chỉ cần đặt mật khẩu là CSDL đã an toàn.", en: "A password alone makes a database secure.", dung: false, giai: { vi: "Còn phải phân quyền, giám sát, sao lưu và người dùng có ý thức.", en: "We also need rights, monitoring, backups and careful users." } },
          { vi: "Nhóm có quyền càng cao thì càng ít người.", en: "The group with the most rights should have the fewest people.", dung: true },
          { vi: "Cấp quyền cao nhất cho mọi người cho tiện là cách tốt.", en: "Giving everyone the highest rights is a good idea.", dung: false, giai: { vi: "Một người nhầm hoặc lộ mật khẩu có thể làm hỏng cả CSDL.", en: "One mistake or one leaked password could damage the whole database." } },
          { vi: "Nhật kí giúp phát hiện truy cập bất thường.", en: "A log helps spot unusual access.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Bảo đảm an toàn dữ liệu", en: "Period 2 · 2. Keeping data safe" },
      tieu: { vi: "Hoạt động 2. Sự cố và cách khắc phục", en: "Activity 2. Incidents and solutions" },
      khoi: [
        { p: { vi: "**Bảo đảm an toàn dữ liệu** là để dữ liệu không bị sai lệch, mất mát khi có sự cố phần cứng hay phần mềm.", en: "**Data safety** means data is not wrong or lost when hardware or software fails." } },
        { cot: [
          [{ hinh: "tin11-bai15/tin11-h15-2.svg", alt: "Các sự cố thường gặp và cách hạn chế, khắc phục", chu: { vi: "Hình 15.2. Một số sự cố và cách hạn chế, khắc phục", en: "Figure 15.2. Some incidents and how to deal with them" } }],
          [{ bang: {
            dau: [{ vi: "Sự cố", en: "Incident" }, { vi: "Cách hạn chế, khắc phục", en: "Prevention, solution" }],
            hang: [
              [{ vi: "Mất điện, điện yếu", en: "Power cut, weak power" }, { vi: "Bộ lưu điện (UPS), hệ thống điện đủ công suất", en: "A UPS, a strong enough power supply" }],
              [{ vi: "Thiết bị lưu trữ hết tuổi thọ", en: "Old storage devices" }, { vi: "Theo dõi thời gian dùng, thay kịp thời, có thiết bị dự phòng", en: "Track their age, replace in time, keep spares" }],
              [{ vi: "Lỗi phần mềm, thao tác nhầm", en: "Software errors, human mistakes" }, { vi: "Phân quyền chặt, sao lưu định kì", en: "Tight rights, regular backups" }],
              [{ vi: "Virus, tấn công mạng", en: "Viruses, network attacks" }, { vi: "Tường lửa, phần mềm diệt virus, cập nhật phần mềm", en: "A firewall, antivirus, updates" }],
              [{ vi: "Cháy nổ, thiên tai", en: "Fire, natural disasters" }, { vi: "Cất bản sao lưu ở nơi khác", en: "Keep a backup somewhere else" }]
            ] } }]
        ] }
      ],
      giang: [["If the power goes off suddenly, data may be damaged, so we use a UPS.", "Nếu mất điện đột ngột, dữ liệu có thể hỏng, vì vậy ta dùng bộ lưu điện."]],
      hoiGV: [["Can we stop every incident?", "Có loại bỏ được mọi sự cố không?", "Không. Vì vậy biện pháp quan trọng nhất là sao lưu dữ liệu."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: sao lưu và khôi phục với SQLite (Python)", en: "Hands-on: backup and restore with SQLite (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình tạo bảng điểm, **sao lưu** sang một CSDL khác, rồi thêm một điểm mới.", en: "The program makes a marks table, **backs it up** to another database, then adds a new mark." },
          { vi: "Gõ y để giả lập sự cố xoá nhầm toàn bộ bảng, rồi **khôi phục** từ bản sao lưu. Điểm nào bị mất? Lần đầu có thể chờ vài giây để nạp SQLite.", en: "Type y to fake an accident that deletes the whole table, then **restore** from the backup. Which mark is lost? The first run may take a few seconds to load SQLite." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE diem (Mahs CHAR(3) PRIMARY KEY, Ten VARCHAR(30), Diem REAL)\")\ndb.executemany(\"INSERT INTO diem VALUES (?, ?, ?)\",\n    [(\"A01\", \"An\", 8.5), (\"A02\", \"Binh\", 7.0), (\"A03\", \"Chi\", 9.0)])\ndb.commit()\n\nsaoluu = sqlite3.connect(\":memory:\")   # nơi cất bản sao lưu\ndb.backup(saoluu)\nprint(\"Backup made:\", saoluu.execute(\"SELECT COUNT(*) FROM diem\").fetchone()[0], \"rows\")\n\ndb.execute(\"INSERT INTO diem VALUES ('A04', 'Dung', 6.5)\")\ndb.commit()\nprint(\"New mark added. Rows now:\", db.execute(\"SELECT COUNT(*) FROM diem\").fetchone()[0])\n\nif input(\"Accident: delete all rows? (y/n): \") == \"y\":\n    db.execute(\"DELETE FROM diem\")   # quên WHERE!\n    db.commit()\n    print(\"Rows left:\", db.execute(\"SELECT COUNT(*) FROM diem\").fetchone()[0])\n    saoluu.backup(db)               # khôi phục\n    print(\"Restored from backup:\")\n    for row in db.execute(\"SELECT * FROM diem\"):\n        print(row)\n    print(\"Lost: every change made after the backup.\")", vao: "y" },
        { hoi: { cau: { vi: "Sau khi khôi phục, điểm của ai bị mất? Vì sao?", en: "After the restore, whose mark is lost? Why?" }, chon: [{ vi: "An", en: "An" }, { vi: "Dung", en: "Dung" }, { vi: "Không ai", en: "Nobody" }], dung: 1, giai: { vi: "Điểm của Dung được thêm sau lần sao lưu, nên bản sao không có.", en: "Dung's mark was added after the backup, so the copy does not have it." } } }
      ],
      giang: [["A backup only saves what existed at that moment.", "Bản sao lưu chỉ giữ những gì có lúc sao lưu."]],
      lenh: [["Run it with y, then with n.", "Chạy với y, rồi với n."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Sao lưu và khôi phục", en: "Period 2 · Backup and restore" },
      tieu: { vi: "Vì sao phải sao lưu định kì?", en: "Why back up regularly?" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Sao lưu (backup)**: tạo bản sao dữ liệu, cất ở nơi an toàn (thiết bị khác, nơi khác).", en: "**Backup**: make a copy of the data and keep it somewhere safe (another device, another place)." },
            { vi: "**Khôi phục (restore)**: dùng bản sao lưu đưa CSDL về trạng thái lúc sao lưu.", en: "**Restore**: use the backup to bring the database back to how it was at backup time." },
            { vi: "Sao lưu **định kì** (hằng ngày, hằng tuần… tuỳ dữ liệu thay đổi nhiều hay ít).", en: "Back up **regularly** (daily, weekly… depending on how often data changes)." }
          ] }],
          [{ ds: [
            { vi: "Để bản sao lưu cùng ổ đĩa, cùng máy chủ: máy hỏng thì mất cả hai.", en: "Backup on the same disk or server: if it fails, both are lost." },
            { vi: "Chỉ sao lưu một lần lúc mới tạo CSDL: dữ liệu đổi hằng ngày nên vô ích.", en: "Backing up only once when the database is new: data changes every day, so it is useless." },
            { vi: "Thực hành sao lưu, khôi phục bằng HeidiSQL ở Bài 24.", en: "We practise backup and restore in HeidiSQL in Lesson 24." }
          ] }]
        ] },
        { hoi: { cau: { vi: "Trường sao lưu CSDL điểm mỗi tối Chủ nhật. Ổ đĩa hỏng chiều thứ Sáu. Mất dữ liệu của bao nhiêu ngày học?", en: "A school backs up its marks every Sunday night. The disk fails on Friday afternoon. How many school days of data are lost?" }, chon: [{ vi: "Không mất gì", en: "None" }, { vi: "Gần 5 ngày (thứ Hai đến chiều thứ Sáu)", en: "Almost 5 (Monday to Friday afternoon)" }, { vi: "Cả năm học", en: "The whole school year" }], dung: 1, giai: { vi: "Mất mọi thay đổi từ sau tối Chủ nhật. Sao lưu hằng tối thì chỉ mất tối đa một ngày.", en: "Every change since Sunday night is lost. With nightly backups, at most one day is lost." } } }
      ],
      giang: [["The longer between backups, the more you lose.", "Càng lâu không sao lưu, càng mất nhiều."]],
      hoiGV: [["Why keep the backup in another place?", "Vì sao cất bản sao lưu ở nơi khác?", "Máy chủ hỏng, cháy, mất cắp hay nhiễm virus thì bản sao để cùng chỗ cũng mất."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Phân quyền cho trung tâm tiếng Anh", en: "Rights for an English centre" },
      khoi: [
        { p: { vi: "Trung tâm có 4 giáo viên dạy nghe, nói, đọc, viết; CSDL tienganh có 4 bảng điểm diemnghe, diemnoi, diemdoc, diemviet. Học viên được xem mọi bảng điểm; giáo viên được thêm, sửa, xoá điểm trong bảng môn mình; một người có toàn quyền. Đề xuất cách phân nhóm và phân quyền.", en: "A centre has 4 teachers for listening, speaking, reading and writing; database tienganh has 4 mark tables diemnghe, diemnoi, diemdoc, diemviet. Students may view all tables; each teacher may add, change and delete marks in their own table; one person has all rights. Propose the groups and rights." } },
        { cot: [
          [{ bang: {
            dau: [{ vi: "Nhóm / tài khoản", en: "Group / account" }, { vi: "Quyền", en: "Rights" }],
            hang: [
              [{ vi: "Học viên", en: "Students" }, { vi: "SELECT cả 4 bảng", en: "SELECT on all 4 tables" }],
              [{ vi: "GV luyện nghe", en: "Listening teacher" }, { vi: "Xem tất cả; INSERT, UPDATE, DELETE chỉ trên diemnghe", en: "View all; INSERT, UPDATE, DELETE only on diemnghe" }],
              [{ vi: "GV nói, đọc, viết", en: "Speaking, reading, writing teachers" }, { vi: "Tương tự với bảng của mình", en: "The same for their own table" }],
              [{ vi: "Quản trị (1 người)", en: "Admin (1 person)" }, { vi: "Toàn quyền", en: "All rights" }]
            ] } }],
          [{ ds: [
            { vi: "`GRANT SELECT ON tienganh.* TO 'hocvien';`", en: "`GRANT SELECT ON tienganh.* TO 'hocvien';`" },
            { vi: "`GRANT SELECT ON tienganh.* TO 'gv_nghe';`", en: "`GRANT SELECT ON tienganh.* TO 'gv_nghe';`" },
            { vi: "`GRANT INSERT, UPDATE, DELETE ON tienganh.diemnghe TO 'gv_nghe';` (làm tương tự cho gv_noi, gv_doc, gv_viet)", en: "`GRANT INSERT, UPDATE, DELETE ON tienganh.diemnghe TO 'gv_nghe';` (the same for gv_noi, gv_doc, gv_viet)" },
            { vi: "`GRANT ALL PRIVILEGES ON tienganh.* TO 'quantri';`", en: "`GRANT ALL PRIVILEGES ON tienganh.* TO 'quantri';`" }
          ] }]
        ] }
      ],
      giang: [["Each teacher changes only their own table: least privilege again.", "Mỗi giáo viên chỉ sửa bảng của mình: lại là nguyên tắc quyền tối thiểu."]],
      hoiGV: [
        ["Why do we need rules for users about their accounts?", "Vì sao cần quy định về ý thức, trách nhiệm của người dùng với tài khoản?", "Hệ thống chỉ nhận biết người dùng qua tài khoản; lộ mật khẩu, cho mượn tài khoản thì người khác dùng chính quyền của mình, phân quyền vô tác dụng."],
        ["Why do we need rules for the people who run the system?", "Vì sao cần quy định cho người vận hành hệ thống?", "Họ có quyền rất cao; sơ suất (quên sao lưu, cấp sai quyền, không cập nhật bản vá) gây mất dữ liệu hoặc mở đường cho kẻ xấu; quy định giúp rõ trách nhiệm."]
      ]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI: người bảo vệ hay kẻ tấn công?", en: "AI: guard or attacker?" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**AI bảo vệ**: đọc nhật kí, phát hiện đăng nhập bất thường (lúc 3 giờ sáng, từ nơi lạ, sai mật khẩu nhiều lần) để cảnh báo người quản trị.", en: "**AI as a guard**: it reads logs and spots unusual logins (at 3 a.m., from a strange place, many wrong passwords) and warns the admin." }
          ] }],
          [{ ds: [
            { vi: "**AI tấn công**: kẻ xấu dùng AI soạn tin nhắn, email giả rất giống thật để lừa lấy mật khẩu.", en: "**AI as an attacker**: criminals use AI to write fake messages and emails that look real, to trick people into giving passwords." }
          ] }]
        ] },
        { ds: [
          { vi: "Không nhập mật khẩu qua đường link lạ; bật xác thực hai bước; không dán dữ liệu cá nhân thật vào công cụ AI công cộng.", en: "Never type your password through a strange link; turn on two-step verification; don't paste real personal data into public AI tools." }
        ] },
        { hoi: { cau: { vi: "Em nhận email viết rất chuẩn: “Tài khoản điểm của em sắp bị khoá, bấm link và nhập mật khẩu”. Em làm gì?", en: "You get a well-written email: “Your marks account will be locked, click the link and enter your password”. What do you do?" }, chon: [{ vi: "Bấm link, nhập mật khẩu ngay", en: "Click and enter the password at once" }, { vi: "Không bấm; báo thầy cô hoặc người quản trị", en: "Don't click; tell your teacher or the admin" }, { vi: "Gửi mật khẩu cho bạn kiểm tra hộ", en: "Send the password to a friend to check" }], dung: 1, giai: { vi: "Đây có thể là lừa đảo; email viết hay không chứng tỏ là thật.", en: "It may be a scam; good writing does not prove it is real." } } }
      ],
      giang: [["Good English in an email does not mean it is safe.", "Email viết tiếng Anh, tiếng Việt chuẩn không có nghĩa là an toàn."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Bảo mật hệ CSDL là gì?", en: "What is database security?" }, dap: { vi: "Ngăn chặn truy cập không được phép, để dữ liệu không bị lộ, không bị thêm, sửa, xoá bởi người không có quyền.", en: "Stopping access that is not allowed, so data is not leaked or changed by people without rights." } },
          { cau: { vi: "Khi đăng nhập, hệ QTCSDL làm gì?", en: "What does the DBMS do at login?" }, chon: [{ vi: "Xác thực tài khoản", en: "Authenticates the account" }, { vi: "Xoá nhật kí", en: "Deletes the log" }, { vi: "Sao lưu dữ liệu", en: "Backs up the data" }], dung: 0, dap: { vi: "Xác thực tài khoản để biết người dùng là ai, thuộc nhóm nào.", en: "It authenticates the account to know who the user is and which group they are in." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Kể bốn nội dung chính của chính sách bảo mật.", en: "Name the four parts of a security policy." }, dap: { vi: "Ý thức người dùng; an ninh mạng, phần cứng, phần mềm; danh sách nhóm – tài khoản – quyền; giám sát, nhật kí, kế hoạch xử lí sự cố.", en: "User responsibility; network, hardware and software; list of groups, accounts and rights; monitoring, a log and an incident plan." } },
          { cau: { vi: "Kể ba sự cố có thể làm mất an toàn dữ liệu.", en: "Name three incidents that put data at risk." }, dap: { vi: "Mất điện đột ngột, ổ đĩa hết tuổi thọ, virus hoặc tấn công mạng (hoặc xoá nhầm, cháy nổ).", en: "A sudden power cut, an old disk failing, a virus or network attack (or a mistake, a fire)." } },
          { cau: { vi: "Sao lưu và khôi phục khác nhau thế nào?", en: "How are backup and restore different?" }, dap: { vi: "Sao lưu là tạo và cất bản sao; khôi phục là dùng bản sao để đưa dữ liệu trở lại.", en: "Backup makes and keeps a copy; restore uses the copy to bring the data back." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "BACKUP", hang: [
          { dap: "TABLE", vt: 2, goiY: { vi: "CSDL quan hệ lưu dữ liệu trong các … (bảng).", en: "A relational database stores data in … (tables)." } },
          { dap: "GRANT", vt: 2, goiY: { vi: "Câu lệnh cấp quyền.", en: "The statement that gives a right." } },
          { dap: "ACCOUNT", vt: 1, goiY: { vi: "Tên đăng nhập và mật khẩu tạo thành một …", en: "A user name and a password make an …" } },
          { dap: "KEY", vt: 0, goiY: { vi: "Khoá chính: primary …", en: "Primary …" } },
          { dap: "UPS", vt: 0, goiY: { vi: "Bộ lưu điện (viết tắt).", en: "A device that keeps power on in a power cut (short form)." } },
          { dap: "PASSWORD", vt: 0, goiY: { vi: "Mật khẩu: giữ kín, không cho ai biết.", en: "Keep it secret; never share it." } }
        ], loiKet: { vi: "BACKUP – sao lưu định kì, cất ở nơi khác.", en: "BACKUP – back up regularly and keep the copy somewhere else." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Bảo mật hệ CSDL là ngăn chặn truy cập không được phép: tài khoản và xác thực, phân quyền theo nhóm (GRANT, REVOKE), chính sách bảo mật.", en: "Database security stops access that is not allowed: accounts and authentication, rights by group (GRANT, REVOKE), a security policy." },
          { vi: "Chính sách bảo mật: ý thức người dùng; an ninh mạng, phần cứng, phần mềm; danh sách nhóm – tài khoản – quyền; giám sát, nhật kí, kế hoạch xử lí sự cố.", en: "A security policy: user responsibility; network, hardware and software; groups, accounts and rights; monitoring, a log and an incident plan." },
          { vi: "An toàn dữ liệu: bảo đảm hạ tầng và đặc biệt **sao lưu định kì**, cất ở nơi khác, để khôi phục khi có sự cố.", en: "Data safety: good equipment and above all **regular backups** kept somewhere else, to restore after an incident." }
        ] },
        { so: [
          { vi: "Viết 4 quy định (bằng tiếng Anh) cho chính sách bảo mật của CSDL điểm lớp em.", en: "Write 4 rules (in English) for a security policy for your class marks database." },
          { vi: "Hoàn thành Worksheet 15.", en: "Finish Worksheet 15." },
          { vi: "Chuẩn bị Bài 16. Công việc quản trị cơ sở dữ liệu.", en: "Prepare for Lesson 16. Database administration." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 16. Công việc quản trị cơ sở dữ liệu.", en: "See you in Lesson 16. Database administration." } }],
      giang: [["Thank you, everyone. Keep your passwords safe. See you next lesson.", "Cảm ơn cả lớp. Giữ kín mật khẩu nhé. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What could happen if anyone could change a bank's database?", "Điều gì xảy ra nếu ai cũng sửa được CSDL ngân hàng?", "Money and data could be stolen or changed (mất tiền, sai dữ liệu)."]]}, "7": {"q": [["Which users can add songs, and which can only listen?", "Người dùng nào được thêm bài hát, ai chỉ được nghe?", "Admins add songs; listeners only read (quản trị thêm, người nghe chỉ đọc)."]], "t": [["access right", "/ˈækses raɪt/", "quyền truy cập"]]}, "8": {"g": [["Authentication checks who you are, usually with a user name and password.", "Xác thực kiểm tra em là ai, thường bằng tên người dùng và mật khẩu."]], "t": [["authentication", "/ɔːˌθentɪˈkeɪʃn/", "xác thực"], ["account", "/əˈkaʊnt/", "tài khoản"]]}, "9": {"m": "Chỉ dùng tài khoản và mật khẩu giả trong chương trình; nhắc HS không gõ mật khẩu thật."}, "10": {"g": [["Users must keep their passwords secret and log out on shared computers.", "Người dùng phải giữ bí mật mật khẩu và đăng xuất trên máy dùng chung."]], "t": [["log out", "/lɒɡ aʊt/", "đăng xuất"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["Data safety means data is not lost or wrong when there are problems like fire or power cuts.", "An toàn dữ liệu là dữ liệu không mất, không sai khi có sự cố như cháy, mất điện."]], "t": [["incident", "/ˈɪnsɪdənt/", "sự cố"]]}, "13": {"t": [["backup", "/ˈbækʌp/", "bản sao lưu"], ["restore", "/rɪˈstɔː/", "khôi phục"]], "q": [["After the data is deleted, how do we get it back?", "Sau khi dữ liệu bị xoá, làm sao lấy lại?", "Restore it from the backup (khôi phục từ bản sao lưu)."]]}, "14": {"q": [["Why keep a backup in a different place?", "Vì sao giữ bản sao lưu ở nơi khác?", "So one fire or theft does not destroy both copies (tránh mất cả hai)."]]}, "15": {"l": [["Work in groups and fill in the table of rights.", "Làm nhóm và điền bảng phân quyền."]]}, "16": {"g": [["AI can spot unusual logins, but attackers can also use AI.", "AI phát hiện đăng nhập bất thường, nhưng kẻ tấn công cũng dùng AI."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between security and safety of data?", "Bảo mật và an toàn dữ liệu khác nhau thế nào?", "Security stops access that is not allowed; safety stops data being lost or wrong."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
