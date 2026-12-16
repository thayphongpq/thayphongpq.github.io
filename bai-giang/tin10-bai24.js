/* Bài giảng song ngữ – Tin học 10 – Bài 24. Xâu kí tự
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (mỗi dòng một giá trị). */
window.BAI_GIANG = {
  ma: "tin10-bai24",
  pptx: "tin10-bai24/",
  tieuDe: { vi: "Bài 24. Xâu kí tự", en: "Lesson 24. Strings" },

  dich: {
    "BÀI 24:": "LESSON 24:",
    "XÂU KÍ TỰ": "STRINGS",
    "MỤC TIÊU": "OBJECTIVES",
    "Tìm hiểu kiểu dữ liệu xâu kí tự": "Learn about the string data type",
    "Sử dụng lệnh for để duyệt xâu kí tự": "Use the for loop to traverse a string",
    "XÂU LÀ MỘT DÃY CÁC KÍ TỰ 1": "A STRING IS A SEQUENCE OF CHARACTERS 1",
    "LỆNH DUYỆT KÍ TỰ CỦA XÂU 2": "TRAVERSING THE CHARACTERS OF A STRING 2",
    "Kiểu dữ liệu xâu kí tự": "The string data type",
    "s = \"Thời khóa biểu\"": "s = \"Thời khóa biểu\" (= “Timetable”)",
    "Cau_tho = \"\"\"Mình về mình có nhớ ta": "Cau_tho = \"\"\"Mình về mình có nhớ ta (a line of a Vietnamese poem)",
    "Mười lăm năm ấy thiết tha mặn nồng\"\"\"":"Mười lăm năm ấy thiết tha mặn nồng\"\"\" (a triple-quoted string can span two lines)",
    "Xâu kí tự là dãy các kí tự Unicode": "A string is a sequence of Unicode characters",
    "Độ dài của xâu kí tự chính là số kí tự trong xâu": "The length of a string is the number of characters in it",
    "Xâu có độ dài bằng 1 chỉ gồm 1 kí tự": "A string of length 1 has only one character",
    "Xâu rỗng là xâu không có kí tự nào": "An empty string has no characters",
    "X I N CHÀO": "X I N CHÀO (“hello”)",
    "ch=\"À\"": "ch=\"À\"",
    "Truy cập từng kí tự của xâu": "Accessing each character of a string",
    "Xâu là danh sách các kí tự": "A string is like a list of characters",
    "S = \"XIN CHÀO\"":"S = \"XIN CHÀO\" (“hello”)",
    "Truy cập từng kí tự của xâu qua chỉ số, chỉ số từ 0 đến độ dài len()-1": "Access each character by its index, from 0 to len()-1",
    "Chỉ số": "Index",
    "Truy cập kí tự của xâu": "Accessing the characters of a string",
    "Phân biệt xâu (str) và danh sách (list)": "Strings (str) and lists (list): the difference",
    "Không thay đổi từng kí tự của xâu": "We cannot change a single character of a string",
    "1. Các xâu kí tự hợp lệ: a, b, c": "1. The valid strings are: a, b, c",
    "Xâu d không hợp lệ do không đặt trong cặp dấu nháy kép": "d is not a valid string because it is not inside a pair of double quotes",
    "2. Độ dài của các xâu:": "2. The lengths of the strings:",
    "c) \"Tây Nguyên\":10": "c) \"Tây Nguyên\" (the Central Highlands): 10",
    "Duyệt theo chỉ số của xâu:": "Traverse by index:",
    "Duyệt theo kí tự của xâu:": "Traverse by character:",
    "Hai cách duyệt kí tự của xâu": "Two ways to traverse a string",
    "Kiểm tra xâu con của một xâu": "Checking for a substring",
    "1. Sau khi thực hiện các lệnh của chương trình, biến skq sẽ có giá trị là \"173\"": "1. After the program runs, the variable skq has the value \"173\"",
    "ch=\"8\": int(\"8\")%2!=0 (ĐK sai)   không thực hiện lệnh skq=skq+ch": "ch=\"8\": int(\"8\")%2!=0 (False) → skq=skq+ch is not executed",
    "ch=\"1\": int(\"1\")%2!=0 (ĐK đúng)   skq=skq+ch=\"\"+\"1\"=\"1\"": "ch=\"1\": int(\"1\")%2!=0 (True) → skq=skq+ch=\"\"+\"1\"=\"1\"",
    "ch=\"7\": int(\"7\")%2!=0 (ĐK đúng)   skq=skq+ch=\"1\"+\"7\"=\"17\"": "ch=\"7\": int(\"7\")%2!=0 (True) → skq=skq+ch=\"1\"+\"7\"=\"17\"",
    "ch=\"2\": int(\"2\")%2!=0 (ĐK sai)   không thực hiện lệnh skq=skq+ch": "ch=\"2\": int(\"2\")%2!=0 (False) → skq=skq+ch is not executed",
    "ch=\"3\": int(\"3\")%2!=0 (ĐK đúng)   skq=skq+ch=\"17\"+\"3\"=\"173\"": "ch=\"3\": int(\"3\")%2!=0 (True) → skq=skq+ch=\"17\"+\"3\"=\"173\"",
    "2. Kết quả của các biểu thức:": "2. The results of the expressions:",
    "Đúng": "True",
    "Sai": "False",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "1. Nhập số học sinh (n):": "1. Enter the number of students (n):",
    "n=int(input(\"Nhập số học sinh trong lớp: \"))":"n=int(input(\"Enter the number of students in the class: \"))",
    "2. Nhập họ và tên học sinh và lưu vào danh sách lớp:": "2. Enter the students' full names and store them in the class list:",
    "hoten=input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")":"hoten=input(\"Enter the full name of student \" + str(i+1) + \": \")",
    "3. In danh sách ra màn hình (mỗi họ tên trên 1 dòng):": "3. Print the list on the screen (one full name per line):",
    "Cách 1: Duyệt kí tự của xâu theo chỉ số": "Way 1: Traverse the string by index",
    "1. Nhập xâu kí tự bất kì:": "1. Enter any string:",
    "S=input(\"Nhập xâu kí tự bất kì: \")": "S=input(\"Enter any string: \")",
    "2. Lệnh kiểm tra xâu S có chứa xâu con \"10\":":"2. The statement that checks if S contains the substring \"10\":",
    "3. Duyệt từng kí tự của xâu để kiểm tra xâu con và dừng lại nếu tìm thấy:": "3. Visit each character to check for the substring and stop when it is found:",
    "lệnh kiểm tra xâu con": "check for the substring",
    "4. Hiển thị kết quả ra màn hình:": "4. Show the result on the screen:",
    "print(\"Xâu gốc có chứa xâu '10'\")": "print(\"The string contains '10'\")",
    "print(\"Xâu gốc không chứa xâu '10'\")":"print(\"The string does not contain '10'\")",
    "Cách 2: Sử dụng toán tử in:": "Way 2: Use the in operator:",
    "LUYỆN TẬP": "EXERCISES",
    "1. Chương trình:": "1. Program:",
    "2. Chương trình:": "2. Program:",
    "S = input( \"Nhập xâu kí tự bất kì: \")": "S = input( \"Enter any string: \")",
    "print(\"Xâu S có chữ số\")": "print(\"S has a digit\")",
    "print(\"Xâu S không có chữ số nào\")":"print(\"S has no digits\")",
    "s1 = input(\"Nhập xâu s1 bất kì: \")": "s1 = input(\"Enter any string s1: \")",
    "s2 = input(\"Nhập xâu s2 bất kì: \")": "s2 = input(\"Enter any string s2: \")",
    "VẬN DỤNG": "APPLICATION",
    "n = int(input( \"Nhập số học sinh trong lớp:\"))": "n = int(input( \"Enter the number of students in the class:\"))",
    "hoten = input(\"Nhập họ tên học sinh thứ \" + str(i + 1) + \":\")": "hoten = input(\"Enter the full name of student \" + str(i + 1) + \":\")",
    "if \"Hương\" in dslop[i]:": "if \"Hương\" in dslop[i]: (Hương is a Vietnamese name)",
    "print(\"Lớp có \", C, \" bạn tên Hương\")": "print(\"The class has \", C, \" students named Hương\")"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 24: strings.", "Hôm nay chúng ta học Bài 24: Xâu kí tự."],
        ["A string is text: a name, a word, a sentence. Programs work with text all the time.", "Xâu là văn bản: một cái tên, một từ, một câu. Chương trình làm việc với văn bản rất thường xuyên."]
      ],
      lenh: [
        ["Open your textbooks to page 119, please.", "Các em mở sách trang 119."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["string", "/strɪŋ/", "xâu kí tự"], ["character", "/ˈkærəktə(r)/", "kí tự"], ["text", "/tekst/", "văn bản"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we learn about the string data type.", "Thứ nhất, tìm hiểu kiểu dữ liệu xâu kí tự."],
        ["Second, we use the for loop to visit each character of a string.", "Thứ hai, dùng lệnh for để duyệt từng kí tự của xâu."]
      ],
      hoiGV: [["Who can read the objectives aloud?", "Em nào đọc to mục tiêu?", "Learn about the string data type; use the for loop to traverse a string."]],
      tu: [["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"], ["traverse", "/trəˈvɜːs/", "duyệt"], ["objective", "/əbˈdʒektɪv/", "mục tiêu"]]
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
            { dap: "LIST", vt: 2, goiY: { vi: "Kiểu dữ liệu danh sách trong Python, ví dụ [1, 2, 3].", en: "The Python data type for a sequence like [1, 2, 3]." } },
            { dap: "TRUE", vt: 0, goiY: { vi: "Kết quả của biểu thức 2 in [1, 2, 3].", en: "The result of the expression 2 in [1, 2, 3]." } },
            { dap: "REMOVE", vt: 0, goiY: { vi: "Lệnh xóa phần tử có giá trị cho trước khỏi danh sách (Bài 23).", en: "The command that deletes an element with a given value from a list (Lesson 23)." } },
            { dap: "INSERT", vt: 0, goiY: { vi: "Lệnh chèn phần tử vào danh sách tại vị trí cho trước.", en: "The command that puts an element into a list at a given position." } },
            { dap: "APPEND", vt: 4, goiY: { vi: "Lệnh thêm phần tử vào cuối danh sách.", en: "The command that adds an element to the end of a list." } },
            { dap: "RANGE", vt: 3, goiY: { vi: "Lệnh tạo vùng giá trị cho vòng lặp for, ví dụ …(10).", en: "The command that creates a range of values for a for loop, as in …(10)." } }
          ],
          loiKet: { vi: "STRING – xâu kí tự! Hôm nay ta học kiểu dữ liệu xâu và cách duyệt từng kí tự.", en: "STRING! Today we learn the string data type and how to visit each character." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lessons 20 to 23: range, lists and list commands.", "Các hàng ngang là từ của Bài 20 đến Bài 23: range, danh sách và các lệnh với danh sách."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "A-P-P-E-N-D…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "STRING – a sequence of characters (xâu kí tự)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại Bài 20–23 (range, list, True, append, insert, remove) và dẫn vào bài: từ khóa STRING (xâu kí tự). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ---- Thêm: khởi động SGK ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: Xâu kí tự đã gặp ở Bài 16", en: "Warm-up: Strings we met in Lesson 16" },
      khoi: [
        { p: { vi: "Từ Bài 16 em đã biết tạo biến kiểu xâu theo nhiều cách:", en: "Since Lesson 16 you have known several ways to create a string variable:" } },
        { ma: "s = \"Thời khoá biểu\"\nxau = 'Hoa học trò'\nCau_tho = \"\"\" Mình về mình có nhớ ta\nMười lăm năm ấy thiết tha mặn nồng\"\"\"" },
        { ds: [
          { vi: "Có lệnh nào trích ra từng kí tự của một xâu không?", en: "Is there a command to take out each character of a string?" },
          { vi: "Làm sao đếm số kí tự của một xâu?", en: "How can we count the characters of a string?" }
        ] }
      ],
      giang: [
        ["We can write a string with double quotes, single quotes, or three double quotes for many lines.", "Ta viết xâu bằng nháy kép, nháy đơn, hoặc ba dấu nháy kép cho xâu nhiều dòng."],
        ["Today we answer two questions: how to get each character, and how to count the characters.", "Hôm nay ta trả lời hai câu hỏi: lấy từng kí tự thế nào và đếm số kí tự thế nào."]
      ],
      hoiGV: [
        ["How many ways to write a string can you see?", "Em thấy mấy cách viết xâu?", "Three: \"…\", '…' and \"\"\"…\"\"\" (ba cách)."],
        ["Can you guess the command that counts characters?", "Em đoán lệnh nào đếm số kí tự?", "len() – we used it with lists (đã dùng với danh sách)."]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["double quote", "/ˈdʌbl kwəʊt/", "dấu nháy kép"], ["single quote", "/ˈsɪŋɡl kwəʊt/", "dấu nháy đơn"], ["length", "/leŋθ/", "độ dài"]],
      meo: "Đây là phần Khởi động của SGK (tr. 119). Đáp án: lấy kí tự bằng chỉ số s[i]; đếm số kí tự bằng len(s)."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: a string is a sequence of characters. Part two: commands to traverse the characters of a string.", "Phần 1: xâu là một dãy các kí tự. Phần 2: lệnh duyệt kí tự của xâu."]
      ],
      tu: [["sequence", "/ˈsiːkwəns/", "dãy"]]
    },

    /* ===== 4. Kiểu dữ liệu xâu ===== */
    {
      ppt: 4, tieu: { vi: "Kiểu dữ liệu xâu kí tự", en: "The string data type" },
      giang: [
        ["A string is a sequence of Unicode characters. Unicode lets us use Vietnamese letters like ờ and á.", "Xâu kí tự là dãy các kí tự Unicode. Unicode cho phép dùng chữ tiếng Việt như ờ, á."],
        ["The length of a string is the number of characters. len(s) for “Thời khóa biểu” is 14: the spaces count too.", "Độ dài của xâu là số kí tự trong xâu. len(s) với “Thời khóa biểu” bằng 14: dấu cách cũng được tính."],
        ["A character is just a string of length 1, like \"A\". An empty string has no characters: two quotes with nothing between them.", "Kí tự chính là xâu có độ dài 1, như \"A\". Xâu rỗng không có kí tự nào: hai dấu nháy, ở giữa không có gì."]
      ],
      hoiGV: [
        ["What is len(\"A\")?", "len(\"A\") bằng bao nhiêu?", "1"],
        ["Is a space a character?", "Dấu cách có phải là kí tự không?", "Yes, it is (có)."],
        ["How do we write an empty string?", "Viết xâu rỗng thế nào?", "\"\" – two quotes with nothing between them (hai dấu nháy liền nhau)."]
      ],
      tu: [["Unicode", "/ˈjuːnɪkəʊd/", "bảng mã Unicode"], ["empty string", "/ˈempti strɪŋ/", "xâu rỗng"], ["space", "/speɪs/", "dấu cách"]],
      meo: "Đã sửa trên trang web: (1) Xau_rong = “ “ (có DẤU CÁCH giữa hai dấu nháy – là xâu 1 kí tự, len = 1, không phải xâu rỗng) → Xau_rong = \"\" (viết liền, như SGK tr. 120: empty = \"\"); (2) các dấu nháy cong (“ ” và “”” ”””, PowerPoint tự đổi) → nháy thẳng như khi gõ Python (cả ở slide 5, 6). SGK dùng xâu thứ hai là 'Hoa học trò' (nháy đơn), slide dùng “tin-10@123” – vẫn đúng."
    },

    /* ===== 5. Truy cập kí tự ===== */
    {
      ppt: 5, tieu: { vi: "Truy cập từng kí tự của xâu", en: "Accessing each character" },
      giang: [
        ["A string is like a list of characters. S = “XIN CHÀO” has 8 characters, with indexes 0 to 7.", "Xâu giống danh sách các kí tự. S = “XIN CHÀO” có 8 kí tự, chỉ số từ 0 đến 7."],
        ["We access each character by its index: S[0] is “X”, S[3] is the space.", "Ta truy cập từng kí tự qua chỉ số: S[0] là “X”, S[3] là dấu cách."],
        ["The index goes from 0 to len(S) minus 1.", "Chỉ số đi từ 0 đến len(S) − 1."]
      ],
      hoiGV: [
        ["What is S[4]?", "S[4] là gì?", "\"C\""],
        ["What is len(S)? What is the last index?", "len(S) bằng bao nhiêu? Chỉ số cuối là mấy?", "8; the last index is 7 (chỉ số cuối là 7)."],
        ["What happens with S[8]?", "S[8] thì sao?", "An error: IndexError (lỗi, vượt quá chỉ số)."]
      ],
      tu: [["index", "/ˈɪndeks/", "chỉ số"], ["access", "/ˈækses/", "truy cập"]]
    },

    /* ===== 6. Xâu và danh sách ===== */
    {
      ppt: 6, tieu: { vi: "Phân biệt xâu và danh sách", en: "Strings vs lists" },
      giang: [
        ["In a list, we can change one element: A[0] = “T” changes “X” to “T”.", "Với danh sách, ta thay được một phần tử: A[0] = “T” đổi “X” thành “T”."],
        ["In a string, we cannot change a single character. S[0] = “T” gives an error.", "Với xâu, không thay được từng kí tự. S[0] = “T” báo lỗi."],
        ["To get “TIN CHAO”, we must give S a whole new string: S = “TIN CHAO”.", "Muốn có “TIN CHAO”, phải gán cho S cả một xâu mới: S = “TIN CHAO”."]
      ],
      hoiGV: [
        ["Can we change one character of a string?", "Có thay được một kí tự của xâu không?", "No – Python gives a TypeError (không, báo lỗi TypeError)."],
        ["How is a string different from a list?", "Xâu khác danh sách ở điểm nào?", "We can change the elements of a list, but not the characters of a string (danh sách thay được phần tử, xâu thì không)."]
      ],
      tu: [["change", "/tʃeɪndʒ/", "thay đổi"], ["assign", "/əˈsaɪn/", "gán"], ["difference", "/ˈdɪfrəns/", "sự khác nhau"]],
      meo: "Đã sửa trên trang web: “A[0] = [“T”]” → A[0] = \"T\" (cặp ngoặc vuông thừa làm A[0] thành danh sách [\"T\"], A thành [['T'], 'I', 'N', …]; SGK: d[0] = \"A\"); các dấu nháy cong → nháy thẳng. Ngoài ra danh sách A trên slide không có phần tử dấu cách nên chỉ có 7 phần tử, còn xâu \"XIN CHAO\" có 8 kí tự – không ảnh hưởng ý chính. Phần S[0] = “T” bị gạch đi rồi gán S = “TIN CHAO” là đúng."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: độ dài, chỉ số và lỗi khi sửa xâu", en: "Try it: length, index, and the error when changing a string" },
      khoi: [
        { p: { vi: "Đoán kết quả trước, rồi bấm ▶ Chạy. Ô bên phải cố ý có lệnh gây lỗi ở cuối.", en: "Guess the result first, then click ▶ Chạy (Run). The right cell has an error on purpose at the end." } },
        { cot: [
          [{ py: "s = \"Thời khoá biểu\"\nprint(len(s))\nprint(s[0], s[10])\nS = \"XIN CHÀO\"\nprint(len(S), S[0], S[7])" }],
          [{ py: "d = [\"a\", \"b\", \"c\"]\nd[0] = \"A\"\nprint(d)\nprint(len(\"\"), len(\" \"))\ns = \"abc\"\ns[0] = \"A\"" }]
        ] }
      ],
      giang: [
        ["The left cell prints 14, then T and b, then 8, X and O.", "Ô trái in 14, rồi T và b, rồi 8, X và O."],
        ["In the right cell, the list changes, but the string gives TypeError.", "Ở ô phải, danh sách thay đổi được, còn xâu báo lỗi TypeError."],
        ["Look: len(\"\") is 0, but len(\" \") is 1. A space is not an empty string!", "Chú ý: len(\"\") bằng 0, còn len(\" \") bằng 1. Dấu cách không phải xâu rỗng!"]
      ],
      hoiGV: [
        ["What does the error message say?", "Thông báo lỗi nói gì?", "'str' object does not support item assignment (xâu không cho gán từng kí tự)."],
        ["What is s[4] in “Thời khoá biểu”?", "s[4] của “Thời khoá biểu” là gì?", "A space (dấu cách)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      tu: [["error message", "/ˈerə(r) ˈmesɪdʒ/", "thông báo lỗi"]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết. Nếu chữ tiếng Việt được gõ kiểu tổ hợp (dấu là kí tự riêng) thì len có thể lớn hơn 14."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Cho s = \"Tin học\". len(s) bằng bao nhiêu?", en: "s = \"Tin học\". What is len(s)?" },
          chon: [{ vi: "6", en: "6" }, { vi: "7", en: "7" }, { vi: "8", en: "8" }, { vi: "5", en: "5" }],
          dung: 1,
          giai: { vi: "T, i, n, dấu cách, h, ọ, c: 7 kí tự (dấu cách cũng được tính).", en: "T, i, n, space, h, ọ, c: 7 characters (the space counts)." }
        } },
        { hoi: {
          cau: { vi: "Cho s = \"Python\". s[0] và s[5] là?", en: "s = \"Python\". What are s[0] and s[5]?" },
          chon: [{ vi: "\"P\" và \"n\"", en: "\"P\" and \"n\"" }, { vi: "\"y\" và \"n\"", en: "\"y\" and \"n\"" }, { vi: "\"P\" và \"o\"", en: "\"P\" and \"o\"" }, { vi: "Lỗi", en: "An error" }],
          dung: 0,
          giai: { vi: "Chỉ số bắt đầu từ 0: s[0] = \"P\", s[5] = \"n\" (kí tự cuối, len − 1 = 5).", en: "Indexes start at 0: s[0] = \"P\", s[5] = \"n\" (the last one, len − 1 = 5)." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 7. Trả lời câu hỏi phần 1 ===== */
    {
      ppt: 7, tieu: { vi: "Câu hỏi phần 1 (đáp án)", en: "Part 1 questions (answers)" },
      giang: [
        ["Question 1: strings a, b and c are valid. d is not a string, because it has no quotes.", "Câu 1: xâu a, b, c hợp lệ. d không phải xâu vì không có dấu nháy."],
        ["Question 2: the lengths are 12, 15 and 10. In “Tây Nguyên”, the space is also a character.", "Câu 2: độ dài là 12, 15 và 10. Trong “Tây Nguyên”, dấu cách cũng là một kí tự."]
      ],
      hoiGV: [
        ["Why is d not valid?", "Vì sao d không hợp lệ?", "It is not inside quotes; Python even gives a SyntaxError (không có dấu nháy, Python còn báo lỗi)."],
        ["Count the characters of “Tây Nguyên” with me.", "Cùng thầy đếm số kí tự của “Tây Nguyên”.", "T-â-y, space, N-g-u-y-ê-n: 10."]
      ],
      tu: [["valid", "/ˈvælɪd/", "hợp lệ"], ["quote", "/kwəʊt/", "dấu nháy"]],
      meo: "Đáp án khớp SGK (tr. 120). Đã sửa trên trang web: “Tây nguyên” → “Tây Nguyên” (viết hoa như SGK, độ dài vẫn là 10) và dấu nháy cong của các xâu → nháy thẳng. Câu “không đặt trong cặp dấu nháy kép” – thật ra nháy đơn '…' cũng hợp lệ; nên nói “không đặt trong cặp dấu nháy”."
    },

    /* ===== 8. Chuyển sang phần 2 ===== */
    {
      ppt: 8, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: traversing the characters of a string.", "Bây giờ chúng ta chuyển sang phần 2: lệnh duyệt kí tự của xâu."]]
    },

    /* ===== 9. Hai cách duyệt ===== */
    {
      ppt: 9, tieu: { vi: "Hai cách duyệt kí tự của xâu", en: "Two ways to traverse a string" },
      giang: [
        ["Way 1: traverse by index. for i in range(len(S)): i goes from 0 to 7, and we print S[i].", "Cách 1: duyệt theo chỉ số. for i in range(len(S)): i chạy từ 0 đến 7, in S[i]."],
        ["Way 2: traverse by character. for ch in S: ch takes each character, from the first to the last.", "Cách 2: duyệt theo kí tự. for ch in S: ch lần lượt nhận từng kí tự, từ đầu đến cuối."],
        ["Both ways print the same characters, one per line.", "Hai cách in ra cùng các kí tự, mỗi kí tự một dòng."]
      ],
      hoiGV: [
        ["In way 1, what is i? In way 2, what is ch?", "Ở cách 1, i là gì? Ở cách 2, ch là gì?", "i is an index (chỉ số); ch is a character (kí tự)."],
        ["Which way do we need if we want to know the position?", "Muốn biết vị trí của kí tự thì dùng cách nào?", "Way 1 – traverse by index (cách 1, theo chỉ số)."]
      ],
      tu: [["traverse by index", "/trəˈvɜːs baɪ ˈɪndeks/", "duyệt theo chỉ số"], ["character", "/ˈkærəktə(r)/", "kí tự"]],
      meo: "Đã sửa trên trang web: xâu trên slide là “XIN CHÀO” (có dấu) nên ô minh họa ch=“A” ở vị trí 6 → ch=\"À\"; các dấu nháy cong → nháy thẳng."
    },

    /* ===== 10. Xâu con (video) ===== */
    {
      ppt: 10, tieu: { vi: "Kiểm tra xâu con bằng in (làm mẫu)", en: "Checking for a substring with in (demo)" },
      giang: [
        ["The in operator also works with strings. s1 in s2 is True if s1 is a substring of s2.", "Toán tử in cũng dùng được với xâu. s1 in s2 cho True nếu s1 là xâu con của s2."],
        ["“a” in “abcd” and “abc” in “abcd” are True.", "“a” in “abcd” và “abc” in “abcd” cho True."],
        ["“adb” in “abcd” is False: the letters must be next to each other, in the same order. “abe” is also False.", "“adb” in “abcd” cho False: các kí tự phải liền nhau và đúng thứ tự. “abe” cũng False."]
      ],
      hoiGV: [
        ["Is “bc” in “abcd”?", "“bc” có trong “abcd” không?", "True"],
        ["Is “ac” in “abcd”? Why?", "“ac” có trong “abcd” không? Vì sao?", "False – a and c are not next to each other (a và c không liền nhau)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."], ["Click the play button.", "Bấm nút phát."]],
      tu: [["substring", "/ˈsʌbstrɪŋ/", "xâu con"], ["in the same order", "/ɪn ðə seɪm ˈɔːdə(r)/", "đúng thứ tự"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Nhắc lại hai vai trò của in (SGK tr. 120): kiểm tra có mặt (cho True/False) và chọn lần lượt từng phần tử trong for."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: duyệt xâu và xâu con", en: "Try it: traversing strings and substrings" },
      khoi: [
        { cot: [
          [{ py: "s = \"Thời khoá biểu\"\nfor i in range(len(s)):\n    print(s[i], end=\" \")\nprint()\nfor ch in s:\n    print(ch, end=\" \")" }],
          [{ py: "print(\"a\" in \"abcd\")\nprint(\"abc\" in \"abcd\")\nprint(\"adb\" in \"abcd\")\ns1 = \"abc\"\ns2 = \"ababcabca\"\nprint(s1 + s1 in s2)" }]
        ] }
      ],
      giang: [
        ["The left cell shows the textbook example: both loops print T h ờ i, k h o á, b i ể u.", "Ô trái là ví dụ SGK: hai vòng lặp đều in T h ờ i, k h o á, b i ể u."],
        ["The right cell checks substrings. The last line checks if “abcabc” is in s2.", "Ô phải kiểm tra xâu con. Dòng cuối kiểm tra “abcabc” có trong s2 không."]
      ],
      hoiGV: [
        ["What does s1 + s1 give?", "s1 + s1 cho xâu gì?", "\"abcabc\""],
        ["Is “abcabc” in “ababcabca”?", "“abcabc” có trong “ababcabca” không?", "True – it starts at index 2 (bắt đầu ở chỉ số 2)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Phép + được thực hiện trước toán tử in, nên s1 + s1 in s2 nghĩa là (s1 + s1) in s2."
    },

    /* ===== 11. Câu hỏi 1: skq ===== */
    {
      ppt: 11, tieu: { vi: "Câu hỏi 1: giá trị của skq", en: "Question 1: the value of skq" },
      giang: [
        ["s is “81723”. For each character ch, we check if int(ch) is odd.", "s là “81723”. Với mỗi kí tự ch, kiểm tra int(ch) có lẻ không."],
        ["8 is even, so we skip it. 1 is odd, so skq becomes “1”. 7 is odd: “17”. 2 is even. 3 is odd: “173”.", "8 chẵn, bỏ qua. 1 lẻ, skq thành “1”. 7 lẻ: “17”. 2 chẵn. 3 lẻ: “173”."],
        ["Note: skq + ch joins two strings. It does not add numbers.", "Lưu ý: skq + ch là nối hai xâu, không phải cộng số."]
      ],
      hoiGV: [
        ["Why do we need int(ch)?", "Vì sao cần int(ch)?", "ch is a string; we need a number to use % (ch là xâu, phải đổi sang số mới dùng % được)."],
        ["What is “1” + “7”?", "“1” + “7” bằng gì?", "\"17\" – joining, not 8 (nối xâu, không phải 8)."]
      ],
      tu: [["join", "/dʒɔɪn/", "nối"], ["odd", "/ɒd/", "lẻ"], ["even", "/ˈiːvn/", "chẵn"]],
      meo: "Đáp án khớp SGK (tr. 121). Đã sửa trên trang web: ch=8: int(8)… → ch=\"8\": int(\"8\")… (ch là xâu kí tự, không phải số) và các dấu nháy cong → nháy thẳng."
    },

    /* ===== 12. Câu hỏi 2 ===== */
    {
      ppt: 12, tieu: { vi: "Câu hỏi 2: biểu thức với in", en: "Question 2: expressions with in" },
      giang: [
        ["s1 is “abc” and s2 is “ababcabca”.", "s1 là “abc”, s2 là “ababcabca”."],
        ["a) s1 in s2 is True. b) s1 + s1 is “abcabc”, it is in s2: True. c) “abcabca” is in s2: True.", "a) s1 in s2 đúng. b) s1 + s1 là “abcabc”, có trong s2: đúng. c) “abcabca” có trong s2: đúng."],
        ["d) “abc123” is not in s2: False.", "d) “abc123” không có trong s2: sai."]
      ],
      hoiGV: [
        ["Where does “abcabca” start in s2?", "“abcabca” bắt đầu ở chỉ số nào trong s2?", "At index 2 (chỉ số 2)."],
        ["Is the empty string \"\" in s2?", "Xâu rỗng \"\" có trong s2 không?", "True – the empty string is in every string (xâu rỗng nằm trong mọi xâu)."]
      ],
      meo: "Đáp án khớp SGK (tr. 121): Đúng, Đúng, Đúng, Sai."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { ma: "s = \"a1b2c3\"\nkq = \"\"\nfor ch in s:\n    if ch in \"0123456789\":\n        kq = kq + ch\nprint(kq)" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "abc", en: "abc" }, { vi: "123", en: "123" }, { vi: "6", en: "6" }, { vi: "a1b2c3", en: "a1b2c3" }],
          dung: 1,
          giai: { vi: "Chỉ giữ các kí tự là chữ số và nối lại: \"123\".", en: "Only the digit characters are kept and joined: \"123\"." }
        } },
        { hoi: {
          cau: { vi: "Biểu thức nào cho False?", en: "Which expression gives False?" },
          chon: [{ vi: "\"in\" in \"Tin học\"", en: "\"in\" in \"Tin học\"" }, { vi: "\"T\" in \"Tin\"", en: "\"T\" in \"Tin\"" }, { vi: "\"nT\" in \"Tin\"", en: "\"nT\" in \"Tin\"" }, { vi: "\"\" in \"Tin\"", en: "\"\" in \"Tin\"" }],
          dung: 2,
          giai: { vi: "\"nT\" không xuất hiện liền nhau đúng thứ tự trong \"Tin\".", en: "\"nT\" does not appear in \"Tin\" in that order." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 13. Thực hành ===== */
    {
      ppt: 13, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [
        ["Now it's time for hands-on practice. Turn on your computers and open Python IDLE.", "Bây giờ là phần thực hành. Các em bật máy và mở Python IDLE."],
        ["We have two tasks.", "Chúng ta có hai nhiệm vụ."]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Open a new file: File, New File.", "Mở tệp mới: File, New File."]],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 14. Nhiệm vụ 1 ===== */
    {
      ppt: 14, tieu: { vi: "Nhiệm vụ 1: danh sách họ tên", en: "Task 1: a list of full names" },
      giang: [
        ["Task 1: enter the number of students n, then enter n full names and store them in a list.", "Nhiệm vụ 1: nhập số học sinh n, rồi nhập n họ tên và lưu vào một danh sách."],
        ["Each full name is a string, so ds_lop is a list of strings.", "Mỗi họ tên là một xâu, nên ds_lop là danh sách các xâu."],
        ["Finally, we print the list with for i in range(n): print(ds_lop[i]), one name per line.", "Cuối cùng in danh sách bằng for i in range(n): print(ds_lop[i]), mỗi họ tên một dòng."]
      ],
      hoiGV: [
        ["What is the data type of hoten?", "hoten có kiểu dữ liệu gì?", "A string – input() always gives a string (xâu)."],
        ["How else can we print the list?", "Còn cách nào khác để in danh sách?", "for hoten in ds_lop: print(hoten)"]
      ],
      lenh: [["Type the program and save it as Bai24_1.py.", "Gõ chương trình và lưu với tên Bai24_1.py."], ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      tu: [["full name", "/fʊl neɪm/", "họ tên"], ["store", "/stɔː(r)/", "lưu trữ"]],
      meo: "Đã sửa trên trang web: dấu nháy cong (“ ”, PowerPoint tự đổi) trong các lệnh input → nháy thẳng \" \" (chép nguyên nháy cong vào Python sẽ báo SyntaxError)."
    },

    /* ===== 15. Mã Nhiệm vụ 1 ===== */
    {
      ppt: 15, tieu: { vi: "Nhiệm vụ 1: chương trình", en: "Task 1: the program" },
      giang: [
        ["Here is the full program. Look at the indentation of the two for loops.", "Đây là chương trình đầy đủ. Chú ý thụt lề của hai vòng for."],
        ["Type it and run it with three names.", "Gõ và chạy thử với ba họ tên."]
      ],
      hoiGV: [["Why do we write str(i+1) in the input message?", "Vì sao viết str(i+1) trong câu nhắc nhập?", "To join the number to the string; the first student is number 1, not 0 (nối số vào xâu; học sinh đầu là số 1)."]],
      lenh: [["Type the program carefully. Check the indentation.", "Gõ chương trình cẩn thận. Kiểm tra thụt lề."]]
    },

    /* ===== 16. Video Nhiệm vụ 1 ===== */
    {
      ppt: 16, tieu: { vi: "Nhiệm vụ 1 (làm mẫu)", en: "Task 1 (demo)" },
      giang: [["Watch me on the computer. The program of Task 1 is typed, saved and run.", "Các em xem thầy/cô làm mẫu trên máy: chương trình Nhiệm vụ 1 được gõ, lưu và chạy."]],
      hoiGV: [["In what order are the names printed?", "Các họ tên được in theo thứ tự nào?", "The same order as we entered them (đúng thứ tự đã nhập)."]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy Nhiệm vụ 1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thực hành chạy ngay: Nhiệm vụ 1", en: "Practice: run Task 1 on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy tại đây. Ô “Dữ liệu vào”: dòng đầu là n, các dòng sau là họ tên.", en: "No Python on the computer? Run it here. In the input box, the first line is n and the next lines are the full names." } },
        { py: "n = int(input(\"Nhập số học sinh trong lớp: \"))\nds_lop = []\nfor i in range(n):\n    hoten = input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")\n    ds_lop.append(hoten)\nprint(\"Danh sách lớp học:\")\nfor i in range(n):\n    print(ds_lop[i])", vao: "3\nNguyễn Văn An\nTrần Thị Hương\nLê Minh Chi" }
      ],
      giang: [
        ["Run the program, then add one more line to print the length of each name.", "Chạy chương trình, rồi thêm một dòng in độ dài của mỗi họ tên."]
      ],
      hoiGV: [["How do we print the length of each name?", "In độ dài của mỗi họ tên thế nào?", "print(ds_lop[i], len(ds_lop[i]))"]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      tu: [["input", "/ˈɪnpʊt/", "dữ liệu vào"]]
    },

    /* ===== 17. Nhiệm vụ 2 – Cách 1 ===== */
    {
      ppt: 17, tieu: { vi: "Nhiệm vụ 2 – Cách 1: duyệt theo chỉ số", en: "Task 2 – Way 1: traverse by index" },
      giang: [
        ["Task 2: enter a string S and check if it contains the substring “10”.", "Nhiệm vụ 2: nhập xâu S, kiểm tra S có chứa xâu con “10” không."],
        ["Way 1: if S contains “10”, there is an index i with S[i] equal to “1” and S[i+1] equal to “0”.", "Cách 1: nếu S chứa “10” thì có chỉ số i mà S[i] là “1” và S[i+1] là “0”."],
        ["kq starts as False. When we find it, kq = True and break stops the loop.", "kq ban đầu là False. Khi tìm thấy, kq = True và break dừng vòng lặp."],
        ["We use range(len(S) − 1), so that i + 1 is still a valid index.", "Dùng range(len(S) − 1) để i + 1 vẫn là chỉ số hợp lệ."]
      ],
      hoiGV: [
        ["Why range(len(S) − 1), not range(len(S))?", "Vì sao dùng range(len(S) − 1) chứ không phải range(len(S))?", "Otherwise S[i+1] goes past the end: IndexError (nếu không S[i+1] vượt quá chỉ số)."],
        ["What does break do?", "Lệnh break làm gì?", "It stops the loop at once (dừng vòng lặp ngay)."]
      ],
      lenh: [["Save it as Bai24_2.py.", "Lưu thành Bai24_2.py."]],
      tu: [["contain", "/kənˈteɪn/", "chứa"], ["break", "/breɪk/", "thoát khỏi vòng lặp"], ["flag", "/flæɡ/", "biến cờ (như kq)"]],
      meo: "Đã sửa trên trang web: nháy cong “ ” và ‘ ’ → nháy thẳng; dòng break ở bước 3 thụt vào thêm một nấc (trước đây thẳng hàng với “lệnh kiểm tra xâu con”, tức là nằm ngoài if). Khi gõ, break phải nằm TRONG if (thụt lề cùng kq=True), đúng như SGK; nếu đặt ngoài if thì vòng lặp dừng ngay lần đầu."
    },

    /* ===== 18. Video Cách 1 ===== */
    {
      ppt: 18, tieu: { vi: "Nhiệm vụ 2 – Cách 1 (làm mẫu)", en: "Task 2 – Way 1 (demo)" },
      giang: [["Watch me on the computer. Way 1 is run with a few strings.", "Các em xem thầy/cô làm mẫu trên máy: chạy Cách 1 với vài xâu."]],
      hoiGV: [["Does “0101” contain “10”?", "“0101” có chứa “10” không?", "Yes – at index 1 (có, ở chỉ số 1)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 19. Nhiệm vụ 2 – Cách 2 ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 2 – Cách 2: dùng toán tử in", en: "Task 2 – Way 2: use the in operator" },
      giang: [
        ["Way 2 is much shorter: we use the in operator.", "Cách 2 ngắn hơn nhiều: dùng toán tử in."],
        ["if s10 in S: the string contains “10”. Else: it does not.", "if s10 in S: xâu có chứa “10”. Ngược lại: không chứa."]
      ],
      hoiGV: [
        ["Which way is shorter?", "Cách nào ngắn hơn?", "Way 2 (cách 2)."],
        ["Can we write if \"10\" in S: without the variable s10?", "Có viết if \"10\" in S: mà không cần biến s10 được không?", "Yes (được)."]
      ],
      tu: [["shorter", "/ˈʃɔːtə(r)/", "ngắn hơn"]],
      meo: "Đã sửa trên trang web: các dấu nháy cong (PowerPoint tự đổi) → nháy thẳng như khi gõ Python."
    },

    /* ===== 20. Video Cách 2 ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 2 – Cách 2 (làm mẫu)", en: "Task 2 – Way 2 (demo)" },
      giang: [["Watch me on the computer. Compare the results of way 1 and way 2.", "Các em xem thầy/cô làm mẫu trên máy. So sánh kết quả của cách 1 và cách 2."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy Nhiệm vụ 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thực hành chạy ngay: Nhiệm vụ 2", en: "Practice: run Task 2 on the web" },
      khoi: [
        { p: { vi: "Đổi xâu trong ô “Dữ liệu vào” (ví dụ 0011, 1100, 2026) rồi chạy lại hai cách.", en: "Change the string in the input box (for example 0011, 1100, 2026) and run both ways again." } },
        { cot: [
          [{ py: "S = input(\"Nhập xâu kí tự bất kì: \")\nkq = False\nfor i in range(len(S)-1):\n    if S[i] == \"1\" and S[i+1] == \"0\":\n        kq = True\n        break\nif kq:\n    print(\"Xâu gốc có chứa xâu '10'\")\nelse:\n    print(\"Xâu gốc không chứa xâu '10'\")", vao: "0011010" }],
          [{ py: "S = input(\"Nhập xâu kí tự bất kì: \")\ns10 = \"10\"\nif s10 in S:\n    print(\"Xâu gốc có chứa xâu '10'\")\nelse:\n    print(\"Xâu gốc không chứa xâu '10'\")", vao: "0011" }]
        ] }
      ],
      giang: [
        ["Run both cells. 0011010 contains “10”, but 0011 does not.", "Chạy hai ô. 0011010 có chứa “10”, còn 0011 thì không."],
        ["Try 2026: it contains “20”, but does it contain “10”?", "Thử 2026: có “20”, nhưng có “10” không?"]
      ],
      hoiGV: [["How do we check for “ab” instead of “10”?", "Muốn kiểm tra “ab” thay cho “10” thì sửa thế nào?", "Change s10 = \"10\" to \"ab\" (or S[i] == \"a\" and S[i+1] == \"b\")."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 21. Luyện tập 1 ===== */
    {
      ppt: 21, tieu: { vi: "Luyện tập 1: ba kí tự đầu", en: "Exercise 1: the first three characters" },
      giang: [
        ["Exercise 1: take out the substring of the first three characters of S.", "Bài 1: trích ra xâu con gồm ba kí tự đầu tiên của S."],
        ["A starts as an empty string. For i = 0, 1, 2, we join S[i] to A.", "A bắt đầu là xâu rỗng. Với i = 0, 1, 2, nối S[i] vào A."],
        ["For S = “Python”, A is “Pyt”.", "Với S = “Python”, A là “Pyt”."]
      ],
      hoiGV: [
        ["What happens if S has only two characters?", "Nếu S chỉ có hai kí tự thì sao?", "IndexError – S[2] does not exist (lỗi, không có S[2])."],
        ["How can we write it without a loop?", "Viết không dùng vòng lặp thế nào?", "A = S[0] + S[1] + S[2]"]
      ],
      tu: [["take out", "/teɪk aʊt/", "trích ra"], ["first", "/fɜːst/", "đầu tiên"]],
      meo: "Đã sửa trên trang web: A=“” (nháy cong) → A=\"\". Chương trình ngầm giả thiết S có ít nhất 3 kí tự (SGK cũng vậy)."
    },

    /* ===== 22. Luyện tập 2 ===== */
    {
      ppt: 22, tieu: { vi: "Luyện tập 2: xâu có chữ số không?", en: "Exercise 2: does the string have a digit?" },
      giang: [
        ["Exercise 2: check if S has any digit.", "Bài 2: kiểm tra xâu S có chứa chữ số không."],
        ["A character ch is a digit when “0” <= ch and ch <= “9”. Strings are compared by their character codes.", "Kí tự ch là chữ số khi “0” <= ch và ch <= “9”. Xâu được so sánh theo mã kí tự."],
        ["C counts the digits. If C > 0, S has a digit.", "C đếm số chữ số. Nếu C > 0 thì S có chữ số."]
      ],
      hoiGV: [
        ["Is “5” a digit? Is “a”?", "“5” có phải chữ số không? “a” thì sao?", "“5” yes; “a” no (\"a\" > \"9\")."],
        ["Can we use in instead?", "Có thể dùng in thay thế không?", "Yes: if ch in \"0123456789\": (được)."]
      ],
      tu: [["digit", "/ˈdɪdʒɪt/", "chữ số"], ["compare", "/kəmˈpeə(r)/", "so sánh"]],
      meo: "Đã sửa trên trang web: nháy cong ‘0’, ‘9’ và “ ” → nháy thẳng '0', '9', \" \". Lời giải đúng; có thể gợi ý cách gọn hơn: thêm break khi gặp chữ số đầu tiên, hoặc dùng ch in \"0123456789\". SGK yêu cầu thông báo “S có chứa chữ số”/“S không chứa chữ số nào”, slide ghi “Xâu S có chữ số” – cùng ý."
    },

    /* ===== 23. Video Luyện tập ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập (làm mẫu)", en: "Exercises (demo)" },
      giang: [["Watch me on the computer. The exercise programs are run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình luyện tập trong Python IDLE."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "S = input(\"Nhập xâu kí tự bất kì: \")\nA = \"\"\nfor i in range(3):\n    A = A + S[i]\nprint(A)", vao: "Python" }],
          [{ py: "S = input(\"Nhập xâu kí tự bất kì: \")\nC = 0\nfor ch in S:\n    if '0' <= ch and ch <= '9':\n        C = C + 1\nif C > 0:\n    print(\"Xâu S có chữ số\")\nelse:\n    print(\"Xâu S không có chữ số nào\")", vao: "Lop 10A1" }]
        ] }
      ],
      giang: [
        ["Run both cells. Then try the input “Hi” in the left cell. What happens?", "Chạy hai ô. Rồi thử nhập “Hi” ở ô trái. Chuyện gì xảy ra?"],
        ["In the right cell, try “Tin học”: there is no digit.", "Ở ô phải, thử “Tin học”: không có chữ số."]
      ],
      hoiGV: [["Why does “Hi” give an error?", "Vì sao “Hi” báo lỗi?", "It has only 2 characters, so S[2] is out of range (chỉ có 2 kí tự)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 24. Vận dụng 1 ===== */
    {
      ppt: 24, tieu: { vi: "Vận dụng 1: chèn s1 vào giữa s2", en: "Application 1: insert s1 into the middle of s2" },
      giang: [
        ["Application 1: insert s1 into the middle of s2, at position len(s2) // 2.", "Vận dụng 1: chèn xâu s1 vào giữa s2, tại vị trí len(s2) // 2."],
        ["We build s3 in three steps: the first half of s2, then all of s1, then the rest of s2.", "Ta tạo s3 qua ba bước: nửa đầu của s2, rồi toàn bộ s1, rồi phần còn lại của s2."],
        ["s2 = “12345678910” has 11 characters, so n = 5. s3 = “12345” + “abcde” + “678910”.", "s2 = “12345678910” có 11 kí tự nên n = 5. s3 = “12345” + “abcde” + “678910”."]
      ],
      hoiGV: [
        ["What is len(“12345678910”)?", "len(“12345678910”) bằng bao nhiêu?", "11 – “10” has two characters (“10” có hai kí tự)."],
        ["What is 11 // 2?", "11 // 2 bằng bao nhiêu?", "5"]
      ],
      tu: [["middle", "/ˈmɪdl/", "giữa"], ["half", "/hɑːf/", "một nửa"], ["the rest", "/ðə rest/", "phần còn lại"]],
      meo: "Chương trình đúng (khớp SGK tr. 122). Bài chưa học cắt xâu (Bài 25) nên dùng vòng for + phép nối là hợp lí; sau Bài 25 có thể viết gọn s3 = s2[:n] + s1 + s2[n:]."
    },

    /* ===== 25. Video Vận dụng 1 ===== */
    {
      ppt: 25, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [["Watch me on the computer. Enter s1 and s2 and check the result.", "Các em xem thầy/cô làm mẫu trên máy. Nhập s1, s2 và kiểm tra kết quả."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 26. Vận dụng 2 ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng 2: đếm bạn tên Hương", en: "Application 2: count the students named Hương" },
      giang: [
        ["Application 2: enter the students' names and count how many are named Hương.", "Vận dụng 2: nhập họ tên học sinh và đếm số bạn tên Hương."],
        ["We use in: if “Hương” is a substring of the full name, C = C + 1.", "Dùng in: nếu “Hương” là xâu con của họ tên thì C = C + 1."],
        ["But be careful: “Lê Hương Giang” also contains “Hương”, even if her first name is Giang.", "Nhưng cẩn thận: “Lê Hương Giang” cũng chứa “Hương”, dù tên bạn ấy là Giang."]
      ],
      hoiGV: [
        ["Is “Hường” counted?", "Tên “Hường” có bị đếm không?", "No – “Hường” is a different string (không, khác xâu)."],
        ["How can we count only the first name (the last word)?", "Làm sao chỉ đếm tên (từ cuối cùng)?", "Later we will learn split(): hoten.split()[-1] == \"Hương\" (Bài 25)."]
      ],
      tu: [["count", "/kaʊnt/", "đếm"], ["first name", "/fɜːst neɪm/", "tên (gọi)"], ["contain", "/kənˈteɪn/", "chứa"]],
      meo: "Chương trình đúng theo gợi ý SGK. Lưu ý: dùng \"Hương\" in hoten sẽ đếm cả người có “Hương” ở tên đệm (ví dụ Lê Hương Giang). “C=C+1;” có dấu chấm phẩy ở cuối – Python vẫn chạy được nhưng không cần. Nếu máy học sinh gõ tiếng Việt kiểu tổ hợp (Unikey bảng mã “Unicode tổ hợp”) thì “Hương” gõ ở hai nơi có thể khác nhau về mã nên in cho False – nên dùng bảng mã Unicode dựng sẵn."
    },

    /* ===== 27. Video Vận dụng 2 ===== */
    {
      ppt: 27, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [["Watch me on the computer. Enter a few names and check the count.", "Các em xem thầy/cô làm mẫu trên máy. Nhập vài họ tên và kiểm tra số đếm."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ py: "s1 = input(\"Nhập xâu s1 bất kì: \")\ns2 = input(\"Nhập xâu s2 bất kì: \")\nn = len(s2)//2\ns3 = \"\"\nfor i in range(0, n):\n    s3 = s3 + s2[i]\nfor i in range(0, len(s1)):\n    s3 = s3 + s1[i]\nfor i in range(n, len(s2)):\n    s3 = s3 + s2[i]\nprint(s3)", vao: "abcde\n12345678910" }],
          [{ py: "C = 0\ndslop = []\nn = int(input(\"Nhập số học sinh trong lớp: \"))\nfor i in range(n):\n    hoten = input(\"Nhập họ tên học sinh thứ \" + str(i + 1) + \": \")\n    dslop.append(hoten)\n    if \"Hương\" in dslop[i]:\n        C = C + 1\nprint(\"Lớp có\", C, \"bạn tên Hương\")", vao: "4\nNguyễn Thu Hương\nTrần Văn Nam\nLê Hương Giang\nPhạm Thị Hường" }]
        ] }
      ],
      giang: [
        ["The left cell prints 12345abcde678910. Try s1 = XYZ and s2 = abcdef.", "Ô trái in 12345abcde678910. Thử s1 = XYZ và s2 = abcdef."],
        ["The right cell prints 2. Who is counted? Is that correct?", "Ô phải in 2. Những ai được đếm? Có đúng không?"]
      ],
      hoiGV: [
        ["With s1 = XYZ and s2 = abcdef, what is s3?", "Với s1 = XYZ và s2 = abcdef, s3 là gì?", "abcXYZdef"],
        ["Which two names are counted?", "Hai họ tên nào được đếm?", "Nguyễn Thu Hương and Lê Hương Giang – but Giang is not named Hương (Lê Hương Giang bị đếm nhầm)."]
      ],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]]
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python strings.\nI wrote s = \"abc\" and s[0] = \"A\", but I get\nTypeError: 'str' object does not support item assignment.\nExplain the error simply and give me a hint. Do not write the code for me." },
        { ds: [
          { vi: "Nhờ AI giải thích thông báo lỗi bằng lời đơn giản, rồi tự sửa (ở đây: xâu không đổi được từng kí tự, phải tạo xâu mới).", en: "Ask AI to explain the error message simply, then fix it yourself (here: a string cannot be changed, so make a new string)." },
          { vi: "Luôn tự chạy lại với vài xâu khác để kiểm tra: AI có thể trả lời sai.", en: "Always run the code again with a few other strings: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân (họ tên thật, số điện thoại) vào câu hỏi.", en: "Never put personal information (real names, phone numbers) in a prompt." }
        ] }
      ],
      giang: [
        ["AI can explain error messages in simple words. That helps us learn.", "AI giải thích thông báo lỗi bằng lời đơn giản, giúp ta học."],
        ["Ask AI for a hint, not for the full answer, and always test the code yourself.", "Nhờ AI gợi ý, không nhờ làm thay, và luôn tự chạy thử mã."]
      ],
      hoiGV: [
        ["How can we make “Abc” from s = “abc”?", "Từ s = “abc”, làm sao có “Abc”?", "s = \"A\" + s[1] + s[2] – make a new string (tạo xâu mới)."],
        ["Why should we test the code after AI answers?", "Vì sao phải tự chạy thử sau khi AI trả lời?", "Because AI can make mistakes (AI có thể sai)."]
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
            ["string", "xâu kí tự"],
            ["character", "kí tự"],
            ["substring", "xâu con"],
            ["empty string", "xâu rỗng"],
            ["length", "độ dài"],
            ["index", "chỉ số"],
            ["digit", "chữ số"],
            ["join", "nối"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is a substring?", "Xâu con là gì?", "A string inside another string, with the characters next to each other (xâu nằm liền trong một xâu khác)."]],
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
            { cau: { vi: "len(\"An Thới\") bằng bao nhiêu?", en: "What is len(\"An Thới\")?" },
              chon: ["6", "7", "8", "5"], dung: 1,
              dap: { vi: "A, n, dấu cách, T, h, ớ, i: 7 kí tự.", en: "A, n, space, T, h, ớ, i: 7 characters." } },
            { cau: { vi: "s = \"HELLO\". s[1] là?", en: "s = \"HELLO\". What is s[1]?" },
              chon: ["\"H\"", "\"E\"", "\"L\"", "\"O\""], dung: 1,
              dap: { vi: "Chỉ số bắt đầu từ 0, nên s[1] = \"E\".", en: "Indexes start at 0, so s[1] = \"E\"." } },
            { cau: { vi: "Viết một xâu rỗng.", en: "Write an empty string." },
              dap: { vi: "\"\" (hai dấu nháy liền nhau, không có dấu cách).", en: "\"\" (two quotes with nothing between them, not even a space)." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "\"cd\" in \"abcd\" cho kết quả gì?", en: "What does \"cd\" in \"abcd\" give?" },
              chon: ["True", "False", "2", "Lỗi"], dung: 0,
              dap: { vi: "True – \"cd\" là xâu con của \"abcd\".", en: "True – \"cd\" is a substring of \"abcd\"." } },
            { cau: { vi: "Đọc to lệnh này bằng tiếng Anh: for ch in s:", en: "Read this line aloud in English: for ch in s:" },
              dap: { vi: "“For ch in s, colon.” ch lần lượt nhận từng kí tự của s.", en: "“For ch in s, colon.” ch takes each character of s." } },
            { cau: { vi: "s = \"abc\". Lệnh s[0] = \"A\" cho kết quả gì?", en: "s = \"abc\". What happens with s[0] = \"A\"?" },
              chon: ["s = \"Abc\"", "s = \"A\"", "Báo lỗi TypeError", "s = \"abcA\""], dung: 2,
              dap: { vi: "Xâu không thay đổi được từng kí tự: TypeError.", en: "A string cannot change one character: TypeError." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "\"1\" + \"7\" bằng gì?", en: "What is \"1\" + \"7\"?" },
              chon: ["8", "\"8\"", "\"17\"", "Lỗi"], dung: 2,
              dap: { vi: "Phép + với xâu là nối xâu: \"17\".", en: "+ with strings joins them: \"17\"." } },
            { cau: { vi: "for i in range(len(\"Tin\")): i nhận những giá trị nào?", en: "for i in range(len(\"Tin\")): which values does i take?" },
              chon: ["1, 2, 3", "0, 1, 2", "T, i, n", "0, 1, 2, 3"], dung: 1,
              dap: { vi: "len(\"Tin\") = 3 nên i = 0, 1, 2.", en: "len(\"Tin\") = 3, so i = 0, 1, 2." } },
            { cau: { vi: "Nêu một điểm khác nhau giữa xâu và danh sách.", en: "Give one difference between a string and a list." },
              dap: { vi: "Danh sách thay đổi được từng phần tử; xâu không thay đổi được từng kí tự.", en: "We can change one element of a list, but not one character of a string." } },
            { cau: { vi: "Viết điều kiện kiểm tra kí tự ch là chữ số.", en: "Write a condition that checks if ch is a digit." },
              dap: { vi: "'0' <= ch and ch <= '9' (hoặc ch in \"0123456789\")", en: "'0' <= ch and ch <= '9' (or ch in \"0123456789\")" } }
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
            { vi: "Chỉ số của xâu bắt đầu từ 1.", en: "The indexes of a string start at 1.", dung: false,
              giai: { vi: "Sai. Chỉ số bắt đầu từ 0, đến len(s) − 1.", en: "False. Indexes start at 0 and end at len(s) − 1." } },
            { vi: "Dấu cách cũng được tính là một kí tự.", en: "A space also counts as a character.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`\" \"` là xâu rỗng.", en: "`\" \"` is an empty string.", dung: false,
              giai: { vi: "Sai. \" \" có 1 kí tự (dấu cách); xâu rỗng là \"\".", en: "False. \" \" has one character (a space); the empty string is \"\"." } },
            { vi: "Python cho phép thay đổi từng kí tự của xâu bằng lệnh `s[0] = \"A\"`.", en: "Python lets us change one character with `s[0] = \"A\"`.", dung: false,
              giai: { vi: "Sai. Python báo lỗi TypeError.", en: "False. Python gives a TypeError." } },
            { vi: "`\"abc\" in \"xabcy\"` cho kết quả True.", en: "`\"abc\" in \"xabcy\"` gives True.", dung: true,
              giai: { vi: "Đúng. \"abc\" là xâu con của \"xabcy\".", en: "True. \"abc\" is a substring of \"xabcy\"." } },
            { vi: "`\"ac\" in \"abc\"` cho kết quả True.", en: "`\"ac\" in \"abc\"` gives True.", dung: false,
              giai: { vi: "Sai. a và c không đứng liền nhau trong \"abc\".", en: "False. a and c are not next to each other in \"abc\"." } },
            { vi: "Trong `for ch in s:`, biến ch lần lượt nhận từng kí tự của s.", en: "In `for ch in s:`, ch takes each character of s in turn.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Python có kiểu dữ liệu kí tự riêng; kí tự không phải là xâu.", en: "Python has a separate character type; a character is not a string.", dung: false,
              giai: { vi: "Sai. Python không có kiểu kí tự; kí tự là xâu có độ dài 1.", en: "False. Python has no character type; a character is a string of length 1." } }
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
          { vi: "Xâu kí tự là dãy các kí tự Unicode; len(s) cho số kí tự; xâu rỗng là \"\".", en: "A string is a sequence of Unicode characters; len(s) gives the number of characters; the empty string is \"\"." },
          { vi: "Truy cập kí tự qua chỉ số s[i], i từ 0 đến len(s) − 1; không thay đổi được từng kí tự của xâu.", en: "Access a character with s[i], i from 0 to len(s) − 1; we cannot change one character of a string." },
          { vi: "Duyệt xâu: for i in range(len(s)) (theo chỉ số) hoặc for ch in s (theo kí tự).", en: "Traverse a string: for i in range(len(s)) (by index) or for ch in s (by character)." },
          { vi: "s1 in s2 cho True nếu s1 là xâu con của s2.", en: "s1 in s2 gives True if s1 is a substring of s2." }
        ] },
        { ma: "s = \"a2b4\"\nkq = \"\"\nfor ch in s:\n    if ch in \"0123456789\":\n        kq = ch + kq\nprint(kq, len(s))" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "24 4", en: "24 4" }, { vi: "42 4", en: "42 4" }, { vi: "6 4", en: "6 4" }, { vi: "42 2", en: "42 2" }],
          dung: 1,
          giai: { vi: "kq = ch + kq nối chữ số mới vào ĐẦU: \"2\" rồi \"42\"; len(\"a2b4\") = 4.", en: "kq = ch + kq puts each new digit at the START: \"2\", then \"42\"; len(\"a2b4\") = 4." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1, 2 trên máy và đọc trước Bài 25: Một số lệnh làm việc với xâu kí tự.", en: "Homework: do Applications 1 and 2 on the computer and read Lesson 25: Some commands for working with strings." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What are the two ways to traverse a string?", "Hai cách duyệt xâu là gì?", "By index: for i in range(len(s)); by character: for ch in s."]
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
              "string",
              "/strɪŋ/",
              "xâu kí tự"
            ],
            [
              "character",
              "/ˈkærəktə(r)/",
              "kí tự"
            ],
            [
              "empty string",
              "/ˈempti strɪŋ/",
              "xâu rỗng"
            ],
            [
              "Unicode",
              "/ˈjuːnɪkəʊd/",
              "bảng mã Unicode"
            ],
            [
              "substring",
              "/ˈsʌbstrɪŋ/",
              "xâu con"
            ],
            [
              "traverse",
              "/trəˈvɜːs/",
              "duyệt"
            ],
            [
              "digit",
              "/ˈdɪdʒɪt/",
              "chữ số"
            ],
            [
              "immutable",
              "/ɪˈmjuːtəbl/",
              "không thay đổi được"
            ],
            [
              "full name",
              "/fʊl neɪm/",
              "họ và tên"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "string",
        "/strɪŋ/",
        "xâu kí tự"
      ],
      [
        "character",
        "/ˈkærəktə(r)/",
        "kí tự"
      ],
      [
        "empty string",
        "/ˈempti strɪŋ/",
        "xâu rỗng"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: string.",
        "Các em nghe và nhắc lại: string."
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
          "vi": "Phiếu từ vựng và Worksheet 24 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 24 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, so sánh xâu và danh sách bằng tiếng Anh, ô “Try it” và Worksheet 24. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “s[0] is the first character”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, comparing strings and lists in English, the “Try it” cells and Worksheet 24. Beginner classes: Level 1 – only the word list and the frame “s[0] is the first character”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "string",
          "am": "/strɪŋ/",
          "nghia": "xâu kí tự",
          "cau": "A string is a sequence of characters."
        },
        {
          "tu": "character",
          "am": "/ˈkærəktə(r)/",
          "nghia": "kí tự",
          "cau": "s[0] is the first character of s."
        },
        {
          "tu": "empty string",
          "am": "/ˈempti strɪŋ/",
          "nghia": "xâu rỗng",
          "cau": "\"\" is an empty string."
        },
        {
          "tu": "Unicode",
          "am": "/ˈjuːnɪkəʊd/",
          "nghia": "bảng mã Unicode",
          "cau": "Python strings use Unicode, so they can store Vietnamese."
        },
        {
          "tu": "substring",
          "am": "/ˈsʌbstrɪŋ/",
          "nghia": "xâu con",
          "cau": "\"Nam\" is a substring of \"Việt Nam\"."
        },
        {
          "tu": "traverse",
          "am": "/trəˈvɜːs/",
          "nghia": "duyệt",
          "cau": "Traverse the string to count the letters."
        },
        {
          "tu": "digit",
          "am": "/ˈdɪdʒɪt/",
          "nghia": "chữ số",
          "cau": "Check whether the string has a digit."
        },
        {
          "tu": "immutable",
          "am": "/ɪˈmjuːtəbl/",
          "nghia": "không thay đổi được",
          "cau": "Strings are immutable: s[0] = \"A\" gives an error."
        },
        {
          "tu": "full name",
          "am": "/fʊl neɪm/",
          "nghia": "họ và tên",
          "cau": "Store each full name as a string."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả xâu",
              "en": "Describing a string"
            },
            "mau": [
              "The string s has 8 characters.",
              "s[0] is the first character and s[-1] is the last."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh xâu và danh sách",
              "en": "Comparing strings and lists"
            },
            "mau": [
              "Like a list, a string has indexes.",
              "Unlike a list, we cannot change a character of a string."
            ]
          },
          {
            "chucNang": {
              "vi": "Kiểm tra xâu con",
              "en": "Checking substrings"
            },
            "mau": [
              "\"an\" in \"Lan\" is True.",
              "The name contains \"Hương\", so we count it."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "Python shows a TypeError because strings cannot be changed.",
              "The index is out of range because the string is too short."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi so sánh xâu với danh sách, giải thích lỗi TypeError khi gán kí tự và mô tả cách tìm tên trong danh sách học sinh.",
          "en": "Students use English when they compare strings with lists, explain the TypeError when assigning a character and describe how to find names in a student list."
        }
      },
      "c4": {
        "content": {
          "vi": "Kiểu xâu, độ dài, chỉ số; xâu và danh sách; hai cách duyệt xâu; toán tử in kiểm tra xâu con; danh sách họ tên; tìm chữ số; chèn xâu; đếm học sinh tên Hương.",
          "en": "The string type, length, indexes; strings vs lists; two ways to traverse; in for substrings; a list of full names; finding digits; inserting strings; counting students named Hương."
        },
        "communication": {
          "vi": "Mô tả xâu, so sánh, kiểm tra xâu con, giải thích lỗi.",
          "en": "Describe strings, compare, check substrings, explain errors."
        },
        "cognition": {
          "vi": "Chọn cách duyệt phù hợp; dùng cờ hiệu (flag) và break.",
          "en": "Choose suitable traversals; use flags and break."
        },
        "culture": {
          "vi": "Xử lí tên tiếng Việt có dấu; giữ kín dữ liệu học sinh thật.",
          "en": "Work with Vietnamese names with accents; keep real student data private."
        }
      },
      "phieu": {
        "tomTat": [
          "A string is a sequence of characters in quotation marks; Python uses Unicode, so Vietnamese works. \"\" is an empty string.",
          "len(s) gives the number of characters; s[i] is the character at index i (from 0).",
          "Strings are like lists (indexes, len, traversal) but immutable: you cannot change s[i].",
          "Traverse a string by index (for i in range(len(s))) or by character (for ch in s).",
          "s1 in s2 is True if s1 is a substring of s2 (same characters in the same order)."
        ],
        "viDu": {
          "de": "Check whether a string s contains a digit.",
          "buoc": [
            "Step 1 – s = input(\"s = \"); found = False",
            "Step 2 – for ch in s: if ch in \"0123456789\": found = True; break",
            "Step 3 – print(\"Yes\" if found else \"No\"). Test \"abc5\" → Yes; \"hello\" → No."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "s = \"Python\". What is s[2]?",
            "chon": [
              "y",
              "t",
              "P",
              "h"
            ],
            "dung": 1,
            "dap": "B. t."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "character",
                "kí tự"
              ],
              [
                "substring",
                "xâu con"
              ],
              [
                "empty string",
                "xâu rỗng"
              ],
              [
                "digit",
                "chữ số"
              ]
            ],
            "dap": "1 – kí tự; 2 – xâu con; 3 – xâu rỗng; 4 – chữ số."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "len(\"Hà Nội\") is 6.",
                "dung": true
              },
              {
                "en": "s[0] = \"A\" changes the first character of s.",
                "dung": false
              },
              {
                "en": "\"on\" in \"Python\" is True.",
                "dung": true
              },
              {
                "en": "\"PY\" in \"Python\" is True.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F (Python is case-sensitive)."
          },
          {
            "loai": "dien",
            "de": "Fill in the blank to count the letters a in s: c = 0; for ch in s: if ch ______ \"a\": c = c + 1",
            "dap": "==."
          },
          {
            "loai": "giaiThich",
            "de": "Give one similarity and one difference between strings and lists. Write in English.",
            "dap": "Example: Both have indexes and can be traversed. But a list can be changed, while a string cannot."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 24 (Xâu kí tự)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Truy cập kí tự theo chỉ số; dùng len().",
            "en": "Accesses characters by index; uses len()."
          },
          {
            "vi": "Duyệt xâu theo hai cách; kiểm tra xâu con bằng in.",
            "en": "Traverses strings in two ways; checks substrings with in."
          },
          {
            "vi": "Giải được bài tìm chữ số, chèn xâu, đếm tên.",
            "en": "Solves finding digits, inserting strings and counting names."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: string, character, substring, empty string, digit.",
            "en": "Uses the key words correctly: string, character, substring, empty string, digit."
          },
          {
            "vi": "So sánh xâu với danh sách bằng “Like … / Unlike …”.",
            "en": "Compares strings and lists with “Like … / Unlike …”."
          }
        ],
        "exit": [
          {
            "vi": "s = \"Tin học\". Viết len(s) và s[-1].",
            "en": "s = \"Tin học\". Write len(s) and s[-1]."
          },
          {
            "vi": "Viết biểu thức kiểm tra \"học\" có trong s.",
            "en": "Write an expression that checks \"học\" is in s."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, xâu đã gặp ở Bài 16",
          "en": "Warm-up: objectives, key words, crossword, strings from Lesson 16"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; ôn xâu đã biết.",
          "en": "Know the objectives; meet the key words; review strings."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; warm-up; outline."
        },
        "sanPham": {
          "vi": "HS nêu ví dụ xâu.",
          "en": "Ss give string examples."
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
          "vi": "Hình thành kiến thức 1: kiểu xâu kí tự",
          "en": "New knowledge 1: the string type"
        },
        "slide": [
          7,
          12
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Hiểu xâu, độ dài, chỉ số; so sánh với danh sách.",
          "en": "Understand strings, length and indexes; compare with lists."
        },
        "noiDung": {
          "vi": "Kiểu xâu; truy cập kí tự; xâu và danh sách; thử trên web; câu hỏi nhanh 1; đáp án phần 1.",
          "en": "The string type; accessing characters; strings vs lists; try it; Quick check 1; answers to part 1."
        },
        "sanPham": {
          "vi": "Kết quả thử độ dài, chỉ số, lỗi gán.",
          "en": "Results for length, indexes and the assignment error."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 7–9.",
            "en": "T presents slides 7–9.",
            "noi": [
              [
                "Strings cannot be changed.",
                "Không thể thay đổi kí tự của xâu."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 10).",
            "en": "Ss run the cell (slide 10).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 1 (slide 11), đối chiếu đáp án (slide 12).",
            "en": "Ss do Quick check 1 (slide 11) and check the answers (slide 12).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt điểm giống và khác danh sách.",
            "en": "T sums up the similarities and differences with lists.",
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
          "vi": "Hình thành kiến thức 2: duyệt xâu và xâu con",
          "en": "New knowledge 2: traversing strings and substrings"
        },
        "slide": [
          13,
          19
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Duyệt xâu theo hai cách; kiểm tra xâu con bằng in.",
          "en": "Traverse strings in two ways; check substrings with in."
        },
        "noiDung": {
          "vi": "Hai cách duyệt; kiểm tra xâu con; thử trên web; câu hỏi 1–2; câu hỏi nhanh 2.",
          "en": "Two traversals; checking substrings; try it; Questions 1–2; Quick check 2."
        },
        "sanPham": {
          "vi": "Kết quả duyệt và kiểm tra xâu con.",
          "en": "Traversal and substring results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 14–15).",
            "en": "T demonstrates (slides 14–15).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 16), trả lời câu hỏi (slide 17–18).",
            "en": "Ss run the cell (slide 16) and answer the questions (slides 17–18).",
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
            "vi": "GV chốt: in phân biệt chữ hoa, chữ thường.",
            "en": "T concludes: in is case-sensitive.",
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
          "vi": "Thực hành: danh sách họ tên, tìm xâu con",
          "en": "Hands-on practice: full names, finding substrings"
        },
        "slide": [
          20,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Lưu họ tên trong danh sách; kiểm tra xâu con theo hai cách.",
          "en": "Store full names in a list; check substrings in two ways."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1 và làm mẫu; nhiệm vụ 2 cách 1, 2 và làm mẫu; chạy trên web.",
          "en": "Task 1 with demo; Task 2, ways 1 and 2, with demos; run on the web."
        },
        "sanPham": {
          "vi": "Các chương trình chạy đúng.",
          "en": "Programs that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 21, 25, 27).",
            "en": "T sets the tasks (slides 21, 25, 27).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy (slide 24, 29); xem làm mẫu sau khi thử.",
            "en": "Ss write and run (slides 24, 29) and watch the demos after trying.",
            "noi": [
              [
                "Use made-up names, not real students' data.",
                "Dùng tên tự đặt, không dùng dữ liệu học sinh thật."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS so sánh hai cách: “Way 2 is shorter because …”.",
            "en": "Ss compare the two ways: “Way 2 is shorter because …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: dùng cờ hiệu và break khi duyệt.",
            "en": "T concludes: use a flag and break when traversing.",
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
          39
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Lấy ba kí tự đầu, tìm chữ số; chèn xâu, đếm tên Hương; dùng AI có trách nhiệm.",
          "en": "Take the first three characters, find digits; insert strings, count students named Hương; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1–2 và làm mẫu; chạy đáp án; vận dụng 1–2 và làm mẫu; thử ngay; dùng AI khi học lập trình.",
          "en": "Exercises 1–2 with demo; running answers; Applications 1–2 with demos; try it now; using AI when learning to code."
        },
        "sanPham": {
          "vi": "Lời giải và chương trình vận dụng.",
          "en": "Solutions and application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 30–31), vận dụng (slide 34, 36).",
            "en": "T sets the exercises (slides 30–31) and applications (slides 34, 36).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 33, 38).",
            "en": "Ss solve and run checks (slides 33, 38).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày, so với làm mẫu (slide 32, 35, 37).",
            "en": "Ss present and compare with the demos (slides 32, 35, 37).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc hỏi AI gợi ý, không chép lời giải (slide 39).",
            "en": "T concludes; ask AI for hints, not full solutions (slide 39).",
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
          40,
          44
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 24; chuẩn bị Bài 25.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 24; preparing Lesson 25."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 40–42), chiếu tổng kết (slide 43).",
            "en": "T runs the games (slides 40–42) and shows the summary (slide 43).",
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
            "vi": "GV nhận xét, giao Worksheet 24, dặn chuẩn bị Bài 25 (slide 44).",
            "en": "T comments, sets Worksheet 24 and asks Ss to prepare Lesson 25 (slide 44).",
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
