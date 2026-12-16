/* Bài giảng song ngữ – Tin học 10 – Bài 17. Biến và lệnh gán
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học. */
window.BAI_GIANG = {
  ma: "tin10-bai17",
  pptx: "tin10-bai17/",
  tieuDe: { vi: "Bài 17. Biến và lệnh gán", en: "Lesson 17. Variables and assignment statements" },

  dich: {
    "BÀI 17:": "LESSON 17:",
    "BIẾN VÀ LỆNH GÁN": "VARIABLES AND ASSIGNMENT",
    "MỤC TIÊU": "OBJECTIVES",
    "Tìm hiểu về biến trong lập trình, khai báo và gán giá trị cho biến": "Learn about variables in programming: creating variables and assigning values to them",
    "Các phép toán trên dữ liệu kiểu số và kiểu xâu kí tự": "Operations on numbers and strings",
    "Từ khóa trong ngôn ngữ Python": "Keywords in the Python language",
    "BIẾN VÀ LỆNH GÁN 1": "VARIABLES AND ASSIGNMENT 1",
    "CÁC PHÉP TOÁN TRÊN MỘT SỐ KIỂU DỮ LIỆU CƠ BẢN 2": "OPERATIONS ON SOME BASIC DATA TYPES 2",
    "TỪ KHÓA 3": "KEYWORDS 3",
    "Tại sao phải cần đến biến trong lập trình?": "Why do we need variables in programming?",
    "Hãy nhập số báo danh:": "Enter your candidate number:",
    "KẾT QUẢ THI TỐT NGHIỆP THPT": "HIGH SCHOOL GRADUATION EXAM RESULTS",
    "SBD": "Candidate No.",
    "Họ tên": "Full name",
    "Nguyễn Văn An": "Nguyễn Văn An",
    "Điểm": "Score",
    "Biến và giá trị của biến": "Variables and their values",
    "Vùng nhớ (ô nhớ)": "Memory location (memory cell)",
    "Tên của vùng nhớ": "Name of the memory location",
    "Giá trị (dữ liệu) được lưu trong vùng nhớ": "Value (data) stored in the memory location",
    "Biến": "Variable",
    "Giá trị của biến": "Value of the variable",
    "Biến Diem có giá trị là 5": "The variable Diem has the value 5",
    "Biến là tên của một vùng nhớ dùng để lưu trữ giá trị (dữ liệu) và giá trị đó có thể được thay đổi khi thực hiện chương trình.": "A variable is the name of a memory location used to store a value (data), and this value can change while the program runs.",
    "Giá trị của biến có thể thay đổi": "The value of a variable can change",
    "Gán giá trị cho biến": "Assigning a value to a variable",
    "Lệnh gán:": "Assignment statement:",
    "<biến> = <giá trị>": "<variable> = <value>",
    "Y=\"Xin chào\"": "Y=\"Xin chào\" (Hello)",
    "Xin chào": "Xin chào (Hello)",
    "Ví dụ tạo biến và giá trị của biến": "Example: creating variables and giving them values",
    "Tạo biến x": "Create the variable x",
    "Gán giá trị 5 cho biến x": "Assign the value 5 to x",
    "Tạo kiểu dữ liệu của biến x là kiểu int": "The data type of x becomes int",
    "y=\"Tin Học 10\"": "y=\"Tin Học 10\" (Informatics 10)",
    "Tạo biến y": "Create the variable y",
    "Gán giá trị “Tin Học 10” cho biến y": "Assign the value “Tin Học 10” to y",
    "Tạo kiểu dữ liệu của biến y là kiểu str": "The data type of y becomes str",
    "Tin Học 10": "Tin Học 10 (Informatics 10)",
    "Các kiểu gán giá trị cho biến": "Ways to assign values to variables",
    "Gán nhiều biến với một giá trị:": "Assign one value to several variables:",
    "Gán giá trị của biểu thức cho biến:": "Assign the value of an expression to a variable:",
    "Gán nhiều giá trị đồng thời cho nhiều biến:": "Assign several values to several variables at once:",
    "Tăng giá trị của biến:": "Increase the value of a variable:",
    "Tên biến": "Variable names",
    "Quy tắc đặt tên biến":"Rules for naming variables",
    "Tên biến gồm:": "A variable name may contain:",
    "- Chữ cái tiếng Anh": "- English letters",
    "- Chữ số từ 0 đến 9": "- Digits from 0 to 9",
    "- Kí tự gạch dưới “_”": "- The underscore “_”",
    "Không bắt đầu bằng chữ số, không có dấu cách": "It cannot start with a digit and cannot contain spaces",
    "Phân biệt chữ hoa và chữ thường": "Uppercase and lowercase letters are different (case-sensitive)",
    "Nên đặt tên dễ nhớ và có ý nghĩa": "Choose names that are easy to remember and meaningful",
    "Tên biến hợp lệ: A, E": "Valid variable names: A, E",
    "Phép toán trên dữ liệu kiểu số": "Operations on numbers",
    "Các phép toán trên dữ liệu kiểu số gồm:": "The operations on numbers are:",
    "Các phép toán thực hiện từ trái sang phải, phép lũy thừa thực hiện từ phải sang trái (4**2**3=4**8=65536)": "Operations are done from left to right, but powers are done from right to left (4**2**3=4**8=65536)",
    "Thứ tự ưu tiên:": "Order of precedence:",
    "1. Biểu thức trong ngoặc": "1. Expressions in brackets",
    "2. Phép lũy thừa (**)": "2. Power (**)",
    "3. Phép (*), (/), (//), (%)": "3. (*), (/), (//), (%)",
    "4. Phép (+), (-)": "4. (+), (-)",
    "Trong biểu thức có cả số thực và số nguyên thì kết quả sẽ có kiểu số thực": "If an expression has both real numbers and integers, the result is a real number (float)",
    "Phép toán với dữ liệu kiểu xâu kí tự": "Operations on strings",
    "Phép nối xâu (+)": "String concatenation (+)",
    "Phép lặp (*)": "String repetition (*)",
    "Đúng. (12 - 10 // 2) ** 2 - 1 = (12 - 5) **2 - 1 = 49 -1 = 48": "Correct. (12 - 10 // 2) ** 2 - 1 = (12 - 5) **2 - 1 = 49 -1 = 48",
    "Sai. (13 + 45 ** 2)(30 // 12 - 5 / 2): Bị lỗi do thiếu phép toán giữa hai cặp dấu ngoặc đơn.": "Wrong. (13 + 45 ** 2)(30 // 12 - 5 / 2): error, because an operator is missing between the two pairs of brackets.",
    "Từ khóa là gì?": "What is a keyword?",
    "Một số từ khóa trong ngôn ngữ lập trình Python:": "Some keywords in the Python programming language:",
    "Tên biến hợp lệ: a, c, e": "Valid variable names: a, c, e",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "LUYỆN TẬP": "EXERCISES",
    "1. Lệnh bị lỗi ở 123a: lỗi khai báo tên biến": "1. The error is at 123a: an invalid variable name",
    "2. Kết quả in ra: đồ rê mi đồ rê mi đồ rê mi pha son la si đô pha son la si đô": "2. Output: đồ rê mi đồ rê mi đồ rê mi pha son la si đô pha son la si đô (do re mi ×3, fa sol la si do ×2)",
    "VẬN DỤNG": "APPLICATION",
    "1. Các lệnh thực hiện:": "1. The commands are:",
    "Sau câu lệnh đầu tiên: x = 10, y = 7": "After the first command: x = 10, y = 7",
    "Sau câu lệnh thứ 2: x= 7, y = 10": "After the second command: x = 7, y = 10",
    "Nhận xét : x và y hoán đổi giá trị cho nhau": "Comment: x and y swap their values",
    "→ các biến có thể hoán đổi giá trị cho nhau.": "→ variables can swap values with each other."
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 17: Variables and assignment statements.", "Hôm nay chúng ta học Bài 17: Biến và lệnh gán."],
        ["Variables help a program remember data. Every program you write from now on will use them.", "Biến giúp chương trình ghi nhớ dữ liệu. Mọi chương trình các em viết từ nay đều dùng biến."]
      ],
      lenh: [
        ["Open your textbooks to page 91, please.", "Các em mở sách trang 91."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["variable", "/ˈveəriəbl/", "biến"], ["assignment statement", "/əˈsaɪnmənt ˈsteɪtmənt/", "lệnh gán"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we will learn what a variable is, and how to create it and give it a value.", "Thứ nhất, ta tìm hiểu biến là gì, cách tạo biến và gán giá trị cho biến."],
        ["Second, we will practise operations on numbers and strings.", "Thứ hai, ta thực hiện các phép toán trên dữ liệu kiểu số và kiểu xâu kí tự."],
        ["Third, we will learn about keywords in Python.", "Thứ ba, ta tìm hiểu từ khóa trong Python."]
      ],
      hoiGV: [["Who can read the second objective aloud?", "Em nào đọc to mục tiêu thứ hai?", "Operations on numbers and strings."]],
      tu: [["value", "/ˈvæljuː/", "giá trị"], ["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["operation", "/ˌɒpəˈreɪʃn/", "phép toán"]],
      meo: "Slide ghi “khai báo … biến”: trong Python không cần khai báo kiểu trước, biến được tạo ra khi thực hiện lệnh gán (SGK tr. 91). Thầy/cô có thể nói rõ điều này khi đọc mục tiêu."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "VARIABLE",
          hang: [
            { dap: "SAVE", vt: 2, goiY: { vi: "Lệnh trong menu File dùng để lưu chương trình.", en: "The command in the File menu that stores your program." } },
            { dap: "FLOAT", vt: 3, goiY: { vi: "Kiểu dữ liệu số thực, ví dụ 2.5.", en: "The data type of real numbers, for example 2.5." } },
            { dap: "PRINT", vt: 1, goiY: { vi: "Lệnh đưa thông tin ra màn hình.", en: "The command that shows information on the screen." } },
            { dap: "IDLE", vt: 0, goiY: { vi: "Môi trường lập trình đi kèm khi cài Python.", en: "The programming environment that comes with Python." } },
            { dap: "SYNTAX", vt: 4, goiY: { vi: "Cú pháp – quy tắc viết câu lệnh. Viết sai thì Python báo … Error.", en: "The rules for writing commands. If you break them, Python shows a … Error." } },
            { dap: "BOOL", vt: 0, goiY: { vi: "Kiểu dữ liệu lôgic, chỉ có hai giá trị True và False.", en: "The logical data type with only two values: True and False." } },
            { dap: "COMPLEX", vt: 4, goiY: { vi: "Kiểu dữ liệu số phức, ví dụ 3+2j.", en: "The data type of complex numbers, for example 3+2j." } },
            { dap: "TRUE", vt: 3, goiY: { vi: "Một trong hai giá trị của kiểu bool (nghĩa là “đúng”).", en: "One of the two values of the bool type. It means “correct”." } }
          ],
          loiKet: { vi: "VARIABLE – biến, chủ đề của bài học hôm nay!", en: "VARIABLE – the topic of today's lesson!" }
        } }
      ],
      giang: [
        ["Let's play a game! There are eight rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có tám hàng ngang và một từ khóa bí mật."],
        ["All the answers come from Lesson 16. Answer in English to get two points, in Vietnamese to get one point.", "Các đáp án đều thuộc Bài 16. Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."],
        ["If you know the keyword, raise your hand. The keyword is worth three points.", "Đoán được từ khóa thì giơ tay. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "F-L-O-A-T…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "VARIABLE – the topic of today's lesson (biến)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại Bài 16 (IDLE, print, kiểu dữ liệu) và dẫn vào bài: từ khóa VARIABLE. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài (các trò ôn tập cuối bài cộng tiếp)."
    },

    /* ---- Thêm: khởi động ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: Dùng chữ thay cho số", en: "Warm-up: Letters instead of numbers" },
      khoi: [
        { p: { vi: "Trong Toán, hằng đẳng thức (a + b)² = a² + 2ab + b² đúng với mọi số a, b. Ta dùng chữ a, b thay cho các số cụ thể.", en: "In Maths, the identity (a + b)² = a² + 2ab + b² is true for all numbers a and b. We use the letters a and b instead of real numbers." } },
        { ds: [
          { vi: "Trong lập trình cũng vậy: ta dùng tên (kí tự hoặc nhóm kí tự) thay cho giá trị dữ liệu cụ thể.", en: "Programming is the same: we use names (letters or groups of letters) instead of specific data values." },
          { vi: "Những tên như vậy gọi là biến (variable).", en: "These names are called variables." },
          { vi: "→ Theo em, dùng biến có những lợi ích gì?", en: "→ What are the benefits of using variables?" }
        ] }
      ],
      giang: [
        ["In Maths, we often use letters like a, b and x instead of numbers.", "Trong Toán, ta hay dùng chữ a, b, x thay cho số."],
        ["Programming languages do the same. These names are called variables.", "Ngôn ngữ lập trình cũng vậy. Những tên đó gọi là biến."],
        ["What are the benefits of using variables? Think for ten seconds.", "Dùng biến có những lợi ích gì? Các em suy nghĩ 10 giây."]
      ],
      hoiGV: [
        ["Why do we use letters in Maths formulas?", "Vì sao trong công thức Toán ta dùng chữ?", "So the formula is true for all numbers (công thức đúng với mọi số)."],
        ["What are the benefits of variables in a program?", "Biến có lợi ích gì trong chương trình?", "A program can store data, change it and use it again; one program works with many different inputs (lưu, thay đổi, dùng lại dữ liệu)."]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["identity", "/aɪˈdentəti/", "hằng đẳng thức"], ["benefit", "/ˈbenɪfɪt/", "lợi ích"]],
      meo: "Phần Khởi động theo SGK tr. 91, có thể bỏ qua nếu thiếu thời gian vì slide 4 của thầy cũng là tình huống mở đầu."
    },

    /* ===== 3. Ba nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: variables and assignment. Part two: operations on some basic data types. Part three: keywords.", "Phần 1: biến và lệnh gán. Phần 2: các phép toán trên một số kiểu dữ liệu cơ bản. Phần 3: từ khóa."]
      ]
    },

    /* ===== 4. Tại sao cần biến ===== */
    {
      ppt: 4, tieu: { vi: "Tại sao cần biến?", en: "Why do we need variables?" },
      giang: [
        ["Why do we need variables in programming?", "Tại sao lập trình cần đến biến?"],
        ["Look at this website. You enter your candidate number, 23167, and click OK.", "Nhìn trang web này. Em nhập số báo danh 23167 rồi bấm OK."],
        ["The program must remember your number to find your name and your score.", "Chương trình phải nhớ số báo danh của em để tìm họ tên và điểm."],
        ["It keeps the number in memory, and the name of that place in memory is a variable.", "Nó lưu số đó trong bộ nhớ, và tên của chỗ lưu đó chính là biến."]
      ],
      hoiGV: [
        ["What data does the program need to remember here?", "Ở đây chương trình cần ghi nhớ những dữ liệu nào?", "The candidate number, the full name and the score (số báo danh, họ tên, điểm)."],
        ["Where does the computer store data while a program runs?", "Khi chạy chương trình, máy tính lưu dữ liệu ở đâu?", "In memory (trong bộ nhớ)."]
      ],
      lenh: [["Look at the screen, please.", "Các em nhìn lên màn hình."]],
      tu: [["candidate number", "/ˈkændɪdət ˈnʌmbə(r)/", "số báo danh"], ["score", "/skɔː(r)/", "điểm"], ["memory", "/ˈmeməri/", "bộ nhớ"]],
      meo: "Đã sửa trên trang web: tiêu đề bảng “THPH” → “THPT”."
    },

    /* ===== 5. Biến và giá trị của biến ===== */
    {
      ppt: 5, tieu: { vi: "Biến và giá trị của biến", en: "Variables and their values" },
      giang: [
        ["Think of memory as many small boxes. Each box is a memory location.", "Hãy hình dung bộ nhớ gồm nhiều chiếc hộp nhỏ. Mỗi hộp là một vùng nhớ (ô nhớ)."],
        ["We give a box a name, for example X. The name is the variable, and the data inside is its value.", "Ta đặt tên cho hộp, ví dụ X. Tên đó là biến, dữ liệu bên trong là giá trị của biến."],
        ["The variable Diem has the value 5. Later it can become 7.5, then 10. The value of a variable can change.", "Biến Diem có giá trị 5. Sau đó có thể thành 7.5, rồi 10. Giá trị của biến có thể thay đổi."],
        ["So, a variable is the name of a memory location that stores a value, and the value can change while the program runs.", "Vậy biến là tên của một vùng nhớ dùng để lưu giá trị, giá trị đó có thể thay đổi khi thực hiện chương trình."]
      ],
      hoiGV: [
        ["What is a variable?", "Biến là gì?", "The name of a memory location that stores a value (tên của một vùng nhớ lưu giá trị)."],
        ["Can the value of a variable change?", "Giá trị của biến có thay đổi được không?", "Yes, it can change while the program runs (có, khi thực hiện chương trình)."]
      ],
      lenh: [["Please repeat after me: variable, value.", "Các em đọc theo thầy/cô: variable, value."]],
      tu: [["memory location", "/ˈmeməri ləʊˈkeɪʃn/", "vùng nhớ"], ["store", "/stɔː(r)/", "lưu trữ"], ["change", "/tʃeɪndʒ/", "thay đổi"]]
    },

    /* ===== 6. Gán giá trị cho biến ===== */
    {
      ppt: 6, tieu: { vi: "Gán giá trị cho biến", en: "Assigning a value to a variable" },
      giang: [
        ["How do we put a value into a variable? We use an assignment statement.", "Làm sao đưa giá trị vào biến? Ta dùng lệnh gán."],
        ["The syntax is: variable, equals sign, value. The value on the right goes into the variable on the left.", "Cú pháp: biến, dấu bằng, giá trị. Giá trị bên phải được đưa vào biến bên trái."],
        ["X equals 15 puts 15 into X. Y equals \"Xin chào\" puts a string into Y.", "X = 15 đưa số 15 vào X. Y = \"Xin chào\" đưa một xâu kí tự vào Y."]
      ],
      hoiGV: [
        ["In X = 15, which is the variable and which is the value?", "Trong X = 15, đâu là biến, đâu là giá trị?", "X is the variable; 15 is the value."],
        ["What is the data type of the value in Y?", "Giá trị trong Y có kiểu dữ liệu gì?", "A string – str (xâu kí tự)."]
      ],
      tu: [["assign", "/əˈsaɪn/", "gán"], ["equals sign", "/ˈiːkwəlz saɪn/", "dấu bằng"]],
      meo: "Nhấn mạnh: dấu “=” trong Python là phép gán, không phải “bằng nhau” như trong Toán. Đã sửa trên trang web: Y=“Xin chào” (nháy cong) → Y=\"Xin chào\" (nháy thẳng); gõ nháy cong vào Python sẽ báo lỗi."
    },

    /* ===== 7. Ví dụ tạo biến (video) ===== */
    {
      ppt: 7, tieu: { vi: "Ví dụ tạo biến (làm mẫu)", en: "Creating variables (demo)" },
      giang: [
        ["Watch me on the computer. We type x = 5 in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: ta gõ x = 5 trong Python IDLE."],
        ["This command creates the variable x, assigns 5 to it, and x gets the type int.", "Lệnh này tạo biến x, gán giá trị 5 cho x, và x có kiểu int."],
        ["Then y = \"Tin học 10\" creates y, and y gets the type str. We type x or y and press Enter to see their values.", "Sau đó y = \"Tin học 10\" tạo biến y, y có kiểu str. Gõ x hoặc y rồi Enter để xem giá trị."]
      ],
      hoiGV: [
        ["Do we need to declare the type of x before we assign it?", "Có cần khai báo kiểu của x trước khi gán không?", "No. Python sets the type when we assign the value (không, kiểu được xác định khi gán)."],
        ["What happens if we type z = x + y?", "Nếu gõ z = x + y thì sao?", "Python shows an error: we cannot add a number and a string (báo lỗi, không cộng số với xâu)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."], ["Click the play button.", "Bấm nút phát."]],
      tu: [["create", "/kriˈeɪt/", "tạo"], ["declare", "/dɪˈkleə(r)/", "khai báo"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. SGK tr. 92: tránh phép toán giữa các biến khác kiểu (z = x + y báo lỗi). Đã sửa trên trang web: y=“Tin Học 10” (nháy cong) → y=\"Tin Học 10\" (nháy thẳng). Slide ghi “Tin Học 10” (SGK: “Tin học 10”) – không ảnh hưởng."
    },

    /* ===== 8. Các kiểu gán (video) ===== */
    {
      ppt: 8, tieu: { vi: "Các kiểu gán giá trị cho biến (làm mẫu)", en: "Ways to assign values (demo)" },
      giang: [
        ["There are several ways to assign values. Watch me on the computer.", "Có nhiều cách gán giá trị. Các em xem thầy/cô làm mẫu trên máy."],
        ["x = y = 1 gives the same value to two variables.", "x = y = 1 gán cùng một giá trị cho hai biến."],
        ["z = x/y assigns the value of an expression. Python calculates the right side first.", "z = x/y gán giá trị của một biểu thức. Python tính vế phải trước."],
        ["x, y, z = 10, 5, 1 assigns three values at once. And x = x + 1 increases x by one.", "x, y, z = 10, 5, 1 gán đồng thời ba giá trị. Còn x = x + 1 tăng x thêm 1."]
      ],
      hoiGV: [
        ["If x = 5 and y = 2, what is z = x/y?", "Nếu x = 5, y = 2 thì z = x/y bằng bao nhiêu?", "2.5 – a float (số thực)."],
        ["After x, y, z = 10, 5, 1, what is x + y + z?", "Sau x, y, z = 10, 5, 1 thì x + y + z bằng bao nhiêu?", "16"],
        ["If x is 5, what is x after x = x + 1?", "Nếu x bằng 5, sau x = x + 1 thì x bằng mấy?", "6"]
      ],
      tu: [["expression", "/ɪkˈspreʃn/", "biểu thức"], ["at once", "/ət wʌns/", "đồng thời, cùng lúc"], ["increase", "/ɪnˈkriːs/", "tăng"]],
      meo: "Gán đồng thời: số biến bên trái phải bằng số giá trị bên phải dấu “=” (SGK tr. 93). Mọi biến trong biểu thức vế phải phải đã có giá trị trước đó."
    },

    /* ---- Thêm: thử ngay biến và lệnh gán ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: biến và lệnh gán", en: "Try it: variables and assignment" },
      khoi: [
        { p: { vi: "Bấm ▶ Chạy để xem kết quả. Lệnh type() cho biết kiểu dữ liệu của biến.", en: "Click ▶ Chạy (Run) to see the results. type() tells us the data type of a variable." } },
        { cot: [
          [{ py: "x = 5\ny = \"Tin học 10\"\nprint(x, type(x))\nprint(y, type(y))\nten = \"Hoài Nam\"\nprint(\"Xin chào\", ten)" }],
          [{ py: "x = y = 1\nx = y + 1\nz = (x + y) ** x\nprint(\"z =\", z)\na, b, c = 10, 5, 1\nprint(a + b + c)\nn = 5\nn = n + 1\nprint(n)" }]
        ] },
        { ghiNho: [
          { vi: "Cú pháp lệnh gán: <biến> = <biểu thức>. Python tính vế phải rồi gán cho biến bên trái.", en: "Assignment syntax: <variable> = <expression>. Python calculates the right side, then assigns it to the variable on the left." },
          { vi: "Kiểu của biến được xác định khi gán, không cần khai báo trước.", en: "The type of a variable is set when we assign it; no declaration is needed." }
        ] }
      ],
      giang: [
        ["Let's run these commands. Guess the results first.", "Cùng chạy các lệnh này. Các em đoán kết quả trước."],
        ["Then change the values and run again.", "Sau đó đổi giá trị và chạy lại."]
      ],
      hoiGV: [["Before we run it, what is the value of z?", "Trước khi chạy, z bằng bao nhiêu?", "x = 2, y = 1, so z = (2 + 1) ** 2 = 9."]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Ô chạy giống chế độ soạn thảo: muốn xem giá trị phải dùng print(). Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ===== 9. Quy tắc đặt tên biến ===== */
    {
      ppt: 9, tieu: { vi: "Quy tắc đặt tên biến", en: "Rules for naming variables" },
      giang: [
        ["Now, the rules for naming variables.", "Bây giờ là quy tắc đặt tên biến."],
        ["A variable name can contain English letters, digits from 0 to 9 and the underscore.", "Tên biến gồm chữ cái tiếng Anh, chữ số 0 đến 9 và dấu gạch dưới."],
        ["It cannot start with a digit and cannot contain spaces. Uppercase and lowercase letters are different.", "Không bắt đầu bằng chữ số, không có dấu cách. Chữ hoa và chữ thường là khác nhau."],
        ["Choose names that are easy to remember and meaningful, for example diem or ten.", "Nên đặt tên dễ nhớ, có ý nghĩa, ví dụ diem, ten."]
      ],
      hoiGV: [
        ["Is “diem_tb” a valid name? And “diem tb”?", "“diem_tb” có hợp lệ không? Còn “diem tb”?", "diem_tb is valid; diem tb is not, because it has a space."],
        ["Are Diem and diem the same variable?", "Diem và diem có phải cùng một biến không?", "No. Python is case-sensitive (không, Python phân biệt chữ hoa, chữ thường)."],
        ["Can we use Vietnamese letters like “điểm”?", "Có dùng chữ tiếng Việt như “điểm” được không?", "No, by the textbook rule we only use English letters (chỉ dùng chữ cái tiếng Anh)."]
      ],
      tu: [["underscore", "/ˌʌndəˈskɔː(r)/", "dấu gạch dưới"], ["digit", "/ˈdɪdʒɪt/", "chữ số"], ["case-sensitive", "/ˈkeɪs ˌsensətɪv/", "phân biệt chữ hoa, chữ thường"], ["valid", "/ˈvælɪd/", "hợp lệ"]],
      meo: "Đã sửa trên trang web: “Qui tắt đặt tên biến” → “Quy tắc đặt tên biến” (lỗi chính tả). Góp ý thêm: có thể bổ sung ý không đặt tên trùng từ khóa (phần 3)."
    },

    /* ===== 10. Trả lời câu hỏi phần 1 ===== */
    {
      ppt: 10, tieu: { vi: "Trả lời câu hỏi (phần 1)", en: "Answers to the questions (part 1)" },
      giang: [
        ["Let's answer the questions in the textbook.", "Cùng trả lời câu hỏi trong sách."],
        ["Question one. Valid names: A, _name, and E, xyzABC. 12abc starts with a digit, My country has a space, m123&b has the symbol &.", "Câu 1. Tên hợp lệ: A (_name) và E (xyzABC). 12abc bắt đầu bằng số, My country có dấu cách, m123&b có kí tự &."],
        ["Question two. y = 10 squared minus 1 = 99. Then x = 10 // 2 + 99 % 2 = 5 + 1 = 6.", "Câu 2. y = 10² − 1 = 99. Sau đó x = 10 // 2 + 99 % 2 = 5 + 1 = 6."],
        ["Question three. Python calculates the right side first with a = 2, b = 3, so a = 5 and b = -1.", "Câu 3. Python tính vế phải trước với a = 2, b = 3, nên a = 5, b = −1."]
      ],
      hoiGV: [
        ["Why is 12abc not a valid name?", "Vì sao 12abc không hợp lệ?", "It starts with a digit (bắt đầu bằng chữ số)."],
        ["What is 99 % 2?", "99 % 2 bằng bao nhiêu?", "1 – the remainder of 99 divided by 2."],
        ["Why is b equal to -1, not 2?", "Vì sao b bằng −1 chứ không phải 2?", "Both values on the right are calculated first, using the old a = 2 and b = 3: b = 2 − 3 = −1."]
      ],
      tu: [["invalid", "/ɪnˈvælɪd/", "không hợp lệ"], ["space", "/speɪs/", "dấu cách"], ["remainder", "/rɪˈmeɪndə(r)/", "số dư"]],
      meo: "Đã sửa trên trang web: câu 3 “b = 2 – 3” (gạch dài) → “b = 2 - 3” (dấu trừ). Câu 2 trong ảnh SGK là x = x//2 + y%2 → x = 6 (đáp án slide đúng). Lưu ý: trang tóm tắt tin-hoc/tin10-bai17.html và ghi chú SGK đang ghi x = x/2 + y (x = 104.0) – khác ảnh SGK trên slide, cần thầy kiểm lại sách."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Tên biến nào hợp lệ trong Python?", en: "Which variable name is valid in Python?" },
          chon: [{ vi: "2diem", en: "2diem" }, { vi: "diem tb", en: "diem tb" }, { vi: "diem_tb", en: "diem_tb" }, { vi: "diem#1", en: "diem#1" }],
          dung: 2,
          giai: { vi: "diem_tb chỉ gồm chữ cái và dấu gạch dưới. 2diem bắt đầu bằng chữ số, diem tb có dấu cách, diem#1 có kí tự #.", en: "diem_tb has only letters and an underscore. 2diem starts with a digit, diem tb has a space, diem#1 has the symbol #." }
        } },
        { hoi: {
          cau: { vi: "Sau hai lệnh x, y = 3, 4 và x = x + y, biến x có giá trị bao nhiêu?", en: "After x, y = 3, 4 and x = x + y, what is the value of x?" },
          chon: [{ vi: "3", en: "3" }, { vi: "4", en: "4" }, { vi: "7", en: "7" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 2,
          giai: { vi: "Vế phải x + y = 3 + 4 = 7 được gán lại cho x.", en: "The right side x + y = 3 + 4 = 7 is assigned back to x." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 11. Chuyển sang phần 2 ===== */
    {
      ppt: 11, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: operations on some basic data types.", "Bây giờ chúng ta chuyển sang phần 2: các phép toán trên một số kiểu dữ liệu cơ bản."]]
    },

    /* ===== 12. Phép toán trên số (video) ===== */
    {
      ppt: 12, tieu: { vi: "Phép toán trên dữ liệu kiểu số (làm mẫu)", en: "Operations on numbers (demo)" },
      giang: [
        ["The operations on numbers are: plus, minus, times, divide, power, integer division and remainder.", "Các phép toán trên số: cộng, trừ, nhân, chia, lũy thừa, chia lấy phần nguyên và chia lấy dư."],
        ["Watch me on the computer. With a, b = 10, 3, we calculate (a + b) ** 2 + (a − b) * 10 and get 239.", "Các em xem thầy/cô làm mẫu trên máy. Với a, b = 10, 3, ta tính (a + b) ** 2 + (a − b) * 10 được 239."],
        ["Operations are done from left to right, but powers are done from right to left: 4 ** 2 ** 3 = 4 ** 8 = 65536.", "Các phép toán thực hiện từ trái sang phải, riêng lũy thừa từ phải sang trái: 4 ** 2 ** 3 = 4 ** 8 = 65536."]
      ],
      hoiGV: [
        ["What is (4 ** 2) ** 3?", "(4 ** 2) ** 3 bằng bao nhiêu?", "16 ** 3 = 4096."],
        ["With a = 10 and b = 3, what is a // b? And a % b?", "Với a = 10, b = 3 thì a // b bằng mấy? a % b bằng mấy?", "a // b = 3; a % b = 1."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["integer division", "/ˈɪntɪdʒə(r) dɪˈvɪʒn/", "phép chia lấy phần nguyên"], ["power", "/ˈpaʊə(r)/", "lũy thừa"], ["from right to left", "/frəm raɪt tə left/", "từ phải sang trái"]]
    },

    /* ===== 13. Thứ tự ưu tiên (video) ===== */
    {
      ppt: 13, tieu: { vi: "Thứ tự ưu tiên các phép toán (làm mẫu)", en: "Order of precedence (demo)" },
      giang: [
        ["Which operation does Python do first? This is the order of precedence.", "Python làm phép toán nào trước? Đó là thứ tự ưu tiên."],
        ["First, brackets. Second, power. Third, times, divide, integer division and remainder. Last, plus and minus.", "Thứ nhất, trong ngoặc. Thứ hai, lũy thừa. Thứ ba, nhân, chia, chia nguyên, chia dư. Cuối cùng, cộng, trừ."],
        ["If an expression has both real numbers and integers, the result is a real number. Watch me on the computer.", "Biểu thức có cả số thực và số nguyên thì kết quả là số thực. Các em xem thầy/cô làm mẫu trên máy."]
      ],
      hoiGV: [
        ["What is 3/2 + 4*2**4 − 5//2**2?", "3/2 + 4*2**4 − 5//2**2 bằng bao nhiêu?", "1.5 + 64 − 1 = 64.5"],
        ["What is the type of 2 + 1.5?", "2 + 1.5 có kiểu gì?", "float – 3.5 (số thực)."]
      ],
      tu: [["order of precedence", "/ˈɔːdə(r) əv ˈpresɪdəns/", "thứ tự ưu tiên"], ["bracket", "/ˈbrækɪt/", "dấu ngoặc"]],
      meo: "Slide 13 có chữ giống slide 12, chỉ khác khung hình minh hoạ (video gốc đã bỏ cho trang nhẹ). Ví dụ SGK tr. 94: 3/2+4*2**4-5//2**2 tương đương 3/2+4*(2**4)-5//(2**2) = 64.5."
    },

    /* ===== 14. Phép toán với xâu (video) ===== */
    {
      ppt: 14, tieu: { vi: "Phép toán với xâu kí tự (làm mẫu)", en: "Operations on strings (demo)" },
      giang: [
        ["Strings have two operations: plus joins two strings, and star repeats a string.", "Xâu kí tự có hai phép toán: dấu + nối hai xâu, dấu * lặp lại xâu."],
        ["Watch me on the computer. “Hà Nội” plus “Việt Nam” gives “Hà NộiViệt Nam”, with no space.", "Xem thầy/cô làm mẫu trên máy. “Hà Nội” + “Việt Nam” cho “Hà NộiViệt Nam”, không có dấu cách."],
        ["“123” times 5 gives “123” five times. A string times 0 gives an empty string.", "“123” * 5 cho “123” lặp 5 lần. Xâu nhân với 0 cho xâu rỗng."]
      ],
      hoiGV: [
        ["How can we add a space between Hà Nội and Việt Nam?", "Làm sao có dấu cách giữa Hà Nội và Việt Nam?", "s1 + \" \" + s2"],
        ["What is \"ab\" * 3?", "\"ab\" * 3 cho kết quả gì?", "'ababab'"]
      ],
      tu: [["concatenation", "/kənˌkætəˈneɪʃn/", "phép nối xâu"], ["repeat", "/rɪˈpiːt/", "lặp lại"], ["empty string", "/ˈempti strɪŋ/", "xâu rỗng"]],
      meo: "SGK tr. 94 có dòng >>> s*0 nhưng chưa gán biến s (chỉ có s1, s2) → gõ đúng như sách sẽ báo NameError; nên dùng s1*0."
    },

    /* ---- Thêm: thử ngay phép toán ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: phép toán trên số và xâu", en: "Try it: operations on numbers and strings" },
      khoi: [
        { p: { vi: "Đoán kết quả từng dòng, rồi bấm ▶ Chạy để kiểm tra.", en: "Guess the result of each line, then click ▶ Chạy (Run) to check." } },
        { cot: [
          [{ py: "a, b = 10, 3\nprint((a + b)**2 + (a - b)*10)\nprint((a // b)*b + a % b)\nc = b / 2\nprint(c)\nprint(4**2**3, (4**2)**3)\nprint(3/2 + 4*2**4 - 5//2**2)" }],
          [{ py: "s1 = \"Hà Nội\"\ns2 = \"Việt Nam\"\nprint(s1 + s2)\nprint(s1 + \" \" + s2)\nprint(\"123\" * 5)\nprint(repr(s1 * 0))\nprint(\"10\" + \"0\" * 5)" }]
        ] },
        { ghiNho: [
          { vi: "Ưu tiên: ( ) → ** → *, /, //, % → +, -. Lũy thừa tính từ phải sang trái.", en: "Precedence: ( ) → ** → *, /, //, % → +, -. Powers are done from right to left." },
          { vi: "Xâu: + nối xâu, * lặp xâu; nhân với số n ≤ 0 được xâu rỗng ''.", en: "Strings: + joins, * repeats; times a number n ≤ 0 gives an empty string ''." }
        ] }
      ],
      giang: [["Let's run these commands and check our guesses.", "Cùng chạy các lệnh này để kiểm tra dự đoán."]],
      hoiGV: [["What does the last line of the right cell print?", "Dòng cuối ô bên phải in ra gì?", "1000000 – the * is done first, then + (phép * làm trước, rồi mới nối)."]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "repr() chỉ để hiện cặp dấu nháy của xâu rỗng giống IDLE (''); có thể bỏ qua giải thích."
    },

    /* ===== 15. Trả lời câu hỏi phần 2 ===== */
    {
      ppt: 15, tieu: { vi: "Trả lời câu hỏi (phần 2)", en: "Answers to the questions (part 2)" },
      giang: [
        ["Let's answer the questions on page 94.", "Cùng trả lời câu hỏi trang 94."],
        ["Question one, first command: correct. (12 − 10 // 2) ** 2 − 1 = 7 ** 2 − 1 = 48.", "Câu 1, lệnh thứ nhất: đúng. (12 − 10 // 2) ** 2 − 1 = 7² − 1 = 48."],
        ["Second command: wrong. There is no operator between the two pairs of brackets. In Python we must write the star.", "Lệnh thứ hai: sai. Giữa hai cặp ngoặc không có phép toán. Trong Python phải viết dấu *."],
        ["Question two: the first string is '010', and the second is '1000000'.", "Câu 2: xâu thứ nhất là '010', xâu thứ hai là '1000000'."]
      ],
      hoiGV: [
        ["In Maths we can write (a)(b). Can we do this in Python?", "Trong Toán ta viết được (a)(b). Python có được không?", "No. We must write (a)*(b) (phải viết dấu *)."],
        ["Why is \"10\" + \"0\" * 5 equal to '1000000'?", "Vì sao \"10\" + \"0\" * 5 cho '1000000'?", "\"0\" * 5 = '00000' is done first, then joined to \"10\"."]
      ],
      tu: [["correct", "/kəˈrekt/", "đúng"], ["wrong", "/rɒŋ/", "sai"], ["operator", "/ˈɒpəreɪtə(r)/", "phép toán (toán tử)"]],
      meo: "Đã sửa trên trang web: dấu gạch dài “–” dùng làm dấu trừ trong các biểu thức → “-”; ‘010’, ‘1000000’ (nháy cong) → '010', '1000000' (nháy thẳng). Lưu ý: lệnh (13 + 45**2)(30//12 - 5/2) trong Python báo TypeError ('int' object is not callable), không phải SyntaxError. Câu 2a: \"\"*20 là xâu rỗng nên kết quả '010'; nếu sách in \" \"*20 (có dấu cách) thì kết quả là 20 dấu cách rồi 010 – ảnh scan khó phân biệt."
    },

    /* ===== 16. Kiểm tra bằng Python (video) ===== */
    {
      ppt: 16, tieu: { vi: "Kiểm tra đáp án bằng Python (làm mẫu)", en: "Checking the answers in Python (demo)" },
      giang: [
        ["Let's check the answers in Python together.", "Cùng kiểm tra đáp án bằng Python."],
        ["Look at the error message for the second command. Python cannot understand two brackets next to each other.", "Chú ý thông báo lỗi của lệnh thứ hai: Python không hiểu hai cặp ngoặc đứng liền nhau."]
      ],
      hoiGV: [["Does Python's answer match ours?", "Kết quả của Python có khớp với đáp án của chúng ta không?", "Yes: 48, an error, '010' and '1000000'."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["error message", "/ˈerə(r) ˈmesɪdʒ/", "thông báo lỗi"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Lệnh print(2 ** 3 ** 2) in ra số nào?", en: "What does print(2 ** 3 ** 2) display?" },
          chon: [{ vi: "64", en: "64" }, { vi: "512", en: "512" }, { vi: "36", en: "36" }, { vi: "12", en: "12" }],
          dung: 1,
          giai: { vi: "Lũy thừa tính từ phải sang trái: 3 ** 2 = 9, rồi 2 ** 9 = 512.", en: "Powers are done from right to left: 3 ** 2 = 9, then 2 ** 9 = 512." }
        } },
        { hoi: {
          cau: { vi: "Lệnh print(\"ab\" * 3 + \"c\") in ra gì?", en: "What does print(\"ab\" * 3 + \"c\") display?" },
          chon: [{ vi: "abababc", en: "abababc" }, { vi: "abcabcabc", en: "abcabcabc" }, { vi: "ab3c", en: "ab3c" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 0,
          giai: { vi: "Phép * làm trước: \"ab\" * 3 = \"ababab\", rồi nối với \"c\".", en: "The * is done first: \"ab\" * 3 = \"ababab\", then it is joined to \"c\"." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 17. Chuyển sang phần 3 ===== */
    {
      ppt: 17, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now, part three: keywords.", "Bây giờ là phần 3: từ khóa."]]
    },

    /* ===== 18. Từ khóa ===== */
    {
      ppt: 18, tieu: { vi: "Từ khóa là gì?", en: "What is a keyword?" },
      giang: [
        ["Try typing if = 12 in Python. Python shows SyntaxError. Why?", "Thử gõ if = 12 trong Python. Python báo SyntaxError. Vì sao?"],
        ["Because if is a keyword. Keywords are special words that are part of the structure of a programming language.", "Vì if là từ khóa. Từ khóa là các từ đặc biệt tham gia vào cấu trúc của ngôn ngữ lập trình."],
        ["We cannot use a keyword as a variable name. Here are some keywords in Python: False, True, if, else, for, while, import…", "Không được đặt tên biến trùng từ khóa. Đây là một số từ khóa của Python: False, True, if, else, for, while, import…"]
      ],
      hoiGV: [
        ["Why does with = \"Độ rộng\" give an error?", "Vì sao with = \"Độ rộng\" bị lỗi?", "Because with is a keyword (vì with là từ khóa)."],
        ["Can you find three keywords in the table that you know?", "Em tìm ba từ khóa trong bảng mà em đã biết.", "True, False, if, for, while, import…"]
      ],
      lenh: [["Read the keywords aloud with me.", "Các em đọc to các từ khóa cùng thầy/cô."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["structure", "/ˈstrʌktʃə(r)/", "cấu trúc"], ["identifier", "/aɪˈdentɪfaɪə(r)/", "định danh (tên)"]],
      meo: "Bảng trong SGK chỉ là “một số” từ khóa của Python 3.x; Python mới còn có async, await. Lưu ý hoa – thường: True, False, None viết hoa chữ đầu."
    },

    /* ===== 19. Câu hỏi tên biến ===== */
    {
      ppt: 19, tieu: { vi: "Câu hỏi: tên biến hợp lệ?", en: "Question: valid variable names?" },
      giang: [
        ["Are these variable names valid? _if, global, nolocal, return, true.", "Các tên biến sau có hợp lệ không? _if, global, nolocal, return, true."],
        ["The valid names are a, c and e. global and return are keywords.", "Hợp lệ là a, c, e. global và return là từ khóa."],
        ["_if is not if. nolocal is not nonlocal. true is not True, because Python is case-sensitive.", "_if khác if. nolocal khác nonlocal. true khác True vì Python phân biệt chữ hoa, chữ thường."]
      ],
      hoiGV: [
        ["Why is “true” valid but “True” is not?", "Vì sao “true” hợp lệ còn “True” thì không?", "True is a keyword; Python is case-sensitive (phân biệt chữ hoa, chữ thường)."],
        ["Is “return” valid? Why?", "“return” có hợp lệ không? Vì sao?", "No, it is a keyword."]
      ],
      lenh: [["Raise your hand if you think it is valid.", "Em nào nghĩ là hợp lệ thì giơ tay."]],
      tu: [["valid", "/ˈvælɪd/", "hợp lệ"]],
      meo: "“nolocal” trong SGK khác từ khóa “nonlocal” (có thể sách cố ý) nên là tên hợp lệ."
    },

    /* ===== 20. Kiểm tra tên biến (video) ===== */
    {
      ppt: 20, tieu: { vi: "Kiểm tra tên biến trong Python (làm mẫu)", en: "Testing the names in Python (demo)" },
      giang: [
        ["Watch me on the computer. We try to assign a value to each name in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: thử gán giá trị cho từng tên trong Python IDLE."],
        ["global and return give SyntaxError. The other names work.", "global và return báo SyntaxError. Các tên còn lại chạy được."]
      ],
      hoiGV: [["Which names give an error in Python?", "Trong Python, tên nào bị báo lỗi?", "global and return."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3", en: "Quick check 3" },
      khoi: [
        { hoi: {
          cau: { vi: "Tên nào KHÔNG được dùng làm tên biến?", en: "Which name can NOT be used as a variable name?" },
          chon: [{ vi: "true", en: "true" }, { vi: "_if", en: "_if" }, { vi: "while", en: "while" }, { vi: "Diem", en: "Diem" }],
          dung: 2,
          giai: { vi: "while là từ khóa của Python.", en: "while is a Python keyword." }
        } },
        { hoi: {
          cau: { vi: "Vì sao lệnh if = 12 báo lỗi?", en: "Why does the command if = 12 give an error?" },
          chon: [{ vi: "Vì if là từ khóa", en: "Because if is a keyword" }, { vi: "Vì thiếu dấu ngoặc", en: "Because brackets are missing" }, { vi: "Vì 12 không phải số nguyên", en: "Because 12 is not an integer" }, { vi: "Vì tên quá ngắn", en: "Because the name is too short" }],
          dung: 0
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 21. Thực hành – Nhiệm vụ 1 (video) ===== */
    {
      ppt: 21, tieu: { vi: "Thực hành – Nhiệm vụ 1 (làm mẫu)", en: "Practice – Task 1 (demo)" },
      giang: [
        ["Hands-on practice. Task one: calculate these expressions in Python and compare with Maths.", "Thực hành. Nhiệm vụ 1: tính các biểu thức sau trong Python, so sánh với cách tính trong Toán."],
        ["Remember: in Python we must write the star for multiplication, and two stars for a power.", "Nhớ: trong Python phải viết dấu * cho phép nhân, và ** cho lũy thừa."],
        ["Watch me first, then do it on your computer.", "Xem thầy/cô làm mẫu trên máy rồi các em làm trên máy."]
      ],
      hoiGV: [
        ["How do we write (x + y)(x² + y² − 1) in Python?", "Viết (x + y)(x² + y² − 1) trong Python thế nào?", "(x+y)*(x**2+y**2-1)"],
        ["What is (1 + 2 + … + 10) cubed?", "(1 + 2 + … + 10)³ bằng bao nhiêu?", "55 ** 3 = 166375"]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      tu: [["compare", "/kəmˈpeə(r)/", "so sánh"], ["multiplication", "/ˌmʌltɪplɪˈkeɪʃn/", "phép nhân"]],
      meo: "Kết quả: 166375; 1.2833333333333332; 196; 9."
    },

    /* ===== 22. Thực hành – Nhiệm vụ 2 (video) ===== */
    {
      ppt: 22, tieu: { vi: "Thực hành – Nhiệm vụ 2 (làm mẫu)", en: "Practice – Task 2 (demo)" },
      giang: [
        ["Task two: assign the radius R of a circle, then calculate and print the perimeter and the area.", "Nhiệm vụ 2: gán bán kính R của hình tròn, rồi tính và in chu vi, diện tích."],
        ["We use script mode: type the program, save it, and run it with F5. Watch me on the computer.", "Ta dùng chế độ soạn thảo: gõ chương trình, lưu, rồi chạy bằng F5. Các em xem thầy/cô làm mẫu trên máy."]
      ],
      hoiGV: [
        ["What is the formula for the perimeter of a circle?", "Công thức tính chu vi hình tròn là gì?", "2 * R * pi"],
        ["Is pi a keyword or a variable here?", "Ở đây pi là từ khóa hay biến?", "A variable – we assign pi = 3.14 ourselves (biến do ta tự đặt)."]
      ],
      lenh: [["Save your file before you run it.", "Lưu tệp trước khi chạy."], ["Change R and run the program again.", "Đổi R rồi chạy lại chương trình."]],
      tu: [["radius", "/ˈreɪdiəs/", "bán kính"], ["perimeter", "/pəˈrɪmɪtə(r)/", "chu vi"], ["area", "/ˈeəriə/", "diện tích"], ["circle", "/ˈsɜːkl/", "hình tròn"]],
      meo: "Với R = 4.5: chu vi khoảng 28.26 (Python có thể in 28.259999999999998 do sai số số thực), diện tích khoảng 63.585 – có thể giải thích ngắn gọn về sai số khi tính với số thực."
    },

    /* ---- Thêm: thực hành chạy ngay trên web ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thực hành – chạy thử ngay trên web", en: "Practice – run it on the web" },
      khoi: [
        { p: { vi: "Máy phòng tin chưa có Python? Gõ và chạy ngay tại đây.", en: "No Python on the computer? Type and run it right here." } },
        { cot: [
          [{ py: "# Nhiệm vụ 1\nprint((1+2+3+4+5+6+7+8+9+10)**3)\nprint(1/2 + 1/3 + 1/4 + 1/5)\nx, y = 2, 5\nprint((x+y)*(x**2 + y**2 - 1))\na, b, c = 2, 3, 4\nprint((a+b+c)*(a+b-c))" }],
          [{ py: "# Nhiệm vụ 2\nR = 4.5\npi = 3.14\nprint(\"Chu vi hình tròn là:\", 2*R*pi)\nprint(\"Diện tích hình tròn là:\", pi*R*R)" }]
        ] }
      ],
      giang: [["Run both cells. Then change R to your own number and run again.", "Chạy cả hai ô. Sau đó đổi R thành số của em rồi chạy lại."]],
      hoiGV: [["What happens if we remove the star in (x+y)*(...)?", "Nếu bỏ dấu * trong (x+y)*(...) thì sao?", "Python shows an error (TypeError) – báo lỗi."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 23. Luyện tập (video) ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập (làm mẫu)", en: "Exercises (demo)" },
      giang: [
        ["Let's do the exercises on page 96.", "Chúng ta làm bài luyện tập trang 96."],
        ["Exercise one: the error is at 123a. A variable name cannot start with a digit.", "Bài 1: lỗi ở 123a. Tên biến không được bắt đầu bằng chữ số."],
        ["Exercise two: “đồ rê mi ” is repeated three times, then “pha son la si đô ” two times. Let's check.", "Bài 2: “đồ rê mi ” lặp ba lần, rồi “pha son la si đô ” hai lần. Cùng kiểm tra."]
      ],
      hoiGV: [
        ["How can we fix 123a = x + 1?", "Sửa lệnh 123a = x + 1 thế nào?", "Use a valid name, for example a123 = x + 1."],
        ["Which is done first in that print command: * or +?", "Trong lệnh print đó, * hay + làm trước?", "* first (repeat), then + (join)."]
      ],
      lenh: [["Work individually. You have three minutes.", "Làm cá nhân, các em có ba phút."], ["Compare your answers with your partner.", "So đáp án với bạn bên cạnh."]],
      tu: [["exercise", "/ˈeksəsaɪz/", "bài tập"], ["fix", "/fɪks/", "sửa"]],
      meo: "Đáp án slide “lỗi khai báo tên biến” – nói rõ hơn: tên biến bắt đầu bằng chữ số (vi phạm quy tắc đặt tên). Kết quả bài 2 có một dấu cách ở cuối xâu."
    },

    /* ---- Thêm: chạy thử đáp án luyện tập ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { py: "print(\"đồ rê mi \"*3 + \"pha son la si đô \"*2)\nx = 1\na123 = x + 1\nprint(a123)\n# Thử sửa a123 thành 123a rồi chạy lại" }
      ],
      giang: [["Run the code. Then change a123 to 123a and read the error message.", "Chạy mã. Sau đó đổi a123 thành 123a và đọc thông báo lỗi."]],
      hoiGV: [["What does Python say when we use 123a?", "Dùng 123a thì Python báo gì?", "SyntaxError: invalid syntax (or invalid decimal literal)."]]
    },

    /* ===== 24. Vận dụng 1 ===== */
    {
      ppt: 24, tieu: { vi: "Vận dụng 1: đổi giây", en: "Application 1: converting seconds" },
      giang: [
        ["Application one: convert a number of seconds into days, hours, minutes and seconds.", "Vận dụng 1: đổi số giây sang ngày, giờ, phút, giây."],
        ["One day is 86,400 seconds, one hour is 3,600 seconds, and one minute is 60 seconds.", "1 ngày = 86 400 giây, 1 giờ = 3 600 giây, 1 phút = 60 giây."],
        ["We use integer division to get the number of days, and the remainder for the seconds left, and so on.", "Dùng chia lấy phần nguyên để được số ngày, lấy dư để được số giây còn lại, cứ thế tiếp tục."],
        ["684,500 seconds = 7 days, 22 hours, 8 minutes and 20 seconds.", "684 500 giây = 7 ngày 22 giờ 8 phút 20 giây."]
      ],
      hoiGV: [
        ["What is 684500 // 86400?", "684500 // 86400 bằng bao nhiêu?", "7 (7 days; 7 × 86400 = 604800)."],
        ["How many seconds are left after 7 days?", "Sau 7 ngày còn lại bao nhiêu giây?", "684500 % 86400 = 79700."],
        ["What is 79700 // 3600?", "79700 // 3600 bằng bao nhiêu?", "22 hours; the remainder is 500 seconds = 8 minutes 20 seconds."]
      ],
      tu: [["convert", "/kənˈvɜːt/", "đổi, chuyển đổi"], ["day", "/deɪ/", "ngày"], ["hour", "/ˈaʊə(r)/", "giờ"], ["minute", "/ˈmɪnɪt/", "phút"]],
      meo: "Lệnh print trên slide chạy đúng nhưng in thừa dấu cách (print đã tự thêm dấu cách giữa các giá trị), ví dụ “ss =  684500  =  7  ngay …”. Có thể bỏ các dấu cách trong xâu: print(\"ss =\", ss, \"=\", ngay, \"ngay\", gio, \"gio\", phut, \"phut\", giay, \"giay\")."
    },

    /* ===== 25. Vận dụng 1 (video) ===== */
    {
      ppt: 25, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [
        ["Watch me on the computer. We run the program and get 7 days, 22 hours, 8 minutes and 20 seconds.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình được 7 ngày 22 giờ 8 phút 20 giây."],
        ["Try another number of seconds, for example your age in seconds!", "Thử một số giây khác, ví dụ tuổi của em tính bằng giây!"]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 26. Vận dụng 2 ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng 2: hoán đổi giá trị", en: "Application 2: swapping values" },
      giang: [
        ["Application two. Before: x, y = 10, 7, so x is 10 and y is 7.", "Vận dụng 2. Trước: x, y = 10, 7 nên x = 10, y = 7."],
        ["After x, y = y, x: x is 7 and y is 10.", "Sau x, y = y, x: x = 7, y = 10."],
        ["The two variables swap their values. Simultaneous assignment makes swapping very easy in Python.", "Hai biến hoán đổi giá trị cho nhau. Lệnh gán đồng thời giúp hoán đổi rất dễ trong Python."]
      ],
      hoiGV: [
        ["What do you notice about x and y?", "Em có nhận xét gì về x và y?", "They swap their values (hoán đổi giá trị cho nhau)."],
        ["If we write x = y and then y = x, do they swap?", "Nếu viết x = y rồi y = x thì có hoán đổi không?", "No. Both become 7, because the old value of x is lost (không, cả hai đều bằng 7)."]
      ],
      tu: [["swap", "/swɒp/", "hoán đổi"], ["simultaneous assignment", "/ˌsɪmlˈteɪniəs əˈsaɪnmənt/", "gán đồng thời"]]
    },

    /* ===== 27. Vận dụng 2 (video) ===== */
    {
      ppt: 27, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [["Watch me on the computer. We check the values of x and y before and after the swap.", "Các em xem thầy/cô làm mẫu trên máy: kiểm tra giá trị x, y trước và sau khi hoán đổi."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ py: "ss = 684500\nngay = ss // 86400\ngio = (ss % 86400) // 3600\nphut = ((ss % 86400) % 3600) // 60\ngiay = ((ss % 86400) % 3600) % 60\nprint(ss, \"giây =\", ngay, \"ngày\", gio, \"giờ\", phut, \"phút\", giay, \"giây\")" }],
          [{ py: "x, y = 10, 7\nprint(\"Trước:\", x, y)\nx, y = y, x\nprint(\"Sau:\", x, y)" }]
        ] }
      ],
      giang: [["Change ss to another number, for example 100000, and run the program again.", "Đổi ss thành số khác, ví dụ 100000, rồi chạy lại chương trình."]],
      hoiGV: [["What is 100000 seconds in days, hours, minutes and seconds?", "100000 giây bằng bao nhiêu ngày, giờ, phút, giây?", "1 day 3 hours 46 minutes 40 seconds."]],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]],
      meo: "Kiểm tra: 7·86400 + 22·3600 + 8·60 + 20 = 684500; 1·86400 + 3·3600 + 46·60 + 40 = 100000."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python.\nMy command 123a = x + 1 gives \"SyntaxError: invalid syntax\".\nExplain the rules for variable names simply. Do not give me the full answer." },
        { ds: [
          { vi: "Hỏi AI để hiểu quy tắc và lỗi, không chép nguyên đáp án.", en: "Ask AI to understand the rules and the error, not to copy the answer." },
          { vi: "Có thể nhờ AI gợi ý tên biến có ý nghĩa, rồi tự kiểm tra theo quy tắc đặt tên.", en: "You can ask AI to suggest meaningful variable names, then check them with the naming rules." },
          { vi: "Luôn tự chạy lại để kiểm tra: AI có thể trả lời sai.", en: "Always run the code yourself to check: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân vào câu hỏi.", en: "Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can help us learn, but we must think and check by ourselves.", "AI giúp ta học, nhưng ta phải tự suy nghĩ và kiểm tra."],
        ["Ask AI to explain, not to do your homework.", "Nhờ AI giải thích, không nhờ AI làm bài thay."]
      ],
      hoiGV: [["Why should we run the code again after AI answers?", "Vì sao phải tự chạy lại mã sau khi AI trả lời?", "Because AI can make mistakes (AI có thể sai)."]],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"], ["suggest", "/səˈdʒest/", "gợi ý"]],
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
            ["variable", "biến"],
            ["assignment statement", "lệnh gán"],
            ["value", "giá trị"],
            ["memory location", "vùng nhớ"],
            ["keyword", "từ khóa"],
            ["expression", "biểu thức"],
            ["order of precedence", "thứ tự ưu tiên"],
            ["concatenation", "phép nối xâu"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “keyword” mean?", "“Keyword” nghĩa là gì?", "A special word of the programming language; we cannot use it as a variable name (từ khóa)."]],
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
            { cau: { vi: "Tên biến nào hợp lệ?", en: "Which variable name is valid?" },
              chon: ["1ban", "ban 1", "ban_1", "ban-1"], dung: 2,
              dap: { vi: "ban_1 – chỉ có chữ cái, chữ số và dấu gạch dưới, không bắt đầu bằng chữ số.", en: "ban_1 – only letters, digits and an underscore, and it does not start with a digit." } },
            { cau: { vi: "Sau x = 5 rồi x = x + 1, x bằng bao nhiêu?", en: "After x = 5 and then x = x + 1, what is x?" },
              chon: ["5", "6", "1", { vi: "Báo lỗi", en: "An error" }], dung: 1,
              dap: { vi: "x = 5 + 1 = 6 (tăng giá trị của biến).", en: "x = 5 + 1 = 6 (the value increases by one)." } },
            { cau: { vi: "Đọc to lệnh này bằng tiếng Anh: x = 5", en: "Read this command aloud in English: x = 5" },
              dap: { vi: "“x equals five” hoặc “Assign five to x.” – gán giá trị 5 cho biến x.", en: "“x equals five” or “Assign five to x.”" } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "4 ** 2 ** 3 bằng bao nhiêu?", en: "What is 4 ** 2 ** 3?" },
              chon: ["4096", "65536", "24", "512"], dung: 1,
              dap: { vi: "Lũy thừa tính từ phải sang trái: 4 ** 8 = 65536.", en: "Powers are done from right to left: 4 ** 8 = 65536." } },
            { cau: { vi: "\"Hi\" + \"Lan\" cho kết quả gì?", en: "What is \"Hi\" + \"Lan\"?" },
              chon: ["Hi Lan", "HiLan", "Hi+Lan", { vi: "Báo lỗi", en: "An error" }], dung: 1,
              dap: { vi: "'HiLan' – phép + nối xâu, không tự thêm dấu cách.", en: "'HiLan' – + joins the strings and does not add a space." } },
            { cau: { vi: "Kể tên ba từ khóa của Python.", en: "Name three Python keywords." },
              dap: { vi: "Ví dụ: if, else, for, while, True, False, import, return…", en: "For example: if, else, for, while, True, False, import, return…" } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "17 % 5 cho kết quả bao nhiêu?", en: "What is 17 % 5?" },
              chon: ["3", "2", "3.4", "2.4"], dung: 1,
              dap: { vi: "% lấy số dư: 17 chia 5 được 3, dư 2.", en: "% gives the remainder: 17 divided by 5 is 3, remainder 2." } },
            { cau: { vi: "Sau a, b = 2, 3 rồi a, b = b, a, biến a bằng bao nhiêu?", en: "After a, b = 2, 3 and then a, b = b, a, what is a?" },
              chon: ["2", "3", "5", { vi: "Báo lỗi", en: "An error" }], dung: 1,
              dap: { vi: "a = 3, b = 2 – hai biến hoán đổi giá trị.", en: "a = 3, b = 2 – the two variables swap values." } },
            { cau: { vi: "10 / 4 cho kết quả kiểu gì?", en: "What is the data type of 10 / 4?" },
              chon: ["int", "float", "str", "bool"], dung: 1,
              dap: { vi: "float – 10 / 4 = 2.5.", en: "float – 10 / 4 = 2.5." } },
            { cau: { vi: "\"ab\" * 0 cho kết quả gì?", en: "What is \"ab\" * 0?" },
              chon: ["ab", "0", { vi: "Xâu rỗng ''", en: "An empty string ''" }, { vi: "Báo lỗi", en: "An error" }], dung: 2,
              dap: { vi: "Nhân xâu với số n ≤ 0 được xâu rỗng ''.", en: "A string times a number n ≤ 0 gives an empty string ''." } }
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
            { vi: "Biến là tên của một vùng nhớ dùng để lưu giá trị.", en: "A variable is the name of a memory location that stores a value.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Trong Python phải khai báo kiểu của biến trước khi gán giá trị.", en: "In Python, we must declare the type of a variable before we assign a value.", dung: false,
              giai: { vi: "Sai. Kiểu của biến được xác định khi gán.", en: "False. The type is set when we assign the value." } },
            { vi: "`2x` là tên biến hợp lệ.", en: "`2x` is a valid variable name.", dung: false,
              giai: { vi: "Sai. Tên biến không được bắt đầu bằng chữ số.", en: "False. A variable name cannot start with a digit." } },
            { vi: "`Diem` và `diem` là hai biến khác nhau.", en: "`Diem` and `diem` are two different variables.", dung: true,
              giai: { vi: "Đúng. Python phân biệt chữ hoa và chữ thường.", en: "True. Python is case-sensitive." } },
            { vi: "`4 ** 2 ** 3` cho kết quả 4096.", en: "`4 ** 2 ** 3` gives 4096.", dung: false,
              giai: { vi: "Sai. Lũy thừa tính từ phải sang trái: 4 ** 8 = 65536.", en: "False. Powers are done from right to left: 4 ** 8 = 65536." } },
            { vi: "`\"5\" + \"5\"` cho kết quả `'55'`.", en: "`\"5\" + \"5\"` gives `'55'`.", dung: true,
              giai: { vi: "Đúng. Đây là hai xâu nên phép + nối xâu.", en: "True. They are strings, so + joins them." } },
            { vi: "Có thể đặt tên biến là `while`.", en: "We can name a variable `while`.", dung: false,
              giai: { vi: "Sai. while là từ khóa.", en: "False. while is a keyword." } },
            { vi: "Lệnh `x, y = y, x` hoán đổi giá trị của x và y.", en: "The command `x, y = y, x` swaps the values of x and y.", dung: true,
              giai: { vi: "Đúng.", en: "True." } }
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
          { vi: "Biến là tên một vùng nhớ lưu giá trị; giá trị có thể thay đổi khi thực hiện chương trình.", en: "A variable is the name of a memory location that stores a value; the value can change while the program runs." },
          { vi: "Lệnh gán: <biến> = <biểu thức>. Gán đồng thời: x, y, z = 10, 5, 1.", en: "Assignment: <variable> = <expression>. Simultaneous assignment: x, y, z = 10, 5, 1." },
          { vi: "Tên biến: chữ cái tiếng Anh, chữ số, dấu _; không bắt đầu bằng chữ số; phân biệt hoa thường; không trùng từ khóa.", en: "Variable names: English letters, digits, _; not starting with a digit; case-sensitive; not a keyword." },
          { vi: "Phép toán trên số: +, -, *, /, //, %, **. Trên xâu: + (nối), * (lặp).", en: "Operations on numbers: +, -, *, /, //, %, **. On strings: + (join), * (repeat)." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: sau a, b = 7, 2 và c = a // b + a % b, biến c bằng bao nhiêu?", en: "Exit ticket: after a, b = 7, 2 and c = a // b + a % b, what is c?" },
          chon: [{ vi: "4", en: "4" }, { vi: "3.5", en: "3.5" }, { vi: "5", en: "5" }, { vi: "4.5", en: "4.5" }],
          dung: 0,
          giai: { vi: "7 // 2 = 3; 7 % 2 = 1; 3 + 1 = 4.", en: "7 // 2 = 3; 7 % 2 = 1; 3 + 1 = 4." }
        } },
        { p: { vi: "Về nhà: hoàn thành Vận dụng 1 với một số giây khác và đọc trước Bài 18: Các lệnh vào ra đơn giản.", en: "Homework: do Application 1 with another number of seconds and read Lesson 18: Simple input and output commands." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is a keyword? Give an example.", "Từ khóa là gì? Cho một ví dụ.", "A special word of Python that we cannot use as a variable name, for example if, for, while."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 28. Cảm ơn ===== */
    {
      ppt: 28, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please turn off your computers and tidy up your desks.", "Các em tắt máy và sắp xếp bàn ghế gọn gàng."]]
    }
  ]
};
