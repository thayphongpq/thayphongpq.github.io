/* Bài giảng song ngữ – Tin học 10 – Bài 22. Kiểu dữ liệu danh sách
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (mỗi dòng một giá trị; học sinh sửa trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai22",
  pptx: "tin10-bai22/",
  tieuDe: { vi: "Bài 22. Kiểu dữ liệu danh sách", en: "Lesson 22. The list data type" },

  dich: {
    "BÀI 22:": "LESSON 22:",
    "KIỂU DỮ LIỆU": "DATA TYPE:",
    "DANH SÁCH": "LIST",
    "MỤC TIÊU": "OBJECTIVES",
    "Kiểu dữ liệu danh sách: cách khởi tạo và truy cập từng phần tử của danh sách": "The list data type: how to create a list and access each element",
    "Duyệt các phần tử của danh sách bằng lệnh for": "Traversing the elements of a list with a for loop",
    "Một số phương thức đơn giản trên kiểu dữ liệu danh sách": "Some simple methods of the list data type",
    "KIỂU DỮ LIỆU DANH SÁCH 1": "THE LIST DATA TYPE 1",
    "DUYỆT CÁC PHẦN TỬ CỦA DANH SÁCH 2": "TRAVERSING A LIST 2",
    "THÊM PHẦN TỬ VÀO DANH SÁCH 3": "ADDING ELEMENTS TO A LIST 3",
    "Kiểu dữ liệu danh sách là gì?": "What is the list data type?",
    "Kiểu số nguyên (int)": "Integer type (int)",
    "Kiểu số thực (float)": "Real number type (float)",
    "Kiểu xâu kí tự (str)": "String type (str)",
    "Kiểu logic (bool)": "Boolean type (bool)",
    "Kiểu danh sách (list)": "List type (list)",
    "Danh sách học sinh": "List of students",
    "Nguyễn An": "Nguyễn An",
    "Trần Bình": "Trần Bình",
    "Nguyễn Hòa": "Nguyễn Hòa",
    "Kiều Thị Liên": "Kiều Thị Liên",
    "Hoàng Mai": "Hoàng Mai",
    "Ngô Hoàng Phương": "Ngô Hoàng Phương",
    "Ngô Hà Trang": "Ngô Hà Trang",
    "Trần Thanh Trúc": "Trần Thanh Trúc",
    "Phạm Lê Vũ": "Phạm Lê Vũ",
    "Danh sách các số tự nhiên đầu tiên": "List of the first natural numbers",
    "Danh sách điểm thi cuối kì": "List of final exam results",
    "Không đạt": "Fail",
    "Đạt": "Pass",
    "Khởi tạo kiểu danh sách": "Creating a list",
    "Cú pháp:": "Syntax:",
    "<tên list> = [<v1>, <v2>, …<vn>]": "<list name> = [<v1>, <v2>, …<vn>]",
    "Ví dụ:": "Example:",
    "Phần tử của danh sách": "Elements of the list",
    "Chỉ số": "Index",
    "Tên danh sách": "List name",
    "Kiểu danh sách vs kiểu mảng": "List type vs array type",
    "Kiểu danh sách": "List type",
    "Biểu diễn dữ liệu là tập hợp gồm nhiều phần tử": "Represents data as a collection of many elements",
    "Các phần tử có kiểu dữ liệu giống nhau hoặc khác nhau": "The elements can have the same or different data types",
    "Diem2=[7.5, 4, \"Đạt\", \"Không đạt\", 0]":"Diem2=[7.5, 4, \"Pass\", \"Fail\", 0]",
    "Kiểu mảng": "Array type",
    "Các phần tử phải có kiểu dữ liệu giống nhau": "The elements must have the same data type",
    "Một số thao tác với kiểu dữ liệu danh sách": "Some operations on lists",
    "Khởi tạo một danh sách:": "Create a list:",
    "Truy cập từng phần tử của danh sách:": "Access each element of the list:",
    "Tính độ dài của danh sách:": "Find the length of the list:",
    "Gán giá trị cho phần tử": "Assign a value to an element",
    "Xóa phần tử của danh sách:": "Delete an element of the list:",
    "Tạo danh sách rỗng:": "Create an empty list:",
    "Ghép 2 danh sách:": "Join 2 lists:",
    "1. Giá trị các phần tử:": "1. Values of the elements:",
    "A[0]=1 A[2]=\"One\" A[7]=False A[len(A)]=A[8]=không tồn tại": "A[0]=1 A[2]=\"One\" A[7]=False A[len(A)]=A[8]=does not exist",
    "2. Các lệnh sau thực hiện công việc:": "2. What the statements do:",
    "A=A+[10]: Ghép phần tử 10 vào sau danh sách A": "A=A+[10]: adds the element 10 to the end of list A",
    "del A[0]: Xóa phần tử thứ nhất của danh sách A": "del A[0]: deletes the first element of list A",
    "A=[100]+A: Ghép phần tử 100 vào trước danh sách A": "A=[100]+A: adds the element 100 to the front of list A",
    "A=A[1]*25: Tính tích của phần tử thứ hai của danh sách A với 25.": "A=A[1]*25: multiplies the second element of list A by 25.",
    "Duyệt và in từng phần tử của danh sách": "Traverse the list and print each element",
    "Duyệt và in một phần của danh sách": "Traverse and print part of the list",
    "Tính tổng các phần tử lớn hơn 0 trong danh sách A.": "Find the sum of the elements greater than 0 in list A.",
    "Đếm các phần tử lớn hơn 0 trong danh sách A.": "Count the elements greater than 0 in list A.",
    "2. Chương trình in ra các số chẵn của danh sách A:": "2. A program that prints the even numbers in list A:",
    /* các dòng sau có mũi tên U+F0E0 dính liền chữ phía sau (chỉ có dấu cách phía trước) */
    "i=0: A[i]=A[0]=3, ĐK sai không thực hiện lệnh print": "i=0: A[i]=A[0]=3, condition false → print is not executed",
    "i=1: A[i]=A[1]=2, ĐK đúng print(A[1]): in “2” ra màn hình": "i=1: A[i]=A[1]=2, condition true → print(A[1]): prints “2” on the screen",
    "i=2: A[i]=A[2]=1, ĐK sai không thực hiện lệnh print": "i=2: A[i]=A[2]=1, condition false → print is not executed",
    "Lệnh thêm phần tử vào cuối danh sách:": "The command that adds an element to the end of a list:",
    "<danh sách>.append()": "<list>.append()",
    "1. Sau khi thêm một phần tử vào danh sách A bằng lệnh append() thì độ dài danh sách A tăng lên một đơn vị do danh sách A có thêm một phần tử ở cuối danh sách.": "1. After we add an element to list A with append(), the length of A increases by one, because A has one more element at the end.",
    ">>>A=[2, 4, 10, 1, 0]: danh sách A được khởi tạo với 5 phần tử  A=[2,4,10,1,0]": ">>>A=[2, 4, 10, 1, 0]: list A is created with 5 elements → A=[2,4,10,1,0]",
    ">>>A.append(100): thêm phần tử 100 vào cuối danh sách A=[2,4,10,1,0,100]": ">>>A.append(100): adds 100 to the end of the list → A=[2,4,10,1,0,100]",
    ">>>del A[1]: xóa phần tử thứ 2 trong danh sách A  A=[2,10,1,0,100]": ">>>del A[1]: deletes the 2nd element of list A → A=[2,10,1,0,100]",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "Nhiệm vụ 1.": "Task 1.",
    "Nhập số n từ bàn phím, sau đó nhập danh sách n tên các bạn lớp em và in ra danh sách các tên đó, mỗi tên trên một dòng.": "Enter a number n from the keyboard, then enter the names of n classmates and print the list of names, one name on each line.",
    "Nhiệm vụ 2.": "Task 2.",
    "Nhập một dãy số từ bàn phím. Tính tổng, trung bình của dãy và in dãy số trên một hàng ngang.": "Enter a sequence of numbers from the keyboard. Find the sum and the average, and print the numbers on one line.",
    "LUYỆN TẬP": "EXERCISES",
    "1. Lệnh xoá phần tử cuối cùng của danh sách A bằng lệnh del:": "1. The statement that deletes the last element of list A with del:",
    "2. Có thể thêm một phần tử vào đầu danh sách.": "2. We can add an element to the front of a list.",
    "VD: A = [100] + A": "E.g.: A = [100] + A",
    "VẬN DỤNG": "APPLICATION",
    "Chương trình tính giá trị và chỉ số của phần tử lớn nhất:": "A program that finds the value and the index of the largest element:",
    "print(\"Giá trị của phần tử lớn nhất: \", max)": "print(\"Value of the largest element: \", max)",
    "print(\"Chỉ số của phần tử lớn nhất: \", k)": "print(\"Index of the largest element: \", k)",
    "Chương trình tính giá trị và chỉ số của phần tử nhỏ nhất:": "A program that finds the value and the index of the smallest element:",
    "print(\"Giá trị của phần tử nhỏ nhất: \", min)": "print(\"Value of the smallest element: \", min)",
    "print(\"Chỉ số của phần tử nhỏ nhất: \", k)": "print(\"Index of the smallest element: \", k)"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 22: the list data type.", "Hôm nay chúng ta học Bài 22: Kiểu dữ liệu danh sách."],
        ["With a list, one variable can store many values, for example all the scores of a class.", "Với danh sách, một biến có thể lưu nhiều giá trị, ví dụ toàn bộ điểm của một lớp."]
      ],
      lenh: [
        ["Open your textbooks to page 111, please.", "Các em mở sách trang 111."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["list", "/lɪst/", "danh sách"], ["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"], ["store", "/stɔː(r)/", "lưu trữ"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will learn how to create a list and how to access each element.", "Ta học cách khởi tạo danh sách và truy cập từng phần tử."],
        ["We will traverse a list with a for loop, and use some simple list methods, like append.", "Ta duyệt danh sách bằng lệnh for và dùng một số phương thức đơn giản, như append."]
      ],
      hoiGV: [["Who can read the first objective aloud?", "Em nào đọc to mục tiêu thứ nhất?", "The list data type: how to create a list and access each element."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["element", "/ˈelɪmənt/", "phần tử"], ["access", "/ˈækses/", "truy cập"], ["traverse", "/trəˈvɜːs/", "duyệt"], ["method", "/ˈmeθəd/", "phương thức"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "LIST",
          hang: [
            { dap: "WHILE", vt: 3, goiY: { vi: "Lệnh lặp với số lần lặp không biết trước (Bài 21).", en: "The loop with an unknown number of repetitions (Lesson 21)." } },
            { dap: "INTEGER", vt: 0, goiY: { vi: "Kiểu int là viết tắt của từ này: số nguyên.", en: "int is short for this word: a whole number." } },
            { dap: "STRING", vt: 0, goiY: { vi: "Kiểu str là viết tắt của từ này: xâu kí tự, ví dụ \"hello\".", en: "str is short for this word: a sequence of characters, like \"hello\"." } },
            { dap: "FLOAT", vt: 4, goiY: { vi: "Kiểu số thực trong Python, ví dụ 5.7.", en: "The Python type for real numbers, like 5.7." } }
          ],
          loiKet: { vi: "LIST – danh sách! Hôm nay ta học một kiểu dữ liệu mới: một biến lưu được cả một dãy giá trị.", en: "LIST! Today we learn a new data type: one variable can store a whole sequence of values." }
        } }
      ],
      giang: [
        ["Let's play a game! There are four rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có bốn hàng ngang và một từ khóa bí mật."],
        ["Three rows are the data types we already know.", "Ba hàng là những kiểu dữ liệu ta đã biết."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "I-N-T-E-G-E-R…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "LIST (danh sách)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại lệnh while (Bài 21) và các kiểu dữ liệu int, str, float, dẫn vào bài: từ khóa LIST. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Ba nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: the list data type. Part two: traversing a list. Part three: adding elements to a list.", "Phần 1: kiểu dữ liệu danh sách. Phần 2: duyệt danh sách. Phần 3: thêm phần tử vào danh sách."]
      ],
      tu: [["traverse", "/trəˈvɜːs/", "duyệt (đi qua lần lượt)"], ["add", "/æd/", "thêm"]]
    },

    /* ===== 4. Các kiểu dữ liệu đã học ===== */
    {
      ppt: 4, tieu: { vi: "Kiểu dữ liệu danh sách là gì?", en: "What is the list data type?" },
      giang: [
        ["We already know four data types: integer, like 5 and minus 10; float, like 5.7; string, like “hello”; and Boolean: True or False.", "Ta đã biết bốn kiểu dữ liệu: số nguyên như 5, −10; số thực như 5.7; xâu kí tự như “hello”; lôgic: True hoặc False."],
        ["Each of these variables stores only one value.", "Mỗi biến kiểu này chỉ lưu một giá trị."],
        ["But how can we store a list of students, or the scores of a whole class? We need a new type: list.", "Vậy làm sao lưu danh sách học sinh hay điểm của cả lớp? Ta cần một kiểu mới: list."]
      ],
      hoiGV: [
        ["What type is 5.7?", "5.7 thuộc kiểu gì?", "float (số thực)."],
        ["What type is True?", "True thuộc kiểu gì?", "bool (lôgic)."],
        ["Can you give an example of a list in real life?", "Em cho ví dụ một danh sách trong thực tế?", "A class list, a shopping list, a list of scores… (danh sách lớp, danh sách mua hàng, bảng điểm…)"]
      ],
      tu: [["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["string", "/strɪŋ/", "xâu kí tự"], ["Boolean", "/ˈbuːliən/", "kiểu lôgic"], ["value", "/ˈvæljuː/", "giá trị"]],
      meo: "Đây là phần Khởi động SGK (tr. 111): cho học sinh kể vài danh sách trong thực tế trước khi bấm hiện “Kiểu danh sách (list)”."
    },

    /* ===== 5. Ví dụ danh sách thực tế ===== */
    {
      ppt: 5, tieu: { vi: "Ví dụ về danh sách", en: "Examples of lists" },
      giang: [
        ["Here are three lists: a list of students, a list of the first natural numbers, and a list of final exam results.", "Đây là ba danh sách: danh sách học sinh, danh sách các số tự nhiên đầu tiên, danh sách điểm thi cuối kì."],
        ["Look at the list of results: it has numbers like 8.5 and 9.0, and words like “Pass” and “Fail”.", "Nhìn danh sách điểm: có số như 8.5, 9.0 và chữ như “Đạt”, “Không đạt”."],
        ["In Python, one list can have elements of different types.", "Trong Python, một danh sách có thể có các phần tử khác kiểu nhau."]
      ],
      hoiGV: [
        ["What types are in the list of exam results?", "Danh sách điểm thi có những kiểu dữ liệu nào?", "float, int and str (số thực, số nguyên, xâu)."],
        ["How many students are in this list?", "Danh sách này có bao nhiêu học sinh?", "Nine (9)."]
      ],
      tu: [["exam result", "/ɪɡˈzæm rɪˈzʌlt/", "kết quả thi"], ["pass", "/pɑːs/", "đạt"], ["fail", "/feɪl/", "không đạt"]],
      meo: "Đã sửa trên trang web: danh sách điểm vừa ghi “Không đạt” vừa ghi “Không Đạt” (chữ Đ hoa) → thống nhất “Không đạt” (cả ở slide này và slide 6). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 6. Khởi tạo danh sách ===== */
    {
      ppt: 6, tieu: { vi: "Khởi tạo danh sách và chỉ số", en: "Creating a list and indexes" },
      giang: [
        ["To create a list, we write the list name, an equal sign, and the values in square brackets, separated by commas.", "Để khởi tạo danh sách, ta viết tên danh sách, dấu bằng, và các giá trị trong cặp ngoặc vuông, cách nhau bởi dấu phẩy."],
        ["Each element has an index. The index starts at 0, not 1.", "Mỗi phần tử có một chỉ số. Chỉ số bắt đầu từ 0, không phải 1."],
        ["So B[0] is 1.5, B[2] is “Python”, and B[4] is 0.", "Vậy B[0] là 1.5, B[2] là “Python”, B[4] là 0."]
      ],
      hoiGV: [
        ["What is B[1]?", "B[1] là gì?", "2"],
        ["What is the index of “List”?", "“List” có chỉ số mấy?", "3"],
        ["What brackets do we use for a list?", "Danh sách dùng loại ngoặc nào?", "Square brackets [ ] (ngoặc vuông)."]
      ],
      lenh: [["Copy the syntax into your notebook.", "Các em chép cú pháp vào vở."]],
      tu: [["index", "/ˈɪndeks/", "chỉ số"], ["square brackets", "/skweə(r) ˈbrækɪts/", "ngoặc vuông"], ["comma", "/ˈkɒmə/", "dấu phẩy"], ["create", "/kriˈeɪt/", "khởi tạo, tạo"]],
      meo: "Đã sửa trên trang web: dòng ví dụ B = [1.5, 2, “Python”, “List”, 0] (nháy cong do PowerPoint tự đổi, chép vào Python sẽ báo SyntaxError) → B = [1.5, 2, \"Python\", \"List\", 0] với nháy thẳng; “Không Đạt” → “Không đạt”. Thầy nên sửa cả trong tệp PowerPoint gốc. Nhấn mạnh: chỉ số bắt đầu từ 0, phần tử cuối có chỉ số len(B) − 1 = 4."
    },

    /* ===== 7. Danh sách và mảng ===== */
    {
      ppt: 7, tieu: { vi: "Kiểu danh sách và kiểu mảng", en: "List type and array type" },
      giang: [
        ["A list stores a collection of many elements, like an array in other programming languages.", "Danh sách lưu một tập hợp nhiều phần tử, giống kiểu mảng trong các ngôn ngữ lập trình khác."],
        ["But there is an important difference: in an array, all elements must have the same type.", "Nhưng có một khác biệt quan trọng: trong mảng, các phần tử phải cùng kiểu."],
        ["In a Python list, the elements can have the same type or different types, like Diem2.", "Trong danh sách Python, các phần tử có thể cùng kiểu hoặc khác kiểu, như Diem2."]
      ],
      hoiGV: [
        ["Can Diem2 be an array? Why?", "Diem2 có thể là mảng không? Vì sao?", "No – it has numbers and strings (không, vì có cả số và xâu)."],
        ["Can Diem1 be an array?", "Diem1 có thể là mảng không?", "Yes – all elements are real numbers (có, đều là số thực)."]
      ],
      tu: [["array", "/əˈreɪ/", "mảng"], ["collection", "/kəˈlekʃn/", "tập hợp"], ["the same", "/ðə seɪm/", "giống nhau"], ["different", "/ˈdɪfrənt/", "khác nhau"]],
      meo: "Đã sửa trên trang web: Diem2=[7.5, 4, “Đạt”, “Không đạt”, 0] (nháy cong, nằm trong khối SmartArt) → Diem2=[7.5, 4, \"Đạt\", \"Không đạt\", 0]. Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: khởi tạo và truy cập phần tử", en: "Try it: create a list and access elements" },
      khoi: [
        { p: { vi: "Bấm ▶ Chạy. Thử đổi chỉ số trong ngoặc vuông rồi chạy lại.", en: "Click ▶ Chạy (Run). Change the index in the square brackets and run it again." } },
        { cot: [
          [{ py: "A = [1, 2, 3, 4, 5]\nB = [1.5, 2, \"Python\", \"List\", 0]\nprint(A[0])\nprint(B[2])\nprint(len(B))\nprint(type(B))" }],
          [{ py: "A = [1, 0, \"One\", 9, 15, \"Two\", True, False]\nprint(A[0], A[2], A[7])\nprint(len(A))\n# Bỏ dấu # ở dòng dưới để xem lỗi:\n# print(A[len(A)])" }]
        ] },
        { ghiNho: [
          { vi: "Tạo list bằng lệnh gán với các phần tử trong cặp ngoặc []. Truy cập phần tử: <danh sách>[<chỉ số>]; chỉ số từ 0 đến len() − 1.", en: "Create a list with an assignment and the elements in [ ]. Access an element: <list>[<index>]; the index goes from 0 to len() − 1." }
        ] }
      ],
      giang: [
        ["Run the left cell. type(B) shows that B is a list.", "Chạy ô bên trái. type(B) cho thấy B là kiểu list."],
        ["The right cell is Question 1 in the textbook. Remove the # in the last line to see the error.", "Ô bên phải là Câu hỏi 1 trong SGK. Bỏ dấu # ở dòng cuối để xem lỗi."]
      ],
      hoiGV: [
        ["What error do we get with A[len(A)]?", "A[len(A)] báo lỗi gì?", "IndexError: list index out of range – the last index is 7 (chỉ số lớn nhất là 7)."],
        ["What does A[-1] give? Try it!", "A[-1] cho kết quả gì? Thử xem!", "False – the last element (phần tử cuối)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      tu: [["error", "/ˈerə(r)/", "lỗi"], ["out of range", "/aʊt əv reɪndʒ/", "vượt ra ngoài phạm vi"]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết. Chỉ số âm (A[-1]) SGK không dạy; chỉ giới thiệu nếu còn thời gian."
    },

    /* ===== 8. Thao tác với danh sách (video) ===== */
    {
      ppt: 8, tieu: { vi: "Một số thao tác với danh sách (làm mẫu)", en: "Some list operations (demo)" },
      giang: [
        ["Watch me on the computer. We create a list, access its elements and find its length with len.", "Các em xem thầy/cô làm mẫu trên máy: khởi tạo danh sách, truy cập phần tử và tính độ dài bằng len."],
        ["We can assign a new value to an element, like A[1] = 10, and delete an element with del.", "Ta có thể gán giá trị mới cho phần tử, như A[1] = 10, và xóa phần tử bằng del."],
        ["B = [ ] is an empty list, with length 0. The plus sign joins two lists.", "B = [ ] là danh sách rỗng, độ dài 0. Dấu cộng dùng để ghép hai danh sách."]
      ],
      hoiGV: [
        ["A = [1, 2, 3, 4, 5]. What is len(A)?", "A = [1, 2, 3, 4, 5]. len(A) bằng bao nhiêu?", "5"],
        ["After A[1] = 10, what is A?", "Sau A[1] = 10, A là gì?", "[1, 10, 3, 4, 5]"],
        ["Then, after del A[2], what is A?", "Sau đó del A[2] thì A là gì?", "[1, 10, 4, 5]"],
        ["What is [1, 2] + [3, 4, 5, 6]?", "[1, 2] + [3, 4, 5, 6] bằng gì?", "[1, 2, 3, 4, 5, 6]"]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["length", "/leŋθ/", "độ dài"], ["assign", "/əˈsaɪn/", "gán"], ["delete", "/dɪˈliːt/", "xóa"], ["empty list", "/ˈempti lɪst/", "danh sách rỗng"], ["join", "/dʒɔɪn/", "ghép, nối"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: gán, xóa, danh sách rỗng, ghép", en: "Try it: assign, delete, empty list, join" },
      khoi: [
        { py: "A = [1, 2, 3, 4, 5]\nprint(len(A))\nA[1] = 10\nprint(A)\ndel A[2]\nprint(A)\nB = []\nprint(len(B))\nprint([1, 2] + [3, 4, 5, 6])" }
      ],
      giang: [
        ["Guess each line of the output, then run the code and check.", "Đoán từng dòng kết quả, rồi chạy mã để kiểm tra."],
        ["Then change A[1] = 10 to A[1] = \"One\". A list can hold different types.", "Rồi đổi A[1] = 10 thành A[1] = \"One\". Danh sách chứa được nhiều kiểu khác nhau."]
      ],
      hoiGV: [["After del A[2], what is len(A)?", "Sau del A[2], len(A) bằng bao nhiêu?", "4"]],
      lenh: [["Write your guesses on paper first.", "Ghi dự đoán ra giấy trước."]]
    },

    /* ===== 9. Câu hỏi ===== */
    {
      ppt: 9, tieu: { vi: "Câu hỏi: giá trị phần tử và các lệnh", en: "Questions: element values and statements" },
      giang: [
        ["Question 1: A = [1, 0, “One”, 9, 15, “Two”, True, False]. A[0] is 1, A[2] is “One”, A[7] is False.", "Câu 1: A = [1, 0, “One”, 9, 15, “Two”, True, False]. A[0] = 1, A[2] = “One”, A[7] = False."],
        ["A[len(A)] is A[8]. It does not exist: Python gives an IndexError.", "A[len(A)] là A[8], không tồn tại: Python báo lỗi IndexError."],
        ["Question 2: A + [10] adds 10 to the end; del A[0] deletes the first element; [100] + A adds 100 to the front.", "Câu 2: A + [10] thêm 10 vào cuối; del A[0] xóa phần tử đầu; [100] + A thêm 100 vào đầu."],
        ["Be careful with A = A[1]*25: after it, A is a number, not a list any more.", "Cẩn thận với A = A[1]*25: sau lệnh này A là một số, không còn là danh sách."]
      ],
      hoiGV: [
        ["How many elements does A have? What is the last index?", "A có bao nhiêu phần tử? Chỉ số cuối là mấy?", "8 elements; the last index is 7."],
        ["If A = [2, 3, 4], what is A after A = A[1]*25?", "Nếu A = [2, 3, 4], sau A = A[1]*25 thì A là gì?", "75 – a number, not a list (một số, không còn là danh sách)."]
      ],
      tu: [["exist", "/ɪɡˈzɪst/", "tồn tại"], ["front", "/frʌnt/", "đầu, phía trước"], ["end", "/end/", "cuối"]],
      meo: "Đáp án trên slide đúng. Góp ý bổ sung cho câu 2d: “A=A[1]*25” không chỉ tính tích mà còn GÁN kết quả cho A, nên A trở thành MỘT SỐ (mất danh sách cũ) – đây là câu bẫy của SGK, nên nói rõ với học sinh. Với 1d, có thể nói thêm Python báo lỗi IndexError: list index out of range. Đã sửa trên trang web: A[2]=“One” (nháy cong) → A[2]=\"One\" (nháy thẳng; Python hiển thị 'One')."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { ma: "A = [4, 8, 15, 16, 23]" },
        { hoi: {
          cau: { vi: "A[2] có giá trị bao nhiêu?", en: "What is the value of A[2]?" },
          chon: [{ vi: "8", en: "8" }, { vi: "15", en: "15" }, { vi: "16", en: "16" }, { vi: "4", en: "4" }],
          dung: 1,
          giai: { vi: "Chỉ số bắt đầu từ 0: A[0] = 4, A[1] = 8, A[2] = 15.", en: "The index starts at 0: A[0] = 4, A[1] = 8, A[2] = 15." }
        } },
        { hoi: {
          cau: { vi: "Sau lệnh del A[0], A[0] có giá trị bao nhiêu?", en: "After del A[0], what is A[0]?" },
          chon: [{ vi: "4", en: "4" }, { vi: "8", en: "8" }, { vi: "0", en: "0" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 1,
          giai: { vi: "Xóa số 4, danh sách còn [8, 15, 16, 23] nên A[0] = 8.", en: "4 is deleted, so A = [8, 15, 16, 23] and A[0] = 8." }
        } },
        { hoi: {
          cau: { vi: "Với A ban đầu, A[5] cho kết quả gì?", en: "With the original A, what does A[5] give?" },
          chon: [{ vi: "23", en: "23" }, { vi: "0", en: "0" }, { vi: "Lỗi IndexError", en: "IndexError" }, { vi: "5", en: "5" }],
          dung: 2,
          giai: { vi: "A có 5 phần tử, chỉ số lớn nhất là 4.", en: "A has 5 elements; the largest index is 4." }
        } }
      ],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 10. Chuyển sang phần 2 ===== */
    {
      ppt: 10, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: traversing a list.", "Bây giờ chúng ta chuyển sang phần 2: duyệt các phần tử của danh sách."]]
    },

    /* ===== 11. Duyệt và in từng phần tử ===== */
    {
      ppt: 11, tieu: { vi: "Duyệt và in từng phần tử", en: "Traverse and print each element" },
      giang: [
        ["Activity 2. To traverse a list, we use for with range of len of A.", "Hoạt động 2. Để duyệt danh sách, ta dùng for với range(len(A))."],
        ["i goes from 0 to len(A) minus 1: all the indexes of the list.", "i chạy từ 0 đến len(A) − 1: tất cả chỉ số của danh sách."],
        ["Each time, we print A[i]. The output is 3 2 1 5 6 10 7 12.", "Mỗi lần in A[i]. Kết quả là 3 2 1 5 6 10 7 12."]
      ],
      hoiGV: [
        ["What is len(A) here?", "Ở đây len(A) bằng bao nhiêu?", "8"],
        ["What values does i take?", "i nhận những giá trị nào?", "0, 1, 2, …, 7."]
      ],
      tu: [["traverse", "/trəˈvɜːs/", "duyệt"], ["each", "/iːtʃ/", "mỗi, từng"]],
      meo: "Đã sửa trên trang web: “for i in range(len[A]):” (ngoặc vuông sau len, Python báo lỗi TypeError) → for i in range(len(A)): (ngoặc tròn); print(A[i], end=“ ”) (nháy cong) → print(A[i], end=\" \"). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 12. Duyệt một phần ===== */
    {
      ppt: 12, tieu: { vi: "Duyệt và in một phần của danh sách", en: "Traverse and print part of a list" },
      giang: [
        ["We can also traverse only part of a list. range(2, 5) gives i = 2, 3, 4.", "Ta cũng có thể duyệt một phần danh sách. range(2, 5) cho i = 2, 3, 4."],
        ["So we print A[2], A[3] and A[4]: 1 5 6.", "Vậy ta in A[2], A[3] và A[4]: 1 5 6."],
        ["Remember: we traverse a list with for and range.", "Ghi nhớ: duyệt danh sách bằng for kết hợp với range."]
      ],
      hoiGV: [
        ["Which range prints the first three elements?", "Vùng nào in ba phần tử đầu tiên?", "range(3) or range(0, 3) → 3 2 1."],
        ["Which range prints the last two elements?", "Vùng nào in hai phần tử cuối?", "range(6, 8) or range(len(A)-2, len(A)) → 7 12."]
      ],
      tu: [["part", "/pɑːt/", "một phần"], ["the first", "/ðə fɜːst/", "đầu tiên"], ["the last", "/ðə lɑːst/", "cuối cùng"]],
      meo: "Đã sửa trên trang web: print(A[i], end=“ ”) (nháy cong) → print(A[i], end=\" \"). Danh sách A trên slide có 8 phần tử (SGK Ví dụ 2 có thêm số 18), kết quả 1 5 6 vẫn giống SGK."
    },

    /* ---- Thêm: thử ngay 3 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: duyệt danh sách", en: "Try it: traverse a list" },
      khoi: [
        { cot: [
          [{ py: "A = [3, 2, 1, 5, 6, 10, 7, 12]\nfor i in range(len(A)):\n    print(A[i], end = \" \")" }],
          [{ py: "A = [3, 2, 1, 5, 6, 10, 7, 12]\nfor i in range(2, 5):\n    print(A[i], end = \" \")" }]
        ] },
        { ghiNho: [
          { vi: "Duyệt lần lượt các phần tử của danh sách bằng lệnh for kết hợp với vùng giá trị của range(): for i in range(len(A)).", en: "Traverse the elements of a list with for and range(): for i in range(len(A))." }
        ] }
      ],
      giang: [
        ["Run both cells. Then add the number 18 to the end of A and run again.", "Chạy hai ô. Rồi thêm số 18 vào cuối A và chạy lại."],
        ["Do we need to change range(len(A))? No! len(A) changes by itself.", "Có cần sửa range(len(A)) không? Không! len(A) tự thay đổi."]
      ],
      hoiGV: [["Why is range(len(A)) better than range(8)?", "Vì sao range(len(A)) tốt hơn range(8)?", "It works for any length of A (đúng với mọi độ dài của A)."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 13. Câu hỏi 1 ===== */
    {
      ppt: 13, tieu: { vi: "Câu hỏi 1: các lệnh làm gì?", en: "Question 1: what do the statements do?" },
      giang: [
        ["Question 1. Look at the two programs. What do they do?", "Câu 1. Quan sát hai đoạn lệnh. Chúng làm công việc gì?"],
        ["Program a) adds A[i] to S only when A[i] is greater than 0: it finds the sum of the positive elements.", "Đoạn a) cộng A[i] vào S chỉ khi A[i] > 0: tính tổng các phần tử dương."],
        ["Program b) adds 1 to C when A[i] is greater than 0: it counts the positive elements.", "Đoạn b) tăng C thêm 1 khi A[i] > 0: đếm các phần tử dương."]
      ],
      hoiGV: [
        ["What is the difference between S = S + A[i] and C = C + 1?", "S = S + A[i] và C = C + 1 khác nhau thế nào?", "The first adds the value; the second counts (cộng giá trị và đếm)."],
        ["If A = [3, -2, 5], what are S and C?", "Nếu A = [3, -2, 5] thì S và C bằng bao nhiêu?", "S = 8, C = 2."]
      ],
      tu: [["positive", "/ˈpɒzətɪv/", "dương"], ["negative", "/ˈneɡətɪv/", "âm"], ["greater than", "/ˈɡreɪtə(r) ðæn/", "lớn hơn"]]
    },

    /* ===== 14. Câu hỏi 2: in số chẵn ===== */
    {
      ppt: 14, tieu: { vi: "Câu hỏi 2: in các số chẵn của A", en: "Question 2: print the even numbers of A" },
      giang: [
        ["Question 2: print the even numbers of list A.", "Câu 2: in ra các số chẵn của danh sách A."],
        ["We traverse A. If A[i] percent 2 equals 0, we print A[i].", "Ta duyệt A. Nếu A[i] % 2 == 0 thì in A[i]."],
        ["For A = [3, 2, 1, 5, 6, 10, 7, 12], the output is 2 6 10 12.", "Với A = [3, 2, 1, 5, 6, 10, 7, 12], kết quả là 2 6 10 12."]
      ],
      hoiGV: [
        ["Is 3 printed? Why?", "Số 3 có được in không? Vì sao?", "No – 3 % 2 is 1, the condition is false."],
        ["What is the output?", "Kết quả in ra là gì?", "2 6 10 12"]
      ],
      tu: [["even number", "/ˈiːvn ˈnʌmbə(r)/", "số chẵn"], ["odd number", "/ɒd ˈnʌmbə(r)/", "số lẻ"]],
      meo: "Đã sửa trên trang web: dòng “print(A[i]), end=“ “)” (thừa dấu “)” sau A[i] và nháy cong → SyntaxError) → print(A[i], end=\" \"). Thầy nên sửa cả trong tệp PowerPoint gốc. Trên slide dòng A=[…] đặt sau vòng for; khi viết chương trình phải khởi tạo A TRƯỚC vòng lặp."
    },

    /* ---- Thêm: thử ngay 4 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: tổng, đếm phần tử dương; in số chẵn", en: "Try it: sum and count positive elements; print even numbers" },
      khoi: [
        { cot: [
          [{ py: "A = [3, -2, 1, -5, 6, 10, -7, 12]\nS = 0\nC = 0\nfor i in range(len(A)):\n    if A[i] > 0:\n        S = S + A[i]\n        C = C + 1\nprint(\"Tổng các số dương:\", S)\nprint(\"Số phần tử dương:\", C)" }],
          [{ py: "A = [3, 2, 1, 5, 6, 10, 7, 12]\nfor i in range(len(A)):\n    if A[i]%2 == 0:\n        print(A[i], end = \" \")" }]
        ] }
      ],
      giang: [
        ["Run the left cell. The positive numbers are 3, 1, 6, 10, 12: the sum is 32 and there are 5 of them.", "Chạy ô trái. Các số dương là 3, 1, 6, 10, 12: tổng là 32, có 5 số."],
        ["Run the right cell. Then change it to print the odd numbers.", "Chạy ô phải. Rồi sửa để in các số lẻ."]
      ],
      hoiGV: [["How do you print the odd numbers?", "In các số lẻ thế nào?", "if A[i]%2 == 1: (or != 0) → 3 1 5 7."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { ma: "A = [5, 8, 1, 4]\nfor i in range(1, len(A)):\n    print(A[i], end = \" \")" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "5 8 1 4", en: "5 8 1 4" }, { vi: "8 1 4", en: "8 1 4" }, { vi: "5 8 1", en: "5 8 1" }, { vi: "8 1", en: "8 1" }],
          dung: 1,
          giai: { vi: "i = 1, 2, 3 nên in A[1], A[2], A[3] = 8 1 4.", en: "i = 1, 2, 3, so it prints A[1], A[2], A[3] = 8 1 4." }
        } },
        { hoi: {
          cau: { vi: "Lệnh nào duyệt hết danh sách A?", en: "Which line traverses the whole list A?" },
          chon: [{ vi: "for i in range(len(A)):", en: "for i in range(len(A)):" }, { vi: "for i in range(len[A]):", en: "for i in range(len[A]):" }, { vi: "for i in range(1, len(A)):", en: "for i in range(1, len(A)):" }, { vi: "for i in len(A):", en: "for i in len(A):" }],
          dung: 0,
          giai: { vi: "range(len(A)) cho mọi chỉ số 0 … len(A) − 1. len[A] dùng ngoặc vuông là sai.", en: "range(len(A)) gives every index 0 … len(A) − 1. len[A] with square brackets is wrong." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 15. Chuyển sang phần 3 ===== */
    {
      ppt: 15, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now let's move on to part three: adding elements to a list.", "Bây giờ chúng ta chuyển sang phần 3: thêm phần tử vào danh sách."]]
    },

    /* ===== 16. append ===== */
    {
      ppt: 16, tieu: { vi: "Thêm phần tử vào cuối: append()", en: "Adding to the end: append()" },
      giang: [
        ["Activity 3. Python has special commands for lists. They are called methods.", "Hoạt động 3. Python có những lệnh riêng cho danh sách, gọi là phương thức."],
        ["To add an element to the end of a list, we use append: the list name, a dot, then append.", "Để thêm phần tử vào cuối danh sách, ta dùng append: tên danh sách, dấu chấm, rồi append."],
        ["A.append(18) adds 18 at the end. The new element has index 8.", "A.append(18) thêm 18 vào cuối. Phần tử mới có chỉ số 8."]
      ],
      hoiGV: [
        ["What is len(A) after A.append(18)?", "Sau A.append(18), len(A) bằng bao nhiêu?", "9"],
        ["What do we type between A and append?", "Giữa A và append ta gõ gì?", "A dot (dấu chấm)."]
      ],
      lenh: [["Say it after me: A dot append eighteen.", "Đọc theo thầy: A dot append eighteen."]],
      tu: [["append", "/əˈpend/", "thêm vào cuối"], ["dot", "/dɒt/", "dấu chấm"], ["method", "/ˈmeθəd/", "phương thức"]]
    },

    /* ===== 17. Câu hỏi phần 3 ===== */
    {
      ppt: 17, tieu: { vi: "Câu hỏi: append và del", en: "Questions: append and del" },
      giang: [
        ["Question 1: after append, the length of A increases by one.", "Câu 1: sau append, độ dài của A tăng thêm một."],
        ["Question 2: A = [2, 4, 10, 1, 0]. After A.append(100), A = [2, 4, 10, 1, 0, 100].", "Câu 2: A = [2, 4, 10, 1, 0]. Sau A.append(100), A = [2, 4, 10, 1, 0, 100]."],
        ["Then del A[1] deletes the second element, 4. So A = [2, 10, 1, 0, 100].", "Rồi del A[1] xóa phần tử thứ hai là 4. Vậy A = [2, 10, 1, 0, 100]."]
      ],
      hoiGV: [
        ["Why does del A[1] delete 4, not 2?", "Vì sao del A[1] xóa số 4 mà không phải số 2?", "Because the index starts at 0: A[1] is the second element."],
        ["What is len(A) at the end?", "Cuối cùng len(A) bằng bao nhiêu?", "5"]
      ],
      tu: [["increase by one", "/ɪnˈkriːs baɪ wʌn/", "tăng thêm một"], ["second", "/ˈsekənd/", "thứ hai"]]
    },

    /* ---- Thêm: thử ngay 5 + kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay append() và kiểm tra nhanh 3", en: "Try append() and quick check 3" },
      khoi: [
        { py: "A = [2, 4, 10, 1, 0]\nA.append(100)\nprint(A, len(A))\ndel A[1]\nprint(A, len(A))" },
        { hoi: {
          cau: { vi: "A = [1, 2] rồi A.append(10). Danh sách A là gì?", en: "A = [1, 2], then A.append(10). What is A?" },
          chon: [{ vi: "[10, 1, 2]", en: "[10, 1, 2]" }, { vi: "[1, 2, 10]", en: "[1, 2, 10]" }, { vi: "[1, 10, 2]", en: "[1, 10, 2]" }, { vi: "[11, 12]", en: "[11, 12]" }],
          dung: 1,
          giai: { vi: "append() thêm phần tử vào CUỐI danh sách.", en: "append() adds the element to the END of the list." }
        } },
        { hoi: {
          cau: { vi: "Bắt đầu với B = [] rồi gọi B.append(5) ba lần. len(B) bằng?", en: "Start with B = [], then call B.append(5) three times. What is len(B)?" },
          chon: [{ vi: "0", en: "0" }, { vi: "1", en: "1" }, { vi: "3", en: "3" }, { vi: "15", en: "15" }],
          dung: 2,
          giai: { vi: "Mỗi lần append độ dài tăng 1: B = [5, 5, 5].", en: "Each append adds one: B = [5, 5, 5]." }
        } }
      ],
      giang: [["Run the code to check Question 2, then answer the two questions.", "Chạy mã để kiểm tra Câu 2, rồi trả lời hai câu hỏi."]],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 18. Nhiệm vụ 1 (video) ===== */
    {
      ppt: 18, tieu: { vi: "Thực hành – Nhiệm vụ 1 (làm mẫu)", en: "Practice – Task 1 (demo)" },
      giang: [
        ["Hands-on practice. Task 1: enter n, then enter the names of n classmates and print them, one name on each line.", "Thực hành. Nhiệm vụ 1: nhập n, rồi nhập tên n bạn trong lớp và in ra, mỗi tên một dòng."],
        ["We start with an empty list dsLop. Each name is added with append.", "Bắt đầu với danh sách rỗng dsLop. Mỗi tên được thêm vào bằng append."],
        ["range(n) starts at 0, so we write str(i+1) in the message to count from 1.", "range(n) bắt đầu từ 0 nên trong thông báo nhập ta viết str(i+1) để đếm từ 1."],
        ["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]
      ],
      hoiGV: [
        ["Why do we start with dsLop = []?", "Vì sao bắt đầu bằng dsLop = []?", "We need an empty list before we can append (cần danh sách rỗng trước khi append)."],
        ["Why str(i+1), not i?", "Vì sao dùng str(i+1) mà không phải i?", "i starts at 0; we want 1, 2, 3…; str() turns the number into a string to join with +."]
      ],
      lenh: [["Turn on your computers and open Python IDLE.", "Các em bật máy và mở Python IDLE."], ["Save it as Bai22_1.py.", "Lưu thành Bai22_1.py."]],
      tu: [["classmate", "/ˈklɑːsmeɪt/", "bạn cùng lớp"], ["message", "/ˈmesɪdʒ/", "thông báo"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Slide chỉ có đề bài + ảnh từ video; chương trình SGK (tr. 114) có ở ô chạy thử phía sau."
    },

    /* ===== 19. Nhiệm vụ 2 (video) ===== */
    {
      ppt: 19, tieu: { vi: "Thực hành – Nhiệm vụ 2 (làm mẫu)", en: "Practice – Task 2 (demo)" },
      giang: [
        ["Task 2: enter a sequence of numbers. Find the sum and the average, and print the numbers on one line.", "Nhiệm vụ 2: nhập một dãy số. Tính tổng, trung bình và in dãy số trên một hàng ngang."],
        ["It is like Task 1, but we use int() to change the input into a number. We add each number to T.", "Giống Nhiệm vụ 1, nhưng dùng int() để đổi dữ liệu nhập thành số, và cộng từng số vào T."],
        ["The average is T divided by n.", "Trung bình bằng T chia cho n."]
      ],
      hoiGV: [
        ["If we enter 1, 2, 3, what are the sum and the average?", "Nhập 1, 2, 3 thì tổng và trung bình là bao nhiêu?", "Sum 6, average 2.0."],
        ["What happens if n = 0?", "Nếu n = 0 thì sao?", "T/n divides by zero – ZeroDivisionError (lỗi chia cho 0)."]
      ],
      lenh: [["Save it as Bai22_2.py and run it.", "Lưu thành Bai22_2.py rồi chạy."]],
      tu: [["average", "/ˈævərɪdʒ/", "trung bình"], ["divide", "/dɪˈvaɪd/", "chia"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Chương trình SGK dùng int() nên chỉ nhập được số nguyên; muốn nhập số thực thì đổi thành float()."
    },

    /* ---- Thêm: thực hành chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thực hành chạy ngay trên web", en: "Practice: run it on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy tại đây. Ô “Dữ liệu vào”: dòng đầu là n, các dòng sau là từng giá trị.", en: "No Python on the computer? Run it here. In the input box, the first line is n and the next lines are the values." } },
        { cot: [
          [{ py: "dsLop = []\nn = int(input(\"Nhập số học sinh trong lớp: \"))\nfor i in range(n):\n    name = input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")\n    dsLop.append(name)\nprint(\"Danh sách học sinh đã nhập:\")\nfor i in range(len(dsLop)):\n    print(dsLop[i])", vao: "3\nAn\nBình\nChi" }],
          [{ py: "A = []\nT = 0\nn = int(input(\"Nhập số tự nhiên n: \"))\nfor i in range(n):\n    num = int(input(\"Nhập số thứ \" + str(i+1) + \": \"))\n    A.append(num)\n    T = T + num\nprint(\"Dãy số đã nhập:\")\nfor i in range(n):\n    print(A[i], end = \" \")\nprint()\nprint(\"Tổng:\", T)\nprint(\"Trung bình:\", T/n)", vao: "3\n1\n2\n3" }]
        ] }
      ],
      giang: [
        ["Run both programs. Then change the input: add one more name, or enter other numbers.", "Chạy hai chương trình. Rồi đổi dữ liệu vào: thêm một tên, hoặc nhập số khác."],
        ["Remember to change the first line, n, too.", "Nhớ sửa cả dòng đầu tiên là n."]
      ],
      hoiGV: [
        ["With 4, 10, 20, 30, 40, what is the average?", "Nhập 4, 10, 20, 30, 40 thì trung bình là bao nhiêu?", "25.0"],
        ["Why is the average printed as 2.0, not 2?", "Vì sao trung bình in ra 2.0 chứ không phải 2?", "Because / always gives a float (phép chia / luôn cho số thực)."]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      tu: [["input", "/ˈɪnpʊt/", "dữ liệu vào"]],
      meo: "Không yêu cầu học sinh nhập họ tên thật của bạn khi chạy trên web; dùng tên giả như An, Bình, Chi."
    },

    /* ===== 20. Luyện tập ===== */
    {
      ppt: 20, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Exercise 1: delete the last element of list A with del. The last index is len(A) minus 1, so we write del A[len(A)-1].", "Bài 1: xóa phần tử cuối của danh sách A bằng del. Chỉ số cuối là len(A) − 1 nên viết del A[len(A)-1]."],
        ["Exercise 2: can we add an element to the front of a list? Yes: A = [100] + A.", "Bài 2: có thêm được phần tử vào đầu danh sách không? Có: A = [100] + A."]
      ],
      hoiGV: [
        ["Why not del A[len(A)]?", "Vì sao không viết del A[len(A)]?", "That index does not exist – IndexError (chỉ số không tồn tại)."],
        ["What is the difference between [100] + A and A + [100]?", "[100] + A và A + [100] khác nhau thế nào?", "[100] + A adds to the front; A + [100] adds to the end."]
      ],
      tu: [["last", "/lɑːst/", "cuối cùng"], ["front", "/frʌnt/", "đầu"]],
      meo: "Đáp án trên slide đúng. Có thể giới thiệu thêm del A[-1] (chỉ số âm) và A.insert(0, x) sẽ học ở Bài 23."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { py: "A = [3, 2, 1, 5, 6]\ndel A[len(A)-1]\nprint(A)\nA = [100] + A\nprint(A)\nA = A + [200]\nprint(A)" }
      ],
      giang: [["Guess the three lines of output, then run the code.", "Đoán ba dòng kết quả rồi chạy mã."]],
      hoiGV: [["What is the last line of output?", "Dòng kết quả cuối là gì?", "[100, 3, 2, 1, 5, 200]"]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]]
    },

    /* ===== 21. Vận dụng: lớn nhất ===== */
    {
      ppt: 21, tieu: { vi: "Vận dụng: phần tử lớn nhất", en: "Application: the largest element" },
      giang: [
        ["Application: find the value and the index of the largest element of A.", "Vận dụng: tìm giá trị và chỉ số của phần tử lớn nhất của A."],
        ["First, we suppose A[0] is the largest, so k = 0.", "Đầu tiên, giả sử A[0] là lớn nhất, nên k = 0."],
        ["Then we traverse A. If A[i] is greater than the largest value so far, we keep A[i] and its index i.", "Rồi duyệt A. Nếu A[i] lớn hơn giá trị lớn nhất hiện có, ta giữ A[i] và chỉ số i."]
      ],
      hoiGV: [
        ["For A = [3, 2, 1, 5, 6, 10, 7, 12], what does it print?", "Với A = [3, 2, 1, 5, 6, 10, 7, 12] thì in ra gì?", "12 and index 7."],
        ["Why do we start with A[0], not 0?", "Vì sao bắt đầu với A[0] mà không phải 0?", "If all numbers are negative, 0 would be wrong (nếu các số đều âm thì 0 sẽ sai)."]
      ],
      tu: [["largest", "/ˈlɑːdʒɪst/", "lớn nhất"], ["suppose", "/səˈpəʊz/", "giả sử"], ["so far", "/səʊ fɑː(r)/", "cho đến lúc này"]],
      meo: "Chương trình đúng. Góp ý nhỏ: tên biến max trùng với hàm có sẵn max() của Python – vẫn chạy được nhưng nên đặt tên khác (ví dụ ln). Slide chưa có dòng khởi tạo A, khi chạy cần thêm A = [...] hoặc nhập A. Vòng lặp có thể bắt đầu từ 1: range(1, len(A))."
    },

    /* ===== 22. Vận dụng: nhỏ nhất ===== */
    {
      ppt: 22, tieu: { vi: "Vận dụng: phần tử nhỏ nhất", en: "Application: the smallest element" },
      giang: [
        ["For the smallest element, the program is almost the same.", "Với phần tử nhỏ nhất, chương trình gần như giống hệt."],
        ["We only change the condition: A[i] less than min.", "Ta chỉ đổi điều kiện: A[i] < min."]
      ],
      hoiGV: [
        ["For A = [3, 2, 1, 5, 6, 10, 7, 12], what does it print?", "Với A = [3, 2, 1, 5, 6, 10, 7, 12] thì in ra gì?", "1 and index 2."],
        ["If the smallest value appears twice, which index is printed?", "Nếu giá trị nhỏ nhất xuất hiện hai lần, chỉ số nào được in?", "The first one, because we use < not <= (chỉ số đầu tiên)."]
      ],
      tu: [["smallest", "/ˈsmɔːlɪst/", "nhỏ nhất"], ["appear", "/əˈpɪə(r)/", "xuất hiện"]],
      meo: "Tương tự slide trước: tên biến min trùng hàm min() của Python, nên đặt tên khác (ví dụ nn) để học sinh không quen dùng tên trùng hàm."
    },

    /* ===== 23. Video Vận dụng ===== */
    {
      ppt: 23, tieu: { vi: "Vận dụng (làm mẫu)", en: "Application (demo)" },
      giang: [["Watch me on the computer. Check the value and the index that are printed.", "Các em xem thầy/cô làm mẫu trên máy. Kiểm tra giá trị và chỉ số được in ra."]],
      hoiGV: [["Is the index counted from 0 or from 1?", "Chỉ số được đếm từ 0 hay từ 1?", "From 0."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { p: { vi: "Sửa các số trong A rồi chạy lại. Tên biến ln (lớn nhất), nn (nhỏ nhất) để không trùng hàm max(), min() của Python.", en: "Change the numbers in A and run again. We use ln and nn as names so they do not hide Python's max() and min()." } },
        { cot: [
          [{ py: "A = [3, 2, 1, 5, 6, 10, 7, 12]\nln = A[0]\nk = 0\nfor i in range(len(A)):\n    if A[i] > ln:\n        ln = A[i]\n        k = i\nprint(\"Giá trị của phần tử lớn nhất: \", ln)\nprint(\"Chỉ số của phần tử lớn nhất: \", k)" }],
          [{ py: "A = [3, 2, 1, 5, 6, 10, 7, 12]\nnn = A[0]\nk = 0\nfor i in range(len(A)):\n    if A[i] < nn:\n        nn = A[i]\n        k = i\nprint(\"Giá trị của phần tử nhỏ nhất: \", nn)\nprint(\"Chỉ số của phần tử nhỏ nhất: \", k)" }]
        ] }
      ],
      giang: [
        ["Run both cells: 12 at index 7, and 1 at index 2.", "Chạy hai ô: 12 ở chỉ số 7, và 1 ở chỉ số 2."],
        ["Try a list with negative numbers, like [-5, -2, -9].", "Thử một danh sách số âm, như [-5, -2, -9]."]
      ],
      hoiGV: [["For [-5, -2, -9], what are the largest and the smallest?", "Với [-5, -2, -9], lớn nhất và nhỏ nhất là gì?", "Largest −2 (index 1), smallest −9 (index 2)."]],
      lenh: [["Change the list and click Run.", "Sửa danh sách rồi bấm Chạy."]]
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python lists.\nMy code gives \"TypeError: 'builtin_function_or_method' object is not subscriptable\":\nA = [3, 2, 1]\nfor i in range(len[A]):\n    print(A[i])\nExplain the error in simple English and give me a hint. Do not rewrite the whole program." },
        { ds: [
          { vi: "Nhờ AI giải thích thông báo lỗi bằng lời đơn giản, rồi tự sửa (ở đây: len[A] phải là len(A)).", en: "Ask AI to explain the error message in simple words, then fix it yourself (here: len[A] must be len(A))." },
          { vi: "Tự chạy lại với danh sách khác để kiểm tra: AI có thể trả lời sai.", en: "Run the code again with another list to check: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân (họ tên thật, điểm của bạn bè) vào câu hỏi.", en: "Never put personal information (real names, friends' scores) in a prompt." }
        ] }
      ],
      giang: [
        ["Error messages in Python are in English. AI can explain them in simple words.", "Thông báo lỗi của Python bằng tiếng Anh. AI có thể giải thích bằng lời đơn giản."],
        ["Ask AI for a hint, not for the full answer, and always check by yourself.", "Nhờ AI gợi ý, không nhờ làm thay, và luôn tự kiểm tra."]
      ],
      hoiGV: [
        ["What is wrong in len[A]?", "len[A] sai ở đâu?", "len is a function, so we use round brackets: len(A) (len là hàm, dùng ngoặc tròn)."],
        ["Why shouldn't we type real names of our friends into AI?", "Vì sao không gõ họ tên thật của bạn vào AI?", "To protect personal information (bảo vệ thông tin cá nhân)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["error message", "/ˈerə(r) ˈmesɪdʒ/", "thông báo lỗi"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường; ví dụ lỗi len[A] là lỗi gõ nhầm hay gặp (trước đây có trên slide 11, nay đã sửa thành len(A)). Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ."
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
            ["list", "danh sách"],
            ["element", "phần tử"],
            ["index", "chỉ số"],
            ["length", "độ dài"],
            ["empty list", "danh sách rỗng"],
            ["traverse", "duyệt"],
            ["append", "thêm vào cuối"],
            ["method", "phương thức"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “index” mean?", "“Index” nghĩa là gì?", "The position number of an element, starting at 0 (chỉ số, bắt đầu từ 0)."]],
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
            { cau: { vi: "Chỉ số của danh sách bắt đầu từ số mấy?", en: "What number does a list index start at?" },
              chon: ["0", "1", "-1", "10"], dung: 0,
              dap: { vi: "Từ 0.", en: "It starts at 0." } },
            { cau: { vi: "A = [7, 3, 9]. len(A) bằng bao nhiêu?", en: "A = [7, 3, 9]. What is len(A)?" },
              chon: ["2", "3", "9", "19"], dung: 1,
              dap: { vi: "A có 3 phần tử.", en: "A has 3 elements." } },
            { cau: { vi: "Viết lệnh tạo một danh sách rỗng tên B.", en: "Write a statement that creates an empty list called B." },
              dap: { vi: "B = []", en: "B = []" } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "A = [7, 3, 9]. Sau A.append(5), A là gì?", en: "A = [7, 3, 9]. After A.append(5), what is A?" },
              chon: ["[5, 7, 3, 9]", "[7, 3, 9, 5]", "[7, 3, 5, 9]", "[12, 8, 14]"], dung: 1,
              dap: { vi: "append thêm vào cuối: [7, 3, 9, 5].", en: "append adds to the end: [7, 3, 9, 5]." } },
            { cau: { vi: "Đọc to lệnh này bằng tiếng Anh: A.append(18)", en: "Read this aloud in English: A.append(18)" },
              dap: { vi: "“A dot append eighteen.”", en: "“A dot append eighteen.”" } },
            { cau: { vi: "Viết lệnh xóa phần tử đầu tiên của danh sách A.", en: "Write a statement that deletes the first element of A." },
              dap: { vi: "del A[0]", en: "del A[0]" } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "[1, 2] + [3] cho kết quả gì?", en: "What is [1, 2] + [3]?" },
              chon: ["[1, 2, 3]", "[4, 5]", "6", "Lỗi / error"], dung: 0,
              dap: { vi: "Dấu + ghép hai danh sách: [1, 2, 3].", en: "+ joins two lists: [1, 2, 3]." } },
            { cau: { vi: "A = [7, 3, 9]. A[3] cho kết quả gì?", en: "A = [7, 3, 9]. What does A[3] give?" },
              chon: ["9", "3", "0", "IndexError"], dung: 3,
              dap: { vi: "Chỉ số lớn nhất là 2, A[3] gây lỗi IndexError.", en: "The largest index is 2, so A[3] gives an IndexError." } },
            { cau: { vi: "Một danh sách Python có thể chứa phần tử khác kiểu nhau không?", en: "Can a Python list hold elements of different types?" },
              chon: ["Có / Yes", "Không / No"], dung: 0,
              dap: { vi: "Có, ví dụ [1.5, 2, \"Python\", True].", en: "Yes, for example [1.5, 2, \"Python\", True]." } },
            { cau: { vi: "Viết dòng for để duyệt hết danh sách A.", en: "Write the for line that traverses the whole list A." },
              dap: { vi: "for i in range(len(A)):", en: "for i in range(len(A)):" } }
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
            { vi: "Chỉ số của danh sách bắt đầu từ 1.", en: "The index of a list starts at 1.", dung: false,
              giai: { vi: "Sai. Chỉ số bắt đầu từ 0.", en: "False. The index starts at 0." } },
            { vi: "Các phần tử của một danh sách Python có thể có kiểu dữ liệu khác nhau.", en: "The elements of a Python list can have different data types.", dung: true,
              giai: { vi: "Đúng. Đây là điểm khác của list so với kiểu mảng.", en: "True. This is how a list differs from an array." } },
            { vi: "`len(A)` cho biết số phần tử của danh sách A.", en: "`len(A)` gives the number of elements in list A.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Với A có 5 phần tử, `A[5]` là phần tử cuối cùng.", en: "If A has 5 elements, `A[5]` is the last element.", dung: false,
              giai: { vi: "Sai. Phần tử cuối là A[4] (len(A) − 1); A[5] gây lỗi IndexError.", en: "False. The last element is A[4] (len(A) − 1); A[5] gives an IndexError." } },
            { vi: "`A.append(7)` thêm số 7 vào đầu danh sách A.", en: "`A.append(7)` adds 7 to the front of list A.", dung: false,
              giai: { vi: "Sai. append() thêm vào CUỐI danh sách. Thêm vào đầu: A = [7] + A.", en: "False. append() adds to the END. To add to the front: A = [7] + A." } },
            { vi: "Lệnh `del A[0]` xóa phần tử đầu tiên của A.", en: "`del A[0]` deletes the first element of A.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`B = []` tạo một danh sách rỗng có độ dài 0.", en: "`B = []` creates an empty list with length 0.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Sau lệnh `A = A[1]*25`, A vẫn là một danh sách.", en: "After `A = A[1]*25`, A is still a list.", dung: false,
              giai: { vi: "Sai. A trở thành một số (25 lần phần tử A[1]).", en: "False. A becomes a number (25 times A[1])." } }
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
          { vi: "list là kiểu dữ liệu danh sách; tạo bằng lệnh gán với các phần tử trong cặp ngoặc []; các phần tử có thể khác kiểu.", en: "list is the list data type; create it with an assignment and elements in [ ]; the elements can have different types." },
          { vi: "Truy cập/thay đổi phần tử: A[i]; chỉ số từ 0 đến len(A) − 1; xóa: del A[i]; ghép: A + B.", en: "Access or change an element: A[i]; the index goes from 0 to len(A) − 1; delete: del A[i]; join: A + B." },
          { vi: "Duyệt danh sách: for i in range(len(A)):", en: "Traverse a list: for i in range(len(A)):" },
          { vi: "Phương thức: <danh sách>.<phương thức>; thêm vào cuối: A.append(x).", en: "Methods: <list>.<method>; add to the end: A.append(x)." }
        ] },
        { ma: "A = [5, 1, 4]\nA.append(2)\ndel A[0]\nprint(A)" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "[5, 1, 4, 2]", en: "[5, 1, 4, 2]" }, { vi: "[1, 4, 2]", en: "[1, 4, 2]" }, { vi: "[5, 4, 2]", en: "[5, 4, 2]" }, { vi: "[2, 1, 4]", en: "[2, 1, 4]" }],
          dung: 1,
          giai: { vi: "append(2) → [5, 1, 4, 2]; del A[0] xóa số 5 → [1, 4, 2].", en: "append(2) → [5, 1, 4, 2]; del A[0] deletes 5 → [1, 4, 2]." }
        } },
        { p: { vi: "Về nhà: hoàn thành Vận dụng trên máy (nhập dãy A từ bàn phím rồi tìm lớn nhất, nhỏ nhất) và đọc trước Bài 23: Một số lệnh làm việc với dữ liệu danh sách.", en: "Homework: finish the application on the computer (enter list A from the keyboard, then find the largest and the smallest) and read Lesson 23: Some commands for working with lists." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["How do we add an element to the end of a list?", "Thêm phần tử vào cuối danh sách thế nào?", "With append: A.append(x)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 24. Cảm ơn ===== */
    {
      ppt: 24, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please turn off your computers and tidy up your desks.", "Các em tắt máy và sắp xếp bàn ghế gọn gàng."]]
    }
  ]
};
/* Trên slide, mũi tên (phông Symbol) là kí tự U+F0E0 nằm giữa hai dấu cách: khóa viết "  " (hai dấu cách) được đổi thành " \uF0E0 ". */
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
              "list",
              "/lɪst/",
              "danh sách"
            ],
            [
              "element",
              "/ˈelɪmənt/",
              "phần tử"
            ],
            [
              "index",
              "/ˈɪndeks/",
              "chỉ số"
            ],
            [
              "square brackets",
              "/skweə ˈbrækɪts/",
              "dấu ngoặc vuông"
            ],
            [
              "length",
              "/leŋθ/",
              "độ dài"
            ],
            [
              "traverse",
              "/trəˈvɜːs/",
              "duyệt (lần lượt từng phần tử)"
            ],
            [
              "append",
              "/əˈpend/",
              "thêm vào cuối"
            ],
            [
              "delete",
              "/dɪˈliːt/",
              "xoá"
            ],
            [
              "out of range",
              "/aʊt əv reɪndʒ/",
              "vượt quá phạm vi"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "list",
        "/lɪst/",
        "danh sách"
      ],
      [
        "element",
        "/ˈelɪmənt/",
        "phần tử"
      ],
      [
        "index",
        "/ˈɪndeks/",
        "chỉ số"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: list.",
        "Các em nghe và nhắc lại: list."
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
          "vi": "Phiếu từ vựng và Worksheet 22 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 22 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc chỉ số phần tử bằng tiếng Anh, ô “Try it” và Worksheet 22. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “A[0] is the first element”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading indexes in English, the “Try it” cells and Worksheet 22. Beginner classes: Level 1 – only the word list and the frame “A[0] is the first element”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "list",
          "am": "/lɪst/",
          "nghia": "danh sách",
          "cau": "A list stores many values in one variable."
        },
        {
          "tu": "element",
          "am": "/ˈelɪmənt/",
          "nghia": "phần tử",
          "cau": "Each value in a list is an element."
        },
        {
          "tu": "index",
          "am": "/ˈɪndeks/",
          "nghia": "chỉ số",
          "cau": "The first element has index 0."
        },
        {
          "tu": "square brackets",
          "am": "/skweə ˈbrækɪts/",
          "nghia": "dấu ngoặc vuông",
          "cau": "Write a list in square brackets: [1, 2, 3]."
        },
        {
          "tu": "length",
          "am": "/leŋθ/",
          "nghia": "độ dài",
          "cau": "len(A) gives the length of the list."
        },
        {
          "tu": "traverse",
          "am": "/trəˈvɜːs/",
          "nghia": "duyệt (lần lượt từng phần tử)",
          "cau": "Traverse the list to print each element."
        },
        {
          "tu": "append",
          "am": "/əˈpend/",
          "nghia": "thêm vào cuối",
          "cau": "A.append(5) adds 5 to the end of A."
        },
        {
          "tu": "delete",
          "am": "/dɪˈliːt/",
          "nghia": "xoá",
          "cau": "del A[0] deletes the first element."
        },
        {
          "tu": "out of range",
          "am": "/aʊt əv reɪndʒ/",
          "nghia": "vượt quá phạm vi",
          "cau": "A[10] gives an IndexError: list index out of range."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả danh sách",
              "en": "Describing a list"
            },
            "mau": [
              "A has five elements.",
              "A[0] is the first element and A[-1] is the last one."
            ]
          },
          {
            "chucNang": {
              "vi": "Hướng dẫn thao tác",
              "en": "Giving instructions"
            },
            "mau": [
              "Use A.append(x) to add x to the end.",
              "Use del A[i] to delete the element at index i."
            ]
          },
          {
            "chucNang": {
              "vi": "Đọc vòng duyệt",
              "en": "Reading a traversal"
            },
            "mau": [
              "For each index i from 0 to len(A) − 1, print A[i].",
              "The program prints only the positive elements."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "Python shows an IndexError because the index is out of range.",
              "The list has 5 elements, so the last index is 4."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc chỉ số và giá trị phần tử, đọc vòng duyệt thành câu và giải thích lỗi IndexError.",
          "en": "Students use English when they read indexes and element values, read traversals as sentences and explain IndexError messages."
        }
      },
      "c4": {
        "content": {
          "vi": "Kiểu danh sách; tạo danh sách, chỉ số; danh sách và mảng; len(), gán, xoá, nối; duyệt danh sách; append(); tính trung bình, tìm lớn nhất, nhỏ nhất.",
          "en": "The list type; creating lists and indexes; lists and arrays; len(), assigning, deleting, joining; traversing; append(); averages, largest and smallest elements."
        },
        "communication": {
          "vi": "Mô tả danh sách, hướng dẫn thao tác, đọc vòng duyệt, giải thích lỗi.",
          "en": "Describe lists, give instructions, read traversals, explain errors."
        },
        "cognition": {
          "vi": "Theo dõi chỉ số; thiết kế thuật toán tìm lớn nhất, nhỏ nhất.",
          "en": "Trace indexes; design algorithms for the largest and smallest elements."
        },
        "culture": {
          "vi": "Quản lí danh sách lớp, điểm số bằng chương trình; dùng AI để hiểu thông báo lỗi.",
          "en": "Manage class lists and scores with programs; use AI to understand error messages."
        }
      },
      "phieu": {
        "tomTat": [
          "A list stores many values (of any type) in one variable: A = [3, 5, 7]. Elements are separated by commas inside square brackets.",
          "Indexes start at 0: A[0] is the first element; A[-1] is the last. len(A) gives the number of elements.",
          "Change an element with A[i] = x; delete with del A[i]; join lists with +; [] is an empty list.",
          "Traverse a list with for i in range(len(A)): and work with A[i].",
          "A.append(x) adds x to the end of the list."
        ],
        "viDu": {
          "de": "Find the largest element of a list A.",
          "buoc": [
            "Step 1 – Suppose the first element is the largest: m = A[0].",
            "Step 2 – for i in range(1, len(A)): if A[i] > m: m = A[i]",
            "Step 3 – print(m). Test A = [3, 9, 2, 7] → 9."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "A = [4, 8, 15, 16]. What is A[2]?",
            "chon": [
              "8",
              "15",
              "16",
              "4"
            ],
            "dung": 1,
            "dap": "B. 15 (indexes start at 0)."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "element",
                "phần tử"
              ],
              [
                "index",
                "chỉ số"
              ],
              [
                "append",
                "thêm vào cuối"
              ],
              [
                "traverse",
                "duyệt"
              ]
            ],
            "dap": "1 – phần tử; 2 – chỉ số; 3 – thêm vào cuối; 4 – duyệt."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "The first element of a list has index 1.",
                "dung": false
              },
              {
                "en": "A list can contain numbers and strings at the same time.",
                "dung": true
              },
              {
                "en": "len([1, 2, 3]) gives 3.",
                "dung": true
              },
              {
                "en": "A.append(5) adds 5 to the front of A.",
                "dung": false
              }
            ],
            "dap": "F – T – T – F."
          },
          {
            "loai": "dien",
            "de": "A = [1, 2]. After A.append(3) and del A[0], A = ______.",
            "dap": "[2, 3]."
          },
          {
            "loai": "giaiThich",
            "de": "A has 5 elements. Why does print(A[5]) give an error? Explain in English.",
            "dap": "Example: The indexes of A go from 0 to 4, so index 5 is out of range. Python shows an IndexError."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 22 (Kiểu dữ liệu danh sách)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Tạo được danh sách, truy cập phần tử theo chỉ số.",
            "en": "Creates lists and accesses elements by index."
          },
          {
            "vi": "Duyệt danh sách; dùng len(), del, append().",
            "en": "Traverses lists; uses len(), del, append()."
          },
          {
            "vi": "Viết được chương trình tính trung bình, tìm lớn nhất, nhỏ nhất.",
            "en": "Writes programs for the average, largest and smallest elements."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: list, element, index, length, traverse, append.",
            "en": "Uses the key words correctly: list, element, index, length, traverse, append."
          },
          {
            "vi": "Đọc A[i] thành câu “The element at index i is …”.",
            "en": "Reads A[i] as “The element at index i is …”."
          }
        ],
        "exit": [
          {
            "vi": "A = [10, 20, 30]. Viết A[0] và A[-1].",
            "en": "A = [10, 20, 30]. Write A[0] and A[-1]."
          },
          {
            "vi": "Viết lệnh thêm 40 vào cuối A.",
            "en": "Write a command to add 40 to the end of A."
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
          5
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng.",
          "en": "Know the objectives; meet the key words."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; outline."
        },
        "sanPham": {
          "vi": "HS đọc đúng từ; giải được từ khoá.",
          "en": "Ss read the words and find the keyword."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4).",
            "en": "T introduces the objectives, models the words (slides 1–3) and runs the crossword (slide 4).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS nhắc lại từ; giải ô chữ.",
            "en": "Ss repeat the words and solve the crossword.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Đội đoán từ khoá báo đáp án.",
            "en": "The team that guesses the keyword answers.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV giới thiệu nội dung (slide 5).",
            "en": "T shows the outline (slide 5).",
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
          "vi": "Hình thành kiến thức 1: kiểu danh sách",
          "en": "New knowledge 1: the list type"
        },
        "slide": [
          6,
          14
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Tạo danh sách; truy cập phần tử theo chỉ số; dùng len, gán, xoá, nối.",
          "en": "Create lists; access elements by index; use len, assign, delete, join."
        },
        "noiDung": {
          "vi": "Kiểu danh sách; ví dụ; tạo danh sách và chỉ số; danh sách và mảng; thử trên web; các thao tác; câu hỏi; câu hỏi nhanh 1.",
          "en": "The list type; examples; creating lists and indexes; lists and arrays; try it; operations; questions; Quick check 1."
        },
        "sanPham": {
          "vi": "Danh sách và kết quả các thao tác.",
          "en": "Lists and operation results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 6–9, 11).",
            "en": "T presents and demonstrates (slides 6–9, 11).",
            "noi": [
              [
                "Indexes start at zero.",
                "Chỉ số bắt đầu từ 0."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 10, 12); trả lời câu hỏi (slide 13).",
            "en": "Ss run the cells (slides 10, 12) and answer the questions (slide 13).",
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
            "vi": "GV chốt: chỉ số từ 0 đến len(A) − 1.",
            "en": "T concludes: indexes go from 0 to len(A) − 1.",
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
          "vi": "Hình thành kiến thức 2: duyệt danh sách",
          "en": "New knowledge 2: traversing a list"
        },
        "slide": [
          15,
          22
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Duyệt toàn bộ hoặc một phần danh sách.",
          "en": "Traverse a whole list or part of it."
        },
        "noiDung": {
          "vi": "Duyệt và in từng phần tử; duyệt một phần; thử trên web; câu hỏi 1–2; thử tính tổng, đếm, in số chẵn; câu hỏi nhanh 2.",
          "en": "Traversing and printing; traversing part of a list; try it; Questions 1–2; sums, counts and even numbers; Quick check 2."
        },
        "sanPham": {
          "vi": "Chương trình in, tính tổng, đếm phần tử.",
          "en": "Programs that print, sum and count elements."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 16–17).",
            "en": "T demonstrates (slides 16–17).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 18, 21); trả lời câu hỏi (slide 19–20).",
            "en": "Ss run the cells (slides 18, 21) and answer the questions (slides 19–20).",
            "noi": [
              [
                "For each index i, print A[i].",
                "Với mỗi chỉ số i, in A[i]."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 2 (slide 22).",
            "en": "Ss do Quick check 2 (slide 22).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt mẫu duyệt với range(len(A)).",
            "en": "T sums up the range(len(A)) pattern.",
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
          "vi": "Hình thành kiến thức 3: thêm phần tử với append()",
          "en": "New knowledge 3: adding elements with append()"
        },
        "slide": [
          23,
          26
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Dùng append() để thêm phần tử vào cuối danh sách.",
          "en": "Use append() to add elements to the end."
        },
        "noiDung": {
          "vi": "Phương thức append(); câu hỏi append và del; thử và câu hỏi nhanh 3.",
          "en": "The append() method; questions on append and del; try it and Quick check 3."
        },
        "sanPham": {
          "vi": "Danh sách tạo bằng append().",
          "en": "A list built with append()."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 24.",
            "en": "T presents slide 24.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS trả lời câu hỏi (slide 25), thử trên web (slide 26).",
            "en": "Ss answer the questions (slide 25) and try on the web (slide 26).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 3 (slide 26).",
            "en": "Ss do Quick check 3 (slide 26).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: append thêm vào cuối, độ dài tăng 1.",
            "en": "T concludes: append adds to the end and the length grows by one.",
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
          "vi": "Thực hành: danh sách lớp và điểm trung bình",
          "en": "Practice: a class list and an average"
        },
        "slide": [
          27,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết chương trình nhập danh sách, tính trung bình.",
          "en": "Write programs to enter lists and calculate averages."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–2 và làm mẫu; chạy trên web.",
          "en": "Tasks 1–2 with demos; run on the web."
        },
        "sanPham": {
          "vi": "Hai chương trình chạy đúng.",
          "en": "Two programs that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 27–28).",
            "en": "T sets the tasks (slides 27–28).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy trên web (slide 29).",
            "en": "Ss write and run on the web (slide 29).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS chiếu kết quả.",
            "en": "Ss show their output.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt mẫu nhập danh sách bằng append().",
            "en": "T sums up entering a list with append().",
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
          36
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Làm bài tập; tìm phần tử lớn nhất, nhỏ nhất; dùng AI có trách nhiệm.",
          "en": "Do the exercises; find the largest and smallest elements; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập; chạy đáp án; vận dụng lớn nhất, nhỏ nhất và làm mẫu; thử ngay; dùng AI khi học lập trình.",
          "en": "Exercises; running answers; largest and smallest with demo; try it now; using AI when learning to code."
        },
        "sanPham": {
          "vi": "Lời giải và chương trình vận dụng.",
          "en": "Solutions and application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 30), vận dụng (slide 32–33).",
            "en": "T sets the exercises (slide 30) and applications (slides 32–33).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 31, 35); xem làm mẫu (slide 34).",
            "en": "Ss solve and run checks (slides 31, 35) and watch the demo (slide 34).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS giải thích thuật toán: “Suppose the first element is the largest …”.",
            "en": "Ss explain the algorithm: “Suppose the first element is the largest …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc dùng AI để hiểu lỗi (slide 36).",
            "en": "T concludes; use AI to understand error messages (slide 36).",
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
          37,
          41
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 22; chuẩn bị Bài 23.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 22; preparing Lesson 23."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 37–39), chiếu tổng kết (slide 40).",
            "en": "T runs the games (slides 37–39) and shows the summary (slide 40).",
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
            "vi": "GV nhận xét, giao Worksheet 22, dặn chuẩn bị Bài 23 (slide 41).",
            "en": "T comments, sets Worksheet 22 and asks Ss to prepare Lesson 23 (slide 41).",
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
