/* Bài giảng song ngữ – Tin học 10 – Bài 27. Tham số của hàm
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai27",
  pptx: "tin10-bai27/",
  tieuDe: { vi: "Bài 27. Tham số của hàm", en: "Lesson 27. Function parameters" },

  dich: {
    "BÀI 27:": "LESSON 27:",
    "THAM SỐ CỦA HÀM": "FUNCTION PARAMETERS",
    "MỤC TIÊU": "OBJECTIVES",
    "Phân biệt tham số và đối số của hàm. Cách sử dụng tham số và đối số trong hàm": "Tell the difference between the parameters and the arguments of a function. How to use parameters and arguments in a function",
    "Viết chương trình có sử dụng chương trình con": "Write programs that use subprograms",
    "THAM SỐ VÀ ĐỐI SỐ CỦA HÀM 1": "PARAMETERS AND ARGUMENTS OF A FUNCTION 1",
    "CÁCH SỬ DỤNG CHƯƠNG TRÌNH CON 2": "HOW TO USE SUBPROGRAMS 2",
    "Gọi hàm": "Calling the function",
    "Khai báo hàm": "Defining the function",
    "Tham số": "Parameters",
    "Đối số": "Arguments",
    "Được định nghĩa khi khai báo hàm và được dùng như biến": "Defined when the function is declared and used like variables",
    "Giá trị được truyền vào khi gọi hàm": "Values passed in when the function is called",
    "Đối số là giá trị cụ thể": "The arguments are specific values",
    "Đối số là biến đã có giá trị": "The arguments are variables that already have values",
    "Đối số vừa là giá trị cụ thể, vừa là biến có giá trị": "The arguments are both a specific value and variables with values",
    "báo lỗi": "error",
    "báo lỗi": "→ error",
    "Không truyền vào đối số là biến chưa có giá trị": "Do not pass a variable that has no value yet as an argument",
    "1. Một hàm khi khai báo có một tham số, nhưng khi gọi hàm thì không thể có hai đối số do số lượng đối số khi truyền vào phải bằng tham số khi khai báo.": "1. If a function is declared with one parameter, we cannot call it with two arguments, because the number of arguments passed in must equal the number of parameters in the declaration.",
    "2. Lời gọi hàm f(10,a) có lỗi khi biến a chưa có giá trị và không lỗi khi biến a đã có giá trị": "2. The call f(10,a) gives an error if the variable a has no value yet, and no error if a already has a value",
    "n=int(input(\"Nhập số học sinh trong lớp: \"))": "n=int(input(\"Enter the number of students in the class: \"))",
    "Nhập số tự nhiên n là số học sinh": "Enter a natural number n: the number of students",
    "hoten=input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")": "hoten=input(\"Enter the full name of student number \" + str(i+1) + \": \")",
    "Nhập họ và tên học sinh, lưu họ tên học sinh vào một danh sách": "Enter the students' full names and store them in a list",
    "In danh sách ra màn hình mỗi họ tên trên một dòng.": "Print the list on the screen, one name per line.",
    "Viết chương trình nhập số tự nhiên n là số học sinh, sau đó nhập họ và tên học sinh. Lưu họ tên học sinh vào một danh sách. In danh sách ra màn hình mỗi họ tên trên một dòng.": "Write a program that reads a natural number n (the number of students), then reads the students' full names. Store the names in a list. Print the list on the screen, one name per line.",
    "Chương trình con": "Subprogram",
    "Nhập_danh_sách_học_sinh(n)": "Enter_student_list(n)",
    "Viết chương trình nhập số học sinh và họ tên học sinh. Sau đó đếm xem trong danh sách có bao nhiêu bạn tên là Hương.": "Write a program that reads the number of students and their full names. Then count how many students in the list are named Hương.",
    "if \"Hương\" in dslop[i]:": "if \"Hương\" in dslop[i]:",
    "Đếm trong danh sách có bao nhiêu bạn tên Hương": "Count how many students in the list are named Hương",
    "Lợi ích của chương trình con": "Benefits of subprograms",
    "Giảm số câu lệnh của chương trình": "Fewer statements in the program",
    "Chương trình có cấu trúc rõ ràng, dễ hiểu": "The program has a clear structure and is easy to understand",
    "Dễ dàng nâng cấp, mở rộng, chỉnh sửa": "Easy to upgrade, extend and edit",
    "Ví dụ 1. Việc kiểm tra một số có là số nguyên tố được lặp đi lặp lại từ 1 đến n và do đó nên sử dụng hàm prime(n) để kiểm tra sẽ giúp chương trình cấu trúc rõ ràng và dễ hiểu hơn.": "Example 1. Checking whether a number is prime is repeated for every number from 1 to n, so using the function prime(n) for the check gives the program a clearer structure and makes it easier to understand.",
    "Kiểm tra một số có là số nguyên tố không": "Check whether a number is prime",
    "n=int(input(\"Nhập số tự nhiên n: \"))": "n=int(input(\"Enter a natural number n: \"))",
    "Chương trình chính": "Main program",
    "Ví dụ 2. Cho trước hai dãy số A, B, chương trình chính cần tính tổng các số hạng dương của mỗi dãy này. Chúng ta sẽ thiết lập hàm tongduong(A) để tính tổng các số hạng lớn hơn 0 của một dãy A. Chương trình chính sẽ gọi hàm tongduong(A)": "Example 2. Given two sequences A and B, the main program must find the sum of the positive terms of each sequence. We will create the function tongduong(A) to find the sum of the terms greater than 0 of a sequence A. The main program will call tongduong(A)",
    "Tính tổng các số hạng dương của dãy số": "Find the sum of the positive terms of a sequence",
    "1. Chương trình:": "1. Program:",
    "m=int(input(\"Nhập số tự nhiên m:\"))": "m=int(input(\"Enter a natural number m:\"))",
    "n=int(input(\"Nhập số tự nhiên n:\"))": "n=int(input(\"Enter a natural number n:\"))",
    "2. Bài toán: Đếm có bao nhiêu số nhỏ hơn n cho trước chia hết cho 5.": "2. Problem: Count how many numbers less than a given n are divisible by 5.",
    "Hàm kiểm tra số chia hết cho 5:": "Function that checks if a number is divisible by 5:",
    "Chương trình chính:": "Main program:",
    "print(\"Có \", C, \"số chia hết cho 5\")": "print(\"There are \", C, \"numbers divisible by 5\")",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "1. Thiết lập hàm f_sum(A,b) tính tổng các số của danh sách A": "1. Create the function f_sum(A,b) that finds the sum of the numbers in the list A",
    "Nếu b=0 thì tính tổng các số của danh sách A": "If b=0, find the sum of all the numbers in A",
    "Nếu b khác 0 thì chỉ tính tổng các số dương của A": "If b is not 0, add only the positive numbers of A",
    "2. Thiết lập hàm f_dem(msg, sep) đếm số các từ của xâu msg với kí tự tách là sep": "2. Create the function f_dem(msg, sep) that counts the words in the string msg, with sep as the separator",
    "3. Thiết lập hàm merge_str(s1,s2) với s1, s2 là 2 xâu cần gộp, S là xâu kết quả": "3. Create the function merge_str(s1,s2), where s1, s2 are the 2 strings to merge and S is the result string",
    "Lấy lần lượt từng kí tự của s1, s2 đưa vào xâu kết quả": "Take the characters of s1 and s2 in turn and add them to the result string",
    "Nếu có một xâu hết kí tự thì đưa phần còn lại của xâu dài hơn vào xâu kết quả": "When one string runs out of characters, add the rest of the longer string to the result",
    "LUYỆN TẬP": "EXERCISES",
    "Hàm tính tổng 2 số tự nhiên:": "Function that adds 2 natural numbers:",
    "s=input(\"Nhập 2 số tự nhiên: \")": "s=input(\"Enter 2 natural numbers: \")",
    "print(\"Tổng 2 số là: \", Tong(int(A[0]), int(A[1])))": "print(\"The sum of the 2 numbers is: \", Tong(int(A[0]), int(A[1])))",
    "VẬN DỤNG": "APPLICATION",
    "Hàm tìm ước chung lớn nhất của 2 số:": "Function that finds the greatest common divisor (GCD) of 2 numbers:",
    "m=int(input(\"Nhập số tự nhiên m: \"))": "m=int(input(\"Enter a natural number m: \"))",
    "n=int(input(\"Nhập số tự nhiên n: \"))": "n=int(input(\"Enter a natural number n: \"))",
    "print(\"UCLN của 2 số trên là: \", UCLN(m,n))": "print(\"The GCD of the 2 numbers is: \", UCLN(m,n))"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 27: function parameters.", "Hôm nay chúng ta học Bài 27: Tham số của hàm."],
        ["In Lesson 26 we wrote our own functions with def. Today we see how data goes into a function.", "Ở Bài 26 ta đã tự viết hàm bằng def. Hôm nay ta xem dữ liệu được đưa vào hàm như thế nào."]
      ],
      lenh: [
        ["Open your textbooks to page 131, please.", "Các em mở sách trang 131."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["function", "/ˈfʌŋkʃn/", "hàm"], ["parameter", "/pəˈræmɪtə(r)/", "tham số"], ["argument", "/ˈɑːɡjumənt/", "đối số"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we tell the difference between parameters and arguments, and learn how to use them.", "Thứ nhất, ta phân biệt tham số và đối số, và học cách sử dụng chúng."],
        ["Second, we write programs that use subprograms, that is, functions.", "Thứ hai, ta viết chương trình có sử dụng chương trình con, tức là hàm."]
      ],
      hoiGV: [["Who can read the objectives aloud?", "Em nào đọc to mục tiêu?", "Tell the difference between parameters and arguments; write programs that use subprograms."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["subprogram", "/ˈsʌbprəʊɡræm/", "chương trình con"], ["difference", "/ˈdɪfrəns/", "sự khác nhau"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "ARGUMENT",
          hang: [
            { dap: "VARIABLE", vt: 1, goiY: { vi: "Tên dùng để lưu một giá trị. Trong lệnh x = 5 thì x là một …", en: "A name that stores a value. In x = 5, x is a …" } },
            { dap: "RETURN", vt: 0, goiY: { vi: "Từ khóa dùng trong hàm để trả lại giá trị.", en: "The keyword a function uses to give back a value." } },
            { dap: "RANGE", vt: 3, goiY: { vi: "Lệnh tạo vùng giá trị cho vòng lặp for, ví dụ … (10).", en: "The command that creates a range of values for a for loop, for example …(10)." } },
            { dap: "INPUT", vt: 3, goiY: { vi: "Lệnh nhập dữ liệu từ bàn phím.", en: "The command that reads data from the keyboard." } },
            { dap: "MATH", vt: 0, goiY: { vi: "Thư viện các hàm toán học, nạp bằng lệnh import … (Bài 26).", en: "The library of maths functions that we load with import … (Lesson 26)." } },
            { dap: "DEF", vt: 1, goiY: { vi: "Từ khóa bắt đầu dòng định nghĩa một hàm mới.", en: "The keyword at the start of the line that defines a new function." } },
            { dap: "FUNCTION", vt: 2, goiY: { vi: "Chương trình con trong Python được gọi là …", en: "In Python, a subprogram is called a …" } },
            { dap: "PRINT", vt: 4, goiY: { vi: "Hàm có sẵn đưa thông tin ra màn hình.", en: "The built-in function that shows information on the screen." } }
          ],
          loiKet: { vi: "ARGUMENT – đối số! Hôm nay ta học tham số và đối số của hàm.", en: "ARGUMENT! Today we learn about the parameters and arguments of a function." }
        } }
      ],
      giang: [
        ["Let's play a game! There are eight rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có tám hàng ngang và một từ khóa bí mật."],
        ["The rows are words from our Python lessons, especially Lesson 26 about functions.", "Các hàng ngang là từ trong các bài Python, nhất là Bài 26 về hàm."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "F-U-N-C-T-I-O-N…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "ARGUMENT – a value we pass to a function when we call it (đối số)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại Bài 26 (def, return, hàm có sẵn, thư viện math) và dẫn vào bài: từ khóa ARGUMENT (đối số). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài (các trò ôn tập cuối bài cộng tiếp)."
    },

    /* ---- Thêm: khởi động SGK ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: tham số hay đối số?", en: "Warm-up: parameter or argument?" },
      khoi: [
        { p: { vi: "Quan sát các lệnh sau và cho biết sự khác nhau giữa tham số (parameter) và đối số (argument).", en: "Look at the commands below. What is the difference between a parameter and an argument?" } },
        { cot: [
          [{ ma: ">>> def f_sum(a,b,c):\n        return a+b+c" }, { p: { vi: "a, b, c: tham số (ghi khi định nghĩa hàm).", en: "a, b, c: parameters (written when we define the function)." } }],
          [{ ma: ">>> x,y = 5,3\n>>> f_sum(10,x,y)\n18" }, { p: { vi: "10, x, y: đối số (đưa vào khi gọi hàm).", en: "10, x, y: arguments (passed in when we call the function)." } }]
        ] }
      ],
      giang: [
        ["Look at the two boxes. On the left, we define the function f_sum with a, b and c.", "Nhìn hai ô. Bên trái, ta định nghĩa hàm f_sum với a, b và c."],
        ["On the right, we call the function with 10, x and y. The result is 10 + 5 + 3 = 18.", "Bên phải, ta gọi hàm với 10, x và y. Kết quả là 10 + 5 + 3 = 18."],
        ["a, b, c are parameters. 10, x, y are arguments. Today we learn why.", "a, b, c là tham số. 10, x, y là đối số. Hôm nay ta tìm hiểu vì sao."]
      ],
      hoiGV: [
        ["Which names are in the def line?", "Những tên nào nằm trong dòng def?", "a, b and c – the parameters (tham số)."],
        ["Which values are in the function call?", "Những giá trị nào nằm trong lời gọi hàm?", "10, x and y – the arguments (đối số)."],
        ["What does f_sum(10,x,y) return?", "f_sum(10,x,y) trả lại giá trị nào?", "18"]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["define", "/dɪˈfaɪn/", "định nghĩa"], ["call", "/kɔːl/", "gọi (hàm)"], ["pass", "/pɑːs/", "truyền (giá trị)"]],
      meo: "Đây là phần Khởi động SGK (tr. 131). Sách in dòng gọi hàm là “f_sum(10,x,y):” có dấu hai chấm thừa – gõ y như vậy Python báo SyntaxError; ở đây đã bỏ dấu hai chấm."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: parameters and arguments of a function. Part two: how to use subprograms.", "Phần 1: tham số và đối số của hàm. Phần 2: cách sử dụng chương trình con."]
      ],
      tu: [["part", "/pɑːt/", "phần"]]
    },

    /* ===== 4. Tham số và đối số ===== */
    {
      ppt: 4, tieu: { vi: "Tham số và đối số", en: "Parameters and arguments" },
      giang: [
        ["Activity 1. Here we define the function f with three parameters: a, b and c. It returns a + b + c.", "Hoạt động 1. Ta định nghĩa hàm f với ba tham số a, b, c. Hàm trả lại a + b + c."],
        ["Then we call the function: f(1, 2, 3) gives 6.", "Rồi ta gọi hàm: f(1, 2, 3) cho kết quả 6."],
        ["Then x, y, z = 10, 20, 5, and f(x, y, z) gives 35.", "Sau đó x, y, z = 10, 20, 5, và f(x, y, z) cho 35."],
        ["The names in the definition are parameters. The values in the call are arguments.", "Các tên trong định nghĩa là tham số. Các giá trị trong lời gọi là đối số."]
      ],
      hoiGV: [
        ["How many parameters does f have?", "Hàm f có bao nhiêu tham số?", "Three: a, b and c."],
        ["What is f(1, 2, 3)?", "f(1, 2, 3) bằng bao nhiêu?", "6"],
        ["In f(x, y, z), what are the arguments?", "Trong f(x, y, z), đối số là gì?", "x, y and z (their values 10, 20, 5)."]
      ],
      tu: [["declare", "/dɪˈkleə(r)/", "khai báo"], ["function call", "/ˈfʌŋkʃn kɔːl/", "lời gọi hàm"], ["return", "/rɪˈtɜːn/", "trả lại"]],
      meo: "Đã sửa trên trang web: “def f(a,b,c)” → “def f(a,b,c):” (thiếu dấu hai chấm → SyntaxError; SGK: def f(a,b,c):). Đã sửa cả ở slide 5; slide 6 chưa sửa được (xem góp ý ở slide 6)."
    },

    /* ===== 5. Định nghĩa ===== */
    {
      ppt: 5, tieu: { vi: "Tham số là gì? Đối số là gì?", en: "What is a parameter? What is an argument?" },
      giang: [
        ["Parameters are defined when we declare the function. Inside the function, we use them like variables.", "Tham số được định nghĩa khi khai báo hàm. Bên trong hàm, ta dùng chúng như biến."],
        ["Arguments are the values we pass in when we call the function.", "Đối số là các giá trị được truyền vào khi gọi hàm."],
        ["When we call f(1, 2, 3), a gets 1, b gets 2 and c gets 3.", "Khi gọi f(1, 2, 3), a nhận 1, b nhận 2 và c nhận 3."]
      ],
      hoiGV: [
        ["In f(1, 2, 3), what value does b get?", "Trong f(1, 2, 3), b nhận giá trị nào?", "2"],
        ["Are parameters written in the def line or in the call?", "Tham số được viết ở dòng def hay ở lời gọi hàm?", "In the def line (ở dòng def)."]
      ],
      lenh: [["Copy the two definitions into your notebook.", "Các em chép hai định nghĩa vào vở."]],
      tu: [["value", "/ˈvæljuː/", "giá trị"], ["pass by value", "/pɑːs baɪ ˈvæljuː/", "truyền bằng giá trị"]],
      meo: "Khung ghi nhớ SGK (tr. 132): số lượng giá trị truyền vào hàm bằng số tham số trong khai báo. Đã sửa trên trang web: “def f(a,b,c)” → “def f(a,b,c):” (thêm dấu hai chấm)."
    },

    /* ===== 6. Các loại đối số ===== */
    {
      ppt: 6, tieu: { vi: "Đối số có thể là gì?", en: "What can an argument be?" },
      giang: [
        ["An argument can be a specific value, like f(1, 2, 3).", "Đối số có thể là giá trị cụ thể, như f(1, 2, 3)."],
        ["It can be a variable that already has a value, like f(x, y, z).", "Đối số có thể là biến đã có giá trị, như f(x, y, z)."],
        ["It can be both: f(10, x, y) with x = 5, y = 3 gives 18.", "Có thể vừa là giá trị cụ thể vừa là biến: f(10, x, y) với x = 5, y = 3 cho 18."],
        ["But f(m, n, q) gives an error if m, n, q have no values. Never pass a variable that has no value.", "Nhưng f(m, n, q) báo lỗi nếu m, n, q chưa có giá trị. Không truyền vào biến chưa có giá trị."]
      ],
      hoiGV: [
        ["Why does f(m, n, q) give an error?", "Vì sao f(m, n, q) báo lỗi?", "Because m, n, q have no values yet – NameError (m, n, q chưa có giá trị)."],
        ["If m = 1, n = 2, q = 3, what is f(m, n, q)?", "Nếu m = 1, n = 2, q = 3 thì f(m, n, q) bằng bao nhiêu?", "6"]
      ],
      tu: [["specific value", "/spəˈsɪfɪk ˈvæljuː/", "giá trị cụ thể"], ["error", "/ˈerə(r)/", "lỗi"], ["not defined", "/nɒt dɪˈfaɪnd/", "chưa được định nghĩa"]],
      meo: "Lỗi Python báo là: NameError: name 'm' is not defined. Slide dùng m, n, q thay cho a, b, c của SGK – tốt, vì tránh hiểu nhầm a, b, c (tham số) đã có giá trị. Đã sửa trên trang web: “def f(a,b,c)” → “def f(a,b,c):” (thêm dấu hai chấm). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: truyền đối số cho hàm", en: "Try it: passing arguments to a function" },
      khoi: [
        { p: { vi: "Bấm ▶ Chạy ô bên trái. Ô bên phải cố tình gọi hàm sai số đối số – xem Python báo lỗi gì.", en: "Click ▶ Chạy (Run) in the left cell. The right cell calls the function with the wrong number of arguments – what error do you see?" } },
        { cot: [
          [{ py: "def f(a,b,c):\n    return a+b+c\n\nprint(f(1,2,3))\nx,y,z = 10,20,5\nprint(f(x,y,z))\nx,y = 5,3\nprint(f(10,x,y))" }],
          [{ py: "def f(a,b,c):\n    return a+b+c\n\nprint(f(1,2))" }]
        ] },
        { ghiNho: [
          { vi: "Số đối số khi gọi hàm phải bằng số tham số khi khai báo hàm.", en: "The number of arguments in a call must equal the number of parameters in the definition." }
        ] }
      ],
      giang: [
        ["Let's run the left cell. We should see 6, 35 and 18.", "Cùng chạy ô bên trái. Kết quả phải là 6, 35 và 18."],
        ["In the right cell, f has three parameters but we pass only two arguments. Python gives a TypeError.", "Ở ô bên phải, f có ba tham số nhưng ta chỉ truyền hai đối số. Python báo lỗi TypeError."]
      ],
      hoiGV: [
        ["What does the error message say?", "Thông báo lỗi nói gì?", "f() missing 1 required positional argument: 'c' (thiếu một đối số cho c)."],
        ["Change the call to f(1,2,3,4). What happens?", "Đổi thành f(1,2,3,4). Chuyện gì xảy ra?", "TypeError: f() takes 3 positional arguments but 4 were given."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ===== 7. Trả lời câu hỏi ===== */
    {
      ppt: 7, tieu: { vi: "Trả lời câu hỏi (SGK tr. 132)", en: "Answers to the questions (textbook p. 132)" },
      giang: [
        ["Question 1: a function has one parameter. Can we call it with two arguments? No. The number of arguments must equal the number of parameters.", "Câu 1: hàm có một tham số, gọi hàm với hai đối số được không? Không. Số đối số phải bằng số tham số."],
        ["Question 2: f has two parameters x and y and returns x + 2y. Is f(10, a) an error?", "Câu 2: hàm f có hai tham số x, y, trả lại x + 2y. Lời gọi f(10, a) có lỗi không?"],
        ["It depends: if a has no value, it is an error. If a already has a value, it is fine.", "Tùy: nếu a chưa có giá trị thì lỗi; nếu a đã có giá trị thì không lỗi."]
      ],
      hoiGV: [
        ["If a = 3, what is f(10, a)?", "Nếu a = 3 thì f(10, a) bằng bao nhiêu?", "16 (10 + 2 × 3)."],
        ["What kind of error do we get when a has no value?", "Khi a chưa có giá trị thì báo lỗi gì?", "NameError: name 'a' is not defined."]
      ],
      tu: [["equal", "/ˈiːkwəl/", "bằng"], ["depend on", "/dɪˈpend ɒn/", "phụ thuộc vào"]]
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { ma: "def g(x, y):\n    return x*y + 1" },
        { hoi: {
          cau: { vi: "Trong hàm trên, x và y là gì?", en: "In the function above, what are x and y?" },
          chon: [{ vi: "Đối số", en: "Arguments" }, { vi: "Tham số", en: "Parameters" }, { vi: "Giá trị trả lại", en: "Return values" }, { vi: "Tên hàm", en: "Function names" }],
          dung: 1,
          giai: { vi: "x, y viết trong dòng def nên là tham số.", en: "x and y are in the def line, so they are parameters." }
        } },
        { hoi: {
          cau: { vi: "g(3, 4) trả lại giá trị nào?", en: "What does g(3, 4) return?" },
          chon: [{ vi: "8", en: "8" }, { vi: "12", en: "12" }, { vi: "13", en: "13" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 2,
          giai: { vi: "x = 3, y = 4 nên 3*4 + 1 = 13.", en: "x = 3 and y = 4, so 3*4 + 1 = 13." }
        } },
        { hoi: {
          cau: { vi: "Lời gọi nào báo lỗi?", en: "Which call gives an error?" },
          chon: [{ vi: "g(1, 2)", en: "g(1, 2)" }, { vi: "g(5)", en: "g(5)" }, { vi: "g(2, 2)", en: "g(2, 2)" }, { vi: "g(0, 7)", en: "g(0, 7)" }],
          dung: 1,
          giai: { vi: "g có 2 tham số mà g(5) chỉ có 1 đối số → TypeError.", en: "g has 2 parameters but g(5) has only 1 argument → TypeError." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 8. Chuyển sang phần 2 ===== */
    {
      ppt: 8, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: how to use subprograms.", "Bây giờ chúng ta chuyển sang phần 2: cách sử dụng chương trình con."]]
    },

    /* ===== 9. Bài toán danh sách lớp ===== */
    {
      ppt: 9, tieu: { vi: "Bài toán: nhập và in danh sách lớp", en: "Problem: enter and print a class list" },
      giang: [
        ["Activity 2: when should we use a subprogram? Look at this problem.", "Hoạt động 2: khi nào nên dùng chương trình con? Xem bài toán này."],
        ["We enter n, the number of students, then enter each full name and add it to the list dslop.", "Ta nhập n là số học sinh, rồi nhập từng họ tên và thêm vào danh sách dslop."],
        ["Finally we print the list, one name per line.", "Cuối cùng in danh sách, mỗi họ tên một dòng."],
        ["The part that enters the list can become a subprogram: Enter_student_list(n).", "Phần nhập danh sách có thể tách thành một chương trình con: Nhập_danh_sách_học_sinh(n)."]
      ],
      hoiGV: [
        ["What does dslop.append(hoten) do?", "dslop.append(hoten) làm gì?", "It adds the name to the end of the list (thêm họ tên vào cuối danh sách)."],
        ["Why do we write str(i+1)?", "Vì sao viết str(i+1)?", "i starts at 0, so i+1 gives 1, 2, 3…; str() turns the number into a string to join with +."]
      ],
      tu: [["list", "/lɪst/", "danh sách"], ["full name", "/fʊl neɪm/", "họ và tên"], ["append", "/əˈpend/", "thêm vào cuối"]],
      meo: "Đã sửa trên trang web: dòng hoten=input(“…“ + str(i+1) + “: “) dùng nháy cong (PowerPoint tự đổi) → nháy thẳng \"…\". Thầy nên sửa cả trong tệp PowerPoint gốc. Tên “Nhập_danh_sách_học_sinh(n)” chỉ là tên minh họa; khi viết thật nên dùng tên không dấu, ví dụ nhap_danh_sach(n)."
    },

    /* ===== 10. Bài toán đếm tên Hương ===== */
    {
      ppt: 10, tieu: { vi: "Mở rộng: đếm bạn tên Hương", en: "Extension: count students named Hương" },
      giang: [
        ["Now the problem changes: after entering the list, count how many students are named Hương.", "Bây giờ bài toán đổi: sau khi nhập danh sách, đếm xem có bao nhiêu bạn tên Hương."],
        ["The part that enters the list is the same as before, so we reuse the subprogram.", "Phần nhập danh sách giống hệt bài trước nên ta dùng lại chương trình con."],
        ["We only add a new part: if \"Hương\" is in the name, C = C + 1.", "Ta chỉ thêm phần mới: nếu \"Hương\" có trong họ tên thì C = C + 1."]
      ],
      hoiGV: [
        ["Which part of the program is the same in both problems?", "Phần nào của chương trình giống nhau ở hai bài toán?", "Entering the student list (phần nhập danh sách học sinh)."],
        ["Is “Lê Hương Giang” named Hương?", "Bạn “Lê Hương Giang” có tên là Hương không?", "No, her given name is Giang – but \"Hương\" in the name is True, so she is counted too (không, nhưng vẫn bị đếm)."]
      ],
      tu: [["reuse", "/ˌriːˈjuːz/", "dùng lại"], ["count", "/kaʊnt/", "đếm"]],
      meo: "Đã sửa trên trang web: dòng if \"Hương\" in dslop[i]: thụt vào trong vòng lặp for i in range(n): (trước đó thẳng với for → IndentationError). Góp ý còn lại (chưa sửa được vì phải thêm dòng mới): cần dòng C=0 trước vòng lặp. Phép “in” kiểm tra chuỗi con nên đếm cả bạn có tên đệm Hương (Lê Hương Giang). Muốn đếm đúng TÊN thì dùng dslop[i].split()[-1] == \"Hương\" (xem ô chạy thử ở slide sau)."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: chương trình con nhập danh sách", en: "Try it: a subprogram that enters a list" },
      khoi: [
        { p: { vi: "Dữ liệu vào: dòng đầu là n, các dòng sau là họ tên. Hàm nhap_danh_sach dùng chung cho cả hai bài toán.", en: "Input: the first line is n, the next lines are the names. The function nhap_danh_sach is used for both problems." } },
        { py: "def nhap_danh_sach(n):\n    dslop = []\n    for i in range(n):\n        hoten = input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")\n        dslop.append(hoten)\n    return dslop\n\ndef dem_ten(dslop, ten):\n    C = 0\n    for hoten in dslop:\n        if hoten.split()[-1] == ten:\n            C = C + 1\n    return C\n\n# Chương trình chính\nn = int(input(\"Nhập số học sinh trong lớp: \"))\ndslop = nhap_danh_sach(n)\nfor name in dslop:\n    print(name)\nprint(\"Số bạn tên Hương:\", dem_ten(dslop, \"Hương\"))", vao: "4\nNguyễn Thị Hương\nTrần Văn An\nLê Hương Giang\nPhạm Thu Hương" }
      ],
      giang: [
        ["Run the program. It prints four names and then: two students named Hương.", "Chạy chương trình. Máy in bốn họ tên rồi in: có hai bạn tên Hương."],
        ["Lê Hương Giang is not counted, because we compare only the last word: the given name.", "Bạn Lê Hương Giang không được đếm vì ta chỉ so sánh từ cuối: tên."],
        ["Try dem_ten(dslop, \"An\"). We reuse the same function with a different argument.", "Thử dem_ten(dslop, \"An\"). Ta dùng lại cùng một hàm với đối số khác."]
      ],
      hoiGV: [
        ["What does hoten.split()[-1] give for “Phạm Thu Hương”?", "hoten.split()[-1] cho kết quả gì với “Phạm Thu Hương”?", "\"Hương\" – the last word (từ cuối cùng)."],
        ["What are the parameters of dem_ten?", "Hàm dem_ten có những tham số nào?", "dslop and ten."]
      ],
      lenh: [["Add your own name to the input and run it again.", "Thêm tên của em vào dữ liệu vào rồi chạy lại."]],
      tu: [["given name", "/ˈɡɪvn neɪm/", "tên (gọi)"], ["last word", "/lɑːst wɜːd/", "từ cuối"]],
      meo: "So sánh với cách viết trên slide: nếu dùng if \"Hương\" in hoten thì kết quả là 3 (đếm cả Lê Hương Giang). Đây là chỗ tốt để học sinh thấy vì sao phải kiểm thử."
    },

    /* ===== 11. Lợi ích chương trình con ===== */
    {
      ppt: 11, tieu: { vi: "Lợi ích của chương trình con", en: "Benefits of subprograms" },
      giang: [
        ["Why do we use subprograms? There are three benefits.", "Vì sao dùng chương trình con? Có ba lợi ích."],
        ["One: fewer statements, because we write a job once and call it many times.", "Một: giảm số câu lệnh vì viết một lần, gọi nhiều lần."],
        ["Two: the program has a clear structure and is easy to understand.", "Hai: chương trình có cấu trúc rõ ràng, dễ hiểu."],
        ["Three: it is easy to upgrade, extend and edit. A big problem is split into small problems, so we can also work in teams.", "Ba: dễ nâng cấp, mở rộng, chỉnh sửa. Bài toán lớn được chia thành bài toán nhỏ, nên còn làm việc nhóm được."]
      ],
      hoiGV: [
        ["Give one benefit of subprograms.", "Nêu một lợi ích của chương trình con.", "Fewer statements / clear structure / easy to edit."],
        ["If the way we enter names changes, how many places do we edit?", "Nếu cách nhập họ tên thay đổi, ta sửa ở mấy chỗ?", "Only one place – inside the function (chỉ một chỗ, trong hàm)."]
      ],
      tu: [["benefit", "/ˈbenɪfɪt/", "lợi ích"], ["structure", "/ˈstrʌktʃə(r)/", "cấu trúc"], ["upgrade", "/ˌʌpˈɡreɪd/", "nâng cấp"], ["teamwork", "/ˈtiːmwɜːk/", "làm việc nhóm"]],
      meo: "Khung ghi nhớ SGK (tr. 133) còn nêu: chương trình con giúp chia bài toán lớn thành bài toán nhỏ và phát huy tinh thần làm việc nhóm."
    },

    /* ===== 12. Ví dụ 1: prime ===== */
    {
      ppt: 12, tieu: { vi: "Ví dụ 1: in các số nguyên tố ≤ n", en: "Example 1: print the prime numbers ≤ n" },
      giang: [
        ["Example 1: enter n and print all the prime numbers less than or equal to n.", "Ví dụ 1: nhập n và in các số nguyên tố nhỏ hơn hoặc bằng n."],
        ["The function prime(n) from Lesson 26 counts the divisors of n that are less than n. If there is exactly one, n is prime.", "Hàm prime(n) ở Bài 26 đếm các ước của n nhỏ hơn n. Nếu có đúng một ước thì n là số nguyên tố."],
        ["The main program checks every k from 1 to n with prime(k) and prints the primes.", "Chương trình chính kiểm tra mọi k từ 1 đến n bằng prime(k) và in các số nguyên tố."]
      ],
      hoiGV: [
        ["What does prime(7) return?", "prime(7) trả lại gì?", "True – the only divisor less than 7 is 1."],
        ["What does prime(1) return?", "prime(1) trả lại gì?", "False – C = 0, not 1 (1 không phải số nguyên tố)."],
        ["For n = 20, what is printed?", "Với n = 20 thì in ra gì?", "2 3 5 7 11 13 17 19"]
      ],
      tu: [["prime number", "/praɪm ˈnʌmbə(r)/", "số nguyên tố"], ["main program", "/meɪn ˈprəʊɡræm/", "chương trình chính"], ["divisor", "/dɪˈvaɪzə(r)/", "ước số"]],
      meo: "Đã sửa trên trang web: “def prime(n)” → “def prime(n):”; các dòng input và print(k, end=“ “) dùng nháy cong → nháy thẳng \" \". Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 13. Ví dụ 2: tongduong ===== */
    {
      ppt: 13, tieu: { vi: "Ví dụ 2: tổng các số dương của dãy", en: "Example 2: the sum of the positive terms" },
      giang: [
        ["Example 2: we have two sequences, A and B. We need the sum of the positive terms of each one.", "Ví dụ 2: có hai dãy A và B. Cần tính tổng các số hạng dương của mỗi dãy."],
        ["We write the function tongduong(A) once, then call it twice: tongduong(A) and tongduong(B).", "Ta viết hàm tongduong(A) một lần rồi gọi hai lần: tongduong(A) và tongduong(B)."],
        ["tongduong(A) = 2 + 5 + 10 = 17. tongduong(B) = 1 + 8 + 2 = 11.", "tongduong(A) = 2 + 5 + 10 = 17. tongduong(B) = 1 + 8 + 2 = 11."]
      ],
      hoiGV: [
        ["When we call tongduong(B), what is the parameter A inside the function?", "Khi gọi tongduong(B), tham số A bên trong hàm là gì?", "The list B: [1,-10,-11,8,2,0,-5]."],
        ["Is 0 added to the sum?", "Số 0 có được cộng vào tổng không?", "No, only k > 0 (không, chỉ cộng số > 0)."]
      ],
      tu: [["sequence", "/ˈsiːkwəns/", "dãy số"], ["positive", "/ˈpɒzətɪv/", "dương"], ["term", "/tɜːm/", "số hạng"]],
      meo: "Slide đã sửa đúng tên hai dãy là A, B (SGK in nhầm “B, C”). Đã sửa trên trang web: “def tongduong(A)” → “def tongduong(A):” (thêm dấu hai chấm; thầy nên sửa cả trong PowerPoint gốc). Lưu ý SGK in sai kết quả: sau tongduong(B) có dòng print(B) cho 11 – thực tế tongduong(B) cho 11, còn print(B) in cả danh sách; slide không có dòng này nên ổn."
    },

    /* ---- Thêm: thử ngay 3 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: Ví dụ 1 và Ví dụ 2", en: "Try it: Example 1 and Example 2" },
      khoi: [
        { cot: [
          [{ py: "def prime(n):\n    C = 0\n    k = 1\n    while k < n:\n        if n%k == 0:\n            C = C + 1\n        k = k + 1\n    if C == 1:\n        return True\n    else:\n        return False\n\n# Chương trình chính\nn = int(input(\"Nhập số tự nhiên n: \"))\nfor k in range(1,n+1):\n    if prime(k):\n        print(k, end = \" \")", vao: "20" }],
          [{ py: "def tongduong(A):\n    S = 0\n    for k in A:\n        if k > 0:\n            S = S + k\n    return S\n\n# Chương trình chính\nA = [0,2,-1,5,10,-3]\nB = [1,-10,-11,8,2,0,-5]\nprint(tongduong(A))\nprint(tongduong(B))" }]
        ] }
      ],
      giang: [
        ["Run the left cell with n = 20. You should see 2 3 5 7 11 13 17 19.", "Chạy ô trái với n = 20. Kết quả phải là 2 3 5 7 11 13 17 19."],
        ["Run the right cell. You should see 17 and 11.", "Chạy ô phải. Kết quả phải là 17 và 11."]
      ],
      hoiGV: [
        ["Change n to 50. How many primes are there?", "Đổi n thành 50. Có bao nhiêu số nguyên tố?", "15 (2, 3, 5, …, 47)."],
        ["Add C = [-1, -2] and print tongduong(C). What do you get?", "Thêm C = [-1, -2] và in tongduong(C). Kết quả là gì?", "0 – there are no positive terms (không có số dương)."]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 14. Câu hỏi 1: số nguyên tố từ m đến n ===== */
    {
      ppt: 14, tieu: { vi: "Câu hỏi 1: số nguyên tố từ m đến n", en: "Question 1: prime numbers from m to n" },
      giang: [
        ["Question 1: use the function prime to print the primes from m to n.", "Câu 1: dùng hàm prime để in các số nguyên tố từ m đến n."],
        ["We only change the range: for k in range(m, n+1).", "Ta chỉ cần đổi vùng giá trị: for k in range(m, n+1)."],
        ["The function prime stays the same. That is the power of subprograms.", "Hàm prime giữ nguyên. Đó là sức mạnh của chương trình con."]
      ],
      hoiGV: [
        ["Why is it range(m, n+1), not range(m, n)?", "Vì sao là range(m, n+1) mà không phải range(m, n)?", "So that n is also checked (để xét cả số n)."],
        ["For m = 10, n = 30, what is printed?", "Với m = 10, n = 30 thì in ra gì?", "11 13 17 19 23 29"]
      ],
      tu: [["from … to …", "/frɒm tuː/", "từ … đến …"]],
      meo: "Chương trình trên slide chỉ chạy được khi đã có định nghĩa hàm prime ở trên (slide 12). Đã sửa trên trang web: print(k, end=“ “) → print(k, end=\" \") (nháy cong → nháy thẳng)."
    },

    /* ===== 15. Video câu hỏi 1 ===== */
    {
      ppt: 15, tieu: { vi: "Chạy chương trình câu hỏi 1 (làm mẫu)", en: "Running Question 1 (demo)" },
      giang: [
        ["Watch me on the computer. The program is typed and run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chương trình được gõ và chạy trong Python IDLE."],
        ["Notice that the function prime is written first, then the main program.", "Chú ý hàm prime được viết trước, rồi mới đến chương trình chính."]
      ],
      hoiGV: [["Where is the function defined: before or after the main program?", "Hàm được định nghĩa trước hay sau chương trình chính?", "Before (trước) – Python must know the function before calling it."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 16. Câu hỏi 2: bội của 5 ===== */
    {
      ppt: 16, tieu: { vi: "Câu hỏi 2: đếm các số chia hết cho 5", en: "Question 2: count the numbers divisible by 5" },
      giang: [
        ["Question 2: name a problem that we can solve with a function. Here is one: count the numbers less than n that are divisible by 5.", "Câu 2: nêu một bài toán có thể giải bằng hàm. Ví dụ: đếm các số nhỏ hơn n chia hết cho 5."],
        ["The function Boi_cua_5(n) returns True if n percent 5 equals 0.", "Hàm Boi_cua_5(n) trả lại True nếu n % 5 == 0."],
        ["The main program checks k from 0 to n − 1 and counts with C = C + 1.", "Chương trình chính xét k từ 0 đến n − 1 và đếm bằng C = C + 1."]
      ],
      hoiGV: [
        ["For n = 20, what is C?", "Với n = 20, C bằng bao nhiêu?", "4 (0, 5, 10, 15)."],
        ["Can you think of another problem that uses a function?", "Em nghĩ ra một bài toán khác dùng hàm không?", "GCD of two numbers, area of a circle, leap year… (ƯCLN, diện tích hình tròn, năm nhuận…)."]
      ],
      tu: [["divisible by", "/dɪˈvɪzəbl baɪ/", "chia hết cho"], ["multiple", "/ˈmʌltɪpl/", "bội số"]],
      meo: "Vòng lặp range(n) có xét cả số 0 (0 chia hết cho 5) nên với n = 20 kết quả là 4 chứ không phải 3 – nên hỏi học sinh vì sao. Đã sửa trên trang web: nháy cong trong print(“Có “, C, “số chia hết cho 5”) → nháy thẳng. Hàm Boi_cua_5 có thể viết gọn: return n%5 == 0."
    },

    /* ===== 17. Video câu hỏi 2 ===== */
    {
      ppt: 17, tieu: { vi: "Chạy chương trình câu hỏi 2 (làm mẫu)", en: "Running Question 2 (demo)" },
      giang: [
        ["Watch me on the computer. The program counts the multiples of 5.", "Các em xem thầy/cô làm mẫu trên máy: chương trình đếm các bội của 5."],
        ["Check the result with your own answer.", "So kết quả với đáp án của em."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Điều nào KHÔNG phải lợi ích của chương trình con?", en: "Which one is NOT a benefit of subprograms?" },
          chon: [{ vi: "Chương trình rõ ràng, dễ hiểu", en: "The program is clear and easy to understand" }, { vi: "Dễ sửa, dễ nâng cấp", en: "Easy to edit and upgrade" }, { vi: "Chương trình tự sửa lỗi", en: "The program fixes its own errors" }, { vi: "Giảm số câu lệnh", en: "Fewer statements" }],
          dung: 2,
          giai: { vi: "Chương trình con không tự sửa lỗi; lập trình viên vẫn phải kiểm thử.", en: "Subprograms do not fix errors; programmers must still test their code." }
        } },
        { ma: "def tong(A):\n    S = 0\n    for k in A:\n        S = S + k\n    return S\n\nprint(tong([1, 2, 3]) + tong([10]))" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "6", en: "6" }, { vi: "10", en: "10" }, { vi: "16", en: "16" }, { vi: "[1, 2, 3, 10]", en: "[1, 2, 3, 10]" }],
          dung: 2,
          giai: { vi: "tong([1, 2, 3]) = 6, tong([10]) = 10, 6 + 10 = 16.", en: "tong([1, 2, 3]) = 6 and tong([10]) = 10, so 6 + 10 = 16." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 18. Thực hành ===== */
    {
      ppt: 18, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [
        ["Now it's time for hands-on practice: passing values to function arguments.", "Bây giờ là phần thực hành: truyền giá trị cho đối số của hàm."],
        ["Turn on your computers and open Python IDLE. We have three tasks.", "Các em bật máy và mở Python IDLE. Chúng ta có ba nhiệm vụ."]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Open a new file: File, New File.", "Mở tệp mới: File, New File."]],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 19. Nhiệm vụ 1: f_sum ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 1: hàm f_sum(A, b) (làm mẫu)", en: "Task 1: the function f_sum(A, b) (demo)" },
      giang: [
        ["Task 1: create the function f_sum(A, b). A is a list of numbers.", "Nhiệm vụ 1: thiết lập hàm f_sum(A, b). A là danh sách các số."],
        ["If b is 0, add all the numbers. If b is not 0, add only the positive numbers.", "Nếu b = 0 thì cộng tất cả các số. Nếu b khác 0 thì chỉ cộng các số dương."],
        ["So the argument b changes how the function works.", "Như vậy đối số b quyết định cách hàm làm việc."]
      ],
      hoiGV: [
        ["What is f_sum([1,-2,3,-4], 0)?", "f_sum([1,-2,3,-4], 0) bằng bao nhiêu?", "-2 (1 − 2 + 3 − 4)."],
        ["What is f_sum([1,-2,3,-4], 1)?", "f_sum([1,-2,3,-4], 1) bằng bao nhiêu?", "4 (1 + 3)."]
      ],
      lenh: [["Type the function and save it as Bai27_1.py.", "Gõ hàm và lưu với tên Bai27_1.py."], ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      tu: [["positive number", "/ˈpɒzətɪv ˈnʌmbə(r)/", "số dương"], ["create", "/kriˈeɪt/", "thiết lập, tạo"]],
      meo: "Chỉ cho học sinh các mức thụt lề: S=0, for, return S thụt 1 mức (trong hàm); if b==0 / else thụt 2 mức; S=S+x dưới if b==0 và if x>0 thụt 3 mức; S=S+x dưới if x>0 thụt 4 mức. “Số dương” là x > 0, không tính số 0. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 20. Nhiệm vụ 2: f_dem ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 2: hàm f_dem(msg, sep) (làm mẫu)", en: "Task 2: the function f_dem(msg, sep) (demo)" },
      giang: [
        ["Task 2: create the function f_dem(msg, sep). It counts the words in msg, with sep as the separator.", "Nhiệm vụ 2: thiết lập hàm f_dem(msg, sep) đếm số từ của xâu msg với kí tự tách sep."],
        ["msg.split(sep) splits the string into a list of words. len() gives the number of words.", "msg.split(sep) tách xâu thành danh sách các từ; len() cho số từ."],
        ["f_dem(\"Mùa thu lịch sử\", \" \") gives 4. With \"-\" it gives 1, because there is no dash.", "f_dem(\"Mùa thu lịch sử\", \" \") cho 4. Với \"-\" cho 1 vì không có dấu gạch."]
      ],
      hoiGV: [
        ["What does \"a-b-c\".split(\"-\") give?", "\"a-b-c\".split(\"-\") cho kết quả gì?", "['a', 'b', 'c']"],
        ["What is f_dem(\"Mùa thu lịch sử\", \"-\")? Why?", "f_dem(\"Mùa thu lịch sử\", \"-\") bằng bao nhiêu? Vì sao?", "1 – there is no \"-\", so the whole string is one item (không có dấu -, cả xâu là một phần tử)."]
      ],
      tu: [["separator", "/ˈsepəreɪtə(r)/", "kí tự tách"], ["split", "/splɪt/", "tách"], ["string", "/strɪŋ/", "xâu kí tự"]],
      meo: "Lưu ý: msg.split(\" \") khác msg.split(): nếu có hai dấu cách liền nhau, split(\" \") sinh ra xâu rỗng và bị đếm thành một “từ”. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 21. Nhiệm vụ 3: merge_str ===== */
    {
      ppt: 21, tieu: { vi: "Nhiệm vụ 3: hàm merge_str(s1, s2) (làm mẫu)", en: "Task 3: the function merge_str(s1, s2) (demo)" },
      giang: [
        ["Task 3: create merge_str(s1, s2). It takes the characters of s1 and s2 in turn.", "Nhiệm vụ 3: thiết lập merge_str(s1, s2), lấy lần lượt từng kí tự của s1, s2."],
        ["l is the length of the shorter string. The first loop adds s1[i] and s2[i] for i from 0 to l − 1.", "l là độ dài xâu ngắn hơn. Vòng lặp đầu cộng s1[i] và s2[i] với i từ 0 đến l − 1."],
        ["Then we add the rest of the longer string. \"1111\" and \"0000\" give \"10101010\".", "Rồi cộng phần còn lại của xâu dài hơn. \"1111\" và \"0000\" cho \"10101010\"."]
      ],
      hoiGV: [
        ["What is merge_str(\"abc\", \"12345\")?", "merge_str(\"abc\", \"12345\") bằng gì?", "\"a1b2c345\""],
        ["Is l the letter l or the number 1?", "l là chữ l hay số 1?", "The letter l (chữ l thường) – a variable name."]
      ],
      tu: [["merge", "/mɜːdʒ/", "gộp"], ["character", "/ˈkærəktə(r)/", "kí tự"], ["length", "/leŋθ/", "độ dài"], ["the rest", "/ðə rest/", "phần còn lại"]],
      meo: "Đã sửa trên trang web: S=“” (nháy cong) → S=\"\" (hai dấu nháy thẳng). Thầy nên sửa cả trong PowerPoint gốc. Tên biến l, l1, l2 dễ nhầm với số 1, nên nhắc học sinh. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thực hành chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thực hành chạy ngay trên web", en: "Practice: run it on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy tại đây. Thử đổi đối số rồi bấm ▶ Chạy lại.", en: "No Python on the computer? Run it here. Change the arguments and click ▶ Chạy (Run) again." } },
        { cot: [
          [{ py: "def f_sum(A,b):\n    S = 0\n    for x in A:\n        if b == 0:\n            S = S + x\n        else:\n            if x > 0:\n                S = S + x\n    return S\n\nprint(f_sum([1,-2,3,-4],0))\nprint(f_sum([1,-2,3,-4],1))" }],
          [{ py: "def f_dem(msg,sep):\n    xlist = msg.split(sep)\n    return len(xlist)\n\nprint(f_dem(\"Mùa thu lịch sử\",\" \"))\nprint(f_dem(\"Mùa thu lịch sử\",\"-\"))" }]
        ] },
        { py: "def merge_str(s1, s2):\n    S = \"\"\n    l1 = len(s1)\n    l2 = len(s2)\n    l = min(l1, l2)\n    for i in range(l):\n        S = S + s1[i] + s2[i]\n    if l1 < l2:\n        for i in range(l,l2):\n            S = S + s2[i]\n    if l2 < l1:\n        for i in range(l,l1):\n            S = S + s1[i]\n    return S\n\nprint(merge_str(\"1111\",\"0000\"))\nprint(merge_str(\"abc\",\"12345\"))" }
      ],
      giang: [
        ["Run the three cells. You should get -2 and 4; 4 and 1; 10101010 and a1b2c345.", "Chạy ba ô. Kết quả phải là -2 và 4; 4 và 1; 10101010 và a1b2c345."],
        ["Now change the arguments and guess the result before you run it.", "Bây giờ đổi đối số và đoán kết quả trước khi chạy."]
      ],
      hoiGV: [
        ["What is merge_str(\"abcde\", \"12\")?", "merge_str(\"abcde\", \"12\") bằng gì?", "\"a1b2cde\""],
        ["What is f_dem(\"An,Binh,Chi\", \",\")?", "f_dem(\"An,Binh,Chi\", \",\") bằng bao nhiêu?", "3"]
      ],
      lenh: [["Change the arguments and click Run.", "Đổi đối số rồi bấm Chạy."]]
    },

    /* ===== 22. Luyện tập 1: power ===== */
    {
      ppt: 22, tieu: { vi: "Luyện tập 1: hàm power(a, b, c)", en: "Exercise 1: the function power(a, b, c)" },
      giang: [
        ["Exercise 1: create power(a, b, c) that returns a plus b, to the power of c.", "Bài 1: thiết lập hàm power(a, b, c) trả lại (a + b) mũ c."],
        ["In Python, the power operator is two stars: (a+b)**c.", "Trong Python, phép lũy thừa là hai dấu sao: (a+b)**c."],
        ["The slide shows two ways: store it in S and return S, or return the expression directly.", "Slide nêu hai cách: gán vào S rồi return S, hoặc return thẳng biểu thức."]
      ],
      hoiGV: [
        ["What is power(1, 2, 3)?", "power(1, 2, 3) bằng bao nhiêu?", "27 ((1 + 2)³)."],
        ["Why do we need brackets around a+b?", "Vì sao cần dấu ngoặc quanh a+b?", "** is done before +, so a+b**c means a + (b**c) (lũy thừa làm trước phép cộng)."]
      ],
      tu: [["power", "/ˈpaʊə(r)/", "lũy thừa"], ["expression", "/ɪkˈspreʃn/", "biểu thức"], ["brackets", "/ˈbrækɪts/", "dấu ngoặc"]]
    },

    /* ===== 23. Video luyện tập 1 ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập 1 (làm mẫu)", en: "Exercise 1 (demo)" },
      giang: [["Watch me on the computer. The function power is tested with some values.", "Các em xem thầy/cô làm mẫu trên máy: thử hàm power với vài giá trị."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 24. Luyện tập 2: Tong ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập 2: tổng hai số nhập trên một dòng", en: "Exercise 2: the sum of two numbers on one line" },
      giang: [
        ["Exercise 2: enter two natural numbers on one line, separated by a space, and print their sum. Use a function.", "Bài 2: nhập hai số tự nhiên trên một dòng, cách nhau bởi dấu cách, in ra tổng. Yêu cầu dùng hàm."],
        ["s.split() splits the input into a list of two strings. int() turns them into numbers.", "s.split() tách xâu nhập vào thành danh sách hai xâu; int() đổi chúng thành số."],
        ["Then we call Tong(int(A[0]), int(A[1])).", "Rồi gọi Tong(int(A[0]), int(A[1]))."]
      ],
      hoiGV: [
        ["If we enter “12 30”, what is A?", "Nếu nhập “12 30” thì A là gì?", "['12', '30'] – a list of strings (danh sách xâu)."],
        ["Why do we need int()?", "Vì sao cần int()?", "Without int, \"12\" + \"30\" = \"1230\" (nối xâu)."]
      ],
      tu: [["space", "/speɪs/", "dấu cách"], ["convert", "/kənˈvɜːt/", "chuyển đổi"]],
      meo: "Đã sửa trên trang web: dòng print(“Tổng 2 số là: “, Tong(int(A[0]), int(A[1])) thiếu một dấu đóng ngoặc “)” của print → print(\"Tổng 2 số là: \", Tong(int(A[0]), int(A[1]))); nháy cong trong input/print → nháy thẳng."
    },

    /* ===== 25. Video luyện tập 2 ===== */
    {
      ppt: 25, tieu: { vi: "Luyện tập 2 (làm mẫu)", en: "Exercise 2 (demo)" },
      giang: [["Watch me on the computer. Look at how the two numbers are entered on one line.", "Các em xem thầy/cô làm mẫu trên máy. Chú ý cách nhập hai số trên một dòng."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "def power(a,b,c):\n    return (a+b)**c\n\nprint(power(1,2,3))\nprint(power(2,3,2))" }],
          [{ py: "def Tong(a,b):\n    return a+b\n\n# Chương trình chính\ns = input(\"Nhập 2 số tự nhiên: \")\nA = s.split()\nprint(\"Tổng 2 số là:\", Tong(int(A[0]), int(A[1])))", vao: "12 30" }]
        ] }
      ],
      giang: [
        ["Run the two answers. power(1,2,3) is 27 and power(2,3,2) is 25. 12 plus 30 is 42.", "Chạy hai đáp án. power(1,2,3) = 27, power(2,3,2) = 25. 12 + 30 = 42."],
        ["In the right cell, remove int() and run it again. What happens?", "Ở ô phải, bỏ int() rồi chạy lại. Chuyện gì xảy ra?"]
      ],
      hoiGV: [["Without int(), what is printed for “12 30”?", "Không có int(), nhập “12 30” thì in ra gì?", "1230 – the two strings are joined (hai xâu bị nối)."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 26. Vận dụng 1: UCLN ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng 1: ước chung lớn nhất", en: "Application 1: the greatest common divisor" },
      giang: [
        ["Application 1: write a function that finds the greatest common divisor, the GCD, of two numbers.", "Vận dụng 1: viết hàm tìm ước chung lớn nhất (ƯCLN) của hai số."],
        ["This function uses subtraction: while m is not equal to n, subtract the smaller number from the bigger one.", "Hàm dùng phép trừ: khi m khác n, lấy số lớn trừ số nhỏ."],
        ["When m equals n, that number is the GCD. For 24 and 36: 24, 12 → 12, 12 → GCD = 12.", "Khi m bằng n, số đó là ƯCLN. Với 24 và 36: 24, 12 → 12, 12 → ƯCLN = 12."]
      ],
      hoiGV: [
        ["What is the GCD of 12 and 18?", "ƯCLN của 12 và 18 là bao nhiêu?", "6"],
        ["What happens if one number is 0?", "Nếu một số bằng 0 thì sao?", "The loop never stops (vòng lặp chạy mãi) – m, n must be positive."]
      ],
      tu: [["greatest common divisor (GCD)", "/ˈɡreɪtɪst ˈkɒmən dɪˈvaɪzə(r)/", "ước chung lớn nhất"], ["subtract", "/səbˈtrækt/", "trừ"]],
      meo: "Đã sửa trên trang web: hai dòng m=int(input(“Nhập số tự nhiên m: “) và n=int(input(“…“) thiếu một dấu “)” → m=int(input(\"Nhập số tự nhiên m: \")); dòng print(“UCLN của 2 số trên là: “, UCLN(m,n) thêm “)” cuối; nháy cong → nháy thẳng. Khác SGK: đề SGK yêu cầu nhập hai số trên MỘT dòng, cách nhau bởi dấu phẩy (dùng split(\",\")), slide nhập hai lần riêng – ô chạy thử phía sau có cả hai cách. Thuật toán trừ liên tiếp sẽ lặp vô hạn nếu nhập 0 – nên nói rõ m, n là số nguyên dương."
    },

    /* ===== 27. Video vận dụng 1 ===== */
    {
      ppt: 27, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [["Watch me on the computer. The GCD program is run with two numbers.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình ƯCLN với hai số."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 28. Vận dụng 2: change ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng 2: hàm change(ho_ten, c)", en: "Application 2: the function change(ho_ten, c)" },
      giang: [
        ["Application 2: create change(ho_ten, c). If c is 0, return the name in capital letters. Otherwise, return it in small letters.", "Vận dụng 2: thiết lập change(ho_ten, c). Nếu c = 0 trả lại họ tên chữ in hoa, ngược lại trả lại chữ in thường."],
        ["We use the string methods upper() and lower().", "Ta dùng các phương thức xâu upper() và lower()."]
      ],
      hoiGV: [
        ["What is change(\"Nguyễn Văn An\", 0)?", "change(\"Nguyễn Văn An\", 0) cho kết quả gì?", "'NGUYỄN VĂN AN'"],
        ["What is change(\"Nguyễn Văn An\", 5)?", "change(\"Nguyễn Văn An\", 5) cho kết quả gì?", "'nguyễn văn an' – c is not 0 (c khác 0)."]
      ],
      tu: [["capital letters", "/ˈkæpɪtl ˈletəz/", "chữ in hoa"], ["small letters", "/smɔːl ˈletəz/", "chữ in thường"], ["method", "/ˈmeθəd/", "phương thức"]]
    },

    /* ===== 29. Video vận dụng 2 ===== */
    {
      ppt: 29, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [["Watch me on the computer. The function change is tested with c = 0 and c = 1.", "Các em xem thầy/cô làm mẫu trên máy: thử hàm change với c = 0 và c = 1."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ py: "def UCLN(m,n):\n    while m != n:\n        if m < n:\n            n = n - m\n        else:\n            m = m - n\n    return m\n\n# Chương trình chính (cách của slide)\nm = int(input(\"Nhập số tự nhiên m: \"))\nn = int(input(\"Nhập số tự nhiên n: \"))\nprint(\"UCLN của 2 số trên là:\", UCLN(m,n))", vao: "24\n36" }],
          [{ py: "def UCLN(m,n):\n    while m != n:\n        if m < n:\n            n = n - m\n        else:\n            m = m - n\n    return m\n\n# Chương trình chính (cách của SGK: một dòng, dấu phẩy)\ns = input(\"Nhập hai số tự nhiên, cách nhau bởi dấu phẩy: \")\nA = s.split(\",\")\nprint(\"UCLN:\", UCLN(int(A[0]), int(A[1])))", vao: "24,36" }]
        ] },
        { py: "def change(ho_ten, c):\n    if c == 0:\n        ho_ten = ho_ten.upper()\n    else:\n        ho_ten = ho_ten.lower()\n    return ho_ten\n\nprint(change(\"Nguyễn Văn An\", 0))\nprint(change(\"Nguyễn Văn An\", 1))" }
      ],
      giang: [
        ["Run the cells. The GCD of 24 and 36 is 12. The name is printed in capital letters, then in small letters.", "Chạy các ô. ƯCLN của 24 và 36 là 12. Họ tên được in chữ hoa rồi chữ thường."],
        ["Try your own name in the last cell.", "Thử với họ tên của em ở ô cuối."]
      ],
      hoiGV: [["Enter 7,5 in the middle cell. What is the GCD?", "Nhập 7,5 ở ô giữa. ƯCLN là bao nhiêu?", "1 – 7 and 5 are coprime (nguyên tố cùng nhau)."]],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]],
      meo: "Không nhập 0 vào ô ƯCLN: thuật toán trừ liên tiếp sẽ lặp mãi (phải bấm dừng/tải lại trang)."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python functions.\nMy code: def f(a,b,c): return a+b+c\nThen I call f(1,2) and get \"TypeError: missing 1 required\npositional argument\". Explain the words \"parameter\" and\n\"argument\" with my example. Do not rewrite my program." },
        { ds: [
          { vi: "Nhờ AI giải thích lỗi và thuật ngữ, rồi tự sửa (ở đây: gọi hàm phải có đủ 3 đối số).", en: "Ask AI to explain the error and the terms, then fix it yourself (here: the call needs all 3 arguments)." },
          { vi: "Nhờ AI gợi ý cách chia bài toán lớn thành các hàm nhỏ, nhưng tự viết từng hàm.", en: "Ask AI how to split a big problem into small functions, but write each function yourself." },
          { vi: "Luôn tự chạy lại với vài bộ dữ liệu để kiểm tra: AI có thể trả lời sai. Không đưa thông tin cá nhân vào câu hỏi.", en: "Always test the code again with a few inputs: AI can be wrong. Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can explain errors and new words, but we must think and check by ourselves.", "AI có thể giải thích lỗi và từ mới, nhưng ta phải tự suy nghĩ và kiểm tra."],
        ["Ask AI for an explanation or a hint, not for the full answer.", "Nhờ AI giải thích hoặc gợi ý, không nhờ AI làm thay."]
      ],
      hoiGV: [
        ["In this prompt, which are the parameters and which are the arguments?", "Trong câu hỏi này, đâu là tham số, đâu là đối số?", "a, b, c are parameters; 1 and 2 are arguments."],
        ["Why should we run the code again after AI answers?", "Vì sao phải tự chạy lại mã sau khi AI trả lời?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["hint", "/hɪnt/", "gợi ý"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ và cho học sinh chạy lỗi ở ô “Thử ngay 1”."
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
            ["parameter", "tham số"],
            ["argument", "đối số"],
            ["function call", "lời gọi hàm"],
            ["subprogram", "chương trình con"],
            ["main program", "chương trình chính"],
            ["return", "trả lại"],
            ["separator", "kí tự tách"],
            ["prime number", "số nguyên tố"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is the difference between a parameter and an argument?", "Tham số và đối số khác nhau thế nào?", "A parameter is in the definition; an argument is the value in the call (tham số ở định nghĩa, đối số ở lời gọi)."]],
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
            { cau: { vi: "Trong def h(x, y, z):, hàm h có bao nhiêu tham số?", en: "In def h(x, y, z):, how many parameters does h have?" },
              chon: ["1", "2", "3", "0"], dung: 2,
              dap: { vi: "3 tham số: x, y, z.", en: "3 parameters: x, y and z." } },
            { cau: { vi: "Trong lời gọi f(10, x, y), 10, x, y được gọi là gì?", en: "In the call f(10, x, y), what are 10, x and y called?" },
              chon: ["Tham số / parameters", "Đối số / arguments", "Biến cục bộ / local variables", "Từ khóa / keywords"], dung: 1,
              dap: { vi: "Đối số – giá trị truyền vào khi gọi hàm.", en: "Arguments – the values passed in when we call the function." } },
            { cau: { vi: "def f(a,b): return a + 2*b. f(1, 3) bằng bao nhiêu?", en: "def f(a,b): return a + 2*b. What is f(1, 3)?" },
              chon: ["7", "8", "5", "9"], dung: 0,
              dap: { vi: "1 + 2 × 3 = 7.", en: "1 + 2 × 3 = 7." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Nêu một lợi ích của chương trình con.", en: "Give one benefit of subprograms." },
              dap: { vi: "Giảm số câu lệnh; chương trình rõ ràng, dễ hiểu; dễ nâng cấp, sửa chữa; làm việc nhóm.", en: "Fewer statements; a clear, easy-to-read program; easy to upgrade and edit; teamwork." } },
            { cau: { vi: "\"Hà Nội mùa thu\".split() có bao nhiêu phần tử?", en: "How many items does \"Hà Nội mùa thu\".split() have?" },
              chon: ["1", "3", "4", "14"], dung: 2,
              dap: { vi: "4 từ: Hà, Nội, mùa, thu.", en: "4 words: Hà, Nội, mùa, thu." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: def f(a, b):", en: "Read this line aloud in English: def f(a, b):" },
              dap: { vi: "“Def f, a, b, colon” – định nghĩa hàm f với hai tham số a, b.", en: "“Def f of a and b, colon” – it defines the function f with two parameters, a and b." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "def g(n): return n%2 == 0. g(7) trả lại gì?", en: "def g(n): return n%2 == 0. What does g(7) return?" },
              chon: ["True", "False", "0", "7"], dung: 1,
              dap: { vi: "7 % 2 = 1, khác 0 nên False.", en: "7 % 2 = 1, not 0, so False." } },
            { cau: { vi: "Gọi f(a, b) khi a, b chưa có giá trị thì Python báo lỗi gì?", en: "If we call f(a, b) and a, b have no values, what error does Python give?" },
              chon: ["SyntaxError", "NameError", "TypeError", "Không lỗi / No error"], dung: 1,
              dap: { vi: "NameError: name 'a' is not defined.", en: "NameError: name 'a' is not defined." } },
            { cau: { vi: "merge_str(\"ab\", \"xyz\") trả lại xâu nào?", en: "What string does merge_str(\"ab\", \"xyz\") return?" },
              chon: ["\"axbyz\"", "\"abxyz\"", "\"xaybz\"", "\"axby\""], dung: 0,
              dap: { vi: "a x b y rồi thêm phần còn lại z: \"axbyz\".", en: "a x b y, then the rest z: \"axbyz\"." } },
            { cau: { vi: "Vì sao trong (a+b)**c cần dấu ngoặc?", en: "Why do we need brackets in (a+b)**c?" },
              dap: { vi: "Vì ** được tính trước +; không có ngoặc thì a+b**c = a + (b**c).", en: "Because ** is done before +; without brackets, a+b**c means a + (b**c)." } }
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
            { vi: "Tham số được viết trong dòng `def` khi định nghĩa hàm.", en: "Parameters are written in the `def` line when we define a function.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Đối số là tên biến viết trong dòng `def`.", en: "Arguments are the variable names in the `def` line.", dung: false,
              giai: { vi: "Sai. Đối số là giá trị truyền vào khi GỌI hàm.", en: "False. Arguments are the values passed in when we CALL the function." } },
            { vi: "Hàm có 2 tham số có thể gọi với 3 đối số.", en: "A function with 2 parameters can be called with 3 arguments.", dung: false,
              giai: { vi: "Sai. Số đối số phải bằng số tham số, nếu không sẽ báo TypeError.", en: "False. The number of arguments must equal the number of parameters, or we get a TypeError." } },
            { vi: "Đối số có thể là một giá trị cụ thể hoặc một biến đã có giá trị.", en: "An argument can be a specific value or a variable that already has a value.", dung: true,
              giai: { vi: "Đúng, ví dụ f(10, x, y).", en: "True, for example f(10, x, y)." } },
            { vi: "Dòng `def f(a,b,c)` không có dấu hai chấm vẫn chạy được.", en: "The line `def f(a,b,c)` without a colon still works.", dung: false,
              giai: { vi: "Sai. Thiếu dấu “:” Python báo SyntaxError.", en: "False. Without the colon, Python gives a SyntaxError." } },
            { vi: "Một hàm có thể được gọi nhiều lần với các đối số khác nhau.", en: "A function can be called many times with different arguments.", dung: true,
              giai: { vi: "Đúng, ví dụ tongduong(A) và tongduong(B).", en: "True, for example tongduong(A) and tongduong(B)." } },
            { vi: "`\"a b c\".split()` trả lại danh sách có 3 phần tử.", en: "`\"a b c\".split()` returns a list with 3 items.", dung: true,
              giai: { vi: "Đúng: ['a', 'b', 'c'].", en: "True: ['a', 'b', 'c']." } },
            { vi: "Dùng chương trình con làm chương trình dài hơn và khó sửa hơn.", en: "Using subprograms makes a program longer and harder to edit.", dung: false,
              giai: { vi: "Sai. Chương trình con giúp chương trình gọn, rõ ràng, dễ sửa.", en: "False. Subprograms make a program shorter, clearer and easier to edit." } }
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
      meo: "Cả lớp cùng chơi: đếm số bạn chọn đúng/sai, bấm theo ý kiến số đông. Với câu sai, hỏi học sinh sửa lại cho đúng (bằng tiếng Việt hoặc tiếng Anh). Tùy thời gian, thầy/cô chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Tham số: tên ghi trong ngoặc khi định nghĩa hàm (def), dùng như biến trong hàm.", en: "Parameters: the names in brackets when we define a function (def); they are used like variables inside it." },
          { vi: "Đối số: giá trị (số cụ thể, biến đã có giá trị, biểu thức) truyền vào khi gọi hàm.", en: "Arguments: the values (numbers, variables with values, expressions) passed in when we call a function." },
          { vi: "Số đối số phải bằng số tham số; biến chưa có giá trị không dùng làm đối số được.", en: "The number of arguments must equal the number of parameters; a variable with no value cannot be an argument." },
          { vi: "Chương trình con: viết một lần, gọi nhiều lần; chương trình gọn, rõ ràng, dễ sửa, dễ nâng cấp.", en: "Subprograms: write once, call many times; the program is short, clear, and easy to edit and upgrade." }
        ] },
        { ma: "def f(x, y):\n    return x - y\n\na = 10\nprint(f(a, 4) + f(4, a))" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "0", en: "0" }, { vi: "12", en: "12" }, { vi: "-12", en: "-12" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 0,
          giai: { vi: "f(10, 4) = 6, f(4, 10) = -6, tổng bằng 0. Thứ tự đối số quyết định giá trị của x và y.", en: "f(10, 4) = 6 and f(4, 10) = -6, so the sum is 0. The order of the arguments decides the values of x and y." }
        } },
        { p: { vi: "Về nhà: làm Luyện tập, Vận dụng trên máy và đọc trước Bài 28: Phạm vi của biến.", en: "Homework: do the Exercises and Applications on the computer and read Lesson 28: Variable scope." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["Does the order of the arguments matter?", "Thứ tự các đối số có quan trọng không?", "Yes: the first argument goes to the first parameter, and so on (có: đối số thứ nhất truyền cho tham số thứ nhất…)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 30. Cảm ơn ===== */
    {
      ppt: 30, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "parameter",
              "/pəˈræmɪtə(r)/",
              "tham số"
            ],
            [
              "argument",
              "/ˈɑːɡjumənt/",
              "đối số"
            ],
            [
              "pass",
              "/pɑːs/",
              "truyền (giá trị)"
            ],
            [
              "declare",
              "/dɪˈkleə(r)/",
              "khai báo"
            ],
            [
              "main program",
              "/meɪn ˈprəʊɡræm/",
              "chương trình chính"
            ],
            [
              "benefit",
              "/ˈbenɪfɪt/",
              "lợi ích"
            ],
            [
              "reuse",
              "/ˌriːˈjuːz/",
              "dùng lại"
            ],
            [
              "separator",
              "/ˈsepəreɪtə(r)/",
              "kí tự phân tách"
            ],
            [
              "merge",
              "/mɜːdʒ/",
              "trộn, ghép"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "parameter",
        "/pəˈræmɪtə(r)/",
        "tham số"
      ],
      [
        "argument",
        "/ˈɑːɡjumənt/",
        "đối số"
      ],
      [
        "pass",
        "/pɑːs/",
        "truyền (giá trị)"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: parameter.",
        "Các em nghe và nhắc lại: parameter."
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
          "vi": "Phiếu từ vựng và Worksheet 27 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 27 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, phân biệt tham số và đối số bằng tiếng Anh, ô “Try it” và Worksheet 27. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “a is a parameter; 5 is an argument”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, telling parameters and arguments apart in English, the “Try it” cells and Worksheet 27. Beginner classes: Level 1 – only the word list and the frame “a is a parameter; 5 is an argument”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "parameter",
          "am": "/pəˈræmɪtə(r)/",
          "nghia": "tham số",
          "cau": "a and b are the parameters of f(a, b)."
        },
        {
          "tu": "argument",
          "am": "/ˈɑːɡjumənt/",
          "nghia": "đối số",
          "cau": "In f(3, 5), 3 and 5 are the arguments."
        },
        {
          "tu": "pass",
          "am": "/pɑːs/",
          "nghia": "truyền (giá trị)",
          "cau": "We pass the value 10 to the function."
        },
        {
          "tu": "declare",
          "am": "/dɪˈkleə(r)/",
          "nghia": "khai báo",
          "cau": "Parameters are declared in the def line."
        },
        {
          "tu": "main program",
          "am": "/meɪn ˈprəʊɡræm/",
          "nghia": "chương trình chính",
          "cau": "The main program calls the functions."
        },
        {
          "tu": "benefit",
          "am": "/ˈbenɪfɪt/",
          "nghia": "lợi ích",
          "cau": "One benefit of subprograms is reuse."
        },
        {
          "tu": "reuse",
          "am": "/ˌriːˈjuːz/",
          "nghia": "dùng lại",
          "cau": "We can reuse the function in other programs."
        },
        {
          "tu": "separator",
          "am": "/ˈsepəreɪtə(r)/",
          "nghia": "kí tự phân tách",
          "cau": "The function f_dem(msg, sep) uses sep as the separator."
        },
        {
          "tu": "merge",
          "am": "/mɜːdʒ/",
          "nghia": "trộn, ghép",
          "cau": "merge_str(s1, s2) merges two strings."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Phân biệt",
              "en": "Telling apart"
            },
            "mau": [
              "a is a parameter because it is in the definition.",
              "5 is an argument because it is in the function call."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả hàm",
              "en": "Describing a function"
            },
            "mau": [
              "The function f_sum(A, b) takes a list and a number.",
              "It returns the sum of the elements greater than b."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu lợi ích",
              "en": "Giving benefits"
            },
            "mau": [
              "Subprograms make programs easier to read and fix.",
              "A team can write different functions at the same time."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "Python shows a TypeError because the call has too few arguments.",
              "The variable x is not defined, so the argument causes an error."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi phân biệt tham số với đối số, mô tả hàm nhận gì và trả về gì, và nêu lợi ích của chương trình con.",
          "en": "Students use English when they tell parameters from arguments, describe what functions take and return, and give the benefits of subprograms."
        }
      },
      "c4": {
        "content": {
          "vi": "Tham số và đối số; truyền giá trị; đối số có thể là giá trị, biến, biểu thức; lợi ích của chương trình con; hàm in số nguyên tố, tổng số dương, đếm chia hết cho 5, f_sum, f_dem, merge_str, power, ƯCLN, change.",
          "en": "Parameters and arguments; passing values; arguments as values, variables, expressions; benefits of subprograms; functions for primes, positive sums, multiples of 5, f_sum, f_dem, merge_str, power, GCD, change."
        },
        "communication": {
          "vi": "Phân biệt, mô tả hàm, nêu lợi ích, giải thích lỗi.",
          "en": "Tell apart, describe functions, give benefits, explain errors."
        },
        "cognition": {
          "vi": "Chia chương trình thành hàm; thiết kế danh sách tham số.",
          "en": "Break programs into functions; design parameter lists."
        },
        "culture": {
          "vi": "Làm việc nhóm: mỗi bạn viết một hàm; dùng AI để xin gợi ý.",
          "en": "Teamwork: each student writes one function; ask AI for hints."
        }
      },
      "phieu": {
        "tomTat": [
          "Parameters are the names in the function definition: def f(a, b). Arguments are the values passed in the call: f(3, 5).",
          "When a function is called, each argument's value is passed to the matching parameter.",
          "An argument can be a value, a variable or an expression, but it must have a value when the function is called.",
          "Subprograms help reuse code, make programs clearer, easier to fix and upgrade, and allow teamwork.",
          "A main program can call many functions, each solving one part of the problem."
        ],
        "viDu": {
          "de": "Write a function that counts the numbers from m to n that are divisible by 5.",
          "buoc": [
            "Step 1 – def dem5(m, n): c = 0",
            "Step 2 – for i in range(m, n + 1): if i % 5 == 0: c = c + 1",
            "Step 3 – return c. Call: print(dem5(1, 20)) → 4."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "In def area(w, h): … and the call area(3, 4), which are the arguments?",
            "chon": [
              "w and h",
              "3 and 4",
              "area",
              "w, h, 3 and 4"
            ],
            "dung": 1,
            "dap": "B. 3 and 4."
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
                "argument",
                "đối số"
              ],
              [
                "main program",
                "chương trình chính"
              ],
              [
                "reuse",
                "dùng lại"
              ]
            ],
            "dap": "1 – tham số; 2 – đối số; 3 – chương trình chính; 4 – dùng lại."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "An argument can be an expression like x + 1.",
                "dung": true
              },
              {
                "en": "The number of arguments can be different from the number of parameters (with no default values).",
                "dung": false
              },
              {
                "en": "Subprograms make teamwork easier.",
                "dung": true
              },
              {
                "en": "Parameters are written in the function call.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "def power(a, b, c): return (a + b) ** c. power(1, 2, 2) returns ______.",
            "dap": "9."
          },
          {
            "loai": "giaiThich",
            "de": "Give two benefits of using subprograms. Write in English.",
            "dap": "Example: We can reuse a subprogram many times, so the program is shorter. Different people can write different subprograms at the same time."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 27 (Tham số của hàm)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Phân biệt được tham số và đối số; hiểu cách truyền giá trị.",
            "en": "Tells parameters and arguments apart; understands passing values."
          },
          {
            "vi": "Nêu được lợi ích của chương trình con.",
            "en": "Names the benefits of subprograms."
          },
          {
            "vi": "Viết được hàm nhiều tham số làm việc với số, danh sách, xâu.",
            "en": "Writes functions with several parameters for numbers, lists and strings."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: parameter, argument, pass, main program, reuse, benefit.",
            "en": "Uses the key words correctly: parameter, argument, pass, main program, reuse, benefit."
          },
          {
            "vi": "Mô tả hàm bằng “The function … takes … and returns …”.",
            "en": "Describes a function with “The function … takes … and returns …”."
          }
        ],
        "exit": [
          {
            "vi": "Trong def f(x): … và f(7), chỉ ra tham số và đối số.",
            "en": "In def f(x): … and f(7), name the parameter and the argument."
          },
          {
            "vi": "Nêu một lợi ích của chương trình con bằng tiếng Anh.",
            "en": "Give one benefit of subprograms in English."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, tham số hay đối số?",
          "en": "Warm-up: objectives, key words, crossword, parameter or argument?"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng.",
          "en": "Know the objectives; meet the key words."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; warm-up; outline."
        },
        "sanPham": {
          "vi": "HS đoán tham số, đối số trong ví dụ.",
          "en": "Ss guess the parameters and arguments in an example."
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
            "vi": "GV giới thiệu nội dung (slide 6).",
            "en": "T shows the outline (slide 6).",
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
          "vi": "Hình thành kiến thức 1: tham số và đối số",
          "en": "New knowledge 1: parameters and arguments"
        },
        "slide": [
          7,
          12
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Phân biệt tham số và đối số; hiểu đối số có thể là gì.",
          "en": "Tell parameters and arguments apart; know what an argument can be."
        },
        "noiDung": {
          "vi": "Tham số và đối số; khái niệm; đối số có thể là gì; thử trên web; đáp án câu hỏi SGK; câu hỏi nhanh 1.",
          "en": "Parameters and arguments; definitions; what an argument can be; try it; textbook answers; Quick check 1."
        },
        "sanPham": {
          "vi": "Bảng phân biệt tham số, đối số.",
          "en": "A table telling parameters and arguments apart."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 7–9.",
            "en": "T presents slides 7–9.",
            "noi": [
              [
                "Parameters are in the definition; arguments are in the call.",
                "Tham số ở dòng định nghĩa; đối số ở lời gọi hàm."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 10), đối chiếu đáp án (slide 11).",
            "en": "Ss run the cell (slide 10) and check the answers (slide 11).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 1 (slide 12).",
            "en": "Ss do Quick check 1 (slide 12).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: số đối số phải khớp số tham số.",
            "en": "T concludes: the number of arguments must match the parameters.",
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
          "vi": "Hình thành kiến thức 2: lợi ích và ví dụ chương trình con",
          "en": "New knowledge 2: benefits and examples of subprograms"
        },
        "slide": [
          13,
          25
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu lợi ích của chương trình con; viết hàm có tham số giải bài toán.",
          "en": "Name the benefits of subprograms; write functions with parameters to solve problems."
        },
        "noiDung": {
          "vi": "Bài toán danh sách lớp; mở rộng đếm tên Hương; thử trên web; lợi ích; ví dụ 1–2; thử; câu hỏi 1–2 và làm mẫu; câu hỏi nhanh 2.",
          "en": "The class-list problem; counting students named Hương; try it; benefits; Examples 1–2; try it; Questions 1–2 with demos; Quick check 2."
        },
        "sanPham": {
          "vi": "Hàm in số nguyên tố từ m đến n; hàm đếm số chia hết cho 5.",
          "en": "Functions for primes from m to n and multiples of 5."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 14–19).",
            "en": "T presents and demonstrates (slides 14–19).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 16, 20); làm câu hỏi 1–2 (slide 21, 23).",
            "en": "Ss run the cells (slides 16, 20) and do Questions 1–2 (slides 21, 23).",
            "noi": [
              [
                "Write one function for each part of the problem.",
                "Viết mỗi phần của bài toán thành một hàm."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS so với làm mẫu (slide 22, 24); câu hỏi nhanh 2 (slide 25).",
            "en": "Ss compare with the demos (slides 22, 24) and do Quick check 2 (slide 25).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt bốn lợi ích của chương trình con.",
            "en": "T sums up four benefits of subprograms.",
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
          "vi": "Thực hành: f_sum, f_dem, merge_str",
          "en": "Hands-on practice: f_sum, f_dem, merge_str"
        },
        "slide": [
          26,
          30
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết hàm nhiều tham số với danh sách, xâu.",
          "en": "Write functions with several parameters for lists and strings."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–3 và làm mẫu; chạy trên web.",
          "en": "Tasks 1–3 with demos; run on the web."
        },
        "sanPham": {
          "vi": "Ba hàm chạy đúng.",
          "en": "Three functions that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 27–29).",
            "en": "T sets the tasks (slides 27–29).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy trên web (slide 30).",
            "en": "Ss write and run on the web (slide 30).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS mô tả hàm: “f_sum takes a list and a number and returns …”.",
            "en": "Ss describe: “f_sum takes a list and a number and returns …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt cách đặt tên tham số có nghĩa.",
            "en": "T concludes: give parameters meaningful names.",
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
          31,
          41
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết hàm power, tổng hai số trên một dòng, ƯCLN, change; dùng AI có trách nhiệm.",
          "en": "Write power, the sum of two numbers on one line, GCD and change; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1–2 và làm mẫu; chạy đáp án; vận dụng 1–2 và làm mẫu; thử ngay; dùng AI khi học lập trình.",
          "en": "Exercises 1–2 with demos; running answers; Applications 1–2 with demos; try it now; using AI when learning to code."
        },
        "sanPham": {
          "vi": "Lời giải và chương trình vận dụng.",
          "en": "Solutions and application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 31, 33), vận dụng (slide 36, 38).",
            "en": "T sets the exercises (slides 31, 33) and applications (slides 36, 38).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 35, 40).",
            "en": "Ss solve and run checks (slides 35, 40).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày, so với làm mẫu (slide 32, 34, 37, 39).",
            "en": "Ss present and compare with the demos (slides 32, 34, 37, 39).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc hỏi AI gợi ý, không chép lời giải (slide 41).",
            "en": "T concludes; ask AI for hints, not full solutions (slide 41).",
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
          42,
          46
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 27; chuẩn bị Bài 28.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 27; preparing Lesson 28."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 42–44), chiếu tổng kết (slide 45).",
            "en": "T runs the games (slides 42–44) and shows the summary (slide 45).",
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
            "vi": "GV nhận xét, giao Worksheet 27, dặn chuẩn bị Bài 28 (slide 46).",
            "en": "T comments, sets Worksheet 27 and asks Ss to prepare Lesson 28 (slide 46).",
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
