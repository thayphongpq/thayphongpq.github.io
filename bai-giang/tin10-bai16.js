/* Bài giảng song ngữ – Tin học 10 – Bài 16. Ngôn ngữ lập trình bậc cao và Python
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học. */
window.BAI_GIANG = {
  ma: "tin10-bai16",
  pptx: "tin10-bai16/",
  tieuDe: { vi: "Bài 16. Ngôn ngữ lập trình bậc cao và Python", en: "Lesson 16. High-level programming languages and Python" },

  dich: {
    "BÀI 16:": "LESSON 16:",
    "NGÔN NGỮ LẬP TRÌNH BẬC CAO VÀ PYTHON": "HIGH-LEVEL PROGRAMMING LANGUAGES AND PYTHON",
    "MỤC TIÊU": "OBJECTIVES",
    "Khái niệm ngôn ngữ lập trình bậc cao": "The concept of a high-level programming language",
    "Ngôn ngữ Python và môi trường lập trình Python": "The Python language and the Python programming environment",
    "Tạo và thực hiện một chương trình Python": "Creating and running a Python program",
    "NGÔN NGỮ LẬP TRÌNH BẬC CAO 1": "HIGH-LEVEL PROGRAMMING LANGUAGES 1",
    "MÔI TRƯỜNG LẬP TRÌNH PYTHON 2": "THE PYTHON PROGRAMMING ENVIRONMENT 2",
    "MỘT SỐ LỆNH PYTHON ĐẦU TIÊN 3": "FIRST PYTHON COMMANDS 3",
    "Ngôn ngữ lập trình là gì?": "What is a programming language?",
    "Ngôn ngữ lập trình là ngôn ngữ được dùng để tạo ra các chương trình chỉ dẫn máy tính cách thực hiện công việc.": "A programming language is a language used to create programs that tell the computer how to do a task.",
    "Các loại ngôn ngữ lập trình": "Types of programming languages",
    "Ngôn ngữ máy": "Machine language",
    "Ngôn ngữ ở dạng mã nhị phân": "Written in binary code",
    "Hợp ngữ": "Assembly language",
    "Sử dụng các từ viết tắt của tiếng anh": "Uses English abbreviations",
    "Ngôn ngữ bậc cao": "High-level language",
    "Câu lệnh được viết bằng ngôn ngữ tự nhiên": "Statements are written in (close to) natural language",
    "Ngôn ngữ lập trình bậc cao": "High-level programming languages",
    "Ngôn ngữ lập trình bậc cao có các câu lệnh được viết gần với ngôn ngữ tự nhiên giúp cho việc đọc, hiểu chương trình dễ dàng hơn.": "High-level programming languages have statements written close to natural language, so programs are easier to read and understand.",
    "Các ngôn ngữ lập trình bậc cao phổ biến": "Popular high-level programming languages",
    "Ngôn ngữ lập trình Python": "The Python programming language",
    "Cú pháp đơn giản": "Simple syntax",
    "Môi trường lập trình dễ sử dụng, không phụ thuộc hệ điều hành": "Easy-to-use programming environment that works on any operating system",
    "Mã nguồn mở nên dễ phát triển": "Open source, so it is easy to develop",
    "Thư viện phong phú (trí tuệ nhân tạo, phân tích dữ liệu, kĩ thuật robot, …)": "Rich libraries (artificial intelligence, data analysis, robotics, …)",
    "Môi trường lập trình (phần mềm dùng để soạn thảo chương trình, gỡ lỗi, chạy chương trình)": "Programming environment (software used to write, debug and run programs)",
    "Chế độ gõ lệnh trực tiếp": "Interactive mode",
    "Chế độ soạn thảo": "Script (editor) mode",
    "1. Sai. Đây là dấu nhắc trong chế độ gõ lệnh trực tiếp (>>> |), còn đây là con trỏ soạn thảo trong chế độ soạn thảo ( | ).": "1. False. This is the prompt in interactive mode (>>> |), and this is the text cursor in script mode ( | ).",
    "2. Điểm giống và khác nhau là:": "2. Similarities and differences:",
    "- Giống: đều cho phép soạn thảo chương trình bằng ngôn ngữ Python, hỗ trợ gỡ lỗi, phân tích cú pháp dòng lệnh và thực hiện các chương trình Python.": "- Same: both let us write Python code, help us debug, check the syntax of commands and run Python programs.",
    "- Khác:": "- Different:",
    "Chế độ gõ lệnh trực tiếp thường được dùng để tính toán và kiểm tra nhanh các lệnh": "Interactive mode is usually used for quick calculations and for testing commands",
    "Chế độ soạn thảo dùng để viết các chương trình có nhiều dòng lệnh.": "Script mode is used to write programs with many lines of code.",
    "Các lệnh đầu tiên": "First commands",
    "Các kiểu dữ liệu cơ bản trong Python": "Basic data types in Python",
    "int (số nguyên)": "int (integer)",
    "float (số thực)": "float (real number)",
    "complex (số phức)": "complex (complex number)",
    "bool (luận lí)": "bool (Boolean, logical)",
    "str (xâu kí tự)": "str (string)",
    "\"xin chào\"": "\"hello\"",
    "Các lệnh với phép toán": "Commands with arithmetic operators",
    "Lệnh print": "The print command",
    "Lệnh": "Command",
    "Kết quả": "Result",
    "Kiểu dữ liệu": "Data type",
    "Số thực (float)": "Real number (float)",
    "Xâu kí tự (str)": "String (str)",
    "Số nguyên (int)": "Integer (int)",
    "Nhiệm vụ: Sử dụng chế độ soạn thảo chương trình của Python để tạo, nhập và chạy chương trình đầu tiên có tên Bai1.py": "Task: Use Python's script mode to create, type and run your first program, named Bai1.py",
    "Bước 1. Khởi động Python": "Step 1. Start Python",
    "Bước 2. Vào chế độ soạn thảo (File/New)": "Step 2. Open script mode (File/New)",
    "Bước 3. Nhập nội dung chương trình": "Step 3. Type the program",
    "Bước 4. Lưu chương trình (File/Save)": "Step 4. Save the program (File/Save)",
    "Bước 5. Thực thi chương trình (Run/Run Module)": "Step 5. Run the program (Run/Run Module)",
    "Bước 6. Kết thúc phiên làm việc (quit/exit)": "Step 6. End the session (quit/exit)",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "LUYỆN TẬP": "EXERCISES",
    "VẬN DỤNG": "APPLICATION",
    "1. Lệnh để tính giá trị các biểu thức là:": "1. The commands to calculate the expressions are:",
    "2. Các lệnh sau đều có lỗi": "2. Both commands below have errors",
    "3+*5: thiếu toán hạng giữa 2 phép toán": "3+*5: an operand is missing between the two operators",
    "\"Bạn là học sinh lớp 10\"": "\"Bạn là học sinh lớp 10\" (You are a Grade 10 student)",
    "'Bạn là học sinh lớp 10'": "'Bạn là học sinh lớp 10' (You are a Grade 10 student)",
    "print(\"Bạn Hoa năm nay 16 tuổi\")": "print(\"Bạn Hoa năm nay 16 tuổi\")  # Hoa is 16 years old this year",
    "\"Bạn là học sinh, bạn tên là \"Nguyễn Việt Anh\"\": Chương trình không hiểu được 2 cặp dấu nháy kép trong cùng 1 dòng lệnh.": "\"Bạn là học sinh, bạn tên là \"Nguyễn Việt Anh\"\": Python cannot understand two pairs of double quotes nested in one string.",
    "3. Lệnh in ra màn hình các thông tin:": "3. The commands to print the information are:"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start a new lesson: Lesson 16, High-level programming languages and Python.", "Hôm nay chúng ta học bài mới: Bài 16, Ngôn ngữ lập trình bậc cao và Python."],
        ["This is our first lesson about programming. By the end of the lesson, you will write your first Python program.", "Đây là bài đầu tiên về lập trình. Cuối bài, các em sẽ viết được chương trình Python đầu tiên."]
      ],
      lenh: [
        ["Open your textbooks to page …, please.", "Các em mở sách trang …"],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["programming language", "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/", "ngôn ngữ lập trình"], ["high-level", "/ˌhaɪ ˈlevl/", "bậc cao"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we will learn what a high-level programming language is.", "Thứ nhất, ta tìm hiểu thế nào là ngôn ngữ lập trình bậc cao."],
        ["Second, we will get to know the Python language and its programming environment.", "Thứ hai, ta làm quen với ngôn ngữ Python và môi trường lập trình Python."],
        ["Third, you will create and run a Python program by yourself.", "Thứ ba, các em tự tạo và chạy một chương trình Python."]
      ],
      hoiGV: [["Who can read the first objective aloud?", "Em nào đọc to mục tiêu thứ nhất?", "The concept of a high-level programming language."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["environment", "/ɪnˈvaɪrənmənt/", "môi trường"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "PYTHON",
          hang: [
            { dap: "COMPUTER", vt: 3, goiY: { vi: "Máy xử lí và lưu trữ dữ liệu – phòng học này có rất nhiều.", en: "A machine that stores and processes data. There are many in this room!" } },
            { dap: "KEYBOARD", vt: 2, goiY: { vi: "Thiết bị dùng để gõ chữ và số vào máy tính.", en: "We use it to type letters and numbers into a computer." } },
            { dap: "INTERNET", vt: 2, goiY: { vi: "Mạng toàn cầu kết nối các máy tính trên khắp thế giới.", en: "A global network that connects computers all over the world." } },
            { dap: "HARDWARE", vt: 0, goiY: { vi: "Các bộ phận vật lí của máy tính mà ta có thể chạm vào.", en: "The physical parts of a computer that you can touch." } },
            { dap: "MONITOR", vt: 1, goiY: { vi: "Màn hình hiển thị chữ và hình ảnh.", en: "The screen that shows text and pictures." } },
            { dap: "PRINTER", vt: 3, goiY: { vi: "Thiết bị đưa chữ và hình ảnh ra giấy.", en: "A device that puts text and pictures on paper." } }
          ],
          loiKet: { vi: "PYTHON – ngôn ngữ lập trình chúng ta học hôm nay!", en: "PYTHON – the programming language we learn today!" }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["Each team chooses a row. Answer in English to get two points, in Vietnamese to get one point.", "Mỗi đội chọn một hàng. Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."],
        ["If you know the keyword, raise your hand. The keyword is worth three points.", "Đoán được từ khóa thì giơ tay. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "C-O-M-P-U-T-E-R…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "PYTHON – a programming language (một ngôn ngữ lập trình)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại từ vựng phần cứng (Chủ đề 1) và dẫn vào bài: từ khóa PYTHON. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài (các trò ôn tập cuối bài cộng tiếp)."
    },

    /* ---- Thêm: khởi động ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: Ra lệnh cho máy tính", en: "Warm-up: Giving orders to a computer" },
      khoi: [
        { p: { vi: "Con người giao tiếp với nhau bằng tiếng Việt, tiếng Anh… Vậy con người “nói chuyện” với máy tính bằng cách nào?", en: "People talk to each other in Vietnamese, English… So how do people “talk” to a computer?" } },
        { ds: [
          { vi: "Máy tính chỉ hiểu các dãy bit 0 và 1.", en: "A computer only understands sequences of bits, 0 and 1." },
          { vi: "Con người khó đọc, khó viết các dãy 0 và 1.", en: "It is hard for people to read and write long strings of 0s and 1s." },
          { vi: "→ Cần một ngôn ngữ “trung gian”: ngôn ngữ lập trình.", en: "→ We need a “bridge” language: a programming language." }
        ] }
      ],
      giang: [
        ["How do we talk to a computer? Think for ten seconds.", "Chúng ta “nói chuyện” với máy tính bằng cách nào? Các em suy nghĩ 10 giây."],
        ["A computer only understands zeros and ones. We need a special language to give it instructions.", "Máy tính chỉ hiểu 0 và 1. Ta cần một ngôn ngữ đặc biệt để ra lệnh cho nó."]
      ],
      hoiGV: [
        ["What language does a computer understand?", "Máy tính hiểu ngôn ngữ nào?", "Binary code – zeros and ones (mã nhị phân 0 và 1)."],
        ["Have you ever heard of a programming language? Can you name one?", "Em đã nghe tên ngôn ngữ lập trình nào chưa? Kể tên một ngôn ngữ.", "Python, C++, Java, Scratch…"]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["binary", "/ˈbaɪnəri/", "nhị phân"], ["instruction", "/ɪnˈstrʌkʃn/", "chỉ dẫn, lệnh"]],
      meo: "Phần thêm để mở đầu tiết học bằng tiếng Anh, có thể bỏ qua nếu thiếu thời gian."
    },

    /* ===== 3. Ba nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: high-level programming languages. Part two: the Python programming environment. Part three: our first Python commands.", "Phần 1: ngôn ngữ lập trình bậc cao. Phần 2: môi trường lập trình Python. Phần 3: một số lệnh Python đầu tiên."]
      ]
    },

    /* ===== 4. Ngôn ngữ lập trình là gì ===== */
    {
      ppt: 4, tieu: { vi: "Ngôn ngữ lập trình là gì?", en: "What is a programming language?" },
      giang: [
        ["What is a programming language?", "Ngôn ngữ lập trình là gì?"],
        ["A programming language is a language used to create programs that tell the computer how to do a task.", "Ngôn ngữ lập trình là ngôn ngữ dùng để tạo ra các chương trình chỉ dẫn máy tính cách thực hiện công việc."],
        ["A program is a list of instructions for the computer.", "Chương trình là một dãy các lệnh cho máy tính."]
      ],
      hoiGV: [
        ["In your own words, what is a programming language?", "Theo cách hiểu của em, ngôn ngữ lập trình là gì?", "A language we use to write programs / to give instructions to a computer."],
        ["What does a program do?", "Chương trình dùng để làm gì?", "It tells the computer how to do a task (chỉ dẫn máy tính làm việc)."]
      ],
      lenh: [["Please repeat after me: programming language.", "Các em đọc theo thầy/cô: programming language."]],
      tu: [["program", "/ˈprəʊɡræm/", "chương trình"], ["task", "/tɑːsk/", "công việc, nhiệm vụ"]]
    },

    /* ===== 5. Các loại ngôn ngữ lập trình ===== */
    {
      ppt: 5, tieu: { vi: "Các loại ngôn ngữ lập trình", en: "Types of programming languages" },
      giang: [
        ["There are three types of programming languages.", "Có ba loại ngôn ngữ lập trình."],
        ["Machine language is written in binary code, zeros and ones. The computer understands it directly.", "Ngôn ngữ máy viết bằng mã nhị phân 0 và 1. Máy tính hiểu trực tiếp."],
        ["Assembly language uses short English abbreviations, such as ADD or MOV.", "Hợp ngữ dùng các từ viết tắt tiếng Anh, ví dụ ADD, MOV."],
        ["High-level languages use statements that are close to natural language, so they are easy for people to read.", "Ngôn ngữ bậc cao dùng câu lệnh gần với ngôn ngữ tự nhiên nên con người dễ đọc."]
      ],
      hoiGV: [
        ["Which type of language does the computer understand directly?", "Loại ngôn ngữ nào máy tính hiểu trực tiếp?", "Machine language (ngôn ngữ máy)."],
        ["What does assembly language use?", "Hợp ngữ dùng gì để viết lệnh?", "English abbreviations (từ viết tắt tiếng Anh)."],
        ["Which type is the easiest for people to read?", "Loại nào con người dễ đọc nhất?", "High-level language (ngôn ngữ bậc cao)."]
      ],
      tu: [
        ["machine language", "/məˈʃiːn ˈlæŋɡwɪdʒ/", "ngôn ngữ máy"],
        ["assembly language", "/əˈsembli ˈlæŋɡwɪdʒ/", "hợp ngữ"],
        ["abbreviation", "/əˌbriːviˈeɪʃn/", "từ viết tắt"],
        ["natural language", "/ˈnætʃrəl ˈlæŋɡwɪdʒ/", "ngôn ngữ tự nhiên"]
      ]
    },

    /* ===== 6. Ngôn ngữ lập trình bậc cao ===== */
    {
      ppt: 6, tieu: { vi: "Ngôn ngữ lập trình bậc cao", en: "High-level programming languages" },
      giang: [
        ["High-level programming languages have statements written close to natural language.", "Ngôn ngữ lập trình bậc cao có câu lệnh viết gần với ngôn ngữ tự nhiên."],
        ["Look at this program in C. We can read words like include, main, printf and return.", "Nhìn chương trình C này, ta đọc được các từ include, main, printf, return."],
        ["But the computer cannot run it directly. A compiler translates it into machine code.", "Nhưng máy tính không chạy trực tiếp được. Chương trình dịch sẽ dịch nó sang mã máy."]
      ],
      hoiGV: [
        ["Why is a high-level program easier to read?", "Vì sao chương trình bậc cao dễ đọc hơn?", "Its statements are close to natural language (gần ngôn ngữ tự nhiên)."],
        ["What does the compiler do?", "Chương trình dịch (compiler) làm gì?", "It translates the program into machine code (dịch sang mã máy)."]
      ],
      tu: [["compiler", "/kəmˈpaɪlə(r)/", "chương trình dịch (biên dịch)"], ["statement", "/ˈsteɪtmənt/", "câu lệnh"], ["translate", "/trænsˈleɪt/", "dịch"]]
    },

    /* ===== 7. Ngôn ngữ phổ biến ===== */
    {
      ppt: 7, tieu: { vi: "Các ngôn ngữ lập trình bậc cao phổ biến", en: "Popular high-level languages" },
      giang: [
        ["Here are some popular high-level programming languages: Python, C, C plus plus and Java.", "Một số ngôn ngữ lập trình bậc cao phổ biến: Python, C, C++, Java."],
        ["All of them can print the message “Hello World”, but the code looks different.", "Tất cả đều in được dòng “Hello World” nhưng cách viết khác nhau."],
        ["Which one looks the shortest and simplest? Yes, Python.", "Ngôn ngữ nào ngắn gọn, đơn giản nhất? Đúng, Python."]
      ],
      hoiGV: [
        ["Can you name four popular high-level languages?", "Em kể tên bốn ngôn ngữ lập trình bậc cao phổ biến.", "Python, C, C++, Java."],
        ["Look at the Hello World programs. Which language has the shortest code?", "Nhìn các chương trình Hello World, ngôn ngữ nào viết ngắn nhất?", "Python – only one line: print(\"Hello World\")."]
      ],
      lenh: [["Look at the screen, please.", "Các em nhìn lên màn hình."]],
      tu: [["popular", "/ˈpɒpjələ(r)/", "phổ biến"]]
    },

    /* ===== 8. Python ===== */
    {
      ppt: 8, tieu: { vi: "Ngôn ngữ lập trình Python", en: "The Python programming language" },
      giang: [
        ["Why do we learn Python? Python has four strong points.", "Vì sao học Python? Python có bốn ưu điểm."],
        ["First, its syntax is simple.", "Thứ nhất, cú pháp đơn giản."],
        ["Second, the programming environment is easy to use and works on any operating system.", "Thứ hai, môi trường lập trình dễ dùng, không phụ thuộc hệ điều hành."],
        ["Third, Python is open source, so it is free and easy to develop.", "Thứ ba, Python là mã nguồn mở nên miễn phí, dễ phát triển."],
        ["Fourth, it has rich libraries for artificial intelligence, data analysis and robotics.", "Thứ tư, thư viện phong phú cho trí tuệ nhân tạo, phân tích dữ liệu, robot."]
      ],
      hoiGV: [
        ["What are the advantages of Python?", "Python có những ưu điểm gì?", "Simple syntax, easy environment, open source, rich libraries."],
        ["What does “open source” mean?", "“Mã nguồn mở” nghĩa là gì?", "Everyone can see, use and improve the code for free (ai cũng xem, dùng, phát triển được)."]
      ],
      tu: [
        ["syntax", "/ˈsɪntæks/", "cú pháp"],
        ["open source", "/ˌəʊpən ˈsɔːs/", "mã nguồn mở"],
        ["library", "/ˈlaɪbrəri/", "thư viện"],
        ["operating system", "/ˈɒpəreɪtɪŋ ˈsɪstəm/", "hệ điều hành"]
      ]
    },

    /* ===== 9. Câu hỏi ===== */
    {
      ppt: 9, tieu: { vi: "Câu hỏi: loại ngôn ngữ dễ viết nhất", en: "Question: the easiest type of language" },
      giang: [
        ["Now, a question for you.", "Bây giờ thầy/cô có một câu hỏi."],
        ["In your opinion, which type of programming language is the easiest to write programs in? A, machine language. B, assembly language. C, high-level programming language.", "Theo em, viết chương trình bằng loại ngôn ngữ nào dễ nhất? A. Ngôn ngữ máy. B. Hợp ngữ. C. Ngôn ngữ lập trình bậc cao."],
        ["The answer is C, high-level programming language.", "Đáp án là C, ngôn ngữ lập trình bậc cao."]
      ],
      hoiGV: [
        ["Which type of programming language is the easiest to write programs in? A, B or C?", "Viết chương trình bằng loại ngôn ngữ nào dễ nhất? A, B hay C?", "C. High-level programming language."],
        ["Why?", "Vì sao?", "Because its statements are close to natural language."]
      ],
      lenh: [["Raise your hand if you choose A… B… C.", "Em nào chọn A… B… C thì giơ tay."], ["Show me with your fingers: one, two or three.", "Giơ ngón tay: một, hai hay ba."]]
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Ngôn ngữ nào máy tính hiểu và thực hiện trực tiếp?", en: "Which language can the computer understand and run directly?" },
          chon: [{ vi: "Python", en: "Python" }, { vi: "Ngôn ngữ máy", en: "Machine language" }, { vi: "Hợp ngữ", en: "Assembly language" }, { vi: "Java", en: "Java" }],
          dung: 1,
          giai: { vi: "Ngôn ngữ máy là mã nhị phân 0 và 1, máy tính hiểu trực tiếp; các ngôn ngữ khác phải được dịch.", en: "Machine language is binary code (0 and 1), so the computer understands it directly; other languages must be translated." }
        } },
        { hoi: {
          cau: { vi: "Điều nào KHÔNG phải là ưu điểm của Python?", en: "Which is NOT an advantage of Python?" },
          chon: [{ vi: "Cú pháp đơn giản", en: "Simple syntax" }, { vi: "Mã nguồn mở", en: "Open source" }, { vi: "Chỉ chạy được trên Windows", en: "It only runs on Windows" }, { vi: "Thư viện phong phú", en: "Rich libraries" }],
          dung: 2,
          giai: { vi: "Môi trường Python không phụ thuộc hệ điều hành (Windows, macOS, Linux…).", en: "Python works on any operating system (Windows, macOS, Linux…)." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 10. Chuyển sang phần 2 ===== */
    {
      ppt: 10, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: the Python programming environment.", "Bây giờ chúng ta chuyển sang phần 2: môi trường lập trình Python."]]
    },

    /* ===== 11. Môi trường lập trình ===== */
    {
      ppt: 11, tieu: { vi: "Môi trường lập trình", en: "Programming environment" },
      giang: [
        ["A programming environment is software used to write, debug and run programs.", "Môi trường lập trình là phần mềm dùng để soạn thảo, gỡ lỗi và chạy chương trình."],
        ["For Python, we use IDLE. It is installed together with Python.", "Với Python, ta dùng IDLE, được cài cùng với Python."]
      ],
      hoiGV: [["What can we do in a programming environment?", "Trong môi trường lập trình, ta làm được gì?", "Write, debug and run programs (soạn thảo, gỡ lỗi, chạy chương trình)."]],
      tu: [["debug", "/ˌdiːˈbʌɡ/", "gỡ lỗi"], ["software", "/ˈsɒftweə(r)/", "phần mềm"], ["IDLE", "/ˈaɪdl/", "môi trường lập trình đi kèm Python"]]
    },

    /* ===== 12. Khởi động Python (video) ===== */
    {
      ppt: 12, tieu: { vi: "Khởi động Python (làm mẫu)", en: "Starting Python (demo)" },
      giang: [
        ["Watch me on the computer. This is how we start Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: cách khởi động Python IDLE."],
        ["Click the Start button, find Python, then click IDLE.", "Bấm Start, tìm Python, rồi bấm IDLE."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."], ["Click the play button.", "Bấm nút phát."]],
      tu: [["start", "/stɑːt/", "khởi động"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 13. Hai chế độ ===== */
    {
      ppt: 13, tieu: { vi: "Hai chế độ làm việc", en: "Two working modes" },
      giang: [
        ["Python IDLE has two modes: interactive mode and script mode.", "Python IDLE có hai chế độ: chế độ gõ lệnh trực tiếp và chế độ soạn thảo."],
        ["In interactive mode, we type a command after the prompt, three greater-than signs, and press Enter. Python runs it immediately.", "Ở chế độ gõ lệnh trực tiếp, ta gõ lệnh sau dấu nhắc >>> rồi nhấn Enter, Python chạy ngay."]
      ],
      hoiGV: [["What is the prompt in interactive mode?", "Dấu nhắc của chế độ gõ lệnh trực tiếp là gì?", "Three greater-than signs: >>>"]],
      tu: [["interactive mode", "/ˌɪntərˈæktɪv məʊd/", "chế độ gõ lệnh trực tiếp"], ["prompt", "/prɒmpt/", "dấu nhắc"], ["press Enter", "/pres ˈentə(r)/", "nhấn phím Enter"]]
    },

    /* ===== 14. Chế độ soạn thảo ===== */
    {
      ppt: 14, tieu: { vi: "Chế độ soạn thảo", en: "Script mode" },
      giang: [
        ["In script mode, we write a whole program in a file, save it, and then run it.", "Ở chế độ soạn thảo, ta viết cả chương trình vào một tệp, lưu lại rồi mới chạy."],
        ["To open script mode, choose File, then New File.", "Để vào chế độ soạn thảo, chọn File rồi New File."]
      ],
      hoiGV: [["How do we open script mode?", "Vào chế độ soạn thảo bằng cách nào?", "File → New File."]],
      tu: [["script", "/skrɪpt/", "chương trình (tệp lệnh)"], ["file", "/faɪl/", "tệp"], ["save", "/seɪv/", "lưu"]]
    },

    /* ===== 15. Trả lời câu hỏi SGK ===== */
    {
      ppt: 15, tieu: { vi: "Trả lời câu hỏi", en: "Answers to the questions" },
      giang: [
        ["Let's answer the questions in the textbook.", "Chúng ta cùng trả lời câu hỏi trong sách."],
        ["Question one. False. The prompt is not the text cursor. In interactive mode we see the prompt, three greater-than signs. In script mode we only see the text cursor.", "Câu 1. Sai. Dấu nhắc không phải là con trỏ soạn thảo. Chế độ gõ lệnh trực tiếp có dấu nhắc >>>, chế độ soạn thảo chỉ có con trỏ soạn thảo."],
        ["Question two. Both modes let us write, debug and run Python code.", "Câu 2. Cả hai chế độ đều cho phép soạn thảo, gỡ lỗi và chạy mã Python."],
        ["Interactive mode is for quick calculations and testing commands. Script mode is for programs with many lines.", "Chế độ gõ lệnh trực tiếp dùng để tính nhanh, thử lệnh; chế độ soạn thảo dùng cho chương trình nhiều dòng."]
      ],
      hoiGV: [
        ["How can we tell the two modes apart?", "Làm sao phân biệt hai chế độ?", "Interactive mode has the prompt >>>; script mode does not."],
        ["Which mode do we use to write a long program?", "Viết chương trình dài thì dùng chế độ nào?", "Script mode (chế độ soạn thảo)."],
        ["Which mode is good for a quick calculation?", "Tính nhanh một phép toán thì dùng chế độ nào?", "Interactive mode (chế độ gõ lệnh trực tiếp)."]
      ],
      tu: [["similarity", "/ˌsɪməˈlærəti/", "điểm giống"], ["difference", "/ˈdɪfrəns/", "điểm khác"], ["cursor", "/ˈkɜːsə(r)/", "con trỏ"]],
      meo: "Đã sửa trên trang web: câu 1 slide gốc ghi “Đúng.”, sửa thành “Sai.” – câu hỏi SGK tr. 88 là “Dấu nhắc chính là con trỏ soạn thảo chương trình Python. Đúng hay sai?”, và chính lời giải trên slide cho thấy dấu nhắc (>>>) khác con trỏ soạn thảo."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Em muốn tính nhanh 125 * 8. Em dùng chế độ nào?", en: "You want to calculate 125 * 8 quickly. Which mode do you use?" },
          chon: [{ vi: "Chế độ gõ lệnh trực tiếp", en: "Interactive mode" }, { vi: "Chế độ soạn thảo", en: "Script mode" }],
          dung: 0,
          giai: { vi: "Gõ 125*8 sau dấu nhắc >>> rồi nhấn Enter là có kết quả 1000.", en: "Type 125*8 after the prompt >>> and press Enter: the result is 1000." }
        } },
        { hoi: {
          cau: { vi: "Lệnh nào mở chế độ soạn thảo trong IDLE?", en: "Which menu command opens script mode in IDLE?" },
          chon: [{ vi: "Run → Run Module", en: "Run → Run Module" }, { vi: "File → New File", en: "File → New File" }, { vi: "File → Exit", en: "File → Exit" }],
          dung: 1
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 16. Chuyển sang phần 3 ===== */
    {
      ppt: 16, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now, part three: our first Python commands.", "Bây giờ là phần 3: một số lệnh Python đầu tiên."]]
    },

    /* ===== 17. Kiểu dữ liệu ===== */
    {
      ppt: 17, tieu: { vi: "Các kiểu dữ liệu cơ bản", en: "Basic data types" },
      giang: [
        ["Python has some basic data types.", "Python có một số kiểu dữ liệu cơ bản."],
        ["int is an integer, for example 5. float is a real number, for example 2.5.", "int là số nguyên, ví dụ 5. float là số thực, ví dụ 2.5."],
        ["complex is a complex number. bool is a logical value: True or False.", "complex là số phức. bool là giá trị lôgic: True hoặc False."],
        ["str is a string of characters, written between quotation marks, for example \"xin chào\".", "str là xâu kí tự, viết trong cặp dấu nháy, ví dụ \"xin chào\"."]
      ],
      hoiGV: [
        ["What is the data type of 5? And 2.5?", "5 có kiểu dữ liệu gì? Còn 2.5?", "5 is int; 2.5 is float."],
        ["How do we write a string in Python?", "Viết xâu kí tự trong Python thế nào?", "Between quotation marks, \"…\" or '…'."],
        ["What are the two values of the bool type?", "Kiểu bool có hai giá trị nào?", "True and False."]
      ],
      tu: [
        ["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"],
        ["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"],
        ["real number", "/ˈriːəl ˈnʌmbə(r)/", "số thực"],
        ["string", "/strɪŋ/", "xâu kí tự"],
        ["Boolean", "/ˈbuːliən/", "lôgic (đúng/sai)"],
        ["quotation mark", "/kwəʊˈteɪʃn mɑːk/", "dấu nháy"]
      ],
      meo: "Đã sửa trên trang web: “true, false” → “True, False” (Python viết hoa chữ đầu, viết thường báo lỗi NameError); “xin chào” dùng dấu nháy cong → dấu nháy thẳng \"xin chào\". Góp ý thêm: ô ví dụ của complex đang để trống, có thể thêm ví dụ 3+2j."
    },

    /* ===== 18. Lệnh với phép toán (video) ===== */
    {
      ppt: 18, tieu: { vi: "Các lệnh với phép toán (làm mẫu)", en: "Commands with operators (demo)" },
      giang: [
        ["In interactive mode, Python can work like a calculator.", "Ở chế độ gõ lệnh trực tiếp, Python dùng như một máy tính bỏ túi."],
        ["We use plus, minus, star for multiplication and slash for division.", "Ta dùng + , − , * (nhân) và / (chia)."],
        ["Two slashes give integer division, percent gives the remainder, and two stars give the power.", "Hai dấu // là chia lấy phần nguyên, % là chia lấy dư, ** là lũy thừa."]
      ],
      hoiGV: [
        ["What is 7 divided by 2 with one slash? And with two slashes?", "7 / 2 bằng bao nhiêu? Còn 7 // 2?", "7/2 = 3.5; 7//2 = 3."],
        ["What does 2 star star 3 mean?", "2 ** 3 nghĩa là gì?", "2 to the power of 3 = 8 (2 mũ 3)."]
      ],
      tu: [
        ["operator", "/ˈɒpəreɪtə(r)/", "phép toán (toán tử)"],
        ["integer division", "/ˈɪntɪdʒə(r) dɪˈvɪʒn/", "phép chia lấy phần nguyên"],
        ["remainder", "/rɪˈmeɪndə(r)/", "số dư"],
        ["power", "/ˈpaʊə(r)/", "lũy thừa"]
      ]
    },

    /* ===== 19. Lệnh print (video) ===== */
    {
      ppt: 19, tieu: { vi: "Lệnh print (làm mẫu)", en: "The print command (demo)" },
      giang: [
        ["The print command shows information on the screen.", "Lệnh print đưa thông tin ra màn hình."],
        ["We can print a string, a number, or several values separated by commas.", "Ta in được xâu, số, hoặc nhiều giá trị cách nhau bởi dấu phẩy."]
      ],
      hoiGV: [["What does the print command do?", "Lệnh print dùng để làm gì?", "It displays information on the screen (in thông tin ra màn hình)."]],
      tu: [["print", "/prɪnt/", "in ra"], ["comma", "/ˈkɒmə/", "dấu phẩy"], ["screen", "/skriːn/", "màn hình"]],
      meo: "Đã sửa trên trang web: tiêu đề “Lệnh Print” → “Lệnh print” (khi gõ lệnh trong Python phải viết thường)."
    },

    /* ===== 20. Bảng kết quả ===== */
    {
      ppt: 20, tieu: { vi: "Kết quả và kiểu dữ liệu của các lệnh", en: "Results and data types" },
      giang: [
        ["Let's fill in the table: the command, the result and the data type.", "Cùng điền bảng: lệnh, kết quả và kiểu dữ liệu."],
        ["5 slash 2 gives 2.5, a float.", "5/2 cho 2.5, kiểu số thực."],
        ["A text between quotation marks is a string.", "Chữ trong cặp dấu nháy là xâu kí tự."],
        ["10 plus 7 integer-divided by 2 gives 13. Python does integer division first, then addition.", "10 + 7//2 cho 13: Python làm phép chia nguyên trước rồi mới cộng."],
        ["The last command prints 19.", "Lệnh cuối in ra 19."]
      ],
      hoiGV: [
        ["What is the result of 12 plus 1.5? What type is it?", "12 + 1.5 bằng bao nhiêu? Kiểu gì?", "13.5 – float."],
        ["Why is 10 + 7//2 equal to 13, not 8?", "Vì sao 10 + 7//2 bằng 13 chứ không phải 8?", "7//2 = 3 is done first, then 10 + 3 = 13 (ưu tiên phép chia trước)."],
        ["Can you explain how we get 19?", "Em giải thích vì sao được 19?", "10*3 = 30; 30//2 = 15; 3**2 = 9; 13 + 15 − 9 = 19."]
      ],
      tu: [["expression", "/ɪkˈspreʃn/", "biểu thức"], ["result", "/rɪˈzʌlt/", "kết quả"], ["order of operations", "/ˈɔːdə(r) əv ˌɒpəˈreɪʃnz/", "thứ tự thực hiện phép toán"]],
      meo: "Đã sửa trên trang web: dấu nháy cong “ ” ‘ ’ trong mã → dấu nháy thẳng \" ' (gõ nháy cong vào Python sẽ báo SyntaxError)."
    },

    /* ---- Thêm: thử ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: phép toán và kiểu dữ liệu", en: "Try it: operators and data types" },
      khoi: [
        { p: { vi: "Bấm ▶ Chạy để xem kết quả. Lệnh type() cho biết kiểu dữ liệu.", en: "Click ▶ Chạy (Run) to see the results. type() tells us the data type." } },
        { py: "print(5 / 2, type(5 / 2))\nprint(7 // 2, 7 % 2, 2 ** 3)\nprint(10 + 7 // 2)\nprint(13 + 10 * 3 // 2 - 3 ** 2)\nprint(type(\"xin chào\"), type(True), type(3 + 2j))" },
        { ghiNho: [
          { vi: "/ chia thường (kết quả số thực); // chia lấy phần nguyên; % chia lấy dư; ** lũy thừa.", en: "/ true division (float result); // integer division; % remainder; ** power." },
          { vi: "Giá trị lôgic viết hoa chữ đầu: True, False.", en: "Boolean values start with a capital letter: True, False." }
        ] }
      ],
      giang: [["Let's run these commands and check our answers.", "Cùng chạy các lệnh này để kiểm tra đáp án."]],
      hoiGV: [["Before we run it, guess the result of the second line.", "Trước khi chạy, em đoán kết quả dòng thứ hai.", "3 1 8"]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ===== 21. Thực hành ===== */
    {
      ppt: 21, tieu: { vi: "Thực hành: chương trình Bai1.py", en: "Practice: the program Bai1.py" },
      giang: [
        ["Now it's your turn. Create your first program, Bai1.py.", "Bây giờ đến lượt các em. Tạo chương trình đầu tiên Bai1.py."],
        ["Step one, start Python. Step two, choose File, New.", "Bước 1, khởi động Python. Bước 2, chọn File, New."],
        ["Step three, type the program. Step four, save it with File, Save.", "Bước 3, gõ chương trình. Bước 4, lưu bằng File, Save."],
        ["Step five, run it with Run, Run Module, or press F5. Step six, end the session.", "Bước 5, chạy bằng Run, Run Module hoặc nhấn F5. Bước 6, kết thúc phiên làm việc."]
      ],
      hoiGV: [
        ["What is the name of the program file?", "Tệp chương trình tên là gì?", "Bai1.py"],
        ["What is the shortcut key to run the program?", "Phím tắt để chạy chương trình là gì?", "F5"]
      ],
      lenh: [
        ["Turn on your computers.", "Các em bật máy tính."],
        ["Save your file before you run it.", "Lưu tệp trước khi chạy."],
        ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]
      ],
      tu: [["run", "/rʌn/", "chạy"], ["module", "/ˈmɒdjuːl/", "mô-đun (tệp chương trình)"], ["shortcut key", "/ˈʃɔːtkʌt kiː/", "phím tắt"]]
    },

    /* ---- Thêm: Bai1.py chạy ngay trên web ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Bai1.py – chạy thử ngay trên web", en: "Bai1.py – run it on the web" },
      khoi: [
        { p: { vi: "Máy phòng tin chưa có Python? Gõ và chạy ngay tại đây.", en: "No Python on the computer? Type and run it right here." } },
        { py: "print(\"Xin chào, mình là học sinh lớp 10\")\nprint(\"Hello, I am a Grade 10 student\")\nprint(\"Năm nay mình\", 16, \"tuổi\")" }
      ],
      giang: [["Change the text to your own name and run the program again.", "Các em sửa câu chữ thành tên của mình rồi chạy lại."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 22. Luyện tập (đề) ===== */
    {
      ppt: 22, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Let's do the exercises.", "Chúng ta làm bài luyện tập."],
        ["Exercise one: write commands to calculate the expressions in interactive mode.", "Bài 1: viết lệnh tính giá trị các biểu thức trong chế độ gõ lệnh trực tiếp."],
        ["Exercise two: do these commands have errors? Why?", "Bài 2: các lệnh sau có lỗi không? Vì sao?"],
        ["Exercise three: write commands to print the information.", "Bài 3: viết lệnh in ra màn hình các thông tin."]
      ],
      lenh: [["Work individually. You have five minutes.", "Làm cá nhân, các em có năm phút."], ["Compare your answers with your partner.", "So đáp án với bạn bên cạnh."]],
      tu: [["exercise", "/ˈeksəsaɪz/", "bài tập"], ["error", "/ˈerə(r)/", "lỗi"]]
    },

    /* ===== 23–25. Luyện tập (đáp án) ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập – Bài 1", en: "Exercise 1" },
      giang: [["Exercise one. We type each expression after the prompt and press Enter: 23, 13, 14 and about 4.57.", "Bài 1. Gõ từng biểu thức sau dấu nhắc rồi Enter: 23, 13, 14 và khoảng 4.57."]],
      hoiGV: [["What is 3 times 10 minus 16?", "3*10 − 16 bằng bao nhiêu?", "14"]]
    },
    {
      ppt: 24, tieu: { vi: "Luyện tập – Bài 2", en: "Exercise 2" },
      giang: [
        ["Exercise two. Both commands have errors.", "Bài 2. Cả hai lệnh đều có lỗi."],
        ["3 plus star 5: an operand is missing between the two operators.", "3+*5: thiếu toán hạng giữa hai phép toán."],
        ["In the second command, the inner double quotes end the string too early. We can use single quotes outside: 'Bạn tên là \"Nguyễn Việt Anh\"'.", "Lệnh thứ hai: dấu nháy kép bên trong làm xâu kết thúc sớm. Có thể dùng nháy đơn bên ngoài: 'Bạn tên là \"Nguyễn Việt Anh\"'."]
      ],
      hoiGV: [
        ["What is missing in 3 + * 5?", "3 + * 5 thiếu gì?", "An operand – a number between + and * (thiếu toán hạng)."],
        ["How can we fix the second command?", "Sửa lệnh thứ hai thế nào?", "Use single quotes outside: 'Bạn tên là \"Nguyễn Việt Anh\"'"]
      ],
      tu: [["operand", "/ˈɒpərænd/", "toán hạng"], ["syntax error", "/ˈsɪntæks ˈerə(r)/", "lỗi cú pháp"]],
      meo: "Đã sửa trên trang web: lệnh ví dụ ở câu 2 viết bằng dấu nháy cong, đổi thành dấu nháy thẳng \" để đúng là mã Python."
    },
    {
      ppt: 25, tieu: { vi: "Luyện tập – Bài 3", en: "Exercise 3" },
      giang: [["Exercise three. We use print with a string and an expression, separated by a comma.", "Bài 3. Dùng print với một xâu và một biểu thức, cách nhau dấu phẩy."]],
      hoiGV: [["What is 1 times 3 times 5 times 7?", "1×3×5×7 bằng bao nhiêu?", "105"]],
      meo: "Đã sửa trên trang web: dấu nháy cong trong các lệnh print (và lệnh ví dụ câu 2) → dấu nháy thẳng \"."
    },

    /* ---- Thêm: chạy thử đáp án luyện tập ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "print(10 + 13)\nprint(20 - 7)\nprint(3 * 10 - 16)\nprint(12 / 5 + 13 / 6)" }],
          [{ py: "print(\"1x3x5x7 =\", 1 * 3 * 5 * 7)\nprint(\"Bạn Hoa năm nay 16 tuổi\")\nprint('Bạn tên là \"Nguyễn Việt Anh\"')" }]
        ] }
      ],
      giang: [["Let's run the answers and check. Then try to make your own error and read the error message.", "Cùng chạy đáp án để kiểm tra. Sau đó các em thử cố ý gõ sai và đọc thông báo lỗi."]],
      hoiGV: [["Type 3+*5 and run it. What does Python say?", "Gõ 3+*5 rồi chạy. Python báo gì?", "SyntaxError: invalid syntax"]]
    },

    /* ===== 26–27. Vận dụng ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng 1: xâu nhiều dòng", en: "Application 1: multi-line strings" },
      giang: [
        ["Besides single and double quotes, Python also has triple quotes.", "Ngoài nháy đơn, nháy kép, Python còn có ba dấu nháy."],
        ["With triple quotes, we can press Enter to write a string on many lines.", "Với ba dấu nháy, ta nhấn Enter để viết xâu trên nhiều dòng."]
      ],
      hoiGV: [["What happens when we print a string in triple quotes?", "In xâu trong ba dấu nháy thì được gì?", "The text is printed on several lines, exactly as we typed it."]],
      tu: [["triple quotes", "/ˈtrɪpl kwəʊts/", "ba dấu nháy"], ["line", "/laɪn/", "dòng"]]
    },
    {
      ppt: 27, tieu: { vi: "Vận dụng 2: bảng nhân", en: "Application 2: multiplication table" },
      giang: [["Write a Python program to print a multiplication table on the screen.", "Viết chương trình Python in ra màn hình bảng nhân."]],
      hoiGV: [["How many print commands do we need for the table of 7?", "In bảng nhân 7 cần bao nhiêu lệnh print?", "Ten – one for each line (or one print with a triple-quoted string)."]],
      tu: [["multiplication table", "/ˌmʌltɪplɪˈkeɪʃn ˈteɪbl/", "bảng cửu chương (bảng nhân)"]]
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ py: "print(\"\"\"Không có việc gì khó\nChỉ sợ lòng không bền\nĐào núi và lấp biển\nQuyết chí ắt làm nên\"\"\")" }],
          [{ py: "print(\"7 x 1 =\", 7 * 1)\nprint(\"7 x 2 =\", 7 * 2)\nprint(\"7 x 3 =\", 7 * 3)\n# Em viết tiếp đến 7 x 10" }]
        ] }
      ],
      giang: [["Complete the table of 7 up to 7 times 10, then run it.", "Các em viết tiếp bảng nhân 7 đến 7 × 10 rồi chạy."]],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]],
      meo: "Bài sau (vòng lặp for) sẽ giúp in bảng nhân chỉ bằng 2 dòng lệnh – có thể gợi tò mò cho học sinh."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python.\nMy command 3+*5 gives \"SyntaxError: invalid syntax\".\nExplain the error simply. Do not give me the full answer." },
        { ds: [
          { vi: "Hỏi AI để hiểu lỗi, không chép nguyên đáp án.", en: "Ask AI to understand the error, not to copy the answer." },
          { vi: "Luôn tự chạy lại để kiểm tra: AI có thể trả lời sai.", en: "Always run the code yourself to check: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân vào câu hỏi.", en: "Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can help us learn, but we must think and check by ourselves.", "AI giúp ta học, nhưng ta phải tự suy nghĩ và kiểm tra."],
        ["Ask AI to explain, not to do your homework.", "Nhờ AI giải thích, không nhờ AI làm bài thay."]
      ],
      hoiGV: [["Why should we run the code again after AI answers?", "Vì sao phải tự chạy lại mã sau khi AI trả lời?", "Because AI can make mistakes (AI có thể sai)."]],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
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
            ["programming language", "ngôn ngữ lập trình"],
            ["machine language", "ngôn ngữ máy"],
            ["high-level language", "ngôn ngữ bậc cao"],
            ["compiler", "chương trình dịch"],
            ["syntax", "cú pháp"],
            ["open source", "mã nguồn mở"],
            ["interactive mode", "chế độ gõ lệnh trực tiếp"],
            ["script mode", "chế độ soạn thảo"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “compiler” mean?", "“Compiler” nghĩa là gì?", "A program that translates code into machine language (chương trình dịch)."]],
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
            { cau: { vi: "Máy tính hiểu trực tiếp loại ngôn ngữ nào?", en: "Which language does the computer understand directly?" },
              chon: ["Python", { vi: "Ngôn ngữ máy", en: "Machine language" }, { vi: "Hợp ngữ", en: "Assembly language" }, "C++"], dung: 1,
              dap: { vi: "Ngôn ngữ máy (dãy bit 0 và 1).", en: "Machine language (0s and 1s)." } },
            { cau: { vi: "Kể hai ưu điểm của Python.", en: "Name two advantages of Python." },
              dap: { vi: "Cú pháp đơn giản, mã nguồn mở, thư viện phong phú, môi trường lập trình dễ dùng.", en: "Simple syntax, open source, rich libraries, an easy programming environment." } },
            { cau: { vi: "17 // 5 cho kết quả bao nhiêu?", en: "What is 17 // 5?" },
              chon: ["3.4", "3", "2", "4"], dung: 1,
              dap: { vi: "17 // 5 = 3 (lấy phần nguyên của 3.4).", en: "17 // 5 = 3 (the integer part of 3.4)." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "3.0 có kiểu dữ liệu gì?", en: "What is the data type of 3.0?" },
              chon: ["int", "float", "str", "bool"], dung: 1,
              dap: { vi: "float – có dấu chấm thập phân nên là số thực.", en: "float – it has a decimal point, so it is a real number." } },
            { cau: { vi: "Đọc to lệnh này bằng tiếng Anh: print(\"Hello\")", en: "Read this command aloud in English: print(\"Hello\")" },
              dap: { vi: "“Print, open bracket, quote, Hello, quote, close bracket.” Lệnh in ra màn hình chữ Hello.", en: "“Print, open bracket, quote, Hello, quote, close bracket.” It displays Hello." } },
            { cau: { vi: "Lệnh print(2 ** 4) in ra gì?", en: "What does print(2 ** 4) display?" },
              chon: ["8", "6", "16", "24"], dung: 2,
              dap: { vi: "2 ** 4 = 2 × 2 × 2 × 2 = 16.", en: "2 ** 4 = 2 × 2 × 2 × 2 = 16." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Tệp chương trình Python có phần mở rộng là gì?", en: "What is the file extension of a Python program?" },
              chon: [".docx", ".py", ".exe", ".txt"], dung: 1,
              dap: { vi: ".py, ví dụ Bai1.py", en: ".py, for example Bai1.py" } },
            { cau: { vi: "Viết một xâu kí tự trong Python thế nào?", en: "How do we write a string in Python?" },
              dap: { vi: "Đặt trong cặp dấu nháy: \"…\" hoặc '…'.", en: "Between quotation marks: \"…\" or '…'." } },
            { cau: { vi: "10 % 4 cho kết quả bao nhiêu?", en: "What is 10 % 4?" },
              chon: ["2", "2.5", "0", "6"], dung: 0,
              dap: { vi: "% lấy số dư: 10 chia 4 được 2, dư 2.", en: "% gives the remainder: 10 divided by 4 is 2, remainder 2." } },
            { cau: { vi: "Chế độ nào có dấu nhắc >>>?", en: "Which mode has the prompt >>>?" },
              chon: [{ vi: "Chế độ soạn thảo", en: "Script mode" }, { vi: "Chế độ gõ lệnh trực tiếp", en: "Interactive mode" }, { vi: "Cả hai", en: "Both" }, { vi: "Không chế độ nào", en: "Neither" }], dung: 1,
              dap: { vi: "Chế độ gõ lệnh trực tiếp (interactive mode).", en: "Interactive mode." } }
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
            { vi: "Máy tính hiểu trực tiếp chương trình viết bằng Python.", en: "A computer can directly understand a Python program.", dung: false,
              giai: { vi: "Sai. Chương trình Python phải được dịch sang ngôn ngữ máy.", en: "False. A Python program must be translated into machine language." } },
            { vi: "Ngôn ngữ máy chỉ dùng các bit 0 và 1.", en: "Machine language uses only 0s and 1s.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Python là phần mềm mã nguồn mở, dùng miễn phí.", en: "Python is open source and free to use.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Trong Python, `7 / 2` cho kết quả 3.", en: "In Python, `7 / 2` gives 3.", dung: false,
              giai: { vi: "Sai. 7 / 2 = 3.5; còn 7 // 2 = 3.", en: "False. 7 / 2 = 3.5, but 7 // 2 = 3." } },
            { vi: "Dấu nhắc của chế độ gõ lệnh trực tiếp là `>>>`.", en: "The prompt of interactive mode is `>>>`.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Lệnh `print(\"5 + 3\")` in ra 8.", en: "The command `print(\"5 + 3\")` displays 8.", dung: false,
              giai: { vi: "Sai. \"5 + 3\" là xâu kí tự nên in ra nguyên văn: 5 + 3.", en: "False. \"5 + 3\" is a string, so it displays 5 + 3." } },
            { vi: "`10 % 3` cho kết quả 1.", en: "`10 % 3` gives 1.", dung: true,
              giai: { vi: "Đúng. 10 chia 3 được 3, dư 1.", en: "True. 10 divided by 3 is 3, remainder 1." } },
            { vi: "`\"True\"` (có dấu nháy) thuộc kiểu bool.", en: "`\"True\"` (with quotation marks) is of type bool.", dung: false,
              giai: { vi: "Sai. Có dấu nháy thì là xâu kí tự (str).", en: "False. With quotation marks, it is a string (str)." } }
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
          { vi: "Ngôn ngữ lập trình bậc cao có câu lệnh gần ngôn ngữ tự nhiên, dễ đọc, dễ hiểu.", en: "High-level languages have statements close to natural language: easy to read and understand." },
          { vi: "Python: cú pháp đơn giản, mã nguồn mở, thư viện phong phú.", en: "Python: simple syntax, open source, rich libraries." },
          { vi: "IDLE có 2 chế độ: gõ lệnh trực tiếp (>>>) và soạn thảo (File → New, lưu .py, chạy F5).", en: "IDLE has 2 modes: interactive (>>>) and script (File → New, save as .py, run with F5)." },
          { vi: "Kiểu dữ liệu: int, float, complex, bool, str. Lệnh print in ra màn hình.", en: "Data types: int, float, complex, bool, str. print displays output." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: kết quả của lệnh print(2 ** 3 + 9 // 2) là?", en: "Exit ticket: what does print(2 ** 3 + 9 // 2) display?" },
          chon: [{ vi: "12", en: "12" }, { vi: "12.5", en: "12.5" }, { vi: "10", en: "10" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 0,
          giai: { vi: "2 ** 3 = 8; 9 // 2 = 4; 8 + 4 = 12.", en: "2 ** 3 = 8; 9 // 2 = 4; 8 + 4 = 12." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 2 (bảng nhân 7) và đọc trước Bài 17: Biến và lệnh gán.", en: "Homework: finish Application 2 (table of 7) and read Lesson 17: Variables and assignment." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between / and //?", "/ và // khác nhau thế nào?", "/ gives a real number; // gives the integer part."]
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
              "programming language",
              "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
              "ngôn ngữ lập trình"
            ],
            [
              "high-level",
              "/ˌhaɪ ˈlevl/",
              "bậc cao"
            ],
            [
              "machine language",
              "/məˈʃiːn ˈlæŋɡwɪdʒ/",
              "ngôn ngữ máy"
            ],
            [
              "compiler",
              "/kəmˈpaɪlə(r)/",
              "chương trình dịch"
            ],
            [
              "interactive mode",
              "/ˌɪntərˈæktɪv məʊd/",
              "chế độ gõ lệnh trực tiếp"
            ],
            [
              "script mode",
              "/skrɪpt məʊd/",
              "chế độ soạn chương trình"
            ],
            [
              "data type",
              "/ˈdeɪtə taɪp/",
              "kiểu dữ liệu"
            ],
            [
              "string",
              "/strɪŋ/",
              "xâu kí tự"
            ],
            [
              "operator",
              "/ˈɒpəreɪtə(r)/",
              "phép toán"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "programming language",
        "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
        "ngôn ngữ lập trình"
      ],
      [
        "high-level",
        "/ˌhaɪ ˈlevl/",
        "bậc cao"
      ],
      [
        "machine language",
        "/məˈʃiːn ˈlæŋɡwɪdʒ/",
        "ngôn ngữ máy"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: programming language.",
        "Các em nghe và nhắc lại: programming language."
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
          "vi": "Phiếu từ vựng và Worksheet 16 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 16 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô “Try it” chạy Python trên web và Worksheet 16. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên kiểu dữ liệu.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, the “Try it” in-browser Python cells and Worksheet 16. Beginner classes: Level 1 – only the word list and the data-type names."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "programming language",
          "am": "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
          "nghia": "ngôn ngữ lập trình",
          "cau": "Python is a popular programming language."
        },
        {
          "tu": "high-level",
          "am": "/ˌhaɪ ˈlevl/",
          "nghia": "bậc cao",
          "cau": "High-level languages are close to human language."
        },
        {
          "tu": "machine language",
          "am": "/məˈʃiːn ˈlæŋɡwɪdʒ/",
          "nghia": "ngôn ngữ máy",
          "cau": "Machine language uses only 0s and 1s."
        },
        {
          "tu": "compiler",
          "am": "/kəmˈpaɪlə(r)/",
          "nghia": "chương trình dịch",
          "cau": "A compiler translates a program into machine language."
        },
        {
          "tu": "interactive mode",
          "am": "/ˌɪntərˈæktɪv məʊd/",
          "nghia": "chế độ gõ lệnh trực tiếp",
          "cau": "In interactive mode, Python runs each command at once."
        },
        {
          "tu": "script mode",
          "am": "/skrɪpt məʊd/",
          "nghia": "chế độ soạn chương trình",
          "cau": "In script mode, we save the program in a .py file."
        },
        {
          "tu": "data type",
          "am": "/ˈdeɪtə taɪp/",
          "nghia": "kiểu dữ liệu",
          "cau": "Integer, float, string and Boolean are data types."
        },
        {
          "tu": "string",
          "am": "/strɪŋ/",
          "nghia": "xâu kí tự",
          "cau": "A string is written in quotation marks."
        },
        {
          "tu": "operator",
          "am": "/ˈɒpəreɪtə(r)/",
          "nghia": "phép toán",
          "cau": "// is the integer division operator."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Định nghĩa",
              "en": "Defining"
            },
            "mau": [
              "A programming language is a language for writing programs.",
              "A string is a sequence of characters in quotation marks."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh",
              "en": "Comparing"
            },
            "mau": [
              "Interactive mode runs one command at a time, but script mode runs a whole file.",
              "High-level languages are easier to read than machine language."
            ]
          },
          {
            "chucNang": {
              "vi": "Dự đoán kết quả",
              "en": "Predicting results"
            },
            "mau": [
              "I think 17 // 5 gives 3.",
              "The result is a string because it has quotation marks."
            ]
          },
          {
            "chucNang": {
              "vi": "Hướng dẫn thao tác",
              "en": "Giving instructions"
            },
            "mau": [
              "Open IDLE, choose File > New File and type the program.",
              "Press F5 to run the program."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi dự đoán kết quả lệnh Python, đọc thông báo lỗi tiếng Anh (SyntaxError) và giải thích vì sao lệnh sai.",
          "en": "Students use English when they predict Python results, read English error messages (SyntaxError) and explain why a command is wrong."
        }
      },
      "c4": {
        "content": {
          "vi": "Ngôn ngữ lập trình: máy, hợp ngữ, bậc cao; Python; môi trường lập trình IDLE; hai chế độ; kiểu dữ liệu cơ bản; phép toán; lệnh print().",
          "en": "Programming languages: machine, assembly, high-level; Python; the IDLE environment; two modes; basic data types; operators; print()."
        },
        "communication": {
          "vi": "Định nghĩa, so sánh, dự đoán kết quả, hướng dẫn thao tác.",
          "en": "Define, compare, predict results, give instructions."
        },
        "cognition": {
          "vi": "Dự đoán và kiểm tra kết quả biểu thức; tìm lỗi cú pháp.",
          "en": "Predict and test expressions; find syntax errors."
        },
        "culture": {
          "vi": "Python miễn phí, mã nguồn mở, dùng rộng rãi; dùng AI để học lập trình có trách nhiệm.",
          "en": "Python is free, open source and widely used; use AI responsibly when learning to code."
        }
      },
      "phieu": {
        "tomTat": [
          "A programming language is used to write programs. Machine language uses 0s and 1s; assembly language uses short abbreviations; high-level languages are close to human language and need a compiler or interpreter.",
          "Python is a free, open-source high-level language with simple syntax and many libraries.",
          "IDLE is a Python programming environment with two modes: interactive mode (>>> prompt, one command at a time) and script mode (a .py file, run with F5).",
          "Basic data types: int (integer), float (real number), str (string, in quotation marks), bool (True / False).",
          "Operators: + − * / // (integer division) % (remainder) ** (power). print() shows results on the screen."
        ],
        "viDu": {
          "de": "Predict and check: print(17 // 5, 17 % 5, 2 ** 3)",
          "buoc": [
            "Step 1 – 17 // 5 is integer division: 3.",
            "Step 2 – 17 % 5 is the remainder: 2; 2 ** 3 is 2 to the power 3: 8.",
            "Step 3 – Run it: the screen shows 3 2 8."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "What is the data type of \"10\" (with quotation marks)?",
            "chon": [
              "int",
              "float",
              "str",
              "bool"
            ],
            "dung": 2,
            "dap": "C. str (string)."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "compiler",
                "chương trình dịch"
              ],
              [
                "script mode",
                "chế độ soạn chương trình"
              ],
              [
                "string",
                "xâu kí tự"
              ],
              [
                "operator",
                "phép toán"
              ]
            ],
            "dap": "1 – chương trình dịch; 2 – chế độ soạn chương trình; 3 – xâu kí tự; 4 – phép toán."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "Python is a high-level programming language.",
                "dung": true
              },
              {
                "en": "In interactive mode, you must save the program first.",
                "dung": false
              },
              {
                "en": "10 % 3 gives 1.",
                "dung": true
              },
              {
                "en": "print(\"5\" + 3) gives 8.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: 7 / 2 = ______ ; 7 // 2 = ______ ; 7 % 2 = ______.",
            "dap": "3.5; 3; 1."
          },
          {
            "loai": "giaiThich",
            "de": "Why is Python a good first programming language? Write two English sentences.",
            "dap": "Example: Python has simple syntax that is close to English. It is free and has many libraries."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 16 (Ngôn ngữ lập trình bậc cao và Python)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nêu được khái niệm và phân loại ngôn ngữ lập trình; đặc điểm Python.",
            "en": "Explains and classifies programming languages; describes Python."
          },
          {
            "vi": "Sử dụng được IDLE ở hai chế độ.",
            "en": "Uses IDLE in both modes."
          },
          {
            "vi": "Nhận biết kiểu dữ liệu, tính đúng biểu thức với các phép toán, dùng print().",
            "en": "Recognises data types, evaluates expressions and uses print()."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: high-level, compiler, interactive / script mode, data type, string.",
            "en": "Uses the key words correctly: high-level, compiler, interactive / script mode, data type, string."
          },
          {
            "vi": "Đọc được thông báo lỗi và dự đoán kết quả bằng câu “I think … gives …”.",
            "en": "Reads error messages and predicts results with “I think … gives …”."
          }
        ],
        "exit": [
          {
            "vi": "Viết kết quả của print(2 ** 4, 9 // 2).",
            "en": "Write the output of print(2 ** 4, 9 // 2)."
          },
          {
            "vi": "Nêu một điểm khác nhau giữa chế độ gõ lệnh và chế độ soạn chương trình.",
            "en": "Give one difference between interactive mode and script mode."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, ra lệnh cho máy tính",
          "en": "Warm-up: objectives, key words, crossword, giving orders to a computer"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; thấy cần ngôn ngữ để ra lệnh cho máy.",
          "en": "Know the objectives; meet the key words; see why we need a language to give orders to computers."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; warm-up; outline."
        },
        "sanPham": {
          "vi": "HS nêu được máy tính chỉ hiểu 0 và 1.",
          "en": "Ss say computers only understand 0s and 1s."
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
            "vi": "HS giải ô chữ; trả lời câu khởi động.",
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
          "vi": "Hình thành kiến thức 1: ngôn ngữ lập trình và Python",
          "en": "New knowledge 1: programming languages and Python"
        },
        "slide": [
          7,
          13
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu khái niệm, phân loại ngôn ngữ lập trình; đặc điểm Python.",
          "en": "Explain and classify programming languages; describe Python."
        },
        "noiDung": {
          "vi": "Ngôn ngữ lập trình; ba loại; ngôn ngữ bậc cao; các ngôn ngữ phổ biến; Python; câu hỏi; câu hỏi nhanh 1.",
          "en": "Programming languages; three types; high-level languages; popular languages; Python; question; Quick check 1."
        },
        "sanPham": {
          "vi": "Bảng so sánh ba loại ngôn ngữ.",
          "en": "A table comparing the three types."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 7–11.",
            "en": "T presents slides 7–11.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS so sánh ba loại theo cặp; trả lời câu hỏi (slide 12).",
            "en": "Ss compare the three types in pairs and answer the question (slide 12).",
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
            "vi": "GV chốt: ngôn ngữ bậc cao dễ đọc, cần chương trình dịch.",
            "en": "T concludes: high-level languages are easy to read and need a translator program.",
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
          "vi": "Hình thành kiến thức 2: môi trường lập trình Python",
          "en": "New knowledge 2: the Python programming environment"
        },
        "slide": [
          14,
          20
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Khởi động IDLE; dùng hai chế độ làm việc.",
          "en": "Start IDLE; use both working modes."
        },
        "noiDung": {
          "vi": "Môi trường lập trình; khởi động Python; chế độ gõ lệnh; chế độ soạn chương trình; đáp án; câu hỏi nhanh 2.",
          "en": "Programming environment; starting Python; interactive mode; script mode; answers; Quick check 2."
        },
        "sanPham": {
          "vi": "Lệnh chạy ở chế độ gõ lệnh; tệp .py đầu tiên.",
          "en": "Commands in interactive mode; a first .py file."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 15–18).",
            "en": "T demonstrates (slides 15–18).",
            "noi": [
              [
                "Type a command after >>> and press Enter.",
                "Gõ lệnh sau dấu >>> rồi nhấn Enter."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS mở IDLE, thử hai chế độ.",
            "en": "Ss open IDLE and try both modes.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS so sánh hai chế độ (slide 19); câu hỏi nhanh 2 (slide 20).",
            "en": "Ss compare the two modes (slide 19) and do Quick check 2 (slide 20).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: F5 để chạy chương trình.",
            "en": "T concludes: press F5 to run a program.",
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
          "vi": "Hình thành kiến thức 3: kiểu dữ liệu, phép toán, lệnh print",
          "en": "New knowledge 3: data types, operators, print"
        },
        "slide": [
          21,
          28
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nhận biết kiểu dữ liệu; dùng phép toán và print(); chạy chương trình Bai1.py.",
          "en": "Recognise data types; use operators and print(); run Bai1.py."
        },
        "noiDung": {
          "vi": "Kiểu dữ liệu cơ bản; phép toán; print(); kết quả và kiểu; thử trên web; chương trình Bai1.py.",
          "en": "Basic data types; operators; print(); results and types; try it on the web; the program Bai1.py."
        },
        "sanPham": {
          "vi": "Kết quả các lệnh; Bai1.py chạy đúng.",
          "en": "Command results; Bai1.py runs correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 22–25).",
            "en": "T presents and demonstrates (slides 22–25).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS dự đoán rồi chạy ở ô Try it (slide 26); làm Bai1.py (slide 27–28).",
            "en": "Ss predict, then run in the Try it cell (slide 26) and do Bai1.py (slides 27–28).",
            "noi": [
              [
                "Predict first, then run.",
                "Dự đoán trước rồi mới chạy."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nói: “I think … gives …”, so với kết quả máy.",
            "en": "Ss say “I think … gives …” and compare with the output.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: / chia thường, // chia nguyên, % lấy dư.",
            "en": "T concludes: / divides, // is integer division, % is the remainder.",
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
          29,
          37
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Tìm lỗi, tính biểu thức; in xâu nhiều dòng, bảng cửu chương; dùng AI có trách nhiệm.",
          "en": "Find errors and evaluate expressions; print multi-line strings and a multiplication table; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1–3; chạy đáp án; vận dụng xâu nhiều dòng, bảng cửu chương; thử ngay; dùng AI khi học lập trình.",
          "en": "Exercises 1–3; running the answers; multi-line strings and the multiplication table; try it now; using AI when learning to code."
        },
        "sanPham": {
          "vi": "Lời giải bài tập; chương trình bảng cửu chương.",
          "en": "Exercise solutions; the multiplication-table program."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 29–32), vận dụng (slide 34–36).",
            "en": "T sets the exercises (slides 29–32) and applications (slides 34–36).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm và chạy kiểm tra (slide 33, 36).",
            "en": "Ss solve and run to check (slides 33, 36).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS giải thích lỗi: “It is a syntax error because …”.",
            "en": "Ss explain errors: “It is a syntax error because …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc dùng AI để hỏi giải thích, không chép đáp án (slide 37).",
            "en": "T concludes; use AI to ask for explanations, not to copy answers (slide 37).",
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
          38,
          42
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 16; chuẩn bị Bài 17.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 16; preparing Lesson 17."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 38–40), chiếu tổng kết (slide 41).",
            "en": "T runs the games (slides 38–40) and shows the summary (slide 41).",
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
            "vi": "GV nhận xét, giao Worksheet 16, dặn chuẩn bị Bài 17 (slide 42).",
            "en": "T comments, sets Worksheet 16 and asks Ss to prepare Lesson 17 (slide 42).",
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
