/* Bài giảng song ngữ – Tin học 10 – Bài 23. Một số lệnh làm việc với dữ liệu danh sách
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (mỗi dòng một giá trị). */
window.BAI_GIANG = {
  ma: "tin10-bai23",
  pptx: "tin10-bai23/",
  tieuDe: { vi: "Bài 23. Một số lệnh làm việc với dữ liệu danh sách", en: "Lesson 23. Some commands for working with lists" },

  dich: {
    "BÀI 23:": "LESSON 23:",
    "MỘT SỐ LỆNH LÀM VIỆC VỚI DỮ LIỆU DANH SÁCH": "SOME COMMANDS FOR WORKING WITH LISTS",
    "MỤC TIÊU": "OBJECTIVES",
    "Duyệt danh sách bằng toán tử in": "Traverse a list with the in operator",
    "Một số lệnh thường dùng với kiểu dữ liệu danh sách": "Some common commands for the list data type",
    "DUYỆT DANH SÁCH VỚI TOÁN TỬ IN 1": "TRAVERSING A LIST WITH THE IN OPERATOR 1",
    "MỘT SỐ LỆNH LÀM VIỆC VỚI DANH SÁCH 2": "SOME COMMANDS FOR WORKING WITH LISTS 2",
    "Kiểm tra phần tử trong danh sách với toán tử in": "Check if an element is in a list with the in operator",
    "Cú pháp:": "Syntax:",
    "<giá trị> in <danh sách>": "<value> in <list>",
    "Ví dụ.": "Example.",
    "Ví dụ:": "Example:",
    "Duyệt từng phần tử của danh sách với toán tử in": "Visit each element of a list with in",
    "for k in <danh sách>:": "for k in <list>:",
    "<khối lệnh lặp>": "<loop body>",
    "Toán tử in": "The in operator",
    "Từ khóa in": "The keyword in",
    "Với từ khóa in, biến i nhận các giá trị trong câu lệnh range(10): giá trị từ 0 đến 9": "With the keyword in, the variable i takes the values of range(10): the values from 0 to 9",
    "Lệnh append(): thêm một phần tử vào cuối danh sách": "append(): adds an element to the end of a list",
    "Lệnh clear(): xóa toàn bộ một danh sách": "clear(): deletes everything in a list",
    "Lệnh remove(): xóa một phần tử trong danh sách": "remove(): deletes one element from a list",
    "Lệnh insert(vị trí chèn, giá trị cần chèn): chèn một phần tử vào danh sách": "insert(position, value): inserts an element into a list",
    "1. Lệnh A.append(1) và A.insert(0,1) có tác dụng giống nhau khi A là danh sách rỗng A=[ ]": "1. A.append(1) and A.insert(0,1) do the same thing when A is an empty list A=[ ]",
    "2. Lệnh đã dùng là lệnh:": "2. The command used is:",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "1. Nhập số n từ bàn phím:": "1. Enter the number n from the keyboard:",
    "n=int(input(\"Nhập số học sinh trong lớp: \"))":"n=int(input(\"Enter the number of students in the class: \"))",
    "2. Nhập danh sách n tên học sinh:": "2. Enter a list of n student names:",
    "name=input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")":"name=input(\"Enter the full name of student \" + str(i+1) + \": \")",
    "3. In ra danh sách học sinh (mỗi tên trên 1 dòng):": "3. Print the list of students (one name per line):",
    "4. In ra danh sách theo thứ tự ngược với thứ tự đã nhập": "4. Print the list in the reverse order of input",
    "1. Khởi tạo danh sách A:": "1. Create the list A:",
    "2. Lệnh kiểm tra và xóa phần tử nhỏ hơn 0:": "2. The statement that checks and deletes an element less than 0:",
    "3. Duyệt từng phần tử của danh sách:": "3. Visit each element of the list:",
    "lệnh kiểm tra và xóa phần tử nhỏ hơn 0": "check and delete the element if it is less than 0",
    "2. Tìm vị trí của 3 số hạng liên tiếp 1, 2, 3:": "2. Find the position of the 3 consecutive terms 1, 2, 3:",
    "3. Duyệt từng phần tử của danh sách để tìm 3 số hạng liên tiếp:": "3. Visit each element of the list to find the 3 consecutive terms:",
    "lệnh tìm vị trí 3 số hạng liên tiếp (kèm else: i=i+1)": "find the position of the 3 consecutive terms (with else: i=i+1)",
    "4. Thông báo kết quả:": "4. Show the result:",
    "print(\"Không tìm thấy\")":"print(\"Not found\")",
    "LUYỆN TẬP": "EXERCISES",
    "a) Chèn số 1 vào ngay sau giá trị 1 của dãy:": "a) Insert the number 1 right after the value 1 in the list:",
    "b) Chèn số 3 và số 4 vào danh sách để dãy có số 3 và số 4 liền nhau hai lần:": "b) Insert the numbers 3 and 4 so that 3 and 4 stand next to each other twice:",
    "2. Chương trình:": "2. Program:",
    "1. Chương trình:": "1. Program:",
    "n=int(input(\"Nhập số tự nhiên n: \"))": "n=int(input(\"Enter a natural number n: \"))",
    "print(\"Dãy số là: \", A)":"print(\"The list is: \", A)",
    "VẬN DỤNG": "APPLICATION",
    "n=int(input(\"Nhập số tự nhiên n lớn hơn 2: \"))": "n=int(input(\"Enter a natural number n greater than 2: \"))"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 23: some commands for working with lists.", "Hôm nay chúng ta học Bài 23: Một số lệnh làm việc với dữ liệu danh sách."],
        ["In Lesson 22 we learned how to create a list and add elements with append. Today we learn more list commands.", "Ở Bài 22 ta đã biết tạo danh sách và thêm phần tử bằng append. Hôm nay ta học thêm các lệnh khác."]
      ],
      lenh: [
        ["Open your textbooks to page 115, please.", "Các em mở sách trang 115."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["list", "/lɪst/", "danh sách"], ["command", "/kəˈmɑːnd/", "lệnh"], ["data", "/ˈdeɪtə/", "dữ liệu"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we traverse a list with the in operator: we visit each element one by one.", "Thứ nhất, duyệt danh sách bằng toán tử in: đi qua từng phần tử một."],
        ["Second, we learn some common list commands: append, insert, remove and clear.", "Thứ hai, ta học một số lệnh thường dùng: append, insert, remove và clear."]
      ],
      hoiGV: [["Who can read the objectives aloud?", "Em nào đọc to mục tiêu?", "Traverse a list with the in operator; some common commands for the list data type."]],
      tu: [["traverse", "/trəˈvɜːs/", "duyệt"], ["operator", "/ˈɒpəreɪtə(r)/", "toán tử"], ["element", "/ˈelɪmənt/", "phần tử"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "INSERT",
          hang: [
            { dap: "LIST", vt: 1, goiY: { vi: "Kiểu dữ liệu danh sách trong Python, ví dụ [1, 2, 3].", en: "The Python data type for a sequence like [1, 2, 3]." } },
            { dap: "RANGE", vt: 2, goiY: { vi: "Lệnh tạo vùng giá trị cho vòng lặp for, ví dụ …(10).", en: "The command that creates a range of values for a for loop, as in …(10)." } },
            { dap: "FALSE", vt: 3, goiY: { vi: "Giá trị lôgic “sai”, ví dụ kết quả của 3 > 5.", en: "The Boolean value that means “wrong”, for example the result of 3 > 5." } },
            { dap: "ELEMENT", vt: 0, goiY: { vi: "Mỗi giá trị trong danh sách được gọi là một …", en: "Each value in a list is called an …" } },
            { dap: "PRINT", vt: 1, goiY: { vi: "Lệnh đưa thông tin ra màn hình.", en: "The command that shows information on the screen." } },
            { dap: "INT", vt: 2, goiY: { vi: "Hàm chuyển xâu “15” thành số nguyên 15.", en: "The function that turns the string “15” into the integer 15." } }
          ],
          loiKet: { vi: "INSERT – chèn! Hôm nay ta học lệnh insert và các lệnh khác làm việc với danh sách.", en: "INSERT! Today we learn insert and other commands for working with lists." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lessons 16 to 22: data types, range, print and lists.", "Các hàng ngang là từ của Bài 16 đến Bài 22: kiểu dữ liệu, range, print và danh sách."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "E-L-E-M-E-N-T…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "INSERT – to put something into a place (chèn)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại Bài 16–22 (list, range, False, phần tử, print, int) và dẫn vào bài: từ khóa INSERT (chèn). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ---- Thêm: khởi động SGK ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: Python có lệnh nào…?", en: "Warm-up: Which Python command…?" },
      khoi: [
        { p: { vi: "Bài trước ta đã dùng append để thêm phần tử vào cuối danh sách. Vậy Python có lệnh nào để:", en: "Last lesson we used append to add an element to the end of a list. Which Python command can:" } },
        { ds: [
          { vi: "Xóa nhanh một danh sách?", en: "Delete a whole list quickly?" },
          { vi: "Chèn thêm phần tử vào đầu hay giữa danh sách?", en: "Insert an element at the start or in the middle of a list?" },
          { vi: "Kiểm tra một phần tử có nằm trong một danh sách không?", en: "Check if an element is in a list?" }
        ] }
      ],
      giang: [
        ["Imagine our class list. A new student joins: we add the name at the end with append.", "Hãy tưởng tượng danh sách lớp. Có bạn mới vào lớp: ta thêm tên vào cuối bằng append."],
        ["But how do we put a name in the middle, delete a name, or check if a name is in the list?", "Nhưng làm sao chèn một tên vào giữa, xóa một tên, hay kiểm tra một tên có trong danh sách không?"],
        ["Today we find the answers.", "Hôm nay chúng ta sẽ tìm câu trả lời."]
      ],
      hoiGV: [
        ["Which command adds an element to the end of a list?", "Lệnh nào thêm phần tử vào cuối danh sách?", "append (A.append(x))."],
        ["Can you guess a command to delete a whole list?", "Em đoán lệnh nào xóa toàn bộ danh sách?", "clear() – we will see it today (sẽ học hôm nay)."]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["insert", "/ɪnˈsɜːt/", "chèn"], ["delete", "/dɪˈliːt/", "xóa"], ["append", "/əˈpend/", "thêm vào cuối"]],
      meo: "Đây là phần Khởi động của SGK (tr. 115). Đáp án: xóa nhanh A.clear(); chèn A.insert(k, x); kiểm tra x in A."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: traversing a list with the in operator. Part two: some commands for working with lists.", "Phần 1: duyệt danh sách với toán tử in. Phần 2: một số lệnh làm việc với danh sách."]
      ],
      tu: [["in operator", "/ɪn ˈɒpəreɪtə(r)/", "toán tử in"]]
    },

    /* ===== 4. Toán tử in (video) ===== */
    {
      ppt: 4, tieu: { vi: "Kiểm tra phần tử bằng toán tử in (làm mẫu)", en: "Checking an element with in (demo)" },
      giang: [
        ["The in operator checks if a value is in a list. The syntax is: value in list.", "Toán tử in kiểm tra một giá trị có nằm trong danh sách không. Cú pháp: <giá trị> in <danh sách>."],
        ["A is the list 1, 2, 3, 4, 5. 2 in A gives True, because 2 is in A.", "A là danh sách 1, 2, 3, 4, 5. 2 in A cho True vì 2 có trong A."],
        ["10 in A gives False, because 10 is not in A. Let's see it in Python.", "10 in A cho False vì 10 không có trong A. Cùng xem kết quả trong Python."]
      ],
      hoiGV: [
        ["What does 5 in A give?", "5 in A cho kết quả gì?", "True"],
        ["What does 0 in A give?", "0 in A cho kết quả gì?", "False"],
        ["What kind of value does in return?", "Toán tử in trả lại giá trị kiểu gì?", "A Boolean value: True or False (giá trị lôgic)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."], ["Click the play button.", "Bấm nút phát."]],
      tu: [["value", "/ˈvæljuː/", "giá trị"], ["check", "/tʃek/", "kiểm tra"], ["Boolean", "/ˈbuːliən/", "kiểu lôgic"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 5. Duyệt danh sách với in ===== */
    {
      ppt: 5, tieu: { vi: "Duyệt từng phần tử với for … in", en: "Visiting each element with for … in" },
      giang: [
        ["We can also use in with for to visit each element of a list.", "Ta cũng dùng in cùng với for để duyệt từng phần tử của danh sách."],
        ["for k in A: k takes the values 10, 11, 12, 13, 14, 15, one by one. We don't need range.", "for k in A: k lần lượt nhận 10, 11, 12, 13, 14, 15. Không cần dùng range."],
        ["Compare with for k in range(6): here k is the index 0 to 5, and we print A[k].", "So sánh với for k in range(6): ở đây k là chỉ số từ 0 đến 5, và ta in A[k]."],
        ["Both loops print the same line: 10 11 12 13 14 15.", "Hai vòng lặp in ra cùng một kết quả: 10 11 12 13 14 15."]
      ],
      hoiGV: [
        ["In for k in A, what is k: an index or an element?", "Trong for k in A, k là chỉ số hay phần tử?", "An element (phần tử): 10, 11, …, 15."],
        ["In for k in range(6), what is k?", "Trong for k in range(6), k là gì?", "An index (chỉ số): 0, 1, …, 5."],
        ["Which way is shorter?", "Cách nào ngắn gọn hơn?", "for k in A (không cần range)."]
      ],
      tu: [["index", "/ˈɪndeks/", "chỉ số"], ["one by one", "/wʌn baɪ wʌn/", "lần lượt từng cái"], ["keyword", "/ˈkiːwɜːd/", "từ khóa"]],
      meo: "Đã sửa trên trang web: dấu nháy cong trong end=“ “ (slide 5 và 6) thành dấu nháy thẳng end=\" \" (gõ nguyên dấu nháy cong vào Python sẽ báo SyntaxError). Nhấn mạnh hai vai trò của in: “Toán tử in” (kiểm tra, cho True/False) và “Từ khóa in” trong for (lấy lần lượt từng phần tử)."
    },

    /* ===== 6. Video duyệt danh sách ===== */
    {
      ppt: 6, tieu: { vi: "Chạy hai cách duyệt (làm mẫu)", en: "Running both loops (demo)" },
      giang: [
        ["Watch me on the computer. Both loops are run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chạy hai vòng lặp trong Python IDLE."],
        ["Check that they print the same result.", "Kiểm tra xem hai cách có in ra cùng kết quả không."]
      ],
      hoiGV: [["Do the two loops print the same numbers?", "Hai vòng lặp có in ra cùng các số không?", "Yes: 10 11 12 13 14 15."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: toán tử in và for … in", en: "Try it: the in operator and for … in" },
      khoi: [
        { p: { vi: "Đoán kết quả trước, rồi bấm ▶ Chạy để kiểm tra.", en: "Guess the result first, then click ▶ Chạy (Run) to check." } },
        { cot: [
          [{ py: "A = [1, 2, 3, 4, 5]\nprint(2 in A)\nprint(10 in A)\nB = [\"0\", \"1\", \"01\", \"10\"]\nprint(1 in B)\nprint(\"01\" in B)" }],
          [{ py: "A = [10, 11, 12, 13, 14, 15]\nfor k in A:\n    print(k, end=\" \")\nprint()\nfor k in range(len(A)):\n    print(A[k], end=\" \")" }]
        ] }
      ],
      giang: [
        ["The left cell answers the textbook question: 1 in B is False, but the string \"01\" in B is True.", "Ô trái trả lời câu hỏi SGK: 1 in B là False, còn xâu \"01\" in B là True."],
        ["Why? B contains strings, not numbers. The number 1 is not the string \"1\".", "Vì sao? B chứa các xâu, không chứa số. Số 1 khác xâu \"1\"."],
        ["The right cell shows both ways to visit a list.", "Ô phải cho thấy hai cách duyệt danh sách."]
      ],
      hoiGV: [
        ["What does \"1\" in B give?", "\"1\" in B cho kết quả gì?", "True – \"1\" is a string in B (là xâu có trong B)."],
        ["Why do we write range(len(A)) instead of range(6)?", "Vì sao viết range(len(A)) thay cho range(6)?", "It works for a list of any length (đúng với danh sách có độ dài bất kì)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      tu: [["string", "/strɪŋ/", "xâu kí tự"], ["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Cho A = [3, 6, 9]. Biểu thức 6 in A cho kết quả gì?", en: "A = [3, 6, 9]. What does 6 in A give?" },
          chon: [{ vi: "True", en: "True" }, { vi: "False", en: "False" }, { vi: "1", en: "1" }, { vi: "Báo lỗi", en: "An error" }],
          dung: 0,
          giai: { vi: "6 có trong A nên kết quả là True.", en: "6 is in A, so the result is True." }
        } },
        { ma: "A = [2, 4, 6]\nS = 0\nfor k in A:\n    S = S + k\nprint(S)" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "3", en: "3" }, { vi: "6", en: "6" }, { vi: "12", en: "12" }, { vi: "0", en: "0" }],
          dung: 2,
          giai: { vi: "k lần lượt nhận 2, 4, 6 (các phần tử, không phải chỉ số) nên S = 2 + 4 + 6 = 12.", en: "k takes the elements 2, 4, 6 (not the indexes), so S = 2 + 4 + 6 = 12." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 7. Trả lời câu hỏi phần 1 ===== */
    {
      ppt: 7, tieu: { vi: "Câu hỏi phần 1 (đáp án)", en: "Part 1 questions (answers)" },
      giang: [
        ["Question 1: A is the list of strings \"0\", \"1\", \"01\", \"10\".", "Câu 1: A là danh sách các xâu \"0\", \"1\", \"01\", \"10\"."],
        ["1 in A is False, because 1 is a number and A only has strings. \"01\" in A is True.", "1 in A là False vì 1 là số còn A chỉ chứa xâu. \"01\" in A là True."],
        ["Question 2: in for i in range(10), the keyword in makes i take the values 0 to 9, one by one.", "Câu 2: trong for i in range(10), từ khóa in cho i lần lượt nhận các giá trị từ 0 đến 9."]
      ],
      hoiGV: [
        ["Why is 1 in A False?", "Vì sao 1 in A là False?", "Because 1 is an integer, but A contains strings (1 là số nguyên, A chứa xâu)."],
        ["How many values does i take?", "i nhận bao nhiêu giá trị?", "Ten values: 0, 1, …, 9 (mười giá trị)."]
      ],
      tu: [["take a value", "/teɪk ə ˈvæljuː/", "nhận giá trị"]],
      meo: "Đáp án khớp SGK (tr. 116). Đã sửa trên trang web: xâu “01” (dấu nháy cong) thành \"01\" (dấu nháy thẳng như khi viết trong Python)."
    },

    /* ===== 8. Chuyển sang phần 2 ===== */
    {
      ppt: 8, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: some commands for working with lists.", "Bây giờ chúng ta chuyển sang phần 2: một số lệnh làm việc với danh sách."]]
    },

    /* ===== 9. Các lệnh append, clear, remove, insert ===== */
    {
      ppt: 9, tieu: { vi: "Các lệnh append, clear, remove, insert", en: "append, clear, remove and insert" },
      giang: [
        ["A is the list 10, 11, 12, 13, 14. A.append(15) adds 15 to the end.", "A là danh sách 10, 11, 12, 13, 14. A.append(15) thêm 15 vào cuối."],
        ["A.clear() deletes everything: A becomes an empty list.", "A.clear() xóa toàn bộ: A trở thành danh sách rỗng."],
        ["A.remove(11) deletes the element with the value 11. The elements after it move left.", "A.remove(11) xóa phần tử có giá trị 11. Các phần tử phía sau dồn sang trái."],
        ["A.insert(2, 5) inserts the value 5 at index 2. The elements from index 2 move right.", "A.insert(2, 5) chèn giá trị 5 vào chỉ số 2. Các phần tử từ chỉ số 2 dịch sang phải."]
      ],
      hoiGV: [
        ["In A.insert(2, 5), what is 2 and what is 5?", "Trong A.insert(2, 5), 2 là gì, 5 là gì?", "2 is the position (index), 5 is the value (2 là vị trí, 5 là giá trị)."],
        ["Does remove(11) take an index or a value?", "remove(11) nhận chỉ số hay giá trị?", "A value (giá trị)."],
        ["After A.clear(), what is A?", "Sau A.clear(), A là gì?", "An empty list [] (danh sách rỗng)."]
      ],
      tu: [["append", "/əˈpend/", "thêm vào cuối"], ["insert", "/ɪnˈsɜːt/", "chèn"], ["remove", "/rɪˈmuːv/", "xóa (theo giá trị)"], ["clear", "/klɪə(r)/", "xóa sạch"], ["position", "/pəˈzɪʃn/", "vị trí"]],
      meo: "Hình minh họa trên slide cho kết quả sau append(15), remove(11), insert(2,5): 10 12 5 13 14 15 – tức là KHÔNG thực hiện clear() (nếu clear() thì danh sách đã rỗng). Nên nói rõ với học sinh: clear() được minh họa riêng, không nằm trong chuỗi lệnh này. Lưu ý thêm (SGK tr. 116): remove(x) chỉ xóa phần tử ĐẦU TIÊN có giá trị x và báo lỗi ValueError nếu x không có trong danh sách."
    },

    /* ===== 10. Video các lệnh ===== */
    {
      ppt: 10, tieu: { vi: "Chạy các lệnh danh sách (làm mẫu)", en: "Running the list commands (demo)" },
      giang: [
        ["Watch me on the computer. Each command is run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: từng lệnh được chạy trong Python IDLE."],
        ["After each command, look at the new list.", "Sau mỗi lệnh, quan sát danh sách mới."]
      ],
      hoiGV: [["What happens if we remove a value that is not in the list?", "Nếu xóa một giá trị không có trong danh sách thì sao?", "Python gives an error: ValueError (báo lỗi)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: các lệnh với danh sách", en: "Try it: list commands" },
      khoi: [
        { p: { vi: "Đoán danh sách sau mỗi lệnh, rồi bấm ▶ Chạy. Ô bên phải cố ý có một lệnh gây lỗi ở cuối.", en: "Guess the list after each command, then click ▶ Chạy (Run). The right cell has an error on purpose at the end." } },
        { cot: [
          [{ py: "A = [10, 11, 12, 13, 14]\nA.append(15)\nprint(A)\nA.remove(11)\nprint(A)\nA.insert(2, 5)\nprint(A)\nA.clear()\nprint(A)" }],
          [{ py: "A = [1, 2, 3, 2]\nA.remove(2)\nprint(A)\nB = []\nB.insert(-10, 1)\nB.insert(100, 2)\nprint(B)\nA.remove(10)" }]
        ] }
      ],
      giang: [
        ["In the right cell, remove(2) deletes only the first 2. The list becomes 1, 3, 2.", "Ở ô phải, remove(2) chỉ xóa số 2 đầu tiên. Danh sách thành 1, 3, 2."],
        ["insert with an index out of range still works: −10 puts 1 at the start, 100 puts 2 at the end.", "insert với chỉ số ngoài phạm vi vẫn chạy: −10 chèn 1 vào đầu, 100 chèn 2 vào cuối."],
        ["remove(10) gives ValueError, because 10 is not in the list.", "remove(10) báo lỗi ValueError vì 10 không có trong danh sách."]
      ],
      hoiGV: [
        ["How can we avoid this error?", "Làm thế nào để tránh lỗi này?", "Check first: if 10 in A: A.remove(10) (kiểm tra trước bằng in)."],
        ["After A.insert(2, 5), what is A[2]?", "Sau A.insert(2, 5), A[2] bằng bao nhiêu?", "5"]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      tu: [["error", "/ˈerə(r)/", "lỗi"], ["out of range", "/aʊt əv reɪndʒ/", "ngoài phạm vi"]],
      meo: "Kết quả ô trái: [10, 11, 12, 13, 14, 15] → [10, 12, 13, 14, 15] → [10, 12, 5, 13, 14, 15] → []. SGK (tr. 116) nói “nếu k < 0 thì chèn vào đầu” – chỉ đúng khi k ≤ −len(A); ví dụ A = [1, 2, 3], A.insert(-1, 9) cho [1, 2, 9, 3]. Không cần đi sâu với học sinh."
    },

    /* ===== 11. Bảng tổng hợp ===== */
    {
      ppt: 11, tieu: { vi: "Bảng tổng hợp các lệnh", en: "Summary table of list commands" },
      giang: [
        ["Here is the summary table from the textbook.", "Đây là bảng tổng hợp trong SGK."],
        ["append adds to the end, insert puts x at position k, clear deletes everything, remove deletes the value x.", "append thêm vào cuối, insert chèn x vào vị trí k, clear xóa toàn bộ, remove xóa giá trị x."],
        ["We can also delete by index with del A[k], which we learned in Lesson 22.", "Ta cũng xóa theo chỉ số bằng del A[k] đã học ở Bài 22."]
      ],
      hoiGV: [
        ["What is the difference between A.remove(x) and del A[k]?", "A.remove(x) và del A[k] khác nhau thế nào?", "remove deletes by value; del deletes by index (remove xóa theo giá trị, del xóa theo chỉ số)."],
        ["Which command is the same as A.append(x)?", "Lệnh nào tương đương A.append(x)?", "A.insert(len(A), x)."]
      ],
      lenh: [["Copy the table into your notebook.", "Các em chép bảng vào vở."]],
      tu: [["summary", "/ˈsʌməri/", "tổng hợp, tóm tắt"], ["delete by index", "/dɪˈliːt baɪ ˈɪndeks/", "xóa theo chỉ số"]],
      meo: "Đã sửa trên trang web: “= del A[k]” cạnh dòng A.remove(x) thành “≈ del A[k]”. Hai lệnh KHÔNG hoàn toàn giống nhau: remove(x) nhận GIÁ TRỊ x và xóa phần tử đầu tiên bằng x; del A[k] nhận CHỈ SỐ k. Chúng chỉ cho cùng kết quả khi A[k] là lần xuất hiện đầu tiên của giá trị đó (ví dụ A = [5, 7, 5]: del A[2] cho [5, 7], còn A.remove(A[2]) = A.remove(5) cho [7, 5])."
    },

    /* ===== 12. Trả lời câu hỏi phần 2 ===== */
    {
      ppt: 12, tieu: { vi: "Câu hỏi phần 2 (đáp án)", en: "Part 2 questions (answers)" },
      giang: [
        ["Question 1: when do A.append(1) and A.insert(0, 1) do the same thing? When A is an empty list.", "Câu 1: khi nào A.append(1) và A.insert(0, 1) giống nhau? Khi A là danh sách rỗng."],
        ["Question 2: A changes from 1, 4, 10, 0 to 1, 4, 10, 5, 0. The number 5 is now at index 3.", "Câu 2: A đổi từ 1, 4, 10, 0 thành 1, 4, 10, 5, 0. Số 5 nằm ở chỉ số 3."],
        ["So the command is A.insert(3, 5).", "Vậy lệnh đã dùng là A.insert(3, 5)."]
      ],
      hoiGV: [
        ["If A = [7], are A.append(1) and A.insert(0, 1) the same?", "Nếu A = [7], A.append(1) và A.insert(0, 1) có giống nhau không?", "No: [7, 1] and [1, 7] (không giống)."],
        ["Which command gives 1, 4, 10, 0, 5?", "Lệnh nào cho 1, 4, 10, 0, 5?", "A.append(5) or A.insert(4, 5)."]
      ],
      meo: "Đáp án khớp SGK (tr. 117)."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "A = [1, 2, 3]. Sau lệnh A.insert(1, 9), A là?", en: "A = [1, 2, 3]. After A.insert(1, 9), what is A?" },
          chon: [{ vi: "[9, 1, 2, 3]", en: "[9, 1, 2, 3]" }, { vi: "[1, 9, 2, 3]", en: "[1, 9, 2, 3]" }, { vi: "[1, 2, 9, 3]", en: "[1, 2, 9, 3]" }, { vi: "[1, 9, 3]", en: "[1, 9, 3]" }],
          dung: 1,
          giai: { vi: "Chèn 9 vào chỉ số 1, các phần tử từ chỉ số 1 dịch sang phải.", en: "9 goes to index 1 and the elements from index 1 move right." }
        } },
        { hoi: {
          cau: { vi: "A = [4, 5, 4, 6]. Sau lệnh A.remove(4), A là?", en: "A = [4, 5, 4, 6]. After A.remove(4), what is A?" },
          chon: [{ vi: "[5, 6]", en: "[5, 6]" }, { vi: "[4, 5, 6]", en: "[4, 5, 6]" }, { vi: "[5, 4, 6]", en: "[5, 4, 6]" }, { vi: "[4, 5, 4]", en: "[4, 5, 4]" }],
          dung: 2,
          giai: { vi: "remove xóa phần tử ĐẦU TIÊN có giá trị 4.", en: "remove deletes only the FIRST element with the value 4." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 13. Thực hành ===== */
    {
      ppt: 13, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [
        ["Now it's time for hands-on practice. Turn on your computers and open Python IDLE.", "Bây giờ là phần thực hành. Các em bật máy và mở Python IDLE."],
        ["We have three tasks with lists.", "Chúng ta có ba nhiệm vụ với danh sách."]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Open a new file: File, New File.", "Mở tệp mới: File, New File."]],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 14. Nhiệm vụ 1 ===== */
    {
      ppt: 14, tieu: { vi: "Nhiệm vụ 1: in danh sách lớp theo thứ tự ngược", en: "Task 1: print the class list in reverse order" },
      giang: [
        ["Task 1: enter n, then enter n student names, and print them in the reverse order.", "Nhiệm vụ 1: nhập n, nhập n tên học sinh, rồi in ra theo thứ tự ngược lại."],
        ["If we use append, the names stay in the same order as we enter them.", "Nếu dùng append, các tên giữ nguyên thứ tự đã nhập."],
        ["So we change append to insert(0, name): each new name goes to the start of the list.", "Vì vậy ta đổi append thành insert(0, name): mỗi tên mới được chèn vào đầu danh sách."]
      ],
      hoiGV: [
        ["We enter An, Bình, Chi. What is dsLop after insert(0, name)?", "Nhập An, Bình, Chi. Sau insert(0, name), dsLop là gì?", "[\"Chi\", \"Bình\", \"An\"]"],
        ["Why do we write str(i+1)?", "Vì sao viết str(i+1)?", "To join a number to a string (đổi số thành xâu để nối); i starts at 0, so i+1 starts at 1."]
      ],
      lenh: [["Type the program and save it as Bai23_1.py.", "Gõ chương trình và lưu với tên Bai23_1.py."], ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      tu: [["reverse order", "/rɪˈvɜːs ˈɔːdə(r)/", "thứ tự ngược lại"], ["full name", "/fʊl neɪm/", "họ tên"]],
      meo: "Đã sửa trên trang web: dấu nháy cong (“ ”) trong các lệnh input thành dấu nháy thẳng \" \" (PowerPoint tự đổi; chép nguyên vào Python sẽ báo lỗi). Bước 4 chỉ cần thay dsLop.append(name) bằng dsLop.insert(0,name) – đúng như SGK."
    },

    /* ===== 15. Mã Nhiệm vụ 1 (SGK) ===== */
    {
      ppt: 15, tieu: { vi: "Nhiệm vụ 1: chương trình SGK", en: "Task 1: the textbook program" },
      giang: [
        ["Here is the full program from the textbook.", "Đây là chương trình đầy đủ trong SGK."],
        ["The second loop, for name in dsLop, uses in to print each name on one line.", "Vòng lặp thứ hai, for name in dsLop, dùng in để in mỗi tên trên một dòng."]
      ],
      hoiGV: [["Which line makes the order reversed?", "Dòng nào làm cho thứ tự bị đảo ngược?", "dsLop.insert(0,name)"]],
      lenh: [["Type the program carefully. Check the indentation.", "Gõ chương trình cẩn thận. Kiểm tra thụt lề."]]
    },

    /* ===== 16. Video Nhiệm vụ 1 ===== */
    {
      ppt: 16, tieu: { vi: "Nhiệm vụ 1 (làm mẫu)", en: "Task 1 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Task 1 is typed, saved and run.", "Các em xem thầy/cô làm mẫu trên máy: chương trình Nhiệm vụ 1 được gõ, lưu và chạy."],
        ["Look: the last name entered is printed first.", "Chú ý: tên nhập sau cùng được in ra đầu tiên."]
      ],
      hoiGV: [["Which name is printed first?", "Tên nào được in ra đầu tiên?", "The last name entered (tên nhập cuối cùng)."]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy Nhiệm vụ 1 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thực hành chạy ngay: Nhiệm vụ 1", en: "Practice: run Task 1 on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy tại đây. Ô “Dữ liệu vào”: dòng đầu là n, các dòng sau là tên học sinh.", en: "No Python on the computer? Run it here. In the input box, the first line is n and the next lines are the names." } },
        { py: "dsLop = []\nn = int(input(\"Nhập số học sinh trong lớp: \"))\nfor i in range(n):\n    name = input(\"Nhập họ tên học sinh thứ \" + str(i+1) + \": \")\n    dsLop.insert(0, name)\nprint(\"Danh sách học sinh đã nhập:\")\nfor name in dsLop:\n    print(name)", vao: "3\nAn\nBình\nChi" }
      ],
      giang: [
        ["Run the program. The names are printed: Chi, Bình, An.", "Chạy chương trình. Các tên được in ra: Chi, Bình, An."],
        ["Now change insert(0, name) back to append(name) and run it again.", "Bây giờ đổi insert(0, name) lại thành append(name) rồi chạy lại."]
      ],
      hoiGV: [["With append, what is the order?", "Với append, thứ tự là gì?", "An, Bình, Chi – the same order as we entered (giống thứ tự nhập)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      tu: [["input", "/ˈɪnpʊt/", "dữ liệu vào"]]
    },

    /* ===== 17. Nhiệm vụ 2 ===== */
    {
      ppt: 17, tieu: { vi: "Nhiệm vụ 2: xóa các phần tử âm", en: "Task 2: delete the negative elements" },
      giang: [
        ["Task 2: delete all the elements less than 0 from the list A.", "Nhiệm vụ 2: xóa các phần tử nhỏ hơn 0 khỏi danh sách A."],
        ["We use a while loop with an index i. If A[i] is negative, we remove it.", "Ta dùng vòng lặp while với chỉ số i. Nếu A[i] âm, ta xóa nó."],
        ["Important: after a removal, we do NOT increase i, because the next element moves into position i.", "Quan trọng: sau khi xóa, KHÔNG tăng i, vì phần tử tiếp theo đã dồn lên vị trí i."],
        ["Only when A[i] is not negative do we write i = i + 1. That is the else part.", "Chỉ khi A[i] không âm mới tăng i = i + 1. Đó là phần else."]
      ],
      hoiGV: [
        ["Why do we use while, not for?", "Vì sao dùng while chứ không dùng for?", "Because the length of A changes when we remove elements (độ dài A thay đổi khi xóa)."],
        ["What is A at the end?", "Cuối cùng A là gì?", "[0, 1, 5, 9, 55]"],
        ["What happens if we always write i = i + 1?", "Nếu luôn tăng i = i + 1 thì sao?", "-10 is skipped, so the result is wrong: [0, 1, -10, 5, 9, 55] (bỏ sót phần tử)."]
      ],
      lenh: [["Save it as Bai23_2.py.", "Lưu thành Bai23_2.py."]],
      tu: [["negative", "/ˈneɡətɪv/", "âm"], ["less than", "/les ðæn/", "nhỏ hơn"], ["skip", "/skɪp/", "bỏ qua"]],
      meo: "Đã sửa trên trang web (sơ đồ các bước bên trái, cho khớp mã SGK ở ảnh bên phải): “while i < len(A)” → “while i < len(A):” (thêm dấu hai chấm) và “i=i+1” → “else: i=i+1” (chỉ tăng i khi KHÔNG xóa). Nếu luôn tăng i sẽ bỏ sót: kết quả là [0, 1, -10, 5, 9, 55] (số -10 dồn lên đúng chỗ vừa xóa nên bị bỏ qua) – có thể hỏi học sinh vì sao cần else."
    },

    /* ===== 18. Video Nhiệm vụ 2 ===== */
    {
      ppt: 18, tieu: { vi: "Nhiệm vụ 2 (làm mẫu)", en: "Task 2 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Task 2 is run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình Nhiệm vụ 2 trong Python IDLE."],
        ["Check the result: 0, 1, 5, 9, 55.", "Kiểm tra kết quả: 0, 1, 5, 9, 55."]
      ],
      hoiGV: [["How many elements are removed?", "Có bao nhiêu phần tử bị xóa?", "Three: -3, -10, -20 (ba phần tử)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 19. Nhiệm vụ 3 ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 3: tìm mẫu 1, 2, 3", en: "Task 3: find the pattern 1, 2, 3" },
      giang: [
        ["Task 3: find the first position where three consecutive terms are 1, 2, 3.", "Nhiệm vụ 3: tìm vị trí đầu tiên mà ba số hạng liên tiếp là 1, 2, 3."],
        ["The pattern is p = [1, 2, 3]. At position i, we compare A[i], A[i+1] and A[i+2] with p.", "Mẫu là p = [1, 2, 3]. Tại vị trí i, so sánh A[i], A[i+1], A[i+2] với p."],
        ["pkq starts at −1, which means “not found yet”. When we find the pattern, pkq = i and the loop stops.", "pkq bắt đầu bằng −1, nghĩa là “chưa tìm thấy”. Khi tìm thấy, pkq = i và vòng lặp dừng."]
      ],
      hoiGV: [
        ["What does pkq = −1 mean?", "pkq = −1 nghĩa là gì?", "The pattern is not found yet (chưa tìm thấy)."],
        ["Where is the first pattern 1, 2, 3 in A?", "Mẫu 1, 2, 3 đầu tiên trong A ở vị trí nào?", "At index 3 (chỉ số 3)."],
        ["Why does the loop stop when pkq is not −1?", "Vì sao vòng lặp dừng khi pkq khác −1?", "Because we only need the first position (chỉ cần vị trí đầu tiên)."]
      ],
      tu: [["pattern", "/ˈpætn/", "mẫu"], ["consecutive", "/kənˈsekjətɪv/", "liên tiếp"], ["position", "/pəˈzɪʃn/", "vị trí"], ["found", "/faʊnd/", "tìm thấy"]],
      meo: "Đã sửa trên trang web (sơ đồ các bước): (1) “i=0,” → “i=0” (dấu phẩy thừa làm i thành bộ (0,)); (2) “while i < len(A)-3 and pkq=-1:” → “while i <= len(A)-3 and pkq==-1:” (so sánh phải dùng ==; dùng <= để không bỏ sót vị trí cuối i = len(A) - 3); (3) dòng “lệnh tìm vị trí 3 số hạng liên tiếp” ghi thêm “(kèm else: i=i+1)” – không tăng i thì vòng lặp chạy mãi khi chưa khớp; (4) print(“Không tìm thấy”) dùng dấu nháy thẳng. Lưu ý: SGK (và ảnh mã SGK ở slide 20, là hình nên không sửa được) vẫn ghi i < len(A) - 3: với A = [0, 1, 2, 3] chương trình SGK báo không tìm thấy. Với dãy A cho sẵn vẫn ra vị trí 3."
    },

    /* ===== 20. Mã Nhiệm vụ 3 (SGK) ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 3: chương trình SGK", en: "Task 3: the textbook program" },
      giang: [
        ["Here is the full program from the textbook.", "Đây là chương trình đầy đủ trong SGK."],
        ["Look at the else part: i increases only when the pattern is not found at i.", "Chú ý phần else: i chỉ tăng khi tại i chưa khớp mẫu."],
        ["Type it, run it and check the result: the pattern is found at position 3.", "Gõ, chạy và kiểm tra kết quả: tìm thấy mẫu tại vị trí 3."]
      ],
      hoiGV: [
        ["What do we use to join the three conditions?", "Ta dùng gì để nối ba điều kiện?", "and"],
        ["The textbook says: check the correctness. Try A = [0, 1, 2, 3]. What happens?", "SGK yêu cầu kiểm tra tính đúng. Thử A = [0, 1, 2, 3]. Kết quả thế nào?", "It says not found – a bug! Fix: i <= len(A) - 3 (lỗi, sửa thành <=)."]
      ],
      lenh: [["Save it as Bai23_3.py.", "Lưu thành Bai23_3.py."]],
      tu: [["correctness", "/kəˈrektnəs/", "tính đúng đắn"], ["bug", "/bʌɡ/", "lỗi chương trình"]],
      meo: "Slide này là ảnh chụp mã SGK nên trang web không sửa được: mã SGK chạy đúng với dãy A cho sẵn nhưng điều kiện i < len(A) - 3 (slide 19 đã sửa thành <=) bỏ sót vị trí cuối cùng có thể khớp. Đây là dịp tốt để học sinh “kiểm tra tính đúng đắn” như SGK yêu cầu: thử A = [0, 1, 2, 3]."
    },

    /* ===== 21. Video Nhiệm vụ 3 ===== */
    {
      ppt: 21, tieu: { vi: "Nhiệm vụ 3 (làm mẫu)", en: "Task 3 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Task 3 is run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình Nhiệm vụ 3 trong Python IDLE."],
        ["The result: the pattern 1, 2, 3 is found at position 3.", "Kết quả: tìm thấy mẫu 1, 2, 3 tại vị trí 3."]
      ],
      hoiGV: [["There is a second pattern 1, 2, 3 in A. Why is it not printed?", "Trong A còn một mẫu 1, 2, 3 nữa. Vì sao không in ra?", "The loop stops at the first one (vòng lặp dừng ở mẫu đầu tiên)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy Nhiệm vụ 2, 3 ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thực hành chạy ngay: Nhiệm vụ 2 và 3", en: "Practice: run Tasks 2 and 3 on the web" },
      khoi: [
        { p: { vi: "Chạy hai chương trình. Sau đó ở ô phải, đổi A thành [0, 1, 2, 3] và chạy lại – có lỗi không?", en: "Run both programs. Then in the right cell, change A to [0, 1, 2, 3] and run again – is there a bug?" } },
        { cot: [
          [{ py: "A = [0, 1, -3, -10, 5, 9, -20, 55]\ni = 0\nwhile i < len(A):\n    if A[i] < 0:\n        A.remove(A[i])\n    else:\n        i = i + 1\nprint(A)" }],
          [{ py: "A = [0,4,0,1,2,3,8,9,0,1,2,3,17,-16,0,1,2]\np = [1,2,3]\npkq = -1\ni = 0\nwhile i < len(A) - 3 and pkq == -1:\n    if A[i] == p[0] and A[i+1] == p[1] and A[i+2] == p[2]:\n        pkq = i\n    else:\n        i = i + 1\nif pkq >= 0:\n    print(\"Tìm thấy mẫu\", p, \"tại vị trí\", pkq)\nelse:\n    print(\"Không tìm thấy mẫu\", p)" }]
        ] }
      ],
      giang: [
        ["The left cell prints 0, 1, 5, 9, 55. The right cell finds the pattern at position 3.", "Ô trái in 0, 1, 5, 9, 55. Ô phải tìm thấy mẫu tại vị trí 3."],
        ["With A = [0, 1, 2, 3] the pattern is at position 1, but the program says not found. Let's fix it.", "Với A = [0, 1, 2, 3], mẫu ở vị trí 1 nhưng chương trình báo không tìm thấy. Cùng sửa lỗi."]
      ],
      hoiGV: [
        ["How do we fix the condition?", "Sửa điều kiện thế nào?", "while i <= len(A) - 3 (or i < len(A) - 2)."],
        ["In the left cell, change else: i = i + 1 to just i = i + 1 (no else). What is the result?", "Ở ô trái, bỏ else, luôn tăng i. Kết quả thế nào?", "[0, 1, -10, 5, 9, 55] – -10 is skipped (bị bỏ sót)."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      tu: [["fix", "/fɪks/", "sửa lỗi"], ["test", "/test/", "kiểm thử"]]
    },

    /* ===== 22. Luyện tập 1 ===== */
    {
      ppt: 22, tieu: { vi: "Luyện tập 1: chèn phần tử", en: "Exercise 1: inserting elements" },
      giang: [
        ["Exercise 1: A is 1, 2, 2, 3, 4, 5, 5.", "Bài 1: A là 1, 2, 2, 3, 4, 5, 5."],
        ["a) To insert 1 right after the value 1, we write A.insert(1, 1). A becomes 1, 1, 2, 2, 3, 4, 5, 5.", "a) Chèn 1 ngay sau giá trị 1: A.insert(1, 1). A thành 1, 1, 2, 2, 3, 4, 5, 5."],
        ["b) Then A.insert(4, 3) and A.insert(5, 4). A becomes 1, 1, 2, 2, 3, 4, 3, 4, 5, 5: 3 and 4 appear next to each other twice.", "b) Tiếp theo A.insert(4, 3) và A.insert(5, 4). A thành 1, 1, 2, 2, 3, 4, 3, 4, 5, 5: số 3 và 4 liền nhau hai lần."]
      ],
      hoiGV: [
        ["After part a), what is at index 4?", "Sau câu a), phần tử ở chỉ số 4 là gì?", "3"],
        ["Is there another answer for part b)?", "Câu b) còn cách nào khác không?", "Yes, e.g. A.insert(5, 3) and A.insert(6, 4) on the new list (có nhiều cách)."]
      ],
      tu: [["right after", "/raɪt ˈɑːftə(r)/", "ngay sau"], ["next to each other", "/nekst tə iːtʃ ˈʌðə(r)/", "liền nhau"]],
      meo: "Đáp án b) A.insert(4, 3), A.insert(5, 4) chỉ đúng khi làm TIẾP SAU câu a) (danh sách đã có 8 phần tử [1, 1, 2, 2, 3, 4, 5, 5]). Nếu áp dụng vào dãy gốc [1, 2, 2, 3, 4, 5, 5] thì được [1, 2, 2, 3, 3, 4, 4, 5, 5] – không có “3, 4” liền nhau hai lần. Nên nói rõ với học sinh là làm nối tiếp; nếu làm trên dãy gốc thì dùng A.insert(5, 3), A.insert(6, 4)."
    },

    /* ===== 23. Luyện tập 2 ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập 2: xóa phần tử chính giữa", en: "Exercise 2: delete the middle element(s)" },
      giang: [
        ["Exercise 2: if the length of A is odd, delete the one middle element. If it is even, delete the two middle elements.", "Bài 2: nếu số phần tử của A lẻ, xóa một phần tử chính giữa; nếu chẵn, xóa hai phần tử chính giữa."],
        ["For 9 elements, the middle index is 9 // 2 = 4, so we delete A[4], the number 5.", "Với 9 phần tử, chỉ số chính giữa là 9 // 2 = 4, nên xóa A[4] là số 5."],
        ["For 10 elements, the middle elements are A[4] and A[5]: the numbers 5 and 6.", "Với 10 phần tử, hai phần tử giữa là A[4] và A[5]: số 5 và 6."],
        ["In the else part, we first delete A[len(A)//2 − 1], then the length becomes 9, and A[len(A)//2] is now the number 6.", "Trong phần else, xóa A[len(A)//2 − 1] trước, khi đó độ dài còn 9 và A[len(A)//2] lúc này là số 6."]
      ],
      hoiGV: [
        ["What does len(A) % 2 != 0 mean?", "len(A) % 2 != 0 nghĩa là gì?", "The length is odd (số phần tử lẻ)."],
        ["After the first del, what is len(A)?", "Sau lệnh del đầu tiên, len(A) bằng bao nhiêu?", "9 – so len(A)//2 = 4 now points to 6 (lúc này chỉ vào số 6)."],
        ["What is A at the end for 1 to 10?", "Với A từ 1 đến 10, cuối cùng A là gì?", "[1, 2, 3, 4, 7, 8, 9, 10]"]
      ],
      tu: [["odd", "/ɒd/", "lẻ"], ["even", "/ˈiːvn/", "chẵn"], ["middle", "/ˈmɪdl/", "chính giữa"], ["length", "/leŋθ/", "độ dài"]],
      meo: "Chương trình trên slide ĐÚNG nhưng khó hiểu: ở phần else, lệnh del thứ hai dùng lại len(A) đã giảm 1 sau lệnh del thứ nhất, nên cùng biểu thức A[len(A)//2] lúc này trỏ tới phần tử giữa thứ hai (với 10 phần tử: xóa 5, rồi xóa 6). Cách viết dễ hiểu hơn: n = len(A) trước, rồi del A[n//2] và del A[n//2 - 1] (xóa chỉ số lớn trước). Đáp án SGK chưa nói đến del, nhưng del đã học ở Bài 22."
    },

    /* ===== 24. Video Luyện tập ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập (làm mẫu)", en: "Exercises (demo)" },
      giang: [
        ["Watch me on the computer. The exercise programs are run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình bài luyện tập trong Python IDLE."],
        ["Check the lists after each command.", "Kiểm tra danh sách sau mỗi lệnh."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "A = [1, 2, 2, 3, 4, 5, 5]\nA.insert(1, 1)\nprint(A)\nA.insert(4, 3)\nA.insert(5, 4)\nprint(A)" }],
          [{ py: "A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nn = len(A)\nif n % 2 != 0:\n    del A[n//2]\nelse:\n    del A[n//2]\n    del A[n//2 - 1]\nprint(A)" }]
        ] }
      ],
      giang: [
        ["Run the left cell to check Exercise 1. Then run the right cell for Exercise 2.", "Chạy ô trái để kiểm tra Bài 1. Rồi chạy ô phải cho Bài 2."],
        ["In the right cell, try a list with 9 elements: delete the 10.", "Ở ô phải, thử danh sách 9 phần tử: xóa số 10."]
      ],
      hoiGV: [
        ["With 9 elements, which number is deleted?", "Với 9 phần tử, số nào bị xóa?", "5 (A[4])."],
        ["Why do we delete A[n//2] before A[n//2 - 1]?", "Vì sao xóa A[n//2] trước A[n//2 - 1]?", "Deleting the bigger index first does not move the smaller one (xóa chỉ số lớn trước thì chỉ số nhỏ không bị dịch)."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      meo: "Ô phải viết theo cách “lưu n = len(A) trước” để dễ hiểu hơn slide; kết quả giống slide: [1, 2, 3, 4, 7, 8, 9, 10]."
    },

    /* ===== 25. Vận dụng 1 ===== */
    {
      ppt: 25, tieu: { vi: "Vận dụng 1: n số tự nhiên chẵn đầu tiên", en: "Application 1: the first n even natural numbers" },
      giang: [
        ["Application 1: enter n and create the list of the first n even natural numbers.", "Vận dụng 1: nhập n, tạo danh sách gồm n số tự nhiên chẵn đầu tiên."],
        ["We start with an empty list. For i from 0 to n − 1, we append i times 2.", "Bắt đầu với danh sách rỗng. Với i từ 0 đến n − 1, thêm i*2 vào cuối."],
        ["For n = 5, A is 0, 2, 4, 6, 8.", "Với n = 5, A là 0, 2, 4, 6, 8."]
      ],
      hoiGV: [
        ["What is the last element when n = 5?", "Với n = 5, phần tử cuối cùng là gì?", "8 = (5 − 1) × 2"],
        ["How do we start from 2 instead of 0?", "Muốn bắt đầu từ 2 thay vì 0 thì sửa thế nào?", "A.append((i+1)*2)."]
      ],
      tu: [["even natural number", "/ˈiːvn ˈnætʃrəl ˈnʌmbə(r)/", "số tự nhiên chẵn"], ["empty list", "/ˈempti lɪst/", "danh sách rỗng"]],
      meo: "Đã sửa trên trang web: dấu nháy cong trong lệnh input/print thành dấu nháy thẳng. Dòng “A.append(0*2)=A.append(0)” chỉ là cách giải thích (không phải lệnh Python). SGK nói “n số tự nhiên chẵn đầu tiên” – slide tính cả số 0 là hợp lí."
    },

    /* ===== 26. Video Vận dụng 1 ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng 1 (làm mẫu)", en: "Application 1 (demo)" },
      giang: [["Watch me on the computer. Compare the result with yours.", "Các em xem thầy/cô làm mẫu trên máy và so sánh kết quả với bài của mình."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 27. Vận dụng 2 ===== */
    {
      ppt: 27, tieu: { vi: "Vận dụng 2: dãy Fibonacci", en: "Application 2: the Fibonacci sequence" },
      giang: [
        ["Application 2: the Fibonacci sequence. F0 = 0, F1 = 1, and each next term is the sum of the two terms before it.", "Vận dụng 2: dãy Fibonacci. F0 = 0, F1 = 1, mỗi số hạng sau bằng tổng hai số hạng liền trước."],
        ["We start with A = [0, 1]. While i is less than n, f = A[i − 1] + A[i − 2], then we append f.", "Bắt đầu với A = [0, 1]. Khi i < n, f = A[i − 1] + A[i − 2], rồi thêm f vào cuối."],
        ["For n = 7: 0, 1, 1, 2, 3, 5, 8.", "Với n = 7: 0, 1, 1, 2, 3, 5, 8."]
      ],
      hoiGV: [
        ["What is the next Fibonacci number after 8?", "Số Fibonacci tiếp theo sau 8 là gì?", "13 (5 + 8)."],
        ["Why does i start at 2?", "Vì sao i bắt đầu từ 2?", "A[0] and A[1] are already in the list (đã có sẵn hai số đầu)."]
      ],
      tu: [["sequence", "/ˈsiːkwəns/", "dãy số"], ["term", "/tɜːm/", "số hạng"]],
      meo: "Đã sửa trên trang web: dòng “f = A[i - 1] + A[i – 2]” – dấu trừ thứ hai là dấu gạch ngang “–” (en dash, PowerPoint tự đổi; gõ nguyên vào Python sẽ báo SyntaxError) nay là dấu trừ thường “-”. Ngoài ra chương trình chỉ đúng khi n ≥ 2 (n = 1 vẫn in [0, 1]), nên câu nhập ghi “n lớn hơn 2” là hợp lí."
    },

    /* ===== 28. Video Vận dụng 2 ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng 2 (làm mẫu)", en: "Application 2 (demo)" },
      giang: [["Watch me on the computer. Enter n = 7 and check the result.", "Các em xem thầy/cô làm mẫu trên máy. Nhập n = 7 và kiểm tra kết quả."]],
      hoiGV: [["For n = 10, what is the last number?", "Với n = 10, số cuối cùng là gì?", "34"]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ py: "A = []\nn = int(input(\"Nhập số tự nhiên n: \"))\nfor i in range(n):\n    A.append(i*2)\nprint(\"Dãy số là: \", A)", vao: "5" }],
          [{ py: "A = [0, 1]\nn = int(input(\"Nhập số tự nhiên n lớn hơn 2: \"))\ni = 2\nwhile i < n:\n    f = A[i-1] + A[i-2]\n    A.append(f)\n    i = i + 1\nprint(A)", vao: "7" }]
        ] }
      ],
      giang: [
        ["Run both programs. The left cell prints 0, 2, 4, 6, 8. The right cell prints the first 7 Fibonacci numbers.", "Chạy hai chương trình. Ô trái in 0, 2, 4, 6, 8. Ô phải in 7 số Fibonacci đầu tiên."],
        ["Try n = 15 in the right cell.", "Thử n = 15 ở ô bên phải."]
      ],
      hoiGV: [["For n = 15, what is the last Fibonacci number?", "Với n = 15, số Fibonacci cuối cùng là gì?", "377"]],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]]
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python lists.\nMy loop should delete the negative numbers from\nA = [0, 1, -3, -10, 5], but -10 is still in the list.\nGive me a hint to find the mistake. Do not write the code for me." },
        { ds: [
          { vi: "Nhờ AI gợi ý chỗ sai, rồi tự sửa (ở đây: sau khi xóa không được tăng i).", en: "Ask AI for a hint, then fix it yourself (here: do not increase i after a removal)." },
          { vi: "Luôn tự chạy lại với vài danh sách khác để kiểm tra: AI có thể trả lời sai.", en: "Always run the code again with a few other lists: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân (ví dụ danh sách tên thật của lớp) vào câu hỏi.", en: "Never put personal information (like the real names in your class) in a prompt." }
        ] }
      ],
      giang: [
        ["AI can help us find mistakes in a program, but we must think and check by ourselves.", "AI giúp ta tìm lỗi trong chương trình, nhưng ta phải tự suy nghĩ và kiểm tra."],
        ["Ask AI for a hint, not for the full answer.", "Nhờ AI gợi ý, không nhờ AI làm thay."]
      ],
      hoiGV: [
        ["Why is -10 still in the list?", "Vì sao -10 vẫn còn trong danh sách?", "After -3 is removed, -10 moves to index i, but i increases, so -10 is skipped (-10 dồn lên nhưng i đã tăng nên bị bỏ qua)."],
        ["Why should we not type real student names into an AI chat?", "Vì sao không nên gõ tên thật của bạn trong lớp vào AI?", "To protect personal information (bảo vệ thông tin cá nhân)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["hint", "/hɪnt/", "gợi ý"], ["personal information", "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "thông tin cá nhân"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ. Có thể cho học sinh chạy thử lỗi ở ô Nhiệm vụ 2 (bỏ else)."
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
            ["insert", "chèn"],
            ["remove", "xóa (theo giá trị)"],
            ["append", "thêm vào cuối"],
            ["traverse", "duyệt"],
            ["empty list", "danh sách rỗng"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What is the difference between “append” and “insert”?", "“append” và “insert” khác nhau thế nào?", "append adds to the end; insert puts the element at a given position (append thêm vào cuối, insert chèn vào vị trí cho trước)."]],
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
            { cau: { vi: "A = [1, 2, 3]. Biểu thức 4 in A cho kết quả gì?", en: "A = [1, 2, 3]. What does 4 in A give?" },
              chon: ["True", "False", "4", "Lỗi"], dung: 1,
              dap: { vi: "False – 4 không có trong A.", en: "False – 4 is not in A." } },
            { cau: { vi: "A = [5, 6]. Sau A.append(7), A là?", en: "A = [5, 6]. After A.append(7), what is A?" },
              chon: ["[7, 5, 6]", "[5, 6, 7]", "[5, 7, 6]", "[7]"], dung: 1,
              dap: { vi: "append thêm vào cuối: [5, 6, 7].", en: "append adds to the end: [5, 6, 7]." } },
            { cau: { vi: "Viết lệnh chèn số 0 vào đầu danh sách A.", en: "Write the command that puts 0 at the start of the list A." },
              dap: { vi: "A.insert(0, 0)", en: "A.insert(0, 0)" } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "A = [3, 1, 3]. Sau A.remove(3), A là?", en: "A = [3, 1, 3]. After A.remove(3), what is A?" },
              chon: ["[1]", "[1, 3]", "[3, 1]", "Lỗi"], dung: 1,
              dap: { vi: "Chỉ xóa số 3 đầu tiên: [1, 3].", en: "Only the first 3 is deleted: [1, 3]." } },
            { cau: { vi: "Đọc to lệnh này bằng tiếng Anh: A.insert(2, 5)", en: "Read this line aloud in English: A.insert(2, 5)" },
              dap: { vi: "“A dot insert, two, five.” Chèn 5 vào chỉ số 2.", en: "“A dot insert, two, five.” It inserts 5 at index 2." } },
            { cau: { vi: "Lệnh nào xóa toàn bộ danh sách A?", en: "Which command deletes everything in the list A?" },
              dap: { vi: "A.clear()", en: "A.clear()" } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "A = [1, 2]. Lệnh A.remove(5) cho kết quả gì?", en: "A = [1, 2]. What happens with A.remove(5)?" },
              chon: ["A = [1, 2]", "A = []", "Báo lỗi ValueError", "A = [1, 2, 5]"], dung: 2,
              dap: { vi: "5 không có trong A nên Python báo lỗi ValueError.", en: "5 is not in A, so Python gives a ValueError." } },
            { cau: { vi: "for k in [2, 4, 6]: print(k, end=\" \") in ra gì?", en: "What does for k in [2, 4, 6]: print(k, end=\" \") print?" },
              chon: ["0 1 2", "2 4 6", "1 2 3", "6 4 2"], dung: 1,
              dap: { vi: "k lần lượt nhận các phần tử 2, 4, 6.", en: "k takes the elements 2, 4, 6 one by one." } },
            { cau: { vi: "A = [] rồi A.insert(100, 2). A là?", en: "A = [], then A.insert(100, 2). What is A?" },
              chon: ["Lỗi", "[2]", "[100]", "[]"], dung: 1,
              dap: { vi: "Chỉ số ngoài phạm vi thì chèn vào cuối: [2].", en: "An index out of range puts it at the end: [2]." } },
            { cau: { vi: "Khi nào A.append(1) và A.insert(0, 1) cho cùng kết quả?", en: "When do A.append(1) and A.insert(0, 1) give the same result?" },
              dap: { vi: "Khi A là danh sách rỗng.", en: "When A is an empty list." } }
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
            { vi: "Toán tử `in` cho kết quả True hoặc False.", en: "The `in` operator gives True or False.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`A.remove(x)` xóa phần tử có chỉ số x.", en: "`A.remove(x)` deletes the element at index x.", dung: false,
              giai: { vi: "Sai. remove(x) xóa phần tử đầu tiên có GIÁ TRỊ x; xóa theo chỉ số dùng del A[k].", en: "False. remove(x) deletes the first element with the VALUE x; to delete by index we use del A[k]." } },
            { vi: "`A.insert(k, x)` chèn x vào vị trí k của danh sách A.", en: "`A.insert(k, x)` inserts x at position k of the list A.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Sau `A.clear()`, A là danh sách rỗng [].", en: "After `A.clear()`, A is the empty list [].", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Trong `for k in A:`, biến k nhận các chỉ số 0, 1, 2, …", en: "In `for k in A:`, k takes the indexes 0, 1, 2, …", dung: false,
              giai: { vi: "Sai. k nhận lần lượt các PHẦN TỬ của A.", en: "False. k takes the ELEMENTS of A one by one." } },
            { vi: "`A.append(x)` thêm x vào đầu danh sách.", en: "`A.append(x)` adds x to the start of the list.", dung: false,
              giai: { vi: "Sai. append thêm vào CUỐI danh sách.", en: "False. append adds x to the END of the list." } },
            { vi: "Nếu x không có trong A thì `A.remove(x)` báo lỗi.", en: "If x is not in A, `A.remove(x)` gives an error.", dung: true,
              giai: { vi: "Đúng. Python báo lỗi ValueError.", en: "True. Python gives a ValueError." } },
            { vi: "Với A = [\"1\", \"2\"], biểu thức `1 in A` cho True.", en: "With A = [\"1\", \"2\"], `1 in A` gives True.", dung: false,
              giai: { vi: "Sai. A chứa xâu \"1\", không chứa số 1.", en: "False. A contains the string \"1\", not the number 1." } }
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
          { vi: "<giá trị> in <danh sách> cho True nếu giá trị có trong danh sách, ngược lại cho False.", en: "<value> in <list> gives True if the value is in the list, otherwise False." },
          { vi: "for k in A: duyệt lần lượt từng phần tử của A, không cần range().", en: "for k in A: visits each element of A one by one, without range()." },
          { vi: "A.append(x): thêm x vào cuối; A.insert(k, x): chèn x vào vị trí k.", en: "A.append(x): adds x to the end; A.insert(k, x): inserts x at position k." },
          { vi: "A.remove(x): xóa phần tử đầu tiên có giá trị x (báo lỗi nếu không có); A.clear(): xóa toàn bộ.", en: "A.remove(x): deletes the first element with the value x (error if there is none); A.clear(): deletes everything." }
        ] },
        { ma: "A = [1, 2, 3]\nA.insert(0, 5)\nA.remove(2)\nprint(A)" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "[5, 1, 3]", en: "[5, 1, 3]" }, { vi: "[5, 2, 3]", en: "[5, 2, 3]" }, { vi: "[1, 3, 5]", en: "[1, 3, 5]" }, { vi: "[5, 1, 2]", en: "[5, 1, 2]" }],
          dung: 0,
          giai: { vi: "insert(0, 5) cho [5, 1, 2, 3]; remove(2) xóa giá trị 2 → [5, 1, 3].", en: "insert(0, 5) gives [5, 1, 2, 3]; remove(2) deletes the value 2 → [5, 1, 3]." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1, 2 trên máy và đọc trước Bài 24: Xâu kí tự.", en: "Homework: do Applications 1 and 2 on the computer and read Lesson 24: Strings." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between remove and insert?", "remove và insert khác nhau thế nào?", "remove deletes a value; insert adds a value at a position (remove xóa, insert chèn)."]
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
              "in operator",
              "/ɪn ˈɒpəreɪtə(r)/",
              "toán tử in"
            ],
            [
              "insert",
              "/ɪnˈsɜːt/",
              "chèn"
            ],
            [
              "remove",
              "/rɪˈmuːv/",
              "xoá (theo giá trị)"
            ],
            [
              "clear",
              "/klɪə(r)/",
              "xoá hết"
            ],
            [
              "position",
              "/pəˈzɪʃn/",
              "vị trí"
            ],
            [
              "reverse order",
              "/rɪˈvɜːs ˈɔːdə(r)/",
              "thứ tự ngược"
            ],
            [
              "pattern",
              "/ˈpætn/",
              "mẫu (dãy cần tìm)"
            ],
            [
              "consecutive",
              "/kənˈsekjətɪv/",
              "liên tiếp"
            ],
            [
              "sequence",
              "/ˈsiːkwəns/",
              "dãy số"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "in operator",
        "/ɪn ˈɒpəreɪtə(r)/",
        "toán tử in"
      ],
      [
        "insert",
        "/ɪnˈsɜːt/",
        "chèn"
      ],
      [
        "remove",
        "/rɪˈmuːv/",
        "xoá (theo giá trị)"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: in operator.",
        "Các em nghe và nhắc lại: in operator."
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
          "vi": "Phiếu từ vựng và Worksheet 23 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 23 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, bảng tóm tắt lệnh danh sách bằng tiếng Anh, ô “Try it” và Worksheet 23. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, the English summary table of list commands, the “Try it” cells and Worksheet 23. Beginner classes: Level 1 – only the word list and the command names."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "in operator",
          "am": "/ɪn ˈɒpəreɪtə(r)/",
          "nghia": "toán tử in",
          "cau": "5 in A is True if 5 is an element of A."
        },
        {
          "tu": "insert",
          "am": "/ɪnˈsɜːt/",
          "nghia": "chèn",
          "cau": "A.insert(0, x) inserts x at the front."
        },
        {
          "tu": "remove",
          "am": "/rɪˈmuːv/",
          "nghia": "xoá (theo giá trị)",
          "cau": "A.remove(3) removes the first 3 in A."
        },
        {
          "tu": "clear",
          "am": "/klɪə(r)/",
          "nghia": "xoá hết",
          "cau": "A.clear() makes A an empty list."
        },
        {
          "tu": "position",
          "am": "/pəˈzɪʃn/",
          "nghia": "vị trí",
          "cau": "Insert the new name at position 2."
        },
        {
          "tu": "reverse order",
          "am": "/rɪˈvɜːs ˈɔːdə(r)/",
          "nghia": "thứ tự ngược",
          "cau": "Print the class list in reverse order."
        },
        {
          "tu": "pattern",
          "am": "/ˈpætn/",
          "nghia": "mẫu (dãy cần tìm)",
          "cau": "Find the pattern 1, 2, 3 in the list."
        },
        {
          "tu": "consecutive",
          "am": "/kənˈsekjətɪv/",
          "nghia": "liên tiếp",
          "cau": "The three numbers must be consecutive."
        },
        {
          "tu": "sequence",
          "am": "/ˈsiːkwəns/",
          "nghia": "dãy số",
          "cau": "1, 1, 2, 3, 5, 8 is the Fibonacci sequence."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả lệnh",
              "en": "Describing commands"
            },
            "mau": [
              "insert() adds an element at a given position.",
              "remove() deletes the first element with that value."
            ]
          },
          {
            "chucNang": {
              "vi": "Kiểm tra phần tử",
              "en": "Checking elements"
            },
            "mau": [
              "Is 7 in the list? 7 in A gives True.",
              "The name is not in the list, so the program prints Not found."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh hai cách duyệt",
              "en": "Comparing traversals"
            },
            "mau": [
              "for x in A gives each value; for i in range(len(A)) gives each index.",
              "Use indexes when you need the position."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "remove() shows a ValueError because the value is not in the list.",
              "Deleting while traversing can skip elements."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc bảng tóm tắt lệnh, khi giải thích sự khác nhau giữa hai cách duyệt và khi mô tả thuật toán tìm mẫu, xoá phần tử âm.",
          "en": "Students use English when they read the command summary table, explain the two ways to traverse and describe algorithms for finding a pattern and deleting negative elements."
        }
      },
      "c4": {
        "content": {
          "vi": "Toán tử in; duyệt for … in; lệnh append, insert, remove, clear, del; in ngược danh sách lớp; xoá phần tử âm; tìm mẫu 1, 2, 3; chèn, xoá phần tử giữa; số chẵn, dãy Fibonacci.",
          "en": "The in operator; for … in traversal; append, insert, remove, clear, del; printing a class list in reverse; deleting negative elements; finding the pattern 1, 2, 3; inserting and deleting middle elements; even numbers and the Fibonacci sequence."
        },
        "communication": {
          "vi": "Mô tả lệnh, kiểm tra phần tử, so sánh cách duyệt, giải thích lỗi.",
          "en": "Describe commands, check elements, compare traversals, explain errors."
        },
        "cognition": {
          "vi": "Chọn lệnh phù hợp; phát hiện lỗi khi xoá trong lúc duyệt; tìm quy luật dãy.",
          "en": "Choose suitable commands; spot bugs when deleting while traversing; find sequence rules."
        },
        "culture": {
          "vi": "Quản lí danh sách lớp; không đưa thông tin cá nhân lên AI.",
          "en": "Manage class lists; never give personal information to AI."
        }
      },
      "phieu": {
        "tomTat": [
          "x in A checks whether x is an element of A (True or False).",
          "for x in A: visits each value of A; for i in range(len(A)): visits each index.",
          "List commands: A.append(x) adds to the end; A.insert(k, x) inserts at index k; A.remove(x) removes the first x; A.clear() deletes all; del A[k] deletes by index.",
          "Be careful when deleting while traversing: build a new list or traverse from the end.",
          "Lists help solve problems such as reversing a list, finding a pattern and making sequences (even numbers, Fibonacci)."
        ],
        "viDu": {
          "de": "Make a list of the first n Fibonacci numbers.",
          "buoc": [
            "Step 1 – n = int(input(\"n = \")); F = [1, 1]",
            "Step 2 – while len(F) < n: F.append(F[-1] + F[-2])",
            "Step 3 – print(F). Test n = 8 → [1, 1, 2, 3, 5, 8, 13, 21]."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "A = [5, 7, 9]. After A.insert(1, 6), A is …",
            "chon": [
              "[6, 5, 7, 9]",
              "[5, 6, 7, 9]",
              "[5, 7, 6, 9]",
              "[5, 7, 9, 6]"
            ],
            "dung": 1,
            "dap": "B. [5, 6, 7, 9]."
          },
          {
            "loai": "ghep",
            "de": "Match each command with what it does.",
            "cap": [
              [
                "append(x)",
                "thêm x vào cuối"
              ],
              [
                "insert(k, x)",
                "chèn x vào vị trí k"
              ],
              [
                "remove(x)",
                "xoá phần tử x đầu tiên"
              ],
              [
                "clear()",
                "xoá hết danh sách"
              ]
            ],
            "dap": "1 – thêm vào cuối; 2 – chèn vào vị trí k; 3 – xoá x đầu tiên; 4 – xoá hết."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "3 in [1, 2, 3] gives True.",
                "dung": true
              },
              {
                "en": "remove(x) deletes every x in the list.",
                "dung": false
              },
              {
                "en": "for x in A gives the values of A, not the indexes.",
                "dung": true
              },
              {
                "en": "A.clear() deletes the variable A.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blank to print the list A in reverse order: for i in range(len(A) − 1, ______, −1): print(A[i])",
            "dap": "−1."
          },
          {
            "loai": "giaiThich",
            "de": "Why is it risky to delete elements from a list while traversing it with indexes? Explain in English.",
            "dap": "Example: When we delete an element, the next elements move one place to the left. So the loop can skip an element or go out of range."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 23 (Một số lệnh làm việc với dữ liệu danh sách)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Dùng được toán tử in và hai cách duyệt danh sách.",
            "en": "Uses the in operator and both ways of traversing."
          },
          {
            "vi": "Dùng đúng append, insert, remove, clear, del.",
            "en": "Uses append, insert, remove, clear and del correctly."
          },
          {
            "vi": "Giải được bài in ngược, xoá phần tử âm, tìm mẫu, dãy Fibonacci.",
            "en": "Solves reversing, deleting negatives, finding patterns and Fibonacci problems."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: insert, remove, clear, position, reverse order, pattern.",
            "en": "Uses the key words correctly: insert, remove, clear, position, reverse order, pattern."
          },
          {
            "vi": "Mô tả được tác dụng của một lệnh bằng câu tiếng Anh.",
            "en": "Describes what a command does in an English sentence."
          }
        ],
        "exit": [
          {
            "vi": "A = [1, 2, 3]. Viết A sau A.remove(2) và A.append(4).",
            "en": "A = [1, 2, 3]. Write A after A.remove(2) and A.append(4)."
          },
          {
            "vi": "Nêu sự khác nhau giữa remove(x) và del A[k].",
            "en": "Give the difference between remove(x) and del A[k]."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, lệnh Python nào?",
          "en": "Warm-up: objectives, key words, crossword, which Python command?"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; ôn lệnh đã biết.",
          "en": "Know the objectives; meet the key words; review known commands."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; warm-up; outline."
        },
        "sanPham": {
          "vi": "HS nêu lệnh thêm, xoá đã biết.",
          "en": "Ss name the add and delete commands they know."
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
          "vi": "Hình thành kiến thức 1: toán tử in và duyệt for … in",
          "en": "New knowledge 1: the in operator and for … in"
        },
        "slide": [
          7,
          12
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Kiểm tra phần tử bằng in; duyệt bằng for … in.",
          "en": "Check elements with in; traverse with for … in."
        },
        "noiDung": {
          "vi": "Toán tử in; duyệt for … in; chạy hai vòng lặp; thử trên web; câu hỏi nhanh 1; đáp án câu hỏi phần 1.",
          "en": "The in operator; for … in; running both loops; try it; Quick check 1; answers to part 1."
        },
        "sanPham": {
          "vi": "Kết quả kiểm tra phần tử; hai cách duyệt.",
          "en": "Element checks; two traversals."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 7–9).",
            "en": "T demonstrates (slides 7–9).",
            "noi": [
              [
                "Is 7 in the list?",
                "7 có trong danh sách không?"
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
            "vi": "GV chốt: duyệt theo giá trị và theo chỉ số.",
            "en": "T sums up traversing by value and by index.",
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
          "vi": "Hình thành kiến thức 2: lệnh làm việc với danh sách",
          "en": "New knowledge 2: list commands"
        },
        "slide": [
          13,
          19
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Dùng append, clear, remove, insert.",
          "en": "Use append, clear, remove and insert."
        },
        "noiDung": {
          "vi": "Các lệnh; làm mẫu; thử trên web; bảng tóm tắt; đáp án câu hỏi phần 2; câu hỏi nhanh 2.",
          "en": "The commands; demo; try it; summary table; answers to part 2; Quick check 2."
        },
        "sanPham": {
          "vi": "Bảng tóm tắt lệnh của HS.",
          "en": "Ss' command summary tables."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 14–15).",
            "en": "T presents and demonstrates (slides 14–15).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 16), đọc bảng tóm tắt (slide 17).",
            "en": "Ss run the cell (slide 16) and read the summary table (slide 17).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đối chiếu đáp án (slide 18), câu hỏi nhanh 2 (slide 19).",
            "en": "Ss check the answers (slide 18) and do Quick check 2 (slide 19).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: remove theo giá trị, del theo chỉ số.",
            "en": "T concludes: remove works by value, del by index.",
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
          "vi": "Thực hành: in ngược, xoá số âm, tìm mẫu",
          "en": "Hands-on practice: reversing, deleting negatives, finding a pattern"
        },
        "slide": [
          20,
          30
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết chương trình in ngược danh sách lớp, xoá phần tử âm, tìm mẫu 1, 2, 3.",
          "en": "Write programs to reverse a class list, delete negative elements and find the pattern 1, 2, 3."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–3, chương trình SGK, làm mẫu; chạy trên web.",
          "en": "Tasks 1–3, textbook programs and demos; run on the web."
        },
        "sanPham": {
          "vi": "Ba chương trình chạy đúng.",
          "en": "Three programs that run correctly."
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
            "vi": "HS viết, chạy (slide 24, 30); xem làm mẫu sau khi thử.",
            "en": "Ss write and run (slides 24, 30) and watch the demos after trying.",
            "noi": [
              [
                "Test with a made-up class list.",
                "Thử với danh sách lớp tự đặt."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS chỉ lỗi trong chương trình SGK nhiệm vụ 3 (slide 28).",
            "en": "Ss find the bug in the Task 3 textbook program (slide 28).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: cẩn thận khi xoá trong lúc duyệt.",
            "en": "T concludes: be careful when deleting while traversing.",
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
          40
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Chèn, xoá phần tử giữa; tạo dãy số chẵn, Fibonacci; dùng AI có trách nhiệm.",
          "en": "Insert and delete middle elements; make even-number and Fibonacci sequences; use AI responsibly."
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
            "vi": "GV giao bài tập (slide 31–32), vận dụng (slide 35, 37).",
            "en": "T sets the exercises (slides 31–32) and applications (slides 35, 37).",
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
            "vi": "HS trình bày, so với làm mẫu (slide 33, 36, 38).",
            "en": "Ss present and compare with the demos (slides 33, 36, 38).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc không đưa thông tin cá nhân lên AI (slide 40).",
            "en": "T concludes; never give personal information to AI (slide 40).",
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
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 23; chuẩn bị Bài 24.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 23; preparing Lesson 24."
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
            "vi": "GV nhận xét, giao Worksheet 23, dặn chuẩn bị Bài 24 (slide 45).",
            "en": "T comments, sets Worksheet 23 and asks Ss to prepare Lesson 24 (slide 45).",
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
