/* Bài giảng song ngữ – Tin học 10 – Bài 18. Các lệnh vào ra đơn giản
   Bài TỰ SOẠN từ kế hoạch bài dạy (KHBD) 2 tiết của thầy Lâm Thế Phong và trang tin-hoc/tin10-bai18.html,
   KHÔNG có PowerPoint gốc: mọi slide là slide dựng sẵn (tieu, hd, khoi), không có `ppt`, `pptx`, `dich`.
   Trình tự theo KHBD: khởi động → HĐ1 lệnh vào ra → HĐ2 chuyển đổi kiểu dữ liệu → luyện tập (thực hành) → vận dụng → củng cố.
   Các hoạt động tích hợp năng lực số và AI trong KHBD (NLS 6.1, 5.3, 4.1, 1.2) có slide riêng.
   Slide có `them: true` = phần thêm cho tiết dạy (trò chơi khởi động/ôn tập, có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa trong ô "Dữ liệu vào", mỗi dòng một giá trị, rồi chạy lại).
   Hình minh hoạ (SVG tự vẽ) nằm trong thư mục tin10-bai18/. */
window.BAI_GIANG = {
  ma: "tin10-bai18",
  tieuDe: { vi: "Bài 18. Các lệnh vào ra đơn giản", en: "Lesson 18. Simple input and output commands" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chủ đề 5 · Bài 18", en: "Topic 5 · Lesson 18" },
      tieu: { vi: "Bài 18. Các lệnh vào ra đơn giản", en: "Lesson 18. Simple input and output commands" },
      khoi: [
        { p: { vi: "Tin học 10 · Kết nối tri thức", en: "Computer Science 10 · Connecting Knowledge with Life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 18: simple input and output commands.", "Hôm nay chúng ta học Bài 18: Các lệnh vào ra đơn giản."],
        ["A good program talks with the user: it asks for data and shows the results.", "Một chương trình tốt biết “trò chuyện” với người dùng: hỏi dữ liệu và đưa ra kết quả."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 18, please.", "Các em mở sách đến Bài 18."],
        ["Turn on your computers and open Python IDLE.", "Các em bật máy và mở Python IDLE."]
      ],
      tu: [["input", "/ˈɪnpʊt/", "vào, dữ liệu vào"], ["output", "/ˈaʊtpʊt/", "ra, dữ liệu ra"], ["command", "/kəˈmɑːnd/", "lệnh"]],
      meo: "Bài tự soạn theo KHBD 2 tiết của thầy, không có PowerPoint gốc. Gợi ý chia tiết: Tiết 1 từ slide 1 đến slide 14 (“Chú ý: xâu là biểu thức”); Tiết 2 từ slide 15 (“Dùng AI để hiểu thông báo lỗi”) đến hết. Vận dụng 1, 2 là bài về nhà theo KHBD, thiếu thời gian thì chỉ giới thiệu. Lần chạy Python đầu tiên máy tải khoảng 10–30 giây, thầy/cô nên bấm ▶ Chạy một ô trước giờ học."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      hd: { vi: "Mục tiêu", en: "Objectives" },
      tieu: { vi: "Sau bài này em sẽ", en: "After this lesson, you will" },
      khoi: [
        { ds: [
          { vi: "Biết và thực hiện được một số lệnh vào ra đơn giản: `input()`, `print()`.", en: "Know and use some simple input and output commands: `input()`, `print()`." },
          { vi: "Nhận biết kiểu dữ liệu bằng lệnh `type()`.", en: "Find the data type of a value with `type()`." },
          { vi: "Thực hiện được một số chuyển đổi dữ liệu giữa các kiểu cơ bản: `int()`, `float()`, `str()`.", en: "Convert data between basic types with `int()`, `float()`, `str()`." },
          { vi: "Dùng AI hỗ trợ học lập trình có trách nhiệm: tự kiểm chứng, bảo vệ dữ liệu cá nhân.", en: "Use AI responsibly when learning to code: check the answers and protect personal data." }
        ] }
      ],
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will learn two commands: input to get data from the keyboard, and print to show data on the screen.", "Ta học hai lệnh: input để nhận dữ liệu từ bàn phím và print để đưa dữ liệu ra màn hình."],
        ["We will also learn how to change data from one type to another.", "Ta cũng học cách chuyển dữ liệu từ kiểu này sang kiểu khác."]
      ],
      hoiGV: [["Who can read the third objective aloud?", "Em nào đọc to mục tiêu thứ ba?", "Convert data between basic types with int(), float(), str()."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"], ["convert", "/kənˈvɜːt/", "chuyển đổi"]],
      meo: "Mục tiêu kiến thức lấy nguyên từ KHBD; ý thứ tư tóm tắt phần tích hợp năng lực số và AI trong bảng định hướng của KHBD."
    },

    /* ---- 3. Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      hd: { vi: "Khởi động", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "INPUT",
          hang: [
            { dap: "PRINT", vt: 2, goiY: { vi: "Lệnh đưa thông tin ra màn hình.", en: "The command that shows information on the screen." } },
            { dap: "STRING", vt: 4, goiY: { vi: "Xâu kí tự trong tiếng Anh, kiểu str là viết tắt của từ này.", en: "A sequence of characters. The type str is short for this word." } },
            { dap: "PYTHON", vt: 0, goiY: { vi: "Ngôn ngữ lập trình chúng ta đang học.", en: "The programming language we are learning." } },
            { dap: "TRUE", vt: 2, goiY: { vi: "Một trong hai giá trị của kiểu bool (nghĩa là “đúng”).", en: "One of the two values of the bool type. It means “correct”." } },
            { dap: "FLOAT", vt: 4, goiY: { vi: "Kiểu dữ liệu số thực, ví dụ 2.5.", en: "The data type of real numbers, for example 2.5." } }
          ],
          loiKet: { vi: "INPUT – nhập dữ liệu, một lệnh chính của bài hôm nay!", en: "INPUT – one of the main commands of today's lesson!" }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["All the answers come from Lessons 16 and 17. Answer in English to get two points, in Vietnamese to get one point.", "Các đáp án đều thuộc Bài 16 và 17. Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."],
        ["If you know the keyword, raise your hand.", "Đoán được từ khóa thì giơ tay."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "P-R-I-N-T…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "INPUT – the command to get data from the keyboard (nhập dữ liệu)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["spell", "/spel/", "đánh vần"]],
      meo: "Trò chơi thêm để ôn Bài 16–17 và dẫn vào bài (KHBD không có). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 4. Khởi động theo KHBD ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động", en: "Warm-up" },
      tieu: { vi: "Chương trình “hỏi” người dùng", en: "A program that “asks” the user" },
      khoi: [
        { hinh: "tin10-bai18/hop-thoai.svg", w: 520, h: 300, alt: "Hộp thoại yêu cầu nhập họ tên và tuổi, có ô nhập và nút OK.",
          chu: { vi: "Chương trình yêu cầu người dùng nhập dữ liệu", en: "The program asks the user to enter data" } },
        { p: { vi: "Em đã biết lệnh `print()` đưa dữ liệu ra màn hình. Để nhập dữ liệu từ bàn phím, Python dùng lệnh `input()`.", en: "You already know that `print()` shows data on the screen. To get data from the keyboard, Python uses `input()`." } },
        { p: { vi: "→ Em dự đoán lệnh `input()` có cú pháp và chức năng như thế nào?", en: "→ Can you guess the syntax and the function of `input()`?" } }
      ],
      giang: [
        ["Look at the picture. The program asks the user to type a name and an age.", "Các em nhìn hình. Chương trình yêu cầu người dùng gõ họ tên và tuổi."],
        ["To talk with the user, a program must show data and get data.", "Để trò chuyện với người dùng, chương trình phải đưa dữ liệu ra và nhận dữ liệu vào."],
        ["We know print. Today we meet input. Can you guess how it works?", "Ta đã biết print. Hôm nay ta làm quen với input. Các em đoán xem nó hoạt động thế nào?"]
      ],
      hoiGV: [
        ["Where does the user type the data?", "Người dùng gõ dữ liệu ở đâu?", "On the keyboard, into the boxes (gõ từ bàn phím vào các ô)."],
        ["What do you think we write inside the brackets of input()?", "Theo em, trong cặp ngoặc của input() ta viết gì?", "A message for the user, for example \"Enter your name: \" (dòng thông báo)."]
      ],
      lenh: [["Make a guess. There is no wrong answer.", "Các em cứ đoán, không có câu trả lời sai."]],
      tu: [["user", "/ˈjuːzə(r)/", "người dùng"], ["keyboard", "/ˈkiːbɔːd/", "bàn phím"], ["screen", "/skriːn/", "màn hình"], ["guess", "/ɡes/", "đoán"]],
      meo: "Câu hỏi khởi động lấy nguyên từ KHBD. Chưa cần chốt đáp án, ghi các dự đoán của học sinh lên bảng rồi đối chiếu ở slide sau."
    },

    /* ===== 5. Lệnh input() ===== */
    {
      phut: 5,
      hd: { vi: "1. Các lệnh vào ra đơn giản", en: "1. Simple input and output commands" },
      tieu: { vi: "Lệnh nhập dữ liệu input()", en: "The input() command" },
      khoi: [
        { p: { vi: "Hoạt động 1. Quan sát lệnh dưới đây: lệnh `input()` cho phép nhập dữ liệu từ đâu? Giá trị được nhập là số hay xâu?", en: "Activity 1. Look at the command below. Where does `input()` get data from? Is the value a number or a string?" } },
        { ma: ">>> input(\"Nhập một số: \")\nNhập một số: 12\n'12'" },
        { ds: [
          { vi: "Cú pháp: `<biến> = input(<dòng thông báo>)`", en: "Syntax: `<variable> = input(<prompt message>)`" },
          { vi: "`input()` nhập dữ liệu từ thiết bị vào chuẩn, thường là **bàn phím**.", en: "`input()` gets data from the standard input device, usually the **keyboard**." },
          { vi: "Em gõ số, biểu thức hay xâu đều được, nhưng kết quả luôn là một **xâu kí tự**: '12' có dấu nháy.", en: "You can type a number, an expression or text, but the result is always a **string**: '12' has quotes." }
        ] }
      ],
      giang: [
        ["Look at the screen. Python shows the message, then waits for the user.", "Nhìn màn hình. Python hiện dòng thông báo rồi chờ người dùng."],
        ["The user types 12 and presses Enter.", "Người dùng gõ 12 và nhấn Enter."],
        ["The result is '12' with quotes. So it is a string, not the number 12.", "Kết quả là '12' có dấu nháy. Vậy đó là một xâu, không phải số 12."]
      ],
      hoiGV: [
        ["Where does input() get data from?", "Lệnh input() nhận dữ liệu từ đâu?", "From the keyboard (từ bàn phím – thiết bị vào chuẩn)."],
        ["Is '12' a number or a string? How do you know?", "'12' là số hay xâu? Vì sao em biết?", "A string, because it is in quotes (là xâu vì có dấu nháy)."],
        ["What is the prompt message in this command?", "Dòng thông báo trong lệnh này là gì?", "\"Nhập một số: \" – the text in the brackets."]
      ],
      lenh: [["Type the command in IDLE and press Enter.", "Các em gõ lệnh vào IDLE rồi nhấn Enter."], ["Now type 12 and press Enter.", "Bây giờ gõ 12 rồi nhấn Enter."]],
      tu: [["standard input device", "/ˈstændəd ˈɪnpʊt dɪˈvaɪs/", "thiết bị vào chuẩn"], ["prompt", "/prɒmpt/", "dòng nhắc, dòng thông báo"], ["string", "/strɪŋ/", "xâu kí tự"], ["quote", "/kwəʊt/", "dấu nháy"]],
      meo: "Câu hỏi Hoạt động 1 theo KHBD. Cho học sinh tự gõ trong IDLE (chế độ gõ lệnh trực tiếp) để thấy kết quả '12' có dấu nháy. Nên nói thêm: dòng thông báo nên kết thúc bằng dấu cách cho dễ nhìn."
    },

    /* ===== 6. Thử ngay input() ===== */
    {
      phut: 3,
      hd: { vi: "1. Các lệnh vào ra đơn giản", en: "1. Simple input and output commands" },
      tieu: { vi: "Thử ngay: nhập dữ liệu", en: "Try it: getting data" },
      khoi: [
        { p: { vi: "Bấm ▶ Chạy. Lệnh `input()` lấy dữ liệu trong ô “Dữ liệu vào”. Em sửa dữ liệu rồi chạy lại.", en: "Click ▶ Chạy (Run). `input()` takes the data in the “Dữ liệu vào” (input data) box. Change the data and run again." } },
        { cot: [
          [{ py: "name = input(\"Nhập họ tên em: \")\nprint(\"Xin chào\", name)", vao: "Lan Anh" }],
          [{ py: "x = input(\"Nhập một số: \")\nprint(x, type(x))", vao: "12" }]
        ] },
        { ghiNho: [
          { vi: "Dữ liệu nhập bằng `input()` luôn có kiểu **str** (xâu kí tự), kể cả khi em gõ số.", en: "Data from `input()` is always of type **str** (string), even when you type a number." }
        ] }
      ],
      giang: [
        ["Let's run the first program. Type your name in the input box.", "Cùng chạy chương trình thứ nhất. Các em gõ tên mình vào ô dữ liệu vào."],
        ["Now the second program. We type 12, and type() tells us the data type.", "Bây giờ là chương trình thứ hai. Ta gõ 12, lệnh type() cho biết kiểu dữ liệu."],
        ["The type is str. input always gives us a string.", "Kiểu là str. input luôn cho ta một xâu."]
      ],
      hoiGV: [
        ["What does the first program print if you enter Minh?", "Chương trình thứ nhất in gì nếu em nhập Minh?", "Xin chào Minh"],
        ["Change 12 to 3.5. What is the type now?", "Đổi 12 thành 3.5. Bây giờ kiểu là gì?", "Still str (vẫn là str)."]
      ],
      lenh: [["Guess first, then click Run.", "Đoán trước rồi mới bấm Chạy."], ["Change the input and run it again.", "Đổi dữ liệu vào rồi chạy lại."]],
      tu: [["run", "/rʌn/", "chạy (chương trình)"], ["type", "/taɪp/", "kiểu; gõ phím"]],
      meo: "Ví dụ “Xin chào” lấy từ trang bài học. Kết quả chạy: ô 1 in “Nhập họ tên em: Lan Anh / Xin chào Lan Anh”; ô 2 in “Nhập một số: 12 / 12 <class 'str'>”. Khi làm trên máy thật, nhắc học sinh dùng tên giả hoặc tên gọi, không cần họ tên đầy đủ."
    },

    /* ===== 7. Lệnh print() ===== */
    {
      phut: 4,
      hd: { vi: "1. Các lệnh vào ra đơn giản", en: "1. Simple input and output commands" },
      tieu: { vi: "Lệnh đưa dữ liệu ra print()", en: "The print() command" },
      khoi: [
        { hinh: "tin10-bai18/vao-ra.svg", w: 680, h: 240, alt: "Sơ đồ: bàn phím, mũi tên input() vào chương trình, mũi tên print() ra màn hình.",
          chu: { vi: "input() đưa dữ liệu vào, print() đưa dữ liệu ra", en: "input() brings data in, print() sends data out" } },
        { ds: [
          { vi: "`print()` đưa dữ liệu ra thiết bị ra chuẩn, thường là **màn hình**.", en: "`print()` sends data to the standard output device, usually the **screen**." },
          { vi: "In được một hay nhiều dữ liệu (cách nhau bởi dấu phẩy), khác kiểu nhau, kể cả biểu thức; các giá trị in ra cách nhau một dấu cách.", en: "It can print one or more values (separated by commas) of different types, even expressions; the values are separated by a space." }
        ] },
        { py: "print(\"Tin học\", 10, 2.5, True)\nprint(\"Tổng 12 + 34 =\", 12 + 34)" }
      ],
      giang: [
        ["print sends data to the standard output device, usually the screen.", "print đưa dữ liệu ra thiết bị ra chuẩn, thường là màn hình."],
        ["We can print many values at once. We separate them with commas.", "Ta có thể in nhiều giá trị cùng lúc, ngăn cách bằng dấu phẩy."],
        ["Python calculates the expression first, then prints the result.", "Python tính biểu thức trước rồi in kết quả."]
      ],
      hoiGV: [
        ["How many values does the first print show?", "Lệnh print thứ nhất in ra mấy giá trị?", "Four values: a string, an int, a float and a bool (bốn giá trị, bốn kiểu)."],
        ["What does print(\"12 + 34\") show? And print(12 + 34)?", "print(\"12 + 34\") in gì? Còn print(12 + 34)?", "12 + 34 (the text) and 46 (the result)."]
      ],
      lenh: [["Run the code and read the output aloud.", "Chạy mã rồi đọc to kết quả."]],
      tu: [["standard output device", "/ˈstændəd ˈaʊtpʊt dɪˈvaɪs/", "thiết bị ra chuẩn"], ["comma", "/ˈkɒmə/", "dấu phẩy"], ["separate", "/ˈsepəreɪt/", "ngăn cách"]],
      meo: "Kết quả chạy: “Tin học 10 2.5 True” và “Tổng 12 + 34 = 46”. Câu hỏi thứ hai giúp học sinh phân biệt xâu (trong dấu nháy, in nguyên văn) và biểu thức (được tính)."
    },

    /* ===== 8. Ghi nhớ phần 1 + câu hỏi nhanh ===== */
    {
      phut: 3,
      hd: { vi: "1. Các lệnh vào ra đơn giản", en: "1. Simple input and output commands" },
      tieu: { vi: "Ghi nhớ và kiểm tra nhanh", en: "Remember and quick check" },
      khoi: [
        { ghiNho: [
          { vi: "Các lệnh vào ra đơn giản của Python gồm lệnh `input()` và lệnh `print()`.", en: "The simple input and output commands of Python are `input()` and `print()`." },
          { vi: "`input()` nhận dữ liệu từ bàn phím và luôn trả về xâu kí tự.", en: "`input()` gets data from the keyboard and always returns a string." }
        ] },
        { hoi: {
          cau: { vi: "Sau lệnh `a = input(\"Nhập a: \")`, người dùng gõ `25`. Biến a có giá trị nào?", en: "After `a = input(\"Nhập a: \")`, the user types `25`. What is the value of a?" },
          chon: ["25", "'25'", "25.0", { vi: "Báo lỗi", en: "An error" }],
          dung: 1,
          giai: { vi: "input() luôn trả về xâu, nên a là xâu '25'.", en: "input() always returns a string, so a is the string '25'." }
        } }
      ],
      giang: [
        ["Let's remember the two commands of part one.", "Cùng ghi nhớ hai lệnh của phần 1."],
        ["Now a quick question. Choose the correct answer.", "Bây giờ là câu hỏi nhanh. Các em chọn đáp án đúng."]
      ],
      hoiGV: [["Why is the answer '25' and not 25?", "Vì sao đáp án là '25' chứ không phải 25?", "Because input() always returns a string (input luôn trả về xâu)."]],
      lenh: [["Show me your answer: A, B, C or D?", "Các em giơ tay chọn A, B, C hay D?"]],
      meo: "Bước 4 của HĐ1 trong KHBD: gọi 1 học sinh nhắc lại kiến thức trước khi làm câu hỏi."
    },

    /* ===== 9. Tích hợp AI 1 ===== */
    {
      phut: 4,
      hd: { vi: "Năng lực số · AI", en: "Digital skills · AI" },
      tieu: { vi: "Nhờ AI cho thêm ví dụ, rồi tự kiểm chứng", en: "Ask AI for more examples, then check them yourself" },
      khoi: [
        { p: { vi: "Nhiệm vụ: yêu cầu trợ lí AI cho 2 ví dụ thực tế về `input()` kết hợp `print()`. Ví dụ câu hỏi (prompt):", en: "Task: ask an AI assistant for 2 real-life examples of `input()` with `print()`. Example prompt:" } },
        { ma: "I am a Grade 10 student learning Python.\nWrite 2 simple examples that use input() to ask\nfor a hobby and print() to show it on the screen.\nOnly use input() and print()." },
        { ds: [
          { vi: "Chép mã của AI vào IDLE và chạy thử: có chạy được không?", en: "Copy the AI's code into IDLE and run it: does it work?" },
          { vi: "So với cú pháp trong SGK: `<biến> = input(<dòng thông báo>)` có giống không?", en: "Compare it with the textbook syntax: `<variable> = input(<prompt message>)`. Is it the same?" },
          { vi: "AI dùng lệnh lạ, chưa học (ví dụ f-string `f\"...\"`)? → Viết lại bằng `print()` có dấu phẩy.", en: "Does the AI use something we have not learned (for example an f-string `f\"...\"`)? → Rewrite it with `print()` and commas." },
          { vi: "Ghi rõ phần em tự làm và phần AI hỗ trợ.", en: "Say clearly which part you did and which part AI helped with." }
        ] }
      ],
      giang: [
        ["AI can give us more examples, but we must check them.", "AI có thể cho ta thêm ví dụ, nhưng ta phải kiểm tra."],
        ["Copy the code into IDLE and run it. Does it work? Does it follow the syntax in the textbook?", "Chép mã vào IDLE và chạy. Có chạy được không? Có đúng cú pháp trong sách không?"],
        ["Do not let AI do the work for you. Understand the syntax first.", "Đừng để AI làm hộ. Phải hiểu cú pháp trước."]
      ],
      hoiGV: [
        ["Did the AI's code run successfully?", "Mã của AI có chạy thành công không?", "Yes / No – show the screen (có/không, cho xem màn hình)."],
        ["Is there anything in the code that we have not learned yet?", "Trong mã có gì mà ta chưa học không?", "For example f-strings or if statements (ví dụ f-string, lệnh if)."]
      ],
      lenh: [["Open your browser and type the prompt.", "Các em mở trình duyệt và gõ câu hỏi."], ["Copy the code and paste it into IDLE.", "Sao chép mã và dán vào IDLE."]],
      tu: [["AI assistant", "/ˌeɪ ˈaɪ əˈsɪstənt/", "trợ lí AI"], ["copy", "/ˈkɒpi/", "sao chép"], ["paste", "/peɪst/", "dán"], ["check", "/tʃek/", "kiểm tra, kiểm chứng"]],
      meo: "Theo KHBD: NLS 6.1 – Sử dụng các ứng dụng AI (bậc 4); NLc – sử dụng AI tạo sinh truy xuất ví dụ. Sản phẩm: màn hình IDLE chạy thành công đoạn mã do AI gợi ý, có kiểm chứng. Lưu ý đạo đức: không lạm dụng AI làm hộ. Prompt trên slide viết bằng tiếng Anh để học sinh luyện; prompt tiếng Việt trong KHBD (“Viết cho tôi 2 ví dụ đơn giản bằng Python dùng lệnh input để nhập sở thích và print để in ra màn hình”) cũng dùng được. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu."
    },

    /* ===== 10. type() và các kiểu dữ liệu cơ bản ===== */
    {
      phut: 4,
      hd: { vi: "2. Kiểu dữ liệu và chuyển đổi kiểu", en: "2. Data types and type conversion" },
      tieu: { vi: "Nhận biết kiểu dữ liệu bằng type()", en: "Finding the data type with type()" },
      khoi: [
        { p: { vi: "Hoạt động 2. Ta đã biết số nguyên, số thực, xâu kí tự. Trong Python có cách nào nhận biết kiểu dữ liệu của một biến không?", en: "Activity 2. We know integers, real numbers and strings. How can we find the data type of a variable in Python?" } },
        { cot: [
          [{ bang: {
            dau: [{ vi: "Kiểu", en: "Type" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              ["int", { vi: "số nguyên", en: "integer" }, "10, -7"],
              ["float", { vi: "số thực", en: "real number" }, "1.8, 8.0"],
              ["str", { vi: "xâu kí tự", en: "string" }, "\"One\", \"123\""],
              ["bool", { vi: "lôgic", en: "logical (Boolean)" }, "True, False"]
            ]
          } }],
          [{ ma: ">>> n, x, s = 10, 1.8, \"One\"\n>>> type(n)\n<class 'int'>\n>>> type(x)\n<class 'float'>\n>>> type(s)\n<class 'str'>\n>>> type(10 > 3)\n<class 'bool'>" }]
        ] },
        { p: { vi: "Kiểu lôgic **bool** chỉ có hai giá trị `True` (đúng) và `False` (sai), ví dụ kết quả của phép so sánh.", en: "The logical type **bool** has only two values, `True` and `False`, for example the result of a comparison." } }
      ],
      giang: [
        ["Python has a command to find the type of a variable: type.", "Python có lệnh để biết kiểu của biến: type."],
        ["n is 10, so its type is int. x is 1.8, so its type is float. s is \"One\", so its type is str.", "n bằng 10 nên kiểu int. x bằng 1.8 nên kiểu float. s là \"One\" nên kiểu str."],
        ["A comparison like 10 > 3 gives True or False. Its type is bool.", "Phép so sánh như 10 > 3 cho True hoặc False. Kiểu của nó là bool."]
      ],
      hoiGV: [
        ["What is the type of 8.0?", "8.0 có kiểu gì?", "float, because it has a decimal point (có dấu chấm thập phân)."],
        ["What is the type of \"123\"?", "\"123\" có kiểu gì?", "str, because it is in quotes (nằm trong dấu nháy)."],
        ["What are the two values of the bool type?", "Kiểu bool có hai giá trị nào?", "True and False."]
      ],
      lenh: [["Type these commands in IDLE and check the results.", "Các em gõ các lệnh này vào IDLE và kiểm tra kết quả."]],
      tu: [["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["real number", "/ˈriːəl ˈnʌmbə(r)/", "số thực"], ["Boolean", "/ˈbuːliən/", "lôgic (kiểu bool)"], ["comparison", "/kəmˈpærɪsn/", "phép so sánh"]],
      meo: "Câu hỏi HĐ2 theo KHBD. Phát âm: int /ɪnt/, float /fləʊt/, str đọc là “string”, bool /buːl/. Ví dụ type() lấy từ trang bài học."
    },

    /* ===== 11. Bài 1: kiểu và giá trị ===== */
    {
      phut: 4,
      hd: { vi: "2. Kiểu dữ liệu và chuyển đổi kiểu", en: "2. Data types and type conversion" },
      tieu: { vi: "Bài 1. Xác định kiểu và giá trị", en: "Exercise 1. Find the type and the value" },
      khoi: [
        { p: { vi: "Xác định kiểu và giá trị của các biểu thức: a) `\"15 + 20 - 7\"`  b) `32 > 45`  c) `13 != 8 + 5`  d) `1 == 2`. Đoán trước, rồi bấm ▶ Chạy để kiểm tra.", en: "Find the type and the value of: a) `\"15 + 20 - 7\"`  b) `32 > 45`  c) `13 != 8 + 5`  d) `1 == 2`. Guess first, then click ▶ Chạy (Run) to check." } },
        { py: "print(\"15 + 20 - 7\", type(\"15 + 20 - 7\"))\nprint(32 > 45, type(32 > 45))\nprint(13 != 8 + 5, type(13 != 8 + 5))\nprint(1 == 2, type(1 == 2))" },
        { ghiNho: [
          { vi: "Một số kiểu dữ liệu cơ bản của Python: int (số nguyên), float (số thực), str (xâu kí tự), bool (lôgic).", en: "Some basic data types in Python: int (integer), float (real number), str (string), bool (logical)." },
          { vi: "Lệnh `type()` dùng để nhận biết kiểu dữ liệu của biến.", en: "`type()` tells us the data type of a variable." }
        ] }
      ],
      giang: [
        ["Exercise one. Find the type and the value of each expression.", "Bài 1. Xác định kiểu và giá trị của từng biểu thức."],
        ["Be careful with a: it is inside quotes.", "Cẩn thận với câu a: nó nằm trong dấu nháy."],
        ["In c, the sign != means “not equal to”.", "Ở câu c, dấu != nghĩa là “khác”."]
      ],
      hoiGV: [
        ["Is \"15 + 20 - 7\" equal to 28?", "\"15 + 20 - 7\" có bằng 28 không?", "No. It is a string in quotes, so Python does not calculate it (là xâu, không tính)."],
        ["Why is 13 != 8 + 5 False?", "Vì sao 13 != 8 + 5 là False?", "Because 8 + 5 = 13, so 13 is equal to 13 (8 + 5 = 13 nên không khác)."]
      ],
      lenh: [["Work in pairs for one minute.", "Các em làm theo cặp trong một phút."]],
      tu: [["not equal to", "/nɒt ˈiːkwəl tuː/", "khác (!=)"], ["equal to", "/ˈiːkwəl tuː/", "bằng (==)"], ["expression", "/ɪkˈspreʃn/", "biểu thức"]],
      meo: "Bài 1 trong KHBD. Đáp án: a) xâu '15 + 20 - 7' (kiểu str); b) False; c) False; d) False – b, c, d có kiểu bool. Kết quả chạy: “15 + 20 - 7 <class 'str'>”, “False <class 'bool'>” (3 dòng)."
    },

    /* ===== 12. Lệnh int() ===== */
    {
      phut: 4,
      hd: { vi: "2. Kiểu dữ liệu và chuyển đổi kiểu", en: "2. Data types and type conversion" },
      tieu: { vi: "Chuyển sang số nguyên: int()", en: "Converting to an integer: int()" },
      khoi: [
        { p: { vi: "Hoạt động 3. Biến s có giá trị là xâu `\"123\"`. Muốn có số nguyên 123 thì làm thế nào?", en: "Activity 3. The variable s is the string `\"123\"`. How can we get the integer 123?" } },
        { cot: [
          [{ hinh: "tin10-bai18/chuyen-kieu.svg", w: 640, h: 300, alt: "Sơ đồ chuyển đổi giữa ba kiểu str, int, float bằng các lệnh int(), float(), str().",
             chu: { vi: "Chuyển đổi giữa các kiểu dữ liệu", en: "Converting between data types" } }],
          [{ ma: ">>> int(12.6)\n12\n>>> int(\"123\")\n123\n>>> int(\"10.35\")\nTraceback (most recent call last):\n  File \"<pyshell#2>\", line 1, in <module>\n    int(\"10.35\")\nValueError: invalid literal for int() with base 10: '10.35'" }]
        ] },
        { ds: [
          { vi: "`int()` đổi **số thực** hoặc **xâu chứa số nguyên** thành số nguyên.", en: "`int()` converts a **real number** or a **string with an integer** into an integer." },
          { vi: "`int(12.6)` cho 12: bỏ phần thập phân, không làm tròn.", en: "`int(12.6)` gives 12: it drops the decimal part; it does not round." },
          { vi: "`int(\"10.35\")` báo lỗi **ValueError** vì xâu chứa số thực.", en: "`int(\"10.35\")` gives a **ValueError** because the string has a real number." }
        ] }
      ],
      giang: [
        ["Can we change data from one type to another? Yes, we can.", "Có chuyển dữ liệu từ kiểu này sang kiểu khác được không? Được."],
        ["int changes a real number or a string with an integer into an integer.", "int đổi số thực hoặc xâu chứa số nguyên thành số nguyên."],
        ["int of 12.6 is 12. Python drops the decimal part. It does not round to 13.", "int(12.6) bằng 12. Python bỏ phần thập phân, không làm tròn thành 13."],
        ["But int of the string 10.35 gives an error, a ValueError.", "Nhưng int của xâu \"10.35\" báo lỗi ValueError."]
      ],
      hoiGV: [
        ["s = \"123\". How do we get the number 123?", "s = \"123\". Làm sao để có số 123?", "s = int(s)."],
        ["What is int(9.99)?", "int(9.99) bằng bao nhiêu?", "9 – the decimal part is dropped (bỏ phần thập phân)."]
      ],
      lenh: [["Try int(\"10.35\") on your computer. Read the error message.", "Các em thử int(\"10.35\") trên máy. Đọc thông báo lỗi."]],
      tu: [["decimal part", "/ˈdesɪml pɑːt/", "phần thập phân"], ["round", "/raʊnd/", "làm tròn"], ["error message", "/ˈerə(r) ˈmesɪdʒ/", "thông báo lỗi"], ["ValueError", "/ˈvæljuː ˈerə(r)/", "lỗi giá trị"]],
      meo: "Câu hỏi HĐ3 (“Có chuyển đổi dữ liệu kiểu này sang kiểu khác được không? Biến s = \"123\"…”) lấy từ KHBD. Trong KHBD gõ “ValueErrpr” – lỗi chính tả, đúng là ValueError. Thông báo lỗi trong IDLE có “<pyshell#…>”, số sau dấu # tuỳ máy."
    },

    /* ===== 13. float() và str() ===== */
    {
      phut: 4,
      hd: { vi: "2. Kiểu dữ liệu và chuyển đổi kiểu", en: "2. Data types and type conversion" },
      tieu: { vi: "Chuyển sang số thực và xâu: float(), str()", en: "Converting to a real number and a string: float(), str()" },
      khoi: [
        { ds: [
          { vi: "`float()` đổi số nguyên hoặc xâu thành số thực.", en: "`float()` converts an integer or a string into a real number." },
          { vi: "`str()` đổi dữ liệu kiểu khác thành xâu kí tự.", en: "`str()` converts data of other types into a string." }
        ] },
        { cot: [
          [{ bang: {
            dau: [{ vi: "Lệnh", en: "Command" }, { vi: "Kết quả", en: "Result" }, { vi: "Kiểu", en: "Type" }],
            hang: [
              ["float(8)", "8.0", "float"],
              ["float(\"10.23\")", "10.23", "float"],
              ["str(12+34)", "'46'", "str"],
              ["str(12.567)", "'12.567'", "str"],
              ["str(2>3)", "'False'", "str"]
            ]
          } }],
          [{ py: "print(float(8), float(\"10.23\"))\nprint(repr(str(12 + 34)), repr(str(12.567)), repr(str(2 > 3)))\nprint(type(str(12 + 34)))" }]
        ] }
      ],
      giang: [
        ["float changes an integer or a string into a real number. float of 8 is 8.0.", "float đổi số nguyên hoặc xâu thành số thực. float(8) bằng 8.0."],
        ["str changes other types into a string. str of 12 plus 34 is the string 46.", "str đổi các kiểu khác thành xâu. str(12 + 34) là xâu '46'."],
        ["Look: str of 2 > 3 is the string False.", "Nhìn này: str(2 > 3) là xâu 'False'."]
      ],
      hoiGV: [
        ["What is float(5)?", "float(5) bằng bao nhiêu?", "5.0"],
        ["Why is str(12+34) equal to '46', not '12+34'?", "Vì sao str(12+34) là '46' chứ không phải '12+34'?", "Python calculates 12 + 34 first, then converts 46 to a string (tính trước rồi mới đổi)."]
      ],
      lenh: [["Run the code and compare with the table.", "Chạy mã rồi so với bảng."]],
      tu: [["real number", "/ˈriːəl ˈnʌmbə(r)/", "số thực"], ["result", "/rɪˈzʌlt/", "kết quả"]],
      meo: "Ví dụ lấy từ KHBD. Ô chạy dùng repr() chỉ để hiện dấu nháy của xâu giống màn hình IDLE (print bình thường không in dấu nháy) – không cần dạy repr. Kết quả: “8.0 10.23”, “'46' '12.567' 'False'”, “<class 'str'>”."
    },

    /* ===== 14. Chú ý + ghi nhớ ===== */
    {
      phut: 3,
      hd: { vi: "2. Kiểu dữ liệu và chuyển đổi kiểu", en: "2. Data types and type conversion" },
      tieu: { vi: "Chú ý: xâu là biểu thức", en: "Note: strings with a formula" },
      khoi: [
        { p: { vi: "`int()`, `float()` chỉ đổi được xâu ghi **trực tiếp một giá trị số**, không đổi được xâu có công thức:", en: "`int()` and `float()` can only convert a string that is **just a number**, not a string with a formula:" } },
        { ma: ">>> int(\"12+45\")\nTraceback (most recent call last):\n  File \"<pyshell#5>\", line 1, in <module>\n    int(\"12+45\")\nValueError: invalid literal for int() with base 10: '12+45'" },
        { ghiNho: [
          { vi: "Các lệnh `int()`, `float()`, `str()` chuyển dữ liệu từ kiểu khác về kiểu số nguyên, số thực và xâu kí tự.", en: "`int()`, `float()` and `str()` convert data from other types into an integer, a real number and a string." },
          { vi: "`int()`, `float()` không chuyển đổi được xâu là biểu thức toán.", en: "`int()` and `float()` cannot convert a string that is a maths expression." }
        ] }
      ],
      giang: [
        ["Be careful! int and float cannot convert a string with a formula.", "Chú ý! int và float không đổi được xâu chứa công thức."],
        ["int of the string 12 plus 45 gives a ValueError.", "int(\"12+45\") báo lỗi ValueError."]
      ],
      hoiGV: [
        ["How can we get 57 from 12 and 45 then?", "Vậy làm sao có 57 từ 12 và 45?", "int(\"12\") + int(\"45\"), or just 12 + 45."],
        ["Does float(\"2.5\") work? And float(\"2,5\")?", "float(\"2.5\") có chạy không? Còn float(\"2,5\")?", "float(\"2.5\") = 2.5; float(\"2,5\") gives an error – in Python we use a dot (dùng dấu chấm)."]
      ],
      lenh: [["Copy the notes into your notebooks.", "Các em chép phần ghi nhớ vào vở."]],
      tu: [["formula", "/ˈfɔːmjələ/", "công thức"], ["dot", "/dɒt/", "dấu chấm"]],
      meo: "Hết phần kiến thức của Tiết 1 (gợi ý). Nhấn mạnh: trong máy tính số thập phân viết bằng dấu chấm (2.5), không viết dấu phẩy (2,5)."
    },

    /* ===== 15. Tích hợp AI 2: đọc thông báo lỗi ===== */
    {
      phut: 4,
      hd: { vi: "Năng lực số · AI", en: "Digital skills · AI" },
      tieu: { vi: "Dùng AI để hiểu thông báo lỗi", en: "Using AI to understand error messages" },
      khoi: [
        { ds: [
          { vi: "Bước 1. Cố tình chạy lệnh sai `int(\"10.35\")`, đọc dòng báo lỗi màu đỏ.", en: "Step 1. Run the wrong command `int(\"10.35\")` on purpose and read the red error message." },
          { vi: "Bước 2. Sao chép dòng lỗi, hỏi AI: lỗi này nghĩa là gì, sửa thế nào?", en: "Step 2. Copy the error message and ask AI: what does it mean and how can I fix it?" },
          { vi: "Bước 3. So lời giải thích của AI với phần “Chú ý” trong SGK.", en: "Step 3. Compare the AI's explanation with the “Note” in the textbook." },
          { vi: "Bước 4. Tự sửa lệnh và chạy lại. Em là người quyết định cách sửa.", en: "Step 4. Fix the command yourself and run it again. You decide how to fix it." }
        ] },
        { cot: [
          [{ ma: "What does this Python error mean?\nValueError: invalid literal for int()\nwith base 10: '10.35'\nHow can I fix it? Explain simply." }],
          [{ py: "x = int(\"10.35\")   # Em sửa int thành float rồi chạy lại\nprint(x)" }]
        ] }
      ],
      giang: [
        ["Let's make a mistake on purpose and read the error message.", "Cùng cố tình làm sai và đọc thông báo lỗi."],
        ["Invalid literal for int means the string is not a correct integer.", "Invalid literal for int nghĩa là xâu này không phải số nguyên hợp lệ."],
        ["AI can explain the error, but you must fix the code yourself and check it.", "AI có thể giải thích lỗi, nhưng các em phải tự sửa mã và kiểm tra lại."]
      ],
      hoiGV: [
        ["What does “invalid” mean?", "“Invalid” nghĩa là gì?", "Not correct, not allowed (không hợp lệ)."],
        ["How did you fix the command?", "Em sửa lệnh thế nào?", "float(\"10.35\"), or int(float(\"10.35\")) if we need an integer."],
        ["Is reading error messages important? Why?", "Đọc hiểu thông báo lỗi có quan trọng không? Vì sao?", "Yes, it helps us fix programs by ourselves (giúp tự sửa lỗi)."]
      ],
      lenh: [["Read the error message aloud.", "Đọc to thông báo lỗi."], ["Fix the code and run it again.", "Sửa mã rồi chạy lại."]],
      tu: [["invalid literal", "/ɪnˈvælɪd ˈlɪtərəl/", "giá trị viết không hợp lệ"], ["on purpose", "/ɒn ˈpɜːpəs/", "cố ý"], ["fix", "/fɪks/", "sửa"], ["base 10", "/beɪs ten/", "hệ cơ số 10"]],
      meo: "Theo KHBD: NLS 5.3 – Giải quyết vấn đề kĩ thuật (bậc 4); NLa – AI là công cụ hỗ trợ gỡ lỗi, quyết định sửa là ở con người. Sản phẩm: phiếu ghi nguyên nhân lỗi ValueError và cách khắc phục. Prompt tiếng Việt trong KHBD: “Lỗi ValueError: invalid literal for int() with base 10: '10.35' trong Python nghĩa là gì? Sửa thế nào?”. Nhấn mạnh: kĩ năng đọc hiểu lỗi quan trọng hơn nhờ AI viết lại mã. Ô chạy ban đầu cố ý báo lỗi; sửa thành float thì in 10.35. Gợi ý: Tiết 2 bắt đầu từ slide này."
    },

    /* ===== 16. Bài 2 ===== */
    {
      phut: 4,
      hd: { vi: "2. Kiểu dữ liệu và chuyển đổi kiểu", en: "2. Data types and type conversion" },
      tieu: { vi: "Bài 2. Lệnh trả lại giá trị nào?", en: "Exercise 2. What does each command return?" },
      khoi: [
        { p: { vi: "1. Mỗi lệnh sau trả lại giá trị nào? a) `str(150)`  b) `int(\"1110\")`  c) `float(\"15.0\")`", en: "1. What does each command return? a) `str(150)`  b) `int(\"1110\")`  c) `float(\"15.0\")`" } },
        { hoi: {
          cau: { vi: "2. Lệnh nào sau đây sẽ báo lỗi?", en: "2. Which command gives an error?" },
          chon: ["int(\"12.0\")", "float(13+1)", "str(17.001)", { vi: "Không lệnh nào", en: "None of them" }],
          dung: 0,
          giai: { vi: "int(\"12.0\") lỗi vì xâu chứa số thực. float(13+1) = 14.0; str(17.001) = '17.001'.", en: "int(\"12.0\") fails because the string has a real number. float(13+1) = 14.0; str(17.001) = '17.001'." }
        } },
        { py: "print(repr(str(150)), int(\"1110\"), float(\"15.0\"))\nprint(float(13 + 1), repr(str(17.001)))" }
      ],
      giang: [
        ["Exercise two. First, what does each command return?", "Bài 2. Trước hết, mỗi lệnh trả lại giá trị nào?"],
        ["str of 150 is the string 150. int of 1110 is the integer 1110. float of 15.0 is the real number 15.0.", "str(150) là xâu '150'. int(\"1110\") là số nguyên 1110. float(\"15.0\") là số thực 15.0."],
        ["Now, which command gives an error?", "Bây giờ, lệnh nào báo lỗi?"]
      ],
      hoiGV: [
        ["Is int(\"1110\") a binary number?", "int(\"1110\") có phải số nhị phân không?", "No, it is the decimal number one thousand one hundred and ten (không, đây là số thập phân 1110)."],
        ["How can we fix int(\"12.0\")?", "Sửa int(\"12.0\") thế nào?", "int(\"12\") or float(\"12.0\")."]
      ],
      lenh: [["Write your answers first. Then we check with Python.", "Ghi đáp án trước, rồi ta kiểm tra bằng Python."]],
      meo: "Bài 2 trong KHBD ghi “float(\"15,0\")”, “int(\"12,0\")”, “str(17,001)” (dấu phẩy). Slide dùng dấu chấm như trang bài học tin-hoc/tin10-bai18.html để chỉ có một đáp án; nếu giữ dấu phẩy thì float(\"15,0\") và int(\"12,0\") đều báo ValueError, còn str(17,001) báo SyntaxError – thầy/cô đối chiếu lại SGK. Kết quả ô chạy: “'150' 1110 15.0” và “14.0 '17.001'”."
    },

    /* ===== 17. Nhập số nguyên, số thực ===== */
    {
      phut: 5,
      hd: { vi: "2. Kiểu dữ liệu và chuyển đổi kiểu", en: "2. Data types and type conversion" },
      tieu: { vi: "Nhập số nguyên, số thực từ bàn phím", en: "Entering integers and real numbers" },
      khoi: [
        { p: { vi: "Hoạt động 4. Dữ liệu nhập bằng `input()` luôn là xâu. Muốn nhập số nguyên hay số thực thì phải làm thế nào?", en: "Activity 4. Data from `input()` is always a string. How can we enter an integer or a real number?" } },
        { ma: "<biến> = int(input(<dòng thông báo>))      # số nguyên\n<biến> = float(input(<dòng thông báo>))    # số thực\n\nn = int(input(\"Nhập số tự nhiên: \"))\nx = float(input(\"Nhập số thực x: \"))" },
        { cot: [
          [{ py: "a = input(\"Nhập a: \")\nb = input(\"Nhập b: \")\nprint(\"a + b =\", a + b)", vao: "3\n4", de: { vi: "Thử nghiệm: vì sao kết quả là 34? Sửa để in ra 7.", en: "Experiment: why is the result 34? Fix it to print 7." } }],
          [{ py: "n = int(input(\"Nhập số tự nhiên: \"))\nx = float(input(\"Nhập số thực x: \"))\nprint(n + 1, x * 2)", vao: "13\n2.5", de: { vi: "Nhập đúng cách: đổi kiểu ngay sau khi nhập.", en: "The right way: convert right after input." } }]
        ] }
      ],
      giang: [
        ["input always gives a string. So we put input inside int or float.", "input luôn cho xâu. Vì vậy ta đặt input bên trong int hoặc float."],
        ["Look at the left program. 3 plus 4 gives 34! Why?", "Nhìn chương trình bên trái. 3 cộng 4 ra 34! Vì sao?"],
        ["Because a and b are strings. The plus sign joins two strings.", "Vì a và b là xâu. Dấu cộng nối hai xâu lại."]
      ],
      hoiGV: [
        ["Why does the left program print 34?", "Vì sao chương trình bên trái in ra 34?", "a and b are strings, so + joins \"3\" and \"4\" (ghép hai xâu)."],
        ["How do you fix it to print 7?", "Sửa thế nào để in ra 7?", "a = int(input(\"Nhập a: \")) and b = int(input(\"Nhập b: \"))."],
        ["What happens if you enter 2.5 for n?", "Nếu nhập 2.5 cho n thì sao?", "ValueError – int() cannot convert the string \"2.5\"."]
      ],
      lenh: [["Fix the left program and run it again.", "Sửa chương trình bên trái rồi chạy lại."], ["Try entering 2.5 for n.", "Thử nhập 2.5 cho n."]],
      tu: [["join", "/dʒɔɪn/", "nối, ghép"], ["convert right after input", "/kənˈvɜːt raɪt ˈɑːftə(r) ˈɪnpʊt/", "đổi kiểu ngay sau khi nhập"]],
      meo: "Câu hỏi HĐ4 và cú pháp nhập số lấy từ KHBD; thử nghiệm “3 + 4 = 34” lấy từ trang bài học. Kết quả: ô trái in “a + b = 34”; ô phải in “14 5.0”. Nhập 2.5 cho n (ô phải) sẽ thấy ValueError."
    },

    /* ===== 18. Câu hỏi: x = input() đúng hay sai ===== */
    {
      phut: 2,
      hd: { vi: "2. Kiểu dữ liệu và chuyển đổi kiểu", en: "2. Data types and type conversion" },
      tieu: { vi: "Câu hỏi: dùng lệnh nào để nhập số?", en: "Question: which command enters a number?" },
      khoi: [
        { hoi: {
          cau: { vi: "Dùng lệnh `x = input(\"Nhập số x: \")` để nhập số cho biến x là đúng hay sai?", en: "Is `x = input(\"Nhập số x: \")` the right way to enter a number for x?" },
          chon: [
            { vi: "Đúng, vì x nhận được số em gõ vào.", en: "Right, because x gets the number you type." },
            { vi: "Sai, vì x là xâu kí tự, chưa phải số.", en: "Wrong, because x is a string, not a number." },
            { vi: "Sai, vì input() không có dòng thông báo.", en: "Wrong, because input() cannot have a message." }
          ],
          dung: 1,
          giai: { vi: "Sau lệnh này x là xâu. Phải viết x = float(input(\"Nhập số x: \")) hoặc int(...) nếu là số nguyên.", en: "After this command, x is a string. Write x = float(input(\"Nhập số x: \")), or int(...) for an integer." }
        } },
        { hoi: {
          cau: { vi: "Lệnh nào nhập đúng một số thực?", en: "Which command enters a real number correctly?" },
          chon: ["x = input(float())", "x = float(input())", "x = float input()", "x = int(input())"],
          dung: 1,
          giai: { vi: "input() nằm bên trong float(): nhập xâu trước, đổi sang số thực sau.", en: "input() goes inside float(): first get the string, then convert it to a real number." }
        } }
      ],
      giang: [
        ["Two quick questions. Choose the correct answers.", "Hai câu hỏi nhanh. Các em chọn đáp án đúng."],
        ["Remember: first input, then convert.", "Nhớ nhé: nhập trước, đổi kiểu sau."]
      ],
      hoiGV: [["Why is the answer “wrong”?", "Vì sao đáp án là “sai”?", "x is a string, so we cannot calculate with it like a number (x là xâu, không tính toán như số được)."]],
      lenh: [["Discuss with your partner, then answer.", "Trao đổi với bạn bên cạnh rồi trả lời."]],
      meo: "Câu hỏi thứ nhất lấy nguyên từ KHBD (cuối HĐ2). Câu thứ hai thêm để luyện vị trí của input() trong float()."
    },

    /* ===== 19. Thực hành – Nhiệm vụ 1 ===== */
    {
      phut: 5,
      hd: { vi: "3. Luyện tập · Thực hành", en: "3. Practice" },
      tieu: { vi: "Nhiệm vụ 1. Tổng ba số tự nhiên", en: "Task 1. The sum of three natural numbers" },
      khoi: [
        { p: { vi: "Viết chương trình nhập lần lượt ba số tự nhiên m, n, p, sau đó in ra tổng của ba số này.", en: "Write a program to enter three natural numbers m, n, p, one by one, then print their sum." } },
        { p: { vi: "Hướng dẫn: cần ba lệnh nhập; nhập số nguyên phải dùng `int()` để chuyển đổi dữ liệu từ bàn phím.", en: "Hint: use three input commands; to enter an integer, use `int()` to convert the data from the keyboard." } },
        { py: "m = int(input(\"Nhập số nguyên m: \"))\nn = int(input(\"Nhập số nguyên n: \"))\np = int(input(\"Nhập số nguyên p: \"))\nprint(\"Tổng ba số đã nhập là\", m + n + p)", vao: "3\n5\n7" }
      ],
      giang: [
        ["Task one. We enter three numbers and print their sum.", "Nhiệm vụ 1. Ta nhập ba số và in ra tổng."],
        ["Each number needs its own input command, inside int.", "Mỗi số cần một lệnh input riêng, đặt trong int."],
        ["Change the input data and run the program again.", "Đổi dữ liệu vào rồi chạy lại chương trình."]
      ],
      hoiGV: [
        ["What happens if we remove int from the three lines?", "Nếu bỏ int ở cả ba dòng thì sao?", "The program joins the strings: 357 instead of 15 (ghép xâu thành 357)."],
        ["What is the sum of 10, 20 and 30?", "Tổng của 10, 20 và 30 là bao nhiêu?", "60"]
      ],
      lenh: [["Type the program in IDLE, save it and press F5 to run.", "Gõ chương trình vào IDLE, lưu lại rồi nhấn F5 để chạy."], ["Raise your hand when you finish.", "Làm xong thì giơ tay."]],
      tu: [["natural number", "/ˈnætʃrəl ˈnʌmbə(r)/", "số tự nhiên"], ["sum", "/sʌm/", "tổng"], ["one by one", "/wʌn baɪ wʌn/", "lần lượt"]],
      meo: "Nhiệm vụ 1 trong KHBD. Với dữ liệu 3, 5, 7 chương trình in “Tổng ba số đã nhập là 15”. Học sinh khá có thể thử bỏ int() để thấy kết quả “357”."
    },

    /* ===== 20. Thực hành – Nhiệm vụ 2 ===== */
    {
      phut: 5,
      hd: { vi: "3. Luyện tập · Thực hành", en: "3. Practice" },
      tieu: { vi: "Nhiệm vụ 2. Nhập họ tên và tuổi", en: "Task 2. Enter a name and an age" },
      khoi: [
        { p: { vi: "Viết chương trình nhập họ tên, sau đó nhập tuổi học sinh. Chương trình đưa ra thông báo, ví dụ: Bạn Nguyễn Hoà Bình 15 tuổi.", en: "Write a program to enter a student's full name, then the age. The program shows a message, for example: Bạn Nguyễn Hoà Bình 15 tuổi (Nguyen Hoa Binh is 15 years old)." } },
        { p: { vi: "Hướng dẫn: hai lệnh nhập; khi nhập tuổi cần chuyển đổi dữ liệu.", en: "Hint: two input commands; convert the data when you enter the age." } },
        { py: "ten = input(\"Nhập họ tên học sinh: \")\ntuoi = int(input(\"Nhập tuổi: \"))\nprint(\"Bạn\", ten, tuoi, \"tuổi\")", vao: "Nguyễn Văn A\n15" }
      ],
      giang: [
        ["Task two. We enter a name and an age, then print a message.", "Nhiệm vụ 2. Ta nhập họ tên và tuổi rồi in ra thông báo."],
        ["The name is a string, so we do not need to convert it. The age is a number, so we use int.", "Họ tên là xâu nên không cần đổi kiểu. Tuổi là số nên dùng int."],
        ["When you test the program, use a made-up name, for example Nguyen Van A.", "Khi chạy thử, dùng tên giả định, ví dụ Nguyễn Văn A."]
      ],
      hoiGV: [
        ["Why don't we use int for the name?", "Vì sao không dùng int cho họ tên?", "A name is text (a string); int(\"Nguyễn Văn A\") would give an error."],
        ["How can the program also print the age next year?", "Làm sao chương trình in thêm tuổi năm sau?", "print(\"Năm sau bạn\", tuoi + 1, \"tuổi\")."]
      ],
      lenh: [["Use a made-up name when you test the program.", "Dùng tên giả định khi chạy thử."]],
      tu: [["full name", "/fʊl neɪm/", "họ tên"], ["age", "/eɪdʒ/", "tuổi"], ["made-up", "/ˌmeɪd ˈʌp/", "giả định, bịa ra"]],
      meo: "Nhiệm vụ 2 trong KHBD (mã KHBD có thừa một dấu “)” ở dòng nhập tên – đã bỏ). Kết quả với dữ liệu mẫu: “Bạn Nguyễn Văn A 15 tuổi”. Dữ liệu mẫu cố ý dùng tên giả theo yêu cầu bảo vệ dữ liệu cá nhân của KHBD."
    },

    /* ===== 21. Tích hợp AI 3: bảo vệ dữ liệu cá nhân ===== */
    {
      phut: 3,
      hd: { vi: "Năng lực số · AI", en: "Digital skills · AI" },
      tieu: { vi: "Nhờ AI xem mã – không đưa thông tin cá nhân", en: "Ask AI to review your code – keep personal data private" },
      khoi: [
        { p: { vi: "Nhiệm vụ: nhờ AI đánh giá mã Nhiệm vụ 2, có cách viết nào ngắn gọn hơn không. Ví dụ câu hỏi đã ẩn danh:", en: "Task: ask AI to review the code of Task 2: is there a shorter way? Example prompt with no personal data:" } },
        { ma: "Please check this Python code. Can I write it\nin a shorter way? Only use input(), int() and print().\n\nten = input(\"Nhập họ tên học sinh: \")\ntuoi = int(input(\"Nhập tuổi: \"))\nprint(\"Bạn\", ten, tuoi, \"tuổi\")\n\nTest data: Nguyen Van A, 15" },
        { ds: [
          { vi: "Tuyệt đối không gõ họ tên thật, tuổi thật, lớp, trường của mình vào cửa sổ chat AI.", en: "Never type your real name, real age, class or school into an AI chat." },
          { vi: "Dùng dữ liệu giả (ví dụ Nguyen Van A) khi chạy thử và khi hỏi AI.", en: "Use fake data (for example Nguyen Van A) for testing and for prompts." },
          { vi: "Ghi lại gợi ý của AI, tự chạy lại để kiểm tra.", en: "Write down the AI's suggestion and run it yourself to check." }
        ] }
      ],
      giang: [
        ["AI can review our code, but we must protect our personal data.", "AI có thể xem giúp mã, nhưng ta phải bảo vệ dữ liệu cá nhân."],
        ["Never type your real name, age, class or school into an AI chat.", "Không bao giờ gõ họ tên, tuổi, lớp, trường thật vào cửa sổ chat AI."],
        ["Use fake data like Nguyen Van A instead.", "Thay vào đó hãy dùng dữ liệu giả như Nguyễn Văn A."]
      ],
      hoiGV: [
        ["Why should we not put our real name in a prompt?", "Vì sao không nên đưa tên thật vào câu hỏi gửi AI?", "Our data can be stored or shared; we must protect our privacy (dữ liệu có thể bị lưu, bị lộ)."],
        ["What did the AI suggest? Does it still work?", "AI gợi ý gì? Mã đó còn chạy đúng không?", "Free answer – check by running it (tự chạy để kiểm tra)."]
      ],
      lenh: [["Check your prompt before you send it.", "Kiểm tra câu hỏi trước khi gửi."]],
      tu: [["personal data", "/ˈpɜːsənl ˈdeɪtə/", "dữ liệu cá nhân"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"], ["fake data", "/feɪk ˈdeɪtə/", "dữ liệu giả"], ["review", "/rɪˈvjuː/", "đánh giá, xem lại"]],
      meo: "Theo KHBD: NLS 4.1 – Bảo vệ thiết bị và dữ liệu cá nhân (bậc 4); NLb – đạo đức AI, bảo mật dữ liệu cá nhân. Sản phẩm: prompt mẫu không chứa thông tin định danh. Prompt tiếng Việt gợi ý trong KHBD: “Hãy kiểm tra đoạn mã Python sau: (dán code). Gợi ý cho tôi cách gộp lệnh nhập tên và tuổi”."
    },

    /* ===== 22. Luyện tập SGK ===== */
    {
      phut: 4,
      hd: { vi: "3. Luyện tập", en: "3. Exercises" },
      tieu: { vi: "Luyện tập", en: "Exercises" },
      khoi: [
        { p: { vi: "1. Những lệnh nào sau đây bị báo lỗi? a) `int(\"12+45\")`  b) `float(123.56)`  c) `float(\"123,5.5\")`", en: "1. Which commands give an error? a) `int(\"12+45\")`  b) `float(123.56)`  c) `float(\"123,5.5\")`" } },
        { hoi: {
          cau: { vi: "Chọn đáp án đúng cho câu 1:", en: "Choose the correct answer for question 1:" },
          chon: [{ vi: "Chỉ a", en: "Only a" }, { vi: "a và c", en: "a and c" }, { vi: "b và c", en: "b and c" }, { vi: "Cả ba", en: "All three" }],
          dung: 1,
          giai: { vi: "a lỗi vì xâu là biểu thức; c lỗi vì có dấu phẩy; float(123.56) = 123.56.", en: "a fails because the string is an expression; c fails because of the comma; float(123.56) = 123.56." }
        } },
        { p: { vi: "2. Vì sao khi nhập một số thực cần viết lệnh `float(input())`?", en: "2. Why do we write `float(input())` to enter a real number?" } }
      ],
      giang: [
        ["Let's do the exercises in the textbook.", "Cùng làm phần luyện tập trong sách."],
        ["Question one: which commands give an error?", "Câu 1: những lệnh nào báo lỗi?"],
        ["Question two: why do we need float around input?", "Câu 2: vì sao cần float bao ngoài input?"]
      ],
      hoiGV: [
        ["Why does float(\"123,5.5\") give an error?", "Vì sao float(\"123,5.5\") báo lỗi?", "It has a comma; it is not a correct number (có dấu phẩy, không phải số hợp lệ)."],
        ["Answer question two in English.", "Trả lời câu 2 bằng tiếng Anh.", "Because input() returns a string; float() changes it into a real number so we can calculate."]
      ],
      lenh: [["Answer in full sentences, please.", "Các em trả lời thành câu đầy đủ nhé."]],
      tu: [["calculate", "/ˈkælkjuleɪt/", "tính toán"], ["return", "/rɪˈtɜːn/", "trả về"]],
      meo: "Phần Luyện tập trong KHBD (SGK). Đáp án câu 2: vì input() trả về xâu; float() đổi xâu đó thành số thực để tính toán được."
    },

    /* ===== 23. Vận dụng 1 ===== */
    {
      phut: 4,
      hd: { vi: "4. Vận dụng", en: "4. Application" },
      tieu: { vi: "Vận dụng 1. Đổi số giây ra ngày, giờ, phút, giây", en: "Application 1. Seconds to days, hours, minutes and seconds" },
      khoi: [
        { p: { vi: "Nhập số giây ss từ bàn phím. Thông báo ra màn hình thời gian ss giây sau khi đổi ra ngày, giờ, phút, giây. Em viết tiếp các dòng còn thiếu.", en: "Enter a number of seconds ss. Show this time in days, hours, minutes and seconds. Finish the missing lines." } },
        { py: "ss = int(input(\"Nhập số giây: \"))\nngay = ss // 86400        # 1 ngày = 86400 giây\ncon_lai = ss % 86400\ngio = con_lai // 3600     # 1 giờ = 3600 giây\n# Em viết tiếp: tính số phút, số giây còn lại\nprint(ss, \"giây =\", ngay, \"ngày\", gio, \"giờ ...\")", vao: "100000" },
        { p: { vi: "Gợi ý: `con_lai = con_lai % 3600`, `phut = con_lai // 60`, `giay = con_lai % 60`.", en: "Hint: `con_lai = con_lai % 3600`, `phut = con_lai // 60`, `giay = con_lai % 60`." } }
      ],
      giang: [
        ["One day has 86400 seconds, and one hour has 3600 seconds.", "Một ngày có 86400 giây, một giờ có 3600 giây."],
        ["Integer division gives the number of days. The remainder is what is left.", "Phép chia lấy phần nguyên cho số ngày. Phép chia lấy dư cho phần còn lại."],
        ["Finish the program to find the minutes and the seconds.", "Các em viết tiếp để tính số phút và số giây."]
      ],
      hoiGV: [
        ["Why do we need int in the first line?", "Vì sao dòng đầu cần int?", "We need a number to use // and % (cần số để chia)."],
        ["What is 100000 seconds in days, hours, minutes and seconds?", "100000 giây bằng bao nhiêu ngày, giờ, phút, giây?", "1 day 3 hours 46 minutes 40 seconds."]
      ],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]],
      tu: [["integer division", "/ˈɪntɪdʒə(r) dɪˈvɪʒn/", "chia lấy phần nguyên (//)"], ["remainder", "/rɪˈmeɪndə(r)/", "số dư (%)"], ["missing", "/ˈmɪsɪŋ/", "còn thiếu"]],
      meo: "KHBD giao Vận dụng 1 về nhà; có thể cho học sinh khá làm tại lớp. Lời giải đầy đủ: thêm `con_lai = con_lai % 3600`, `phut = con_lai // 60`, `giay = con_lai % 60` và in `print(ss, \"giây =\", ngay, \"ngày\", gio, \"giờ\", phut, \"phút\", giay, \"giây\")`. Với ss = 100000: 1 ngày 3 giờ 46 phút 40 giây. Mã chưa sửa in “100000 giây = 1 ngày 3 giờ ...”."
    },

    /* ===== 24. Vận dụng 2 – Heron ===== */
    {
      phut: 3,
      hd: { vi: "4. Vận dụng", en: "4. Application" },
      tieu: { vi: "Vận dụng 2. Chu vi và diện tích tam giác", en: "Application 2. Perimeter and area of a triangle" },
      khoi: [
        { p: { vi: "Nhập ba số thực dương a, b, c là độ dài ba cạnh của một tam giác. Tính chu vi và diện tích theo công thức Heron: S = √(p(p − a)(p − b)(p − c)), p là nửa chu vi.", en: "Enter three positive real numbers a, b, c, the sides of a triangle. Find the perimeter and the area with Heron's formula: S = √(p(p − a)(p − b)(p − c)), where p is half the perimeter." } },
        { py: "a = float(input(\"Nhập a: \"))\nb = float(input(\"Nhập b: \"))\nc = float(input(\"Nhập c: \"))\ncv = a + b + c\np = cv / 2\ns = (p * (p - a) * (p - b) * (p - c)) ** 0.5\nprint(\"Chu vi:\", cv, \"- Diện tích:\", s)", vao: "3\n4\n5" },
        { p: { vi: "`** 0.5` là lũy thừa 0,5, chính là căn bậc hai.", en: "`** 0.5` means “to the power of 0.5”, which is the square root." } }
      ],
      giang: [
        ["The sides can be real numbers, so we use float.", "Các cạnh có thể là số thực nên ta dùng float."],
        ["p is half the perimeter. Then we use Heron's formula.", "p là nửa chu vi. Sau đó ta dùng công thức Heron."],
        ["We have not learned a square root command. But x to the power of 0.5 is the square root of x.", "Ta chưa học lệnh căn bậc hai. Nhưng x lũy thừa 0.5 chính là căn bậc hai của x."]
      ],
      hoiGV: [
        ["Why do we use float, not int?", "Vì sao dùng float chứ không dùng int?", "The sides can have decimal parts, for example 2.5 (cạnh có thể là số thập phân)."],
        ["For a = 3, b = 4, c = 5, what are the perimeter and the area?", "Với a = 3, b = 4, c = 5, chu vi và diện tích bằng bao nhiêu?", "Perimeter 12.0, area 6.0."]
      ],
      lenh: [["Try another triangle: 5, 5, 6.", "Thử tam giác khác: 5, 5, 6."]],
      tu: [["perimeter", "/pəˈrɪmɪtə(r)/", "chu vi"], ["area", "/ˈeəriə/", "diện tích"], ["square root", "/ˌskweə ˈruːt/", "căn bậc hai"], ["side", "/saɪd/", "cạnh"]],
      meo: "Bài về nhà trong KHBD. Kết quả: 3, 4, 5 → “Chu vi: 12.0 - Diện tích: 6.0”; 5, 5, 6 → chu vi 16.0, diện tích 12.0. Chưa học if nên chưa kiểm tra điều kiện tam giác; học sinh tự nhập đúng."
    },

    /* ===== 25. Tích hợp AI 4: phản biện mã AI ===== */
    {
      phut: 3,
      hd: { vi: "Năng lực số · AI", en: "Digital skills · AI" },
      tieu: { vi: "Phản biện mã do AI viết", en: "Think critically about AI code" },
      khoi: [
        { p: { vi: "Khi hỏi AI “Viết giúp tôi công thức Heron bằng Python”, AI có thể trả lời bằng lệnh chưa học:", en: "When you ask AI “Write Heron's formula in Python for me”, it may use commands we have not learned:" } },
        { cot: [
          [{ ma: "# AI có thể viết:\nimport math\ns = math.sqrt(p * (p - a) * (p - b) * (p - c))" }],
          [{ ma: "# Em sửa cho hợp bài 18:\ns = (p * (p - a) * (p - b) * (p - c)) ** 0.5" }]
        ] },
        { ds: [
          { vi: "Nhận ra dòng lạ (`import math`, `math.sqrt`) mà em chưa học.", en: "Find the strange lines (`import math`, `math.sqrt`) that we have not learned." },
          { vi: "Chọn cách phù hợp với kiến thức hiện tại: `** 0.5`.", en: "Choose the way that fits what we know now: `** 0.5`." },
          { vi: "Giải thích được vì sao em không chép nguyên mã của AI.", en: "Explain why you did not copy the AI's code as it is." }
        ] }
      ],
      giang: [
        ["AI may give a solution that is too difficult for our level.", "AI có thể đưa ra cách giải vượt quá trình độ hiện tại."],
        ["Here AI uses import math and math dot sqrt. We have not learned them yet.", "Ở đây AI dùng import math và math.sqrt. Ta chưa học hai lệnh này."],
        ["We change it to power 0.5. The result is the same.", "Ta sửa thành lũy thừa 0.5. Kết quả vẫn như nhau."]
      ],
      hoiGV: [
        ["Which lines are new to you?", "Dòng nào em chưa gặp?", "import math and math.sqrt."],
        ["Why should we not copy the AI's code as it is?", "Vì sao không nên chép nguyên mã của AI?", "We must understand every line and use what we have learned (phải hiểu từng dòng)."]
      ],
      lenh: [["Show me the line you changed.", "Cho thầy/cô xem dòng em đã sửa."]],
      tu: [["solution", "/səˈluːʃn/", "lời giải, giải pháp"], ["critical thinking", "/ˈkrɪtɪkl ˈθɪŋkɪŋ/", "tư duy phản biện"], ["level", "/ˈlevl/", "trình độ, cấp độ"]],
      meo: "Theo KHBD: NLS 1.2 – Đánh giá dữ liệu, thông tin và nội dung số (bậc 4); NLc – đánh giá, phản biện giải pháp AI. Sản phẩm: tệp mã tính diện tích tam giác đã tinh chỉnh từ bản AI. Học sinh trình bày phần tự phân tích và phần AI hỗ trợ ở tiết sau. Mã mẫu “AI có thể viết” là ví dụ minh hoạ, không phải trả lời thật của một AI cụ thể."
    },

    /* ---- 26. Thêm: ôn tập – ghép thẻ ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố", en: "Review" },
      tieu: { vi: "Ôn tập: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["input", "dữ liệu vào, nhập"],
            ["output", "dữ liệu ra, đưa ra"],
            ["keyboard", "bàn phím"],
            ["string", "xâu kí tự"],
            ["integer", "số nguyên"],
            ["real number", "số thực"],
            ["convert", "chuyển đổi"],
            ["error message", "thông báo lỗi"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “convert” mean?", "“Convert” nghĩa là gì?", "To change data from one type to another (chuyển đổi)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Trò chơi thêm (KHBD không có). Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- 27. Thêm: ôn tập – đúng hay sai ---- */
    {
      them: true, phut: 4,
      hd: { vi: "Củng cố", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ tay: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Everyone shows your answer: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Lệnh `input()` luôn trả về một xâu kí tự.", en: "`input()` always returns a string.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`int(12.6)` cho kết quả 13.", en: "`int(12.6)` gives 13.", dung: false,
              giai: { vi: "Sai. int() bỏ phần thập phân: kết quả 12.", en: "False. int() drops the decimal part: the result is 12." } },
            { vi: "`float(8)` cho kết quả 8.0.", en: "`float(8)` gives 8.0.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`int(\"12+45\")` cho kết quả 57.", en: "`int(\"12+45\")` gives 57.", dung: false,
              giai: { vi: "Sai. int() không đổi được xâu là biểu thức, báo lỗi ValueError.", en: "False. int() cannot convert a string with an expression: ValueError." } },
            { vi: "`type(3 > 2)` cho kết quả `<class 'bool'>`.", en: "`type(3 > 2)` gives `<class 'bool'>`.", dung: true,
              giai: { vi: "Đúng. Kết quả phép so sánh có kiểu bool.", en: "True. A comparison gives a bool value." } },
            { vi: "`str(2 > 3)` cho kết quả `'False'`.", en: "`str(2 > 3)` gives `'False'`.", dung: true,
              giai: { vi: "Đúng. 2 > 3 là False, đổi thành xâu 'False'.", en: "True. 2 > 3 is False, converted to the string 'False'." } },
            { vi: "Muốn nhập số thực, ta viết `x = input(float())`.", en: "To enter a real number, we write `x = input(float())`.", dung: false,
              giai: { vi: "Sai. Phải viết x = float(input()).", en: "False. We write x = float(input())." } },
            { vi: "Khi hỏi AI, nên dùng họ tên thật của mình để chạy thử.", en: "When we ask AI, we should test with our real full name.", dung: false,
              giai: { vi: "Sai. Dùng dữ liệu giả, ví dụ Nguyễn Văn A.", en: "False. Use fake data, for example Nguyen Van A." } }
          ]
        } }
      ],
      giang: [
        ["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"],
        ["Thumbs up for true, thumbs down for false.", "Giơ ngón cái lên là đúng, chúc xuống là sai."]
      ],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", ""]],
      lenh: [["Thumbs up or thumbs down?", "Giơ ngón cái lên hay xuống?"], ["Ready? Show me!", "Sẵn sàng chưa? Giơ tay!"]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"], ["statement", "/ˈsteɪtmənt/", "câu phát biểu"]],
      meo: "Trò chơi thêm (KHBD không có). Cả lớp cùng chơi: bấm theo ý kiến số đông. Với câu sai, hỏi học sinh sửa lại cho đúng. Tùy thời gian, chọn 1 trong 2 trò ôn tập."
    },

    /* ===== 28. Tổng kết + phiếu ra về ===== */
    {
      phut: 4,
      hd: { vi: "Tổng kết", en: "Summary" },
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "`input(<dòng thông báo>)` nhập dữ liệu từ bàn phím, luôn trả về xâu; `print()` đưa một hay nhiều dữ liệu ra màn hình.", en: "`input(<prompt message>)` gets data from the keyboard and always returns a string; `print()` shows one or more values on the screen." },
          { vi: "Kiểu cơ bản: int, float, str, bool; `type()` cho biết kiểu dữ liệu.", en: "Basic types: int, float, str, bool; `type()` tells the data type." },
          { vi: "`int()`, `float()`, `str()` chuyển đổi kiểu; không đổi được xâu là biểu thức.", en: "`int()`, `float()`, `str()` convert types; they cannot convert a string with an expression." },
          { vi: "Nhập số: `int(input())`, `float(input())`.", en: "Entering numbers: `int(input())`, `float(input())`." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: chương trình in gì nếu nhập 4?", en: "Exit ticket: what does the program print if you enter 4?" },
          chon: ["44", "8", "8.0", { vi: "Báo lỗi", en: "An error" }],
          dung: 2,
          giai: { vi: "x = float(\"4\") = 4.0; 4.0 * 2 = 8.0 (kiểu float).", en: "x = float(\"4\") = 4.0; 4.0 * 2 = 8.0 (a float)." }
        } },
        { ma: "x = float(input(\"Nhập x: \"))\nprint(x * 2)" },
        { p: { vi: "Về nhà: hoàn thành Vận dụng 1, 2 (có thể dùng AI nhưng phải phản biện) và đọc trước Bài 19: Câu lệnh rẽ nhánh if.", en: "Homework: finish Applications 1 and 2 (you may use AI, but think critically) and read Lesson 19: The if statement." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["How do we enter an integer from the keyboard?", "Nhập một số nguyên từ bàn phím thế nào?", "n = int(input(\"…\"))."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]],
      tu: [["exit ticket", "/ˈeksɪt ˈtɪkɪt/", "phiếu ra về"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Bài tập về nhà theo KHBD: Vận dụng 1 (đổi số giây) và Vận dụng 2 (Heron, phản biện mã AI); thầy/cô nhận xét vào tiết sau."
    },

    /* ===== 29. Cảm ơn ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [
        { p: { vi: "Hẹn gặp lại ở Bài 19. Câu lệnh rẽ nhánh if.", en: "See you in Lesson 19. The if statement." } }
      ],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please turn off your computers and tidy up your desks.", "Các em tắt máy và sắp xếp bàn ghế gọn gàng."]]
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
              "input",
              "/ˈɪnpʊt/",
              "nhập (dữ liệu vào)"
            ],
            [
              "output",
              "/ˈaʊtpʊt/",
              "xuất (dữ liệu ra)"
            ],
            [
              "prompt",
              "/prɒmpt/",
              "lời nhắc"
            ],
            [
              "data type",
              "/ˈdeɪtə taɪp/",
              "kiểu dữ liệu"
            ],
            [
              "convert",
              "/kənˈvɜːt/",
              "chuyển đổi"
            ],
            [
              "integer",
              "/ˈɪntɪdʒə(r)/",
              "số nguyên"
            ],
            [
              "real number",
              "/rɪəl ˈnʌmbə(r)/",
              "số thực"
            ],
            [
              "error message",
              "/ˈerə ˈmesɪdʒ/",
              "thông báo lỗi"
            ],
            [
              "personal data",
              "/ˈpɜːsənl ˈdeɪtə/",
              "dữ liệu cá nhân"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "input",
        "/ˈɪnpʊt/",
        "nhập (dữ liệu vào)"
      ],
      [
        "output",
        "/ˈaʊtpʊt/",
        "xuất (dữ liệu ra)"
      ],
      [
        "prompt",
        "/prɒmpt/",
        "lời nhắc"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: input.",
        "Các em nghe và nhắc lại: input."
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
          "vi": "Máy tính đã cài Python (IDLE), ti vi (hoặc máy chiếu); bài giảng song ngữ này (có ô chạy Python trên web).",
          "en": "A computer with Python (IDLE), TV (or projector); this bilingual slideshow (with in-browser Python cells)."
        },
        {
          "vi": "Phòng máy cài Python.",
          "en": "A computer room with Python."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 18 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 18 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc thông báo lỗi tiếng Anh, ô “Try it” và Worksheet 18. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading English error messages, the “Try it” cells and Worksheet 18. Beginner classes: Level 1 – only the word list and the command names."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "input",
          "am": "/ˈɪnpʊt/",
          "nghia": "nhập (dữ liệu vào)",
          "cau": "input() gets data from the keyboard."
        },
        {
          "tu": "output",
          "am": "/ˈaʊtpʊt/",
          "nghia": "xuất (dữ liệu ra)",
          "cau": "print() shows the output on the screen."
        },
        {
          "tu": "prompt",
          "am": "/prɒmpt/",
          "nghia": "lời nhắc",
          "cau": "The prompt tells the user what to type."
        },
        {
          "tu": "data type",
          "am": "/ˈdeɪtə taɪp/",
          "nghia": "kiểu dữ liệu",
          "cau": "type(3.5) shows the data type float."
        },
        {
          "tu": "convert",
          "am": "/kənˈvɜːt/",
          "nghia": "chuyển đổi",
          "cau": "int() converts a string to an integer."
        },
        {
          "tu": "integer",
          "am": "/ˈɪntɪdʒə(r)/",
          "nghia": "số nguyên",
          "cau": "int(\"25\") gives the integer 25."
        },
        {
          "tu": "real number",
          "am": "/rɪəl ˈnʌmbə(r)/",
          "nghia": "số thực",
          "cau": "float(\"2.5\") gives the real number 2.5."
        },
        {
          "tu": "error message",
          "am": "/ˈerə ˈmesɪdʒ/",
          "nghia": "thông báo lỗi",
          "cau": "Read the error message to find the mistake."
        },
        {
          "tu": "personal data",
          "am": "/ˈpɜːsənl ˈdeɪtə/",
          "nghia": "dữ liệu cá nhân",
          "cau": "Do not paste personal data into an AI chatbot."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Hướng dẫn",
              "en": "Giving instructions"
            },
            "mau": [
              "Type your name and press Enter.",
              "Convert the input to an integer with int()."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả lệnh",
              "en": "Describing commands"
            },
            "mau": [
              "input() always returns a string.",
              "type() tells us the data type of a value."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "Python shows a ValueError because \"2.5\" is not an integer.",
              "The result is \"57\" because we joined two strings."
            ]
          },
          {
            "chucNang": {
              "vi": "Khuyên dùng AI an toàn",
              "en": "Using AI safely"
            },
            "mau": [
              "Remove personal data before you ask AI to check your code.",
              "Check the AI's code with your own test data."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi viết lời nhắc cho lệnh input(), đọc và giải thích thông báo lỗi (ValueError), và khi hỏi AI giải thích lỗi rồi tự kiểm tra.",
          "en": "Students use English when they write input() prompts, read and explain error messages (ValueError), and ask AI to explain errors, then check for themselves."
        }
      },
      "c4": {
        "content": {
          "vi": "Lệnh input(), print(); lệnh type(); chuyển đổi kiểu int(), float(), str(); nhập số nguyên, số thực; chương trình tính tổng, đổi giây, chu vi diện tích tam giác.",
          "en": "input() and print(); type(); converting with int(), float(), str(); entering integers and real numbers; programs for sums, converting seconds, triangle perimeter and area."
        },
        "communication": {
          "vi": "Hướng dẫn, mô tả lệnh, giải thích lỗi, khuyên dùng AI an toàn.",
          "en": "Give instructions, describe commands, explain errors, use AI safely."
        },
        "cognition": {
          "vi": "Dự đoán kiểu và giá trị; tìm nguyên nhân lỗi; đánh giá phê phán mã do AI viết.",
          "en": "Predict types and values; find causes of errors; think critically about AI code."
        },
        "culture": {
          "vi": "Giữ an toàn dữ liệu cá nhân khi dùng AI; tự kiểm chứng kết quả.",
          "en": "Keep personal data private when using AI; check results yourself."
        }
      },
      "phieu": {
        "tomTat": [
          "input(prompt) shows the prompt and gets data from the keyboard; it always returns a string.",
          "print(a, b, …) shows values on the screen, separated by spaces.",
          "type(x) gives the data type: int, float, str or bool.",
          "int(), float() and str() convert data. int(\"2.5\") gives a ValueError; int(2.7) gives 2.",
          "To enter a number, convert right after input: n = int(input(\"n = \")) or x = float(input(\"x = \"))."
        ],
        "viDu": {
          "de": "Write a program that enters three natural numbers and prints their sum.",
          "buoc": [
            "Step 1 – a = int(input(\"a = \")); b = int(input(\"b = \")); c = int(input(\"c = \"))",
            "Step 2 – s = a + b + c",
            "Step 3 – print(\"Sum:\", s). Test with 2, 5, 8 → Sum: 15."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "What does input() always return?",
            "chon": [
              "an integer",
              "a real number",
              "a string",
              "a Boolean"
            ],
            "dung": 2,
            "dap": "C. a string."
          },
          {
            "loai": "ghep",
            "de": "Match each command with what it does.",
            "cap": [
              [
                "int(\"7\")",
                "chuyển thành số nguyên 7"
              ],
              [
                "float(\"7\")",
                "chuyển thành số thực 7.0"
              ],
              [
                "str(7)",
                "chuyển thành xâu \"7\""
              ],
              [
                "type(7)",
                "cho biết kiểu int"
              ]
            ],
            "dap": "1 – số nguyên 7; 2 – số thực 7.0; 3 – xâu \"7\"; 4 – kiểu int."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "input(\"5\") + input(\"7\") always gives 12.",
                "dung": false
              },
              {
                "en": "int(9.8) gives 9.",
                "dung": true
              },
              {
                "en": "int(\"3.5\") causes a ValueError.",
                "dung": true
              },
              {
                "en": "It is safe to paste your phone number into an AI chatbot.",
                "dung": false
              }
            ],
            "dap": "F – T – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blank to enter a real number: x = ______(input(\"x = \"))",
            "dap": "float."
          },
          {
            "loai": "giaiThich",
            "de": "A friend writes a = input(\"a = \") and b = input(\"b = \"), then print(a + b) shows 57 for 5 and 7. Explain the mistake and fix it in English.",
            "dap": "Example: input() returns strings, so a + b joins \"5\" and \"7\". Use a = int(input(\"a = \")) and b = int(input(\"b = \"))."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 18 (Các lệnh vào ra đơn giản)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Dùng được input(), print() có lời nhắc.",
            "en": "Uses input() and print() with prompts."
          },
          {
            "vi": "Xác định kiểu dữ liệu bằng type(); chuyển đổi kiểu bằng int(), float(), str().",
            "en": "Finds data types with type() and converts with int(), float(), str()."
          },
          {
            "vi": "Viết được chương trình nhập số, tính toán và in kết quả.",
            "en": "Writes programs that enter numbers, calculate and print results."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: input, output, prompt, convert, data type, error message.",
            "en": "Uses the key words correctly: input, output, prompt, convert, data type, error message."
          },
          {
            "vi": "Viết được lời nhắc tiếng Anh; giải thích một lỗi bằng câu “… because …”.",
            "en": "Writes English prompts and explains an error with “… because …”."
          }
        ],
        "exit": [
          {
            "vi": "Viết lệnh nhập một số nguyên n có lời nhắc tiếng Anh.",
            "en": "Write a command to enter an integer n with an English prompt."
          },
          {
            "vi": "Vì sao không nên dán dữ liệu cá nhân vào chatbot?",
            "en": "Why should you not paste personal data into a chatbot?"
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, chương trình biết hỏi",
          "en": "Warm-up: objectives, key words, crossword, a program that asks"
        },
        "slide": [
          1,
          5
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; thấy chương trình cần nhận dữ liệu từ người dùng.",
          "en": "Know the objectives; meet the key words; see that programs need data from users."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; chương trình “hỏi” người dùng.",
          "en": "Objectives; the 9-word list; the crossword; a program that “asks” the user."
        },
        "sanPham": {
          "vi": "HS đoán cách chương trình nhận dữ liệu.",
          "en": "Ss guess how the program gets data."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4), khởi động (slide 5).",
            "en": "T introduces the objectives, models the words (slides 1–3), runs the crossword (slide 4) and the warm-up (slide 5).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS giải ô chữ; dự đoán.",
            "en": "Ss solve the crossword and guess.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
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
            "vi": "GV dẫn vào lệnh input().",
            "en": "T leads in to input().",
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
          "vi": "Hình thành kiến thức 1: lệnh input() và print()",
          "en": "New knowledge 1: input() and print()"
        },
        "slide": [
          6,
          10
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Dùng input() có lời nhắc và print() nhiều giá trị.",
          "en": "Use input() with a prompt and print() with several values."
        },
        "noiDung": {
          "vi": "Lệnh input(); thử nhập dữ liệu; lệnh print(); ghi nhớ và câu hỏi nhanh; hỏi AI thêm ví dụ rồi tự kiểm tra.",
          "en": "input(); trying input; print(); remember and quick check; asking AI for more examples and checking them."
        },
        "sanPham": {
          "vi": "Chương trình hỏi tên và chào.",
          "en": "A program that asks for a name and says hello."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 6, 8).",
            "en": "T presents and demonstrates (slides 6, 8).",
            "noi": [
              [
                "input() always gives you a string.",
                "input() luôn trả về một xâu."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô Try it (slide 7); hỏi AI ví dụ (slide 10).",
            "en": "Ss run the Try it cell (slide 7) and ask AI for examples (slide 10).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh (slide 9).",
            "en": "Ss do the quick check (slide 9).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt cú pháp hai lệnh.",
            "en": "T sums up the syntax of both commands.",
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
          "vi": "Hình thành kiến thức 2: kiểu dữ liệu và chuyển đổi kiểu",
          "en": "New knowledge 2: data types and conversion"
        },
        "slide": [
          11,
          17
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Dùng type(); chuyển đổi bằng int(), float(), str(); hiểu thông báo lỗi.",
          "en": "Use type(); convert with int(), float(), str(); understand error messages."
        },
        "noiDung": {
          "vi": "Lệnh type(); bài tập 1; int(); float(), str(); lưu ý xâu có công thức; dùng AI hiểu thông báo lỗi; bài tập 2.",
          "en": "type(); Exercise 1; int(); float() and str(); strings with a formula; using AI to understand errors; Exercise 2."
        },
        "sanPham": {
          "vi": "Bảng kiểu và giá trị; giải thích lỗi ValueError.",
          "en": "A table of types and values; an explanation of ValueError."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 11, 13–15).",
            "en": "T presents and demonstrates (slides 11, 13–15).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm bài tập 1, 2 (slide 12, 17); cố ý gây lỗi rồi hỏi AI (slide 16).",
            "en": "Ss do Exercises 1 and 2 (slides 12, 17) and cause an error on purpose, then ask AI (slide 16).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc thông báo lỗi và giải thích.",
            "en": "Ss read the error message and explain it.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: chuyển kiểu ngay sau khi nhập.",
            "en": "T concludes: convert right after input.",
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
          "vi": "Thực hành: nhập số và viết chương trình",
          "en": "Practice: entering numbers and writing programs"
        },
        "slide": [
          18,
          22
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nhập số nguyên, số thực; viết chương trình tính tổng, nhập tên tuổi.",
          "en": "Enter integers and real numbers; write programs for a sum and for name and age."
        },
        "noiDung": {
          "vi": "Nhập số; câu hỏi; nhiệm vụ 1: tổng ba số; nhiệm vụ 2: tên và tuổi; nhờ AI xem mã, giữ kín dữ liệu cá nhân.",
          "en": "Entering numbers; question; Task 1: sum of three numbers; Task 2: name and age; asking AI to review code while keeping personal data private."
        },
        "sanPham": {
          "vi": "Hai chương trình chạy đúng.",
          "en": "Two programs that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng (slide 18), giao câu hỏi và nhiệm vụ (slide 19–21).",
            "en": "T presents (slide 18) and sets the question and tasks (slides 19–21).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy, thử dữ liệu.",
            "en": "Ss write, run and test their programs.",
            "noi": [
              [
                "Use a made-up name, not your real data.",
                "Dùng tên tự đặt, không dùng dữ liệu thật."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS chia sẻ kết quả thử.",
            "en": "Ss share their test results.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc giữ kín dữ liệu cá nhân khi dùng AI (slide 22).",
            "en": "T concludes; keep personal data private when using AI (slide 22).",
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
          23,
          26
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vận dụng: đổi giây, chu vi diện tích tam giác; đánh giá phê phán mã AI.",
          "en": "Apply: converting seconds, triangle perimeter and area; think critically about AI code."
        },
        "noiDung": {
          "vi": "Bài tập; vận dụng 1 đổi giây; vận dụng 2 tam giác (công thức Heron); suy nghĩ phê phán về mã AI.",
          "en": "Exercises; Application 1: converting seconds; Application 2: the triangle (Heron's formula); thinking critically about AI code."
        },
        "sanPham": {
          "vi": "Chương trình vận dụng chạy đúng.",
          "en": "Application programs that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập và vận dụng (slide 23–25).",
            "en": "T sets the exercises and applications (slides 23–25).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, so với lời giải AI (slide 26).",
            "en": "Ss solve and compare with an AI solution (slide 26).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS chỉ ra chỗ mã AI chưa đúng hoặc chưa hợp trình độ.",
            "en": "Ss point out where the AI code is wrong or above their level.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: luôn tự thử mã với dữ liệu kiểm tra.",
            "en": "T concludes: always test code with your own data.",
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
          27,
          30
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Đúng/Sai; tổng kết; Worksheet 18; chuẩn bị Bài 19.",
          "en": "Matching, true/false; summary; Worksheet 18; preparing Lesson 19."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 27–28), chiếu tổng kết (slide 29).",
            "en": "T runs the games (slides 27–28) and shows the summary (slide 29).",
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
            "vi": "GV nhận xét, giao Worksheet 18, dặn chuẩn bị Bài 19 (slide 30).",
            "en": "T comments, sets Worksheet 18 and asks Ss to prepare Lesson 19 (slide 30).",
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
