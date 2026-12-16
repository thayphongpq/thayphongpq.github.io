/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 12. Tạo biểu mẫu · Chủ đề 4 · 2 tiết (tiết 1 lí thuyết, tiết 2 thực hành)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai12.html (theo SGK Tin học 12 KNTT, tr. 67–70 và bài giảng của thầy).
   Chưa đối chiếu với tệp PowerPoint Bài 12 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết: 1 lí thuyết + 1 thực hành) và mã AI 12.C2.1 là tôi lấy theo
   các bài HTML trước; nội dung chi tiết hai biểu mẫu thực hành do trang tóm tắt soạn; number, email, reset, required là phần mở rộng;
   slide AI là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải.
   Hai chương trình Python tự viết, chỉ để minh hoạ: dựng địa chỉ GET và cảnh báo khi gửi mật khẩu bằng GET; kiểm tra label for, id, name và nhóm radio.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai12/. */
window.BAI_GIANG = {
  ma: "tin12-bai12",
  tieuDe: { vi: "Bài 12. Tạo biểu mẫu", en: "Lesson 12. Making forms" },
  tomTat: "../tin-hoc/tin12-bai12.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser; TV (or projector); this bilingual slideshow." },
        { vi: "Mẫu đăng kí tài khoản in sẵn; phiếu từ vựng và Worksheet 12 (Phụ lục 2, 3).", en: "A printed sign-up form; the vocabulary handout and Worksheet 12 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; trang cau_lac_bo.html của Bài 11.", en: "Informatics 12 textbook (Applied Informatics), notebook; cau_lac_bo.html from Lesson 11." },
        { vi: "Ôn thuộc tính id và thẻ rỗng.", en: "Revise the id attribute and empty tags." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: form, input, label, submit, radio, checkbox, select, option đều là tiếng Anh thông dụng, nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 12. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên thẻ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: form, input, label, submit, radio, checkbox, select and option are everyday English, so much can be taught in English; word list (slide 4), Worksheet 12. New classes: Level 2 – teach in Vietnamese and read tag names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 12; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "form", am: "/fɔːm/", nghia: "biểu mẫu", cau: "Fill in the form and press Submit." },
        { tu: "label", am: "/ˈleɪbl/", nghia: "nhãn", cau: "Click the label to move into the box." },
        { tu: "input field", am: "/ˈɪnpʊt fiːld/", nghia: "ô nhập", cau: "Type your name in the input field." },
        { tu: "password", am: "/ˈpɑːswɜːd/", nghia: "mật khẩu", cau: "A password field hides what you type." },
        { tu: "radio button", am: "/ˈreɪdiəʊ ˈbʌtn/", nghia: "nút chọn một", cau: "You can choose only one radio button in a group." },
        { tu: "checkbox", am: "/ˈtʃekbɒks/", nghia: "ô đánh dấu", cau: "Tick every checkbox that applies." },
        { tu: "drop-down list", am: "/ˈdrɒp daʊn lɪst/", nghia: "danh sách thả xuống", cau: "Choose your province from the drop-down list." },
        { tu: "submit", am: "/səbˈmɪt/", nghia: "gửi", cau: "Submit the form to the server." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Chọn phần tử", en: "Choosing an element" }, mau: ["We use radio buttons because only one answer is allowed.", "A drop-down list saves space when there are many choices."] },
          { chucNang: { vi: "So sánh GET và POST", en: "Comparing GET and POST" }, mau: ["GET puts the data in the address.", "POST is safer for passwords because the data is not shown."] },
          { chucNang: { vi: "Tìm lỗi", en: "Finding errors" }, mau: ["The label does not work because for does not match the id.", "All radios can be chosen because their names are different."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi gọi tên phần tử, đọc kết quả hai chương trình và khi giải thích vì sao chọn phần tử đó.", en: "Ss use English when they name elements, read the program results and explain why they chose an element." }
      },
      c4: {
        content: { vi: "Vai trò biểu mẫu; form (action, method GET/POST); label for; input text, password, date, radio, checkbox, file, button, submit; select/option; textarea; fieldset/legend; id, name, value.", en: "The role of forms; form (action, method GET/POST); label for; input text, password, date, radio, checkbox, file, button, submit; select/option; textarea; fieldset/legend; id, name, value." },
        communication: { vi: "Dùng mẫu câu ở mục b để chọn phần tử, so sánh GET/POST và tìm lỗi.", en: "Use the frames in b) to choose elements, compare GET and POST and find errors." },
        cognition: { vi: "Phân tích một biểu mẫu thật để chọn phần tử phù hợp cho từng ô.", en: "Analyse a real form to choose the right element for each field." },
        culture: { vi: "Đăng kí môn thi tốt nghiệp THPT; hội chợ ẩm thực; an toàn mật khẩu.", en: "Registering for the national graduation exam; a food fair; password safety." }
      },
      phieu: {
        tomTat: [
          "A form lets users enter data and send it to a web server: <form action=\"...\" method=\"get|post\">.",
          "GET adds the data to the URL; POST sends it in the request body, so use POST for passwords.",
          "<label for=\"id\"> belongs to the element with that id; name is the data name sent; value is the value.",
          "Radio: one choice per group (same name); checkbox: many; select/option: a drop-down list; textarea: many lines; fieldset/legend: a group."
        ],
        viDu: {
          de: "A sign-up form asks for gender (male or female) and hobbies (chess, travel, cooking). Which elements do you use?",
          buoc: [
            "Step 1 – Gender has only one answer: two radio buttons with the same name, for example name=\"gioitinh\".",
            "Step 2 – Hobbies can have many answers: three checkboxes.",
            "Step 3 – Give each element an id and a label with a matching for."
          ]
        },
        cau: [
          { loai: "chon", de: "Which method should a login form use?", chon: ["GET", "POST", "LINK", "SEND"], dung: 1, dap: "B. POST does not show the password in the address." },
          { loai: "ghep", de: "Match each element with its use.", cap: [["radio", "chọn một trong nhóm"], ["checkbox", "chọn nhiều"], ["textarea", "nhập nhiều dòng"], ["select", "danh sách thả xuống"]], dap: "1 – chọn một trong nhóm; 2 – chọn nhiều; 3 – nhập nhiều dòng; 4 – danh sách thả xuống." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "input has a closing tag </input>.", dung: false }, { en: "An element without name is not sent.", dung: true }, { en: "Radios in one group must share the same name.", dung: true }, { en: "GET hides the data from the address bar.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "A form sends tu_khoa=html and lop=12 to tim_kiem.html with GET. Write the address.", dap: "tim_kiem.html?tu_khoa=html&lop=12" },
          { loai: "giaiThich", de: "Explain in English why a province field should be a drop-down list, not radio buttons.", dap: "There are many provinces; a drop-down list saves space and still allows only one choice." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 12; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được vai trò của biểu mẫu, ý nghĩa action, method.", en: "States the role of forms and the meaning of action and method." },
          { vi: "Chọn đúng phần tử cho từng loại dữ liệu.", en: "Chooses the right element for each kind of data." },
          { vi: "Tạo được biểu mẫu có label, input, select, textarea, fieldset chạy đúng.", en: "Builds a working form with label, input, select, textarea and fieldset." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng submit, tick, choose, fill in.", en: "Uses submit, tick, choose and fill in correctly." },
          { vi: "Giải thích lựa chọn bằng câu có because.", en: "Explains choices with a because sentence." }
        ],
        exit: [
          { vi: "Viết ô nhập mật khẩu có nhãn Mật khẩu.", en: "Write a password field labelled Password." },
          { vi: "Nêu khác nhau giữa radio và checkbox.", en: "Explain the difference between radio and checkbox." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: khách hàng đặt hàng trên trang web thế nào?", en: "Warm-up: how can customers order on a web page?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy cần biểu mẫu.", en: "Know the objectives; meet the key words; see why forms are needed." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How can customers send their orders to us?", "Khách hàng gửi đơn hàng cho ta bằng cách nào?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["We need boxes to type in and a button to send.", "Cần ô để gõ và nút để gửi."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["Paragraphs and tables only show information.", "Đoạn văn và bảng chỉ hiển thị thông tin."]] },
          ketLuan: { vi: "GV dẫn vào biểu mẫu.", en: "T leads in to forms.", noi: [["We need a form.", "Ta cần một biểu mẫu."]] }
        } },
      { ten: { vi: "Biểu mẫu web và các phần tử", en: "Web forms and their elements" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu form, action, method; biết các phần tử của biểu mẫu.", en: "Understand form, action and method; know the form elements." },
        noiDung: { vi: "Hoạt động 1; form, GET/POST; chương trình dựng địa chỉ GET; các phần tử input, label.", en: "Activity 1; form, GET/POST; the GET address program; input elements and label." },
        sanPham: { vi: "Các bước đăng kí tài khoản; bảng so sánh GET, POST.", en: "The sign-up steps; a GET and POST comparison." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), giảng GET, POST (slide 8), chạy chương trình (slide 9), giảng phần tử (slide 10).", en: "T sets Activity 1 (slide 7), explains GET and POST (slide 8), runs the program (slide 9) and explains the elements (slide 10).", noi: [["Every element needs a name to be sent.", "Mỗi phần tử cần name để được gửi đi."]] },
          thucHien: { vi: "HS mô tả bước đăng kí, so sánh địa chỉ GET, gọi tên phần tử.", en: "Ss describe sign-up steps, compare GET addresses and name elements.", noi: [["GET puts the data in the address.", "GET gắn dữ liệu vào địa chỉ."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["POST is safer for passwords.", "POST an toàn hơn cho mật khẩu."]] },
          ketLuan: { vi: "GV chốt form và các phần tử.", en: "T sums up forms and elements.", noi: [["Label, id, name: three things to check.", "Label, id, name: ba thứ cần kiểm tra."]] }
        } },
      { ten: { vi: "Lựa chọn; thực hành Nhiệm vụ 1, 2", en: "Choices; Tasks 1 and 2" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Dùng radio, checkbox, select, textarea, fieldset; tạo hai biểu mẫu thực hành.", en: "Use radio, checkbox, select, textarea and fieldset; build two practice forms." },
        noiDung: { vi: "radio, checkbox, select, textarea, fieldset; chương trình kiểm tra biểu mẫu; Nhiệm vụ 1; Nhiệm vụ 2; lỗi thường gặp, luyện tập.", en: "radio, checkbox, select, textarea, fieldset; the form checker; Task 1; Task 2; common mistakes and practice." },
        sanPham: { vi: "Tệp mon_an.html và dang_ki_thi.html chạy đúng.", en: "Working mon_an.html and dang_ki_thi.html files." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng các phần tử lựa chọn (slide 12), chạy chương trình (slide 13), giao Nhiệm vụ 1 (slide 14), Nhiệm vụ 2 (slide 15), luyện tập (slide 16).", en: "T explains choice elements (slide 12), runs the checker (slide 13) and sets Task 1 (slide 14), Task 2 (slide 15) and practice (slide 16).", noi: [["Radios in one group share one name.", "Các radio cùng nhóm có chung name."]] },
          thucHien: { vi: "HS phân tích, tạo hai biểu mẫu, nháy vào nhãn để thử.", en: "Ss analyse, build both forms and click the labels to test.", noi: [["We use checkboxes because a dish can be spicy and sweet.", "Dùng checkbox vì món có thể vừa cay vừa ngọt."]] },
          baoCao: { vi: "Vài HS chiếu biểu mẫu.", en: "Some Ss show their forms.", noi: [["My form has two fieldsets.", "Biểu mẫu của em có hai fieldset."]] },
          ketLuan: { vi: "GV chốt cách phân tích biểu mẫu.", en: "T sums up how to analyse a form.", noi: [["Decide the element for each field first.", "Chọn phần tử cho từng ô trước."]] }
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
        noiDung: { vi: "Ghi nhớ; biểu mẫu đăng kí câu lạc bộ mở trong khung nội tuyến; chuẩn bị Bài 13.", en: "Key points; a club sign-up form opened in the inline frame; preparing for Lesson 13." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 13 (slide 20).", en: "T comments and asks Ss to prepare Lesson 13 (slide 20).", noi: [["Next lesson we start CSS.", "Bài sau ta bắt đầu học CSS."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 12. Tạo biểu mẫu", en: "Lesson 12. Making forms" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (1 lí thuyết + 1 thực hành)", en: "Time: 2 periods (1 theory + 1 practice)" } }
      ],
      giang: [
        ["Good morning, class. So far our pages only show information.", "Chào cả lớp. Đến giờ trang của ta chỉ hiển thị thông tin."],
        ["Today users will type and send data to us.", "Hôm nay người dùng sẽ nhập và gửi dữ liệu cho ta."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết vai trò của biểu mẫu; hiểu thuộc tính action, method (GET, POST) của thẻ form.", en: "Know the role of forms; understand action and method (GET, POST) of the form tag." },
          { vi: "Tạo được biểu mẫu với label, input (text, password, date, radio, checkbox, file, button, submit), select, textarea, fieldset.", en: "Build forms with label, input (text, password, date, radio, checkbox, file, button, submit), select, textarea and fieldset." }
        ] }
      ],
      giang: [["By the end, you can build an exam registration form.", "Cuối bài, em tạo được biểu mẫu đăng kí môn thi."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Hiểu dữ liệu em nhập vào biểu mẫu đi đâu; giữ an toàn mật khẩu.", en: "Know where the data you type in a form goes; keep passwords safe." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI phác thảo biểu mẫu, rồi tự kiểm tra label for, id, name.", en: "Ask AI to draft a form, then check label for, id and name yourself." }]
          ] } }
      ],
      giang: [["Never type a password into a form you do not trust.", "Đừng bao giờ gõ mật khẩu vào biểu mẫu em không tin cậy."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["form", "/fɔːm/", "biểu mẫu"],
            ["label", "/ˈleɪbl/", "nhãn"],
            ["input field", "/ˈɪnpʊt fiːld/", "ô nhập"],
            ["password", "/ˈpɑːswɜːd/", "mật khẩu"],
            ["radio button", "/ˈreɪdiəʊ ˈbʌtn/", "nút chọn một"],
            ["checkbox", "/ˈtʃekbɒks/", "ô đánh dấu"],
            ["drop-down list", "/ˈdrɒp daʊn lɪst/", "danh sách thả xuống"],
            ["submit", "/səbˈmɪt/", "gửi"]
          ] } }
      ],
      tu: [["label", "/ˈleɪbl/", "nhãn"], ["submit", "/səbˈmɪt/", "gửi"]],
      giang: [["Label: LAY-bul, not la-BEL.", "Label đọc là LÊ-bồ."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Khách hàng đặt hàng trên trang web thế nào?", en: "How can customers order on our page?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Lớp em làm trang quảng cáo sản phẩm thủ công và muốn khách đặt hàng ngay trên trang: ghi họ tên, số điện thoại, chọn sản phẩm, số lượng rồi nhấn nút gửi.", en: "Your class has a page for its handmade products and wants customers to order on it: type a name and phone number, choose a product and quantity, then press a send button." } }],
          [{ hoi: { cau: { vi: "Cần dùng loại phần tử HTML nào?", en: "Which kind of HTML element do we need?" }, chon: [{ vi: "Đoạn văn và bảng", en: "Paragraphs and tables" }, { vi: "Liên kết", en: "Links" }, { vi: "Biểu mẫu (form)", en: "A form" }], dung: 2, giai: { vi: "Đoạn văn, bảng, liên kết chỉ hiển thị; biểu mẫu cho người dùng nhập và gửi dữ liệu.", en: "Paragraphs, tables and links only show information; a form lets users enter and send data." } } }]
        ] }
      ],
      giang: [["Discuss with your partner for two minutes.", "Thảo luận với bạn trong hai phút."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["form", "biểu mẫu"],
          ["label", "nhãn"],
          ["password", "mật khẩu"],
          ["checkbox", "ô đánh dấu"],
          ["drop-down list", "danh sách thả xuống"],
          ["submit", "gửi"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Biểu mẫu web", en: "Period 1 · 1. Web forms" },
      tieu: { vi: "Biểu mẫu web là gì?", en: "What is a web form?" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 1.** Mô tả các bước em đã làm khi đăng kí một tài khoản trên mạng.", en: "**Activity 1.** Describe the steps you took to sign up for an online account." } },
          { p: { vi: "**Biểu mẫu** (form) là công cụ để người dùng nhập dữ liệu và gửi tới máy chủ web xử lí: đăng nhập, đăng kí, tìm kiếm, đặt hàng, khảo sát…", en: "A **form** lets users enter data and send it to a web server: logging in, signing up, searching, ordering, surveys…" } },
          { ma: "<form action=\"login.asp\" method=\"post\">\n  <label for=\"tendangnhap\">Tên đăng nhập:</label>\n  <input type=\"text\" id=\"tendangnhap\" name=\"tendangnhap\"><br>\n  <label for=\"matkhau\">Mật khẩu:</label>\n  <input type=\"password\" id=\"matkhau\" name=\"matkhau\"><br>\n  <input type=\"submit\" value=\"Đăng nhập\">\n</form>" }],
          [{ hinh: "tin12-bai12/tin12-h12-1.svg", alt: "Dữ liệu biểu mẫu được gửi tới máy chủ web", chu: { vi: "Hình 12.1. Dữ liệu của biểu mẫu được gửi tới máy chủ xử lí", en: "Figure 12.1. Form data is sent to the web server" } }]
        ] }
      ],
      giang: [["The boxes, ticks and buttons you used are all form elements.", "Các ô, dấu tích, nút em đã dùng đều là phần tử của biểu mẫu."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1. action và method", en: "Period 1 · 1. action and method" },
      tieu: { vi: "Thuộc tính action, method: GET và POST", en: "action and method: GET and POST" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**action:** trang (chương trình) trên máy chủ xử lí dữ liệu; bỏ action thì gửi về chính trang hiện tại.", en: "**action:** the server page (program) that handles the data; without action, the data goes to the current page." },
            { vi: "**method:** cách gửi dữ liệu, GET hoặc POST.", en: "**method:** how the data is sent, GET or POST." },
            { vi: "**name** của mỗi phần tử là tên dữ liệu gửi đi (cặp name = giá trị); không có name thì không được gửi.", en: "Each element's **name** is the data name (name = value pairs); no name means no data sent." }
          ] }],
          [{ bang: {
            dau: ["—", "GET", "POST"],
            hang: [
              [{ vi: "Cách gửi", en: "How" }, { vi: "Gắn vào cuối URL: ?ten=gia_tri&ten2=gia_tri2", en: "Added to the URL: ?name=value&name2=value2" }, { vi: "Trong thân yêu cầu, không hiện trên thanh địa chỉ", en: "In the request body, not in the address bar" }],
              [{ vi: "Hợp với", en: "Good for" }, { vi: "Dữ liệu ngắn, không bí mật (ô tìm kiếm)", en: "Short, public data (search boxes)" }, { vi: "Mật khẩu, dữ liệu dài, tệp tải lên", en: "Passwords, long data, uploads" }]
            ] } },
          { p: { vi: "Mở tệp trên máy rồi nhấn gửi sẽ báo không tìm thấy trang xử lí: bình thường, vì cần chương trình chạy trên máy chủ (PHP, ASP, Python…).", en: "Pressing submit on a local file says the handler is not found: that is normal, because a server program (PHP, ASP, Python…) is needed." } }]
        ] }
      ],
      giang: [["Look at a Google search address: the words after q= are GET data.", "Xem địa chỉ tìm kiếm Google: chữ sau q= là dữ liệu GET."]],
      hoiGV: [["Why should a login form never use GET?", "Vì sao biểu mẫu đăng nhập không dùng GET?", "Mật khẩu hiện trên thanh địa chỉ và lưu trong lịch sử duyệt web."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Trình duyệt gửi gì? (Python)", en: "What does the browser send? (Python)" },
      khoi: [
        { p: { vi: "Gõ action; sau dấu ; là các cặp name=giá trị cách nhau dấu phẩy. Chương trình in địa chỉ khi gửi bằng GET, dữ liệu khi gửi bằng POST và cảnh báo nếu có mật khẩu.", en: "Type the action; after ; write name=value pairs separated by commas. The program prints the GET address, the POST data and a warning if there is a password." } },
        { py: "# What does the browser send? GET puts the data in the address\nfrom urllib.parse import urlencode\naction, fields = input(\"action; name=value, name=value: \").split(\";\")\ndata = {}\nfor pair in fields.split(\",\"):\n    name, value = pair.strip().split(\"=\")\n    data[name] = value\nquery = urlencode(data)\nprint(\"GET  ->\", action.strip() + \"?\" + query)\nprint(\"POST ->\", action.strip(), \"(the data goes in the request body:\", query + \")\")\nsecret = [n for n in data if \"pass\" in n or \"matkhau\" in n]\nif secret:\n    print(\"WARNING:\", \", \".join(secret), \"is secret. Use method=\\\"post\\\", not get.\")\nelse:\n    print(\"GET is fine here: the result address can be saved and shared.\")", vao: "tim_kiem.html; tu_khoa=bai tap html, lop=12" },
        { p: { vi: "Thử: `login.asp; tendangnhap=an12a1, matkhau=abc123`.", en: "Try: `login.asp; tendangnhap=an12a1, matkhau=abc123`." } }
      ],
      giang: [["Spaces become plus signs in a GET address.", "Dấu cách thành dấu cộng trong địa chỉ GET."]],
      lenh: [["Say which method each form should use.", "Nói mỗi biểu mẫu nên dùng phương thức nào."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2. Các phần tử của biểu mẫu", en: "Period 1 · 2. Form elements" },
      tieu: { vi: "Nhãn và các kiểu ô input", en: "Labels and input types" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Phần tử", en: "Element" }, { vi: "Tạo ra", en: "Makes" }],
            hang: [
              ["<label for=\"id\">", { vi: "Nhãn; nháy vào nhãn thì con trỏ vào ô có id đó", en: "A label; clicking it moves into the element with that id" }],
              ["type=\"text\"", { vi: "Ô nhập một dòng", en: "A one-line text box" }],
              ["type=\"password\"", { vi: "Ô mật khẩu, hiện dấu chấm", en: "A password box that shows dots" }],
              ["type=\"date\"", { vi: "Ô ngày tháng có lịch", en: "A date box with a calendar" }],
              ["type=\"file\"", { vi: "Nút chọn tệp để tải lên", en: "A button to choose a file to upload" }],
              ["type=\"button\" / \"submit\"", { vi: "Nút bấm thường / nút gửi biểu mẫu", en: "A normal button / the send button" }]
            ] } }],
          [{ ma: "<label for=\"hoten\">Họ tên:</label>\n<input type=\"text\" id=\"hoten\" name=\"hoten\">\n<label for=\"ngaysinh\">Ngày sinh:</label>\n<input type=\"date\" id=\"ngaysinh\" name=\"ngaysinh\">\n<input type=\"submit\" name=\"dangki\" value=\"Đăng kí\">" },
          { p: { vi: "**id** cho label for; **name** là tên dữ liệu; **value** là giá trị (với nút: chữ trên nút). input là thẻ rỗng.", en: "**id** is for label for; **name** is the data name; **value** is the value (on buttons: the button text). input is an empty tag." } }]
        ] }
      ],
      giang: [["for must match id exactly, or clicking the label does nothing.", "for phải trùng id, nếu không nháy nhãn chẳng có tác dụng."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "action cho biết trang nào trên máy chủ xử lí dữ liệu.", en: "action names the server page that handles the data.", dung: true },
          { vi: "GET giấu dữ liệu khỏi thanh địa chỉ.", en: "GET hides the data from the address bar.", dung: false, giai: { vi: "GET gắn dữ liệu vào URL; POST mới không hiện.", en: "GET adds data to the URL; POST does not show it." } },
          { vi: "Phần tử không có name thì dữ liệu không được gửi.", en: "An element with no name is not sent.", dung: true },
          { vi: "Ô password mã hoá dữ liệu trên đường truyền.", en: "A password box encrypts the data on the network.", dung: false, giai: { vi: "Nó chỉ che chữ trên màn hình; bảo mật đường truyền cần HTTPS.", en: "It only hides the text on screen; HTTPS protects the network." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Các phần tử lựa chọn", en: "Period 2 · 2. Choice elements" },
      tieu: { vi: "radio, checkbox, select, textarea, fieldset", en: "radio, checkbox, select, textarea and fieldset" },
      khoi: [
        { cot: [
          [{ ma: "<input type=\"radio\" id=\"gt1\" name=\"gioitinh\" value=\"nam\">\n<label for=\"gt1\">Nam</label>\n<input type=\"radio\" id=\"gt2\" name=\"gioitinh\" value=\"nu\">\n<label for=\"gt2\">Nữ</label>\n<input type=\"checkbox\" id=\"st1\" name=\"sothich1\" value=\"covua\">\n<label for=\"st1\">Cờ vua</label>\n<select id=\"thethao\" name=\"thethao\">\n  <option value=\"bongda\">Bóng đá</option>\n  <option value=\"caulong\" selected>Cầu lông</option>\n</select>\n<fieldset>\n  <legend>Thông tin cá nhân:</legend>\n  <textarea id=\"diachi\" name=\"diachi\" rows=\"5\" cols=\"20\"></textarea>\n</fieldset>" }],
          [{ bang: {
            dau: ["—", "radio", "checkbox", "select"],
            hang: [
              [{ vi: "Số lựa chọn", en: "Choices" }, { vi: "Một trong nhóm (cùng name)", en: "One per group (same name)" }, { vi: "Một hoặc nhiều", en: "One or many" }, { vi: "Một trong danh sách", en: "One from a list" }],
              [{ vi: "Hợp với", en: "Good for" }, { vi: "Ít lựa chọn (giới tính)", en: "Few choices (gender)" }, { vi: "Không loại trừ (sở thích)", en: "Not exclusive (hobbies)" }, { vi: "Nhiều lựa chọn (tỉnh, thành phố)", en: "Many choices (provinces)" }]
            ] } },
          { hinh: "tin12-bai12/tin12-h12-2.svg", alt: "Hình dạng các phần tử của biểu mẫu", chu: { vi: "Hình 12.2. Các phần tử của biểu mẫu (mô phỏng)", en: "Figure 12.2. Form elements (simulated)" } }]
        ] }
      ],
      giang: [["checked ticks a box in advance; selected chooses an option in advance.", "checked đánh dấu sẵn; selected chọn sẵn một option."]],
      hoiGV: [["Write a Forgot password button.", "Viết nút Quên mật khẩu.", "<input type=\"button\" value=\"Quên mật khẩu\"> (thực tế thường là liên kết tới trang lấy lại mật khẩu)."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Kiểm tra biểu mẫu (Python)", en: "Checking a form (Python)" },
      khoi: [
        { p: { vi: "Mô tả các phần tử, cách nhau dấu ;: loại rồi các cặp thuộc tính=giá trị. Chương trình tìm label không khớp id, phần tử thiếu name, id trùng, nhóm radio đặt name khác nhau.", en: "Describe the elements, separated by ;: the kind, then attribute=value pairs. The program finds labels that match no id, elements without name, repeated ids and radio groups with different names." } },
        { py: "# Form checker: labels, ids, names and radio groups\nline = input(\"Elements (kind key=value ..., separated by ;): \")\nitems = []\nfor part in line.split(\";\"):\n    words = part.split()\n    if not words:\n        continue\n    attrs = dict(w.split(\"=\") for w in words[1:])\n    items.append((words[0], attrs))\nids = [a[\"id\"] for k, a in items if \"id\" in a]\nerrors = 0\nfor k, a in items:\n    if k == \"label\":\n        if a.get(\"for\") not in ids:\n            print(\"ERROR: label for=\" + a.get(\"for\", \"?\") + \" has no element with that id\")\n            errors += 1\n    elif k not in (\"submit\", \"button\", \"reset\") and \"name\" not in a:\n        print(\"WARNING:\", k, \"id=\" + a.get(\"id\", \"?\"), \"has no name, so its data is not sent\")\nfor i in set(ids):\n    if ids.count(i) > 1:\n        print(\"ERROR: id\", i, \"is used\", ids.count(i), \"times\")\n        errors += 1\nradio_names = [a.get(\"name\") for k, a in items if k == \"radio\"]\nif len(radio_names) > 1 and len(set(radio_names)) == len(radio_names):\n    print(\"WARNING: every radio has a different name, so all can be chosen. Give one group one name.\")\nsent = []\nfor k, a in items:\n    if \"name\" in a and a[\"name\"] not in sent and k != \"label\":\n        sent.append(a[\"name\"])\nprint(\"Data names sent:\", \", \".join(sent))\nprint(\"Errors:\", errors)", vao: "label for=hoten; text id=hoten name=hoten; label for=matkhau; password id=mk name=matkhau; radio id=nam name=gioitinh; radio id=nu name=gt; submit value=Gui" },
        { p: { vi: "Sửa hai lỗi rồi chạy lại cho tới khi hết lỗi.", en: "Fix the two problems and run it again until it is clean." } }
      ],
      giang: [["The label points to matkhau, but the id is mk.", "Nhãn trỏ tới matkhau nhưng id lại là mk."]],
      lenh: [["Describe your Task 2 form and check it.", "Mô tả biểu mẫu Nhiệm vụ 2 và kiểm tra."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Thực hành · Nhiệm vụ 1", en: "Period 2 · 3. Practice · Task 1" },
      tieu: { vi: "Biểu mẫu nhập thông tin món ăn", en: "A form for food fair dishes" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thông tin", en: "Field" }, { vi: "Phần tử", en: "Element" }],
            hang: [
              [{ vi: "Tên món", en: "Dish name" }, "text"],
              [{ vi: "Đơn giá", en: "Price" }, "number"],
              [{ vi: "Loại món", en: "Type" }, "select"],
              [{ vi: "Vị (cay, ngọt)", en: "Taste (spicy, sweet)" }, "checkbox"],
              [{ vi: "Mô tả", en: "Description" }, "textarea"],
              [{ vi: "Ảnh, nút lưu", en: "Photo, save button" }, "file, submit"]
            ] } }],
          [{ ma: "<form action=\"luu_mon_an.php\" method=\"post\">\n  <label for=\"tenmon\">Tên món:</label>\n  <input type=\"text\" id=\"tenmon\" name=\"tenmon\"><br><br>\n  <label for=\"gia\">Đơn giá (nghìn đồng):</label>\n  <input type=\"number\" id=\"gia\" name=\"gia\" min=\"0\"><br><br>\n  ...\n  <input type=\"submit\" value=\"Lưu món ăn\">\n</form>" },
          { p: { vi: "Lưu mon_an.html, thử nhập, nháy vào các nhãn.", en: "Save mon_an.html, try typing and click the labels." } }]
        ] }
      ],
      giang: [["Analyse first: which element fits each field?", "Phân tích trước: ô nào dùng phần tử nào?"]],
      lenh: [["Build the dish form.", "Tạo biểu mẫu món ăn."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Thực hành · Nhiệm vụ 2", en: "Period 2 · 3. Practice · Task 2" },
      tieu: { vi: "Biểu mẫu đăng kí môn thi tốt nghiệp", en: "A graduation exam registration form" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Tiêu đề h1; họ và tên, lớp: text; ngày sinh: date; giới tính: radio.", en: "Heading h1; name and class: text; date of birth: date; gender: radio." },
            { vi: "Môn lựa chọn: checkbox; nơi đăng kí dự thi: select; nút Đăng kí: submit.", en: "Optional subjects: checkbox; exam place: select; Register button: submit." },
            { vi: "Hai fieldset: Thông tin cá nhân và Môn thi, mỗi cái có legend.", en: "Two fieldsets: Personal information and Exam subjects, each with a legend." }
          ] },
          { p: { vi: "HTML không tự kiểm tra “chọn đúng 2 môn” (cần JavaScript hoặc máy chủ). Thêm required để bắt buộc nhập họ tên.", en: "HTML cannot check “choose exactly 2 subjects” (that needs JavaScript or the server). Add required to make the name compulsory." } }],
          [{ hinh: "tin12-bai12/tin12-h12-3.svg", alt: "Biểu mẫu đăng kí môn thi tốt nghiệp", chu: { vi: "Hình 12.3. Kết quả Nhiệm vụ 2 (mô phỏng)", en: "Figure 12.3. Task 2 result (simulated)" } }]
        ] }
      ],
      giang: [["Fieldsets group related fields and make long forms easier to read.", "fieldset nhóm các ô liên quan, giúp biểu mẫu dài dễ đọc."]],
      lenh: [["Build dang_ki_thi.html with two fieldsets.", "Tạo dang_ki_thi.html với hai fieldset."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Các radio cùng nhóm đặt name khác nhau: chọn được nhiều nút.", en: "Radios in one group with different names: many can be chosen." },
            { vi: "for của label không trùng id: nháy nhãn không có tác dụng.", en: "label for does not match the id: clicking the label does nothing." },
            { vi: "Viết thẻ đóng </input>: input là thẻ rỗng.", en: "Writing </input>: input is an empty tag." },
            { vi: "Phần tử nằm ngoài form hoặc thiếu name: không được gửi.", en: "Elements outside the form or without name: not sent." },
            { vi: "method=\"get\" cho biểu mẫu có mật khẩu: lộ mật khẩu trên thanh địa chỉ.", en: "method=\"get\" with a password: it shows in the address bar." }
          ] }],
          [{ p: { vi: "**Luyện tập:** với mỗi phần tử, kể ba ví dụ sử dụng.", en: "**Practice:** give three uses for each element." } },
          { bang: {
            dau: [{ vi: "Phần tử", en: "Element" }, { vi: "Ví dụ", en: "Examples" }],
            hang: [
              ["password", { vi: "Mật khẩu; nhập lại mật khẩu; mã PIN", en: "Password; repeat password; PIN" }],
              ["radio", { vi: "Giới tính; khối lớp; hình thức nộp học phí", en: "Gender; grade; payment method" }],
              ["checkbox", { vi: "Sở thích; môn học thêm; đồng ý điều khoản", en: "Hobbies; extra classes; agreeing to terms" }],
              ["select", { vi: "Tỉnh, thành phố; lớp; câu lạc bộ", en: "Province; class; club" }]
            ] } }]
        ] }
      ],
      giang: [["Most form bugs are names and ids.", "Phần lớn lỗi biểu mẫu nằm ở name và id."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Thuộc tính action của form dùng để làm gì?", en: "What is the action attribute for?" }, dap: { vi: "Chỉ trang trên máy chủ xử lí dữ liệu biểu mẫu.", en: "It names the server page that handles the form data." } },
          { cau: { vi: "Nêu một khác nhau giữa GET và POST.", en: "Give one difference between GET and POST." }, dap: { vi: "GET gắn dữ liệu vào URL; POST gửi trong thân yêu cầu.", en: "GET adds data to the URL; POST sends it in the body." } },
          { cau: { vi: "Phần tử nào tạo vùng nhập nhiều dòng?", en: "Which element makes a multi-line box?" }, chon: [{ vi: "input text", en: "input text" }, { vi: "textarea", en: "textarea" }, { vi: "select", en: "select" }], dung: 1, dap: { vi: "textarea.", en: "textarea." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Làm sao để hai nút radio chỉ chọn được một?", en: "How do you make two radios allow only one choice?" }, dap: { vi: "Đặt cùng name.", en: "Give them the same name." } },
          { cau: { vi: "Thẻ nào đặt tên cho một fieldset?", en: "Which tag names a fieldset?" }, dap: { vi: "legend.", en: "legend." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "FORM", hang: [
          { dap: "FIELDSET", vt: 0, goiY: { vi: "Khung nhóm các phần tử liên quan.", en: "A box that groups related elements." } },
          { dap: "POST", vt: 1, goiY: { vi: "Phương thức gửi không hiện dữ liệu trên địa chỉ.", en: "The method that hides data from the address." } },
          { dap: "TEXTAREA", vt: 5, goiY: { vi: "Vùng nhập nhiều dòng.", en: "A multi-line box." } },
          { dap: "SUBMIT", vt: 3, goiY: { vi: "Kiểu nút gửi dữ liệu.", en: "The type of the send button." } }
        ], loiKet: { vi: "FORM – biểu mẫu đưa dữ liệu từ người dùng tới máy chủ.", en: "FORM – it carries data from users to the server." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "<form action method>; GET gắn dữ liệu vào URL, POST gửi trong thân yêu cầu.", en: "<form action method>; GET adds data to the URL, POST sends it in the body." },
          { vi: "<label for=\"id\">; name là tên dữ liệu gửi đi; value là giá trị; input là thẻ rỗng.", en: "<label for=\"id\">; name is the data name; value is the value; input is an empty tag." },
          { vi: "radio: một trong nhóm cùng name; checkbox: nhiều; select/option; textarea; fieldset/legend.", en: "radio: one per same-name group; checkbox: many; select/option; textarea; fieldset/legend." }
        ] },
        { so: [
          { vi: "Vận dụng: tạo dang_ki_clb.html (đăng kí thành viên câu lạc bộ); thêm liên kết “Đăng kí” trong trang câu lạc bộ Bài 11 để biểu mẫu mở trong khung nội tuyến.", en: "Application: build dang_ki_clb.html (club sign-up); add a Register link on the Lesson 11 club page so the form opens in the inline frame." },
          { vi: "Làm đề luyện tập Bài 12 trên Góc Lý Tin.", en: "Do the Lesson 12 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 13. Khái niệm, vai trò của CSS.", en: "Prepare for Lesson 13. What CSS is and why we use it." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 13. Khái niệm, vai trò của CSS.", en: "See you in Lesson 13. What CSS is and why we use it." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["How can customers send their orders on the page?", "Khách gửi đơn đặt hàng trên trang bằng cách nào?", "With a form (dùng biểu mẫu)."]]}, "7": {"g": [["A form collects information from users, like a sign-up page.", "Biểu mẫu thu thập thông tin từ người dùng, như trang đăng kí."]], "t": [["form", "/fɔːm/", "biểu mẫu"], ["submit", "/səbˈmɪt/", "gửi"]]}, "8": {"g": [["GET puts the data in the URL; POST sends it hidden in the request.", "GET đưa dữ liệu vào URL; POST gửi ẩn trong yêu cầu."]], "q": [["Which method should a login form use? Why?", "Biểu mẫu đăng nhập nên dùng phương thức nào? Vì sao?", "POST, so the password is not shown in the URL."]], "t": [["method", "/ˈmeθəd/", "phương thức"], ["action", "/ˈækʃn/", "trang xử lí"]]}, "9": {"m": "Cho HS nhập cùng dữ liệu với GET để thấy dữ liệu nối vào URL sau dấu ?."}, "10": {"g": [["A label tells the user what to type in each box.", "Nhãn cho người dùng biết cần nhập gì ở mỗi ô."]], "t": [["input", "/ˈɪnpʊt/", "ô nhập"], ["placeholder", "/ˈpleɪshəʊldə/", "chữ gợi ý"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["Radio buttons let you choose one; checkboxes let you choose many.", "Nút radio cho chọn một; hộp kiểm cho chọn nhiều."]], "t": [["radio button", "/ˈreɪdiəʊ ˈbʌtn/", "nút chọn một"], ["checkbox", "/ˈtʃekbɒks/", "hộp kiểm"], ["drop-down list", "/ˈdrɒp daʊn lɪst/", "danh sách thả xuống"]], "q": [["Which element would you use to choose a class from 12A1 to 12A10?", "Dùng phần tử nào để chọn lớp từ 12A1 đến 12A10?", "select (danh sách thả xuống)."]]}, "13": {"m": "Cho HS cố tình đặt hai nút radio khác name để chương trình chỉ ra lỗi."}, "14": {"l": [["Choose the right element for each field in the table.", "Chọn phần tử phù hợp cho từng trường trong bảng."]]}, "15": {"l": [["Build the form and fill it in to test it.", "Tạo biểu mẫu và tự điền thử."]], "m": "Biểu mẫu chỉ để luyện; nhắc HS không điền thông tin cá nhân thật."}, "16": {"q": [["Why can you choose two genders at once?", "Vì sao chọn được hai giới tính cùng lúc?", "The radio buttons have different names (khác thuộc tính name)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between GET and POST?", "GET và POST khác nhau thế nào?", "GET adds data to the URL; POST sends it hidden."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
