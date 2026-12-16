/* Bài giảng song ngữ – Tin học 10 – Bài 32. Ôn tập lập trình Python
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa trong ô "Dữ liệu vào", mỗi dòng một lần nhập, rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai32",
  pptx: "tin10-bai32/",
  tieuDe: { vi: "Bài 32. Ôn tập lập trình Python", en: "Lesson 32. Python programming review" },

  dich: {
    "BÀI 32:": "LESSON 32:",
    "ÔN TẬP LẬP TRÌNH PYTHON": "PYTHON PROGRAMMING REVIEW",
    "MỤC TIÊU": "OBJECTIVES",
    "Ôn tập các kiến thức về lập trình Python": "Review what we have learned about Python programming",
    "Thực hành viết chương trình Python cho các bài toán có tính liên môn": "Practise writing Python programs for interdisciplinary problems",
    "Ôn tập": "Review",
    "Kiến thức": "Topic",
    "Mô tả": "Description",
    "Minh họa": "Example",
    "Kiểu dữ liệu cơ bản": "Basic data types",
    "int (số nguyên)": "int (integer)",
    "float (số thực)": "float (real number)",
    "bool (logic)": "bool (Boolean)",
    "str (xâu kí tự)": "str (string)",
    "Biến": "Variables",
    "Lệnh gán": "Assignment",
    "<biến>=<giá trị>": "<variable>=<value>",
    "Các lệnh vào ra": "Input and output commands",
    "input(<thông báo>)": "input(<message>)",
    "print(<giá trị>)": "print(<value>)",
    'n=input("Nhập n: ")': 'n=input("Enter n: ")',
    "Lệnh rẽ nhánh if": "The if statement (branching)",
    "if <điều kiện>:": "if <condition>:",
    "<nhóm lệnh 1>": "<block 1>",
    "<nhóm lệnh 2>": "<block 2>",
    "<nhóm lệnh 3>": "<block 3>",
    "Điều kiện": "Condition",
    "Điều kiện 1": "Condition 1",
    "Điều kiện 2": "Condition 2",
    "Nhóm lệnh 1": "Block 1",
    "Nhóm lệnh 2": "Block 2",
    "Nhóm lệnh 3": "Block 3",
    "Nhóm lệnh": "Block",
    "Đúng": "True",
    "Sai": "False",
    "if <điều kiện 1>:": "if <condition 1>:",
    "elif <điều kiện 2>:": "elif <condition 2>:",
    "Lệnh lặp": "Loops",
    "for <biến nhớ> in range (<vùng giá trị>):": "for <variable> in range (<range of values>):",
    "<nhóm lệnh lặp>": "<loop body>",
    "while <điều kiện>:": "while <condition>:",
    "Kiểu dữ liệu danh sách": "The list data type",
    "Kiểu dữ liệu xâu kí tự": "The string data type",
    's="Xin chào"': 's="Xin chào" (Hello)',
    "à": "à",
    "Hàm": "Functions",
    "Khai báo hàm:": "Defining a function:",
    "def <tên hàm>(<tham số>):": "def <function name>(<parameters>):",
    "Lệnh mô tả hàm": "Function body",
    "return <giá trị trả về>": "return <return value>",
    "Gọi hàm:": "Calling a function:",
    "<tên hàm>(<đối số>)": "<function name>(<arguments>)",
    "Khai báo hàm A": "Define function A",
    "Khai báo hàm B": "Define function B",
    "Chương trình chính:": "Main program:",
    "Hàm của Python": "Python built-in functions",
    "Hàm A": "Function A",
    "Hàm B": "Function B",
    "NHIỆM VỤ 1 1": "TASK 1 1",
    "NHIỆM VỤ 2 2": "TASK 2 2",
    "NHIỆM VỤ 3 3": "TASK 3 3",
    "Viết chương trình nhập họ tên đầy đủ từ bàn phím, ví dụ “Nguyễn Thị Mai Hương”, sau đó tách riêng phần tên, họ, đệm và in ra màn hình.": "Write a program that reads a full name from the keyboard, for example “Nguyễn Thị Mai Hương”, then separates the given name, the family name and the middle name and prints them on the screen.",
    "Xác định bài toán": "Define the problem",
    "Yêu cầu của bài toán": "What the problem asks",
    "Nhập họ tên đầy đủ, sau đó tách riêng phần họ, tên, đệm và in ra màn hình": "Input a full name, then separate the family name, the given name and the middle name and print them",
    "Đầu vào": "Input",
    "Họ tên đầy đủ": "A full name",
    "Đầu ra": "Output",
    "Hiển thị ra màn hình: họ, tên, đệm": "Show on the screen: family name, given name, middle name",
    "Nguyễn Thị Mai Hương": "Nguyễn Thị Mai Hương",
    "Họ: Nguyễn": "Family name: Nguyễn",
    "Tên: Hương": "Given name: Hương",
    "Đệm: Thị Mai": "Middle name: Thị Mai",
    "Mô tả thuật toán": "Describe the algorithm",
    "Tách xâu kí tự thành các từ và đưa vào danh sách": "Split the string into words and put them in a list",
    "Nhập họ tên": "Input the full name",
    "Nếu độ dài danh sách lớn hơn 2": "If the length of the list is greater than 2",
    "Hiển thị họ và tên": "Show the family name and the given name",
    "Hiển thị tên đệm": "Show the middle name",
    "Nguyễn": "Nguyễn",
    "Thị": "Thị",
    "Hương": "Hương",
    "Viết chương trình": "Write the program",
    "Chương trình:": "Program:",
    'hoten=input("Nhập họ tên đầy đủ của em: ")': 'hoten=input("Enter your full name: ")',
    'print("Tên của em là ",ten)': 'print("Your given name is ",ten)',
    'print("Họ của em là ",ho)': 'print("Your family name is ",ho)',
    'print("Đệm của em là ",dem)': 'print("Your middle name is ",dem)',
    "Kiểm thử và gỡ lỗi": "Test and debug",
    "“Vũ Thị Ý Nhi”": "“Vũ Thị Ý Nhi”",
    "[‘Vũ’,’Thị’,’Ý’,’Nhi’]": "[‘Vũ’,’Thị’,’Ý’,’Nhi’]",
    "“Vũ”": "“Vũ”",
    "“Thị Ý”": "“Thị Ý”",
    "“Lê Vân”": "“Lê Vân”",
    "[‘Lê’,’Vân’]": "[‘Lê’,’Vân’]",
    "“Lê”": "“Lê”",
    "“Vân”": "“Vân”",
    "Trọng lượng của em trên các hành tinh khác.": "Your weight on other planets.",
    "Chương trình yêu cầu nhập trọng lượng của em (tính theo đơn vị N – Newton) trên Trái Đất và tính trọng lượng của em trên một hành tinh khác (ví dụ Mặt Trăng, Hỏa Tinh, Kim Tinh, Thổ Tinh, Mộc Tinh, Mặt Trời).": "The program asks for your weight on the Earth (in N – newtons) and calculates your weight on another planet (for example the Moon, Mars, Venus, Saturn, Jupiter, the Sun).",
    "Tính trọng lượng của em trên các hành tinh khác ngoài trái đất.": "Calculate your weight on planets other than the Earth.",
    "Trọng lượng của em trên Trái Đất và tên hành tinh": "Your weight on the Earth and the name of the planet",
    "Trọng lượng của em trên một hành tinh khác": "Your weight on another planet",
    "Kiến thức vật lý": "Physics background",
    "P: trọng lượng (N)": "P: weight (N)",
    "m: khối lượng (kg)": "m: mass (kg)",
    "g: gia tốc trọng trường (m/s2)": "g: gravitational acceleration (m/s²)",
    "Trọng lượng trên trái đất:": "Weight on the Earth:",
    "Trọng lượng trên hành tinh khác:": "Weight on another planet:",
    "Trọng lượng trên mặt trăng:": "Weight on the Moon:",
    "Tính gia tốc trọng trường của hành tinh (g)": "Get the gravitational acceleration of the planet (g)",
    "Nhập trọng lượng của em(P0) và tên hành tinh": "Input your weight (P0) and the planet",
    "Tính trọng lượng của em trên hành tinh (P=P0*g/9.8)": "Calculate your weight on the planet (P=P0*g/9.8)",
    "Hiển thị kết quả ra màn hình": "Show the result on the screen",
    'planet=["Mặt Trăng","Hỏa Tinh","Kim Tinh","Mộc Tinh","Thổ Tinh","Mặt Trời"]': 'planet=["Mặt Trăng","Hỏa Tinh","Kim Tinh","Mộc Tinh","Thổ Tinh","Mặt Trời"] (Moon, Mars, Venus, Jupiter, Saturn, Sun)',
    'P_earth=float(input("Nhập trọng lượng của em, tính theo N: "))': 'P_earth=float(input("Enter your weight in N: "))',
    'k=int(input("Nhập số thứ tự hành tinh\\n"+string(planet)+": "))': 'k=int(input("Enter the number of the planet\\n"+string(planet)+": "))',
    'print("Trọng lượng của em trên",planet[k-1],"là: ",P,"N")': 'print("Your weight on",planet[k-1],"is: ",P,"N")',
    "1. Mặt Trăng": "1. Moon",
    "1. Mặt Trăng 2. Hỏa Tinh": "1. Moon 2. Mars",
    "1. Mặt Trăng 2. Hỏa Tinh 3. Kim Tinh": "1. Moon 2. Mars 3. Venus",
    "1. Mặt Trăng 2. Hỏa Tinh 3. Kim Tinh 4. Mộc Tinh": "1. Moon 2. Mars 3. Venus 4. Jupiter",
    "1. Mặt Trăng 2. Hỏa Tinh 3. Kim Tinh 4. Mộc Tinh 5. Thổ Tinh": "1. Moon 2. Mars 3. Venus 4. Jupiter 5. Saturn",
    "1. Mặt Trăng 2. Hỏa Tinh 3. Kim Tinh 4. Mộc Tinh 5. Thổ Tinh 6. Mặt Trời": "1. Moon 2. Mars 3. Venus 4. Jupiter 5. Saturn 6. Sun",
    "Mặt Trăng": "Moon",
    "Hỏa Tinh": "Mars",
    "Kim Tinh": "Venus",
    "Mộc Tinh": "Jupiter",
    "Thổ Tinh": "Saturn",
    "Mặt Trời": "Sun",
    "Trọng lượng của em trên Mặt Trăng là 97.2N": "Your weight on the Moon is 97.2N",
    "Kiểm tra tính hợp lệ của ba tham số ngày, tháng, năm.": "Check whether three values – day, month, year – make a valid date.",
    "Chương trình sẽ yêu cầu nhập ba số tự nhiên: ngày, tháng, năm từ bàn phím theo khuôn dạng, ví dụ nhập 08-02-2021. Chương trình sẽ thông báo bộ dữ liệu đã nhập là hợp lệ hay không hợp lệ.": "The program asks for three natural numbers – day, month, year – from the keyboard in a fixed format, for example 08-02-2021. It then says whether the input is valid or not valid.",
    "Kiểm tra tính hợp lệ của ngày tháng năm nhập vào": "Check whether the input date is valid",
    "Ba số tự nhiên: ngày, tháng, năm": "Three natural numbers: day, month, year",
    "Thông báo ngày tháng năm nhập vào là hợp lệ hay không hợp lệ": "A message saying whether the date is valid or not valid",
    "Nhập ngày-tháng-năm": "Input day-month-year",
    "Kiểm tra năm nhuận": "Leap year?",
    "Tách ra và lưu vào danh sách, đổi sang số nguyên": "Split into a list and change to integers",
    "Tháng2=29 ngày": "February = 29 days",
    "Tháng2 =28 ngày": "February = 28 days",
    "Kiểm tra ngày, tháng năm": "Check the day, month, year",
    "Ngày tháng năm hợp lệ": "Valid date",
    "Ngày tháng năm không hợp lệ": "Invalid date",
    'date=input("Nhập thời gian theo dạng ngày - tháng - năm: ")': 'date=input("Enter a date as day - month - year: ")',
    'print(day,"-",month,"-",year,"là hợp lệ")': 'print(day,"-",month,"-",year,"is valid")',
    'print("Bộ dữ liệu đã nhập không hợp lệ")': 'print("The input data is not valid")',
    "20-10-2022 là hợp lệ": "20-10-2022 is valid",
    "Bộ dữ liệu đã nhập không hợp lệ": "The input data is not valid",
    "LUYỆN TẬP": "EXERCISE",
    "#Chương trình chính:": "#Main program:",
    "# Chương trình chính:": "# Main program:",
    'n=int(input("Nhập số học sinh của lớp: "))': 'n=int(input("Enter the number of students in the class: "))',
    'hoten=input("Nhập họ tên học sinh thứ "+str(k+1)+": ")': 'hoten=input("Enter the full name of student "+str(k+1)+": ")',
    'print("Danh sách lớp theo tên đã sắp xếp là:")': 'print("The sorted class list is:")',
    "‘Lê Văn Mạnh’": "‘Lê Văn Mạnh’",
    "‘Trần Thị Lan’": "‘Trần Thị Lan’",
    "‘Phan Nhật Minh’": "‘Phan Nhật Minh’",
    "[‘Trần Thị Lan’,‘Lê Văn Mạnh’,‘Phan Nhật Minh’]": "[‘Trần Thị Lan’,‘Lê Văn Mạnh’,‘Phan Nhật Minh’]",
    "[‘Lê Văn Mạnh’,‘Phan Nhật Minh’,‘Trần Thị Lan’]": "[‘Lê Văn Mạnh’,‘Phan Nhật Minh’,‘Trần Thị Lan’]",
    "[‘Lê Văn Mạnh’,‘Trần Thị Lan’,‘Phan Nhật Minh’]": "[‘Lê Văn Mạnh’,‘Trần Thị Lan’,‘Phan Nhật Minh’]",
    "VẬN DỤNG": "APPLICATION",
    "Bài 1:": "Problem 1:",
    "Bài 2:": "Problem 2:",
    "Cách tính:": "How we count:",
    "Bài 1-1: Nhập số tự nhiên n và tính ra ngày tháng năm": "Problem 1-1: input a natural number n and find the date",
    'd=int(input("Nhập số ngày tính từ 1/1/1900: "))': 'd=int(input("Enter the day number counted from 1/1/1900: "))',
    'print("Đó là ngày ",dd," tháng ",mm," năm ",year)': 'print("It is day ",dd," month ",mm," year ",year)',
    "Bài 1-2: Nhập ngày-tháng-năm và tính ra số ngày tương ứng": "Problem 1-2: input day-month-year and find its day number",
    'msg=input("Nhập ngày - tháng - năm: ")': 'msg=input("Enter day - month - year: ")',
    'print("Nhập sai")': 'print("Wrong input")',
    'Alphabet=" AÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬBCDĐEÈÉẺẼẸÊỀẾỂỄỆGHIÌÍỈĨỊKLMN\\ OÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢPQRSTUÙÚỦŨỤƯỪỨỬỮỰVXYỲÝỶỸỴ\\ aàáảãạăằắẳẵặâầấẩẫậbcdđeèéẻẽẹêềếểễệghiìíỉĩịklmn\\ oòóỏõọôồốổỗộơờớởỡợpqrstuùúủũụưừứửữựvxyỳýỷỹỵ"': 'Alphabet=" AÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬBCDĐEÈÉẺẼẸÊỀẾỂỄỆGHIÌÍỈĨỊKLMN\\ OÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢPQRSTUÙÚỦŨỤƯỪỨỬỮỰVXYỲÝỶỸỴ\\ aàáảãạăằắẳẵặâầấẩẫậbcdđeèéẻẽẹêềếểễệghiìíỉĩịklmn\\ oòóỏõọôồốổỗộơờớởỡợpqrstuùúủũụưừứửữựvxyỳýỷỹỵ" (the Vietnamese alphabet order)',
    'hoten=input("Nhập học sinh thứ: "+str(k+1)+": ")': 'hoten=input("Enter student number: "+str(k+1)+": ")',
    'print("Danh sách học sinh trong lớp: ")': 'print("The class list: ")',
    "#So sánh 2 xâu kí tự:": "#Compare 2 strings:",
    "‘Mạnh’": "‘Mạnh’",
    "‘ạ’": "‘ạ’",
    "#Tách riêng phần tên": "#Get the given name",
    "#Thêm khoảng trống để xâu họ tên có độ dài như nhau": "#Add spaces so that all name strings have the same length",
    "#Ghép tên vào họ tên:": "#Put the given name in front of the full name:",
    "[‘Lê’,’Văn’,‘Mạnh’]": "[‘Lê’,’Văn’,‘Mạnh’]",
    "[‘Trần’,’Thị’,‘Lan’]": "[‘Trần’,’Thị’,‘Lan’]",
    "[‘Phan’,’Nhật’,‘Minh’]": "[‘Phan’,’Nhật’,‘Minh’]",
    "‘Mạnh Lê Văn Mạnh’": "‘Mạnh Lê Văn Mạnh’",
    "‘Lan Trần Thị Lan’": "‘Lan Trần Thị Lan’",
    "‘Minh Phan Nhật Minh’": "‘Minh Phan Nhật Minh’",
    "[‘Mạnh Lê Văn Mạnh’, ‘Lan Trần Thị Lan’, ‘Minh Phan Nhật Minh’]": "[‘Mạnh Lê Văn Mạnh’, ‘Lan Trần Thị Lan’, ‘Minh Phan Nhật Minh’]",
    "[‘Lan Trần Thị Lan’,‘Mạnh Lê Văn Mạnh’,‘Minh Phan Nhật Minh’]": "[‘Lan Trần Thị Lan’,‘Mạnh Lê Văn Mạnh’,‘Minh Phan Nhật Minh’]",
    "#Chương trình:": "#Program:",
    'n=int(input("Nhập số tự nhiên n: "))': 'n=int(input("Enter a natural number n: "))',
    'print(n, "không là số nguyên tố")': 'print(n, "is not a prime number")',
    'print(n, "là số nguyên tố")': 'print(n, "is a prime number")',
    'print(n, "là hợp số")': 'print(n, "is a composite number")',
    "VL while 1": "while loop 1",
    "VL while 2": "while loop 2"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we have Lesson 32: Python programming review.", "Hôm nay chúng ta học Bài 32: Ôn tập lập trình Python."],
        ["This is the last lesson of Topic 5. We will review and write programs about names, physics and dates.", "Đây là bài cuối Chủ đề 5. Ta ôn tập và viết chương trình về họ tên, vật lí và ngày tháng."]
      ],
      lenh: [
        ["Open your textbooks to page 153, please.", "Các em mở sách trang 153."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["review", "/rɪˈvjuː/", "ôn tập"], ["programming", "/ˈprəʊɡræmɪŋ/", "lập trình"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We review Python, and we write programs for interdisciplinary problems: problems from physics, maths and everyday life.", "Ôn tập Python và viết chương trình cho bài toán liên môn: vật lí, toán và đời sống."]
      ],
      hoiGV: [["What does “interdisciplinary” mean?", "“Interdisciplinary” nghĩa là gì?", "Using knowledge from many subjects (liên môn)."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["interdisciplinary", "/ˌɪntəˈdɪsəplɪnəri/", "liên môn"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "REVIEW",
          hang: [
            { dap: "PRINT", vt: 1, goiY: { vi: "Lệnh đưa dữ liệu ra màn hình.", en: "The command that shows data on the screen." } },
            { dap: "DEF", vt: 1, goiY: { vi: "Từ khóa bắt đầu dòng định nghĩa hàm.", en: "The keyword at the start of a function definition." } },
            { dap: "VARIABLE", vt: 0, goiY: { vi: "Tên dùng để lưu một giá trị trong chương trình (biến).", en: "A name that stores a value in a program." } },
            { dap: "LIST", vt: 1, goiY: { vi: "Kiểu dữ liệu danh sách, ví dụ [1, 2, 3].", en: "The data type of [1, 2, 3]." } },
            { dap: "RANGE", vt: 4, goiY: { vi: "Hàm tạo vùng giá trị cho vòng lặp for.", en: "The function that gives the values for a for loop." } },
            { dap: "WHILE", vt: 0, goiY: { vi: "Lệnh lặp với số lần lặp chưa biết trước.", en: "The loop with an unknown number of repetitions." } }
          ],
          loiKet: { vi: "REVIEW – ôn tập! Hôm nay ta ôn tập toàn bộ lập trình Python.", en: "REVIEW! Today we review Python programming." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "V-A-R-I-A-B-L-E…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "REVIEW (ôn tập)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Từ khóa REVIEW dẫn vào phần ôn tập. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Kiểu dữ liệu ===== */
    {
      ppt: 3, tieu: { vi: "Ôn tập: kiểu dữ liệu cơ bản", en: "Review: basic data types" },
      giang: [
        ["Python has four basic data types: int, float, bool and str.", "Python có bốn kiểu dữ liệu cơ bản: int, float, bool và str."],
        ["int is for integers, float is for real numbers, bool is True or False, str is for strings.", "int là số nguyên, float là số thực, bool là True hoặc False, str là xâu kí tự."]
      ],
      hoiGV: [
        ["What is the type of 10.25?", "10.25 có kiểu gì?", "float"],
        ["What is the type of \"5\"?", "\"5\" có kiểu gì?", "str – it is in quotes (xâu, vì có dấu nháy)."]
      ],
      tu: [["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"], ["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["string", "/strɪŋ/", "xâu kí tự"], ["Boolean", "/ˈbuːliən/", "kiểu logic"]],
      meo: "Đã sửa trên trang web: str: “A”, “hello” (nháy cong) → \"A\", \"hello\" (nháy thẳng, đúng cú pháp Python)."
    },

    /* ===== 4. Biến, lệnh gán ===== */
    {
      ppt: 4, tieu: { vi: "Ôn tập: biến và lệnh gán", en: "Review: variables and assignment" },
      giang: [
        ["We use the assignment statement to give a value to a variable.", "Dùng lệnh gán để gán giá trị cho biến."],
        ["x, y, z = 1, 2, \"Hello\" assigns three variables at once. Then t = 2*x + 3*y = 8.", "x, y, z = 1, 2, \"Hello\" gán ba biến cùng lúc. Sau đó t = 2*x + 3*y = 8."]
      ],
      hoiGV: [["If x = 3 and y = 1, what is t?", "Nếu x = 3, y = 1 thì t bằng bao nhiêu?", "9"]],
      tu: [["assignment", "/əˈsaɪnmənt/", "lệnh gán"], ["value", "/ˈvæljuː/", "giá trị"]],
      meo: "Đã sửa trên trang web: x,y,z=1,2,”Hello” → x,y,z=1,2,\"Hello\" (nháy cong → nháy thẳng)."
    },

    /* ===== 5. Vào ra ===== */
    {
      ppt: 5, tieu: { vi: "Ôn tập: lệnh vào ra", en: "Review: input and output" },
      giang: [
        ["input() reads data from the keyboard. It always returns a string.", "input() nhập dữ liệu từ bàn phím, luôn trả lại một xâu."],
        ["print() shows values on the screen.", "print() đưa giá trị ra màn hình."]
      ],
      hoiGV: [["n = input(\"Nhập n: \"). We type 5. What is the type of n?", "n = input(\"Nhập n: \"). Gõ 5. n có kiểu gì?", "str – we need int() to change it (xâu, cần int() để đổi)."]],
      tu: [["keyboard", "/ˈkiːbɔːd/", "bàn phím"], ["screen", "/skriːn/", "màn hình"]],
      meo: "Đã sửa trên trang web: n=input(“Nhập n: “) và print(“n=“,n) dùng nháy cong → nháy thẳng."
    },

    /* ===== 6. if ===== */
    {
      ppt: 6, tieu: { vi: "Ôn tập: lệnh rẽ nhánh if", en: "Review: the if statement" },
      giang: [
        ["if … else: if the condition is true, Python runs block 1; otherwise it runs block 2.", "if … else: điều kiện đúng thì thực hiện nhóm lệnh 1, ngược lại thực hiện nhóm lệnh 2."],
        ["if … elif … else lets us check many conditions one after another.", "if … elif … else cho phép kiểm tra nhiều điều kiện lần lượt."]
      ],
      hoiGV: [["Which block runs if condition 1 is false and condition 2 is true?", "Điều kiện 1 sai, điều kiện 2 đúng thì nhóm lệnh nào chạy?", "Block 2 (nhóm lệnh 2)."]],
      tu: [["condition", "/kənˈdɪʃn/", "điều kiện"], ["block", "/blɒk/", "nhóm lệnh"], ["branch", "/brɑːntʃ/", "rẽ nhánh"]]
    },

    /* ===== 7. Lặp ===== */
    {
      ppt: 7, tieu: { vi: "Ôn tập: lệnh lặp for, while", en: "Review: for and while loops" },
      giang: [
        ["We use for when we know the number of repetitions, and while when we do not.", "Dùng for khi biết trước số lần lặp, dùng while khi chưa biết."],
        ["The while loop runs as long as the condition is true. Here i goes from 0 while i < n.", "Vòng while chạy khi điều kiện còn đúng. Ở đây i từ 0, lặp khi i < n."]
      ],
      hoiGV: [
        ["How many times does for i in range(5) run?", "for i in range(5) lặp mấy lần?", "5 times: i = 0 to 4."],
        ["What happens if we forget i = i + 1?", "Nếu quên i = i + 1 thì sao?", "An infinite loop (lặp vô hạn)."]
      ],
      tu: [["loop", "/luːp/", "vòng lặp"], ["repeat", "/rɪˈpiːt/", "lặp lại"], ["infinite loop", "/ˈɪnfɪnət luːp/", "vòng lặp vô hạn"]]
    },

    /* ===== 8. Danh sách ===== */
    {
      ppt: 8, tieu: { vi: "Ôn tập: kiểu danh sách", en: "Review: lists" },
      giang: [
        ["A list can store many values of different types. Indexes start at 0.", "Danh sách lưu nhiều giá trị, có thể khác kiểu. Chỉ số bắt đầu từ 0."],
        ["Useful methods: append, insert, remove, clear.", "Các lệnh hay dùng: append, insert, remove, clear."]
      ],
      hoiGV: [
        ["What is A[2]?", "A[2] là gì?", "\"One\""],
        ["A.append(5). What is len(A)?", "A.append(5). len(A) bằng bao nhiêu?", "5"]
      ],
      tu: [["index", "/ˈɪndeks/", "chỉ số"], ["insert", "/ɪnˈsɜːt/", "chèn"], ["remove", "/rɪˈmuːv/", "xóa"]],
      meo: "Đã sửa trên trang web: A=[1,1.5,”One”,True] → A=[1,1.5,\"One\",True] (nháy cong → nháy thẳng)."
    },

    /* ===== 9. Xâu ===== */
    {
      ppt: 9, tieu: { vi: "Ôn tập: xâu kí tự", en: "Review: strings" },
      giang: [
        ["A string is a sequence of characters. s = \"Xin chào\" has 8 characters, including the space.", "Xâu là dãy kí tự. s = \"Xin chào\" có 8 kí tự, kể cả dấu cách."],
        ["Useful methods: split, join, find, upper, lower, title.", "Các lệnh hay dùng: split, join, find, upper, lower, title."]
      ],
      hoiGV: [
        ["What is s[4]?", "s[4] là gì?", "\"c\""],
        ["What does s.upper() give?", "s.upper() cho kết quả gì?", "\"XIN CHÀO\""]
      ],
      tu: [["character", "/ˈkærəktə(r)/", "kí tự"], ["split", "/splɪt/", "tách"], ["join", "/dʒɔɪn/", "nối"]],
      meo: "Đã sửa trên trang web: s=“Xin chào” → s=\"Xin chào\" (nháy thẳng) và nhãn chỉ số S[0]…S[7] → s[0]…s[7] (Python phân biệt chữ hoa, thường: biến tên là s). Lưu ý: join được gọi trên xâu nối, ví dụ \" \".join(danh_sách)."
    },

    /* ===== 10. Hàm ===== */
    {
      ppt: 10, tieu: { vi: "Ôn tập: hàm", en: "Review: functions" },
      giang: [
        ["We define a function with def, a name and parameters. return gives back a value.", "Khai báo hàm bằng def, tên hàm và tham số; return trả lại giá trị."],
        ["The main program calls our functions A and B, and Python's built-in functions.", "Chương trình chính gọi các hàm A, B ta viết và các hàm có sẵn của Python."]
      ],
      hoiGV: [
        ["What is the difference between a parameter and an argument?", "Tham số và đối số khác nhau thế nào?", "Parameter: in the def line; argument: the value in the call (tham số ở dòng def, đối số là giá trị khi gọi)."],
        ["Name three built-in functions.", "Kể ba hàm có sẵn.", "print, input, len, int, range…"]
      ],
      tu: [["parameter", "/pəˈræmɪtə(r)/", "tham số"], ["argument", "/ˈɑːɡjumənt/", "đối số"], ["built-in function", "/ˌbɪlt ˈɪn ˈfʌŋkʃn/", "hàm có sẵn"]]
    },

    /* ---- Thêm: kiểm tra nhanh ôn tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Kiểm tra nhanh: ôn tập kiến thức", en: "Quick check: review" },
      khoi: [
        { hoi: {
          cau: { vi: "s = \"Xin chào\". len(s) bằng bao nhiêu?", en: "s = \"Xin chào\". What is len(s)?" },
          chon: [{ vi: "7", en: "7" }, { vi: "8", en: "8" }, { vi: "2", en: "2" }, { vi: "9", en: "9" }],
          dung: 1,
          giai: { vi: "8 kí tự: X, i, n, dấu cách, c, h, à, o.", en: "8 characters: X, i, n, space, c, h, à, o." }
        } },
        { hoi: {
          cau: { vi: "\"Nguyễn Thị Mai Hương\".split() cho bao nhiêu phần tử?", en: "How many elements does \"Nguyễn Thị Mai Hương\".split() give?" },
          chon: [{ vi: "1", en: "1" }, { vi: "3", en: "3" }, { vi: "4", en: "4" }, { vi: "20", en: "20" }],
          dung: 2,
          giai: { vi: "Tách theo dấu cách: ['Nguyễn', 'Thị', 'Mai', 'Hương'].", en: "Split at the spaces: ['Nguyễn', 'Thị', 'Mai', 'Hương']." }
        } },
        { hoi: {
          cau: { vi: "Kết quả của int(\"7\") + 3?", en: "What is int(\"7\") + 3?" },
          chon: [{ vi: "\"73\"", en: "\"73\"" }, { vi: "10", en: "10" }, { vi: "Báo lỗi", en: "An error" }, { vi: "73", en: "73" }],
          dung: 1,
          giai: { vi: "int(\"7\") = 7, 7 + 3 = 10.", en: "int(\"7\") = 7, 7 + 3 = 10." }
        } }
      ],
      giang: [["Let's check what you remember. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 11. Ba nhiệm vụ ===== */
    {
      ppt: 11, tieu: { vi: "Ba nhiệm vụ thực hành", en: "Three practice tasks" },
      giang: [
        ["Now we have three tasks.", "Bây giờ chúng ta có ba nhiệm vụ."],
        ["Task 1: names. Task 2: weight on other planets. Task 3: checking a date.", "Nhiệm vụ 1: họ tên. Nhiệm vụ 2: trọng lượng trên các hành tinh. Nhiệm vụ 3: kiểm tra ngày tháng."]
      ],
      tu: [["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 12. NV1 – xác định bài toán ===== */
    {
      ppt: 12, tieu: { vi: "Nhiệm vụ 1: xác định bài toán", en: "Task 1: define the problem" },
      giang: [
        ["Task 1: input a full name, for example Nguyễn Thị Mai Hương.", "Nhiệm vụ 1: nhập họ tên đầy đủ, ví dụ Nguyễn Thị Mai Hương."],
        ["Then print the family name Nguyễn, the given name Hương and the middle name Thị Mai.", "Rồi in họ Nguyễn, tên Hương và tên đệm Thị Mai."]
      ],
      hoiGV: [
        ["In Vietnamese names, which word is the family name?", "Trong họ tên tiếng Việt, từ nào là họ?", "The first word (từ đầu tiên)."],
        ["In English names, where is the family name?", "Trong tên tiếng Anh, họ đứng ở đâu?", "At the end, for example John Smith (ở cuối)."]
      ],
      tu: [["full name", "/fʊl neɪm/", "họ tên đầy đủ"], ["family name", "/ˈfæməli neɪm/", "họ"], ["given name", "/ˈɡɪvn neɪm/", "tên"], ["middle name", "/ˈmɪdl neɪm/", "tên đệm"]]
    },

    /* ===== 13. NV1 – thuật toán ===== */
    {
      ppt: 13, tieu: { vi: "Nhiệm vụ 1: mô tả thuật toán", en: "Task 1: describe the algorithm" },
      giang: [
        ["We split the name into a list of words. The first word is the family name, the last word is the given name.", "Tách họ tên thành danh sách các từ. Từ đầu là họ, từ cuối là tên."],
        ["If the list has more than 2 words, the words in the middle are the middle name.", "Nếu danh sách có hơn 2 từ, các từ ở giữa là tên đệm."]
      ],
      hoiGV: [["Which index is the given name in a list of n words?", "Trong danh sách n từ, tên có chỉ số nào?", "n - 1 (the last one)."]],
      tu: [["word", "/wɜːd/", "từ"], ["last", "/lɑːst/", "cuối cùng"]]
    },

    /* ===== 14. NV1 – chương trình ===== */
    {
      ppt: 14, tieu: { vi: "Nhiệm vụ 1: chương trình", en: "Task 1: the program" },
      giang: [
        ["slist = hoten.split() makes the list. ho = slist[0], ten = slist[n-1].", "slist = hoten.split() tạo danh sách. ho = slist[0], ten = slist[n-1]."],
        ["dem = \" \".join(slist[1:n-1]) joins the middle words with spaces.", "dem = \" \".join(slist[1:n-1]) nối các từ ở giữa bằng dấu cách."],
        ["We print the middle name only if n > 2.", "Chỉ in tên đệm khi n > 2."]
      ],
      hoiGV: [
        ["What is slist[1:3] for Nguyễn Thị Mai Hương?", "Với Nguyễn Thị Mai Hương, slist[1:3] là gì?", "['Thị', 'Mai']"],
        ["Why do we check n > 2?", "Vì sao kiểm tra n > 2?", "A two-word name has no middle name (tên 2 từ không có đệm)."]
      ],
      tu: [["slice", "/slaɪs/", "lát cắt (đoạn con)"], ["join", "/dʒɔɪn/", "nối"]],
      meo: "Mã đúng (theo SGK tr. 153). Xâu \"Tên của em là \" có dấu cách cuối nên kết quả in có hai dấu cách – không sao. SGK viết “Trong Bài 25 chúng ta sẽ biết …” nên hiểu là “đã biết”."
    },

    /* ===== 15. NV1 – kiểm thử ===== */
    {
      ppt: 15, tieu: { vi: "Nhiệm vụ 1: kiểm thử", en: "Task 1: testing" },
      giang: [
        ["Test 1: Vũ Thị Ý Nhi. n = 4, the family name is Vũ, the given name is Nhi, the middle name is Thị Ý.", "Thử 1: Vũ Thị Ý Nhi. n = 4, họ Vũ, tên Nhi, đệm Thị Ý."],
        ["Test 2: Lê Vân. n = 2, so there is no middle name.", "Thử 2: Lê Vân. n = 2 nên không có tên đệm."]
      ],
      hoiGV: [["What happens with a one-word name, like An?", "Tên chỉ một từ, ví dụ An, thì sao?", "Family name and given name are both An; no error (họ và tên đều là An, không lỗi)."]],
      tu: [["test", "/test/", "kiểm thử"]]
    },

    /* ---- Thêm: thử ngay NV1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: tách họ, đệm, tên", en: "Try it: family, middle and given names" },
      khoi: [
        { p: { vi: "Đổi họ tên trong ô “Dữ liệu vào” (thử tên của em, tên 2 từ, tên 5 từ) rồi bấm ▶ Chạy.", en: "Change the name in the input box (try your own name, a 2-word name, a 5-word name) and click ▶ Chạy (Run)." } },
        { py: "hoten = input(\"Nhập họ tên đầy đủ của em: \")\nslist = hoten.split()\nn = len(slist)\nho = slist[0]\nten = slist[n-1]\ndem = \" \".join(slist[1:n-1])\nprint(\"Tên của em là\", ten)\nprint(\"Họ của em là\", ho)\nif n > 2:\n    print(\"Đệm của em là\", dem)", vao: "Nguyễn Thị Mai Hương" }
      ],
      giang: [["Run the cell with your own name.", "Chạy ô với họ tên của em."]],
      hoiGV: [["What does the program print for Tôn Nữ Thị Hà?", "Với Tôn Nữ Thị Hà chương trình in gì?", "Tên: Hà, Họ: Tôn, Đệm: Nữ Thị."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 16. Chuyển NV2 ===== */
    {
      ppt: 16, tieu: { vi: "Chuyển sang Nhiệm vụ 2", en: "Moving on to Task 2" },
      giang: [["Well done! Now let's move on to Task 2.", "Tốt lắm! Bây giờ chuyển sang Nhiệm vụ 2."]]
    },

    /* ===== 17. NV2 – xác định bài toán ===== */
    {
      ppt: 17, tieu: { vi: "Nhiệm vụ 2: trọng lượng trên các hành tinh", en: "Task 2: your weight on other planets" },
      giang: [
        ["Task 2 is a physics problem. Input your weight on the Earth, in newtons.", "Nhiệm vụ 2 là bài toán vật lí. Nhập trọng lượng của em trên Trái Đất, đơn vị niutơn."],
        ["The program calculates your weight on another planet, like the Moon or Mars.", "Chương trình tính trọng lượng của em trên hành tinh khác, như Mặt Trăng hay Hỏa tinh."]
      ],
      hoiGV: [["What is the difference between weight and mass?", "Trọng lượng và khối lượng khác nhau thế nào?", "Weight is a force in N and changes; mass is in kg and does not change (trọng lượng là lực, khối lượng không đổi)."]],
      tu: [["weight", "/weɪt/", "trọng lượng"], ["mass", "/mæs/", "khối lượng"], ["planet", "/ˈplænɪt/", "hành tinh"], ["newton", "/ˈnjuːtn/", "niutơn (N)"]]
    },

    /* ===== 18. Kiến thức vật lí ===== */
    {
      ppt: 18, tieu: { vi: "Nhiệm vụ 2: kiến thức vật lí", en: "Task 2: physics background" },
      giang: [
        ["P = m × g. On the Earth, g = 9.8 m/s². Your mass m = P0 / 9.8 does not change.", "P = m × g. Trên Trái Đất g = 9,8 m/s². Khối lượng m = P0 / 9,8 không đổi."],
        ["So on another planet, P = P0 / 9.8 × g. On the Moon, g = 1.62 m/s².", "Vậy trên hành tinh khác P = P0 / 9,8 × g. Trên Mặt Trăng g = 1,62 m/s²."]
      ],
      hoiGV: [
        ["Your weight on the Earth is 490 N. What is your mass?", "Trọng lượng trên Trái Đất 490 N. Khối lượng là bao nhiêu?", "50 kg."],
        ["What is your weight on the Moon?", "Trên Mặt Trăng trọng lượng là bao nhiêu?", "50 × 1.62 = 81 N."]
      ],
      tu: [["gravitational acceleration", "/ˌɡrævɪˈteɪʃənl əkˌseləˈreɪʃn/", "gia tốc trọng trường"], ["formula", "/ˈfɔːmjələ/", "công thức"]],
      meo: "Liên môn Vật lí 10: liên hệ bài trọng lực. SGK gọi danh sách gravities là “các trọng lực tương ứng” nhưng thực chất là gia tốc trọng trường g (m/s²)."
    },

    /* ===== 19. NV2 – thuật toán ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 2: mô tả thuật toán", en: "Task 2: describe the algorithm" },
      giang: [
        ["Step 1: input your weight P0 and choose a planet. Step 2: get g of that planet.", "Bước 1: nhập trọng lượng P0 và chọn hành tinh. Bước 2: lấy g của hành tinh đó."],
        ["Step 3: calculate P = P0 × g / 9.8. Step 4: show the result.", "Bước 3: tính P = P0 × g / 9,8. Bước 4: hiển thị kết quả."]
      ],
      hoiGV: [["Where do we store the values of g?", "Ta lưu các giá trị g ở đâu?", "In the list gravities (danh sách gravities)."]]
    },

    /* ===== 20. NV2 – chương trình ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 2: chương trình weight.py", en: "Task 2: the program weight.py" },
      giang: [
        ["The function string(w) makes a menu: 1. Mặt Trăng 2. Hỏa Tinh and so on.", "Hàm string(w) tạo thực đơn: 1. Mặt Trăng 2. Hỏa Tinh …"],
        ["planet and gravities are two lists in the same order. The user enters a number k, so g = gravities[k-1].", "planet và gravities là hai danh sách cùng thứ tự. Người dùng nhập số k, g = gravities[k-1]."],
        ["round(…, 3) rounds the result to three decimal places.", "round(…, 3) làm tròn kết quả đến 3 chữ số thập phân."]
      ],
      hoiGV: [
        ["Why do we write k-1?", "Vì sao viết k-1?", "The menu starts at 1, list indexes start at 0 (thực đơn đánh số từ 1, chỉ số từ 0)."],
        ["Which planet is number 4?", "Hành tinh số 4 là gì?", "Mộc Tinh – Jupiter (g = 24.79)."]
      ],
      tu: [["menu", "/ˈmenjuː/", "thực đơn (danh sách lựa chọn)"], ["decimal place", "/ˈdesɪml pleɪs/", "chữ số thập phân"]],
      meo: "Mã đúng theo SGK. Thứ tự trong planet là …, Mộc Tinh, Thổ Tinh, … (khác thứ tự liệt kê ở đề bài). Nhập k = 0 không báo lỗi mà lấy gravities[-1] = Mặt Trời – câu hỏi hay cho học sinh giỏi; k = 7 báo IndexError."
    },

    /* ===== 21. Kiểm thử hàm string ===== */
    {
      ppt: 21, tieu: { vi: "Nhiệm vụ 2: kiểm thử hàm string()", en: "Task 2: testing the function string()" },
      giang: [
        ["Let's trace the function string(planet). i goes from 0 to 5.", "Cùng lần theo hàm string(planet): i chạy từ 0 đến 5."],
        ["Each time, we add the number i+1, a dot, the planet name and a space to s.", "Mỗi lần thêm vào s: số i+1, dấu chấm, tên hành tinh và dấu cách."]
      ],
      hoiGV: [["Why do we need str(i+1)?", "Vì sao cần str(i+1)?", "We cannot add a number to a string (không cộng số với xâu được)."]],
      tu: [["trace", "/treɪs/", "lần theo, theo dõi"], ["concatenate", "/kənˈkætəneɪt/", "nối xâu"]]
    },

    /* ===== 22. Kiểm thử chương trình ===== */
    {
      ppt: 22, tieu: { vi: "Nhiệm vụ 2: kiểm thử chương trình", en: "Task 2: testing the program" },
      giang: [
        ["Test: P_earth = 588 N, k = 1, the Moon. Grp = 1.62.", "Thử: P_earth = 588 N, k = 1 (Mặt Trăng). Grp = 1,62."],
        ["P = 588 × 1.62 / 9.8 = 97.2 N.", "P = 588 × 1,62 / 9,8 = 97,2 N."]
      ],
      hoiGV: [["What is your mass if your weight is 588 N?", "Trọng lượng 588 N thì khối lượng bao nhiêu?", "60 kg."]],
      meo: "Theo mã, dòng in thực tế là “Trọng lượng của em trên Mặt Trăng là:  97.2 N” (có dấu hai chấm và dấu cách trước N); bảng trên slide ghi gọn."
    },

    /* ===== 23. Video NV2 ===== */
    {
      ppt: 23, tieu: { vi: "Nhiệm vụ 2 (làm mẫu)", en: "Task 2 (demo)" },
      giang: [["Watch the demo. Try different planets.", "Các em xem minh họa. Thử với các hành tinh khác nhau."]],
      lenh: [["Watch carefully, then do the same on your computer.", "Xem kĩ rồi làm tương tự trên máy."]]
    },

    /* ---- Thêm: thử ngay NV2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: weight.py", en: "Try it: weight.py" },
      khoi: [
        { p: { vi: "Dòng 1 của “Dữ liệu vào”: trọng lượng (N); dòng 2: số thứ tự hành tinh (1–6).", en: "Input line 1: your weight (N); line 2: the planet number (1–6)." } },
        { py: "def string(w):\n    s = \"\"\n    for i in range(len(w)):\n        s = s+str(i+1)+\". \"+w[i] + \" \"\n    return s\nplanet = [\"Mặt Trăng\",\"Hỏa Tinh\",\"Kim Tinh\",\"Mộc Tinh\",\"Thổ Tinh\",\"Mặt Trời\"]\ngravities = [1.62, 3.711, 8.83, 24.79, 10.44, 274.0]\nP_earth = float(input(\"Nhập trọng lượng của em, tính theo N: \"))\nk = int(input(\"Nhập số thứ tự hành tinh\\n\"+string(planet)+\": \"))\nGrp = gravities[k-1]\nP = round(P_earth*Grp/9.8,3)\nprint(\"Trọng lượng của em trên\",planet[k-1],\"là:\",P,\"N\")", vao: "588\\n1" },
        { py: "# Thêm: in trọng lượng trên TẤT CẢ các hành tinh\nplanet = [\"Mặt Trăng\",\"Hỏa Tinh\",\"Kim Tinh\",\"Mộc Tinh\",\"Thổ Tinh\",\"Mặt Trời\"]\ngravities = [1.62, 3.711, 8.83, 24.79, 10.44, 274.0]\nP_earth = 588\nfor i in range(len(planet)):\n    print(planet[i], \":\", round(P_earth*gravities[i]/9.8, 3), \"N\")" }
      ],
      giang: [
        ["Run the first cell: on the Moon, 588 N becomes 97.2 N.", "Chạy ô đầu: 588 N trên Mặt Trăng còn 97,2 N."],
        ["The second cell uses a for loop to show all the planets at once.", "Ô thứ hai dùng vòng for in tất cả các hành tinh một lần."]
      ],
      hoiGV: [["On which planet are you the heaviest? Why?", "Ở hành tinh nào em nặng nhất? Vì sao?", "On the Sun (Mặt Trời) – g = 274 m/s² is the biggest."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 24. Chuyển NV3 ===== */
    {
      ppt: 24, tieu: { vi: "Chuyển sang Nhiệm vụ 3", en: "Moving on to Task 3" },
      giang: [["Great! Now let's do Task 3.", "Rất tốt! Bây giờ làm Nhiệm vụ 3."]]
    },

    /* ===== 25. NV3 – xác định bài toán ===== */
    {
      ppt: 25, tieu: { vi: "Nhiệm vụ 3: kiểm tra ngày tháng năm", en: "Task 3: checking a date" },
      giang: [
        ["Task 3: input a date in the format day-month-year, for example 08-02-2021.", "Nhiệm vụ 3: nhập ngày theo dạng ngày-tháng-năm, ví dụ 08-02-2021."],
        ["The program says whether the date is valid or not.", "Chương trình thông báo ngày đó hợp lệ hay không."]
      ],
      hoiGV: [
        ["Is 31-04-2022 valid?", "31-04-2022 có hợp lệ không?", "No – April has 30 days (không, tháng 4 có 30 ngày)."],
        ["Is 29-02-2024 valid?", "29-02-2024 có hợp lệ không?", "Yes – 2024 is a leap year (có, 2024 là năm nhuận)."]
      ],
      tu: [["date", "/deɪt/", "ngày tháng"], ["valid", "/ˈvælɪd/", "hợp lệ"], ["format", "/ˈfɔːmæt/", "khuôn dạng"]]
    },

    /* ===== 26. NV3 – thuật toán ===== */
    {
      ppt: 26, tieu: { vi: "Nhiệm vụ 3: mô tả thuật toán", en: "Task 3: describe the algorithm" },
      giang: [
        ["Split the input at “-” and change the parts to integers.", "Tách dữ liệu tại dấu “-” và đổi sang số nguyên."],
        ["If the year is a leap year, February has 29 days; otherwise 28 days. Then check the day and the month.", "Nếu năm nhuận, tháng 2 có 29 ngày; ngược lại 28 ngày. Rồi kiểm tra ngày và tháng."]
      ],
      hoiGV: [["What is the rule for leap years?", "Quy tắc năm nhuận là gì?", "Divisible by 400, or by 4 but not by 100."]],
      tu: [["leap year", "/liːp jɪə(r)/", "năm nhuận"], ["February", "/ˈfebruəri/", "tháng Hai"]]
    },

    /* ===== 27. NV3 – chương trình ===== */
    {
      ppt: 27, tieu: { vi: "Nhiệm vụ 3: chương trình date.py", en: "Task 3: the program date.py" },
      giang: [
        ["The list thang has the number of days in each month. thang[1] is February.", "Danh sách thang chứa số ngày từng tháng; thang[1] là tháng Hai."],
        ["date.split(\"-\") splits at the dash. The condition 1 <= month <= 12 and 1 <= day <= thang[month-1] checks the date.", "date.split(\"-\") tách tại dấu gạch ngang. Điều kiện 1 <= month <= 12 và 1 <= day <= thang[month-1] kiểm tra ngày."]
      ],
      hoiGV: [
        ["Why do we check month before thang[month-1]?", "Vì sao kiểm tra month trước thang[month-1]?", "If month = 13, thang[12] would be an IndexError; and stops early (and dừng sớm nên không lỗi)."],
        ["What happens if we enter 08/02/2021?", "Nếu nhập 08/02/2021 thì sao?", "An error – there is no “-” (báo lỗi vì không có dấu “-”)."]
      ],
      tu: [["dash", "/dæʃ/", "dấu gạch ngang"], ["split", "/splɪt/", "tách"]],
      meo: "Mã đúng theo SGK tr. 155. Chương trình chỉ kiểm tra lịch, không kiểm tra khuôn dạng: nhập sai dạng (thiếu “-”, có chữ) sẽ báo lỗi IndexError/ValueError."
    },

    /* ===== 28. NV3 – kiểm thử ===== */
    {
      ppt: 28, tieu: { vi: "Nhiệm vụ 3: kiểm thử", en: "Task 3: testing" },
      giang: [
        ["Test 1: 20-10-2022 gives the list ['20', '10', '2022'], so the date is valid.", "Thử 1: 20-10-2022 cho danh sách ['20', '10', '2022'], ngày hợp lệ."],
        ["Test 2: 29-2-2001. 2001 is not a leap year, so February has 28 days: not valid.", "Thử 2: 29-2-2001. 2001 không nhuận, tháng 2 có 28 ngày: không hợp lệ."]
      ],
      hoiGV: [["Give a test that checks the leap-year rule for 1900.", "Cho một bộ thử kiểm tra quy tắc năm nhuận với năm 1900.", "29-02-1900 → not valid (không hợp lệ)."]],
      meo: "Theo mã, dòng in thực tế là “20 - 10 - 2022 là hợp lệ” (print thêm dấu cách quanh “-”); bảng trên slide ghi gọn."
    },

    /* ===== 29. Video NV3 ===== */
    {
      ppt: 29, tieu: { vi: "Nhiệm vụ 3 (làm mẫu)", en: "Task 3 (demo)" },
      giang: [["Watch me on the computer. Several dates are tested.", "Các em xem thầy/cô làm mẫu trên máy: thử nhiều ngày khác nhau."]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay NV3 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: date.py", en: "Try it: date.py" },
      khoi: [
        { p: { vi: "Thử: 08-02-2021 · 29-02-2020 · 29-02-2021 · 29-02-1900 · 29-02-2000 · 31-04-2022 · 15-13-2022.", en: "Try: 08-02-2021 · 29-02-2020 · 29-02-2021 · 29-02-1900 · 29-02-2000 · 31-04-2022 · 15-13-2022." } },
        { py: "thang = [31,28,31,30,31,30,31,31,30,31,30,31]\ndef nhuan(year):\n    return year%400 == 0 or (year%4 == 0 and year%100 != 0)\ndate = input(\"Nhập thời gian theo dạng ngày - tháng - năm: \")\ntg = date.split(\"-\")\nday,month,year = int(tg[0]),int(tg[1]),int(tg[2])\nif nhuan(year):\n    thang[1] = 29\nelse:\n    thang[1] = 28\nif year > 0 and 1 <= month <= 12 and 1<= day <= thang[month-1]:\n    print(day,\"-\",month,\"-\",year, \"là hợp lệ\")\nelse:\n    print(\"Bộ dữ liệu đã nhập không hợp lệ\")", vao: "08-02-2021" }
      ],
      giang: [["Test all seven dates. Which ones are valid?", "Thử cả bảy ngày. Ngày nào hợp lệ?"]],
      hoiGV: [["Which dates are valid?", "Những ngày nào hợp lệ?", "08-02-2021, 29-02-2020, 29-02-2000."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ---- Thêm: kiểm tra nhanh nhiệm vụ ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh: ba nhiệm vụ", en: "Quick check: the three tasks" },
      khoi: [
        { hoi: {
          cau: { vi: "slist = [\"Lê\", \"Văn\", \"Tám\"], n = 3. \" \".join(slist[1:n-1]) là gì?", en: "slist = [\"Lê\", \"Văn\", \"Tám\"], n = 3. What is \" \".join(slist[1:n-1])?" },
          chon: [{ vi: "\"Văn\"", en: "\"Văn\"" }, { vi: "\"Văn Tám\"", en: "\"Văn Tám\"" }, { vi: "\"Lê Văn\"", en: "\"Lê Văn\"" }, { vi: "\"\"", en: "\"\"" }],
          dung: 0,
          giai: { vi: "slist[1:2] = [\"Văn\"].", en: "slist[1:2] = [\"Văn\"]." }
        } },
        { hoi: {
          cau: { vi: "Trọng lượng trên Trái Đất 490 N. Trên Mặt Trăng (g = 1.62) là bao nhiêu?", en: "Your weight on the Earth is 490 N. What is it on the Moon (g = 1.62)?" },
          chon: [{ vi: "81.0 N", en: "81.0 N" }, { vi: "793.8 N", en: "793.8 N" }, { vi: "302.5 N", en: "302.5 N" }, { vi: "50 N", en: "50 N" }],
          dung: 0,
          giai: { vi: "490 × 1.62 / 9.8 = 81.0.", en: "490 × 1.62 / 9.8 = 81.0." }
        } },
        { hoi: {
          cau: { vi: "Ngày 29-02-1900 có hợp lệ không?", en: "Is 29-02-1900 a valid date?" },
          chon: [{ vi: "Hợp lệ", en: "Valid" }, { vi: "Không hợp lệ", en: "Not valid" }],
          dung: 1,
          giai: { vi: "1900 chia hết cho 100 nhưng không chia hết cho 400 → không nhuận.", en: "1900 is divisible by 100 but not by 400 → not a leap year." }
        } }
      ],
      giang: [["Let's check. Choose the correct answer.", "Cùng kiểm tra. Các em chọn đáp án đúng."]],
      lenh: [["Show me your answer.", "Giơ tay chọn đáp án."]]
    },

    /* ===== 30. Luyện tập – đề ===== */
    {
      ppt: 30, tieu: { vi: "Luyện tập: sắp xếp danh sách lớp", en: "Exercise: sort the class list" },
      giang: [
        ["Exercise: input n, then n full names of students. Sort the names in alphabetical order and print them.", "Luyện tập: nhập n, rồi nhập n họ tên học sinh. Sắp xếp theo thứ tự bảng chữ cái và in ra."]
      ],
      hoiGV: [["Which comes first: Lê or Phan?", "Lê hay Phan đứng trước?", "Lê – L comes before P."]],
      tu: [["sort", "/sɔːt/", "sắp xếp"], ["alphabetical order", "/ˌælfəˈbetɪkl ˈɔːdə(r)/", "thứ tự bảng chữ cái"]]
    },

    /* ===== 31. Luyện tập – chương trình ===== */
    {
      ppt: 31, tieu: { vi: "Luyện tập: sắp xếp chèn Sapxep(A)", en: "Exercise: insertion sort Sapxep(A)" },
      giang: [
        ["Sapxep(A) copies A to B and uses insertion sort.", "Sapxep(A) sao chép A sang B và dùng sắp xếp chèn."],
        ["Each element B[i] moves to the left while it is smaller than the element before it.", "Mỗi phần tử B[i] dịch sang trái khi còn nhỏ hơn phần tử đứng trước."],
        ["The strings are compared from the first letter, so the list is sorted by family name.", "Xâu được so sánh từ chữ cái đầu nên danh sách xếp theo họ."]
      ],
      hoiGV: [
        ["Why do we use A.copy()?", "Vì sao dùng A.copy()?", "To keep A unchanged (giữ nguyên danh sách A)."],
        ["Is the list sorted by given name or by family name?", "Danh sách được xếp theo tên hay theo họ?", "By family name (theo họ) – the first word."]
      ],
      tu: [["insertion sort", "/ɪnˈsɜːʃn sɔːt/", "sắp xếp chèn"], ["swap", "/swɒp/", "đổi chỗ"], ["copy", "/ˈkɒpi/", "bản sao"]],
      meo: "Mã đúng (sắp xếp chèn – Bài 23). So sánh xâu của Python theo mã Unicode nên chữ có dấu (Đ, Ư…) chưa đúng thứ tự tiếng Việt và đang xếp theo HỌ; Vận dụng 2 sẽ khắc phục. Có thể giới thiệu nhanh sorted(A) để so sánh."
    },

    /* ===== 32. Video LT ===== */
    {
      ppt: 32, tieu: { vi: "Luyện tập (làm mẫu)", en: "Exercise (demo)" },
      giang: [["Watch me on the computer. Three names are entered and sorted.", "Các em xem thầy/cô làm mẫu trên máy: nhập ba họ tên và sắp xếp."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử: sắp xếp danh sách lớp", en: "Run it: sort the class list" },
      khoi: [
        { p: { vi: "Dòng 1 của “Dữ liệu vào”: số học sinh n; các dòng sau: mỗi dòng một họ tên.", en: "Input line 1: the number of students n; the next lines: one full name per line." } },
        { py: "def Sapxep(A):\n    B = A.copy()\n    for i in range(1,len(B)):\n        j = i\n        while j > 0 and B[j] < B[j-1]:\n            B[j],B[j-1] = B[j-1],B[j]\n            j = j - 1\n    return B\n#Chương trình chính:\nA = []\nn = int(input(\"Nhập số học sinh của lớp: \"))\nfor k in range(n):\n    hoten = input(\"Nhập họ tên học sinh thứ \"+str(k+1)+\": \")\n    A.append(hoten)\nB = Sapxep(A)\nprint(\"Danh sách lớp theo tên đã sắp xếp là:\")\nfor hs in B:\n    print(hs)", vao: "3\\nTrần Thị Lan\\nLê Văn Mạnh\\nPhan Nhật Minh" }
      ],
      giang: [["Run the cell. Then add the name Đỗ Văn An. Where does it go?", "Chạy ô. Rồi thêm tên Đỗ Văn An. Tên đó đứng ở đâu?"]],
      hoiGV: [["Where does Đỗ Văn An go? Is that correct in Vietnamese order?", "Đỗ Văn An đứng ở đâu? Có đúng thứ tự tiếng Việt không?", "At the end – Đ has a big Unicode code; in Vietnamese order Đ comes after D (ở cuối, sai thứ tự tiếng Việt)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      meo: "Nhớ sửa số n ở dòng 1 khi thêm tên. Ví dụ Đỗ Văn An cho thấy hạn chế của so sánh xâu mặc định → dẫn sang Vận dụng 2."
    },

    /* ===== 33. Vận dụng 1 – đề ===== */
    {
      ppt: 33, tieu: { vi: "Vận dụng 1: số ngày trong bảng tính", en: "Application 1: day numbers in spreadsheets" },
      giang: [
        ["In spreadsheet software, a date is stored as a day number. Here 1/1/1900 is day 1.", "Trong phần mềm bảng tính, ngày tháng được lưu bằng số ngày. Ở đây 1/1/1900 là ngày số 1."],
        ["Problem 1: the number 450 is 26-3-1901. Problem 2: 26-3-1901 is the number 450.", "Bài 1: số 450 ứng với 26-3-1901. Bài 2: 26-3-1901 ứng với số 450."]
      ],
      hoiGV: [
        ["What number is 1/2/1900?", "1/2/1900 là số mấy?", "32 – January has 31 days."],
        ["Why is 1/1/1901 the number 366?", "Vì sao 1/1/1901 là số 366?", "1900 has 365 days (1900 không nhuận)."]
      ],
      tu: [["spreadsheet", "/ˈspredʃiːt/", "bảng tính điện tử"], ["day number", "/deɪ ˈnʌmbə(r)/", "số thứ tự ngày"]],
      meo: "SGK (tr. 155) ghi mốc “ngày 1-1-1990”; thầy dùng mốc 1-1-1900 như Excel thật – hợp lí, nhưng nên nói rõ với học sinh vì khác sách. (Excel còn coi nhầm 1900 là năm nhuận nên từ tháng 3/1900 số của Excel lớn hơn 1; chương trình này đếm đúng lịch.)"
    },

    /* ===== 34. Vận dụng 1 – hàm phụ ===== */
    {
      ppt: 34, tieu: { vi: "Vận dụng 1-1: hàm nhuan và day_of_year", en: "Application 1-1: nhuan and day_of_year" },
      giang: [
        ["nhuan(year) checks a leap year. day_of_year(year) returns 366 for a leap year, 365 otherwise.", "nhuan(year) kiểm tra năm nhuận; day_of_year(year) trả lại 366 nếu nhuận, ngược lại 365."]
      ],
      hoiGV: [["What is day_of_year(2000)?", "day_of_year(2000) bằng bao nhiêu?", "366"]],
      tu: [["return", "/rɪˈtɜːn/", "trả lại"]]
    },

    /* ===== 35. tinh_nam ===== */
    {
      ppt: 35, tieu: { vi: "Vận dụng 1-1: hàm tinh_nam(d)", en: "Application 1-1: the function tinh_nam(d)" },
      giang: [
        ["tinh_nam(d) finds the year. n_day is the total number of days up to the end of the current year.", "tinh_nam(d) tìm năm. n_day là tổng số ngày đến hết năm đang xét."],
        ["For d = 450: 1900 has 365 days, so we move to 1901 and the day of the year is 450 - 365 = 85.", "Với d = 450: năm 1900 có 365 ngày, nên sang năm 1901, ngày thứ 450 - 365 = 85 của năm."]
      ],
      hoiGV: [["What does tinh_nam(365) return?", "tinh_nam(365) trả lại gì?", "(1900, 365) – the last day of 1900."]],
      tu: [["total", "/ˈtəʊtl/", "tổng"]]
    },

    /* ===== 36. tinh_thang ===== */
    {
      ppt: 36, tieu: { vi: "Vận dụng 1-1: hàm tinh_thang(year, day)", en: "Application 1-1: the function tinh_thang(year, day)" },
      giang: [
        ["tinh_thang finds the month and the day from the day of the year.", "tinh_thang tìm tháng và ngày từ số thứ tự ngày trong năm."],
        ["Day 85 of 1901: January 31 days, February 28 days, 85 - 59 = 26, so it is 26 March.", "Ngày thứ 85 năm 1901: tháng 1 có 31, tháng 2 có 28, 85 - 59 = 26, vậy là ngày 26 tháng 3."]
      ],
      hoiGV: [["What date is day 60 in a leap year?", "Ngày thứ 60 của năm nhuận là ngày nào?", "29 February (29/2)."]]
    },

    /* ===== 37. Chương trình chính 1-1 ===== */
    {
      ppt: 37, tieu: { vi: "Vận dụng 1-1: chương trình chính", en: "Application 1-1: the main program" },
      giang: [["The main program inputs d, calls tinh_nam, then tinh_thang, and prints the date.", "Chương trình chính nhập d, gọi tinh_nam rồi tinh_thang và in ngày tháng năm."]],
      hoiGV: [["What is printed for d = 450?", "Với d = 450 in ra gì?", "Đó là ngày 26 tháng 3 năm 1901."]]
    },

    /* ===== 38. hople ===== */
    {
      ppt: 38, tieu: { vi: "Vận dụng 1-2: hàm hople", en: "Application 1-2: the function hople" },
      giang: [
        ["Problem 1-2 goes the other way: from a date to its day number.", "Bài 1-2 làm ngược lại: từ ngày tháng năm ra số ngày."],
        ["First, hople(year, mm, day) checks that the date is valid, like Task 3.", "Trước hết hople(year, mm, day) kiểm tra ngày hợp lệ, giống Nhiệm vụ 3."]
      ],
      hoiGV: [["What does hople(2023, 2, 29) return?", "hople(2023, 2, 29) trả lại gì?", "False"]]
    },

    /* ===== 39. day_thang, day_nam ===== */
    {
      ppt: 39, tieu: { vi: "Vận dụng 1-2: hàm day_thang và day_nam", en: "Application 1-2: day_thang and day_nam" },
      giang: [
        ["day_thang adds the days of the months before mm, then adds dd: 31 + 28 + 26 = 85.", "day_thang cộng số ngày các tháng trước mm rồi cộng dd: 31 + 28 + 26 = 85."],
        ["day_nam adds the days of the years from 1900 to year - 1: 365 + 85 = 450.", "day_nam cộng số ngày các năm từ 1900 đến year - 1: 365 + 85 = 450."]
      ],
      hoiGV: [["Is D = D + dd inside or after the for loop?", "D = D + dd nằm trong hay sau vòng for?", "After the loop (sau vòng lặp)."]],
      meo: "Khi gõ lại mã, chú ý thụt lề: D=D+dd và D=D+day nằm SAU vòng for (cùng mức với for). Trên slide thụt lề trộn dấu tab và dấu cách – học sinh nên gõ lại bằng 4 dấu cách."
    },

    /* ===== 40. Chương trình chính 1-2 ===== */
    {
      ppt: 40, tieu: { vi: "Vận dụng 1-2: chương trình chính", en: "Application 1-2: the main program" },
      giang: [["The main program splits the input at “-”. If the date is valid, it calls day_thang, then day_nam, and prints the day number.", "Chương trình chính tách dữ liệu tại “-”. Nếu hợp lệ thì gọi day_thang, day_nam và in số ngày."]],
      hoiGV: [["What is printed for 1-1-1901?", "Với 1-1-1901 in ra gì?", "366"]]
    },

    /* ===== 41. Video VD1 ===== */
    {
      ppt: 41, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [["Watch me on the computer. Both programs are tested with 450 and 26-3-1901.", "Các em xem thầy/cô làm mẫu trên máy: thử hai chương trình với 450 và 26-3-1901."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử Vận dụng 1 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Chạy thử Vận dụng 1", en: "Run Application 1" },
      khoi: [
        { cot: [
          [{ py: "def nhuan(year):\n    return year%400==0 or (year%4==0 and year%100!=0)\ndef day_of_year(year):\n    if nhuan(year):\n        return 366\n    return 365\ndef tinh_nam(d):\n    year = 1900\n    n_day = day_of_year(year)\n    day = d\n    while n_day <= d:\n        day = d - n_day\n        year = year + 1\n        n_day = n_day + day_of_year(year)\n    if day == 0:\n        year = year - 1\n        day = day_of_year(year)\n    return year, day\ndef tinh_thang(year, day):\n    month = [31,28,31,30,31,30,31,31,30,31,30,31]\n    if nhuan(year):\n        month[1] = 29\n    mm = 0\n    n_day = month[mm]\n    dd = day\n    while n_day <= day and mm < 11:\n        dd = day - n_day\n        mm = mm + 1\n        n_day = n_day + month[mm]\n    if dd == 0:\n        mm = mm - 1\n        dd = month[mm]\n    return mm+1, dd\n# Chương trình chính:\nd = int(input(\"Nhập số ngày tính từ 1/1/1900: \"))\nyear, day = tinh_nam(d)\nmm, dd = tinh_thang(year, day)\nprint(\"Đó là ngày\", dd, \"tháng\", mm, \"năm\", year)", vao: "450" }],
          [{ py: "def nhuan(year):\n    return year%400==0 or (year%4==0 and year%100!=0)\ndef day_of_year(year):\n    if nhuan(year):\n        return 366\n    return 365\ndef hople(year, mm, day):\n    month = [31,28,31,30,31,30,31,31,30,31,30,31]\n    if nhuan(year):\n        month[1] = 29\n    if mm < 1 or mm > 12:\n        return False\n    if day < 1 or day > month[mm-1]:\n        return False\n    return True\ndef day_thang(year, mm, dd):\n    month = [31,28,31,30,31,30,31,31,30,31,30,31]\n    if nhuan(year):\n        month[1] = 29\n    D = 0\n    for i in range(mm-1):\n        D = D + month[i]\n    D = D + dd\n    return D\ndef day_nam(year, day):\n    D = 0\n    for k in range(1900, year):\n        D = D + day_of_year(k)\n    D = D + day\n    return D\n# Chương trình chính:\nmsg = input(\"Nhập ngày - tháng - năm: \")\nA = msg.split(\"-\")\ndd, mm, year = int(A[0]), int(A[1]), int(A[2])\nif hople(year, mm, dd):\n    D = day_thang(year, mm, dd)\n    print(day_nam(year, D))\nelse:\n    print(\"Nhập sai\")", vao: "26-3-1901" }]
        ] }
      ],
      giang: [
        ["Run both cells: 450 gives 26-3-1901, and 26-3-1901 gives 450.", "Chạy hai ô: 450 cho 26-3-1901, và 26-3-1901 cho 450."],
        ["Try your birthday in the right cell, then put the number into the left cell.", "Thử ngày sinh của em ở ô phải, rồi đưa số đó vào ô trái."]
      ],
      hoiGV: [["Why do the two programs check each other?", "Vì sao hai chương trình kiểm tra lẫn nhau được?", "One is the inverse of the other (chương trình này là ngược của chương trình kia)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      meo: "Cách kiểm thử hay: chạy xuôi rồi chạy ngược phải ra lại số ban đầu."
    },

    /* ===== 42. Vận dụng 2 – đề ===== */
    {
      ppt: 42, tieu: { vi: "Vận dụng 2: sắp xếp theo tên, bảng chữ cái tiếng Việt", en: "Application 2: sort by given name, Vietnamese alphabet" },
      giang: [
        ["Application 2: sort the class list by given name first, then family name, then middle name.", "Vận dụng 2: sắp xếp theo tên trước, rồi đến họ, rồi đến đệm."],
        ["And use the order of the Vietnamese alphabet, with the tone marks.", "Và theo thứ tự bảng chữ cái tiếng Việt, kể cả dấu thanh."]
      ],
      hoiGV: [["In the Vietnamese alphabet, which comes first: D or Đ?", "Trong bảng chữ cái tiếng Việt, D hay Đ đứng trước?", "D, then Đ."]],
      tu: [["tone mark", "/təʊn mɑːk/", "dấu thanh"], ["alphabet", "/ˈælfəbet/", "bảng chữ cái"]]
    },

    /* ===== 43. Chương trình chính VD2 ===== */
    {
      ppt: 43, tieu: { vi: "Vận dụng 2: chương trình chính và xâu Alphabet", en: "Application 2: the main program and the string Alphabet" },
      giang: [
        ["The string Alphabet lists the letters in Vietnamese order. The position of a letter is its rank.", "Xâu Alphabet liệt kê chữ cái theo thứ tự tiếng Việt; vị trí của chữ là thứ hạng của nó."],
        ["The space comes first, so shorter names come first.", "Dấu cách đứng đầu nên tên ngắn hơn đứng trước."]
      ],
      hoiGV: [["What does Alphabet.index(\"B\") return?", "Alphabet.index(\"B\") trả lại gì?", "The position of B in the string (vị trí của B, ở đây là 19)."]],
      tu: [["position", "/pəˈzɪʃn/", "vị trí"], ["rank", "/ræŋk/", "thứ hạng"]],
      meo: "Đã sửa trên trang web: trong xâu Alphabet “…ỞỠOWJPQ…” (gõ Telex nhầm) → “…ỞỠỢPQ…”; n=int(input\"…\")) và hoten=input\"…\"+…) thiếu dấu “(” sau input → input(\"…\"). Lưu ý: dấu “\\” trong xâu là chỗ ngắt dòng khi gõ mã (viết liền một dòng cũng được). Xâu chỉ có chữ tiếng Việt: tên có F, J, W, Z sẽ báo lỗi ValueError ở Alphabet.index."
    },

    /* ===== 44. so_sanh ===== */
    {
      ppt: 44, tieu: { vi: "Vận dụng 2: hàm so_sanh(s1, s2)", en: "Application 2: the function so_sanh(s1, s2)" },
      giang: [
        ["so_sanh compares two strings letter by letter using Alphabet.index.", "so_sanh so sánh hai xâu từng chữ bằng Alphabet.index."],
        ["It returns -1 if s1 comes first, 1 if s2 comes first, and 0 if they are the same.", "Trả lại -1 nếu s1 đứng trước, 1 nếu s2 đứng trước, 0 nếu bằng nhau."],
        ["Mạnh and Minh: M is the same, then ạ comes before i, so the result is -1.", "Mạnh và Minh: M giống nhau, ạ đứng trước i, nên kết quả -1."]
      ],
      hoiGV: [["What does so_sanh(\"Mạnh\", \"Lan\") return?", "so_sanh(\"Mạnh\", \"Lan\") trả lại gì?", "1 – L comes before M."]],
      tu: [["compare", "/kəmˈpeə(r)/", "so sánh"]],
      meo: "Biến kq thừa (hàm return ngay khi tìm thấy chữ khác nhau) – không sai."
    },

    /* ===== 45. tach_ten, transform ===== */
    {
      ppt: 45, tieu: { vi: "Vận dụng 2: tach_ten, space, transform", en: "Application 2: tach_ten, space, transform" },
      giang: [
        ["tach_ten gets the given name. transform puts the given name in front of the full name.", "tach_ten lấy phần tên; transform ghép tên vào trước họ tên."],
        ["space adds spaces so that all names have the same length MAX = 30. Then the given name is compared first.", "space thêm dấu cách để các tên dài bằng nhau (MAX = 30), nhờ vậy tên được so sánh trước."]
      ],
      hoiGV: [["What is transform([\"Trần Thị Lan\"])?", "transform([\"Trần Thị Lan\"]) là gì?", "[\"Lan + 27 spaces + Trần Thị Lan\"]."]],
      tu: [["transform", "/trænsˈfɔːm/", "biến đổi"], ["length", "/leŋθ/", "độ dài"]],
      meo: "CHƯA sửa được (cần thêm một dòng): hàm transform thiếu lệnh “return B” ở cuối (thụt lề bằng for) – thiếu thì hàm trả lại None và sap_xep báo lỗi. Thầy nên thêm trong PowerPoint gốc; ô chạy thử phía sau đã có return B."
    },

    /* ===== 46. sap_xep ===== */
    {
      ppt: 46, tieu: { vi: "Vận dụng 2: hàm sap_xep(A)", en: "Application 2: the function sap_xep(A)" },
      giang: [
        ["sap_xep sorts the list B of transformed names with insertion sort and so_sanh.", "sap_xep sắp xếp danh sách B (tên đã biến đổi) bằng sắp xếp chèn và so_sanh."],
        ["Each time we swap B, we also swap hs, so hs keeps the real names in the right order.", "Mỗi lần đổi chỗ B thì đổi chỗ cả hs, nên hs giữ họ tên thật theo đúng thứ tự."]
      ],
      hoiGV: [["What is the final order?", "Thứ tự cuối cùng là gì?", "Trần Thị Lan, Lê Văn Mạnh, Phan Nhật Minh (Lan, Mạnh, Minh)."]],
      tu: [["swap", "/swɒp/", "đổi chỗ"], ["order", "/ˈɔːdə(r)/", "thứ tự"]],
      meo: "Đã sửa trên trang web: trong bảng theo dõi, ‘Mạnh Lê Văn Mạnh và ‘Minh Phan Nhật Minh thiếu dấu nháy đóng → thêm ’."
    },

    /* ===== 47. Video VD2 ===== */
    {
      ppt: 47, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [["Watch me on the computer. The list is sorted by given name.", "Các em xem thầy/cô làm mẫu trên máy: danh sách được sắp theo tên."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử Vận dụng 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Chạy thử Vận dụng 2", en: "Run Application 2" },
      khoi: [
        { p: { vi: "Dòng 1: số học sinh; các dòng sau: họ tên. Thử thêm Đỗ Văn An, Bùi Thị An.", en: "Line 1: the number of students; next lines: full names. Try adding Đỗ Văn An, Bùi Thị An." } },
        { py: "Alphabet = \" AÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬBCDĐEÈÉẺẼẸÊỀẾỂỄỆGHIÌÍỈĨỊKLMNOÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢPQRSTUÙÚỦŨỤƯỪỨỬỮỰVXYỲÝỶỸỴaàáảãạăằắẳẵặâầấẩẫậbcdđeèéẻẽẹêềếểễệghiìíỉĩịklmnoòóỏõọôồốổỗộơờớởỡợpqrstuùúủũụưừứửữựvxyỳýỷỹỵ\"\nMAX = 30\ndef so_sanh(s1,s2):\n    m = min(len(s1),len(s2))\n    k = 0\n    while k < m:\n        ch1,ch2 = s1[k],s2[k]\n        if Alphabet.index(ch1) < Alphabet.index(ch2):\n            return -1\n        if Alphabet.index(ch1) > Alphabet.index(ch2):\n            return 1\n        k = k + 1\n    if len(s1) < len(s2):\n        return -1\n    elif len(s1) > len(s2):\n        return 1\n    else:\n        return 0\ndef tach_ten(hoten):\n    sline = hoten.split()\n    return sline[len(sline)-1]\ndef space(k):\n    return \" \"*k\ndef transform(A):\n    B = []\n    for s in A:\n        ten = tach_ten(s)\n        tenmoi = ten+space(MAX-len(ten))+s\n        B.append(tenmoi)\n    return B\ndef sap_xep(A):\n    hs = A.copy()\n    B = transform(A)\n    for i in range(1,len(B)):\n        j = i\n        while j > 0 and so_sanh(B[j],B[j-1]) == -1:\n            B[j],B[j-1] = B[j-1],B[j]\n            hs[j],hs[j-1] = hs[j-1],hs[j]\n            j = j - 1\n    return hs\n#Chương trình chính:\nA = []\nn = int(input(\"Nhập số học sinh của lớp: \"))\nfor k in range(n):\n    hoten = input(\"Nhập học sinh thứ \"+str(k+1)+\": \")\n    A.append(hoten)\nhs = sap_xep(A)\nprint(\"Danh sách học sinh trong lớp: \")\nfor s in hs:\n    print(s)", vao: "5\\nLê Văn Mạnh\\nTrần Thị Lan\\nPhan Nhật Minh\\nĐỗ Văn An\\nBùi Thị An" }
      ],
      giang: [["Run the cell. The two students named An come first, and Bùi comes before Đỗ.", "Chạy ô. Hai bạn tên An đứng đầu, và Bùi đứng trước Đỗ."]],
      hoiGV: [["Why does Bùi Thị An come before Đỗ Văn An?", "Vì sao Bùi Thị An đứng trước Đỗ Văn An?", "Same given name, so we compare the family names: B before Đ (cùng tên thì so họ)."]],
      lenh: [["Add your own name and click Run.", "Thêm tên của em rồi bấm Chạy."]],
      meo: "Ô này viết xâu Alphabet liền một dòng (bỏ dấu “\\”) và đã thêm return B trong transform. Tên có chữ F, J, W, Z sẽ báo lỗi vì không có trong Alphabet."
    },

    /* ===== 48. Vận dụng 3 – đề ===== */
    {
      ppt: 48, tieu: { vi: "Vận dụng 3: tối ưu chương trình phân tích thừa số", en: "Application 3: a faster factorisation program" },
      giang: [
        ["Application 3: if n is composite, n has a prime divisor not greater than √n.", "Vận dụng 3: nếu n là hợp số thì n có ước nguyên tố không lớn hơn √n."],
        ["So we only need to test 2, 3, …, √n. If none divides n, n is prime.", "Nên chỉ cần thử 2, 3, …, √n. Không số nào chia hết thì n là số nguyên tố."]
      ],
      hoiGV: [["To check 97, which numbers do we test?", "Kiểm tra 97 cần thử những số nào?", "2 to 9, because √97 ≈ 9.8."]],
      tu: [["square root", "/skweə(r) ruːt/", "căn bậc hai"], ["optimise", "/ˈɒptɪmaɪz/", "tối ưu"]]
    },

    /* ===== 49. Chương trình Bài 31 ===== */
    {
      ppt: 49, tieu: { vi: "Vận dụng 3: chương trình cũ (Bài 31)", en: "Application 3: the old program (Lesson 31)" },
      giang: [["This is phantichnt.py from Lesson 31. k increases one by one up to m: it is slow for big prime numbers.", "Đây là phantichnt.py ở Bài 31: k tăng từng 1 đến m, chậm với số nguyên tố lớn."]],
      hoiGV: [["For n = 999983 (a prime), how many values of k are tested?", "Với n = 999983 (số nguyên tố), phải thử bao nhiêu giá trị k?", "Almost one million (gần một triệu)."]],
      meo: "Đã sửa trên trang web: các dấu nháy cong trong input/print → nháy thẳng."
    },

    /* ===== 50. Chương trình tối ưu ===== */
    {
      ppt: 50, tieu: { vi: "Vận dụng 3: chương trình tối ưu với sqrt", en: "Application 3: the faster program with sqrt" },
      giang: [
        ["We import sqrt from the math module. In the inner loop, if k < √m we try the next k; otherwise m must be prime, so k = m.", "Nhập sqrt từ thư viện math. Trong vòng lặp trong, nếu k < √m thì thử k tiếp theo; ngược lại m là số nguyên tố, gán k = m."],
        ["For n = 7: √7 ≈ 2.6, so after k = 3 we jump to k = 7.", "Với n = 7: √7 ≈ 2,6, nên sau k = 3 ta nhảy ngay đến k = 7."]
      ],
      hoiGV: [["Why can we stop at √m?", "Vì sao có thể dừng ở √m?", "If m = a × b with a ≤ b, then a ≤ √m (nếu m = a × b, a ≤ b thì a ≤ √m)."]],
      tu: [["module", "/ˈmɒdjuːl/", "mô-đun, thư viện"], ["import", "/ɪmˈpɔːt/", "nhập (thư viện)"]],
      meo: "Đã sửa trên trang web: “from math inport sqrt” → “from math import sqrt”; nháy cong trong input → nháy thẳng. Phần in kết quả giống slide 49."
    },

    /* ---- Thêm: chạy thử Vận dụng 3 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử Vận dụng 3", en: "Run Application 3" },
      khoi: [
        { py: "from math import sqrt\nn = int(input(\"Nhập số tự nhiên n: \"))\nm = n\nk = 2\nNT = []\nwhile m > 1:\n    while m%k != 0:\n        if k < sqrt(m):\n            k = k + 1\n        else:\n            k = m\n    NT.append(k)\n    m = m//k\ncount = len(NT)\nif count == 0:\n    print(n, \"không là số nguyên tố\")\nelif count == 1:\n    print(n, \"là số nguyên tố\")\nelse:\n    print(n, \"là hợp số\")\n    print(n, \"=\", end=\" \")\n    for i in range(count):\n        if i < count-1:\n            print(NT[i], \"x\", end=\" \")\n        else:\n            print(NT[i])", vao: "999983" }
      ],
      giang: [["Run with 999983, 100 and 1. The answer comes at once, even for a big prime.", "Chạy với 999983, 100 và 1. Kết quả có ngay, kể cả với số nguyên tố lớn."]],
      hoiGV: [["What is printed for 100?", "Với 100 in ra gì?", "100 là hợp số, 100 = 2 x 2 x 5 x 5."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ---- Thêm: dùng AI ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI để hiểu thông báo lỗi", en: "Using AI to understand error messages" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student. My Python program sorts names.\nIt stops with: TypeError: object of type 'NoneType'\nhas no len(). Here is my function transform(A) …\nExplain the error in simple English. Do not rewrite\nmy whole program." },
        { ds: [
          { vi: "Gửi đúng thông báo lỗi và đoạn mã liên quan, hỏi AI giải thích nguyên nhân.", en: "Send the exact error message and the related code; ask AI to explain the cause." },
          { vi: "Tự sửa và chạy lại để kiểm chứng – AI có thể sai.", en: "Fix it yourself and run it again to check – AI can be wrong." },
          { vi: "Không đưa danh sách lớp thật, họ tên, ngày sinh thật của bạn bè lên AI.", en: "Never put a real class list, real names or birthdays of your friends into AI." }
        ] }
      ],
      giang: [
        ["AI can explain an error message, like the missing return B in transform.", "AI có thể giải thích thông báo lỗi, ví dụ thiếu return B trong transform."],
        ["But protect personal data: do not upload real names and birthdays.", "Nhưng phải bảo vệ dữ liệu cá nhân: không đưa họ tên, ngày sinh thật lên AI."]
      ],
      hoiGV: [
        ["What does NoneType mean here?", "NoneType ở đây nghĩa là gì?", "The function returned nothing – no return B (hàm không trả lại gì)."],
        ["Why must we not upload the real class list?", "Vì sao không đưa danh sách lớp thật lên AI?", "It is personal data (dữ liệu cá nhân)."]
      ],
      tu: [["error message", "/ˈerə(r) ˈmesɪdʒ/", "thông báo lỗi"], ["personal data", "/ˈpɜːsənl ˈdeɪtə/", "dữ liệu cá nhân"], ["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"]],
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
            ["family name", "họ"],
            ["middle name", "tên đệm"],
            ["given name", "tên"],
            ["weight", "trọng lượng"],
            ["mass", "khối lượng"],
            ["leap year", "năm nhuận"],
            ["valid", "hợp lệ"],
            ["sort", "sắp xếp"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is the difference between weight and mass?", "Trọng lượng và khối lượng khác nhau thế nào?", "Weight is a force (N); mass (kg) does not change."]],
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
            { cau: { vi: "Kiểu của giá trị True là gì?", en: "What is the type of True?" },
              chon: ["int", "str", "bool", "float"], dung: 2,
              dap: { vi: "bool (logic).", en: "bool (Boolean)." } },
            { cau: { vi: "\"Lê Thị Hồng Gấm\".split()[-1] là gì?", en: "What is \"Lê Thị Hồng Gấm\".split()[-1]?" },
              chon: ["\"Lê\"", "\"Gấm\"", "\"Hồng\"", "\"Thị\""], dung: 1,
              dap: { vi: "Chỉ số -1 là phần tử cuối: \"Gấm\".", en: "Index -1 is the last element: \"Gấm\"." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: \" \".join(slist)", en: "Read aloud in English: \" \".join(slist)" },
              dap: { vi: "“Space dot join slist” – nối các phần tử bằng dấu cách.", en: "“Space dot join slist” – it joins the elements with spaces." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Trên Trái Đất em nặng 600 N. Khối lượng của em xấp xỉ bao nhiêu?", en: "You weigh 600 N on the Earth. What is your mass, approximately?" },
              chon: ["600 kg", "61.2 kg", "5880 kg", "6 kg"], dung: 1,
              dap: { vi: "600 / 9.8 ≈ 61.2 kg.", en: "600 / 9.8 ≈ 61.2 kg." } },
            { cau: { vi: "Năm 2000 có phải năm nhuận không?", en: "Is 2000 a leap year?" },
              chon: ["Có / Yes", "Không / No"], dung: 0,
              dap: { vi: "Có, vì chia hết cho 400.", en: "Yes, it is divisible by 400." } },
            { cau: { vi: "\"20-10-2022\".split(\"-\") là gì?", en: "What is \"20-10-2022\".split(\"-\")?" },
              dap: { vi: "['20', '10', '2022'] – một danh sách ba xâu.", en: "['20', '10', '2022'] – a list of three strings." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Theo mốc 1/1/1900 = 1, ngày 1/1/1901 là số mấy?", en: "If 1/1/1900 is day 1, what number is 1/1/1901?" },
              chon: ["365", "366", "367", "1901"], dung: 1,
              dap: { vi: "1900 có 365 ngày nên 1/1/1901 là số 366.", en: "1900 has 365 days, so 1/1/1901 is 366." } },
            { cau: { vi: "Hàm thiếu return thì trả lại giá trị gì?", en: "What does a function without return give back?" },
              chon: ["0", "None", "\"\"", "False"], dung: 1,
              dap: { vi: "None.", en: "None." } },
            { cau: { vi: "Để kiểm tra 101 có nguyên tố không, cần thử ước đến số nào?", en: "To check whether 101 is prime, up to which number do we test?" },
              chon: ["10", "50", "100", "101"], dung: 0,
              dap: { vi: "√101 ≈ 10.05 nên thử từ 2 đến 10.", en: "√101 ≈ 10.05, so we test 2 to 10." } },
            { cau: { vi: "Sắp xếp theo tên: Lê Văn Mạnh, Trần Thị Lan. Ai đứng trước?", en: "Sort by given name: Lê Văn Mạnh, Trần Thị Lan. Who comes first?" },
              dap: { vi: "Trần Thị Lan (Lan đứng trước Mạnh).", en: "Trần Thị Lan (Lan comes before Mạnh)." } }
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
            { vi: "input() luôn trả lại một xâu kí tự.", en: "input() always returns a string.", dung: true,
              giai: { vi: "Đúng; muốn số thì dùng int() hoặc float().", en: "True; use int() or float() to get a number." } },
            { vi: "Chỉ số của danh sách bắt đầu từ 1.", en: "List indexes start at 1.", dung: false,
              giai: { vi: "Sai. Bắt đầu từ 0.", en: "False. They start at 0." } },
            { vi: "Python phân biệt chữ hoa và chữ thường: s và S là hai biến khác nhau.", en: "Python is case-sensitive: s and S are two different variables.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Khối lượng của em trên Mặt Trăng nhỏ hơn trên Trái Đất.", en: "Your mass on the Moon is smaller than on the Earth.", dung: false,
              giai: { vi: "Sai. Khối lượng không đổi; trọng lượng mới nhỏ hơn.", en: "False. Mass does not change; only weight is smaller." } },
            { vi: "Năm 1900 là năm nhuận.", en: "1900 is a leap year.", dung: false,
              giai: { vi: "Sai. Chia hết cho 100 nhưng không chia hết cho 400.", en: "False. Divisible by 100 but not by 400." } },
            { vi: "Hàm không có lệnh return sẽ trả lại None.", en: "A function without return gives back None.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "So sánh xâu mặc định của Python sắp đúng thứ tự bảng chữ cái tiếng Việt.", en: "Python's default string comparison follows the Vietnamese alphabet order.", dung: false,
              giai: { vi: "Sai. So theo mã Unicode, ví dụ Đ đứng sau Z.", en: "False. It uses Unicode codes, for example Đ comes after Z." } },
            { vi: "Muốn biết n có nguyên tố không, chỉ cần thử các ước từ 2 đến √n.", en: "To know if n is prime, we only test divisors from 2 to √n.", dung: true,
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
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"], ["case-sensitive", "/keɪs ˈsensətɪv/", "phân biệt chữ hoa, thường"]],
      meo: "Cả lớp cùng chơi: đếm số bạn chọn đúng/sai, bấm theo ý kiến số đông. Với câu sai, hỏi học sinh sửa lại cho đúng. Tùy thời gian, thầy/cô chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Ôn lại: kiểu dữ liệu, biến, vào ra, if, for, while, danh sách, xâu, hàm.", en: "Review: data types, variables, input/output, if, for, while, lists, strings, functions." },
          { vi: "split() tách xâu thành danh sách; \" \".join() nối danh sách thành xâu.", en: "split() turns a string into a list; \" \".join() turns a list into a string." },
          { vi: "Bài toán liên môn: dùng công thức vật lí P = P0 × g / 9.8, quy tắc năm nhuận, thứ tự bảng chữ cái.", en: "Interdisciplinary problems: the physics formula P = P0 × g / 9.8, the leap-year rule, the alphabet order." },
          { vi: "Luôn kiểm thử với nhiều bộ dữ liệu, kể cả trường hợp đặc biệt.", en: "Always test with many inputs, including special cases." }
        ] },
        { ma: "hoten = \"Phạm Minh Đức\"\nslist = hoten.split()\nprint(slist[-1], len(slist))" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "Phạm 3", en: "Phạm 3" }, { vi: "Đức 3", en: "Đức 3" }, { vi: "Đức 13", en: "Đức 13" }, { vi: "Minh 3", en: "Minh 3" }],
          dung: 1,
          giai: { vi: "slist[-1] là từ cuối \"Đức\"; danh sách có 3 từ.", en: "slist[-1] is the last word \"Đức\"; the list has 3 words." }
        } },
        { p: { vi: "Về nhà: hoàn thành Vận dụng trên máy và ôn tập Chủ đề 5 để kiểm tra.", en: "Homework: finish the Applications on the computer and review Topic 5 for the test." } }
      ],
      giang: [
        ["Let's sum up what we have reviewed today.", "Chúng ta cùng tổng kết phần ôn tập hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["Which task did you like best? Why?", "Em thích nhiệm vụ nào nhất? Vì sao?", "Free answer (tự do)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 51. Cảm ơn ===== */
    {
      ppt: 51, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "data type",
              "/ˈdeɪtə taɪp/",
              "kiểu dữ liệu"
            ],
            [
              "assignment",
              "/əˈsaɪnmənt/",
              "phép gán"
            ],
            [
              "loop",
              "/luːp/",
              "vòng lặp"
            ],
            [
              "list",
              "/lɪst/",
              "danh sách"
            ],
            [
              "string",
              "/strɪŋ/",
              "xâu kí tự"
            ],
            [
              "function",
              "/ˈfʌŋkʃn/",
              "hàm"
            ],
            [
              "weight",
              "/weɪt/",
              "trọng lượng"
            ],
            [
              "valid",
              "/ˈvælɪd/",
              "hợp lệ"
            ],
            [
              "sort",
              "/sɔːt/",
              "sắp xếp"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "data type",
        "/ˈdeɪtə taɪp/",
        "kiểu dữ liệu"
      ],
      [
        "assignment",
        "/əˈsaɪnmənt/",
        "phép gán"
      ],
      [
        "loop",
        "/luːp/",
        "vòng lặp"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: data type.",
        "Các em nghe và nhắc lại: data type."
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
    "thoiLuong": "3 tiết (135 phút) · theo phân phối chương trình của trường",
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
          "vi": "Phiếu từ vựng và Worksheet 32 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 32 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi; ôn lại Bài 16–31.",
          "en": "Informatics 10 textbook, notebook; review Lessons 16–31."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, tóm tắt kiến thức Python bằng tiếng Anh, ô “Try it” và Worksheet 32. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “We use … to …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, summing up Python knowledge in English, the “Try it” cells and Worksheet 32. Beginner classes: Level 1 – only the word list and the frame “We use … to …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "data type",
          "am": "/ˈdeɪtə taɪp/",
          "nghia": "kiểu dữ liệu",
          "cau": "int, float, str and bool are data types."
        },
        {
          "tu": "assignment",
          "am": "/əˈsaɪnmənt/",
          "nghia": "phép gán",
          "cau": "x = 5 is an assignment."
        },
        {
          "tu": "loop",
          "am": "/luːp/",
          "nghia": "vòng lặp",
          "cau": "We use a for loop to repeat commands."
        },
        {
          "tu": "list",
          "am": "/lɪst/",
          "nghia": "danh sách",
          "cau": "A list can store many values."
        },
        {
          "tu": "string",
          "am": "/strɪŋ/",
          "nghia": "xâu kí tự",
          "cau": "A full name is a string."
        },
        {
          "tu": "function",
          "am": "/ˈfʌŋkʃn/",
          "nghia": "hàm",
          "cau": "A function solves one part of the problem."
        },
        {
          "tu": "weight",
          "am": "/weɪt/",
          "nghia": "trọng lượng",
          "cau": "Your weight on the Moon is smaller than on Earth."
        },
        {
          "tu": "valid",
          "am": "/ˈvælɪd/",
          "nghia": "hợp lệ",
          "cau": "30/02/2024 is not a valid date."
        },
        {
          "tu": "sort",
          "am": "/sɔːt/",
          "nghia": "sắp xếp",
          "cau": "Sort the class list in alphabetical order."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Ôn tập kiến thức",
              "en": "Reviewing knowledge"
            },
            "mau": [
              "We use a for loop when we know the number of repeats.",
              "We use split() to break a string into words."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả bài toán",
              "en": "Describing a problem"
            },
            "mau": [
              "The input is a full name; the output is the family, middle and given names.",
              "The program checks whether a date is valid."
            ]
          },
          {
            "chucNang": {
              "vi": "Liên môn",
              "en": "Linking subjects"
            },
            "mau": [
              "Weight equals mass times gravitational acceleration.",
              "On the Moon, g is about 1.6 m/s²."
            ]
          },
          {
            "chucNang": {
              "vi": "Báo cáo kiểm thử",
              "en": "Reporting tests"
            },
            "mau": [
              "With 29-02-2023, the program says the date is not valid.",
              "The sorted list starts with An and ends with Yến."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi tóm tắt kiến thức Python, mô tả bài toán và báo cáo kết quả kiểm thử; bài 2 nối với Vật lí (trọng lượng, gia tốc trọng trường).",
          "en": "Students use English when they sum up Python knowledge, describe problems and report test results; Task 2 links to Physics (weight and gravitational acceleration)."
        }
      },
      "c4": {
        "content": {
          "vi": "Ôn kiểu dữ liệu, biến, vào ra, if, vòng lặp, danh sách, xâu, hàm; ba nhiệm vụ: tách họ tên, trọng lượng trên các hành tinh, kiểm tra ngày; sắp xếp chèn; vận dụng: số thứ tự ngày, sắp xếp theo tên tiếng Việt, phân tích thừa số nhanh hơn.",
          "en": "Review of data types, variables, input/output, if, loops, lists, strings, functions; three tasks: splitting names, weight on other planets, checking dates; insertion sort; applications: day numbers, sorting Vietnamese names, faster factorisation."
        },
        "communication": {
          "vi": "Ôn tập kiến thức, mô tả bài toán, liên môn, báo cáo kiểm thử.",
          "en": "Review knowledge, describe problems, link subjects, report tests."
        },
        "cognition": {
          "vi": "Tổng hợp kiến thức để giải bài toán lớn; chọn thuật toán nhanh hơn.",
          "en": "Combine knowledge to solve bigger problems; choose faster algorithms."
        },
        "culture": {
          "vi": "Liên môn Vật lí; tên tiếng Việt có dấu; dùng AI để hiểu thông báo lỗi.",
          "en": "Physics link; Vietnamese names with tone marks; use AI to understand error messages."
        }
      },
      "phieu": {
        "tomTat": [
          "Python basics: data types, variables, input and output, if, for and while loops, lists, strings and functions.",
          "Task 1 splits a full name with split() and joins the middle names with join().",
          "Task 2 computes weight with P = m × g for each planet (a Physics link).",
          "Task 3 checks a date by testing the month, the day and leap years.",
          "Combine functions and a main program; test every case before you finish."
        ],
        "viDu": {
          "de": "Your mass is 50 kg. What is your weight on the Moon (g ≈ 1.6 m/s²)?",
          "buoc": [
            "Step 1 – Input: m = 50, g = 1.6.",
            "Step 2 – Weight P = m × g = 50 × 1.6.",
            "Step 3 – Output: P = 80 N (on Earth, about 490 N)."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which method breaks a string into a list of words?",
            "chon": [
              "join()",
              "split()",
              "append()",
              "len()"
            ],
            "dung": 1,
            "dap": "B. split()."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "data type",
                "kiểu dữ liệu"
              ],
              [
                "loop",
                "vòng lặp"
              ],
              [
                "valid",
                "hợp lệ"
              ],
              [
                "sort",
                "sắp xếp"
              ]
            ],
            "dap": "1 – kiểu dữ liệu; 2 – vòng lặp; 3 – hợp lệ; 4 – sắp xếp."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "'Nguyễn Văn An'.split()[-1] is 'An'.",
                "dung": true
              },
              {
                "en": "29-02-2023 is a valid date.",
                "dung": false
              },
              {
                "en": "Your mass changes when you go to the Moon.",
                "dung": false
              },
              {
                "en": "Checking divisors up to √n makes factorisation faster.",
                "dung": true
              }
            ],
            "dap": "T – F – F – T."
          },
          {
            "loai": "dien",
            "de": "Weight = mass × ______ acceleration.",
            "dap": "gravitational."
          },
          {
            "loai": "giaiThich",
            "de": "Explain how the program checks that a date is valid. Write in English.",
            "dap": "Example: It checks that the month is from 1 to 12, then checks that the day is not greater than the number of days in that month, using leap years for February."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 32 (Ôn tập lập trình Python)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nhắc lại đúng kiến thức Python cơ bản.",
            "en": "Recalls basic Python correctly."
          },
          {
            "vi": "Hoàn thành ba nhiệm vụ và bài tập sắp xếp.",
            "en": "Completes the three tasks and the sorting exercise."
          },
          {
            "vi": "Kiểm thử đủ các trường hợp; chọn thuật toán hợp lí.",
            "en": "Tests all cases; chooses suitable algorithms."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: data type, loop, list, string, function, valid, sort.",
            "en": "Uses the key words correctly: data type, loop, list, string, function, valid, sort."
          },
          {
            "vi": "Tóm tắt kiến thức bằng “We use … to …”.",
            "en": "Sums up knowledge with “We use … to …”."
          }
        ],
        "exit": [
          {
            "vi": "Viết hai câu “We use … to …” về hai lệnh Python.",
            "en": "Write two “We use … to …” sentences about two Python commands."
          },
          {
            "vi": "Đưa một ví dụ ngày không hợp lệ và giải thích bằng tiếng Anh.",
            "en": "Give one invalid date and explain it in English."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ",
          "en": "Warm-up: objectives, key words, crossword"
        },
        "slide": [
          1,
          4
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng.",
          "en": "Know the objectives; meet the key words."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ.",
          "en": "Objectives; the 9-word list; the crossword."
        },
        "sanPham": {
          "vi": "HS giải ô chữ.",
          "en": "Ss solve the crossword."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3).",
            "en": "T introduces the objectives and models the words (slides 1–3).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Các đội giải ô chữ (slide 4).",
            "en": "Teams solve the crossword (slide 4).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Đội đọc từ khoá.",
            "en": "Teams read the keyword.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV dẫn vào phần ôn tập.",
            "en": "T leads into the review.",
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
          "vi": "Ôn tập kiến thức Python",
          "en": "Reviewing Python knowledge"
        },
        "slide": [
          5,
          13
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Hệ thống kiến thức Python lớp 10.",
          "en": "Sum up Grade 10 Python."
        },
        "noiDung": {
          "vi": "Kiểu dữ liệu; biến, phép gán; vào ra; if; vòng lặp; danh sách; xâu; hàm; câu hỏi nhanh.",
          "en": "Data types; variables and assignment; input and output; if; loops; lists; strings; functions; quick check."
        },
        "sanPham": {
          "vi": "Sơ đồ tư duy kiến thức Python.",
          "en": "A mind map of Python knowledge."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu từng mục ôn tập (slide 5–12), hỏi nhanh.",
            "en": "T shows each review item (slides 5–12) and asks quick questions.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS trả lời, vẽ sơ đồ tư duy.",
            "en": "Ss answer and draw a mind map.",
            "noi": [
              [
                "We use … to …",
                "Ta dùng … để …"
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh (slide 13).",
            "en": "Ss do the quick check (slide 13).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt kiến thức trọng tâm.",
            "en": "T sums up the key points.",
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
          "vi": "Thực hành ba nhiệm vụ: họ tên, trọng lượng, ngày tháng",
          "en": "Practice: three tasks – names, weight, dates"
        },
        "slide": [
          14,
          36
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Giải ba bài toán theo các bước; liên môn Vật lí.",
          "en": "Solve three problems step by step; link to Physics."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1 tách họ, đệm, tên; nhiệm vụ 2 trọng lượng trên các hành tinh (P = m.g); nhiệm vụ 3 kiểm tra ngày hợp lệ; thử trên web; câu hỏi nhanh.",
          "en": "Task 1 splitting names; Task 2 weight on other planets (P = m·g); Task 3 checking valid dates; try it; quick check."
        },
        "sanPham": {
          "vi": "Ba chương trình chạy đúng.",
          "en": "Three working programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV hướng dẫn từng nhiệm vụ (slide 14–17, 20–26, 29–33).",
            "en": "T guides each task (slides 14–17, 20–26, 29–33).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 19, 28, 35).",
            "en": "Ss run the cells (slides 19, 28, 35).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS báo cáo kiểm thử; câu hỏi nhanh (slide 36).",
            "en": "Ss report their tests and do the quick check (slide 36).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc nối với Vật lí: khối lượng không đổi, trọng lượng thay đổi.",
            "en": "T concludes; Physics link: mass stays the same, weight changes.",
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
          "vi": "Bài tập: sắp xếp danh sách lớp",
          "en": "Exercise: sorting the class list"
        },
        "slide": [
          37,
          40
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết hàm sắp xếp chèn.",
          "en": "Write an insertion sort function."
        },
        "noiDung": {
          "vi": "Đề bài; hàm Sapxep(A); làm mẫu; chạy trên web.",
          "en": "The task; the function Sapxep(A); demo; run on the web."
        },
        "sanPham": {
          "vi": "Danh sách lớp đã sắp xếp.",
          "en": "A sorted class list."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài (slide 37–38).",
            "en": "T sets the exercise (slides 37–38).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy (slide 40).",
            "en": "Ss write and run (slide 40).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS so với làm mẫu (slide 39).",
            "en": "Ss compare with the demo (slide 39).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt cách sắp xếp chèn.",
            "en": "T sums up insertion sort.",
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
          "vi": "Vận dụng: số thứ tự ngày, sắp xếp tên tiếng Việt, phân tích thừa số nhanh hơn",
          "en": "Application: day numbers, sorting Vietnamese names, faster factorisation"
        },
        "slide": [
          41,
          62
        ],
        "tiet": 3,
        "mucTieu": {
          "vi": "Giải bài toán thực tế bằng nhiều hàm; dùng AI để hiểu thông báo lỗi.",
          "en": "Solve real problems with many functions; use AI to understand error messages."
        },
        "noiDung": {
          "vi": "Vận dụng 1: số thứ tự ngày như bảng tính; vận dụng 2: sắp xếp theo tên tiếng Việt; vận dụng 3: phân tích thừa số dùng căn bậc hai; dùng AI hiểu thông báo lỗi.",
          "en": "Application 1: day numbers like spreadsheets; Application 2: sorting by Vietnamese given names; Application 3: factorisation with square roots; AI for error messages."
        },
        "sanPham": {
          "vi": "Chương trình vận dụng chạy đúng.",
          "en": "Working application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chia nhóm, mỗi nhóm một vận dụng (slide 41–60).",
            "en": "T groups Ss; each group takes one application (slides 41–60).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm làm, chạy ô web (slide 50, 57, 61).",
            "en": "Groups work and run the cells (slides 50, 57, 61).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày, so với làm mẫu (slide 49, 56).",
            "en": "Groups present and compare with the demos (slides 49, 56).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc dùng AI để hiểu lỗi, không chép lời giải (slide 62).",
            "en": "T concludes; use AI to understand errors, not to copy solutions (slide 62).",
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
          63,
          67
        ],
        "tiet": 3,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 32; chuẩn bị Bài 33.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 32; preparing Lesson 33."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 63–65), chiếu tổng kết (slide 66).",
            "en": "T runs the games (slides 63–65) and shows the summary (slide 66).",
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
            "vi": "GV nhận xét, giao Worksheet 32, dặn chuẩn bị Bài 33 (slide 67).",
            "en": "T comments, sets Worksheet 32 and asks Ss to prepare Lesson 33 (slide 67).",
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
