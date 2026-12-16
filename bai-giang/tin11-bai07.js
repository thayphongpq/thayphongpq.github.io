/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 7. Thực hành tìm kiếm thông tin trên Internet · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT tr.36–38 (qua trang tóm tắt tin-hoc/tin11-bai07.html; toán tử tìm kiếm theo trang trợ giúp
   Google, trang tóm tắt kiểm 08/12/2026: không dùng dấu “+” trước filetype như SGK). Chưa đối chiếu với tệp PowerPoint Bài 7
   (không tìm thấy trên Drive). Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết; PPCT có thể chỉ 1 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT, chỉ mô tả
   việc làm; slide 16 (phần tóm tắt bằng AI của máy tìm kiếm, kiểm tra nguồn) và toán tử site:, dấu trừ là mở rộng ngoài SGK.
   Từ khoá ví dụ của SGK có năm 2022; bài giảng dùng 2027 (năm tuyển sinh sắp tới) – thầy đổi nếu cần.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai07/. */
window.BAI_GIANG = {
  ma: "tin11-bai07",
  tieuDe: { vi: "Bài 7. Thực hành tìm kiếm thông tin trên Internet", en: "Lesson 7. Practice: searching for information on the Internet" },
  tomTat: "../tin-hoc/tin11-bai07.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Internet, trình duyệt, micro (hoặc tai nghe có micro); ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with Internet, a browser and microphones (or headsets); TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu so sánh máy tìm kiếm (Nhiệm vụ 4).", en: "The search engine comparison sheet (Task 4)." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 7 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 7 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Điện thoại hoặc máy tính bảng (nếu nhà trường cho phép) cho phần luyện tập.", en: "A phone or tablet (if the school allows) for the practice part." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 7 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và các nhãn tiếng Anh của máy tìm kiếm (All, News, Images, Videos). Lớp khá: Mức 3 – học sinh tìm kiếm bằng tiếng nói với từ khoá tiếng Anh và báo cáo bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 7 in English. New classes: Level 1 – only the word list and the search engine's English labels (All, News, Images, Videos). Stronger classes: Level 3 – Ss do voice searches with English keywords and report in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 7 và trang trợ giúp tìm kiếm của Google; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "search engine", am: "/ˈsɜːtʃ endʒɪn/", nghia: "máy tìm kiếm", cau: "Google and Bing are popular search engines." },
        { tu: "keyword", am: "/ˈkiːwɜːd/", nghia: "từ khoá", cau: "Choose short keywords that match what you need." },
        { tu: "voice search", am: "/ˈvɔɪs sɜːtʃ/", nghia: "tìm kiếm bằng tiếng nói", cau: "Click the microphone icon to start a voice search." },
        { tu: "search result", am: "/ˈsɜːtʃ rɪˌzʌlt/", nghia: "kết quả tìm kiếm", cau: "Click Images to see only picture results." },
        { tu: "file type", am: "/ˈfaɪl taɪp/", nghia: "dạng tệp", cau: "Add filetype:pdf to find PDF documents." },
        { tu: "quotation marks", am: "/kwəʊˈteɪʃn mɑːks/", nghia: "dấu nháy kép", cau: "Put the school's name in quotation marks." },
        { tu: "narrow down", am: "/ˈnærəʊ daʊn/", nghia: "thu hẹp", cau: "Quotation marks narrow down the search." },
        { tu: "reliable", am: "/rɪˈlaɪəbl/", nghia: "đáng tin cậy", cau: "Check whether the website is reliable." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả cách tìm", en: "Describing how to search" }, mau: ["I typed the keywords and pressed Enter.", "I added filetype:pdf to get only PDF files."] },
          { chucNang: { vi: "So sánh máy tìm kiếm", en: "Comparing search engines" }, mau: ["Both Google and Bing support voice search.", "Engine A gives more news results than engine B."] },
          { chucNang: { vi: "Đánh giá nguồn tin", en: "Evaluating sources" }, mau: ["This information comes from an official website, so it is reliable.", "I am not sure this is true, so I will check another source."] }
        ],
        through: { vi: "Học sinh nói và viết tiếng Anh khi tìm bằng tiếng nói với từ khoá tiếng Anh, khi điền bảng so sánh máy tìm kiếm, khi đọc câu truy vấn do chương trình tạo và khi đánh giá nguồn.", en: "Ss speak and write English when they do voice searches with English keywords, fill in the comparison table, read the query built by the program and evaluate sources." }
      },
      c4: {
        content: { vi: "Tìm kiếm bằng từ khoá và tiếng nói; chọn dạng kết quả; filetype:pdf; dấu nháy kép; xây dựng từ khoá; so sánh máy tìm kiếm.", en: "Searching with keywords and voice; choosing result types; filetype:pdf; quotation marks; building keywords; comparing search engines." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả cách tìm, so sánh và đánh giá nguồn.", en: "Use the frames in b) to describe searches, compare engines and evaluate sources." },
        cognition: { vi: "Chọn tiêu chí phù hợp với mục đích tìm; so sánh và rút ra kết luận về các máy tìm kiếm; đánh giá độ tin cậy.", en: "Choose criteria that suit the purpose; compare and draw conclusions about search engines; judge reliability." },
        culture: { vi: "Ghi nguồn khi dùng thông tin; kiểm tra chéo trước khi tin và chia sẻ; dùng tìm kiếm để định hướng nghề nghiệp.", en: "Cite sources; cross-check before believing and sharing; use search to explore future careers." }
      },
      phieu: {
        tomTat: [
          "Open a browser, go to a search engine, type the keywords and press Enter; if the results are not good, try other keywords.",
          "For a voice search, click the microphone icon, say the keywords and check the words that appear in the search box.",
          "Choose a result type (News, Images, Videos), add filetype:pdf to find PDF files, and put a phrase in quotation marks to narrow down the search.",
          "Different search engines have different features; always check that information comes from a reliable source."
        ],
        viDu: {
          de: "Find the official 2027 admission notice of Hanoi University of Pharmacy as a PDF file.",
          buoc: [
            "Step 1 – Put the school's name in quotation marks: \"đại học Dược Hà Nội\".",
            "Step 2 – Add the other keywords and the file type: tuyển sinh 2027 \"đại học Dược Hà Nội\" filetype:pdf.",
            "Step 3 – Press Enter and open a result from the school's official website."
          ]
        },
        cau: [
          { loai: "chon", de: "Which operator finds only PDF files?", chon: ["site:pdf", "filetype:pdf", "+pdf", "\"pdf\""], dung: 1, dap: "B. filetype:pdf." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["keyword", "từ khoá"], ["search engine", "máy tìm kiếm"], ["quotation marks", "dấu nháy kép"], ["reliable", "đáng tin cậy"]], dap: "1 – từ khoá; 2 – máy tìm kiếm; 3 – dấu nháy kép; 4 – đáng tin cậy." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "All information in the world can be found on the Internet.", dung: false }, { en: "A voice search needs a microphone.", dung: true }, { en: "You should write filetype: pdf with a space after the colon.", dung: false }, { en: "Quotation marks make the results more accurate.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "Write a search query to find PowerPoint files about the solar system.", dap: "solar system filetype:pptx (or hệ Mặt Trời filetype:pptx)." },
          { loai: "giaiThich", de: "Explain in English why two people searching for the same thing can get different quality results.", dap: "One person may choose better keywords and use criteria such as result types, filetype and quotation marks." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 7, tr.36–38."
      },
      danhGia: {
        vatLi: [
          { vi: "Tìm kiếm được bằng từ khoá gõ từ bàn phím và bằng tiếng nói trên PC và thiết bị thông minh.", en: "Searches with typed keywords and with voice on a PC and a smart device." },
          { vi: "Xác lập được tiêu chí: dạng kết quả, filetype:pdf, dấu nháy kép.", en: "Sets criteria: result type, filetype:pdf, quotation marks." },
          { vi: "So sánh được ít nhất hai máy tìm kiếm theo bảng.", en: "Compares at least two search engines using the table." }
        ],
        ngonNgu: [
          { vi: "Mô tả được thao tác tìm kiếm ở thì quá khứ.", en: "Describes searches in the past tense." },
          { vi: "So sánh được bằng “Both … and …”, “more … than …”.", en: "Compares with “Both … and …” and “more … than …”." }
        ],
        exit: [
          { vi: "Viết một câu truy vấn tìm tệp PDF về một chủ đề em chọn.", en: "Write a query to find a PDF file on a topic of your choice." },
          { vi: "Viết một câu tiếng Anh nêu cách kiểm tra thông tin tìm được.", en: "Write one English sentence about how to check information you found." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: mọi thông tin đều có trên Internet?", en: "Warm-up: is all information on the Internet?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra vai trò của kĩ năng tìm kiếm.", en: "Know the objectives; meet the key words; see why search skills matter." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến đồng ý/không đồng ý có lí do; kết quả ghép thẻ.", en: "Agree/disagree opinions with reasons; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu ý kiến tranh luận (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), presents the statement to debate (slide 5) and explains the matching game (slide 6).", noi: [["Do you agree that everything can be found on the Internet?", "Em có đồng ý mọi thông tin đều tìm được trên Internet không?"]] },
          thucHien: { vi: "HS chọn phe đồng ý/không đồng ý, thảo luận; chơi ghép thẻ.", en: "Ss choose agree or disagree and discuss; they play the matching game.", noi: [["Give one reason for your opinion.", "Nêu một lí do cho ý kiến của em."]] },
          baoCao: { vi: "Đại diện hai phe trình bày.", en: "One student from each side speaks.", noi: [["I disagree because…", "Em không đồng ý vì…"]] },
          ketLuan: { vi: "GV chốt: không phải mọi thông tin đều có trên mạng; người tìm giỏi là người biết dùng máy tìm kiếm.", en: "T concludes: not all information is online; good searchers know how to use search engines.", noi: [["Today we practise four search tasks.", "Hôm nay thực hành bốn nhiệm vụ tìm kiếm."]] }
        } },
      { ten: { vi: "Thực hành 1: tìm bằng từ khoá và tiếng nói", en: "Practice 1: searching with keywords and voice" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Tìm kiếm được bằng từ khoá gõ từ bàn phím và bằng tiếng nói; xây dựng từ khoá tốt.", en: "Search with typed keywords and with voice; build good keywords." },
        noiDung: { vi: "Nhiệm vụ 1; cách xây dựng từ khoá; Nhiệm vụ 2, Hình 7.1; chương trình Python tạo câu truy vấn; Đúng/Sai.", en: "Task 1; building keywords; Task 2 and Figure 7.1; a Python program that builds a query; true/false." },
        sanPham: { vi: "Kết quả tìm kiếm của nhóm; câu truy vấn do chương trình tạo.", en: "Group search results; the query built by the program." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu Nhiệm vụ 1 (slide 7), giảng cách chọn từ khoá (slide 8), làm mẫu Nhiệm vụ 2 (slide 9), giao chạy chương trình (slide 10).", en: "T demonstrates Task 1 (slide 7), explains choosing keywords (slide 8), demonstrates Task 2 (slide 9) and sets the program task (slide 10).", noi: [["Click the microphone and say your keywords clearly.", "Bấm biểu tượng micro và đọc rõ từ khoá."]] },
          thucHien: { vi: "Cặp đôi tìm cùng một thông tin bằng hai cách, so sánh từ khoá được điền tự động; chạy chương trình.", en: "Pairs search for the same information in both ways and compare the keywords filled in automatically; they run the program.", noi: [["Did the search box show the right words?", "Ô tìm kiếm có hiện đúng từ không?"]] },
          baoCao: { vi: "Một số cặp báo cáo; cả lớp chơi Đúng/Sai (slide 11).", en: "Some pairs report; the class plays true/false (slide 11).", noi: [["What keywords did you use?", "Em đã dùng từ khoá gì?"]] },
          ketLuan: { vi: "GV chốt các bước; từ khoá ngắn gọn, đúng trọng tâm; chưa ưng thì đổi từ khoá.", en: "T sums up the steps; keywords should be short and focused; change them if the results are poor.", noi: [["Short, focused keywords work best.", "Từ khoá ngắn gọn, đúng trọng tâm là tốt nhất."]] }
        } },
      { ten: { vi: "Thực hành 2: tiêu chí tìm kiếm và so sánh máy tìm kiếm", en: "Practice 2: search criteria and comparing search engines" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Xác lập tiêu chí tìm kiếm; so sánh các máy tìm kiếm; luyện tập trên thiết bị thông minh; kiểm tra nguồn khi dùng AI.", en: "Set search criteria; compare search engines; practise on smart devices; check sources when using AI." },
        noiDung: { vi: "Nhiệm vụ 3, Hình 7.2; dấu nháy kép và lỗi thường gặp; Nhiệm vụ 4; luyện tập và vận dụng (nghề mơ ước); phần tóm tắt AI.", en: "Task 3 and Figure 7.2; quotation marks and common mistakes; Task 4; practice and application (dream job); AI overviews." },
        sanPham: { vi: "Kết quả tìm tệp PDF; bảng so sánh ba máy tìm kiếm; thông tin về nghề mơ ước kèm nguồn.", en: "PDF search results; a table comparing three search engines; information about a dream job with sources." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Nhiệm vụ 3 (slide 12–13), Nhiệm vụ 4 (slide 14), luyện tập và vận dụng (slide 15), bàn về AI (slide 16).", en: "T sets Task 3 (slides 12–13), Task 4 (slide 14), practice and application (slide 15), and discusses AI (slide 16).", noi: [["Add filetype:pdf with no space after the colon.", "Thêm filetype:pdf, không có dấu cách sau dấu hai chấm."]] },
          thucHien: { vi: "Nhóm tìm thông báo tuyển sinh dạng PDF; điền bảng so sánh ba máy tìm kiếm; tìm thông tin nghề mơ ước dạng văn bản, hình ảnh, video.", en: "Groups find an admission notice as a PDF, fill in the table for three search engines and find information about a dream job as text, images and videos.", noi: [["Both engines support voice search.", "Cả hai máy đều hỗ trợ tìm bằng tiếng nói."]] },
          baoCao: { vi: "Nhóm trình bày bảng so sánh và kết luận.", en: "Groups present their comparison table and conclusion.", noi: [["Which engine did you like best? Why?", "Nhóm thích máy nào nhất, vì sao?"]] },
          ketLuan: { vi: "GV chốt các tiêu chí; nhắc ghi nguồn, kiểm tra chéo, không tin hoàn toàn vào phần tóm tắt AI.", en: "T sums up the criteria; reminds Ss to cite sources, cross-check and not fully trust AI overviews.", noi: [["Always check the original source.", "Luôn kiểm tra nguồn gốc."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SEARCH.", en: "A 6-box game; the SEARCH crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SEARCH.", en: "Mystery box answers; the keyword SEARCH." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; hoàn thành vận dụng; chuẩn bị Bài 8.", en: "Key points; finish the application task; preparing for Lesson 8." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 8 (slide 20).", en: "T comments and asks Ss to prepare Lesson 8 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", en: "Topic 2. Storing, searching and exchanging information" },
      tieu: { vi: "Bài 7. Thực hành tìm kiếm thông tin trên Internet", en: "Lesson 7. Practice: searching for information on the Internet" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today you become smart searchers.", "Chào cả lớp. Hôm nay các em trở thành người tìm kiếm thông minh."],
        ["Lesson 7: Practice searching for information on the Internet.", "Bài 7: Thực hành tìm kiếm thông tin trên Internet."]
      ],
      lenh: [["Open your textbooks to page 36, please.", "Các em mở sách trang 36."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Sử dụng được máy tìm kiếm trên PC và thiết bị số thông minh bằng cách gõ từ khoá hoặc bằng tiếng nói.", en: "Use search engines on a PC and smart devices by typing keywords or by voice." },
          { vi: "Xác lập được các lựa chọn theo tiêu chí tìm kiếm để nâng cao hiệu quả tìm kiếm thông tin.", en: "Set search criteria to search more effectively." },
          { vi: "Mô tả cách tìm và so sánh máy tìm kiếm bằng tiếng Anh.", en: "Describe searches and compare search engines in English." }
        ] }
      ],
      giang: [["By the end of the lesson, you will find exactly the document you need.", "Cuối bài, các em sẽ tìm đúng tài liệu mình cần."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Tìm kiếm hiệu quả bằng từ khoá, tiếng nói, tiêu chí; đánh giá độ tin cậy và ghi nguồn.", en: "Search effectively with keywords, voice and criteria; judge reliability and cite sources." }],
            [{ vi: "AI", en: "AI" }, { vi: "Nhận biết phần tóm tắt do AI tạo trên trang kết quả và kiểm tra lại bằng nguồn gốc.", en: "Recognise AI-generated overviews on result pages and check them against original sources." }]
          ] } }
      ],
      giang: [["Finding information is easy. Finding reliable information is a skill.", "Tìm thông tin thì dễ; tìm thông tin đáng tin cậy là một kĩ năng."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["search engine", "/ˈsɜːtʃ endʒɪn/", "máy tìm kiếm"],
            ["keyword", "/ˈkiːwɜːd/", "từ khoá"],
            ["voice search", "/ˈvɔɪs sɜːtʃ/", "tìm kiếm bằng tiếng nói"],
            ["search result", "/ˈsɜːtʃ rɪˌzʌlt/", "kết quả tìm kiếm"],
            ["file type", "/ˈfaɪl taɪp/", "dạng tệp"],
            ["quotation marks", "/kwəʊˈteɪʃn mɑːks/", "dấu nháy kép"],
            ["narrow down", "/ˈnærəʊ daʊn/", "thu hẹp"],
            ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"]
          ] } }
      ],
      tu: [["engine", "/ˈendʒɪn/", "động cơ, máy"], ["microphone", "/ˈmaɪkrəfəʊn/", "micro"]],
      giang: [["Engine sounds like EN-jin, not en-GINE.", "Engine đọc là EN-jin."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Mọi thông tin đều tìm được trên Internet?", en: "Can everything be found on the Internet?" },
      khoi: [
        { p: { vi: "“Ngày nay, tất cả mọi thông tin đều có thể tìm thấy trên Internet.” Em có đồng ý không? Vì sao cùng tìm một vấn đề, có người tìm nhanh và chính xác, có người thì không?", en: "“Today, all information can be found on the Internet.” Do you agree? Why do some people find the same thing quickly and accurately while others do not?" } },
        { ds: [
          { vi: "Không phải mọi thông tin đều có trên mạng: thông tin cá nhân, bí mật, tài liệu chưa số hoá, tài liệu thu phí…", en: "Not everything is online: personal or secret information, undigitised or paid documents…" },
          { vi: "Người tìm giỏi biết **chọn từ khoá** và dùng **tiêu chí tìm kiếm**.", en: "Good searchers know how to **choose keywords** and use **search criteria**." }
        ] }
      ],
      giang: [["Stand on the left if you agree, on the right if you disagree.", "Đồng ý thì đứng bên trái, không đồng ý thì đứng bên phải."]],
      hoiGV: [["Is everything you find on the Internet true?", "Mọi thứ tìm thấy trên Internet đều đúng sao?", "Không; cần kiểm tra nguồn."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["search engine", "máy tìm kiếm"],
          ["keyword", "từ khoá"],
          ["voice search", "tìm kiếm bằng tiếng nói"],
          ["file type", "dạng tệp"],
          ["quotation marks", "dấu nháy kép"],
          ["reliable", "đáng tin cậy"]
        ] } }
      ],
      giang: [["Match each English term with its Vietnamese meaning.", "Ghép mỗi thuật ngữ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { them: true, phut: 6,
      hd: { vi: "Tiết 1 · Nhiệm vụ 1", en: "Period 1 · Task 1" },
      tieu: { vi: "Nhiệm vụ 1: tìm kiếm bằng từ khoá gõ từ bàn phím", en: "Task 1: searching with typed keywords" },
      khoi: [
        { so: [
          { vi: "**Khởi động công cụ tìm kiếm**: mở trình duyệt, gõ địa chỉ máy tìm kiếm (ví dụ google.com).", en: "**Start the search tool**: open a browser and type a search engine's address (for example google.com)." },
          { vi: "**Nhập từ khoá** rồi nhấn **Enter**, ví dụ: tuyển sinh Đại học Dược Hà Nội 2027.", en: "**Type the keywords** and press **Enter**, for example: Hanoi University of Pharmacy admission 2027." },
          { vi: "**Đọc kết quả**. Chưa như ý thì quay lại bước 2 với từ khoá khác.", en: "**Read the results**. If they are not good, go back to step 2 with other keywords." }
        ] },
        { ghiNho: [{ vi: "SGK dùng năm 2022; khi thực hành hãy thay bằng năm hiện tại hoặc năm em sẽ thi.", en: "The textbook uses 2022; when you practise, use the current year or your exam year." }] }
      ],
      giang: [["Search for something you really need this week.", "Hãy tìm một thông tin em thật sự cần trong tuần này."]],
      lenh: [["Type the keywords and press Enter.", "Gõ từ khoá rồi nhấn Enter."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Xây dựng từ khoá", en: "Period 1 · Building keywords" },
      tieu: { vi: "Chọn từ khoá tốt", en: "Choosing good keywords" },
      khoi: [
        { bang: {
          dau: [{ vi: "Chưa tốt", en: "Not so good" }, { vi: "Tốt hơn", en: "Better" }, { vi: "Vì sao", en: "Why" }],
          hang: [
            [{ vi: "cho em hỏi trường nào dạy dược ở Hà Nội tốt", en: "please tell me which school teaches pharmacy in Hanoi well" }, { vi: "trường đại học dược Hà Nội", en: "pharmacy university Hanoi" }, { vi: "Ngắn gọn, bỏ từ thừa", en: "Short, no extra words" }],
            [{ vi: "thời tiết", en: "weather" }, { vi: "thời tiết Phú Quốc ngày mai", en: "Phu Quoc weather tomorrow" }, { vi: "Thêm nơi, thời gian", en: "Adds place and time" }],
            [{ vi: "bài tập", en: "exercises" }, { vi: "bài tập Python vòng lặp for lớp 10", en: "Python for loop exercises grade 10" }, { vi: "Đúng trọng tâm", en: "Focused" }]
          ] } },
        { ds: [
          { vi: "Dùng từ quan trọng nhất; thêm nơi chốn, thời gian, lớp, môn khi cần.", en: "Use the most important words; add place, time, grade or subject when needed." },
          { vi: "Thử tìm bằng **tiếng Anh** để có thêm nguồn tài liệu.", en: "Try searching in **English** to get more sources." }
        ] }
      ],
      giang: [
        ["Search engines do not need full sentences. They need the key words.", "Máy tìm kiếm không cần câu đầy đủ, chỉ cần các từ quan trọng."],
        ["Searching in English often gives you more results.", "Tìm bằng tiếng Anh thường cho nhiều kết quả hơn."]
      ],
      hoiGV: [["Make these keywords better: ‘cách học’.", "Làm từ khoá “cách học” tốt hơn.", "Ví dụ: cách học từ vựng tiếng Anh hiệu quả lớp 11."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Nhiệm vụ 2", en: "Period 1 · Task 2" },
      tieu: { vi: "Nhiệm vụ 2: tìm kiếm bằng tiếng nói", en: "Task 2: voice search" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai07/tin11-h07-1.svg", alt: "Ô tìm kiếm, biểu tượng micro, các dạng kết quả", chu: { vi: "Hình 7.1. Giao diện và kết quả tìm kiếm", en: "Figure 7.1. The search screen and results" } }],
          [{ so: [
            { vi: "Khởi động công cụ tìm kiếm.", en: "Start the search tool." },
            { vi: "Nháy **biểu tượng micro** cạnh ô tìm kiếm, đọc rõ từ khoá.", en: "Click the **microphone icon** next to the search box and say the keywords clearly." },
            { vi: "**Kiểm tra** từ khoá được tự động điền; sai thì đọc lại.", en: "**Check** the words filled in automatically; if they are wrong, say them again." },
            { vi: "Đọc kết quả; chưa như ý thì đổi từ khoá.", en: "Read the results; change the keywords if needed." }
          ] },
           { p: { vi: "Cần **micro**. Lần đầu trình duyệt hỏi quyền dùng micro: chọn **Cho phép** (Allow).", en: "You need a **microphone**. The first time, the browser asks to use it: choose **Allow**." } }]
        ] }
      ],
      giang: [["Try a voice search in English: say ‘weather in Hanoi tomorrow’.", "Thử tìm bằng tiếng nói tiếng Anh: đọc “weather in Hanoi tomorrow”."]],
      lenh: [["Click the microphone and speak clearly.", "Bấm micro và nói rõ ràng."]],
      hoiGV: [["When is voice search more useful than typing?", "Khi nào tìm bằng tiếng nói tiện hơn gõ phím?", "Khi đang bận tay, khi gõ tiếng Việt chậm, trên điện thoại."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: chương trình tạo câu truy vấn", en: "Hands-on: a program that builds a search query" },
      khoi: [
        { so: [
          { vi: "Nhập các từ khoá chính.", en: "Type the main keywords." },
          { vi: "Nhập cụm từ bắt buộc (sẽ đặt trong nháy kép), bỏ trống nếu không cần.", en: "Type a required phrase (it goes in quotation marks); leave it empty if not needed." },
          { vi: "Nhập dạng tệp (pdf, docx, pptx…), bỏ trống nếu không cần. Sao chép câu truy vấn vào máy tìm kiếm.", en: "Type a file type (pdf, docx, pptx…); leave it empty if not needed. Copy the query into a search engine." }
        ] },
        { py: "from urllib.parse import quote_plus\n\ntu_khoa = input(\"Keywords: \").strip()\ncum_tu = input(\"Exact phrase: \").strip()\ndang_tep = input(\"File type: \").strip()\n\ntruy_van = tu_khoa\nif cum_tu:\n    truy_van += ' \"' + cum_tu + '\"'\nif dang_tep:\n    truy_van += \" filetype:\" + dang_tep\nprint(\"Query:\", truy_van)\nprint(\"Link: https://www.google.com/search?q=\" + quote_plus(truy_van))", vao: "tuyển sinh 2027\nđại học Dược Hà Nội\npdf" }
      ],
      giang: [
        ["The program adds quotation marks and filetype for you, with no space after the colon.", "Chương trình tự thêm nháy kép và filetype, không có dấu cách sau dấu hai chấm."],
        ["Read the query aloud, then try it in the search engine.", "Đọc to câu truy vấn rồi thử trên máy tìm kiếm."]
      ],
      lenh: [["Click Run.", "Bấm Chạy."], ["Copy the query.", "Sao chép câu truy vấn."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Tìm kiếm bằng tiếng nói cần có micro.", en: "Voice search needs a microphone.", dung: true },
          { vi: "Từ khoá càng dài, như một câu hỏi đầy đủ, thì càng tốt.", en: "The longer the keywords, like a full question, the better.", dung: false, giai: { vi: "Từ khoá nên ngắn gọn, đúng trọng tâm.", en: "Keywords should be short and focused." } },
          { vi: "Sau khi đọc từ khoá cần kiểm tra chữ được điền vào ô tìm kiếm.", en: "After speaking, you should check the words in the search box.", dung: true },
          { vi: "Mọi thông tin đều có trên Internet.", en: "All information is on the Internet.", dung: false, giai: { vi: "Nhiều thông tin không được đưa lên mạng hoặc phải trả phí.", en: "Much information is not online or is behind a paywall." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 3", en: "Period 2 · Task 3" },
      tieu: { vi: "Nhiệm vụ 3: tiêu chí tìm kiếm – dạng kết quả và dạng tệp", en: "Task 3: search criteria – result types and file types" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Dạng kết quả**: chọn **Tin tức, Hình ảnh, Video**… dưới ô tìm kiếm.", en: "**Result type**: choose **News, Images, Videos**… under the search box." },
            { vi: "**Dạng tệp**: gõ từ khoá, một dấu cách, rồi **filetype:pdf** (viết liền, không cần dấu “+”).", en: "**File type**: type the keywords, a space, then **filetype:pdf** (no spaces, no “+” needed)." },
            { vi: "Tìm thông báo, văn bản chính thức → dạng **.pdf** cho nội dung đầy đủ.", en: "For notices and official documents → **.pdf** gives the full text." }
          ] }],
          [{ hinh: "tin11-bai07/tin11-h07-2.svg", alt: "Tìm thông báo tuyển sinh dạng PDF", chu: { vi: "Hình 7.2. Tìm kiếm thông tin dưới dạng tệp .pdf", en: "Figure 7.2. Searching for .pdf files" } }]
        ] },
        { ma: "tuyển sinh 2027 Đại học Dược Hà Nội filetype:pdf" }
      ],
      giang: [
        ["Google's help page lists filetype without a plus sign, so we do not need the plus.", "Trang trợ giúp của Google ghi filetype không có dấu cộng, nên không cần dấu cộng."],
        ["Try pptx or docx instead of pdf to find slides or Word files.", "Thử pptx hoặc docx thay pdf để tìm bài trình chiếu, tệp Word."]
      ],
      lenh: [["Click Images, then Videos.", "Bấm Images, rồi Videos."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · Dấu nháy kép và lỗi thường gặp", en: "Period 2 · Quotation marks and common mistakes" },
      tieu: { vi: "Thu hẹp phạm vi tìm kiếm", en: "Narrowing down the search" },
      khoi: [
        { p: { vi: "Kết quả ở Hình 7.2 có thể lẫn thông báo của trường khác. Đặt tên trường trong **dấu nháy kép**:", en: "The results in Figure 7.2 may include other schools. Put the school's name in **quotation marks**:" } },
        { ma: "tuyển sinh 2027 \"đại học Dược Hà Nội\" filetype:pdf" },
        { bang: {
          dau: [{ vi: "Lỗi thường gặp", en: "Common mistake" }, { vi: "Cách đúng", en: "Correct way" }],
          hang: [
            ["filetype: pdf", "filetype:pdf"],
            [{ vi: "Quên đóng dấu nháy kép", en: "Forgetting to close the quotation marks" }, { vi: "Mở và đóng đủ: \"…\"", en: "Open and close: \"…\"" }],
            [{ vi: "Cho cả câu dài vào nháy kép → không có kết quả", en: "A whole long sentence in quotes → no results" }, { vi: "Chỉ đặt cụm bắt buộc, như tên riêng", en: "Quote only the required phrase, such as a name" }]
          ] } },
        { p: { vi: "Mở rộng: **site:moet.gov.vn** chỉ tìm trong một trang web; dấu **-** trước một từ để loại từ đó.", en: "Extension: **site:moet.gov.vn** searches one website only; a **-** before a word removes results with that word." } }
      ],
      giang: [["Quotation marks tell the engine: this exact phrase must be there.", "Dấu nháy kép báo cho máy: cụm này phải có đúng nguyên văn."]],
      hoiGV: [["Write a query to find PDF files from the Ministry of Education website only.", "Viết truy vấn chỉ tìm tệp PDF trên trang của Bộ GD&ĐT.", "Ví dụ: quy chế thi site:moet.gov.vn filetype:pdf"]]
    },
    /* 14 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Nhiệm vụ 4", en: "Period 2 · Task 4" },
      tieu: { vi: "Nhiệm vụ 4: trải nghiệm và so sánh các máy tìm kiếm", en: "Task 4: trying and comparing search engines" },
      khoi: [
        { so: [
          { vi: "Tìm “máy tìm kiếm phổ biến nhất”, ghi lại địa chỉ ba máy tìm kiếm.", en: "Search for “most popular search engines” and note three addresses." },
          { vi: "Dùng cùng một từ khoá (đội bóng, ban nhạc, thời tiết…) trên cả ba máy.", en: "Use the same keywords (a team, a band, the weather…) on all three." },
          { vi: "Điền bảng so sánh, rút ra kết luận, chia sẻ với lớp.", en: "Fill in the table, draw a conclusion and share it with the class." }
        ] },
        { bang: {
          dau: [{ vi: "Tính năng", en: "Feature" }, { vi: "Máy 1", en: "Engine 1" }, { vi: "Máy 2", en: "Engine 2" }, { vi: "Máy 3", en: "Engine 3" }],
          hang: [
            [{ vi: "Địa chỉ URL", en: "URL" }, "…", "…", "…"],
            [{ vi: "Tìm bằng giọng nói?", en: "Voice search?" }, "…", "…", "…"],
            [{ vi: "Phân loại kết quả?", en: "Result types?" }, "…", "…", "…"],
            [{ vi: "Tìm tệp .pdf?", en: "PDF files?" }, "…", "…", "…"],
            [{ vi: "Ghi chú: đúng, đủ, nhanh?", en: "Notes: accurate, complete, fast?" }, "…", "…", "…"]
          ] } },
        { p: { vi: "Gợi ý: Google, Bing, Cốc Cốc (máy tìm kiếm của Việt Nam), DuckDuckGo. Điền theo đúng những gì em quan sát được.", en: "Ideas: Google, Bing, Coc Coc (a Vietnamese search engine), DuckDuckGo. Fill in only what you observe." } }
      ],
      giang: [["Report in English: both engines support voice search, but engine A gives more news.", "Báo cáo bằng tiếng Anh: cả hai máy đều tìm bằng giọng nói được, nhưng máy A cho nhiều tin tức hơn."]],
      lenh: [["Use the same keywords on every engine.", "Dùng cùng từ khoá trên mọi máy."]]
    },
    /* 15 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Luyện tập và vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Trên điện thoại và cho nghề mơ ước", en: "On a phone and for your dream job" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập** – làm lại bốn nhiệm vụ trên điện thoại hoặc máy tính bảng:", en: "**Practice** – repeat the four tasks on a phone or tablet:" } },
           { ds: [
             { vi: "Gõ từ khoá, chạm nút tìm.", en: "Type keywords and tap search." },
             { vi: "Chạm micro, đọc từ khoá, kiểm tra chữ được điền.", en: "Tap the microphone, say the keywords, check the words." },
             { vi: "Chọn Hình ảnh, Tin tức, Video; thêm filetype:pdf, dấu nháy kép.", en: "Choose Images, News, Videos; add filetype:pdf and quotation marks." }
           ] }],
          [{ p: { vi: "**Vận dụng** – tìm hiểu nghề em mơ ước dưới dạng **văn bản, hình ảnh, video**:", en: "**Application** – find out about your dream job as **text, images and videos**:" } },
           { ma: "nghề kĩ sư phần mềm cần học gì\n\"kĩ thuật phần mềm\" tuyển sinh filetype:pdf" },
           { ghiNho: [{ vi: "Ghi lại nguồn (địa chỉ trang) và kiểm tra độ tin cậy.", en: "Note the source (web address) and check its reliability." }] }]
        ] }
      ],
      giang: [["Choose a job you dream of and find one text, one image and one video about it.", "Chọn nghề em mơ ước, tìm một văn bản, một hình ảnh và một video về nghề đó."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Phần tóm tắt do AI tạo trên trang kết quả", en: "AI overviews on result pages" },
      khoi: [
        { ds: [
          { vi: "Nhiều máy tìm kiếm hiện **phần tóm tắt do AI tạo** ở đầu trang kết quả, trả lời ngay câu hỏi.", en: "Many search engines show an **AI-generated overview** at the top of the results that answers the question at once." },
          { vi: "Tóm tắt AI tiện nhưng có thể **sai, thiếu hoặc cũ**.", en: "AI overviews are handy but can be **wrong, incomplete or out of date**." },
          { vi: "Mở các **liên kết nguồn** được trích dẫn, ưu tiên trang chính thức (.gov.vn, .edu.vn, trang của trường, tổ chức).", en: "Open the **cited source links** and prefer official sites (.gov.vn, .edu.vn, school or organisation websites)." }
        ] },
        { hoi: { cau: { vi: "Phần tóm tắt AI ghi điểm chuẩn năm ngoái của một trường. Em nên làm gì trước khi tin?", en: "An AI overview gives a school's cut-off score from last year. What should you do before believing it?" }, chon: [{ vi: "Tin ngay vì AI đã tìm giúp", en: "Believe it because AI found it" }, { vi: "Mở trang chính thức của trường để kiểm tra", en: "Open the school's official website to check" }, { vi: "Chia sẻ lên mạng xã hội", en: "Share it on social media" }], dung: 1, giai: { vi: "Thông tin tuyển sinh phải lấy từ nguồn chính thức.", en: "Admission information must come from the official source." } } }
      ],
      giang: [["Use AI overviews as a starting point, not as the final answer.", "Xem tóm tắt AI là điểm bắt đầu, không phải câu trả lời cuối cùng."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Cụm nào dùng để chỉ tìm tệp PDF?", en: "Which operator finds only PDF files?" }, chon: ["filetype:pdf", "filetype: pdf", "+pdf"], dung: 0, dap: { vi: "filetype:pdf (viết liền).", en: "filetype:pdf (no space)." } },
          { cau: { vi: "Muốn tìm bằng tiếng nói, em nháy vào đâu?", en: "Where do you click for a voice search?" }, dap: { vi: "Biểu tượng micro cạnh ô tìm kiếm.", en: "The microphone icon next to the search box." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Dấu nháy kép có tác dụng gì?", en: "What do quotation marks do?" }, chon: [{ vi: "Mở rộng tìm kiếm", en: "Widen the search" }, { vi: "Thu hẹp, kết quả chính xác hơn", en: "Narrow it down, more accurate results" }, { vi: "Tìm hình ảnh", en: "Find images" }], dung: 1, dap: { vi: "Thu hẹp phạm vi, kết quả chính xác hơn.", en: "Narrow down the search for more accurate results." } },
          { cau: { vi: "Kể tên hai máy tìm kiếm.", en: "Name two search engines." }, dap: { vi: "Google, Bing, Cốc Cốc, DuckDuckGo, Yahoo…", en: "Google, Bing, Coc Coc, DuckDuckGo, Yahoo…" } },
          { cau: { vi: "Viết truy vấn tìm tệp PowerPoint về “hệ Mặt Trời”.", en: "Write a query to find PowerPoint files about the solar system." }, dap: { vi: "hệ Mặt Trời filetype:pptx", en: "solar system filetype:pptx" } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SEARCH", hang: [
          { dap: "SITE", vt: 0, goiY: { vi: "Toán tử …: chỉ tìm trong một trang web.", en: "The …: operator searches inside one website." } },
          { dap: "ENGINE", vt: 0, goiY: { vi: "Search … – máy tìm kiếm.", en: "Search … – a tool like Google or Bing." } },
          { dap: "ACCURATE", vt: 0, goiY: { vi: "Chính xác (tiếng Anh): dấu nháy kép làm kết quả … hơn.", en: "Quotation marks make results more …" } },
          { dap: "RESULTS", vt: 0, goiY: { vi: "Kết quả (tiếng Anh, số nhiều).", en: "What a search engine shows after you press Enter." } },
          { dap: "CRITERIA", vt: 0, goiY: { vi: "Tiêu chí (tiếng Anh) giúp tìm hiệu quả hơn.", en: "Rules such as file type and result type that improve a search." } },
          { dap: "PHRASE", vt: 1, goiY: { vi: "Cụm từ (tiếng Anh) đặt trong dấu nháy kép.", en: "A group of words put in quotation marks." } }
        ], loiKet: { vi: "SEARCH – tìm kiếm thông minh, kiểm tra nguồn.", en: "SEARCH – search smart, check sources." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Tìm kiếm: mở máy tìm kiếm → nhập từ khoá (gõ hoặc đọc) → đọc kết quả → đổi từ khoá nếu cần.", en: "Searching: open a search engine → enter keywords (typed or spoken) → read the results → change keywords if needed." },
          { vi: "Tiêu chí: dạng kết quả; filetype:pdf; dấu nháy kép; từ khoá ngắn gọn, đúng trọng tâm.", en: "Criteria: result type; filetype:pdf; quotation marks; short, focused keywords." },
          { vi: "Mỗi máy tìm kiếm có tính năng riêng; luôn kiểm tra độ tin cậy và ghi nguồn.", en: "Each search engine has its own features; always check reliability and cite sources." }
        ] },
        { so: [
          { vi: "Hoàn thành Worksheet 7 và bảng so sánh máy tìm kiếm.", en: "Finish Worksheet 7 and the search engine comparison table." },
          { vi: "Vận dụng: tìm hiểu nghề mơ ước (văn bản, hình ảnh, video), ghi nguồn.", en: "Application: research your dream job (text, images, videos) with sources." },
          { vi: "Chuẩn bị Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội.", en: "Prepare for Lesson 8. Advanced practice with email and social networks." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội.", en: "See you in Lesson 8. Advanced practice with email and social networks." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Do you agree that all information can be found on the Internet?", "Em có đồng ý mọi thông tin đều tìm được trên Internet?", "Not all: some is private, wrong or not online (không phải tất cả)."]], "m": "Để HS tranh luận nhanh, rồi nhắc phải kiểm tra độ tin cậy nguồn tin."}, "7": {"g": [["Type a few key words, not a long sentence.", "Gõ vài từ khoá, không gõ cả câu dài."]], "t": [["search engine", "/sɜːtʃ ˈendʒɪn/", "máy tìm kiếm"], ["keyword", "/ˈkiːwɜːd/", "từ khoá"]], "l": [["Search for your school's address.", "Tìm địa chỉ trường mình."]]}, "8": {"q": [["Which is a better keyword: 'please tell me the weather' or 'weather Phu Quoc today'?", "Từ khoá nào tốt hơn?", "weather Phu Quoc today"]], "m": "Cho HS thi tìm cùng một thông tin, ai dùng ít từ khoá mà ra đúng nhất."}, "9": {"l": [["Click the microphone and say your question in English.", "Bấm biểu tượng micro và nói câu hỏi bằng tiếng Anh."]], "t": [["voice search", "/vɔɪs sɜːtʃ/", "tìm kiếm bằng giọng nói"]], "m": "Đây là cơ hội luyện phát âm: nếu máy hiểu sai, HS nói lại rõ hơn."}, "10": {"t": [["quotation marks", "/kwəʊˈteɪʃn mɑːks/", "dấu ngoặc kép"]], "q": [["What do quotation marks do in a search?", "Dấu ngoặc kép có tác dụng gì khi tìm kiếm?", "Find the exact phrase (tìm đúng cụm từ)."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["Add filetype:pdf to find only PDF files.", "Thêm filetype:pdf để chỉ tìm tệp PDF."]], "t": [["file type", "/faɪl taɪp/", "kiểu tệp"], ["criteria", "/kraɪˈtɪəriə/", "tiêu chí"]]}, "13": {"t": [["narrow down", "/ˈnærəʊ daʊn/", "thu hẹp"]], "m": "Làm mẫu: tìm tên trường không có ngoặc kép và có ngoặc kép, so sánh số kết quả."}, "14": {"l": [["Try the same keywords on two search engines and compare.", "Thử cùng từ khoá trên hai máy tìm kiếm và so sánh."]]}, "15": {"q": [["What job do you dream of? What keywords will you use?", "Em mơ làm nghề gì? Em sẽ dùng từ khoá nào?", "Bất kì; ví dụ: software engineer skills Vietnam."]], "m": "Liên hệ hướng nghiệp; mời 2 HS chia sẻ kết quả bằng tiếng Anh."}, "16": {"g": [["An AI overview is quick, but it can be wrong. Open the sources to check.", "Tổng quan AI nhanh nhưng có thể sai. Mở nguồn để kiểm tra."]], "t": [["overview", "/ˈəʊvəvjuː/", "tổng quan"], ["source", "/sɔːs/", "nguồn"]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["How do you find only PDF files?", "Làm sao chỉ tìm tệp PDF?", "Add filetype:pdf to the keywords."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
