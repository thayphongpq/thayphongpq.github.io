/* Bài giảng song ngữ – Tin học 10 – Bài 30. Kiểm thử và gỡ lỗi chương trình
   Bài TỰ SOẠN từ kế hoạch bài dạy (KHBD) của thầy Lâm Thế Phong và trang bài học tin-hoc/tin10-bai30.html.
   Bài này KHÔNG có PowerPoint gốc: mọi slide là slide tự dựng (không có pptx, ppt: N, dich).
   Thao tác gỡ lỗi trong phần mềm soạn thảo được mô tả bằng các bước lệnh và hình SVG tự vẽ (thư mục tin10-bai30/), không dùng video.
   Slide có `them: true` = phần thêm cho tiết dạy (trò chơi; có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai30",
  tieuDe: { vi: "Bài 30. Kiểm thử và gỡ lỗi chương trình", en: "Lesson 30. Testing and debugging programs" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Tin học 10 · Bài 30", en: "Computer Science 10 · Lesson 30" },
      tieu: { vi: "Kiểm thử và gỡ lỗi chương trình", en: "Testing and debugging programs" },
      khoi: [
        { p: { vi: "Tin học 10 · Kết nối tri thức", en: "Computer Science 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we have Lesson 30: testing and debugging programs.", "Hôm nay chúng ta học Bài 30: Kiểm thử và gỡ lỗi chương trình."],
        ["A program that runs without an error message can still be wrong. Today we learn how to find those hidden errors.", "Một chương trình chạy không báo lỗi vẫn có thể sai. Hôm nay chúng ta học cách tìm những lỗi ẩn đó."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 30, please.", "Các em mở sách đến Bài 30."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["testing", "/ˈtestɪŋ/", "kiểm thử"], ["debugging", "/ˌdiːˈbʌɡɪŋ/", "gỡ lỗi"], ["program", "/ˈprəʊɡræm/", "chương trình"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu", en: "Objectives" },
      tieu: { vi: "Sau bài này em sẽ", en: "After this lesson, you will" },
      khoi: [
        { ds: [
          { vi: "Biết được một vài phương pháp đơn giản kiểm thử chương trình.", en: "Know some simple methods to test a program." },
          { vi: "Biết được một vài cách gỡ lỗi đơn giản một chương trình.", en: "Know some simple ways to debug a program." }
        ] },
        { p: { vi: "Năng lực: tự chủ và tự học; giao tiếp và hợp tác; giải quyết vấn đề và sáng tạo. Phẩm chất: nghiêm túc, tập trung, tích cực, chủ động.", en: "Skills: self-study; communication and teamwork; problem solving and creativity. Attitudes: serious, focused, active." } }
      ],
      giang: [
        ["Let's look at the objectives of the lesson.", "Cùng xem mục tiêu của bài học."],
        ["First, we learn some simple methods to test a program.", "Thứ nhất, chúng ta tìm hiểu một vài phương pháp đơn giản để kiểm thử chương trình."],
        ["Second, we learn some simple ways to debug a program: printing values and using breakpoints.", "Thứ hai, chúng ta học vài cách gỡ lỗi đơn giản: in giá trị và dùng điểm dừng."]
      ],
      hoiGV: [["What does “debug” mean?", "“Debug” nghĩa là gì?", "To find and remove the errors in a program (tìm và sửa lỗi chương trình)."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["method", "/ˈmeθəd/", "phương pháp"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "DEBUG",
          hang: [
            { dap: "INDEX", vt: 2, goiY: { vi: "Lỗi IndexError xảy ra khi ___ (chỉ số) của danh sách vượt quá phạm vi.", en: "IndexError happens when the ___ of a list is out of range." } },
            { dap: "ERROR", vt: 0, goiY: { vi: "Từ tiếng Anh nghĩa là “lỗi”, có trong SyntaxError, NameError.", en: "The English word for “lỗi”. We see it in SyntaxError and NameError." } },
            { dap: "BOOL", vt: 0, goiY: { vi: "Kiểu dữ liệu lôgic, chỉ có hai giá trị True và False.", en: "The logical data type with only two values: True and False." } },
            { dap: "INPUT", vt: 3, goiY: { vi: "Lệnh nhập dữ liệu từ bàn phím.", en: "The command that reads data from the keyboard." } },
            { dap: "RANGE", vt: 3, goiY: { vi: "Hàm tạo dãy số, thường dùng với lệnh for: for i in ___(5).", en: "The function that makes a sequence of numbers, often used with for: for i in ___(5)." } }
          ],
          loiKet: { vi: "DEBUG – gỡ lỗi! Hôm nay chúng ta học cách kiểm thử (test) và gỡ lỗi (debug) chương trình.", en: "DEBUG! Today we learn how to test and debug programs." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["The rows are words from our Python lessons and from Lesson 29 about errors.", "Các hàng ngang là từ trong các bài Python và Bài 29 về lỗi chương trình."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "I-N-D-E-X…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "DEBUG – to find and fix errors (gỡ lỗi)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team two, it's your turn.", "Đến lượt đội hai."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["index", "/ˈɪndeks/", "chỉ số"], ["error", "/ˈerə(r)/", "lỗi"]],
      meo: "Ôn lại các lỗi ngoại lệ ở Bài 29 và một số lệnh Python, dẫn vào từ khóa DEBUG (gỡ lỗi). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm (+1 trả lời tiếng Việt, +2 tiếng Anh). Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Khởi động ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động", en: "Warm-up" },
      tieu: { vi: "Chạy không báo lỗi có phải là đúng?", en: "No error message – is the program correct?" },
      khoi: [
        { p: { vi: "Bài trước em đã biết lỗi ngoại lệ khi chạy chương trình Python. Tuy nhiên, chương trình chạy không có lỗi ngoại lệ (không bị dừng) thì **không có nghĩa** là chương trình không có lỗi. Các lỗi không tường minh này gọi là **bug**, chúng càng khó phát hiện và khó sửa.", en: "In the last lesson you learnt about exceptions in Python. But a program that runs without an exception (it does not stop) is **not always** correct. These hidden errors are called **bugs**. They are harder to find and to fix." } },
        { ds: [
          { vi: "Theo em, làm thế nào để kiểm tra (**test**) và gỡ lỗi (**debug**) một chương trình?", en: "How can we **test** and **debug** a program?" },
          { vi: "Môi trường lập trình có công cụ nào hỗ trợ việc đó không?", en: "Does the programming environment have any tools to help us?" }
        ], so: true }
      ],
      giang: [
        ["In Lesson 29 we saw error messages like NameError and ValueError.", "Ở Bài 29 chúng ta đã thấy các thông báo lỗi như NameError, ValueError."],
        ["But some programs run to the end and still give a wrong answer. We call these errors bugs.", "Nhưng có chương trình chạy đến hết mà vẫn cho kết quả sai. Ta gọi các lỗi đó là bug."],
        ["Think and discuss with your partner: how can we test and debug a program?", "Các em suy nghĩ và thảo luận với bạn bên cạnh: làm thế nào để kiểm thử và gỡ lỗi chương trình?"]
      ],
      hoiGV: [
        ["How can we test a program?", "Làm thế nào để kiểm thử một chương trình?", "Run it with many inputs whose correct outputs we already know, then compare (chạy với nhiều bộ dữ liệu đã biết kết quả đúng rồi so sánh)."],
        ["How can we debug a program?", "Làm thế nào để gỡ lỗi chương trình?", "Read the error message, print the values of variables, or stop the program at breakpoints (đọc mã lỗi, in giá trị biến, đặt điểm dừng)."],
        ["Does the programming environment have tools for this?", "Môi trường lập trình có công cụ hỗ trợ không?", "Yes, a debugger with breakpoints and a window that shows the variables (có trình gỡ lỗi với điểm dừng và bảng giá trị biến)."]
      ],
      lenh: [
        ["Work in pairs for two minutes.", "Các em làm việc theo cặp trong hai phút."],
        ["Who can share your ideas?", "Em nào chia sẻ ý kiến?"]
      ],
      tu: [["bug", "/bʌɡ/", "lỗi (ẩn) của chương trình"], ["test", "/test/", "kiểm tra, kiểm thử"], ["debug", "/ˌdiːˈbʌɡ/", "gỡ lỗi"], ["exception", "/ɪkˈsepʃn/", "ngoại lệ"]],
      meo: "Chưa cần học sinh trả lời đầy đủ; ghi nhanh các ý lên bảng rồi quay lại so sánh ở cuối mục 1. Có thể kể chuyện vui: từ “bug” (con bọ) được dùng cho lỗi máy tính từ thời máy tính còn dùng rơ-le."
    },

    /* ===== 4. Phần 1 – tổng quan ===== */
    {
      phut: 2,
      hd: { vi: "Phần 1", en: "Part 1" },
      tieu: { vi: "1. Một vài phương pháp kiểm thử chương trình", en: "1. Some methods to test a program" },
      khoi: [
        { p: { vi: "Có rất nhiều phương pháp và công cụ kiểm thử chương trình. Chúng không chỉ giúp **tìm ra lỗi** (bug) mà còn giúp **phòng ngừa, ngăn chặn** các lỗi phát sinh trong tương lai.", en: "There are many methods and tools to test a program. They help us **find bugs** and also **prevent** new bugs in the future." } },
        { ds: [
          { vi: "a) Quan sát mã lỗi Runtime và bắt lỗi ngoại lệ.", en: "a) Read runtime error messages and catch exceptions." },
          { vi: "b) Kiểm thử chương trình với các bộ dữ liệu test.", en: "b) Test the program with test cases." },
          { vi: "c) In các thông số (giá trị) trung gian.", en: "c) Print intermediate values." },
          { vi: "d) Sử dụng công cụ break point (điểm dừng).", en: "d) Use breakpoints." }
        ] },
        { p: { vi: "Nhiệm vụ nhóm: đọc SGK, thảo luận chức năng và tác dụng của từng phương pháp, công cụ trên.", en: "Group task: read the textbook and discuss what each method or tool does and how it helps." } }
      ],
      giang: [
        ["There are four methods in our textbook.", "Trong sách có bốn phương pháp."],
        ["Each group reads all four methods and discusses what each one does.", "Mỗi nhóm đọc cả bốn phương pháp và thảo luận tác dụng của từng phương pháp."],
        ["Then one member of each group will report.", "Sau đó mỗi nhóm cử một bạn báo cáo."]
      ],
      hoiGV: [["Which method do you think is the easiest? Why?", "Theo em phương pháp nào dễ dùng nhất? Vì sao?", "Printing intermediate values, because we only need the print() command (in giá trị trung gian, chỉ cần lệnh print())."]],
      lenh: [
        ["Work in groups of four.", "Các em làm việc nhóm bốn người."],
        ["You have five minutes.", "Các em có năm phút."],
        ["Group one, please report.", "Mời nhóm một báo cáo."]
      ],
      tu: [["runtime error", "/ˈrʌntaɪm ˈerə(r)/", "lỗi khi chạy chương trình"], ["test case", "/ˈtest keɪs/", "bộ (dữ liệu) test"], ["intermediate value", "/ˌɪntəˈmiːdiət ˈvæljuː/", "giá trị trung gian"], ["breakpoint", "/ˈbreɪkpɔɪnt/", "điểm dừng"]],
      meo: "Chia lớp 4 nhóm, mỗi nhóm thảo luận cả 4 mục nhưng được giao báo cáo kĩ một mục (a, b, c hoặc d). Các slide tiếp theo đi lần lượt từng mục để chính xác hoá."
    },

    /* ===== 5. 1a – mã lỗi Runtime ===== */
    {
      phut: 3,
      hd: { vi: "Phần 1 · Mục a", en: "Part 1 · Section a" },
      tieu: { vi: "a) Quan sát mã lỗi Runtime và bắt lỗi ngoại lệ", en: "a) Read runtime error messages" },
      khoi: [
        { p: { vi: "Nếu chương trình có lỗi Runtime (đang chạy thì bị dừng lại), cần quan sát **mã lỗi ngoại lệ** để biết **dòng lệnh** sinh ra lỗi. Từ đó phân tích, tìm và sửa lỗi.", en: "If the program has a runtime error (it stops while running), read the **exception message** to find the **line** that caused it. Then analyse, find and fix the error." } },
        { cot: [
          [{ py: "a = int(input(\"Nhập số bị chia a: \"))\nb = int(input(\"Nhập số chia b: \"))\nprint(\"Thương a / b =\", a / b)", vao: "7\n0",
             de: { vi: "Bấm Chạy với b = 0 và đọc thông báo lỗi.", en: "Run it with b = 0 and read the error message." } }],
          [{ kq: "Traceback (most recent call last):\n  File \"...\", line 3, in <module>\nZeroDivisionError: division by zero" },
           { ds: [
             { vi: "`ZeroDivisionError`: có phép chia cho 0.", en: "`ZeroDivisionError`: there is a division by zero." },
             { vi: "`line 3`: lỗi xảy ra ở dòng lệnh thứ 3.", en: "`line 3`: the error is on line 3." }
           ] }]
        ] }
      ],
      giang: [
        ["When a program stops with an error, don't panic. Read the message.", "Khi chương trình dừng vì lỗi, đừng lo. Hãy đọc thông báo."],
        ["The last line tells us the type of error. Here it is ZeroDivisionError: division by zero.", "Dòng cuối cho biết loại lỗi. Ở đây là ZeroDivisionError: chia cho 0."],
        ["The message also tells us the line number. Here it is line 3.", "Thông báo cũng cho biết số thứ tự dòng. Ở đây là dòng 3."]
      ],
      hoiGV: [
        ["Which line caused the error?", "Dòng nào gây ra lỗi?", "Line 3, the line with a / b (dòng 3)."],
        ["Why did the error happen?", "Vì sao xảy ra lỗi?", "Because b is 0 and we cannot divide by zero (vì b = 0, không chia được cho 0)."]
      ],
      lenh: [["Read the last line of the message aloud, please.", "Em đọc to dòng cuối của thông báo nhé."], ["Change b to 2 and run it again.", "Đổi b thành 2 rồi chạy lại."]],
      tu: [["error message", "/ˈerə ˈmesɪdʒ/", "thông báo lỗi"], ["line number", "/laɪn ˈnʌmbə(r)/", "số thứ tự dòng"], ["division by zero", "/dɪˈvɪʒn baɪ ˈzɪərəʊ/", "phép chia cho 0"], ["traceback", "/ˈtreɪsbæk/", "vết lỗi (thông báo lỗi chi tiết)"]],
      meo: "Tên tệp và cách hiển thị trong thông báo lỗi có thể khác nhau giữa các môi trường (trên trang web, IDLE, Thonny), nhưng dòng cuối (loại lỗi) và số dòng luôn có. Nhắc lại bảng lỗi ngoại lệ thường gặp ở Bài 29. Phần xử lí lỗi này sẽ làm kĩ ở Luyện tập 1."
    },

    /* ===== 6. 1b – bộ dữ liệu test ===== */
    {
      phut: 4,
      hd: { vi: "Phần 1 · Mục b", en: "Part 1 · Section b" },
      tieu: { vi: "b) Kiểm thử chương trình với các bộ dữ liệu test", en: "b) Testing a program with test cases" },
      khoi: [
        { p: { vi: "Mỗi **bộ test** gồm đầu vào tiêu biểu (phụ thuộc đặc thù bài toán) và **kết quả đầu ra đã biết trước**. Chạy chương trình rồi so sánh với kết quả đã biết.", en: "Each **test case** has a typical input (it depends on the problem) and an **expected output** that we already know. We run the program and compare." } },
        { ds: [
          { vi: "Cần có **nhiều bộ test** (theo các tiêu chí khác nhau như độ lớn, tính đa dạng của dữ liệu,...).", en: "Use **many test cases** (different sizes and different kinds of data)." },
          { vi: "Cần có **bộ test ngẫu nhiên**: sinh ngẫu nhiên đầu vào trong miền xác định làm tăng khả năng tìm ra lỗi.", en: "Use **random test cases**: random inputs inside the valid range make it more likely to find bugs." },
          { vi: "Cần có **bộ test ở vùng biên**: lỗi thường phát sinh tại vùng biên hoặc lân cận biên, kể cả khi n và các giá trị x1, x2, ..., xn rất lớn.", en: "Use **boundary test cases**: bugs often appear at or near the boundaries, including very large n and very large values x1, x2, ..., xn." }
        ] },
        { bang: {
          dau: [{ vi: "Miền dữ liệu vào", en: "Input range" }, { vi: "Các bộ test ở vùng biên", en: "Boundary test cases" }],
          hang: [
            [{ vi: "Cặp (x, y) với 0 ≤ x, y ≤ 1", en: "A pair (x, y) with 0 ≤ x, y ≤ 1" }, { vi: "(0; 0), (0; 1), (1; 0), (1; 1)", en: "(0; 0), (0; 1), (1; 0), (1; 1)" }],
            [{ vi: "Số nguyên n với 1 ≤ n ≤ 50", en: "An integer n with 1 ≤ n ≤ 50" }, { vi: "n = 1, n = 50 (lân cận biên: n = 2, n = 49)", en: "n = 1, n = 50 (near the boundary: n = 2, n = 49)" }]
          ]
        } }
      ],
      giang: [
        ["A test case is an input together with the correct output that we know before we run the program.", "Một bộ test là đầu vào cùng với kết quả đúng mà ta biết trước khi chạy chương trình."],
        ["One test case is not enough. We need many test cases, random test cases and boundary test cases.", "Một bộ test là chưa đủ. Cần nhiều bộ test, bộ test ngẫu nhiên và bộ test ở vùng biên."],
        ["Experience shows that bugs often hide at the boundaries.", "Thực tế cho thấy lỗi thường ẩn ở vùng biên."]
      ],
      hoiGV: [
        ["Why must we know the correct output before we test?", "Vì sao phải biết trước kết quả đúng?", "Without it, we cannot compare and cannot say whether the program is right (không có thì không so sánh được)."],
        ["The input is an integer from 1 to 100. What are the boundary test cases?", "Dữ liệu vào là số nguyên từ 1 đến 100. Bộ test vùng biên là gì?", "1 and 100, and maybe 2 and 99."]
      ],
      lenh: [["Give me an example, please.", "Em cho một ví dụ nhé."], ["Copy the table into your notebook.", "Các em chép bảng vào vở."]],
      tu: [["test case", "/ˈtest keɪs/", "bộ test"], ["expected output", "/ɪkˈspektɪd ˈaʊtpʊt/", "kết quả đúng biết trước"], ["random", "/ˈrændəm/", "ngẫu nhiên"], ["boundary", "/ˈbaʊndri/", "biên, vùng biên"]],
      meo: "Nhấn mạnh hai ý: (1) bộ test phải có kết quả đúng biết trước; (2) chạy đúng với một bộ test chưa chứng tỏ chương trình đúng. Ví dụ (x, y) trên miền 0 ≤ x, y ≤ 1 lấy từ SGK."
    },

    /* ===== 7. 1b – ví dụ bộ test: số ngày trong tháng ===== */
    {
      phut: 4,
      hd: { vi: "Phần 1 · Mục b", en: "Part 1 · Section b" },
      tieu: { vi: "Ví dụ: kiểm thử hàm tính số ngày của một tháng", en: "Example: testing a function that counts the days in a month" },
      khoi: [
        { bang: {
          dau: [{ vi: "Loại bộ test", en: "Kind of test case" }, { vi: "Ví dụ (tháng, năm)", en: "Example (month, year)" }, { vi: "Kết quả đúng", en: "Expected output" }],
          hang: [
            [{ vi: "Thường gặp", en: "Normal" }, { vi: "(1, 2025), (4, 2025)", en: "(1, 2025), (4, 2025)" }, { vi: "31, 30", en: "31, 30" }],
            [{ vi: "Vùng biên", en: "Boundary" }, { vi: "(12, 2025); tháng 2: (2, 2024), (2, 1900), (2, 2000)", en: "(12, 2025); February: (2, 2024), (2, 1900), (2, 2000)" }, { vi: "31; 29, 28, 29", en: "31; 29, 28, 29" }],
            [{ vi: "Dữ liệu sai", en: "Invalid input" }, { vi: "(13, 2025), (0, 2025)", en: "(13, 2025), (0, 2025)" }, { vi: "0 (báo tháng không hợp lệ)", en: "0 (an invalid month)" }]
          ]
        } },
        { py: "def so_ngay(thang, nam):\n    if thang == 2:\n        if (nam % 4 == 0 and nam % 100 != 0) or nam % 400 == 0:\n            return 29\n        return 28\n    if thang in [4, 6, 9, 11]:\n        return 30\n    return 31\n\n# Mỗi bộ test: [tháng, năm, kết quả đúng]; tháng sai thì kết quả đúng là 0\ntests = [[1, 2025, 31], [4, 2025, 30], [2, 2025, 28], [2, 2024, 29],\n         [2, 1900, 28], [2, 2000, 29], [12, 2025, 31], [13, 2025, 0], [0, 2025, 0]]\nfor t in tests:\n    kq = so_ngay(t[0], t[1])\n    if kq == t[2]:\n        print(\"Tháng\", t[0], \"năm\", t[1], \"→\", kq, \": đúng\")\n    else:\n        print(\"Tháng\", t[0], \"năm\", t[1], \"→\", kq, \": SAI, phải là\", t[2])",
          de: { vi: "Bấm Chạy: hai bộ test dữ liệu sai cho kết quả SAI – em sửa hàm để tháng không hợp lệ trả về 0.", en: "Click Run: the two invalid test cases fail. Fix the function so that an invalid month returns 0." } }
      ],
      giang: [
        ["Here is a function that counts the days in a month.", "Đây là một hàm tính số ngày của một tháng."],
        ["We prepare normal, boundary and invalid test cases, each with its expected output.", "Ta chuẩn bị bộ test thường gặp, vùng biên và dữ liệu sai, mỗi bộ có kết quả đúng biết trước."],
        ["The program checks each test case and prints right or wrong.", "Chương trình kiểm tra từng bộ test và in đúng hay sai."],
        ["All the normal and boundary cases pass, but months 13 and 0 fail. We found a bug!", "Các bộ thường gặp và vùng biên đều đúng, nhưng tháng 13 và tháng 0 sai. Ta đã tìm ra lỗi!"]
      ],
      hoiGV: [
        ["Why is February in the year 1900 a boundary case?", "Vì sao tháng 2 năm 1900 là bộ test vùng biên?", "1900 is divisible by 4 and by 100 but not by 400, so it is not a leap year; it has 28 days (năm 1900 không nhuận)."],
        ["How can we fix the function?", "Sửa hàm thế nào?", "Add at the start: if thang < 1 or thang > 12: return 0."]
      ],
      lenh: [["Run the code and tell me which tests fail.", "Các em chạy mã và cho biết bộ test nào sai."], ["Add one more test case of your own.", "Em thêm một bộ test của mình."]],
      tu: [["leap year", "/liːp jɪə(r)/", "năm nhuận"], ["invalid input", "/ɪnˈvælɪd ˈɪnpʊt/", "dữ liệu vào không hợp lệ"], ["pass / fail", "/pɑːs/ /feɪl/", "(bộ test) đạt / không đạt"]],
      meo: "Ví dụ “số ngày trong tháng” lấy từ phần tích hợp AI trong KHBD (Hoạt động 1); chương trình và các bộ test do người soạn tự viết. Lời giải sửa hàm: thêm dòng `if thang < 1 or thang > 12: return 0` ở đầu hàm rồi chạy lại, cả 9 bộ đều “đúng”."
    },

    /* ===== 8. 1b – dùng AI sinh bộ test (tích hợp NLS & AI) ===== */
    {
      phut: 3,
      hd: { vi: "Phần 1 · Mục b · Tích hợp AI", en: "Part 1 · Section b · Using AI" },
      tieu: { vi: "Dùng AI hỗ trợ sinh bộ test – rồi tự kiểm chứng", en: "Using AI to suggest test cases – then checking them" },
      khoi: [
        { p: { vi: "Nghĩ ra bộ test vùng biên đôi khi khó. Em có thể nhờ chatbot AI gợi ý, ví dụ câu lệnh (prompt):", en: "Finding boundary test cases is sometimes hard. You can ask an AI chatbot for ideas, for example with this prompt:" } },
        { p: { vi: "“Tôi đang viết chương trình Python kiểm tra một tháng có bao nhiêu ngày. Hãy sinh cho tôi 5 bộ dữ liệu test thông thường, 3 bộ dữ liệu test vùng biên và 2 bộ dữ liệu test lỗi (ngoại lệ).”", en: "“I am writing a Python program that checks how many days a month has. Please give me 5 normal test cases, 3 boundary test cases and 2 invalid (exception) test cases.”" } },
        { ds: [
          { vi: "Mô tả bài toán rõ ràng: đầu vào, đầu ra, miền giá trị.", en: "Describe the problem clearly: input, output and valid range." },
          { vi: "Kiểm chứng: các bộ test AI đưa ra có đủ đa dạng, có vùng biên (tháng 2 năm nhuận, tháng 13, tháng âm,...) không? Kết quả đúng AI ghi có thật sự đúng không?", en: "Check: are the AI test cases varied? Do they include boundaries (February in a leap year, month 13, a negative month, ...)? Are the expected outputs really correct?" },
          { vi: "Chạy chương trình của em với các bộ test đó, ghi lại vào vở bộ test nào phát hiện lỗi.", en: "Run your program with those test cases and write down which ones find a bug." }
        ], so: true },
        { ghiNho: [
          { vi: "AI giúp tạo bộ test nhanh, nhưng **con người** phải đánh giá bộ test đã phủ đủ các trường hợp của bài toán chưa.", en: "AI can make test cases quickly, but **people** must check whether they cover all the cases of the problem." }
        ] }
      ],
      giang: [
        ["Sometimes it is hard to think of boundary cases. An AI chatbot can give us ideas.", "Đôi khi khó nghĩ ra các trường hợp biên. Chatbot AI có thể gợi ý cho ta."],
        ["Write a clear prompt: say what the program does and what kinds of test cases you want.", "Viết prompt rõ ràng: nói chương trình làm gì và cần loại bộ test nào."],
        ["Don't trust the AI blindly. Check every expected output yourself.", "Đừng tin AI ngay. Tự kiểm tra từng kết quả đúng mà AI đưa ra."]
      ],
      hoiGV: [
        ["Is the AI always right about the expected output?", "AI có luôn đúng về kết quả mong đợi không?", "No. It can make mistakes, for example with leap years, so we must check (không, có thể sai, phải kiểm tra lại)."],
        ["Which AI test case is a boundary case?", "Bộ test nào AI đưa ra là bộ test vùng biên?", "Month 1, month 12, February in a leap year (tháng 1, tháng 12, tháng 2 năm nhuận)."]
      ],
      lenh: [["Type the prompt and read the answer carefully.", "Các em gõ prompt và đọc kĩ câu trả lời."], ["Write the test cases on your worksheet.", "Ghi các bộ test vào phiếu học tập."]],
      tu: [["prompt", "/prɒmpt/", "câu lệnh yêu cầu cho AI"], ["chatbot", "/ˈtʃætbɒt/", "chatbot, trợ lí trò chuyện"], ["verify", "/ˈverɪfaɪ/", "kiểm chứng"], ["cover", "/ˈkʌvə(r)/", "bao phủ, phủ đủ"]],
      meo: "Tích hợp NLS 3.1 và năng lực AI (NLc) theo KHBD. Nếu phòng máy không có mạng hoặc học sinh chưa đủ tuổi dùng chatbot, giáo viên chiếu sẵn một câu trả lời mẫu của AI để cả lớp nhận xét. Sản phẩm: bảng các bộ test (thường gặp, vùng biên, dữ liệu sai) ghi trong vở/phiếu."
    },

    /* ===== 9. 1c – in giá trị trung gian ===== */
    {
      phut: 3,
      hd: { vi: "Phần 1 · Mục c", en: "Part 1 · Section c" },
      tieu: { vi: "c) In các thông số trung gian", en: "c) Printing intermediate values" },
      khoi: [
        { p: { vi: "Bổ sung lệnh **print()** vào giữa các dòng lệnh để in ra các biến trung gian, qua đó kiểm tra quy trình hay thuật toán có đúng không.", en: "Add **print()** commands between the lines to show the intermediate variables. Then we can check whether the steps of the algorithm are correct." } },
        { p: { vi: "Đầu vào (x1, ..., xn) → biến trung gian (y1, ..., yk) → đầu ra (a1, ..., am): in cả ba nhóm giá trị với mỗi bộ test. Nếu kết quả cuối có lỗi thì sẽ dễ tìm ra lỗi đó.", en: "Input (x1, ..., xn) → intermediate variables (y1, ..., yk) → output (a1, ..., am): print all three groups for each test case. If the final result is wrong, the bug is easier to find." } },
        { cot: [
          [{ py: "t = 0\nfor x in [3, 5, 2]:\n    t = t + x\n    print(\"x =\", x, \"t =\", t)\nprint(\"Tổng:\", t)",
             de: { vi: "Dòng print() thứ nhất in giá trị trung gian sau mỗi vòng lặp.", en: "The first print() shows the intermediate values after each loop." } }],
          [{ kq: "x = 3 t = 3\nx = 5 t = 8\nx = 2 t = 10\nTổng: 10" }]
        ] }
      ],
      giang: [
        ["The simplest debugging tool is the print command.", "Công cụ gỡ lỗi đơn giản nhất là lệnh print."],
        ["We print the values of the variables in the middle of the program.", "Ta in giá trị các biến ở giữa chương trình."],
        ["Then we can see how the values change, step by step.", "Khi đó ta thấy các giá trị thay đổi thế nào, từng bước một."]
      ],
      hoiGV: [
        ["Before we run it, what lines will the program print?", "Trước khi chạy, chương trình sẽ in những dòng nào?", "x = 3 t = 3, x = 5 t = 8, x = 2 t = 10, then Tổng: 10."],
        ["What should we do with these extra print() lines after we fix the bug?", "Sửa xong lỗi thì làm gì với các lệnh print() thêm vào?", "Delete them or turn them into comments with # (xoá hoặc biến thành chú thích)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      tu: [["intermediate value", "/ˌɪntəˈmiːdiət ˈvæljuː/", "giá trị trung gian"], ["variable", "/ˈveəriəbl/", "biến"], ["step by step", "/step baɪ step/", "từng bước"]],
      meo: "Nhắc: lệnh print() thêm vào chỉ giúp tìm lỗi, không tự sửa lỗi; sửa xong thì xoá hoặc biến thành chú thích (#) để kết quả chương trình gọn gàng."
    },

    /* ===== 10. 1d – điểm dừng ===== */
    {
      phut: 3,
      hd: { vi: "Phần 1 · Mục d", en: "Part 1 · Section d" },
      tieu: { vi: "d) Sử dụng công cụ break point (điểm dừng)", en: "d) Using breakpoints" },
      khoi: [
        { p: { vi: "Công cụ break point cho phép tạo các **điểm dừng** bên trong chương trình. Khi chạy, chương trình **tạm dừng** tại các điểm dừng để người kiểm thử quan sát thông tin bên trong (giá trị các biến), qua đó kiểm tra tính đúng đắn của chương trình.", en: "A breakpoint tool lets us put **stopping points** inside the program. When it runs, the program **pauses** at each breakpoint, so the tester can look inside (the values of the variables) and check whether the program is correct." } },
        { p: { vi: "Trên thực tế, kết hợp điểm dừng với in giá trị trung gian sẽ kiểm thử hiệu quả hơn.", en: "In practice, using breakpoints together with printing intermediate values works better." } },
        { ghiNho: [
          { vi: "Sử dụng công cụ in các biến trung gian.", en: "Print the intermediate variables." },
          { vi: "Sử dụng công cụ sinh các bộ dữ liệu test.", en: "Use tools to make test cases." },
          { vi: "Sử dụng công cụ điểm dừng trong phần mềm soạn thảo lập trình.", en: "Use breakpoints in the code editor." },
          { vi: "Quan sát các mã lỗi của chương trình nếu phát sinh.", en: "Read the error messages if there are any." }
        ] }
      ],
      giang: [
        ["A breakpoint is like a pause button inside the program.", "Điểm dừng giống như nút tạm dừng đặt bên trong chương trình."],
        ["When the program reaches a breakpoint, it stops and shows us the values of the variables.", "Khi chương trình tới điểm dừng, nó dừng lại và cho ta xem giá trị các biến."],
        ["Let's remember the four methods.", "Cùng ghi nhớ bốn phương pháp."]
      ],
      hoiGV: [
        ["Does a breakpoint change the result of the program?", "Điểm dừng có làm thay đổi kết quả chương trình không?", "No, it only pauses the program (không, nó chỉ tạm dừng chương trình)."],
        ["Name the four methods in English.", "Kể tên bốn phương pháp bằng tiếng Anh.", "Read error messages, use test cases, print intermediate values, use breakpoints."]
      ],
      lenh: [["Let's read the four points together.", "Cả lớp cùng đọc bốn ý này."]],
      tu: [["breakpoint", "/ˈbreɪkpɔɪnt/", "điểm dừng"], ["pause", "/pɔːz/", "tạm dừng"], ["debugger", "/ˌdiːˈbʌɡə(r)/", "trình gỡ lỗi"], ["code editor", "/kəʊd ˈedɪtə(r)/", "phần mềm soạn thảo mã lệnh"]],
      meo: "Giáo viên chính xác hoá kiến thức sau phần báo cáo của các nhóm, gọi 1 học sinh nhắc lại bốn ý ghi nhớ. Cách đặt điểm dừng cụ thể sẽ học ở ví dụ minh hoạ (mục 2)."
    },

    /* ===== 11. Kiểm tra nhanh phần 1 ===== */
    {
      phut: 3,
      hd: { vi: "Kiểm tra nhanh", en: "Quick check" },
      tieu: { vi: "Kiểm tra nhanh: phương pháp kiểm thử", en: "Quick check: testing methods" },
      khoi: [
        { hoi: {
          cau: { vi: "Chương trình nhận số nguyên n với 1 ≤ n ≤ 50. Bộ test nào là bộ test ở vùng biên?", en: "A program reads an integer n with 1 ≤ n ≤ 50. Which test cases are boundary test cases?" },
          chon: [{ vi: "n = 25", en: "n = 25" }, { vi: "n = 1 và n = 50", en: "n = 1 and n = 50" }, { vi: "n = 7 và n = 13", en: "n = 7 and n = 13" }, { vi: "n = 30", en: "n = 30" }],
          dung: 1,
          giai: { vi: "Vùng biên là hai đầu của miền giá trị: 1 và 50 (có thể thêm lân cận biên 2 và 49).", en: "The boundaries are the two ends of the range: 1 and 50 (we can add 2 and 49 near the boundary)." }
        } },
        { hoi: {
          cau: { vi: "Công cụ nào cho chương trình tạm dừng để quan sát giá trị các biến?", en: "Which tool pauses the program so that we can see the values of the variables?" },
          chon: [{ vi: "Bộ test ngẫu nhiên", en: "Random test cases" }, { vi: "Điểm dừng (breakpoint)", en: "A breakpoint" }, { vi: "Mã lỗi ngoại lệ", en: "An exception message" }, { vi: "Lệnh input()", en: "The input() command" }],
          dung: 1,
          giai: { vi: "Điểm dừng làm chương trình tạm dừng tại dòng đã chọn và cho xem giá trị các biến.", en: "A breakpoint pauses the program at the chosen line and shows the values of the variables." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      hoiGV: [["Why is n = 25 not a boundary test case?", "Vì sao n = 25 không phải bộ test vùng biên?", "Because it is in the middle of the range, far from 1 and 50 (nằm giữa miền, xa hai đầu)."]],
      lenh: [["Hands up if you choose A.", "Em nào chọn A giơ tay."], ["Explain your answer, please.", "Em giải thích đáp án nhé."]],
      tu: [["range", "/reɪndʒ/", "miền (giá trị)"], ["boundary test case", "/ˈbaʊndri test keɪs/", "bộ test vùng biên"]]
    },

    /* ===== 12. Phần 2 – bài toán ƯCLN ===== */
    {
      phut: 3,
      hd: { vi: "Phần 2", en: "Part 2" },
      tieu: { vi: "2. Ví dụ minh hoạ: tính ƯCLN của m, n", en: "2. Example: the GCD of m and n" },
      khoi: [
        { p: { vi: "Nhập từ bàn phím hai số tự nhiên m, n, tính ƯCLN của hai số này. Gọi gcd(m, n) là ƯCLN của m, n. Thuật toán dựa trên:", en: "Read two natural numbers m and n from the keyboard and find their greatest common divisor (GCD). Let gcd(m, n) be the GCD of m and n. The algorithm uses these rules:" } },
        { cot: [
          [{ ds: [
            { vi: "gcd(m, m) = m.", en: "gcd(m, m) = m." },
            { vi: "Nếu n > m thì gcd(m, n) = gcd(m, n – m).", en: "If n > m, then gcd(m, n) = gcd(m, n – m)." },
            { vi: "Nếu n < m thì gcd(m, n) = gcd(m – n, n).", en: "If n < m, then gcd(m, n) = gcd(m – n, n)." }
          ], so: true },
           { p: { vi: "Phần chính là vòng lặp **while**, kết thúc khi m = n.", en: "The main part is a **while** loop. It ends when m = n." } }],
          [{ py: "# Tính ƯCLN của m, n\nm = int(input(\"Nhập số tự nhiên m: \"))\nn = int(input(\"Nhập số tự nhiên n: \"))\nwhile m != n:\n    if m < n:\n        n = n - m\n    else:\n        m = m - n\nprint(\"Đáp số:\", m)", vao: "20\n16",
             de: { vi: "Chỉ nhập số nguyên dương (số 0 hoặc số âm làm chương trình chạy mãi).", en: "Enter positive integers only (0 or a negative number makes the loop run forever)." } }]
        ] }
      ],
      giang: [
        ["Now let's look at an example from the textbook: the greatest common divisor.", "Bây giờ cùng xem ví dụ trong sách: ước chung lớn nhất."],
        ["The idea: subtract the smaller number from the bigger number until the two numbers are equal.", "Ý tưởng: lấy số lớn trừ số nhỏ cho đến khi hai số bằng nhau."],
        ["Let's run it with m equals 20 and n equals 16. The answer is 4.", "Chạy với m bằng 20, n bằng 16. Đáp số là 4."],
        ["But the answer alone does not show what happens inside the loop. We must test the while loop carefully.", "Nhưng chỉ nhìn đáp số thì không biết bên trong vòng lặp diễn ra thế nào. Ta cần kiểm tra kĩ vòng lặp while."]
      ],
      hoiGV: [
        ["What is the GCD of 12 and 18?", "ƯCLN của 12 và 18 là bao nhiêu?", "6."],
        ["When does the while loop stop?", "Khi nào vòng lặp while dừng?", "When m equals n (khi m = n)."]
      ],
      lenh: [["Change the input to 12 and 18, then run it again.", "Đổi dữ liệu vào thành 12 và 18 rồi chạy lại."]],
      tu: [["greatest common divisor (GCD)", "/ˈɡreɪtɪst ˈkɒmən dɪˈvaɪzə(r)/", "ước chung lớn nhất (ƯCLN)"], ["natural number", "/ˈnætʃrəl ˈnʌmbə(r)/", "số tự nhiên"], ["subtract", "/səbˈtrækt/", "trừ"]],
      meo: "Cảnh báo học sinh: ô chạy trên trang web sẽ treo nếu nhập 0 hoặc số âm (vòng lặp vô hạn) – đây chính là lỗi vùng biên sẽ phát hiện ở slide “Lỗi ở vùng biên”. Số thứ tự dòng 1–9 trong SGK ứng với 9 dòng của chương trình."
    },

    /* ===== 13. Cách 1 – in giá trị trung gian ===== */
    {
      phut: 4,
      hd: { vi: "Phần 2 · Cách 1", en: "Part 2 · Method 1" },
      tieu: { vi: "Cách 1: In ra các giá trị trung gian", en: "Method 1: Printing intermediate values" },
      khoi: [
        { p: { vi: "Bổ sung biến **k** (đếm số vòng lặp) và hai lệnh **print()** để in k, m, n.", en: "Add a variable **k** (it counts the loops) and two **print()** commands to show k, m and n." } },
        { cot: [
          [{ py: "# Tính ƯCLN của m, n\nm = int(input(\"Nhập số tự nhiên m: \"))\nn = int(input(\"Nhập số tự nhiên n: \"))\nk = 0\nwhile m != n:\n    k = k + 1\n    print(\"Vòng lặp\", k, \":\", m, n)\n    if m < n:\n        n = n - m\n    else:\n        m = m - n\nprint(\"Kết thúc vòng lặp:\", m, n)\nprint(\"Đáp số:\", m)", vao: "20\n16" }],
          [{ kq: "Nhập số tự nhiên m: 20\nNhập số tự nhiên n: 16\nVòng lặp 1 : 20 16\nVòng lặp 2 : 4 16\nVòng lặp 3 : 4 12\nVòng lặp 4 : 4 8\nKết thúc vòng lặp: 4 4\nĐáp số: 4" },
           { p: { vi: "Quan sát m, n thay đổi qua từng vòng để phát hiện lỗi (nếu có), hiểu lỗi và tìm cách sửa.", en: "Watch how m and n change in each loop to find a bug (if any), understand it and fix it." } }]
        ] }
      ],
      giang: [
        ["We add a counter k and print k, m and n at the start of each loop.", "Ta thêm biến đếm k và in k, m, n ở đầu mỗi vòng lặp."],
        ["Now we can see every step: 20 and 16, then 4 and 16, then 4 and 12, then 4 and 8.", "Bây giờ ta thấy từng bước: 20 và 16, rồi 4 và 16, rồi 4 và 12, rồi 4 và 8."],
        ["The loop ends when m and n are both 4.", "Vòng lặp kết thúc khi m và n đều bằng 4."]
      ],
      hoiGV: [
        ["How many times does the loop run for 20 and 16?", "Với 20 và 16 vòng lặp chạy mấy lần?", "Four times (4 lần)."],
        ["Why is there a space before the colon in “Vòng lặp 1 : 20 16”?", "Vì sao có dấu cách trước dấu hai chấm trong “Vòng lặp 1 : 20 16”?", "print puts a space between the values (print tự chèn dấu cách giữa các giá trị)."]
      ],
      lenh: [["Look at the output line by line.", "Các em xem kết quả từng dòng."], ["Try 12 and 18. Guess the lines first.", "Thử 12 và 18. Đoán các dòng trước."]],
      tu: [["counter", "/ˈkaʊntə(r)/", "biến đếm"], ["loop", "/luːp/", "vòng lặp"], ["output", "/ˈaʊtpʊt/", "kết quả đầu ra"]],
      meo: "Với 12 và 18: Vòng lặp 1 : 12 18, Vòng lặp 2 : 12 6, Kết thúc vòng lặp: 6 6, Đáp số: 6. Cho học sinh đoán trước rồi mới chạy."
    },

    /* ===== 14. Cách 2 – điểm dừng ===== */
    {
      phut: 4,
      hd: { vi: "Phần 2 · Cách 2", en: "Part 2 · Method 2" },
      tieu: { vi: "Cách 2: Dùng điểm dừng của phần mềm soạn thảo lập trình", en: "Method 2: Using a breakpoint in the code editor" },
      khoi: [
        { cot: [
          [{ hinh: "tin10-bai30/ide-diem-dung.svg", w: 760, h: 400,
             alt: "Mô phỏng phần mềm soạn thảo: chấm đỏ điểm dừng ở dòng 4 (while m != n), dòng 4 được tô vàng, bảng Variables hiện m = 20, n = 16",
             chu: { vi: "Mô phỏng: chương trình tạm dừng ở điểm dừng dòng 4.", en: "Simulation: the program pauses at the breakpoint on line 4." } }],
          [{ ds: [
            { vi: "Đặt điểm dừng: bấm vào lề trái cạnh số dòng **4** (dòng `while m != n:`) → xuất hiện chấm đỏ.", en: "Set a breakpoint: click the left margin next to line **4** (`while m != n:`) → a red dot appears." },
            { vi: "Chạy ở chế độ gỡ lỗi (**Debug**), nhập m = 20, n = 16.", en: "Run in **Debug** mode and enter m = 20, n = 16." },
            { vi: "Chương trình tạm dừng **trước** khi thực hiện dòng 4; bảng biến hiện m, n → ghi vào bảng theo dõi.", en: "The program pauses **before** line 4; the variables window shows m and n → write them in the trace table." },
            { vi: "Bấm **Continue / Go** (chạy tiếp): chương trình chạy đến khi lại tới dòng 4 thì dừng. Lặp lại cho tới khi chương trình kết thúc.", en: "Click **Continue / Go**: the program runs until it reaches line 4 again. Repeat until the program ends." }
          ], so: true }]
        ] }
      ],
      giang: [
        ["Now the second method: a breakpoint.", "Bây giờ là cách thứ hai: điểm dừng."],
        ["We put a breakpoint on line 4, where the while loop starts.", "Ta đặt điểm dừng ở dòng 4, nơi bắt đầu vòng lặp while."],
        ["We run the program in debug mode. It pauses before line 4 and shows m and n.", "Ta chạy chương trình ở chế độ gỡ lỗi. Nó tạm dừng trước dòng 4 và hiện m, n."],
        ["Then we click Continue. The program stops again at line 4 in the next loop.", "Sau đó bấm Continue. Chương trình lại dừng ở dòng 4 trong vòng lặp tiếp theo."]
      ],
      hoiGV: [
        ["Why do we put the breakpoint on line 4?", "Vì sao đặt điểm dừng ở dòng 4?", "It is where each new loop starts, so we can see m and n before every loop (đầu mỗi vòng lặp mới)."],
        ["What does the yellow line mean?", "Dòng tô vàng nghĩa là gì?", "It is the next line the program will run (dòng sắp được thực hiện)."]
      ],
      lenh: [["Look at the picture. Find the red dot.", "Các em nhìn hình. Tìm chấm đỏ."], ["Who can explain the four steps?", "Em nào giải thích bốn bước này?"]],
      tu: [["debug mode", "/ˌdiːˈbʌɡ məʊd/", "chế độ gỡ lỗi"], ["margin", "/ˈmɑːdʒɪn/", "lề"], ["continue", "/kənˈtɪnjuː/", "chạy tiếp"], ["step over", "/step ˈəʊvə(r)/", "chạy qua một dòng"]],
      meo: "Ô chạy Python trên trang web không có điểm dừng; hình chỉ là mô phỏng chung (tên nút có thể khác nhau ở từng phần mềm). Nếu phòng máy có IDLE hoặc Thonny, giáo viên làm mẫu trực tiếp theo slide tiếp theo."
    },

    /* ===== 15. Thao tác trong IDLE và Thonny ===== */
    {
      phut: 2,
      hd: { vi: "Phần 2 · Cách 2", en: "Part 2 · Method 2" },
      tieu: { vi: "Đặt điểm dừng trong IDLE và Thonny", en: "Breakpoints in IDLE and Thonny" },
      khoi: [
        { cot: [
          [{ p: { vi: "**IDLE** (đi kèm Python)", en: "**IDLE** (comes with Python)" } },
           { ds: [
             { vi: "Cửa sổ soạn thảo: bấm chuột phải vào dòng 4 → **Set Breakpoint** (dòng được tô vàng).", en: "In the editor: right-click line 4 → **Set Breakpoint** (the line turns yellow)." },
             { vi: "Cửa sổ Shell: **Debug → Debugger** (đánh dấu ô Locals để xem biến).", en: "In the Shell: **Debug → Debugger** (tick Locals to see the variables)." },
             { vi: "Quay lại cửa sổ soạn thảo: **Run → Run Module** (F5).", en: "Back in the editor: **Run → Run Module** (F5)." },
             { vi: "Trong cửa sổ Debug Control: bấm **Go** để chạy tới điểm dừng; **Step / Over** để chạy từng dòng; **Quit** để dừng.", en: "In Debug Control: click **Go** to run to the breakpoint; **Step / Over** to run line by line; **Quit** to stop." }
           ], so: true }],
          [{ p: { vi: "**Thonny**", en: "**Thonny**" } },
           { ds: [
             { vi: "Bấm vào cột số dòng cạnh dòng 4 → xuất hiện chấm đỏ.", en: "Click the line-number column next to line 4 → a red dot appears." },
             { vi: "**Run → Debug current script** (Ctrl+F5).", en: "**Run → Debug current script** (Ctrl+F5)." },
             { vi: "Xem biến ở **View → Variables**.", en: "See the variables in **View → Variables**." },
             { vi: "**Resume** (F8) để chạy tới điểm dừng tiếp theo; **Step over** (F6) để chạy từng dòng.", en: "**Resume** (F8) runs to the next breakpoint; **Step over** (F6) runs line by line." }
           ], so: true }]
        ] }
      ],
      giang: [
        ["Different editors have different buttons, but the idea is the same.", "Mỗi phần mềm có nút khác nhau, nhưng ý tưởng giống nhau."],
        ["First set the breakpoint, then start debugging, then look at the variables, then continue.", "Đầu tiên đặt điểm dừng, rồi bắt đầu gỡ lỗi, rồi xem biến, rồi chạy tiếp."],
        ["Step over runs only one line, so we can follow the program very slowly.", "Step over chỉ chạy một dòng, nên ta theo dõi chương trình rất chậm."]
      ],
      hoiGV: [
        ["What is the difference between Continue and Step over?", "Continue và Step over khác nhau thế nào?", "Continue runs to the next breakpoint; Step over runs only one line (chạy tới điểm dừng tiếp / chạy một dòng)."]
      ],
      lenh: [["Open the editor on your computer.", "Các em mở phần mềm soạn thảo trên máy."], ["Set a breakpoint on line 4.", "Đặt điểm dừng ở dòng 4."], ["Raise your hand if the program stops.", "Em nào thấy chương trình dừng thì giơ tay."]],
      tu: [["set a breakpoint", "/set ə ˈbreɪkpɔɪnt/", "đặt điểm dừng"], ["resume", "/rɪˈzjuːm/", "tiếp tục"], ["right-click", "/ˌraɪt ˈklɪk/", "bấm chuột phải"]],
      meo: "Tên menu và phím tắt theo các bản IDLE, Thonny phổ biến hiện nay; nếu máy trường dùng bản khác, giáo viên kiểm tra trước. Có thể bỏ qua slide này nếu phòng máy không cài các phần mềm đó, chuyển sang “Giả lập điểm dừng bằng print()”."
    },

    /* ===== 16. Bảng theo dõi ===== */
    {
      phut: 3,
      hd: { vi: "Phần 2 · Cách 2", en: "Part 2 · Method 2" },
      tieu: { vi: "Bảng theo dõi giá trị m, n qua các lần dừng", en: "The trace table of m and n" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Vòng lặp", en: "Loop" }, { vi: "m", en: "m" }, { vi: "n", en: "n" }, { vi: "Kết quả", en: "Result" }],
            hang: [
              [{ vi: "1", en: "1" }, { vi: "20", en: "20" }, { vi: "16", en: "16" }, { vi: "–", en: "–" }],
              [{ vi: "2", en: "2" }, { vi: "4", en: "4" }, { vi: "16", en: "16" }, { vi: "–", en: "–" }],
              [{ vi: "3", en: "3" }, { vi: "4", en: "4" }, { vi: "12", en: "12" }, { vi: "–", en: "–" }],
              [{ vi: "4", en: "4" }, { vi: "4", en: "4" }, { vi: "8", en: "8" }, { vi: "–", en: "–" }],
              [{ vi: "Kết thúc lặp", en: "End of loop" }, { vi: "4", en: "4" }, { vi: "4", en: "4" }, { vi: "4", en: "4" }]
            ]
          } }],
          [{ hinh: "tin10-bai30/theo-doi-bien.svg", w: 760, h: 270,
             alt: "Năm lần dừng ở dòng 4: (20, 16), (4, 16), (4, 12), (4, 8), (4, 4); lần thứ năm điều kiện m != n sai nên vòng lặp kết thúc",
             chu: { vi: "Chương trình dừng 5 lần ở dòng 4: 4 vòng lặp + lần kiểm tra cuối khi m = n = 4.", en: "The program stops 5 times at line 4: 4 loops + the last check when m = n = 4." } }]
        ] },
        { p: { vi: "Khi kết thúc vòng lặp, kết quả chương trình chính là giá trị m. Cả hai cách (in giá trị trung gian và điểm dừng) đều hiệu quả.", en: "When the loop ends, the result is the value of m. Both methods (printing intermediate values and breakpoints) work well." } }
      ],
      giang: [
        ["Every time the program stops, we write m and n in the table.", "Mỗi lần chương trình dừng, ta ghi m và n vào bảng."],
        ["The program also stops the last time, when m and n are both 4. Then the condition is false and the loop ends.", "Chương trình còn dừng lần cuối khi m và n đều bằng 4. Lúc đó điều kiện sai nên vòng lặp kết thúc."],
        ["So there are five stops: four loops plus the final check.", "Vậy có năm lần dừng: bốn vòng lặp cộng lần kiểm tra cuối."]
      ],
      hoiGV: [
        ["Which value changes at each stop?", "Ở mỗi lần dừng, giá trị nào thay đổi?", "First m changes from 20 to 4, then n changes: 16, 12, 8, 4."],
        ["Compare this table with the output of Method 1. Are they the same?", "So sánh bảng này với kết quả của Cách 1. Có giống nhau không?", "Yes, the values are the same (giống nhau)."]
      ],
      lenh: [["Copy the trace table into your notebook.", "Các em chép bảng theo dõi vào vở."]],
      tu: [["trace table", "/treɪs ˈteɪbl/", "bảng theo dõi (giá trị biến)"], ["condition", "/kənˈdɪʃn/", "điều kiện"], ["stop", "/stɒp/", "lần dừng; dừng"]]
    },

    /* ===== 17. Giả lập điểm dừng bằng print ===== */
    {
      phut: 3,
      hd: { vi: "Phần 2 · Cách 2", en: "Part 2 · Method 2" },
      tieu: { vi: "Không có điểm dừng? Giả lập bằng print()", en: "No breakpoints? Simulate them with print()" },
      khoi: [
        { p: { vi: "Đặt lệnh print() ở đúng những chỗ chương trình “đi qua” dòng while: một lần ngay trước vòng lặp và một lần ở cuối thân vòng lặp. Mỗi dòng in ra là một “lần dừng”.", en: "Put print() where the program “passes” the while line: once just before the loop and once at the end of the loop body. Each printed line is one “stop”." } },
        { cot: [
          [{ py: "# In m, n mỗi lần chương trình tới dòng while (thay cho điểm dừng)\nm = int(input(\"Nhập số tự nhiên m: \"))\nn = int(input(\"Nhập số tự nhiên n: \"))\nlan = 1\nprint(\"Dừng lần\", lan, \": m =\", m, \"n =\", n)\nwhile m != n:\n    if m < n:\n        n = n - m\n    else:\n        m = m - n\n    lan = lan + 1\n    print(\"Dừng lần\", lan, \": m =\", m, \"n =\", n)\nprint(\"Đáp số:\", m)", vao: "20\n16" }],
          [{ kq: "Nhập số tự nhiên m: 20\nNhập số tự nhiên n: 16\nDừng lần 1 : m = 20 n = 16\nDừng lần 2 : m = 4 n = 16\nDừng lần 3 : m = 4 n = 12\nDừng lần 4 : m = 4 n = 8\nDừng lần 5 : m = 4 n = 4\nĐáp số: 4" },
           { p: { vi: "Đổi dữ liệu vào thành 12 và 18: tự lập bảng theo dõi trước khi bấm Chạy.", en: "Change the input to 12 and 18: make your own trace table before you click Run." } }]
        ] }
      ],
      giang: [
        ["Our web page has no breakpoint tool, but we can simulate it with print.", "Trang web không có công cụ điểm dừng, nhưng ta có thể giả lập bằng print."],
        ["Each printed line is like one stop at line 4.", "Mỗi dòng in ra giống một lần dừng ở dòng 4."],
        ["Compare the output with the trace table. They match.", "So sánh kết quả với bảng theo dõi. Chúng khớp nhau."]
      ],
      hoiGV: [["For 12 and 18, how many stops are there?", "Với 12 và 18 có bao nhiêu lần dừng?", "Three stops: (12, 18), (12, 6), (6, 6); the answer is 6."]],
      lenh: [["Make the trace table first, then run the code.", "Lập bảng theo dõi trước rồi mới chạy."]],
      tu: [["simulate", "/ˈsɪmjuleɪt/", "giả lập, mô phỏng"], ["loop body", "/luːp ˈbɒdi/", "thân vòng lặp"]]
    },

    /* ===== 18. Kiểm thử ƯCLN với nhiều bộ test ===== */
    {
      phut: 4,
      hd: { vi: "Phần 2 · Kiểm thử", en: "Part 2 · Testing" },
      tieu: { vi: "Kiểm thử chương trình ƯCLN với nhiều bộ test", en: "Testing the GCD program with many test cases" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Bộ test (m, n)", en: "Test case (m, n)" }, { vi: "Kết quả đúng", en: "Expected" }, { vi: "Vì sao chọn", en: "Why" }],
            hang: [
              [{ vi: "(20, 16)", en: "(20, 16)" }, { vi: "4", en: "4" }, { vi: "Thường gặp (ví dụ SGK)", en: "Normal (textbook example)" }],
              [{ vi: "(36, 24)", en: "(36, 24)" }, { vi: "12", en: "12" }, { vi: "Thường gặp, m > n", en: "Normal, m > n" }],
              [{ vi: "(17, 5)", en: "(17, 5)" }, { vi: "1", en: "1" }, { vi: "Nguyên tố cùng nhau", en: "Coprime numbers" }],
              [{ vi: "(7, 7)", en: "(7, 7)" }, { vi: "7", en: "7" }, { vi: "Biên: m = n, không lặp lần nào", en: "Boundary: m = n, no loops" }],
              [{ vi: "(1, 100)", en: "(1, 100)" }, { vi: "1", en: "1" }, { vi: "Biên: số 1, lặp 99 vòng", en: "Boundary: 1, 99 loops" }],
              [{ vi: "(0, 5)", en: "(0, 5)" }, { vi: "5", en: "5" }, { vi: "Biên: số 0 – chạy mãi!", en: "Boundary: 0 – runs forever!" }]
            ]
          } }],
          [{ py: "# Mỗi bộ test: [m, n, kết quả đúng]\ntests = [[20, 16, 4], [7, 7, 7], [1, 100, 1], [17, 5, 1], [36, 24, 12]]\nfor t in tests:\n    m = t[0]\n    n = t[1]\n    while m != n:\n        if m < n:\n            n = n - m\n        else:\n            m = m - n\n    if m == t[2]:\n        print(\"Test\", t[0], t[1], \"→\", m, \": đúng\")\n    else:\n        print(\"Test\", t[0], t[1], \"→\", m, \": SAI, phải là\", t[2])",
             de: { vi: "Thêm bộ test của em vào danh sách tests (chỉ số nguyên dương).", en: "Add your own test cases to the list tests (positive integers only)." } }]
        ] }
      ],
      giang: [
        ["Now we apply section 1b: we prepare many test cases with known answers.", "Bây giờ áp dụng mục 1b: chuẩn bị nhiều bộ test đã biết kết quả."],
        ["The program checks all the test cases at once and prints right or wrong.", "Chương trình kiểm tra tất cả các bộ test cùng lúc và in đúng hay sai."],
        ["All five tests pass. But look at the last row of the table: (0, 5).", "Cả năm bộ test đều đúng. Nhưng hãy nhìn hàng cuối của bảng: (0, 5)."]
      ],
      hoiGV: [
        ["Why is (7, 7) a boundary case?", "Vì sao (7, 7) là bộ test vùng biên?", "Because m = n, so the loop does not run at all (vòng lặp không chạy lần nào)."],
        ["Why is (17, 5) a useful test?", "Vì sao (17, 5) là bộ test có ích?", "The two numbers are coprime, so the answer is 1 (hai số nguyên tố cùng nhau)."]
      ],
      lenh: [["Add one test case to the list and run again.", "Thêm một bộ test vào danh sách rồi chạy lại."]],
      tu: [["coprime", "/ˈkəʊpraɪm/", "nguyên tố cùng nhau"], ["known answer", "/nəʊn ˈɑːnsə(r)/", "kết quả đã biết"], ["list", "/lɪst/", "danh sách"]],
      meo: "Không thêm bộ (0, 5) hay số âm vào danh sách tests trong ô chạy: vòng lặp vô hạn sẽ làm treo trang. Bộ (0, 5) được xem riêng ở slide sau với giới hạn số vòng lặp."
    },

    /* ===== 19. Lỗi ở vùng biên (0, 5) ===== */
    {
      phut: 3,
      hd: { vi: "Phần 2 · Kiểm thử", en: "Part 2 · Testing" },
      tieu: { vi: "Dùng print() tìm lỗi ở vùng biên (m = 0, n = 5)", en: "Using print() to find a boundary bug (m = 0, n = 5)" },
      khoi: [
        { cot: [
          [{ py: "m = 0\nn = 5\nk = 0\nwhile m != n and k < 5:   # chỉ cho lặp tối đa 5 vòng để quan sát\n    k = k + 1\n    print(\"Vòng lặp\", k, \":\", m, n)\n    if m < n:\n        n = n - m\n    else:\n        m = m - n",
             de: { vi: "Điều kiện k < 5 chỉ để quan sát, tránh lặp mãi.", en: "The condition k < 5 is only for watching, so the loop cannot run forever." } }],
          [{ kq: "Vòng lặp 1 : 0 5\nVòng lặp 2 : 0 5\nVòng lặp 3 : 0 5\nVòng lặp 4 : 0 5\nVòng lặp 5 : 0 5" }]
        ] },
        { p: { vi: "m = 0 < n nên n = n – m = 5 – 0 = 5: m, n **không bao giờ thay đổi**, điều kiện m != n luôn đúng → vòng lặp chạy mãi. Bộ test thường gặp không phát hiện được lỗi này.", en: "m = 0 < n, so n = n – m = 5 – 0 = 5: m and n **never change**, the condition m != n is always true → the loop runs forever. Normal test cases cannot find this bug." } },
        { p: { vi: "Cách sửa đơn giản: kiểm tra dữ liệu vào, chỉ tính khi m > 0 và n > 0 (nếu một số bằng 0 thì ƯCLN là số còn lại).", en: "A simple fix: check the input and only calculate when m > 0 and n > 0 (if one number is 0, the GCD is the other number)." } }
      ],
      giang: [
        ["Let's test the boundary case m equals 0.", "Cùng kiểm thử trường hợp biên m bằng 0."],
        ["We print m and n in each loop. They are always 0 and 5. Nothing changes!", "Ta in m, n trong mỗi vòng. Chúng luôn là 0 và 5. Không có gì thay đổi!"],
        ["This is an infinite loop. The print command helped us see why.", "Đây là vòng lặp vô hạn. Lệnh print giúp ta thấy nguyên nhân."]
      ],
      hoiGV: [
        ["Why do m and n never change?", "Vì sao m, n không bao giờ thay đổi?", "Because we subtract 0: n – 0 = n (vì trừ đi 0)."],
        ["How can we fix the program?", "Sửa chương trình thế nào?", "Check the input first: only run the loop when m > 0 and n > 0."]
      ],
      lenh: [["Look at the values. What do you notice?", "Nhìn các giá trị. Em nhận thấy gì?"]],
      tu: [["infinite loop", "/ˈɪnfɪnət luːp/", "vòng lặp vô hạn"], ["fix", "/fɪks/", "sửa (lỗi)"], ["always true", "/ˈɔːlweɪz truː/", "luôn đúng"]],
      meo: "Bộ test (0, 5) và đoạn mã có giới hạn k < 5 lấy từ trang bài học trên web (không có trong KHBD). Đây là ví dụ rõ nhất cho ý “lỗi thường nằm ở vùng biên”."
    },

    /* ===== 20. AI hỗ trợ chẩn đoán lỗi – tích hợp NLS & AI ===== */
    {
      phut: 3,
      hd: { vi: "Phần 2 · Tích hợp AI", en: "Part 2 · Using AI" },
      tieu: { vi: "Nhờ AI chẩn đoán lỗi – rồi kiểm chứng bằng print() hoặc điểm dừng", en: "Asking AI about an error – then checking with print() or a breakpoint" },
      khoi: [
        { cot: [
          [{ py: "# Tính ƯCLN của m, n – có lỗi ở dòng cuối\nm = int(input(\"Nhập số tự nhiên m: \"))\nn = int(input(\"Nhập số tự nhiên n: \"))\nwhile m != n:\n    if m < n:\n        n = n - m\n    else:\n        m = m - n\nprint(\"Đáp số:\", M)", vao: "20\n16",
             de: { vi: "Chạy và đọc thông báo lỗi NameError.", en: "Run it and read the NameError message." } }],
          [{ ds: [
            { vi: "Đọc mã lỗi: `NameError: name 'M' is not defined` ở dòng 9.", en: "Read the message: `NameError: name 'M' is not defined` on line 9." },
            { vi: "Hỏi AI: dán **chỉ đoạn mã** và thông báo lỗi, hỏi nguyên nhân.", en: "Ask the AI: paste **only the code** and the error message, and ask for the cause." },
            { vi: "So sánh lời giải thích của AI với cách gỡ lỗi thủ công: in `m, n` trước dòng 9 hoặc đặt điểm dừng ở dòng 9 để thấy chỉ có biến `m`, không có `M`.", en: "Compare the AI explanation with manual debugging: print `m, n` before line 9 or set a breakpoint on line 9 to see that there is only `m`, not `M`." },
            { vi: "Sửa `M` thành `m` rồi chạy lại.", en: "Change `M` to `m` and run again." }
          ], so: true }]
        ] },
        { ghiNho: [
          { vi: "AI là **trợ lí** phân tích lỗi; em không phụ thuộc hoàn toàn vào AI mà phải tự kiểm chứng bằng print() hoặc điểm dừng.", en: "AI is an **assistant** that helps explain errors. Don't depend on it completely: check it yourself with print() or a breakpoint." }
        ] }
      ],
      giang: [
        ["This program has a NameError on the last line.", "Chương trình này có lỗi NameError ở dòng cuối."],
        ["An AI chatbot can explain the error, but we must check its answer ourselves.", "Chatbot AI có thể giải thích lỗi, nhưng ta phải tự kiểm chứng câu trả lời."],
        ["Python is case-sensitive: M and m are different names.", "Python phân biệt chữ hoa, chữ thường: M và m là hai tên khác nhau."]
      ],
      hoiGV: [
        ["What does NameError mean?", "NameError nghĩa là gì?", "We use a name that has not been defined (dùng tên chưa được định nghĩa)."],
        ["How can you prove that the AI is right?", "Làm sao chứng minh AI nói đúng?", "Print the variables or use a breakpoint and look at the variables window: there is m but no M."]
      ],
      lenh: [["Run the code and read the message.", "Chạy mã và đọc thông báo."], ["Don't type your name or your class into the chatbot.", "Không gõ tên hay lớp của em vào chatbot."]],
      tu: [["case-sensitive", "/ˌkeɪs ˈsensətɪv/", "phân biệt chữ hoa, chữ thường"], ["defined", "/dɪˈfaɪnd/", "đã được định nghĩa"], ["assistant", "/əˈsɪstənt/", "trợ lí"]],
      meo: "Tích hợp NLS 5.3 và năng lực AI (NLa) theo KHBD Hoạt động 2. Đoạn mã có lỗi NameError do người soạn tự đặt dựa trên chương trình ƯCLN. Thông báo lỗi trên máy có thể kèm gợi ý “Did you mean: 'm'?” tuỳ phiên bản Python. Sản phẩm: lời giải thích của AI + bảng theo dõi/lệnh print chứng minh nhận định đó."
    },

    /* ===== 21. Kiểm tra nhanh phần 2 ===== */
    {
      phut: 3,
      hd: { vi: "Kiểm tra nhanh", en: "Quick check" },
      tieu: { vi: "Kiểm tra nhanh: gỡ lỗi", en: "Quick check: debugging" },
      khoi: [
        { hoi: {
          cau: { vi: "Chương trình ƯCLN, nhập m = 9, n = 6, điểm dừng ở dòng 4. Chương trình dừng ở đó mấy lần?", en: "In the GCD program, enter m = 9, n = 6 with a breakpoint on line 4. How many times does the program stop there?" },
          chon: [{ vi: "2 lần", en: "2 times" }, { vi: "3 lần", en: "3 times" }, { vi: "4 lần", en: "4 times" }, { vi: "6 lần", en: "6 times" }],
          dung: 1,
          giai: { vi: "(9, 6) → (3, 6) → (3, 3): 2 vòng lặp + lần kiểm tra cuối khi m = n = 3. Kết quả 3.", en: "(9, 6) → (3, 6) → (3, 3): 2 loops + the last check when m = n = 3. The answer is 3." }
        } },
        { ma: "def nho_nhat(A):\n    m = 0\n    for x in A:\n        if x < m:\n            m = x\n    return m" },
        { hoi: {
          cau: { vi: "Hàm nho_nhat dùng để tìm số nhỏ nhất của danh sách A. Bộ test nào giúp phát hiện hàm có lỗi?", en: "The function nho_nhat should find the smallest number in the list A. Which test case shows that it has a bug?" },
          chon: [{ vi: "[3, 9, 4]", en: "[3, 9, 4]" }, { vi: "[-5, -2, -8]", en: "[-5, -2, -8]" }, { vi: "Cả hai bộ", en: "Both" }, { vi: "Không bộ nào", en: "Neither" }],
          dung: 0,
          giai: { vi: "Với [3, 9, 4] kết quả đúng là 3 nhưng hàm trả về 0 (m ban đầu bằng 0). Bộ [-5, -2, -8] cho đúng -8 nên không phát hiện được. Sửa: gán m = A[0].", en: "For [3, 9, 4] the right answer is 3, but the function returns 0 (m starts at 0). [-5, -2, -8] gives the right answer -8, so it cannot find the bug. Fix: set m = A[0]." }
        } }
      ],
      giang: [["Let's check what you have learned. Make a trace table in your head.", "Cùng kiểm tra lại kiến thức. Các em lập bảng theo dõi trong đầu."]],
      hoiGV: [["Why does the test [-5, -2, -8] not find the bug?", "Vì sao bộ [-5, -2, -8] không phát hiện được lỗi?", "All the numbers are smaller than 0, so the wrong start value 0 does not matter (mọi số đều nhỏ hơn 0)."]],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh một phút."]],
      tu: [["smallest", "/ˈsmɔːlɪst/", "nhỏ nhất"], ["start value", "/stɑːt ˈvæljuː/", "giá trị ban đầu"]],
      meo: "Hai câu hỏi lấy từ phần “Tự kiểm tra nhanh” trên trang bài học. Câu 2 cho thấy chọn bộ test quan trọng: bộ test “xấu” có thể bỏ sót lỗi."
    },

    /* ===== 22. Luyện tập 1 ===== */
    {
      phut: 3,
      hd: { vi: "Luyện tập", en: "Practice" },
      tieu: { vi: "Luyện tập 1: lỗi ZeroDivisionError", en: "Practice 1: the ZeroDivisionError" },
      khoi: [
        { p: { vi: "Chương trình của em khi chạy phát sinh lỗi ngoại lệ **ZeroDivisionError**. Đó là lỗi gì và em sẽ xử lí lỗi này như thế nào?", en: "Your program stops with a **ZeroDivisionError**. What is this error and how will you deal with it?" } },
        { hoi: {
          cau: { vi: "ZeroDivisionError là lỗi gì?", en: "What is a ZeroDivisionError?" },
          chon: [{ vi: "Phép chia (/, // hoặc %) có số chia bằng 0", en: "A division (/, // or %) by zero" }, { vi: "Nhập sai kiểu dữ liệu", en: "A wrong data type in the input" }, { vi: "Chỉ số vượt quá phạm vi danh sách", en: "An index out of the list range" }, { vi: "Dùng tên biến chưa định nghĩa", en: "A name that is not defined" }],
          dung: 0,
          giai: { vi: "Đọc thông báo lỗi để biết dòng lệnh gây lỗi; tìm vì sao số chia bằng 0 (in giá trị trung gian hoặc đặt điểm dừng); sửa: kiểm tra số chia khác 0 trước khi chia.", en: "Read the message to find the line; find out why the divisor is 0 (print values or use a breakpoint); fix it: check that the divisor is not 0 before dividing." }
        } },
        { py: "a = int(input(\"Nhập số bị chia a: \"))\nb = int(input(\"Nhập số chia b: \"))\nif b != 0:\n    print(\"Thương a / b =\", a / b)\nelse:\n    print(\"Số chia bằng 0, không thực hiện được phép chia.\")", vao: "7\n0",
          de: { vi: "Chương trình đã sửa: thử b = 0 rồi b = 2.", en: "The fixed program: try b = 0, then b = 2." } }
      ],
      giang: [
        ["ZeroDivisionError means we divide by zero.", "ZeroDivisionError nghĩa là ta chia cho 0."],
        ["First read the message to find the line. Then find out why the divisor is zero.", "Trước tiên đọc thông báo để tìm dòng lỗi. Sau đó tìm vì sao số chia bằng 0."],
        ["To fix it, check that the divisor is not zero before we divide.", "Để sửa, kiểm tra số chia khác 0 trước khi chia."]
      ],
      hoiGV: [
        ["What does the fixed program print with 7 and 0? And with 7 and 2?", "Chương trình đã sửa in gì với 7 và 0? Với 7 và 2?", "“Số chia bằng 0, không thực hiện được phép chia.” and “Thương a / b = 3.5”."],
        ["Is there another way to fix it?", "Còn cách sửa nào khác không?", "Ask the user to enter b again while b == 0 (dùng while yêu cầu nhập lại)."]
      ],
      lenh: [["Work individually.", "Các em làm việc cá nhân."], ["Run the fixed program with b = 2.", "Chạy chương trình đã sửa với b = 2."]],
      tu: [["divisor", "/dɪˈvaɪzə(r)/", "số chia"], ["deal with", "/diːl wɪð/", "xử lí"], ["individually", "/ˌɪndɪˈvɪdʒuəli/", "cá nhân, một mình"]],
      meo: "Cách khác (chiếu nếu còn thời gian): `while b == 0: b = int(input(\"Số chia phải khác 0, nhập lại b: \"))` rồi mới chia."
    },

    /* ===== 23. Luyện tập 2 ===== */
    {
      phut: 3,
      hd: { vi: "Luyện tập", en: "Practice" },
      tieu: { vi: "Luyện tập 2: chương trình sau có lỗi không?", en: "Practice 2: does this program have a bug?" },
      khoi: [
        { cot: [
          [{ py: "m = input(\"Nhập số tự nhiên m: \")\nn = input(\"Nhập số tự nhiên n: \")\nprint(\"Tổng hai số đã nhập là:\", m + n)", vao: "12\n5",
             de: { vi: "Bộ test: 12 và 5, kết quả đúng là 17.", en: "Test case: 12 and 5, the expected output is 17." } }],
          [{ hoi: {
            cau: { vi: "Với bộ test 12 và 5, chương trình in ra tổng bằng bao nhiêu?", en: "With the test case 12 and 5, what sum does the program print?" },
            chon: [{ vi: "17", en: "17" }, { vi: "125", en: "125" }, { vi: "Báo lỗi TypeError", en: "A TypeError" }, { vi: "12 5", en: "12 5" }],
            dung: 1,
            giai: { vi: "Có lỗi lôgic: input() trả về xâu nên m + n ghép hai xâu “12” và “5” thành “125”. Sửa: m = int(input(...)), n = int(input(...)).", en: "It is a logic error: input() returns strings, so m + n joins “12” and “5” into “125”. Fix: m = int(input(...)), n = int(input(...))." }
          } }]
        ] },
        { ma: "m = int(input(\"Nhập số tự nhiên m: \"))\nn = int(input(\"Nhập số tự nhiên n: \"))\nprint(\"Tổng hai số đã nhập là:\", m + n)" }
      ],
      giang: [
        ["This program runs without any error message. Is it correct?", "Chương trình này chạy không báo lỗi. Nó có đúng không?"],
        ["Let's test it with 12 and 5. The expected output is 17, but the program prints 125.", "Thử với 12 và 5. Kết quả đúng là 17, nhưng chương trình in 125."],
        ["The input function returns a string, so the plus sign joins the two strings.", "Hàm input trả về xâu, nên dấu cộng ghép hai xâu."]
      ],
      hoiGV: [
        ["What kind of error is this?", "Đây là loại lỗi gì?", "A logic error: no error message, but the result is wrong (lỗi lôgic)."],
        ["Which test case could show that the numbers are joined as strings?", "Bộ test nào cho thấy hai số bị ghép như xâu?", "0 and 0: the program prints 00 instead of 0."]
      ],
      lenh: [["Run it with 12 and 5. Is the answer correct?", "Chạy với 12 và 5. Kết quả có đúng không?"], ["Fix the program, please.", "Em sửa chương trình nhé."]],
      tu: [["logic error", "/ˈlɒdʒɪk ˈerə(r)/", "lỗi lôgic"], ["string", "/strɪŋ/", "xâu kí tự"], ["join", "/dʒɔɪn/", "ghép (nối)"]],
      meo: "Đây là ví dụ điển hình cho phần khởi động: chương trình không báo lỗi nhưng vẫn sai. Để học sinh tự sửa trong ô chạy (thêm int()) rồi chạy lại được 17."
    },

    /* ===== 24. Vận dụng 1 – đề bài và nhiệm vụ về nhà với AI ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng", en: "Application" },
      tieu: { vi: "Vận dụng 1: gỡ lỗi chương trình sắp xếp dãy số", en: "Application 1: debugging a sorting program" },
      khoi: [
        { p: { vi: "Chương trình sau sắp xếp một dãy số cho trước theo thứ tự tăng dần. Hãy kiểm tra xem chương trình có lỗi không. Nếu có thì tìm và sửa lỗi.", en: "This program should sort a list of numbers in ascending order. Check whether it has a bug. If it does, find and fix it." } },
        { cot: [
          [{ py: "A = [10, 1, 5, 2, 8, 0, 4]\nfor i in range(len(A)-1):\n    j = i\n    while j > 1 and A[j] < A[j-1]:\n        A[j], A[j-1] = A[j-1], A[j]\n        j = j - 1\nprint(A)",
             de: { vi: "Kết quả đúng: [0, 1, 2, 4, 5, 8, 10]. Thêm print(\"i =\", i, \":\", A) ở cuối thân vòng for để xem dãy sau mỗi vòng.", en: "Expected output: [0, 1, 2, 4, 5, 8, 10]. Add print(\"i =\", i, \":\", A) at the end of the for loop body to see the list after each loop." } }],
          [{ p: { vi: "Về nhà – nhờ AI làm “người kiểm duyệt mã”:", en: "Homework – ask AI to be a “code reviewer”:" } },
           { ds: [
             { vi: "Prompt: “Chương trình Insertion Sort này đang bị lỗi logic và sắp xếp sai kết quả. Hãy tìm dòng lỗi và giải thích tại sao.”", en: "Prompt: “This Insertion Sort program has a logic error and sorts the list wrongly. Find the wrong line and explain why.”" },
             { vi: "**Không tin ngay**: thêm print(j, A) vào trong vòng lặp để tự chứng minh AI nói đúng hay sai.", en: "**Don't believe it at once**: add print(j, A) inside the loop to prove whether the AI is right." },
             { vi: "Chỉ nhập **thuần đoạn mã Python**; không kèm tên trường, lớp, ảnh đề có thông tin cá nhân.", en: "Enter **only the Python code**; no school name, class or photos with personal information." },
             { vi: "Báo cáo rõ phần em tự làm và phần AI hỗ trợ.", en: "In your report, show clearly what you did yourself and what the AI helped with." }
           ], so: true }]
        ] }
      ],
      giang: [
        ["This is your homework. The program should sort the list, but the result is wrong.", "Đây là bài về nhà. Chương trình phải sắp xếp dãy, nhưng kết quả sai."],
        ["Use what we learned today: compare with the expected output and print intermediate values.", "Dùng điều đã học hôm nay: so sánh với kết quả đúng và in giá trị trung gian."],
        ["You may ask an AI chatbot, but you must check its answer with print.", "Em có thể hỏi chatbot AI, nhưng phải kiểm chứng câu trả lời bằng print."],
        ["Never put personal information into an AI tool.", "Không bao giờ đưa thông tin cá nhân vào công cụ AI."]
      ],
      hoiGV: [
        ["Run the program. Is the list sorted?", "Chạy chương trình. Dãy đã được sắp xếp chưa?", "No, it prints [10, 0, 1, 2, 5, 8, 4] (chưa)."],
        ["Which number never moves?", "Số nào không bao giờ di chuyển?", "10 at the start of the list (số 10 ở đầu dãy)."]
      ],
      lenh: [["Do this exercise at home.", "Các em làm bài này ở nhà."], ["Next lesson, some of you will present your work.", "Tiết sau một số bạn sẽ trình bày bài làm."]],
      tu: [["sort", "/sɔːt/", "sắp xếp"], ["ascending order", "/əˈsendɪŋ ˈɔːdə(r)/", "thứ tự tăng dần"], ["code reviewer", "/kəʊd rɪˈvjuːə(r)/", "người kiểm duyệt mã"], ["personal information", "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "thông tin cá nhân"]],
      meo: "Theo KHBD, Vận dụng là câu hỏi về nhà, tích hợp NLS 1.2 và năng lực AI (NLc). Nhắc kĩ quy tắc: không đưa thông tin cá nhân lên AI. Slide sau là lời giải – có thể để dành chiếu ở tiết sau khi học sinh trình bày."
    },

    /* ===== 25. Vận dụng 1 – lời giải ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Lời giải", en: "Application · Solution" },
      tieu: { vi: "Vận dụng 1: tìm lỗi bằng giá trị trung gian", en: "Application 1: finding the bugs with intermediate values" },
      khoi: [
        { cot: [
          [{ kq: "i = 0 : [10, 1, 5, 2, 8, 0, 4]\ni = 1 : [10, 1, 5, 2, 8, 0, 4]\ni = 2 : [10, 1, 5, 2, 8, 0, 4]\ni = 3 : [10, 1, 2, 5, 8, 0, 4]\ni = 4 : [10, 1, 2, 5, 8, 0, 4]\ni = 5 : [10, 0, 1, 2, 5, 8, 4]\n[10, 0, 1, 2, 5, 8, 4]" },
           { ds: [
             { vi: "Số 10 không bao giờ di chuyển: `j > 1` làm vòng while dừng khi j = 1, không so sánh A[1] với A[0]. Sửa: `j > 0`.", en: "10 never moves: `j > 1` stops the while loop at j = 1, so A[1] is never compared with A[0]. Fix: `j > 0`." },
             { vi: "Không có dòng i = 6: số 4 ở cuối không được xét vì `range(len(A)-1)` chỉ cho i = 0..5. Sửa: `range(1, len(A))`.", en: "There is no line i = 6: the last number 4 is never checked, because `range(len(A)-1)` only gives i = 0..5. Fix: `range(1, len(A))`." }
           ] }],
          [{ py: "A = [10, 1, 5, 2, 8, 0, 4]\nfor i in range(1, len(A)):\n    j = i\n    while j > 0 and A[j] < A[j-1]:\n        A[j], A[j-1] = A[j-1], A[j]\n        j = j - 1\n    print(\"i =\", i, \":\", A)\nprint(A)",
             de: { vi: "Chương trình đã sửa. Thử thêm: dãy đã tăng sẵn, dãy giảm dần, dãy có số bằng nhau, dãy 1 phần tử.", en: "The fixed program. Also try: a list already sorted, a decreasing list, a list with equal numbers, a list with one element." } },
           { kq: "i = 1 : [1, 10, 5, 2, 8, 0, 4]\ni = 2 : [1, 5, 10, 2, 8, 0, 4]\ni = 3 : [1, 2, 5, 10, 8, 0, 4]\ni = 4 : [1, 2, 5, 8, 10, 0, 4]\ni = 5 : [0, 1, 2, 5, 8, 10, 4]\ni = 6 : [0, 1, 2, 4, 5, 8, 10]\n[0, 1, 2, 4, 5, 8, 10]" }]
        ] }
      ],
      giang: [
        ["Let's look at the intermediate values of the wrong program.", "Cùng xem các giá trị trung gian của chương trình sai."],
        ["The number 10 never moves, and there is no line for i equals 6.", "Số 10 không bao giờ di chuyển, và không có dòng i bằng 6."],
        ["So there are two bugs: j greater than 1 should be j greater than 0, and the range should start at 1 and end at the length of A.", "Vậy có hai lỗi: j > 1 phải là j > 0, và range phải bắt đầu từ 1, kết thúc ở độ dài của A."],
        ["After fixing both bugs, the list is sorted: 0, 1, 2, 4, 5, 8, 10.", "Sửa cả hai lỗi, dãy được sắp xếp: 0, 1, 2, 4, 5, 8, 10."]
      ],
      hoiGV: [
        ["What happens if we fix only j > 0?", "Nếu chỉ sửa j > 0 thì sao?", "We get [0, 1, 2, 5, 8, 10, 4]: the 4 is still not sorted."],
        ["Did the AI find both bugs?", "AI có tìm ra cả hai lỗi không?", "Students compare: often the AI points to j > 1; the print lines show the second bug too (học sinh tự so sánh)."]
      ],
      lenh: [["Present your solution, please.", "Mời em trình bày lời giải."], ["Show us how you checked the AI answer.", "Cho cả lớp xem em đã kiểm chứng câu trả lời của AI thế nào."]],
      tu: [["swap", "/swɒp/", "đổi chỗ"], ["element", "/ˈelɪmənt/", "phần tử"], ["insertion sort", "/ɪnˈsɜːʃn sɔːt/", "sắp xếp chèn"]],
      meo: "KHBD nêu lỗi chính ở `while j > 1` (sửa thành `j > 0`) và kết quả đúng [0, 1, 2, 4, 5, 8, 10]. Lời giải trên trang bài học chỉ ra thêm lỗi thứ hai ở `range(len(A)-1)`: nếu chỉ sửa j > 0 thì vẫn được [0, 1, 2, 5, 8, 10, 4]. Đây là cơ hội tốt để học sinh thấy AI có thể chỉ ra chưa đủ lỗi, phải kiểm chứng bằng print()."
    },

    /* ===== 26. Vận dụng 2 ===== */
    {
      phut: 2,
      hd: { vi: "Vận dụng", en: "Application" },
      tieu: { vi: "Vận dụng 2: bộ test có tìm ra hết lỗi?", en: "Application 2: can test cases find all the bugs?" },
      khoi: [
        { p: { vi: "Để kiểm thử một chương trình, nếu chỉ kiểm tra thông qua các bộ dữ liệu test thì có bảo đảm tìm ra hết lỗi của chương trình hay không? Vì sao?", en: "If we test a program only with test cases, can we be sure to find all its bugs? Why?" } },
        { hoi: {
          cau: { vi: "Chọn câu trả lời đúng nhất.", en: "Choose the best answer." },
          chon: [
            { vi: "Có, nếu chương trình đúng với 5 bộ test.", en: "Yes, if the program is right for 5 test cases." },
            { vi: "Có, nếu có cả bộ test ngẫu nhiên.", en: "Yes, if there are random test cases too." },
            { vi: "Không, vì số bộ test hữu hạn, lỗi có thể nằm ở trường hợp chưa thử.", en: "No, because there are only a few test cases; a bug can hide in a case we have not tried." },
            { vi: "Không, vì bộ test không bao giờ phát hiện được lỗi.", en: "No, because test cases never find bugs." }
          ],
          dung: 2,
          giai: { vi: "Kiểm thử giúp phát hiện lỗi chứ không chứng minh được chương trình hết lỗi. Ví dụ: chương trình ƯCLN đúng với 5 bộ test thường gặp nhưng chạy mãi với (0, 5). Cần kết hợp nhiều bộ test đa dạng (ngẫu nhiên, biên, lớn), in giá trị trung gian, điểm dừng và phân tích kĩ thuật toán.", en: "Testing helps us find bugs, but it cannot prove that there are no bugs. For example, the GCD program passes 5 normal tests but runs forever with (0, 5). We should combine many varied test cases (random, boundary, large), intermediate values, breakpoints and careful thinking about the algorithm." }
        } }
      ],
      giang: [
        ["Here is a question to think about: can test cases find all the bugs?", "Một câu hỏi để suy nghĩ: các bộ test có tìm ra hết lỗi không?"],
        ["The number of possible inputs is very large, but we can only try a few.", "Số dữ liệu vào có thể rất lớn, nhưng ta chỉ thử được một số ít."],
        ["Testing can show that bugs exist, but it cannot prove that there are no bugs.", "Kiểm thử có thể cho thấy có lỗi, nhưng không chứng minh được là không có lỗi."]
      ],
      hoiGV: [["Give an example from today's lesson.", "Cho một ví dụ trong bài hôm nay.", "The GCD program passed all five tests but ran forever with (0, 5)."]],
      lenh: [["Think for one minute, then answer.", "Suy nghĩ một phút rồi trả lời."]],
      tu: [["prove", "/pruːv/", "chứng minh"], ["combine", "/kəmˈbaɪn/", "kết hợp"]]
    },

    /* ---- Thêm: ghép thẻ từ vựng ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Củng cố từ vựng: Ghép thẻ", en: "Vocabulary review: Match the cards" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["test case", "bộ test"],
            ["debug", "gỡ lỗi"],
            ["bug", "lỗi ẩn của chương trình"],
            ["breakpoint", "điểm dừng"],
            ["boundary value", "giá trị ở vùng biên"],
            ["intermediate value", "giá trị trung gian"],
            ["debugger", "trình gỡ lỗi"],
            ["infinite loop", "vòng lặp vô hạn"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is a breakpoint?", "Điểm dừng là gì?", "A place in the program where it pauses so we can see the variables (chỗ chương trình tạm dừng để xem biến)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: củng cố – đúng hay sai ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Củng cố: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ tay: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Everyone shows your answer: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Chương trình chạy xong, không báo lỗi thì chắc chắn đúng.", en: "If a program runs to the end without an error message, it is surely correct.", dung: false,
              giai: { vi: "Sai. Chương trình có thể có lỗi lôgic (bug), ví dụ m + n ghép hai xâu.", en: "False. It can have a logic error (a bug), like m + n joining two strings." } },
            { vi: "Mỗi bộ test cần có kết quả đúng biết trước.", en: "Each test case needs an expected output that we know beforehand.", dung: true,
              giai: { vi: "Đúng, nếu không thì không so sánh được.", en: "True. Otherwise we cannot compare." } },
            { vi: "Lỗi thường phát sinh ở vùng biên hoặc lân cận biên của dữ liệu.", en: "Bugs often appear at or near the boundaries of the data.", dung: true,
              giai: { vi: "Đúng, ví dụ bộ (0, 5) của chương trình ƯCLN.", en: "True, for example (0, 5) in the GCD program." } },
            { vi: "Đặt điểm dừng làm thay đổi kết quả của chương trình.", en: "A breakpoint changes the result of the program.", dung: false,
              giai: { vi: "Sai. Điểm dừng chỉ tạm dừng chương trình để quan sát.", en: "False. It only pauses the program so we can look inside." } },
            { vi: "Sửa xong lỗi thì nên xoá hoặc biến thành chú thích các lệnh print() thêm vào để theo dõi.", en: "After fixing the bug, we should delete or comment out the extra print() lines.", dung: true,
              giai: { vi: "Đúng, để kết quả chương trình gọn gàng.", en: "True, so the output stays clean." } },
            { vi: "Thông báo ZeroDivisionError cho biết có phép chia cho 0.", en: "The message ZeroDivisionError tells us there is a division by zero.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Kiểm thử với nhiều bộ test chứng minh được chương trình hết lỗi.", en: "Testing with many test cases proves that a program has no bugs.", dung: false,
              giai: { vi: "Sai. Kiểm thử chỉ giúp phát hiện lỗi, không chứng minh hết lỗi.", en: "False. Testing finds bugs; it cannot prove there are none." } },
            { vi: "Có thể nhờ AI tìm lỗi, nhưng phải tự kiểm chứng bằng print() hoặc điểm dừng.", en: "We can ask AI to find bugs, but we must check its answer with print() or breakpoints.", dung: true,
              giai: { vi: "Đúng. AI là trợ lí, không thay thế việc kiểm chứng của em.", en: "True. AI is an assistant; it does not replace your own checking." } }
          ]
        } }
      ],
      giang: [
        ["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"],
        ["Show your answer when I say “Go!”.", "Giơ đáp án khi thầy/cô nói “Go!”."]
      ],
      hoiGV: [["Why is it false? Can you explain?", "Vì sao sai? Em giải thích được không?", ""]],
      lenh: [["Ready? Three, two, one, go!", "Sẵn sàng? Ba, hai, một, giơ!"], ["Put your hands down.", "Các em hạ tay xuống."]],
      tu: [["true / false", "/truː/ /fɔːls/", "đúng / sai"], ["statement", "/ˈsteɪtmənt/", "câu phát biểu"]],
      meo: "Với câu Sai, gọi 1 học sinh giải thích (bằng tiếng Anh được thưởng thêm điểm). Bảng điểm dùng chung với các trò chơi trước."
    },

    /* ===== 27. Tóm tắt và hướng dẫn về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tóm tắt", en: "Summary" },
      tieu: { vi: "Tóm tắt bài học và hướng dẫn về nhà", en: "Lesson summary and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Chương trình không báo lỗi vẫn có thể sai (bug) → phải **kiểm thử**.", en: "A program without error messages can still be wrong (a bug) → we must **test** it." },
          { vi: "Kiểm thử với **nhiều bộ test** có kết quả biết trước: thường gặp, ngẫu nhiên, vùng biên.", en: "Test with **many test cases** with known outputs: normal, random and boundary." },
          { vi: "Gỡ lỗi: đọc **mã lỗi** và số dòng; **in giá trị trung gian**; dùng **điểm dừng** và lập bảng theo dõi.", en: "Debug: read the **error message** and line number; **print intermediate values**; use **breakpoints** and make a trace table." },
          { vi: "AI có thể hỗ trợ sinh bộ test và giải thích lỗi, nhưng em phải tự kiểm chứng và không đưa thông tin cá nhân lên AI.", en: "AI can help make test cases and explain errors, but you must check its answers and never share personal information." }
        ] },
        { ds: [
          { vi: "Về nhà: làm Vận dụng 1 (gỡ lỗi chương trình sắp xếp), chuẩn bị trình bày.", en: "Homework: do Application 1 (debug the sorting program) and be ready to present." },
          { vi: "Chuẩn bị Bài 31. Thực hành viết chương trình đơn giản.", en: "Prepare Lesson 31. Practice: writing simple programs." }
        ] }
      ],
      giang: [
        ["Let's sum up the lesson.", "Cùng tóm tắt bài học."],
        ["A program with no error message can still have bugs, so we test it with many test cases.", "Chương trình không báo lỗi vẫn có thể có bug, nên ta kiểm thử với nhiều bộ test."],
        ["To debug, we read the error message, print intermediate values and use breakpoints.", "Để gỡ lỗi, ta đọc thông báo lỗi, in giá trị trung gian và dùng điểm dừng."],
        ["Thank you for your attention. See you next lesson!", "Cảm ơn các em đã chú ý. Hẹn gặp lại ở tiết sau!"]
      ],
      hoiGV: [["What are two ways to debug the GCD program?", "Hai cách gỡ lỗi chương trình ƯCLN là gì?", "Printing intermediate values and using a breakpoint (in giá trị trung gian và đặt điểm dừng)."]],
      lenh: [["Do the homework, please.", "Các em làm bài tập về nhà nhé."], ["Goodbye, class.", "Chào cả lớp."]],
      tu: [["summary", "/ˈsʌməri/", "tóm tắt"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Gọi 1–2 học sinh nhắc lại bốn phương pháp kiểm thử. Có thể giao thêm phần “Tự kiểm tra nhanh” trên trang bài học Bài 30 để học sinh tự ôn ở nhà."
    }
  ]
};

/* ===== Phần thêm (16/12/2026): slide Từ vựng và kế hoạch bài dạy (KHBD) =====
   Slide Từ vựng chèn sau slide 2; số slide trong khbd.hoatDong là số SAU khi chèn. */
(function (B) {
  B.slides.splice(2, 0, {
    "phut": 3,
    "hd": {
      "vi": "Từ vựng · Vocabulary",
      "en": "Vocabulary"
    },
    "tieu": {
      "vi": "Từ vựng của bài",
      "en": "Key words of the lesson"
    },
    "khoi": [
      {
        "bang": {
          "dau": [
            {
              "vi": "Từ",
              "en": "Word"
            },
            {
              "vi": "Phát âm",
              "en": "Pronunciation"
            },
            {
              "vi": "Nghĩa",
              "en": "Meaning"
            }
          ],
          "hang": [
            [
              "testing",
              "/ˈtestɪŋ/",
              "kiểm thử"
            ],
            [
              "debugging",
              "/ˌdiːˈbʌɡɪŋ/",
              "gỡ lỗi"
            ],
            [
              "bug",
              "/bʌɡ/",
              "lỗi (trong chương trình)"
            ],
            [
              "test case",
              "/test keɪs/",
              "bộ dữ liệu kiểm thử"
            ],
            [
              "expected output",
              "/ɪkˈspektɪd ˈaʊtpʊt/",
              "kết quả mong đợi"
            ],
            [
              "intermediate value",
              "/ˌɪntəˈmiːdiət ˈvæljuː/",
              "giá trị trung gian"
            ],
            [
              "breakpoint",
              "/ˈbreɪkpɔɪnt/",
              "điểm dừng"
            ],
            [
              "trace table",
              "/treɪs ˈteɪbl/",
              "bảng theo dõi giá trị"
            ],
            [
              "boundary",
              "/ˈbaʊndri/",
              "giá trị biên"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "testing",
        "/ˈtestɪŋ/",
        "kiểm thử"
      ],
      [
        "debugging",
        "/ˌdiːˈbʌɡɪŋ/",
        "gỡ lỗi"
      ],
      [
        "bug",
        "/bʌɡ/",
        "lỗi (trong chương trình)"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: testing.",
        "Các em nghe và nhắc lại: testing."
      ]
    ],
    "lenh": [
      [
        "Read the words silently for one minute.",
        "Các em đọc thầm các từ trong một phút."
      ],
      [
        "Repeat after me.",
        "Nhắc lại theo thầy/cô."
      ]
    ],
    "meo": "Slide thêm ngày 16/12/2026 (không có trong PowerPoint gốc): bảng từ vựng của bài, cùng nội dung với phiếu từ vựng trong KHBD."
  });
  B.khbd = {
    "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
    "thietBi": {
      "gv": [
        {
          "vi": "Máy tính đã cài Python (IDLE hoặc Thonny), ti vi (hoặc máy chiếu); bài giảng song ngữ này (có ô chạy Python trên web).",
          "en": "A computer with Python (IDLE or Thonny), TV (or projector); this bilingual slideshow (with in-browser Python cells)."
        },
        {
          "vi": "Phòng máy cài Python.",
          "en": "A computer room with Python."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 30 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 30 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi.",
          "en": "Informatics 10 textbook, notebook."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả cách kiểm thử và gỡ lỗi bằng tiếng Anh, ô “Try it” và Worksheet 30. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The expected output is …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing testing and debugging in English, the “Try it” cells and Worksheet 30. Beginner classes: Level 1 – only the word list and the frame “The expected output is …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "testing",
          "am": "/ˈtestɪŋ/",
          "nghia": "kiểm thử",
          "cau": "Testing shows whether a program gives the right results."
        },
        {
          "tu": "debugging",
          "am": "/ˌdiːˈbʌɡɪŋ/",
          "nghia": "gỡ lỗi",
          "cau": "Debugging means finding and fixing bugs."
        },
        {
          "tu": "bug",
          "am": "/bʌɡ/",
          "nghia": "lỗi (trong chương trình)",
          "cau": "The program has a bug when m = 0."
        },
        {
          "tu": "test case",
          "am": "/test keɪs/",
          "nghia": "bộ dữ liệu kiểm thử",
          "cau": "Each test case has an input and an expected output."
        },
        {
          "tu": "expected output",
          "am": "/ɪkˈspektɪd ˈaʊtpʊt/",
          "nghia": "kết quả mong đợi",
          "cau": "The expected output for 12 and 18 is 6."
        },
        {
          "tu": "intermediate value",
          "am": "/ˌɪntəˈmiːdiət ˈvæljuː/",
          "nghia": "giá trị trung gian",
          "cau": "Print the intermediate values of m and n."
        },
        {
          "tu": "breakpoint",
          "am": "/ˈbreɪkpɔɪnt/",
          "nghia": "điểm dừng",
          "cau": "Set a breakpoint to pause the program."
        },
        {
          "tu": "trace table",
          "am": "/treɪs ˈteɪbl/",
          "nghia": "bảng theo dõi giá trị",
          "cau": "The trace table shows m and n after each loop."
        },
        {
          "tu": "boundary",
          "am": "/ˈbaʊndri/",
          "nghia": "giá trị biên",
          "cau": "Test the boundary values, like 0 and 1."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả bộ kiểm thử",
              "en": "Describing test cases"
            },
            "mau": [
              "For the input 12 and 18, the expected output is 6.",
              "This test case checks the boundary value 0."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh kết quả",
              "en": "Comparing results"
            },
            "mau": [
              "The actual output is 0, but the expected output is 5.",
              "The results match, so the test case passes."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả cách gỡ lỗi",
              "en": "Describing debugging"
            },
            "mau": [
              "I printed the intermediate values of m and n.",
              "I set a breakpoint on line 4 and ran the program step by step."
            ]
          },
          {
            "chucNang": {
              "vi": "Kết luận",
              "en": "Drawing conclusions"
            },
            "mau": [
              "Test cases can show bugs, but they cannot prove a program has no bugs.",
              "The bug happens when m is 0, so the loop never stops."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi lập bộ kiểm thử, so sánh kết quả thực tế với kết quả mong đợi và mô tả cách gỡ lỗi.",
          "en": "Students use English when they make test cases, compare actual and expected outputs and describe how they debug."
        }
      },
      "c4": {
        "content": {
          "vi": "Các cách kiểm thử: đọc thông báo lỗi, bộ kiểm thử, in giá trị trung gian, điểm dừng; bảng theo dõi giá trị; giá trị biên; ví dụ ƯCLN; gỡ lỗi chương trình sắp xếp.",
          "en": "Testing methods: reading error messages, test cases, printing intermediate values, breakpoints; trace tables; boundary values; the GCD example; debugging a sorting program."
        },
        "communication": {
          "vi": "Mô tả bộ kiểm thử, so sánh kết quả, mô tả cách gỡ lỗi, kết luận.",
          "en": "Describe test cases, compare results, describe debugging, draw conclusions."
        },
        "cognition": {
          "vi": "Gỡ lỗi có hệ thống; chọn bộ kiểm thử gồm cả giá trị biên.",
          "en": "Debug step by step; choose test cases including boundary values."
        },
        "culture": {
          "vi": "Làm việc theo cặp: một bạn viết, một bạn thử; dùng AI gợi ý bộ kiểm thử rồi tự kiểm tra.",
          "en": "Pair work: one writes, one tests; ask AI for test cases and check them."
        }
      },
      "phieu": {
        "tomTat": [
          "A program with no error message can still have bugs, so we must test it.",
          "A test case has an input and an expected output; include boundary values like 0, 1 and empty lists.",
          "Printing intermediate values shows how variables change and where the result goes wrong.",
          "A breakpoint pauses the program so we can run it step by step and watch the variables.",
          "Test cases can show that a program has bugs, but they cannot prove it has none."
        ],
        "viDu": {
          "de": "Debug the GCD loop: while m != n: if m > n: m = m - n else: n = n - m, with m = 0, n = 5.",
          "buoc": [
            "Step 1 – Print m and n inside the loop: 0 5, 0 5, 0 5 …",
            "Step 2 – n - m is always 5, so the loop never stops (infinite loop).",
            "Step 3 – Fix: check the case m == 0 or n == 0 before the loop."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which method pauses the program so you can watch the variables?",
            "chon": [
              "Printing intermediate values",
              "Using a breakpoint",
              "Reading the error message",
              "Writing a comment"
            ],
            "dung": 1,
            "dap": "B. Using a breakpoint."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "test case",
                "bộ dữ liệu kiểm thử"
              ],
              [
                "expected output",
                "kết quả mong đợi"
              ],
              [
                "breakpoint",
                "điểm dừng"
              ],
              [
                "debugging",
                "gỡ lỗi"
              ]
            ],
            "dap": "1 – bộ dữ liệu kiểm thử; 2 – kết quả mong đợi; 3 – điểm dừng; 4 – gỡ lỗi."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "If there is no error message, the program is always correct.",
                "dung": false
              },
              {
                "en": "Good test cases include boundary values.",
                "dung": true
              },
              {
                "en": "Test cases can prove that a program has no bugs.",
                "dung": false
              },
              {
                "en": "We should check the test cases that AI suggests.",
                "dung": true
              }
            ],
            "dap": "F – T – F – T."
          },
          {
            "loai": "dien",
            "de": "A table that shows the values of variables after each step is a ______ table.",
            "dap": "trace."
          },
          {
            "loai": "giaiThich",
            "de": "Describe one way to find a logic error. Write in English.",
            "dap": "Example: I print the intermediate values of the variables inside the loop and compare them with what I expect."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 30 (Kiểm thử và gỡ lỗi chương trình). Bài này soạn mới, không có PowerPoint gốc."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Lập được bộ kiểm thử có giá trị biên.",
            "en": "Makes test cases with boundary values."
          },
          {
            "vi": "Dùng được cách in giá trị trung gian, điểm dừng, bảng theo dõi.",
            "en": "Uses printing, breakpoints and trace tables."
          },
          {
            "vi": "Tìm và sửa được lỗi logic đơn giản.",
            "en": "Finds and fixes simple logic errors."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: testing, debugging, bug, test case, expected output, breakpoint.",
            "en": "Uses the key words correctly: testing, debugging, bug, test case, expected output, breakpoint."
          },
          {
            "vi": "So sánh kết quả bằng “The actual output is …, but the expected output is …”.",
            "en": "Compares results with “The actual output is …, but the expected output is …”."
          }
        ],
        "exit": [
          {
            "vi": "Viết một bộ kiểm thử (đầu vào, kết quả mong đợi) cho hàm ƯCLN.",
            "en": "Write one test case (input, expected output) for the GCD function."
          },
          {
            "vi": "Nêu bằng tiếng Anh một cách gỡ lỗi.",
            "en": "Name one debugging method in English."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, không báo lỗi là đúng?",
          "en": "Warm-up: objectives, key words, crossword, no error message means correct?"
        },
        "slide": [
          1,
          5
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; hiểu vì sao cần kiểm thử.",
          "en": "Know the objectives; meet the key words; see why we need testing."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; chương trình không báo lỗi vẫn có thể sai.",
          "en": "Objectives; the 9-word list; the crossword; a program with no error message can still be wrong."
        },
        "sanPham": {
          "vi": "HS nêu ý kiến về câu hỏi slide 5.",
          "en": "Ss give their views on the question on slide 5."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4).",
            "en": "T introduces the objectives, models the words (slides 1–3) and runs the crossword (slide 4).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thảo luận slide 5.",
            "en": "Ss discuss slide 5.",
            "noi": [
              [
                "The program shows no error. Is it correct?",
                "Chương trình không báo lỗi. Nó có đúng không?"
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời.",
            "en": "Ss answer.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: cần kiểm thử và gỡ lỗi.",
            "en": "T concludes: we need testing and debugging.",
            "noi": [
              [
                "Well done. Let's note the key point.",
                "Tốt lắm. Cùng ghi ý chính nhé."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 1: các cách kiểm thử chương trình",
          "en": "New knowledge 1: ways to test a program"
        },
        "slide": [
          6,
          13
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết bốn cách kiểm thử, gỡ lỗi.",
          "en": "Know four ways to test and debug."
        },
        "noiDung": {
          "vi": "Đọc thông báo lỗi; bộ kiểm thử; ví dụ hàm đếm số ngày trong tháng; AI gợi ý bộ kiểm thử; in giá trị trung gian; điểm dừng; câu hỏi nhanh.",
          "en": "Reading error messages; test cases; the days-in-a-month example; AI suggesting test cases; printing intermediate values; breakpoints; quick check."
        },
        "sanPham": {
          "vi": "Bộ kiểm thử cho hàm đếm số ngày trong tháng.",
          "en": "Test cases for the days-in-a-month function."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–8, 11–12.",
            "en": "T presents slides 6–8 and 11–12.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS lập bộ kiểm thử; nhờ AI gợi ý rồi tự kiểm tra (slide 10).",
            "en": "Ss make test cases; ask AI for more and check them (slide 10).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc bộ kiểm thử; làm câu hỏi nhanh (slide 13).",
            "en": "Ss read their test cases and do the quick check (slide 13).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: chọn cả giá trị biên.",
            "en": "T concludes: include boundary values.",
            "noi": [
              [
                "For this input, the expected output is …",
                "Với đầu vào này, kết quả mong đợi là …"
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 2: gỡ lỗi chương trình ƯCLN",
          "en": "New knowledge 2: debugging the GCD program"
        },
        "slide": [
          14,
          23
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Gỡ lỗi bằng in giá trị trung gian, điểm dừng, bảng theo dõi; tìm lỗi giá trị biên.",
          "en": "Debug with printing, breakpoints and trace tables; find a boundary bug."
        },
        "noiDung": {
          "vi": "Ví dụ ƯCLN; cách 1 in giá trị; cách 2 điểm dừng; IDLE, Thonny; bảng theo dõi; mô phỏng điểm dừng bằng print; nhiều bộ kiểm thử; lỗi m = 0; hỏi AI rồi kiểm tra; câu hỏi nhanh.",
          "en": "The GCD example; method 1 printing; method 2 breakpoints; IDLE and Thonny; trace table; simulating breakpoints with print; many test cases; the m = 0 bug; asking AI, then checking; quick check."
        },
        "sanPham": {
          "vi": "Bảng theo dõi m, n; chương trình đã sửa.",
          "en": "A trace table of m and n; a fixed program."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu in giá trị, điểm dừng (slide 14–17).",
            "en": "T demonstrates printing and breakpoints (slides 14–17).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web, lập bảng theo dõi, thử nhiều bộ dữ liệu (slide 18–21).",
            "en": "Ss run the cells, make a trace table and try many test cases (slides 18–21).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS giải thích lỗi m = 0; đối chiếu lời AI (slide 22); câu hỏi nhanh (slide 23).",
            "en": "Ss explain the m = 0 bug, check the AI answer (slide 22) and do the quick check (slide 23).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt quy trình gỡ lỗi.",
            "en": "T sums up the debugging steps.",
            "noi": [
              [
                "Well done. Let's note the key point.",
                "Tốt lắm. Cùng ghi ý chính nhé."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Luyện tập và vận dụng",
          "en": "Practice and application"
        },
        "slide": [
          24,
          28
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Xử lí lỗi chia cho 0; tìm lỗi logic; gỡ lỗi chương trình sắp xếp.",
          "en": "Handle division by zero; find logic errors; debug a sorting program."
        },
        "noiDung": {
          "vi": "Luyện tập 1–2; vận dụng 1: gỡ lỗi sắp xếp bằng giá trị trung gian; vận dụng 2: bộ kiểm thử có tìm hết lỗi không.",
          "en": "Practice 1–2; Application 1: debugging a sort with intermediate values; Application 2: can test cases find all bugs?"
        },
        "sanPham": {
          "vi": "Chương trình đã sửa; câu trả lời vận dụng 2.",
          "en": "Fixed programs; the answer to Application 2."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài (slide 24–26).",
            "en": "T sets the tasks (slides 24–26).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm theo cặp: một bạn viết, một bạn thử.",
            "en": "Ss work in pairs: one writes, one tests.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày lỗi tìm được (slide 27); thảo luận slide 28.",
            "en": "Ss present the bugs they found (slide 27) and discuss slide 28.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: kiểm thử chỉ ra lỗi, không chứng minh hết lỗi.",
            "en": "T concludes: testing shows bugs but cannot prove there are none.",
            "noi": [
              [
                "Well done. Let's note the key point.",
                "Tốt lắm. Cùng ghi ý chính nhé."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Củng cố, tổng kết và giao nhiệm vụ",
          "en": "Review, summary and homework"
        },
        "slide": [
          29,
          31
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Đúng/Sai; tổng kết và bài về nhà; Worksheet 30.",
          "en": "Matching, true/false; summary and homework; Worksheet 30."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 29–30).",
            "en": "T runs the games (slides 29–30).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Các đội chơi; HS làm phiếu ra lớp.",
            "en": "Teams play; Ss do the exit ticket.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Đội trả lời; hai HS đọc phiếu.",
            "en": "Teams answer; two Ss read their tickets.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV tổng kết, giao Worksheet 30, dặn chuẩn bị Bài 31 (slide 31).",
            "en": "T sums up, sets Worksheet 30 and asks Ss to prepare Lesson 31 (slide 31).",
            "noi": [
              [
                "See you next lesson.",
                "Hẹn gặp lại bài sau."
              ]
            ]
          }
        }
      }
    ]
  };
})(window.BAI_GIANG);
