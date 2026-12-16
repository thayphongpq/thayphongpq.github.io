/* Bài giảng song ngữ – Tin học 10 – Bài 28. Phạm vi của biến
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai28",
  pptx: "tin10-bai28/",
  tieuDe: { vi: "Bài 28. Phạm vi của biến", en: "Lesson 28. Variable scope" },

  dich: {
    "BÀI 28:": "LESSON 28:",
    "PHẠM VI CỦA BIẾN": "VARIABLE SCOPE",
    "MỤC TIÊU": "OBJECTIVES",
    "Phạm vi hoạt động của biến trong chương trình và hàm.": "The scope of variables in a program and in a function.",
    "Kiểm tra một số có là số nguyên tố không": "Check whether a number is prime",
    "n=int(input(\"Nhập số tự nhiên n: \"))": "n=int(input(\"Enter a natural number n: \"))",
    "Chương trình chính": "Main program",
    "Biến của hàm prime": "Variables of the function prime",
    "Biến của chương trình chính": "Variables of the main program",
    "Biến có tác dụng trong hàm": "Variables that work inside the function",
    "Biến có tác dụng ngoài hàm": "Variables that work outside the function",
    "Biến khai báo trong hàm": "Variables declared inside a function",
    "Biến địa phương": "Local variables",
    "Biến cục bộ": "Local variables",
    "Biến khai báo ngoài hàm": "Variables declared outside a function",
    "Biến tổng thể": "Global variables",
    "PHẠM VI CỦA BIẾN KHAI BÁO TRONG HÀM 1": "SCOPE OF VARIABLES DECLARED INSIDE A FUNCTION 1",
    "PHẠM VI CỦA BIẾN KHAI BÁO NGOÀI HÀM 2": "SCOPE OF VARIABLES DECLARED OUTSIDE A FUNCTION 2",
    "báo lỗi": "error",
    "\uF0E0báo lỗi": "→ error",
    "Biến khai báo bên trong hàm chỉ được sử dụng trong hàm, không có tác dụng bên ngoài hàm.": "A variable declared inside a function can only be used inside that function; it does not work outside the function.",
    "1. Giá trị của a và b vẫn không thay đổi sau khi thực hiện các lệnh ở cả 2 câu a) và b) vì a, b là các biến ngoài hàm nên sẽ không bị ảnh hưởng bởi các thay đổi bên trong hàm.": "1. The values of a and b do not change after the commands in both a) and b), because a and b are variables outside the function, so the changes inside the function do not affect them.",
    "Đáp án: a=1, b=2": "Answer: a=1, b=2",
    "2. Có thể khai báo một biến bên trong hàm trùng tên với biến đã khai báo trước đó bên ngoài hàm.": "2. Yes, we can declare a variable inside a function with the same name as a variable already declared outside the function.",
    "Biến khai báo bên ngoài hàm: trong hàm chỉ đọc được, lệnh gán trong hàm không làm thay đổi biến đó": "A variable declared outside a function: inside the function we can only read it; an assignment inside the function does not change it",
    "Bên trong hàm có thể sử dụng giá trị của biến đã khai báo trước đó ở ngoài hàm nếu trong hàm không khai báo biến đó": "Inside a function, we can use the value of a variable declared earlier outside the function, if the function does not declare that variable itself",
    "Muốn biến ngoài hàm có tác dụng ở trong hàm cần khai báo lại biến đó trong hàm với từ khóa global": "To make a variable outside the function work inside the function, declare it again inside the function with the keyword global",
    "Kết quả in ra số 16": "The program prints 16",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "Nhiệm vụ 1. Viết hàm với đầu vào là danh sách A chứa các số và số thực x. Hàm trả lại một danh sách kết quả B từ danh sách A bằng cách chỉ giữ lại các phần tử lớn hơn hoặc bằng x.": "Task 1. Write a function whose inputs are a list of numbers A and a real number x. The function returns a result list B made from A by keeping only the elements greater than or equal to x.",
    "Nhiệm vụ 2. Viết hàm với đầu vào là xâu kí tự Str và số c, đầu ra là danh sách các từ được tách ra từ xâu Str nhưng đã được chuyển thành chữ in hoa hoặc chữ in thường, hoặc chỉ chuyển kí tự đầu các từ thành chữ in hoa tùy thuộc vào tham số đầu vào c.": "Task 2. Write a function whose inputs are a string Str and a number c. The output is the list of words split from Str, changed to capital letters, to small letters, or with only the first letter of each word in capitals, depending on the input parameter c.",
    "“Chúc mừng năm mới”": "“Chúc mừng năm mới” (Happy New Year)",
    "CHÚC MỪNG NĂM MỚI": "HAPPY NEW YEAR",
    "chúc mừng năm mới": "happy new year",
    "Chúc Mừng Năm Mới": "Happy New Year",
    "Chúc mừng năm mới": "Happy new year",
    "Nhiệm vụ 3. Viết chương trình yêu cầu thực hiện lần lượt các việc sau, mỗi việc cần được thực hiện bởi một hàm.": "Task 3. Write a program that does the following jobs in order; each job must be done by a function.",
    "1. Nhập từ bàn phím một dãy các số nguyên, mỗi số cách nhau bởi dấu cách. Chuyển các số này vào danh sách A và in danh sách A ra màn hình.": "1. Enter a sequence of integers from the keyboard, separated by spaces. Put the numbers into a list A and print A on the screen.",
    "s=input(\"Nhập các số nguyên cách nhau bởi dấu cách: \")": "s=input(\"Enter integers separated by spaces: \")",
    "2. Trích từ danh sách A ra một danh sách B gồm các phần tử lớn hơn 0. In danh sách B ra màn hình.": "2. From list A, extract a list B of the elements greater than 0. Print B on the screen.",
    "3. Trích từ danh sách A ra một danh sách C gồm các phần tử nhỏ hơn 0. In danh sách C ra màn hình.": "3. From list A, extract a list C of the elements less than 0. Print C on the screen.",
    "Chương trình chính:": "Main program:",
    "print(\"Danh sách A: \", A)": "print(\"List A: \", A)",
    "print(\"Danh sách B: \", B)": "print(\"List B: \", B)",
    "print(\"Danh sách C: \", C)": "print(\"List C: \", C)",
    "Danh sách A: [5, 4, -3, 8, -7, 11, -20]": "List A: [5, 4, -3, 8, -7, 11, -20]",
    "Danh sách B: [5, 4, 8, 11]": "List B: [5, 4, 8, 11]",
    "Danh sách C: [-3, -7, -20]": "List C: [-3, -7, -20]",
    "LUYỆN TẬP": "EXERCISES",
    "sList=[\"Xuân\", \"Hạ\", \"Thu\", \"Đông\"]": "sList=[\"Xuân\", \"Hạ\", \"Thu\", \"Đông\"] (spring, summer, autumn, winter)",
    "x=\"Xuân\": cList=[\"X\"]": "x=\"Xuân\": cList=[\"X\"]",
    "x=\"Hạ\": cList=[\"X\", \"H\"]": "x=\"Hạ\": cList=[\"X\", \"H\"]",
    "x=\"Đông\": cList=[\"X\", \"H\", \"T\", \"Đ\"]": "x=\"Đông\": cList=[\"X\", \"H\", \"T\", \"Đ\"]",
    "  cList=[\"X\", \"H\", \"T\", \"Đ\"]": "→ cList=[\"X\", \"H\", \"T\", \"Đ\"]",
    "VẬN DỤNG": "APPLICATION",
    "msg=input(\"Nhập ngày, tháng, năm cách nhau bởi dấu cách: \")": "msg=input(\"Enter the day, month and year separated by spaces: \")",
    "print(\"Ngày tháng năm trên là hợp lệ.\")": "print(\"This date is valid.\")",
    "print(\"Ngày tháng năm trên không hợp lệ.\")": "print(\"This date is not valid.\")"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 28: variable scope.", "Hôm nay chúng ta học Bài 28: Phạm vi của biến."],
        ["The scope of a variable is the part of the program where we can use it.", "Phạm vi của biến là phần chương trình mà ta dùng được biến đó."]
      ],
      lenh: [
        ["Open your textbooks to page 136, please.", "Các em mở sách trang 136."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["scope", "/skəʊp/", "phạm vi"], ["variable", "/ˈveəriəbl/", "biến"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objective of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will learn where a variable works: inside a function, or in the main program.", "Ta học biến có tác dụng ở đâu: bên trong hàm hay trong chương trình chính."]
      ],
      hoiGV: [["Who can read the objective aloud?", "Em nào đọc to mục tiêu?", "The scope of variables in a program and in a function."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["inside", "/ɪnˈsaɪd/", "bên trong"], ["outside", "/ˌaʊtˈsaɪd/", "bên ngoài"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "SCOPE",
          hang: [
            { dap: "STRING", vt: 0, goiY: { vi: "Kiểu dữ liệu xâu kí tự trong tiếng Anh, ví dụ \"Hello\".", en: "The data type for text, for example \"Hello\"." } },
            { dap: "FUNCTION", vt: 3, goiY: { vi: "Chương trình con trong Python được gọi là …", en: "In Python, a subprogram is called a …" } },
            { dap: "FOR", vt: 1, goiY: { vi: "Lệnh lặp với số lần lặp biết trước.", en: "The loop with a known number of repetitions." } },
            { dap: "PARAMETER", vt: 0, goiY: { vi: "Tên ghi trong ngoặc ở dòng def, dùng như biến trong hàm (Bài 27).", en: "A name in brackets in the def line, used like a variable in the function (Lesson 27)." } },
            { dap: "DEF", vt: 1, goiY: { vi: "Từ khóa bắt đầu dòng định nghĩa hàm.", en: "The keyword at the start of a function definition." } }
          ],
          loiKet: { vi: "SCOPE – phạm vi! Hôm nay ta học phạm vi của biến: biến có tác dụng ở đâu trong chương trình.", en: "SCOPE! Today we learn variable scope: where a variable works in a program." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["The rows are words from our lessons about Python and functions.", "Các hàng ngang là từ trong các bài về Python và hàm."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "P-A-R-A-M-E-T-E-R…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "SCOPE – the area where something works (phạm vi)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại Bài 26–27 (hàm, def, tham số) và dẫn vào bài: từ khóa SCOPE (phạm vi). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ---- Thêm: khởi động SGK ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: biến dùng được ở đâu?", en: "Warm-up: where can we use a variable?" },
      khoi: [
        { ds: [
          { vi: "1. Một biến được định nghĩa trong chương trình chính (bên ngoài các hàm) thì sẽ được sử dụng như thế nào bên trong các hàm?", en: "1. A variable is defined in the main program (outside all functions). How can it be used inside the functions?" },
          { vi: "2. Một biến được khai báo bên trong một hàm thì có sử dụng được ở bên ngoài hàm đó hay không?", en: "2. A variable is declared inside a function. Can we use it outside that function?" }
        ] },
        { p: { vi: "Hãy đoán trước. Cuối bài ta kiểm tra lại câu trả lời.", en: "Make a guess now. We will check your answers at the end of the lesson." } }
      ],
      giang: [
        ["Think about these two questions from the textbook.", "Các em suy nghĩ hai câu hỏi trong sách."],
        ["Just guess. This lesson will help you find the answers.", "Cứ đoán thử. Bài học hôm nay sẽ giúp các em tìm câu trả lời."]
      ],
      hoiGV: [
        ["Can a function use a variable from the main program?", "Hàm có dùng được biến của chương trình chính không?", "It can read its value, but it cannot change it without global (đọc được, không gán lại được nếu không có global)."],
        ["Can the main program use a variable made inside a function?", "Chương trình chính có dùng được biến tạo trong hàm không?", "No – NameError (không, báo lỗi NameError)."]
      ],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh trong một phút."]],
      tu: [["main program", "/meɪn ˈprəʊɡræm/", "chương trình chính"], ["declare", "/dɪˈkleə(r)/", "khai báo"]],
      meo: "Đây là phần Khởi động SGK (tr. 136). Ghi đáp án đoán của học sinh lên góc bảng, cuối bài so lại."
    },

    /* ===== 3. Biến của hàm và của chương trình chính ===== */
    {
      ppt: 3, tieu: { vi: "Biến của hàm prime và của chương trình chính", en: "Variables of prime and of the main program" },
      giang: [
        ["Here is the prime program from Lesson 27. Let's find all the variables.", "Đây là chương trình prime ở Bài 27. Cùng tìm tất cả các biến."],
        ["C and k are created inside the function prime. They are variables of the function.", "C và k được tạo bên trong hàm prime: đó là biến của hàm."],
        ["n and i are in the main program. They are variables of the main program.", "n và i nằm trong chương trình chính: đó là biến của chương trình chính."]
      ],
      hoiGV: [
        ["Where is the variable C created?", "Biến C được tạo ở đâu?", "Inside the function prime (bên trong hàm prime)."],
        ["Which variables belong to the main program?", "Những biến nào thuộc chương trình chính?", "n and i."]
      ],
      tu: [["belong to", "/bɪˈlɒŋ tuː/", "thuộc về"], ["prime number", "/praɪm ˈnʌmbə(r)/", "số nguyên tố"]],
      meo: "Đã sửa trên trang web: “def prime(n)” → “def prime(n):” (thêm dấu hai chấm); các dòng input/print dùng nháy cong (“ “) → nháy thẳng. Thầy nên sửa cả trong PowerPoint gốc. Lưu ý: n còn là tham số của hàm prime (cũng là biến cục bộ của hàm, khác n của chương trình chính) – có thể hỏi thêm học sinh giỏi."
    },

    /* ===== 4. Biến cục bộ, biến tổng thể ===== */
    {
      ppt: 4, tieu: { vi: "Biến cục bộ và biến tổng thể", en: "Local and global variables" },
      giang: [
        ["Variables declared inside a function work only inside the function. We call them local variables.", "Biến khai báo trong hàm chỉ có tác dụng trong hàm. Ta gọi là biến địa phương, hay biến cục bộ."],
        ["Variables declared outside the functions work in the main program. We call them global variables.", "Biến khai báo ngoài hàm có tác dụng trong chương trình chính. Ta gọi là biến tổng thể."]
      ],
      hoiGV: [
        ["Is C a local or a global variable?", "C là biến cục bộ hay biến tổng thể?", "Local (cục bộ)."],
        ["Is i a local or a global variable?", "i là biến cục bộ hay tổng thể?", "Global (tổng thể)."]
      ],
      lenh: [["Copy the table into your notebook.", "Các em chép bảng vào vở."]],
      tu: [["local variable", "/ˈləʊkl ˈveəriəbl/", "biến cục bộ, biến địa phương"], ["global variable", "/ˈɡləʊbl ˈveəriəbl/", "biến tổng thể, biến toàn cục"]],
      meo: "SGK chỉ dùng “tính địa phương (cục bộ)”; tên “biến tổng thể” (global, còn gọi biến toàn cục) là thuật ngữ thầy bổ sung, phù hợp với từ khóa global ở mục 2."
    },

    /* ===== 5. Hai nội dung ===== */
    {
      ppt: 5, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: the scope of variables declared inside a function. Part two: the scope of variables declared outside a function.", "Phần 1: phạm vi của biến khai báo trong hàm. Phần 2: phạm vi của biến khai báo ngoài hàm."]
      ]
    },

    /* ===== 6. Hoạt động 1: func ===== */
    {
      ppt: 6, tieu: { vi: "Hoạt động 1: biến khai báo trong hàm", en: "Activity 1: variables declared inside a function" },
      giang: [
        ["Activity 1. Inside func, n = 10, and the parameters a and b are changed.", "Hoạt động 1. Bên trong func, n = 10, các tham số a và b bị thay đổi."],
        ["Outside, a = 1 and b = 2. func(a, b): a becomes 2, b becomes 4, and it returns 2 + 4 + 10 = 16.", "Bên ngoài a = 1, b = 2. func(a, b): a thành 2, b thành 4, trả lại 2 + 4 + 10 = 16."],
        ["After that, a and b outside are still 1 and 2. And n outside the function gives an error.", "Sau đó a, b bên ngoài vẫn là 1 và 2. Gọi n bên ngoài hàm thì báo lỗi."]
      ],
      hoiGV: [
        ["After func(a, b), what are a and b?", "Sau func(a, b), a và b bằng bao nhiêu?", "Still 1 and 2 (vẫn là 1 và 2)."],
        ["Why does n give an error?", "Vì sao gọi n bị lỗi?", "n is a local variable of func – NameError: name 'n' is not defined."]
      ],
      tu: [["change", "/tʃeɪndʒ/", "thay đổi"], ["NameError", "/neɪm ˈerə(r)/", "lỗi tên chưa được định nghĩa"]],
      meo: "Ghi nhớ SGK (tr. 137): mọi biến khai báo trong hàm đều có tính địa phương (cục bộ). Python in kết quả là (1, 2) có dấu cách sau dấu phẩy; slide ghi (1,2) – không ảnh hưởng ý nghĩa."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: biến trong hàm", en: "Try it: variables inside a function" },
      khoi: [
        { p: { vi: "Chạy ô bên trái, rồi chạy ô bên phải để thấy lỗi NameError.", en: "Run the left cell, then the right cell to see the NameError." } },
        { cot: [
          [{ py: "def func(a,b):\n    n = 10\n    a = a*2\n    b = a+b\n    return a+b+n\n\na = 1\nb = 2\nprint(func(a,b))\nprint(a, b)" }],
          [{ py: "def func(a,b):\n    n = 10\n    a = a*2\n    b = a+b\n    return a+b+n\n\nprint(func(1,2))\nprint(n)" }]
        ] },
        { ghiNho: [
          { vi: "Biến khai báo bên trong hàm là biến cục bộ: không dùng được bên ngoài hàm.", en: "A variable declared inside a function is local: it cannot be used outside the function." }
        ] }
      ],
      giang: [
        ["The left cell prints 16, then 1 2. The values outside do not change.", "Ô trái in 16 rồi 1 2. Giá trị bên ngoài không đổi."],
        ["The right cell prints 16, then gives a NameError for n.", "Ô phải in 16 rồi báo lỗi NameError với n."]
      ],
      hoiGV: [["What does the error message say?", "Thông báo lỗi nói gì?", "NameError: name 'n' is not defined."]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ===== 7. Câu hỏi 1 ===== */
    {
      ppt: 7, tieu: { vi: "Câu hỏi 1 (SGK tr. 137)", en: "Question 1 (textbook p. 137)" },
      giang: [
        ["Question 1: a, b = 1, 2, then we call f(1, 2) or f(10, 20). What are a and b?", "Câu 1: a, b = 1, 2, rồi gọi f(1, 2) hoặc f(10, 20). a, b bằng bao nhiêu?"],
        ["a and b outside the function do not change: a = 1, b = 2.", "a, b bên ngoài hàm không đổi: a = 1, b = 2."],
        ["The changes happen only to the parameters a and b inside the function.", "Thay đổi chỉ xảy ra với tham số a, b bên trong hàm."]
      ],
      hoiGV: [
        ["What does f(1, 2) return?", "f(1, 2) trả lại giá trị nào?", "9 (a = 3, b = 6)."],
        ["What does f(10, 20) return?", "f(10, 20) trả lại giá trị nào?", "630 (a = 30, b = 600)."]
      ],
      tu: [["affect", "/əˈfekt/", "ảnh hưởng"]],
      meo: "Câu hỏi SGK hơi mơ hồ: “giá trị của a, b” có thể hiểu là a, b trong hàm. Đáp án slide (a = 1, b = 2) đúng cho a, b của chương trình chính. Nên nói thêm giá trị hàm trả lại: f(1, 2) = 9, f(10, 20) = 630."
    },

    /* ===== 8. Câu hỏi 2 ===== */
    {
      ppt: 8, tieu: { vi: "Câu hỏi 2 (SGK tr. 137)", en: "Question 2 (textbook p. 137)" },
      giang: [
        ["Question 2: can a variable inside a function have the same name as a variable outside? Yes, it can.", "Câu 2: biến trong hàm có thể trùng tên với biến ngoài hàm không? Có thể."],
        ["They are two different variables. Changing one does not change the other.", "Đó là hai biến khác nhau. Thay đổi biến này không làm đổi biến kia."]
      ],
      hoiGV: [["In Activity 1, which names are used both inside and outside the function?", "Ở Hoạt động 1, những tên nào dùng cả trong và ngoài hàm?", "a and b."]],
      tu: [["same name", "/seɪm neɪm/", "trùng tên"]]
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { ma: "def g(x):\n    y = x + 1\n    x = 100\n    return y\n\nx = 5\nprint(g(x), x)" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "6 100", en: "6 100" }, { vi: "6 5", en: "6 5" }, { vi: "101 5", en: "101 5" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 1,
          giai: { vi: "y = 5 + 1 = 6; x = 100 chỉ đổi x trong hàm, x bên ngoài vẫn là 5.", en: "y = 5 + 1 = 6; x = 100 changes only the x inside the function, so the x outside is still 5." }
        } },
        { hoi: {
          cau: { vi: "Sau đoạn lệnh trên, gọi print(y) thì sao?", en: "After the code above, what happens with print(y)?" },
          chon: [{ vi: "In 6", en: "It prints 6" }, { vi: "In 0", en: "It prints 0" }, { vi: "Báo lỗi NameError", en: "NameError" }, { vi: "In None", en: "It prints None" }],
          dung: 2,
          giai: { vi: "y là biến cục bộ của g, bên ngoài không dùng được.", en: "y is a local variable of g, so it cannot be used outside." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 9. Chuyển sang phần 2 ===== */
    {
      ppt: 9, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: the scope of variables declared outside a function.", "Bây giờ chuyển sang phần 2: phạm vi của biến khai báo ngoài hàm."]]
    },

    /* ===== 10. Ví dụ 1 ===== */
    {
      ppt: 10, tieu: { vi: "Ví dụ 1: biến t ngoài hàm không bị đổi", en: "Example 1: the variable t outside is not changed" },
      giang: [
        ["Example 1. Outside, t = 10. Inside f, t = n + 1. f(5) returns 6.", "Ví dụ 1. Bên ngoài t = 10. Trong hàm f, t = n + 1. f(5) trả lại 6."],
        ["But after the call, t outside is still 10.", "Nhưng sau lời gọi, t bên ngoài vẫn là 10."],
        ["The t inside f is a new local variable. It is not the t outside.", "t trong hàm f là một biến cục bộ mới, không phải t bên ngoài."]
      ],
      hoiGV: [
        ["What does f(5) return?", "f(5) trả lại giá trị nào?", "6"],
        ["What is t after f(5)?", "Sau f(5), t bằng bao nhiêu?", "10"]
      ],
      tu: [["assign", "/əˈsaɪn/", "gán"]],
      meo: "Đã sửa trên trang web: câu kết luận “Biến khai báo bên ngoài hàm chỉ được sử dụng ngoài hàm, không có tác dụng bên trong hàm” (theo tiêu đề Ví dụ 1 của SGK) mâu thuẫn với slide sau (trong hàm vẫn ĐỌC được N) → “Biến khai báo bên ngoài hàm: trong hàm chỉ đọc được, lệnh gán trong hàm không làm thay đổi biến đó” (đúng ý khung ghi nhớ SGK tr. 138). Giải thích: lệnh GÁN t = … trong hàm tạo ra biến cục bộ mới, không làm thay đổi t bên ngoài; còn đọc giá trị thì được (Ví dụ 2)."
    },

    /* ===== 11. Ví dụ 2 ===== */
    {
      ppt: 11, tieu: { vi: "Ví dụ 2: trong hàm đọc được biến ngoài hàm", en: "Example 2: a function can read an outside variable" },
      giang: [
        ["Example 2. The function f returns a + b + N, but N is not a parameter.", "Ví dụ 2. Hàm f trả lại a + b + N, nhưng N không phải tham số."],
        ["N = 10 is declared outside. f(1, 2) gives 1 + 2 + 10 = 13.", "N = 10 khai báo bên ngoài. f(1, 2) cho 1 + 2 + 10 = 13."],
        ["So a function can read the value of an outside variable, if it does not declare that variable itself.", "Vậy hàm đọc được giá trị biến bên ngoài nếu trong hàm không khai báo biến đó."]
      ],
      hoiGV: [
        ["If N = 20, what is f(1, 2)?", "Nếu N = 20 thì f(1, 2) bằng bao nhiêu?", "23"],
        ["What happens if N has no value when we call f?", "Nếu N chưa có giá trị khi gọi f thì sao?", "NameError: name 'N' is not defined."]
      ],
      tu: [["read a value", "/riːd ə ˈvæljuː/", "đọc giá trị"], ["access", "/ˈækses/", "truy cập"]]
    },

    /* ===== 12. global ===== */
    {
      ppt: 12, tieu: { vi: "Từ khóa global", en: "The keyword global" },
      giang: [
        ["If we want to change an outside variable inside a function, we declare it again with the keyword global.", "Muốn thay đổi biến ngoài hàm ở trong hàm, ta khai báo lại biến đó với từ khóa global."],
        ["Here t = 10. f(1) sets t = 2 × 1 + 1 = 3 and returns 3.", "Ở đây t = 10. f(1) gán t = 2 × 1 + 1 = 3 và trả lại 3."],
        ["Now t outside is 3, because the function changed the global t.", "Bây giờ t bên ngoài bằng 3, vì hàm đã thay đổi biến t tổng thể."]
      ],
      hoiGV: [
        ["What is t after f(1)?", "Sau f(1), t bằng bao nhiêu?", "3"],
        ["Without global t, what would t be?", "Nếu không có global t thì t bằng bao nhiêu?", "10 – like Example 1."]
      ],
      tu: [["global", "/ˈɡləʊbl/", "tổng thể, toàn cục"], ["keyword", "/ˈkiːwɜːd/", "từ khóa"]],
      meo: "So sánh trực tiếp với slide 10: cùng một hàm gán t, chỉ khác dòng global t → kết quả t bên ngoài 10 hay 3. Khuyên học sinh hạn chế dùng global, nên truyền qua tham số và return."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: Ví dụ 1, Ví dụ 2 và global", en: "Try it: Example 1, Example 2 and global" },
      khoi: [
        { cot: [
          [{ py: "def f(n):\n    t = n + 1\n    return t\n\nt = 10\nprint(f(5))\nprint(t)" }],
          [{ py: "def f(n):\n    global t\n    t = 2*n + 1\n    return t\n\nt = 10\nprint(f(1))\nprint(t)" }]
        ] },
        { py: "def f(a,b):\n    return a + b + N\n\nN = 10\nprint(f(1,2))" }
      ],
      giang: [
        ["Run the cells. Left: 6 and 10. Right: 3 and 3. Bottom: 13.", "Chạy các ô. Trái: 6 và 10. Phải: 3 và 3. Dưới: 13."],
        ["The only difference between the left and right cells is the line global t.", "Khác nhau duy nhất giữa ô trái và ô phải là dòng global t."]
      ],
      hoiGV: [
        ["In the bottom cell, change N = 10 to N = 5. What is printed?", "Ở ô dưới, đổi N = 10 thành N = 5. In ra gì?", "8"],
        ["In the right cell, remove global t. What is printed?", "Ở ô phải, bỏ dòng global t. In ra gì?", "3 and 10."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 13. Câu hỏi tr. 138 ===== */
    {
      ppt: 13, tieu: { vi: "Câu hỏi (SGK tr. 138)", en: "Question (textbook p. 138)" },
      giang: [
        ["Question: f(x, y) sets a = 2 × (x + y) and prints a + n. We run n = 10, then f(1, 2).", "Câu hỏi: f(x, y) gán a = 2 × (x + y) rồi in a + n. Ta chạy n = 10, rồi f(1, 2)."],
        ["a = 2 × (1 + 2) = 6. The function can read n = 10, so it prints 16.", "a = 2 × (1 + 2) = 6. Hàm đọc được n = 10 nên in ra 16."]
      ],
      hoiGV: [
        ["Why can the function use n?", "Vì sao hàm dùng được n?", "n is declared outside and the function only reads it (n khai báo bên ngoài, hàm chỉ đọc)."],
        ["What does f(2, 3) print?", "f(2, 3) in ra gì?", "20 (2 × 5 + 10)."]
      ]
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { ma: "def tang():\n    global d\n    d = d + 1\n\nd = 0\ntang()\ntang()\nprint(d)" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "0", en: "0" }, { vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 2,
          giai: { vi: "Nhờ global d, mỗi lần gọi tang() làm d tăng 1: 0 → 1 → 2.", en: "Because of global d, each call of tang() adds 1 to d: 0 → 1 → 2." }
        } },
        { hoi: {
          cau: { vi: "Muốn thay đổi biến ngoài hàm ngay trong hàm, ta dùng từ khóa nào?", en: "Which keyword lets a function change an outside variable?" },
          chon: [{ vi: "def", en: "def" }, { vi: "return", en: "return" }, { vi: "global", en: "global" }, { vi: "local", en: "local" }],
          dung: 2,
          giai: { vi: "Từ khóa global.", en: "The keyword global." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 14. Thực hành ===== */
    {
      ppt: 14, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [
        ["Now it's time for hands-on practice. Turn on your computers and open Python IDLE.", "Bây giờ là phần thực hành. Các em bật máy và mở Python IDLE."],
        ["We have three tasks. Watch which variables are local and which are global.", "Chúng ta có ba nhiệm vụ. Chú ý biến nào cục bộ, biến nào tổng thể."]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Open a new file: File, New File.", "Mở tệp mới: File, New File."]],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 15. Nhiệm vụ 1 ===== */
    {
      ppt: 15, tieu: { vi: "Nhiệm vụ 1: giữ lại các phần tử ≥ x", en: "Task 1: keep the elements ≥ x" },
      giang: [
        ["Task 1: the function gets a list A and a number x. It returns a new list B with the elements greater than or equal to x.", "Nhiệm vụ 1: hàm nhận danh sách A và số x, trả lại danh sách B gồm các phần tử lớn hơn hoặc bằng x."],
        ["Here A = [5, -5, 10, 15, -1, 2, -6] and x = 5, so B = [5, 10, 15].", "Ở đây A = [5, -5, 10, 15, -1, 2, -6] và x = 5, nên B = [5, 10, 15]."],
        ["B is created inside the function, so B is a local variable.", "B được tạo trong hàm nên B là biến cục bộ."]
      ],
      hoiGV: [
        ["Is 5 in B? Why?", "Số 5 có trong B không? Vì sao?", "Yes, because 5 ≥ 5 (lớn hơn hoặc bằng)."],
        ["With x = 0, what is B?", "Với x = 0, B là gì?", "[5, 10, 15, 2]"]
      ],
      tu: [["element", "/ˈelɪmənt/", "phần tử"], ["greater than or equal to", "/ˈɡreɪtə(r) ðæn ɔː(r) ˈiːkwəl tuː/", "lớn hơn hoặc bằng"]],
      meo: "Mã SGK: def Select(A,x): B = []; for k in range(len(A)): if A[k] >= x: B.append(A[k]); return B (xem thầy/cô làm mẫu ở slide sau và ô chạy thử phía sau)."
    },

    /* ===== 16. Video NV1 ===== */
    {
      ppt: 16, tieu: { vi: "Nhiệm vụ 1 (làm mẫu)", en: "Task 1 (demo)" },
      giang: [["Watch me on the computer. The function is written and tested in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: viết và thử hàm trong Python IDLE."]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 17. Nhiệm vụ 2 ===== */
    {
      ppt: 17, tieu: { vi: "Nhiệm vụ 2: đổi chữ hoa, chữ thường", en: "Task 2: change to capital or small letters" },
      giang: [
        ["Task 2: the function gets a string Str and a number c, splits Str into words and changes each word.", "Nhiệm vụ 2: hàm nhận xâu Str và số c, tách Str thành các từ rồi đổi từng từ."],
        ["If c is 0, we use upper(): CHÚC MỪNG NĂM MỚI. If c is 1, we use lower(): chúc mừng năm mới.", "c = 0 dùng upper(): CHÚC MỪNG NĂM MỚI. c = 1 dùng lower(): chúc mừng năm mới."],
        ["If c is 2, we use title(): Chúc Mừng Năm Mới.", "c = 2 dùng title(): Chúc Mừng Năm Mới."]
      ],
      hoiGV: [
        ["What does \"hà nội\".title() give?", "\"hà nội\".title() cho kết quả gì?", "\"Hà Nội\""],
        ["How many words does \"Chúc mừng năm mới\" have?", "\"Chúc mừng năm mới\" có bao nhiêu từ?", "4 – A[0] to A[3]."]
      ],
      tu: [["capital letter", "/ˈkæpɪtl ˈletə(r)/", "chữ in hoa"], ["small letter", "/smɔːl ˈletə(r)/", "chữ in thường"], ["split", "/splɪt/", "tách"]],
      meo: "Mã SGK: def Tach_tu(Str, c): A = Str.split(); với mỗi k: c == 0 → upper(), c == 1 → lower(), c == 2 → title(); return A. Đề SGK nói “danh sách B” nhưng mã dùng A."
    },

    /* ===== 18. Video NV2 ===== */
    {
      ppt: 18, tieu: { vi: "Nhiệm vụ 2 (làm mẫu)", en: "Task 2 (demo)" },
      giang: [["Watch me on the computer. Look at the result for c = 0, 1 and 2.", "Các em xem thầy/cô làm mẫu trên máy. Chú ý kết quả với c = 0, 1 và 2."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 19. Nhiệm vụ 3 – Nhap_Dulieu ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 3 – việc 1: hàm Nhap_Dulieu()", en: "Task 3 – job 1: the function Nhap_Dulieu()" },
      giang: [
        ["Task 3 has three jobs, and each job is a function.", "Nhiệm vụ 3 có ba việc, mỗi việc là một hàm."],
        ["Job 1: Nhap_Dulieu() reads a line like “5 4 -3 8 -7 11 -20”. split() gives a list of strings.", "Việc 1: Nhap_Dulieu() đọc một dòng như “5 4 -3 8 -7 11 -20”; split() cho danh sách các xâu."],
        ["Then the loop changes each string to an integer with int().", "Rồi vòng lặp đổi từng xâu thành số nguyên bằng int()."]
      ],
      hoiGV: [
        ["After s.split(), what is A[2]?", "Sau s.split(), A[2] là gì?", "The string \"-3\" (xâu \"-3\")."],
        ["Why does Nhap_Dulieu have no parameters?", "Vì sao Nhap_Dulieu không có tham số?", "It reads its data from the keyboard (nó tự nhập dữ liệu từ bàn phím)."]
      ],
      tu: [["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["input data", "/ˈɪnpʊt ˈdeɪtə/", "dữ liệu vào"]],
      meo: "Đã sửa trên trang web: dòng s=input(“…“) dùng dấu nháy cong → nháy thẳng \"…\". (Các dòng “5 4 -3 …” và “5” “4” … chỉ là hình minh họa dữ liệu, giữ nguyên.)"
    },

    /* ===== 20. getB ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 3 – việc 2: hàm getB(A)", en: "Task 3 – job 2: the function getB(A)" },
      giang: [
        ["Job 2: getB(A) makes a list B of the elements greater than 0.", "Việc 2: getB(A) tạo danh sách B gồm các phần tử lớn hơn 0."],
        ["From 5 4 -3 8 -7 11 -20 we get B = [5, 4, 8, 11].", "Từ 5 4 -3 8 -7 11 -20 ta được B = [5, 4, 8, 11]."]
      ],
      hoiGV: [["Is 0 put into B?", "Số 0 có được đưa vào B không?", "No, only x > 0 (không, chỉ x > 0)."]],
      tu: [["extract", "/ɪkˈstrækt/", "trích ra"]]
    },

    /* ===== 21. getC ===== */
    {
      ppt: 21, tieu: { vi: "Nhiệm vụ 3 – việc 3: hàm getC(A)", en: "Task 3 – job 3: the function getC(A)" },
      giang: [
        ["Job 3: getC(A) makes a list C of the elements less than 0: C = [-3, -7, -20].", "Việc 3: getC(A) tạo danh sách C gồm các phần tử nhỏ hơn 0: C = [-3, -7, -20]."],
        ["Notice: B and C inside the functions are local variables.", "Chú ý: B và C trong các hàm là biến cục bộ."]
      ],
      hoiGV: [["How is getC different from getB?", "getC khác getB ở đâu?", "Only the condition: x < 0 instead of x > 0 (chỉ khác điều kiện)."]],
      tu: [["negative", "/ˈneɡətɪv/", "âm"], ["positive", "/ˈpɒzətɪv/", "dương"]]
    },

    /* ===== 22. Chương trình chính ===== */
    {
      ppt: 22, tieu: { vi: "Nhiệm vụ 3: chương trình chính", en: "Task 3: the main program" },
      giang: [
        ["The main program calls the three functions in order and prints the three lists.", "Chương trình chính gọi lần lượt ba hàm và in ba danh sách."],
        ["B = getB(A): the list returned by the function is stored in the variable B of the main program.", "B = getB(A): danh sách hàm trả lại được lưu vào biến B của chương trình chính."]
      ],
      hoiGV: [
        ["Is B in the main program the same variable as B inside getB?", "B trong chương trình chính có phải cùng biến với B trong getB không?", "No – same name, different variables; the value is passed by return (khác biến, giá trị đưa ra nhờ return)."]
      ],
      tu: [["in order", "/ɪn ˈɔːdə(r)/", "lần lượt"]],
      meo: "Đã sửa trên trang web: ba lệnh print(“…“, A/B/C) dùng dấu nháy cong → nháy thẳng. Lưu ý: vì chuỗi có dấu cách cuối “Danh sách A: ” và print tự thêm dấu cách, Python sẽ in hai dấu cách “Danh sách A:  [5, …]” (khác chút so với dòng kết quả trên slide; SGK viết \"Danh sách A:\" không có dấu cách cuối)."
    },

    /* ===== 23. Video NV3 ===== */
    {
      ppt: 23, tieu: { vi: "Nhiệm vụ 3 (làm mẫu)", en: "Task 3 (demo)" },
      giang: [["Watch me on the computer. Enter 5 4 -3 8 -7 11 -20 and check the three lists.", "Các em xem thầy/cô làm mẫu trên máy. Nhập 5 4 -3 8 -7 11 -20 và kiểm tra ba danh sách."]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thực hành chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thực hành chạy ngay trên web", en: "Practice: run it on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy tại đây. Đổi dữ liệu rồi bấm ▶ Chạy lại.", en: "No Python on the computer? Run it here. Change the data and click ▶ Chạy (Run) again." } },
        { cot: [
          [{ py: "def Select(A,x):\n    B = []\n    for k in range(len(A)):\n        if A[k] >= x:\n            B.append(A[k])\n    return B\n\nprint(Select([5,-5,10,15,-1,2,-6], 5))" }],
          [{ py: "def Tach_tu(Str, c):\n    A = Str.split()\n    for k in range(len(A)):\n        if c == 0:\n            A[k] = A[k].upper()\n        if c == 1:\n            A[k] = A[k].lower()\n        if c == 2:\n            A[k] = A[k].title()\n    return A\n\nfor c in range(3):\n    print(Tach_tu(\"Chúc mừng năm mới\", c))" }]
        ] },
        { py: "def Nhap_Dulieu():\n    s = input(\"Nhập các số nguyên cách nhau bởi dấu cách: \")\n    A = s.split()\n    for k in range(len(A)):\n        A[k] = int(A[k])\n    return A\ndef getB(A):\n    B = []\n    for x in A:\n        if x > 0:\n            B.append(x)\n    return B\ndef getC(A):\n    C = []\n    for x in A:\n        if x < 0:\n            C.append(x)\n    return C\n# Chương trình chính\nA = Nhap_Dulieu()\nprint(\"Danh sách A:\", A)\nB = getB(A)\nC = getC(A)\nprint(\"Danh sách B:\", B)\nprint(\"Danh sách C:\", C)", vao: "5 4 -3 8 -7 11 -20" }
      ],
      giang: [
        ["Run the three cells. Task 1 gives [5, 10, 15]. Task 2 gives three lists of words. Task 3 gives lists A, B and C.", "Chạy ba ô. Nhiệm vụ 1 cho [5, 10, 15]. Nhiệm vụ 2 cho ba danh sách từ. Nhiệm vụ 3 cho danh sách A, B, C."],
        ["In Task 3, enter your own numbers. Try a 0: where does it go?", "Ở Nhiệm vụ 3, nhập dãy số của em. Thử số 0: nó vào danh sách nào?"]
      ],
      hoiGV: [
        ["If we enter 3 -1 0 7 -5, what are B and C?", "Nhập 3 -1 0 7 -5 thì B và C là gì?", "B = [3, 7], C = [-1, -5]; 0 is in neither list (0 không vào danh sách nào)."],
        ["What happens if we type a letter, like 3 a 5?", "Nếu gõ chữ cái, ví dụ 3 a 5, thì sao?", "ValueError – int() cannot convert \"a\" (lỗi ValueError)."]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 24. Luyện tập 1 ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập 1: lấy kí tự đầu của các xâu", en: "Exercise 1: take the first character of each string" },
      giang: [
        ["Exercise 1: the input is a list of strings sList. The output cList has the first character of each string.", "Bài 1: đầu vào là danh sách xâu sList, đầu ra cList gồm kí tự đầu của mỗi xâu."],
        ["x[0] is the first character of the string x.", "x[0] là kí tự đầu tiên của xâu x."],
        ["For Xuân, Hạ, Thu, Đông we get X, H, T, Đ.", "Với Xuân, Hạ, Thu, Đông ta được X, H, T, Đ."]
      ],
      hoiGV: [
        ["What is \"Python\"[0]?", "\"Python\"[0] là gì?", "\"P\""],
        ["What happens if sList has an empty string \"\"?", "Nếu sList có xâu rỗng \"\" thì sao?", "IndexError – an empty string has no x[0] (xâu rỗng không có kí tự đầu)."]
      ],
      tu: [["first character", "/fɜːst ˈkærəktə(r)/", "kí tự đầu tiên"], ["index", "/ˈɪndeks/", "chỉ số"]],
      meo: "Đã sửa trên trang web: các xâu dùng nháy cong (“Xuân”, “X”…) ở dòng sList=[…] và bảng lần theo → nháy thẳng \"Xuân\", để học sinh chép đúng mã."
    },

    /* ===== 25. Video LT1 ===== */
    {
      ppt: 25, tieu: { vi: "Luyện tập 1 (làm mẫu)", en: "Exercise 1 (demo)" },
      giang: [["Watch me on the computer. The function Tach_kitudau is run with the four seasons.", "Các em xem thầy/cô làm mẫu trên máy: chạy hàm Tach_kitudau với bốn mùa."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 26. Luyện tập 2 ===== */
    {
      ppt: 26, tieu: { vi: "Luyện tập 2: tách phần tử chỉ số chẵn, lẻ", en: "Exercise 2: split elements by even and odd index" },
      giang: [
        ["Exercise 2: Tach_day(A) returns two lists. B has the elements with even indexes, C has the elements with odd indexes.", "Bài 2: Tach_day(A) trả lại hai danh sách: B gồm phần tử có chỉ số chẵn, C gồm phần tử có chỉ số lẻ."],
        ["Careful: we check the index i, not the value A[i].", "Chú ý: ta xét chỉ số i, không xét giá trị A[i]."],
        ["For [5, 10, 15, 20, 25]: B = [5, 15, 25], C = [10, 20].", "Với [5, 10, 15, 20, 25]: B = [5, 15, 25], C = [10, 20]."]
      ],
      hoiGV: [
        ["What is the index of 15 in A?", "15 có chỉ số bao nhiêu trong A?", "2"],
        ["How can a function return two lists?", "Làm sao hàm trả lại hai danh sách?", "return B, C"]
      ],
      tu: [["even index", "/ˈiːvn ˈɪndeks/", "chỉ số chẵn"], ["odd index", "/ɒd ˈɪndeks/", "chỉ số lẻ"]]
    },

    /* ===== 27. Video LT2 ===== */
    {
      ppt: 27, tieu: { vi: "Luyện tập 2 (làm mẫu)", en: "Exercise 2 (demo)" },
      giang: [["Watch me on the computer. Check the two lists B and C.", "Các em xem thầy/cô làm mẫu trên máy. Kiểm tra hai danh sách B và C."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "def Tach_kitudau(sList):\n    cList = []\n    for x in sList:\n        cList.append(x[0])\n    return cList\n\nprint(Tach_kitudau([\"Xuân\", \"Hạ\", \"Thu\", \"Đông\"]))" }],
          [{ py: "def Tach_day(A):\n    B = []\n    C = []\n    for i in range(len(A)):\n        if i%2 == 0:\n            B.append(A[i])\n        else:\n            C.append(A[i])\n    return B, C\n\nB, C = Tach_day([5, 10, 15, 20, 25])\nprint(B)\nprint(C)" }]
        ] }
      ],
      giang: [
        ["Run the two answers: ['X', 'H', 'T', 'Đ'], then [5, 15, 25] and [10, 20].", "Chạy hai đáp án: ['X', 'H', 'T', 'Đ'], rồi [5, 15, 25] và [10, 20]."],
        ["Try Tach_day([1, 2, 3, 4, 5, 6]).", "Thử Tach_day([1, 2, 3, 4, 5, 6])."]
      ],
      hoiGV: [["What is the result of Tach_day([1, 2, 3, 4, 5, 6])?", "Tach_day([1, 2, 3, 4, 5, 6]) cho kết quả gì?", "[1, 3, 5] and [2, 4, 6]."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 28. Vận dụng 1 ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng 1: ƯCLN và BCNN", en: "Application 1: GCD and LCM" },
      giang: [
        ["Application 1: the function gets m and n and returns two values: the GCD and the LCM.", "Vận dụng 1: hàm nhận m, n và trả lại hai giá trị: ƯCLN và BCNN."],
        ["We use the formula: GCD times LCM equals m times n. So LCM = m × n // GCD.", "Ta dùng công thức ƯCLN × BCNN = m × n, nên BCNN = m × n // ƯCLN."],
        ["For 6 and 4: p = 24, the GCD is 2 and the LCM is 24 // 2 = 12.", "Với 6 và 4: p = 24, ƯCLN là 2, BCNN là 24 // 2 = 12."]
      ],
      hoiGV: [
        ["Why do we save p = m*n at the beginning?", "Vì sao phải lưu p = m*n ngay từ đầu?", "Because the loop changes m and n (vòng lặp làm thay đổi m, n)."],
        ["What are the GCD and LCM of 12 and 18?", "ƯCLN và BCNN của 12 và 18?", "6 and 36."]
      ],
      tu: [["least common multiple (LCM)", "/liːst ˈkɒmən ˈmʌltɪpl/", "bội chung nhỏ nhất"], ["formula", "/ˈfɔːmjələ/", "công thức"]],
      meo: "Đã sửa trên trang web: dòng cuối “p//m=24/2=12” → “p//m=24//2=12” (thống nhất với phép chia nguyên //; 24/2 trong Python cho 12.0). Thuật toán trừ liên tiếp lặp vô hạn nếu m hoặc n bằng 0 – cần m, n nguyên dương."
    },

    /* ===== 29. Video VD1 ===== */
    {
      ppt: 29, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [["Watch me on the computer. The function returns the GCD and the LCM at the same time.", "Các em xem thầy/cô làm mẫu trên máy: hàm trả lại cùng lúc ƯCLN và BCNN."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 30. Năm nhuận ===== */
    {
      ppt: 30, tieu: { vi: "Vận dụng 2: hàm kiểm tra năm nhuận", en: "Application 2: a leap-year function" },
      giang: [
        ["Application 2: check if a date is valid. First we need a function for leap years.", "Vận dụng 2: kiểm tra ngày tháng năm hợp lệ. Trước hết cần hàm kiểm tra năm nhuận."],
        ["A year is a leap year if it is divisible by 400, or divisible by 4 but not by 100.", "Năm nhuận là năm chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100."]
      ],
      hoiGV: [
        ["Is 2024 a leap year?", "2024 có phải năm nhuận không?", "Yes (có)."],
        ["Is 1900 a leap year?", "1900 có phải năm nhuận không?", "No – divisible by 100 but not by 400 (không)."]
      ],
      tu: [["leap year", "/liːp jɪə(r)/", "năm nhuận"], ["valid", "/ˈvælɪd/", "hợp lệ"]]
    },

    /* ===== 31. kiemtra ===== */
    {
      ppt: 31, tieu: { vi: "Vận dụng 2: hàm kiemtra và chương trình chính", en: "Application 2: the function kiemtra and the main program" },
      giang: [
        ["The list thang has the number of days in each month. In a leap year, February has 29 days.", "Danh sách thang chứa số ngày của từng tháng. Năm nhuận thì tháng 2 có 29 ngày."],
        ["If the month is not from 1 to 12, or the day is too small or too big, the date is not valid.", "Nếu tháng không từ 1 đến 12, hoặc ngày quá nhỏ hay quá lớn, thì không hợp lệ."],
        ["The main program reads day, month and year on one line and prints the result.", "Chương trình chính nhập ngày, tháng, năm trên một dòng và in kết quả."]
      ],
      hoiGV: [
        ["Is 29 2 2023 valid?", "29 2 2023 có hợp lệ không?", "No – 2023 is not a leap year (không hợp lệ)."],
        ["Why do we write thang[month-1]?", "Vì sao viết thang[month-1]?", "List indexes start at 0, so month 1 is thang[0] (chỉ số bắt đầu từ 0)."]
      ],
      tu: [["date", "/deɪt/", "ngày tháng"], ["February", "/ˈfebruəri/", "tháng Hai"]],
      meo: "Mã slide đúng (có hàm nam_nhuan ở slide 30). Đã sửa trên trang web: các dấu nháy cong trong input/print → nháy thẳng. Góp ý nhỏ: hàm không kiểm tra năm ≤ 0 (SGK không yêu cầu)."
    },

    /* ===== 32. Video VD2 ===== */
    {
      ppt: 32, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [["Watch me on the computer. Several dates are checked, including 29 February.", "Các em xem thầy/cô làm mẫu trên máy: kiểm tra một số ngày, có cả ngày 29 tháng 2."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { py: "def UC_BC(m,n):\n    p = m*n\n    while m != n:\n        if m < n:\n            n = n - m\n        else:\n            m = m - n\n    return m, p//m\n\nucln, bcnn = UC_BC(6, 4)\nprint(\"UCLN:\", ucln, \" BCNN:\", bcnn)\nprint(UC_BC(12, 18))" },
        { py: "def nam_nhuan(year):\n    if year%400 == 0 or (year%4 == 0 and year%100 != 0):\n        return True\n    else:\n        return False\n\ndef kiemtra(year, month, day):\n    thang = [31,28,31,30,31,30,31,31,30,31,30,31]\n    if nam_nhuan(year):\n        thang[1] = 29\n    if month < 1 or month > 12:\n        return False\n    if day < 1 or day > thang[month-1]:\n        return False\n    return True\n\nmsg = input(\"Nhập ngày, tháng, năm cách nhau bởi dấu cách: \")\nA = msg.split()\nday, month, year = int(A[0]), int(A[1]), int(A[2])\nif kiemtra(year, month, day):\n    print(\"Ngày tháng năm trên là hợp lệ.\")\nelse:\n    print(\"Ngày tháng năm trên không hợp lệ.\")", vao: "29 2 2024" }
      ],
      giang: [
        ["Run the first cell: the GCD of 6 and 4 is 2, the LCM is 12. For 12 and 18 we get (6, 36).", "Chạy ô đầu: ƯCLN của 6 và 4 là 2, BCNN là 12. Với 12 và 18 được (6, 36)."],
        ["In the second cell, try 29 2 2024, 29 2 2023 and 31 4 2022.", "Ở ô thứ hai, thử 29 2 2024, 29 2 2023 và 31 4 2022."]
      ],
      hoiGV: [["Is 31 4 2022 valid? Why?", "31 4 2022 có hợp lệ không? Vì sao?", "No – April has only 30 days (tháng 4 chỉ có 30 ngày)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      meo: "Không nhập 0 vào hàm UC_BC: thuật toán trừ liên tiếp sẽ lặp mãi."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python.\nMy function sets t = n + 1, but after I call f(5),\nprint(t) still shows 10. Explain local and global\nvariables with my example. Give me a hint, not the code." },
        { ds: [
          { vi: "Nhờ AI giải thích khái niệm (biến cục bộ, biến tổng thể) bằng chính ví dụ của em.", en: "Ask AI to explain ideas (local and global variables) with your own example." },
          { vi: "Tự chạy lại mã để kiểm chứng lời giải thích của AI: AI có thể sai.", en: "Run the code yourself to check AI's explanation: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân vào câu hỏi.", en: "Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can explain why a variable does not change, but we must test it ourselves.", "AI có thể giải thích vì sao biến không đổi, nhưng ta phải tự kiểm tra."],
        ["Ask AI for a hint, not for the full answer.", "Nhờ AI gợi ý, không nhờ AI làm thay."]
      ],
      hoiGV: [
        ["Why does print(t) still show 10?", "Vì sao print(t) vẫn in 10?", "The t inside f is local; the t outside does not change (t trong hàm là biến cục bộ)."],
        ["How can we make f change t?", "Làm sao để f thay đổi được t?", "Use global t, or better: t = f(5) (dùng global hoặc gán kết quả trả lại)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["hint", "/hɪnt/", "gợi ý"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ."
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
            ["scope", "phạm vi"],
            ["local variable", "biến cục bộ"],
            ["global variable", "biến tổng thể"],
            ["declare", "khai báo"],
            ["main program", "chương trình chính"],
            ["leap year", "năm nhuận"],
            ["element", "phần tử"],
            ["capital letter", "chữ in hoa"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is a local variable?", "Biến cục bộ là gì?", "A variable declared inside a function; it works only there (biến khai báo trong hàm)."]],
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
            { cau: { vi: "Biến khai báo bên trong hàm gọi là biến gì?", en: "What do we call a variable declared inside a function?" },
              chon: ["global", "local / cục bộ", "parameter", "keyword"], dung: 1,
              dap: { vi: "Biến cục bộ (địa phương).", en: "A local variable." } },
            { cau: { vi: "def f(): k = 5. Gọi f() rồi print(k) bên ngoài thì sao?", en: "def f(): k = 5. We call f(), then print(k) outside. What happens?" },
              chon: ["In 5", "In 0", "NameError", "In None"], dung: 2,
              dap: { vi: "k là biến cục bộ → NameError.", en: "k is local → NameError." } },
            { cau: { vi: "Từ khóa nào cho phép hàm thay đổi biến bên ngoài?", en: "Which keyword lets a function change an outside variable?" },
              dap: { vi: "global", en: "global" } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "N = 3; def f(a): return a + N. f(4) bằng bao nhiêu?", en: "N = 3; def f(a): return a + N. What is f(4)?" },
              chon: ["4", "7", "3", "Lỗi / error"], dung: 1,
              dap: { vi: "Hàm đọc được N = 3: 4 + 3 = 7.", en: "The function can read N = 3: 4 + 3 = 7." } },
            { cau: { vi: "t = 10; def f(): t = 99. Gọi f() rồi print(t) in ra gì?", en: "t = 10; def f(): t = 99. We call f(), then print(t). What is printed?" },
              chon: ["99", "10", "0", "NameError"], dung: 1,
              dap: { vi: "t = 99 là biến cục bộ mới; t bên ngoài vẫn 10.", en: "t = 99 is a new local variable; the t outside is still 10." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: global t", en: "Read aloud in English: global t" },
              dap: { vi: "“Global t” – khai báo t là biến tổng thể trong hàm.", en: "“Global t” – it declares t as a global variable inside the function." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "\"hà nội\".title() cho kết quả gì?", en: "What does \"hà nội\".title() give?" },
              chon: ["\"HÀ NỘI\"", "\"hà nội\"", "\"Hà Nội\"", "\"Hà nội\""], dung: 2,
              dap: { vi: "title() viết hoa chữ đầu mỗi từ.", en: "title() capitalises the first letter of each word." } },
            { cau: { vi: "Năm 2100 có phải năm nhuận không?", en: "Is 2100 a leap year?" },
              chon: ["Có / Yes", "Không / No"], dung: 1,
              dap: { vi: "Không: chia hết cho 100 nhưng không chia hết cho 400.", en: "No: it is divisible by 100 but not by 400." } },
            { cau: { vi: "ƯCLN(8, 12) = 4. BCNN(8, 12) bằng bao nhiêu?", en: "GCD(8, 12) = 4. What is LCM(8, 12)?" },
              chon: ["24", "96", "48", "12"], dung: 0,
              dap: { vi: "8 × 12 // 4 = 24.", en: "8 × 12 // 4 = 24." } },
            { cau: { vi: "Biến trong hàm có được trùng tên với biến ngoài hàm không?", en: "Can a variable inside a function have the same name as one outside?" },
              dap: { vi: "Có; đó là hai biến khác nhau.", en: "Yes; they are two different variables." } }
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
            { vi: "Biến khai báo trong hàm dùng được ở chương trình chính.", en: "A variable declared inside a function can be used in the main program.", dung: false,
              giai: { vi: "Sai. Đó là biến cục bộ, bên ngoài gọi sẽ báo NameError.", en: "False. It is local; using it outside gives a NameError." } },
            { vi: "Trong hàm có thể đọc giá trị của biến khai báo ở ngoài hàm.", en: "A function can read the value of a variable declared outside it.", dung: true,
              giai: { vi: "Đúng, ví dụ return a + b + N.", en: "True, for example return a + b + N." } },
            { vi: "Lệnh gán `t = 5` trong hàm (không có global) làm đổi biến t bên ngoài.", en: "The assignment `t = 5` inside a function (without global) changes the t outside.", dung: false,
              giai: { vi: "Sai. Nó tạo biến cục bộ t mới.", en: "False. It creates a new local t." } },
            { vi: "Khai báo `global t` trong hàm cho phép hàm thay đổi t bên ngoài.", en: "Declaring `global t` inside a function lets it change the t outside.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Tham số của hàm cũng là biến cục bộ của hàm.", en: "The parameters of a function are also local variables of that function.", dung: true,
              giai: { vi: "Đúng, như a, b trong func(a,b).", en: "True, like a and b in func(a,b)." } },
            { vi: "Hai hàm khác nhau không được dùng cùng tên biến cục bộ.", en: "Two different functions cannot use the same local variable name.", dung: false,
              giai: { vi: "Sai. Ví dụ getB và getC đều dùng biến x.", en: "False. For example, getB and getC both use x." } },
            { vi: "Một hàm Python có thể trả lại hai giá trị: `return B, C`.", en: "A Python function can return two values: `return B, C`.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Năm 1900 là năm nhuận.", en: "1900 is a leap year.", dung: false,
              giai: { vi: "Sai. 1900 chia hết cho 100 nhưng không chia hết cho 400.", en: "False. 1900 is divisible by 100 but not by 400." } }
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
          { vi: "Biến khai báo trong hàm (kể cả tham số) là biến cục bộ: chỉ dùng trong hàm, bên ngoài gọi sẽ báo NameError.", en: "Variables declared inside a function (parameters too) are local: they work only inside it; using them outside gives a NameError." },
          { vi: "Hàm đọc được giá trị biến khai báo ở ngoài hàm, nhưng lệnh gán trong hàm tạo biến cục bộ mới, không làm đổi biến bên ngoài.", en: "A function can read an outside variable, but an assignment inside the function creates a new local variable and does not change the outside one." },
          { vi: "Muốn thay đổi biến bên ngoài trong hàm: khai báo global; tốt hơn là trả lại giá trị bằng return.", en: "To change an outside variable in a function, declare it global; it is better to return the value." }
        ] },
        { ma: "x = 1\ndef f():\n    x = 2\n    return x\n\nprint(f() + x)" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "4", en: "4" }, { vi: "3", en: "3" }, { vi: "2", en: "2" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 1,
          giai: { vi: "f() trả lại 2 (x cục bộ); x bên ngoài vẫn là 1; 2 + 1 = 3.", en: "f() returns 2 (the local x); the outside x is still 1; 2 + 1 = 3." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1, 2 trên máy và đọc trước Bài 29: Nhận biết lỗi chương trình.", en: "Homework: do Applications 1 and 2 on the computer and read Lesson 29: Recognising program errors." } }
      ],
      giang: [
        ["Let's sum up what we have learned today. Now check your answers to the warm-up questions.", "Chúng ta cùng tổng kết bài hôm nay. Các em đối chiếu lại câu trả lời phần khởi động."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between a local and a global variable?", "Biến cục bộ và biến tổng thể khác nhau thế nào?", "Local: inside a function, works only there; global: in the main program (cục bộ trong hàm; tổng thể ở chương trình chính)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 33. Cảm ơn ===== */
    {
      ppt: 33, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "scope",
              "/skəʊp/",
              "phạm vi"
            ],
            [
              "local variable",
              "/ˈləʊkl ˈveəriəbl/",
              "biến cục bộ"
            ],
            [
              "global variable",
              "/ˈɡləʊbl ˈveəriəbl/",
              "biến toàn cục"
            ],
            [
              "global",
              "/ˈɡləʊbl/",
              "từ khoá global"
            ],
            [
              "inside",
              "/ɪnˈsaɪd/",
              "bên trong"
            ],
            [
              "outside",
              "/ˌaʊtˈsaɪd/",
              "bên ngoài"
            ],
            [
              "NameError",
              "/neɪm ˈerə(r)/",
              "lỗi tên chưa định nghĩa"
            ],
            [
              "affect",
              "/əˈfekt/",
              "ảnh hưởng"
            ],
            [
              "leap year",
              "/liːp jɪə(r)/",
              "năm nhuận"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "scope",
        "/skəʊp/",
        "phạm vi"
      ],
      [
        "local variable",
        "/ˈləʊkl ˈveəriəbl/",
        "biến cục bộ"
      ],
      [
        "global variable",
        "/ˈɡləʊbl ˈveəriəbl/",
        "biến toàn cục"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: scope.",
        "Các em nghe và nhắc lại: scope."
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
          "vi": "Phiếu từ vựng và Worksheet 28 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 28 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, giải thích biến cục bộ và biến toàn cục bằng tiếng Anh, ô “Try it” và Worksheet 28. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “x is a local variable of f”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, explaining local and global variables in English, the “Try it” cells and Worksheet 28. Beginner classes: Level 1 – only the word list and the frame “x is a local variable of f”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "scope",
          "am": "/skəʊp/",
          "nghia": "phạm vi",
          "cau": "The scope of a variable is where we can use it."
        },
        {
          "tu": "local variable",
          "am": "/ˈləʊkl ˈveəriəbl/",
          "nghia": "biến cục bộ",
          "cau": "A local variable is declared inside a function."
        },
        {
          "tu": "global variable",
          "am": "/ˈɡləʊbl ˈveəriəbl/",
          "nghia": "biến toàn cục",
          "cau": "A global variable is declared in the main program."
        },
        {
          "tu": "global",
          "am": "/ˈɡləʊbl/",
          "nghia": "từ khoá global",
          "cau": "The keyword global lets a function change an outside variable."
        },
        {
          "tu": "inside",
          "am": "/ɪnˈsaɪd/",
          "nghia": "bên trong",
          "cau": "t is declared inside the function."
        },
        {
          "tu": "outside",
          "am": "/ˌaʊtˈsaɪd/",
          "nghia": "bên ngoài",
          "cau": "We cannot use t outside the function."
        },
        {
          "tu": "NameError",
          "am": "/neɪm ˈerə(r)/",
          "nghia": "lỗi tên chưa định nghĩa",
          "cau": "Python shows a NameError because t is not defined."
        },
        {
          "tu": "affect",
          "am": "/əˈfekt/",
          "nghia": "ảnh hưởng",
          "cau": "Changing a local variable does not affect the outside variable."
        },
        {
          "tu": "leap year",
          "am": "/liːp jɪə(r)/",
          "nghia": "năm nhuận",
          "cau": "2024 is a leap year."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Giải thích phạm vi",
              "en": "Explaining scope"
            },
            "mau": [
              "x is a local variable, so we can only use it inside f.",
              "n is a global variable because it is declared in the main program."
            ]
          },
          {
            "chucNang": {
              "vi": "Dự đoán kết quả",
              "en": "Predicting output"
            },
            "mau": [
              "The program prints 5 because the function does not change the outside t.",
              "After global t, the function changes t to 10."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "We get a NameError because s is only defined inside the function.",
              "The function cannot change k without the keyword global."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả hàm",
              "en": "Describing a function"
            },
            "mau": [
              "getB(A) takes a list and returns the negative numbers.",
              "kiemtra(d, m, y) checks whether a date is valid."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi giải thích một biến dùng được ở đâu, dự đoán kết quả chương trình và giải thích lỗi NameError.",
          "en": "Students use English when they explain where a variable can be used, predict program output and explain a NameError."
        }
      },
      "c4": {
        "content": {
          "vi": "Biến cục bộ và biến toàn cục; phạm vi của biến; từ khoá global; bài thực hành với danh sách, xâu; ƯCLN, BCNN; hàm kiểm tra năm nhuận, ngày hợp lệ.",
          "en": "Local and global variables; variable scope; the keyword global; practice with lists and strings; GCD, LCM; functions for leap years and valid dates."
        },
        "communication": {
          "vi": "Giải thích phạm vi, dự đoán kết quả, giải thích lỗi, mô tả hàm.",
          "en": "Explain scope, predict output, explain errors, describe functions."
        },
        "cognition": {
          "vi": "Theo dõi giá trị của biến bên trong và bên ngoài hàm.",
          "en": "Trace variable values inside and outside functions."
        },
        "culture": {
          "vi": "Làm việc theo cặp; dùng AI để xin gợi ý, tự kiểm tra lại.",
          "en": "Pair work; ask AI for hints and check by yourself."
        }
      },
      "phieu": {
        "tomTat": [
          "A local variable is declared inside a function; we can only use it inside that function.",
          "A global variable is declared in the main program; a function can read its value.",
          "Assigning a variable inside a function creates a new local variable; the outside variable is not changed.",
          "To change a global variable inside a function, declare it with the keyword global.",
          "Using a local variable outside its function gives a NameError."
        ],
        "viDu": {
          "de": "Predict the output: t = 5; def f(): t = 10; f(); print(t).",
          "buoc": [
            "Step 1 – Inside f, t = 10 creates a new local variable t.",
            "Step 2 – The global t is still 5.",
            "Step 3 – print(t) prints 5. With global t inside f, it would print 10."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Where is a local variable declared?",
            "chon": [
              "In the main program",
              "Inside a function",
              "In the def line only",
              "Anywhere in the program"
            ],
            "dung": 1,
            "dap": "B. Inside a function."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "scope",
                "phạm vi"
              ],
              [
                "local variable",
                "biến cục bộ"
              ],
              [
                "global variable",
                "biến toàn cục"
              ],
              [
                "leap year",
                "năm nhuận"
              ]
            ],
            "dap": "1 – phạm vi; 2 – biến cục bộ; 3 – biến toàn cục; 4 – năm nhuận."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "A function can read the value of a global variable.",
                "dung": true
              },
              {
                "en": "Using a local variable outside its function gives a NameError.",
                "dung": true
              },
              {
                "en": "Without global, t = 10 inside a function changes the outside t.",
                "dung": false
              },
              {
                "en": "The keyword global is written in the main program.",
                "dung": false
              }
            ],
            "dap": "T – T – F – F."
          },
          {
            "loai": "dien",
            "de": "To change a global variable inside a function, we use the keyword ______.",
            "dap": "global."
          },
          {
            "loai": "giaiThich",
            "de": "Explain the difference between a local variable and a global variable. Write in English.",
            "dap": "Example: A local variable is declared inside a function and can only be used there. A global variable is declared in the main program."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 28 (Phạm vi của biến)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Phân biệt được biến cục bộ và biến toàn cục.",
            "en": "Tells local and global variables apart."
          },
          {
            "vi": "Dùng đúng từ khoá global; dự đoán được kết quả chương trình.",
            "en": "Uses global correctly; predicts program output."
          },
          {
            "vi": "Viết được chương trình gồm nhiều hàm và chương trình chính.",
            "en": "Writes programs with several functions and a main program."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: scope, local variable, global variable, inside, outside, affect.",
            "en": "Uses the key words correctly: scope, local variable, global variable, inside, outside, affect."
          },
          {
            "vi": "Giải thích lỗi bằng “We get a … because …”.",
            "en": "Explains errors with “We get a … because …”."
          }
        ],
        "exit": [
          {
            "vi": "Biến khai báo trong hàm là biến gì? Trả lời bằng tiếng Anh.",
            "en": "What do we call a variable declared inside a function? Answer in English."
          },
          {
            "vi": "Viết một câu giải thích từ khoá global dùng để làm gì.",
            "en": "Write one sentence about what the keyword global does."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, biến dùng ở đâu?",
          "en": "Warm-up: objectives, key words, crossword, where can we use a variable?"
        },
        "slide": [
          1,
          8
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; đặt vấn đề phạm vi của biến.",
          "en": "Know the objectives; meet the key words; raise the question of scope."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động; biến của hàm prime và chương trình chính; biến cục bộ, toàn cục; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; warm-up; variables of prime and of the main program; local and global variables; outline."
        },
        "sanPham": {
          "vi": "HS chỉ ra biến nào thuộc hàm, biến nào thuộc chương trình chính.",
          "en": "Ss say which variables belong to the function and which to the main program."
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
            "vi": "HS quan sát chương trình prime (slide 6–7).",
            "en": "Ss look at the prime program (slides 6–7).",
            "noi": [
              [
                "Where is this variable declared? Inside or outside the function?",
                "Biến này khai báo ở đâu? Trong hay ngoài hàm?"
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
            "vi": "GV giới thiệu nội dung (slide 8).",
            "en": "T shows the outline (slide 8).",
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
          "vi": "Hình thành kiến thức 1: biến khai báo trong hàm",
          "en": "New knowledge 1: variables declared inside a function"
        },
        "slide": [
          9,
          13
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết biến cục bộ chỉ dùng trong hàm.",
          "en": "Know that local variables work only inside the function."
        },
        "noiDung": {
          "vi": "Hoạt động 1; thử trên web; câu hỏi 1–2 SGK; câu hỏi nhanh 1.",
          "en": "Activity 1; try it; textbook Questions 1–2; Quick check 1."
        },
        "sanPham": {
          "vi": "Giải thích lỗi NameError.",
          "en": "An explanation of the NameError."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 9.",
            "en": "T presents slide 9.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 10), trả lời câu hỏi (slide 11–12).",
            "en": "Ss run the cell (slide 10) and answer the questions (slides 11–12).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 1 (slide 13).",
            "en": "Ss do Quick check 1 (slide 13).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: biến khai báo trong hàm là biến cục bộ.",
            "en": "T concludes: variables declared inside a function are local.",
            "noi": [
              [
                "A local variable lives only inside its function.",
                "Biến cục bộ chỉ tồn tại trong hàm của nó."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 2: biến ngoài hàm và từ khoá global",
          "en": "New knowledge 2: outside variables and the keyword global"
        },
        "slide": [
          14,
          20
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Dự đoán kết quả khi hàm đọc hoặc gán biến ngoài; dùng global.",
          "en": "Predict output when a function reads or assigns an outside variable; use global."
        },
        "noiDung": {
          "vi": "Ví dụ 1–2; từ khoá global; thử trên web; câu hỏi SGK; câu hỏi nhanh 2.",
          "en": "Examples 1–2; the keyword global; try it; textbook question; Quick check 2."
        },
        "sanPham": {
          "vi": "Dự đoán đúng kết quả ba chương trình.",
          "en": "Correct predictions for three programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 15–17.",
            "en": "T presents slides 15–17.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS dự đoán rồi chạy ô web (slide 18).",
            "en": "Ss predict, then run the cell (slide 18).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời câu hỏi (slide 19), câu hỏi nhanh 2 (slide 20).",
            "en": "Ss answer the question (slide 19) and Quick check 2 (slide 20).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: muốn đổi biến toàn cục trong hàm phải khai báo global.",
            "en": "T concludes: declare global to change a global variable inside a function.",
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
          "vi": "Thực hành: lọc danh sách, đổi chữ hoa, chương trình nhiều hàm",
          "en": "Hands-on practice: filter a list, change letter case, a program with several functions"
        },
        "slide": [
          21,
          31
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết chương trình gồm nhiều hàm và chương trình chính.",
          "en": "Write a program with several functions and a main program."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–3 và làm mẫu; Nhap_Dulieu, getB, getC, chương trình chính; chạy trên web.",
          "en": "Tasks 1–3 with demos; Nhap_Dulieu, getB, getC, the main program; run on the web."
        },
        "sanPham": {
          "vi": "Chương trình nhiệm vụ 3 chạy đúng.",
          "en": "A working Task 3 program."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 22–29).",
            "en": "T sets the tasks (slides 22–29).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết theo cặp, chạy trên web (slide 31).",
            "en": "Ss write in pairs and run on the web (slide 31).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS so với làm mẫu (slide 23, 25, 30); mô tả hàm: “getB(A) takes a list and returns …”.",
            "en": "Ss compare with the demos (slides 23, 25, 30) and describe: “getB(A) takes a list and returns …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: mỗi hàm làm một việc, chương trình chính gọi theo thứ tự.",
            "en": "T concludes: each function does one job; the main program calls them in order.",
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
          32,
          43
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết hàm với xâu, danh sách; ƯCLN, BCNN; kiểm tra năm nhuận, ngày hợp lệ; dùng AI có trách nhiệm.",
          "en": "Write functions for strings and lists; GCD and LCM; leap years and valid dates; use AI responsibly."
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
            "vi": "GV giao bài tập (slide 32, 34), vận dụng (slide 37, 39–40).",
            "en": "T sets the exercises (slides 32, 34) and applications (slides 37, 39–40).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 36, 42).",
            "en": "Ss solve and run checks (slides 36, 42).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày, so với làm mẫu (slide 33, 35, 38, 41).",
            "en": "Ss present and compare with the demos (slides 33, 35, 38, 41).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc hỏi AI gợi ý, không chép lời giải (slide 43).",
            "en": "T concludes; ask AI for hints, not full solutions (slide 43).",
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
          44,
          48
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 28; chuẩn bị Bài 29.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 28; preparing Lesson 29."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 44–46), chiếu tổng kết (slide 47).",
            "en": "T runs the games (slides 44–46) and shows the summary (slide 47).",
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
            "vi": "GV nhận xét, giao Worksheet 28, dặn chuẩn bị Bài 29 (slide 48).",
            "en": "T comments, sets Worksheet 28 and asks Ss to prepare Lesson 29 (slide 48).",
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
