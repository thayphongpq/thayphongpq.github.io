/* Bài giảng song ngữ – Tin học 10 – Bài 26. Hàm trong Python
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   Tên hàm có dấu trên slide (Nhập_danh_sách_…) giữ nguyên để thấy đúng mã của thầy.
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (mỗi dòng một giá trị). */
window.BAI_GIANG = {
  ma: "tin10-bai26",
  pptx: "tin10-bai26/",
  tieuDe: { vi: "Bài 26. Hàm trong Python", en: "Lesson 26. Functions in Python" },

  dich: {
    "BÀI 26:": "LESSON 26:",
    "HÀM TRONG PYTHON": "FUNCTIONS IN PYTHON",
    "MỤC TIÊU": "OBJECTIVES",
    "Hàm là chương trình con": "A function is a subprogram",
    "Cách tạo hàm trong python": "How to create a function in Python",
    "Hàm là gì?": "What is a function?",
    "Viết chương trình nhập số tự nhiên n là số học sinh, sau đó nhập họ và tên học sinh. Lưu họ tên học sinh vào một danh sách. In danh sách ra màn hình mỗi họ tên trên một dòng.": "Write a program to enter a natural number n, the number of students, then enter the students' full names. Store the names in a list. Print the list, one name on each line.",
    "Viết chương trình nhập số tự nhiên n rồi nhập n họ tên học sinh. Sau đó yêu cầu nhập một tên và thông báo số bạn có cùng tên đó trong lớp.": "Write a program to enter a natural number n, then the full names of n students. Then ask for a given name and show how many students in the class have that name.",
    "Viết chương trình nhập số tự nhiên n, rồi nhập họ tên của n học sinh. Sau đó in ra danh sách tên học sinh theo hai cột, cột 1 là tên, cột 2 là họ đệm.": "Write a program to enter a natural number n, then the full names of n students. Then print the list in two columns: column 1 is the given name, column 2 is the family and middle name.",
    "Viết chương trình nhập số học sinh và họ tên học sinh. Sau đó đếm xem trong danh sách có bao nhiêu bạn tên là Hương.": "Write a program to enter the number of students and their full names. Then count how many students in the list are called Hương.",
    "n=int(input(\"Nhập số học sinh trong lớp: \"))": "n=int(input(\"Enter the number of students in the class: \"))",
    "hoten=input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")": "hoten=input(\"Enter the full name of student \" + str(i+1) + \": \")",
    "Nhập_danh_sách_hoc_sinh()": "Nhập_danh_sách_hoc_sinh() (enter the student list)",
    "Hàm": "Function",
    "- Hàm là một câu lệnh được dùng thay cho một khối lệnh": "- A function is one statement used in place of a block of statements",
    "- Hàm là chương trình con": "- A function is a subprogram",
    "Tạo hàm và gọi hàm": "Defining and calling a function",
    "Tạo hàm": "Define the function",
    "Gọi hàm": "Call the function",
    "def tên hàm(<danh sách tham số>):": "def function_name(<parameter list>):",
    "<khối lệnh>": "<block of statements>",
    "tên hàm(<danh sách tham số>)": "function_name(<parameter list>)",
    "Tham số của hàm": "Function parameters",
    "def Nhập_danh_sách_hoc_sinh():": "def Nhập_danh_sách_hoc_sinh():",
    "def Nhập_danh_sách_hoc_sinh(n):": "def Nhập_danh_sách_hoc_sinh(n):",
    "Nhập_danh_sách_hoc_sinh(5)": "Nhập_danh_sách_hoc_sinh(5)",
    "Hàm không có tham số": "A function with no parameters",
    "Hàm có tham số": "A function with a parameter",
    "Giá trị trả lại": "Return value",
    "def tên hàm(<tham số>):": "def function_name(<parameters>):",
    "return <giá trị trả về>": "return <return value>",
    "Hàm trả lại giá trị": "A function that returns a value",
    "def tên hàm(tham số):": "def function_name(parameters):",
    "Hàm không trả lại giá trị": "A function that returns no value",
    "Trả lại giá trị": "Returning a value",
    "MỘT SỐ HÀM THIẾT KẾ SẴN CỦA PYTHON 1": "SOME BUILT-IN FUNCTIONS OF PYTHON 1",
    "THIẾT LẬP CÁC HÀM TỰ ĐỊNH NGHĨA 2": "CREATING USER-DEFINED FUNCTIONS 2",
    "Hàm(Lệnh)": "Function (command)",
    "Tên hàm": "Function name",
    "Tham số": "Parameter",
    "print(\"Thời khóa biểu\")": "print(\"Timetable\")",
    "\"Thời khóa biểu\"": "\"Timetable\"",
    "None (chỉ in Thời khóa biểu ra màn hình)": "None (it only prints Timetable on the screen)",
    "Biến y": "Variable y",
    "Kiểu dữ liệu của biến y": "The data type of y",
    "print(\"Xin chào\")": "print(\"Hello\")",
    "Xâu kí tự chữ số, số nguyên": "A string of digits, an integer",
    "Kiểu dữ liệu số thực": "A real number (float)",
    "Các kiểu dữ liệu": "Different data types",
    "Kiểu dữ liệu xâu kí tự": "A string",
    "Danh sách, xâu kí tự": "A list, a string",
    "Xâu, range, danh sách… (hoặc để trống)": "A string, a range, a list… (or nothing)",
    "Độ dài danh sách hoặc xâu kí tự": "The length of the list or string",
    "Kiểu dữ liệu danh sách": "A list",
    "Hàm trong Python được định nghĩa bằng từ khóa def, theo sau là tên hàm": "A function in Python is defined with the keyword def, followed by the function name",
    "Hàm có thể có hoặc không có tham số": "A function may or may not have parameters",
    "Khối lệnh mô tả hàm được viết sau dấu “:” và viết lùi vào, thẳng hàng": "The block of statements of the function is written after “:”, indented and lined up",
    "Hàm có thể có hoặc không có giá trị trả lại sau từ khóa return": "A function may or may not return a value after the keyword return",
    "a) - Cách thiết lập: Hàm được định nghĩa bằng từ khoá def, theo sau là tên hàm Nhap_xau(). Hàm không có tham số, khối lệnh mô tả hàm được viết sau dấu “:”. Hàm trả về giá trị msg.": "a) - How it is created: the function is defined with the keyword def, followed by the name Nhap_xau(). It has no parameters; its block of statements is written after “:”. It returns the value msg.",
    "- Chức năng: Nhập và trả về một xâu kí tự": "- What it does: reads a string from the keyboard and returns it",
    "b) - Cách thiết lập: Hàm được định nghĩa bằng từ khoá def, theo sau là tên hàm Inday(n). Hàm có tham số, khối lệnh mô tả hàm được viết sau dấu “:”. Hàm không có giá trị trả về.": "b) - How it is created: the function is defined with the keyword def, followed by the name Inday(n). It has a parameter; its block of statements is written after “:”. It returns no value.",
    "- Chức năng: Hiển thị ra màn hình một dãy số từ 0 tới n - 1": "- What it does: prints the numbers from 0 to n - 1 on the screen",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "Nhiệm vụ 1.": "Task 1.",
    "Viết hàm yêu cầu người dùng nhập họ tên rồi đưa lời chào ra màn hình": "Write a function that asks the user to enter a full name and then prints a greeting",
    "Nhiệm vụ 2.": "Task 2.",
    "Viết hàm prime(n) với tham số là số tự nhiên n và trả lại True nếu n là số nguyên tố, trả lại False nếu n không phải là số nguyên tố.": "Write a function prime(n) with a natural number n as its parameter. It returns True if n is a prime number and False if n is not a prime number.",
    "k=1: n%k==0 (Đúng)  C=0+1=1": "k=1: n%k==0 (True) → C=0+1=1",
    "k=2: n%k==0 (Sai)": "k=2: n%k==0 (False)",
    "k=3: n%k==0 (Sai)": "k=3: n%k==0 (False)",
    "k=4: n%k==0 (Sai)": "k=4: n%k==0 (False)",
    "k=5: n%k==0 (Sai)": "k=5: n%k==0 (False)",
    "k=6: n%k==0 (Sai)": "k=6: n%k==0 (False)",
    "KQ: C=1  True  7 là số nguyên tố": "Result: C=1 → True → 7 is a prime number",
    "k=2: n%k==0 (Đúng)  C=1+1=2": "k=2: n%k==0 (True) → C=1+1=2",
    "k=3: n%k==0 (Đúng)  C=2+1=3": "k=3: n%k==0 (True) → C=2+1=3",
    "KQ: C=3  False  6 không phải là số nguyên tố": "Result: C=3 → False → 6 is not a prime number",
    "LUYỆN TẬP": "EXERCISES",
    "1. Hàm in ra các số là ước nguyên tố của n:": "1. A function that prints the prime divisors of n:",
    "ch=“a”: ĐK sai": "ch=“a”: condition False",
    "ch=“1”: ĐK đúng  c=0+1=1": "ch=“1”: condition True → c=0+1=1",
    "ch=“b”: ĐK sai": "ch=“b”: condition False",
    "ch=“2”: ĐK đúng  c=1+1=2": "ch=“2”: condition True → c=1+1=2",
    "ch=“c”: ĐK sai": "ch=“c”: condition False",
    "ch=“3”: ĐK đúng  c=2+1=3": "ch=“3”: condition True → c=2+1=3",
    "VẬN DỤNG": "APPLICATION",
    "- Ý nghĩa của các lệnh return: Trả về giá trị True hoặc False và thoát ra ngoài hàm ngay": "- Meaning of the return statements: return True or False and leave the function immediately",
    "- Hàm này tối ưu hơn so với hàm prime đã được mô tả trong phần thực hành do có thể trả về giá trị True hoặc False ngay mà không cần thực hiện hết các câu lệnh tới cuối.": "- This function is more efficient than the prime function in the practice part, because it can return True or False at once without running all the statements to the end.",
    "s=input(\"Nhập xâu kí tự\")": "s=input(\"Enter a string\")",
    "print(\"Số kí tự chữ số trong xâu s là: \", numbers(s))": "print(\"The number of digits in s is: \", numbers(s))",
    "print(\"Số kí tự chữ cái trong xâu s là: \", characters(s))": "print(\"The number of letters in s is: \", characters(s))"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 26: functions in Python.", "Hôm nay chúng ta học Bài 26: Hàm trong Python."],
        ["A function is a small program inside a big program. We write it once and use it many times.", "Hàm là một chương trình nhỏ bên trong chương trình lớn. Ta viết một lần và dùng nhiều lần."]
      ],
      lenh: [
        ["Open your textbooks to page 127, please.", "Các em mở sách trang 127."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["function", "/ˈfʌŋkʃn/", "hàm"], ["subprogram", "/ˈsʌbprəʊɡræm/", "chương trình con"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we learn that a function is a subprogram.", "Thứ nhất, ta biết hàm là chương trình con."],
        ["Second, we learn how to create our own functions in Python.", "Thứ hai, ta biết cách tạo hàm của riêng mình trong Python."]
      ],
      hoiGV: [["Who can read the objectives aloud?", "Em nào đọc to mục tiêu?", "A function is a subprogram. How to create a function in Python."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["create", "/kriˈeɪt/", "tạo"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "FUNCTION",
          hang: [
            { dap: "FLOAT", vt: 0, goiY: { vi: "Kiểu dữ liệu số thực trong Python, ví dụ 5.2.", en: "The real number data type in Python, for example 5.2." } },
            { dap: "TRUE", vt: 2, goiY: { vi: "Giá trị lôgic “đúng”, ví dụ kết quả của \"ab\" in \"cab\".", en: "The Boolean value that means “correct”, for example the result of \"ab\" in \"cab\"." } },
            { dap: "INPUT", vt: 1, goiY: { vi: "Lệnh nhập dữ liệu từ bàn phím.", en: "The command that reads data from the keyboard." } },
            { dap: "CONDITION", vt: 0, goiY: { vi: "Biểu thức đi sau if hoặc while, có giá trị True hoặc False.", en: "The expression after if or while; its value is True or False." } },
            { dap: "STRING", vt: 1, goiY: { vi: "Xâu kí tự trong tiếng Anh.", en: "A sequence of characters, like \"Hello\"." } },
            { dap: "INDEX", vt: 0, goiY: { vi: "Số thứ tự của phần tử, bắt đầu từ 0.", en: "The position number of an element, starting from 0." } },
            { dap: "LOOP", vt: 1, goiY: { vi: "Vòng lặp: for hoặc while.", en: "for or while: a …" } },
            { dap: "LEN", vt: 2, goiY: { vi: "Lệnh trả lại độ dài xâu hoặc danh sách.", en: "The command that gives the length of a string or a list." } }
          ],
          loiKet: { vi: "FUNCTION – hàm! Các lệnh float(), input(), len() đều là hàm. Hôm nay ta tự tạo hàm của mình.", en: "FUNCTION! float(), input() and len() are all functions. Today we create our own functions." }
        } }
      ],
      giang: [
        ["Let's play a game! There are eight rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có tám hàng ngang và một từ khóa bí mật."],
        ["The rows are words from our Python lessons.", "Các hàng ngang là từ trong các bài Python đã học."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "C-O-N-D-I-T-I-O-N…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "FUNCTION (hàm)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại các bài Python đã học và dẫn vào bài: từ khóa FUNCTION (hàm). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ---- Thêm: khởi động SGK ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: Những lệnh nào là hàm?", en: "Warm-up: Which commands are functions?" },
      khoi: [
        { p: { vi: "Chương trình lớn thường có những khối lệnh lặp đi lặp lại ở nhiều chỗ. Người ta gom mỗi khối lệnh thành một chương trình con, rồi chỉ cần một lệnh gọi. Trong Python, chương trình con chính là hàm.", en: "Big programs often repeat the same block of statements in many places. We put each block into a subprogram, and then we only need one call. In Python, subprograms are functions." } },
        { ds: [
          { vi: "Em hãy kể tên một số hàm trong các lệnh đã học.", en: "Name some functions among the commands you have learned." },
          { vi: "Các hàm đó có những đặc điểm chung gì?", en: "What do these functions have in common?" }
        ] }
      ],
      giang: [
        ["We have used many commands like print, input and len. Are they functions?", "Ta đã dùng nhiều lệnh như print, input, len. Chúng có phải là hàm không?"],
        ["Look at how we write them. What do they have in common?", "Nhìn cách ta viết chúng. Chúng có điểm gì chung?"]
      ],
      hoiGV: [
        ["Can you name some functions you know?", "Em kể tên vài hàm đã biết?", "print(), input(), int(), float(), len(), range(), str(), type()…"],
        ["What do they have in common?", "Chúng có điểm chung gì?", "A name followed by brackets ( ), sometimes with values inside (tên lệnh + cặp ngoặc tròn, có thể có tham số bên trong)."]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["in common", "/ɪn ˈkɒmən/", "chung, giống nhau"], ["bracket", "/ˈbrækɪt/", "dấu ngoặc"], ["call", "/kɔːl/", "gọi (hàm)"]],
      meo: "Đây là phần Khởi động của SGK (tr. 127). Có thể bỏ qua nếu thiếu thời gian vì slide 3–4 của thầy cũng dẫn vào khái niệm hàm."
    },

    /* ===== 3. Hàm là gì? (bốn bài toán) ===== */
    {
      ppt: 3, tieu: { vi: "Hàm là gì? Một khối lệnh dùng nhiều lần", en: "What is a function? One block used many times" },
      giang: [
        ["Look at these four problems. They all start in the same way: enter n, then enter the names of n students.", "Nhìn bốn bài toán này. Tất cả đều bắt đầu giống nhau: nhập n, rồi nhập họ tên n học sinh."],
        ["So we must write the same block of five lines four times. That is long and boring.", "Vậy ta phải viết cùng một khối năm dòng bốn lần. Dài và nhàm chán."],
        ["Instead, we give this block a name, like Nhập_danh_sách_hoc_sinh(), and use only that one line. That is a function.", "Thay vào đó, ta đặt tên cho khối lệnh, ví dụ Nhập_danh_sách_hoc_sinh(), và chỉ dùng một dòng đó. Đó là hàm."]
      ],
      hoiGV: [
        ["What is the same in the four problems?", "Bốn bài toán giống nhau ở điểm nào?", "They all enter n and the names of n students (đều nhập n và họ tên n học sinh)."],
        ["How many lines can one function call replace?", "Một lệnh gọi hàm thay được bao nhiêu dòng?", "The whole block – here five lines (cả khối lệnh, ở đây năm dòng)."]
      ],
      tu: [["block of statements", "/blɒk əv ˈsteɪtmənts/", "khối lệnh"], ["the same", "/ðə seɪm/", "giống nhau"], ["replace", "/rɪˈpleɪs/", "thay thế"]],
      meo: "Bốn bài toán lấy từ Bài 25 và SGK – rất hay để dẫn vào khái niệm hàm. Đã sửa trên trang web: dòng hoten=input(…) dùng dấu nháy cong “ ” (PowerPoint tự đổi) → nháy thẳng \" \" (sửa cả ở slide 5, 8); khi gõ vào Python phải dùng nháy thẳng."
    },

    /* ===== 4. Hàm là gì? ===== */
    {
      ppt: 4, tieu: { vi: "Hàm là chương trình con", en: "A function is a subprogram" },
      giang: [
        ["So, what is a function? A function is one statement used in place of a block of statements.", "Vậy hàm là gì? Hàm là một câu lệnh được dùng thay cho một khối lệnh."],
        ["In other words, a function is a subprogram: a small program inside the main program.", "Nói cách khác, hàm là chương trình con: chương trình nhỏ bên trong chương trình chính."]
      ],
      hoiGV: [
        ["What is a function?", "Hàm là gì?", "A subprogram – one statement used in place of a block of statements (chương trình con)."],
        ["Why do we use functions?", "Vì sao dùng hàm?", "We write the code once and use it many times; the program is shorter and easier to read (viết một lần, dùng nhiều lần; chương trình ngắn, dễ đọc)."]
      ],
      tu: [["subprogram", "/ˈsʌbprəʊɡræm/", "chương trình con"], ["main program", "/meɪn ˈprəʊɡræm/", "chương trình chính"], ["in place of", "/ɪn pleɪs əv/", "thay cho"]]
    },

    /* ===== 5. Tạo hàm và gọi hàm ===== */
    {
      ppt: 5, tieu: { vi: "Tạo hàm và gọi hàm", en: "Defining and calling a function" },
      giang: [
        ["To define a function, we write def, the function name, brackets and a colon. The block of statements is indented below.", "Để tạo hàm, ta viết def, tên hàm, cặp ngoặc và dấu hai chấm. Khối lệnh viết thụt lề bên dưới."],
        ["To call the function, we just write its name with brackets.", "Để gọi hàm, ta chỉ cần viết tên hàm kèm cặp ngoặc."],
        ["When we call it, Python runs the whole block.", "Khi gọi, Python thực hiện cả khối lệnh."]
      ],
      hoiGV: [
        ["Which keyword do we use to define a function?", "Ta dùng từ khóa nào để tạo hàm?", "def (from “define” – định nghĩa)."],
        ["What must we put at the end of the def line?", "Cuối dòng def phải có gì?", "A colon (:) – dấu hai chấm."]
      ],
      tu: [["define", "/dɪˈfaɪn/", "định nghĩa, tạo"], ["call", "/kɔːl/", "gọi"], ["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["colon", "/ˈkəʊlən/", "dấu hai chấm"]],
      meo: "Tên hàm Nhập_danh_sách_hoc_sinh có chữ tiếng Việt có dấu: Python 3 vẫn chấp nhận, nhưng theo quy tắc đặt tên trong SGK (chữ cái tiếng Anh, chữ số, dấu _) nên đặt tên không dấu, ví dụ nhap_danh_sach_hoc_sinh(). Tên trên slide còn lẫn “danh_sách” có dấu và “hoc_sinh” không dấu – dễ gõ nhầm."
    },

    /* ===== 6. Cú pháp ===== */
    {
      ppt: 6, tieu: { vi: "Cú pháp tạo hàm và gọi hàm", en: "Syntax: defining and calling" },
      giang: [
        ["Here is the syntax. Define: def, function name, parameter list in brackets, colon, then the indented block.", "Cú pháp tạo hàm: def, tên hàm, danh sách tham số trong ngoặc, dấu hai chấm, rồi khối lệnh thụt lề."],
        ["Call: function name, then the parameter list in brackets.", "Gọi hàm: tên hàm, rồi danh sách tham số trong ngoặc."]
      ],
      hoiGV: [
        ["Can the parameter list be empty?", "Danh sách tham số có thể rỗng không?", "Yes, for example print() or input() (có, ví dụ print(), input())."],
        ["Where do we write the function: before or after we call it?", "Viết hàm trước hay sau khi gọi?", "Before – Python must know the function first (trước, vì Python phải biết hàm trước)."]
      ],
      lenh: [["Copy the syntax into your notebook.", "Các em chép cú pháp vào vở."]],
      tu: [["syntax", "/ˈsɪntæks/", "cú pháp"], ["parameter", "/pəˈræmɪtə(r)/", "tham số"], ["parameter list", "/pəˈræmɪtə(r) lɪst/", "danh sách tham số"], ["indent", "/ɪnˈdent/", "thụt lề"]]
    },

    /* ===== 7. Video tạo hàm và gọi hàm ===== */
    {
      ppt: 7, tieu: { vi: "Tạo hàm và gọi hàm (làm mẫu)", en: "Defining and calling (demo)" },
      giang: [
        ["Watch me on the computer. The function is typed in Python and then called.", "Các em xem thầy/cô làm mẫu trên máy: hàm được gõ trong Python rồi được gọi."],
        ["Notice: nothing happens when we define the function. It runs only when we call it.", "Chú ý: khi tạo hàm thì chưa có gì xảy ra. Hàm chỉ chạy khi được gọi."]
      ],
      hoiGV: [["When does the block of a function run?", "Khối lệnh của hàm chạy khi nào?", "Only when the function is called (chỉ khi gọi hàm)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: tạo hàm và gọi hàm", en: "Try it: define and call a function" },
      khoi: [
        { cot: [
          [{ de: { vi: "Hàm không có tham số", en: "A function with no parameters" }, py: "def chao():\n    print(\"Xin chào các em!\")\n    print(\"Hôm nay ta học hàm trong Python.\")\n\nchao()\nchao()" }],
          [{ de: { vi: "Hàm nhập danh sách học sinh (đã sửa tên không dấu)", en: "A function to enter the student list (name without accents)" }, py: "def nhap_ds(n):\n    dslop = []\n    for i in range(n):\n        hoten = input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")\n        dslop.append(hoten)\n    return dslop\n\nds = nhap_ds(3)\nprint(ds)", vao: "Nguyễn Văn Nam\\nTrần Thị Lan\\nLê Minh Khôi" }]
        ] }
      ],
      giang: [
        ["Run the left cell. We call chao() twice, so the greeting is printed twice.", "Chạy ô bên trái. Ta gọi chao() hai lần nên lời chào in ra hai lần."],
        ["The right cell is the student list function. We call nhap_ds(3), so it asks for three names. return gives the list back to the main program.", "Ô bên phải là hàm nhập danh sách. Gọi nhap_ds(3) nên máy hỏi ba họ tên. return trả danh sách về chương trình chính."]
      ],
      hoiGV: [
        ["Delete the two lines chao(). What happens?", "Xóa hai dòng chao(). Điều gì xảy ra?", "Nothing is printed – the function is never called (không in gì, vì hàm không được gọi)."],
        ["Change nhap_ds(3) to nhap_ds(2). How many names does it ask for?", "Đổi nhap_ds(3) thành nhap_ds(2). Máy hỏi mấy họ tên?", "Two (hai)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết. Lệnh return sẽ học kĩ ở slide 10–11."
    },

    /* ===== 8. Tham số của hàm ===== */
    {
      ppt: 8, tieu: { vi: "Tham số của hàm", en: "Function parameters" },
      giang: [
        ["The first function has no parameters. It asks the user for n inside the function.", "Hàm thứ nhất không có tham số: nó hỏi n bên trong hàm."],
        ["The second function has a parameter n. We give the value when we call it: Nhập_danh_sách_hoc_sinh(5) enters five names.", "Hàm thứ hai có tham số n. Ta đưa giá trị khi gọi: Nhập_danh_sách_hoc_sinh(5) nhập năm họ tên."],
        ["A parameter makes a function more flexible: the same function works with different values.", "Tham số làm hàm linh hoạt hơn: cùng một hàm dùng được với nhiều giá trị khác nhau."]
      ],
      hoiGV: [
        ["In the second function, where does n come from?", "Ở hàm thứ hai, n lấy từ đâu?", "From the call: the value in the brackets, here 5 (từ lệnh gọi, giá trị trong ngoặc)."],
        ["Which lines are inside the for loop? How do you know?", "Những dòng nào nằm trong vòng lặp for? Vì sao em biết?", "The hoten line and the dslop.append line – they are indented more than for (dòng hoten và dslop.append, vì thụt lề sâu hơn for)."]
      ],
      tu: [["parameter", "/pəˈræmɪtə(r)/", "tham số"], ["flexible", "/ˈfleksəbl/", "linh hoạt"], ["value", "/ˈvæljuː/", "giá trị"]],
      meo: "Đã sửa trên trang web (bản PowerPoint gốc của thầy vẫn còn lỗi): (1) thêm dấu hai chấm “:” cuối hai dòng def Nhập_danh_sách_hoc_sinh(): và def Nhập_danh_sách_hoc_sinh(n):; (2) “For” → “for”; (3) dòng hoten=input(…) và dslop.append(hoten) thụt vào trong vòng for (trước đó thẳng với for), nháy cong → nháy thẳng; (4) lệnh gọi …học_sinh() (có dấu) → …hoc_sinh() cho trùng tên với hàm đã định nghĩa. Lưu ý: dslop là biến trong hàm, ra ngoài hàm không dùng được nếu không return (xem ô Thử ngay)."
    },

    /* ===== 9. Video tham số ===== */
    {
      ppt: 9, tieu: { vi: "Tham số của hàm (làm mẫu)", en: "Function parameters (demo)" },
      giang: [["Watch me on the computer. The function with a parameter is called with different values.", "Các em xem thầy/cô làm mẫu trên máy: hàm có tham số được gọi với các giá trị khác nhau."]],
      hoiGV: [["What is the difference between calling it with 3 and with 5?", "Gọi với 3 và với 5 khác nhau thế nào?", "With 3 it asks for three names, with 5 it asks for five (3 thì nhập ba họ tên, 5 thì năm)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Dòng nào định nghĩa hàm đúng cú pháp?", en: "Which line defines a function correctly?" },
          chon: [{ vi: "def chao()", en: "def chao()" }, { vi: "Def chao():", en: "Def chao():" }, { vi: "def chao():", en: "def chao():" }, { vi: "function chao():", en: "function chao():" }],
          dung: 2,
          giai: { vi: "Từ khóa def viết thường, sau tên hàm có cặp ngoặc và dấu hai chấm.", en: "The keyword def is in lowercase; the name is followed by brackets and a colon." }
        } },
        { ma: "def in_sao(n):\n    print(\"*\" * n)\n\nin_sao(3)\nin_sao(5)" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra mấy dòng?", en: "How many lines does the code above print?" },
          chon: [{ vi: "1 dòng", en: "1 line" }, { vi: "2 dòng: *** và *****", en: "2 lines: *** and *****" }, { vi: "8 dòng", en: "8 lines" }, { vi: "Không in gì", en: "Nothing" }],
          dung: 1,
          giai: { vi: "Hàm được gọi 2 lần với n = 3 và n = 5.", en: "The function is called twice, with n = 3 and n = 5." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]],
      meo: "\"*\" * n là phép lặp xâu n lần (đã gặp ở bài xâu kí tự)."
    },

    /* ===== 10. Giá trị trả lại ===== */
    {
      ppt: 10, tieu: { vi: "Hàm có và không có giá trị trả lại", en: "Functions with and without a return value" },
      giang: [
        ["There are two kinds of functions. A function that returns a value has return followed by the value.", "Có hai loại hàm. Hàm trả lại giá trị có lệnh return kèm giá trị."],
        ["The function stops when it meets return, and gives the value back to the place where it was called.", "Hàm kết thúc khi gặp return và đưa giá trị về chỗ gọi hàm."],
        ["A function that returns no value has return alone, or no return at all.", "Hàm không trả lại giá trị có return đứng một mình, hoặc không cần return."]
      ],
      hoiGV: [
        ["Is len() a function that returns a value?", "len() có phải hàm trả lại giá trị không?", "Yes – it returns the length (có, trả lại độ dài)."],
        ["What happens after return?", "Sau lệnh return thì sao?", "The function stops (hàm kết thúc ngay)."]
      ],
      tu: [["return", "/rɪˈtɜːn/", "trả lại"], ["return value", "/rɪˈtɜːn ˈvæljuː/", "giá trị trả lại"], ["stop", "/stɒp/", "dừng, kết thúc"]],
      meo: "Đã sửa trên trang web: lỗi chính tả “<khối lênh>” → “<khối lệnh>” (chữ nằm trong khối SmartArt; thầy nên sửa cả trong PowerPoint gốc). Có thể nói thêm: hàm “không trả lại giá trị” thật ra trả về None (xem ô Thử ngay)."
    },

    /* ===== 11. Video trả lại giá trị ===== */
    {
      ppt: 11, tieu: { vi: "Trả lại giá trị (làm mẫu)", en: "Returning a value (demo)" },
      giang: [["Watch me on the computer. Compare a function with return and a function without return.", "Các em xem thầy/cô làm mẫu trên máy: so sánh hàm có return và hàm không có return."]],
      hoiGV: [["Which function can we use in an expression like x = f(3) + 1?", "Hàm nào dùng được trong biểu thức như x = f(3) + 1?", "Only a function that returns a value (chỉ hàm trả lại giá trị)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: có return và không có return", en: "Try it: with and without return" },
      khoi: [
        { cot: [
          [{ de: { vi: "Hàm trả lại giá trị", en: "A function that returns a value" }, py: "def inc(n):\n    return n+1\n\nprint(inc(3))\nx = inc(10) * 2\nprint(x)" }],
          [{ de: { vi: "Hàm không trả lại giá trị", en: "A function that returns no value" }, py: "def thong_bao(msg):\n    print(\"Xin chào bạn\", msg)\n    return\n\nthong_bao(\"Trần Quang Minh\")\nkq = thong_bao(\"Lan\")\nprint(kq)" }]
        ] },
        { ghiNho: [
          { vi: "Để thiết lập hàm trả lại giá trị, lệnh return cần có <giá trị> đi kèm. Hàm không trả lại giá trị có thể dùng return không có <giá trị> hoặc không cần return.", en: "To make a function that returns a value, return must have a <value>. A function with no return value can use return alone, or no return at all." }
        ] }
      ],
      giang: [
        ["Run the left cell: inc(3) gives 4, and inc(10) * 2 gives 22.", "Chạy ô bên trái: inc(3) cho 4, inc(10) * 2 cho 22."],
        ["In the right cell, kq gets the value None: “nothing”.", "Ở ô bên phải, kq nhận giá trị None: “không có gì”."]
      ],
      hoiGV: [
        ["Why does print(kq) show None?", "Vì sao print(kq) in ra None?", "thong_bao returns no value, so Python gives None (hàm không trả lại giá trị nên Python trả None)."],
        ["What is inc(inc(1))?", "inc(inc(1)) bằng bao nhiêu?", "3"]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      tu: [["None", "/nʌn/", "giá trị rỗng “không có gì” của Python"]],
      meo: "Hai ví dụ chính là Ví dụ 1, 2 của SGK tr. 128."
    },

    /* ===== 12. Chuyển sang phần 1 ===== */
    {
      ppt: 12, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Now let's look at the two parts of the textbook lesson.", "Bây giờ ta xem hai phần của bài trong SGK."],
        ["Part one: some built-in functions of Python. Part two: creating our own functions.", "Phần 1: một số hàm thiết kế sẵn của Python. Phần 2: thiết lập các hàm tự định nghĩa."]
      ],
      tu: [["built-in function", "/ˌbɪlt ˈɪn ˈfʌŋkʃn/", "hàm thiết kế sẵn"], ["user-defined function", "/ˈjuːzə(r) dɪˈfaɪnd ˈfʌŋkʃn/", "hàm tự định nghĩa"]]
    },

    /* ===== 13. Hàm thiết kế sẵn ===== */
    {
      ppt: 13, tieu: { vi: "Hoạt động 1: các hàm thiết kế sẵn", en: "Activity 1: built-in functions" },
      giang: [
        ["Activity 1. Look at the commands in Table 26.1: abs, len, range, print, type… What do they have in common?", "Hoạt động 1. Quan sát các lệnh trong Bảng 26.1: abs, len, range, print, type… Chúng có điểm gì chung?"],
        ["They all have brackets after the name. Inside the brackets we write parameters: values, variables or expressions.", "Chúng đều có cặp ngoặc sau tên. Trong ngoặc ta ghi tham số: giá trị, biến hoặc biểu thức."],
        ["For example, int(\"52\") changes the string \"52\" into the number 52, and type(y) gives the data type of y: float.", "Ví dụ int(\"52\") đổi xâu \"52\" thành số 52, type(y) cho kiểu dữ liệu của y: float."]
      ],
      hoiGV: [
        ["In int(\"52\"), what is the function name and what is the parameter?", "Trong int(\"52\"), tên hàm là gì, tham số là gì?", "Name: int; parameter: \"52\"; return value: 52."],
        ["What is the parameter of print(5+4*3-6)?", "Tham số của print(5+4*3-6) là gì?", "The expression 5+4*3-6; it prints 11 (biểu thức, in ra 11)."],
        ["Can the brackets be empty?", "Cặp ngoặc có thể để trống không?", "Yes, for example x = input() (có, ví dụ x = input())."]
      ],
      tu: [["built-in", "/ˌbɪlt ˈɪn/", "có sẵn"], ["expression", "/ɪkˈspreʃn/", "biểu thức"], ["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"]],
      meo: "Đã sửa trên trang web: (1) ô Tham số “Thời hóa biểu” → \"Thời khóa biểu\"; (2) ô Giá trị trả lại của print ‘Thời khóa biểu’ → “None (chỉ in Thời khóa biểu ra màn hình)”, vì print() IN xâu ra màn hình chứ không trả lại xâu đó – nên nói rõ để học sinh không nhầm “in ra” với “trả lại”; (3) nháy cong trong mã print(…), int(…) → nháy thẳng. Lưu ý: type(y) trong Python hiện <class 'float'>. Kết quả print(5+4*3-6) là 11."
    },

    /* ===== 14. Câu hỏi tr. 128 ===== */
    {
      ppt: 14, tieu: { vi: "Câu hỏi: tham số và giá trị trả lại", en: "Question: parameters and return values" },
      giang: [
        ["Describe the parameter and the return value of float, str, len and list.", "Mô tả tham số và giá trị trả lại của float, str, len và list."],
        ["float takes a number or a string of digits and returns a real number. str takes any value and returns a string.", "float nhận số hoặc xâu chữ số, trả lại số thực. str nhận giá trị bất kì, trả lại xâu."],
        ["len takes a list or a string and returns its length. list returns a list.", "len nhận danh sách hoặc xâu, trả lại độ dài. list trả lại một danh sách."]
      ],
      hoiGV: [
        ["What does float(\"3.5\") return?", "float(\"3.5\") trả lại gì?", "3.5"],
        ["What does str(12) return?", "str(12) trả lại gì?", "'12' – a string (xâu)."],
        ["What does list(\"abc\") return?", "list(\"abc\") trả lại gì?", "['a', 'b', 'c']"]
      ],
      tu: [["describe", "/dɪˈskraɪb/", "mô tả"], ["length", "/leŋθ/", "độ dài"], ["real number", "/ˈriːəl ˈnʌmbə(r)/", "số thực"]],
      meo: "Đã sửa trên trang web: tham số của list() “Các kiểu dữ liệu” → “Xâu, range, danh sách… (hoặc để trống)”, vì list() chỉ nhận một dãy có thể duyệt hoặc để trống; list(5) sẽ báo lỗi TypeError. Góp ý thêm (chưa sửa): float() cũng nhận xâu số thực như \"3.5\" và số thực, không chỉ “xâu chữ số, số nguyên”."
    },

    /* ---- Thêm: thử ngay 3 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: các hàm thiết kế sẵn", en: "Try it: built-in functions" },
      khoi: [
        { p: { vi: "Đoán kết quả từng dòng, rồi bấm ▶ Chạy.", en: "Guess the result of each line, then click ▶ Chạy (Run)." } },
        { py: "print(abs(-7))\nprint(round(3.14159, 2))\nprint(float(\"3.5\"), float(2))\nprint(str(12) + \"3\")\nprint(len(\"Tin học\"), len([1, 2, 3]))\nprint(list(\"abc\"), list(range(3)))\ny = 5.2\nprint(type(y))\nprint(int(\"52\") + 1)" }
      ],
      giang: [
        ["Each line calls one or two built-in functions. Let's check our guesses.", "Mỗi dòng gọi một hoặc hai hàm thiết kế sẵn. Cùng kiểm tra dự đoán."],
        ["Look at str(12) + \"3\": we join two strings, so we get 123, not 15.", "Nhìn str(12) + \"3\": nối hai xâu nên được 123, không phải 15."]
      ],
      hoiGV: [
        ["Why is len(\"Tin học\") equal to 7?", "Vì sao len(\"Tin học\") bằng 7?", "The space is also a character (dấu cách cũng là một kí tự)."],
        ["What does abs() do?", "abs() làm gì?", "It returns the absolute value (giá trị tuyệt đối)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      tu: [["absolute value", "/ˈæbsəluːt ˈvæljuː/", "giá trị tuyệt đối"], ["round", "/raʊnd/", "làm tròn"]]
    },

    /* ===== 15. Chuyển sang phần 2 ===== */
    {
      ppt: 15, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: creating user-defined functions.", "Bây giờ chuyển sang phần 2: thiết lập các hàm tự định nghĩa."]]
    },

    /* ===== 16. Hàm inc ===== */
    {
      ppt: 16, tieu: { vi: "Hoạt động 2: hàm inc(n) (làm mẫu)", en: "Activity 2: the function inc(n) (demo)" },
      giang: [
        ["Activity 2. Here is a function called inc. Its parameter is n, and it returns n plus 1.", "Hoạt động 2. Đây là hàm tên inc, tham số n, trả lại n + 1."],
        ["Watch me on the computer: inc(3) gives 4.", "Xem thầy/cô làm mẫu trên máy: inc(3) cho 4."]
      ],
      hoiGV: [
        ["What is the function name, the parameter and the return value?", "Tên hàm, tham số và giá trị trả lại là gì?", "Name: inc; parameter: n; return value: n + 1."],
        ["What is inc(99)?", "inc(99) bằng bao nhiêu?", "100"]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["increase (inc)", "/ɪnˈkriːs/", "tăng"]],
      meo: "Slide viết hàm 3 dòng (n=n+1; return n) – khác SGK (return n+1) nhưng kết quả như nhau. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 17. Video hàm không trả lại giá trị ===== */
    {
      ppt: 17, tieu: { vi: "Hoạt động 2: ví dụ hàm (làm mẫu)", en: "Activity 2: function examples (demo)" },
      giang: [["Watch me on the computer. Look at how the function is defined, called and what it gives back.", "Các em xem thầy/cô làm mẫu trên máy: chú ý cách tạo hàm, gọi hàm và kết quả hàm đưa ra."]],
      hoiGV: [["Does this function return a value or only print something?", "Hàm này trả lại giá trị hay chỉ in ra?", "Answer based on my demo (trả lời theo phần thầy/cô làm mẫu)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 18. Ghi nhớ ===== */
    {
      ppt: 18, tieu: { vi: "Ghi nhớ: thiết lập hàm", en: "Remember: creating a function" },
      giang: [
        ["Let's remember four points.", "Cùng ghi nhớ bốn ý."],
        ["One: a function is defined with def, then the function name. Two: it may have parameters or not.", "Một: hàm được định nghĩa bằng def, theo sau là tên hàm. Hai: hàm có thể có hoặc không có tham số."],
        ["Three: the block is written after the colon, indented and lined up. Four: it may return a value after return, or not.", "Ba: khối lệnh viết sau dấu hai chấm, lùi vào, thẳng hàng. Bốn: hàm có thể có hoặc không có giá trị trả lại sau return."]
      ],
      hoiGV: [["What are the four points? Say one in English.", "Bốn ý là gì? Em nói một ý bằng tiếng Anh.", "e.g. A function may or may not have parameters."]],
      lenh: [["Copy the four points into your notebook.", "Các em chép bốn ý vào vở."], ["Repeat after me.", "Các em nhắc lại theo thầy/cô."]],
      tu: [["lined up", "/laɪnd ʌp/", "thẳng hàng"], ["may or may not", "/meɪ ɔː(r) meɪ nɒt/", "có thể có hoặc không"]],
      meo: "Khớp khung ghi nhớ SGK tr. 128. SGK thêm: tên hàm theo quy tắc đặt tên định danh."
    },

    /* ===== 19. Câu hỏi tr. 129 ===== */
    {
      ppt: 19, tieu: { vi: "Câu hỏi: giải thích hai hàm", en: "Question: explain two functions" },
      giang: [
        ["Look at the two functions and explain how they are created and what they do.", "Quan sát hai hàm, giải thích cách thiết lập và chức năng."],
        ["a) Nhap_xau has no parameters. It reads a string from the keyboard and returns it.", "a) Nhap_xau không có tham số, nhập một xâu từ bàn phím và trả lại xâu đó."],
        ["b) Inday has a parameter n. It prints the numbers 0 to n minus 1 on one line and returns no value.", "b) Inday có tham số n, in các số từ 0 đến n − 1 trên một dòng và không trả lại giá trị."]
      ],
      hoiGV: [
        ["What does Inday(5) print?", "Inday(5) in ra gì?", "0 1 2 3 4"],
        ["How do we use the value of Nhap_xau()?", "Dùng giá trị của Nhap_xau() thế nào?", "Assign it to a variable: s = Nhap_xau() (gán cho biến)."]
      ],
      tu: [["explain", "/ɪkˈspleɪn/", "giải thích"], ["assign", "/əˈsaɪn/", "gán"]],
      meo: "Đáp án trên slide đúng với SGK."
    },

    /* ---- Thêm: thử ngay 4 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: Nhap_xau() và Inday(n)", en: "Try it: Nhap_xau() and Inday(n)" },
      khoi: [
        { py: "def Nhap_xau():\n    msg = input(\"Nhập một xâu: \")\n    return msg\n\ndef Inday(n):\n    for k in range(n):\n        print(k, end = \" \")\n\ns = Nhap_xau()\nprint(\"Em vừa nhập:\", s)\nInday(5)", vao: "Xin chào" },
        { hoi: {
          cau: { vi: "Hàm nào trả lại giá trị?", en: "Which function returns a value?" },
          chon: [{ vi: "Nhap_xau()", en: "Nhap_xau()" }, { vi: "Inday(n)", en: "Inday(n)" }, { vi: "Cả hai", en: "Both" }, { vi: "Không hàm nào", en: "Neither" }],
          dung: 0,
          giai: { vi: "Nhap_xau() có return msg; Inday(n) chỉ in ra, không có return.", en: "Nhap_xau() has return msg; Inday(n) only prints and has no return." }
        } }
      ],
      giang: [["Run the cell. Then change Inday(5) to Inday(10).", "Chạy ô mã. Sau đó đổi Inday(5) thành Inday(10)."]],
      hoiGV: [["What does Inday(0) print?", "Inday(0) in ra gì?", "Nothing – range(0) is empty (không in gì, vùng rỗng)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 20. Thực hành ===== */
    {
      ppt: 20, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [
        ["Now it's time for hands-on practice. Turn on your computers and open Python IDLE.", "Bây giờ là phần thực hành. Các em bật máy và mở Python IDLE."],
        ["We have two tasks: a greeting function and a prime number function.", "Có hai nhiệm vụ: hàm chào hỏi và hàm kiểm tra số nguyên tố."]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Open a new file: File, New File.", "Mở tệp mới: File, New File."]],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 21. Nhiệm vụ 1 ===== */
    {
      ppt: 21, tieu: { vi: "Nhiệm vụ 1: hàm chào hỏi (làm mẫu)", en: "Task 1: a greeting function (demo)" },
      giang: [
        ["Task 1: write a function that asks the user for a full name and then prints a greeting.", "Nhiệm vụ 1: viết hàm yêu cầu nhập họ tên rồi in lời chào."],
        ["The function meeting has no parameters. Inside it we use input and print. Then we call meeting().", "Hàm meeting không có tham số; bên trong dùng input và print. Sau đó gọi meeting()."],
        ["Watch me on the computer and do the same.", "Xem thầy/cô làm mẫu trên máy rồi làm theo."]
      ],
      hoiGV: [
        ["Does meeting() have a parameter?", "meeting() có tham số không?", "No (không)."],
        ["Where do we write the call meeting()?", "Lệnh gọi meeting() viết ở đâu?", "Outside the function, with no indentation (ngoài hàm, không thụt lề)."]
      ],
      lenh: [["Type the program and save it as Bai26_1.py.", "Gõ chương trình và lưu với tên Bai26_1.py."], ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      tu: [["greeting", "/ˈɡriːtɪŋ/", "lời chào"], ["user", "/ˈjuːzə(r)/", "người dùng"]],
      meo: "Mã SGK print(\"Xin chào \",ten) in ra HAI dấu cách giữa “chào” và tên (một trong xâu, một do print chèn). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 22. Nhiệm vụ 2 ===== */
    {
      ppt: 22, tieu: { vi: "Nhiệm vụ 2: hàm prime(n)", en: "Task 2: the function prime(n)" },
      giang: [
        ["Task 2: write prime(n). It returns True if n is a prime number and False if not.", "Nhiệm vụ 2: viết hàm prime(n), trả lại True nếu n là số nguyên tố, False nếu không."],
        ["A prime number is greater than 1 and has no divisors except 1 and itself. So we count the divisors of n from 1 to n − 1 in C.", "Số nguyên tố lớn hơn 1, chỉ có ước 1 và chính nó. Ta đếm các ước của n từ 1 đến n − 1 vào C."],
        ["If C equals 1, n is prime. With n = 7, C = 1: True. With n = 6, C = 3: False.", "Nếu C = 1 thì n là số nguyên tố. n = 7: C = 1, True. n = 6: C = 3, False."]
      ],
      hoiGV: [
        ["What is a prime number?", "Số nguyên tố là gì?", "A natural number greater than 1 whose only divisors are 1 and itself (số tự nhiên lớn hơn 1, chỉ có hai ước 1 và chính nó)."],
        ["What does prime(9) return? Why?", "prime(9) trả lại gì? Vì sao?", "False – the divisors 1 and 3 make C = 2."],
        ["What does prime(1) return?", "prime(1) trả lại gì?", "False – C = 0 (không có k nào)."]
      ],
      lenh: [["Save it as Bai26_2.py.", "Lưu thành Bai26_2.py."]],
      tu: [["prime number", "/praɪm ˈnʌmbə(r)/", "số nguyên tố"], ["divisor", "/dɪˈvaɪzə(r)/", "ước số"], ["greater than", "/ˈɡreɪtə(r) ðæn/", "lớn hơn"]],
      meo: "Lần theo trên slide đúng (n = 7: chỉ k = 1 là ước → C = 1 → True; n = 6: k = 1, 2, 3 là ước → C = 3 → False). Lưu ý: hàm prime(n) trong SGK chỉ định nghĩa hàm, chưa có lệnh gọi – khi chạy phải thêm ví dụ print(prime(7))."
    },

    /* ===== 23. Video Nhiệm vụ 2 ===== */
    {
      ppt: 23, tieu: { vi: "Nhiệm vụ 2 (làm mẫu)", en: "Task 2 (demo)" },
      giang: [["Watch me on the computer. The function prime is tested with several numbers.", "Các em xem thầy/cô làm mẫu trên máy: hàm prime được thử với nhiều số."]],
      hoiGV: [["Which numbers from 1 to 10 are prime?", "Từ 1 đến 10 có những số nguyên tố nào?", "2, 3, 5, 7"]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thực hành chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thực hành chạy ngay trên web", en: "Practice: run it on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy tại đây. Sửa “Dữ liệu vào” rồi bấm ▶ Chạy lại.", en: "No Python on the computer? Run it here. Change the input and click ▶ Chạy (Run) again." } },
        { cot: [
          [{ de: { vi: "Nhiệm vụ 1", en: "Task 1" }, py: "def meeting():\n    ten = input(\"Nhập họ tên của em: \")\n    print(\"Xin chào \",ten)\n\nmeeting()", vao: "Nguyễn Văn Nam" }],
          [{ de: { vi: "Nhiệm vụ 2", en: "Task 2" }, py: "def prime(n):\n    C = 0\n    k = 1\n    while k < n:\n        if n%k == 0:\n            C = C + 1\n        k = k + 1\n    if C == 1:\n        return True\n    else:\n        return False\n\nn = int(input(\"Nhập số tự nhiên n: \"))\nprint(prime(n))\nfor k in range(1, 31):\n    if prime(k):\n        print(k, end = \" \")", vao: "7" }]
        ] }
      ],
      giang: [
        ["Run both programs. For n = 7, prime prints True. The last loop prints all the primes up to 30.", "Chạy hai chương trình. n = 7 thì in True. Vòng lặp cuối in các số nguyên tố đến 30."],
        ["We call prime many times in the loop. This is why functions are useful.", "Ta gọi prime nhiều lần trong vòng lặp. Đó là lí do hàm rất hữu ích."]
      ],
      hoiGV: [
        ["How many primes are there up to 30?", "Đến 30 có bao nhiêu số nguyên tố?", "10: 2 3 5 7 11 13 17 19 23 29"],
        ["Try n = 1. What do you get?", "Thử n = 1. Kết quả là gì?", "False"]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      meo: "Mã giống SGK tr. 129–130; đã thêm phần gọi hàm để thấy kết quả."
    },

    /* ===== 24. Luyện tập 1 ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập 1: ước nguyên tố của n", en: "Exercise 1: the prime divisors of n" },
      giang: [
        ["Exercise 1: write a function that prints the prime divisors of n. We use the function prime from the practice part.", "Bài 1: viết hàm in các ước nguyên tố của n, dùng hàm prime ở phần thực hành."],
        ["For each i from 1 to n: if i divides n and prime(i) is True, we print i.", "Với mỗi i từ 1 đến n: nếu i là ước của n và prime(i) là True thì in i."],
        ["For n = 60, it prints 2, 3 and 5.", "Với n = 60, in ra 2, 3 và 5."]
      ],
      hoiGV: [
        ["What are the prime divisors of 12?", "Các ước nguyên tố của 12 là gì?", "2 and 3"],
        ["Is 1 printed? Why?", "Số 1 có được in không? Vì sao?", "No – prime(1) is False (không, vì 1 không là số nguyên tố)."]
      ],
      tu: [["prime divisor", "/praɪm dɪˈvaɪzə(r)/", "ước nguyên tố"], ["and", "/ænd/", "và (phép toán lôgic)"]],
      meo: "Đã sửa trên trang web: def Uoc_nguyen_to(n) → def Uoc_nguyen_to(n): (thiếu dấu hai chấm → SyntaxError). Slide chưa có lệnh gọi hàm (ví dụ Uoc_nguyen_to(60)). Có thể viết gọn “and prime(i)” thay cho “and prime(i)==True”."
    },

    /* ===== 25. Video Luyện tập 1 ===== */
    {
      ppt: 25, tieu: { vi: "Luyện tập 1 (làm mẫu)", en: "Exercise 1 (demo)" },
      giang: [["Watch me on the computer and check the prime divisors.", "Các em xem thầy/cô làm mẫu trên máy và kiểm tra các ước nguyên tố."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 26. Luyện tập 2 ===== */
    {
      ppt: 26, tieu: { vi: "Luyện tập 2: hàm numbers(s)", en: "Exercise 2: the function numbers(s)" },
      giang: [
        ["Exercise 2: write numbers(s), which counts the digits in the string s.", "Bài 2: viết hàm numbers(s) đếm số chữ số trong xâu s."],
        ["We look at each character ch. If ch is between '0' and '9', it is a digit, so c = c + 1.", "Xét từng kí tự ch. Nếu ch nằm trong khoảng '0' đến '9' thì là chữ số, c = c + 1."],
        ["For \"a1b2c3\", the result is 3.", "Với \"a1b2c3\", kết quả là 3."]
      ],
      hoiGV: [
        ["What is numbers(\"0101abc\")?", "numbers(\"0101abc\") bằng bao nhiêu?", "4"],
        ["Why do we write '0' with quotes, not 0?", "Vì sao viết '0' có nháy mà không viết 0?", "ch is a character (a string), so we compare it with the character '0' (ch là kí tự nên so với kí tự '0')."]
      ],
      tu: [["digit", "/ˈdɪdʒɪt/", "chữ số"], ["count", "/kaʊnt/", "đếm"], ["between", "/bɪˈtwiːn/", "nằm giữa"]],
      meo: "Đã sửa trên trang web: (1) if '0'<=ch<='9’: → '9' (nháy cong ’ gây SyntaxError); (2) dòng c=c+1 thụt vào trong if (trước đó không sâu hơn if → IndentationError); (3) numbers(“a1b2c3”) → nháy thẳng. Lần theo với \"a1b2c3\" → 3 là đúng; SGK dùng ví dụ numbers(\"0101abc\") = 4."
    },

    /* ===== 27. Video Luyện tập 2 ===== */
    {
      ppt: 27, tieu: { vi: "Luyện tập 2 (làm mẫu)", en: "Exercise 2 (demo)" },
      giang: [["Watch me on the computer. Check the result of numbers(\"a1b2c3\").", "Các em xem thầy/cô làm mẫu trên máy. Kiểm tra kết quả numbers(\"a1b2c3\")."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ de: { vi: "Luyện tập 1 (đã thêm dấu “:”)", en: "Exercise 1 (colon added)" }, py: "def prime(m):\n    c = 0\n    k = 1\n    while k < m:\n        if m%k == 0:\n            c = c + 1\n        k = k + 1\n    if c == 1:\n        return True\n    else:\n        return False\n\ndef Uoc_nguyen_to(n):\n    for i in range(1, n+1):\n        if n%i == 0 and prime(i) == True:\n            print(i, end=\" \")\n\nn = int(input(\"Nhập số tự nhiên n: \"))\nUoc_nguyen_to(n)", vao: "60" }],
          [{ de: { vi: "Luyện tập 2 (đã sửa nháy và thụt lề)", en: "Exercise 2 (quotes and indentation fixed)" }, py: "def numbers(s):\n    c = 0\n    for ch in s:\n        if '0' <= ch <= '9':\n            c = c + 1\n    return c\n\nprint(numbers(\"a1b2c3\"))\nprint(numbers(\"0101abc\"))\nprint(numbers(\"Lớp 10A3\"))" }]
        ] }
      ],
      giang: [
        ["Run the two answers. 60 gives 2 3 5. numbers gives 3, 4 and 3.", "Chạy hai đáp án. 60 cho 2 3 5. numbers cho 3, 4 và 3."],
        ["Try n = 97 in the left cell. What do you see?", "Thử n = 97 ở ô bên trái. Em thấy gì?"]
      ],
      hoiGV: [["For n = 97, what is printed? Why?", "Với n = 97, in ra gì? Vì sao?", "97 – it is a prime number, so its only prime divisor is itself (97 là số nguyên tố)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 28. Vận dụng 1 ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng 1: nhiều lệnh return", en: "Application 1: several return statements" },
      giang: [
        ["Application 1: a function can have several return statements. Look at this new prime function.", "Vận dụng 1: một hàm có thể có nhiều lệnh return. Quan sát hàm prime mới."],
        ["If n is less than 2, return False ends the function at once. In the loop, as soon as we find a divisor, return False ends it too.", "Nếu n < 2, return False kết thúc hàm ngay. Trong vòng lặp, vừa gặp một ước là return False kết thúc luôn."],
        ["Only when there is no divisor do we reach return True. So this function is faster: it does not need to count all the divisors.", "Chỉ khi không có ước nào mới đến return True. Vì vậy hàm này nhanh hơn: không cần đếm hết các ước."]
      ],
      hoiGV: [
        ["For n = 100, how many times does the loop run in the new function?", "Với n = 100, vòng lặp của hàm mới chạy mấy lần?", "Once – k = 2 is a divisor, so it returns False (một lần, k = 2 là ước)."],
        ["Why does k start at 2, not 1?", "Vì sao k bắt đầu từ 2 mà không phải 1?", "Every number is divisible by 1 (mọi số đều chia hết cho 1)."]
      ],
      tu: [["efficient", "/ɪˈfɪʃnt/", "hiệu quả, tối ưu"], ["immediately", "/ɪˈmiːdiətli/", "ngay lập tức"], ["as soon as", "/əz suːn əz/", "ngay khi"]],
      meo: "Đáp án trên slide đúng. Có thể thêm: dòng C = 0 trong hàm (SGK in như vậy) là thừa vì biến C không được dùng; hai hàm cho kết quả giống nhau với mọi số tự nhiên n."
    },

    /* ===== 29. Vận dụng 2 ===== */
    {
      ppt: 29, tieu: { vi: "Vận dụng 2: đếm chữ số và chữ cái", en: "Application 2: count digits and letters" },
      giang: [
        ["Application 2: enter a string, then show the number of digits and the number of English letters in it. Write a function for each job.", "Vận dụng 2: nhập một xâu, cho biết số chữ số và số chữ cái tiếng Anh. Viết một hàm cho mỗi việc."],
        ["numbers(s) counts the characters from '0' to '9'. characters(s) counts the characters from 'a' to 'z' or from 'A' to 'Z'.", "numbers(s) đếm các kí tự từ '0' đến '9'. characters(s) đếm các kí tự từ 'a' đến 'z' hoặc 'A' đến 'Z'."],
        ["The main program reads s and calls both functions inside print.", "Chương trình chính nhập s và gọi hai hàm trong lệnh print."]
      ],
      hoiGV: [
        ["Is the Vietnamese letter “ơ” counted by characters()?", "Chữ “ơ” có được characters() đếm không?", "No – only English letters a–z, A–Z (không, chỉ chữ cái tiếng Anh)."],
        ["What does or mean in the condition?", "or trong điều kiện nghĩa là gì?", "At least one part is true (ít nhất một vế đúng – “hoặc”)."]
      ],
      tu: [["letter", "/ˈletə(r)/", "chữ cái"], ["or", "/ɔː(r)/", "hoặc"], ["lowercase", "/ˈləʊəkeɪs/", "chữ thường"], ["uppercase", "/ˈʌpəkeɪs/", "chữ hoa"]],
      meo: "Mã đúng. Lời nhắc input(\"Nhập xâu kí tự\") thiếu dấu “: ” nên chữ gõ vào dính sát lời nhắc – không phải lỗi."
    },

    /* ===== 30. Video Vận dụng 2 ===== */
    {
      ppt: 30, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [["Watch me on the computer. A string is entered, and the program counts the digits and the letters.", "Các em xem thầy/cô làm mẫu trên máy: nhập một xâu, chương trình đếm chữ số và chữ cái."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ de: { vi: "Vận dụng 1: hàm prime nhiều return", en: "Application 1: prime with several returns" }, py: "def prime(n):\n    if n < 2:\n        return False\n    C = 0\n    k = 2\n    while k < n:\n        if n%k == 0:\n            return False\n        k = k + 1\n    return True\n\nfor n in range(1, 31):\n    if prime(n):\n        print(n, end=\" \")" }],
          [{ de: { vi: "Vận dụng 2", en: "Application 2" }, py: "def numbers(s):\n    C = 0\n    for ch in s:\n        if '0' <= ch <= '9':\n            C = C + 1\n    return C\n\ndef characters(s):\n    C = 0\n    for ch in s:\n        if 'a' <= ch <= 'z' or 'A' <= ch <= 'Z':\n            C = C + 1\n    return C\n\ns = input(\"Nhập xâu kí tự: \")\nprint(\"Số kí tự chữ số trong xâu s là: \", numbers(s))\nprint(\"Số kí tự chữ cái trong xâu s là: \", characters(s))", vao: "Lop 10A3, nam 2024" }]
        ] }
      ],
      giang: [
        ["Run both programs. The left cell prints the same primes as before: 2 3 5 7 … 29.", "Chạy hai chương trình. Ô trái in các số nguyên tố giống trước: 2 3 5 7 … 29."],
        ["In the right cell, \"Lop 10A3, nam 2024\" has 7 digits and 7 letters.", "Ở ô phải, \"Lop 10A3, nam 2024\" có 7 chữ số và 7 chữ cái."]
      ],
      hoiGV: [["Enter \"Lớp 10A3\". How many English letters are counted? Why?", "Nhập \"Lớp 10A3\". Đếm được mấy chữ cái tiếng Anh? Vì sao?", "3 (L, p, A) – “ớ” is not an English letter (“ớ” không phải chữ cái tiếng Anh)."]],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]]
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python functions.\nHere is my function:\ndef numbers(s)\n    c = 0\n    for ch in s:\n        if '0' <= ch <= '9':\n        c = c + 1\n    return c\nPython shows an error. Tell me which lines are wrong and why,\nbut do not rewrite the whole function for me." },
        { ds: [
          { vi: "Nhờ AI chỉ ra dòng sai và giải thích, rồi tự sửa (ở đây: thiếu “:” sau def numbers(s), và c = c + 1 phải thụt vào trong if).", en: "Ask AI to point out the wrong lines and explain, then fix them yourself (here: “:” is missing after def numbers(s), and c = c + 1 must be indented inside the if)." },
          { vi: "Có thể nhờ AI gợi ý thêm các bộ dữ liệu thử (ví dụ xâu rỗng, xâu toàn chữ số) để kiểm tra hàm.", en: "You can ask AI for more test data (for example an empty string, or a string of only digits) to test your function." },
          { vi: "Luôn tự chạy lại để kiểm tra: AI có thể sai.", en: "Always run the code yourself to check: AI can be wrong." }
        ] }
      ],
      giang: [
        ["AI can help us find syntax errors and suggest test data for our functions.", "AI giúp ta tìm lỗi cú pháp và gợi ý dữ liệu thử cho hàm."],
        ["But you must understand the fix and run the code yourself.", "Nhưng em phải hiểu cách sửa và tự chạy lại mã."]
      ],
      hoiGV: [
        ["Can you find the two mistakes before asking AI?", "Em tìm được hai lỗi trước khi hỏi AI không?", "No colon after def numbers(s); c = c + 1 is not indented inside if (thiếu dấu hai chấm; c = c + 1 chưa thụt vào trong if)."],
        ["What should numbers(\"\") return?", "numbers(\"\") nên trả lại gì?", "0 – an empty string has no digits (xâu rỗng không có chữ số)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["syntax error", "/ˈsɪntæks ˈerə(r)/", "lỗi cú pháp"], ["test data", "/test ˈdeɪtə/", "dữ liệu thử"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Ví dụ dùng hai lỗi hay gặp (thiếu “:”, thụt lề sai – bản PowerPoint gốc của thầy từng có ở slide Luyện tập, trang web đã sửa) để học sinh tự phát hiện trước. Nếu phòng máy không có Internet, chỉ cần trình chiếu ví dụ."
    },

    /* ---- Thêm: ôn tập 1 – ghép thẻ ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Ôn tập: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["function", "hàm"],
            ["subprogram", "chương trình con"],
            ["parameter", "tham số"],
            ["return value", "giá trị trả lại"],
            ["define", "định nghĩa, tạo"],
            ["call", "gọi"],
            ["built-in function", "hàm thiết kế sẵn"],
            ["prime number", "số nguyên tố"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “return value” mean?", "“Return value” nghĩa là gì?", "The value a function gives back after return (giá trị trả lại)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Có thể gọi mỗi đội cử 1 bạn lên ghép lần lượt, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: ôn tập 2 – hộp quà bí mật ---- */
    {
      them: true, phut: 7,
      tieu: { vi: "Ôn tập: Hộp quà bí mật", en: "Review: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Từ khóa nào dùng để định nghĩa hàm?", en: "Which keyword do we use to define a function?" },
              chon: ["def", "func", "return", "for"], dung: 0,
              dap: { vi: "def", en: "def" } },
            { cau: { vi: "def f(x): return x*2. f(5) bằng bao nhiêu?", en: "def f(x): return x*2. What is f(5)?" },
              chon: ["7", "10", "25", "52"], dung: 1,
              dap: { vi: "5 × 2 = 10.", en: "5 × 2 = 10." } },
            { cau: { vi: "Kể tên ba hàm thiết kế sẵn của Python.", en: "Name three built-in functions of Python." },
              dap: { vi: "Ví dụ: print(), input(), len(), int(), float(), str(), abs()…", en: "For example: print(), input(), len(), int(), float(), str(), abs()…" } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Hàm không có lệnh return trả lại giá trị gì?", en: "What does a function without return give back?" },
              chon: ["0", "None", "False", "\"\""], dung: 1,
              dap: { vi: "None – giá trị “không có gì”.", en: "None – the value “nothing”." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: def inc(n):", en: "Read this aloud in English: def inc(n):" },
              dap: { vi: "“Def inc, n in brackets, colon.” Định nghĩa hàm inc có tham số n.", en: "“Def inc, n in brackets, colon.” It defines the function inc with the parameter n." } },
            { cau: { vi: "Trong int(\"52\"), đâu là tham số?", en: "In int(\"52\"), what is the parameter?" },
              dap: { vi: "Xâu \"52\".", en: "The string \"52\"." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "prime(9) trả lại gì?", en: "What does prime(9) return?" },
              chon: ["True", "False", "3", "9"], dung: 1,
              dap: { vi: "False – 9 có ước 3.", en: "False – 9 has the divisor 3." } },
            { cau: { vi: "Số nguyên tố là gì? Trả lời bằng tiếng Anh.", en: "What is a prime number? Answer in English." },
              dap: { vi: "A natural number greater than 1 whose only divisors are 1 and itself.", en: "A natural number greater than 1 whose only divisors are 1 and itself." } },
            { cau: { vi: "numbers(\"2024abc\") bằng bao nhiêu?", en: "What is numbers(\"2024abc\")?" },
              chon: ["3", "4", "7", "2024"], dung: 1,
              dap: { vi: "4 chữ số: 2, 0, 2, 4.", en: "4 digits: 2, 0, 2, 4." } },
            { cau: { vi: "Vì sao nên dùng hàm?", en: "Why should we use functions?" },
              dap: { vi: "Viết một lần, dùng nhiều lần; chương trình ngắn gọn, dễ đọc, dễ sửa.", en: "Write once, use many times; the program is shorter and easier to read and fix." } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Bây giờ là trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points. Answer in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."],
        ["Some boxes are lucky boxes. Good luck!", "Có vài hộp may mắn. Chúc các em may mắn!"]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [
        ["You have ten seconds to discuss with your team.", "Các em có mười giây để bàn với đội."],
        ["Who will answer for your team?", "Ai trả lời thay cho đội?"],
        ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]
      ],
      tu: [["box", "/bɒks/", "hộp"], ["lucky", "/ˈlʌki/", "may mắn"], ["point", "/pɔɪnt/", "điểm"]],
      meo: "Các đội lần lượt chọn hộp. Câu trắc nghiệm: bấm phương án học sinh chọn, máy báo đúng/sai. Câu tự luận: nghe học sinh trả lời rồi bấm “💡 Đáp án”. Cộng điểm ở bảng điểm phía trên. Hết giờ thì dừng, không cần mở hết 12 hộp."
    },

    /* ---- Thêm: ôn tập 3 – đúng hay sai ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ tay: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Everyone shows your answer: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Trong Python, hàm là chương trình con.", en: "In Python, a function is a subprogram.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Dòng `def chao()` không cần dấu hai chấm ở cuối.", en: "The line `def chao()` does not need a colon at the end.", dung: false,
              giai: { vi: "Sai. Thiếu dấu “:” thì Python báo lỗi SyntaxError.", en: "False. Without “:”, Python gives a SyntaxError." } },
            { vi: "Hàm nào cũng phải có tham số.", en: "Every function must have a parameter.", dung: false,
              giai: { vi: "Sai. Hàm có thể không có tham số, ví dụ meeting().", en: "False. A function can have no parameters, for example meeting()." } },
            { vi: "Hàm kết thúc ngay khi gặp lệnh return.", en: "A function ends as soon as it reaches return.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Khối lệnh của hàm chạy ngay khi ta định nghĩa hàm.", en: "The block of a function runs as soon as we define it.", dung: false,
              giai: { vi: "Sai. Khối lệnh chỉ chạy khi ta gọi hàm.", en: "False. The block runs only when we call the function." } },
            { vi: "`len()`, `int()`, `print()` là các hàm thiết kế sẵn của Python.", en: "`len()`, `int()` and `print()` are built-in functions of Python.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Số 1 là số nguyên tố.", en: "1 is a prime number.", dung: false,
              giai: { vi: "Sai. Số nguyên tố phải lớn hơn 1.", en: "False. A prime number must be greater than 1." } },
            { vi: "Một hàm có thể có nhiều lệnh return.", en: "A function can have several return statements.", dung: true,
              giai: { vi: "Đúng, như hàm prime ở Vận dụng 1.", en: "True, like the prime function in Application 1." } }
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
      meo: "Cả lớp cùng chơi: đếm số bạn chọn đúng/sai, bấm theo ý kiến số đông. Với câu sai, hỏi học sinh sửa lại cho đúng. Tùy thời gian, thầy/cô chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Hàm là chương trình con. Python có nhiều hàm thiết kế sẵn: print(), input(), len(), int()…", en: "A function is a subprogram. Python has many built-in functions: print(), input(), len(), int()…" },
          { vi: "Tạo hàm: def <tên hàm>(<tham số>): rồi khối lệnh thụt lề. Gọi hàm: <tên hàm>(<tham số>).", en: "Define: def <name>(<parameters>): followed by the indented block. Call: <name>(<parameters>)." },
          { vi: "Hàm trả lại giá trị: return <giá trị>. Hàm không trả lại giá trị: return không có giá trị hoặc không có return.", en: "A function that returns a value: return <value>. A function with no return value: return alone, or no return." },
          { vi: "Hàm kết thúc ngay khi gặp return; một hàm có thể có nhiều lệnh return.", en: "A function ends as soon as it reaches return; a function can have several returns." }
        ] },
        { ma: "def tong(a, b):\n    return a + b\n\nprint(tong(3, 4) * 2)" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "7", en: "7" }, { vi: "14", en: "14" }, { vi: "11", en: "11" }, { vi: "None", en: "None" }],
          dung: 1,
          giai: { vi: "tong(3, 4) trả lại 7, nhân 2 được 14.", en: "tong(3, 4) returns 7; times 2 is 14." }
        } },
        { p: { vi: "Về nhà: hoàn thành Vận dụng 2 trên máy và đọc trước Bài 27: Tham số của hàm.", en: "Homework: finish Application 2 on the computer and read Lesson 27: Function parameters." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between printing a value and returning a value?", "In ra một giá trị và trả lại một giá trị khác nhau thế nào?", "print shows it on the screen; return gives it back to the program to use (print hiện lên màn hình; return đưa giá trị về để dùng tiếp)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]],
      meo: "Hàm tong(a, b) có hai tham số – dẫn sang Bài 27 (tham số của hàm)."
    },

    /* ===== 31. Cảm ơn ===== */
    {
      ppt: 31, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please turn off your computers and tidy up your desks.", "Các em tắt máy và sắp xếp bàn ghế gọn gàng."]]
    }
  ]
};
/* Trên slide, mũi tên (phông Symbol) là kí tự U+F0E0 nằm giữa hai dấu cách: khóa viết "  " được đổi thành " \uF0E0 ". */
(function (d) {
  Object.keys(d).forEach(function (k) { if (k.indexOf("  ") >= 0) d[k.replace(/  /g, " \uF0E0 ")] = d[k]; });
})(window.BAI_GIANG.dich);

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
              "function",
              "/ˈfʌŋkʃn/",
              "hàm"
            ],
            [
              "subprogram",
              "/ˈsʌbprəʊɡræm/",
              "chương trình con"
            ],
            [
              "define",
              "/dɪˈfaɪn/",
              "định nghĩa"
            ],
            [
              "call",
              "/kɔːl/",
              "gọi (hàm)"
            ],
            [
              "parameter",
              "/pəˈræmɪtə(r)/",
              "tham số"
            ],
            [
              "return value",
              "/rɪˈtɜːn ˈvæljuː/",
              "giá trị trả về"
            ],
            [
              "built-in function",
              "/ˌbɪlt ˈɪn ˈfʌŋkʃn/",
              "hàm có sẵn"
            ],
            [
              "user-defined function",
              "/ˈjuːzə dɪˈfaɪnd ˈfʌŋkʃn/",
              "hàm tự định nghĩa"
            ],
            [
              "prime number",
              "/praɪm ˈnʌmbə(r)/",
              "số nguyên tố"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "function",
        "/ˈfʌŋkʃn/",
        "hàm"
      ],
      [
        "subprogram",
        "/ˈsʌbprəʊɡræm/",
        "chương trình con"
      ],
      [
        "define",
        "/dɪˈfaɪn/",
        "định nghĩa"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: function.",
        "Các em nghe và nhắc lại: function."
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
          "vi": "Phiếu từ vựng và Worksheet 26 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 26 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả hàm (tham số, giá trị trả về) bằng tiếng Anh, ô “Try it” và Worksheet 26. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The function … returns …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing functions (parameters, return values) in English, the “Try it” cells and Worksheet 26. Beginner classes: Level 1 – only the word list and the frame “The function … returns …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "function",
          "am": "/ˈfʌŋkʃn/",
          "nghia": "hàm",
          "cau": "A function is a named block of statements."
        },
        {
          "tu": "subprogram",
          "am": "/ˈsʌbprəʊɡræm/",
          "nghia": "chương trình con",
          "cau": "A function is a subprogram of the main program."
        },
        {
          "tu": "define",
          "am": "/dɪˈfaɪn/",
          "nghia": "định nghĩa",
          "cau": "We define a function with the keyword def."
        },
        {
          "tu": "call",
          "am": "/kɔːl/",
          "nghia": "gọi (hàm)",
          "cau": "Call the function by writing its name and brackets."
        },
        {
          "tu": "parameter",
          "am": "/pəˈræmɪtə(r)/",
          "nghia": "tham số",
          "cau": "n is the parameter of the function prime(n)."
        },
        {
          "tu": "return value",
          "am": "/rɪˈtɜːn ˈvæljuː/",
          "nghia": "giá trị trả về",
          "cau": "len(s) has a return value: the length of s."
        },
        {
          "tu": "built-in function",
          "am": "/ˌbɪlt ˈɪn ˈfʌŋkʃn/",
          "nghia": "hàm có sẵn",
          "cau": "print() and len() are built-in functions."
        },
        {
          "tu": "user-defined function",
          "am": "/ˈjuːzə dɪˈfaɪnd ˈfʌŋkʃn/",
          "nghia": "hàm tự định nghĩa",
          "cau": "prime(n) is a user-defined function."
        },
        {
          "tu": "prime number",
          "am": "/praɪm ˈnʌmbə(r)/",
          "nghia": "số nguyên tố",
          "cau": "7 is a prime number because it has two divisors."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả hàm",
              "en": "Describing a function"
            },
            "mau": [
              "The function prime(n) has one parameter, n.",
              "It returns True if n is a prime number."
            ]
          },
          {
            "chucNang": {
              "vi": "Hướng dẫn định nghĩa",
              "en": "Giving instructions"
            },
            "mau": [
              "Start with def, write the name, the parameters and a colon.",
              "Indent the body and use return to send back a value."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh",
              "en": "Comparing"
            },
            "mau": [
              "print() shows a value, but return sends it back to the caller.",
              "A built-in function is ready to use; a user-defined function is written by us."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "The function returns None because there is no return statement.",
              "Python shows a NameError because the function is called before it is defined."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi mô tả hàm (tên, tham số, giá trị trả về), khi phân biệt print và return và khi đọc lệnh def thành câu.",
          "en": "Students use English when they describe functions (name, parameters, return value), tell print and return apart and read def statements as sentences."
        }
      },
      "c4": {
        "content": {
          "vi": "Hàm là chương trình con; định nghĩa và gọi hàm; tham số; hàm có và không có giá trị trả về; hàm có sẵn và hàm tự định nghĩa; hàm chào, kiểm tra số nguyên tố, ước nguyên tố, đếm chữ số và chữ cái.",
          "en": "Functions as subprograms; defining and calling; parameters; functions with and without return values; built-in and user-defined functions; greeting, prime test, prime divisors, counting digits and letters."
        },
        "communication": {
          "vi": "Mô tả hàm, hướng dẫn định nghĩa, so sánh, giải thích lỗi.",
          "en": "Describe functions, give instructions, compare, explain errors."
        },
        "cognition": {
          "vi": "Chia bài toán thành hàm; thiết kế hàm có tham số, giá trị trả về.",
          "en": "Break problems into functions; design functions with parameters and return values."
        },
        "culture": {
          "vi": "Viết mã gọn, dùng lại được; dùng AI để kiểm tra lỗi cú pháp, tự thử với dữ liệu.",
          "en": "Write short, reusable code; use AI to check syntax and test with your own data."
        }
      },
      "phieu": {
        "tomTat": [
          "A function is a named block of statements (a subprogram) that can be called many times.",
          "Define: def name(parameters): then the indented body. Call: name(arguments).",
          "Parameters make a function flexible. return sends a value back; without return, the function returns None.",
          "Built-in functions (print, len, int, abs, round…) are ready to use; user-defined functions are written with def.",
          "Define a function before you call it."
        ],
        "viDu": {
          "de": "Write a function prime(n) that returns True if n is a prime number.",
          "buoc": [
            "Step 1 – def prime(n): if n < 2: return False",
            "Step 2 – for i in range(2, n): if n % i == 0: return False",
            "Step 3 – return True. Test: prime(7) → True; prime(9) → False."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which keyword starts a function definition in Python?",
            "chon": [
              "function",
              "def",
              "return",
              "call"
            ],
            "dung": 1,
            "dap": "B. def."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "parameter",
                "tham số"
              ],
              [
                "return value",
                "giá trị trả về"
              ],
              [
                "built-in function",
                "hàm có sẵn"
              ],
              [
                "call",
                "gọi hàm"
              ]
            ],
            "dap": "1 – tham số; 2 – giá trị trả về; 3 – hàm có sẵn; 4 – gọi hàm."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "A function without return gives None.",
                "dung": true
              },
              {
                "en": "print() and return do the same thing.",
                "dung": false
              },
              {
                "en": "len() is a built-in function.",
                "dung": true
              },
              {
                "en": "You can call a function before defining it.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: ______ inc(n): ______ n + 1",
            "dap": "def; return."
          },
          {
            "loai": "giaiThich",
            "de": "Why do programmers use functions? Write two English sentences.",
            "dap": "Example: Functions let us reuse a block of code many times. They also make programs shorter and easier to read and fix."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 26 (Hàm trong Python)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Định nghĩa và gọi được hàm có tham số.",
            "en": "Defines and calls functions with parameters."
          },
          {
            "vi": "Phân biệt hàm có và không có giá trị trả về; hàm có sẵn và hàm tự định nghĩa.",
            "en": "Tells functions with and without return values, and built-in and user-defined functions, apart."
          },
          {
            "vi": "Viết được hàm kiểm tra số nguyên tố, đếm chữ số.",
            "en": "Writes functions to test primes and count digits."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: function, define, call, parameter, return value, built-in.",
            "en": "Uses the key words correctly: function, define, call, parameter, return value, built-in."
          },
          {
            "vi": "Mô tả hàm bằng câu “The function … takes … and returns …”.",
            "en": "Describes a function with “The function … takes … and returns …”."
          }
        ],
        "exit": [
          {
            "vi": "Viết hàm square(x) trả về x bình phương.",
            "en": "Write a function square(x) that returns x squared."
          },
          {
            "vi": "Nêu một điểm khác nhau giữa print và return.",
            "en": "Give one difference between print and return."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, lệnh nào là hàm?",
          "en": "Warm-up: objectives, key words, crossword, which commands are functions?"
        },
        "slide": [
          1,
          5
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; nhận ra hàm đã dùng.",
          "en": "Know the objectives; meet the key words; spot functions already used."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động.",
          "en": "Objectives; the 9-word list; the crossword; warm-up."
        },
        "sanPham": {
          "vi": "HS kể các hàm đã dùng.",
          "en": "Ss list functions they have used."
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
            "vi": "HS giải ô chữ; trả lời khởi động.",
            "en": "Ss solve the crossword and answer the warm-up.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời: “They all have brackets.”",
            "en": "Ss answer: “They all have brackets.”",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV dẫn vào khái niệm hàm.",
            "en": "T leads in to functions.",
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
          "vi": "Hình thành kiến thức 1: định nghĩa, gọi hàm, tham số, giá trị trả về",
          "en": "New knowledge 1: defining, calling, parameters, return values"
        },
        "slide": [
          6,
          17
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Hiểu hàm là chương trình con; định nghĩa, gọi hàm; dùng tham số và return.",
          "en": "Understand functions as subprograms; define and call them; use parameters and return."
        },
        "noiDung": {
          "vi": "Hàm là khối lệnh dùng nhiều lần; chương trình con; cú pháp; làm mẫu; thử trên web; tham số; câu hỏi nhanh 1; có và không có return.",
          "en": "A block used many times; subprograms; syntax; demos; try it; parameters; Quick check 1; with and without return."
        },
        "sanPham": {
          "vi": "Hàm tự viết chạy đúng.",
          "en": "Ss' own functions running correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 6–10, 12–13, 15–16).",
            "en": "T presents and demonstrates (slides 6–10, 12–13, 15–16).",
            "noi": [
              [
                "Define it once, call it many times.",
                "Định nghĩa một lần, gọi nhiều lần."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 11, 17).",
            "en": "Ss run the cells (slides 11, 17).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 1 (slide 14).",
            "en": "Ss do Quick check 1 (slide 14).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: thiếu return thì hàm trả về None.",
            "en": "T concludes: without return, a function gives None.",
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
          "vi": "Hình thành kiến thức 2: hàm có sẵn",
          "en": "New knowledge 2: built-in functions"
        },
        "slide": [
          18,
          21
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nhận biết hàm có sẵn, tham số và giá trị trả về của chúng.",
          "en": "Recognise built-in functions with their parameters and return values."
        },
        "noiDung": {
          "vi": "Nội dung bài; Hoạt động 1; câu hỏi; thử hàm có sẵn.",
          "en": "Outline; Activity 1; question; trying built-in functions."
        },
        "sanPham": {
          "vi": "Bảng mô tả hàm có sẵn.",
          "en": "A table describing built-in functions."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu nội dung (slide 18), giao Hoạt động 1 (slide 19).",
            "en": "T shows the outline (slide 18) and sets Activity 1 (slide 19).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS trả lời câu hỏi (slide 20), thử trên web (slide 21).",
            "en": "Ss answer the question (slide 20) and try on the web (slide 21).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS mô tả: “abs() takes a number and returns its absolute value.”",
            "en": "Ss describe: “abs() takes a number and returns its absolute value.”",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt nhóm hàm có sẵn thường dùng.",
            "en": "T sums up common built-in functions.",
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
          "vi": "Hình thành kiến thức 3: hàm tự định nghĩa",
          "en": "New knowledge 3: user-defined functions"
        },
        "slide": [
          22,
          27
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết và giải thích hàm tự định nghĩa.",
          "en": "Write and explain user-defined functions."
        },
        "noiDung": {
          "vi": "Hoạt động 2: hàm inc(n), ví dụ; ghi nhớ; câu hỏi giải thích hai hàm; thử Nhap_xau(), Inday(n).",
          "en": "Activity 2: inc(n) and examples; remember; explaining two functions; trying Nhap_xau() and Inday(n)."
        },
        "sanPham": {
          "vi": "Giải thích hai hàm.",
          "en": "Explanations of two functions."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 23–24), chiếu ghi nhớ (slide 25).",
            "en": "T demonstrates (slides 23–24) and shows the summary (slide 25).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS giải thích hai hàm (slide 26), thử trên web (slide 27).",
            "en": "Ss explain two functions (slide 26) and try on the web (slide 27).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc lời giải thích.",
            "en": "Ss read their explanations.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt các bước tạo hàm.",
            "en": "T sums up the steps to create a function.",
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
          "vi": "Thực hành: hàm chào, hàm prime(n)",
          "en": "Hands-on practice: a greeting function, prime(n)"
        },
        "slide": [
          28,
          32
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết hàm chào người dùng, hàm kiểm tra số nguyên tố.",
          "en": "Write a greeting function and a prime-test function."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–2 và làm mẫu; chạy trên web.",
          "en": "Tasks 1–2 with demos; run on the web."
        },
        "sanPham": {
          "vi": "Hai hàm chạy đúng.",
          "en": "Two functions that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 29–30).",
            "en": "T sets the tasks (slides 29–30).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy (slide 32); xem làm mẫu (slide 31).",
            "en": "Ss write and run (slide 32) and watch the demo (slide 31).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS thử prime với 1, 2, 9, 13.",
            "en": "Ss test prime with 1, 2, 9 and 13.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: thử cả trường hợp đặc biệt (0, 1, 2).",
            "en": "T concludes: test special cases (0, 1, 2) too.",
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
          33,
          42
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết hàm tìm ước nguyên tố, đếm chữ số, chữ cái; dùng nhiều lệnh return; dùng AI có trách nhiệm.",
          "en": "Write functions for prime divisors and counting digits and letters; use several returns; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1–2 và làm mẫu; chạy đáp án; vận dụng 1–2 và làm mẫu; thử ngay; dùng AI khi học lập trình.",
          "en": "Exercises 1–2 with demos; running answers; Applications 1–2 with demo; try it now; using AI when learning to code."
        },
        "sanPham": {
          "vi": "Lời giải và chương trình vận dụng.",
          "en": "Solutions and application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 33, 35), vận dụng (slide 38–39).",
            "en": "T sets the exercises (slides 33, 35) and applications (slides 38–39).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 37, 41).",
            "en": "Ss solve and run checks (slides 37, 41).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày, so với làm mẫu (slide 34, 36, 40).",
            "en": "Ss present and compare with the demos (slides 34, 36, 40).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc dùng AI kiểm tra lỗi cú pháp rồi tự thử (slide 42).",
            "en": "T concludes; use AI to check syntax, then test yourself (slide 42).",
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
          43,
          47
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 26; chuẩn bị Bài 27.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 26; preparing Lesson 27."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 43–45), chiếu tổng kết (slide 46).",
            "en": "T runs the games (slides 43–45) and shows the summary (slide 46).",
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
            "vi": "GV nhận xét, giao Worksheet 26, dặn chuẩn bị Bài 27 (slide 47).",
            "en": "T comments, sets Worksheet 26 and asks Ss to prepare Lesson 27 (slide 47).",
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
