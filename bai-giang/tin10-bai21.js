/* Bài giảng song ngữ – Tin học 10 – Bài 21. Câu lệnh lặp while
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại).
   Lưu ý: KHÔNG đưa vòng lặp vô hạn vào ô Python (trình duyệt sẽ bị treo). */
window.BAI_GIANG = {
  ma: "tin10-bai21",
  pptx: "tin10-bai21/",
  tieuDe: { vi: "Bài 21. Câu lệnh lặp while", en: "Lesson 21. The while loop" },

  dich: {
    "BÀI 21:": "LESSON 21:",
    "CÂU LỆNH LẶP WHILE": "THE WHILE LOOP",
    "MỤC TIÊU": "OBJECTIVES",
    "Lệnh lặp while – lệnh lặp với số lần lặp không biết trước": "The while statement – a loop with an unknown number of repetitions",
    "Ba cấu trúc lập trình cơ bản: tuần tự, rẽ nhánh và lặp": "The three basic programming structures: sequence, branching and loop",
    "LỆNH WHILE 1": "THE WHILE STATEMENT 1",
    "CẤU TRÚC LẬP TRÌNH 2": "PROGRAMMING STRUCTURES 2",
    "Vận động viên chạy 20 vòng quanh sân vận động": "An athlete runs 20 laps around the stadium",
    "Vận động viên chạy nhiều vòng quanh sân vận động trong thời gian 2 tiếng": "An athlete runs laps around the stadium for 2 hours",
    "Em đi lấy 15 xô nước giúp mẹ": "You fetch 15 buckets of water for your mother",
    "Em xách các xô nước giúp mẹ cho đến khi đầy thùng nước": "You carry buckets of water for your mother until the tank is full",
    "Tính tổng 10 số tự nhiên đầu tiên": "Find the sum of the first 10 natural numbers",
    "Tính tổng các số tự nhiên đầu tiên sao cho tổng này nhỏ nhất và lớn hơn 100": "Add the natural numbers 0, 1, 2, … until we get the smallest sum that is greater than 100",
    "Lặp với số lần lặp biết trước": "Loop with a known number of repetitions",
    "Lặp với số lần lặp không biết trước": "Loop with an unknown number of repetitions",
    "20 lần": "20 times",
    "15 lần": "15 times",
    "Nước đầy thùng": "The tank is full",
    "10 lần": "10 times",
    "Tổng nhỏ nhất >100": "Smallest sum >100",
    "Lệnh for": "for statement",
    "Lệnh while": "while statement",
    "Số lần lặp": "Number of repetitions",
    "Điều kiện dừng": "Stopping condition",
    "Lệnh while là lệnh như thế nào?": "What kind of statement is while?",
    "while <điều kiện>:": "while <condition>:",
    "<khối lệnh lặp>": "<loop body>",
    "Cú pháp của câu lệnh while": "Syntax of the while statement",
    "Điều kiện": "Condition",
    "Khối lệnh lặp": "Loop body",
    "S=105: dừng vòng lặp": "S=105: the loop stops",
    "Đúng": "True",
    "Sai": "False",
    "Khối lệnh": "Block of statements",
    "Ví dụ về câu lệnh while": "Examples of the while statement",
    "Ví dụ 1. Quan sát đoạn chương trình sau và cho biết S là giá trị của biểu thức toán học nào?": "Example 1. Look at the program below. Which mathematical expression is the value of S?",
    "k=10: k*k=100  dừng vòng lặp": "k=10: k*k=100 → the loop stops",
    "S là tổng bình phương các số tự nhiên nhỏ hơn 10": "S is the sum of the squares of the natural numbers less than 10",
    "S là tổng bình phương các số tự nhiên nhỏ hơn 10": "→ S is the sum of the squares of the natural numbers less than 10",
    "Ví dụ 2. Thực hiện các lệnh sau. Kết quả sẽ in ra những số nào?": "Example 2. Run the statements below. Which numbers are printed?",
    "k=50: dừng vòng lặp": "k=50: the loop stops",
    "Kết quả in ra:": "Output:",
    "Lệnh while với vòng lặp vô hạn": "The while statement and infinite loops",
    "Tính tổng các số tự nhiên đầu tiên sao cho tổng này nhỏ nhất và lớn hơn 0": "Add the natural numbers 0, 1, 2, … until we get the smallest sum that is greater than 0",
    "Điều kiện luôn đúng nên vòng lặp không dừng": "The condition is always true, so the loop never stops",
    "Vòng lặp vô hạn": "Infinite loop",
    "Dùng lệnh break để dừng và thoát ra khỏi vòng lặp": "Use break to stop and exit the loop",
    "S=0: ĐK đúng  S=S+k=0+0=0, k=1": "S=0: condition true → S=S+k=0+0=0, k=1",
    "S=0: ĐK đúng  S=S+k=0+1=1, k=2": "S=0: condition true → S=S+k=0+1=1, k=2",
    "S=1: ĐK đúng  S=S+k=1+2=3, k=3": "S=1: condition true → S=S+k=1+2=3, k=3",
    "S=3: ĐK đúng  S=S+k=3+3=6, k=4": "S=3: condition true → S=S+k=3+3=6, k=4",
    "S=6: ĐK đúng": "S=6: condition true",
    "S=10: ĐK đúng": "S=10: condition true",
    "Lệnh while kiểm tra điều kiện trước khi thực hiện khối lệnh lặp.": "The while statement checks the condition before it runs the loop body.",
    "Chương trình tính tổng: 2+4+…+100:": "A program to find the sum 2+4+…+100:",
    "print(\"Kết quả là: \", S)": "print(\"The result is: \", S)",
    "x=int(input(\"Nhập x:\"))": "x=int(input(\"Enter x:\"))",
    "y=int(input(\"Nhập y:\"))": "y=int(input(\"Enter y:\"))",
    "Cấu trúc tuần tự": "Sequential structure",
    "n=int(input(\"Nhập n:\"))":"n=int(input(\"Enter n:\"))",
    "Cấu trúc rẽ nhánh": "Branching structure",
    "Cấu trúc lặp": "Loop structure",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "Nhiệm vụ 1.": "Task 1.",
    "Viết chương trình in toàn bộ dãy các số tự nhiên từ 1 đến 100 trên một hàng ngang.": "Write a program that prints all the natural numbers from 1 to 100 on one line.",
    "k=100: dừng vòng lặp": "k=100: the loop stops",
    "Nhiệm vụ 2.": "Task 2.",
    "Viết chương trình in ra màn hình dãy các chữ cái tiếng Anh từ “A” đến “Z” theo ba hàng ngang trên màn hình, hai hàng ngang đầu có 10 chữ cái, hàng thứ ba có 6 chữ cái.": "Write a program that prints the English letters from “A” to “Z” on three lines: the first two lines have 10 letters each and the third line has 6 letters.",
    "Lệnh trả về kí tự trong bảng mã Ascii:": "The command that returns a character from the ASCII table:",
    "Lệnh hiển thị kí tự:": "The command that displays a character:",
    "Điều kiện để xuống dòng:": "The condition for starting a new line:",
    "LUYỆN TẬP": "EXERCISES",
    "k: phần tử của dãy": "k: an element of the sequence",
    "max: phần tử lớn nhất": "max: the largest element",
    "Điều kiện: k<100": "Condition: k<100",
    "Khối lệnh lặp:": "Loop body:",
    "Chương trình:": "Program:",
    "k: số tự nhiên": "k: a natural number",
    "C: biến đếm": "C: the counter",
    "-Lệnh kiểm tra chia hết cho 5 hoặc chia cho 3 dư 1:": "-Check if k is divisible by 5 or leaves remainder 1 when divided by 3:",
    "-Lệnh đếm: C=C+1": "-Counting statement: C=C+1",
    "Điều kiện: k<=100": "Condition: k<=100",
    "Điều kiện xuống dòng:": "Condition for a new line:",
    "VẬN DỤNG": "APPLICATION"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 21: the while loop.", "Hôm nay chúng ta học Bài 21: Câu lệnh lặp while."],
        ["Last lesson, the for loop repeated a job a known number of times. Today the computer repeats a job while a condition is true.", "Bài trước, lệnh for lặp một số lần biết trước. Hôm nay máy tính lặp lại công việc khi điều kiện còn đúng."]
      ],
      lenh: [
        ["Open your textbooks to page 108, please.", "Các em mở sách trang 108."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["while", "/waɪl/", "trong khi, khi còn"], ["while loop", "/waɪl luːp/", "lệnh lặp while"], ["condition", "/kənˈdɪʃn/", "điều kiện"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, the while statement: a loop with an unknown number of repetitions.", "Thứ nhất, câu lệnh while: lệnh lặp với số lần lặp không biết trước."],
        ["Second, the three basic programming structures: sequence, branching and loop.", "Thứ hai, ba cấu trúc lập trình cơ bản: tuần tự, rẽ nhánh và lặp."]
      ],
      hoiGV: [
        ["Who can read the first objective aloud?", "Em nào đọc to mục tiêu thứ nhất?", "The while statement – a loop with an unknown number of repetitions."],
        ["What does “unknown” mean?", "“Unknown” nghĩa là gì?", "We do not know it before (không biết trước)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["unknown", "/ˌʌnˈnəʊn/", "không biết trước"], ["structure", "/ˈstrʌktʃə(r)/", "cấu trúc"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "WHILE",
          hang: [
            { dap: "KEYWORD", vt: 3, goiY: { vi: "for, if, else, in là những … của Python (từ có nghĩa đặc biệt, không dùng làm tên biến).", en: "for, if, else and in are Python …s (special words that we cannot use as variable names)." } },
            { dap: "PYTHON", vt: 3, goiY: { vi: "Tên ngôn ngữ lập trình chúng ta đang học.", en: "The name of the programming language we are learning." } },
            { dap: "INDENT", vt: 0, goiY: { vi: "Viết lùi các lệnh vào (thường 4 dấu cách) để tạo khối lệnh.", en: "To move lines to the right (usually 4 spaces) to make a block of statements." } },
            { dap: "COLON", vt: 2, goiY: { vi: "Dấu “:” ở cuối dòng for và dòng if gọi là dấu …", en: "The mark “:” at the end of a for line or an if line is called a …" } },
            { dap: "RANGE", vt: 4, goiY: { vi: "Lệnh tạo vùng giá trị cho vòng lặp for, ví dụ …(10).", en: "The command that makes a range of values for a for loop, for example …(10)." } }
          ],
          loiKet: { vi: "WHILE – khi còn, trong khi! Hôm nay ta học lệnh lặp while: lặp lại khi điều kiện còn đúng.", en: "WHILE! Today we learn the while loop: it repeats while a condition is true." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lessons 16 to 20.", "Các hàng ngang là từ của Bài 16 đến Bài 20."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "C-O-L-O-N…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "WHILE – as long as (khi còn, trong khi)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại kiến thức Bài 16–20 (từ khóa, Python, thụt lề, dấu hai chấm, range) và dẫn vào bài: từ khóa WHILE. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài (các trò ôn tập cuối bài cộng tiếp)."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: the while statement. Part two: programming structures.", "Phần 1: lệnh while. Phần 2: cấu trúc lập trình."]
      ],
      tu: [["statement", "/ˈsteɪtmənt/", "câu lệnh"], ["programming", "/ˈprəʊɡræmɪŋ/", "lập trình"]]
    },

    /* ===== 4. Khởi động: biết trước / không biết trước ===== */
    {
      ppt: 4, tieu: { vi: "Lặp biết trước và không biết trước số lần", en: "Known and unknown numbers of repetitions" },
      giang: [
        ["Look at the table. In each row, what job is repeated?", "Nhìn bảng. Ở mỗi hàng, việc gì được lặp lại?"],
        ["On the left, we know how many times: 20 laps, 15 buckets, 10 numbers. We use the for statement.", "Bên trái, ta biết trước số lần: 20 vòng, 15 xô, 10 số. Ta dùng lệnh for."],
        ["On the right, we do not know how many times. We stop when a condition happens: 2 hours pass, the tank is full, the sum is greater than 100.", "Bên phải, ta không biết trước số lần. Ta dừng khi có một điều kiện: hết 2 tiếng, đầy thùng, tổng lớn hơn 100."],
        ["For this kind of loop, we use the while statement.", "Với kiểu lặp này, ta dùng lệnh while."]
      ],
      hoiGV: [
        ["What is the stopping condition when you carry water?", "Điều kiện dừng khi xách nước là gì?", "The tank is full (đầy thùng nước)."],
        ["Do we know how many laps the athlete runs in 2 hours?", "Ta có biết trước vận động viên chạy bao nhiêu vòng trong 2 tiếng không?", "No, we don't (không biết trước)."],
        ["So, what kind of statement is while?", "Vậy lệnh while là lệnh như thế nào?", "A loop with an unknown number of repetitions; it stops by a condition (lặp với số lần không biết trước)."]
      ],
      tu: [["athlete", "/ˈæθliːt/", "vận động viên"], ["lap", "/læp/", "vòng (chạy)"], ["bucket", "/ˈbʌkɪt/", "cái xô"], ["stopping condition", "/ˈstɒpɪŋ kənˈdɪʃn/", "điều kiện dừng"]],
      meo: "Đây là phần Khởi động của SGK (tr. 108); slide thay hàng “làm 5 bài tập” bằng bài toán tính tổng – rất hợp để dẫn vào chương trình ở slide sau. Cho học sinh tự điền cột “Số lần lặp / Điều kiện dừng” trước khi bấm hiện đáp án."
    },

    /* ===== 5. Cú pháp + chương trình ===== */
    {
      ppt: 5, tieu: { vi: "Cú pháp của câu lệnh while", en: "Syntax of the while statement" },
      giang: [
        ["Here is the syntax: while, a condition, and a colon. The loop body is on the next lines and is indented.", "Cú pháp: while, điều kiện, dấu hai chấm. Khối lệnh lặp ở các dòng sau và thụt lề."],
        ["Python checks the condition. If it is true, it runs the loop body, then checks again. If it is false, the loop stops.", "Python kiểm tra điều kiện. Nếu đúng thì thực hiện khối lệnh rồi kiểm tra lại. Nếu sai thì dừng."],
        ["In our program, the condition is S less than 100. Each time, we add k to S and increase k by 1.", "Trong chương trình, điều kiện là S < 100. Mỗi lần, ta cộng k vào S và tăng k thêm 1."]
      ],
      hoiGV: [
        ["What is the condition in this program?", "Điều kiện trong chương trình này là gì?", "S < 100"],
        ["Which lines are the loop body?", "Những dòng nào là khối lệnh lặp?", "S=S+k and k=k+1 (the indented lines)."],
        ["Why do we need k=k+1?", "Vì sao cần lệnh k=k+1?", "So k changes and S grows; without it the loop may never stop (để k thay đổi, nếu không vòng lặp có thể không dừng)."]
      ],
      lenh: [["Copy the syntax into your notebook.", "Các em chép cú pháp vào vở."]],
      tu: [["syntax", "/ˈsɪntæks/", "cú pháp"], ["loop body", "/luːp ˈbɒdi/", "khối lệnh lặp"], ["indent", "/ɪnˈdent/", "thụt lề"], ["less than", "/les ðæn/", "nhỏ hơn"]],
      meo: "Đề bài “tổng nhỏ nhất và lớn hơn 100” mà điều kiện là S<100: nếu tổng có lúc bằng đúng 100 thì vòng lặp sẽ dừng ở 100 (không lớn hơn 100). Ở bài này các tổng là 91 rồi 105 nên kết quả vẫn đúng (105), nhưng viết while S<=100: mới khớp hoàn toàn với đề. Có thể hỏi học sinh giỏi câu này."
    },

    /* ===== 6. Lần theo chương trình ===== */
    {
      ppt: 6, tieu: { vi: "Lần theo từng vòng lặp", en: "Tracing each repetition" },
      giang: [
        ["Let's trace the program. At first S = 0 and k = 0. 0 is less than 100, so S = 0 + 0 and k = 1.", "Cùng lần theo chương trình. Ban đầu S = 0, k = 0. 0 < 100 nên S = 0 + 0, k = 1."],
        ["S grows: 0, 1, 3, 6, 10, 15… When S is 91, we add 14 and S becomes 105.", "S tăng dần: 0, 1, 3, 6, 10, 15… Khi S = 91, cộng 14, S thành 105."],
        ["105 is not less than 100, so the loop stops. The program prints 105.", "105 không nhỏ hơn 100 nên vòng lặp dừng. Chương trình in ra 105."]
      ],
      hoiGV: [
        ["What is S after k = 5 is added?", "Sau khi cộng k = 5, S bằng bao nhiêu?", "15"],
        ["How many times does the loop run?", "Vòng lặp chạy bao nhiêu lần?", "15 times (k = 0 to 14) – we did not know it before (15 lần, không biết trước)."],
        ["What does the program print?", "Chương trình in ra gì?", "105"]
      ],
      tu: [["trace", "/treɪs/", "lần theo, dò từng bước"], ["grow", "/ɡrəʊ/", "tăng lên"]],
      meo: "Đã sửa trên trang web: dòng gần cuối “S=90: S=S+k=91+14=105” → “S=91: S=S+k=91+14=105” (0+1+…+13 = 91, giống phép cộng ngay sau đó). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 7. Sơ đồ (điều kiện) ===== */
    {
      ppt: 7, tieu: { vi: "Sơ đồ khối của chương trình", en: "Flowchart of the program" },
      giang: [
        ["Look at the flowchart. The diamond is the condition: S less than 100.", "Nhìn sơ đồ khối. Hình thoi là điều kiện S < 100."],
        ["If it is true, we run S = S + k and k = k + 1, then go back to the condition.", "Nếu đúng, ta thực hiện S = S + k và k = k + 1, rồi quay lại kiểm tra điều kiện."],
        ["If it is false, we leave the loop and print S.", "Nếu sai, ta ra khỏi vòng lặp và in S."]
      ],
      hoiGV: [["Where does the arrow go after k = k + 1?", "Sau k = k + 1, mũi tên đi về đâu?", "Back to the condition (quay lại điều kiện)."]],
      tu: [["flowchart", "/ˈfləʊtʃɑːt/", "sơ đồ khối"], ["diamond", "/ˈdaɪəmənd/", "hình thoi"], ["arrow", "/ˈærəʊ/", "mũi tên"]]
    },

    /* ===== 8. Sơ đồ tổng quát ===== */
    {
      ppt: 8, tieu: { vi: "Sơ đồ khối của lệnh while", en: "Flowchart of the while statement" },
      giang: [
        ["This is the general flowchart of while: condition, then block of statements, then back to the condition.", "Đây là sơ đồ khối tổng quát của while: điều kiện, khối lệnh, rồi quay lại điều kiện."],
        ["The condition is checked first. If it is false at the very beginning, the block never runs.", "Điều kiện được kiểm tra trước. Nếu ngay từ đầu điều kiện sai thì khối lệnh không chạy lần nào."],
        ["Remember: while is a loop with an unknown number of repetitions. The number of repetitions depends on the condition.", "Ghi nhớ: while là lệnh lặp với số lần không biết trước. Số lần lặp phụ thuộc vào điều kiện."]
      ],
      hoiGV: [
        ["Does while check the condition before or after the block?", "while kiểm tra điều kiện trước hay sau khối lệnh?", "Before (trước)."],
        ["If S = 200 at the start, how many times does the block run?", "Nếu ban đầu S = 200, khối lệnh chạy mấy lần?", "Zero times (không lần nào)."]
      ],
      tu: [["block of statements", "/blɒk əv ˈsteɪtmənts/", "khối lệnh"], ["depend on", "/dɪˈpend ɒn/", "phụ thuộc vào"]],
      meo: "So sánh với sơ đồ lệnh for ở Bài 20 (khối lệnh chạy trước rồi mới kiểm tra): ở while, điều kiện đứng TRƯỚC khối lệnh – đây chính là câu hỏi 1 SGK tr. 109."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: chương trình tổng lớn hơn 100 và Hoạt động 1", en: "Try it: the sum greater than 100 and Activity 1" },
      khoi: [
        { p: { vi: "Ô trái: chương trình trên slide, có in thêm S và k sau mỗi lần lặp. Ô phải: Hoạt động 1 SGK (tr. 108).", en: "Left cell: the program on the slide, printing S and k after each repetition. Right cell: Activity 1 in the textbook (page 108)." } },
        { cot: [
          [{ py: "S = 0\nk = 0\nwhile S < 100:\n    S = S + k\n    k = k + 1\n    print(\"S =\", S, \"k =\", k)\nprint(S)" }],
          [{ py: "S = 0\nk = 1\nwhile k < 100:\n    S = S + k\n    k = k + 7\nprint(S)" }]
        ] },
        { ghiNho: [
          { vi: "while là lệnh lặp với số lần không biết trước; khối lệnh được lặp khi <điều kiện> còn đúng (True), dừng khi điều kiện sai (False).", en: "while is a loop with an unknown number of repetitions; the body repeats while the condition is True and stops when it is False." }
        ] }
      ],
      giang: [
        ["Run the left cell. Count the lines: the loop runs 15 times, and we did not know that before.", "Chạy ô bên trái. Đếm số dòng: vòng lặp chạy 15 lần, điều mà trước đó ta không biết."],
        ["Activity 1: k = 1, 8, 15, … 99. When k is 106, the condition is false. The sum is 750.", "Hoạt động 1: k = 1, 8, 15, … 99. Khi k = 106 điều kiện sai. Tổng là 750."]
      ],
      hoiGV: [
        ["In the right cell, what is the last value of k that is added to S?", "Ở ô bên phải, giá trị k cuối cùng được cộng vào S là bao nhiêu?", "99 (then k = 106 and the loop stops)."],
        ["Change 100 to 1000 in the left cell. What is printed now?", "Đổi 100 thành 1000 ở ô bên trái. Bây giờ in ra gì?", "1035 (0 + 1 + … + 45)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết. Hoạt động 1 (SGK): S = 1 + 8 + 15 + … + 99 = 750 (15 số hạng)."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Lệnh while dừng lặp khi nào?", en: "When does a while loop stop?" },
          chon: [{ vi: "Khi điều kiện đúng", en: "When the condition is True" }, { vi: "Khi điều kiện sai", en: "When the condition is False" }, { vi: "Sau đúng 10 lần", en: "After exactly 10 times" }, { vi: "Không bao giờ dừng", en: "It never stops" }],
          dung: 1,
          giai: { vi: "Khối lệnh được lặp khi điều kiện còn đúng; điều kiện sai thì dừng.", en: "The body repeats while the condition is True; when it is False, the loop stops." }
        } },
        { ma: "k = 1\nwhile k < 10:\n    k = k * 2\nprint(k)" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "8", en: "8" }, { vi: "10", en: "10" }, { vi: "16", en: "16" }, { vi: "9", en: "9" }],
          dung: 2,
          giai: { vi: "k = 1 → 2 → 4 → 8 → 16; 16 < 10 sai nên dừng, in 16.", en: "k = 1 → 2 → 4 → 8 → 16; 16 < 10 is False, so it stops and prints 16." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 9. Ví dụ 1 ===== */
    {
      ppt: 9, tieu: { vi: "Ví dụ 1: S là biểu thức nào?", en: "Example 1: which expression is S?" },
      giang: [
        ["Example 1. Look at the program. Which mathematical expression is S?", "Ví dụ 1. Quan sát chương trình. S là giá trị của biểu thức toán học nào?"],
        ["k starts at 1. While k times k is less than 100, we add k times k to S and increase k by 1.", "k bắt đầu bằng 1. Khi k*k < 100, ta cộng k*k vào S và tăng k thêm 1."],
        ["When k is 10, k times k is 100, so the loop stops. S = 1² + 2² + … + 9²: the sum of the squares of the natural numbers less than 10.", "Khi k = 10, k*k = 100 nên dừng. S = 1² + 2² + … + 9²: tổng bình phương các số tự nhiên nhỏ hơn 10."]
      ],
      hoiGV: [
        ["What is k*k when k is 9? Is it less than 100?", "k = 9 thì k*k bằng bao nhiêu? Có nhỏ hơn 100 không?", "81 – yes, so 9² is added."],
        ["Why does the loop stop at k = 10?", "Vì sao vòng lặp dừng ở k = 10?", "Because 10*10 = 100 is not less than 100."],
        ["What is the value of S?", "Giá trị của S bằng bao nhiêu?", "285"]
      ],
      tu: [["square", "/skweə(r)/", "bình phương"], ["expression", "/ɪkˈspreʃn/", "biểu thức"], ["increase", "/ɪnˈkriːs/", "tăng"]],
      meo: "Slide chưa ghi giá trị số: S = 1 + 4 + 9 + … + 81 = 285. Chỉ số mũ ² trên slide là chữ nâng cao, khi đọc to nói “one squared, two squared…”."
    },

    /* ===== 10. Ví dụ 2 ===== */
    {
      ppt: 10, tieu: { vi: "Ví dụ 2: in ra những số nào?", en: "Example 2: which numbers are printed?" },
      giang: [
        ["Example 2. k starts at 2. While k is less than 50, we print k and add 3 to k.", "Ví dụ 2. k bắt đầu bằng 2. Khi k < 50, in k rồi cộng thêm 3."],
        ["So we print 2, 5, 8, 11… up to 47. Then k becomes 50, and 50 is not less than 50, so the loop stops.", "Ta in 2, 5, 8, 11… đến 47. Rồi k = 50, 50 < 50 sai nên dừng."],
        ["Because of end equals a space, all numbers are on one line.", "Nhờ end = \" \", các số nằm trên một hàng."]
      ],
      hoiGV: [
        ["Is 50 printed? Why?", "Số 50 có được in không? Vì sao?", "No – 50 < 50 is False (không, vì 50 < 50 sai)."],
        ["How many numbers are printed?", "In ra bao nhiêu số?", "16 numbers."],
        ["What if we start with k = 3?", "Nếu bắt đầu k = 3 thì sao?", "3 6 9 … 48 – the multiples of 3."]
      ],
      tu: [["output", "/ˈaʊtpʊt/", "kết quả in ra"], ["on one line", "/ɒn wʌn laɪn/", "trên một hàng ngang"]],
      meo: "SGK giải thích “vòng lặp dừng khi k vượt quá 50”; chính xác hơn là dừng khi k ≥ 50 (k = 50 thì 50 < 50 sai, không in 50) – slide của thầy đã ghi đúng “k=50: dừng vòng lặp”."
    },

    /* ===== 11. Video Ví dụ 2 ===== */
    {
      ppt: 11, tieu: { vi: "Chạy Ví dụ 2 (làm mẫu)", en: "Running Example 2 (demo)" },
      giang: [
        ["Watch me on the computer. Example 2 is typed and run in Python.", "Các em xem thầy/cô làm mẫu trên máy: Ví dụ 2 được gõ và chạy trong Python."],
        ["Check the output: 2 5 8 11 … 47.", "Kiểm tra kết quả: 2 5 8 11 … 47."]
      ],
      hoiGV: [["Is the output the same as our trace?", "Kết quả có giống khi ta lần theo không?", "Yes, it is."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: Ví dụ 1 và Ví dụ 2", en: "Try it: Example 1 and Example 2" },
      khoi: [
        { p: { vi: "Chạy hai ví dụ, rồi thử sửa điều kiện hoặc bước nhảy và chạy lại.", en: "Run both examples, then change the condition or the step and run them again." } },
        { cot: [
          [{ py: "S = 0\nk = 1\nwhile k*k < 100:\n    S = S + k*k\n    k = k + 1\nprint(S)" }],
          [{ py: "k = 2\nwhile k < 50:\n    print(k, end = \" \")\n    k = k + 3" }]
        ] }
      ],
      giang: [
        ["Run both cells. You should get 285 and 2 5 8 … 47.", "Chạy hai ô. Kết quả phải là 285 và 2 5 8 … 47."],
        ["Now change the right cell to print the even numbers less than 20.", "Bây giờ sửa ô bên phải để in các số chẵn nhỏ hơn 20."]
      ],
      hoiGV: [
        ["How do you change the right cell for even numbers less than 20?", "Sửa ô bên phải thế nào để in số chẵn nhỏ hơn 20?", "k = 0, while k < 20, k = k + 2 → 0 2 4 … 18."],
        ["In the left cell, change 100 to 50. What is S?", "Ở ô trái, đổi 100 thành 50. S bằng bao nhiêu?", "140 (1 + 4 + 9 + 16 + 25 + 36 + 49)."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 12. Vòng lặp vô hạn ===== */
    {
      ppt: 12, tieu: { vi: "Vòng lặp vô hạn và lệnh break", en: "Infinite loops and break" },
      giang: [
        ["Be careful! Here the condition is S greater than or equal to 0. S is never negative, so the condition is always true.", "Cẩn thận! Ở đây điều kiện là S >= 0. S không bao giờ âm nên điều kiện luôn đúng."],
        ["The loop never stops. We call it an infinite loop.", "Vòng lặp không bao giờ dừng. Ta gọi là vòng lặp vô hạn."],
        ["We can use break to stop and exit the loop. Here, when k is 5, break stops the loop.", "Ta có thể dùng lệnh break để dừng và thoát khỏi vòng lặp. Ở đây khi k = 5, break dừng vòng lặp."]
      ],
      hoiGV: [
        ["Why does this loop never stop?", "Vì sao vòng lặp này không dừng?", "Because S >= 0 is always True (điều kiện luôn đúng)."],
        ["With if k==5: break, what is printed?", "Có if k==5: break thì in ra gì?", "10 (0 + 1 + 2 + 3 + 4) – if the if line is after k=k+1."],
        ["How do we stop a program that runs forever in Python?", "Làm sao dừng chương trình chạy mãi trong Python?", "Press Ctrl+C (nhấn Ctrl+C)."]
      ],
      tu: [["infinite loop", "/ˈɪnfɪnət luːp/", "vòng lặp vô hạn"], ["break", "/breɪk/", "lệnh thoát khỏi vòng lặp"], ["exit", "/ˈeksɪt/", "thoát ra"], ["forever", "/fərˈevə(r)/", "mãi mãi"]],
      meo: "Đây là Lưu ý 1 và 2 của SGK tr. 109. Nếu cho học sinh chạy thử vòng lặp vô hạn trong IDLE, nhắc nhấn Ctrl+C để dừng. Không chạy vòng lặp vô hạn trong ô Python trên web (trình duyệt sẽ bị treo) – ô thử ngay ở slide sau đã có sẵn break. Giá trị in ra phụ thuộc vị trí lệnh if k==5: break: đặt sau k=k+1 thì in 10 (khớp với dòng “S=10” trên slide)."
    },

    /* ---- Thêm: thử break ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: dùng break để thoát vòng lặp", en: "Try it: use break to exit a loop" },
      khoi: [
        { p: { vi: "Ô trái: chương trình slide 12 có thêm break (an toàn, không treo máy). Ô phải: ví dụ break trong lệnh for của SGK.", en: "Left cell: the program on the slide with break added (safe, it stops). Right cell: the textbook example of break in a for loop." } },
        { cot: [
          [{ py: "S = 0\nk = 0\nwhile S >= 0:\n    S = S + k\n    k = k + 1\n    if k == 5:\n        break\nprint(S)" }],
          [{ py: "for k in range(10):\n    print(k, end = \" \")\n    if k == 5:\n        break" }]
        ] },
        { ghiNho: [
          { vi: "Chú ý điều kiện của lệnh while để tránh lặp vô hạn. Lệnh break dừng và thoát ngay khỏi vòng lặp while hoặc for.", en: "Check the condition of while carefully to avoid an infinite loop. break stops and exits a while or for loop at once." }
        ] }
      ],
      giang: [
        ["Run both cells. The left cell prints 10. The right cell prints 0 1 2 3 4 5.", "Chạy hai ô. Ô trái in 10. Ô phải in 0 1 2 3 4 5."],
        ["Without break, the left program would run forever.", "Nếu không có break, chương trình bên trái sẽ chạy mãi."]
      ],
      hoiGV: [
        ["In the right cell, why is 5 printed but 6 is not?", "Ở ô phải, vì sao in số 5 mà không in số 6?", "print runs before the check; at k = 5, break stops the loop (in trước rồi mới kiểm tra)."],
        ["Change 5 to 8 in the left cell. What is printed?", "Đổi 5 thành 8 ở ô trái. In ra gì?", "28 (0 + 1 + … + 7)."]
      ],
      lenh: [["Do not remove the break line in the left cell!", "Không xóa dòng break ở ô bên trái nhé!"]],
      meo: "Nhắc học sinh không xóa break ở ô bên trái: vòng lặp vô hạn sẽ làm treo trang web (phải tải lại trang)."
    },

    /* ===== 13. Câu hỏi ===== */
    {
      ppt: 13, tieu: { vi: "Câu hỏi: kiểm tra trước; tổng 2 + 4 + … + 100", en: "Questions: check first; the sum 2 + 4 + … + 100" },
      giang: [
        ["Question 1: does while check the condition before or after the loop body? Before!", "Câu 1: while kiểm tra điều kiện trước hay sau khối lệnh? Trước!"],
        ["Question 2: write a program to find 2 + 4 + … + 100 with while.", "Câu 2: viết chương trình tính 2 + 4 + … + 100 bằng while."],
        ["k starts at 2. While k is less than or equal to 100, add k to S and add 2 to k. The result is 2550.", "k bắt đầu bằng 2. Khi k <= 100, cộng k vào S và tăng k thêm 2. Kết quả là 2550."]
      ],
      hoiGV: [
        ["Why do we use k <= 100, not k < 100?", "Vì sao dùng k <= 100 mà không phải k < 100?", "So that 100 is also added (để cộng cả số 100)."],
        ["Why k = k + 2?", "Vì sao k = k + 2?", "To go to the next even number (sang số chẵn tiếp theo)."],
        ["Can you write it with for?", "Em viết bằng for được không?", "for k in range(2, 101, 2) – or check k%2 == 0 in range(101)."]
      ],
      tu: [["less than or equal to", "/les ðæn ɔː(r) ˈiːkwəl tuː/", "nhỏ hơn hoặc bằng"], ["result", "/rɪˈzʌlt/", "kết quả"]],
      meo: "Đáp án SGK: 2550. Slide chưa ghi kết quả cuối – cho học sinh tính: 2 + 4 + … + 100 = 2 × (1 + … + 50) = 2550."
    },

    /* ---- Thêm: thử ngay + kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay và kiểm tra nhanh 2", en: "Try it and quick check 2" },
      khoi: [
        { py: "S = 0\nk = 2\nwhile k <= 100:\n    S = S + k\n    k = k + 2\nprint(\"Kết quả là: \", S)" },
        { hoi: {
          cau: { vi: "Đoạn lệnh: k = 10 rồi while k < 5: print(k). Khối lệnh chạy mấy lần?", en: "Code: k = 10, then while k < 5: print(k). How many times does the body run?" },
          chon: [{ vi: "0 lần", en: "0 times" }, { vi: "1 lần", en: "once" }, { vi: "5 lần", en: "5 times" }, { vi: "Vô hạn", en: "forever" }],
          dung: 0,
          giai: { vi: "Điều kiện 10 < 5 sai ngay từ đầu, while kiểm tra trước nên không chạy lần nào.", en: "10 < 5 is False at the start; while checks first, so the body never runs." }
        } },
        { hoi: {
          cau: { vi: "Vòng lặp nào là vòng lặp vô hạn?", en: "Which loop is an infinite loop?" },
          chon: [{ vi: "k = 0; while k < 5: k = k + 1", en: "k = 0; while k < 5: k = k + 1" }, { vi: "k = 0; while k < 5: k = k - 1", en: "k = 0; while k < 5: k = k - 1" }, { vi: "k = 9; while k > 0: k = k - 3", en: "k = 9; while k > 0: k = k - 3" }, { vi: "k = 1; while k < 50: k = k * 2", en: "k = 1; while k < 50: k = k * 2" }],
          dung: 1,
          giai: { vi: "k giảm dần 0, −1, −2, … nên k < 5 luôn đúng.", en: "k goes 0, −1, −2, …, so k < 5 is always True." }
        } }
      ],
      giang: [
        ["Run the program and check 2550. Then answer the two questions.", "Chạy chương trình, kiểm tra kết quả 2550. Rồi trả lời hai câu hỏi."]
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 14. Chuyển sang phần 2 ===== */
    {
      ppt: 14, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: programming structures.", "Bây giờ chúng ta chuyển sang phần 2: cấu trúc lập trình."]]
    },

    /* ===== 15. Ba cấu trúc (chương trình) ===== */
    {
      ppt: 15, tieu: { vi: "Ba cấu trúc lập trình cơ bản", en: "The three basic programming structures" },
      giang: [
        ["Activity 2. A program can be divided into three kinds of blocks.", "Hoạt động 2. Một chương trình có thể chia thành ba loại khối lệnh."],
        ["Sequential structure: statements run one by one, from top to bottom, like input, assignment and print.", "Cấu trúc tuần tự: các lệnh chạy lần lượt từ trên xuống dưới, như nhập, gán, in."],
        ["Branching structure: statements run only if a condition is true. We use if.", "Cấu trúc rẽ nhánh: lệnh chỉ chạy khi điều kiện đúng. Ta dùng if."],
        ["Loop structure: statements are repeated. We use for and while.", "Cấu trúc lặp: các lệnh được lặp lại. Ta dùng for và while."]
      ],
      hoiGV: [
        ["Which structure uses the if statement?", "Cấu trúc nào dùng lệnh if?", "The branching structure (cấu trúc rẽ nhánh)."],
        ["Which statements make a loop structure?", "Những lệnh nào tạo cấu trúc lặp?", "for and while."],
        ["In the first program, which line runs first?", "Trong chương trình đầu, dòng nào chạy trước?", "x=int(input(...)) – from top to bottom."]
      ],
      tu: [["sequence", "/ˈsiːkwəns/", "tuần tự"], ["branching", "/ˈbrɑːntʃɪŋ/", "rẽ nhánh"], ["assignment", "/əˈsaɪnmənt/", "phép gán"], ["from top to bottom", "/frəm tɒp tə ˈbɒtəm/", "từ trên xuống dưới"]],
      meo: "Đã sửa trên trang web (slide này và slide sơ đồ khối tiếp theo): các lệnh mẫu input(“Nhập x:”) dùng dấu nháy cong (PowerPoint tự đổi, chép vào Python sẽ báo SyntaxError) → input(\"Nhập x:\") với nháy thẳng. Thầy nên sửa cả trong tệp PowerPoint gốc và tắt AutoFormat “Straight quotes with smart quotes” khi gõ mã."
    },

    /* ===== 16. Ba cấu trúc (sơ đồ) ===== */
    {
      ppt: 16, tieu: { vi: "Sơ đồ khối của ba cấu trúc", en: "Flowcharts of the three structures" },
      giang: [
        ["Here are the flowcharts. Sequence is a straight line of boxes.", "Đây là các sơ đồ khối. Tuần tự là một dãy hộp theo đường thẳng."],
        ["Branching has a diamond with two ways: True and False.", "Rẽ nhánh có hình thoi với hai nhánh: Đúng và Sai."],
        ["A loop has an arrow that goes back up, so the block runs again.", "Lặp có mũi tên quay ngược lên để khối lệnh chạy lại."],
        ["Remember: sequence, branching and loop are the three basic structures of high-level programming languages.", "Ghi nhớ: tuần tự, rẽ nhánh và lặp là ba cấu trúc lập trình cơ bản của các ngôn ngữ lập trình bậc cao."]
      ],
      hoiGV: [
        ["How can you see a loop in a flowchart?", "Nhìn sơ đồ khối, làm sao biết có vòng lặp?", "There is an arrow that goes back (có mũi tên quay lại)."],
        ["What are the three basic programming structures?", "Ba cấu trúc lập trình cơ bản là gì?", "Sequence, branching and loop (tuần tự, rẽ nhánh, lặp)."]
      ],
      tu: [["high-level language", "/ˌhaɪ ˈlevl ˈlæŋɡwɪdʒ/", "ngôn ngữ bậc cao"], ["basic", "/ˈbeɪsɪk/", "cơ bản"]]
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3: nhận biết cấu trúc", en: "Quick check 3: name the structure" },
      khoi: [
        { ma: "n = int(input(\"Nhập n: \"))\nif n > 0:\n    print(\"Số dương\")" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên (dòng if) thể hiện cấu trúc nào?", en: "Which structure does the if part of the code above show?" },
          chon: [{ vi: "Tuần tự", en: "Sequence" }, { vi: "Rẽ nhánh", en: "Branching" }, { vi: "Lặp", en: "Loop" }, { vi: "Không cấu trúc nào", en: "None" }],
          dung: 1,
          giai: { vi: "Lệnh print chỉ chạy khi điều kiện n > 0 đúng: cấu trúc rẽ nhánh.", en: "print runs only if n > 0 is True: a branching structure." }
        } },
        { hoi: {
          cau: { vi: "Lệnh nào KHÔNG dùng để tạo cấu trúc lặp?", en: "Which statement is NOT used to make a loop?" },
          chon: [{ vi: "for", en: "for" }, { vi: "while", en: "while" }, { vi: "if", en: "if" }, { vi: "Cả for và while đều không", en: "Neither for nor while" }],
          dung: 2,
          giai: { vi: "if tạo cấu trúc rẽ nhánh; for và while tạo cấu trúc lặp.", en: "if makes branching; for and while make loops." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 17. Thực hành ===== */
    {
      ppt: 17, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [
        ["Now it's time for hands-on practice: using while and the statements we have learned.", "Bây giờ là phần thực hành: sử dụng lệnh lặp while và các lệnh đã học."],
        ["Turn on your computers and open Python IDLE.", "Các em bật máy và mở Python IDLE."]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Open a new file: File, New File.", "Mở tệp mới: File, New File."]],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 18. Nhiệm vụ 1 ===== */
    {
      ppt: 18, tieu: { vi: "Nhiệm vụ 1: in 1 đến 100 trên một hàng", en: "Task 1: print 1 to 100 on one line" },
      giang: [
        ["Task 1: print all the natural numbers from 1 to 100 on one line.", "Nhiệm vụ 1: in các số tự nhiên từ 1 đến 100 trên một hàng ngang."],
        ["k starts at 0. While k is less than 100, we add 1 to k first, then print k.", "k bắt đầu bằng 0. Khi k < 100, ta tăng k thêm 1 trước rồi mới in k."],
        ["When k is 100, the condition is false and the loop stops. The last number printed is 100.", "Khi k = 100, điều kiện sai và vòng lặp dừng. Số cuối cùng được in là 100."]
      ],
      hoiGV: [
        ["Why is 100 printed, although the condition is k < 100?", "Vì sao số 100 vẫn được in dù điều kiện là k < 100?", "Because k = k + 1 comes before print: when k = 99, it becomes 100 and is printed."],
        ["What if we swap the two lines: print first, then k = k + 1?", "Nếu đổi chỗ hai dòng: in trước rồi mới k = k + 1 thì sao?", "It prints 0 to 99 (in từ 0 đến 99)."]
      ],
      lenh: [["Type the program and save it as Bai21_1.py.", "Gõ chương trình và lưu với tên Bai21_1.py."], ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      tu: [["swap", "/swɒp/", "đổi chỗ"], ["save", "/seɪv/", "lưu"]]
    },

    /* ===== 19. Video Nhiệm vụ 1 ===== */
    {
      ppt: 19, tieu: { vi: "Nhiệm vụ 1 (làm mẫu)", en: "Task 1 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Task 1 is typed, saved and run.", "Các em xem thầy/cô làm mẫu trên máy: chương trình Nhiệm vụ 1 được gõ, lưu và chạy."],
        ["Then do the same on your computer.", "Sau đó làm tương tự trên máy của em."]
      ],
      hoiGV: [["What is the first number and the last number on the screen?", "Số đầu tiên và số cuối cùng trên màn hình là gì?", "1 and 100."]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 20. Nhiệm vụ 2 ===== */
    {
      ppt: 20, tieu: { vi: "Nhiệm vụ 2: in A đến Z thành ba hàng", en: "Task 2: print A to Z on three lines" },
      giang: [
        ["Task 2: print the letters A to Z on three lines: 10 letters, 10 letters, then 6 letters.", "Nhiệm vụ 2: in các chữ cái A đến Z thành ba hàng: 10 chữ, 10 chữ, rồi 6 chữ."],
        ["The letters A to Z have the numbers 65 to 90 in the ASCII table. chr of 65 gives A.", "Các chữ A đến Z có số thứ tự 65 đến 90 trong bảng mã ASCII. chr(65) cho chữ A."],
        ["We use a counter i. When i percent 10 equals 0, we print the letter and start a new line. Otherwise, we print it with end equals a space.", "Ta dùng biến đếm i. Khi i % 10 == 0, in chữ cái rồi xuống dòng; ngược lại in với end = \" \"."]
      ],
      hoiGV: [
        ["What is chr(66)?", "chr(66) là gì?", "'B'"],
        ["Which letters are at the end of the first two lines?", "Chữ nào ở cuối hai hàng đầu?", "J and T (the 10th and 20th letters)."],
        ["Why do we need the variable i?", "Vì sao cần biến i?", "To count the letters and know when to start a new line (đếm chữ cái để biết khi nào xuống dòng)."]
      ],
      lenh: [["Save it as Bai21_2.py and run it.", "Lưu thành Bai21_2.py rồi chạy."]],
      tu: [["letter", "/ˈletə(r)/", "chữ cái"], ["ASCII table", "/ˈæski ˈteɪbl/", "bảng mã ASCII"], ["character", "/ˈkærəktə(r)/", "kí tự"], ["new line", "/njuː laɪn/", "dòng mới, xuống dòng"]],
      meo: "Đã sửa trên trang web: gợi ý “if i%10==0” thiếu dấu hai chấm → “if i%10==0:”; chr(65)=‘A’, chr(97)=‘a’ (nháy cong) → chr(65)='A', chr(97)='a' (nháy thẳng như Python hiện). Thầy nên sửa cả trong tệp PowerPoint gốc. Chương trình SGK: i = 0; k = 65; while k <= 90: i = i + 1; if i%10 == 0: print(chr(k)) else: print(chr(k), end = \" \"); k = k + 1."
    },

    /* ===== 21. Video Nhiệm vụ 2 ===== */
    {
      ppt: 21, tieu: { vi: "Nhiệm vụ 2 (làm mẫu)", en: "Task 2 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Task 2 is run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình Nhiệm vụ 2 trong Python IDLE."],
        ["Count the letters on each line: 10, 10 and 6.", "Đếm số chữ trên mỗi hàng: 10, 10 và 6."]
      ],
      hoiGV: [["How many letters are on the third line? Why?", "Hàng thứ ba có mấy chữ? Vì sao?", "6, because 26 − 20 = 6."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thực hành chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thực hành chạy ngay trên web", en: "Practice: run it on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy hai nhiệm vụ tại đây rồi thử sửa.", en: "No Python on the computer? Run both tasks here, then try to change them." } },
        { cot: [
          [{ py: "k = 0\nwhile k < 100:\n    k = k + 1\n    print(k, end = \" \")" }],
          [{ py: "i = 0\nk = 65   # bắt đầu từ số thứ tự của chữ cái A\nwhile k <= 90:\n    i = i + 1\n    if i%10 == 0:\n        print(chr(k))\n    else:\n        print(chr(k), end = \" \")\n    k = k + 1" }]
        ] }
      ],
      giang: [
        ["Run both programs and compare with my demo.", "Chạy hai chương trình và so sánh với bài làm mẫu."],
        ["Now change the right cell: print the small letters a to z. Hint: chr(97) is a.", "Bây giờ sửa ô bên phải: in chữ thường a đến z. Gợi ý: chr(97) là a."]
      ],
      hoiGV: [
        ["What numbers do we use for a to z?", "a đến z dùng các số thứ tự nào?", "97 to 122: k = 97 and while k <= 122."],
        ["How do you print 5 letters on each line?", "Muốn mỗi hàng 5 chữ thì sửa thế nào?", "Change i%10 to i%5."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      tu: [["small letter", "/smɔːl ˈletə(r)/", "chữ thường"], ["capital letter", "/ˈkæpɪtl ˈletə(r)/", "chữ in hoa"]]
    },

    /* ===== 22. Luyện tập 1 ===== */
    {
      ppt: 22, tieu: { vi: "Luyện tập 1: phần tử lớn nhất nhỏ hơn 100", en: "Exercise 1: the largest element less than 100" },
      giang: [
        ["Exercise 1: the sequence is 1, 4, 7, 10, … Print the largest element that is less than 100.", "Bài 1: cho dãy 1, 4, 7, 10, … In ra phần tử lớn nhất của dãy nhưng nhỏ hơn 100."],
        ["k is an element of the sequence. Each time, k increases by 3. While k is less than 100, we keep the largest value in max.", "k là phần tử của dãy, mỗi lần tăng 3. Khi k < 100, ta giữ giá trị lớn nhất trong max."],
        ["The answer is 97.", "Kết quả là 97."]
      ],
      hoiGV: [
        ["What is the element after 97?", "Phần tử sau 97 là gì?", "100 – it is not less than 100, so the loop stops."],
        ["What does the program print?", "Chương trình in ra gì?", "97"]
      ],
      tu: [["element", "/ˈelɪmənt/", "phần tử"], ["largest", "/ˈlɑːdʒɪst/", "lớn nhất"], ["sequence", "/ˈsiːkwəns/", "dãy số"]],
      meo: "Chương trình trên slide đúng (in 97). Góp ý nhỏ: tên biến max trùng với hàm có sẵn max() của Python – vẫn chạy được nhưng nên đặt tên khác (ví dụ ln, lon_nhat) để học sinh không quen dùng tên trùng hàm. Vì dãy tăng dần nên có cách gọn hơn (đáp án SGK): k = 1; while k + 3 < 100: k = k + 3; print(k)."
    },

    /* ===== 23. Video Luyện tập 1 ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập 1 (làm mẫu)", en: "Exercise 1 (demo)" },
      giang: [["Watch me on the computer. Check that the program prints 97.", "Các em xem thầy/cô làm mẫu trên máy. Kiểm tra chương trình in ra 97."]],
      hoiGV: [["What is printed?", "In ra số mấy?", "97"]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 24. Luyện tập 2 ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập 2: đếm số thỏa điều kiện", en: "Exercise 2: count the numbers that meet a condition" },
      giang: [
        ["Exercise 2: among the first 100 natural numbers, count the numbers that are divisible by 5 or leave remainder 1 when divided by 3.", "Bài 2: trong 100 số tự nhiên đầu tiên, đếm các số chia hết cho 5 hoặc chia cho 3 dư 1."],
        ["k goes from 0 to 99. The condition is k % 5 == 0 or k % 3 == 1. Each time it is true, C = C + 1.", "k chạy từ 0 đến 99. Điều kiện là k % 5 == 0 or k % 3 == 1. Mỗi lần đúng thì C = C + 1."],
        ["The answer is 47.", "Kết quả là 47."]
      ],
      hoiGV: [
        ["Is 10 counted? Why?", "Số 10 có được đếm không? Vì sao?", "Yes – it is divisible by 5 (and 10 % 3 == 1 too), but it is counted only once."],
        ["What does or mean?", "or nghĩa là gì?", "At least one condition is True (ít nhất một điều kiện đúng)."],
        ["Where must k = k + 1 be: inside or outside the if?", "k = k + 1 phải đặt trong hay ngoài if?", "Outside the if, inside the while – otherwise the loop never ends."]
      ],
      tu: [["divisible by", "/dɪˈvɪzəbl baɪ/", "chia hết cho"], ["remainder", "/rɪˈmeɪndə(r)/", "số dư"], ["or", "/ɔː(r)/", "hoặc"]],
      meo: "Chương trình trên slide đúng, in 47. Nhấn mạnh lỗi hay gặp: nếu học sinh thụt k=k+1 vào trong if thì khi k = 1… điều kiện sai, k không tăng → vòng lặp vô hạn."
    },

    /* ===== 25. Video Luyện tập 2 ===== */
    {
      ppt: 25, tieu: { vi: "Luyện tập 2 (làm mẫu)", en: "Exercise 2 (demo)" },
      giang: [["Watch me on the computer. Check that the program prints 47.", "Các em xem thầy/cô làm mẫu trên máy. Kiểm tra chương trình in ra 47."]],
      hoiGV: [["What is printed?", "In ra số mấy?", "47"]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "k = 1\nln = k\nwhile k < 100:\n    if k > ln:\n        ln = k\n    k = k + 3\nprint(ln)" }],
          [{ py: "k = 0\nC = 0\nwhile k < 100:\n    if k%5 == 0 or k%3 == 1:\n        C = C + 1\n    k = k + 1\nprint(C)" }]
        ] }
      ],
      giang: [
        ["Run the two answers. You should get 97 and 47.", "Chạy hai đáp án. Kết quả phải là 97 và 47."],
        ["In the left cell, change 100 to 50. What is the largest element less than 50?", "Ở ô trái, đổi 100 thành 50. Phần tử lớn nhất nhỏ hơn 50 là bao nhiêu?"]
      ],
      hoiGV: [
        ["With 50, what is printed?", "Với 50, in ra số mấy?", "49 (1, 4, …, 46, 49)."],
        ["In the right cell, change or to and. What is printed?", "Ở ô phải, đổi or thành and. In ra số mấy?", "6 (10, 25, 40, 55, 70, 85)."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      meo: "Ô bên trái dùng tên biến ln (lớn nhất) thay cho max để không trùng hàm max() của Python."
    },

    /* ===== 26. Vận dụng ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng: in 1 đến 100 thành 10 hàng", en: "Application: print 1 to 100 in 10 lines" },
      giang: [
        ["Application: print the numbers from 1 to 100 in 10 lines, 10 numbers on each line.", "Vận dụng: in các số từ 1 đến 100 thành 10 hàng, mỗi hàng 10 số."],
        ["It is like Task 2: we count with i. When i percent 10 equals 0, we print k and start a new line.", "Giống Nhiệm vụ 2: đếm bằng i. Khi i % 10 == 0, in k rồi xuống dòng."],
        ["Otherwise, we print k with end equals a space.", "Ngược lại, in k với end = \" \"."]
      ],
      hoiGV: [
        ["Which numbers are at the end of each line?", "Những số nào nằm cuối mỗi hàng?", "10, 20, 30, …, 100."],
        ["Here i and k always have the same value. Can we remove i?", "Ở đây i và k luôn bằng nhau. Có bỏ i được không?", "Yes: use if k%10 == 0: (có, dùng k%10 == 0)."]
      ],
      lenh: [["Save it as Bai21_3.py and run it.", "Lưu thành Bai21_3.py rồi chạy."]],
      tu: [["otherwise", "/ˈʌðəwaɪz/", "ngược lại"], ["line", "/laɪn/", "hàng, dòng"]],
      meo: "Đã sửa trên trang web: lệnh mẫu print(k, end=“ “) (nháy cong, chép vào Python sẽ báo SyntaxError) → print(k, end=\" \") ở cả gợi ý và chương trình; gợi ý “-if i%10==0” thêm dấu hai chấm → “-if i%10==0:”. Thầy nên sửa cả trong tệp PowerPoint gốc. Slide đánh số “1.” dù Vận dụng chỉ có một bài. Biến i luôn bằng k nên có thể bỏ i và dùng if k%10==0: (giống đáp án SGK)."
    },

    /* ===== 27. Video Vận dụng ===== */
    {
      ppt: 27, tieu: { vi: "Vận dụng (làm mẫu)", en: "Application (demo)" },
      giang: [["Watch me on the computer. Check the ten lines of numbers.", "Các em xem thầy/cô làm mẫu trên máy. Kiểm tra mười hàng số."]],
      hoiGV: [["What is the first number on the last line?", "Số đầu tiên của hàng cuối là số mấy?", "91"]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay và mở rộng", en: "Application: try it now and go further" },
      khoi: [
        { cot: [
          [{ py: "i = 0\nk = 1\nwhile k <= 100:\n    i = i + 1\n    if i%10 == 0:\n        print(k)\n    else:\n        print(k, end = \" \")\n    k = k + 1" }],
          [{ py: "n = int(input(\"Nhập n: \"))\nm = int(input(\"Mỗi hàng mấy số? \"))\nk = 1\nwhile k <= n:\n    if k%m == 0:\n        print(k)\n    else:\n        print(k, end = \" \")\n    k = k + 1", vao: "30\n5" }]
        ] }
      ],
      giang: [
        ["The left cell is the program on the slide. The right cell is more general: you enter n and how many numbers on each line.", "Ô trái là chương trình trên slide. Ô phải tổng quát hơn: nhập n và số lượng số mỗi hàng."],
        ["Try n = 30 and 5 numbers on each line.", "Thử n = 30 và mỗi hàng 5 số."]
      ],
      hoiGV: [["With n = 30 and 5 on each line, how many lines are printed?", "Với n = 30, mỗi hàng 5 số thì in bao nhiêu hàng?", "6 lines."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python.\nMy program never stops:\nk = 0\nwhile k < 10:\n    print(k)\nWhy does it run forever? Give me a hint. Do not write the code for me." },
        { ds: [
          { vi: "Nhờ AI gợi ý chỗ sai, rồi tự sửa (ở đây: thiếu lệnh k = k + 1 nên k luôn bằng 0, điều kiện luôn đúng).", en: "Ask AI for a hint, then fix it yourself (here: k = k + 1 is missing, so k is always 0 and the condition is always True)." },
          { vi: "Luôn tự chạy lại và lần theo vài vòng lặp để kiểm tra: AI có thể trả lời sai.", en: "Always run the code again and trace a few repetitions: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân vào câu hỏi.", en: "Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can help us find why a loop never stops, but we must think and check by ourselves.", "AI giúp ta tìm vì sao vòng lặp không dừng, nhưng ta phải tự suy nghĩ và kiểm tra."],
        ["Ask AI for a hint, not for the full answer.", "Nhờ AI gợi ý, không nhờ AI làm thay."]
      ],
      hoiGV: [
        ["Why does this loop run forever?", "Vì sao vòng lặp này chạy mãi?", "k never changes, so k < 10 is always True (k không đổi, điều kiện luôn đúng)."],
        ["Why should we check AI's answer?", "Vì sao phải kiểm tra lại câu trả lời của AI?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["hint", "/hɪnt/", "gợi ý"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ. KHÔNG chạy đoạn mã lỗi này trong ô Python trên web (vòng lặp vô hạn làm treo trang) – chỉ chạy trong IDLE và nhấn Ctrl+C để dừng."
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
            ["condition", "điều kiện"],
            ["infinite loop", "vòng lặp vô hạn"],
            ["stopping condition", "điều kiện dừng"],
            ["sequence", "tuần tự"],
            ["branching", "rẽ nhánh"],
            ["flowchart", "sơ đồ khối"],
            ["character", "kí tự"],
            ["remainder", "số dư"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “infinite loop” mean?", "“Infinite loop” nghĩa là gì?", "A loop that never stops (vòng lặp không bao giờ dừng)."]],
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
            { cau: { vi: "Lệnh while là lệnh lặp với số lần lặp … ?", en: "The while statement is a loop with a … number of repetitions?" },
              chon: ["biết trước / known", "không biết trước / unknown", "bằng 10 / ten", "bằng 0 / zero"], dung: 1,
              dap: { vi: "Không biết trước; số lần lặp phụ thuộc vào điều kiện.", en: "Unknown; it depends on the condition." } },
            { cau: { vi: "k = 0; while k < 3: k = k + 1. Khối lệnh chạy mấy lần?", en: "k = 0; while k < 3: k = k + 1. How many times does the body run?" },
              chon: ["2", "3", "4", "Vô hạn"], dung: 1,
              dap: { vi: "3 lần: k = 0, 1, 2 thỏa k < 3.", en: "3 times: k = 0, 1, 2 make k < 3 True." } },
            { cau: { vi: "Kể tên ba cấu trúc lập trình cơ bản.", en: "Name the three basic programming structures." },
              dap: { vi: "Tuần tự, rẽ nhánh, lặp.", en: "Sequence, branching, loop." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "chr(67) là kí tự nào?", en: "Which character is chr(67)?" },
              chon: ["A", "B", "C", "D"], dung: 2,
              dap: { vi: "65 là A, 66 là B, 67 là C.", en: "65 is A, 66 is B, 67 is C." } },
            { cau: { vi: "Đọc to dòng lệnh này bằng tiếng Anh: while k < 100:", en: "Read this line aloud in English: while k < 100:" },
              dap: { vi: "“While k is less than one hundred, colon.”", en: "“While k is less than one hundred, colon.”" } },
            { cau: { vi: "Lệnh nào dùng để thoát ngay khỏi vòng lặp?", en: "Which statement exits a loop at once?" },
              dap: { vi: "break", en: "break" } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "S = 0; k = 1; while k <= 4: S = S + k; k = k + 1. Cuối cùng S bằng bao nhiêu?", en: "S = 0; k = 1; while k <= 4: S = S + k; k = k + 1. What is S at the end?" },
              chon: ["6", "10", "4", "15"], dung: 1,
              dap: { vi: "1 + 2 + 3 + 4 = 10.", en: "1 + 2 + 3 + 4 = 10." } },
            { cau: { vi: "while kiểm tra điều kiện trước hay sau khi thực hiện khối lệnh?", en: "Does while check the condition before or after the loop body?" },
              chon: ["Trước / before", "Sau / after"], dung: 0,
              dap: { vi: "Trước. Nếu điều kiện sai ngay từ đầu, khối lệnh không chạy lần nào.", en: "Before. If it is False at the start, the body never runs." } },
            { cau: { vi: "k = 1; while k < 20: k = k + 5. Giá trị cuối cùng của k?", en: "k = 1; while k < 20: k = k + 5. What is the final value of k?" },
              chon: ["16", "20", "21", "26"], dung: 2,
              dap: { vi: "k = 1, 6, 11, 16, 21; 21 < 20 sai nên dừng, k = 21.", en: "k = 1, 6, 11, 16, 21; 21 < 20 is False, so k = 21." } },
            { cau: { vi: "Vì sao vòng lặp sau không dừng? k = 5; while k > 0: print(k)", en: "Why does this loop never stop? k = 5; while k > 0: print(k)" },
              dap: { vi: "k không thay đổi nên k > 0 luôn đúng; cần thêm k = k - 1.", en: "k never changes, so k > 0 is always True; we need k = k - 1." } }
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
            { vi: "while là lệnh lặp với số lần lặp biết trước.", en: "while is a loop with a known number of repetitions.", dung: false,
              giai: { vi: "Sai. while lặp với số lần không biết trước, phụ thuộc vào điều kiện.", en: "False. while has an unknown number of repetitions; it depends on the condition." } },
            { vi: "Khối lệnh của while được lặp khi điều kiện còn đúng.", en: "The body of while repeats while the condition is True.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Nếu điều kiện sai ngay từ đầu, khối lệnh while vẫn chạy một lần.", en: "If the condition is False at the start, the while body still runs once.", dung: false,
              giai: { vi: "Sai. while kiểm tra điều kiện trước nên khối lệnh không chạy lần nào.", en: "False. while checks first, so the body does not run at all." } },
            { vi: "Lệnh `break` dùng để dừng và thoát khỏi vòng lặp.", en: "`break` stops and exits a loop.", dung: true,
              giai: { vi: "Đúng. break dùng được cho cả while và for.", en: "True. break works in both while and for loops." } },
            { vi: "`while S >= 0:` với S chỉ tăng dần là vòng lặp vô hạn.", en: "`while S >= 0:` where S only grows is an infinite loop.", dung: true,
              giai: { vi: "Đúng. Điều kiện luôn đúng nên vòng lặp không dừng.", en: "True. The condition is always True, so the loop never stops." } },
            { vi: "Lệnh `if` thể hiện cấu trúc lặp.", en: "The `if` statement shows a loop structure.", dung: false,
              giai: { vi: "Sai. if thể hiện cấu trúc rẽ nhánh; for, while thể hiện cấu trúc lặp.", en: "False. if shows branching; for and while show loops." } },
            { vi: "`chr(65)` trả lại kí tự 'A'.", en: "`chr(65)` returns the character 'A'.", dung: true,
              giai: { vi: "Đúng. Chữ A có số thứ tự 65 trong bảng mã ASCII.", en: "True. A is number 65 in the ASCII table." } },
            { vi: "Đoạn lệnh `k = 2` rồi `while k < 50: print(k); k = k + 3` có in ra số 50.", en: "The code `k = 2`, then `while k < 50: print(k); k = k + 3` prints 50.", dung: false,
              giai: { vi: "Sai. Khi k = 50 thì 50 < 50 sai, vòng lặp dừng; số cuối được in là 47.", en: "False. When k = 50, 50 < 50 is False and the loop stops; the last number printed is 47." } }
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
          { vi: "while là lệnh lặp với số lần không biết trước; số lần lặp phụ thuộc vào điều kiện của lệnh.", en: "while is a loop with an unknown number of repetitions; the number of repetitions depends on its condition." },
          { vi: "Cú pháp: while <điều kiện>: rồi khối lệnh lặp thụt lề. while kiểm tra điều kiện TRƯỚC khi thực hiện khối lệnh.", en: "Syntax: while <condition>: followed by the indented loop body. while checks the condition BEFORE the body." },
          { vi: "Chú ý điều kiện để tránh vòng lặp vô hạn; dùng break để thoát ngay khỏi vòng lặp.", en: "Watch the condition to avoid an infinite loop; use break to exit a loop at once." },
          { vi: "Ba cấu trúc lập trình cơ bản: tuần tự, rẽ nhánh (if), lặp (for, while).", en: "Three basic programming structures: sequence, branching (if), loop (for, while)." }
        ] },
        { ma: "k = 1\nwhile k < 20:\n    k = k * 3\nprint(k)" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "9", en: "9" }, { vi: "27", en: "27" }, { vi: "20", en: "20" }, { vi: "81", en: "81" }],
          dung: 1,
          giai: { vi: "k = 1 → 3 → 9 → 27; 27 < 20 sai nên dừng, in 27.", en: "k = 1 → 3 → 9 → 27; 27 < 20 is False, so it prints 27." }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng trên máy và đọc trước Bài 22: Kiểu dữ liệu danh sách.", en: "Homework: finish the exercises and the application on the computer, and read Lesson 22: The list data type." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["When do we use for, and when do we use while?", "Khi nào dùng for, khi nào dùng while?", "for: known number of repetitions; while: unknown, it depends on a condition."]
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
              "while loop",
              "/waɪl luːp/",
              "vòng lặp while"
            ],
            [
              "condition",
              "/kənˈdɪʃn/",
              "điều kiện"
            ],
            [
              "unknown",
              "/ˌʌnˈnəʊn/",
              "chưa biết trước"
            ],
            [
              "infinite loop",
              "/ˈɪnfɪnət luːp/",
              "vòng lặp vô hạn"
            ],
            [
              "break",
              "/breɪk/",
              "thoát vòng lặp"
            ],
            [
              "sequence",
              "/ˈsiːkwəns/",
              "cấu trúc tuần tự"
            ],
            [
              "branching",
              "/ˈbrɑːntʃɪŋ/",
              "cấu trúc rẽ nhánh"
            ],
            [
              "character",
              "/ˈkærəktə(r)/",
              "kí tự"
            ],
            [
              "element",
              "/ˈelɪmənt/",
              "phần tử"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "while loop",
        "/waɪl luːp/",
        "vòng lặp while"
      ],
      [
        "condition",
        "/kənˈdɪʃn/",
        "điều kiện"
      ],
      [
        "unknown",
        "/ˌʌnˈnəʊn/",
        "chưa biết trước"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: while loop.",
        "Các em nghe và nhắc lại: while loop."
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
          "vi": "Phiếu từ vựng và Worksheet 21 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 21 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc vòng lặp while thành câu tiếng Anh, ô “Try it” và Worksheet 21. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “While …, keep …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading while loops as English sentences, the “Try it” cells and Worksheet 21. Beginner classes: Level 1 – only the word list and the frame “While …, keep …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "while loop",
          "am": "/waɪl luːp/",
          "nghia": "vòng lặp while",
          "cau": "A while loop repeats while the condition is True."
        },
        {
          "tu": "condition",
          "am": "/kənˈdɪʃn/",
          "nghia": "điều kiện",
          "cau": "The loop stops when the condition becomes False."
        },
        {
          "tu": "unknown",
          "am": "/ˌʌnˈnəʊn/",
          "nghia": "chưa biết trước",
          "cau": "Use while when the number of repetitions is unknown."
        },
        {
          "tu": "infinite loop",
          "am": "/ˈɪnfɪnət luːp/",
          "nghia": "vòng lặp vô hạn",
          "cau": "If the condition never becomes False, it is an infinite loop."
        },
        {
          "tu": "break",
          "am": "/breɪk/",
          "nghia": "thoát vòng lặp",
          "cau": "break exits the loop at once."
        },
        {
          "tu": "sequence",
          "am": "/ˈsiːkwəns/",
          "nghia": "cấu trúc tuần tự",
          "cau": "In a sequence, statements run one after another."
        },
        {
          "tu": "branching",
          "am": "/ˈbrɑːntʃɪŋ/",
          "nghia": "cấu trúc rẽ nhánh",
          "cau": "if is a branching structure."
        },
        {
          "tu": "character",
          "am": "/ˈkærəktə(r)/",
          "nghia": "kí tự",
          "cau": "chr(65) gives the character A."
        },
        {
          "tu": "element",
          "am": "/ˈelɪmənt/",
          "nghia": "phần tử",
          "cau": "Find the largest element less than 100."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Đọc vòng lặp while",
              "en": "Reading a while loop"
            },
            "mau": [
              "While S is less than or equal to 100, keep adding k to S.",
              "The loop stops when S is greater than 100."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh for và while",
              "en": "Comparing for and while"
            },
            "mau": [
              "Use for when you know how many times to repeat.",
              "Use while when you only know the stopping condition."
            ]
          },
          {
            "chucNang": {
              "vi": "Cảnh báo lỗi",
              "en": "Warning about errors"
            },
            "mau": [
              "This is an infinite loop because k never changes.",
              "Remember to update the variable inside the loop."
            ]
          },
          {
            "chucNang": {
              "vi": "Gọi tên cấu trúc",
              "en": "Naming structures"
            },
            "mau": [
              "This program uses sequence, branching and repetition.",
              "The diamond in the flowchart shows a condition."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc vòng lặp while thành câu, khi giải thích vì sao vòng lặp vô hạn và khi gọi tên ba cấu trúc lập trình cơ bản.",
          "en": "Students use English when they read while loops as sentences, explain why a loop is infinite and name the three basic programming structures."
        }
      },
      "c4": {
        "content": {
          "vi": "Lặp với số lần chưa biết trước; cú pháp while; sơ đồ khối; vòng lặp vô hạn và break; ba cấu trúc lập trình cơ bản; in dãy số, chữ cái, tìm phần tử lớn nhất, đếm số thoả điều kiện.",
          "en": "Loops with an unknown number of repetitions; while syntax; flowcharts; infinite loops and break; the three basic structures; printing numbers and letters, finding the largest element, counting numbers that meet a condition."
        },
        "communication": {
          "vi": "Đọc vòng lặp while, so sánh for và while, cảnh báo lỗi, gọi tên cấu trúc.",
          "en": "Read while loops, compare for and while, warn about errors, name structures."
        },
        "cognition": {
          "vi": "Xác định điều kiện dừng; phát hiện vòng lặp vô hạn; chọn cấu trúc phù hợp.",
          "en": "Find stopping conditions; spot infinite loops; choose suitable structures."
        },
        "culture": {
          "vi": "Dùng AI để xin gợi ý; kiên nhẫn gỡ lỗi.",
          "en": "Ask AI for hints; debug patiently."
        }
      },
      "phieu": {
        "tomTat": [
          "Use while when the number of repetitions is not known in advance: while condition: then the indented loop body.",
          "The loop runs while the condition is True and stops when it becomes False. The condition is checked before each repetition.",
          "Update a variable in the loop body, or the loop may never stop (an infinite loop). break exits a loop immediately.",
          "Every program can be built from three basic structures: sequence, branching (if) and repetition (for, while).",
          "for is for a known number of repetitions; while is for a stopping condition."
        ],
        "viDu": {
          "de": "Find the smallest n so that 1 + 2 + … + n > 100.",
          "buoc": [
            "Step 1 – S = 0; n = 0",
            "Step 2 – while S <= 100: n = n + 1; S = S + n",
            "Step 3 – print(n, S). Output: 14 105."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "When does a while loop stop?",
            "chon": [
              "after 10 repetitions",
              "when the condition becomes False",
              "when the condition becomes True",
              "never"
            ],
            "dung": 1,
            "dap": "B. when the condition becomes False."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "infinite loop",
                "vòng lặp vô hạn"
              ],
              [
                "break",
                "thoát vòng lặp"
              ],
              [
                "branching",
                "cấu trúc rẽ nhánh"
              ],
              [
                "character",
                "kí tự"
              ]
            ],
            "dap": "1 – vòng lặp vô hạn; 2 – thoát vòng lặp; 3 – cấu trúc rẽ nhánh; 4 – kí tự."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "The condition of while is checked before each repetition.",
                "dung": true
              },
              {
                "en": "k = 1; while k < 5: print(k) stops after 4 repetitions.",
                "dung": false
              },
              {
                "en": "Any for loop can be rewritten as a while loop.",
                "dung": true
              },
              {
                "en": "Sequence, branching and repetition are the three basic structures.",
                "dung": true
              }
            ],
            "dap": "T – F (k never changes, so it is an infinite loop) – T – T."
          },
          {
            "loai": "dien",
            "de": "Fill in the blank to avoid an infinite loop: k = 1; while k <= 10: print(k); k = ______",
            "dap": "k + 1."
          },
          {
            "loai": "giaiThich",
            "de": "When should you use while instead of for? Write two English sentences.",
            "dap": "Example: I use while when I do not know how many times to repeat. For example, I keep adding numbers while the sum is not greater than 100."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 21 (Câu lệnh lặp while)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Viết đúng vòng lặp while với điều kiện dừng.",
            "en": "Writes correct while loops with stopping conditions."
          },
          {
            "vi": "Phát hiện vòng lặp vô hạn; dùng break đúng.",
            "en": "Spots infinite loops; uses break correctly."
          },
          {
            "vi": "Nêu được ba cấu trúc lập trình cơ bản; chọn for hoặc while phù hợp.",
            "en": "Names the three basic structures; chooses for or while appropriately."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: while loop, condition, infinite loop, break, sequence, branching.",
            "en": "Uses the key words correctly: while loop, condition, infinite loop, break, sequence, branching."
          },
          {
            "vi": "Đọc vòng lặp while thành câu “While …, keep …”.",
            "en": "Reads a while loop as a “While …, keep …” sentence."
          }
        ],
        "exit": [
          {
            "vi": "Viết vòng lặp while in các số 1, 3, 5, 7, 9.",
            "en": "Write a while loop that prints 1, 3, 5, 7, 9."
          },
          {
            "vi": "Nêu một nguyên nhân gây vòng lặp vô hạn.",
            "en": "Give one cause of an infinite loop."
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
          "vi": "Hình thành kiến thức 1: vòng lặp while",
          "en": "New knowledge 1: the while loop"
        },
        "slide": [
          6,
          12
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Phân biệt lặp biết trước và chưa biết trước số lần; viết đúng cú pháp while.",
          "en": "Tell known and unknown repetitions apart; write correct while syntax."
        },
        "noiDung": {
          "vi": "Số lần lặp biết trước và chưa biết; cú pháp; theo dõi; sơ đồ khối; thử trên web và Hoạt động 1; câu hỏi nhanh 1.",
          "en": "Known and unknown repetitions; syntax; tracing; flowcharts; try it and Activity 1; Quick check 1."
        },
        "sanPham": {
          "vi": "Chương trình tổng lớn hơn 100.",
          "en": "The sum-greater-than-100 program."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 6–10).",
            "en": "T presents and demonstrates (slides 6–10).",
            "noi": [
              [
                "While S is less than or equal to 100, keep adding.",
                "Khi S còn nhỏ hơn hoặc bằng 100, tiếp tục cộng."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web, làm Hoạt động 1 (slide 11).",
            "en": "Ss run the cell and do Activity 1 (slide 11).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 1 (slide 12).",
            "en": "Ss do Quick check 1 (slide 12).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: điều kiện kiểm tra trước mỗi vòng.",
            "en": "T concludes: the condition is checked before each repetition.",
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
          "vi": "Hình thành kiến thức 2: ví dụ, vòng lặp vô hạn và break",
          "en": "New knowledge 2: examples, infinite loops and break"
        },
        "slide": [
          13,
          20
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Đọc chương trình while; tránh vòng lặp vô hạn; dùng break.",
          "en": "Read while programs; avoid infinite loops; use break."
        },
        "noiDung": {
          "vi": "Ví dụ 1–2; chạy; thử trên web; vòng lặp vô hạn và break; thử break; câu hỏi; câu hỏi nhanh 2.",
          "en": "Examples 1–2; running; try it; infinite loops and break; trying break; questions; Quick check 2."
        },
        "sanPham": {
          "vi": "Kết quả dự đoán và chạy.",
          "en": "Predicted and real outputs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao ví dụ (slide 13–15), giảng vòng lặp vô hạn (slide 17).",
            "en": "T sets the examples (slides 13–15) and presents infinite loops (slide 17).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô web (slide 16, 18); làm câu hỏi (slide 19).",
            "en": "Ss run the cells (slides 16, 18) and answer the questions (slide 19).",
            "noi": [
              [
                "If the program never stops, press Ctrl+C.",
                "Nếu chương trình không dừng, nhấn Ctrl+C."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 2 (slide 20).",
            "en": "Ss do Quick check 2 (slide 20).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: luôn cập nhật biến trong thân vòng lặp.",
            "en": "T concludes: always update the variable in the loop body.",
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
          "vi": "Hình thành kiến thức 3: ba cấu trúc lập trình cơ bản",
          "en": "New knowledge 3: the three basic structures"
        },
        "slide": [
          21,
          24
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nêu và nhận ra ba cấu trúc tuần tự, rẽ nhánh, lặp.",
          "en": "Name and recognise sequence, branching and repetition."
        },
        "noiDung": {
          "vi": "Ba cấu trúc; sơ đồ khối; câu hỏi nhanh 3.",
          "en": "The three structures; flowcharts; Quick check 3."
        },
        "sanPham": {
          "vi": "HS gọi đúng tên cấu trúc trong sơ đồ.",
          "en": "Ss name the structures in flowcharts."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 22–23.",
            "en": "T presents slides 22–23.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS nhận diện cấu trúc trong các chương trình đã học.",
            "en": "Ss find the structures in programs they know.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 3 (slide 24).",
            "en": "Ss do Quick check 3 (slide 24).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: mọi chương trình đều ghép từ ba cấu trúc.",
            "en": "T concludes: every program combines the three structures.",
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
          "vi": "Thực hành: in dãy số và chữ cái",
          "en": "Hands-on practice: printing numbers and letters"
        },
        "slide": [
          25,
          30
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "In 1 đến 100 trên một dòng; in A đến Z trên ba dòng.",
          "en": "Print 1 to 100 on one line; print A to Z on three lines."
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
            "vi": "GV giao nhiệm vụ (slide 26, 28).",
            "en": "T sets the tasks (slides 26, 28).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy (slide 30); xem làm mẫu sau khi thử (slide 27, 29).",
            "en": "Ss write and run (slide 30) and watch the demos after trying (slides 27, 29).",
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
            "vi": "GV chốt: chr() và ord() đổi giữa kí tự và mã.",
            "en": "T concludes: chr() and ord() convert between characters and codes.",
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
          39
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Tìm phần tử lớn nhất nhỏ hơn 100; đếm số thoả điều kiện; in 1 đến 100 thành 10 dòng; dùng AI có trách nhiệm.",
          "en": "Find the largest element below 100; count numbers that meet a condition; print 1 to 100 in 10 lines; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1–2 và làm mẫu; chạy đáp án; vận dụng và làm mẫu; thử ngay; dùng AI khi học lập trình.",
          "en": "Exercises 1–2 with demos; running answers; application with demo; try it now; using AI when learning to code."
        },
        "sanPham": {
          "vi": "Lời giải và chương trình vận dụng.",
          "en": "Solutions and application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 31, 33), vận dụng (slide 36).",
            "en": "T sets the exercises (slides 31, 33) and the application (slide 36).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 35, 38).",
            "en": "Ss solve and run checks (slides 35, 38).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày, so với làm mẫu (slide 32, 34, 37).",
            "en": "Ss present and compare with the demos (slides 32, 34, 37).",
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
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 21; chuẩn bị Bài 22.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 21; preparing Lesson 22."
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
            "vi": "GV nhận xét, giao Worksheet 21, dặn chuẩn bị Bài 22 (slide 44).",
            "en": "T comments, sets Worksheet 21 and asks Ss to prepare Lesson 22 (slide 44).",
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
