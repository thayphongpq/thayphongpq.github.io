/* Bài giảng song ngữ – Tin học 10 – Bài 31. Thực hành viết chương trình đơn giản
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai31",
  pptx: "tin10-bai31/",
  tieuDe: { vi: "Bài 31. Thực hành viết chương trình đơn giản", en: "Lesson 31. Practice: writing simple programs" },

  dich: {
    "BÀI 31:": "LESSON 31:",
    "THỰC HÀNH": "PRACTICE:",
    "VIẾT CHƯƠNG TRÌNH": "WRITING",
    "ĐƠN GIẢN": "SIMPLE PROGRAMS",
    "MỤC TIÊU": "OBJECTIVES",
    "Thực hành viết chương trình đơn giản bằng ngôn ngữ lập trình Python": "Practise writing simple programs in the Python programming language",
    "Thực hành các bước kiểm thử và gỡ lỗi chương trình": "Practise the steps of testing and debugging a program",
    "Các bước để viết một chương trình đơn giản": "The steps to write a simple program",
    "Xác định bài toán": "Define the problem",
    "Mô tả thuật toán": "Describe the algorithm",
    "Viết chương trình": "Write the program",
    "Kiểm thử và gỡ lỗi": "Test and debug",
    "NHIỆM VỤ 1 1": "TASK 1 1",
    "NHIỆM VỤ 2 2": "TASK 2 2",
    "Viết chương trình nhập từ bàn phím số tự nhiên n, kiểm tra n có phải là số nguyên tố hay không. Nếu n là hợp số thì in ra kết quả phân tích n thành tích các thừa số nguyên tố. Chú ý số 1 không là nguyên tố cũng không là hợp số.": "Write a program that reads a natural number n from the keyboard and checks whether n is a prime number. If n is a composite number, print n as a product of prime factors. Note: 1 is neither a prime number nor a composite number.",
    "Yêu cầu của bài toán": "What the problem asks",
    "Kiểm tra số nhập vào là số nguyên tố hay hợp số, nếu là hợp số thì in ra màn hình tích các thừa số nguyên tố của hợp số đó.": "Check whether the input number is prime or composite; if it is composite, print it on the screen as a product of its prime factors.",
    "Đầu vào": "Input",
    "Số tự nhiên n": "A natural number n",
    "Đầu ra": "Output",
    "Thông báo số đó là số nguyên tố hay hợp số. Hiển thị ra màn hình tích các thừa số nguyên tố nếu số đó là hợp số.": "A message saying whether the number is prime or composite. If it is composite, show the product of its prime factors on the screen.",
    "Nếu n=1": "If n=1",
    "In ra màn hình “n không là số nguyên tố”": "Print “n is not a prime number”",
    "Đúng": "Yes",
    "Sai": "No",
    "Nhập n": "Input n",
    "Nếu n là số nguyên tố": "If n is a prime number",
    "In ra màn hình “n là số nguyên tố”": "Print “n is a prime number”",
    "In ra màn hình “n là hợp số”": "Print “n is a composite number”",
    "Phân tích n ra thừa số nguyên tố và hiển thị ra màn hình": "Factorise n into prime factors and show them on the screen",
    "Chương trình:": "Program:",
    'n=int(input("Nhập số tự nhiên n: "))': 'n=int(input("Enter a natural number n: "))',
    'print(n, "không là số nguyên tố")': 'print(n, "is not a prime number")',
    'print(n, "là số nguyên tố")': 'print(n, "is a prime number")',
    'print(n, "là hợp số")': 'print(n, "is a composite number")',
    "Kiểm tra n là số hợp số, số nguyên tố hay không phải là số nguyên tố.": "Check whether n is a composite number, a prime number, or not a prime number.",
    "Nếu là hợp số thì phân tích ra thành thừa số nguyên tố": "If it is composite, factorise it into prime factors",
    "Hiển thị kết quả": "Show the result",
    "Hiển thị tích các thừa số nguyên tố của hợp số": "Show the composite number as a product of prime factors",
    "VL while 1": "while loop 1",
    "VL while 2": "while loop 2",
    "VL while": "while loop",
    "VL for": "for loop",
    "7 là số nguyên tố": "7 is a prime number",
    "8 là hợp số": "8 is a composite number",
    "Viết chương trình nhập từ bàn phím ba số thực a, b, c và tìm nghiệm của phương trình bậc hai: ax2 + bx + c =0.": "Write a program that reads three real numbers a, b, c from the keyboard and finds the roots of the quadratic equation ax² + bx + c = 0.",
    "Giải phương trình bậc hai ax2 + bx + c =0": "Solve the quadratic equation ax² + bx + c = 0",
    "Các số thực a, b, c": "The real numbers a, b, c",
    "Nghiệm của phương trình bậc hai ax2 + bx + c =0": "The roots of the quadratic equation ax² + bx + c = 0",
    "Nếu a=0": "If a=0",
    "PT có 1 nghiệm: -c/b": "One root: -c/b",
    "Nhập a, b, c": "Input a, b, c",
    "PT vô nghiệm": "No roots",
    "PT có vô số nghiệm": "Infinitely many roots",
    "Nếu b=0": "If b=0",
    "PT có 1 nghiệm: -b/2a": "One (double) root: -b/2a",
    "Nếu b2-4ac>0": "If b²-4ac>0",
    "PT có 2 nghiệm": "Two roots",
    "Nếu b2-4ac=0": "If b²-4ac=0",
    "Nếu c=0": "If c=0",
    "Giải phương trình bậc nhất": "Solve the linear equation",
    "Giải phương trình bậc hai": "Solve the quadratic equation",
    "LUYỆN TẬP": "EXERCISES",
    "1. Chương trình:": "1. Program:",
    'a=float(input("Nhập số thực dương: "))': 'a=float(input("Enter a positive real number: "))',
    'print("Nhập sai, số a phải lớn hơn 0. Nhập lại")': 'print("Wrong input, a must be greater than 0. Enter again")',
    "Nếu a>0": "If a>0",
    "Nhập a": "Input a",
    "- Nhập sai": "- Wrong input",
    "- Nhập a": "- Input a",
    "Hàm in 5 bảng cửu chương (từ m đến n)": "A function that prints 5 multiplication tables (from m to n)",
    "ra màn hình:": "on the screen:",
    "Chương trình chính:": "Main program:",
    "VẬN DỤNG": "APPLICATION",
    "Hàm kiểm tra năm nhuận:": "A function that checks leap years:",
    "Chương trình tính số năm nhuận giữa hai năm Y1 và Y2:": "A program that counts the leap years between two years Y1 and Y2:",
    'y1=int(input("Nhập năm thứ nhất:"))': 'y1=int(input("Enter the first year:"))',
    'y2=int(input("Nhập năm thứ hai:"))': 'y2=int(input("Enter the second year:"))',
    'print("Năm thứ hai phải lớn hơn năm thứ nhất. Nhập lại!")': 'print("The second year must be greater than the first year. Enter again!")',
    'print("Từ năm ", y1, " đến năm ", y2, " có ", t, " năm nhuận")': 'print("From ", y1, " to ", y2, " there are ", t, " leap years")',
    "Chương trình tính xem trong thế kỉ XXI có bao nhiêu năm nhuận:": "A program that counts the leap years in the 21st century:",
    'print("Thế kỉ XXI có ", t, " năm nhuận")': 'print("The 21st century has ", t, " leap years")',
    'a=int(input("Nhập số tự nhiên thứ nhất"))': 'a=int(input("Enter the first natural number"))',
    'b=int(input("Nhập số tự nhiên thứ hai"))': 'b=int(input("Enter the second natural number"))',
    'print("ƯCLN của a và b là: ",UCLN(a,b))': 'print("The GCD of a and b is: ",UCLN(a,b))',
    "UCLN=b=4": "GCD=b=4"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we have Lesson 31: practice writing simple programs.", "Hôm nay chúng ta học Bài 31: Thực hành viết chương trình đơn giản."],
        ["We will write two programs: one about prime numbers and one about quadratic equations.", "Chúng ta sẽ viết hai chương trình: một về số nguyên tố, một về phương trình bậc hai."]
      ],
      lenh: [
        ["Open your textbooks to page 149, please.", "Các em mở sách trang 149."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["simple program", "/ˈsɪmpl ˈprəʊɡræm/", "chương trình đơn giản"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we practise writing simple programs in Python.", "Thứ nhất, thực hành viết chương trình đơn giản bằng Python."],
        ["Second, we practise testing and debugging: we set a breakpoint and run the program step by step.", "Thứ hai, thực hành kiểm thử và gỡ lỗi: đặt điểm dừng và chạy chương trình từng bước."]
      ],
      hoiGV: [["Who can read the objectives aloud?", "Em nào đọc to mục tiêu?", "Practise writing simple programs in Python; practise testing and debugging."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["debug", "/ˌdiːˈbʌɡ/", "gỡ lỗi"], ["test", "/test/", "kiểm thử"]],
      meo: "SGK (tr. 149) ghi mục tiêu thứ hai là “gỡ rối chương trình bằng công cụ debug – thiết lập điểm dừng và chạy theo từng lệnh”; slide viết gọn “kiểm thử và gỡ lỗi”."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "PRIME",
          hang: [
            { dap: "PYTHON", vt: 0, goiY: { vi: "Ngôn ngữ lập trình chúng ta đang học.", en: "The programming language we are learning." } },
            { dap: "FOR", vt: 2, goiY: { vi: "Lệnh lặp với số lần lặp biết trước, thường đi cùng range().", en: "The loop with a known number of repetitions, often used with range()." } },
            { dap: "INPUT", vt: 0, goiY: { vi: "Lệnh nhập dữ liệu từ bàn phím.", en: "The command that reads data from the keyboard." } },
            { dap: "NUMBER", vt: 2, goiY: { vi: "Từ tiếng Anh nghĩa là “số”. Ví dụ: 7 là một ___.", en: "The English word for “số”. For example, 7 is a ___." } },
            { dap: "WHILE", vt: 4, goiY: { vi: "Lệnh lặp với số lần lặp chưa biết trước.", en: "The loop with an unknown number of repetitions." } }
          ],
          loiKet: { vi: "PRIME – nguyên tố! Prime number là số nguyên tố, chương trình đầu tiên hôm nay kiểm tra số nguyên tố.", en: "PRIME! A prime number is our first program today." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["The rows are words from our Python lessons.", "Các hàng ngang là từ trong các bài học Python."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "W-H-I-L-E…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "PRIME – as in prime number (số nguyên tố)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["prime number", "/praɪm ˈnʌmbə(r)/", "số nguyên tố"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại lệnh lặp, input và dẫn vào Nhiệm vụ 1: từ khóa PRIME (prime number = số nguyên tố). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ---- Thêm: nhắc lại kiến thức ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Nhắc lại: số nguyên tố, hợp số, phương trình bậc hai", en: "Review: prime numbers, composite numbers, quadratic equations" },
      khoi: [
        { ds: [
          { vi: "Số nguyên tố: số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó. Ví dụ: 2, 3, 5, 7, 11.", en: "A prime number is a natural number greater than 1 with exactly two divisors: 1 and itself. For example: 2, 3, 5, 7, 11." },
          { vi: "Hợp số: số tự nhiên lớn hơn 1 có nhiều hơn hai ước. Ví dụ: 4, 6, 8, 100 = 2 × 2 × 5 × 5.", en: "A composite number is a natural number greater than 1 with more than two divisors. For example: 4, 6, 8, 100 = 2 × 2 × 5 × 5." },
          { vi: "Số 1 không là số nguyên tố, cũng không là hợp số.", en: "1 is neither prime nor composite." },
          { vi: "Phương trình ax² + bx + c = 0 (a ≠ 0): Δ = b² – 4ac; Δ > 0: hai nghiệm, Δ = 0: nghiệm kép, Δ < 0: vô nghiệm.", en: "For ax² + bx + c = 0 (a ≠ 0): Δ = b² – 4ac; Δ > 0: two roots, Δ = 0: a double root, Δ < 0: no real roots." }
        ] }
      ],
      giang: [
        ["Before we code, let's review some maths.", "Trước khi lập trình, cùng ôn lại chút toán."],
        ["A prime number has exactly two divisors. A composite number has more than two.", "Số nguyên tố có đúng hai ước. Hợp số có nhiều hơn hai ước."]
      ],
      hoiGV: [
        ["Is 9 a prime number?", "9 có phải số nguyên tố không?", "No, 9 = 3 × 3, it is composite (không, 9 là hợp số)."],
        ["Factorise 12 into prime factors.", "Phân tích 12 ra thừa số nguyên tố.", "12 = 2 × 2 × 3."],
        ["How many roots does x² – 2x + 1 = 0 have?", "x² – 2x + 1 = 0 có mấy nghiệm?", "Δ = 0, one double root x = 1 (nghiệm kép)."]
      ],
      tu: [["composite number", "/ˈkɒmpəzɪt ˈnʌmbə(r)/", "hợp số"], ["divisor", "/dɪˈvaɪzə(r)/", "ước"], ["prime factor", "/praɪm ˈfæktə(r)/", "thừa số nguyên tố"], ["quadratic equation", "/kwɒˈdrætɪk ɪˈkweɪʒn/", "phương trình bậc hai"]],
      lenh: [["Answer in English if you can.", "Các em cố gắng trả lời bằng tiếng Anh."]]
    },

    /* ===== 3. Các bước viết chương trình ===== */
    {
      ppt: 3, tieu: { vi: "Các bước viết một chương trình đơn giản", en: "Steps to write a simple program" },
      giang: [
        ["There are four steps to write a simple program.", "Có bốn bước để viết một chương trình đơn giản."],
        ["Step one: define the problem – the input and the output. Step two: describe the algorithm.", "Bước 1: xác định bài toán – đầu vào và đầu ra. Bước 2: mô tả thuật toán."],
        ["Step three: write the program. Step four: test and debug it.", "Bước 3: viết chương trình. Bước 4: kiểm thử và gỡ lỗi."]
      ],
      hoiGV: [["What is the first step?", "Bước đầu tiên là gì?", "Define the problem (xác định bài toán)."]],
      tu: [["define", "/dɪˈfaɪn/", "xác định"], ["algorithm", "/ˈælɡərɪðəm/", "thuật toán"], ["step", "/step/", "bước"]],
      meo: "Bốn bước này không có nguyên văn trong SGK Bài 31 (thầy hệ thống lại, khớp Bài 1 “Thông tin và xử lí thông tin”/Bài 30). Ta áp dụng đủ bốn bước cho cả hai nhiệm vụ."
    },

    /* ===== 4. Hai nhiệm vụ ===== */
    {
      ppt: 4, tieu: { vi: "Hai nhiệm vụ", en: "Two tasks" },
      giang: [
        ["Today we have two tasks.", "Hôm nay chúng ta có hai nhiệm vụ."],
        ["Task 1: prime numbers and prime factors. Task 2: solving a quadratic equation.", "Nhiệm vụ 1: số nguyên tố và thừa số nguyên tố. Nhiệm vụ 2: giải phương trình bậc hai."]
      ],
      tu: [["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 5. NV1 – xác định bài toán ===== */
    {
      ppt: 5, tieu: { vi: "Nhiệm vụ 1: xác định bài toán", en: "Task 1: define the problem" },
      giang: [
        ["Task 1: read a natural number n and check if n is a prime number.", "Nhiệm vụ 1: nhập số tự nhiên n, kiểm tra n có phải số nguyên tố không."],
        ["If n is composite, print n as a product of prime factors.", "Nếu n là hợp số, in n dưới dạng tích các thừa số nguyên tố."],
        ["The input is a natural number n. The output is a message, and the prime factors if n is composite.", "Đầu vào là số tự nhiên n. Đầu ra là thông báo, kèm các thừa số nguyên tố nếu n là hợp số."]
      ],
      hoiGV: [
        ["What is the input?", "Đầu vào là gì?", "A natural number n (số tự nhiên n)."],
        ["What is the output for n = 100?", "Với n = 100 thì đầu ra là gì?", "100 is composite: 100 = 2 × 2 × 5 × 5."]
      ],
      tu: [["input", "/ˈɪnpʊt/", "đầu vào"], ["output", "/ˈaʊtpʊt/", "đầu ra"], ["natural number", "/ˈnætʃrəl ˈnʌmbə(r)/", "số tự nhiên"], ["product", "/ˈprɒdʌkt/", "tích"]]
    },

    /* ===== 6. NV1 – mô tả thuật toán ===== */
    {
      ppt: 6, tieu: { vi: "Nhiệm vụ 1: mô tả thuật toán (sơ đồ khối)", en: "Task 1: describe the algorithm (flowchart)" },
      giang: [
        ["Here is the flowchart. First, input n.", "Đây là sơ đồ khối. Đầu tiên nhập n."],
        ["If n equals 1, print “n is not a prime number”.", "Nếu n bằng 1, in “n không là số nguyên tố”."],
        ["Otherwise, if n is prime, print “n is a prime number”. If not, print “n is a composite number” and factorise n.", "Ngược lại, nếu n nguyên tố thì in “n là số nguyên tố”; nếu không thì in “n là hợp số” và phân tích n ra thừa số nguyên tố."]
      ],
      hoiGV: [
        ["What happens when n = 1?", "Khi n = 1 thì sao?", "The program prints “1 is not a prime number” (in 1 không là số nguyên tố)."],
        ["Which branch does n = 7 follow?", "n = 7 đi theo nhánh nào?", "Yes at “n is prime” → print “7 is a prime number”."]
      ],
      tu: [["flowchart", "/ˈfləʊtʃɑːt/", "sơ đồ khối"], ["branch", "/brɑːntʃ/", "nhánh"], ["factorise", "/ˈfæktəraɪz/", "phân tích ra thừa số"]]
    },

    /* ===== 7. NV1 – chương trình chính ===== */
    {
      ppt: 7, tieu: { vi: "Nhiệm vụ 1: chương trình chính", en: "Task 1: the main program" },
      giang: [
        ["Now we turn the flowchart into Python. Each block becomes a command.", "Bây giờ chuyển sơ đồ khối thành Python. Mỗi khối thành một lệnh."],
        ["We use if, elif and else. prime(n) checks if n is prime. TSNT(n) prints the prime factors.", "Ta dùng if, elif, else. prime(n) kiểm tra n nguyên tố; TSNT(n) in các thừa số nguyên tố."]
      ],
      hoiGV: [
        ["What does elif mean?", "elif nghĩa là gì?", "else if – otherwise, if … (ngược lại, nếu …)."],
        ["Which two functions do we need to write?", "Ta cần viết hai hàm nào?", "prime(n) and TSNT(n)."]
      ],
      tu: [["main program", "/meɪn ˈprəʊɡræm/", "chương trình chính"], ["condition", "/kənˈdɪʃn/", "điều kiện"]],
      meo: "Đã sửa trên trang web: các dấu nháy cong (“ “) trong input và ba lệnh print → nháy thẳng \"…\" (nháy cong làm Python báo lỗi cú pháp). Chương trình của thầy chia thành hàm prime và TSNT; SGK (tr. 149) viết liền một khối với biến m, NT, count – ô chạy thử phía sau có cả hai cách."
    },

    /* ===== 8. NV1 – hàm prime ===== */
    {
      ppt: 8, tieu: { vi: "Nhiệm vụ 1: hàm prime(n)", en: "Task 1: the function prime(n)" },
      giang: [
        ["The function prime(n) counts the divisors of n from 1 to n – 1 in the variable C.", "Hàm prime(n) đếm các ước của n từ 1 đến n – 1 trong biến C."],
        ["If C equals 1, the only divisor is 1, so n is prime and the function returns True.", "Nếu C bằng 1 thì ước duy nhất là 1, n nguyên tố, hàm trả lại True."]
      ],
      hoiGV: [
        ["For n = 6, what is C?", "Với n = 6, C bằng bao nhiêu?", "3 (divisors 1, 2, 3) → False."],
        ["For n = 7, what is C?", "Với n = 7, C bằng bao nhiêu?", "1 → True."]
      ],
      tu: [["divisor", "/dɪˈvaɪzə(r)/", "ước"], ["count", "/kaʊnt/", "đếm"], ["return", "/rɪˈtɜːn/", "trả lại"]],
      meo: "Có thể hỏi thêm học sinh giỏi: chỉ cần thử k từ 2 đến √n là đủ (nhanh hơn nhiều với n lớn)."
    },

    /* ===== 9. NV1 – hàm TSNT ===== */
    {
      ppt: 9, tieu: { vi: "Nhiệm vụ 1: hàm TSNT(n)", en: "Task 1: the function TSNT(n)" },
      giang: [
        ["TSNT(n) finds the prime factors. k starts at 2. While n is not divisible by k, k increases by 1.", "TSNT(n) tìm thừa số nguyên tố. k bắt đầu từ 2; khi n chưa chia hết cho k thì tăng k thêm 1."],
        ["When n is divisible by k, k is a prime factor: we append it to NT and divide n by k.", "Khi n chia hết cho k, k là một thừa số nguyên tố: thêm vào NT và chia n cho k."],
        ["Finally the for loop prints the factors with “x” between them.", "Cuối cùng vòng for in các thừa số, xen giữa là “x”."]
      ],
      hoiGV: [
        ["For n = 12, what is the list NT?", "Với n = 12, danh sách NT là gì?", "[2, 2, 3]"],
        ["Why do we use end=\" \"?", "Vì sao dùng end=\" \"?", "To stay on the same line (để in trên cùng một dòng)."]
      ],
      tu: [["append", "/əˈpend/", "thêm vào cuối"], ["divisible by", "/dɪˈvɪzəbl baɪ/", "chia hết cho"], ["list", "/lɪst/", "danh sách"]],
      meo: "Đã sửa trên trang web: print(NT[i], “x”, end=“ “) → print(NT[i], \"x\", end=\" \") (nháy cong → nháy thẳng)."
    },

    /* ===== 10. Sơ đồ khối đầy đủ ===== */
    {
      ppt: 10, tieu: { vi: "Nhiệm vụ 1: sơ đồ và chương trình", en: "Task 1: flowchart and program" },
      giang: [
        ["Let's look at the flowchart again and match each block with the code.", "Cùng xem lại sơ đồ khối và ghép từng khối với đoạn mã."]
      ],
      hoiGV: [["Which block is the function TSNT?", "Khối nào ứng với hàm TSNT?", "“Factorise n into prime factors and show them on the screen”."]]
    },

    /* ===== 11. Chương trình đầy đủ ===== */
    {
      ppt: 11, tieu: { vi: "Nhiệm vụ 1: chương trình đầy đủ", en: "Task 1: the complete program" },
      giang: [
        ["Here is the complete program: the main program and the two functions.", "Đây là chương trình đầy đủ: chương trình chính và hai hàm."],
        ["In the file, the functions must be written before the main program.", "Trong tệp, các hàm phải viết trước chương trình chính."]
      ],
      hoiGV: [
        ["What happens if we call prime(n) before def prime?", "Nếu gọi prime(n) trước dòng def prime thì sao?", "NameError: name 'prime' is not defined."],
        ["What does the program print for n = 12?", "Với n = 12 chương trình in gì?", "12 là hợp số, then 2 x 2 x 3."]
      ],
      tu: [["complete", "/kəmˈpliːt/", "đầy đủ"], ["call a function", "/kɔːl ə ˈfʌŋkʃn/", "gọi hàm"]],
      meo: "Đã sửa trên trang web: các dấu nháy cong trong input/print → nháy thẳng. Trên slide chương trình chính ở bên trái (đọc trước), nhưng khi gõ vào tệp phải đặt hai hàm prime, TSNT lên trước. Lưu ý: TSNT(n) chỉ in các thừa số (2 x 2 x 3), không in “12 =” như SGK."
    },

    /* ---- Thêm: thử ngay NV1 ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thử ngay: chương trình Nhiệm vụ 1", en: "Try it: the Task 1 program" },
      khoi: [
        { p: { vi: "Ô trên: chương trình trên slide (có hàm). Ô dưới: chương trình phantichnt.py của SGK. Đổi số trong ô “Dữ liệu vào” rồi bấm ▶ Chạy.", en: "Top cell: the program on the slides (with functions). Bottom cell: phantichnt.py from the textbook. Change the number in the input box and click ▶ Chạy (Run)." } },
        { py: "def prime(n):\n    C = 0\n    k = 1\n    while k < n:\n        if n % k == 0:\n            C = C + 1\n        k = k + 1\n    if C == 1:\n        return True\n    else:\n        return False\n\ndef TSNT(n):\n    k = 2\n    NT = []\n    while n > 1:\n        while n % k != 0:\n            k = k + 1\n        NT.append(k)\n        n = n // k\n    for i in range(len(NT)):\n        if i < len(NT) - 1:\n            print(NT[i], \"x\", end=\" \")\n        else:\n            print(NT[i])\n\n# Chương trình chính\nn = int(input(\"Nhập số tự nhiên n: \"))\nif n == 1:\n    print(n, \"không là số nguyên tố\")\nelif prime(n):\n    print(n, \"là số nguyên tố\")\nelse:\n    print(n, \"là hợp số\")\n    TSNT(n)", vao: "100" },
        { py: "# phantichnt.py (SGK tr. 149)\nn = int(input(\"Nhập số tự nhiên n: \"))\nm = n\nk = 2\nNT = []\nwhile m > 1:\n    while m%k != 0:\n        k = k + 1\n    NT.append(k)\n    m = m//k\ncount = len(NT)\nif count == 0:\n    print(n,\"không là số nguyên tố\")\nelif count == 1:\n    print(n,\"là số nguyên tố\")\nelse:\n    print(n,\"là hợp số\")\n    print(n,\"=\",end = \" \")\n    for i in range(count):\n        if i < count - 1:\n            print(NT[i],\"x\",end = \" \")\n        else:\n            print(NT[i])", vao: "100" }
      ],
      giang: [
        ["Run both cells with n = 100. Both say 100 is composite: 2 x 2 x 5 x 5.", "Chạy hai ô với n = 100. Cả hai đều báo 100 là hợp số: 2 x 2 x 5 x 5."],
        ["Now try 1, 7, 12 and 97.", "Bây giờ thử 1, 7, 12 và 97."]
      ],
      hoiGV: [
        ["How is the textbook program different?", "Chương trình SGK khác ở đâu?", "No functions; it uses len(NT): 0 → not prime, 1 → prime, more → composite (không dùng hàm, dựa vào độ dài NT)."],
        ["Why does the textbook program use m = n?", "Vì sao chương trình SGK dùng m = n?", "To keep n unchanged for printing (giữ nguyên n để in ra)."]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết. Theo SGK, len(NT) = 1 khi và chỉ khi n là số nguyên tố; n = 1 thì NT rỗng."
    },

    /* ===== 12. Tóm tắt chương trình ===== */
    {
      ppt: 12, tieu: { vi: "Nhiệm vụ 1: chương trình làm những gì", en: "Task 1: what the program does" },
      giang: [
        ["Let's sum up. The program checks whether n is composite, prime, or not prime.", "Tóm lại: chương trình kiểm tra n là hợp số, số nguyên tố hay không phải số nguyên tố."],
        ["If n is composite, it factorises n and shows the product of prime factors.", "Nếu n là hợp số, chương trình phân tích n và hiển thị tích các thừa số nguyên tố."]
      ],
      hoiGV: [["Which part of the program shows the result?", "Phần nào của chương trình hiển thị kết quả?", "The print commands, and the for loop in TSNT (các lệnh print)."]],
      tu: [["result", "/rɪˈzʌlt/", "kết quả"], ["display", "/dɪˈspleɪ/", "hiển thị"]]
    },

    /* ---- Thêm: gỡ lỗi với điểm dừng ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Gỡ lỗi: đặt điểm dừng, chạy từng bước (SGK tr. 150)", en: "Debugging: set a breakpoint, run step by step (textbook p. 150)" },
      khoi: [
        { ds: [
          { vi: "Đặt điểm dừng (breakpoint) ở dòng lệnh m = m//k (trong ảnh SGK là dòng 20).", en: "Set a breakpoint at the line m = m//k (line 20 in the textbook picture)." },
          { vi: "Chạy ở chế độ gỡ lỗi (Debug): chương trình dừng trước điểm dừng, dòng đó được tô màu.", en: "Run in Debug mode: the program stops before the breakpoint, and that line is highlighted." },
          { vi: "Quan sát các biến n, m, k, NT; nháy nút ▶ để chạy tiếp.", en: "Watch the variables n, m, k, NT; click ▶ to continue." }
        ], so: true },
        { bang: {
          dau: [{ vi: "k", en: "k" }, { vi: "m", en: "m" }, { vi: "n", en: "n" }, { vi: "NT", en: "NT" }, { vi: "Kết thúc", en: "End" }],
          hang: [
            [{ vi: "2", en: "2" }, { vi: "100", en: "100" }, { vi: "100", en: "100" }, { vi: "[2]", en: "[2]" }, { vi: "–", en: "–" }],
            [{ vi: "2", en: "2" }, { vi: "50", en: "50" }, { vi: "100", en: "100" }, { vi: "[2, 2]", en: "[2, 2]" }, { vi: "–", en: "–" }],
            [{ vi: "5", en: "5" }, { vi: "25", en: "25" }, { vi: "100", en: "100" }, { vi: "[2, 2, 5]", en: "[2, 2, 5]" }, { vi: "–", en: "–" }],
            [{ vi: "5", en: "5" }, { vi: "5", en: "5" }, { vi: "100", en: "100" }, { vi: "[2, 2, 5, 5]", en: "[2, 2, 5, 5]" }, { vi: "–", en: "–" }],
            [{ vi: "–", en: "–" }, { vi: "–", en: "–" }, { vi: "–", en: "–" }, { vi: "–", en: "–" }, { vi: "Thông báo: 100 = 2 × 2 × 5 × 5", en: "Message: 100 = 2 × 2 × 5 × 5" }]
          ]
        } }
      ],
      giang: [
        ["A breakpoint is a place where the program stops, so we can look at the variables.", "Điểm dừng là chỗ chương trình dừng lại để ta xem giá trị các biến."],
        ["With n = 100, the program stops four times. The table shows k, m, n and NT each time.", "Với n = 100, chương trình dừng bốn lần. Bảng cho thấy k, m, n, NT mỗi lần dừng."]
      ],
      hoiGV: [
        ["At the third stop, what are k and m?", "Ở lần dừng thứ ba, k và m bằng bao nhiêu?", "k = 5, m = 25."],
        ["Does n change?", "n có thay đổi không?", "No, n is always 100 (không, n luôn là 100)."]
      ],
      lenh: [["Set a breakpoint and run the program in Debug mode.", "Đặt điểm dừng rồi chạy chương trình ở chế độ Debug."]],
      tu: [["breakpoint", "/ˈbreɪkpɔɪnt/", "điểm dừng"], ["step by step", "/step baɪ step/", "từng bước"], ["variable", "/ˈveəriəbl/", "biến"]],
      meo: "Ảnh SGK chụp phần mềm Wing IDE (thẻ Stack Data). Trong IDLE: mở Debug > Debugger, nháy phải dòng lệnh > Set Breakpoint, rồi Run Module; bấm Go/Step để chạy tiếp. SGK ghi “dòng 20” theo tệp trong ảnh, khối mã in ở tr. 149 thì dòng m = m//k là dòng 12 – nên nói “dòng lệnh m = m//k”."
    },

    /* ===== 13. Kiểm thử n = 7 ===== */
    {
      ppt: 13, tieu: { vi: "Kiểm thử với n = 7", en: "Testing with n = 7" },
      giang: [
        ["Let's test the program by hand with n = 7.", "Cùng kiểm thử chương trình bằng tay với n = 7."],
        ["In the inner while loop, k goes 2, 3, 4, 5, 6, 7. Only 7 divides 7, so NT = [7] and m becomes 1.", "Ở vòng while trong, k lần lượt 2, 3, 4, 5, 6, 7. Chỉ 7 chia hết 7 nên NT = [7], m thành 1."],
        ["count = 1, so the program prints “7 is a prime number”.", "count = 1 nên chương trình in “7 là số nguyên tố”."]
      ],
      hoiGV: [["How many times does the outer while loop run?", "Vòng while ngoài chạy mấy lần?", "Once (một lần)."]],
      tu: [["trace table", "/treɪs ˈteɪbl/", "bảng theo dõi"], ["inner loop", "/ˈɪnə(r) luːp/", "vòng lặp trong"], ["outer loop", "/ˈaʊtə(r) luːp/", "vòng lặp ngoài"]],
      meo: "Bảng theo dõi dùng chương trình phantichnt.py của SGK (có m, count). VL = vòng lặp."
    },

    /* ===== 14. Kiểm thử n = 8 ===== */
    {
      ppt: 14, tieu: { vi: "Kiểm thử với n = 8", en: "Testing with n = 8" },
      giang: [
        ["Now n = 8. k = 2 divides 8, 4 and 2, so NT = [2, 2, 2] and m goes 8, 4, 2, 1.", "Bây giờ n = 8. k = 2 chia hết 8, 4 và 2 nên NT = [2, 2, 2], m lần lượt 8, 4, 2, 1."],
        ["count = 3, so 8 is composite. The for loop prints 2 x 2 x 2.", "count = 3 nên 8 là hợp số. Vòng for in 2 x 2 x 2."]
      ],
      hoiGV: [
        ["What is i in the last step of the for loop?", "Ở bước cuối của vòng for, i bằng bao nhiêu?", "2 (i = count – 1)."],
        ["What does the program print for n = 9?", "Với n = 9 chương trình in gì?", "9 là hợp số, 9 = 3 x 3."]
      ],
      tu: [["composite", "/ˈkɒmpəzɪt/", "hợp số"]],
      meo: "Theo chương trình SGK, trước dãy thừa số còn in “8 =” (print(n,\"=\",end=\" \")); bảng trên slide chỉ ghi phần thừa số."
    },

    /* ===== 15. Video n = 7 ===== */
    {
      ppt: 15, tieu: { vi: "Kiểm thử n = 7 (làm mẫu)", en: "Testing n = 7 (demo)" },
      giang: [["Watch me on the computer. The program is run step by step with n = 7.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình từng bước với n = 7."]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 16. Video n = 8 ===== */
    {
      ppt: 16, tieu: { vi: "Kiểm thử n = 8 (làm mẫu)", en: "Testing n = 8 (demo)" },
      giang: [["Watch me on the computer. Check the values of m, k and NT with n = 8.", "Các em xem thầy/cô làm mẫu trên máy. Kiểm tra giá trị m, k, NT với n = 8."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Với hàm TSNT trên slide, TSNT(12) in ra gì?", en: "With the function TSNT on the slides, what does TSNT(12) print?" },
          chon: [{ vi: "2 x 6", en: "2 x 6" }, { vi: "2 x 2 x 3", en: "2 x 2 x 3" }, { vi: "3 x 4", en: "3 x 4" }, { vi: "12", en: "12" }],
          dung: 1,
          giai: { vi: "12 → 6 → 3 → 1, các thừa số 2, 2, 3.", en: "12 → 6 → 3 → 1, the factors are 2, 2, 3." }
        } },
        { hoi: {
          cau: { vi: "Trong chương trình SGK, nhập n = 1 thì len(NT) bằng bao nhiêu?", en: "In the textbook program, if n = 1, what is len(NT)?" },
          chon: [{ vi: "0", en: "0" }, { vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 0,
          giai: { vi: "m = 1 nên vòng while m > 1 không chạy, NT rỗng → in “1 không là số nguyên tố”.", en: "m = 1, so the loop while m > 1 does not run; NT is empty → “1 is not a prime number”." }
        } },
        { hoi: {
          cau: { vi: "Điểm dừng (breakpoint) dùng để làm gì?", en: "What is a breakpoint for?" },
          chon: [{ vi: "Kết thúc chương trình", en: "To end the program" }, { vi: "Dừng tạm để xem giá trị các biến", en: "To pause and look at the variables" }, { vi: "Xóa một dòng lệnh", en: "To delete a line" }, { vi: "Lưu chương trình", en: "To save the program" }],
          dung: 1,
          giai: { vi: "Chương trình dừng tạm ở điểm dừng để ta quan sát biến, rồi chạy tiếp.", en: "The program pauses at the breakpoint so we can watch the variables, then continues." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 17. Chuyển sang NV2 ===== */
    {
      ppt: 17, tieu: { vi: "Chuyển sang Nhiệm vụ 2", en: "Moving on to Task 2" },
      giang: [["Well done! Now let's move on to Task 2.", "Tốt lắm! Bây giờ chuyển sang Nhiệm vụ 2."]]
    },

    /* ===== 18. NV2 – xác định bài toán ===== */
    {
      ppt: 18, tieu: { vi: "Nhiệm vụ 2: xác định bài toán", en: "Task 2: define the problem" },
      giang: [
        ["Task 2: read three real numbers a, b, c and solve the equation ax² + bx + c = 0.", "Nhiệm vụ 2: nhập ba số thực a, b, c và giải phương trình ax² + bx + c = 0."],
        ["The input is a, b, c. The output is the roots of the equation.", "Đầu vào là a, b, c. Đầu ra là nghiệm của phương trình."],
        ["The textbook says we must check all the cases.", "SGK yêu cầu xét đầy đủ các trường hợp."]
      ],
      hoiGV: [
        ["What kind of numbers are a, b and c?", "a, b, c là loại số gì?", "Real numbers – float (số thực)."],
        ["If a = 0, is it still a quadratic equation?", "Nếu a = 0 thì còn là phương trình bậc hai không?", "No, it becomes bx + c = 0, a linear equation (thành phương trình bậc nhất)."]
      ],
      tu: [["real number", "/rɪəl ˈnʌmbə(r)/", "số thực"], ["root / solution", "/ruːt/ /səˈluːʃn/", "nghiệm"], ["solve", "/sɒlv/", "giải"]]
    },

    /* ===== 19. NV2 – thuật toán ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 2: mô tả thuật toán", en: "Task 2: describe the algorithm" },
      giang: [
        ["If a = 0, we solve the linear equation bx + c = 0.", "Nếu a = 0, giải phương trình bậc nhất bx + c = 0."],
        ["If b is not 0, there is one root: –c/b. If b = 0 and c = 0, there are infinitely many roots. If b = 0 and c is not 0, there are no roots.", "b ≠ 0: một nghiệm –c/b. b = 0 và c = 0: vô số nghiệm. b = 0, c ≠ 0: vô nghiệm."],
        ["If a is not 0, we compute delta = b² – 4ac: delta > 0 gives two roots, delta = 0 gives a double root, delta < 0 gives no roots.", "Nếu a ≠ 0, tính delta = b² – 4ac: delta > 0 hai nghiệm, delta = 0 nghiệm kép, delta < 0 vô nghiệm."]
      ],
      hoiGV: [
        ["How many cases are there?", "Có tất cả bao nhiêu trường hợp?", "Six: one root, infinitely many, no roots (a = 0); two roots, double root, no roots (a ≠ 0)."],
        ["Solve 2x – 4 = 0.", "Giải 2x – 4 = 0.", "x = 2."]
      ],
      tu: [["linear equation", "/ˈlɪniə(r) ɪˈkweɪʒn/", "phương trình bậc nhất"], ["infinitely many", "/ˈɪnfɪnətli ˈmeni/", "vô số"], ["double root", "/ˈdʌbl ruːt/", "nghiệm kép"], ["case", "/keɪs/", "trường hợp"]],
      meo: "“b2-4ac” trên sơ đồ là b²–4ac. “PT có 1 nghiệm: -b/2a” hiểu là x = –b/(2a) (nghiệm kép); khi viết mã nhớ đặt ngoặc (2*a)."
    },

    /* ===== 20. NV2 – các hàm ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 2: thiết kế bằng các hàm", en: "Task 2: designing with functions" },
      giang: [
        ["The program uses three functions.", "Chương trình dùng ba hàm."],
        ["NhapDL() reads a, b, c. GiaiPT1(b, c) solves the linear equation. GiaiPT2(a, b, c) solves the quadratic equation.", "NhapDL() nhập a, b, c. GiaiPT1(b, c) giải phương trình bậc nhất. GiaiPT2(a, b, c) giải phương trình bậc hai."]
      ],
      hoiGV: [["Which function solves bx + c = 0?", "Hàm nào giải bx + c = 0?", "GiaiPT1(b, c)."]],
      tu: [["function", "/ˈfʌŋkʃn/", "hàm"], ["design", "/dɪˈzaɪn/", "thiết kế"]]
    },

    /* ===== 21. NV2 – mã các hàm ===== */
    {
      ppt: 21, tieu: { vi: "Nhiệm vụ 2: mã chương trình giaipt.py", en: "Task 2: the code of giaipt.py" },
      giang: [
        ["Here is the code. sqrt(x) returns x to the power 0.5, that is the square root.", "Đây là mã. sqrt(x) trả lại x mũ 0.5, tức căn bậc hai."],
        ["NhapDL() splits the input line and returns three float numbers.", "NhapDL() tách dòng nhập và trả lại ba số thực."],
        ["GiaiPT2 calls GiaiPT1 when a = 0. The main program only calls GiaiPT2.", "GiaiPT2 gọi GiaiPT1 khi a = 0. Chương trình chính chỉ gọi GiaiPT2."],
        ["We use elif: if … elif … else is shorter than nested if … else.", "Ta dùng elif: if … elif … else gọn hơn if … else lồng nhau."]
      ],
      hoiGV: [
        ["What does round(x, 1) do?", "round(x, 1) làm gì?", "It rounds x to one decimal place (làm tròn 1 chữ số thập phân)."],
        ["What is 9**0.5?", "9**0.5 bằng bao nhiêu?", "3.0"]
      ],
      tu: [["square root", "/skweə(r) ruːt/", "căn bậc hai"], ["round", "/raʊnd/", "làm tròn"], ["nested", "/ˈnestɪd/", "lồng nhau"]],
      meo: "Mã trong ảnh lấy từ SGK (tr. 151–152), đúng. Trong ảnh dòng delta = b*b – 4*a*c in dấu “–” kiểu chữ sách; khi gõ phải dùng dấu trừ “-” trên bàn phím."
    },

    /* ---- Thêm: if … elif … else ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Cấu trúc if … elif … else (SGK tr. 151)", en: "The if … elif … else structure (textbook p. 151)" },
      khoi: [
        { cot: [
          [{ p: { vi: "if lồng nhau:", en: "Nested if:" } }, { ma: "if <điều kiện 1>:\n    <nhóm lệnh 1>\nelse:\n    if <điều kiện 2>:\n        <nhóm lệnh 2>\n    else:\n        <nhóm lệnh 3>" }],
          [{ p: { vi: "Viết gọn với elif:", en: "Shorter with elif:" } }, { ma: "if <điều kiện 1>:\n    <nhóm lệnh 1>\nelif <điều kiện 2>:\n    <nhóm lệnh 2>\nelse:\n    <nhóm lệnh 3>" }]
        ] },
        { ghiNho: [
          { vi: "Cấu trúc if … elif … else có thể lồng nhau nhiều lần.", en: "The if … elif … else structure can be nested many times." }
        ] }
      ],
      giang: [
        ["The two models do the same thing. The right one with elif is shorter and easier to read.", "Hai mô hình làm cùng một việc. Mô hình bên phải dùng elif gọn và dễ đọc hơn."],
        ["elif means “else if”.", "elif nghĩa là “ngược lại, nếu”."]
      ],
      hoiGV: [["Where do we use elif in giaipt.py?", "Trong giaipt.py ta dùng elif ở đâu?", "elif c == 0 in GiaiPT1 and elif delta == 0 in GiaiPT2."]],
      tu: [["model", "/ˈmɒdl/", "mô hình"], ["structure", "/ˈstrʌktʃə(r)/", "cấu trúc"]]
    },

    /* ===== 22. Video NV2 ===== */
    {
      ppt: 22, tieu: { vi: "Nhiệm vụ 2: kiểm thử và gỡ lỗi (làm mẫu)", en: "Task 2: testing and debugging (demo)" },
      giang: [["Watch me on the computer. The program is tested with different values of a, b and c.", "Các em xem thầy/cô làm mẫu trên máy: chương trình được thử với nhiều bộ a, b, c."]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay NV2 ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thử ngay: giaipt.py", en: "Try it: giaipt.py" },
      khoi: [
        { p: { vi: "Nhập a, b, c trên một dòng, cách nhau bởi dấu cách. Hãy thử đủ 6 trường hợp: 1 -3 2 · 1 2 1 · 1 0 1 · 0 2 -4 · 0 0 0 · 0 0 5.", en: "Enter a, b, c on one line, separated by spaces. Try all 6 cases: 1 -3 2 · 1 2 1 · 1 0 1 · 0 2 -4 · 0 0 0 · 0 0 5." } },
        { py: "def sqrt(x):\n    return x**0.5\n\ndef NhapDL():\n    s = input(\"Nhập ba số a, b, c cách nhau bởi dấu cách: \")\n    snum = s.split()\n    return float(snum[0]), float(snum[1]), float(snum[2])\n\ndef GiaiPT1(b,c):\n    if b != 0:\n        print(\"Phương trình có một nghiệm duy nhất:\",round(-c/b,1))\n    elif c == 0:\n        print(\"Phương trình có vô số nghiệm\")\n    else:\n        print(\"Phương trình vô nghiệm\")\n\ndef GiaiPT2(a,b,c):\n    if a == 0:\n        GiaiPT1(b,c)\n    else:\n        delta = b*b - 4*a*c\n        if delta > 0:\n            x1 = (-b + sqrt(delta))/(2*a)\n            x2 = (-b - sqrt(delta))/(2*a)\n            print(\"Phương trình có hai nghiệm khác biệt\")\n            print(\"x1 =\",round(x1,1),\"x2 =\",round(x2,1))\n        elif delta == 0:\n            x = (-b / (2*a))\n            print(\"Phương trình có nghiệm kép\")\n            print(\"x1,2 = \",round(x,1))\n        else:\n            print(\"Phương trình vô nghiệm\")\n\n# Chương trình chính\na,b,c = NhapDL()\nGiaiPT2(a,b,c)", vao: "1 -3 2" }
      ],
      giang: [
        ["Run the cell. For 1 -3 2 we get two roots: 2.0 and 1.0.", "Chạy ô. Với 1 -3 2 ta được hai nghiệm 2.0 và 1.0."],
        ["Test all six cases. This is how we test a program: one test for each case.", "Thử đủ sáu trường hợp. Kiểm thử là như vậy: mỗi trường hợp một bộ dữ liệu."]
      ],
      hoiGV: [
        ["What is printed for 1 2 1?", "Với 1 2 1 chương trình in gì?", "Phương trình có nghiệm kép, x1,2 = -1.0."],
        ["What happens if we enter only two numbers?", "Nếu chỉ nhập hai số thì sao?", "IndexError: list index out of range (lỗi chỉ số)."]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      tu: [["test case", "/test keɪs/", "bộ dữ liệu kiểm thử"]],
      meo: "Nhập 0 2 0 sẽ in nghiệm -0.0 (do -c/b với số thực) – có thể dùng để học sinh giỏi thảo luận. So sánh delta == 0 với số thực đôi khi sai do làm tròn."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Nhập 0 0 5 vào giaipt.py, chương trình in gì?", en: "We enter 0 0 5 into giaipt.py. What is printed?" },
          chon: [{ vi: "Phương trình có vô số nghiệm", en: "Infinitely many roots" }, { vi: "Phương trình vô nghiệm", en: "No roots" }, { vi: "Phương trình có nghiệm kép", en: "A double root" }, { vi: "Báo lỗi chia cho 0", en: "A division-by-zero error" }],
          dung: 1,
          giai: { vi: "a = 0 → GiaiPT1(0, 5): b = 0, c ≠ 0 → vô nghiệm.", en: "a = 0 → GiaiPT1(0, 5): b = 0 and c ≠ 0 → no roots." }
        } },
        { hoi: {
          cau: { vi: "Với a = 1, b = 4, c = 4 thì delta bằng bao nhiêu?", en: "With a = 1, b = 4, c = 4, what is delta?" },
          chon: [{ vi: "0", en: "0" }, { vi: "32", en: "32" }, { vi: "-16", en: "-16" }, { vi: "16", en: "16" }],
          dung: 0,
          giai: { vi: "16 – 16 = 0 → nghiệm kép x = -2.0.", en: "16 – 16 = 0 → a double root x = -2.0." }
        } }
      ],
      giang: [["Let's check again. Choose the correct answer.", "Cùng kiểm tra lại. Các em chọn đáp án đúng."]],
      lenh: [["Show me your answer: A, B, C or D.", "Giơ tay chọn đáp án: A, B, C hay D."]]
    },

    /* ===== 23. Luyện tập 1 ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập 1: nhập số thực dương", en: "Exercise 1: input a positive real number" },
      giang: [
        ["Exercise 1: input a positive real number a. If a is less than or equal to 0, print a message and ask again.", "Bài 1: nhập số thực dương a. Nếu a nhỏ hơn hoặc bằng 0 thì thông báo và yêu cầu nhập lại."],
        ["The while loop repeats until the input is correct.", "Vòng while lặp lại cho đến khi nhập đúng."]
      ],
      hoiGV: [
        ["Why do we use while, not if?", "Vì sao dùng while mà không dùng if?", "The user may enter wrong data many times (người dùng có thể nhập sai nhiều lần)."],
        ["If we enter -2, then 0, then 3, how many messages do we see?", "Nhập -2, rồi 0, rồi 3 thì thấy mấy thông báo?", "Two (hai)."]
      ],
      tu: [["positive", "/ˈpɒzətɪv/", "dương"], ["check input data", "/tʃek ˈɪnpʊt ˈdeɪtə/", "kiểm tra dữ liệu nhập"], ["repeat", "/rɪˈpiːt/", "lặp lại"]],
      meo: "SGK yêu cầu thông báo “Nhập sai, số a phải lớn hơn 0. Hãy nhập lại”; slide viết “Nhập lại” – không ảnh hưởng."
    },

    /* ===== 24. Video LT1 ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập 1 (làm mẫu)", en: "Exercise 1 (demo)" },
      giang: [["Watch me on the computer. Look at what happens when we enter a wrong number.", "Các em xem thầy/cô làm mẫu trên máy. Chú ý khi nhập sai thì chuyện gì xảy ra."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 25. Luyện tập 2 ===== */
    {
      ppt: 25, tieu: { vi: "Luyện tập 2: bảng cửu chương", en: "Exercise 2: multiplication tables" },
      giang: [
        ["Exercise 2: print the multiplication tables. The first row has tables 1 to 5, the second row has tables 6 to 10.", "Bài 2: in bảng cửu chương. Hàng thứ nhất là bảng 1 đến 5, hàng thứ hai là bảng 6 đến 10."],
        ["The function BCC(m, n) prints the tables from m to n. i is the row, j is the table.", "Hàm BCC(m, n) in các bảng từ m đến n. i là dòng, j là bảng."],
        ["end='\\t' prints a tab, so the tables stand side by side.", "end='\\t' in dấu tab để các bảng đứng cạnh nhau."]
      ],
      hoiGV: [
        ["What does BCC(1,5) print in the second line?", "BCC(1,5) in gì ở dòng thứ hai?", "1 x 2 = 2, 2 x 2 = 4, 3 x 2 = 6, 4 x 2 = 8, 5 x 2 = 10."],
        ["What must we add after the inner loop to start a new line?", "Phải thêm gì sau vòng lặp trong để xuống dòng?", "print()"]
      ],
      tu: [["multiplication table", "/ˌmʌltɪplɪˈkeɪʃn ˈteɪbl/", "bảng cửu chương"], ["tab", "/tæb/", "dấu tab"], ["new line", "/njuː laɪn/", "xuống dòng"]],
      meo: "Đã sửa trên trang web: trong bảng minh họa “1x2-2” → “1x2=2” và “2x2=2” → “2x2=4”. Chưa sửa được (cần thêm dòng): hàm BCC thiếu lệnh print() sau vòng for j (thụt lề bằng for j) nên mọi tích in liền trên MỘT dòng; nên thêm cả một print() cuối hàm để tách hai hàng bảng. Ô chạy thử phía sau đã có hai lệnh này. Thầy nên sửa trong PowerPoint gốc."
    },

    /* ===== 26. Video LT2 ===== */
    {
      ppt: 26, tieu: { vi: "Luyện tập 2 (làm mẫu)", en: "Exercise 2 (demo)" },
      giang: [["Watch me on the computer. Look at how the tables are lined up.", "Các em xem thầy/cô làm mẫu trên máy. Chú ý cách các bảng được xếp thẳng hàng."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "a = float(input(\"Nhập số thực dương: \"))\nwhile a <= 0:\n    print(\"Nhập sai, số a phải lớn hơn 0. Hãy nhập lại\")\n    a = float(input(\"Nhập số thực dương: \"))\nprint(\"Số đã nhập:\", a)", vao: "-2\\n0\\n3.5" }],
          [{ py: "def BCC(m,n):\n    for i in range(1,11):\n        for j in range(m,n+1):\n            print(j,\"x\",i,\"=\",i*j, end='\\t')\n        print()      # xuống dòng\n    print()          # cách một dòng\n\nBCC(1,5)\nBCC(6,10)" }]
        ] }
      ],
      giang: [
        ["Left cell: the input is -2, 0, then 3.5. We see the message twice.", "Ô trái: dữ liệu vào là -2, 0, rồi 3.5. Thông báo hiện hai lần."],
        ["Right cell: we added print() so each row starts on a new line.", "Ô phải: đã thêm print() để mỗi dòng bắt đầu ở dòng mới."]
      ],
      hoiGV: [["Delete the line print() # xuống dòng and run again. What happens?", "Xóa dòng print() # xuống dòng rồi chạy lại. Điều gì xảy ra?", "All products are on one long line (tất cả in trên một dòng dài)."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      meo: "Ô “Dữ liệu vào”: mỗi dòng là một lần nhập. Nếu hết dữ liệu mà vẫn nhập sai, Python báo lỗi EOFError – chỉ cần thêm một số dương ở dòng cuối."
    },

    /* ===== 27. Vận dụng 1 – năm nhuận ===== */
    {
      ppt: 27, tieu: { vi: "Vận dụng 1: hàm kiểm tra năm nhuận", en: "Application 1: a leap-year function" },
      giang: [
        ["Application 1: count the leap years from Y1 to Y2. First we write a function nam_nhuan(n).", "Vận dụng 1: đếm số năm nhuận từ Y1 đến Y2. Trước hết viết hàm nam_nhuan(n)."],
        ["A year is a leap year if it is divisible by 400, or divisible by 4 but not by 100.", "Năm nhuận là năm chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100."]
      ],
      hoiGV: [
        ["Is 2000 a leap year?", "2000 có phải năm nhuận không?", "Yes, divisible by 400 (có)."],
        ["Is 2100 a leap year?", "2100 có phải năm nhuận không?", "No, divisible by 100 but not by 400 (không)."]
      ],
      tu: [["leap year", "/liːp jɪə(r)/", "năm nhuận"], ["divisible", "/dɪˈvɪzəbl/", "chia hết"]]
    },

    /* ===== 28. Vận dụng 1 – đếm năm nhuận ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng 1: đếm năm nhuận từ Y1 đến Y2", en: "Application 1: count leap years from Y1 to Y2" },
      giang: [
        ["We input y1 and y2. If y2 is not greater than y1, we ask again.", "Nhập y1 và y2. Nếu y2 không lớn hơn y1 thì nhập lại."],
        ["The for loop goes from y1 to y2, including y2, and counts the leap years in t.", "Vòng for chạy từ y1 đến y2 (tính cả y2) và đếm số năm nhuận trong t."]
      ],
      hoiGV: [
        ["Why do we write range(y1, y2+1)?", "Vì sao viết range(y1, y2+1)?", "range stops before the end, so +1 includes y2 (để tính cả năm y2)."],
        ["How many leap years are there from 2020 to 2030?", "Từ 2020 đến 2030 có bao nhiêu năm nhuận?", "3: 2020, 2024, 2028."]
      ],
      tu: [["count", "/kaʊnt/", "đếm"], ["include", "/ɪnˈkluːd/", "tính cả"]],
      meo: "Đã sửa trên trang web: trong lệnh print cuối, hai dấu nháy cong (“) quanh y2 → nháy thẳng \", nếu không Python báo lỗi cú pháp."
    },

    /* ===== 29. Vận dụng 1 – thế kỉ XXI ===== */
    {
      ppt: 29, tieu: { vi: "Vận dụng 1: số năm nhuận trong thế kỉ XXI", en: "Application 1: leap years in the 21st century" },
      giang: [
        ["The 21st century is from 2001 to 2100. So the loop is for i in range(2001, 2101).", "Thế kỉ XXI là từ năm 2001 đến năm 2100, nên vòng lặp là for i in range(2001, 2101)."],
        ["The answer is 24 leap years: 2004, 2008, …, 2096. 2100 is not a leap year.", "Kết quả: 24 năm nhuận: 2004, 2008, …, 2096. Năm 2100 không nhuận."]
      ],
      hoiGV: [
        ["Which years are in the 21st century?", "Thế kỉ XXI gồm những năm nào?", "From 2001 to 2100."],
        ["Why is 2100 not a leap year?", "Vì sao 2100 không phải năm nhuận?", "It is divisible by 100 but not by 400."]
      ],
      tu: [["century", "/ˈsentʃəri/", "thế kỉ"], ["millennium", "/mɪˈleniəm/", "thiên niên kỉ"]],
      meo: "Đã sửa trên trang web: “for i in range(2000,3000):” → “for i in range(2001,2101):”. range(2000,3000) là các năm 2000–2999 (cả một thiên niên kỉ, cho 243 năm nhuận), không phải thế kỉ XXI (2001–2100, 24 năm nhuận). Nếu video ở slide sau còn dùng số cũ thì thầy/cô nhắc học sinh."
    },

    /* ===== 30. Video VD1 ===== */
    {
      ppt: 30, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [["Watch me on the computer. The program counts the leap years between two years.", "Các em xem thầy/cô làm mẫu trên máy: chương trình đếm số năm nhuận giữa hai năm."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 31. Vận dụng 2 – ƯCLN ===== */
    {
      ppt: 31, tieu: { vi: "Vận dụng 2: ƯCLN theo thuật toán Euclid", en: "Application 2: GCD with Euclid's algorithm" },
      giang: [
        ["Application 2: find the greatest common divisor. We use GCD(a, b) = GCD(b, a % b).", "Vận dụng 2: tìm ước chung lớn nhất. Dùng ƯCLN(a, b) = ƯCLN(b, a % b)."],
        ["r is the remainder. While r is not 0, a becomes b, b becomes r, and we find the new remainder.", "r là số dư. Khi r khác 0: a nhận b, b nhận r, rồi tính số dư mới."],
        ["For 32 and 20: the remainders are 12, 8, 4, 0. So the GCD is 4.", "Với 32 và 20: số dư lần lượt 12, 8, 4, 0. Vậy ƯCLN là 4."]
      ],
      hoiGV: [
        ["What is 32 % 20?", "32 % 20 bằng bao nhiêu?", "12"],
        ["What is the GCD of 24 and 36?", "ƯCLN của 24 và 36?", "12"]
      ],
      tu: [["greatest common divisor (GCD)", "/ˈɡreɪtɪst ˈkɒmən dɪˈvaɪzə(r)/", "ước chung lớn nhất"], ["remainder", "/rɪˈmeɪndə(r)/", "số dư"], ["Euclid's algorithm", "/ˈjuːklɪdz ˈælɡərɪðəm/", "thuật toán Euclid"]],
      meo: "Mã slide đúng. Góp ý nhỏ: dòng input chưa có dấu “: ” cuối lời nhắc; hàm báo lỗi chia cho 0 nếu nhập b = 0 (SGK: ƯCLN(a, 0) = a) – có thể dùng cách viết while b > 0: a, b = b, a % b (ô chạy thử phía sau)."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { py: "def nam_nhuan(n):\n    if (n%400==0) or (n%4==0 and n%100!=0):\n        return True\n    else:\n        return False\n\ny1 = int(input(\"Nhập năm thứ nhất:\"))\ny2 = int(input(\"Nhập năm thứ hai:\"))\nwhile y2 <= y1:\n    print(\"Năm thứ hai phải lớn hơn năm thứ nhất. Nhập lại!\")\n    y1 = int(input(\"Nhập năm thứ nhất:\"))\n    y2 = int(input(\"Nhập năm thứ hai:\"))\nt = 0\nfor i in range(y1, y2+1):\n    if nam_nhuan(i):\n        t = t + 1\nprint(\"Từ năm \", y1, \" đến năm \", y2, \" có \", t, \" năm nhuận\")", vao: "2001\\n2100" },
        { cot: [
          [{ py: "def UCLN(a,b):\n    r = a % b\n    while r != 0:\n        a = b\n        b = r\n        r = a % b\n    return b\n\na = int(input(\"Nhập số tự nhiên thứ nhất: \"))\nb = int(input(\"Nhập số tự nhiên thứ hai: \"))\nprint(\"ƯCLN của a và b là: \", UCLN(a,b))", vao: "32\\n20" }],
          [{ py: "# Cách viết theo công thức SGK:\n# UCLN(a, b) = UCLN(b, a % b), UCLN(a, 0) = a\ndef UCLN(a,b):\n    while b > 0:\n        a, b = b, a % b\n    return a\n\nprint(UCLN(32, 20))\nprint(UCLN(24, 36))\nprint(UCLN(7, 0))" }]
        ] }
      ],
      giang: [
        ["Run the first cell with 2001 and 2100: there are 24 leap years in the 21st century.", "Chạy ô đầu với 2001 và 2100: thế kỉ XXI có 24 năm nhuận."],
        ["Run the GCD cells: 4, then 12 and 7.", "Chạy các ô ƯCLN: 4, rồi 12 và 7."]
      ],
      hoiGV: [
        ["Enter 2000 and 2099. How many leap years?", "Nhập 2000 và 2099. Có bao nhiêu năm nhuận?", "25, because 2000 is a leap year (vì 2000 là năm nhuận)."],
        ["In the right cell, why does UCLN(7, 0) work?", "Ở ô phải, vì sao UCLN(7, 0) vẫn chạy được?", "b = 0, the loop does not run, it returns a = 7 (vòng lặp không chạy, trả lại 7)."]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI hỗ trợ kiểm thử và gỡ lỗi", en: "Using AI to help with testing and debugging" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student. My Python program solves\nax^2 + bx + c = 0. Suggest test cases (a, b, c)\nfor every case: two roots, a double root, no roots,\na = 0. Do not write the code for me." },
        { ds: [
          { vi: "Nhờ AI gợi ý bộ dữ liệu kiểm thử cho đủ các trường hợp.", en: "Ask AI to suggest test cases that cover every case." },
          { vi: "Tự chạy chương trình với từng bộ dữ liệu và so với kết quả tính tay: AI có thể sai.", en: "Run your program with each test case and compare with your own calculation: AI can be wrong." },
          { vi: "Gặp lỗi: tự đặt điểm dừng xem biến trước, rồi mới hỏi AI vì sao.", en: "If there is a bug, set a breakpoint and watch the variables first, then ask AI why." }
        ] }
      ],
      giang: [
        ["AI can suggest test cases, but we must run the tests and check the results ourselves.", "AI có thể gợi ý bộ dữ liệu kiểm thử, nhưng ta phải tự chạy và kiểm tra kết quả."],
        ["Ask AI for hints, not for the full answer.", "Nhờ AI gợi ý, không nhờ AI làm thay."]
      ],
      hoiGV: [
        ["Give a test case with a double root.", "Cho một bộ dữ liệu có nghiệm kép.", "1 2 1 (x = -1) or 1 -4 4 (x = 2)."],
        ["Why must we check AI's answer?", "Vì sao phải kiểm tra lại câu trả lời của AI?", "AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["hint", "/hɪnt/", "gợi ý"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Không đưa thông tin cá nhân vào câu hỏi. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ."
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
            ["prime number", "số nguyên tố"],
            ["composite number", "hợp số"],
            ["prime factor", "thừa số nguyên tố"],
            ["breakpoint", "điểm dừng"],
            ["debug", "gỡ lỗi"],
            ["quadratic equation", "phương trình bậc hai"],
            ["double root", "nghiệm kép"],
            ["leap year", "năm nhuận"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is a breakpoint?", "Điểm dừng là gì?", "A place where the program pauses so we can watch the variables (chỗ chương trình dừng tạm)."]],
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
            { cau: { vi: "Bước đầu tiên khi viết một chương trình là gì?", en: "What is the first step when we write a program?" },
              chon: ["Viết chương trình / Write the program", "Xác định bài toán / Define the problem", "Gỡ lỗi / Debug", "Mô tả thuật toán / Describe the algorithm"], dung: 1,
              dap: { vi: "Xác định bài toán: đầu vào, đầu ra.", en: "Define the problem: the input and the output." } },
            { cau: { vi: "Phân tích 100 ra thừa số nguyên tố.", en: "Factorise 100 into prime factors." },
              dap: { vi: "100 = 2 × 2 × 5 × 5.", en: "100 = 2 × 2 × 5 × 5." } },
            { cau: { vi: "Số 1 là số nguyên tố hay hợp số?", en: "Is 1 a prime number or a composite number?" },
              chon: ["Số nguyên tố / Prime", "Hợp số / Composite", "Không phải cả hai / Neither"], dung: 2,
              dap: { vi: "Số 1 không là số nguyên tố, cũng không là hợp số.", en: "1 is neither prime nor composite." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Phương trình 0x + 0 = 0 có bao nhiêu nghiệm?", en: "How many roots does 0x + 0 = 0 have?" },
              chon: ["0", "1", "2", "Vô số / Infinitely many"], dung: 3,
              dap: { vi: "a = b = c = 0: vô số nghiệm.", en: "a = b = c = 0: infinitely many roots." } },
            { cau: { vi: "x² – 5x + 6 = 0 có delta bằng bao nhiêu?", en: "What is delta for x² – 5x + 6 = 0?" },
              chon: ["1", "-1", "49", "0"], dung: 0,
              dap: { vi: "25 – 24 = 1 > 0: hai nghiệm 3 và 2.", en: "25 – 24 = 1 > 0: two roots, 3 and 2." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: elif", en: "Read aloud in English: elif" },
              dap: { vi: "“else if” – ngược lại, nếu …", en: "“else if”." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "16**0.5 bằng bao nhiêu?", en: "What is 16**0.5?" },
              chon: ["8.0", "4.0", "32.0", "256"], dung: 1,
              dap: { vi: "Lũy thừa 0.5 là căn bậc hai: 4.0.", en: "The power 0.5 is the square root: 4.0." } },
            { cau: { vi: "Thế kỉ XXI có bao nhiêu năm nhuận?", en: "How many leap years are there in the 21st century?" },
              chon: ["25", "24", "243", "100"], dung: 1,
              dap: { vi: "Từ 2001 đến 2100: 24 năm (2100 không nhuận).", en: "From 2001 to 2100: 24 years (2100 is not a leap year)." } },
            { cau: { vi: "ƯCLN(32, 20) bằng bao nhiêu?", en: "What is GCD(32, 20)?" },
              chon: ["2", "4", "8", "12"], dung: 1,
              dap: { vi: "32 % 20 = 12, 20 % 12 = 8, 12 % 8 = 4, 8 % 4 = 0 → 4.", en: "32 % 20 = 12, 20 % 12 = 8, 12 % 8 = 4, 8 % 4 = 0 → 4." } },
            { cau: { vi: "Kể tên công cụ giúp chương trình dừng tạm để xem giá trị biến.", en: "Name the tool that pauses a program so we can watch the variables." },
              dap: { vi: "Điểm dừng (breakpoint) trong chế độ Debug.", en: "A breakpoint in Debug mode." } }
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
            { vi: "Số 1 là số nguyên tố.", en: "1 is a prime number.", dung: false,
              giai: { vi: "Sai. Số 1 không là số nguyên tố, cũng không là hợp số.", en: "False. 1 is neither prime nor composite." } },
            { vi: "Trong chương trình SGK, len(NT) = 1 khi và chỉ khi n là số nguyên tố.", en: "In the textbook program, len(NT) = 1 if and only if n is prime.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Điểm dừng làm chương trình kết thúc ngay.", en: "A breakpoint ends the program at once.", dung: false,
              giai: { vi: "Sai. Chương trình chỉ dừng tạm, bấm ▶ để chạy tiếp.", en: "False. The program only pauses; click ▶ to continue." } },
            { vi: "if … elif … else có thể thay cho if … else lồng nhau.", en: "if … elif … else can replace nested if … else.", dung: true,
              giai: { vi: "Đúng, viết gọn hơn.", en: "True, and it is shorter." } },
            { vi: "Khi a = 0, phương trình ax² + bx + c = 0 luôn vô nghiệm.", en: "When a = 0, the equation ax² + bx + c = 0 never has roots.", dung: false,
              giai: { vi: "Sai. Nó thành bx + c = 0: có thể có 1 nghiệm, vô số nghiệm hoặc vô nghiệm.", en: "False. It becomes bx + c = 0: one root, infinitely many, or none." } },
            { vi: "delta < 0 thì phương trình bậc hai vô nghiệm.", en: "If delta < 0, the quadratic equation has no (real) roots.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "range(2000, 3000) là các năm của thế kỉ XXI.", en: "range(2000, 3000) gives the years of the 21st century.", dung: false,
              giai: { vi: "Sai. Thế kỉ XXI là 2001–2100: range(2001, 2101).", en: "False. The 21st century is 2001–2100: range(2001, 2101)." } },
            { vi: "Muốn bắt nhập lại đến khi đúng, ta dùng vòng lặp while.", en: "To ask again until the input is correct, we use a while loop.", dung: true,
              giai: { vi: "Đúng, như Luyện tập 1.", en: "True, as in Exercise 1." } }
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
          { vi: "Bốn bước viết chương trình: xác định bài toán → mô tả thuật toán → viết chương trình → kiểm thử và gỡ lỗi.", en: "Four steps: define the problem → describe the algorithm → write the program → test and debug." },
          { vi: "Kiểm thử: chạy với đủ các trường hợp (ví dụ 6 trường hợp của phương trình bậc hai).", en: "Testing: run the program with every case (for example the 6 cases of the quadratic equation)." },
          { vi: "Gỡ lỗi: đặt điểm dừng, chạy từng bước và quan sát giá trị các biến.", en: "Debugging: set a breakpoint, run step by step and watch the variables." },
          { vi: "if … elif … else giúp viết gọn các lệnh rẽ nhánh lồng nhau.", en: "if … elif … else makes nested branches shorter." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: với n = 18, chương trình Nhiệm vụ 1 in dãy thừa số nào?", en: "Exit ticket: for n = 18, which factors does the Task 1 program print?" },
          chon: [{ vi: "2 x 9", en: "2 x 9" }, { vi: "2 x 3 x 3", en: "2 x 3 x 3" }, { vi: "3 x 6", en: "3 x 6" }, { vi: "18 là số nguyên tố", en: "18 is prime" }],
          dung: 1,
          giai: { vi: "18 → 9 → 3 → 1: các thừa số 2, 3, 3.", en: "18 → 9 → 3 → 1: the factors are 2, 3, 3." }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng trên máy và đọc trước Bài 32: Ôn tập lập trình Python.", en: "Homework: finish the Exercises and Applications on the computer and read Lesson 32: Python programming review." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What are the four steps to write a program?", "Bốn bước viết chương trình là gì?", "Define the problem, describe the algorithm, write the program, test and debug."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 32. Cảm ơn ===== */
    {
      ppt: 32, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "define the problem",
              "/dɪˈfaɪn ðə ˈprɒbləm/",
              "xác định bài toán"
            ],
            [
              "algorithm",
              "/ˈælɡərɪðəm/",
              "thuật toán"
            ],
            [
              "flowchart",
              "/ˈfləʊtʃɑːt/",
              "sơ đồ khối"
            ],
            [
              "prime number",
              "/praɪm ˈnʌmbə(r)/",
              "số nguyên tố"
            ],
            [
              "prime factor",
              "/praɪm ˈfæktə(r)/",
              "thừa số nguyên tố"
            ],
            [
              "quadratic equation",
              "/kwɒˈdrætɪk ɪˈkweɪʒn/",
              "phương trình bậc hai"
            ],
            [
              "root",
              "/ruːt/",
              "nghiệm"
            ],
            [
              "test case",
              "/test keɪs/",
              "bộ dữ liệu kiểm thử"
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
        "define the problem",
        "/dɪˈfaɪn ðə ˈprɒbləm/",
        "xác định bài toán"
      ],
      [
        "algorithm",
        "/ˈælɡərɪðəm/",
        "thuật toán"
      ],
      [
        "flowchart",
        "/ˈfləʊtʃɑːt/",
        "sơ đồ khối"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: define the problem.",
        "Các em nghe và nhắc lại: define the problem."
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
    "thoiLuong": "2 tiết thực hành (90 phút) · theo phân phối chương trình của trường",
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
          "vi": "Phiếu từ vựng và Worksheet 31 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 31 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả các bước viết chương trình bằng tiếng Anh, ô “Try it” và Worksheet 31. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The input is …; the output is …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing the steps of writing a program in English, the “Try it” cells and Worksheet 31. Beginner classes: Level 1 – only the word list and the frame “The input is …; the output is …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "define the problem",
          "am": "/dɪˈfaɪn ðə ˈprɒbləm/",
          "nghia": "xác định bài toán",
          "cau": "First, we define the problem: input and output."
        },
        {
          "tu": "algorithm",
          "am": "/ˈælɡərɪðəm/",
          "nghia": "thuật toán",
          "cau": "We describe the algorithm with a flowchart."
        },
        {
          "tu": "flowchart",
          "am": "/ˈfləʊtʃɑːt/",
          "nghia": "sơ đồ khối",
          "cau": "The flowchart shows each step of the algorithm."
        },
        {
          "tu": "prime number",
          "am": "/praɪm ˈnʌmbə(r)/",
          "nghia": "số nguyên tố",
          "cau": "7 is a prime number."
        },
        {
          "tu": "prime factor",
          "am": "/praɪm ˈfæktə(r)/",
          "nghia": "thừa số nguyên tố",
          "cau": "The prime factors of 12 are 2, 2 and 3."
        },
        {
          "tu": "quadratic equation",
          "am": "/kwɒˈdrætɪk ɪˈkweɪʒn/",
          "nghia": "phương trình bậc hai",
          "cau": "giaipt.py solves a quadratic equation."
        },
        {
          "tu": "root",
          "am": "/ruːt/",
          "nghia": "nghiệm",
          "cau": "The equation has two roots."
        },
        {
          "tu": "test case",
          "am": "/test keɪs/",
          "nghia": "bộ dữ liệu kiểm thử",
          "cau": "We test the program with n = 7 and n = 8."
        },
        {
          "tu": "leap year",
          "am": "/liːp jɪə(r)/",
          "nghia": "năm nhuận",
          "cau": "2000 is a leap year, but 1900 is not."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả bài toán",
              "en": "Describing a problem"
            },
            "mau": [
              "The input is a natural number n.",
              "The output is the list of prime factors of n."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả các bước",
              "en": "Describing steps"
            },
            "mau": [
              "First, we define the problem. Then we describe the algorithm.",
              "Next, we write the program and test it."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả hàm",
              "en": "Describing a function"
            },
            "mau": [
              "prime(n) returns True if n is a prime number.",
              "TSNT(n) returns the prime factors of n."
            ]
          },
          {
            "chucNang": {
              "vi": "Báo cáo kiểm thử",
              "en": "Reporting tests"
            },
            "mau": [
              "With n = 8, the program prints 2, 2, 2.",
              "When a = 0, the program solves a linear equation."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi xác định đầu vào, đầu ra, mô tả các bước viết chương trình và báo cáo kết quả kiểm thử.",
          "en": "Students use English when they define inputs and outputs, describe the steps of writing a program and report test results."
        }
      },
      "c4": {
        "content": {
          "vi": "Các bước viết chương trình đơn giản; phân tích thừa số nguyên tố; giải phương trình bậc hai; kiểm thử và gỡ lỗi; số năm nhuận; ƯCLN theo Euclid.",
          "en": "Steps to write a simple program; prime factors; solving quadratic equations; testing and debugging; leap years; GCD with Euclid's algorithm."
        },
        "communication": {
          "vi": "Mô tả bài toán, mô tả các bước, mô tả hàm, báo cáo kiểm thử.",
          "en": "Describe problems, describe steps, describe functions, report tests."
        },
        "cognition": {
          "vi": "Chia bài toán thành hàm; thiết kế bộ kiểm thử.",
          "en": "Break problems into functions; design test cases."
        },
        "culture": {
          "vi": "Làm việc nhóm; dùng AI hỗ trợ kiểm thử rồi tự kiểm tra.",
          "en": "Teamwork; use AI to help with testing and check by yourself."
        }
      },
      "phieu": {
        "tomTat": [
          "To write a simple program: define the problem, describe the algorithm, write the program, then test and debug it.",
          "Define the problem by naming the input and the output.",
          "Use functions for each part, e.g. prime(n) and TSNT(n), and a main program that calls them.",
          "Test with different data (n = 7, n = 8; a = 0 or a ≠ 0) to check every branch.",
          "Use breakpoints and trace tables to follow the program step by step."
        ],
        "viDu": {
          "de": "Write a program that solves ax² + bx + c = 0.",
          "buoc": [
            "Step 1 – Define: input a, b, c; output the roots or a message.",
            "Step 2 – If a = 0, solve bx + c = 0; else compute delta = b² − 4ac.",
            "Step 3 – delta < 0: no root; delta = 0: one root; delta > 0: two roots. Test each case."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "What is the first step to write a program?",
            "chon": [
              "Write the code",
              "Define the problem",
              "Test the program",
              "Draw a picture"
            ],
            "dung": 1,
            "dap": "B. Define the problem."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "flowchart",
                "sơ đồ khối"
              ],
              [
                "prime factor",
                "thừa số nguyên tố"
              ],
              [
                "root",
                "nghiệm"
              ],
              [
                "leap year",
                "năm nhuận"
              ]
            ],
            "dap": "1 – sơ đồ khối; 2 – thừa số nguyên tố; 3 – nghiệm; 4 – năm nhuận."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "We should test every branch of a program.",
                "dung": true
              },
              {
                "en": "1900 is a leap year.",
                "dung": false
              },
              {
                "en": "The prime factors of 8 are 2, 2 and 2.",
                "dung": true
              },
              {
                "en": "If a = 0, ax² + bx + c = 0 is still a quadratic equation.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "For ax² + bx + c = 0, delta = b² − ______.",
            "dap": "4ac."
          },
          {
            "loai": "giaiThich",
            "de": "List the four steps to write a simple program. Write in English.",
            "dap": "Example: First, define the problem. Second, describe the algorithm. Third, write the program. Finally, test and debug it."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 31 (Thực hành viết chương trình đơn giản)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Thực hiện đúng các bước viết chương trình.",
            "en": "Follows the steps to write a program."
          },
          {
            "vi": "Viết được chương trình có hàm cho hai nhiệm vụ.",
            "en": "Writes programs with functions for the two tasks."
          },
          {
            "vi": "Lập bộ kiểm thử phủ mọi nhánh; gỡ được lỗi.",
            "en": "Makes test cases for every branch; debugs."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: define the problem, algorithm, flowchart, test case, root.",
            "en": "Uses the key words correctly: define the problem, algorithm, flowchart, test case, root."
          },
          {
            "vi": "Mô tả các bước bằng First … Then … Next … Finally …",
            "en": "Describes steps with First … Then … Next … Finally …"
          }
        ],
        "exit": [
          {
            "vi": "Nêu đầu vào, đầu ra của bài toán giải phương trình bậc hai bằng tiếng Anh.",
            "en": "Give the input and output of the quadratic-equation problem in English."
          },
          {
            "vi": "Viết một bộ kiểm thử cho trường hợp a = 0.",
            "en": "Write one test case for a = 0."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, ôn tập, các bước viết chương trình",
          "en": "Warm-up: objectives, key words, crossword, review, steps to write a program"
        },
        "slide": [
          1,
          7
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; ôn số nguyên tố, phương trình bậc hai; biết các bước viết chương trình.",
          "en": "Know the objectives; meet the key words; review primes and quadratic equations; know the steps to write a program."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; ôn tập; các bước; hai nhiệm vụ.",
          "en": "Objectives; the 9-word list; the crossword; review; the steps; the two tasks."
        },
        "sanPham": {
          "vi": "HS nêu được bốn bước.",
          "en": "Ss name the four steps."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4), ôn tập (slide 5).",
            "en": "T introduces the objectives, models the words (slides 1–3), runs the crossword (slide 4) and the review (slide 5).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS theo dõi các bước (slide 6), hai nhiệm vụ (slide 7).",
            "en": "Ss follow the steps (slide 6) and the two tasks (slide 7).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nhắc lại các bước.",
            "en": "Ss repeat the steps.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt bốn bước.",
            "en": "T sums up the four steps.",
            "noi": [
              [
                "First, define the problem. Then describe the algorithm.",
                "Trước hết, xác định bài toán. Sau đó mô tả thuật toán."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Nhiệm vụ 1: phân tích thừa số nguyên tố",
          "en": "Task 1: prime factors"
        },
        "slide": [
          8,
          22
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Viết chương trình có hàm prime(n), TSNT(n); kiểm thử, gỡ lỗi.",
          "en": "Write a program with prime(n) and TSNT(n); test and debug it."
        },
        "noiDung": {
          "vi": "Xác định bài toán; sơ đồ khối; chương trình chính; hàm prime, TSNT; chương trình hoàn chỉnh; thử trên web; điểm dừng; kiểm thử n = 7, n = 8; câu hỏi nhanh 1.",
          "en": "Define the problem; flowchart; main program; prime and TSNT; the complete program; try it; breakpoints; testing n = 7 and n = 8; Quick check 1."
        },
        "sanPham": {
          "vi": "Chương trình nhiệm vụ 1 chạy đúng.",
          "en": "A working Task 1 program."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV hướng dẫn từng bước (slide 8–14).",
            "en": "T guides each step (slides 8–14).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 15), đặt điểm dừng (slide 17), kiểm thử (slide 18–21).",
            "en": "Ss run the cell (slide 15), set breakpoints (slide 17) and test (slides 18–21).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS báo cáo: “With n = 8, the program prints …”; câu hỏi nhanh 1 (slide 22).",
            "en": "Ss report: “With n = 8, the program prints …”; Quick check 1 (slide 22).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt cách chia chương trình thành hàm.",
            "en": "T sums up how to split a program into functions.",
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
          "vi": "Nhiệm vụ 2: giải phương trình bậc hai",
          "en": "Task 2: solving a quadratic equation"
        },
        "slide": [
          23,
          31
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết giaipt.py; kiểm thử mọi nhánh.",
          "en": "Write giaipt.py; test every branch."
        },
        "noiDung": {
          "vi": "Xác định bài toán; thuật toán; thiết kế hàm; mã giaipt.py; cấu trúc if … elif … else; kiểm thử, gỡ lỗi; thử trên web; câu hỏi nhanh 2.",
          "en": "Define the problem; the algorithm; designing functions; the code of giaipt.py; if … elif … else; testing and debugging; try it; Quick check 2."
        },
        "sanPham": {
          "vi": "giaipt.py chạy đúng với mọi bộ kiểm thử.",
          "en": "giaipt.py passes all test cases."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV hướng dẫn (slide 23–28).",
            "en": "T guides (slides 23–28).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy ô web với nhiều bộ dữ liệu (slide 30).",
            "en": "Ss write and run the cell with many test cases (slide 30).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS báo cáo kết quả kiểm thử; câu hỏi nhanh 2 (slide 31).",
            "en": "Ss report test results; Quick check 2 (slide 31).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: kiểm thử phải đi qua mọi nhánh.",
            "en": "T concludes: test every branch.",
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
          "vi": "Kiểm tra dữ liệu vào; bảng cửu chương; năm nhuận; ƯCLN Euclid; dùng AI có trách nhiệm.",
          "en": "Check input data; multiplication tables; leap years; Euclid's GCD; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1–2 và làm mẫu; chạy đáp án; vận dụng 1–2; thử ngay; AI hỗ trợ kiểm thử, gỡ lỗi.",
          "en": "Exercises 1–2 with demos; running answers; Applications 1–2; try it now; AI for testing and debugging."
        },
        "sanPham": {
          "vi": "Lời giải và chương trình vận dụng.",
          "en": "Solutions and application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 32, 34), vận dụng (slide 37–39, 41).",
            "en": "T sets the exercises (slides 32, 34) and applications (slides 37–39, 41).",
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
            "vi": "HS trình bày, so với làm mẫu (slide 33, 35, 40).",
            "en": "Ss present and compare with the demos (slides 33, 35, 40).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc hỏi AI gợi ý, tự kiểm tra lại (slide 43).",
            "en": "T concludes; ask AI for hints and check by yourself (slide 43).",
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
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 31; chuẩn bị Bài 32.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 31; preparing Lesson 32."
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
            "vi": "GV nhận xét, giao Worksheet 31, dặn chuẩn bị Bài 32 (slide 48).",
            "en": "T comments, sets Worksheet 31 and asks Ss to prepare Lesson 32 (slide 48).",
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
