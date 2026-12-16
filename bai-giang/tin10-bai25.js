/* Bài giảng song ngữ – Tin học 10 – Bài 25. Một số lệnh làm việc với xâu kí tự
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   Các xâu ví dụ trong mã (tên người, câu tiếng Việt) giữ nguyên để chỉ số/kết quả không đổi; câu ví dụ có kèm nghĩa trong ngoặc.
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (mỗi dòng một giá trị). */
window.BAI_GIANG = {
  ma: "tin10-bai25",
  pptx: "tin10-bai25/",
  tieuDe: { vi: "Bài 25. Một số lệnh làm việc với xâu kí tự", en: "Lesson 25. Some string commands" },

  dich: {
    "BÀI 25:": "LESSON 25:",
    "MỘT SỐ LỆNH LÀM VIỆC VỚI XÂU KÍ TỰ": "SOME COMMANDS FOR WORKING WITH STRINGS",
    "MỤC TIÊU": "OBJECTIVES",
    "Tìm hiểu một số lệnh thường dùng với xâu kí tự": "Learn some common commands for strings",
    "XÂU CON VÀ LỆNH TÌM VỊ TRÍ XÂU CON 1": "SUBSTRINGS AND FINDING THEIR POSITION 1",
    "MỘT SỐ LỆNH THƯỜNG DÙNG VỚI XÂU KÍ TỰ 2": "SOME COMMON STRING COMMANDS 2",
    "Xâu con": "Substring",
    "“Bước chân trên dải Trường Sơn”": "“Bước chân trên dải Trường Sơn” (Footsteps along the Truong Son range)",
    "Trường Sơn": "Trường Sơn",
    "Xâu con:": "Substring:",
    "Bao gồm một phần hay tất cả các kí tự của xâu mẹ": "Made of some or all of the characters of the parent string",
    "Xâu mẹ": "Parent string",
    "Kiểm tra <xâu 1> là con <xâu 2>:": "Check if <string 1> is a substring of <string 2>:",
    "<xâu 1> in <xâu 2>": "<string 1> in <string 2>",
    "\"Bước chân trên dải Trường Sơn\"": "\"Bước chân trên dải Trường Sơn\" (Footsteps along the Truong Son range)",
    ">>>m = \"Bước chân trên dải Trường Sơn\"": ">>>m = \"Bước chân trên dải Trường Sơn\"",
    ">>>c = \"Trường Sơn\"": ">>>c = \"Trường Sơn\"",
    "m = \"Bước chân trên dải Trường Sơn\"": "m = \"Bước chân trên dải Trường Sơn\"",
    "c = \"Trường Sơn\"": "c = \"Trường Sơn\"",
    "Kiểm tra xâu con": "Checking for a substring",
    "Tìm vị trí đầu tiên của xâu con trong xâu mẹ:": "Find the first position of a substring in the parent string:",
    "<xâu mẹ>.find(<xâu con>) hoặc": "<parent string>.find(<substring>) or",
    "<xâu mẹ>.find(<xâu con>, start)": "<parent string>.find(<substring>, start)",
    ">>>m.find(c) hoặc m.find(c,0)": ">>>m.find(c) or m.find(c,0)",
    "Tìm vị trí xâu con": "Finding the position of a substring",
    "Ví dụ": "Example",
    "1. Biểu thức trên sai vì xâu “010” không nằm trong xâu “001100”": "1. The expression is False because “010” is not inside “001100”",
    "2. Lệnh này trả lại giá trị là:": "2. This command returns:",
    "Lệnh sẽ tìm vị trí xâu “ab” từ vị trí 4. Kết quả: 4 (xâu con “ab” nằm ở vị trí 4 trong xâu mẹ).": "The command looks for “ab” starting from index 4. Result: 4 (the substring “ab” is at index 4 of the parent string).",
    "Lệnh tách một xâu thành các từ - split()": "The command that splits a string into words - split()",
    "\"Tiên học lễ hậu học văn\"": "\"Tiên học lễ hậu học văn\" (First learn good manners, then learn knowledge)",
    "['Tiên', 'học', 'lễ', 'hậu', 'học', 'văn']": "['Tiên', 'học', 'lễ', 'hậu', 'học', 'văn']",
    "Lệnh split() tách một xâu thành các từ và đưa vào danh sách:": "split() splits a string into words and puts them in a list:",
    "<xâu mẹ>.split(\"<kí tự tách>\")": "<parent string>.split(\"<separator>\")",
    "(kí tự tách: dấu cách, dấu phẩy, …)": "(separator: a space, a comma, …)",
    "Lệnh nối danh sách gồm các từ thành một xâu – join()": "The command that joins a list of words into one string – join()",
    "Lệnh join() nối các phần tử của một danh sách thành một xâu:": "join() joins the elements of a list into one string:",
    "\"kí tự nối\".join(<danh sách>)": "\"joining character\".join(<list>)",
    "(kí tự nối: dấu cách, dấu phẩy, …)": "(joining character: a space, a comma, …)",
    "- Dùng lệnh split() tách xâu thành các từ và đưa vào một danh sách:": "- Use split() to split the string into words and put them in a list:",
    "- Dùng lệnh join() nối các phần tử của danh sách trên bởi dấu cách:": "- Use join() to join the elements of that list with a space:",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "Bạn đã nhập 6 số": "You entered 6 numbers",
    "s=\"Chúc mừng năm mới\"": "s=\"Chúc mừng năm mới\" (Happy New Year)",
    "sline=['Chúc', 'mừng', 'năm', 'mới']": "sline=['Chúc', 'mừng', 'năm', 'mới']",
    "skq=\"Chúc mừng năm mới\"": "skq=\"Chúc mừng năm mới\"",
    "Nguyễn Văn": "Nguyễn Văn",
    "Hương": "Hương",
    "Trần Văn": "Trần Văn",
    "Lê Thị": "Lê Thị",
    "Phan Tố": "Phan Tố",
    "s=\"Nguyễn Hữu Minh Khôi\"": "s=\"Nguyễn Hữu Minh Khôi\"",
    "sline=['Nguyễn','Hữu','Minh','Khôi']": "sline=['Nguyễn','Hữu','Minh','Khôi']",
    "m=4-1=3, sline[m]=sline[3]='Khôi'": "m=4-1=3, sline[m]=sline[3]='Khôi'",
    "ten=['Khôi']": "ten=['Khôi']",
    "sline=['Nguyễn','Hữu','Minh']": "sline=['Nguyễn','Hữu','Minh']",
    "hodem=['Nguyễn Hữu Minh']": "hodem=['Nguyễn Hữu Minh']",
    "Khôi Nguyễn Hữu Minh": "Khôi Nguyễn Hữu Minh",
    "LUYỆN TẬP": "EXERCISES",
    "1. Chương trình:": "1. Program:",
    "2. Chương trình:": "2. Program:",
    "S=input(\"Nhập các số cách nhau bởi dấu cách: \")": "S=input(\"Enter numbers separated by spaces: \")",
    "s=input(\"Nhập họ tên: \")": "s=input(\"Enter your full name: \")",
    "print(\"Tên: \", A[len(A)-1])": "print(\"Given name: \", A[len(A)-1])",
    "print(\"Họ đệm: \", \" \".join(A))": "print(\"Family and middle name: \", \" \".join(A))",
    "s=\"Lê Văn Nhật Minh\"": "s=\"Lê Văn Nhật Minh\"",
    "A=['Lê', 'Văn', 'Nhật', 'Minh']": "A=['Lê', 'Văn', 'Nhật', 'Minh']",
    "Tên: Minh": "Given name: Minh",
    "A= ['Lê', 'Văn', 'Nhật']": "A= ['Lê', 'Văn', 'Nhật']",
    "Họ đệm: Lê Văn Nhật": "Family and middle name: Lê Văn Nhật",
    /* hai dòng này trên slide bắt đầu bằng mũi tên Symbol (U+F0E0) không có dấu cách */
    "Tên: Minh": "→ Given name: Minh",
    "Họ đệm: Lê Văn Nhật": "→ Family and middle name: Lê Văn Nhật",
    "s=input(\"Nhập hai số tự nhiên: \")": "s=input(\"Enter two natural numbers: \")",
    "print(\"ƯCLN của a và b là: \", a)": "print(\"The GCD of a and b is: \", a)",
    "VẬN DỤNG": "APPLICATION",
    "n=int(input(\"Nhập số học sinh trong lớp: \"))": "n=int(input(\"Enter the number of students in the class: \"))",
    "hoten=input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")": "hoten=input(\"Enter the full name of student \" + str(i+1) + \": \")",
    "s=input(\"Nhập một tên bất kì: \")": "s=input(\"Enter any given name: \")",
    "print(\"Số bạn trong lớp có cùng tên đó là: \", c)": "print(\"The number of students with that name is: \", c)"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 25: some commands for working with strings.", "Hôm nay chúng ta học Bài 25: Một số lệnh làm việc với xâu kí tự."],
        ["A string is a sequence of characters, like a name or a sentence. Python has special commands to search, split and join strings.", "Xâu là dãy các kí tự, như một cái tên hay một câu. Python có các lệnh riêng để tìm, tách và nối xâu."]
      ],
      lenh: [
        ["Open your textbooks to page 123, please.", "Các em mở sách trang 123."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["string", "/strɪŋ/", "xâu kí tự"], ["character", "/ˈkærəktə(r)/", "kí tự"], ["command", "/kəˈmɑːnd/", "lệnh"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objective of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will learn some common commands for strings: in, find(), split() and join().", "Ta sẽ học một số lệnh thường dùng với xâu: in, find(), split() và join()."],
        ["At the end of the lesson, you can use them to solve real problems with names and numbers.", "Cuối bài, các em dùng được chúng để giải các bài toán thực tế với họ tên và dãy số."]
      ],
      hoiGV: [["Who can read the objective aloud?", "Em nào đọc to mục tiêu?", "Learn some common commands for strings."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["common", "/ˈkɒmən/", "thường dùng, phổ biến"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "STRING",
          hang: [
            { dap: "LIST", vt: 2, goiY: { vi: "Kiểu dữ liệu chứa nhiều phần tử trong cặp ngoặc vuông, ví dụ [1, 2, 3].", en: "A data type with many elements in square brackets, for example [1, 2, 3]." } },
            { dap: "TRUE", vt: 0, goiY: { vi: "Giá trị lôgic “đúng”, ví dụ kết quả của 5 > 3.", en: "The Boolean value that means “correct”, for example the result of 5 > 3." } },
            { dap: "PRINT", vt: 1, goiY: { vi: "Lệnh đưa thông tin ra màn hình.", en: "The command that shows information on the screen." } },
            { dap: "INDEX", vt: 0, goiY: { vi: "Số thứ tự của một phần tử, bắt đầu từ 0. Trong A[2] thì 2 là …", en: "The position number of an element, starting from 0. In A[2], 2 is the …" } },
            { dap: "LEN", vt: 2, goiY: { vi: "Lệnh trả lại độ dài của xâu hoặc danh sách.", en: "The command that gives the length of a string or a list." } },
            { dap: "RANGE", vt: 3, goiY: { vi: "Lệnh tạo vùng giá trị cho vòng lặp for.", en: "The command that creates a range of values for a for loop." } }
          ],
          loiKet: { vi: "STRING – xâu kí tự! Hôm nay ta học các lệnh tìm, tách và nối xâu.", en: "STRING! Today we learn commands to search, split and join strings." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lessons 20 to 24: lists, loops and strings.", "Các hàng ngang là từ của Bài 20 đến Bài 24: danh sách, vòng lặp và xâu."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "I-N-D-E-X…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "STRING – a sequence of characters (xâu kí tự)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại Bài 20–24 (range, print, True, danh sách, chỉ số, len) và dẫn vào bài: từ khóa STRING (xâu kí tự). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ---- Thêm: khởi động SGK ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: Tìm “Trường Sơn”", en: "Warm-up: Find “Trường Sơn”" },
      khoi: [
        { p: { vi: "Công cụ tìm kiếm trên Internet hay lệnh tìm kiếm (Ctrl+F) trong soạn thảo văn bản đều dựa trên bài toán tìm xâu con.", en: "Internet search engines and the Find command (Ctrl+F) in a word processor are both based on the problem of finding a substring." } },
        { ds: [
          { vi: "Cho xâu c = \"Trường Sơn\" và xâu m = \"Bước chân trên dải Trường Sơn\".", en: "Let c = \"Trường Sơn\" and m = \"Bước chân trên dải Trường Sơn\"." },
          { vi: "Xâu c có là xâu con của xâu m không?", en: "Is c a substring of m?" },
          { vi: "Nếu có, xâu c bắt đầu ở vị trí (chỉ số) nào trong xâu m?", en: "If yes, at which position (index) does c start in m?" }
        ] }
      ],
      giang: [
        ["When you press Ctrl+F and type a word, the computer finds that word in the text. This is the substring problem.", "Khi em nhấn Ctrl+F và gõ một từ, máy tìm từ đó trong văn bản. Đó là bài toán tìm xâu con."],
        ["Look at the two strings. Is c inside m? Where does it start? Remember: the first index is 0.", "Nhìn hai xâu. c có nằm trong m không? Bắt đầu ở đâu? Nhớ rằng chỉ số đầu tiên là 0."]
      ],
      hoiGV: [
        ["Is “Trường Sơn” inside “Bước chân trên dải Trường Sơn”?", "“Trường Sơn” có nằm trong “Bước chân trên dải Trường Sơn” không?", "Yes, it is (có)."],
        ["Count the characters, including spaces. At which index does “Trường” start?", "Đếm các kí tự, kể cả dấu cách. “Trường” bắt đầu ở chỉ số nào?", "19"]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["substring", "/ˈsʌbstrɪŋ/", "xâu con"], ["search", "/sɜːtʃ/", "tìm kiếm"], ["position", "/pəˈzɪʃn/", "vị trí"]],
      meo: "Đây là phần Khởi động của SGK (tr. 123). Câu trả lời được kiểm tra ngay ở slide 5–6 (c in m → True; m.find(c) → 19). Có thể bỏ qua nếu thiếu thời gian."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: substrings and the command to find a substring. Part two: some common string commands, split and join.", "Phần 1: xâu con và lệnh tìm vị trí xâu con. Phần 2: một số lệnh thường dùng với xâu, split và join."]
      ],
      tu: [["substring", "/ˈsʌbstrɪŋ/", "xâu con"], ["split", "/splɪt/", "tách"], ["join", "/dʒɔɪn/", "nối"]]
    },

    /* ===== 4. Xâu con ===== */
    {
      ppt: 4, tieu: { vi: "Xâu con và xâu mẹ", en: "Substring and parent string" },
      giang: [
        ["Look at the sentence “Bước chân trên dải Trường Sơn”. We call it the parent string.", "Nhìn câu “Bước chân trên dải Trường Sơn”. Ta gọi nó là xâu mẹ."],
        ["“Trường Sơn” is a part of it, so it is a substring.", "“Trường Sơn” là một phần của nó nên là xâu con."],
        ["A substring is made of some or all of the characters of the parent string, next to each other and in the same order.", "Xâu con gồm một phần hay tất cả các kí tự của xâu mẹ, liền nhau và đúng thứ tự."]
      ],
      hoiGV: [
        ["Is “chân trên” a substring of this sentence?", "“chân trên” có là xâu con của câu này không?", "Yes (có)."],
        ["Is “Sơn Trường” a substring?", "“Sơn Trường” có là xâu con không?", "No – the order is different (không, sai thứ tự)."],
        ["Is the whole sentence a substring of itself?", "Cả câu có là xâu con của chính nó không?", "Yes – “all of the characters” (có, gồm tất cả các kí tự)."]
      ],
      tu: [["parent string", "/ˈpeərənt strɪŋ/", "xâu mẹ"], ["part", "/pɑːt/", "một phần"], ["order", "/ˈɔːdə(r)/", "thứ tự"]],
      meo: "Nhấn mạnh: các kí tự của xâu con phải LIỀN NHAU và đúng thứ tự trong xâu mẹ (SGK không nói rõ ý “liền nhau”, nhưng toán tử in kiểm tra đúng như vậy)."
    },

    /* ===== 5. Toán tử in ===== */
    {
      ppt: 5, tieu: { vi: "Kiểm tra xâu con bằng toán tử in", en: "Checking a substring with in" },
      giang: [
        ["To check if string 1 is inside string 2, we write: string 1 in string 2.", "Để kiểm tra xâu 1 có nằm trong xâu 2 không, ta viết: <xâu 1> in <xâu 2>."],
        ["The answer is a Boolean value: True if it is inside, False if it is not.", "Kết quả là giá trị lôgic: True nếu nằm trong, False nếu không."],
        ["Here, c in m gives True: “Trường Sơn” is a substring of m.", "Ở đây c in m cho True: “Trường Sơn” là xâu con của m."]
      ],
      hoiGV: [
        ["What does \"abc\" in \"123abc\" give?", "\"abc\" in \"123abc\" cho kết quả gì?", "True"],
        ["What does \"010\" in \"1101\" give?", "\"010\" in \"1101\" cho kết quả gì?", "False"],
        ["What does m in c give?", "m in c cho kết quả gì?", "False – the long string is not inside the short one (xâu dài không nằm trong xâu ngắn)."]
      ],
      tu: [["operator", "/ˈɒpəreɪtə(r)/", "toán tử"], ["Boolean value", "/ˈbuːliən ˈvæljuː/", "giá trị lôgic"], ["inside", "/ɪnˈsaɪd/", "nằm trong"]],
      meo: "Đã sửa trên trang web: dấu nháy cong “…” (PowerPoint tự đổi) của các xâu → nháy thẳng \"…\" như khi gõ Python (cả ở slide 6). Toán tử in phân biệt chữ hoa/thường: \"trường\" in m → False."
    },

    /* ===== 6. Lệnh find() ===== */
    {
      ppt: 6, tieu: { vi: "Tìm vị trí xâu con bằng find()", en: "Finding a substring with find()" },
      giang: [
        ["To find where a substring starts, we use the find command: parent string dot find, substring in brackets.", "Để tìm xâu con bắt đầu ở đâu, ta dùng lệnh find: <xâu mẹ>.find(<xâu con>)."],
        ["find returns the first index of the substring. The indexes start at 0, and spaces are counted too. Here the answer is 19.", "find trả lại chỉ số đầu tiên của xâu con. Chỉ số bắt đầu từ 0 và dấu cách cũng được đếm. Ở đây kết quả là 19."],
        ["We can add start: find(c, start) begins searching at index start. If the substring is not found, find returns minus 1.", "Có thể thêm start: find(c, start) bắt đầu tìm từ chỉ số start. Nếu không tìm thấy, find trả lại −1."]
      ],
      hoiGV: [
        ["Why do m.find(c) and m.find(c, 0) give the same result?", "Vì sao m.find(c) và m.find(c, 0) cho cùng kết quả?", "Because the search starts at index 0 by default (mặc định bắt đầu tìm từ 0)."],
        ["What is m.find(\"Sơn\")?", "m.find(\"Sơn\") bằng bao nhiêu?", "26"],
        ["What is m.find(\"Hà Nội\")?", "m.find(\"Hà Nội\") bằng bao nhiêu?", "-1 – not found (không tìm thấy)."]
      ],
      lenh: [["Count the characters with me: zero, one, two…", "Đếm kí tự cùng thầy/cô: không, một, hai…"]],
      tu: [["find", "/faɪnd/", "tìm"], ["index", "/ˈɪndeks/", "chỉ số"], ["return", "/rɪˈtɜːn/", "trả lại"], ["method", "/ˈmeθəd/", "phương thức"], ["not found", "/nɒt faʊnd/", "không tìm thấy"]],
      meo: "Kết quả 19 đã kiểm tra đúng (dãy chỉ số 0–28 trên slide khớp với 29 kí tự). SGK gọi <xâu>.<lệnh> là “phương thức” – có thể nói thêm. Lưu ý: chỉ số đúng khi xâu gõ bằng Unicode dựng sẵn (mỗi chữ có dấu là 1 kí tự). find(c, start) vẫn trả lại chỉ số tính từ đầu xâu mẹ."
    },

    /* ===== 7. Video ví dụ ===== */
    {
      ppt: 7, tieu: { vi: "Ví dụ: in và find() (làm mẫu)", en: "Example: in and find() (demo)" },
      giang: [
        ["Watch me on the computer. The commands in and find are typed in Python.", "Các em xem thầy/cô làm mẫu trên máy: các lệnh in và find được gõ trong Python."],
        ["Look at the result of each command. Which ones give True or False? Which ones give a number?", "Quan sát kết quả từng lệnh. Lệnh nào cho True/False? Lệnh nào cho một số?"]
      ],
      hoiGV: [["What kind of value does find() give?", "find() cho giá trị kiểu gì?", "An integer – an index, or -1 (số nguyên: chỉ số hoặc −1)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: in và find()", en: "Try it: in and find()" },
      khoi: [
        { p: { vi: "Đoán kết quả trước, rồi bấm ▶ Chạy để kiểm tra.", en: "Guess the results first, then click ▶ Chạy (Run) to check." } },
        { cot: [
          [{ py: "m = \"Bước chân trên dải Trường Sơn\"\nc = \"Trường Sơn\"\nprint(c in m)\nprint(m.find(c))\nprint(m.find(\"Sơn\"))\nprint(m.find(\"Hà Nội\"))" }],
          [{ py: "s = \"ab bc cd 123 456 00\"\nprint(s.find(\"b\"))\nprint(s.find(\"12\"))\nprint(s.find(\"AB\"))\nprint(\"010\" in \"001100\")\nprint(\"ababababab\".find(\"ab\", 4))" }]
        ] },
        { ghiNho: [
          { vi: "Để tìm một xâu trong một xâu khác có thể dùng toán tử in hoặc lệnh find(). Lệnh find() trả về vị trí của xâu con trong xâu mẹ (không thấy thì trả về -1).", en: "To find a string inside another string, use the in operator or find(). find() returns the position of the substring in the parent string (-1 if it is not found)." }
        ] }
      ],
      giang: [
        ["Let's run the code. The left cell checks the warm-up question: True and 19.", "Cùng chạy mã. Ô bên trái kiểm tra câu khởi động: True và 19."],
        ["The right cell is the textbook example: 1, 9 and minus 1.", "Ô bên phải là ví dụ trong SGK: 1, 9 và −1."]
      ],
      hoiGV: [
        ["Why does s.find(\"AB\") give -1?", "Vì sao s.find(\"AB\") cho −1?", "Python is case-sensitive: “AB” is not “ab” (phân biệt chữ hoa, chữ thường)."],
        ["Change the 4 to 5 in the last line. What is the result?", "Đổi số 4 thành 5 ở dòng cuối. Kết quả là gì?", "6 – the next “ab” after index 5 (lần xuất hiện tiếp theo)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      tu: [["case-sensitive", "/ˈkeɪs ˌsensətɪv/", "phân biệt chữ hoa – thường"]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ===== 8. Câu hỏi ===== */
    {
      ppt: 8, tieu: { vi: "Câu hỏi: in và find(start)", en: "Questions: in and find(start)" },
      giang: [
        ["Question 1: is \"010\" in \"001100\" true or false? It is false: the string \"001100\" has no part \"010\".", "Câu 1: \"010\" in \"001100\" đúng hay sai? Sai: xâu \"001100\" không có đoạn \"010\"."],
        ["Question 2: \"ababababab\".find(\"ab\", 4). The command looks for \"ab\" from index 4.", "Câu 2: \"ababababab\".find(\"ab\", 4). Lệnh tìm \"ab\" bắt đầu từ chỉ số 4."],
        ["There is an \"ab\" right at index 4, so the result is 4.", "Ngay tại chỉ số 4 có \"ab\", nên kết quả là 4."]
      ],
      hoiGV: [
        ["List all the parts of length 3 in \"001100\".", "Liệt kê các đoạn dài 3 kí tự trong \"001100\".", "001, 011, 110, 100 – no 010."],
        ["What does \"ababababab\".find(\"ab\", 5) give?", "\"ababababab\".find(\"ab\", 5) cho kết quả gì?", "6"],
        ["What does \"ababababab\".find(\"ab\", 9) give?", "\"ababababab\".find(\"ab\", 9) cho kết quả gì?", "-1 – only “b” is left (chỉ còn “b”)."]
      ],
      tu: [["expression", "/ɪkˈspreʃn/", "biểu thức"], ["result", "/rɪˈzʌlt/", "kết quả"], ["length", "/leŋθ/", "độ dài"]],
      meo: "Đáp án trên slide khớp SGK: 1) False; 2) 4. Các vị trí của \"ab\" là 0, 2, 4, 6, 8."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "\"Python\".find(\"th\") trả lại giá trị nào?", en: "What does \"Python\".find(\"th\") return?" },
          chon: [{ vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "3", en: "3" }, { vi: "-1", en: "-1" }],
          dung: 1,
          giai: { vi: "P = 0, y = 1, t = 2: \"th\" bắt đầu ở chỉ số 2.", en: "P = 0, y = 1, t = 2: \"th\" starts at index 2." }
        } },
        { hoi: {
          cau: { vi: "Biểu thức \"hoc\" in \"Tin hoc 10\" có giá trị gì?", en: "What is the value of \"hoc\" in \"Tin hoc 10\"?" },
          chon: [{ vi: "True", en: "True" }, { vi: "False", en: "False" }, { vi: "4", en: "4" }, { vi: "-1", en: "-1" }],
          dung: 0,
          giai: { vi: "Toán tử in trả lại True/False; \"hoc\" có trong xâu nên là True.", en: "The in operator returns True or False; \"hoc\" is in the string, so it is True." }
        } },
        { hoi: {
          cau: { vi: "\"abc\".find(\"d\") trả lại giá trị nào?", en: "What does \"abc\".find(\"d\") return?" },
          chon: [{ vi: "0", en: "0" }, { vi: "3", en: "3" }, { vi: "-1", en: "-1" }, { vi: "False", en: "False" }],
          dung: 2,
          giai: { vi: "Không tìm thấy thì find() trả về -1 (không phải False).", en: "If it is not found, find() returns -1 (not False)." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 9. Chuyển sang phần 2 ===== */
    {
      ppt: 9, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: some common string commands, split and join.", "Bây giờ chúng ta chuyển sang phần 2: một số lệnh thường dùng với xâu, split và join."]]
    },

    /* ===== 10. split() ===== */
    {
      ppt: 10, tieu: { vi: "Lệnh split(): tách xâu thành danh sách", en: "split(): splitting a string into a list" },
      giang: [
        ["The split command splits a string into words and puts them in a list.", "Lệnh split tách một xâu thành các từ và đưa vào một danh sách."],
        ["By default, the separator is a space. “Tiên học lễ hậu học văn” becomes a list of six words.", "Mặc định kí tự tách là dấu cách. “Tiên học lễ hậu học văn” thành danh sách sáu từ."],
        ["We can choose another separator, for example a comma: st.split(\",\").", "Có thể chọn kí tự tách khác, ví dụ dấu phẩy: st.split(\",\")."]
      ],
      hoiGV: [
        ["How many elements are in the list?", "Danh sách có bao nhiêu phần tử?", "Six (sáu)."],
        ["What is \"0,1,2,10\".split(\",\")?", "\"0,1,2,10\".split(\",\") cho kết quả gì?", "['0', '1', '2', '10'] – a list of strings (danh sách các xâu)."],
        ["Are the elements numbers or strings?", "Các phần tử là số hay xâu?", "Strings – we need int() to change them to numbers (là xâu, phải dùng int() để đổi sang số)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."], ["Copy the syntax into your notebook.", "Các em chép cú pháp vào vở."]],
      tu: [["split", "/splɪt/", "tách"], ["separator", "/ˈsepəreɪtə(r)/", "kí tự tách, dấu phân cách"], ["list", "/lɪst/", "danh sách"], ["element", "/ˈelɪmənt/", "phần tử"], ["comma", "/ˈkɒmə/", "dấu phẩy"]],
      meo: "Đã sửa trên trang web: split(“<kí tự tách>”) và các xâu ví dụ dùng nháy cong → nháy thẳng (cả ở slide 11). Điểm SGK không nói: split() KHÔNG có đối số bỏ qua mọi dấu cách liên tiếp (cơ sở của Nhiệm vụ 2), còn split(\" \") thì tạo ra các xâu rỗng ''. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 11. join() ===== */
    {
      ppt: 11, tieu: { vi: "Lệnh join(): nối danh sách thành xâu", en: "join(): joining a list into a string" },
      giang: [
        ["The join command does the opposite of split. It joins the elements of a list into one string.", "Lệnh join làm ngược lại split: nối các phần tử của danh sách thành một xâu."],
        ["We write the joining character first, then dot join, then the list in brackets: \" \".join(A).", "Viết kí tự nối trước, rồi .join, rồi danh sách trong ngoặc: \" \".join(A)."],
        ["Note: the elements of the list must be strings.", "Lưu ý: các phần tử của danh sách phải là xâu."]
      ],
      hoiGV: [
        ["What does \"-\".join([\"a\", \"b\", \"c\"]) give?", "\"-\".join([\"a\", \"b\", \"c\"]) cho kết quả gì?", "'a-b-c'"],
        ["What is the opposite of split?", "Lệnh nào ngược với split?", "join"],
        ["What happens with \",\".join([1, 2, 3])?", "\",\".join([1, 2, 3]) thì sao?", "An error (TypeError) – the elements are numbers, not strings (lỗi vì phần tử là số)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["join", "/dʒɔɪn/", "nối"], ["opposite", "/ˈɒpəzɪt/", "ngược lại"], ["joining character", "/ˈdʒɔɪnɪŋ ˈkærəktə(r)/", "kí tự nối"]],
      meo: "SGK: join() có tác dụng ngược với split(). Nhấn mạnh thứ tự viết: \"kí tự nối\".join(danh sách) – học sinh hay viết nhầm A.join(\" \"). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: split() và join()", en: "Try it: split() and join()" },
      khoi: [
        { cot: [
          [{ py: "s = \"Tiên học lễ hậu học văn\"\nA = s.split()\nprint(A)\nprint(len(A))\nprint(\" \".join(A))\nst = \"0,1,2,3,4,5,6,10\"\nB = st.split(\",\")\nprint(B)\nprint(\"-\".join(B))" }],
          [{ py: "t = \"Hôm   nay  trời đẹp\"\nprint(t.split())\nprint(t.split(\" \"))\nprint(\" \".join(t.split()))" }]
        ] }
      ],
      giang: [
        ["Run the left cell. split makes a list, join makes a string again.", "Chạy ô bên trái: split tạo danh sách, join nối lại thành xâu."],
        ["In the right cell, the string has many spaces. Compare split() and split(\" \").", "Ở ô bên phải, xâu có nhiều dấu cách. So sánh split() và split(\" \")."]
      ],
      hoiGV: [
        ["What is the difference between split() and split(\" \")?", "split() và split(\" \") khác nhau thế nào?", "split() skips extra spaces; split(\" \") gives empty strings '' (split() bỏ qua dấu cách thừa, split(\" \") tạo xâu rỗng)."],
        ["What does the last line of the right cell print?", "Dòng cuối ô bên phải in ra gì?", "Hôm nay trời đẹp – only one space between words (mỗi từ cách một dấu cách)."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      tu: [["empty string", "/ˈempti strɪŋ/", "xâu rỗng"], ["space", "/speɪs/", "dấu cách"]],
      meo: "Ô bên phải chuẩn bị cho Nhiệm vụ 2 (xóa dấu cách thừa)."
    },

    /* ===== 12. Câu hỏi tr. 125 ===== */
    {
      ppt: 12, tieu: { vi: "Câu hỏi: thay dấu phẩy bằng dấu cách", en: "Question: replace commas with spaces" },
      giang: [
        ["Question: in the string \"gà,vịt,chó,lợn,ngựa,cá\", how can we replace the commas with spaces?", "Câu hỏi: trong xâu \"gà,vịt,chó,lợn,ngựa,cá\", làm thế nào thay dấu phẩy bằng dấu cách?"],
        ["Step 1: split the string with a comma: A = s.split(\",\").", "Bước 1: tách xâu bằng dấu phẩy: A = s.split(\",\")."],
        ["Step 2: join the list with a space: s = \" \".join(A). The result is \"gà vịt chó lợn ngựa cá\".", "Bước 2: nối danh sách bằng dấu cách: s = \" \".join(A). Kết quả \"gà vịt chó lợn ngựa cá\"."]
      ],
      hoiGV: [
        ["What is in list A after step 1?", "Sau bước 1, danh sách A gồm gì?", "['gà', 'vịt', 'chó', 'lợn', 'ngựa', 'cá']"],
        ["How do we join with a dash instead?", "Muốn nối bằng dấu gạch ngang thì viết thế nào?", "\"-\".join(A)"]
      ],
      tu: [["replace", "/rɪˈpleɪs/", "thay thế"], ["step", "/step/", "bước"], ["dash", "/dæʃ/", "dấu gạch ngang"]],
      meo: "Đã sửa trên trang web: A = s.split(“,”) → A = s.split(\",\") (nháy thẳng) và s = '' ''.join(A) → s = \" \".join(A). Dòng cũ gõ bằng HAI cặp dấu nháy đơn ('' ''): Python hiểu là hai xâu rỗng ghép lại (= '') nên kết quả là \"gàvịtchólợnngựacá\" (không có dấu cách). Ảnh chụp IDLE bên dưới trên slide vốn đã đúng."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "\"a,b,c\".split(\",\") cho kết quả nào?", en: "What does \"a,b,c\".split(\",\") give?" },
          chon: [{ vi: "['a,b,c']", en: "['a,b,c']" }, { vi: "['a', 'b', 'c']", en: "['a', 'b', 'c']" }, { vi: "'a b c'", en: "'a b c'" }, { vi: "['a', ',', 'b', ',', 'c']", en: "['a', ',', 'b', ',', 'c']" }],
          dung: 1,
          giai: { vi: "Tách tại mỗi dấu phẩy, dấu phẩy không nằm trong kết quả.", en: "It splits at each comma; the commas are not in the result." }
        } },
        { hoi: {
          cau: { vi: "Lệnh nào nối danh sách A = ['1', '2', '3'] thành xâu '1+2+3'?", en: "Which command joins A = ['1', '2', '3'] into the string '1+2+3'?" },
          chon: [{ vi: "A.join(\"+\")", en: "A.join(\"+\")" }, { vi: "\"+\".split(A)", en: "\"+\".split(A)" }, { vi: "\"+\".join(A)", en: "\"+\".join(A)" }, { vi: "join(A, \"+\")", en: "join(A, \"+\")" }],
          dung: 2,
          giai: { vi: "Cú pháp: \"kí tự nối\".join(<danh sách>).", en: "The syntax is: \"joining character\".join(<list>)." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 13. Thực hành ===== */
    {
      ppt: 13, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [
        ["Now it's time for hands-on practice. Turn on your computers and open Python IDLE.", "Bây giờ là phần thực hành. Các em bật máy và mở Python IDLE."],
        ["We have three tasks with strings: numbers, spaces and names.", "Có ba nhiệm vụ với xâu: dãy số, dấu cách và họ tên."]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Open a new file: File, New File.", "Mở tệp mới: File, New File."]],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 14. Nhiệm vụ 1 ===== */
    {
      ppt: 14, tieu: { vi: "Nhiệm vụ 1: nhập nhiều số trên một dòng", en: "Task 1: enter many numbers on one line" },
      giang: [
        ["Task 1: enter many integers on one line, separated by spaces. Then print how many numbers you entered, and print them on one line.", "Nhiệm vụ 1: nhập nhiều số nguyên trên một dòng, cách nhau bởi dấu cách. In số lượng số đã nhập và in các số trên một hàng."],
        ["The input is one string. split() makes a list of strings: '10', '54', '-27'…", "Dữ liệu nhập là một xâu. split() tạo danh sách các xâu: '10', '54', '-27'…"],
        ["len gives the count: 6. Then int() changes each element into a number and we append it to nline.", "len cho số lượng: 6. Rồi int() đổi từng phần tử thành số và append vào nline."]
      ],
      hoiGV: [
        ["What is the type of the elements of sline?", "Các phần tử của sline có kiểu gì?", "Strings (xâu kí tự)."],
        ["Why do we need int(x)?", "Vì sao cần int(x)?", "To change a string into a number so we can calculate (đổi xâu thành số để tính toán)."],
        ["If we enter \"5 8 13\", what is n?", "Nếu nhập \"5 8 13\" thì n bằng mấy?", "3"]
      ],
      lenh: [["Type the program and save it as Bai25_1.py.", "Gõ chương trình và lưu với tên Bai25_1.py."], ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      tu: [["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["separated by", "/ˈsepəreɪtɪd baɪ/", "cách nhau bởi"], ["append", "/əˈpend/", "thêm vào cuối"], ["convert", "/kənˈvɜːt/", "chuyển đổi"]],
      meo: "Chương trình SGK in “Bạn đã nhập 6 số.” (có dấu chấm) – slide ghi không có dấu chấm, không ảnh hưởng. Dòng các số in cuối có dấu cách thừa và không xuống dòng."
    },

    /* ===== 15. Video Nhiệm vụ 1 ===== */
    {
      ppt: 15, tieu: { vi: "Nhiệm vụ 1 (làm mẫu)", en: "Task 1 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Task 1 is typed, saved and run.", "Các em xem thầy/cô làm mẫu trên máy: chương trình Nhiệm vụ 1 được gõ, lưu và chạy."],
        ["Enter the numbers 10 54 -27 9 32 -11. The program says you entered 6 numbers.", "Nhập 10 54 -27 9 32 -11. Chương trình báo đã nhập 6 số."]
      ],
      hoiGV: [["What do we see after we press Enter?", "Nhấn Enter thì màn hình hiện gì?", "Bạn đã nhập 6 số. 10 54 -27 9 32 -11"]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 16. Nhiệm vụ 2 ===== */
    {
      ppt: 16, tieu: { vi: "Nhiệm vụ 2: xóa dấu cách thừa", en: "Task 2: remove extra spaces" },
      giang: [
        ["Task 2: enter a string that may have many spaces between words. Change it so there is only one space between words.", "Nhiệm vụ 2: nhập một xâu có thể có nhiều dấu cách giữa các từ. Sửa lại để giữa các từ chỉ có một dấu cách."],
        ["Idea: split() makes a list of single words and skips all extra spaces.", "Ý tưởng: split() tạo danh sách các từ đơn và bỏ qua mọi dấu cách thừa."],
        ["Then \" \".join puts the words back together with exactly one space.", "Rồi \" \".join nối các từ lại với đúng một dấu cách."]
      ],
      hoiGV: [
        ["Which commands do we use?", "Ta dùng những lệnh nào?", "split() and join()."],
        ["Can we use split(\" \") here?", "Ở đây có dùng split(\" \") được không?", "No – split(\" \") keeps empty strings, so the extra spaces come back (không, vì tạo xâu rỗng nên dấu cách thừa vẫn còn)."]
      ],
      lenh: [["Save it as Bai25_2.py.", "Lưu thành Bai25_2.py."]],
      tu: [["extra", "/ˈekstrə/", "thừa"], ["single word", "/ˈsɪŋɡl wɜːd/", "từ đơn"]],
      meo: "Trong mã SGK, lời nhắc input(\"Nhập đoạn văn bản: \\n\") có \\n để xuống dòng trước khi gõ."
    },

    /* ===== 17. Video Nhiệm vụ 2 ===== */
    {
      ppt: 17, tieu: { vi: "Nhiệm vụ 2 (làm mẫu)", en: "Task 2 (demo)" },
      giang: [
        ["Watch me on the computer. A sentence with many spaces is entered, and the program prints it with single spaces.", "Các em xem thầy/cô làm mẫu trên máy: nhập câu có nhiều dấu cách, chương trình in lại với một dấu cách giữa các từ."]
      ],
      hoiGV: [["What does the program print for \"Chúc    mừng  năm   mới\"?", "Với \"Chúc    mừng  năm   mới\" chương trình in gì?", "Chúc mừng năm mới"]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 18. Nhiệm vụ 3: bảng tên ===== */
    {
      ppt: 18, tieu: { vi: "Nhiệm vụ 3: tên và họ đệm", en: "Task 3: given name and family name" },
      giang: [
        ["Task 3: enter n, then the full names of n students. Print a list with two columns: the given name, then the family and middle name.", "Nhiệm vụ 3: nhập n, rồi nhập họ tên n học sinh. In danh sách hai cột: cột 1 là tên, cột 2 là họ đệm."],
        ["In Vietnamese names, the given name is the last word. For example, in “Nguyễn Văn Nam”, the given name is Nam.", "Trong họ tên tiếng Việt, tên là từ cuối cùng. Ví dụ “Nguyễn Văn Nam” có tên là Nam."]
      ],
      hoiGV: [
        ["What is the given name of “Phan Tố Hương”?", "Tên của “Phan Tố Hương” là gì?", "Hương"],
        ["What is the family and middle name of “Lê Thị Lan”?", "Họ đệm của “Lê Thị Lan” là gì?", "Lê Thị"],
        ["In English names, which word is usually the given name?", "Trong tên tiếng Anh, tên riêng thường ở đâu?", "The first word, e.g. John Smith (từ đầu tiên)."]
      ],
      tu: [["given name", "/ˈɡɪvn neɪm/", "tên"], ["family name", "/ˈfæməli neɪm/", "họ"], ["middle name", "/ˈmɪdl neɪm/", "tên đệm"], ["column", "/ˈkɒləm/", "cột"]]
    },

    /* ===== 19. Nhiệm vụ 3: lần theo ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 3: lần theo chương trình", en: "Task 3: tracing the program" },
      giang: [
        ["Let's trace with s = “Nguyễn Hữu Minh Khôi”. split() gives a list of four words.", "Cùng lần theo với s = “Nguyễn Hữu Minh Khôi”. split() cho danh sách bốn từ."],
        ["m = len(sline) − 1 = 3, so sline[3] is the given name: Khôi. We append it to ten.", "m = len(sline) − 1 = 3, nên sline[3] là tên: Khôi. Thêm vào danh sách ten."],
        ["Then del sline[m] removes the last word, and \" \".join(sline) gives the family and middle name: Nguyễn Hữu Minh.", "Rồi del sline[m] xóa từ cuối, \" \".join(sline) cho họ đệm: Nguyễn Hữu Minh."]
      ],
      hoiGV: [
        ["Why is m = len(sline) − 1?", "Vì sao m = len(sline) − 1?", "Indexes start at 0, so the last index is length − 1 (chỉ số bắt đầu từ 0)."],
        ["What does del sline[m] do?", "del sline[m] làm gì?", "It removes the last element (xóa phần tử cuối)."],
        ["What is hodem for “Trần Thị Bích Ngọc”?", "Với “Trần Thị Bích Ngọc”, họ đệm là gì?", "Trần Thị Bích"]
      ],
      lenh: [["Save it as Bai25_3.py.", "Lưu thành Bai25_3.py."]],
      tu: [["last", "/lɑːst/", "cuối cùng"], ["delete (del)", "/dɪˈliːt/", "xóa"], ["trace", "/treɪs/", "lần theo"]],
      meo: "Đã sửa trên trang web: dòng kết quả “Khôi, Nguyễn Hữu Minh” → “Khôi Nguyễn Hữu Minh” (lệnh print(ten[i],hodem[i]) của SGK chỉ in một dấu cách, không có dấu phẩy); các dấu nháy cong → nháy thẳng. Nếu họ tên chỉ có 1 từ thì họ đệm là xâu rỗng."
    },

    /* ===== 20. Video Nhiệm vụ 3 ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 3 (làm mẫu)", en: "Task 3 (demo)" },
      giang: [["Watch me on the computer. Four names are entered, and the program prints the given names first.", "Các em xem thầy/cô làm mẫu trên máy: nhập bốn họ tên, chương trình in tên trước rồi đến họ đệm."]],
      hoiGV: [["Is the output exactly in two straight columns?", "Kết quả có thẳng hai cột không?", "Not exactly – there is only one space between them (chỉ cách một dấu cách)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thực hành chạy ngay ---- */
    {
      them: true, phut: 6,
      tieu: { vi: "Thực hành chạy ngay trên web", en: "Practice: run it on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy tại đây. Sửa “Dữ liệu vào” (mỗi dòng một lần nhập) rồi bấm ▶ Chạy lại.", en: "No Python on the computer? Run it here. Change the input (one line for each input) and click ▶ Chạy (Run) again." } },
        { cot: [
          [{ de: { vi: "Nhiệm vụ 1", en: "Task 1" }, py: "s = input(\"Nhập các số nguyên cách nhau bởi dấu cách: \")\nsline = s.split()\nn = len(sline)\nnline = []\nfor x in sline:\n    nline.append(int(x))\nprint(\"Bạn đã nhập\",n,\"số.\")\nfor k in nline:\n    print(k, end = \" \")", vao: "10 54 -27 9 32 -11" }],
          [{ de: { vi: "Nhiệm vụ 2", en: "Task 2" }, py: "s = input(\"Nhập đoạn văn bản: \\n\")\nsline = s.split()\nskq = \" \".join(sline)\nprint(skq)", vao: "Chúc    mừng  năm   mới" }]
        ] },
        { de: { vi: "Nhiệm vụ 3", en: "Task 3" }, py: "n = int(input(\"Nhập số học sinh trong lớp: \"))\nten = []\nhodem = []\nfor i in range(n):\n    s = input(\"Nhập họ tên học sinh thứ \"+str(i+1)+\": \")\n    sline = s.split()\n    m = len(sline)-1\n    ten.append(sline[m])\n    del sline[m]\n    hodem.append(\" \".join(sline))\nprint(\"Danh sách học sinh:\")\nfor i in range(n):\n    print(ten[i],hodem[i])", vao: "4\\nNguyễn Văn Nam\\nTrần Văn Minh\\nLê Thị Lan\\nPhan Tố Hương" }
      ],
      giang: [
        ["Run the three programs. Then change the input and run them again.", "Chạy ba chương trình. Sau đó đổi dữ liệu vào và chạy lại."],
        ["In Task 3, try a name with only one word. What is the family name then?", "Ở Nhiệm vụ 3, thử một họ tên chỉ có một từ. Khi đó họ đệm là gì?"]
      ],
      hoiGV: [
        ["In Task 1, what happens if you type a letter, like \"5 a 7\"?", "Ở Nhiệm vụ 1, gõ một chữ cái như \"5 a 7\" thì sao?", "An error (ValueError): int('a') is not possible (lỗi vì không đổi được 'a' thành số)."],
        ["In Task 3, with the name \"An\", what is hodem?", "Ở Nhiệm vụ 3, với họ tên \"An\", hodem là gì?", "An empty string '' (xâu rỗng)."]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      tu: [["input", "/ˈɪnpʊt/", "dữ liệu vào"], ["output", "/ˈaʊtpʊt/", "kết quả ra"]],
      meo: "Mã giống SGK tr. 125–126. Học sinh dùng ô này nếu máy phòng thực hành chưa cài Python."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3", en: "Quick check 3" },
      khoi: [
        { hoi: {
          cau: { vi: "len(\"10 20 30\".split()) bằng bao nhiêu?", en: "What is len(\"10 20 30\".split())?" },
          chon: [{ vi: "8", en: "8" }, { vi: "3", en: "3" }, { vi: "60", en: "60" }, { vi: "2", en: "2" }],
          dung: 1,
          giai: { vi: "split() cho ['10', '20', '30'] – 3 phần tử.", en: "split() gives ['10', '20', '30'] – 3 elements." }
        } },
        { ma: "A = \"Lê Văn An\".split()\nprint(A[len(A)-1])" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "Lê", en: "Lê" }, { vi: "Văn", en: "Văn" }, { vi: "An", en: "An" }, { vi: "Lê Văn", en: "Lê Văn" }],
          dung: 2,
          giai: { vi: "len(A) = 3, A[2] là từ cuối: An.", en: "len(A) = 3, and A[2] is the last word: An." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 21. Luyện tập 1 ===== */
    {
      ppt: 21, tieu: { vi: "Luyện tập 1: tổng các số nhập vào", en: "Exercise 1: the sum of the numbers entered" },
      giang: [
        ["Exercise 1: enter many numbers, integers or real numbers, separated by spaces. Print their sum.", "Bài 1: nhập nhiều số (nguyên hoặc thực) cách nhau bởi dấu cách. In tổng các số."],
        ["We split the string into list A, then add float(A[i]) to T for each i.", "Tách xâu thành danh sách A, rồi cộng float(A[i]) vào T với mỗi i."],
        ["With \"2 5.5 8\": T = 2.0, then 7.5, then 15.5.", "Với \"2 5.5 8\": T = 2.0, rồi 7.5, rồi 15.5."]
      ],
      hoiGV: [
        ["Why do we use float, not int?", "Vì sao dùng float mà không dùng int?", "The numbers can be real numbers like 5.5; int(\"5.5\") is an error (có thể là số thực, int(\"5.5\") báo lỗi)."],
        ["What does range(0, len(A)) give here?", "range(0, len(A)) ở đây cho những số nào?", "0, 1, 2 – the indexes of A (các chỉ số của A)."]
      ],
      tu: [["real number", "/ˈriːəl ˈnʌmbə(r)/", "số thực"], ["sum", "/sʌm/", "tổng"]],
      meo: "Mã và lần theo trên slide đúng. Có thể gợi ý cách viết gọn hơn: for x in A: T = T + float(x)."
    },

    /* ===== 22. Video Luyện tập 1 ===== */
    {
      ppt: 22, tieu: { vi: "Luyện tập 1 (làm mẫu)", en: "Exercise 1 (demo)" },
      giang: [["Watch me on the computer and check the result: 15.5.", "Các em xem thầy/cô làm mẫu trên máy và kiểm tra kết quả: 15.5."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 23. Luyện tập 2 ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập 2: tách tên và họ đệm", en: "Exercise 2: given name and family name" },
      giang: [
        ["Exercise 2: enter a full name, then print the given name and the family and middle name.", "Bài 2: nhập họ tên đầy đủ, rồi in tên và họ đệm."],
        ["The given name is the last element: A[len(A)−1]. With “Lê Văn Nhật Minh”, it is Minh.", "Tên là phần tử cuối: A[len(A)−1]. Với “Lê Văn Nhật Minh”, tên là Minh."],
        ["After del, A has three words. \" \".join(A) gives Lê Văn Nhật.", "Sau lệnh del, A còn ba từ. \" \".join(A) cho Lê Văn Nhật."]
      ],
      hoiGV: [
        ["What is A[len(A)-1] for “Trần Thu Hà”?", "Với “Trần Thu Hà”, A[len(A)-1] là gì?", "Hà"],
        ["Which line is the same as in Task 3?", "Dòng nào giống Nhiệm vụ 3?", "del and \" \".join – removing the last word and joining the rest (xóa từ cuối rồi nối phần còn lại)."]
      ],
      tu: [["full name", "/fʊl neɪm/", "họ tên đầy đủ"]],
      meo: "Đã sửa trên trang web: (1) dấu nháy cong trong s=input(“Nhập họ tên: “) và print(“Họ đệm: \", “ “.join(A)) (gõ y nguyên vào Python sẽ lỗi SyntaxError) → nháy thẳng \"…\"; (2) lỗi chính tả “Họ đêm” → “Họ đệm” ở phần lần theo. Góp ý còn lại: A=s.split(\" \") sẽ sai nếu người dùng gõ thừa dấu cách (ví dụ cuối tên có dấu cách → phần tử cuối là '' và tên in ra rỗng); nên dùng s.split() như SGK."
    },

    /* ===== 24. Video Luyện tập 2 ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập 2 (làm mẫu)", en: "Exercise 2 (demo)" },
      giang: [["Watch me on the computer. Enter “Lê Văn Nhật Minh” and check the output.", "Các em xem thầy/cô làm mẫu trên máy. Nhập “Lê Văn Nhật Minh” và kiểm tra kết quả."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ de: { vi: "Luyện tập 1", en: "Exercise 1" }, py: "S = input(\"Nhập các số cách nhau bởi dấu cách: \")\nA = S.split()\nT = 0\nfor i in range(0, len(A)):\n    T = T + float(A[i])\nprint(T)", vao: "2 5.5 8" }],
          [{ de: { vi: "Luyện tập 2 (đã sửa dấu nháy, dùng split())", en: "Exercise 2 (straight quotes, split())" }, py: "s = input(\"Nhập họ tên: \")\nA = s.split()\nprint(\"Tên: \", A[len(A)-1])\ndel A[len(A)-1]\nprint(\"Họ đệm: \", \" \".join(A))", vao: "Lê Văn Nhật Minh" }]
        ] }
      ],
      giang: [
        ["Run the two answers. Exercise 1 prints 15.5. Exercise 2 prints Minh and Lê Văn Nhật.", "Chạy hai đáp án. Bài 1 in 15.5. Bài 2 in Minh và Lê Văn Nhật."],
        ["Try your own name in Exercise 2.", "Thử họ tên của chính em ở bài 2."]
      ],
      hoiGV: [["In Exercise 1, enter \"1 2 3\". Why is the result 6.0, not 6?", "Ở bài 1, nhập \"1 2 3\". Vì sao kết quả là 6.0 chứ không phải 6?", "Because float() gives real numbers (vì float() cho số thực)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 25. Vận dụng 1 ===== */
    {
      ppt: 25, tieu: { vi: "Vận dụng 1: ƯCLN của hai số", en: "Application 1: the GCD of two numbers" },
      giang: [
        ["Application 1: enter two natural numbers on one line, separated by a space. Print their greatest common divisor, the GCD.", "Vận dụng 1: nhập hai số tự nhiên trên một dòng, cách nhau dấu cách. In ước chung lớn nhất (ƯCLN)."],
        ["We split the string and use int() to get a and b.", "Tách xâu và dùng int() để có a và b."],
        ["Then, while a is not equal to b, we subtract the smaller number from the bigger one. At the end, a is the GCD. Look at the flowchart.", "Rồi khi a khác b, lấy số lớn trừ số nhỏ. Cuối cùng a là ƯCLN. Các em xem sơ đồ khối."]
      ],
      hoiGV: [
        ["What is the GCD of 24 and 36?", "ƯCLN của 24 và 36 là bao nhiêu?", "12"],
        ["Trace a = 12, b = 18. What happens?", "Lần theo a = 12, b = 18. Điều gì xảy ra?", "b = 6, then a = 6, so a == b: GCD = 6."],
        ["What does != mean?", "!= nghĩa là gì?", "Not equal to (khác)."]
      ],
      tu: [["greatest common divisor (GCD)", "/ˈɡreɪtɪst ˈkɒmən dɪˈvaɪzə(r)/", "ước chung lớn nhất (ƯCLN)"], ["subtract", "/səbˈtrækt/", "trừ"], ["not equal to", "/nɒt ˈiːkwəl tuː/", "khác"]],
      meo: "Chương trình đúng với hai số tự nhiên dương. Đã sửa trên trang web: lời nhắc input(\"Nhập hai số tự nhiên\") thêm “: ” (trước đây số gõ dính sát chữ). Lưu ý: (1) nếu nhập một số bằng 0 (ví dụ \"0 5\") thì vòng while chạy mãi không dừng (5 − 0 = 5); (2) A=s.split(\" \") sẽ lỗi nếu gõ hai dấu cách giữa hai số – nên dùng split(). Có thể giới thiệu thêm cách dùng phép chia lấy dư (thuật toán Euclid): while b != 0: a, b = b, a % b."
    },

    /* ===== 26. Video Vận dụng 1 ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [["Watch me on the computer. Two numbers are entered on one line, and the program prints their GCD.", "Các em xem thầy/cô làm mẫu trên máy: nhập hai số trên một dòng, chương trình in ƯCLN."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 27. Vận dụng 2 ===== */
    {
      ppt: 27, tieu: { vi: "Vận dụng 2: đếm bạn cùng tên", en: "Application 2: count students with the same name" },
      giang: [
        ["Application 2: enter n and the full names of n students. Then enter a given name and count how many students have that name.", "Vận dụng 2: nhập n và họ tên n học sinh. Sau đó nhập một tên và đếm số bạn có tên đó."],
        ["The first loop stores the names in the list dslop.", "Vòng lặp thứ nhất lưu họ tên vào danh sách dslop."],
        ["The second loop splits each name and compares the last word with s. If they are equal, c = c + 1.", "Vòng lặp thứ hai tách từng họ tên và so sánh từ cuối với s. Nếu bằng nhau thì c = c + 1."]
      ],
      hoiGV: [
        ["Why do we compare with A[len(A)-1]?", "Vì sao so sánh với A[len(A)-1]?", "It is the given name, the last word (đó là tên – từ cuối cùng)."],
        ["Is “Nam” in “Nguyễn Văn Nam”? Is it the same as comparing the given name?", "“Nam” in “Nguyễn Văn Nam” có đúng không? Có giống so sánh tên không?", "True, but “Nam” in “Nam Văn An” is also True – so in is not enough (không đủ, vì “Nam” có thể là họ)."]
      ],
      tu: [["compare", "/kəmˈpeə(r)/", "so sánh"], ["same", "/seɪm/", "giống nhau"]],
      meo: "Mã đúng. Đã sửa trên trang web: dấu nháy cong trong hoten=input(“Nhập họ tên học sinh thứ “ + …) và print(“Số bạn trong lớp …\", c) → nháy thẳng. So sánh phân biệt chữ hoa/thường: nhập “nam” sẽ không khớp “Nam”."
    },

    /* ===== 28. Video Vận dụng 2 ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [["Watch me on the computer and check how the program counts the students.", "Các em xem thầy/cô làm mẫu trên máy, kiểm tra chương trình đếm số bạn như thế nào."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ de: { vi: "Vận dụng 1", en: "Application 1" }, py: "s = input(\"Nhập hai số tự nhiên: \")\nA = s.split()\na = int(A[0])\nb = int(A[1])\nwhile a != b:\n    if a > b:\n        a = a - b\n    else:\n        b = b - a\nprint(\"ƯCLN của a và b là: \", a)", vao: "24 36" }],
          [{ de: { vi: "Vận dụng 2", en: "Application 2" }, py: "n = int(input(\"Nhập số học sinh trong lớp: \"))\ndslop = []\nfor i in range(n):\n    hoten = input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")\n    dslop.append(hoten)\ns = input(\"Nhập một tên bất kì: \")\nc = 0\nfor i in range(n):\n    A = dslop[i].split()\n    if s == A[len(A)-1]:\n        c = c + 1\nprint(\"Số bạn trong lớp có cùng tên đó là: \", c)", vao: "4\\nNguyễn Văn Nam\\nTrần Thị Lan\\nPhan Hoàng Nam\\nNam Văn An\\nNam" }]
        ] }
      ],
      giang: [
        ["Run both programs. 24 and 36 give 12. In the class list, two students are called Nam.", "Chạy hai chương trình. 24 và 36 cho 12. Trong danh sách, có hai bạn tên Nam."],
        ["Look at “Nam Văn An”: the word Nam is there, but it is not the given name, so it is not counted.", "Xem “Nam Văn An”: có chữ Nam nhưng không phải tên nên không được đếm."]
      ],
      hoiGV: [
        ["What is the GCD of 17 and 5?", "ƯCLN của 17 và 5 là bao nhiêu?", "1"],
        ["If we enter “nam” (lowercase), what is c?", "Nếu nhập “nam” (chữ thường) thì c bằng mấy?", "0 – Python is case-sensitive (phân biệt hoa – thường)."]
      ],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]],
      meo: "Ô Vận dụng 1 đã thêm “: ” vào lời nhắc và dùng split() thay cho split(\" \"). Không nhập số 0 (vòng lặp sẽ không dừng)."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python.\nThis line gives \"TypeError: sequence item 0: expected str instance, int found\":\nprint(\",\".join([1, 2, 3]))\nExplain the error in simple English and give me a hint. Do not write the code for me." },
        { ds: [
          { vi: "Nhờ AI giải thích thông báo lỗi bằng lời đơn giản, rồi tự sửa (ở đây: join() chỉ nối được các xâu, phải đổi số thành xâu bằng str()).", en: "Ask AI to explain the error message simply, then fix it yourself (here: join() only joins strings, so change the numbers into strings with str())." },
          { vi: "Luôn chạy lại để kiểm tra: AI có thể trả lời sai.", en: "Always run the code again to check: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân (họ tên thật, danh sách lớp) vào câu hỏi.", en: "Never put personal information (real names, class lists) in a prompt." }
        ] },
        { py: "A = [1, 2, 3]\nB = []\nfor x in A:\n    B.append(str(x))\nprint(\",\".join(B))" }
      ],
      giang: [
        ["Error messages in Python are in English. AI can explain them in simple words.", "Thông báo lỗi của Python bằng tiếng Anh. AI có thể giải thích bằng lời đơn giản."],
        ["Ask AI for a hint, not for the full answer. Then check by running the code.", "Nhờ AI gợi ý, không nhờ làm thay. Rồi tự chạy lại để kiểm tra."]
      ],
      hoiGV: [
        ["Why is there an error in \",\".join([1, 2, 3])?", "Vì sao \",\".join([1, 2, 3]) bị lỗi?", "The elements are numbers, but join needs strings (phần tử là số, join cần xâu)."],
        ["Why should we not put a real class list into an AI chat?", "Vì sao không nên đưa danh sách lớp thật vào AI?", "It is personal information of other people (đó là thông tin cá nhân của người khác)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["hint", "/hɪnt/", "gợi ý"], ["error message", "/ˈerə(r) ˈmesɪdʒ/", "thông báo lỗi"], ["personal information", "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "thông tin cá nhân"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Bài này làm việc với họ tên học sinh nên nhấn mạnh việc bảo vệ dữ liệu cá nhân. Nếu phòng máy không có Internet, chỉ cần trình chiếu ví dụ."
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
            ["string", "xâu kí tự"],
            ["substring", "xâu con"],
            ["parent string", "xâu mẹ"],
            ["split", "tách"],
            ["join", "nối"],
            ["separator", "kí tự tách"],
            ["index", "chỉ số, vị trí"],
            ["given name", "tên (riêng)"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “separator” mean?", "“Separator” nghĩa là gì?", "The character that separates the words, like a space or a comma (kí tự tách)."]],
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
            { cau: { vi: "\"abc\" in \"123abc\" có giá trị gì?", en: "What is the value of \"abc\" in \"123abc\"?" },
              chon: ["True", "False", "3", "-1"], dung: 0,
              dap: { vi: "True – \"abc\" nằm trong \"123abc\".", en: "True – \"abc\" is inside \"123abc\"." } },
            { cau: { vi: "\"hello\".find(\"l\") trả lại giá trị nào?", en: "What does \"hello\".find(\"l\") return?" },
              chon: ["2", "3", "1", "-1"], dung: 0,
              dap: { vi: "2 – vị trí xuất hiện ĐẦU TIÊN của \"l\".", en: "2 – the FIRST position of \"l\"." } },
            { cau: { vi: "Lệnh nào tách xâu thành danh sách?", en: "Which command splits a string into a list?" },
              dap: { vi: "split()", en: "split()" } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "\"1-2-3\".split(\"-\") cho kết quả gì?", en: "What does \"1-2-3\".split(\"-\") give?" },
              chon: ["['1', '2', '3']", "[1, 2, 3]", "'1 2 3'", "['1-2-3']"], dung: 0,
              dap: { vi: "Danh sách các XÂU ['1', '2', '3'].", en: "A list of STRINGS: ['1', '2', '3']." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: \" \".join(A)", en: "Read this aloud in English: \" \".join(A)" },
              dap: { vi: "“Space, dot, join, A in brackets.” Nối các phần tử của A bằng dấu cách.", en: "“Space, dot, join, A in brackets.” It joins the elements of A with spaces." } },
            { cau: { vi: "Nếu không tìm thấy xâu con, find() trả lại gì?", en: "If the substring is not found, what does find() return?" },
              dap: { vi: "-1", en: "-1" } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "\"ab\".join([\"x\", \"y\", \"z\"]) cho kết quả gì?", en: "What does \"ab\".join([\"x\", \"y\", \"z\"]) give?" },
              chon: ["'xabyabz'", "'abxyz'", "'xyzab'", "'x y z'"], dung: 0,
              dap: { vi: "Kí tự nối có thể là nhiều kí tự: x + ab + y + ab + z.", en: "The joining string can have many characters: x + ab + y + ab + z." } },
            { cau: { vi: "Tên (given name) của “Nguyễn Thị Minh Khai” là gì?", en: "What is the given name in “Nguyễn Thị Minh Khai”?" },
              dap: { vi: "Khai – từ cuối cùng.", en: "Khai – the last word." } },
            { cau: { vi: "len(\"Hà Nội\") bằng bao nhiêu?", en: "What is len(\"Hà Nội\")?" },
              chon: ["5", "6", "2", "7"], dung: 1,
              dap: { vi: "6 kí tự: H, à, dấu cách, N, ộ, i.", en: "6 characters: H, à, a space, N, ộ, i." } },
            { cau: { vi: "Viết lệnh xóa dấu cách thừa trong xâu s.", en: "Write a command to remove the extra spaces in s." },
              dap: { vi: "\" \".join(s.split())", en: "\" \".join(s.split())" } }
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
            { vi: "`\"010\" in \"001100\"` có giá trị True.", en: "`\"010\" in \"001100\"` is True.", dung: false,
              giai: { vi: "Sai. \"001100\" không có đoạn \"010\".", en: "False. \"001100\" has no part \"010\"." } },
            { vi: "Lệnh find() trả về -1 khi không tìm thấy xâu con.", en: "find() returns -1 when the substring is not found.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Chỉ số đầu tiên của một xâu là 1.", en: "The first index of a string is 1.", dung: false,
              giai: { vi: "Sai. Chỉ số bắt đầu từ 0.", en: "False. Indexes start at 0." } },
            { vi: "split() không có tham số dùng dấu cách để tách xâu.", en: "split() with no argument uses spaces to split the string.", dung: true,
              giai: { vi: "Đúng, và còn bỏ qua các dấu cách thừa.", en: "True, and it also skips extra spaces." } },
            { vi: "Kết quả của split() là một xâu.", en: "The result of split() is a string.", dung: false,
              giai: { vi: "Sai. Kết quả là một danh sách.", en: "False. The result is a list." } },
            { vi: "join() có tác dụng ngược với split().", en: "join() does the opposite of split().", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`\",\".join([1, 2, 3])` cho xâu '1,2,3'.", en: "`\",\".join([1, 2, 3])` gives the string '1,2,3'.", dung: false,
              giai: { vi: "Sai. Phần tử là số nên báo lỗi TypeError; join() chỉ nối các xâu.", en: "False. The elements are numbers, so there is a TypeError; join() only joins strings." } },
            { vi: "`\"Python\".find(\"P\")` trả lại 0.", en: "`\"Python\".find(\"P\")` returns 0.", dung: true,
              giai: { vi: "Đúng. \"P\" ở chỉ số 0.", en: "True. \"P\" is at index 0." } }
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
          { vi: "<xâu 1> in <xâu 2>: kiểm tra xâu con, trả lại True/False.", en: "<string 1> in <string 2>: checks for a substring and returns True/False." },
          { vi: "<xâu mẹ>.find(<xâu con>[, start]): vị trí đầu tiên của xâu con (tìm từ start), không thấy thì -1.", en: "<parent>.find(<substring>[, start]): the first position of the substring (searching from start), or -1." },
          { vi: "<xâu>.split(<kí tự tách>): tách xâu thành danh sách; split() bỏ qua dấu cách thừa.", en: "<string>.split(<separator>): splits a string into a list; split() skips extra spaces." },
          { vi: "\"kí tự nối\".join(<danh sách xâu>): nối danh sách các xâu thành một xâu.", en: "\"joining character\".join(<list of strings>): joins a list of strings into one string." }
        ] },
        { ma: "s = \"5,10,15\"\nA = s.split(\",\")\nprint(len(A), \"-\".join(A))" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "3 5-10-15", en: "3 5-10-15" }, { vi: "7 5,10,15", en: "7 5,10,15" }, { vi: "3 5,10,15", en: "3 5,10,15" }, { vi: "30", en: "30" }],
          dung: 0,
          giai: { vi: "A = ['5', '10', '15'] có 3 phần tử; nối bằng \"-\" được 5-10-15.", en: "A = ['5', '10', '15'] has 3 elements; joining with \"-\" gives 5-10-15." }
        } },
        { p: { vi: "Về nhà: hoàn thành Vận dụng 1, 2 trên máy và đọc trước Bài 26: Hàm trong Python.", en: "Homework: finish Applications 1 and 2 on the computer and read Lesson 26: Functions in Python." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between in and find()?", "in và find() khác nhau thế nào?", "in gives True/False; find() gives a position or -1 (in cho True/False, find cho vị trí hoặc −1)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 29. Cảm ơn ===== */
    {
      ppt: 29, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "substring",
              "/ˈsʌbstrɪŋ/",
              "xâu con"
            ],
            [
              "parent string",
              "/ˈpeərənt strɪŋ/",
              "xâu mẹ"
            ],
            [
              "find",
              "/faɪnd/",
              "tìm (vị trí)"
            ],
            [
              "split",
              "/splɪt/",
              "tách"
            ],
            [
              "join",
              "/dʒɔɪn/",
              "nối"
            ],
            [
              "separator",
              "/ˈsepəreɪtə(r)/",
              "kí tự phân tách"
            ],
            [
              "given name",
              "/ˈɡɪvn neɪm/",
              "tên"
            ],
            [
              "family name",
              "/ˈfæməli neɪm/",
              "họ"
            ],
            [
              "greatest common divisor (GCD)",
              "/ˈɡreɪtɪst ˈkɒmən dɪˈvaɪzə(r)/",
              "ước chung lớn nhất"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "substring",
        "/ˈsʌbstrɪŋ/",
        "xâu con"
      ],
      [
        "parent string",
        "/ˈpeərənt strɪŋ/",
        "xâu mẹ"
      ],
      [
        "find",
        "/faɪnd/",
        "tìm (vị trí)"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: substring.",
        "Các em nghe và nhắc lại: substring."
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
          "vi": "Phiếu từ vựng và Worksheet 25 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 25 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả kết quả find(), split(), join() bằng tiếng Anh, ô “Try it” và Worksheet 25. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing find(), split() and join() results in English, the “Try it” cells and Worksheet 25. Beginner classes: Level 1 – only the word list and the command names."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "substring",
          "am": "/ˈsʌbstrɪŋ/",
          "nghia": "xâu con",
          "cau": "\"Sơn\" is a substring of \"Trường Sơn\"."
        },
        {
          "tu": "parent string",
          "am": "/ˈpeərənt strɪŋ/",
          "nghia": "xâu mẹ",
          "cau": "We search for a substring in the parent string."
        },
        {
          "tu": "find",
          "am": "/faɪnd/",
          "nghia": "tìm (vị trí)",
          "cau": "s.find(\"a\") returns the index of the first a."
        },
        {
          "tu": "split",
          "am": "/splɪt/",
          "nghia": "tách",
          "cau": "s.split() splits a string into a list of words."
        },
        {
          "tu": "join",
          "am": "/dʒɔɪn/",
          "nghia": "nối",
          "cau": "\" \".join(L) joins the words with spaces."
        },
        {
          "tu": "separator",
          "am": "/ˈsepəreɪtə(r)/",
          "nghia": "kí tự phân tách",
          "cau": "A comma is the separator in \"1,2,3\"."
        },
        {
          "tu": "given name",
          "am": "/ˈɡɪvn neɪm/",
          "nghia": "tên",
          "cau": "In “Nguyễn Văn An”, An is the given name."
        },
        {
          "tu": "family name",
          "am": "/ˈfæməli neɪm/",
          "nghia": "họ",
          "cau": "Nguyễn is a common family name in Viet Nam."
        },
        {
          "tu": "greatest common divisor (GCD)",
          "am": "/ˈɡreɪtɪst ˈkɒmən dɪˈvaɪzə(r)/",
          "nghia": "ước chung lớn nhất",
          "cau": "The GCD of 12 and 18 is 6."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả kết quả",
              "en": "Describing results"
            },
            "mau": [
              "s.find(\"Sơn\") returns 7, the index where it starts.",
              "find() returns −1 when the substring is not found."
            ]
          },
          {
            "chucNang": {
              "vi": "Hướng dẫn thao tác",
              "en": "Giving instructions"
            },
            "mau": [
              "Split the input with split() and convert each part with int().",
              "Join the words with a single space."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả thuật toán",
              "en": "Describing an algorithm"
            },
            "mau": [
              "First, split the full name into words. Then take the last word.",
              "The given name is the last element of the list."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "The result is −1 because Python is case-sensitive.",
              "int() fails because the part still has a comma."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi mô tả kết quả find(), split(), join(), khi giải thích thuật toán tách họ và tên và khi chạy chương trình với dữ liệu tự đặt.",
          "en": "Students use English when they describe find(), split() and join() results, explain the algorithm for family and given names and test programs with made-up data."
        }
      },
      "c4": {
        "content": {
          "vi": "Xâu con, xâu mẹ; toán tử in; lệnh find(); split() và join(); nhập nhiều số trên một dòng; xoá dấu cách thừa; tách họ và tên; tổng các số; ước chung lớn nhất; đếm học sinh trùng tên.",
          "en": "Substrings and parent strings; in; find(); split() and join(); entering many numbers on one line; removing extra spaces; family and given names; sums; GCD; counting students with the same name."
        },
        "communication": {
          "vi": "Mô tả kết quả, hướng dẫn thao tác, mô tả thuật toán, giải thích lỗi.",
          "en": "Describe results, give instructions, describe algorithms, explain errors."
        },
        "cognition": {
          "vi": "Theo dõi chương trình; chọn lệnh xâu phù hợp.",
          "en": "Trace programs; choose suitable string commands."
        },
        "culture": {
          "vi": "Xử lí họ tên người Việt; giữ kín dữ liệu cá nhân khi dùng AI.",
          "en": "Work with Vietnamese names; keep personal data private when using AI."
        }
      },
      "phieu": {
        "tomTat": [
          "s1 in s2 checks whether s1 is a substring of s2.",
          "s.find(sub) returns the first index where sub starts, or −1 if not found; s.find(sub, k) starts searching from index k.",
          "s.split() splits a string into a list of words (by spaces); s.split(\",\") uses a comma as the separator.",
          "\"c\".join(L) joins the strings of list L with c between them; it is the opposite of split().",
          "Useful patterns: enter numbers on one line with [int(x) for x in input().split()] or a loop with append; remove extra spaces with \" \".join(s.split())."
        ],
        "viDu": {
          "de": "Remove extra spaces from a string.",
          "buoc": [
            "Step 1 – s = \"  Tin   học   10  \"",
            "Step 2 – words = s.split() → [\"Tin\", \"học\", \"10\"]",
            "Step 3 – s = \" \".join(words) → \"Tin học 10\"."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "What does \"Trường Sơn\".find(\"Sơn\") return?",
            "chon": [
              "6",
              "7",
              "−1",
              "True"
            ],
            "dung": 1,
            "dap": "B. 7."
          },
          {
            "loai": "ghep",
            "de": "Match each command with what it does.",
            "cap": [
              [
                "find()",
                "tìm vị trí xâu con"
              ],
              [
                "split()",
                "tách xâu thành danh sách"
              ],
              [
                "join()",
                "nối danh sách thành xâu"
              ],
              [
                "in",
                "kiểm tra xâu con"
              ]
            ],
            "dap": "1 – tìm vị trí; 2 – tách xâu; 3 – nối danh sách; 4 – kiểm tra xâu con."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "find() returns −1 when the substring is not found.",
                "dung": true
              },
              {
                "en": "\"1,2,3\".split(\",\") gives [1, 2, 3] as integers.",
                "dung": false
              },
              {
                "en": "\"-\".join([\"a\", \"b\"]) gives \"a-b\".",
                "dung": true
              },
              {
                "en": "split() and join() do the same thing.",
                "dung": false
              }
            ],
            "dap": "T – F (they are strings) – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blank to get the given name: name = \"Nguyễn Văn An\"; given = name.split()[______]",
            "dap": "−1."
          },
          {
            "loai": "giaiThich",
            "de": "Explain in English how to enter many numbers on one line and calculate their sum.",
            "dap": "Example: First, read one line and split it into a list of strings. Then convert each part to a number with int() or float() and add them up."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 25 (Một số lệnh làm việc với xâu kí tự)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Dùng được in, find() để kiểm tra, tìm xâu con.",
            "en": "Uses in and find() to check and find substrings."
          },
          {
            "vi": "Dùng được split(), join() để tách, nối xâu.",
            "en": "Uses split() and join() to split and join strings."
          },
          {
            "vi": "Giải được bài nhập nhiều số, xoá dấu cách thừa, tách họ và tên.",
            "en": "Solves entering many numbers, removing extra spaces and splitting names."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: substring, find, split, join, separator, given / family name.",
            "en": "Uses the key words correctly: substring, find, split, join, separator, given / family name."
          },
          {
            "vi": "Mô tả thuật toán bằng “First, … Then, …”.",
            "en": "Describes an algorithm with “First, … Then, …”."
          }
        ],
        "exit": [
          {
            "vi": "Viết kết quả của \"a b c\".split().",
            "en": "Write the result of \"a b c\".split()."
          },
          {
            "vi": "Viết lệnh nối [\"Tin\", \"học\"] thành \"Tin học\".",
            "en": "Write a command to join [\"Tin\", \"học\"] into \"Tin học\"."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, tìm “Trường Sơn”",
          "en": "Warm-up: objectives, key words, crossword, find “Trường Sơn”"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; thấy nhu cầu tìm xâu con.",
          "en": "Know the objectives; meet the key words; see the need to find substrings."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; warm-up; outline."
        },
        "sanPham": {
          "vi": "HS chỉ vị trí xâu con.",
          "en": "Ss point out where the substring is."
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
            "vi": "HS giải ô chữ; tìm xâu con.",
            "en": "Ss solve the crossword and find the substring.",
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
          "vi": "Hình thành kiến thức 1: xâu con, in và find()",
          "en": "New knowledge 1: substrings, in and find()"
        },
        "slide": [
          7,
          13
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Kiểm tra và tìm vị trí xâu con.",
          "en": "Check and find substrings."
        },
        "noiDung": {
          "vi": "Xâu con và xâu mẹ; in; find(); ví dụ; thử trên web; câu hỏi; câu hỏi nhanh 1.",
          "en": "Substrings and parent strings; in; find(); example; try it; questions; Quick check 1."
        },
        "sanPham": {
          "vi": "Kết quả find() với nhiều xâu.",
          "en": "find() results for several strings."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 7–10).",
            "en": "T presents and demonstrates (slides 7–10).",
            "noi": [
              [
                "find() returns minus one if it is not found.",
                "find() trả về −1 nếu không tìm thấy."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 11), trả lời câu hỏi (slide 12).",
            "en": "Ss run the cell (slide 11) and answer the questions (slide 12).",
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
            "vi": "GV chốt: in cho True/False, find() cho vị trí.",
            "en": "T concludes: in gives True/False; find() gives the position.",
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
          "vi": "Hình thành kiến thức 2: split() và join()",
          "en": "New knowledge 2: split() and join()"
        },
        "slide": [
          14,
          19
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Tách xâu thành danh sách, nối danh sách thành xâu.",
          "en": "Split strings into lists and join lists into strings."
        },
        "noiDung": {
          "vi": "split(); join(); thử trên web; câu hỏi thay dấu phẩy bằng dấu cách; câu hỏi nhanh 2.",
          "en": "split(); join(); try it; replacing commas with spaces; Quick check 2."
        },
        "sanPham": {
          "vi": "Xâu đã thay dấu phẩy bằng dấu cách.",
          "en": "A string with commas replaced by spaces."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 15–16.",
            "en": "T presents slides 15–16.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 17), làm câu hỏi (slide 18).",
            "en": "Ss run the cell (slide 17) and do the question (slide 18).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 2 (slide 19).",
            "en": "Ss do Quick check 2 (slide 19).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: join là phép ngược của split.",
            "en": "T concludes: join is the opposite of split.",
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
          "vi": "Thực hành: nhập nhiều số, xoá dấu cách thừa, tách họ tên",
          "en": "Hands-on practice: many numbers, extra spaces, names"
        },
        "slide": [
          20,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết ba chương trình dùng split(), join().",
          "en": "Write three programs with split() and join()."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–3 và làm mẫu; theo dõi chương trình; chạy trên web; câu hỏi nhanh 3.",
          "en": "Tasks 1–3 with demos; tracing; run on the web; Quick check 3."
        },
        "sanPham": {
          "vi": "Ba chương trình chạy đúng.",
          "en": "Three programs that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 21, 23, 25), theo dõi chương trình (slide 26).",
            "en": "T sets the tasks (slides 21, 23, 25) and traces the program (slide 26).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy (slide 28); xem làm mẫu sau khi thử.",
            "en": "Ss write and run (slide 28) and watch the demos after trying.",
            "noi": [
              [
                "First, split the full name. Then take the last word.",
                "Trước hết tách họ tên, rồi lấy từ cuối."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 3 (slide 29).",
            "en": "Ss do Quick check 3 (slide 29).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt các mẫu dùng split, join.",
            "en": "T sums up the split and join patterns.",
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
          40
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Tính tổng số nhập; tách họ tên; tìm ƯCLN; đếm học sinh trùng tên; dùng AI có trách nhiệm.",
          "en": "Sum entered numbers; split names; find the GCD; count students with the same name; use AI responsibly."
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
            "vi": "GV giao bài tập (slide 30, 32), vận dụng (slide 35, 37).",
            "en": "T sets the exercises (slides 30, 32) and applications (slides 35, 37).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 34, 39).",
            "en": "Ss solve and run checks (slides 34, 39).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày, so với làm mẫu (slide 31, 33, 36, 38).",
            "en": "Ss present and compare with the demos (slides 31, 33, 36, 38).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc giữ kín dữ liệu cá nhân khi hỏi AI (slide 40).",
            "en": "T concludes; keep personal data private when asking AI (slide 40).",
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
          41,
          45
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 25; chuẩn bị Bài 26.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 25; preparing Lesson 26."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 41–43), chiếu tổng kết (slide 44).",
            "en": "T runs the games (slides 41–43) and shows the summary (slide 44).",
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
            "vi": "GV nhận xét, giao Worksheet 25, dặn chuẩn bị Bài 26 (slide 45).",
            "en": "T comments, sets Worksheet 25 and asks Ss to prepare Lesson 26 (slide 45).",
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
