/* Bài giảng song ngữ – Tin học 10 – Bài 19. Câu lệnh rẽ nhánh if
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học. */
window.BAI_GIANG = {
  ma: "tin10-bai19",
  pptx: "tin10-bai19/",
  tieuDe: { vi: "Bài 19. Câu lệnh rẽ nhánh if", en: "Lesson 19. The if statement (branching)" },

  dich: {
    "BÀI 19:": "LESSON 19:",
    "CÂU LỆNH ĐIỀU KIỆN IF": "THE IF CONDITIONAL STATEMENT",
    "MỤC TIÊU": "OBJECTIVES",
    "Tìm hiểu về câu lệnh điều kiện IF": "Learn about the if conditional statement",
    "BIỂU THỨC LOGIC 1": "LOGICAL EXPRESSIONS 1",
    "LỆNH IF 2": "THE IF STATEMENT 2",
    "Biểu thức logic là gì?": "What is a logical expression?",
    "Biểu thức logic là biểu thức chỉ nhận giá trị True (đúng) hoặc False (sai)": "A logical expression is an expression whose value is only True or False",
    "Giá trị biểu thức logic thuộc kiểu bool": "The value of a logical expression is of type bool",
    "Các biểu thức logic đơn giản:": "Simple logical expressions:",
    "So sánh số": "Comparing numbers",
    "So sánh xâu kí tự": "Comparing strings",
    "Các phép so sánh trong biểu thức logic": "Comparison operators in logical expressions",
    "Phép so sánh": "Operator",
    "Ví dụ": "Example",
    "So sánh bằng": "Equal to",
    "So sánh không bằng": "Not equal to",
    "Lớn hơn": "Greater than",
    "Bé hơn": "Less than",
    "Lớn hơn hoặc bằng": "Greater than or equal to",
    "Bé hơn hoặc bằng": "Less than or equal to",
    "Các phép toán trong biểu thức logic": "Logical operators",
    "Phép toán and": "The and operator",
    "Phép toán or": "The or operator",
    "Phép toán not": "The not operator",
    "Đáp án: B, C, D.": "Answer: B, C, D.",
    "Câu lệnh điều kiện": "Conditional statement",
    "Nếu a chia hết cho 2": "If a is divisible by 2",
    "In ra màn hình “a là số chẵn”": "Display “a is an even number”",
    "Đúng": "True",
    "Sai": "False",
    "In ra màn hình “a là số lẻ”": "Display “a is an odd number”",
    "Điều kiện": "Condition",
    "Lệnh 1": "Command 1",
    "Lệnh 2": "Command 2",
    "Các loại câu lệnh điều kiện": "Types of conditional statements",
    "Câu lệnh điều kiện dạng thiếu": "Short form (if only)",
    "Câu lệnh điều kiện dạng đủ": "Full form (if – else)",
    "Khối lệnh": "Block of code",
    "Khối lệnh 1": "Block 1",
    "Khối lệnh 2": "Block 2",
    "Nếu a chia hết cho 2 thì in ra màn hình “a là số chẵn”": "If a is divisible by 2, display “a is an even number”",
    "Nếu a chia hết cho 2 thì in ra màn hình “a là số chẵn”, ngược lại in ra màn hình “a là số lẻ”": "If a is divisible by 2, display “a is an even number”; otherwise, display “a is an odd number”",
    "Câu lệnh điều kiện của Python": "Conditional statements in Python",
    "if <điều kiện>:": "if <condition>:",
    "<khối lệnh>": "<block of code>",
    "<khối lệnh 1>": "<block 1>",
    "<khối lệnh 2>": "<block 2>",
    "Nhận xét:": "Notes:",
    "- Đây là câu lệnh điều kiện dạng thiếu": "- This is the short form of the conditional statement",
    "- Sau <điều kiện> lệnh if có kí tự dấu hai chấm \":\"": "- After the <condition>, the if statement has a colon \":\"",
    "- Lệnh print() được viết lùi vào và thẳng hàng.": "- The print() command is indented and lined up.",
    "Đoạn chương trình thực hiện công việc:": "The program does the following:",
    "- Yêu cầu nhập vào một số nguyên dương": "- It asks the user to enter a positive integer",
    "- Nếu người dùng nhập vào số nhỏ hơn hoặc bằng 0 thì thông báo “Bạn nhập sai rồi”": "- If the user enters a number less than or equal to 0, it displays “You entered a wrong number”",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "Nhiệm vụ 1.": "Task 1.",
    "Viết chương trình nhập số tự nhiên n từ bàn phím. Sau đó thông báo số em đã nhập là số chẵn hay số lẻ phụ thuộc vào n là chẵn hay lẻ.": "Write a program to input a natural number n from the keyboard. Then tell the user whether the number is even or odd.",
    "Nhiệm vụ 2.": "Task 2.",
    "Giả sử giá điện sinh hoạt trong khu vực gia đình em ở được tính lũy kế theo từng tháng như sau (giá tính theo từng kwh điện tiêu thụ):": "Suppose household electricity in your area is charged in monthly tiers as follows (price for each kWh used):",
    "0 – 50kwh: 1.678đ": "0 – 50 kWh: 1,678 VND",
    "51 – 100kwh: 1.734đ": "51 – 100 kWh: 1,734 VND",
    ">100kwh: 2.014đ": "Over 100 kWh: 2,014 VND",
    "Viết chương trình nhập số điện tiêu thụ trong tháng của gia đình em và tính số tiền điện phải trả.": "Write a program to input your family's electricity use for the month and calculate the bill.",
    "LUYỆN TẬP": "EXERCISES",
    "a) 100 chia cho m dư 0 và n chia cho 5 dư khác 0:": "a) 100 divided by m leaves remainder 0, and n divided by 5 leaves a remainder other than 0:",
    "b) m chia cho 100 dư 0 và m chia cho 400 dư khác 0:": "b) m divided by 100 leaves remainder 0, and m divided by 400 leaves a remainder other than 0:",
    "c) n chia cho 3 dư 0 hoặc (n chia cho 3 dư khác 0 và n chia 4 dư 0):": "c) n divided by 3 leaves remainder 0, or (n divided by 3 leaves a non-zero remainder and n divided by 4 leaves remainder 0):",
    "VẬN DỤNG": "APPLICATION",
    "1. Chương trình như sau:": "1. The program is:",
    "x = int(input(\"Nhập khối lượng cam mua (kg):\"))": "x = int(input(\"Enter the weight of oranges (kg):\"))",
    "print( \"Số tiền phải trả là:\", x * 12000, \"đồng\")": "print( \"The amount to pay is:\", x * 12000, \"VND\")",
    "print( \"Số tiền phải trả là:\", x * 10000, \"đồng\")": "print( \"The amount to pay is:\", x * 10000, \"VND\")",
    "2. Chương trình như sau:": "2. The program is:",
    "n = int(input( \"Nhập năm: \"))": "n = int(input( \"Enter a year: \"))",
    "print (\"Năm\", n, \"là năm nhuận\")": "print (\"Year\", n, \"is a leap year\")",
    "print(\"Năm\", n, \"không phải là năm nhuận\")": "print(\"Year\", n, \"is not a leap year\")"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 19: the if statement.", "Hôm nay chúng ta học Bài 19: câu lệnh rẽ nhánh if."],
        ["With if, a program can make decisions: it does one thing or another thing.", "Với lệnh if, chương trình biết “ra quyết định”: làm việc này hoặc việc kia."]
      ],
      lenh: [
        ["Open your textbooks to page 101, please.", "Các em mở sách trang 101."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["if", "/ɪf/", "nếu"], ["conditional statement", "/kənˈdɪʃənl ˈsteɪtmənt/", "câu lệnh điều kiện"], ["branching", "/ˈbrɑːntʃɪŋ/", "rẽ nhánh"]],
      meo: "Tên bài trên slide là “Câu lệnh điều kiện if”, còn SGK Kết nối tri thức ghi “Câu lệnh rẽ nhánh if”. Hai cách gọi đều được; thầy/cô có thể nói cả hai để học sinh tra sách không bị lạ."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objective of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will learn about logical expressions and the operators and, or, not.", "Ta tìm hiểu biểu thức lôgic và các phép toán and, or, not."],
        ["Then we will use the if statement to write programs that make choices.", "Sau đó ta dùng lệnh if để viết chương trình biết lựa chọn."]
      ],
      hoiGV: [["What do you think the word “if” means in Vietnamese?", "Theo em, từ “if” nghĩa tiếng Việt là gì?", "“Nếu” (if)."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["logical expression", "/ˈlɒdʒɪkl ɪkˈspreʃn/", "biểu thức lôgic"]],
      meo: "Slide chỉ ghi một mục tiêu “Tìm hiểu về câu lệnh điều kiện IF”. SGK có hai yêu cầu: (1) biết và trình bày được các phép toán với kiểu dữ liệu lôgic; (2) sử dụng được lệnh rẽ nhánh if. Thầy/cô có thể nói thêm mục tiêu (1) khi giảng (đã đưa vào lời giảng)."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "IFELSE",
          hang: [
            { dap: "PRINT", vt: 2, goiY: { vi: "Lệnh đưa thông tin ra màn hình.", en: "The command that displays information on the screen." } },
            { dap: "FLOAT", vt: 0, goiY: { vi: "Kiểu dữ liệu số thực, ví dụ 2.5.", en: "The data type of real numbers, for example 2.5." } },
            { dap: "VARIABLE", vt: 7, goiY: { vi: "Tên dùng để lưu một giá trị trong chương trình, ví dụ x, tuoi.", en: "A name that stores a value in a program, for example x or age." } },
            { dap: "BOOL", vt: 3, goiY: { vi: "Kiểu dữ liệu chỉ có hai giá trị True và False.", en: "The data type with only two values: True and False." } },
            { dap: "STRING", vt: 0, goiY: { vi: "Xâu kí tự, viết trong cặp dấu nháy (kiểu str).", en: "Text written between quotation marks (type str)." } },
            { dap: "INTEGER", vt: 3, goiY: { vi: "Số nguyên; hàm int() chuyển dữ liệu nhập vào thành kiểu này.", en: "A whole number; the function int() changes input into this type." } }
          ],
          loiKet: { vi: "IF ELSE – câu lệnh rẽ nhánh chúng ta học hôm nay!", en: "IF ELSE – the branching statement we learn today!" }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["The words come from Lessons 17 and 18: variables, assignment, input and output.", "Các từ lấy từ Bài 17 và 18: biến, lệnh gán, lệnh vào ra."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "V-A-R-I-A-B-L-E…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "IF ELSE – the two keywords of the branching statement (hai từ khóa của lệnh rẽ nhánh)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team two, it's your turn.", "Đến lượt đội hai."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["variable", "/ˈveəriəbl/", "biến"], ["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại từ vựng Bài 16–18 và dẫn vào bài: từ khóa IFELSE (if … else). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài (các trò ôn tập cuối bài cộng tiếp)."
    },

    /* ---- Thêm: khởi động – tình huống rẽ nhánh ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: Nếu ngày mai trời mưa…", en: "Warm-up: If it rains tomorrow…" },
      khoi: [
        { p: { vi: "Nếu ngày mai trời không mưa, em sẽ đi chơi cùng bạn; ngược lại, nếu trời mưa, em sẽ ở nhà làm bài tập.", en: "If it does not rain tomorrow, I will go out with my friend; otherwise, if it rains, I will stay at home and do my homework." } },
        { ds: [
          { vi: "<Điều kiện>: ngày mai trời không mưa.", en: "<Condition>: it does not rain tomorrow." },
          { vi: "Đúng → Lệnh 1: đi chơi cùng bạn.", en: "True → Command 1: go out with my friend." },
          { vi: "Sai → Lệnh 2: ở nhà làm bài tập.", en: "False → Command 2: stay at home and do homework." },
          { vi: "→ Trong lập trình, tình huống này gọi là rẽ nhánh.", en: "→ In programming, this situation is called branching." }
        ] }
      ],
      giang: [
        ["In our life, we often make choices that depend on a condition.", "Trong cuộc sống, ta thường lựa chọn tùy theo một điều kiện."],
        ["For example: if it does not rain tomorrow, I will go out. Otherwise, I will stay at home.", "Ví dụ: nếu ngày mai trời không mưa thì em đi chơi, ngược lại em ở nhà."],
        ["Which part is the condition? What do we do when it is true, and when it is false?", "Đâu là điều kiện? Khi điều kiện đúng làm gì, khi sai làm gì?"]
      ],
      hoiGV: [
        ["What is the condition in this example?", "Điều kiện trong ví dụ này là gì?", "It does not rain tomorrow (ngày mai trời không mưa)."],
        ["Can you make your own sentence with “if”?", "Em đặt một câu của mình với “if” được không?", "If I get a good mark, my mum will be happy. / If it is hot, I drink a lot of water."]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["condition", "/kənˈdɪʃn/", "điều kiện"], ["otherwise", "/ˈʌðəwaɪz/", "ngược lại"], ["branch", "/brɑːntʃ/", "nhánh"]],
      meo: "Đây là phần Khởi động của SGK (tr. 101, Hình 19.1). Có thể vẽ nhanh hình thoi <Điều kiện> với hai nhánh Đúng/Sai lên bảng để học sinh điền; slide 11 của thầy sẽ dùng lại đúng sơ đồ này."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: logical expressions. Part two: the if statement.", "Phần 1: biểu thức lôgic. Phần 2: lệnh if."]
      ]
    },

    /* ===== 4. Biểu thức lôgic là gì (video) ===== */
    {
      ppt: 4, tieu: { vi: "Biểu thức lôgic là gì? (làm mẫu)", en: "What is a logical expression? (demo)" },
      giang: [
        ["A logical expression is an expression whose value is only True or False.", "Biểu thức lôgic là biểu thức chỉ nhận giá trị True (đúng) hoặc False (sai)."],
        ["Its value belongs to the type bool.", "Giá trị của nó thuộc kiểu bool."],
        ["Watch me on the computer. We type some comparisons in Python IDLE and look at the answers: True or False.", "Các em xem thầy/cô làm mẫu trên máy: gõ vài phép so sánh trong Python IDLE và xem kết quả True hay False."]
      ],
      hoiGV: [
        ["What two values can a logical expression have?", "Biểu thức lôgic nhận những giá trị nào?", "True or False (đúng hoặc sai)."],
        ["What is the data type of True?", "True thuộc kiểu dữ liệu gì?", "bool."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["Boolean", "/ˈbuːliən/", "lôgic (kiểu bool)"], ["value", "/ˈvæljuː/", "giá trị"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Nhắc học sinh: True, False viết hoa chữ cái đầu."
    },

    /* ===== 5. Biểu thức lôgic đơn giản (video) ===== */
    {
      ppt: 5, tieu: { vi: "Biểu thức lôgic đơn giản (làm mẫu)", en: "Simple logical expressions (demo)" },
      giang: [
        ["The simplest logical expressions are comparisons of numbers or strings.", "Biểu thức lôgic đơn giản nhất là so sánh số hoặc so sánh xâu kí tự."],
        ["Watch me on the computer: a is 10, b is 2, s is “Number”. a greater than 10 is False, b less than 3 is True.", "Xem thầy/cô làm mẫu trên máy: a = 10, b = 2, s = “Number”. a > 10 là False, b < 3 là True."],
        ["s equals “number” with a small n is False, because Python sees capital and small letters as different.", "s == “number” (n thường) là False vì Python phân biệt chữ hoa, chữ thường."]
      ],
      hoiGV: [
        ["Why is s == \"number\" False?", "Vì sao s == \"number\" cho False?", "Because “Number” and “number” are different strings – N is a capital letter (khác nhau chữ hoa, chữ thường)."],
        ["Is 12 + 15 > 2 * 13 True or False?", "12 + 15 > 2 * 13 đúng hay sai?", "True, because 27 > 26."]
      ],
      tu: [["compare", "/kəmˈpeə(r)/", "so sánh"], ["capital letter", "/ˈkæpɪtl ˈletə(r)/", "chữ hoa"]]
    },

    /* ===== 6. Các phép so sánh ===== */
    {
      ppt: 6, tieu: { vi: "Các phép so sánh", en: "Comparison operators" },
      giang: [
        ["Python has six comparison operators.", "Python có sáu phép so sánh."],
        ["Two equal signs mean “equal to”. Exclamation mark and equal sign mean “not equal to”.", "Hai dấu bằng == là “bằng”; dấu != là “khác”."],
        ["We also have greater than, less than, greater than or equal to, and less than or equal to.", "Ngoài ra có lớn hơn, bé hơn, lớn hơn hoặc bằng, bé hơn hoặc bằng."],
        ["Be careful: one equal sign is assignment, two equal signs is comparison.", "Chú ý: một dấu = là lệnh gán, hai dấu == là so sánh."]
      ],
      hoiGV: [
        ["What is the difference between = and ==?", "= và == khác nhau thế nào?", "= assigns a value; == compares two values (= là gán, == là so sánh bằng)."],
        ["How do we write “not equal to” in Python?", "“Khác” viết trong Python thế nào?", "!="]
      ],
      lenh: [["Please repeat after me: greater than or equal to.", "Các em đọc theo thầy/cô: greater than or equal to."]],
      tu: [
        ["equal to", "/ˈiːkwəl tə/", "bằng"],
        ["not equal to", "/nɒt ˈiːkwəl tə/", "khác (không bằng)"],
        ["greater than", "/ˈɡreɪtə(r) ðən/", "lớn hơn"],
        ["less than", "/les ðən/", "nhỏ hơn (bé hơn)"],
        ["comparison operator", "/kəmˈpærɪsn ˈɒpəreɪtə(r)/", "phép so sánh"]
      ]
    },

    /* ===== 7. Phép toán and, or, not (video) ===== */
    {
      ppt: 7, tieu: { vi: "Phép toán and, or, not (làm mẫu)", en: "The operators and, or, not (demo)" },
      giang: [
        ["There are three logical operators: and, or, not.", "Có ba phép toán lôgic: and (và), or (hoặc), not (phủ định)."],
        ["X and Y is True only when both X and Y are True.", "X and Y chỉ đúng khi cả X và Y đều đúng."],
        ["X or Y is False only when both X and Y are False. not changes True to False and False to True.", "X or Y chỉ sai khi cả X và Y đều sai. not đổi True thành False và ngược lại."],
        ["Watch me on the computer: x is 10, y is 5, z is 9. We work out b, c and a.", "Xem thầy/cô làm mẫu trên máy: x = 10, y = 5, z = 9, ta tìm giá trị b, c, a."]
      ],
      hoiGV: [
        ["When is X and Y True?", "Khi nào X and Y đúng?", "Only when both X and Y are True (cả hai cùng đúng)."],
        ["When is X or Y False?", "Khi nào X or Y sai?", "Only when both X and Y are False (cả hai cùng sai)."],
        ["x = 10, y = 5. Is x > 15 or y < 9 True or False?", "x = 10, y = 5. x > 15 or y < 9 đúng hay sai?", "True – x > 15 is False but y < 9 is True."]
      ],
      tu: [["truth table", "/truːθ ˈteɪbl/", "bảng chân trị (bảng giá trị)"], ["logical operator", "/ˈlɒdʒɪkl ˈɒpəreɪtə(r)/", "phép toán lôgic"], ["both", "/bəʊθ/", "cả hai"]],
      meo: "Ví dụ SGK tr. 102: b = x < 11 and z > 5 → True; c = x > 15 or y < 9 → True; a = not b → False. Mẹo nhớ: and – “cả hai cùng đúng”, or – “chỉ cần một đúng”."
    },

    /* ===== 8. Hoạt động 1 ===== */
    {
      ppt: 8, tieu: { vi: "Hoạt động 1: Khái niệm biểu thức lôgic", en: "Activity 1: Logical expressions" },
      giang: [
        ["Activity one. Which expressions can be put in the place of the condition in “If condition then command”?", "Hoạt động 1. Biểu thức nào đặt được vào vị trí <điều kiện> trong “Nếu <điều kiện> thì <lệnh>”?"],
        ["A: m, n = 1, 2. B: a + b > 1. C: a times b < a + b. D: 12 + 15 > 2 times 13.", "A. m, n = 1, 2. B. a + b > 1. C. a * b < a + b. D. 12 + 15 > 2 * 13."],
        ["The answer is B, C and D. A is an assignment, not a logical expression.", "Đáp án B, C, D. A là lệnh gán, không phải biểu thức lôgic."]
      ],
      hoiGV: [
        ["Why is A not a logical expression?", "Vì sao A không phải biểu thức lôgic?", "Because it is an assignment – it gives values to m and n, it is not True or False (là lệnh gán)."],
        ["Is D True or False?", "D đúng hay sai?", "True: 27 > 26."]
      ],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp, các em có một phút."], ["Show me with your fingers: A, B, C or D.", "Giơ tay chọn phương án."]],
      tu: [["assignment", "/əˈsaɪnmənt/", "lệnh gán"], ["activity", "/ækˈtɪvəti/", "hoạt động"]]
    },

    /* ===== 9. Câu hỏi True/False (video) ===== */
    {
      ppt: 9, tieu: { vi: "Câu hỏi: True hay False? (làm mẫu)", en: "Question: True or False? (demo)" },
      giang: [
        ["Is each expression True or False? a) 100 % 4 == 0. b) 111 // 5 != 20 or 20 % 3 != 0.", "Mỗi biểu thức sau True hay False? a) 100%4 == 0; b) 111//5 != 20 or 20%3 != 0."],
        ["a) 100 divided by 4 leaves remainder 0, so it is True.", "a) 100 chia 4 dư 0 nên True."],
        ["b) 111 // 5 is 22, and 22 is not 20, so the first part is True. Then the whole or expression is True.", "b) 111//5 = 22, khác 20 nên vế đầu True, vậy cả biểu thức or là True."],
        ["Let's check the answers in Python.", "Cùng kiểm tra đáp án bằng Python."]
      ],
      hoiGV: [
        ["What is 111 // 5?", "111 // 5 bằng bao nhiêu?", "22"],
        ["Do we need to check 20 % 3 != 0? Why?", "Có cần xét 20%3 != 0 không? Vì sao?", "No. With or, one True part is enough (với or, chỉ cần một vế đúng)."]
      ],
      lenh: [["Write True or False on your whiteboard.", "Các em ghi True hoặc False ra bảng con."]],
      tu: [["remainder", "/rɪˈmeɪndə(r)/", "số dư"], ["divisible", "/dɪˈvɪzəbl/", "chia hết"]],
      meo: "Vế sau 20%3 != 0 cũng True (20 chia 3 dư 2), nên dù xét vế nào kết quả vẫn True."
    },

    /* ---- Thêm: thử ngay – biểu thức lôgic ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: biểu thức lôgic", en: "Try it: logical expressions" },
      khoi: [
        { p: { vi: "Đoán kết quả từng dòng, rồi bấm ▶ Chạy để kiểm tra.", en: "Guess the result of each line, then click ▶ Chạy (Run) to check." } },
        { py: "a, b, s = 10, 2, \"Number\"\nprint(a > 10, b < 3, s == \"number\")\nx, y, z = 10, 5, 9\nb = x < 11 and z > 5\nc = x > 15 or y < 9\na = not b\nprint(b, c, a)\nprint(100 % 4 == 0)\nprint(111 // 5 != 20 or 20 % 3 != 0)\nprint(type(b))" },
        { ghiNho: [
          { vi: "and: chỉ đúng khi cả hai vế đều đúng. or: chỉ sai khi cả hai vế đều sai. not: đổi đúng ↔ sai.", en: "and: True only when both sides are True. or: False only when both sides are False. not: swaps True ↔ False." },
          { vi: "== là so sánh bằng; = là lệnh gán.", en: "== compares; = assigns." }
        ] }
      ],
      giang: [["Let's run these commands and check our answers.", "Cùng chạy các lệnh này để kiểm tra đáp án."]],
      hoiGV: [["Before we run it, guess the result of the second print.", "Trước khi chạy, em đoán kết quả lệnh print thứ hai.", "True True False"]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Kết quả đúng: False True False / True True False / True / True / <class 'bool'>. Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Biểu thức nào là biểu thức lôgic?", en: "Which one is a logical expression?" },
          chon: [{ vi: "x = 5", en: "x = 5" }, { vi: "x + 5", en: "x + 5" }, { vi: "x > 5", en: "x > 5" }, { vi: "print(x)", en: "print(x)" }],
          dung: 2,
          giai: { vi: "x > 5 chỉ nhận giá trị True hoặc False. x = 5 là lệnh gán, x + 5 là biểu thức số học.", en: "x > 5 is only True or False. x = 5 is an assignment; x + 5 is an arithmetic expression." }
        } },
        { hoi: {
          cau: { vi: "Với x = 4, biểu thức x > 0 and x < 3 có giá trị gì?", en: "If x = 4, what is the value of x > 0 and x < 3?" },
          chon: [{ vi: "True", en: "True" }, { vi: "False", en: "False" }],
          dung: 1,
          giai: { vi: "x > 0 đúng nhưng x < 3 sai; and chỉ đúng khi cả hai vế đúng nên kết quả False.", en: "x > 0 is True but x < 3 is False; and needs both to be True, so the result is False." }
        } },
        { hoi: {
          cau: { vi: "Giá trị của not (5 == 5) or 2 > 3 là?", en: "What is the value of not (5 == 5) or 2 > 3?" },
          chon: [{ vi: "True", en: "True" }, { vi: "False", en: "False" }],
          dung: 1,
          giai: { vi: "not (5 == 5) là False; 2 > 3 là False; False or False là False.", en: "not (5 == 5) is False; 2 > 3 is False; False or False is False." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 10. Chuyển sang phần 2 ===== */
    {
      ppt: 10, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: the if statement.", "Bây giờ chúng ta chuyển sang phần 2: lệnh if."]]
    },

    /* ===== 11. Câu lệnh điều kiện (sơ đồ) ===== */
    {
      ppt: 11, tieu: { vi: "Câu lệnh điều kiện – sơ đồ", en: "Conditional statement – flowchart" },
      giang: [
        ["Look at the flowchart. The diamond is the condition: is a divisible by 2?", "Nhìn sơ đồ khối. Hình thoi là điều kiện: a có chia hết cho 2 không?"],
        ["If the condition is true, we display “a is an even number”.", "Nếu điều kiện đúng, in ra “a là số chẵn”."],
        ["If it is false, we display “a is an odd number”. The program goes one way or the other – it branches.", "Nếu sai, in ra “a là số lẻ”. Chương trình đi theo một trong hai nhánh – gọi là rẽ nhánh."]
      ],
      hoiGV: [
        ["What does the program display when a = 7?", "Khi a = 7, chương trình in ra gì?", "“a is an odd number” (a là số lẻ)."],
        ["What shape do we use for a condition in a flowchart?", "Trong sơ đồ khối, điều kiện được vẽ bằng hình gì?", "A diamond (hình thoi)."]
      ],
      tu: [["flowchart", "/ˈfləʊtʃɑːt/", "sơ đồ khối"], ["diamond", "/ˈdaɪəmənd/", "hình thoi"], ["even number", "/ˈiːvn ˈnʌmbə(r)/", "số chẵn"], ["odd number", "/ɒd ˈnʌmbə(r)/", "số lẻ"]]
    },

    /* ===== 12. Hai dạng câu lệnh điều kiện ===== */
    {
      ppt: 12, tieu: { vi: "Hai dạng câu lệnh điều kiện", en: "Two forms of the conditional statement" },
      giang: [
        ["There are two forms of conditional statement.", "Có hai dạng câu lệnh điều kiện."],
        ["Short form: if the condition is true, do the block of code; if not, skip it.", "Dạng thiếu: nếu điều kiện đúng thì làm khối lệnh, nếu sai thì bỏ qua."],
        ["Full form: if the condition is true, do block 1; otherwise, do block 2.", "Dạng đủ: nếu điều kiện đúng thì làm khối lệnh 1, ngược lại làm khối lệnh 2."]
      ],
      hoiGV: [
        ["In the short form, what happens when the condition is false?", "Ở dạng thiếu, khi điều kiện sai thì sao?", "The block is skipped; the program goes to the next command (bỏ qua khối lệnh)."],
        ["Which form has two blocks of code?", "Dạng nào có hai khối lệnh?", "The full form (dạng đủ)."]
      ],
      tu: [["block of code", "/blɒk əv kəʊd/", "khối lệnh"], ["skip", "/skɪp/", "bỏ qua"], ["short form", "/ʃɔːt fɔːm/", "dạng thiếu"], ["full form", "/fʊl fɔːm/", "dạng đủ"]],
      meo: "SGK gọi là “câu lệnh rẽ nhánh dạng thiếu / dạng đủ” (Hình 19.2, 19.3)."
    },

    /* ===== 13. Cú pháp if trong Python ===== */
    {
      ppt: 13, tieu: { vi: "Câu lệnh if trong Python", en: "The if statement in Python" },
      giang: [
        ["In Python, the short form is: if, condition, colon. Then the block of code on the next line, indented.", "Trong Python, dạng thiếu: if <điều kiện> dấu hai chấm, xuống dòng viết khối lệnh lùi vào."],
        ["The full form adds else, colon, and block 2. if and else are on the same left margin.", "Dạng đủ thêm else: và khối lệnh 2. if và else viết thẳng lề trái."],
        ["Remember: if is written in small letters. The blocks are indented by one tab or four spaces.", "Nhớ: if viết thường. Các khối lệnh lùi vào 1 tab hoặc 4 dấu cách."]
      ],
      hoiGV: [
        ["What do we write after the condition?", "Sau điều kiện ta viết kí tự gì?", "A colon “:” (dấu hai chấm)."],
        ["How far do we indent a block?", "Khối lệnh lùi vào bao nhiêu?", "One tab or four spaces (1 tab hay 4 dấu cách)."]
      ],
      lenh: [["Copy the two forms into your notebook.", "Các em chép hai dạng vào vở."]],
      tu: [["colon", "/ˈkəʊlən/", "dấu hai chấm"], ["indent", "/ɪnˈdent/", "viết lùi vào"], ["else", "/els/", "ngược lại"]],
      meo: "Đã sửa trên trang web: từ khóa “If” (hoa chữ I) trên slide 13, 14, 19 → “if”. Python phân biệt chữ hoa/thường: gõ “If n > 0:” sẽ báo SyntaxError – nên nhắc học sinh."
    },

    /* ===== 14. Cú pháp if (video) ===== */
    {
      ppt: 14, tieu: { vi: "Câu lệnh if trong Python (làm mẫu)", en: "The if statement in Python (demo)" },
      giang: [
        ["Watch me on the computer. We write an if statement in Python and run it.", "Các em xem thầy/cô làm mẫu trên máy: viết câu lệnh if trong Python và chạy thử."],
        ["Pay attention to the colon and the indentation.", "Chú ý dấu hai chấm và cách viết lùi vào."],
        ["Python checks the condition. If it is true, it runs block 1; otherwise, it runs block 2.", "Python kiểm tra điều kiện: đúng thì làm khối lệnh 1, ngược lại làm khối lệnh 2."]
      ],
      hoiGV: [["What happens if we forget the colon?", "Nếu quên dấu hai chấm thì sao?", "Python shows a syntax error (báo lỗi cú pháp)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["indentation", "/ˌɪndenˈteɪʃn/", "sự thụt lề (viết lùi vào)"], ["syntax error", "/ˈsɪntæks ˈerə(r)/", "lỗi cú pháp"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 15. Hoạt động 2 – nhận xét ===== */
    {
      ppt: 15, tieu: { vi: "Hoạt động 2: Cấu trúc lệnh if", en: "Activity 2: The structure of if" },
      giang: [
        ["Activity two. Look at the code: if n > 0, print “n is greater than 0”.", "Hoạt động 2. Nhìn đoạn mã: if n > 0: print(\"n là số lớn hơn 0\")."],
        ["This is the short form of the if statement.", "Đây là câu lệnh if dạng thiếu."],
        ["After the condition there is a colon. The print command is indented and lined up.", "Sau điều kiện có dấu hai chấm. Lệnh print() viết lùi vào và thẳng hàng."]
      ],
      hoiGV: [
        ["Is this the short form or the full form?", "Đây là dạng thiếu hay dạng đủ?", "The short form (dạng thiếu)."],
        ["What character comes after the condition?", "Sau điều kiện có kí tự gì?", "A colon “:”."],
        ["How is the print() command written?", "Lệnh print() được viết thế nào?", "It is indented and lined up (lùi vào và thẳng hàng)."]
      ],
      tu: [["line up", "/laɪn ʌp/", "thẳng hàng"], ["structure", "/ˈstrʌktʃə(r)/", "cấu trúc"]],
      meo: "Theo SGK tr. 103: các khối lệnh trong Python đều viết sau dấu “:” và lùi vào, thẳng hàng – đây là điểm khác của Python so với nhiều ngôn ngữ khác."
    },

    /* ===== 16. Câu hỏi: đoạn chương trình làm gì ===== */
    {
      ppt: 16, tieu: { vi: "Câu hỏi: đoạn chương trình làm gì?", en: "Question: what does the program do?" },
      giang: [
        ["Look at this program. What does it do?", "Nhìn đoạn chương trình này. Nó làm gì?"],
        ["First, it asks the user to enter a positive integer and stores it in k.", "Đầu tiên, nó yêu cầu nhập một số nguyên dương, lưu vào k."],
        ["If k is less than or equal to 0, it displays “You entered a wrong number!”. Otherwise, it does nothing.", "Nếu k nhỏ hơn hoặc bằng 0 thì thông báo “Bạn nhập sai rồi!”, ngược lại không làm gì."]
      ],
      hoiGV: [
        ["What does the program display if we enter 5?", "Nhập 5 thì chương trình in ra gì?", "Nothing – 5 <= 0 is False (không in gì)."],
        ["And if we enter -3?", "Còn nhập -3?", "“Bạn nhập sai rồi!” (You entered a wrong number!)"],
        ["Is this the short form or the full form?", "Đây là dạng thiếu hay dạng đủ?", "The short form (dạng thiếu)."]
      ],
      tu: [["positive integer", "/ˈpɒzətɪv ˈɪntɪdʒə(r)/", "số nguyên dương"], ["enter", "/ˈentə(r)/", "nhập"], ["user", "/ˈjuːzə(r)/", "người dùng"]],
      meo: "Có thể hỏi thêm: nhập 0 thì sao? (0 <= 0 đúng → in “Bạn nhập sai rồi!”, vì 0 không phải số nguyên dương)."
    },

    /* ---- Thêm: thử ngay – lệnh if ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: lệnh if dạng thiếu và dạng đủ", en: "Try it: short form and full form of if" },
      khoi: [
        { p: { vi: "Đổi giá trị k, a, b rồi bấm ▶ Chạy lại để xem chương trình rẽ nhánh thế nào.", en: "Change the values of k, a, b and click ▶ Chạy (Run) again to see how the program branches." } },
        { cot: [
          [{ py: "k = -3   # Em đổi thành 5 rồi chạy lại\nif k <= 0:\n    print(\"Bạn nhập sai rồi!\")\nprint(\"Kết thúc chương trình\")" }],
          [{ py: "a, b = 3, 8   # Em đổi a, b rồi chạy lại\nif a > b:\n    print(a - b)\nelse:\n    print(b - a)" }]
        ] }
      ],
      giang: [
        ["The left program is the short form. The right program is the full form: it prints the absolute value of a minus b.", "Chương trình bên trái là dạng thiếu. Bên phải là dạng đủ: in giá trị tuyệt đối của hiệu a − b."],
        ["Change the numbers and run again. Which line runs each time?", "Đổi số rồi chạy lại. Mỗi lần, dòng lệnh nào được thực hiện?"]
      ],
      hoiGV: [
        ["With a = 3 and b = 8, what is printed?", "Với a = 3, b = 8, chương trình in ra gì?", "5 – a > b is False, so Python runs print(b - a)."],
        ["Why is “Kết thúc chương trình” always printed?", "Vì sao dòng “Kết thúc chương trình” luôn được in?", "Because it is not indented, so it is not inside the if block (không lùi vào nên không thuộc khối lệnh của if)."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      tu: [["absolute value", "/ˈæbsəluːt ˈvæljuː/", "giá trị tuyệt đối"]],
      meo: "Ví dụ giá trị tuyệt đối lấy từ SGK tr. 103. Thử xóa 4 dấu cách trước print ở ô trái để học sinh thấy lỗi IndentationError."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Dòng lệnh nào viết đúng cú pháp Python?", en: "Which line has the correct Python syntax?" },
          chon: [{ vi: "If n > 0:", en: "If n > 0:" }, { vi: "if n > 0", en: "if n > 0" }, { vi: "if n > 0:", en: "if n > 0:" }, { vi: "if n > 0 then", en: "if n > 0 then" }],
          dung: 2,
          giai: { vi: "if viết thường và sau điều kiện phải có dấu hai chấm.", en: "if is written in small letters, and a colon must follow the condition." }
        } },
        { hoi: {
          cau: { vi: "Với lệnh if dạng thiếu, khi điều kiện sai thì Python làm gì?", en: "In the short form of if, what does Python do when the condition is False?" },
          chon: [{ vi: "Thực hiện khối lệnh", en: "It runs the block" }, { vi: "Bỏ qua khối lệnh, chuyển sang lệnh tiếp theo", en: "It skips the block and goes to the next command" }, { vi: "Báo lỗi", en: "It shows an error" }, { vi: "Dừng chương trình", en: "It stops the program" }],
          dung: 1,
          giai: { vi: "Điều kiện sai thì bỏ qua khối lệnh, chuyển sang lệnh tiếp theo sau if.", en: "If the condition is False, Python skips the block and goes to the next command after if." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 17. Thực hành ===== */
    {
      ppt: 17, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [["Now it's time for hands-on practice. Turn on your computers and open Python IDLE.", "Bây giờ là phần thực hành. Các em bật máy và mở Python IDLE."]],
      lenh: [["Turn on your computers.", "Các em bật máy tính."]]
    },

    /* ===== 18. Nhiệm vụ 1 (video) ===== */
    {
      ppt: 18, tieu: { vi: "Nhiệm vụ 1: số chẵn hay số lẻ (làm mẫu)", en: "Task 1: even or odd? (demo)" },
      giang: [
        ["Task one: input a natural number n, then tell the user whether n is even or odd.", "Nhiệm vụ 1: nhập số tự nhiên n, thông báo n là số chẵn hay số lẻ."],
        ["Hint: we use n % 2. If the remainder is 0, n is even; otherwise, n is odd.", "Gợi ý: dùng n%2. Nếu số dư bằng 0 thì n chẵn, ngược lại n lẻ."],
        ["Watch me on the computer: the program is typed, saved and run with an even number and an odd number.", "Xem thầy/cô làm mẫu trên máy: gõ chương trình, lưu và chạy thử với một số chẵn, một số lẻ."]
      ],
      hoiGV: [
        ["What is the condition for an even number?", "Điều kiện để n là số chẵn là gì?", "n % 2 == 0"],
        ["Which form of if do we use: short or full?", "Ta dùng if dạng thiếu hay dạng đủ?", "The full form, with else (dạng đủ)."]
      ],
      lenh: [["Type the program and save it as Bai19_1.py.", "Gõ chương trình và lưu thành Bai19_1.py."], ["Run it twice: once with an even number, once with an odd number.", "Chạy hai lần: một lần số chẵn, một lần số lẻ."]],
      tu: [["natural number", "/ˈnætʃrəl ˈnʌmbə(r)/", "số tự nhiên"], ["input", "/ˈɪnpʊt/", "nhập (dữ liệu vào)"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Tên tệp Bai19_1.py chỉ là gợi ý, thầy/cô đổi theo cách đặt tên của lớp."
    },

    /* ---- Thêm: chẵn – lẻ chạy ngay ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Nhiệm vụ 1 – chạy thử ngay trên web", en: "Task 1 – run it on the web" },
      khoi: [
        { p: { vi: "Ở đây gán sẵn n thay cho input(). Đổi n rồi chạy lại.", en: "Here n is given a value instead of using input(). Change n and run again." } },
        { py: "n = 15   # Em đổi n thành 0, 8, 2025 rồi chạy lại\nif n % 2 == 0:\n    print(\"Số đã nhập là số chẵn.\")\nelse:\n    print(\"Số đã nhập là số lẻ.\")" }
      ],
      giang: [["Change n to 8, then to 2025. Run the program each time.", "Đổi n thành 8, rồi 2025. Mỗi lần đều chạy lại."]],
      hoiGV: [["Is 0 even or odd? What does the program say?", "0 là số chẵn hay lẻ? Chương trình báo gì?", "Even – 0 % 2 == 0 (số chẵn)."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 19. Nhiệm vụ 2 – tiền điện ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 2: tính tiền điện", en: "Task 2: the electricity bill" },
      giang: [
        ["Task two: the electricity bill. The price goes up in tiers.", "Nhiệm vụ 2: tính tiền điện. Giá tính lũy kế theo từng bậc."],
        ["The first 50 kWh cost 1,678 dong each. From 51 to 100 kWh, 1,734 dong each. Above 100 kWh, 2,014 dong each.", "50 kWh đầu: 1.678 đ/kWh; từ 51 đến 100 kWh: 1.734 đ/kWh; trên 100 kWh: 2.014 đ/kWh."],
        ["For example, 150 kWh: 50 times 1,678 plus 50 times 1,734 plus 50 times 2,014 equals 271,300 dong.", "Ví dụ 150 kWh: 50×1.678 + 50×1.734 + 50×2.014 = 271.300 đồng."],
        ["The program uses an if statement inside else to check the three tiers.", "Chương trình dùng một lệnh if nằm trong else để xét ba bậc giá."]
      ],
      hoiGV: [
        ["How much do we pay for 40 kWh?", "Dùng 40 kWh thì trả bao nhiêu?", "40 × 1,678 = 67,120 dong (khoảng 67 nghìn đồng)."],
        ["How much do we pay for 80 kWh?", "Dùng 80 kWh thì trả bao nhiêu?", "50 × 1,678 + 30 × 1,734 = 83,900 + 52,020 = 135,920 dong."],
        ["What does round(t) do?", "round(t) làm gì?", "It rounds t to the nearest whole number (làm tròn số)."]
      ],
      tu: [["electricity bill", "/ɪˌlekˈtrɪsəti bɪl/", "hóa đơn tiền điện"], ["kilowatt-hour (kWh)", "/ˈkɪləwɒt ˈaʊə(r)/", "ki-lô-oát giờ (số điện)"], ["tier", "/tɪə(r)/", "bậc (giá)"], ["round", "/raʊnd/", "làm tròn"]],
      meo: "Trên slide giá ghi theo đồng (1.678đ), còn chương trình SGK nhân với 1.678 nên kết quả có đơn vị nghìn đồng (dòng in ra ghi “nghìn đồng”) – nên nói rõ để học sinh không nhầm. Đã sửa trên trang web: từ khóa “If” viết hoa trên slide → “if” (Python phải viết thường). “Lũy kế” = giá tăng theo bậc: mỗi bậc chỉ tính phần số điện nằm trong bậc đó."
    },

    /* ===== 20. Nhiệm vụ 2 (video) ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 2: tính tiền điện (làm mẫu)", en: "Task 2: the electricity bill (demo)" },
      giang: [
        ["Watch me on the computer: the electricity program is typed and run with different numbers of kWh.", "Xem thầy/cô làm mẫu trên máy: gõ chương trình tính tiền điện và chạy thử với các số kWh khác nhau."],
        ["Look at the nested if: the second if is inside else, so it is indented one more level.", "Chú ý lệnh if lồng: if thứ hai nằm trong else nên lùi vào thêm một mức."],
        ["Then type the program yourself and test it with 40, 80 and 150 kWh.", "Sau đó các em tự gõ và thử với 40, 80 và 150 kWh."]
      ],
      hoiGV: [
        ["Why is the second if indented more?", "Vì sao lệnh if thứ hai lùi vào nhiều hơn?", "Because it is inside the else block (nó nằm trong khối lệnh của else)."],
        ["What is the bill for 150 kWh, in thousand dong?", "150 kWh thì tiền điện bao nhiêu nghìn đồng?", "About 271 (271.3 rounded)."]
      ],
      lenh: [["Test your program with three different numbers.", "Chạy thử chương trình với ba số khác nhau."]],
      tu: [["nested", "/ˈnestɪd/", "lồng nhau"], ["test", "/test/", "chạy thử, kiểm thử"]],
      meo: "Đã sửa trên trang web: “>101kwh: 2.014đ” → “>100kwh: 2.014đ” cho khớp slide 19 và SGK (bậc 3 là từ 101 kWh trở lên, tức > 100 kWh, đúng như điều kiện k > 100 trong chương trình; ghi “>101” thì bỏ sót mức 101 kWh)."
    },

    /* ---- Thêm: tiền điện chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Nhiệm vụ 2 – chạy thử ngay trên web", en: "Task 2 – run it on the web" },
      khoi: [
        { p: { vi: "Gán sẵn k = 150 thay cho input(). Đổi k rồi chạy lại và so với bảng.", en: "k = 150 is given instead of input(). Change k, run again and compare with the table." } },
        { py: "k = 150   # Số kWh – em đổi thành 40, 80, 100 rồi chạy lại\nif k <= 50:\n    t = k * 1.678\nelse:\n    if k <= 100:\n        t = 50 * 1.678 + (k - 50) * 1.734\n    else:\n        t = 50 * 1.678 + 50 * 1.734 + (k - 100) * 2.014\nprint(\"Số tiền điện phải trả là:\", round(t), \"nghìn đồng\")" },
        { ghiNho: [
          { vi: "40 kWh → 67 nghìn đồng (67,12); 80 kWh → 136 (135,92); 100 kWh → 171 (170,6); 150 kWh → 271 (271,3).", en: "40 kWh → 67 thousand dong (67.12); 80 kWh → 136 (135.92); 100 kWh → 171 (170.6); 150 kWh → 271 (271.3)." },
          { vi: "Trong máy tính dùng dấu chấm để viết số thập phân: 1.678 nghìn đồng = 1 678 đồng.", en: "Computers use a dot for decimals: 1.678 thousand dong = 1,678 dong." }
        ] }
      ],
      giang: [["Let's run the program and check the bill for different numbers of kWh.", "Cùng chạy chương trình và kiểm tra tiền điện với các số kWh khác nhau."]],
      hoiGV: [["Guess the result for k = 100 before you run it.", "Đoán kết quả khi k = 100 trước khi chạy.", "171 – 83.9 + 86.7 = 170.6, rounded to 171."]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]]
    },

    /* ===== 21. Luyện tập 1 ===== */
    {
      ppt: 21, tieu: { vi: "Luyện tập 1: viết biểu thức lôgic", en: "Exercise 1: write logical expressions" },
      giang: [
        ["Exercise one: write a logical expression for each sentence.", "Bài 1: viết biểu thức lôgic cho mỗi câu."],
        ["a) x is between 0 and 10, not including 0 and 10: x > 0 and x < 10.", "a) x nằm trong khoảng (0; 10): x > 0 and x < 10."],
        ["b) y is outside the segment from 1 to 2: y < 1 or y > 2. We need or, because y cannot be less than 1 and greater than 2 at the same time.", "b) y nằm ngoài đoạn [1; 2]: y < 1 or y > 2. Phải dùng or vì y không thể vừa nhỏ hơn 1 vừa lớn hơn 2."],
        ["c) z is in [0; 1] or in [5; 10]: (z >= 0 and z <= 1) or (z >= 5 and z <= 10).", "c) z thuộc đoạn [0; 1] hoặc [5; 10]: (z >= 0 and z <= 1) or (z >= 5 and z <= 10)."]
      ],
      hoiGV: [
        ["Can a number be less than 1 and greater than 2 at the same time?", "Một số có thể vừa nhỏ hơn 1 vừa lớn hơn 2 không?", "No. So in b) we must use or, not and (không, nên câu b phải dùng or)."],
        ["Why do we use > in a) but >= in c)?", "Vì sao câu a dùng > còn câu c dùng >=?", "(0; 10) is an open interval – 0 and 10 are not included; [0; 1] is a closed segment – the ends are included."]
      ],
      tu: [["interval", "/ˈɪntəvl/", "khoảng"], ["segment", "/ˈseɡmənt/", "đoạn"], ["outside", "/ˌaʊtˈsaɪd/", "nằm ngoài"]],
      meo: "Đã sửa trên trang web: đáp án câu b “y < 1 and y > 2” → “y < 1 or y > 2” (biểu thức với and luôn False vì không có số nào vừa < 1 vừa > 2). Ô chạy thử sau slide 22 có minh họa vì sao phải dùng or."
    },

    /* ===== 22. Luyện tập 2 ===== */
    {
      ppt: 22, tieu: { vi: "Luyện tập 2: tìm giá trị m, n", en: "Exercise 2: find values of m and n" },
      giang: [
        ["Exercise two: find some values of m and n that make each expression True.", "Bài 2: tìm vài giá trị m, n để mỗi biểu thức nhận giá trị True."],
        ["a) m must divide 100, and n must not be divisible by 5: for example m = 1, 2, 5, 10, 20 and n = 1, 2, 3, 4.", "a) m là ước của 100 và n không chia hết cho 5: ví dụ m = 1, 2, 5, 10, 20; n = 1, 2, 3, 4."],
        ["b) m is divisible by 100 but not by 400: m = 100, 200, 300, 500.", "b) m chia hết cho 100 nhưng không chia hết cho 400: m = 100, 200, 300, 500."],
        ["c) n is divisible by 3, or n is divisible by 4 but not by 3: n = 3, 4, 6, 8.", "c) n chia hết cho 3, hoặc n chia hết cho 4 mà không chia hết cho 3: n = 3, 4, 6, 8."]
      ],
      hoiGV: [
        ["Is m = 400 a correct answer for b)? Why?", "m = 400 có thỏa mãn câu b không? Vì sao?", "No – 400 % 400 == 0, so the second part is False (không, vì 400 chia hết cho 400)."],
        ["Can you find another value of n for c)?", "Em tìm thêm một giá trị n cho câu c?", "9, 12, 15, 16, 20… (any multiple of 3 or of 4)."]
      ],
      tu: [["divide", "/dɪˈvaɪd/", "chia"], ["multiple", "/ˈmʌltɪpl/", "bội số"], ["divisor", "/dɪˈvaɪzə(r)/", "ước số"]],
      meo: "Câu b chính là năm “tròn trăm” không nhuận (dẫn sang Vận dụng 2 – năm nhuận). Câu c có thể rút gọn thành n%3 == 0 or n%4 == 0."
    },

    /* ---- Thêm: chạy thử đáp án luyện tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "x, y, z = 5, 3, 7\nprint(x > 0 and x < 10)       # 1a\nprint(y < 1 or y > 2)         # 1b đúng\nprint(y < 1 and y > 2)        # 1b sai: luôn False\nprint((z >= 0 and z <= 1) or (z >= 5 and z <= 10))   # 1c" }],
          [{ py: "m, n = 20, 7\nprint(100 % m == 0 and n % 5 != 0)    # 2a\nm = 300\nprint(m % 100 == 0 and m % 400 != 0)  # 2b\nn = 8\nprint(n % 3 == 0 or (n % 3 != 0 and n % 4 == 0))   # 2c" }]
        ] }
      ],
      giang: [
        ["Let's run the answers. All the correct expressions give True.", "Cùng chạy đáp án. Các biểu thức đúng đều cho True."],
        ["Look at the line y < 1 and y > 2: it gives False. Try other values of y – it is always False.", "Nhìn dòng y < 1 and y > 2: cho False. Thử đổi y – luôn luôn False."]
      ],
      hoiGV: [["Change y to 0 and run again. What changes?", "Đổi y thành 0 rồi chạy lại. Kết quả thay đổi gì?", "y < 1 or y > 2 is still True; y < 1 and y > 2 is still False."]],
      lenh: [["Change the values and click Run.", "Đổi giá trị rồi bấm Chạy."]]
    },

    /* ===== 23. Vận dụng 1 – mua cam ===== */
    {
      ppt: 23, tieu: { vi: "Vận dụng 1: tiền mua cam", en: "Application 1: buying oranges" },
      giang: [
        ["Application one: if you buy less than 5 kg of oranges, the price is 12,000 dong per kilo. From 5 kg, it is 10,000 dong per kilo.", "Vận dụng 1: mua dưới 5 kg cam giá 12.000 đ/kg; từ 5 kg trở lên giá 10.000 đ/kg."],
        ["The program inputs the weight x, then uses if – else to choose the price.", "Chương trình nhập khối lượng x, rồi dùng if – else để chọn giá."]
      ],
      hoiGV: [
        ["How much do 4 kg of oranges cost? And 5 kg?", "Mua 4 kg cam hết bao nhiêu? Còn 5 kg?", "4 kg: 48,000 dong; 5 kg: 50,000 dong."],
        ["What happens if we enter 2.5 kg?", "Nhập 2.5 kg thì sao?", "int() gives an error (ValueError); we should use float() (nên dùng float)."]
      ],
      tu: [["weight", "/weɪt/", "khối lượng"], ["price", "/praɪs/", "giá"], ["kilogram (kg)", "/ˈkɪləɡræm/", "ki-lô-gam"]],
      meo: "Góp ý: chương trình trên slide dùng int(input(...)) nên chỉ nhập được số nguyên kg; nhập 2.5 sẽ báo lỗi ValueError. Khối lượng cam thường là số thực, nên dùng float(input(...)). Thú vị: mua 4 kg (48.000 đ) đắt hơn mua 5 kg (50.000 đ) không nhiều – có thể hỏi học sinh nên mua bao nhiêu."
    },

    /* ===== 24. Vận dụng 1 (video) ===== */
    {
      ppt: 24, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [
        ["Watch me on the computer: the orange program is typed and run with different weights.", "Xem thầy/cô làm mẫu trên máy: gõ chương trình tính tiền mua cam và chạy thử với các khối lượng khác nhau."],
        ["Check: is the price 12,000 or 10,000 dong per kilo each time?", "Kiểm tra: mỗi lần giá là 12.000 hay 10.000 đ/kg?"]
      ],
      hoiGV: [["Which branch runs when x = 5?", "Khi x = 5, nhánh nào được thực hiện?", "The else branch – 5 < 5 is False, so the price is 10,000 dong per kilo."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 25. Vận dụng 2 – năm nhuận ===== */
    {
      ppt: 25, tieu: { vi: "Vận dụng 2: năm nhuận", en: "Application 2: leap years" },
      giang: [
        ["Application two: a year n is a leap year if n is divisible by 400, or n is divisible by 4 but not by 100.", "Vận dụng 2: năm n là năm nhuận nếu n chia hết cho 400, hoặc n chia hết cho 4 nhưng không chia hết cho 100."],
        ["In Python: (n % 400 == 0) or (n % 4 == 0 and n % 100 != 0).", "Trong Python: (n%400 == 0) or (n%4 == 0 and n%100 != 0)."],
        ["So 2024 and 2000 are leap years, but 1900 and 2023 are not.", "Vậy 2024 và 2000 là năm nhuận, còn 1900 và 2023 thì không."]
      ],
      hoiGV: [
        ["Is 1900 a leap year? Why?", "1900 có phải năm nhuận không? Vì sao?", "No – it is divisible by 100 but not by 400 (chia hết cho 100 nhưng không chia hết cho 400)."],
        ["Is 2000 a leap year?", "2000 có phải năm nhuận không?", "Yes – it is divisible by 400."],
        ["How many days are there in February in a leap year?", "Năm nhuận tháng Hai có bao nhiêu ngày?", "29 days."]
      ],
      tu: [["leap year", "/ˈliːp jɪə(r)/", "năm nhuận"], ["February", "/ˈfebruəri/", "tháng Hai"], ["century", "/ˈsentʃəri/", "thế kỉ"]]
    },

    /* ===== 26. Vận dụng 2 (video) ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [
        ["Watch me on the computer: the leap-year program is run with several years.", "Xem thầy/cô làm mẫu trên máy: chạy chương trình năm nhuận với nhiều năm khác nhau."],
        ["Write down each year and the answer, then check with the rule.", "Ghi lại từng năm và kết quả, rồi đối chiếu với quy tắc."]
      ],
      hoiGV: [["Is 2026 a leap year?", "Năm 2026 có phải năm nhuận không?", "No – 2026 is not divisible by 4."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ py: "x = 4   # Khối lượng cam (kg) – thử 5, 7.5\nif x < 5:\n    print(\"Số tiền phải trả là:\", x * 12000, \"đồng\")\nelse:\n    print(\"Số tiền phải trả là:\", x * 10000, \"đồng\")" }],
          [{ py: "n = 2024   # Thử 1900, 2000, 2023, 2026\nif (n % 400 == 0) or (n % 4 == 0 and n % 100 != 0):\n    print(\"Năm\", n, \"là năm nhuận\")\nelse:\n    print(\"Năm\", n, \"không phải là năm nhuận\")" }]
        ] }
      ],
      giang: [
        ["Change the weight and the year, then run the programs.", "Đổi khối lượng cam và số năm rồi chạy chương trình."],
        ["With 7.5 kg, the answer is 75000.0 dong – a real number, because 7.5 is a float.", "Với 7.5 kg, kết quả là 75000.0 đồng – số thực, vì 7.5 có kiểu float."]
      ],
      hoiGV: [["Which of these years are leap years: 1900, 2000, 2023, 2024?", "Năm nào là năm nhuận: 1900, 2000, 2023, 2024?", "2000 and 2024."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."], ["Finish the programs at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]],
      meo: "Gán sẵn x, n thay cho input() để chạy nhanh trên web. Kết quả đúng: x = 4 → 48000; x = 5 → 50000; x = 7.5 → 75000.0. Năm 2024, 2000 nhuận; 1900, 2023, 2026 không nhuận."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python.\nMy code:\n    if n > 0\n        print(n)\ngives \"SyntaxError: expected ':'\".\nExplain the error simply. Do not give me the full answer." },
        { ds: [
          { vi: "Hỏi AI để hiểu lỗi, không chép nguyên đáp án.", en: "Ask AI to understand the error, not to copy the answer." },
          { vi: "Nhờ AI gợi ý dữ liệu thử (ví dụ các năm để kiểm tra năm nhuận), rồi tự chạy và tự kiểm tra.", en: "Ask AI for test data (for example, years to test the leap-year program), then run and check it yourself." },
          { vi: "AI có thể trả lời sai: luôn đối chiếu với quy tắc trong SGK.", en: "AI can be wrong: always compare with the rule in the textbook." },
          { vi: "Không đưa thông tin cá nhân vào câu hỏi.", en: "Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can help us learn, but we must think and check by ourselves.", "AI giúp ta học, nhưng ta phải tự suy nghĩ và kiểm tra."],
        ["Ask AI to explain an error or to suggest test values, not to do your homework.", "Nhờ AI giải thích lỗi hoặc gợi ý dữ liệu thử, không nhờ AI làm bài thay."]
      ],
      hoiGV: [
        ["What is the mistake in the code in the prompt?", "Đoạn mã trong câu hỏi gửi AI sai ở đâu?", "The colon after the condition is missing: if n > 0: (thiếu dấu hai chấm)."],
        ["Why should we run the code again after AI answers?", "Vì sao phải tự chạy lại mã sau khi AI trả lời?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["test data", "/test ˈdeɪtə/", "dữ liệu thử"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ. Có thể cho học sinh tự đoán lỗi trước khi xem câu trả lời của AI."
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
            ["logical expression", "biểu thức lôgic"],
            ["condition", "điều kiện"],
            ["branching", "rẽ nhánh"],
            ["block of code", "khối lệnh"],
            ["indent", "viết lùi vào"],
            ["colon", "dấu hai chấm"],
            ["not equal to", "khác (không bằng)"],
            ["leap year", "năm nhuận"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “indent” mean?", "“Indent” nghĩa là gì?", "To start a line further to the right, with a tab or four spaces (viết lùi vào)."]],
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
            { cau: { vi: "Biểu thức lôgic nhận những giá trị nào?", en: "What values can a logical expression have?" },
              chon: [{ vi: "0 và 1", en: "0 and 1" }, "True, False", { vi: "Đúng, Sai (bằng chữ)", en: "Yes, No" }, { vi: "Mọi số", en: "Any number" }], dung: 1,
              dap: { vi: "True hoặc False, thuộc kiểu bool.", en: "True or False – type bool." } },
            { cau: { vi: "10 > 3 and 2 > 5 có giá trị gì?", en: "What is the value of 10 > 3 and 2 > 5?" },
              chon: ["True", "False"], dung: 1,
              dap: { vi: "2 > 5 sai nên cả biểu thức and sai: False.", en: "2 > 5 is False, so the whole and expression is False." } },
            { cau: { vi: "10 > 3 or 2 > 5 có giá trị gì?", en: "What is the value of 10 > 3 or 2 > 5?" },
              chon: ["True", "False"], dung: 0,
              dap: { vi: "10 > 3 đúng nên cả biểu thức or đúng: True.", en: "10 > 3 is True, so the whole or expression is True." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Sau điều kiện của lệnh if phải có kí tự gì?", en: "What character must come after the condition of an if statement?" },
              chon: [";", ":", ",", "."], dung: 1,
              dap: { vi: "Dấu hai chấm “:”.", en: "A colon “:”." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: if n % 2 == 0:", en: "Read this aloud in English: if n % 2 == 0:" },
              dap: { vi: "“If n modulo 2 is equal to 0, colon.” – nếu n chia 2 dư 0 (n chẵn).", en: "“If n modulo 2 is equal to 0, colon.” – if n is even." } },
            { cau: { vi: "Với n = 7, lệnh if n % 2 == 0: print(\"Chẵn\") else: print(\"Lẻ\") in ra gì?", en: "If n = 7, what does if n % 2 == 0: print(\"Even\") else: print(\"Odd\") display?" },
              chon: [{ vi: "Chẵn", en: "Even" }, { vi: "Lẻ", en: "Odd" }, { vi: "Không in gì", en: "Nothing" }, { vi: "Báo lỗi", en: "An error" }], dung: 1,
              dap: { vi: "7 % 2 = 1 ≠ 0 nên điều kiện sai, thực hiện nhánh else: Lẻ.", en: "7 % 2 = 1, not 0, so the condition is False and the else branch runs: Odd." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Năm 1900 có phải năm nhuận không?", en: "Is 1900 a leap year?" },
              chon: [{ vi: "Có", en: "Yes" }, { vi: "Không", en: "No" }], dung: 1,
              dap: { vi: "Không: 1900 chia hết cho 100 nhưng không chia hết cho 400.", en: "No: 1900 is divisible by 100 but not by 400." } },
            { cau: { vi: "Viết biểu thức lôgic: x nằm trong khoảng (0; 10).", en: "Write a logical expression: x is between 0 and 10 (not including 0 and 10)." },
              dap: { vi: "x > 0 and x < 10 (hoặc 0 < x < 10).", en: "x > 0 and x < 10 (or 0 < x < 10)." } },
            { cau: { vi: "Lệnh if dạng đủ dùng thêm từ khóa nào?", en: "Which extra keyword does the full form of if use?" },
              chon: ["then", "else", "end", "print"], dung: 1,
              dap: { vi: "else – ngược lại.", en: "else – otherwise." } },
            { cau: { vi: "Dùng 60 kWh điện thì trả bao nhiêu (giá 1.678 đ cho 50 kWh đầu, 1.734 đ cho các kWh tiếp theo đến 100)?", en: "How much is the bill for 60 kWh (1,678 dong each for the first 50 kWh, 1,734 dong each from 51 to 100 kWh)?" },
              dap: { vi: "50 × 1.678 + 10 × 1.734 = 83.900 + 17.340 = 101.240 đồng.", en: "50 × 1,678 + 10 × 1,734 = 83,900 + 17,340 = 101,240 dong." } }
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
      tu: [["box", "/bɒks/", "hộp"], ["lucky", "/ˈlʌki/", "may mắn"], ["modulo", "/ˈmɒdjələʊ/", "phép chia lấy dư (%)"]],
      meo: "Các đội lần lượt chọn hộp. Câu trắc nghiệm: bấm phương án học sinh chọn, máy báo đúng/sai. Câu tự luận: nghe học sinh trả lời rồi bấm “💡 Đáp án”. Cộng điểm ở bảng điểm phía trên. Hết giờ thì dừng, không cần mở hết 12 hộp. Cách viết 0 < x < 10 Python cũng hiểu, nhưng SGK dùng and."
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
            { vi: "Biểu thức lôgic chỉ nhận giá trị True hoặc False.", en: "A logical expression can only be True or False.", dung: true,
              giai: { vi: "Đúng. Giá trị của nó thuộc kiểu bool.", en: "True. Its value is of type bool." } },
            { vi: "Trong Python, `x = 5` là phép so sánh bằng.", en: "In Python, `x = 5` compares x with 5.", dung: false,
              giai: { vi: "Sai. `x = 5` là lệnh gán; so sánh bằng phải viết `x == 5`.", en: "False. `x = 5` is an assignment; to compare, we write `x == 5`." } },
            { vi: "X or Y chỉ sai khi cả X và Y đều sai.", en: "X or Y is False only when both X and Y are False.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`not (3 > 2)` có giá trị True.", en: "`not (3 > 2)` is True.", dung: false,
              giai: { vi: "Sai. 3 > 2 là True nên not (3 > 2) là False.", en: "False. 3 > 2 is True, so not (3 > 2) is False." } },
            { vi: "Viết `If n > 0:` (chữ I hoa) Python vẫn chạy được.", en: "Python can run `If n > 0:` (with a capital I).", dung: false,
              giai: { vi: "Sai. Python phân biệt chữ hoa, chữ thường; phải viết `if`.", en: "False. Python is case-sensitive; we must write `if`." } },
            { vi: "Khối lệnh sau if phải viết lùi vào và thẳng hàng.", en: "The block after if must be indented and lined up.", dung: true,
              giai: { vi: "Đúng. Mặc định lùi vào 1 tab hay 4 dấu cách.", en: "True. Usually one tab or four spaces." } },
            { vi: "Năm 2000 là năm nhuận.", en: "2000 is a leap year.", dung: true,
              giai: { vi: "Đúng. 2000 chia hết cho 400.", en: "True. 2000 is divisible by 400." } },
            { vi: "Ở lệnh if dạng thiếu, khi điều kiện sai chương trình báo lỗi.", en: "In the short form of if, the program shows an error when the condition is False.", dung: false,
              giai: { vi: "Sai. Chương trình bỏ qua khối lệnh và chuyển sang lệnh tiếp theo.", en: "False. The program skips the block and goes to the next command." } }
          ]
        } }
      ],
      giang: [
        ["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"],
        ["Thumbs up for true, thumbs down for false.", "Giơ ngón cái lên là đúng, chúc xuống là sai."]
      ],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", ""]],
      lenh: [["Thumbs up or thumbs down?", "Giơ ngón cái lên hay xuống?"], ["Ready? Show me!", "Sẵn sàng chưa? Giơ tay!"]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"], ["case-sensitive", "/ˈkeɪs ˌsensətɪv/", "phân biệt chữ hoa, chữ thường"]],
      meo: "Cả lớp cùng chơi: đếm số bạn chọn đúng/sai, bấm theo ý kiến số đông. Với câu sai, hỏi học sinh sửa lại cho đúng (bằng tiếng Việt hoặc tiếng Anh). Tùy thời gian, thầy/cô chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Biểu thức lôgic chỉ nhận giá trị True hoặc False (kiểu bool). Phép so sánh: <, <=, >, >=, ==, !=.", en: "A logical expression is only True or False (type bool). Comparisons: <, <=, >, >=, ==, !=." },
          { vi: "Phép toán lôgic: and (cả hai đúng), or (ít nhất một đúng), not (phủ định).", en: "Logical operators: and (both True), or (at least one True), not (the opposite)." },
          { vi: "Dạng thiếu: if <điều kiện>: <khối lệnh>. Dạng đủ: thêm else: <khối lệnh 2>.", en: "Short form: if <condition>: <block>. Full form: add else: <block 2>." },
          { vi: "Sau điều kiện và sau else có dấu “:”; khối lệnh viết lùi vào, thẳng hàng; if viết thường.", en: "Put “:” after the condition and after else; indent the blocks and line them up; write if in small letters." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: với x = 12, lệnh if x % 5 == 0: print(\"A\") else: print(\"B\") in ra gì?", en: "Exit ticket: if x = 12, what does if x % 5 == 0: print(\"A\") else: print(\"B\") display?" },
          chon: [{ vi: "A", en: "A" }, { vi: "B", en: "B" }, { vi: "A và B", en: "A and B" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 1,
          giai: { vi: "12 % 5 = 2 ≠ 0 nên điều kiện sai, thực hiện nhánh else: in B.", en: "12 % 5 = 2, not 0, so the condition is False and the else branch prints B." }
        } },
        { p: { vi: "Về nhà: hoàn thành Vận dụng 1, 2 (dùng float cho khối lượng cam) và đọc trước Bài 20: Câu lệnh lặp for.", en: "Homework: finish Applications 1 and 2 (use float for the weight of oranges) and read Lesson 20: The for loop." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between the short form and the full form of if?", "Lệnh if dạng thiếu và dạng đủ khác nhau thế nào?", "The full form has else and a second block; the short form only has one block (dạng đủ có thêm else và khối lệnh 2)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 27. Cảm ơn ===== */
    {
      ppt: 27, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "condition",
              "/kənˈdɪʃn/",
              "điều kiện"
            ],
            [
              "logical expression",
              "/ˈlɒdʒɪkl ɪkˈspreʃn/",
              "biểu thức lôgic"
            ],
            [
              "Boolean",
              "/ˈbuːliən/",
              "kiểu lôgic (True/False)"
            ],
            [
              "comparison operator",
              "/kəmˈpærɪsn ˈɒpəreɪtə(r)/",
              "phép so sánh"
            ],
            [
              "conditional statement",
              "/kənˈdɪʃənl ˈsteɪtmənt/",
              "câu lệnh rẽ nhánh"
            ],
            [
              "flowchart",
              "/ˈfləʊtʃɑːt/",
              "sơ đồ khối"
            ],
            [
              "indent",
              "/ɪnˈdent/",
              "thụt lề"
            ],
            [
              "otherwise",
              "/ˈʌðəwaɪz/",
              "nếu không thì"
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
        "condition",
        "/kənˈdɪʃn/",
        "điều kiện"
      ],
      [
        "logical expression",
        "/ˈlɒdʒɪkl ɪkˈspreʃn/",
        "biểu thức lôgic"
      ],
      [
        "Boolean",
        "/ˈbuːliən/",
        "kiểu lôgic (True/False)"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: condition.",
        "Các em nghe và nhắc lại: condition."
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
          "vi": "Phiếu từ vựng và Worksheet 19 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 19 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc lệnh if thành câu tiếng Anh, ô “Try it” và Worksheet 19. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “If …, … Otherwise, …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading if statements as English sentences, the “Try it” cells and Worksheet 19. Beginner classes: Level 1 – only the word list and the frame “If …, … Otherwise, …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "condition",
          "am": "/kənˈdɪʃn/",
          "nghia": "điều kiện",
          "cau": "The condition n % 2 == 0 checks for even numbers."
        },
        {
          "tu": "logical expression",
          "am": "/ˈlɒdʒɪkl ɪkˈspreʃn/",
          "nghia": "biểu thức lôgic",
          "cau": "A logical expression is either True or False."
        },
        {
          "tu": "Boolean",
          "am": "/ˈbuːliən/",
          "nghia": "kiểu lôgic (True/False)",
          "cau": "True and False are Boolean values."
        },
        {
          "tu": "comparison operator",
          "am": "/kəmˈpærɪsn ˈɒpəreɪtə(r)/",
          "nghia": "phép so sánh",
          "cau": "== and != are comparison operators."
        },
        {
          "tu": "conditional statement",
          "am": "/kənˈdɪʃənl ˈsteɪtmənt/",
          "nghia": "câu lệnh rẽ nhánh",
          "cau": "if is a conditional statement."
        },
        {
          "tu": "flowchart",
          "am": "/ˈfləʊtʃɑːt/",
          "nghia": "sơ đồ khối",
          "cau": "A diamond in a flowchart shows a condition."
        },
        {
          "tu": "indent",
          "am": "/ɪnˈdent/",
          "nghia": "thụt lề",
          "cau": "Indent the block of code under if."
        },
        {
          "tu": "otherwise",
          "am": "/ˈʌðəwaɪz/",
          "nghia": "nếu không thì",
          "cau": "If n is even, print Even; otherwise, print Odd."
        },
        {
          "tu": "leap year",
          "am": "/liːp jɪə(r)/",
          "nghia": "năm nhuận",
          "cau": "A leap year has 29 days in February."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Đọc lệnh if",
              "en": "Reading an if statement"
            },
            "mau": [
              "If n is divisible by 2, the program prints Even.",
              "Otherwise, it prints Odd."
            ]
          },
          {
            "chucNang": {
              "vi": "Dự đoán giá trị lôgic",
              "en": "Predicting truth values"
            },
            "mau": [
              "I think 5 > 3 and 2 > 4 is False.",
              "x != 0 is True because x is 7."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả sơ đồ khối",
              "en": "Describing a flowchart"
            },
            "mau": [
              "The diamond shows the condition.",
              "If the condition is True, the program follows the Yes arrow."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "There is a syntax error because the colon is missing.",
              "The indentation is wrong, so Python shows an IndentationError."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc lệnh if thành câu “If …, … Otherwise, …”, khi dự đoán giá trị biểu thức lôgic và khi giải thích lỗi thiếu dấu hai chấm, sai thụt lề.",
          "en": "Students use English when they read if statements as “If …, … Otherwise, …” sentences, predict truth values and explain missing colons and wrong indentation."
        }
      },
      "c4": {
        "content": {
          "vi": "Biểu thức lôgic; phép so sánh; and, or, not; câu lệnh if dạng thiếu và đủ; sơ đồ khối; thụt lề; bài toán chẵn lẻ, tiền điện bậc thang, mua cam, năm nhuận.",
          "en": "Logical expressions; comparison operators; and, or, not; short and full if; flowcharts; indentation; even/odd, tiered electricity bills, buying oranges, leap years."
        },
        "communication": {
          "vi": "Đọc lệnh if, dự đoán giá trị lôgic, mô tả sơ đồ khối, giải thích lỗi.",
          "en": "Read if statements, predict truth values, describe flowcharts, explain errors."
        },
        "cognition": {
          "vi": "Lập điều kiện cho bài toán thực tế; chọn dữ liệu kiểm thử đủ các nhánh.",
          "en": "Write conditions for real problems; choose test data for every branch."
        },
        "culture": {
          "vi": "Tính tiền điện bậc thang, tiết kiệm điện; dùng AI có trách nhiệm.",
          "en": "Calculate tiered electricity bills, save electricity; use AI responsibly."
        }
      },
      "phieu": {
        "tomTat": [
          "A logical expression has a Boolean value: True or False. Comparison operators: == != > < >= <=.",
          "Logical operators: and (True only if both are True), or (True if at least one is True), not (reverses the value).",
          "A conditional statement chooses what to do based on a condition. Short form: if condition: block. Full form: if condition: block1 else: block2.",
          "In Python, put a colon after the condition and indent the block under if and else.",
          "Test your program with data for every branch."
        ],
        "viDu": {
          "de": "Check whether a year is a leap year.",
          "buoc": [
            "Step 1 – y = int(input(\"Year: \"))",
            "Step 2 – Condition: (y % 4 == 0 and y % 100 != 0) or y % 400 == 0",
            "Step 3 – if the condition is True: print(\"Leap year\") else: print(\"Not a leap year\"). Test: 2024 → Leap year; 1900 → Not a leap year; 2000 → Leap year."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "What is the value of (5 > 3) and (2 > 4)?",
            "chon": [
              "True",
              "False",
              "5",
              "Error"
            ],
            "dung": 1,
            "dap": "B. False."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "condition",
                "điều kiện"
              ],
              [
                "indent",
                "thụt lề"
              ],
              [
                "flowchart",
                "sơ đồ khối"
              ],
              [
                "otherwise",
                "nếu không thì"
              ]
            ],
            "dap": "1 – điều kiện; 2 – thụt lề; 3 – sơ đồ khối; 4 – nếu không thì."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "In Python, = is used to compare two values.",
                "dung": false
              },
              {
                "en": "not (3 > 5) is True.",
                "dung": true
              },
              {
                "en": "A colon is needed after the condition of if.",
                "dung": true
              },
              {
                "en": "2100 is a leap year.",
                "dung": false
              }
            ],
            "dap": "F – T – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: if n % 2 ______ 0: print(\"Even\") ______: print(\"Odd\")",
            "dap": "==; else."
          },
          {
            "loai": "giaiThich",
            "de": "What test data would you use for the even/odd program? Explain in English.",
            "dap": "Example: I would test an even number like 8 and an odd number like 7, so both branches run. I would also test 0."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 19 (Câu lệnh rẽ nhánh if)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Viết và tính đúng biểu thức lôgic với phép so sánh, and, or, not.",
            "en": "Writes and evaluates logical expressions with comparisons, and, or, not."
          },
          {
            "vi": "Viết đúng câu lệnh if dạng thiếu, dạng đủ (dấu hai chấm, thụt lề).",
            "en": "Writes short and full if statements correctly (colon, indentation)."
          },
          {
            "vi": "Giải được bài toán chẵn lẻ, tiền điện, năm nhuận bằng Python.",
            "en": "Solves even/odd, electricity-bill and leap-year problems in Python."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: condition, logical expression, Boolean, indent, otherwise.",
            "en": "Uses the key words correctly: condition, logical expression, Boolean, indent, otherwise."
          },
          {
            "vi": "Đọc lệnh if thành câu “If …, … Otherwise, …”.",
            "en": "Reads an if statement as an “If …, … Otherwise, …” sentence."
          }
        ],
        "exit": [
          {
            "vi": "Viết biểu thức lôgic kiểm tra x nằm trong đoạn [1; 10].",
            "en": "Write a logical expression that checks x is in the interval [1; 10]."
          },
          {
            "vi": "Đọc lệnh if của bài chẵn lẻ thành một câu tiếng Anh.",
            "en": "Read the even/odd if statement as one English sentence."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, “nếu ngày mai trời mưa”",
          "en": "Warm-up: objectives, key words, crossword, “if it rains tomorrow”"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; thấy quyết định phụ thuộc điều kiện.",
          "en": "Know the objectives; meet the key words; see decisions that depend on conditions."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; warm-up; outline."
        },
        "sanPham": {
          "vi": "Câu “If …, … Otherwise, …” của HS.",
          "en": "Ss' “If …, … Otherwise, …” sentences."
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
            "vi": "HS giải ô chữ; nói câu điều kiện về ngày mai.",
            "en": "Ss solve the crossword and say conditional sentences about tomorrow.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nói: “If it rains tomorrow, I will …”.",
            "en": "Ss say: “If it rains tomorrow, I will …”.",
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
          "vi": "Hình thành kiến thức 1: biểu thức lôgic",
          "en": "New knowledge 1: logical expressions"
        },
        "slide": [
          7,
          14
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Viết và tính giá trị biểu thức lôgic.",
          "en": "Write and evaluate logical expressions."
        },
        "noiDung": {
          "vi": "Biểu thức lôgic; biểu thức đơn; phép so sánh; and, or, not; Hoạt động 1; câu hỏi; thử trên web; câu hỏi nhanh 1.",
          "en": "Logical expressions; simple expressions; comparison operators; and, or, not; Activity 1; question; try it; Quick check 1."
        },
        "sanPham": {
          "vi": "Bảng giá trị các biểu thức.",
          "en": "A table of expression values."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 7–10), giao Hoạt động 1 (slide 11).",
            "en": "T presents and demonstrates (slides 7–10) and sets Activity 1 (slide 11).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS dự đoán rồi chạy (slide 12–13).",
            "en": "Ss predict, then run (slides 12–13).",
            "noi": [
              [
                "Predict True or False, then run.",
                "Dự đoán True hay False rồi chạy."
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
            "vi": "GV chốt: == để so sánh, = để gán.",
            "en": "T concludes: == compares, = assigns.",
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
          "vi": "Hình thành kiến thức 2: câu lệnh if",
          "en": "New knowledge 2: the if statement"
        },
        "slide": [
          15,
          23
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Vẽ, đọc sơ đồ khối; viết if dạng thiếu, dạng đủ đúng cú pháp.",
          "en": "Draw and read flowcharts; write short and full if statements correctly."
        },
        "noiDung": {
          "vi": "Sơ đồ khối; hai dạng lệnh rẽ nhánh; if trong Python; làm mẫu; Hoạt động 2; câu hỏi; thử trên web; câu hỏi nhanh 2.",
          "en": "Flowcharts; two forms; if in Python; demo; Activity 2; question; try it; Quick check 2."
        },
        "sanPham": {
          "vi": "Chương trình giá trị tuyệt đối.",
          "en": "An absolute-value program."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 16–19).",
            "en": "T presents and demonstrates (slides 16–19).",
            "noi": [
              [
                "Don't forget the colon and the indentation.",
                "Đừng quên dấu hai chấm và thụt lề."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm Hoạt động 2, câu hỏi (slide 20–21); thử ô web (slide 22).",
            "en": "Ss do Activity 2 and the question (slides 20–21) and try the cell (slide 22).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 2 (slide 23).",
            "en": "Ss do Quick check 2 (slide 23).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt hai dạng if.",
            "en": "T sums up the two forms of if.",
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
          "vi": "Thực hành: chẵn lẻ và tiền điện",
          "en": "Hands-on practice: even/odd and the electricity bill"
        },
        "slide": [
          24,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết chương trình chẵn lẻ, tính tiền điện bậc thang.",
          "en": "Write programs for even/odd and a tiered electricity bill."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1: chẵn hay lẻ; nhiệm vụ 2: tiền điện; chạy trên web.",
          "en": "Task 1: even or odd; Task 2: the electricity bill; run on the web."
        },
        "sanPham": {
          "vi": "Hai chương trình chạy đúng.",
          "en": "Two programs that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao và làm mẫu (slide 25, 27–28).",
            "en": "T sets and demonstrates the tasks (slides 25, 27–28).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy, thử đủ các nhánh (slide 26, 29).",
            "en": "Ss write, run and test every branch (slides 26, 29).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS báo dữ liệu thử và kết quả.",
            "en": "Ss report their test data and results.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: thử dữ liệu cho mọi nhánh.",
            "en": "T concludes: test data for every branch.",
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
          30,
          38
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết biểu thức lôgic; giải bài mua cam, năm nhuận; dùng AI có trách nhiệm.",
          "en": "Write logical expressions; solve buying oranges and leap years; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1–2; chạy đáp án; vận dụng 1–2 và làm mẫu; thử ngay; dùng AI khi học lập trình.",
          "en": "Exercises 1–2; running answers; Applications 1–2 with demos; try it now; using AI when learning to code."
        },
        "sanPham": {
          "vi": "Lời giải bài tập; chương trình vận dụng.",
          "en": "Exercise solutions; application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 30–31), vận dụng (slide 33, 35).",
            "en": "T sets the exercises (slides 30–31) and applications (slides 33, 35).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 32, 37); xem làm mẫu (slide 34, 36).",
            "en": "Ss solve and run checks (slides 32, 37) and watch the demos (slides 34, 36).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc lệnh if thành câu tiếng Anh.",
            "en": "Ss read their if statements as English sentences.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc dùng AI tạo dữ liệu kiểm thử, không chép lời giải (slide 38).",
            "en": "T concludes; use AI to suggest test data, not to copy solutions (slide 38).",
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
          39,
          43
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 19; chuẩn bị Bài 20.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 19; preparing Lesson 20."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 39–41), chiếu tổng kết (slide 42).",
            "en": "T runs the games (slides 39–41) and shows the summary (slide 42).",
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
            "vi": "GV nhận xét, giao Worksheet 19, dặn chuẩn bị Bài 20 (slide 43).",
            "en": "T comments, sets Worksheet 19 and asks Ss to prepare Lesson 20 (slide 43).",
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
