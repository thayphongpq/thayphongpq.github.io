/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 11. Cơ sở dữ liệu · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT (qua trang tóm tắt tin-hoc/tin11-bai11.html). Chưa đối chiếu với tệp PowerPoint Bài 11 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI và CSDL) là mở rộng.
   Bảng điểm lớp ở slide 7 là bảng ví dụ của trang tóm tắt (không in trong SGK), tên học sinh là tên ví dụ, không phải học sinh thật.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai11/. */
window.BAI_GIANG = {
  ma: "tin11-bai11",
  tieuDe: { vi: "Bài 11. Cơ sở dữ liệu", en: "Lesson 11. Databases" },
  tomTat: "../tin-hoc/tin11-bai11.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 11 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 11 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn lại Bài 10: cập nhật, truy xuất dữ liệu.", en: "Review Lesson 10: updating and retrieving data." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 11 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên năm thuộc tính. Lớp khá: Mức 3 – nhóm giải thích bằng tiếng Anh một thuộc tính với ví dụ thư viện trường. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 11 in English. New classes: Level 1 – only the word list and the names of the five properties. Stronger classes: Level 3 – groups explain one property in English with the school library example. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 11; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "database", am: "/ˈdeɪtəbeɪs/", nghia: "cơ sở dữ liệu (CSDL)", cau: "The school database stores students, subjects and marks." },
        { tu: "redundancy", am: "/rɪˈdʌndənsi/", nghia: "sự dư thừa (dữ liệu)", cau: "Storing the same mark twice is data redundancy." },
        { tu: "inconsistency", am: "/ˌɪnkənˈsɪstənsi/", nghia: "sự không nhất quán", cau: "Redundancy can lead to inconsistency." },
        { tu: "consistency", am: "/kənˈsɪstənsi/", nghia: "tính nhất quán", cau: "Consistency means one piece of data has one value everywhere." },
        { tu: "independence", am: "/ˌɪndɪˈpendəns/", nghia: "tính độc lập", cau: "Data independence lets many programs share the same data." },
        { tu: "integrity", am: "/ɪnˈteɡrəti/", nghia: "tính toàn vẹn", cau: "Integrity means a mark must be from 0 to 10." },
        { tu: "security", am: "/sɪˈkjʊərəti/", nghia: "tính bảo mật, an toàn", cau: "Security stops students from editing their own marks." },
        { tu: "backup", am: "/ˈbækʌp/", nghia: "bản sao lưu", cau: "The school makes a backup of the database every week." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Định nghĩa", en: "Defining" }, mau: ["A database is a collection of related data stored in an organised way on a computer system.", "Redundancy means the same data is stored more than once."] },
          { chucNang: { vi: "Nêu nguyên nhân – hậu quả", en: "Cause and effect" }, mau: ["If we store the mark twice, we may forget to update one copy.", "Because the file format changed, the old program cannot read it."] },
          { chucNang: { vi: "Cho ví dụ", en: "Giving examples" }, mau: ["For example, a mark of 12 breaks the integrity rule.", "For example, only the Maths teacher can edit Maths marks."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc kết quả các chương trình mô phỏng dư thừa, phụ thuộc phần mềm, kiểm tra toàn vẹn và quyền truy cập, và khi lấy ví dụ với CSDL thư viện.", en: "Ss use English when they read the output of programs on redundancy, software dependence, integrity and access rights, and when they give library database examples." }
      },
      c4: {
        content: { vi: "Yêu cầu lưu trữ khoa học: hạn chế dư thừa, khắc phục không nhất quán, độc lập với phần mềm; khái niệm CSDL; năm thuộc tính cơ bản.", en: "Requirements for organised storage: less redundancy, no inconsistency, independence from software; the idea of a database; five basic properties." },
        communication: { vi: "Dùng mẫu câu ở mục b để định nghĩa, nêu nguyên nhân – hậu quả, cho ví dụ.", en: "Use the frames in b) to define, explain cause and effect and give examples." },
        cognition: { vi: "Phân tích nguyên nhân mất nhất quán; phân biệt toàn vẹn và nhất quán; phân biệt lưu trùng lặp và sao lưu.", en: "Analyse why data becomes inconsistent; tell integrity from consistency; tell duplicated storage from backups." },
        culture: { vi: "Tôn trọng quyền truy cập; không tự ý xem, sửa dữ liệu của người khác; có thói quen sao lưu.", en: "Respect access rights; don't view or change other people's data without permission; make backups a habit." }
      },
      phieu: {
        tomTat: [
          "Storing data on a computer is not just copying paper records: it must be organised scientifically.",
          "Redundancy (storing data more than once) wastes space and can cause inconsistency (one piece of data with different values).",
          "Data should be stored independently of the programs that use it, so changing the storage does not break the programs.",
          "A database is a collection of related data stored in an organised way on a computer system. Its basic properties: no redundancy, independence, integrity, consistency, security and safety."
        ],
        viDu: {
          de: "Should we store the average mark column in the subject mark table?",
          buoc: [
            "Step 1 – The average can be calculated from the other marks.",
            "Step 2 – Storing it is redundancy: if a mark changes and we forget the average, the data becomes inconsistent.",
            "Step 3 – So we do not store it; we calculate it when needed."
          ]
        },
        cau: [
          { loai: "chon", de: "A mark of 12 is typed into the database. Which property is broken?", chon: ["Independence", "Integrity", "Redundancy", "Backup"], dung: 1, dap: "B. Integrity (a mark must be from 0 to 10)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["database", "cơ sở dữ liệu"], ["redundancy", "dư thừa"], ["integrity", "toàn vẹn"], ["backup", "sao lưu"]], dap: "1 – cơ sở dữ liệu; 2 – dư thừa; 3 – toàn vẹn; 4 – sao lưu." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Storing many copies inside the database makes it safer.", dung: false }, { en: "Data that can be calculated does not need to be stored.", dung: true }, { en: "With data independence, many programs can share one database.", dung: true }, { en: "Integrity and consistency mean the same thing.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "Le Thai Anh has 9, 7, 8 and 9 in four subjects. What is the average, and should it be stored?", dap: "(9 + 7 + 8 + 9) : 4 = 8.25; no, it can be calculated." },
          { loai: "giaiThich", de: "Explain in English how redundancy causes inconsistency.", dap: "When the same data is stored in two places, we may update one place and forget the other, so the data has two different values." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 11."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được các yêu cầu tổ chức lưu trữ khoa học.", en: "States the requirements for organised storage." },
          { vi: "Phát biểu được khái niệm CSDL.", en: "States the definition of a database." },
          { vi: "Nêu và cho ví dụ được các thuộc tính cơ bản của CSDL.", en: "Names and gives examples of the basic database properties." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng redundancy, consistency, integrity, security.", en: "Uses redundancy, consistency, integrity and security correctly." },
          { vi: "Nêu nguyên nhân – hậu quả với if / because.", en: "Explains cause and effect with if / because." }
        ],
        exit: [
          { vi: "Viết định nghĩa CSDL bằng tiếng Anh.", en: "Write the definition of a database in English." },
          { vi: "Cho một ví dụ về tính toàn vẹn với CSDL thư viện.", en: "Give one integrity example for a library database." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: lưu trữ có phải chỉ là chép sổ sách vào máy?", en: "Warm-up: is storing data just copying paper records?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra lưu trữ trên máy cần tổ chức khoa học.", en: "Know the objectives; meet the key words; see that computer storage must be well organised." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến của nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Is it enough to type the paper mark book into a computer?", "Chỉ cần gõ sổ điểm giấy vào máy là đủ chưa?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Discuss in pairs.", "Thảo luận theo cặp."]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["What problems could happen?", "Có thể gặp vấn đề gì?"]] },
          ketLuan: { vi: "GV dẫn vào bài: lưu trữ phải tổ chức khoa học, đó là CSDL.", en: "T leads in: storage must be organised scientifically, and that is a database.", noi: [["Today we meet databases.", "Hôm nay ta làm quen với CSDL."]] }
        } },
      { ten: { vi: "Yêu cầu tổ chức lưu trữ dữ liệu khoa học", en: "Requirements for organised data storage" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu dư thừa, không nhất quán; hiểu yêu cầu độc lập với phần mềm.", en: "Understand redundancy and inconsistency; understand independence from software." },
        noiDung: { vi: "Hoạt động 1; Hình 11.1; chương trình Python mô phỏng dư thừa; Hình 11.2; Đúng/Sai.", en: "Activity 1; Figure 11.1; a Python redundancy simulation; Figure 11.2; true/false." },
        sanPham: { vi: "Kết luận về bảng điểm lớp; kết quả chương trình.", en: "A conclusion about the class mark table; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 (slide 7), giảng dư thừa (slide 8), giao chạy chương trình (slide 9), giảng độc lập (slide 10).", en: "T sets Activity 1 (slide 7), explains redundancy (slide 8), sets the program (slide 9) and explains independence (slide 10).", noi: [["Do we need to store the class mark table on the computer?", "Trên máy tính có cần lưu bảng điểm lớp không?"]] },
          thucHien: { vi: "HS thảo luận, chạy chương trình, sửa một điểm và quan sát.", en: "Ss discuss, run the program, change a mark and observe.", noi: [["Change Binh's mark and run again.", "Sửa điểm của Bình rồi chạy lại."]] },
          baoCao: { vi: "Vài HS giải thích kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Some Ss explain the output; the class plays true/false (slide 11).", noi: [["Why are the two values different?", "Vì sao hai giá trị khác nhau?"]] },
          ketLuan: { vi: "GV chốt: hạn chế dư thừa để tránh không nhất quán; lưu trữ độc lập với phần mềm.", en: "T concludes: reduce redundancy to avoid inconsistency; store data independently of software.", noi: [["Store once, use many times.", "Lưu một lần, dùng nhiều lần."]] }
        } },
      { ten: { vi: "Cơ sở dữ liệu và các thuộc tính cơ bản", en: "Databases and their basic properties" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Thấy hậu quả của phụ thuộc phần mềm; hiểu khái niệm CSDL; nêu và cho ví dụ năm thuộc tính.", en: "See what software dependence causes; understand databases; name and give examples of five properties." },
        noiDung: { vi: "Chương trình đọc tệp; Hoạt động 2; khái niệm CSDL; bảng thuộc tính; chương trình kiểm tra toàn vẹn và quyền truy cập; AI.", en: "A file-reading program; Activity 2; the database definition; the property table; an integrity and access program; AI." },
        sanPham: { vi: "Định nghĩa CSDL; ví dụ cho từng thuộc tính.", en: "The definition; examples of each property." },
        toChuc: {
          chuyenGiao: { vi: "GV giao chạy chương trình đọc tệp (slide 12), Hoạt động 2 và khái niệm (slide 13), giảng thuộc tính (slide 14), giao kiểm tra toàn vẹn (slide 15), bàn về AI (slide 16).", en: "T sets the file program (slide 12), Activity 2 and the definition (slide 13), explains the properties (slide 14), sets the integrity task (slide 15) and discusses AI (slide 16).", noi: [["Why should data be stored in tables?", "Vì sao nên lưu dữ liệu dạng bảng?"]] },
          thucHien: { vi: "HS chạy chương trình, nhóm lấy ví dụ thuộc tính với CSDL thư viện.", en: "Ss run the programs; groups give property examples for a library database.", noi: [["Give an integrity rule for the library.", "Nêu một ràng buộc toàn vẹn cho thư viện."]] },
          baoCao: { vi: "Nhóm trình bày ví dụ.", en: "Groups present examples.", noi: [["This is an example of…", "Đây là ví dụ về…"]] },
          ketLuan: { vi: "GV chốt khái niệm và năm thuộc tính; phân biệt toàn vẹn – nhất quán, lưu trùng – sao lưu.", en: "T concludes with the definition and five properties; integrity versus consistency, duplicates versus backups.", noi: [["Backups, not duplicates.", "Sao lưu, không lưu trùng."]] }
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
        noiDung: { vi: "Ghi nhớ; luyện tập SGK; chuẩn bị Bài 12.", en: "Key points; textbook practice; preparing for Lesson 12." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 12 (slide 20).", en: "T comments and asks Ss to prepare Lesson 12 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", en: "Topic 4. Introduction to database systems" },
      tieu: { vi: "Bài 11. Cơ sở dữ liệu", en: "Lesson 11. Databases" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn what a database is.", "Chào cả lớp. Hôm nay ta tìm hiểu cơ sở dữ liệu là gì."],
        ["Lesson 11: Databases.", "Bài 11: Cơ sở dữ liệu."]
      ],
      lenh: [["Open your textbooks to Lesson 11, please.", "Các em mở sách Bài 11."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết các yêu cầu tổ chức lưu trữ dữ liệu khoa học: hạn chế dư thừa, khắc phục lỗi không nhất quán, độc lập với phần mềm.", en: "Know the requirements for organised storage: less redundancy, no inconsistency, independence from software." },
          { vi: "Hiểu khái niệm và các thuộc tính cơ bản của cơ sở dữ liệu (CSDL).", en: "Understand what a database is and its basic properties." },
          { vi: "Định nghĩa và cho ví dụ bằng tiếng Anh.", en: "Define and give examples in English." }
        ] }
      ],
      giang: [["Databases are behind every app you use: school, bank, shop and social media.", "CSDL đứng sau mọi ứng dụng em dùng: trường học, ngân hàng, cửa hàng, mạng xã hội."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Nhận ra dư thừa, lỗi không nhất quán; kiểm tra dữ liệu hợp lệ bằng chương trình; tôn trọng quyền truy cập; sao lưu dữ liệu.", en: "Spot redundancy and inconsistency; check valid data with programs; respect access rights; back up data." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết AI có thể giúp viết câu truy vấn CSDL nhưng phải tuân theo quyền truy cập và không được đưa dữ liệu cá nhân lên công cụ công cộng.", en: "Know that AI can help write database queries but must follow access rights, and personal data must not go into public tools." }]
          ] } }
      ],
      giang: [["A well organised database keeps data correct, safe and easy to share.", "CSDL tổ chức tốt giúp dữ liệu đúng, an toàn, dễ dùng chung."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["database", "/ˈdeɪtəbeɪs/", "cơ sở dữ liệu (CSDL)"],
            ["redundancy", "/rɪˈdʌndənsi/", "sự dư thừa"],
            ["inconsistency", "/ˌɪnkənˈsɪstənsi/", "sự không nhất quán"],
            ["consistency", "/kənˈsɪstənsi/", "tính nhất quán"],
            ["independence", "/ˌɪndɪˈpendəns/", "tính độc lập"],
            ["integrity", "/ɪnˈteɡrəti/", "tính toàn vẹn"],
            ["security", "/sɪˈkjʊərəti/", "tính bảo mật, an toàn"],
            ["backup", "/ˈbækʌp/", "bản sao lưu"]
          ] } }
      ],
      tu: [["redundancy", "/rɪˈdʌndənsi/", "sự dư thừa"], ["integrity", "/ɪnˈteɡrəti/", "tính toàn vẹn"]],
      giang: [["Integrity: in-TEG-ri-ty. Redundancy: re-DUN-dan-cy.", "Integrity nhấn âm TEG; redundancy nhấn âm DUN."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Lưu trữ có phải chỉ là chép sổ sách vào máy?", en: "Is storing data just copying paper records?" },
      khoi: [
        { p: { vi: "Ở Bài 10, các bài toán quản lí đều cần lưu trữ dữ liệu. Lưu trữ dữ liệu phục vụ quản lí có phải chỉ là chuyển các ghi chép trên giấy thành văn bản (tệp) trên máy tính?", en: "In Lesson 10, every management problem needed stored data. Is storing that data just turning paper notes into text files on a computer?" } },
        { ds: [
          { vi: "Nếu chỉ chép nguyên sổ sách, dữ liệu vẫn **lặp lại** ở nhiều nơi, dễ **sai lệch**, khó tìm kiếm, tổng hợp.", en: "If we only copy the books, data is still **repeated** in many places, easily **wrong**, and hard to search or summarise." },
          { vi: "Lưu trữ trên máy phải **tổ chức khoa học**: cấu trúc xác định, không lặp, luôn khớp nhau, dùng chung được, an toàn.", en: "Computer storage must be **organised scientifically**: a fixed structure, no repeats, always matching, shareable and safe." }
        ] }
      ],
      giang: [["A computer can do much more than a paper book, if the data is organised well.", "Máy tính làm được nhiều hơn sổ giấy, nếu dữ liệu được tổ chức tốt."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["database", "cơ sở dữ liệu"],
          ["redundancy", "sự dư thừa"],
          ["consistency", "tính nhất quán"],
          ["integrity", "tính toàn vẹn"],
          ["security", "tính bảo mật"],
          ["backup", "bản sao lưu"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Hoạt động 1", en: "Period 1 · 1. Activity 1" },
      tieu: { vi: "Có cần lưu bảng điểm của lớp không?", en: "Do we need to store the class mark table?" },
      khoi: [
        { bang: {
          dau: [{ vi: "Họ tên", en: "Name" }, { vi: "Toán", en: "Maths" }, { vi: "Văn", en: "Literature" }, { vi: "Tin học", en: "Informatics" }, { vi: "Anh văn", en: "English" }, { vi: "Điểm TB", en: "Average" }],
          hang: [
            ["Lê Thái Anh", "9", "7", "8", "9", "8.25"],
            ["Đinh Hoàn An", "7", "8", "10", "6", "7.75"],
            ["Phan Thanh Bình", "9", "6", "9", "7", "7.75"],
            ["Vũ Việt Quang", "7", "4", "8", "6", "6.25"]
          ] } },
        { p: { vi: "Mỗi giáo viên có bảng điểm môn học; giáo viên chủ nhiệm tổng hợp thành bảng điểm lớp (trích, bảng ví dụ). Ghi trên giấy thì cần lưu bảng điểm lớp. Còn trên máy tính?", en: "Each teacher has a subject mark table; the form teacher combines them into the class table (part, example table). On paper we must keep the class table. What about on a computer?" } }
      ],
      giang: [["Every mark in the class table is already in a subject table.", "Mọi điểm trong bảng điểm lớp đã có trong bảng điểm môn học."]],
      hoiGV: [["On a computer, how can we get the class table without storing it?", "Trên máy tính, làm sao có bảng điểm lớp mà không cần lưu?", "Ghép các bảng điểm môn theo danh sách lớp mỗi khi cần (truy xuất)."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a. Dư thừa và không nhất quán", en: "Period 1 · 1a. Redundancy and inconsistency" },
      tieu: { vi: "Hạn chế dư thừa, khắc phục lỗi không nhất quán", en: "Reducing redundancy, avoiding inconsistency" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai11/tin11-h11-1.svg", alt: "Điểm Toán của Phan Thanh Bình sửa ở bảng môn nhưng chưa sửa ở bảng lớp", chu: { vi: "Hình 11.1. Dư thừa dữ liệu dẫn đến lỗi không nhất quán", en: "Figure 11.1. Redundancy leads to inconsistency" } }],
          [{ ds: [
            { vi: "Một dữ liệu được lưu lặp lại nhiều lần gọi là **dư thừa dữ liệu**: tốn chỗ lưu trữ.", en: "Storing the same data more than once is **data redundancy**: it wastes space." },
            { vi: "Nguy hại hơn: sửa ở nơi này, quên sửa ở nơi kia → cùng một dữ liệu có hai giá trị: **lỗi không nhất quán**.", en: "Worse: change it in one place, forget the other → one piece of data has two values: **inconsistency**." },
            { vi: "Với bảng điểm: chỉ lưu các **bảng điểm môn học**; bảng điểm lớp được truy xuất mỗi khi cần.", en: "For marks: store only the **subject mark tables**; build the class table whenever needed." }
          ] }]
        ] }
      ],
      giang: [["Binh's Maths mark is 8 in the Maths table but still 9 in the class table. Which one is true?", "Điểm Toán của Bình là 8 ở bảng môn nhưng vẫn là 9 ở bảng lớp: điểm nào đúng?"]],
      hoiGV: [["What is the best way to avoid inconsistency?", "Cách tốt nhất để tránh không nhất quán là gì?", "Hạn chế lưu trùng lặp."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: dư thừa gây không nhất quán (Python)", en: "Hands-on: how redundancy causes inconsistency (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình lưu điểm Toán ở **hai nơi**: bảng môn và bảng lớp (bản sao).", en: "The program stores Maths marks in **two places**: the subject table and a copy in the class table." },
          { vi: "Giáo viên Toán sửa điểm của Bình ở bảng môn. Chương trình kiểm tra hai nơi có khớp không.", en: "The Maths teacher changes Binh's mark in the subject table. The program checks whether both places match." }
        ] },
        { py: "maths = {\"Lê Thái Anh\": 9, \"Đinh Hoàn An\": 7, \"Phan Thanh Bình\": 9}\nclass_copy = dict(maths)          # redundancy: a second copy\n\nnew = int(input(\"New Maths mark for Bình: \"))\nmaths[\"Phan Thanh Bình\"] = new   # updated in ONE place only\n\nfor name in maths:\n    if maths[name] != class_copy[name]:\n        print(\"Inconsistent:\", name, maths[name], \"vs\", class_copy[name])\n\n# Better: no copy - build the class view from the subject table\nclass_view = {name: mark for name, mark in maths.items()}\nprint(\"Class view:\", class_view)", vao: "8" }
      ],
      giang: [["The copy did not change. That is inconsistency. The class view built from the subject table is always right.", "Bản sao không đổi: đó là không nhất quán. Bảng lớp tạo từ bảng môn thì luôn đúng."]],
      lenh: [["Click Run.", "Bấm Chạy."], ["Type 9 and run again. What changes?", "Nhập 9 rồi chạy lại, có gì khác?"]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 1b. Độc lập với phần mềm", en: "Period 1 · 1b. Independence from software" },
      tieu: { vi: "Lưu trữ độc lập với phần mềm", en: "Storing data independently of software" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai11/tin11-h11-2.svg", alt: "Phần mềm đọc đúng tệp cũ, đọc sai tệp mới", chu: { vi: "Hình 11.2. Phần mềm phụ thuộc vào cách lưu tệp dữ liệu", en: "Figure 11.2. Software that depends on the file format" } }],
          [{ ds: [
            { vi: "Phần mềm quản lí điểm đọc tệp văn bản, mỗi dòng một học sinh, các giá trị **cách nhau bởi dấu phẩy**.", en: "A mark program reads a text file: one student per line, values **separated by commas**." },
            { vi: "Đổi sang dấu chấm phẩy, viết 7,75, hay thêm một cột → chương trình cũ **đọc sai**, phải viết lại.", en: "Switch to semicolons, write 7,75, or add a column → the old program **reads it wrongly** and must be rewritten." },
            { vi: "Yêu cầu: dữ liệu lưu **độc lập với phần mềm**: đổi cách lưu không phải sửa phần mềm; nhiều phần mềm dùng chung một nguồn dữ liệu.", en: "Requirement: store data **independently of software**: changing storage needs no program changes; many programs share one data source." }
          ] }]
        ] }
      ],
      giang: [["If every program keeps its own file format, data is hard to share and hard to maintain.", "Mỗi phần mềm một kiểu tệp thì dữ liệu khó dùng chung, khó bảo trì."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Trên máy tính, không cần lưu riêng bảng điểm lớp.", en: "On a computer, we don't need to store the class mark table separately.", dung: true },
          { vi: "Dư thừa dữ liệu chỉ gây tốn chỗ, không có hại gì khác.", en: "Redundancy only wastes space and causes no other harm.", dung: false, giai: { vi: "Dư thừa dễ gây lỗi không nhất quán.", en: "Redundancy easily causes inconsistency." } },
          { vi: "Đổi cách lưu tệp có thể làm phần mềm cũ đọc sai.", en: "Changing the file format can make an old program read data wrongly.", dung: true },
          { vi: "Mỗi phần mềm nên có một kiểu tệp riêng.", en: "Each program should have its own file format.", dung: false, giai: { vi: "Dữ liệu nên độc lập để dùng chung.", en: "Data should be independent so programs can share it." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: khi cách lưu tệp thay đổi (Python)", en: "Hands-on: when the file format changes (Python)" },
      khoi: [
        { p: { vi: "Chương trình được viết để đọc tệp dấu phẩy. Chọn **old** (tệp cũ) hoặc **new** (tệp mới dùng dấu chấm phẩy).", en: "The program was written to read comma files. Choose **old** (the old file) or **new** (the new file with semicolons)." } },
        { py: "old_file = [\"Lê Thái Anh,9,7,8,9\", \"Phan Thanh Bình,9,6,9,7\"]\nnew_file = [\"Lê Thái Anh;9;7;8;9\", \"Phan Thanh Bình;9;6;9;7\"]\n\ndef read_marks(lines):          # written for commas only\n    for line in lines:\n        parts = line.split(\",\")\n        marks = [float(x) for x in parts[1:]]\n        print(parts[0], \"->\", sum(marks) / len(marks))\n\nchoice = input(\"Which file (old/new)? \")\ntry:\n    read_marks(old_file if choice == \"old\" else new_file)\nexcept Exception as error:\n    print(\"The program cannot read this file:\", type(error).__name__)\n    print(\"It must be rewritten - the data is NOT independent.\")", vao: "new" }
      ],
      giang: [["The data did not change, only the format. Yet the program broke.", "Dữ liệu không đổi, chỉ đổi cách lưu, vậy mà chương trình hỏng."]],
      lenh: [["Run with new, then with old.", "Chạy với new, rồi với old."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2. Hoạt động 2 · Khái niệm CSDL", en: "Period 2 · 2. Activity 2 · What is a database?" },
      tieu: { vi: "Lưu theo cấu trúc xác định và khái niệm CSDL", en: "A fixed structure and the idea of a database" },
      khoi: [
        { p: { vi: "So sánh ghi chép tự do với lưu **dạng bảng** (mỗi hàng một học sinh, mỗi cột một loại dữ liệu). Vì sao cần lưu theo cấu trúc xác định?", en: "Compare free notes with storing data **in tables** (one row per student, one column per kind of data). Why use a fixed structure?" } },
        { ds: [
          { vi: "Dễ tìm kiếm, sắp xếp, lọc, ghép, thống kê.", en: "Easy to search, sort, filter, combine and count." },
          { vi: "Đặt được quy định cho từng cột (điểm chỉ từ 0 đến 10).", en: "Rules can be set for each column (marks only from 0 to 10)." },
          { vi: "Nhiều người, nhiều phần mềm cùng hiểu và dùng chung; dễ phân quyền, sao lưu.", en: "Many people and programs can understand and share it; easy to set rights and back up." }
        ] },
        { ghiNho: [{ vi: "**Cơ sở dữ liệu** (CSDL, database) là một tập hợp các dữ liệu có liên quan với nhau, được lưu trữ một cách có tổ chức trên hệ thống máy tính.", en: "A **database** is a collection of related data stored in an organised way on a computer system." }] }
      ],
      giang: [["A school database has students, subjects and subject marks, all linked together.", "CSDL điểm của trường gồm học sinh, môn học, bảng điểm môn, liên quan với nhau."]],
      hoiGV: [["Give an example of a database you use every day.", "Kể một CSDL em dùng hằng ngày.", "Danh bạ điện thoại, tài khoản mạng xã hội, CSDL điểm trên sổ liên lạc điện tử…"]]
    },
    /* 14 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2b. Thuộc tính cơ bản", en: "Period 2 · 2b. Basic properties" },
      tieu: { vi: "Các thuộc tính cơ bản của CSDL", en: "Basic properties of a database" },
      khoi: [
        { bang: {
          dau: [{ vi: "Thuộc tính", en: "Property" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ CSDL điểm", en: "Mark database example" }],
          hang: [
            [{ vi: "Không dư thừa", en: "No redundancy" }, { vi: "Hạn chế lưu lặp; dữ liệu tính được thì không lưu", en: "Avoid repeats; don't store what can be calculated" }, { vi: "Không lưu bảng điểm lớp, cột điểm TB", en: "No class table, no average column" }],
            [{ vi: "Độc lập", en: "Independence" }, { vi: "Đổi cách lưu không phải sửa phần mềm", en: "Changing storage needs no program changes" }, { vi: "Phần mềm xem điểm, in học bạ, web tra cứu dùng chung", en: "Mark viewer, report printer and lookup site share it" }],
            [{ vi: "Toàn vẹn", en: "Integrity" }, { vi: "Dữ liệu thoả mãn ràng buộc, phù hợp thực tế", en: "Data meets its rules and matches reality" }, { vi: "Điểm từ 0 đến 10; không nhập 12 hay −1", en: "Marks from 0 to 10; no 12 or −1" }],
            [{ vi: "Nhất quán", en: "Consistency" }, { vi: "Một dữ liệu luôn có cùng một giá trị đúng", en: "One piece of data always has the same correct value" }, { vi: "Sửa điểm thì mọi nơi thấy điểm mới", en: "Change a mark and everyone sees the new one" }],
            [{ vi: "Bảo mật, an toàn", en: "Security and safety" }, { vi: "Chống truy cập, sửa, chép trái phép; chống mất, hỏng", en: "Stop unauthorised access, editing, copying; prevent loss" }, { vi: "Học sinh chỉ xem; giáo viên bộ môn mới sửa; sao lưu định kì", en: "Students only view; subject teachers edit; regular backups" }]
          ] } }
      ],
      giang: [["Integrity means correct by the rules. Consistency means no two different values.", "Toàn vẹn là đúng quy định; nhất quán là không có hai giá trị khác nhau."]],
      hoiGV: [["Is keeping many copies inside the database safer?", "Lưu nhiều bản trong CSDL có an toàn hơn không?", "Không: đó là dư thừa; an toàn nhờ sao lưu riêng."]]
    },
    /* 15 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: kiểm tra toàn vẹn và quyền truy cập", en: "Hands-on: checking integrity and access rights" },
      khoi: [
        { so: [
          { vi: "Nhập vai trò (**student** hoặc **maths teacher**) và một điểm mới.", en: "Type a role (**student** or **maths teacher**) and a new mark." },
          { vi: "Chương trình chỉ lưu khi người dùng có quyền sửa (bảo mật) và điểm từ 0 đến 10 (toàn vẹn).", en: "The program saves only if the user may edit (security) and the mark is from 0 to 10 (integrity)." }
        ] },
        { py: "rights = {\"student\": [\"view\"], \"maths teacher\": [\"view\", \"edit\"]}\nrole = input(\"Your role: \").strip().lower()\nmark = float(input(\"New Maths mark: \"))\nif \"edit\" not in rights.get(role, []):\n    print(\"Access denied: a\", role, \"can only view marks (security).\")\nelif not 0 <= mark <= 10:\n    print(\"Rejected: a mark must be from 0 to 10 (integrity).\")\nelse:\n    print(\"Saved:\", mark)", vao: "maths teacher\n12" }
      ],
      giang: [["A real database checks these rules every time someone types data.", "CSDL thật kiểm tra các quy định này mỗi lần có người nhập dữ liệu."]],
      lenh: [["Try student with 8, then maths teacher with 8.", "Thử student với 8, rồi maths teacher với 8."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI và cơ sở dữ liệu", en: "AI and databases" },
      khoi: [
        { ds: [
          { vi: "AI có thể giúp viết câu lệnh truy vấn CSDL từ câu hỏi bằng lời; người dùng vẫn phải kiểm tra kết quả.", en: "AI can help turn a spoken question into a database query; users must still check the result." },
          { vi: "Trợ lí AI gắn với CSDL vẫn phải theo **quyền truy cập**: học sinh hỏi AI cũng không xem được điểm của bạn khác.", en: "An AI assistant connected to a database must follow **access rights**: asking AI won't let a student see classmates' marks." },
          { vi: "Không dán dữ liệu cá nhân (điểm, số điện thoại…) vào công cụ AI công cộng; sao lưu dữ liệu, không lưu trùng.", en: "Don't paste personal data (marks, phone numbers…) into public AI tools; back up data, don't duplicate it." }
        ] },
        { hoi: { cau: { vi: "Một bạn nhờ AI “cho xem điểm của cả lớp” trên cổng thông tin của trường. Hệ thống đúng nên làm gì?", en: "A student asks the school portal's AI to “show the whole class's marks”. What should a correct system do?" }, chon: [{ vi: "Hiện toàn bộ điểm", en: "Show all marks" }, { vi: "Chỉ hiện điểm của chính bạn đó", en: "Show only that student's own marks" }, { vi: "Cho phép sửa điểm", en: "Let them edit marks" }], dung: 1, giai: { vi: "Tính bảo mật: AI cũng phải theo quyền truy cập.", en: "Security: AI must follow access rights too." } } }
      ],
      giang: [["AI is a new door into the database, so the same locks must apply.", "AI là một lối vào mới của CSDL, nên phải có cùng ổ khoá."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "CSDL là gì?", en: "What is a database?" }, dap: { vi: "Tập hợp các dữ liệu có liên quan với nhau, được lưu trữ có tổ chức trên hệ thống máy tính.", en: "A collection of related data stored in an organised way on a computer system." } },
          { cau: { vi: "Nhập điểm 12 vi phạm thuộc tính nào?", en: "Typing a mark of 12 breaks which property?" }, chon: [{ vi: "Toàn vẹn", en: "Integrity" }, { vi: "Độc lập", en: "Independence" }, { vi: "Không dư thừa", en: "No redundancy" }], dung: 0, dap: { vi: "Toàn vẹn.", en: "Integrity." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Có cần lưu cột điểm trung bình không? Vì sao?", en: "Should we store the average column? Why?" }, dap: { vi: "Không, vì tính được từ các điểm khác; lưu sẽ dư thừa, dễ mất nhất quán.", en: "No, it can be calculated; storing it is redundant and risks inconsistency." } },
          { cau: { vi: "Vì sao cần lưu trữ độc lập với phần mềm?", en: "Why store data independently of software?" }, dap: { vi: "Để đổi cách lưu không phải sửa phần mềm; nhiều phần mềm dùng chung dữ liệu.", en: "So storage changes need no program changes and many programs can share the data." } },
          { cau: { vi: "Kể ba biện pháp bảo mật, an toàn CSDL.", en: "Name three ways to keep a database secure and safe." }, dap: { vi: "Cấp quyền truy cập, chống sao chép trái phép, sao lưu định kì.", en: "Access rights, stopping unauthorised copying, regular backups." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "BACKUP", hang: [
          { dap: "DATABASE", vt: 4, goiY: { vi: "Cơ sở dữ liệu (tiếng Anh).", en: "A collection of related data stored in an organised way." } },
          { dap: "ACCESS", vt: 0, goiY: { vi: "Quyền truy cập: … rights.", en: "… rights decide who can view or edit data." } },
          { dap: "CONSISTENCY", vt: 0, goiY: { vi: "Tính nhất quán (tiếng Anh).", en: "One piece of data has one value everywhere." } },
          { dap: "BOOK", vt: 3, goiY: { vi: "Thư viện lưu tên tác giả của mỗi cuốn … một lần.", en: "A library stores each … title only once." } },
          { dap: "UPDATE", vt: 0, goiY: { vi: "Cập nhật (tiếng Anh): sửa ở một nơi, quên nơi kia gây lỗi.", en: "Forget to … one copy and the data becomes inconsistent." } },
          { dap: "PASSWORD", vt: 0, goiY: { vi: "Mật khẩu (tiếng Anh) giúp bảo vệ CSDL.", en: "Users need this secret word to log in." } }
        ], loiKet: { vi: "BACKUP – an toàn nhờ sao lưu, không nhờ lưu trùng lặp.", en: "BACKUP – safety comes from backups, not duplicates." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Lưu trữ trên máy phải tổ chức khoa học: hạn chế dư thừa, khắc phục không nhất quán, độc lập với phần mềm.", en: "Computer storage must be organised: less redundancy, no inconsistency, independence from software." },
          { vi: "CSDL là tập hợp các dữ liệu có liên quan, được lưu trữ có tổ chức trên hệ thống máy tính.", en: "A database is a collection of related data stored in an organised way on a computer system." },
          { vi: "Thuộc tính: không dư thừa, độc lập, toàn vẹn, nhất quán, bảo mật và an toàn.", en: "Properties: no redundancy, independence, integrity, consistency, security and safety." }
        ] },
        { so: [
          { vi: "Luyện tập SGK: có cần lưu cột điểm trung bình không? Lấy ví dụ về sự cần thiết lưu trữ độc lập.", en: "Textbook practice: should we store the average column? Give an example of why independence matters." },
          { vi: "Hoàn thành Worksheet 11.", en: "Finish Worksheet 11." },
          { vi: "Chuẩn bị Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu.", en: "Prepare for Lesson 12. Database management systems and database systems." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu.", en: "See you in Lesson 12. Database management systems and database systems." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Is storing data on a computer just copying paper records?", "Lưu dữ liệu trên máy tính có phải chỉ chép lại sổ sách giấy?", "No, it must be organised to avoid errors (không, phải tổ chức để tránh lỗi)."]]}, "7": {"q": [["If each teacher keeps their own mark table, what problem can happen?", "Nếu mỗi GV giữ bảng điểm riêng, có thể xảy ra vấn đề gì?", "The same data is stored many times and may not match (lặp, không khớp)."]]}, "8": {"g": [["Redundancy means the same data is stored in many places.", "Dư thừa là cùng một dữ liệu được lưu ở nhiều nơi."], ["Inconsistency means the copies do not match.", "Không nhất quán là các bản không khớp nhau."]], "t": [["redundancy", "/rɪˈdʌndənsi/", "dư thừa"], ["inconsistency", "/ˌɪnkənˈsɪstənsi/", "không nhất quán"]]}, "9": {"q": [["After you change the mark in one place, why are the two tables different?", "Sau khi sửa điểm ở một nơi, vì sao hai bảng khác nhau?", "The other copy was not updated (bản còn lại không được cập nhật)."]]}, "10": {"g": [["Data should not depend on one program, so other programs can use it too.", "Dữ liệu không nên phụ thuộc vào một phần mềm, để phần mềm khác cũng dùng được."]], "t": [["independent", "/ˌɪndɪˈpendənt/", "độc lập"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"m": "Cho HS chọn định dạng khác để thấy chương trình đọc sai, rồi thảo luận vì sao cần dữ liệu độc lập."}, "13": {"g": [["A database stores data in tables with a fixed structure.", "Cơ sở dữ liệu lưu dữ liệu trong bảng có cấu trúc cố định."]], "t": [["database", "/ˈdeɪtəbeɪs/", "cơ sở dữ liệu"], ["structure", "/ˈstrʌktʃə/", "cấu trúc"]]}, "14": {"t": [["integrity", "/ɪnˈteɡrəti/", "tính toàn vẹn"], ["security", "/sɪˈkjʊərəti/", "tính bảo mật"]], "q": [["Why can't a mark be 12 in the database?", "Vì sao điểm 12 không được nhập vào CSDL?", "Marks must be from 0 to 10 – an integrity rule (ràng buộc toàn vẹn)."]]}, "15": {"q": [["Can a student change their own maths mark?", "HS có tự sửa điểm Toán của mình được không?", "No, only the maths teacher has that right (chỉ GV Toán có quyền)."]], "t": [["access right", "/ˈækses raɪt/", "quyền truy cập"]]}, "16": {"g": [["AI can turn a spoken question into a database query.", "AI có thể đổi câu hỏi nói thành truy vấn cơ sở dữ liệu."]], "t": [["query", "/ˈkwɪəri/", "truy vấn"]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Name two basic properties of a database.", "Kể hai tính chất cơ bản của CSDL.", "Integrity and security (also: independence, less redundancy)."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
