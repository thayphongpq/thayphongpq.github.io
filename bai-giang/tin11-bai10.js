/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT (qua trang tóm tắt tin-hoc/tin11-bai10.html). Chưa đối chiếu với tệp PowerPoint Bài 10 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI và dữ liệu lớn) là mở rộng.
   Tên học sinh trong bảng điểm là tên ví dụ của SGK, không phải học sinh thật. Slide 12 dùng công thức điểm trung bình môn học kì
   theo Thông tư 22/2021/TT-BGDĐT: (tổng ĐĐGtx + 2×ĐĐGgk + 3×ĐĐGck) : (số ĐĐGtx + 5) – SGK không nêu công thức này, thầy xem có giữ không.
   Bảng 10.1 trong SGK có 4 ô điểm thường xuyên; mỗi dòng ví dụ có 3 điểm thường xuyên, 1 giữa kì, 1 cuối kì (ô thứ tư để trống).
   Slide 15: số kiểm tra mã vạch EAN-13 và đầu mã 893 (GS1 Việt Nam) là mở rộng ngoài SGK.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai10/. */
window.BAI_GIANG = {
  ma: "tin11-bai10",
  tieuDe: { vi: "Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí", en: "Lesson 10. Storing data and using information for management" },
  tomTat: "../tin-hoc/tin11-bai10.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Một vài gói hàng có mã vạch (bánh kẹo, sữa…) để học sinh quan sát.", en: "A few packages with barcodes (snacks, milk…) for students to look at." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 10 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 10 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Mang một vỏ hộp có mã vạch (nếu có).", en: "Bring a package with a barcode (if possible)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 10 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và ba động từ add, delete, edit. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh một hoạt động quản lí trong trường và dữ liệu cần lưu. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 10 in English. New classes: Level 1 – only the word list and the verbs add, delete, edit. Stronger classes: Level 3 – groups present a school management task and the data it needs in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 10; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "data", am: "/ˈdeɪtə/", nghia: "dữ liệu", cau: "The school stores data about every student." },
        { tu: "store", am: "/stɔː(r)/", nghia: "lưu trữ", cau: "Teachers store marks in a mark book." },
        { tu: "update", am: "/ˌʌpˈdeɪt/", nghia: "cập nhật", cau: "We update the data when a new student joins." },
        { tu: "retrieve", am: "/rɪˈtriːv/", nghia: "truy xuất", cau: "Retrieve the list of students with marks of 8 or more." },
        { tu: "sort", am: "/sɔːt/", nghia: "sắp xếp", cau: "Sort the list from the highest mark to the lowest." },
        { tu: "barcode", am: "/ˈbɑːkəʊd/", nghia: "mã vạch", cau: "The cashier scans the barcode on each item." },
        { tu: "smart meter", am: "/smɑːt ˈmiːtə(r)/", nghia: "công tơ điện tử", cau: "A smart meter sends data to the power company." },
        { tu: "data science", am: "/ˈdeɪtə ˈsaɪəns/", nghia: "khoa học dữ liệu", cau: "Data science studies how to get information from data." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả việc cập nhật", en: "Describing updates" }, mau: ["We added a new mark for Duyen.", "We deleted the wrong mark and edited the name."] },
          { chucNang: { vi: "Nêu yêu cầu truy xuất", en: "Making a retrieval request" }, mau: ["Show me all students whose final mark is 7 or more.", "Sort the list by semester mark, from high to low."] },
          { chucNang: { vi: "Giải thích lợi ích", en: "Explaining benefits" }, mau: ["Barcodes save time because the cashier does not type data.", "Smart meters help the company find areas with power cuts."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi chạy chương trình cập nhật, truy xuất bảng điểm, kiểm tra mã vạch và khi trình bày một bài toán quản lí trong trường.", en: "Ss use English when they run programs that update and retrieve marks, check a barcode, and present a school management problem." }
      },
      c4: {
        content: { vi: "Lưu trữ dữ liệu; cập nhật (thêm, xoá, sửa); truy xuất (tìm kiếm, sắp xếp, lọc, ghép); khai thác thông tin (thống kê, phân tích); thu thập dữ liệu tự động (mã vạch, công tơ điện tử).", en: "Storing data; updating (add, delete, edit); retrieving (search, sort, filter, combine); using information (statistics, analysis); automatic data collection (barcodes, smart meters)." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả việc cập nhật, nêu yêu cầu truy xuất, giải thích lợi ích.", en: "Use the frames in b) to describe updates, make retrieval requests and explain benefits." },
        cognition: { vi: "Phân biệt cập nhật, truy xuất, khai thác; tính tỉ lệ thống kê; đánh giá lợi ích của thu thập tự động.", en: "Tell updating, retrieving and using information apart; calculate percentages; judge the benefits of automatic collection." },
        culture: { vi: "Dữ liệu điểm, hồ sơ là thông tin cá nhân cần bảo mật; tác phong làm việc chính xác, trung thực với dữ liệu.", en: "Marks and records are personal data to keep private; work with data accurately and honestly." }
      },
      phieu: {
        tomTat: [
          "Management problems are everywhere: schools, hospitals, banks, shops. They all need to store data.",
          "Updating data means adding, deleting and editing data. Data must be updated often so that it stays complete and correct.",
          "Retrieving data means searching, sorting, filtering or combining data. Using information means analysing and calculating statistics from data.",
          "Automatic data collection (barcodes, smart meters, IoT) saves work and gives large amounts of data for better decisions."
        ],
        viDu: {
          de: "Class 11A has 40 students. 8 are Very good, 16 Good, 16 Pass and 0 Not yet passed in Maths. What percentage is Very good?",
          buoc: [
            "Step 1 – Check the total: 8 + 16 + 16 + 0 = 40.",
            "Step 2 – Percentage = number : total = 8 : 40 = 0.2.",
            "Step 3 – 0.2 = 20%."
          ]
        },
        cau: [
          { loai: "chon", de: "Which job is UPDATING data?", chon: ["Sorting marks from high to low", "Fixing a student's name", "Counting Good students", "Listing marks of 8 or more"], dung: 1, dap: "B. Fixing a student's name (editing)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["update", "cập nhật"], ["retrieve", "truy xuất"], ["barcode", "mã vạch"], ["smart meter", "công tơ điện tử"]], dap: "1 – cập nhật; 2 – truy xuất; 3 – mã vạch; 4 – công tơ điện tử." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Sorting a list is a kind of data retrieval.", dung: true }, { en: "Data only needs to be stored once and never changed.", dung: false }, { en: "A barcode reader saves the cashier from typing data.", dung: true }, { en: "The biggest benefit of smart meters is printing bills faster.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "In a class of 40, 16 students are Good. What percentage is that?", dap: "16 : 40 = 0.4 = 40%." },
          { loai: "giaiThich", de: "Explain in English why data must be updated often.", dap: "New data appears all the time and mistakes must be fixed, so the information we get from the data stays correct." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 10."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được sự cần thiết của lưu trữ dữ liệu cho bài toán quản lí.", en: "Explains why management problems need stored data." },
          { vi: "Phân biệt được cập nhật, truy xuất dữ liệu và khai thác thông tin, cho ví dụ.", en: "Tells updating, retrieving and using information apart, with examples." },
          { vi: "Nêu được lợi ích của thu thập dữ liệu tự động qua ví dụ siêu thị, ngành điện.", en: "States the benefits of automatic collection with the supermarket and power examples." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng add, delete, edit, sort, retrieve.", en: "Uses add, delete, edit, sort and retrieve correctly." },
          { vi: "Giải thích lợi ích với because / so.", en: "Explains benefits with because / so." }
        ],
        exit: [
          { vi: "Viết ba việc cập nhật dữ liệu bằng tiếng Anh.", en: "Write the three kinds of data update in English." },
          { vi: "Nêu một hoạt động quản lí trong trường và một dữ liệu cần lưu.", en: "Name one school management task and one piece of data it needs." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: quản lí điểm có cần lưu trữ dữ liệu?", en: "Warm-up: does managing marks need stored data?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu dữ liệu cần lưu khi quản lí điểm.", en: "Know the objectives; meet the key words; name the data needed to manage marks." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Danh sách dữ liệu cần lưu; kết quả ghép thẻ.", en: "A list of data to store; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What data does a teacher keep about your marks?", "Thầy cô lưu những dữ liệu gì về điểm của em?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["List the data in your group.", "Nhóm liệt kê các dữ liệu."]] },
          baoCao: { vi: "Nhóm nêu dữ liệu cần lưu.", en: "Groups share the data they listed.", noi: [["Why must marks be stored?", "Vì sao phải lưu điểm?"]] },
          ketLuan: { vi: "GV dẫn vào bài: quản lí cần lưu trữ dữ liệu để dùng lại nhiều lần.", en: "T leads in: management needs stored data to use again and again.", noi: [["Stored data can be used many times.", "Dữ liệu đã lưu dùng được nhiều lần."]] }
        } },
      { ten: { vi: "Cập nhật dữ liệu và truy xuất dữ liệu", en: "Updating and retrieving data" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu cập nhật dữ liệu (thêm, xoá, sửa); biết truy xuất dữ liệu (tìm, sắp xếp, lọc, ghép).", en: "Understand updating (add, delete, edit); know retrieving (search, sort, filter, combine)." },
        noiDung: { vi: "Hoạt động thảo luận sổ điểm; Bảng 10.1, 10.2; chương trình Python cập nhật bảng điểm; Hình 10.1; Đúng/Sai.", en: "The mark book discussion; Tables 10.1 and 10.2; a Python update program; Figure 10.1; true/false." },
        sanPham: { vi: "Bảng điểm đã cập nhật; ví dụ truy xuất.", en: "An updated mark table; examples of retrieval." },
        toChuc: {
          chuyenGiao: { vi: "GV giao thảo luận sổ điểm (slide 7), giảng cập nhật (slide 8), giao chạy chương trình (slide 9), giảng truy xuất (slide 10).", en: "T sets the mark book discussion (slide 7), explains updating (slide 8), sets the program (slide 9) and explains retrieving (slide 10).", noi: [["What else can we do with the mark book?", "Ngoài ghi điểm còn làm gì với sổ điểm?"]] },
          thucHien: { vi: "HS thảo luận, chạy chương trình, thêm học sinh mới.", en: "Ss discuss, run the program and add a new student.", noi: [["Type a new student's name.", "Nhập tên học sinh mới."]] },
          baoCao: { vi: "Vài HS nêu kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Some Ss share results; the class plays true/false (slide 11).", noi: [["Which line did the program change?", "Chương trình đã đổi dòng nào?"]] },
          ketLuan: { vi: "GV chốt: cập nhật là thêm, xoá, sửa; truy xuất là tìm, sắp xếp, lọc, ghép.", en: "T concludes: updating is add, delete, edit; retrieving is search, sort, filter, combine.", noi: [["Update, then retrieve.", "Cập nhật rồi truy xuất."]] }
        } },
      { ten: { vi: "Khai thác thông tin và thu thập dữ liệu tự động", en: "Using information and automatic data collection" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Biết khai thác thông tin (thống kê); nêu lợi ích của thu thập dữ liệu tự động; biết vai trò của AI với dữ liệu lớn.", en: "Know how to use information (statistics); state the benefits of automatic collection; know AI's role with big data." },
        noiDung: { vi: "Chương trình Python truy xuất và tính điểm học kì; Bảng 10.3; Hình 10.2, ví dụ siêu thị và công tơ điện tử; số kiểm tra mã vạch; AI.", en: "A Python retrieval and semester-mark program; Table 10.3; Figure 10.2, the supermarket and smart meter examples; barcode check digits; AI." },
        sanPham: { vi: "Danh sách sắp xếp, lọc; bảng thống kê; kết quả kiểm tra mã vạch.", en: "Sorted and filtered lists; a statistics table; barcode check results." },
        toChuc: {
          chuyenGiao: { vi: "GV giao chạy chương trình (slide 12), giảng khai thác thông tin (slide 13), thu thập tự động (slide 14), giao kiểm tra mã vạch (slide 15), bàn về AI (slide 16).", en: "T sets the program (slide 12), explains using information (slide 13) and automatic collection (slide 14), sets the barcode task (slide 15) and discusses AI (slide 16).", noi: [["What is the biggest benefit of smart meters?", "Lợi ích lớn nhất của công tơ điện tử là gì?"]] },
          thucHien: { vi: "HS chạy chương trình, tính tỉ lệ, kiểm tra mã vạch trên vỏ hộp mang theo.", en: "Ss run the programs, calculate percentages and check barcodes on the packages they brought.", noi: [["Type the first twelve digits of your barcode.", "Nhập 12 chữ số đầu của mã vạch."]] },
          baoCao: { vi: "Nhóm so sánh siêu thị và ngành điện.", en: "Groups compare the supermarket and power company examples.", noi: [["Both examples save work because…", "Cả hai ví dụ đều giảm công sức vì…"]] },
          ketLuan: { vi: "GV chốt: quản lí là xử lí thông tin để ra quyết định; thu thập dữ liệu tự động giảm công sức, cho dữ liệu lớn.", en: "T concludes: management means processing information to make decisions; automatic collection saves work and gives big data.", noi: [["Good data, good decisions.", "Dữ liệu tốt, quyết định đúng."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ UPDATE.", en: "A 6-box game; the UPDATE crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá UPDATE.", en: "Mystery box answers; the keyword UPDATE." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; luyện tập SGK (nhu cầu quản lí khác trong trường); chuẩn bị Bài 11.", en: "Key points; textbook practice (other school management needs); preparing for Lesson 11." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 11 (slide 20).", en: "T comments and asks Ss to prepare Lesson 11 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", en: "Topic 4. Introduction to database systems" },
      tieu: { vi: "Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí", en: "Lesson 10. Storing data and using information for management" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we start a new topic: databases.", "Chào cả lớp. Hôm nay ta bắt đầu chủ đề mới: cơ sở dữ liệu."],
        ["Lesson 10: Storing data and using information for management.", "Bài 10: Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí."]
      ],
      lenh: [["Open your textbooks to Lesson 10, please.", "Các em mở sách Bài 10."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết sự cần thiết phải lưu trữ dữ liệu và khai thác thông tin từ dữ liệu cho các bài toán quản lí.", en: "Know why management problems need stored data and information taken from it." },
          { vi: "Phân biệt cập nhật dữ liệu, truy xuất dữ liệu và khai thác thông tin.", en: "Tell updating data, retrieving data and using information apart." },
          { vi: "Mô tả các việc này bằng tiếng Anh.", en: "Describe these jobs in English." }
        ] }
      ],
      giang: [["Every school, shop and hospital runs on data.", "Trường học, cửa hàng, bệnh viện nào cũng vận hành nhờ dữ liệu."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Cập nhật, sắp xếp, lọc, thống kê dữ liệu bằng chương trình; hiểu thu thập dữ liệu tự động; giữ bí mật dữ liệu cá nhân.", en: "Update, sort, filter and summarise data with programs; understand automatic data collection; keep personal data private." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết AI cần nhiều dữ liệu đúng để đưa ra dự báo, gợi ý; dữ liệu sai thì kết quả sai.", en: "Know that AI needs lots of correct data to make forecasts and suggestions; wrong data gives wrong results." }]
          ] } }
      ],
      giang: [["Data is the fuel of modern management and of AI.", "Dữ liệu là nhiên liệu của quản lí hiện đại và của AI."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["data", "/ˈdeɪtə/", "dữ liệu"],
            ["store", "/stɔː(r)/", "lưu trữ"],
            ["update", "/ˌʌpˈdeɪt/", "cập nhật"],
            ["retrieve", "/rɪˈtriːv/", "truy xuất"],
            ["sort", "/sɔːt/", "sắp xếp"],
            ["barcode", "/ˈbɑːkəʊd/", "mã vạch"],
            ["smart meter", "/smɑːt ˈmiːtə(r)/", "công tơ điện tử"],
            ["data science", "/ˈdeɪtə ˈsaɪəns/", "khoa học dữ liệu"]
          ] } }
      ],
      tu: [["data", "/ˈdeɪtə/ (UK) · /ˈdætə/ (US)", "dữ liệu"], ["retrieve", "/rɪˈtriːv/", "truy xuất"]],
      giang: [["Data can be DAY-ta or DA-ta. Both are correct.", "Data đọc DAY-ta hoặc DA-ta đều đúng."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Quản lí kết quả học tập có cần lưu trữ dữ liệu không?", en: "Does managing learning results need stored data?" },
      khoi: [
        { p: { vi: "Công việc quản lí rất đa dạng: nhân viên, tài chính, thiết bị ở cơ quan; chỗ ngồi trên chuyến bay, tàu xe; hồ sơ bệnh án; học sinh và kết quả học tập.", en: "Management jobs are everywhere: staff, money and equipment at offices; seats on flights and trains; medical records; students and their results." } },
        { p: { vi: "Để quản lí điểm từng môn (thường xuyên, giữa kì, cuối kì), có cần lưu trữ dữ liệu không? Đó là những dữ liệu gì?", en: "To manage marks in each subject (regular, mid-term, end-of-term), do we need to store data? What data?" } }
      ],
      giang: [["Your marks are written many times a year and used again to calculate averages.", "Điểm được ghi nhiều lần trong năm và dùng lại để tính trung bình."]],
      hoiGV: [["Name two pieces of data the school must store about you.", "Kể hai dữ liệu trường phải lưu về em.", "Họ tên, lớp; các điểm thường xuyên, giữa kì, cuối kì từng môn."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["data", "dữ liệu"],
          ["update", "cập nhật"],
          ["retrieve", "truy xuất"],
          ["sort", "sắp xếp"],
          ["barcode", "mã vạch"],
          ["smart meter", "công tơ điện tử"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Hoạt động", en: "Period 1 · 1. Activity" },
      tieu: { vi: "Thảo luận về sổ điểm môn học", en: "Discussing the subject mark book" },
      khoi: [
        { bang: {
          dau: [{ vi: "STT", en: "No." }, { vi: "Họ và tên", en: "Full name" }, { vi: "Thường xuyên", en: "Regular" }, { vi: "Giữa kì", en: "Mid-term" }, { vi: "Cuối kì", en: "End-of-term" }],
          hang: [
            ["1", "Dương Hồng Anh", "8 · 7 · 7", "9", "8"],
            ["2", "Lương Việt Anh", "5 · 6 · 5", "5", "5"],
            ["3", "Nguyễn Kì Duyên", "7 · 8 · 0", "10", "9"],
            ["4", "Bùi Quý Dương", "5 · 7 · 7", "6", "6"],
            ["5", "Đỗ Hồng Dương", "7 · 8 · 6", "6", "7"]
          ] } },
        { p: { vi: "Bảng 10.1. Bảng điểm môn Toán lớp 11A (học kì I, trích). Có thể khai thác được thông tin gì? Ngoài ghi điểm còn có những việc nào khác?", en: "Table 10.1. Maths marks of class 11A (semester 1, part). What information can we get? Besides writing marks, what other jobs are there?" } }
      ],
      giang: [["Writing marks into the book is called storing mark data.", "Ghi điểm vào sổ gọi là lưu trữ dữ liệu điểm."]],
      hoiGV: [["Who has the highest end-of-term mark?", "Ai có điểm cuối kì cao nhất?", "Nguyễn Kì Duyên (9)."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1. Cập nhật dữ liệu", en: "Period 1 · 1. Updating data" },
      tieu: { vi: "Cập nhật dữ liệu: thêm, xoá, sửa", en: "Updating data: add, delete, edit" },
      khoi: [
        { ds: [
          { vi: "**Thêm**: ghi điểm mới mỗi lần đánh giá; thêm học sinh mới chuyển đến.", en: "**Add**: write a new mark after each test; add a student who has just joined." },
          { vi: "**Xoá**: xoá điểm 0 của Nguyễn Kì Duyên vì bạn nghỉ học có lí do.", en: "**Delete**: delete Duyen's 0 because she was absent with a valid reason." },
          { vi: "**Sửa**: tên Dương Hồng Anh thực tế là **Dương Hoàng Anh**.", en: "**Edit**: the name Duong Hong Anh is really **Duong Hoang Anh**." }
        ] },
        { ghiNho: [{ vi: "Thêm, xoá và chỉnh sửa dữ liệu gọi chung là **cập nhật dữ liệu**. Dữ liệu cần cập nhật thường xuyên để luôn đầy đủ, chính xác, mới nhất.", en: "Adding, deleting and editing data are together called **updating data**. Data must be updated often so it stays complete, correct and up to date." }] }
      ],
      giang: [["If the data is wrong, every list and every average we make from it is wrong too.", "Dữ liệu sai thì mọi danh sách, mọi điểm trung bình lấy từ đó đều sai."]],
      hoiGV: [["A new student joins class 11A. Which kind of update is this?", "Có học sinh mới chuyển đến lớp 11A, đó là kiểu cập nhật nào?", "Thêm dữ liệu."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: cập nhật bảng điểm bằng Python", en: "Hands-on: updating the mark table with Python" },
      khoi: [
        { so: [
          { vi: "Chương trình lưu bảng điểm trong một từ điển (dict).", en: "The program stores the mark table in a dictionary (dict)." },
          { vi: "Nó **xoá** điểm 0, **sửa** tên, rồi **thêm** học sinh em nhập vào.", en: "It **deletes** the 0, **edits** the name, then **adds** the student you type in." }
        ] },
        { py: "marks = {\n    \"Dương Hồng Anh\": [8, 7, 7],\n    \"Lương Việt Anh\": [5, 6, 5],\n    \"Nguyễn Kì Duyên\": [7, 8, 0],\n}\n# Delete: remove the 0 (absent with a valid reason)\nmarks[\"Nguyễn Kì Duyên\"].remove(0)\n# Edit: fix the name\nmarks[\"Dương Hoàng Anh\"] = marks.pop(\"Dương Hồng Anh\")\n# Add: a new student joins\nname = input(\"New student: \")\nmarks[name] = []\nfor n, regular in marks.items():\n    print(n, \"->\", regular)", vao: "Trần Minh Khoa" }
      ],
      giang: [["remove deletes a value, pop takes out the old key, and a new key adds a student.", "remove xoá một giá trị, pop lấy khoá cũ ra, khoá mới thêm học sinh."]],
      lenh: [["Click Run.", "Bấm Chạy."], ["Add a mark for the new student.", "Thêm một điểm cho học sinh mới."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2. Truy xuất dữ liệu", en: "Period 1 · 2. Retrieving data" },
      tieu: { vi: "Truy xuất dữ liệu", en: "Retrieving data" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Lập danh sách học sinh theo điểm học kì **từ cao xuống thấp** (sắp xếp).", en: "Make a list of students by semester mark **from high to low** (sort)." },
            { vi: "Lập danh sách học sinh có điểm học kì **>= 7**, **>= 8** (lọc).", en: "List students with semester marks **>= 7** or **>= 8** (filter)." },
            { vi: "**Ghép** điểm cuối kì của từng môn vào đúng dòng học sinh để lập bảng điểm chung của lớp (Hình 10.1).", en: "**Combine** each subject's end-of-term marks into the right student rows to make the class report (Figure 10.1)." }
          ] },
           { ghiNho: [{ vi: "Tìm kiếm, sắp xếp hay lọc dữ liệu theo tiêu chí gọi là **truy xuất dữ liệu**.", en: "Searching, sorting or filtering data by criteria is called **retrieving data**." }] }],
          [{ hinh: "tin11-bai10/tin11-h10-1.svg", alt: "Ghép điểm các môn thành bảng điểm lớp", chu: { vi: "Hình 10.1. Ví dụ truy xuất dữ liệu", en: "Figure 10.1. An example of data retrieval" } }]
        ] }
      ],
      giang: [["To make the class report, we take each mark from each subject table and put it in the right row.", "Lập bảng điểm lớp: lấy điểm từ bảng từng môn đặt vào đúng dòng."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Sửa tên học sinh ghi sai là cập nhật dữ liệu.", en: "Fixing a wrongly written name is updating data.", dung: true },
          { vi: "Sắp xếp điểm từ cao xuống thấp là cập nhật dữ liệu.", en: "Sorting marks from high to low is updating data.", dung: false, giai: { vi: "Đó là truy xuất dữ liệu.", en: "That is retrieving data." } },
          { vi: "Dữ liệu chỉ cần ghi một lần, không bao giờ phải sửa.", en: "Data is written once and never needs changing.", dung: false, giai: { vi: "Dữ liệu mới luôn phát sinh, có sai sót cần sửa.", en: "New data keeps coming and mistakes must be fixed." } },
          { vi: "Lập bảng điểm chung của lớp cần ghép dữ liệu từ nhiều bảng.", en: "Making the class report needs data combined from many tables.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: sắp xếp, lọc và tính điểm học kì", en: "Hands-on: sorting, filtering and semester marks" },
      khoi: [
        { p: { vi: "Điểm trung bình môn học kì = (tổng điểm thường xuyên + 2 × giữa kì + 3 × cuối kì) : (số điểm thường xuyên + 5).", en: "Semester mark = (sum of regular marks + 2 × mid-term + 3 × end-of-term) : (number of regular marks + 5)." } },
        { py: "students = [\n    (\"Dương Hoàng Anh\", [8, 7, 7], 9, 8),\n    (\"Lương Việt Anh\", [5, 6, 5], 5, 5),\n    (\"Nguyễn Kì Duyên\", [7, 8], 10, 9),\n    (\"Bùi Quý Dương\", [5, 7, 7], 6, 6),\n    (\"Đỗ Hồng Dương\", [7, 8, 6], 6, 7),\n]\ndef semester(r, mid, end):\n    return round((sum(r) + 2 * mid + 3 * end) / (len(r) + 5), 1)\n\ntable = [(name, semester(r, m, e)) for name, r, m, e in students]\ntable.sort(key=lambda row: row[1], reverse=True)   # sort\nfor name, s in table:\n    print(s, name)\nlimit = float(input(\"Show marks from: \"))\ngood = [name for name, s in table if s >= limit]    # filter\nprint(len(good), \"students:\", good)", vao: "7" }
      ],
      giang: [["sort puts the list in order; the list comprehension filters it.", "sort sắp xếp danh sách; biểu thức danh sách lọc dữ liệu."]],
      lenh: [["Try 8 instead of 7.", "Thử 8 thay cho 7."]]
    },
    /* 13 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Khai thác thông tin", en: "Period 2 · 2. Using information" },
      tieu: { vi: "Khai thác thông tin từ dữ liệu", en: "Getting information from data" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Phân loại", en: "Level" }, { vi: "Số lượng", en: "Number" }, { vi: "Tỉ lệ", en: "Percentage" }],
            hang: [
              [{ vi: "Tốt", en: "Very good" }, "8", "20%"],
              [{ vi: "Khá", en: "Good" }, "16", "40%"],
              [{ vi: "Đạt", en: "Pass" }, "16", "40%"],
              [{ vi: "Chưa đạt", en: "Not yet passed" }, "0", "0%"]
            ] } },
           { p: { vi: "Bảng 10.3. Thống kê kết quả cả năm môn Toán (40 học sinh; 8 : 40 = 20%).", en: "Table 10.3. Maths results for the year (40 students; 8 : 40 = 20%)." } }],
          [{ ds: [
            { vi: "**Phân tích, thống kê, tính toán** từ dữ liệu đã có gọi là **khai thác thông tin**.", en: "**Analysing, counting and calculating** from stored data is called **using information**." },
            { vi: "Bệnh viện: bệnh nhân, thuốc, vật tư. Ngân hàng: khách hàng, tiền gửi, rút. Dự báo thời tiết: nhiệt độ, độ ẩm, gió…", en: "Hospitals: patients, medicine, supplies. Banks: customers, deposits, withdrawals. Weather centres: temperature, humidity, wind…" },
            { vi: "Dữ liệu trở thành đối tượng của **Khoa học dữ liệu**, một lĩnh vực liên ngành mới nổi.", en: "Data is now studied by **data science**, a new interdisciplinary field." }
          ] }]
        ] }
      ],
      giang: [["Update, retrieve, then use information. That is the path from data to decisions.", "Cập nhật, truy xuất, rồi khai thác: con đường từ dữ liệu đến quyết định."]],
      hoiGV: [["How many students are Good, and what percentage is that?", "Có bao nhiêu học sinh Khá, chiếm tỉ lệ bao nhiêu?", "16 học sinh, 16 : 40 = 40%."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Thu thập dữ liệu tự động", en: "Period 2 · 3. Automatic data collection" },
      tieu: { vi: "Thu thập dữ liệu tự động: mã vạch và công tơ điện tử", en: "Automatic collection: barcodes and smart meters" },
      khoi: [
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Siêu thị", en: "Supermarket" }, { vi: "Ngành điện", en: "Power company" }],
          hang: [
            [{ vi: "Thiết bị", en: "Device" }, { vi: "Mã vạch trên bao bì + đầu đọc mã vạch", en: "Barcodes on packages + a barcode reader" }, { vi: "Công tơ điện tử", en: "Smart meter" }],
            [{ vi: "Dữ liệu", en: "Data" }, { vi: "Hàng hoá và doanh thu", en: "Goods and sales" }, { vi: "Điện tiêu thụ; điện áp, dòng, tần số, độ lệch pha tức thời", en: "Power used; live voltage, current, frequency and phase difference" }],
            [{ vi: "Giảm công sức", en: "Saves work" }, { vi: "Thu ngân không nhập tay, không tắc quầy", en: "Cashiers don't type, so no queues at the tills" }, { vi: "Không ghi số thủ công hằng tháng", en: "No reading meters by hand every month" }],
            [{ vi: "Ra quyết định", en: "Decisions" }, { vi: "Báo cáo doanh thu, báo tồn kho, hàng trên quầy", en: "Sales reports, stock alerts, shelf stock" }, { vi: "Biết khu vực mất điện, quá tải (lợi ích lớn nhất)", en: "Find areas with power cuts or overload (the biggest benefit)" }]
          ] } },
        { p: { vi: "Hệ thống **kết nối vạn vật (IoT)** và Cách mạng Công nghiệp 4.0 giúp nhiều hoạt động quản lí thu thập dữ liệu tự động.", en: "**Internet of Things (IoT)** systems and Industry 4.0 let many management jobs collect data automatically." } }
      ],
      giang: [["Management means processing information to make decisions. So collecting and storing data comes first.", "Quản lí là xử lí thông tin để ra quyết định, nên thu thập và lưu trữ dữ liệu là quan trọng hàng đầu."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · 3. Mã vạch · Thực hành", en: "Period 2 · 3. Barcodes · Hands-on" },
      tieu: { vi: "Thực hành: kiểm tra số cuối của mã vạch", en: "Hands-on: checking a barcode's last digit" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai10/tin11-h10-2.svg", alt: "Mã vạch 8 934674 012415", chu: { vi: "Hình 10.2. Mã vạch", en: "Figure 10.2. A barcode" } }],
          [{ ds: [
            { vi: "Mã vạch EAN-13 có 13 chữ số; số cuối là **số kiểm tra** để đầu đọc phát hiện đọc nhầm.", en: "An EAN-13 barcode has 13 digits; the last one is a **check digit** so the reader can catch mistakes." },
            { vi: "Cách tính: nhân 12 chữ số đầu lần lượt với 1, 3, 1, 3…, cộng lại; số kiểm tra = (10 − tổng mod 10) mod 10.", en: "Multiply the first 12 digits by 1, 3, 1, 3…, add them up; check digit = (10 − total mod 10) mod 10." },
            { vi: "Đầu mã **893** là mã GS1 cấp cho Việt Nam (nơi đăng kí mã, chưa chắc là nơi sản xuất).", en: "The prefix **893** is the GS1 code for Viet Nam (where the code was registered, not always where it was made)." }
          ] }]
        ] },
        { py: "code = input(\"Barcode (13 digits): \").replace(\" \", \"\")\ntotal = 0\nfor i in range(12):\n    weight = 1 if i % 2 == 0 else 3\n    total += int(code[i]) * weight\ncheck = (10 - total % 10) % 10\nprint(\"Total:\", total, \"-> check digit:\", check)\nif check == int(code[12]):\n    print(\"Valid barcode\")\nelse:\n    print(\"Read error! Scan again.\")\nif code.startswith(\"893\"):\n    print(\"Registered in Viet Nam (prefix 893)\")", vao: "8 934674 012415" }
      ],
      giang: [["Try the barcode on your own package. Change one digit and see what happens.", "Thử mã vạch trên vỏ hộp của em. Đổi một chữ số xem chuyện gì xảy ra."]],
      lenh: [["Type your barcode and click Run.", "Nhập mã vạch của em rồi bấm Chạy."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI và dữ liệu lớn trong quản lí", en: "AI and big data in management" },
      khoi: [
        { ds: [
          { vi: "Dữ liệu tự động thu thập rất lớn; AI giúp **dự báo**: siêu thị dự báo hàng bán chạy, ngành điện dự báo giờ cao điểm.", en: "Automatic collection gives huge amounts of data; AI helps **forecast**: shops predict best-sellers, power companies predict peak hours." },
          { vi: "**Dữ liệu sai, kết quả sai**: AI chỉ tốt khi dữ liệu được cập nhật đầy đủ, chính xác.", en: "**Wrong data in, wrong results out**: AI is only as good as complete and correct data." },
          { vi: "Điểm số, hồ sơ là **dữ liệu cá nhân**: không dán bảng điểm của bạn vào công cụ AI công cộng.", en: "Marks and records are **personal data**: don't paste classmates' marks into public AI tools." }
        ] },
        { hoi: { cau: { vi: "Một bạn nhập nhầm điểm 0 thành 10 rồi nhờ AI xếp loại cả lớp. Kết quả sẽ thế nào?", en: "Someone types a 0 as 10 and asks AI to rank the class. What happens?" }, chon: [{ vi: "AI tự phát hiện và sửa", en: "AI finds and fixes it" }, { vi: "Xếp loại bị sai", en: "The ranking is wrong" }, { vi: "Không ảnh hưởng", en: "No effect" }], dung: 1, giai: { vi: "Phải cập nhật dữ liệu đúng trước khi khai thác.", en: "Update the data correctly before using it." } } }
      ],
      giang: [["AI does not know the truth. It only knows the data we give it.", "AI không biết sự thật, nó chỉ biết dữ liệu ta đưa vào."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Cập nhật dữ liệu gồm những việc gì?", en: "What does updating data include?" }, dap: { vi: "Thêm, xoá, chỉnh sửa dữ liệu.", en: "Adding, deleting and editing data." } },
          { cau: { vi: "Lọc danh sách học sinh có điểm >= 8 là việc gì?", en: "Listing students with marks >= 8 is…" }, chon: [{ vi: "Cập nhật dữ liệu", en: "Updating data" }, { vi: "Truy xuất dữ liệu", en: "Retrieving data" }, { vi: "Thu thập dữ liệu", en: "Collecting data" }], dung: 1, dap: { vi: "Truy xuất dữ liệu.", en: "Retrieving data." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Lớp 40 học sinh, 8 bạn Tốt. Tỉ lệ bao nhiêu?", en: "40 students, 8 are Very good. What percentage?" }, dap: { vi: "8 : 40 = 20%.", en: "8 : 40 = 20%." } },
          { cau: { vi: "Lợi ích lớn nhất của công tơ điện tử với ngành điện?", en: "The biggest benefit of smart meters for the power company?" }, dap: { vi: "Quản lí kĩ thuật qua phân tích dữ liệu: biết khu vực mất điện, quá tải.", en: "Technical management by analysing data: finding power cuts and overloads." } },
          { cau: { vi: "Mục đích chính của quản lí là gì?", en: "What is the main purpose of management?" }, dap: { vi: "Xử lí thông tin để đưa ra quyết định.", en: "Processing information to make decisions." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "UPDATE", hang: [
          { dap: "AUTOMATIC", vt: 1, goiY: { vi: "Tự động (tiếng Anh): mã vạch giúp thu thập dữ liệu …", en: "Barcodes and smart meters collect data in this way." } },
          { dap: "REPORT", vt: 2, goiY: { vi: "Báo cáo (tiếng Anh) doanh thu của siêu thị.", en: "A sales … helps the supermarket manager." } },
          { dap: "DATA", vt: 0, goiY: { vi: "Dữ liệu (tiếng Anh).", en: "Facts and numbers that we store." } },
          { dap: "BANK", vt: 1, goiY: { vi: "Nơi lưu dữ liệu khách hàng, tiền gửi, rút (tiếng Anh).", en: "It stores data about customers, deposits and withdrawals." } },
          { dap: "METER", vt: 2, goiY: { vi: "Smart … : công tơ điện tử.", en: "A smart … sends electricity data to the company." } },
          { dap: "DELETE", vt: 1, goiY: { vi: "Xoá (tiếng Anh).", en: "Remove a wrong mark: … it." } }
        ], loiKet: { vi: "UPDATE – cập nhật dữ liệu thường xuyên để thông tin luôn đúng.", en: "UPDATE – keep data up to date so the information stays correct." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Bài toán quản lí rất phổ biến, cần tổ chức lưu trữ dữ liệu.", en: "Management problems are everywhere and need stored data." },
          { vi: "Cập nhật: thêm, xoá, sửa. Truy xuất: tìm, sắp xếp, lọc, ghép. Khai thác: thống kê, phân tích.", en: "Update: add, delete, edit. Retrieve: search, sort, filter, combine. Use: statistics, analysis." },
          { vi: "Thu thập dữ liệu tự động giảm công sức, cho dữ liệu lớn giúp ra quyết định hiệu quả.", en: "Automatic collection saves work and gives big data for better decisions." }
        ] },
        { so: [
          { vi: "Luyện tập: tìm thêm nhu cầu quản lí khác trong trường (thư viện, thiết bị, bán trú…) và dữ liệu cần lưu.", en: "Practice: find other management needs at school (library, equipment, lunch…) and the data they need." },
          { vi: "Hoàn thành Worksheet 10.", en: "Finish Worksheet 10." },
          { vi: "Chuẩn bị Bài 11. Cơ sở dữ liệu.", en: "Prepare for Lesson 11. Databases." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 11. Cơ sở dữ liệu.", en: "See you in Lesson 11. Databases." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What data does a school need to manage students' results?", "Trường cần dữ liệu gì để quản lí kết quả học tập?", "Names, classes, subjects and marks (họ tên, lớp, môn, điểm)."]], "t": [["manage", "/ˈmænɪdʒ/", "quản lí"]]}, "7": {"g": [["The mark book stores regular, mid-term and end-of-term marks.", "Sổ điểm lưu điểm thường xuyên, giữa kì và cuối kì."]], "t": [["mark book", "/mɑːk bʊk/", "sổ điểm"], ["mid-term", "/ˌmɪd ˈtɜːm/", "giữa kì"]], "m": "Dùng dữ liệu giả, không dùng điểm thật của HS trong lớp."}, "8": {"g": [["Updating data means adding, deleting or editing records.", "Cập nhật dữ liệu là thêm, xoá hoặc sửa bản ghi."]], "t": [["update", "/ʌpˈdeɪt/", "cập nhật"], ["record", "/ˈrekɔːd/", "bản ghi"]], "q": [["When do we delete a student from the mark book?", "Khi nào xoá một HS khỏi sổ điểm?", "When the student moves to another school (khi chuyển trường)."]]}, "9": {"t": [["dictionary", "/ˈdɪkʃənri/", "từ điển (kiểu dữ liệu)"]], "m": "Cho HS sửa điểm một bạn và in lại bảng để thấy dữ liệu thay đổi."}, "10": {"g": [["Retrieving data means searching, sorting and filtering to answer questions.", "Truy xuất dữ liệu là tìm kiếm, sắp xếp, lọc để trả lời câu hỏi."]], "t": [["retrieve", "/rɪˈtriːv/", "truy xuất"], ["sort", "/sɔːt/", "sắp xếp"], ["filter", "/ˈfɪltə/", "lọc"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"q": [["Which students have a semester mark below 5?", "HS nào có điểm học kì dưới 5?", "Dùng bộ lọc trong chương trình để trả lời."]], "m": "Cho HS tự tính điểm học kì một bạn bằng tay, so với chương trình."}, "13": {"g": [["From data we get information, for example the percentage of good students.", "Từ dữ liệu ta có thông tin, ví dụ tỉ lệ HS khá giỏi."]], "t": [["percentage", "/pəˈsentɪdʒ/", "tỉ lệ phần trăm"]]}, "14": {"g": [["A barcode reader and a smart meter collect data automatically.", "Máy đọc mã vạch và công tơ điện tử thu thập dữ liệu tự động."]], "t": [["barcode", "/ˈbɑːkəʊd/", "mã vạch"], ["smart meter", "/smɑːt ˈmiːtə/", "công tơ thông minh"]]}, "15": {"t": [["check digit", "/tʃek ˈdɪdʒɪt/", "chữ số kiểm tra"]], "m": "Cho HS lấy mã vạch trên bao bì thật (hộp sữa, vở) để kiểm tra."}, "16": {"g": [["AI can find patterns in big data, for example which students need extra help.", "AI tìm được quy luật trong dữ liệu lớn, ví dụ HS nào cần hỗ trợ thêm."]], "t": [["big data", "/bɪɡ ˈdeɪtə/", "dữ liệu lớn"]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What are the two main jobs in data management?", "Hai công việc chính trong quản lí dữ liệu là gì?", "Updating data and retrieving data."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
