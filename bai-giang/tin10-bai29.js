/* Bài giảng song ngữ – Tin học 10 – Bài 29. Nhận biết lỗi chương trình
   Bài TỰ SOẠN từ kế hoạch bài dạy (KHBD) của thầy Lâm Thế Phong, KHÔNG có PowerPoint gốc:
   mọi slide là slide tự dựng (tieu, hd, khoi), không có `pptx`, `dich`, `ppt: N`.
   Trình tự theo KHBD: Khởi động → HĐ1 Nhận biết lỗi chương trình → HĐ2 Một số lỗi ngoại lệ thường gặp
   → HĐ3 Thực hành (Nhiệm vụ 1, 2) → Luyện tập → Vận dụng → Củng cố. Có các ý tích hợp NLS & AI của KHBD.
   Slide có `them: true` = phần thêm cho tiết dạy (trò chơi; có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa trong ô "Dữ liệu vào" rồi chạy lại).
   Nhiều ô Python CỐ Ý có lỗi để học sinh bấm chạy và đọc thông báo lỗi.
   Thông báo lỗi trong bài đã chạy thử bằng Python 3; trên trang, dòng vị trí lỗi có dạng File "<exec>", line … */
window.BAI_GIANG = {
  ma: "tin10-bai29",
  tieuDe: { vi: "Bài 29. Nhận biết lỗi chương trình", en: "Lesson 29. Recognising program errors" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Tin học 10 · Bài 29", en: "Computer Science 10 · Lesson 29" },
      tieu: { vi: "Bài 29. Nhận biết lỗi chương trình", en: "Lesson 29. Recognising program errors" },
      khoi: [
        { p: { vi: "Tin học 10 · Kết nối tri thức với cuộc sống", en: "Computer Science 10 · Kết nối tri thức (Connecting Knowledge with Life)" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 29: recognising program errors.", "Hôm nay chúng ta học Bài 29: Nhận biết lỗi chương trình."],
        ["Every programmer makes mistakes. A good programmer knows how to find them.", "Lập trình viên nào cũng mắc lỗi. Lập trình viên giỏi biết cách tìm ra lỗi."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 29, please.", "Các em mở sách đến Bài 29."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["error", "/ˈerə(r)/", "lỗi"], ["recognise", "/ˈrekəɡnaɪz/", "nhận biết"], ["programmer", "/ˈprəʊɡræmə(r)/", "lập trình viên"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 1,
      hd: { vi: "Mục tiêu bài học", en: "Lesson objectives" },
      tieu: { vi: "Sau bài này em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "Biết và phân biệt được một số loại lỗi chương trình.", en: "Know and tell apart some types of program errors." },
          { vi: "Biết được một vài lỗi ngoại lệ thường gặp trong Python.", en: "Know some common exceptions in Python." }
        ], so: true },
        { p: { vi: "Năng lực: tự chủ và tự học; giao tiếp và hợp tác; giải quyết vấn đề và sáng tạo. Phẩm chất: nghiêm túc, tập trung, tích cực, chủ động.", en: "Skills: self-study; communication and teamwork; problem solving and creativity. Attitudes: serious, focused, active." } }
      ],
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we learn the types of program errors. Second, we learn some common exceptions.", "Thứ nhất, ta học các loại lỗi chương trình. Thứ hai, ta học một số lỗi ngoại lệ thường gặp."]
      ],
      hoiGV: [["Who can read the objectives aloud?", "Em nào đọc to mục tiêu?", "Know and tell apart some types of program errors; know some common exceptions."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["type", "/taɪp/", "loại"], ["exception", "/ɪkˈsepʃn/", "ngoại lệ"]],
      meo: "Mục tiêu, năng lực, phẩm chất lấy đúng theo KHBD."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "ERROR",
          hang: [
            { dap: "WHILE", vt: 4, goiY: { vi: "Lệnh lặp với số lần lặp chưa biết trước.", en: "The loop with an unknown number of repetitions." } },
            { dap: "RANGE", vt: 0, goiY: { vi: "Hàm tạo ra dãy số, thường dùng sau từ khóa for. Ví dụ: ___(3) cho 0, 1, 2.", en: "The function that makes a sequence of numbers, often used after for. Example: ___(3) gives 0, 1, 2." } },
            { dap: "STRING", vt: 2, goiY: { vi: "Kiểu dữ liệu xâu kí tự trong tiếng Anh, ví dụ \"Hello\".", en: "The data type for text, for example \"Hello\"." } },
            { dap: "FOR", vt: 1, goiY: { vi: "Lệnh lặp với số lần lặp biết trước.", en: "The loop with a known number of repetitions." } },
            { dap: "INTEGER", vt: 6, goiY: { vi: "Từ tiếng Anh nghĩa là “số nguyên”; hàm int() đổi một xâu thành số này.", en: "The English word for “số nguyên”; the function int() changes a string into this." } }
          ],
          loiKet: { vi: "ERROR – lỗi! Hôm nay ta học cách nhận biết các loại lỗi chương trình.", en: "ERROR! Today we learn to recognise the types of program errors." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["The rows are words from our Python lessons.", "Các hàng ngang là từ trong các bài học Python."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "R-A-N-G-E…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "ERROR – a mistake in a program (lỗi)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Phần thêm (KHBD không có trò chơi): ôn while, range, string, for, integer – đều xuất hiện trong các ví dụ lỗi của bài. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên. Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Khởi động (KHBD) ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động", en: "Warm-up" },
      tieu: { vi: "Nếu chương trình có lỗi thì lỗi ở đâu?", en: "If a program has an error, where is it?" },
      khoi: [
        { hinh: "tin10-bai29/dau-vao-xu-li-dau-ra.svg", w: 560, h: 230,
          alt: "Sơ đồ: dữ liệu vào (Input) đi vào chương trình (Program), chương trình đưa ra kết quả (Output); ba dấu hỏi chỉ ba chỗ có thể có lỗi.",
          chu: { vi: "Một chương trình hoàn chỉnh: nhận dữ liệu vào, xử lí, đưa ra kết quả đúng (như Hình 29.1 SGK).", en: "A complete program: it takes input, processes it and gives the correct output (like Figure 29.1 in the textbook)." } },
        { p: { vi: "Theo em, nếu chương trình bị lỗi thì các lỗi này sẽ như thế nào và có thể ở đâu?", en: "In your opinion, if a program has errors, what are they like and where can they be?" } }
      ],
      giang: [
        ["A complete program takes input, processes it and gives the correct output.", "Một chương trình hoàn chỉnh nhận dữ liệu vào, xử lí và đưa ra kết quả đúng."],
        ["But sometimes a program has errors. What do you think? Where can the errors be?", "Nhưng đôi khi chương trình có lỗi. Các em nghĩ sao? Lỗi có thể ở đâu?"],
        ["Look at the three question marks: the input, the program and the output.", "Nhìn ba dấu hỏi: ở dữ liệu vào, ở chương trình và ở kết quả."]
      ],
      hoiGV: [
        ["What can go wrong with the input?", "Dữ liệu vào có thể sai thế nào?", "The user types wrong data, for example 1.5 or letters when the program needs an integer (nhập sai kiểu, sai khuôn dạng)."],
        ["What can go wrong inside the program?", "Bên trong chương trình có thể sai thế nào?", "A command is written wrongly, or a command cannot be done, like dividing by zero (viết sai cú pháp, lệnh không thực hiện được)."],
        ["What if the program runs but the result is wrong?", "Nếu chương trình chạy hết nhưng kết quả sai thì sao?", "That is also an error: the program does not do what the problem asks (vẫn là lỗi)."]
      ],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh trong một phút."], ["Put up your hand if you have an idea.", "Em nào có ý kiến thì giơ tay."]],
      tu: [["input", "/ˈɪnpʊt/", "dữ liệu vào"], ["output", "/ˈaʊtpʊt/", "kết quả, dữ liệu ra"], ["process", "/ˈprəʊses/", "xử lí"], ["question mark", "/ˈkwestʃən mɑːk/", "dấu hỏi"]],
      meo: "Câu hỏi khởi động theo KHBD. Ghi ý kiến học sinh lên bảng thành 3 cột (đầu vào – chương trình – đầu ra); cuối Hoạt động 1 đối chiếu với ba loại lỗi."
    },

    /* ===== 4. HĐ1 – Trường hợp 1: lỗi cú pháp ===== */
    {
      phut: 3,
      hd: { vi: "1. Nhận biết lỗi chương trình · Trường hợp 1", en: "1. Recognising program errors · Case 1" },
      tieu: { vi: "Trường hợp 1: viết sai cú pháp lệnh", en: "Case 1: a command with wrong syntax" },
      khoi: [
        { p: { vi: "Người lập trình viết sai cú pháp lệnh, chương trình lập tức dừng lại và thông báo lỗi cú pháp.", en: "The programmer writes a command with wrong syntax. The program stops at once and shows a syntax error." } },
        { ma: ">>> while True print(\"Hello\")" },
        { kq: "SyntaxError: invalid syntax" },
        { py: "print(\"Bắt đầu\")\nwhile True print(\"Hello\")",
          de: { vi: "Chạy thử: dòng 1 đúng, dòng 2 sai cú pháp. Dòng 1 có được thực hiện không?", en: "Try it: line 1 is correct, line 2 has wrong syntax. Does line 1 run?" } }
      ],
      giang: [
        ["Look at this command. The colon after True is missing.", "Nhìn lệnh này. Sau True bị thiếu dấu hai chấm."],
        ["Python checks the syntax before it runs the program. It finds a syntax error and stops at once.", "Python kiểm tra cú pháp trước khi chạy. Nó phát hiện lỗi cú pháp và dừng ngay."],
        ["Notice that line 1 does not run. “Bắt đầu” is not printed.", "Để ý: dòng 1 không được thực hiện, chữ “Bắt đầu” không được in ra."]
      ],
      hoiGV: [
        ["What is missing in this command?", "Lệnh này thiếu gì?", "A colon after True (dấu hai chấm sau True)."],
        ["Is “Bắt đầu” printed? Why?", "Chữ “Bắt đầu” có được in không? Vì sao?", "No. Python checks the whole program first and finds the syntax error, so no command runs."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."], ["Read the error message aloud.", "Đọc to thông báo lỗi."]],
      tu: [["syntax", "/ˈsɪntæks/", "cú pháp"], ["syntax error", "/ˈsɪntæks ˈerə(r)/", "lỗi cú pháp"], ["invalid", "/ɪnˈvælɪd/", "không hợp lệ"], ["colon", "/ˈkəʊlən/", "dấu hai chấm"]],
      meo: "Không sửa thành `while True:` + print(\"Hello\") trong ô chạy vì vòng lặp sẽ chạy mãi. Trên trang, thông báo có thêm dòng File \"<exec>\", line 2 và dấu ^ chỉ chỗ lỗi. Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ===== 5. HĐ1 – Trường hợp 2: nhập sai dữ liệu ===== */
    {
      phut: 3,
      hd: { vi: "1. Nhận biết lỗi chương trình · Trường hợp 2", en: "1. Recognising program errors · Case 2" },
      tieu: { vi: "Trường hợp 2: người dùng nhập dữ liệu sai", en: "Case 2: the user enters wrong data" },
      khoi: [
        { p: { vi: "Người dùng nhập dữ liệu sai, chương trình thông báo lỗi nhập dữ liệu không đúng khuôn dạng.", en: "The user enters wrong data. The program shows an error: the data is not in the right format." } },
        { ma: ">>> n = int(input(\"Nhập số nguyên n: \"))\nNhập số nguyên n: 1.5" },
        { kq: "Traceback (most recent call last):\n  File \"<pyshell#0>\", line 1, in <module>\n    n = int(input(\"Nhập số nguyên n: \"))\nValueError: invalid literal for int() with base 10: '1.5'" },
        { py: "n = int(input(\"Nhập số nguyên n: \"))\nprint(\"Em đã nhập\", n)", vao: "1.5",
          de: { vi: "Chạy với dữ liệu vào 1.5, sau đó đổi thành 7 rồi chạy lại.", en: "Run it with the input 1.5, then change the input to 7 and run it again." } }
      ],
      giang: [
        ["The program asks for an integer, but the user types 1.5.", "Chương trình cần một số nguyên, nhưng người dùng gõ 1.5."],
        ["The function int() cannot change the string '1.5' into an integer, so the program stops with a ValueError.", "Hàm int() không đổi được xâu '1.5' thành số nguyên nên chương trình dừng và báo ValueError."],
        ["With the input 7, the same program runs correctly. So the error depends on the data.", "Với dữ liệu 7, cùng chương trình đó chạy đúng. Vậy lỗi phụ thuộc vào dữ liệu."]
      ],
      hoiGV: [
        ["What is the error code?", "Mã lỗi là gì?", "ValueError."],
        ["Is the program itself written wrongly?", "Bản thân chương trình có viết sai không?", "No. The syntax is correct; the wrong data makes the error (cú pháp đúng, dữ liệu sai gây lỗi)."]
      ],
      lenh: [["Change the input to 7 and run it again.", "Đổi dữ liệu vào thành 7 rồi chạy lại."]],
      tu: [["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["format", "/ˈfɔːmæt/", "khuôn dạng"], ["ValueError", "/ˈvæljuː ˈerə(r)/", "lỗi giá trị"], ["enter", "/ˈentə(r)/", "nhập (dữ liệu)"]],
      meo: "Dòng cuối thông báo: ValueError: invalid literal for int() with base 10: '1.5' (giá trị '1.5' không hợp lệ cho int() hệ 10). Python 3.11 trở lên còn in thêm dòng có các dấu ~ ^ dưới lệnh lỗi."
    },

    /* ===== 6. HĐ1 – Trường hợp 3: IndexError ===== */
    {
      phut: 3,
      hd: { vi: "1. Nhận biết lỗi chương trình · Trường hợp 3", en: "1. Recognising program errors · Case 3" },
      tieu: { vi: "Trường hợp 3: chỉ số vượt quá giới hạn", en: "Case 3: the index is out of range" },
      khoi: [
        { p: { vi: "Chương trình Array_b1.py thông báo lỗi chỉ số vượt quá giới hạn cho phép.", en: "The program Array_b1.py shows an error: an index is out of the allowed range." } },
        { cot: [
          [{ py: "A = [1, 3, 10, 0]\nfor i in range(5):\n    print(A[i], end=\" \")" }],
          [{ kq: "1 3 10 0 Traceback (most recent call last):\n  File \"C:\\Python\\Array_b1.py\", line 3, in <module>\n    print(A[i], end=\" \")\nIndexError: list index out of range" }]
        ] },
        { p: { vi: "A có 4 phần tử, chỉ số từ 0 đến 3; range(5) cho i từ 0 đến 4. Đến i = 4 thì A[4] không có.", en: "A has 4 elements with indexes 0 to 3; range(5) gives i from 0 to 4. When i = 4, A[4] does not exist." } }
      ],
      giang: [
        ["The list A has four elements. Their indexes are 0, 1, 2 and 3.", "Danh sách A có bốn phần tử, chỉ số là 0, 1, 2 và 3."],
        ["The loop runs five times. The first four numbers are printed, then i becomes 4.", "Vòng lặp chạy năm lần. Bốn số đầu được in ra, rồi i bằng 4."],
        ["A[4] does not exist, so the program stops at line 3 with an IndexError.", "A[4] không tồn tại nên chương trình dừng ở dòng 3, báo IndexError."]
      ],
      hoiGV: [
        ["Why are 1 3 10 0 printed before the error?", "Vì sao 1 3 10 0 được in ra trước lỗi?", "The commands run normally until i = 4 (các lần lặp trước vẫn chạy bình thường)."],
        ["How can we fix the loop?", "Sửa vòng lặp thế nào?", "for i in range(4): or for i in range(len(A)):"]
      ],
      lenh: [["Fix the program and run it again.", "Sửa chương trình và chạy lại."]],
      tu: [["index", "/ˈɪndeks/", "chỉ số"], ["element", "/ˈelɪmənt/", "phần tử"], ["out of range", "/aʊt əv reɪndʒ/", "vượt quá giới hạn"], ["IndexError", "/ˈɪndeks ˈerə(r)/", "lỗi chỉ số"]],
      meo: "Vì print có end=\" \" nên không xuống dòng: thông báo lỗi nối ngay sau 1 3 10 0. Đây vẫn là lỗi Runtime (lỗi khi đang chạy) – khác trường hợp 1, các lệnh trước chỗ lỗi đã được thực hiện."
    },

    /* ===== 7. HĐ1 – Trường hợp 4: lỗi lôgic ===== */
    {
      phut: 3,
      hd: { vi: "1. Nhận biết lỗi chương trình · Trường hợp 4", en: "1. Recognising program errors · Case 4" },
      tieu: { vi: "Trường hợp 4: chạy bình thường nhưng kết quả sai", en: "Case 4: the program runs, but the result is wrong" },
      khoi: [
        { p: { vi: "Chương trình thực hiện bình thường nhưng kết quả không đúng với yêu cầu của bài toán. Đây là lỗi lôgic bên trong chương trình.", en: "The program runs normally, but the result does not match what the problem asks. This is a logic error inside the program." } },
        { py: "# Tính tổng của ba số nguyên dương đầu tiên\ns = 0\nfor i in range(3):\n    s = s + i\nprint(s)",
          de: { vi: "Kết quả đúng phải là 1 + 2 + 3 = 6. Máy in ra bao nhiêu?", en: "The correct result is 1 + 2 + 3 = 6. What does the computer print?" } },
        { p: { vi: "Máy in 3, không báo lỗi gì. Lí do: range(3) cho 0, 1, 2 chứ không phải 1, 2, 3.", en: "It prints 3 and shows no error. The reason: range(3) gives 0, 1, 2, not 1, 2, 3." } }
      ],
      giang: [
        ["We want the sum of the first three positive integers: one plus two plus three equals six.", "Ta muốn tính tổng ba số nguyên dương đầu tiên: một cộng hai cộng ba bằng sáu."],
        ["The program runs to the end and prints 3. There is no error message, but the result is wrong.", "Chương trình chạy hết và in ra 3. Không có thông báo lỗi, nhưng kết quả sai."],
        ["range(3) gives 0, 1 and 2. So s = 0 + 0 + 1 + 2 = 3. This is a logic error.", "range(3) cho 0, 1, 2. Nên s = 0 + 0 + 1 + 2 = 3. Đây là lỗi lôgic."]
      ],
      hoiGV: [
        ["Does Python show an error code here?", "Ở đây Python có báo mã lỗi không?", "No. There is no error code (không có mã lỗi nào)."],
        ["How do we know the program is wrong?", "Làm sao biết chương trình sai?", "We work out the correct result first, 6, and compare (tính trước kết quả đúng rồi so sánh)."]
      ],
      lenh: [["Work out the correct answer before you run the code.", "Tính trước đáp án đúng rồi mới chạy mã."]],
      tu: [["logic error", "/ˈlɒdʒɪk ˈerə(r)/", "lỗi lôgic"], ["sum", "/sʌm/", "tổng"], ["positive integer", "/ˈpɒzətɪv ˈɪntɪdʒə(r)/", "số nguyên dương"], ["result", "/rɪˈzʌlt/", "kết quả"]],
      meo: "SGK in dòng `for i in range(3)` thiếu dấu hai chấm; nếu gõ y như sách sẽ ra SyntaxError: expected ':' chứ không phải lỗi lôgic. Trong bài giảng đã thêm dấu hai chấm. Slide sau là phần tích hợp AI của KHBD cho Trường hợp 4."
    },

    /* ===== 8. HĐ1 – Tích hợp NLS & AI: dùng AI phân tích lỗi lôgic ===== */
    {
      phut: 5,
      hd: { vi: "1. Nhận biết lỗi chương trình · Tích hợp AI", en: "1. Recognising program errors · Using AI" },
      tieu: { vi: "Nhờ AI giải thích lỗi lôgic – rồi tự kiểm chứng", en: "Ask AI to explain the logic error – then check it yourself" },
      khoi: [
        { ds: [
          { vi: "Gõ đoạn mã Trường hợp 4 vào IDE, chạy để thấy kết quả sai (3).", en: "Type the code of Case 4 into the IDE and run it to see the wrong result (3)." },
          { vi: "Dán đoạn mã vào chatbot AI và hỏi: “Tại sao đoạn code này tính tổng 3 số nguyên dương đầu tiên lại ra 3 mà không phải 6?”", en: "Paste the code into an AI chatbot and ask: “Why does this code give 3, not 6, for the sum of the first three positive integers?”" },
          { vi: "So sánh lời giải thích của AI với SGK: có cùng nói về tính chất của hàm range() không?", en: "Compare the AI's explanation with the textbook: do both talk about how range() works?" },
          { vi: "Tự sửa thành range(1, 4) hoặc range(4) rồi chạy lại: kết quả có bằng 6 không?", en: "Fix it yourself with range(1, 4) or range(4) and run it again: is the result 6?" }
        ], so: true },
        { py: "s = 0\nfor i in range(1, 4):\n    s = s + i\nprint(s)",
          de: { vi: "Chương trình đã sửa: i nhận 1, 2, 3.", en: "The fixed program: i takes 1, 2, 3." } },
        { ghiNho: [
          { vi: "Không nhập thông tin cá nhân (họ tên, lớp, trường) vào AI. Con người làm chủ việc gỡ lỗi: hiểu vì sao sai, không chỉ chép mã cho chạy được.", en: "Never put personal information (name, class, school) into AI. You are in charge of debugging: understand why it is wrong, do not just copy code that runs." }
        ] }
      ],
      giang: [
        ["A logic error has no red error message, so it is hard to find. AI can help us check the logic.", "Lỗi lôgic không có thông báo lỗi màu đỏ nên khó tìm. AI có thể giúp ta rà soát lôgic."],
        ["But AI is only a tool. You must compare its answer with the textbook and test the code yourself.", "Nhưng AI chỉ là công cụ. Em phải so câu trả lời của AI với sách và tự chạy thử."],
        ["With range(1, 4), i takes 1, 2 and 3, and the program prints 6.", "Với range(1, 4), i nhận 1, 2, 3 và chương trình in ra 6."]
      ],
      hoiGV: [
        ["What did the AI say about range(3)?", "AI nói gì về range(3)?", "range(3) gives 0, 1, 2, so the loop adds 0 and misses 3."],
        ["range(4) also gives 6. Why?", "range(4) cũng cho 6. Vì sao?", "It gives 0, 1, 2, 3, and adding 0 does not change the sum (cộng thêm 0 không đổi tổng)."],
        ["Which part did you do yourself, and which part did AI help with?", "Phần nào em tự làm, phần nào AI hỗ trợ?", "Free answer: I ran and fixed the code; AI explained the cause."]
      ],
      lenh: [["Do not type your name or your class into the chatbot.", "Không gõ họ tên hay lớp của em vào chatbot."], ["Check the AI's answer with the textbook.", "Đối chiếu câu trả lời của AI với sách."]],
      tu: [["chatbot", "/ˈtʃætbɒt/", "chatbot, trợ lí trò chuyện"], ["explanation", "/ˌekspləˈneɪʃn/", "lời giải thích"], ["debug", "/ˌdiːˈbʌɡ/", "gỡ lỗi"], ["personal information", "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "thông tin cá nhân"]],
      meo: "Tích hợp theo KHBD: NLS 5.3 (Giải quyết vấn đề kĩ thuật – bậc 4); AI: NLa (tư duy lấy con người làm trung tâm). Sản phẩm: lời giải thích của AI về range() và đoạn mã HS tự sửa. Tiêu chí: tìm được nguyên nhân và sửa được vòng for. Nếu phòng máy không có Internet, thầy/cô trình chiếu một câu trả lời mẫu và cho HS đối chiếu với SGK."
    },

    /* ===== 9. HĐ1 – Giải thích 4 trường hợp ===== */
    {
      phut: 3,
      hd: { vi: "1. Nhận biết lỗi chương trình · Giải thích", en: "1. Recognising program errors · Explanation" },
      tieu: { vi: "Giải thích bốn trường hợp", en: "Explaining the four cases" },
      khoi: [
        { bang: {
          dau: [{ vi: "Trường hợp", en: "Case" }, { vi: "Chuyện gì xảy ra?", en: "What happens?" }, { vi: "Mã lỗi", en: "Error code" }, { vi: "Loại lỗi", en: "Type of error" }],
          hang: [
            ["1", { vi: "Dừng ngay, chưa lệnh nào chạy", en: "Stops at once, no command runs" }, "`SyntaxError`", { vi: "Lỗi cú pháp", en: "Syntax error" }],
            ["2", { vi: "int() không đổi được '1.5', chương trình dừng", en: "int() cannot change '1.5', the program stops" }, "`ValueError`", { vi: "Lỗi Runtime (lỗi ngoại lệ)", en: "Runtime error (exception)" }],
            ["3", { vi: "Chỉ số vượt giới hạn ở dòng 3, chương trình dừng", en: "Index out of range at line 3, the program stops" }, "`IndexError`", { vi: "Lỗi Runtime (lỗi ngoại lệ)", en: "Runtime error (exception)" }],
            ["4", { vi: "Chạy hết, kết quả sai", en: "Runs to the end, wrong result" }, { vi: "Không có", en: "None" }, { vi: "Lỗi ngữ nghĩa / lỗi lôgic", en: "Semantic error / logic error" }]
          ]
        } },
        { p: { vi: "Lỗi Runtime là lỗi xảy ra trong khi chương trình đang thực hiện, còn gọi là lỗi ngoại lệ (Exception).", en: "A runtime error happens while the program is running. It is also called an exception." } }
      ],
      giang: [
        ["Let's compare the four cases.", "Chúng ta cùng so sánh bốn trường hợp."],
        ["In cases 2 and 3, the program stops while it is running and shows an error code. We call them runtime errors, or exceptions.", "Ở trường hợp 2 và 3, chương trình dừng khi đang chạy và báo mã lỗi. Ta gọi là lỗi Runtime hay lỗi ngoại lệ."],
        ["In case 4, there is no error code at all. It is a logic error.", "Ở trường hợp 4, hoàn toàn không có mã lỗi. Đó là lỗi lôgic."]
      ],
      hoiGV: [
        ["Which cases have an error code?", "Những trường hợp nào có mã lỗi?", "Cases 1, 2 and 3."],
        ["What is another name for a runtime error?", "Lỗi Runtime còn gọi là gì?", "An exception (lỗi ngoại lệ)."]
      ],
      lenh: [["Copy the table into your notebook.", "Các em chép bảng vào vở."]],
      tu: [["runtime error", "/ˈrʌntaɪm ˈerə(r)/", "lỗi khi đang chạy (lỗi Runtime)"], ["semantic error", "/sɪˈmæntɪk ˈerə(r)/", "lỗi ngữ nghĩa"], ["error code", "/ˈerə(r) kəʊd/", "mã lỗi"]],
      meo: "SGK/KHBD viết tách “Syntax Error”, “Exceptions Error”; tên chuẩn trong Python viết liền: SyntaxError, lỗi ngoại lệ là Exception."
    },

    /* ===== 10. HĐ1 – Kết luận: ba loại lỗi ===== */
    {
      phut: 3,
      hd: { vi: "1. Nhận biết lỗi chương trình · Kết luận", en: "1. Recognising program errors · Conclusion" },
      tieu: { vi: "Ba loại lỗi chương trình Python", en: "Three types of Python program errors" },
      khoi: [
        { cot: [
          [{ hinh: "tin10-bai29/ba-loai-loi.svg", w: 560, h: 420,
             alt: "Ba khung: 1. Lỗi cú pháp (SyntaxError, IndentationError) – không chạy; 2. Lỗi ngoại lệ (ValueError, IndexError, ZeroDivisionError) – dừng giữa chừng; 3. Lỗi lôgic – chạy hết nhưng kết quả sai, không có mã lỗi." }],
          [{ ghiNho: [
            { vi: "1. Lệnh viết sai cú pháp hoặc sai cấu trúc ngôn ngữ: chương trình lập tức dừng, thông báo SyntaxError.", en: "1. A command breaks the syntax or structure of Python: the program stops at once with a SyntaxError." },
            { vi: "2. Một lệnh không thực hiện được: chương trình dừng và thông báo mã lỗi ngoại lệ (Exception).", en: "2. A command cannot be done: the program stops and shows an exception code." },
            { vi: "3. Chạy không lỗi ngoại lệ nhưng kết quả sai: lỗi lôgic.", en: "3. No exception, but the result is wrong: a logic error." },
            { vi: "Mỗi loại lỗi có cách xử lí và kiểm soát khác nhau.", en: "Each type of error is handled and controlled in a different way." }
          ] }]
        ] }
      ],
      giang: [
        ["So we can divide Python program errors into three types.", "Vậy có thể chia lỗi chương trình Python làm ba loại."],
        ["Syntax errors: the program does not run. Exceptions: the program stops halfway. Logic errors: the program runs, but the result is wrong.", "Lỗi cú pháp: chương trình không chạy. Lỗi ngoại lệ: dừng giữa chừng. Lỗi lôgic: chạy hết nhưng kết quả sai."],
        ["Logic errors are the hardest to find, because the computer says nothing.", "Lỗi lôgic khó phát hiện nhất vì máy không báo gì."]
      ],
      hoiGV: [
        ["Which type of error is the hardest to find? Why?", "Loại lỗi nào khó phát hiện nhất? Vì sao?", "Logic errors, because there is no error message (không có thông báo lỗi)."],
        ["Look back at our warm-up ideas. Which type matches each question mark?", "Xem lại ý kiến lúc khởi động. Mỗi dấu hỏi ứng với loại lỗi nào?", "Wrong input → exceptions; wrong commands → syntax errors or exceptions; wrong output → logic errors."]
      ],
      lenh: [["Say the three types of errors in English.", "Nói tên ba loại lỗi bằng tiếng Anh."]],
      tu: [["syntax error", "/ˈsɪntæks ˈerə(r)/", "lỗi cú pháp"], ["exception", "/ɪkˈsepʃn/", "lỗi ngoại lệ"], ["logic error", "/ˈlɒdʒɪk ˈerə(r)/", "lỗi lôgic"], ["structure", "/ˈstrʌktʃə(r)/", "cấu trúc"]],
      meo: "Kết luận đúng theo KHBD. Có thể gọi 1 học sinh nhắc lại ba loại lỗi bằng tiếng Việt, 1 học sinh bằng tiếng Anh (+2 điểm)."
    },

    /* ===== 11. HĐ1 – Câu hỏi ===== */
    {
      phut: 3,
      hd: { vi: "1. Nhận biết lỗi chương trình · Câu hỏi", en: "1. Recognising program errors · Questions" },
      tieu: { vi: "Câu hỏi Hoạt động 1", en: "Activity 1 questions" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Khi gõ sai cú pháp một lệnh, chương trình sẽ dừng lại và báo lỗi. Đó là lỗi loại gì?", en: "1. When you type a command with wrong syntax, the program stops and shows an error. What type of error is it?" },
          chon: [{ vi: "Lỗi cú pháp", en: "A syntax error" }, { vi: "Lỗi ngoại lệ", en: "An exception" }, { vi: "Lỗi lôgic", en: "A logic error" }, { vi: "Không phải lỗi", en: "It is not an error" }],
          dung: 0,
          giai: { vi: "Lỗi cú pháp (loại 1), Python thông báo SyntaxError.", en: "A syntax error (type 1). Python shows SyntaxError." }
        } },
        { hoi: {
          cau: { vi: "2. Bài toán yêu cầu sắp xếp dãy [3, 1, 8, 10, 0] thành dãy tăng dần. Chương trình cho kết quả [1, 3, 8, 10, 0] và không báo lỗi. Chương trình có lỗi không?", en: "2. A program must sort [3, 1, 8, 10, 0] in increasing order. It gives [1, 3, 8, 10, 0] and shows no error. Does it have an error?" },
          chon: [{ vi: "Không có lỗi", en: "No error" }, { vi: "Có, lỗi cú pháp", en: "Yes, a syntax error" }, { vi: "Có, lỗi ngoại lệ", en: "Yes, an exception" }, { vi: "Có, lỗi lôgic", en: "Yes, a logic error" }],
          dung: 3,
          giai: { vi: "Có lỗi lôgic: chạy xong, không mã lỗi, nhưng số 0 vẫn đứng cuối. Đúng phải là [0, 1, 3, 8, 10].", en: "A logic error: it runs with no error code, but 0 is still at the end. The correct result is [0, 1, 3, 8, 10]." }
        } }
      ],
      giang: [
        ["Let's check what you have learned with two questions.", "Cùng kiểm tra bài học bằng hai câu hỏi."],
        ["In question 2, the program does not stop and shows no error code. But is the list in increasing order?", "Ở câu 2, chương trình không dừng và không báo mã lỗi. Nhưng dãy đã tăng dần chưa?"]
      ],
      hoiGV: [
        ["What should the correct result be in question 2?", "Ở câu 2, kết quả đúng phải là gì?", "[0, 1, 3, 8, 10]."],
        ["Why is it not an exception?", "Vì sao đó không phải lỗi ngoại lệ?", "The program does not stop and there is no error code (chương trình không dừng, không có mã lỗi)."]
      ],
      lenh: [["You have thirty seconds for each question.", "Mỗi câu có ba mươi giây."], ["Show me your answer: A, B, C or D.", "Giơ đáp án: A, B, C hay D."]],
      tu: [["sort", "/sɔːt/", "sắp xếp"], ["increasing order", "/ɪnˈkriːsɪŋ ˈɔːdə(r)/", "thứ tự tăng dần"], ["list", "/lɪst/", "danh sách, dãy"]],
      meo: "Hai câu hỏi cuối Hoạt động 1 trong KHBD. Có thể cho HS giơ bảng con A/B/C/D, cộng điểm đội trên bảng điểm chung."
    },

    /* ===== 12. HĐ2 – Bảng lỗi ngoại lệ thường gặp ===== */
    {
      phut: 5,
      hd: { vi: "2. Một số lỗi ngoại lệ thường gặp", en: "2. Some common exceptions" },
      tieu: { vi: "Mã lỗi ngoại lệ thường gặp trong Python", en: "Common exception codes in Python" },
      khoi: [
        { p: { vi: "Gặp lỗi ngoại lệ, chương trình Python dừng lại và báo lỗi. Vấn đề đặt ra: làm sao vẫn phát hiện, xử lí lỗi mà chương trình không bị dừng?", en: "When an exception happens, a Python program stops and shows an error. The question is: how can we find and handle the error without stopping the program?" } },
        { bang: {
          dau: [{ vi: "Mã lỗi", en: "Error code" }, { vi: "Mô tả lỗi", en: "Description" }, { vi: "Ví dụ", en: "Example" }],
          hang: [
            ["`ZeroDivisionError`", { vi: "Lệnh thực hiện phép chia cho giá trị 0.", en: "A command divides by 0." }, "`10 / 0`"],
            ["`IndexError`", { vi: "Truy cập phần tử của danh sách nhưng chỉ số vượt quá giới hạn.", en: "A command uses a list index that is out of range." }, "`A = [1, 3, 5]` → `A[3]`"],
            ["`NameError`", { vi: "Chương trình tìm một tên nhưng không thấy, ví dụ gọi một hàm không có.", en: "The program looks for a name but cannot find it, e.g. it calls a function that does not exist." }, "`prin(\"Hello\")`"],
            ["`TypeError`", { vi: "Lỗi kiểu dữ liệu: chỉ số danh sách không là số nguyên; toán hạng không phải là số.", en: "Wrong data type: a list index is not an integer; an operand is not a number." }, "`A[1.5]`, `5 + \"2\"`"],
            ["`ValueError`", { vi: "Lỗi giá trị: đối số có giá trị mà hàm không hỗ trợ, ví dụ khi chuyển đổi kiểu.", en: "Wrong value: an argument has a value the function does not accept, e.g. in a type conversion." }, "`int(\"1.55\")`"],
            ["`IndentationError`", { vi: "Các dòng lệnh thụt vào không thẳng hàng hoặc không đúng vị trí.", en: "Lines are not indented in line or in the right place." }, { vi: "`print(i)` sát lề sau `for`", en: "`print(i)` not indented after `for`" }],
            ["`SyntaxError`", { vi: "Lỗi cú pháp.", en: "A syntax error." }, "`for i in range(3)`"]
          ]
        } }
      ],
      giang: [
        ["Here are some common error codes in Python. Let's read them together.", "Đây là một số mã lỗi thường gặp trong Python. Cùng đọc nhé."],
        ["ZeroDivisionError: we divide by zero. NameError: Python cannot find a name.", "ZeroDivisionError: chia cho 0. NameError: Python không tìm thấy một tên."],
        ["TypeError is about the wrong data type. ValueError is about a wrong value.", "TypeError là sai kiểu dữ liệu. ValueError là sai giá trị."],
        ["IndentationError and SyntaxError are syntax errors: Python finds them before the program runs.", "IndentationError và SyntaxError là lỗi cú pháp: Python phát hiện trước khi chạy."]
      ],
      hoiGV: [
        ["What is the error code when we divide by zero?", "Chia cho 0 thì mã lỗi là gì?", "ZeroDivisionError."],
        ["What is the difference between TypeError and ValueError?", "TypeError khác ValueError thế nào?", "TypeError: wrong type, e.g. 5 + \"2\"; ValueError: right type but a wrong value, e.g. int(\"1.55\")."],
        ["Can you give an example from real life of something you cannot divide?", "Em lấy ví dụ thực tế một việc không chia được?", "Share 10 sweets among 0 friends – it makes no sense (chia 10 cái kẹo cho 0 bạn)."]
      ],
      lenh: [["Read the error codes after me.", "Đọc theo thầy/cô các mã lỗi."], ["Work in pairs and give one more example for each code.", "Làm theo cặp, lấy thêm một ví dụ cho mỗi mã lỗi."]],
      tu: [["ZeroDivisionError", "/ˈzɪərəʊ dɪˈvɪʒn ˈerə(r)/", "lỗi chia cho 0"], ["NameError", "/neɪm ˈerə(r)/", "lỗi không tìm thấy tên"], ["TypeError", "/taɪp ˈerə(r)/", "lỗi kiểu dữ liệu"], ["IndentationError", "/ˌɪndenˈteɪʃn ˈerə(r)/", "lỗi thụt lề"], ["operand", "/ˈɒpərænd/", "toán hạng"], ["argument", "/ˈɑːɡjumənt/", "đối số"]],
      meo: "Hai cột đầu theo KHBD/SGK; cột Ví dụ do bài giảng thêm (đã chạy thử). KHBD yêu cầu HS lấy ví dụ thực tế. Câu hỏi “không bị dừng” ở đầu mục được trả lời ở slide Mở rộng try…except (phần Vận dụng)."
    },

    /* ===== 13. HĐ2 – Thử ngay các mã lỗi ===== */
    {
      phut: 5,
      hd: { vi: "2. Một số lỗi ngoại lệ thường gặp · Thử ngay", en: "2. Some common exceptions · Try it" },
      tieu: { vi: "Thử ngay: sinh từng mã lỗi", en: "Try it: make each error code" },
      khoi: [
        { cot: [
          [{ py: "A = [1, 3, 5]\nprint(10 / 0)         # ZeroDivisionError\n# print(A[3])         # IndexError\n# prin(\"Hello\")       # NameError\n# print(A[1.5])       # TypeError\n# print(5 + \"2\")      # TypeError\n# print(int(\"1.55\"))  # ValueError",
             de: { vi: "Chạy, rồi thêm # vào đầu dòng 2 và xoá # ở đầu một dòng khác (lệnh phải sát lề). Chạy lại, đọc mã lỗi.", en: "Run it. Then add # at the start of line 2 and delete # (and the space) at the start of another line. Run again and read the error code." } }],
          [{ py: "for i in range(3):\nprint(i)",
             de: { vi: "IndentationError: thêm 4 dấu cách vào đầu dòng 2 rồi chạy lại.", en: "IndentationError: add 4 spaces at the start of line 2 and run again." } }]
        ] },
        { p: { vi: "Bỏ # ở nhiều dòng cùng lúc: chương trình dừng ở lỗi đầu tiên, các dòng sau không chạy.", en: "If you uncomment many lines, the program stops at the first error; the next lines do not run." } }
      ],
      giang: [
        ["Let's make the errors ourselves. Run the left cell to see ZeroDivisionError.", "Cùng tự tạo lỗi. Chạy ô bên trái để thấy ZeroDivisionError."],
        ["A line that starts with a hash is a comment. Python does not run it.", "Dòng bắt đầu bằng dấu thăng là chú thích, Python không chạy."],
        ["Move the hash to try each error code. Read the last line of the message.", "Di chuyển dấu thăng để thử từng mã lỗi. Đọc dòng cuối của thông báo."]
      ],
      hoiGV: [
        ["What does prin(\"Hello\") show?", "prin(\"Hello\") báo gì?", "NameError: name 'prin' is not defined. Did you mean: 'print'?"],
        ["What does the IndentationError message say?", "Thông báo IndentationError nói gì?", "expected an indented block after 'for' statement on line 1 (cần khối lệnh thụt vào sau for ở dòng 1)."]
      ],
      lenh: [["Work in pairs: one types, one reads the error.", "Làm theo cặp: một bạn gõ, một bạn đọc lỗi."], ["Raise your hand when you find all six codes.", "Tìm đủ sáu mã lỗi thì giơ tay."]],
      tu: [["comment", "/ˈkɒment/", "chú thích"], ["hash", "/hæʃ/", "dấu thăng #"], ["indent", "/ɪnˈdent/", "thụt lề"], ["uncomment", "/ʌnˈkɒment/", "bỏ chú thích"]],
      meo: "Dòng cuối thông báo (đã chạy thử): ZeroDivisionError: division by zero · IndexError: list index out of range · NameError: name 'prin' is not defined. Did you mean: 'print'? · TypeError: list indices must be integers or slices, not float · TypeError: unsupported operand type(s) for +: 'int' and 'str' · ValueError: invalid literal for int() with base 10: '1.55'. Sau khi sửa ô phải, chương trình in 0, 1, 2."
    },

    /* ===== 14. HĐ2 – Đọc thông báo lỗi ===== */
    {
      phut: 2,
      hd: { vi: "2. Một số lỗi ngoại lệ thường gặp · Đọc lỗi", en: "2. Some common exceptions · Reading errors" },
      tieu: { vi: "Đọc thông báo lỗi thế nào?", en: "How do we read an error message?" },
      khoi: [
        { hinh: "tin10-bai29/doc-thong-bao-loi.svg", w: 560, h: 290,
          alt: "Thông báo lỗi IndexError của chương trình Array_b1.py, chú thích bốn phần: số dòng (line 3), lệnh bị lỗi, mã lỗi IndexError, mô tả lỗi list index out of range." },
        { ds: [
          { vi: "Đọc dòng cuối trước: phần trước dấu hai chấm là mã lỗi, phần sau là mô tả lỗi.", en: "Read the last line first: before the colon is the error code, after it is the description." },
          { vi: "Dòng có chữ line cho biết lỗi ở dòng thứ mấy của chương trình.", en: "The line with the word “line” tells you which line has the error." }
        ] }
      ],
      giang: [
        ["An error message looks scary, but it is our friend. It tells us where and what the error is.", "Thông báo lỗi trông đáng sợ nhưng là bạn của ta: nó cho biết lỗi ở đâu và là lỗi gì."],
        ["Read the last line first. IndexError is the error code. “list index out of range” is the description.", "Đọc dòng cuối trước. IndexError là mã lỗi. “list index out of range” là mô tả."],
        ["“line 3” tells us the error is in line 3.", "“line 3” cho biết lỗi ở dòng 3."]
      ],
      hoiGV: [["In this message, which line has the error? What is the error code?", "Trong thông báo này, lỗi ở dòng nào? Mã lỗi là gì?", "Line 3; IndexError."]],
      lenh: [["Point to the error code on the screen.", "Chỉ vào mã lỗi trên màn hình."]],
      tu: [["error message", "/ˈerə(r) ˈmesɪdʒ/", "thông báo lỗi"], ["description", "/dɪˈskrɪpʃn/", "mô tả"], ["traceback", "/ˈtreɪsbæk/", "vết lỗi (dấu vết các lệnh dẫn đến lỗi)"]],
      meo: "Slide thêm cách đọc thông báo lỗi (KHBD không ghi riêng) để HS tự làm được phần Thực hành. Trên trang chạy thử, dòng đầu là File \"<exec>\", line …; trên IDLE có thêm Traceback (most recent call last):."
    },

    /* ===== 15. HĐ2 – Câu hỏi ===== */
    {
      phut: 4,
      hd: { vi: "2. Một số lỗi ngoại lệ thường gặp · Câu hỏi", en: "2. Some common exceptions · Questions" },
      tieu: { vi: "Nêu mã lỗi ngoại lệ của mỗi lệnh", en: "Name the exception code of each command" },
      khoi: [
        { p: { vi: "Giả sử A là danh sách đã có, chương trình chưa có hàm hay biến nào tên là x.", en: "Suppose A is an existing list, and there is no function or variable called x." } },
        { cot: [
          [{ ds: ["a) `A[1.5]`", "b) `int(\"abc\")`", "c) `\"10\"*3.5`", "d) `12 + x(10)`"] }],
          [{ py: "A = [1, 3, 5]\nprint(A[1.5])         # câu a\n# print(int(\"abc\"))   # câu b\n# print(\"10\"*3.5)     # câu c\n# print(12 + x(10))   # câu d",
             de: { vi: "Đoán trước, rồi chạy từng câu để kiểm tra.", en: "Guess first, then run each one to check." } }]
        ] },
        { hoi: {
          cau: { vi: "Lệnh \"10\"*3.5 sinh mã lỗi nào?", en: "Which error code does \"10\"*3.5 give?" },
          chon: ["`ValueError`", "`TypeError`", "`NameError`", "`ZeroDivisionError`"],
          dung: 1,
          giai: { vi: "TypeError: xâu chỉ nhân được với số nguyên (\"10\"*3 cho '101010'), không nhân được với số thực 3.5.", en: "TypeError: a string can only be multiplied by an integer (\"10\"*3 gives '101010'), not by the real number 3.5." }
        } }
      ],
      giang: [
        ["Now it's your turn. Name the error code for each command.", "Bây giờ đến lượt các em. Nêu mã lỗi của từng lệnh."],
        ["a) TypeError: an index must be an integer. b) ValueError: \"abc\" is not a number.", "a) TypeError: chỉ số phải là số nguyên. b) ValueError: \"abc\" không phải là số."],
        ["c) TypeError: we cannot multiply a string by 3.5. d) NameError: Python cannot find x.", "c) TypeError: không nhân xâu với 3.5 được. d) NameError: Python không tìm thấy x."]
      ],
      hoiGV: [
        ["What error do we get in d) if we write x = 5 first?", "Nếu viết x = 5 trước thì câu d) báo lỗi gì?", "TypeError: 'int' object is not callable (số 5 không gọi được như hàm)."],
        ["What does a) give if the list A does not exist?", "Nếu chưa có danh sách A thì câu a) báo gì?", "NameError: name 'A' is not defined."]
      ],
      lenh: [["Write your answers on your mini whiteboard.", "Ghi đáp án lên bảng con."], ["Check your answers with the computer.", "Kiểm tra đáp án bằng máy."]],
      tu: [["callable", "/ˈkɔːləbl/", "gọi được (như hàm)"], ["multiply", "/ˈmʌltɪplaɪ/", "nhân"], ["real number", "/rɪəl ˈnʌmbə(r)/", "số thực"]],
      meo: "Câu hỏi của Hoạt động 2 (KHBD lặp lại câu này ở Hoạt động 3). Đáp án đã chạy thử: a) TypeError: list indices must be integers or slices, not float; b) ValueError: invalid literal for int() with base 10: 'abc'; c) TypeError: can't multiply sequence by non-int of type 'float'; d) NameError: name 'x' is not defined."
    },

    /* ===== 16. HĐ3 – Nhiệm vụ 1 ===== */
    {
      phut: 7,
      hd: { vi: "3. Thực hành · Nhiệm vụ 1", en: "3. Practice · Task 1" },
      tieu: { vi: "Nhiệm vụ 1: tổng, hiệu, thương hai số nguyên", en: "Task 1: the sum, difference and quotient of two integers" },
      khoi: [
        { p: { vi: "Nhập các số nguyên m, n từ bàn phím, cách nhau bởi dấu cách. Đưa ra tổng, hiệu, thương của hai số. Kiểm tra khả năng sinh lỗi khi chạy.", en: "Enter two integers m, n from the keyboard, separated by a space. Print their sum, difference and quotient. Test how the program can give errors." } },
        { py: "s = input(\"Nhập hai số m, n cách nhau bởi dấu cách: \")\nsline = s.split()\nm, n = int(sline[0]), int(sline[1])\nprint(\"Tổng, hiệu, thương 2 số đã nhập là:\", m+n, m-n, m/n)",
          vao: "3 4",
          de: { vi: "input() cho một xâu → split() tách thành danh sách xâu con → int() đổi thành số. Lần lượt thử dữ liệu vào: 3 4, 3 4.5, 34, 5 0, a b.", en: "input() gives a string → split() cuts it into a list of substrings → int() changes them into numbers. Try these inputs: 3 4, 3 4.5, 34, 5 0, a b." } },
        { bang: {
          dau: [{ vi: "Dữ liệu vào", en: "Input" }, { vi: "Kết quả", en: "Result" }, { vi: "Vì sao", en: "Why" }],
          hang: [
            ["`3 4`", "`7 -1 0.75`", { vi: "Chạy đúng.", en: "It works." }],
            ["`3 4.5`, `a b`", { vi: "`ValueError` ở dòng 3", en: "`ValueError` at line 3" }, { vi: "Số nhập vào không là số nguyên.", en: "A number is not an integer." }],
            ["`34`", { vi: "`IndexError` ở dòng 3", en: "`IndexError` at line 3" }, { vi: "Không có dấu cách: sline = ['34'], không có sline[1].", en: "No space: sline = ['34'], there is no sline[1]." }],
            ["`5 0`", { vi: "`ZeroDivisionError` ở dòng 4", en: "`ZeroDivisionError` at line 4" }, { vi: "Tính m/n với n = 0.", en: "It calculates m/n with n = 0." }]
          ]
        } }
      ],
      giang: [
        ["In Task 1, we enter two integers on one line and print their sum, difference and quotient.", "Ở Nhiệm vụ 1, ta nhập hai số nguyên trên một dòng và in tổng, hiệu, thương."],
        ["With the input 3 4, the program prints 7, minus 1 and 0.75.", "Với dữ liệu 3 4, chương trình in 7, âm 1 và 0.75."],
        ["Now try to break the program! Change the input and see which error appears.", "Giờ hãy thử làm chương trình bị lỗi! Đổi dữ liệu vào và xem lỗi nào xuất hiện."]
      ],
      hoiGV: [
        ["What happens if there is no space between the two numbers?", "Nếu giữa hai số không có dấu cách thì sao?", "IndexError: the list has only one element (danh sách chỉ có một phần tử)."],
        ["Which input gives a ZeroDivisionError?", "Dữ liệu nào gây ZeroDivisionError?", "n = 0, for example 5 0."]
      ],
      lenh: [["Type the program and run it.", "Gõ chương trình và chạy."], ["Write down each input and its error code.", "Ghi lại từng dữ liệu vào và mã lỗi tương ứng."]],
      tu: [["difference", "/ˈdɪfrəns/", "hiệu"], ["quotient", "/ˈkwəʊʃnt/", "thương"], ["split", "/splɪt/", "tách"], ["space", "/speɪs/", "dấu cách"]],
      meo: "Gợi ý sinh lỗi theo KHBD: m, n không là số nguyên; giữa m, n không có dấu cách; n = 0. Bỏ ô dữ liệu vào trống (Enter) cũng ra IndexError (s.split() cho danh sách rỗng). Kết quả bảng đã chạy thử bằng Python 3."
    },

    /* ===== 17. HĐ3 – Tích hợp AI: sinh dữ liệu kiểm thử ===== */
    {
      phut: 5,
      hd: { vi: "3. Thực hành · Tích hợp AI", en: "3. Practice · Using AI" },
      tieu: { vi: "Nhờ AI đóng vai người dùng thử: sinh dữ liệu gây lỗi", en: "AI as a test user: make data that causes errors" },
      khoi: [
        { p: { vi: "Prompt gợi ý: “Hãy cho tôi 3 ví dụ dữ liệu đầu vào để cố tình làm đoạn code Python chia hai số bị lỗi ValueError hoặc ZeroDivisionError.” (kèm mã Nhiệm vụ 1)", en: "Example prompt: “Give me 3 example inputs that make this Python code for dividing two numbers fail with a ValueError or a ZeroDivisionError.” (with the code of Task 1)" } },
        { ds: [
          { vi: "Ghi lại bộ dữ liệu kiểm thử (test cases) AI đưa ra, ví dụ: 5 a, 10 0, để trống.", en: "Write down the test cases the AI gives, for example: 5 a, 10 0, an empty line." },
          { vi: "Nhập từng bộ vào chương trình: lỗi hiện ra có đúng như AI dự báo không?", en: "Enter each test case into the program: is the error the same as the AI said?" },
          { vi: "Ghi bảng: dữ liệu vào – mã lỗi thật – AI dự báo đúng/sai.", en: "Make a table: input – real error code – was the AI right or wrong?" }
        ], so: true },
        { ghiNho: [
          { vi: "AI hỗ trợ đắc lực khi kiểm thử phần mềm, nhưng phải chạy thật để xác nhận. Không nhập thông tin cá nhân vào AI.", en: "AI is very helpful for testing software, but you must run the program to confirm. Never put personal information into AI." }
        ] }
      ],
      giang: [
        ["Testers try to break a program before the users do. AI can play the role of a test user.", "Người kiểm thử cố làm chương trình lỗi trước khi người dùng gặp. AI có thể đóng vai người dùng thử."],
        ["Ask the AI for inputs that cause errors. Then test them yourself.", "Nhờ AI đưa ra dữ liệu gây lỗi. Sau đó tự chạy thử."],
        ["For example, an empty line gives an IndexError, not a ValueError. Was the AI right?", "Ví dụ, để trống thì ra IndexError chứ không phải ValueError. AI có dự báo đúng không?"]
      ],
      hoiGV: [
        ["Did the program show the error the AI predicted?", "Chương trình có báo đúng lỗi AI dự báo không?", "Free answer; for example, 10 0 gives ZeroDivisionError as predicted (tự do)."],
        ["Why must we run the test cases ourselves?", "Vì sao phải tự chạy các bộ dữ liệu?", "AI can be wrong; only a real run confirms the error (AI có thể sai)."]
      ],
      lenh: [["Copy the code into the chatbot, not your name.", "Dán mã vào chatbot, không dán tên của em."], ["Compare the AI's prediction with the real result.", "So dự báo của AI với kết quả thật."]],
      tu: [["test case", "/test keɪs/", "bộ dữ liệu kiểm thử"], ["tester", "/ˈtestə(r)/", "người kiểm thử"], ["predict", "/prɪˈdɪkt/", "dự báo"], ["confirm", "/kənˈfɜːm/", "xác nhận"]],
      meo: "Tích hợp theo KHBD: NLS 1.2 (Đánh giá dữ liệu, thông tin và nội dung số – bậc 4); AI: NLc (ứng dụng AI sinh dữ liệu kiểm thử). Sản phẩm: bộ test cases do AI sinh và ảnh chụp mã lỗi trên IDE. Đã chạy thử: 5 a → ValueError; 10 0 → ZeroDivisionError; để trống → IndexError."
    },

    /* ===== 18. HĐ3 – Nhiệm vụ 2 ===== */
    {
      phut: 6,
      hd: { vi: "3. Thực hành · Nhiệm vụ 2", en: "3. Practice · Task 2" },
      tieu: { vi: "Nhiệm vụ 2: nhập n số nguyên vào danh sách A", en: "Task 2: enter n integers into a list A" },
      khoi: [
        { p: { vi: "Nhập số tự nhiên n, rồi nhập lần lượt n số nguyên đưa vào danh sách A. Nhập xong in A ra màn hình. Kiểm tra khả năng sinh lỗi.", en: "Enter a natural number n, then enter n integers one by one into a list A. Then print A. Test how the program can give errors." } },
        { py: "n = int(input(\"Nhập số tự nhiên n: \"))\nA = []\nfor k in range(n):\n    num = int(input(\"Nhập số thứ \" + str(k+1) + \" : \"))\n    A.append(num)\nprint(\"Dãy đã nhập:\", A)",
          vao: "3\n5\n-2\n7",
          de: { vi: "Dữ liệu mẫu: 3, 5, -2, 7 (mỗi dòng một số). Sau đó thử: 2.5; rồi thử 2, 4, bảy.", en: "Sample input: 3, 5, -2, 7 (one number per line). Then try: 2.5; then try 2, 4, bảy." } },
        { ds: [
          { vi: "Dữ liệu 3, 5, -2, 7: in Dãy đã nhập: [5, -2, 7].", en: "Input 3, 5, -2, 7: it prints Dãy đã nhập: [5, -2, 7]." },
          { vi: "Dữ liệu 2.5: ValueError ở dòng 1 (n không là số nguyên).", en: "Input 2.5: ValueError at line 1 (n is not an integer)." },
          { vi: "Dữ liệu 2, 4, bảy: số thứ nhất nhập được, số thứ hai báo ValueError ở dòng 4.", en: "Input 2, 4, bảy: the first number is fine; the second gives a ValueError at line 4." }
        ] }
      ],
      giang: [
        ["In Task 2, we enter n, then n integers. The program puts them into the list A.", "Ở Nhiệm vụ 2, ta nhập n rồi nhập n số nguyên. Chương trình đưa chúng vào danh sách A."],
        ["If n is not an integer, the error is at line 1. If one of the numbers is not an integer, the error is at line 4.", "Nếu n không là số nguyên thì lỗi ở dòng 1. Nếu một số hạng không là số nguyên thì lỗi ở dòng 4."]
      ],
      hoiGV: [
        ["What is the error code if we type 2.5 for n?", "Nhập n là 2.5 thì mã lỗi là gì?", "ValueError."],
        ["What happens if n is -1?", "Nếu n bằng -1 thì sao?", "No error: the loop does not run and it prints an empty list [] (không lỗi, in danh sách rỗng)."]
      ],
      lenh: [["Change the input and run the program again.", "Đổi dữ liệu vào và chạy lại chương trình."], ["Compare your results with your partner.", "So kết quả với bạn bên cạnh."]],
      tu: [["natural number", "/ˈnætʃrəl ˈnʌmbə(r)/", "số tự nhiên"], ["append", "/əˈpend/", "thêm vào cuối"], ["one by one", "/wʌn baɪ wʌn/", "lần lượt từng cái"]],
      meo: "Gợi ý sinh lỗi theo KHBD: n không là số nguyên; mỗi số hạng nhập vào không là số nguyên. n âm không báo lỗi nhưng danh sách rỗng – có thể hỏi thêm HS giỏi đó có phải lỗi lôgic không (tuỳ yêu cầu bài toán)."
    },

    /* ===== 19. Luyện tập – Câu 1 ===== */
    {
      phut: 5,
      hd: { vi: "4. Luyện tập · Câu 1", en: "4. Exercises · Question 1" },
      tieu: { vi: "Các lệnh sau có sinh lỗi không? Mã lỗi là gì?", en: "Do these commands give an error? What is the error code?" },
      khoi: [
        { cot: [
          [{ py: "A = [1, 3, 5, 10, 0]\nfor k in range(1, len(A) + 1):\n    print(A[k])",
             de: { vi: "a) Đoán trước rồi chạy.", en: "a) Guess first, then run it." } }],
          [{ py: "s1, s2 = \"101010\", 101010\ns = s1 + s2",
             de: { vi: "b) Đoán trước rồi chạy.", en: "b) Guess first, then run it." } }]
        ] },
        { ds: [
          { vi: "a) Có lỗi, IndexError: A có chỉ số 0–4 nhưng k chạy 1–5; đến A[5] thì báo lỗi. Còn bỏ sót A[0] (lỗi lôgic). Sửa: range(len(A)).", en: "a) Yes, IndexError: A has indexes 0–4, but k goes from 1 to 5; A[5] gives the error. It also misses A[0] (a logic error). Fix: range(len(A))." },
          { vi: "b) Có lỗi, TypeError: s1 là xâu, s2 là số nguyên, không nối xâu với số được. Sửa: s = s1 + str(s2).", en: "b) Yes, TypeError: s1 is a string and s2 is an integer; we cannot join a string and a number. Fix: s = s1 + str(s2)." }
        ] }
      ],
      giang: [
        ["Exercise 1. Look at the two pieces of code. Do they give an error?", "Luyện tập câu 1. Nhìn hai đoạn lệnh. Chúng có gây lỗi không?"],
        ["In a), the program prints 3, 5, 10 and 0, then stops with an IndexError.", "Ở a), chương trình in 3, 5, 10, 0 rồi dừng với IndexError."],
        ["In b), the quotes make s1 a string, but s2 is a number. We get a TypeError.", "Ở b), dấu nháy làm s1 là xâu, còn s2 là số. Ta gặp TypeError."]
      ],
      hoiGV: [
        ["In a), which element is never printed?", "Ở a), phần tử nào không bao giờ được in?", "A[0], the number 1."],
        ["How can we join s1 and s2?", "Làm sao nối s1 với s2?", "s = s1 + str(s2), which gives '101010101010'."]
      ],
      lenh: [["Discuss with your group for two minutes.", "Thảo luận nhóm trong hai phút."], ["Group one, please give your answer.", "Mời nhóm một trả lời."]],
      tu: [["join", "/dʒɔɪn/", "nối"], ["quote", "/kwəʊt/", "dấu nháy"], ["fix", "/fɪks/", "sửa"]],
      meo: "Theo KHBD, ở b) s2 = 101010 (bản trên trang bài học ghi 1010101 – không ảnh hưởng đáp án). Dòng cuối đã chạy thử: a) IndexError: list index out of range; b) TypeError: can only concatenate str (not \"int\") to str."
    },

    /* ===== 20. Luyện tập – Câu 2 ===== */
    {
      phut: 5,
      hd: { vi: "4. Luyện tập · Câu 2", en: "4. Exercises · Question 2" },
      tieu: { vi: "Lệnh gttb = sum(A)/len(A) có thể sinh lỗi gì?", en: "What errors can gttb = sum(A)/len(A) give?" },
      khoi: [
        { p: { vi: "Để tính giá trị trung bình của danh sách số A, người lập trình dùng lệnh gttb = sum(A)/len(A). Lệnh này có thể sinh lỗi ngoại lệ không?", en: "To find the average of a list of numbers A, a programmer writes gttb = sum(A)/len(A). Can this command give an exception?" } },
        { py: "A = []\ngttb = sum(A)/len(A)\nprint(gttb)",
          de: { vi: "Chạy với A rỗng; rồi đổi dòng 1 thành A = [4, \"5\"]; rồi A = [4, 5, 9].", en: "Run it with an empty A; then change line 1 to A = [4, \"5\"]; then A = [4, 5, 9]." } },
        { hoi: {
          cau: { vi: "Với A = [] (danh sách rỗng), lệnh trên báo mã lỗi nào?", en: "With A = [] (an empty list), which error code does the command give?" },
          chon: ["`IndexError`", "`ValueError`", "`ZeroDivisionError`", { vi: "Không lỗi, in 0", en: "No error, it prints 0" }],
          dung: 2,
          giai: { vi: "len(A) = 0 nên phép chia cho 0 báo ZeroDivisionError. Ngoài ra: A có phần tử không phải số → TypeError; chưa có A → NameError. Với [4, 5, 9] in 6.0.", en: "len(A) = 0, so dividing by 0 gives a ZeroDivisionError. Also: an element that is not a number → TypeError; no list A → NameError. With [4, 5, 9] it prints 6.0." }
        } }
      ],
      giang: [
        ["Exercise 2. This command looks correct. But can it give an exception?", "Luyện tập câu 2. Lệnh này trông đúng. Nhưng có thể gây lỗi ngoại lệ không?"],
        ["If A is empty, len(A) is zero, and we divide by zero.", "Nếu A rỗng thì len(A) bằng 0 và ta chia cho 0."],
        ["If A has a string, sum() cannot add it. That is a TypeError.", "Nếu A có một xâu, sum() không cộng được. Đó là TypeError."]
      ],
      hoiGV: [
        ["What is len([])?", "len([]) bằng bao nhiêu?", "0."],
        ["What error do we get if the list A does not exist?", "Nếu chưa có danh sách A thì báo lỗi gì?", "NameError: name 'A' is not defined."]
      ],
      lenh: [["Change line 1 and run the code again.", "Sửa dòng 1 và chạy lại."]],
      tu: [["average", "/ˈævərɪdʒ/", "giá trị trung bình"], ["empty list", "/ˈempti lɪst/", "danh sách rỗng"], ["length", "/leŋθ/", "độ dài"]],
      meo: "Đã chạy thử: A = [] → ZeroDivisionError: division by zero; A = [4, \"5\"] → TypeError: unsupported operand type(s) for +: 'int' and 'str'; chưa gán A → NameError; A = [4, 5, 9] → 6.0."
    },

    /* ===== 21. Vận dụng – Câu 1 ===== */
    {
      phut: 4,
      hd: { vi: "5. Vận dụng · Câu 1 (về nhà)", en: "5. Application · Question 1 (homework)" },
      tieu: { vi: "Danh sách các ước số thực sự của n", en: "The list of proper divisors of n" },
      khoi: [
        { p: { vi: "Nhập số tự nhiên n, đưa ra danh sách các ước số thực sự của n (tính cả 1, không tính n). Viết chương trình và kiểm tra các khả năng sinh lỗi.", en: "Enter a natural number n and print the list of proper divisors of n (including 1, not including n). Write the program and test how it can give errors." } },
        { py: "n = int(input(\"Nhập số tự nhiên n: \"))\nA = []\nfor k in range(1, n):\n    if n % k == 0:\n        A.append(k)\nprint(\"Các ước số thực sự của\", n, \"là:\", A)",
          vao: "12",
          de: { vi: "Lời giải gợi ý. Thử thêm dữ liệu vào: abc, 2.5, 1.", en: "A sample solution. Also try the inputs: abc, 2.5, 1." } },
        { ds: [
          { vi: "Nhập abc hoặc 2.5: ValueError ở dòng 1.", en: "Input abc or 2.5: ValueError at line 1." },
          { vi: "Viết nhầm range(n): k bắt đầu từ 0, n % 0 báo ZeroDivisionError.", en: "If you write range(n) by mistake, k starts at 0 and n % 0 gives a ZeroDivisionError." },
          { vi: "Nhập 1, 0 hoặc số âm: không báo lỗi, danh sách rỗng – cần xem lại yêu cầu bài toán.", en: "Input 1, 0 or a negative number: no error, an empty list – check what the problem asks." }
        ] }
      ],
      giang: [
        ["Application 1 is your homework. A proper divisor of n is a divisor smaller than n.", "Vận dụng 1 là bài về nhà. Ước số thực sự của n là ước nhỏ hơn n."],
        ["For n = 12, the program prints 1, 2, 3, 4 and 6.", "Với n = 12, chương trình in 1, 2, 3, 4 và 6."],
        ["Then test it: type letters, a real number, or 1, and write down what happens.", "Sau đó kiểm thử: gõ chữ, số thực hoặc số 1 và ghi lại điều xảy ra."]
      ],
      hoiGV: [
        ["What are the proper divisors of 12?", "Các ước số thực sự của 12 là gì?", "1, 2, 3, 4, 6."],
        ["Why does the loop start at 1, not at 0?", "Vì sao vòng lặp bắt đầu từ 1 chứ không từ 0?", "n % 0 gives a ZeroDivisionError (chia cho 0)."]
      ],
      lenh: [["Do this exercise at home.", "Các em làm bài này ở nhà."]],
      tu: [["proper divisor", "/ˈprɒpə(r) dɪˈvaɪzə(r)/", "ước số thực sự"], ["divisor", "/dɪˈvaɪzə(r)/", "ước số"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "KHBD giao Vận dụng về nhà. Lời giải và các khả năng sinh lỗi do bài giảng gợi ý (đã chạy thử: n = 12 → [1, 2, 3, 4, 6]; abc, 2.5 → ValueError; range(n) → ZeroDivisionError: integer modulo by zero; n = 1 → [])."
    },

    /* ===== 22. Vận dụng – Mở rộng try…except + tích hợp AI an toàn ===== */
    {
      phut: 5,
      hd: { vi: "5. Vận dụng · Mở rộng ngoài SGK", en: "5. Application · Beyond the textbook" },
      tieu: { vi: "Bẫy lỗi bằng try…except – hỏi AI an toàn", en: "Catching errors with try…except – asking AI safely" },
      khoi: [
        { cot: [
          [{ hinh: "tin10-bai29/thu-bat-loi.svg", w: 560, h: 250,
             alt: "Sơ đồ try…except: chạy các lệnh trong try; không lỗi thì bỏ qua except; có lỗi ValueError thì chạy khối except để báo lỗi dễ hiểu; sau đó chương trình chạy tiếp." }],
          [{ py: "try:\n    n = int(input(\"Nhập số tự nhiên n: \"))\n    A = []\n    for k in range(1, n):\n        if n % k == 0:\n            A.append(k)\n    print(\"Các ước số thực sự của\", n, \"là:\", A)\nexcept ValueError:\n    print(\"Lỗi: em cần nhập một số tự nhiên!\")",
             vao: "abc",
             de: { vi: "Nhập abc: chương trình không “văng” lỗi đỏ mà báo lỗi dễ hiểu. Đổi thành 12 rồi chạy lại.", en: "Input abc: the program does not crash with a red error; it shows a friendly message. Change it to 12 and run again." } }]
        ] },
        { ghiNho: [
          { vi: "Hỏi AI cách bẫy lỗi: chỉ gõ nội dung cốt lõi, ví dụ “Viết chương trình Python in ra ước số thực sự của n và có bẫy lỗi nhập liệu”. Không chụp đề có tên trường, lớp, họ tên.", en: "When you ask AI how to catch errors, type only the key content, e.g. “Write a Python program that prints the proper divisors of n and catches input errors”. Never upload a photo with your school, class or name." },
          { vi: "Kiểm chứng: nhập chữ thay vì số xem try…except có chặn được ValueError không.", en: "Check it: type letters instead of a number and see if try…except stops the ValueError." }
        ] }
      ],
      giang: [
        ["Remember the question in Part 2: how can we handle an error without stopping the program?", "Nhớ câu hỏi ở mục 2: làm sao xử lí lỗi mà chương trình không bị dừng?"],
        ["Python has try and except. Python tries the commands in try. If a ValueError happens, it runs the except block instead of stopping.", "Python có try và except. Python thử chạy các lệnh trong try. Nếu xảy ra ValueError thì chạy khối except thay vì dừng."],
        ["You may ask AI for help, but keep your personal information private, and test the code yourself.", "Em có thể nhờ AI, nhưng giữ kín thông tin cá nhân và tự chạy thử mã."]
      ],
      hoiGV: [
        ["What does the program print when we type abc?", "Gõ abc thì chương trình in gì?", "Lỗi: em cần nhập một số tự nhiên! (a friendly message, no red error)."],
        ["What information must you never give to an AI chatbot?", "Thông tin nào tuyệt đối không đưa cho chatbot AI?", "My full name, class, school, or a photo of the test (họ tên, lớp, trường, ảnh đề)."]
      ],
      lenh: [["Type abc and run the program.", "Gõ abc rồi chạy chương trình."], ["Keep your prompt short and anonymous.", "Viết prompt ngắn gọn, ẩn danh."]],
      tu: [["try", "/traɪ/", "thử (khối lệnh try)"], ["except", "/ɪkˈsept/", "ngoại trừ (khối bắt lỗi)"], ["catch an error", "/kætʃ ən ˈerə(r)/", "bẫy lỗi, bắt lỗi"], ["anonymous", "/əˈnɒnɪməs/", "ẩn danh"], ["crash", "/kræʃ/", "(chương trình) dừng đột ngột, sập"]],
      meo: "try…except không có trong SGK bài 29; KHBD đưa vào phần Vận dụng qua tích hợp NLS 4.1 (Bảo vệ thiết bị và dữ liệu cá nhân – bậc 4) và AI NLb (đạo đức AI, bảo mật dữ liệu cá nhân) như kiến thức mở rộng. Sản phẩm: prompt ẩn danh + chương trình ước số có xử lí ngoại lệ. Đã chạy thử: abc → in câu báo lỗi; 12 → [1, 2, 3, 4, 6]. Nhắc HS không chép y nguyên phần giải thích thừa của AI."
    },

    /* ===== 23. Vận dụng – Câu 2 ===== */
    {
      phut: 2,
      hd: { vi: "5. Vận dụng · Câu 2 (về nhà)", en: "5. Application · Question 2 (homework)" },
      tieu: { vi: "Viết chương trình nhỏ sinh mã lỗi NameError", en: "Write a small program that gives a NameError" },
      khoi: [
        { py: "# Em viết chương trình của em ở đây\n",
          de: { vi: "Viết một chương trình nhỏ để khi chạy sẽ sinh mã lỗi NameError.", en: "Write a small program that gives a NameError when it runs." } },
        { p: { vi: "Gợi ý: dùng một biến chưa được gán giá trị, hoặc gọi một hàm chưa có, hoặc gõ sai tên hàm.", en: "Hint: use a variable that has no value yet, call a function that does not exist, or misspell a function name." } }
      ],
      giang: [
        ["Application 2: write a program that gives a NameError.", "Vận dụng 2: viết chương trình sinh lỗi NameError."],
        ["For example: a = 5, then print a plus b. b has no value, so Python cannot find the name b.", "Ví dụ: a = 5, rồi in a cộng b. b chưa có giá trị nên Python không tìm thấy tên b."]
      ],
      hoiGV: [["Give me one more way to make a NameError.", "Nêu thêm một cách tạo lỗi NameError.", "Call a function that does not exist, e.g. tinh(3), or misspell print as prin."]],
      lenh: [["Show me your program next lesson.", "Tiết sau các em cho thầy/cô xem chương trình."]],
      tu: [["misspell", "/ˌmɪsˈspel/", "viết sai chính tả"], ["define", "/dɪˈfaɪn/", "định nghĩa"]],
      meo: "Lời giải gợi ý (đã chạy thử): a = 5 rồi print(a + b) → NameError: name 'b' is not defined."
    },

    /* ---- Thêm: củng cố – ghép thẻ ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["syntax error", "lỗi cú pháp"],
            ["exception", "lỗi ngoại lệ"],
            ["logic error", "lỗi lôgic"],
            ["runtime error", "lỗi khi đang chạy"],
            ["error code", "mã lỗi"],
            ["index", "chỉ số"],
            ["test case", "bộ dữ liệu kiểm thử"],
            ["debug", "gỡ lỗi"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “exception” mean in programming?", "“Exception” trong lập trình nghĩa là gì?", "An error that happens while the program is running (lỗi ngoại lệ)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Phần thêm. Mỗi đội cử 1 bạn lên ghép lần lượt, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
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
            { vi: "Có ba loại lỗi chương trình Python: lỗi cú pháp, lỗi ngoại lệ và lỗi lôgic.", en: "There are three types of Python program errors: syntax errors, exceptions and logic errors.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Nếu dòng 5 sai cú pháp thì các dòng 1–4 vẫn được thực hiện.", en: "If line 5 has a syntax error, lines 1 to 4 still run.", dung: false,
              giai: { vi: "Sai. Python kiểm tra cú pháp trước, không lệnh nào được thực hiện.", en: "False. Python checks the syntax first, so no command runs." } },
            { vi: "Lỗi lôgic không có mã lỗi.", en: "A logic error has no error code.", dung: true,
              giai: { vi: "Đúng. Chương trình chạy hết nhưng kết quả sai.", en: "True. The program runs to the end, but the result is wrong." } },
            { vi: "`int(\"1.55\")` sinh lỗi TypeError.", en: "`int(\"1.55\")` gives a TypeError.", dung: false,
              giai: { vi: "Sai. Đó là ValueError: xâu đúng kiểu nhưng giá trị không đổi được thành số nguyên.", en: "False. It is a ValueError: the type is right, but the value cannot become an integer." } },
            { vi: "`10 / 0` sinh lỗi ZeroDivisionError.", en: "`10 / 0` gives a ZeroDivisionError.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Với A = [1, 3, 5], lệnh `print(A[3])` in ra số 5.", en: "With A = [1, 3, 5], `print(A[3])` prints 5.", dung: false,
              giai: { vi: "Sai. Chỉ số từ 0 đến 2, A[3] báo IndexError.", en: "False. The indexes are 0 to 2, so A[3] gives an IndexError." } },
            { vi: "Gõ `prin(\"Hello\")` sinh lỗi NameError.", en: "Typing `prin(\"Hello\")` gives a NameError.", dung: true,
              giai: { vi: "Đúng. Python không tìm thấy tên prin.", en: "True. Python cannot find the name prin." } },
            { vi: "Có thể dán ảnh đề kiểm tra có họ tên, lớp của em lên chatbot AI để hỏi bài.", en: "You can upload a photo of your test with your name and class to an AI chatbot.", dung: false,
              giai: { vi: "Sai. Không đưa thông tin cá nhân lên AI; chỉ gõ nội dung cốt lõi.", en: "False. Never put personal information into AI; type only the key content." } }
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
      meo: "Phần thêm. Cả lớp cùng chơi: bấm theo ý kiến số đông. Với câu sai, hỏi HS sửa lại cho đúng. Tùy thời gian, chọn 1 trong 2 trò củng cố."
    },

    /* ===== 26. Tổng kết + phiếu ra về ===== */
    {
      phut: 3,
      hd: { vi: "Tổng kết", en: "Summary" },
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Lỗi cú pháp (SyntaxError, IndentationError): chương trình không chạy lệnh nào.", en: "Syntax errors (SyntaxError, IndentationError): no command runs." },
          { vi: "Lỗi ngoại lệ (ZeroDivisionError, IndexError, NameError, TypeError, ValueError): dừng tại lệnh lỗi khi đang chạy.", en: "Exceptions (ZeroDivisionError, IndexError, NameError, TypeError, ValueError): the program stops at the wrong command while running." },
          { vi: "Lỗi lôgic: chạy hết, không mã lỗi, kết quả sai – phải tự so với kết quả đúng.", en: "Logic errors: the program runs, no error code, wrong result – compare with the correct result." },
          { vi: "Đọc thông báo lỗi: dòng cuối cho mã lỗi và mô tả; dòng có line cho biết vị trí.", en: "Reading an error message: the last line gives the code and description; the line with “line” tells you where." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Bạn An viết tb = a + b / 2 với a = 4, b = 6 và nhận được 7.0. Chương trình có lỗi gì?", en: "Exit ticket: An writes tb = a + b / 2 with a = 4, b = 6 and gets 7.0. What error is it?" },
          chon: [{ vi: "Không có lỗi", en: "No error" }, { vi: "Lỗi cú pháp", en: "A syntax error" }, { vi: "Lỗi ngoại lệ ZeroDivisionError", en: "A ZeroDivisionError exception" }, { vi: "Lỗi lôgic", en: "A logic error" }],
          dung: 3,
          giai: { vi: "Lỗi lôgic: phép chia làm trước nên 4 + 6 / 2 = 7.0. Sửa: tb = (a + b) / 2, được 5.0.", en: "A logic error: division is done first, so 4 + 6 / 2 = 7.0. Fix: tb = (a + b) / 2, which gives 5.0." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1, 2; đọc trước Bài 30. Kiểm thử và gỡ lỗi chương trình.", en: "Homework: do Applications 1 and 2; read Lesson 30: Testing and debugging programs." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."],
        ["Next lesson, we will learn how to test and debug programs.", "Bài sau, chúng ta học cách kiểm thử và gỡ lỗi chương trình."]
      ],
      hoiGV: [
        ["What are the three types of program errors?", "Ba loại lỗi chương trình là gì?", "Syntax errors, exceptions (runtime errors) and logic errors."],
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]],
      tu: [["exit ticket", "/ˈeksɪt ˈtɪkɪt/", "phiếu ra về"], ["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Phần “Hướng dẫn học sinh tự học” trong KHBD còn trống; bài giảng gợi ý ôn ba loại lỗi, làm Vận dụng và đọc trước Bài 30. Câu phiếu ra về lấy từ phần Tự kiểm tra trên trang bài học (đã kiểm: 4 + 6 / 2 = 7.0)."
    },

    /* ===== 27. Cảm ơn ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [
        { p: { vi: "Lỗi không đáng sợ: đọc kĩ thông báo lỗi, tìm nguyên nhân và sửa.", en: "Errors are not scary: read the message carefully, find the cause and fix it." } }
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
              "syntax error",
              "/ˈsɪntæks ˈerə(r)/",
              "lỗi cú pháp"
            ],
            [
              "exception",
              "/ɪkˈsepʃn/",
              "ngoại lệ (lỗi khi chạy)"
            ],
            [
              "logic error",
              "/ˈlɒdʒɪk ˈerə(r)/",
              "lỗi logic"
            ],
            [
              "error message",
              "/ˈerə(r) ˈmesɪdʒ/",
              "thông báo lỗi"
            ],
            [
              "ZeroDivisionError",
              "/ˈzɪərəʊ dɪˈvɪʒn ˈerə(r)/",
              "lỗi chia cho 0"
            ],
            [
              "ValueError",
              "/ˈvæljuː ˈerə(r)/",
              "lỗi giá trị"
            ],
            [
              "IndexError",
              "/ˈɪndeks ˈerə(r)/",
              "lỗi chỉ số"
            ],
            [
              "TypeError",
              "/taɪp ˈerə(r)/",
              "lỗi kiểu dữ liệu"
            ],
            [
              "test case",
              "/test keɪs/",
              "bộ dữ liệu kiểm thử"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "syntax error",
        "/ˈsɪntæks ˈerə(r)/",
        "lỗi cú pháp"
      ],
      [
        "exception",
        "/ɪkˈsepʃn/",
        "ngoại lệ (lỗi khi chạy)"
      ],
      [
        "logic error",
        "/ˈlɒdʒɪk ˈerə(r)/",
        "lỗi logic"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: syntax error.",
        "Các em nghe và nhắc lại: syntax error."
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
          "vi": "Phiếu từ vựng và Worksheet 29 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 29 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc thông báo lỗi Python bằng tiếng Anh, ô “Try it” và Worksheet 29. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “This is a … error”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading Python error messages in English, the “Try it” cells and Worksheet 29. Beginner classes: Level 1 – only the word list and the frame “This is a … error”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "syntax error",
          "am": "/ˈsɪntæks ˈerə(r)/",
          "nghia": "lỗi cú pháp",
          "cau": "A missing colon is a syntax error."
        },
        {
          "tu": "exception",
          "am": "/ɪkˈsepʃn/",
          "nghia": "ngoại lệ (lỗi khi chạy)",
          "cau": "Dividing by zero raises an exception."
        },
        {
          "tu": "logic error",
          "am": "/ˈlɒdʒɪk ˈerə(r)/",
          "nghia": "lỗi logic",
          "cau": "The program runs, but a logic error gives a wrong result."
        },
        {
          "tu": "error message",
          "am": "/ˈerə(r) ˈmesɪdʒ/",
          "nghia": "thông báo lỗi",
          "cau": "Read the last line of the error message first."
        },
        {
          "tu": "ZeroDivisionError",
          "am": "/ˈzɪərəʊ dɪˈvɪʒn ˈerə(r)/",
          "nghia": "lỗi chia cho 0",
          "cau": "10 / 0 gives a ZeroDivisionError."
        },
        {
          "tu": "ValueError",
          "am": "/ˈvæljuː ˈerə(r)/",
          "nghia": "lỗi giá trị",
          "cau": "int('abc') gives a ValueError."
        },
        {
          "tu": "IndexError",
          "am": "/ˈɪndeks ˈerə(r)/",
          "nghia": "lỗi chỉ số",
          "cau": "A[10] gives an IndexError when A has 5 elements."
        },
        {
          "tu": "TypeError",
          "am": "/taɪp ˈerə(r)/",
          "nghia": "lỗi kiểu dữ liệu",
          "cau": "'3' + 5 gives a TypeError."
        },
        {
          "tu": "test case",
          "am": "/test keɪs/",
          "nghia": "bộ dữ liệu kiểm thử",
          "cau": "We make test cases to find errors."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Gọi tên lỗi",
              "en": "Naming errors"
            },
            "mau": [
              "This is a syntax error because the colon is missing.",
              "This command gives a ZeroDivisionError."
            ]
          },
          {
            "chucNang": {
              "vi": "Đọc thông báo lỗi",
              "en": "Reading error messages"
            },
            "mau": [
              "The last line says IndexError: list index out of range.",
              "The error is on line 3."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích nguyên nhân",
              "en": "Explaining causes"
            },
            "mau": [
              "The program stops because the user entered letters, not a number.",
              "The result is wrong because the loop starts at 1, not 0."
            ]
          },
          {
            "chucNang": {
              "vi": "Đề xuất cách sửa",
              "en": "Suggesting fixes"
            },
            "mau": [
              "We should check that the list is not empty.",
              "We can use try … except to catch the error."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc thông báo lỗi của Python, gọi tên loại lỗi và nêu cách sửa.",
          "en": "Students use English when they read Python error messages, name error types and suggest fixes."
        }
      },
      "c4": {
        "content": {
          "vi": "Ba loại lỗi: cú pháp, ngoại lệ (lỗi khi chạy), logic; các mã lỗi thường gặp; cách đọc thông báo lỗi; kiểm thử; try … except.",
          "en": "Three error types: syntax errors, exceptions (runtime errors), logic errors; common error codes; reading error messages; testing; try … except."
        },
        "communication": {
          "vi": "Gọi tên lỗi, đọc thông báo lỗi, giải thích nguyên nhân, đề xuất cách sửa.",
          "en": "Name errors, read error messages, explain causes, suggest fixes."
        },
        "cognition": {
          "vi": "Tìm lỗi có hệ thống: đọc dòng cuối, tìm dòng lỗi, tạo bộ kiểm thử.",
          "en": "Find errors step by step: read the last line, find the line, make test cases."
        },
        "culture": {
          "vi": "Dùng AI làm “người thử”, tự kiểm tra lại giải thích của AI.",
          "en": "Use AI as a tester and check its explanations yourself."
        }
      },
      "phieu": {
        "tomTat": [
          "Python programs have three types of errors: syntax errors, exceptions (runtime errors) and logic errors.",
          "A syntax error stops the program before it runs; Python shows SyntaxError.",
          "An exception happens while the program runs, e.g. ZeroDivisionError, ValueError, IndexError, TypeError, NameError.",
          "A logic error gives no message: the program runs but the result is wrong, so we need test cases.",
          "Read the last line of the error message first: it gives the error code and a short description."
        ],
        "viDu": {
          "de": "Find the errors in: A = [3, 5]; print(A[2]); print(sum(A) / 0).",
          "buoc": [
            "Step 1 – A has indexes 0 and 1, so A[2] gives an IndexError.",
            "Step 2 – Dividing by 0 gives a ZeroDivisionError.",
            "Step 3 – Fix: use A[1] and divide by len(A)."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "int('abc') gives which error?",
            "chon": [
              "SyntaxError",
              "ValueError",
              "IndexError",
              "NameError"
            ],
            "dung": 1,
            "dap": "B. ValueError."
          },
          {
            "loai": "ghep",
            "de": "Match each error code with its cause.",
            "cap": [
              [
                "ZeroDivisionError",
                "chia cho 0"
              ],
              [
                "IndexError",
                "chỉ số vượt phạm vi"
              ],
              [
                "NameError",
                "tên chưa được định nghĩa"
              ],
              [
                "TypeError",
                "sai kiểu dữ liệu"
              ]
            ],
            "dap": "1 – chia cho 0; 2 – chỉ số vượt phạm vi; 3 – tên chưa được định nghĩa; 4 – sai kiểu dữ liệu."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "A logic error always shows an error message.",
                "dung": false
              },
              {
                "en": "A missing colon after if is a syntax error.",
                "dung": true
              },
              {
                "en": "sum(A)/len(A) can give a ZeroDivisionError if A is empty.",
                "dung": true
              },
              {
                "en": "try … except can catch exceptions.",
                "dung": true
              }
            ],
            "dap": "F – T – T – T."
          },
          {
            "loai": "dien",
            "de": "When we read an error message, we read the ______ line first.",
            "dap": "last."
          },
          {
            "loai": "giaiThich",
            "de": "Explain the difference between an exception and a logic error. Write in English.",
            "dap": "Example: An exception stops the program and shows an error message. A logic error gives no message, but the result is wrong."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 29 (Nhận biết lỗi chương trình). Bài này soạn mới, không có PowerPoint gốc."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Phân biệt được ba loại lỗi.",
            "en": "Tells the three error types apart."
          },
          {
            "vi": "Đọc được thông báo lỗi; gọi đúng mã lỗi thường gặp.",
            "en": "Reads error messages; names common error codes."
          },
          {
            "vi": "Tạo được bộ kiểm thử; sửa được lỗi đơn giản.",
            "en": "Makes test cases; fixes simple errors."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: syntax error, exception, logic error, error message, test case.",
            "en": "Uses the key words correctly: syntax error, exception, logic error, error message, test case."
          },
          {
            "vi": "Giải thích lỗi bằng “This is a … because …”.",
            "en": "Explains errors with “This is a … because …”."
          }
        ],
        "exit": [
          {
            "vi": "Gọi tên lỗi của lệnh print(10/0) bằng tiếng Anh.",
            "en": "Name the error of print(10/0) in English."
          },
          {
            "vi": "Viết một câu nói vì sao lỗi logic khó tìm.",
            "en": "Write one sentence about why logic errors are hard to find."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, chương trình lỗi ở đâu?",
          "en": "Warm-up: objectives, key words, crossword, where is the error?"
        },
        "slide": [
          1,
          5
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; đặt vấn đề tìm lỗi.",
          "en": "Know the objectives; meet the key words; raise the question of finding errors."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; lỗi nằm ở đầu vào, xử lí hay đầu ra.",
          "en": "Objectives; the 9-word list; the crossword; errors in input, process or output."
        },
        "sanPham": {
          "vi": "HS nêu chỗ có thể sinh lỗi.",
          "en": "Ss say where errors can happen."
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
            "vi": "HS thảo luận câu hỏi slide 5.",
            "en": "Ss discuss the question on slide 5.",
            "noi": [
              [
                "If a program has an error, where can it be?",
                "Nếu chương trình có lỗi thì lỗi có thể ở đâu?"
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
            "vi": "GV dẫn vào bốn tình huống.",
            "en": "T leads into four cases.",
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
          "vi": "Hình thành kiến thức 1: bốn tình huống và ba loại lỗi",
          "en": "New knowledge 1: four cases and three error types"
        },
        "slide": [
          6,
          13
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Phân biệt lỗi cú pháp, ngoại lệ, lỗi logic.",
          "en": "Tell syntax errors, exceptions and logic errors apart."
        },
        "noiDung": {
          "vi": "Tình huống 1–4; nhờ AI giải thích lỗi logic rồi tự kiểm tra; giải thích bốn tình huống; ba loại lỗi; câu hỏi hoạt động 1.",
          "en": "Cases 1–4; asking AI to explain a logic error, then checking; explaining the four cases; three error types; Activity 1 questions."
        },
        "sanPham": {
          "vi": "Bảng phân loại bốn tình huống.",
          "en": "A table sorting the four cases."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chạy lần lượt bốn tình huống (slide 6–9).",
            "en": "T runs the four cases one by one (slides 6–9).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS dự đoán, ghi lỗi; hỏi AI và đối chiếu (slide 10).",
            "en": "Ss predict and note the errors; ask AI and compare (slide 10).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS phân loại lỗi (slide 11–12), trả lời câu hỏi (slide 13).",
            "en": "Ss sort the errors (slides 11–12) and answer the questions (slide 13).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt ba loại lỗi.",
            "en": "T sums up the three error types.",
            "noi": [
              [
                "A logic error gives no message, so we test with our own data.",
                "Lỗi logic không có thông báo, nên ta tự thử bằng dữ liệu."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 2: mã lỗi và cách đọc thông báo lỗi",
          "en": "New knowledge 2: error codes and reading error messages"
        },
        "slide": [
          14,
          17
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết các mã lỗi thường gặp; đọc được thông báo lỗi.",
          "en": "Know common error codes; read error messages."
        },
        "noiDung": {
          "vi": "Bảng mã lỗi; thử tạo từng mã lỗi; cách đọc thông báo lỗi; gọi tên mã lỗi từng lệnh.",
          "en": "The table of error codes; making each error; reading an error message; naming the error of each command."
        },
        "sanPham": {
          "vi": "HS gọi đúng mã lỗi các lệnh.",
          "en": "Ss name the error codes of the commands."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 14, 16.",
            "en": "T presents slides 14 and 16.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS bỏ dấu # từng dòng, chạy ô web (slide 15).",
            "en": "Ss uncomment one line at a time and run the cell (slide 15).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS gọi tên mã lỗi (slide 17).",
            "en": "Ss name the error codes (slide 17).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: đọc dòng cuối trước, rồi tìm số dòng.",
            "en": "T concludes: read the last line first, then find the line number.",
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
          "vi": "Luyện tập: tìm và sửa lỗi",
          "en": "Practice: finding and fixing errors"
        },
        "slide": [
          18,
          25
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Tạo bộ kiểm thử; dự đoán lỗi; bắt lỗi bằng try … except.",
          "en": "Make test cases; predict errors; catch errors with try … except."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–2; AI làm người thử; câu lệnh nào lỗi; lỗi của gttb; ước thực sự; try … except; chương trình sinh NameError.",
          "en": "Tasks 1–2; AI as a tester; which commands give errors; errors of gttb; proper divisors; try … except; a program with a NameError."
        },
        "sanPham": {
          "vi": "Bộ kiểm thử và chương trình đã sửa.",
          "en": "Test cases and fixed programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 18, 20).",
            "en": "T sets the tasks (slides 18, 20).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm theo cặp; nhờ AI tạo dữ liệu gây lỗi và tự kiểm tra (slide 19).",
            "en": "Ss work in pairs; ask AI for data that causes errors and check it (slide 19).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời slide 21–23; trình bày try … except (slide 24).",
            "en": "Ss answer slides 21–23 and present try … except (slide 24).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; HS viết chương trình sinh NameError (slide 25).",
            "en": "T concludes; Ss write a program with a NameError (slide 25).",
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
          26,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Đúng/Sai; tổng kết; Worksheet 29; chuẩn bị Bài 30.",
          "en": "Matching, true/false; summary; Worksheet 29; preparing Lesson 30."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 26–27), chiếu tổng kết (slide 28).",
            "en": "T runs the games (slides 26–27) and shows the summary (slide 28).",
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
            "vi": "GV nhận xét, giao Worksheet 29, dặn chuẩn bị Bài 30 (slide 29).",
            "en": "T comments, sets Worksheet 29 and asks Ss to prepare Lesson 30 (slide 29).",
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
