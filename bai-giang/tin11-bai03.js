/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT tr.15–20 (qua trang tóm tắt tin-hoc/tin11-bai03.html); năng lực số 1.1.NC1c, AI 11.A2.1 theo PPCT của tổ.
   Chưa đối chiếu với tệp PowerPoint Bài 3 (không tìm thấy trên Drive). Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết), cách mô tả mã AI 11.A2.1 ở slide 3 (chưa đối chiếu nguyên văn PPCT);
   phần “freeware” và 4 quyền tự do của FSF là mở rộng ngoài SGK (SGK dùng “phần mềm tự do” theo nghĩa rộng).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai03/. */
window.BAI_GIANG = {
  ma: "tin11-bai03",
  tieuDe: { vi: "Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet", en: "Lesson 3. Open-source software and software on the Internet" },
  tomTat: "../tin-hoc/tin11-bai03.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính có Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer with Internet, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Tài khoản Google của GV để làm mẫu Google Docs.", en: "The teacher's Google account to model Google Docs." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 3 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 3 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Tài khoản Google (nếu có) cho phần thực hành ở nhà.", en: "A Google account (if available) for the home practice." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 3 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “Open-source software comes with its source code”. Lớp khá: Mức 3 – tranh luận ngắn bằng tiếng Anh “Can open-source software replace commercial software?”. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 3 in English. New classes: Level 1 – only the word list and the frame “Open-source software comes with its source code”. Stronger classes: Level 3 – a short English debate “Can open-source software replace commercial software?”. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 3 (SGK có sẵn các thuật ngữ tiếng Anh commercial software, free software, open-source software, license); phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "source code", am: "/ˈsɔːs kəʊd/", nghia: "mã nguồn", cau: "Source code is a program written in a high-level language that people can read." },
        { tu: "machine code", am: "/məˈʃiːn kəʊd/", nghia: "mã máy", cau: "Machine code is very hard for people to read." },
        { tu: "commercial software", am: "/kəˈmɜːʃl ˈsɒftweə(r)/", nghia: "phần mềm thương mại", cau: "Commercial software is made to be sold." },
        { tu: "free software", am: "/ˌfriː ˈsɒftweə(r)/", nghia: "phần mềm tự do", cau: "Free software can be used without asking for permission." },
        { tu: "open-source software", am: "/ˌəʊpən ˈsɔːs ˈsɒftweə(r)/", nghia: "phần mềm nguồn mở", cau: "Open-source software comes with its source code, so users can change and share it." },
        { tu: "licence (license)", am: "/ˈlaɪsns/", nghia: "giấy phép", cau: "Users must follow the licence of the software they use." },
        { tu: "custom software", am: "/ˈkʌstəm ˈsɒftweə(r)/", nghia: "phần mềm đặt hàng", cau: "Custom software is designed for the needs of one customer." },
        { tu: "online software", am: "/ˌɒnˈlaɪn ˈsɒftweə(r)/", nghia: "phần mềm trực tuyến", cau: "You can use online software anywhere without installing it." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Định nghĩa, phân loại", en: "Defining and classifying" }, mau: ["Open-source software is software that comes with its source code.", "Microsoft Word is an example of commercial software."] },
          { chucNang: { vi: "So sánh ưu, nhược điểm", en: "Comparing advantages and disadvantages" }, mau: ["Open-source software is cheaper than commercial software, but it usually has no warranty.", "Commercial software offers technical support, whereas open-source software relies on the community."] },
          { chucNang: { vi: "Nêu quan điểm và lí do", en: "Giving an opinion with reasons" }, mau: ["I think open-source software cannot replace commercial software because custom needs are very different.", "In my opinion, online software is useful because we can use it anywhere."] }
        ],
        through: { vi: "Học sinh nói và viết tiếng Anh khi ghép thẻ, sửa câu sai trong trò Đúng/Sai, đọc kết quả chương trình Python (allowed, not allowed) và nêu quan điểm trong phần thảo luận.", en: "Ss speak and write English when they match cards, correct false statements, read the Python output (allowed, not allowed) and give opinions in the discussion." }
      },
      c4: {
        content: { vi: "Phần mềm thương mại, tự do, nguồn mở; giấy phép GNU GPL; vai trò của phần mềm thương mại và nguồn mở; phần mềm chạy trên Internet.", en: "Commercial, free and open-source software; the GNU GPL licence; the roles of commercial and open-source software; software on the Internet." },
        communication: { vi: "Dùng mẫu câu định nghĩa, so sánh, nêu quan điểm ở mục b khi thảo luận nhóm và báo cáo.", en: "Use the defining, comparing and opinion frames in b) in group discussions and reports." },
        cognition: { vi: "Phân loại phần mềm; so sánh theo bảng tiêu chí; lập luận vì sao nguồn mở không thay thế hoàn toàn được phần mềm thương mại.", en: "Classify software; compare with a table of criteria; argue why open source cannot fully replace commercial software." },
        culture: { vi: "Tôn trọng bản quyền và giấy phép; ý thức chia sẻ trong cộng đồng nguồn mở; không dùng phần mềm bẻ khoá.", en: "Respect copyright and licences; the culture of sharing in the open-source community; never use cracked software." }
      },
      phieu: {
        tomTat: [
          "Source code is written in a high-level language; machine code is what the computer runs. Software delivered only as machine code is closed-source.",
          "Commercial software is made to be sold (Word, Photoshop). Free software can be used without permission (Acrobat Reader in the textbook). Open-source software comes with its source code and can be changed and shared under a licence (Inkscape, GIMP, Python).",
          "The GNU GPL is the most widely used open-source licence: you may copy, share and change the software and charge for delivery, but changed versions must also be open under the GPL.",
          "Commercial software (custom or packaged) brings support and money for software makers; open-source software is cheap and transparent. Online software runs on the Internet without installation (Google Docs, Sheets, Slides)."
        ],
        viDu: {
          de: "A company changes a program licensed under the GNU GPL and wants to sell the new version as closed-source software. Is this allowed? Explain.",
          buoc: [
            "Step 1 – The GPL allows copying, changing and charging for delivery.",
            "Step 2 – But any software changed from GPL software must also be open under the GPL, with its source code published.",
            "Step 3 – So selling it as closed-source software is not allowed; the company may sell it only with its source code under the GPL."
          ]
        },
        cau: [
          { loai: "chon", de: "Which one is open-source software?", chon: ["Photoshop", "GIMP", "Microsoft Word", "Acrobat Pro"], dung: 1, dap: "B. GIMP is open source; the others are commercial." },
          { loai: "ghep", de: "Match each commercial program with an open-source program that does the same job.", cap: [["Word", "Writer"], ["Photoshop", "GIMP"], ["Windows", "Ubuntu"], ["SQL Server", "MySQL"]], dap: "Word – Writer; Photoshop – GIMP; Windows – Ubuntu; SQL Server – MySQL." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Open-source software usually comes with a warranty.", dung: false }, { en: "Under the GPL you may charge for delivering the software.", dung: true }, { en: "Custom software is designed for one customer.", dung: true }, { en: "The software in an ATM is online software.", dung: false }], dap: "F – T – T – F." },
          { loai: "dien", de: "Fill in the blanks: Software that you can use through the Internet without ______ it is called ______ software.", dap: "installing; online." },
          { loai: "giaiThich", de: "Can open-source software completely replace commercial software? Give one reason in English.", dap: "No. Open-source software meets common needs, but special needs require custom (commercial) software; commercial software also pays for software companies." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 3, tr.15–20; www.gnu.org/licenses/gpl.html."
      },
      danhGia: {
        vatLi: [
          { vi: "Phân biệt được phần mềm thương mại, tự do, nguồn mở và cho ví dụ.", en: "Tells commercial, free and open-source software apart and gives examples." },
          { vi: "Nêu được nội dung chính của giấy phép GNU GPL và lí do cần giấy phép.", en: "States the main points of the GNU GPL and why a licence is needed." },
          { vi: "Nêu được vai trò của hai loại phần mềm và ưu điểm của phần mềm chạy trên Internet.", en: "Explains the roles of both kinds of software and the advantages of online software." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng từ khoá: source code, open-source, commercial, licence, online software.", en: "Uses the key words correctly: source code, open-source, commercial, licence, online software." },
          { vi: "Nói được câu so sánh và câu nêu quan điểm có lí do.", en: "Says comparison sentences and opinions with reasons." }
        ],
        exit: [
          { vi: "Viết một câu tiếng Anh nêu một ưu điểm của phần mềm nguồn mở.", en: "Write one English sentence about an advantage of open-source software." },
          { vi: "Kể tên một phần mềm trực tuyến em dùng và nêu một ưu điểm của nó.", en: "Name one online program you use and give one advantage of it." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: mã nguồn và mã máy, ghép thẻ từ", en: "Warm-up: source code and machine code, word matching" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; hiểu mã nguồn, mã máy và lợi ích của chia sẻ mã nguồn.", en: "Know the objectives; meet the key words; understand source code, machine code and why sharing source code helps." },
        noiDung: { vi: "Mục tiêu; NLS 1.1.NC1c, AI 11.A2.1; bảng 8 từ; ví dụ mã nguồn Python và mã máy; trò ghép thẻ.", en: "Objectives; digital skill 1.1.NC1c and AI 11.A2.1; the 8-word list; a Python source code and machine code example; the matching game." },
        sanPham: { vi: "Câu trả lời về lợi ích của chia sẻ mã nguồn; kết quả ghép thẻ.", en: "Answers about the benefits of sharing source code; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ vựng (slide 4), so sánh mã nguồn – mã máy và nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), compares source code with machine code and asks the question (slide 5), and explains the matching game (slide 6).", noi: [["Which one can you read: the source code or the machine code?", "Em đọc được cái nào: mã nguồn hay mã máy?"]] },
          thucHien: { vi: "HS đọc từ, thảo luận cặp, chọn đáp án, chơi ghép thẻ.", en: "Ss read the words, discuss in pairs, choose an answer and play the matching game.", noi: [["Discuss with your partner.", "Thảo luận với bạn bên cạnh."]] },
          baoCao: { vi: "Hai cặp nêu lợi ích của chia sẻ mã nguồn.", en: "Two pairs give benefits of sharing source code.", noi: [["What is one benefit of sharing source code?", "Một lợi ích của việc chia sẻ mã nguồn là gì?"]] },
          ketLuan: { vi: "GV chốt: chia sẻ mã nguồn giúp cùng học, sửa lỗi, cải tiến → dẫn vào phần mềm nguồn mở.", en: "T concludes: sharing source code lets people learn, fix bugs and improve software → open-source software.", noi: [["This idea led to open-source software.", "Ý tưởng này dẫn tới phần mềm nguồn mở."]] }
        } },
      { ten: { vi: "Hình thành kiến thức 1: phân loại phần mềm và giấy phép nguồn mở", en: "New knowledge 1: kinds of software and open-source licences" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Phân biệt phần mềm thương mại, tự do, nguồn mở; hiểu vì sao cần giấy phép và nội dung chính của GNU GPL.", en: "Tell commercial, free and open-source software apart; understand why licences are needed and the main points of the GNU GPL." },
        noiDung: { vi: "Ba cách chuyển giao (Hoạt động 1); bảng phân loại; Acrobat Reader – Acrobat Pro; mâu thuẫn bản quyền (Hoạt động 2); GNU GPL 3.0; chương trình Python kiểm tra quyền; trò Đúng/Sai.", en: "Three ways of delivering software (Activity 1); the classification table; Acrobat Reader vs Acrobat Pro; the copyright conflict (Activity 2); GNU GPL 3.0; the Python rights checker; the true/false game." },
        sanPham: { vi: "Bảng phân loại trong vở; kết quả chương trình Python; đáp án Đúng/Sai có sửa câu sai.", en: "A classification table in notebooks; the Python output; true/false answers with corrections." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu ba cách chuyển giao (slide 7), ví dụ Acrobat (slide 8), giao thảo luận Hoạt động 2 (slide 9), giao chạy chương trình (slide 10).", en: "T presents the three ways of delivering software (slide 7) and the Acrobat example (slide 8), sets the Activity 2 discussion (slide 9) and the program (slide 10).", noi: [["How do users' rights grow from way one to way three?", "Quyền của người dùng tăng dần thế nào từ cách 1 đến cách 3?"]] },
          thucHien: { vi: "HS thảo luận nhóm về mâu thuẫn giữa bản quyền và nguồn mở; chạy chương trình với GPL, Commercial, Freeware.", en: "Ss discuss the conflict between copyright and open source; they run the program with GPL, Commercial and Freeware.", noi: [["Type GPL, then run it again with Commercial.", "Gõ GPL, rồi chạy lại với Commercial."]] },
          baoCao: { vi: "Nhóm báo cáo điểm mâu thuẫn; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups report the conflicts; the class plays true/false (slide 11).", noi: [["Is it true or false? Correct it, please.", "Đúng hay sai? Em sửa lại nhé."]] },
          ketLuan: { vi: "GV chốt định nghĩa ba loại phần mềm và hai ý chính của GPL: được sửa, phân phối, thu phí chuyển giao; bản sửa đổi cũng phải mở theo GPL.", en: "T sums up the three kinds of software and the GPL: you may change, share and charge for delivery, but changed versions must also be open under the GPL.", noi: [["Open source does not mean you can do anything you like.", "Nguồn mở không có nghĩa là muốn làm gì cũng được."]] }
        } },
      { ten: { vi: "Hình thành kiến thức 2: vai trò của hai loại phần mềm; phần mềm chạy trên Internet", en: "New knowledge 2: the roles of both kinds of software; software on the Internet" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nêu vai trò, ưu điểm của phần mềm thương mại và nguồn mở; làm quen phần mềm trực tuyến và tính năng AI trong đó.", en: "Explain the roles and advantages of commercial and open-source software; get to know online software and its AI features." },
        noiDung: { vi: "Bảng 3.1; phần mềm đặt hàng, đóng gói (Hoạt động 3); Bảng 3.2; phần mềm trực tuyến, Google Docs; trợ lí AI trong phần mềm trực tuyến.", en: "Table 3.1; custom and packaged software (Activity 3); Table 3.2; online software and Google Docs; AI assistants in online software." },
        sanPham: { vi: "Ý kiến nhóm “nguồn mở có thay thế được phần mềm thương mại không?”; một văn bản Google Docs dùng chung của nhóm.", en: "Group opinions on “Can open source replace commercial software?”; a shared group Google Docs file." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu Bảng 3.1 (slide 12), nêu câu hỏi Hoạt động 3 (slide 13), Bảng 3.2 (slide 14), làm mẫu Google Docs (slide 15) và giao nhiệm vụ (slide 16).", en: "T shows Table 3.1 (slide 12), asks the Activity 3 question (slide 13), shows Table 3.2 (slide 14), models Google Docs (slide 15) and sets the task (slide 16).", noi: [["Can open-source software completely replace commercial software? Why?", "Phần mềm nguồn mở có thay thế hoàn toàn phần mềm thương mại không? Vì sao?"]] },
          thucHien: { vi: "Nhóm tranh luận, ghi lí do; tạo một văn bản Google Docs, chia sẻ cho các bạn trong nhóm cùng viết.", en: "Groups debate and note reasons; they create a Google Docs file and share it so the group can write together.", noi: [["Share the document with your group only.", "Chỉ chia sẻ văn bản cho bạn trong nhóm."]] },
          baoCao: { vi: "Đại diện nhóm nêu quan điểm bằng mẫu câu “I think… because…”.", en: "Group speakers give opinions with “I think… because…”.", noi: [["Give your opinion with a reason.", "Nêu quan điểm kèm lí do."]] },
          ketLuan: { vi: "GV chốt vai trò bổ sung cho nhau của hai loại phần mềm và ưu điểm của phần mềm trực tuyến.", en: "T concludes: the two kinds of software complement each other; online software can be used anywhere.", noi: [["Both kinds of software are important.", "Cả hai loại phần mềm đều quan trọng."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SOURCE.", en: "A 6-box game; the SOURCE crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SOURCE.", en: "Mystery box answers; the keyword SOURCE." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree with group two?", "Các em đồng ý với nhóm hai không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ vận dụng.", en: "Review the key points; set the application tasks." },
        noiDung: { vi: "Ghi nhớ; vận dụng SGK (phần mềm đồ hoạ nguồn mở, thương mại; phần mềm viết bằng Python có phải nguồn mở?); chuẩn bị Bài 4.", en: "Key points; textbook application tasks (open-source and commercial graphics programs; is every Python program open source?); preparing for Lesson 4." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà ghi vào vở.", en: "Exit tickets; homework in notebooks." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp 2 câu.", en: "Ss do the two-question exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your sentence, please.", "Đọc câu của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 4 (slide 20).", en: "T comments and asks Ss to prepare Lesson 4 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 1. Máy tính và xã hội tri thức", en: "Topic 1. Computers and the knowledge society" },
      tieu: { vi: "Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet", en: "Lesson 3. Open-source software and software on the Internet" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we talk about different kinds of software.", "Chào cả lớp. Hôm nay chúng ta tìm hiểu các loại phần mềm."],
        ["Lesson 3: Open-source software and software on the Internet.", "Bài 3: Phần mềm nguồn mở và phần mềm chạy trên Internet."]
      ],
      lenh: [["Open your textbooks to page 15, please.", "Các em mở sách trang 15."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Trình bày được một số khái niệm và so sánh phần mềm nguồn mở với phần mềm thương mại.", en: "Explain some key ideas and compare open-source software with commercial software." },
          { vi: "Nêu được vai trò của phần mềm nguồn mở và phần mềm thương mại đối với sự phát triển của công nghệ thông tin.", en: "Describe the roles of open-source and commercial software in the growth of IT." },
          { vi: "Làm quen với phần mềm chạy trên Internet.", en: "Get to know software that runs on the Internet." },
          { vi: "Nêu quan điểm có lí do bằng tiếng Anh.", en: "Give an opinion with a reason in English." }
        ] }
      ],
      giang: [["At the end of the lesson, you will give your opinion: can open source replace commercial software?", "Cuối bài, các em sẽ nêu quan điểm: nguồn mở có thay thế được phần mềm thương mại không?"]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "1.1.NC1c", en: "1.1.NC1c" }, { vi: "Tìm, đánh giá và chọn phần mềm phù hợp (thương mại, nguồn mở, trực tuyến) từ nguồn tải chính thức.", en: "Find, judge and choose suitable software (commercial, open-source, online) from official download sources." }],
            [{ vi: "AI 11.A2.1", en: "AI 11.A2.1" }, { vi: "Nhận biết công cụ AI cũng có giấy phép, điều khoản sử dụng; dùng trợ lí AI trong phần mềm trực tuyến có trách nhiệm.", en: "Know that AI tools also have licences and terms of use; use AI assistants in online software responsibly." }]
          ] } }
      ],
      giang: [["Always download software from the official website. Never use cracked software.", "Luôn tải phần mềm từ trang chính thức, không dùng phần mềm bẻ khoá."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["source code", "/ˈsɔːs kəʊd/", "mã nguồn"],
            ["machine code", "/məˈʃiːn kəʊd/", "mã máy"],
            ["commercial software", "/kəˈmɜːʃl ˈsɒftweə(r)/", "phần mềm thương mại"],
            ["free software", "/ˌfriː ˈsɒftweə(r)/", "phần mềm tự do"],
            ["open-source software", "/ˌəʊpən ˈsɔːs ˈsɒftweə(r)/", "phần mềm nguồn mở"],
            ["licence (license)", "/ˈlaɪsns/", "giấy phép"],
            ["custom software", "/ˈkʌstəm ˈsɒftweə(r)/", "phần mềm đặt hàng"],
            ["online software", "/ˌɒnˈlaɪn ˈsɒftweə(r)/", "phần mềm trực tuyến"]
          ] } }
      ],
      tu: [["licence", "/ˈlaɪsns/", "giấy phép"], ["warranty", "/ˈwɒrənti/", "bảo hành"]],
      giang: [["British English writes licence with a c; American English writes license with an s.", "Anh – Anh viết licence (c), Anh – Mỹ viết license (s)."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Mã nguồn và mã máy", en: "Source code and machine code" },
      khoi: [
        { cot: [
          [{ p: { vi: "Mã nguồn (Python) – người đọc được:", en: "Source code (Python) – people can read it:" } }, { ma: "ten = input(\"Name: \")\nprint(\"Hello,\", ten)" }],
          [{ p: { vi: "Mã máy – máy tính chạy được:", en: "Machine code – the computer runs it:" } }, { ma: "10110000 01100001\n11001101 00100001\n10001001 11000011" }]
        ] },
        { hoi: {
          cau: { vi: "Chia sẻ mã nguồn mang lại lợi ích gì cho cộng đồng?", en: "How does sharing source code help the community?" },
          chon: [
            { vi: "Nhiều người cùng học, sửa lỗi, cải tiến phần mềm", en: "Many people can learn from it, fix bugs and improve the software" },
            { vi: "Phần mềm chạy nhanh hơn", en: "The software runs faster" },
            { vi: "Không ai phải tuân theo giấy phép nữa", en: "Nobody has to follow a licence any more" }
          ],
          dung: 0,
          giai: { vi: "Mọi người không phải làm lại từ đầu, lại kiểm soát được bên trong phần mềm có gì.", en: "People do not have to start from zero, and they can see what is inside the software." }
        } }
      ],
      giang: [
        ["You can read the Python code, but can you read the machine code?", "Các em đọc được mã Python, còn mã máy thì sao?"],
        ["Software delivered only as machine code is called closed-source software.", "Phần mềm chỉ chuyển giao dạng mã máy gọi là phần mềm nguồn đóng."]
      ]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["source code", "mã nguồn"],
          ["machine code", "mã máy"],
          ["commercial software", "phần mềm thương mại"],
          ["open-source software", "phần mềm nguồn mở"],
          ["licence", "giấy phép"],
          ["online software", "phần mềm trực tuyến"]
        ] } }
      ],
      giang: [["Match each English term with its Vietnamese meaning.", "Ghép mỗi thuật ngữ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a. Phân loại phần mềm theo cách chuyển giao", en: "Period 1 · 1a. Kinds of software by how they are delivered" },
      tieu: { vi: "Ba cách chuyển giao, ba loại phần mềm", en: "Three ways of delivery, three kinds of software" },
      khoi: [
        { bang: {
          dau: [{ vi: "Loại", en: "Kind" }, { vi: "Phải trả tiền?", en: "Must you pay?" }, { vi: "Có mã nguồn?", en: "Source code?" }, { vi: "Ví dụ", en: "Examples" }],
          hang: [
            [{ vi: "Thương mại", en: "Commercial" }, { vi: "Phải mua", en: "Yes, you buy it" }, { vi: "Hầu hết không (nguồn đóng)", en: "Mostly no (closed-source)" }, "Word, Photoshop"],
            [{ vi: "Tự do (theo SGK)", en: "Free (textbook)" }, { vi: "Miễn phí, không cần xin phép", en: "No, use it without permission" }, { vi: "Mã máy hoặc mã nguồn", en: "Machine code or source code" }, "Acrobat Reader"],
            [{ vi: "Nguồn mở", en: "Open-source" }, { vi: "Thường là miễn phí", en: "Usually free" }, { vi: "Có, được sửa, phân phối lại theo giấy phép", en: "Yes, you may change and share it under a licence" }, "Inkscape, GIMP, Python"]
          ] } },
        { p: { vi: "Càng “mở”, người dùng càng có nhiều quyền và tốn ít chi phí. Phần mềm nguồn mở thường **không được bảo hành**.", en: "The more “open” it is, the more rights users have and the less they pay. Open-source software usually has **no warranty**." } }
      ],
      giang: [
        ["Way one: you buy machine code. Way two: you use it free, without source code. Way three: you get the source code too.", "Cách 1: mua mã máy. Cách 2: dùng miễn phí, không có mã nguồn. Cách 3: có cả mã nguồn."],
        ["How do users' rights grow from way one to way three?", "Quyền của người dùng tăng dần thế nào từ cách 1 đến cách 3?"]
      ]
    },
    /* 8 */ { phut: 5,
      hd: { vi: "Tiết 1 · 1a. Phân loại phần mềm theo cách chuyển giao", en: "Period 1 · 1a. Kinds of software by how they are delivered" },
      tieu: { vi: "Ví dụ: Acrobat Reader và Acrobat Pro", en: "Example: Acrobat Reader and Acrobat Pro" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai03/tin11-h03-1.svg", alt: "Acrobat Reader và Acrobat Pro", chu: { vi: "Hình 3.1. Bản miễn phí và bản thương mại", en: "Figure 3.1. A free version and a commercial version" } }],
          [{ ds: [
            { vi: "**Acrobat Reader**: miễn phí, dạng mã máy; đọc, ghi chú, in tệp PDF.", en: "**Acrobat Reader**: free, machine code; read, comment on and print PDF files." },
            { vi: "**Acrobat Pro**: phải mua; soạn thảo, quét thành PDF, kí, chuyển định dạng.", en: "**Acrobat Pro**: you buy it; edit, scan to PDF, sign, convert formats." },
            { vi: "Mở rộng: tài liệu quốc tế gọi phần mềm chỉ miễn phí, không có mã nguồn là **freeware**; “free software” của FSF nghĩa là **tự do** (chạy, nghiên cứu, sửa, phân phối lại).", en: "Extension: software that is only free of charge, without source code, is called **freeware**; FSF “free software” means **freedom** (run, study, change, share)." }
          ] }]
        ] }
      ],
      giang: [
        ["Free as in free beer, or free as in freedom? In English, free has two meanings.", "Miễn phí hay tự do? Trong tiếng Anh, free có hai nghĩa."]
      ],
      hoiGV: [["Is Acrobat Reader open-source software?", "Acrobat Reader có phải phần mềm nguồn mở không?", "Không: miễn phí nhưng không có mã nguồn."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Giấy phép đối với phần mềm nguồn mở", en: "Period 1 · 1b. Licences for open-source software" },
      tieu: { vi: "Vì sao cần giấy phép? Giấy phép GNU GPL", en: "Why licences? The GNU GPL" },
      khoi: [
        { p: { vi: "Theo luật bản quyền, quyền sao chép, sửa đổi, chuyển giao thuộc về tác giả. Phần mềm nguồn mở lại cho người dùng các quyền đó → **mâu thuẫn** → cần **giấy phép**.", en: "Under copyright law, the right to copy, change and share belongs to the author. Open-source software gives these rights to users → a **conflict** → a **licence** is needed." } },
        { p: { vi: "**GNU GPL 3.0** (2007) – giấy phép nguồn mở phổ biến nhất:", en: "**GNU GPL 3.0** (2007) – the most widely used open-source licence:" } },
        { ds: [
          { vi: "Được sao chép, phân phối, **được thu phí chuyển giao**, nhưng phải nêu rõ bản quyền gốc và miễn trừ bảo hành.", en: "You may copy and share it and **charge for delivery**, but you must show the original copyright and the no-warranty notice." },
          { vi: "Được sửa đổi và phân phối bản sửa, nhưng phải công bố mã nguồn phần sửa và chỉ rõ phần đã thay đổi.", en: "You may change it and share your version, but you must publish the changed source code and show what you changed." },
          { vi: "Bản sửa đổi từ phần mềm GPL **cũng phải mở theo GPL**.", en: "Software changed from GPL software **must also be open under the GPL**." }
        ] }
      ],
      giang: [
        ["Open source does not mean you can do anything you like. You must follow the licence.", "Nguồn mở không có nghĩa muốn làm gì cũng được: phải tuân theo giấy phép."],
        ["Why must a changed version also be open under the GPL?", "Vì sao bản sửa đổi cũng phải mở theo GPL?"]
      ],
      hoiGV: [["Why must you show what you changed?", "Vì sao phải công bố rõ phần đã sửa?", "Bảo vệ uy tín tác giả gốc; người dùng biết mỗi phiên bản khác gì."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: giấy phép cho phép làm gì?", en: "Hands-on: what does the licence allow?" },
      khoi: [
        { p: { vi: "Chương trình (rút gọn) cho biết mỗi loại giấy phép cho phép làm gì. Chạy với **GPL**, rồi chạy lại với **Commercial** và **Freeware**.", en: "This simplified program shows what each licence allows. Run it with **GPL**, then again with **Commercial** and **Freeware**." } },
        { py: "quyen = {\n    \"GPL\":        {\"use\": True, \"share copies\": True,  \"change code\": True,  \"sell as closed-source\": False},\n    \"Commercial\": {\"use\": True, \"share copies\": False, \"change code\": False, \"sell as closed-source\": False},\n    \"Freeware\":   {\"use\": True, \"share copies\": True,  \"change code\": False, \"sell as closed-source\": False},\n}\nloai = input(\"Licence (GPL / Commercial / Freeware): \")\nif loai in quyen:\n    for viec, duoc in quyen[loai].items():\n        print(viec, \"->\", \"allowed\" if duoc else \"not allowed\")\nelse:\n    print(\"Unknown licence\")", vao: "GPL" },
        { hoi: {
          cau: { vi: "Với giấy phép nào em được sửa mã nguồn?", en: "Which licence lets you change the code?" },
          chon: [{ vi: "GPL", en: "GPL" }, { vi: "Commercial", en: "Commercial" }, { vi: "Freeware", en: "Freeware" }],
          dung: 0,
          giai: { vi: "Chỉ GPL (nguồn mở) cho sửa mã nguồn; freeware chỉ cho dùng miễn phí.", en: "Only the GPL (open source) lets you change the code; freeware is only free to use." }
        } }
      ],
      giang: [["Read the output aloud: allowed or not allowed?", "Đọc to kết quả: allowed hay not allowed?"]],
      lenh: [["Click Run.", "Bấm Chạy."], ["Work in pairs.", "Làm theo cặp."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Hầu hết phần mềm thương mại là nguồn đóng.", en: "Most commercial software is closed-source.", dung: true },
          { vi: "Phần mềm nguồn mở thường được bảo hành.", en: "Open-source software usually comes with a warranty.", dung: false, giai: { vi: "Phần mềm nguồn mở thường không được bảo hành.", en: "Open-source software usually has no warranty." } },
          { vi: "Theo GPL, được thu phí khi chuyển giao phần mềm.", en: "Under the GPL, you may charge for delivering the software.", dung: true },
          { vi: "Sửa phần mềm GPL rồi bán dưới dạng nguồn đóng là hợp lệ.", en: "Changing GPL software and selling it as closed-source is allowed.", dung: false, giai: { vi: "Bản sửa đổi cũng phải mở theo GPL.", en: "The changed version must also be open under the GPL." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Vai trò của phần mềm thương mại và nguồn mở", en: "Period 2 · 2. The roles of commercial and open-source software" },
      tieu: { vi: "Bảng 3.1. Phần mềm nguồn mở có thể thay thế", en: "Table 3.1. Open-source alternatives" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lĩnh vực", en: "Field" }, { vi: "Thương mại", en: "Commercial" }, { vi: "Nguồn mở cùng chức năng", en: "Open-source alternative" }],
          hang: [
            [{ vi: "Văn phòng", en: "Office" }, "Word, Excel, PowerPoint", "Writer, Calc, Impress (OpenOffice)"],
            [{ vi: "Hệ điều hành", en: "Operating system" }, "Windows; iOS", "Linux (Ubuntu, Red Hat…); Android"],
            [{ vi: "Cơ sở dữ liệu", en: "Database" }, "Oracle, SQL Server", "MySQL, PostgreSQL"],
            [{ vi: "Xử lí ảnh", en: "Image editing" }, "Photoshop", "GIMP"]
          ] } }
      ],
      giang: [
        ["Today almost every field has open-source software that can replace closed-source software.", "Hầu như lĩnh vực nào cũng có phần mềm nguồn mở thay thế được phần mềm nguồn đóng."],
        ["Which of these have you used?", "Các em đã dùng phần mềm nào trong bảng?"]
      ]
    },
    /* 13 */ { phut: 5,
      hd: { vi: "Tiết 2 · 2. Vai trò của phần mềm thương mại và nguồn mở", en: "Period 2 · 2. The roles of commercial and open-source software" },
      tieu: { vi: "Phần mềm đặt hàng và phần mềm đóng gói", en: "Custom software and packaged software" },
      khoi: [
        { ds: [
          { vi: "**Đặt hàng** (“may đo”): thiết kế theo yêu cầu của từng khách hàng, được bảo hành theo hợp đồng – phần mềm điều khiển dây chuyền lắp ráp, ứng dụng đặt xe của một hãng taxi.", en: "**Custom** (“tailor-made”): designed for one customer, with a warranty in the contract – software for an assembly line, a taxi company's booking app." },
          { vi: "**Đóng gói**: theo nhu cầu chung, hoàn chỉnh, cài đặt tự động, nâng cấp định kì – Word, Photoshop.", en: "**Packaged**: for common needs, complete, easy to install, updated regularly – Word, Photoshop." }
        ] },
        { hoi: {
          cau: { vi: "Phần mềm nguồn mở có thay thế hoàn toàn được phần mềm thương mại không?", en: "Can open-source software completely replace commercial software?" },
          chon: [{ vi: "Có, vì nguồn mở miễn phí", en: "Yes, because open source is free" }, { vi: "Không, vì nhu cầu riêng cần phần mềm đặt hàng và phần mềm thương mại nuôi các tổ chức làm phần mềm", en: "No, because special needs require custom software, and commercial software pays for software companies" }],
          dung: 1,
          giai: { vi: "Nguồn mở đáp ứng nhu cầu chung; nhu cầu riêng phong phú hơn nhiều cần phần mềm đặt hàng.", en: "Open source meets common needs; special needs, which are far more varied, need custom software." }
        } }
      ],
      giang: [["Discuss in groups, then give your opinion: I think... because...", "Thảo luận nhóm rồi nêu quan điểm: I think... because..."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Vai trò của phần mềm thương mại và nguồn mở", en: "Period 2 · 2. The roles of commercial and open-source software" },
      tieu: { vi: "Bảng 3.2. So sánh hai loại phần mềm", en: "Table 3.2. Comparing the two kinds" },
      khoi: [
        { bang: {
          dau: [{ vi: "Yếu tố", en: "Factor" }, { vi: "Thương mại nguồn đóng", en: "Commercial, closed-source" }, { vi: "Nguồn mở", en: "Open-source" }],
          hang: [
            [{ vi: "Chi phí", en: "Cost" }, { vi: "Mua phần mềm và phí chuyển giao", en: "Price plus delivery fee" }, { vi: "Chỉ phí chuyển giao (nếu có)", en: "Only a delivery fee (if any)" }],
            [{ vi: "Hỗ trợ kĩ thuật", en: "Technical support" }, { vi: "Có", en: "Yes" }, { vi: "Không, nhưng có cộng đồng hỗ trợ", en: "No, but the community helps" }],
            [{ vi: "Tính minh bạch", en: "Transparency" }, { vi: "Khó kiểm soát bên trong", en: "Hard to check what is inside" }, { vi: "Kiểm soát được mã nguồn", en: "You can check the source code" }],
            [{ vi: "Sự phụ thuộc", en: "Dependence" }, { vi: "Phụ thuộc nhà cung cấp", en: "Depends on the supplier" }, { vi: "Theo chuẩn chung, không phụ thuộc riêng ai", en: "Common standards, no single owner" }]
          ] } },
        { ghiNho: [{ vi: "Phần mềm thương mại: nguồn thu chính của các tổ chức làm phần mềm, đáp ứng nhu cầu riêng. Phần mềm nguồn mở: phần mềm tốt, ổn định với chi phí thấp.", en: "Commercial software: the main income of software makers, meeting special needs. Open-source software: good, stable software at low cost." }] }
      ],
      giang: [["Use the table to compare: Open-source software is cheaper, but...", "Dùng bảng để so sánh: Open-source software is cheaper, but..."]]
    },
    /* 15 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Phần mềm chạy trên Internet", en: "Period 2 · 3. Software on the Internet" },
      tieu: { vi: "Phần mềm trực tuyến", en: "Online software" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Dùng qua Internet, **không cần cài đặt** vào máy: mạng xã hội, thư điện tử, mua sắm trực tuyến…", en: "Used through the Internet **without installing** it: social networks, email, online shopping…" },
            { vi: "Ưu điểm: dùng ở bất cứ đâu, bất cứ khi nào, máy nào có Internet; rẻ hoặc miễn phí.", en: "Advantages: anywhere, any time, on any computer with Internet; cheap or free." },
            { vi: "Google Docs, Sheets, Slides thay được Word, Excel, PowerPoint; văn bản tự lưu trên đám mây.", en: "Google Docs, Sheets and Slides can replace Word, Excel and PowerPoint; files save automatically to the cloud." }
          ] }],
          [{ hinh: "tin11-bai03/tin11-h03-2.svg", alt: "Trang Google Docs", chu: { vi: "Hình 3.2. Truy cập Google Docs", en: "Figure 3.2. Opening Google Docs" } }]
        ] }
      ],
      giang: [
        ["Go to docs.google.com, click the colourful plus sign to start a new document.", "Vào docs.google.com, nháy dấu + nhiều màu để tạo văn bản mới."],
        ["There is no Save button. Your document is saved in the cloud automatically.", "Không có nút Lưu: văn bản tự lưu trên đám mây."]
      ],
      hoiGV: [["Is the software in an ATM online software?", "Phần mềm ở máy ATM có phải phần mềm trực tuyến không?", "Không: cài sẵn trên máy ATM, chỉ kết nối mạng ngân hàng."]]
    },
    /* 16 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thực hành · Năng lực số & AI", en: "Period 2 · Hands-on · Digital skills & AI" },
      tieu: { vi: "Cùng soạn văn bản trực tuyến", en: "Write a document together online" },
      khoi: [
        { so: [
          { vi: "Một bạn trong nhóm tạo văn bản Google Docs tên **Open source vs commercial – Group …**.", en: "One student creates a Google Docs file called **Open source vs commercial – Group …**." },
          { vi: "Chia sẻ (Share) **chỉ cho các bạn trong nhóm** và GV.", en: "Share it **only with your group** and your teacher." },
          { vi: "Mỗi bạn viết một câu tiếng Anh: một ưu điểm của phần mềm nguồn mở hoặc thương mại.", en: "Each student writes one English sentence: an advantage of open-source or commercial software." },
          { vi: "Nếu phần mềm có trợ lí AI, nhờ nó gợi ý sửa câu, rồi **tự kiểm tra lại** trước khi giữ.", en: "If the program has an AI assistant, ask it to suggest corrections, then **check them yourself** before you keep them." }
        ] },
        { p: { vi: "Lưu ý: công cụ AI cũng có điều khoản sử dụng; không đưa thông tin cá nhân vào trợ lí AI.", en: "Note: AI tools also have terms of use; do not give personal information to an AI assistant." } }
      ],
      giang: [
        ["Several people can edit the same document at the same time.", "Nhiều người cùng sửa một văn bản cùng lúc."],
        ["AI can help with English, but you are responsible for the final sentence.", "AI giúp sửa tiếng Anh, nhưng câu cuối cùng là trách nhiệm của em."]
      ],
      lenh: [["Share the document with your group only.", "Chỉ chia sẻ cho bạn trong nhóm."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Phần mềm nguồn mở thay thế Photoshop là gì?", en: "Which open-source program can replace Photoshop?" }, chon: ["GIMP", "Writer", "MySQL"], dung: 0, dap: { vi: "GIMP.", en: "GIMP." } },
          { cau: { vi: "Giấy phép nguồn mở được dùng rộng rãi nhất?", en: "Which open-source licence is the most widely used?" }, chon: ["GNU GPL", "Acrobat", "Windows"], dung: 0, dap: { vi: "GNU GPL.", en: "GNU GPL." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Cho một ví dụ phần mềm đặt hàng.", en: "Give an example of custom software." }, dap: { vi: "Phần mềm điều khiển dây chuyền lắp ráp; ứng dụng đặt xe của một hãng taxi; phần mềm quản lí riêng của một trường học.", en: "Software for an assembly line; a taxi company's booking app; a school's own management system." } },
          { cau: { vi: "Nêu hai ưu điểm của phần mềm trực tuyến.", en: "Give two advantages of online software." }, dap: { vi: "Không cần cài đặt; dùng ở mọi nơi, mọi lúc; rẻ hoặc miễn phí; tự lưu trên đám mây.", en: "No installation; use it anywhere, any time; cheap or free; saved to the cloud automatically." } },
          { cau: { vi: "Mọi phần mềm viết bằng Python đều là nguồn mở?", en: "Is every program written in Python open source?" }, chon: ["Yes – Có", "No – Không"], dung: 1, dap: { vi: "Không: có mã nguồn chưa đủ, phải có giấy phép cho phép sửa và phân phối lại.", en: "No: having the source code is not enough; it needs a licence that allows changing and sharing." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SOURCE", hang: [
          { dap: "SOFTWARE", vt: 0, goiY: { vi: "Phần mềm (tiếng Anh).", en: "Programs that run on a computer." } },
          { dap: "OPEN", vt: 0, goiY: { vi: "… source: nguồn mở.", en: "… source: you can see and change the code." } },
          { dap: "UBUNTU", vt: 0, goiY: { vi: "Một bản Linux có thể thay Windows.", en: "A Linux distribution that can replace Windows." } },
          { dap: "FREE", vt: 1, goiY: { vi: "Tự do, miễn phí (tiếng Anh).", en: "Without cost, or with freedom." } },
          { dap: "LICENSE", vt: 2, goiY: { vi: "Giấy phép (cách viết Anh – Mỹ).", en: "The rules for using software (American spelling)." } },
          { dap: "WRITER", vt: 4, goiY: { vi: "Phần mềm soạn thảo nguồn mở thay Word.", en: "The open-source word processor that can replace Word." } }
        ], loiKet: { vi: "SOURCE – mã nguồn: trái tim của phần mềm nguồn mở.", en: "SOURCE – source code: the heart of open-source software." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 6,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Thương mại: để bán, hầu hết nguồn đóng. Nguồn mở: có mã nguồn, được sửa và phân phối lại theo giấy phép (GNU GPL).", en: "Commercial: made to be sold, mostly closed-source. Open-source: comes with source code, may be changed and shared under a licence (GNU GPL)." },
          { vi: "Hai loại phần mềm bổ sung cho nhau: thương mại đáp ứng nhu cầu riêng, nuôi các tổ chức làm phần mềm; nguồn mở chi phí thấp, minh bạch.", en: "The two kinds complement each other: commercial meets special needs and pays software makers; open source is cheap and transparent." },
          { vi: "Phần mềm trực tuyến dùng qua Internet, không cần cài đặt.", en: "Online software runs through the Internet without installation." }
        ] },
        { so: [
          { vi: "Hoàn thành Worksheet 3.", en: "Finish Worksheet 3." },
          { vi: "Vận dụng: tìm tên một số phần mềm đồ hoạ nguồn mở và thương mại; mọi phần mềm viết bằng Python có phải nguồn mở không?", en: "Application: find some open-source and commercial graphics programs; is every Python program open source?" },
          { vi: "Chuẩn bị Bài 4. Bên trong máy tính.", en: "Prepare for Lesson 4. Inside the computer." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 4. Bên trong máy tính.", en: "See you in Lesson 4. Inside the computer." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"g": [["Source code is written by people. Machine code is what the computer runs.", "Mã nguồn do người viết. Mã máy là thứ máy tính chạy."]], "q": [["Can you read machine code easily? Why?", "Em đọc mã máy dễ không? Vì sao?", "No, it is only 0s and 1s (không, chỉ toàn 0 và 1)."]], "t": [["compile", "/kəmˈpaɪl/", "biên dịch"]], "m": "Mở một tệp .exe bằng Notepad để HS thấy mã máy không đọc được."}, "7": {"g": [["Free software is not always open source.", "Phần mềm miễn phí không phải lúc nào cũng là mã nguồn mở."]], "q": [["Is Zalo open source? Is it free?", "Zalo có phải mã nguồn mở không? Có miễn phí không?", "Free to use, but not open source (miễn phí, không mở mã)."]], "t": [["freeware", "/ˈfriːweə/", "phần mềm miễn phí"], ["licence", "/ˈlaɪsns/", "giấy phép"]], "m": "Cho HS xếp các phần mềm quen thuộc (Word, Zalo, LibreOffice, Python) vào ba cột của bảng."}, "8": {"q": [["Why does the company give Acrobat Reader away for free?", "Vì sao hãng cho Acrobat Reader miễn phí?", "So more people use PDF and some buy Acrobat Pro (để nhiều người dùng, rồi mua bản Pro)."]], "m": "Liên hệ mô hình bản miễn phí – bản trả phí ở các ứng dụng HS dùng hằng ngày."}, "9": {"g": [["Copyright protects the work of the author.", "Bản quyền bảo vệ tác phẩm của tác giả."], ["The GPL lets you use, change and share the software, but you must share your changes too.", "GPL cho phép dùng, sửa, chia sẻ phần mềm, nhưng phải chia sẻ cả phần đã sửa."]], "t": [["copyright", "/ˈkɒpiraɪt/", "bản quyền"], ["distribute", "/dɪˈstrɪbjuːt/", "phân phối"]], "m": "Nhắc HS: dùng phần mềm bẻ khoá là vi phạm bản quyền và dễ nhiễm mã độc."}, "10": {"q": [["Which licence lets you sell a changed program without sharing its code?", "Giấy phép nào cho bán chương trình đã sửa mà không công bố mã?", "A permissive one like MIT, not GPL (MIT; GPL thì không)."]], "m": "Cho HS chạy lần lượt các giấy phép và đọc to kết quả bằng tiếng Anh."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]]}, "12": {"l": [["Find an open-source program that can replace Microsoft Word.", "Tìm phần mềm mã nguồn mở có thể thay Microsoft Word."]], "t": [["alternative", "/ɔːlˈtɜːnətɪv/", "lựa chọn thay thế"]], "m": "Nếu phòng máy có LibreOffice hoặc GIMP, mở cho HS xem giao diện."}, "13": {"g": [["Custom software is made for one customer, like a school's grade system.", "Phần mềm đặt hàng làm cho một khách hàng, như hệ thống điểm của trường."]], "t": [["custom", "/ˈkʌstəm/", "đặt hàng riêng"], ["packaged", "/ˈpækɪdʒd/", "đóng gói sẵn"]], "m": "Ví dụ gần gũi: phần mềm quản lí điểm của Sở là phần mềm đặt hàng; Word là phần mềm đóng gói."}, "14": {"q": [["Which kind is easier to get help for when something goes wrong?", "Loại nào dễ được hỗ trợ khi gặp lỗi?", "Commercial software usually has official support; open source relies on the community."]], "m": "Để HS tự chọn phần mềm cho tình huống: trường ít kinh phí, công ty lớn."}, "15": {"g": [["Online software runs in the web browser; you don't need to install it.", "Phần mềm trực tuyến chạy trên trình duyệt, không cần cài đặt."]], "t": [["online", "/ˌɒnˈlaɪn/", "trực tuyến"], ["cloud", "/klaʊd/", "đám mây"]], "m": "Hỏi HS phần mềm trực tuyến nào em dùng hằng ngày (Gmail, Google Docs, Canva)."}, "16": {"l": [["Share the file with your group and write one paragraph each.", "Chia sẻ tệp với nhóm và mỗi bạn viết một đoạn."]], "m": "Cần mạng và tài khoản Google; nếu không có, cho nhóm viết trên giấy rồi trình bày."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the main difference between open-source and commercial software?", "Khác biệt chính giữa phần mềm nguồn mở và thương mại là gì?", "Open source shares its source code; commercial software is sold and usually closed."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]]}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
