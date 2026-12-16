/* Bài giảng song ngữ – Tin học 10 – Bài 20. Câu lệnh lặp for
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai20",
  pptx: "tin10-bai20/",
  tieuDe: { vi: "Bài 20. Câu lệnh lặp for", en: "Lesson 20. The for loop" },

  dich: {
    "BÀI 20:": "LESSON 20:",
    "CÂU LỆNH LẶP FOR": "THE FOR LOOP",
    "MỤC TIÊU": "OBJECTIVES",
    "Câu lệnh lặp for – câu lệnh lặp với số lần lặp biết trước": "The for statement – a loop with a known number of repetitions",
    "LỆNH FOR 1": "THE FOR STATEMENT 1",
    "LỆNH RANGE 2": "THE RANGE COMMAND 2",
    "Bài toán: Tính tổng 10 số tự nhiên đầu tiên": "Problem: Find the sum of the first 10 natural numbers",
    "Chương trình Python": "Python program",
    "Đúng": "True",
    "Sai": "False",
    "Số lần lặp": "Number of repetitions",
    "Lệnh lặp": "Loop statement",
    "Lệnh lặp với số lần lặp biết trước": "A loop with a known number of repetitions",
    "Khối lệnh": "Block of statements",
    "Cú pháp của câu lệnh for": "Syntax of the for statement",
    "Cú pháp:": "Syntax:",
    "<khối lệnh lặp>": "<loop body>",
    "Lưu ý:": "Note:",
    "range (n): vùng giá trị gồm n số từ 0 đến n-1": "range (n): a range of n numbers from 0 to n-1",
    "Tổng này có giá trị là 45.": "The value of this sum is 45.",
    "Giải thích: k có giá trị từ 0 đến 9 (10 giá trị) tương ứng với 10 vòng lặp của lệnh for:": "Explanation: k takes the values 0 to 9 (10 values), one for each of the 10 repetitions of the for loop:",
    "Ví dụ về câu lệnh for": "Examples of the for statement",
    "Ví dụ 1: Tính tổng các số tự nhiên chẵn nhỏ hơn n, với n cho trước (n=10)": "Example 1: Find the sum of the even natural numbers less than a given n (n=10)",
    "Kiểm tra từng số tự nhiên từ 0 đến n-1: sử dụng lệnh lặp for với vùng giá trị là n": "Check each natural number from 0 to n-1: use a for loop over range(n)",
    "Câu lệnh kiểm tra một số tự nhiên là số chẵn:": "The statement that checks if a natural number is even:",
    "if k%2==0: <lệnh tính tổng>": "if k%2==0: <add k to the sum>",
    "Câu lệnh tính tổng: S=S+k": "The statement that adds to the sum: S=S+k",
    "Chương trình:": "Program:",
    "k=0: 0%2==0 (Đúng)  S=S+k=0+0=0": "k=0: 0%2==0 (True) → S=S+k=0+0=0",
    "k=1: 1%2==0 (Sai)  không thực hiện lệnh S=S+k": "k=1: 1%2==0 (False) → S=S+k is not executed",
    "k=2: 2%2==0 (Đúng)  S=S+k=0+2=2": "k=2: 2%2==0 (True) → S=S+k=0+2=2",
    "k=3: 3%2==0 (Sai)  không thực hiện lệnh S=S+k": "k=3: 3%2==0 (False) → S=S+k is not executed",
    "k=4: 4%2==0 (Đúng)  S=S+k=2+4=6": "k=4: 4%2==0 (True) → S=S+k=2+4=6",
    "k=5: 5%2==0 (Sai)  không thực hiện lệnh S=S+k": "k=5: 5%2==0 (False) → S=S+k is not executed",
    "k=6: 6%2==0 (Đúng)  S=S+k=6+6=12": "k=6: 6%2==0 (True) → S=S+k=6+6=12",
    "k=7: 7%2==0 (Sai)  không thực hiện lệnh S=S+k": "k=7: 7%2==0 (False) → S=S+k is not executed",
    "k=8: 8%2==0 (Đúng)  S=S+k=12+8=20": "k=8: 8%2==0 (True) → S=S+k=12+8=20",
    "k=9: 9%2==0 (Sai)  không thực hiện lệnh S=S+k": "k=9: 9%2==0 (False) → S=S+k is not executed",
    "Ví dụ về câu lệnh lặp": "Examples of loops",
    "Ví dụ 2:": "Example 2:",
    "Đếm các số nguyên nhỏ hơn n (n=20) và là bội của 3": "Count the integers less than n (n=20) that are multiples of 3",
    "Kiểm tra từng số nguyên từ 0 đến n-1: sử dụng lệnh lặp for với vùng giá trị là n": "Check each integer from 0 to n-1: use a for loop over range(n)",
    "Câu lệnh kiểm tra một số nguyên là bội của 3:": "The statement that checks if an integer is a multiple of 3:",
    "if k%3==0: <thực hiện lệnh đếm>": "if k%3==0: <count it>",
    "Câu lệnh đếm: C=C+1": "The counting statement: C=C+1",
    "k=0: 0%3==0 (Đúng)  C=C+1=0+1=1": "k=0: 0%3==0 (True) → C=C+1=0+1=1",
    "k=1: 1%3==0 (Sai)  không thực hiện lệnh C=C+1": "k=1: 1%3==0 (False) → C=C+1 is not executed",
    "k=2: 2%3==0 (Sai)  không thực hiện lệnh C=C+1": "k=2: 2%3==0 (False) → C=C+1 is not executed",
    "k=3: 3%3==0 (Đúng)  C=C+1=1+1=2": "k=3: 3%3==0 (True) → C=C+1=1+1=2",
    "k=4: 4%3==0 (Sai)  không thực hiện lệnh C=C+1": "k=4: 4%3==0 (False) → C=C+1 is not executed",
    "k=5: 5%3==0 (Sai)  không thực hiện lệnh C=C+1": "k=5: 5%3==0 (False) → C=C+1 is not executed",
    "k=6: 6%3==0 (Đúng)  C=C+1=2+1=3": "k=6: 6%3==0 (True) → C=C+1=2+1=3",
    "k=7: 7%3==0 (Sai)  không thực hiện lệnh C=C+1": "k=7: 7%3==0 (False) → C=C+1 is not executed",
    "k=8: 8%3==0 (Sai)  không thực hiện lệnh C=C+1": "k=8: 8%3==0 (False) → C=C+1 is not executed",
    "k=9: 9%3==0 (Đúng)  C=C+1=3+1=4": "k=9: 9%3==0 (True) → C=C+1=3+1=4",
    "Cho n=10:": "Let n=10:",
    "Kết quả của chương trình trên: S=55": "Result of the program above: S=55",
    "So sánh:": "Comparison:",
    "Giá trị S trong đoạn chương trình trên với tổng 1+2+…+n là bằng nhau": "The value of S in the program above is equal to the sum 1+2+…+n",
    "range(): lệnh tạo vùng giá trị": "range(): the command that creates a range of values",
    "range(stop): 0  stop-1": "range(stop): 0 → stop-1",
    "range(10): 0  9 (0, 1, 2, 3, …9)": "range(10): 0 → 9 (0, 1, 2, 3, …9)",
    "range(n): 0  n-1": "range(n): 0 → n-1",
    "range(start,stop): start  stop-1": "range(start,stop): start → stop-1",
    "range(1,10): 1  9 (1, 2, 3, …9)": "range(1,10): 1 → 9 (1, 2, 3, …9)",
    "range(1,n): 1  n-1": "range(1,n): 1 → n-1",
    "range(100,1): vùng rỗng": "range(100,1): an empty range",
    "THỰC HÀNH": "HANDS-ON PRACTICE",
    "Nhiệm vụ 1.": "Task 1.",
    "Nhập số tự nhiên n từ bàn phím và in ra màn hình dãy các ước số của n theo chiều ngang màn hình. Ví dụ nếu n=10 thì chương trình sẽ in ra dãy số 1, 2, 5, 10.": "Enter a natural number n from the keyboard and print all the divisors of n on one line. For example, if n=10, the program prints 1, 2, 5, 10.",
    "Kiểm tra từng số tự nhiên từ 1 đến n: sử dụng lệnh lặp for với vùng giá trị là range(1, n+1)": "Check each natural number from 1 to n: use a for loop over range(1, n+1)",
    "Câu lệnh kiểm tra một số tự nhiên là ước của n: if n%k==0: <in ra màn hình>": "The statement that checks if a number is a divisor of n: if n%k==0: <print it>",
    "Câu lệnh in ra màn hình theo chiều ngang: print(k, end=\" \")":"The statement that prints on one line: print(k, end=\" \")",
    "Nhiệm vụ 2.": "Task 2.",
    "Nhập số tự nhiên n từ bàn phím và đếm số các ước số thực sự của n. Ước số thực sự của n là số tự nhiên k<n và là ước của n.": "Enter a natural number n from the keyboard and count the proper divisors of n. A proper divisor of n is a natural number k<n that divides n.",
    "Kiểm tra từng số tự nhiên từ 1 đến n-1: sử dụng lệnh lặp for với vùng giá trị là range (1, n)": "Check each natural number from 1 to n-1: use a for loop over range (1, n)",
    "Câu lệnh kiểm tra một số tự nhiên là ước của n: if n%k==0: <đếm các ước số>": "The statement that checks if a number is a divisor of n: if n%k==0: <count it>",
    "Câu lệnh đếm các ước số: count =count+1": "The statement that counts the divisors: count =count+1",
    "LUYỆN TẬP": "EXERCISES",
    "1. Đoạn chương trình trên in ra kết quả là bình phương của tổng các số tự nhiên liên tiếp từ 0 đến n.": "1. The program above prints the square of the sum of the natural numbers from 0 to n.",
    "Tính tổng các số tự nhiên từ 0 đến n": "Find the sum of the natural numbers from 0 to n",
    "Bình phương tổng và in ra màn hình kết quả":"Square the sum (S*S) and print the result",
    "n = int(input(\"Nhập số tự nhiên n:\"))": "n = int(input(\"Enter a natural number n:\"))",
    "VẬN DỤNG": "APPLICATION",
    "1. Chương trình:": "1. Program:",
    "2. Chương trình:": "2. Program:",
    "n=int(input(\"Nhập số tự nhiên n:\"))": "n=int(input(\"Enter a natural number n:\"))"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 20: the for loop.", "Hôm nay chúng ta học Bài 20: Câu lệnh lặp for."],
        ["With a loop, the computer can repeat a job many times, and we only write a few lines of code.", "Với lệnh lặp, máy tính lặp lại một việc nhiều lần mà ta chỉ cần viết vài dòng lệnh."]
      ],
      lenh: [
        ["Open your textbooks to page 105, please.", "Các em mở sách trang 105."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["loop", "/luːp/", "vòng lặp, lệnh lặp"], ["for loop", "/fɔː(r) luːp/", "lệnh lặp for"], ["repeat", "/rɪˈpiːt/", "lặp lại"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objective of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will learn the for statement: a loop with a known number of repetitions.", "Ta học câu lệnh for: lệnh lặp với số lần lặp biết trước."],
        ["We will also learn the range command, which creates a range of values for the loop.", "Ta cũng học lệnh range, lệnh tạo vùng giá trị cho vòng lặp."]
      ],
      hoiGV: [["Who can read the objective aloud?", "Em nào đọc to mục tiêu?", "The for statement – a loop with a known number of repetitions."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["repetition", "/ˌrepəˈtɪʃn/", "lần lặp, sự lặp lại"], ["known", "/nəʊn/", "biết trước"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "REPEAT",
          hang: [
            { dap: "TRUE", vt: 1, goiY: { vi: "Giá trị lôgic “đúng” trong Python, ví dụ kết quả của 5 > 3.", en: "The Boolean value that means “correct” in Python, for example the result of 5 > 3." } },
            { dap: "ELSE", vt: 0, goiY: { vi: "Từ khóa đi sau if, chỉ phần lệnh thực hiện khi điều kiện sai.", en: "The keyword after if for the part that runs when the condition is false." } },
            { dap: "PRINT", vt: 0, goiY: { vi: "Lệnh đưa thông tin ra màn hình.", en: "The command that shows information on the screen." } },
            { dap: "VARIABLE", vt: 7, goiY: { vi: "Tên dùng để lưu một giá trị. Trong lệnh x = 5 thì x là một …", en: "A name that stores a value. In x = 5, x is a …" } },
            { dap: "FALSE", vt: 1, goiY: { vi: "Giá trị lôgic “sai”, ví dụ kết quả của 3 > 5.", en: "The Boolean value that means “wrong”, for example the result of 3 > 5." } },
            { dap: "INPUT", vt: 4, goiY: { vi: "Lệnh nhập dữ liệu từ bàn phím.", en: "The command that reads data from the keyboard." } }
          ],
          loiKet: { vi: "REPEAT – lặp lại! Hôm nay ta học lệnh lặp for: máy tính lặp lại công việc thay cho ta.", en: "REPEAT! Today we learn the for loop: the computer repeats the work for us." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lessons 17 to 19: variables, if and else, True and False.", "Các hàng ngang là từ của Bài 17 đến Bài 19: biến, if và else, True và False."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "V-A-R-I-A-B-L-E…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "REPEAT – to do something again and again (lặp lại)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại kiến thức Bài 17–19 (biến, input, print, if–else, True/False) và dẫn vào bài: từ khóa REPEAT (lặp lại). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài (các trò ôn tập cuối bài cộng tiếp)."
    },

    /* ---- Thêm: khởi động ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Khởi động: Những việc lặp đi lặp lại", en: "Warm-up: Doing the same job again and again" },
      khoi: [
        { p: { vi: "Em cần in dòng chữ “Xin chào” 10 lần. Em sẽ viết 10 lệnh print giống nhau sao? Nếu là 1000 lần thì sao?", en: "You need to print “Hello” 10 times. Will you write 10 print commands? What about 1000 times?" } },
        { ds: [
          { vi: "Đọc tên từng bạn trong lớp 30 học sinh: việc “đọc tên một bạn” lặp lại 30 lần.", en: "Read the names of 30 students: the job “read one name” is repeated 30 times." },
          { vi: "Đếm các số chia hết cho 3 từ 1 đến 50: việc “kiểm tra một số” lặp lại 50 lần.", en: "Count the numbers from 1 to 50 that are divisible by 3: the job “check one number” is repeated 50 times." },
          { vi: "→ Ngôn ngữ lập trình có cấu trúc lặp để viết ngắn gọn những việc lặp đi lặp lại.", en: "→ Programming languages have loops to write repeated jobs in a short way." }
        ] }
      ],
      giang: [
        ["In everyday life, we often do the same job many times.", "Trong cuộc sống, ta thường làm một việc nhiều lần."],
        ["Look at the two examples from the textbook. What job is repeated? How many times?", "Nhìn hai ví dụ trong sách. Việc nào được lặp lại? Lặp bao nhiêu lần?"],
        ["Computers are very good at repeating. Today we tell the computer to repeat with the for loop.", "Máy tính rất giỏi lặp lại. Hôm nay ta ra lệnh cho máy lặp bằng lệnh for."]
      ],
      hoiGV: [
        ["To read the names of 30 students, what job is repeated? How many times?", "Để đọc tên 30 bạn, việc nào được lặp lại? Bao nhiêu lần?", "Reading one name – 30 times (đọc tên một bạn – 30 lần)."],
        ["To count the numbers divisible by 3 from 1 to 50, what job is repeated?", "Để đếm các số chia hết cho 3 từ 1 đến 50, việc nào được lặp lại?", "Checking one number – 50 times (kiểm tra một số – 50 lần)."]
      ],
      lenh: [["Think for a moment, then raise your hand.", "Các em suy nghĩ một chút rồi giơ tay."]],
      tu: [["divisible by", "/dɪˈvɪzəbl baɪ/", "chia hết cho"], ["again and again", "/əˈɡen ənd əˈɡen/", "lặp đi lặp lại"]],
      meo: "Đây là phần Khởi động của SGK (tr. 105). Có thể bỏ qua nếu thiếu thời gian."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: the for statement. Part two: the range command.", "Phần 1: lệnh for. Phần 2: lệnh range."]
      ],
      tu: [["statement", "/ˈsteɪtmənt/", "câu lệnh"], ["range", "/reɪndʒ/", "vùng giá trị"]]
    },

    /* ===== 4. Bài toán tính tổng ===== */
    {
      ppt: 4, tieu: { vi: "Bài toán: tổng 10 số tự nhiên đầu tiên", en: "Problem: the sum of the first 10 natural numbers" },
      giang: [
        ["Here is our problem: find the sum of the first ten natural numbers, from 0 to 9.", "Bài toán: tính tổng 10 số tự nhiên đầu tiên, từ 0 đến 9."],
        ["We start from 0, then add 1, add 2, add 3… and finally add 9.", "Ta bắt đầu từ 0, cộng 1, cộng 2, cộng 3… cuối cùng cộng 9."],
        ["Each step is the same job: add the next number to the sum. The answer is 45.", "Mỗi bước là cùng một việc: cộng số tiếp theo vào tổng. Kết quả là 45."]
      ],
      hoiGV: [
        ["What are the first ten natural numbers?", "Mười số tự nhiên đầu tiên là những số nào?", "0, 1, 2, …, 9."],
        ["What is 0 + 1 + 2 + … + 9?", "0 + 1 + 2 + … + 9 bằng bao nhiêu?", "45"],
        ["Which job is repeated?", "Việc nào được lặp lại?", "Adding the next number to the sum (cộng số tiếp theo vào tổng)."]
      ],
      tu: [["sum", "/sʌm/", "tổng"], ["natural number", "/ˈnætʃrəl ˈnʌmbə(r)/", "số tự nhiên"], ["add", "/æd/", "cộng"]]
    },

    /* ===== 5. Viết thành chương trình ===== */
    {
      ppt: 5, tieu: { vi: "Viết bài toán thành chương trình", en: "Writing the problem as a program" },
      giang: [
        ["In Python, we use a variable called Tong to keep the sum. First, Tong equals 0.", "Trong Python, ta dùng biến Tong để lưu tổng. Đầu tiên Tong = 0."],
        ["Then we write Tong = Tong + 0, Tong = Tong + 1, … up to Tong = Tong + 9.", "Rồi ta viết Tong = Tong + 0, Tong = Tong + 1, … đến Tong = Tong + 9."],
        ["That is ten lines that look almost the same. It is long and boring!", "Đó là mười dòng gần như giống nhau. Dài và nhàm chán!"]
      ],
      hoiGV: [
        ["How many lines do we need to add 0 to 9 like this?", "Cộng từ 0 đến 9 theo cách này cần bao nhiêu dòng?", "Ten lines (mười dòng)."],
        ["And to add 0 to 999?", "Còn cộng từ 0 đến 999 thì sao?", "One thousand lines – too long! (một nghìn dòng – quá dài)"]
      ],
      tu: [["variable", "/ˈveəriəbl/", "biến"], ["boring", "/ˈbɔːrɪŋ/", "nhàm chán"]],
      meo: "Gợi tình huống có vấn đề: các dòng chỉ khác nhau ở một con số (0, 1, …, 9) → thay số đó bằng một biến chạy, ta có vòng lặp."
    },

    /* ===== 6. Video: mô phỏng vòng lặp ===== */
    {
      ppt: 6, tieu: { vi: "Mô phỏng vòng lặp (làm mẫu)", en: "How the loop works (demo)" },
      giang: [
        ["Watch me on the computer. Look at the box called Tong. Its value changes after each step: 0, 1, 3, 6, 10… and finally 45.", "Các em xem thầy/cô làm mẫu trên máy. Nhìn chiếc hộp tên Tong: giá trị thay đổi sau mỗi bước: 0, 1, 3, 6, 10… cuối cùng là 45."],
        ["The ten lines become only two lines: for i in range(10), then Tong = Tong + i.", "Mười dòng lệnh chỉ còn hai dòng: for i in range(10), rồi Tong = Tong + i."],
        ["The loop runs ten times, with i = 0, 1, 2, … 9. We know the number of repetitions before the loop starts.", "Vòng lặp chạy mười lần với i = 0, 1, 2, … 9. Số lần lặp được biết trước khi lặp."]
      ],
      hoiGV: [
        ["What is the value of Tong after the third step?", "Sau bước thứ ba, Tong bằng bao nhiêu?", "3 (0 + 1 + 2)."],
        ["How many times does the loop run?", "Vòng lặp chạy bao nhiêu lần?", "Ten times (mười lần)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."], ["Click the play button.", "Bấm nút phát."]],
      tu: [["value", "/ˈvæljuː/", "giá trị"], ["number of repetitions", "/ˈnʌmbə(r) əv ˌrepəˈtɪʃnz/", "số lần lặp"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 7. Sơ đồ khối ===== */
    {
      ppt: 7, tieu: { vi: "Sơ đồ khối của lệnh for", en: "Flowchart of the for loop" },
      giang: [
        ["This is the flowchart of the for loop. First, i equals 0. Then the computer runs the block of statements.", "Đây là sơ đồ khối của lệnh for. Đầu tiên i = 0. Rồi máy thực hiện khối lệnh."],
        ["Then it checks the condition: is i less than n minus 1? If true, i increases by 1 and the block runs again.", "Sau đó máy kiểm tra điều kiện i < n − 1. Nếu đúng, i tăng thêm 1 và khối lệnh chạy lại."],
        ["If false, the loop stops. So the block runs with i = 0, 1, …, n − 1: exactly n times.", "Nếu sai, vòng lặp dừng. Vậy khối lệnh chạy với i = 0, 1, …, n − 1: đúng n lần."]
      ],
      hoiGV: [
        ["When n is 10, what is the last value of i?", "Khi n = 10, giá trị cuối cùng của i là bao nhiêu?", "9 – when i = 9, 9 < 9 is false, so the loop stops (9 < 9 sai nên dừng)."],
        ["How many times does the block run when n is 10?", "Khi n = 10, khối lệnh chạy bao nhiêu lần?", "Ten times: i = 0, 1, …, 9."]
      ],
      tu: [["flowchart", "/ˈfləʊtʃɑːt/", "sơ đồ khối"], ["condition", "/kənˈdɪʃn/", "điều kiện"], ["block of statements", "/blɒk əv ˈsteɪtmənts/", "khối lệnh"], ["increase", "/ɪnˈkriːs/", "tăng"]],
      meo: "Điều kiện “i<10-1” (i<n-1) trên slide là ĐÚNG, giống Hình 20.1 SGK, vì trong sơ đồ khối lệnh được thực hiện TRƯỚC rồi mới kiểm tra: i = 8 → 8<9 đúng → i = 9 → chạy khối lệnh với i = 9 → 9<9 sai → dừng; khối lệnh chạy đủ 10 lần (i = 0…9). Học sinh hay nhầm là “kiểm tra trước” và tưởng chỉ chạy 9 lần – nên lần theo sơ đồ cùng cả lớp. Lưu ý nhỏ: sơ đồ chỉ đúng khi n ≥ 1; với n = 0 thì range(0) rỗng, for không chạy lần nào nhưng sơ đồ vẫn chạy khối lệnh 1 lần."
    },

    /* ===== 8. Cú pháp ===== */
    {
      ppt: 8, tieu: { vi: "Cú pháp của câu lệnh for", en: "Syntax of the for statement" },
      giang: [
        ["Here is the syntax: for, a variable, in, range of n, and a colon.", "Cú pháp: for, tên biến, in, range(n), và dấu hai chấm."],
        ["The loop body is on the next lines. It must be indented, usually four spaces.", "Khối lệnh lặp viết ở các dòng sau, phải thụt lề, thường là bốn dấu cách."],
        ["Note: range of n gives n numbers, from 0 to n minus 1.", "Lưu ý: range(n) cho n số, từ 0 đến n − 1."],
        ["Remember: for is a loop with a known number of repetitions.", "Ghi nhớ: for là lệnh lặp với số lần biết trước."]
      ],
      hoiGV: [
        ["What do we put at the end of the for line?", "Cuối dòng for phải có gì?", "A colon (:) – dấu hai chấm."],
        ["What numbers does range(10) give?", "range(10) cho những số nào?", "0, 1, 2, …, 9 – ten numbers."],
        ["Why do we indent the loop body?", "Vì sao phải thụt lề khối lệnh lặp?", "So Python knows which statements are repeated (để Python biết lệnh nào được lặp)."]
      ],
      lenh: [["Copy the syntax into your notebook.", "Các em chép cú pháp vào vở."]],
      tu: [["syntax", "/ˈsɪntæks/", "cú pháp"], ["loop body", "/luːp ˈbɒdi/", "khối lệnh lặp"], ["indent", "/ɪnˈdent/", "thụt lề"], ["colon", "/ˈkəʊlən/", "dấu hai chấm"]]
    },

    /* ===== 9. Hoạt động 1 ===== */
    {
      ppt: 9, tieu: { vi: "Hoạt động 1: Làm quen với lệnh lặp for", en: "Activity 1: Getting to know the for loop" },
      giang: [
        ["Activity 1. Run this code in interactive mode to find the sum 0 + 1 + … + 9.", "Hoạt động 1. Chạy đoạn lệnh này ở chế độ gõ lệnh trực tiếp để tính tổng 0 + 1 + … + 9."],
        ["The sum is 45. k takes the values 0 to 9, one value for each of the ten repetitions.", "Tổng bằng 45. k nhận các giá trị từ 0 đến 9, mỗi giá trị ứng với một lần lặp."],
        ["Let's follow S step by step: 0, 1, 3, 6, 10, 15, 21, 28, 36, 45.", "Cùng theo dõi S từng bước: 0, 1, 3, 6, 10, 15, 21, 28, 36, 45."]
      ],
      hoiGV: [
        ["What is the value of S at the end?", "Cuối cùng S bằng bao nhiêu?", "45"],
        ["When k is 4, what is S?", "Khi k = 4, S bằng bao nhiêu?", "10 (6 + 4)."],
        ["Can you explain the result?", "Em giải thích kết quả được không?", "k goes from 0 to 9 and each value is added to S (k chạy từ 0 đến 9, cộng dồn vào S)."]
      ],
      tu: [["step by step", "/step baɪ step/", "từng bước"], ["explain", "/ɪkˈspleɪn/", "giải thích"]],
      meo: "Khi gõ ở chế độ trực tiếp (>>>), sau dòng S = S + k phải nhấn Enter thêm một lần (dòng trống) để kết thúc khối for rồi mới gõ print(S); trong hình SGK không thấy dấu nhắc … của dòng thụt lề."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: tổng 0 + 1 + … + 9", en: "Try it: the sum 0 + 1 + … + 9" },
      khoi: [
        { p: { vi: "Bấm ▶ Chạy. Ô bên phải in ra giá trị của k và S sau mỗi lần lặp.", en: "Click ▶ Chạy (Run). The right cell shows k and S after each repetition." } },
        { cot: [
          [{ py: "S = 0\nfor k in range(10):\n    S = S + k\nprint(S)" }],
          [{ py: "S = 0\nfor k in range(10):\n    S = S + k\n    print(\"k =\", k, \"S =\", S)" }]
        ] },
        { ghiNho: [
          { vi: "Lệnh nằm trong khối lặp (thụt lề) được lặp lại; lệnh không thụt lề chỉ chạy một lần sau vòng lặp.", en: "Indented statements are repeated; a statement that is not indented runs once, after the loop." }
        ] }
      ],
      giang: [
        ["Let's run the code and check the answer 45.", "Cùng chạy mã để kiểm tra đáp án 45."],
        ["In the right cell, print is inside the loop, so it prints ten lines.", "Ở ô bên phải, print nằm trong vòng lặp nên in ra mười dòng."]
      ],
      hoiGV: [
        ["Change range(10) to range(101). What is the sum now?", "Đổi range(10) thành range(101). Tổng bây giờ là bao nhiêu?", "5050 (0 + 1 + … + 100)."],
        ["Why does the right cell print ten lines?", "Vì sao ô bên phải in mười dòng?", "Because print is indented, so it is inside the loop (print thụt lề nên nằm trong vòng lặp)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Lệnh for k in range(5): lặp bao nhiêu lần?", en: "How many times does for k in range(5): repeat?" },
          chon: [{ vi: "4 lần", en: "4 times" }, { vi: "5 lần", en: "5 times" }, { vi: "6 lần", en: "6 times" }, { vi: "1 lần", en: "once" }],
          dung: 1,
          giai: { vi: "range(5) gồm 5 số 0, 1, 2, 3, 4 nên lặp 5 lần.", en: "range(5) has 5 numbers: 0, 1, 2, 3, 4, so it repeats 5 times." }
        } },
        { hoi: {
          cau: { vi: "Trong vòng lặp for k in range(10):, giá trị cuối cùng của k là?", en: "In the loop for k in range(10):, what is the last value of k?" },
          chon: [{ vi: "10", en: "10" }, { vi: "9", en: "9" }, { vi: "11", en: "11" }, { vi: "0", en: "0" }],
          dung: 1,
          giai: { vi: "range(10) đi từ 0 đến 10 − 1 = 9.", en: "range(10) goes from 0 to 10 − 1 = 9." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 10. Ví dụ 1 ===== */
    {
      ppt: 10, tieu: { vi: "Ví dụ 1: tổng các số chẵn nhỏ hơn n", en: "Example 1: the sum of even numbers less than n" },
      giang: [
        ["Example 1: find the sum of the even natural numbers less than n, with n = 10.", "Ví dụ 1: tính tổng các số tự nhiên chẵn nhỏ hơn n, với n = 10."],
        ["We check each number from 0 to n minus 1, so we use for k in range(n).", "Ta kiểm tra từng số từ 0 đến n − 1, nên dùng for k in range(n)."],
        ["A number is even when k percent 2 equals 0. Then we add it: S = S + k.", "Một số là chẵn khi k % 2 == 0. Khi đó ta cộng vào tổng: S = S + k."]
      ],
      hoiGV: [
        ["How do we check if k is even?", "Kiểm tra k là số chẵn thế nào?", "k % 2 == 0 (k chia 2 dư 0)."],
        ["Why do we use two equal signs?", "Vì sao dùng hai dấu bằng?", "== compares two values; = is assignment (== là so sánh, = là gán)."],
        ["Which line is inside the if?", "Dòng nào nằm trong lệnh if?", "S = S + k"]
      ],
      tu: [["even number", "/ˈiːvn ˈnʌmbə(r)/", "số chẵn"], ["odd number", "/ɒd ˈnʌmbə(r)/", "số lẻ"], ["remainder", "/rɪˈmeɪndə(r)/", "số dư"], ["check", "/tʃek/", "kiểm tra"]],
      meo: "Chỉ cho học sinh hai mức thụt lề: if thụt 1 mức (trong for), S = S + k thụt 2 mức (trong if); print(S) không thụt lề nên chạy sau khi lặp xong."
    },

    /* ===== 11. Lần theo Ví dụ 1 ===== */
    {
      ppt: 11, tieu: { vi: "Ví dụ 1: lần theo từng vòng lặp", en: "Example 1: tracing each repetition" },
      giang: [
        ["Let's trace the program. When k is 0, 0 percent 2 equals 0 is true, so S = 0.", "Cùng lần theo chương trình. k = 0: 0 % 2 == 0 đúng, nên S = 0."],
        ["When k is 1, the condition is false, so S = S + k is not executed.", "k = 1: điều kiện sai, không thực hiện S = S + k."],
        ["Only 0, 2, 4, 6 and 8 are added. The result is 20.", "Chỉ cộng 0, 2, 4, 6 và 8. Kết quả là 20."]
      ],
      hoiGV: [
        ["What is S after k = 6?", "Sau k = 6, S bằng bao nhiêu?", "12"],
        ["What does the program print?", "Chương trình in ra gì?", "20 (0 + 2 + 4 + 6 + 8)."]
      ],
      tu: [["trace", "/treɪs/", "lần theo, dò từng bước"], ["execute", "/ˈeksɪkjuːt/", "thực hiện"]]
    },

    /* ===== 12. Video Ví dụ 1 ===== */
    {
      ppt: 12, tieu: { vi: "Chạy Ví dụ 1 (làm mẫu)", en: "Running Example 1 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Example 1 is typed and run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chương trình Ví dụ 1 được gõ và chạy trong Python IDLE."],
        ["Look at the indentation and check the result: 20.", "Chú ý cách thụt lề và kiểm tra kết quả: 20."]
      ],
      hoiGV: [["Is the result the same as our trace?", "Kết quả có giống khi ta lần theo không?", "Yes, 20."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["indentation", "/ˌɪndenˈteɪʃn/", "sự thụt lề"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 13. Ví dụ 2 ===== */
    {
      ppt: 13, tieu: { vi: "Ví dụ 2: đếm các bội của 3", en: "Example 2: counting multiples of 3" },
      giang: [
        ["Example 2: count the numbers less than 20 that are multiples of 3.", "Ví dụ 2: đếm các số nhỏ hơn 20 là bội của 3."],
        ["k is a multiple of 3 when k percent 3 equals 0.", "k là bội của 3 khi k % 3 == 0."],
        ["We use a counter C. It starts at 0, and each time we find a multiple of 3, C = C + 1.", "Ta dùng biến đếm C, bắt đầu bằng 0; mỗi khi gặp một bội của 3 thì C = C + 1."]
      ],
      hoiGV: [
        ["How do we check if k is a multiple of 3?", "Kiểm tra k là bội của 3 thế nào?", "k % 3 == 0"],
        ["What is the difference between S = S + k and C = C + 1?", "S = S + k và C = C + 1 khác nhau thế nào?", "S = S + k adds k to a sum; C = C + 1 counts one more (cộng dồn và đếm)."]
      ],
      tu: [["multiple", "/ˈmʌltɪpl/", "bội số"], ["count", "/kaʊnt/", "đếm"], ["counter", "/ˈkaʊntə(r)/", "biến đếm"]],
      meo: "Slide (giống SGK) ghi “số nguyên nhỏ hơn n” nhưng vòng lặp chỉ xét 0…n−1 (không xét số âm) và có đếm cả số 0 → kết quả là 7 (0, 3, 6, 9, 12, 15, 18), không phải 6. Nên hỏi học sinh: “Vì sao được 7 mà không phải 6?”."
    },

    /* ===== 14. Lần theo Ví dụ 2 ===== */
    {
      ppt: 14, tieu: { vi: "Ví dụ 2: lần theo từng vòng lặp", en: "Example 2: tracing each repetition" },
      giang: [
        ["Let's trace. When k is 0, 0 percent 3 equals 0 is true, so C becomes 1.", "Cùng lần theo. k = 0: 0 % 3 == 0 đúng, C thành 1."],
        ["k = 3, 6, 9 are also multiples of 3, so C is 4 after k = 9.", "k = 3, 6, 9 cũng là bội của 3, nên sau k = 9 thì C = 4."],
        ["Let's continue: 12, 15 and 18. The final result is 7.", "Ta làm tiếp: 12, 15 và 18. Kết quả cuối cùng là 7."]
      ],
      hoiGV: [
        ["Continue the trace. What is C after k = 15?", "Làm tiếp. Sau k = 15, C bằng bao nhiêu?", "6"],
        ["What does the program print?", "Chương trình in ra gì?", "7"]
      ],
      meo: "Slide dừng ở k = 9 (C = 4) rồi “…”; cho học sinh làm tiếp: k = 12 → 5, k = 15 → 6, k = 18 → 7, các k còn lại không thỏa; in ra 7."
    },

    /* ===== 15. Video Ví dụ 2 ===== */
    {
      ppt: 15, tieu: { vi: "Chạy Ví dụ 2 (làm mẫu)", en: "Running Example 2 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Example 2 is run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình Ví dụ 2 trong Python IDLE."],
        ["Check the result: 7.", "Kiểm tra kết quả: 7."]
      ],
      hoiGV: [["Why is the answer 7, not 6?", "Vì sao đáp án là 7 chứ không phải 6?", "Because 0 is also counted: 0 % 3 == 0 (số 0 cũng được đếm)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: Ví dụ 1 và Ví dụ 2", en: "Try it: Example 1 and Example 2" },
      khoi: [
        { p: { vi: "Chạy hai chương trình, rồi đổi n (ví dụ n = 100) và chạy lại.", en: "Run both programs, then change n (for example n = 100) and run them again." } },
        { cot: [
          [{ py: "n = 10\nS = 0\nfor k in range(n):\n    if k%2 == 0:\n        S = S + k\nprint(S)" }],
          [{ py: "n = 20\nC = 0\nfor k in range(n):\n    if k%3 == 0:\n        C = C + 1\nprint(C)" }]
        ] }
      ],
      giang: [
        ["Run the two programs. You should get 20 and 7.", "Chạy hai chương trình. Kết quả phải là 20 và 7."],
        ["Now change the code: find the sum of the odd numbers less than 10.", "Bây giờ sửa mã: tính tổng các số lẻ nhỏ hơn 10."]
      ],
      hoiGV: [
        ["How do we change the condition for odd numbers?", "Sửa điều kiện thế nào để lấy số lẻ?", "if k%2 == 1: (or k%2 != 0) – the sum is 25."],
        ["How many multiples of 3 are less than 30?", "Có bao nhiêu bội của 3 nhỏ hơn 30?", "10 (0, 3, …, 27)."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 16. Câu hỏi so sánh ===== */
    {
      ppt: 16, tieu: { vi: "Câu hỏi: so sánh S với 1 + 2 + … + n", en: "Question: compare S with 1 + 2 + … + n" },
      giang: [
        ["Question: for a given n, compare S in this code with the sum 1 + 2 + … + n.", "Câu hỏi: với n cho trước, so sánh S trong đoạn chương trình với tổng 1 + 2 + … + n."],
        ["Let n be 10. range(1, 11) gives 1, 2, …, 10, so S = 1 + 2 + … + 10 = 55.", "Cho n = 10. range(1, 11) cho 1, 2, …, 10 nên S = 1 + 2 + … + 10 = 55."],
        ["So S is equal to the sum 1 + 2 + … + n.", "Vậy S bằng tổng 1 + 2 + … + n."]
      ],
      hoiGV: [
        ["What numbers does range(1, n+1) give?", "range(1, n+1) cho những số nào?", "1, 2, …, n."],
        ["Are they equal?", "Hai giá trị có bằng nhau không?", "Yes, they are equal (bằng nhau)."]
      ],
      tu: [["compare", "/kəmˈpeə(r)/", "so sánh"], ["equal", "/ˈiːkwəl/", "bằng nhau"], ["given", "/ˈɡɪvn/", "cho trước"]],
      meo: "Câu hỏi này dùng range(1, n+1) – dạng range(start, stop) sẽ học ở phần 2; có thể dùng để dẫn sang phần 2."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Điều kiện nào kiểm tra k là số chẵn?", en: "Which condition checks that k is even?" },
          chon: [{ vi: "k%2 == 1", en: "k%2 == 1" }, { vi: "k//2 == 0", en: "k//2 == 0" }, { vi: "k%2 == 0", en: "k%2 == 0" }, { vi: "k%2 = 0", en: "k%2 = 0" }],
          dung: 2,
          giai: { vi: "Số chẵn chia 2 dư 0: k%2 == 0. Viết k%2 = 0 (một dấu bằng) là lỗi cú pháp.", en: "An even number has remainder 0 when divided by 2: k%2 == 0. k%2 = 0 (one equal sign) is a syntax error." }
        } },
        { ma: "C = 0\nfor k in range(10):\n    if k%5 == 0:\n        C = C + 1\nprint(C)" },
        { hoi: {
          cau: { vi: "Đoạn lệnh trên in ra gì?", en: "What does the code above print?" },
          chon: [{ vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "5", en: "5" }, { vi: "10", en: "10" }],
          dung: 1,
          giai: { vi: "k = 0 và k = 5 thỏa k%5 == 0, nên C = 2.", en: "k = 0 and k = 5 make k%5 == 0 true, so C = 2." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 17. Chuyển sang phần 2 ===== */
    {
      ppt: 17, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: the range command.", "Bây giờ chúng ta chuyển sang phần 2: lệnh range."]]
    },

    /* ===== 18. Hoạt động 2 ===== */
    {
      ppt: 18, tieu: { vi: "Hoạt động 2: vùng giá trị của range()", en: "Activity 2: the values of range()" },
      giang: [
        ["Activity 2. Look at the two for loops and compare the results.", "Hoạt động 2. Quan sát hai lệnh for và so sánh kết quả."],
        ["range(3, 10) gives 3, 4, 5, 6, 7, 8, 9. It starts at 3 and stops before 10.", "range(3, 10) cho 3, 4, 5, 6, 7, 8, 9: bắt đầu từ 3, dừng trước 10."],
        ["range(0, 15) gives 0 to 14. Here print has end equals a space, so the numbers are on one line.", "range(0, 15) cho 0 đến 14. Lệnh print có end = \" \" nên các số in trên một hàng ngang."]
      ],
      hoiGV: [
        ["Is 10 in range(3, 10)?", "Số 10 có trong range(3, 10) không?", "No. The range stops at 9 (không, dừng ở 9)."],
        ["What does end = \" \" do?", "end = \" \" có tác dụng gì?", "It prints a space instead of a new line, so the numbers stay on one line (in dấu cách thay vì xuống dòng)."],
        ["range(0, 15) is the same as…?", "range(0, 15) giống với…?", "range(15)"]
      ],
      tu: [["start", "/stɑːt/", "bắt đầu (giá trị đầu)"], ["stop", "/stɒp/", "dừng (giá trị cuối, không lấy)"], ["on one line", "/ɒn wʌn laɪn/", "trên một hàng ngang"]]
    },

    /* ===== 19. Các dạng range ===== */
    {
      ppt: 19, tieu: { vi: "Các dạng của lệnh range()", en: "The forms of range()" },
      giang: [
        ["range creates a range of values. It has two forms.", "range là lệnh tạo vùng giá trị, có hai dạng."],
        ["range of stop gives 0 to stop minus 1. For example, range(10) gives 0 to 9.", "range(stop) cho 0 đến stop − 1. Ví dụ range(10) cho 0 đến 9."],
        ["range of start, stop gives start to stop minus 1. For example, range(1, 10) gives 1 to 9.", "range(start, stop) cho start đến stop − 1. Ví dụ range(1, 10) cho 1 đến 9."],
        ["If start is not less than stop, like range(100, 1), the range is empty and the loop does not run.", "Nếu start không nhỏ hơn stop, như range(100, 1), vùng rỗng và vòng lặp không chạy."]
      ],
      hoiGV: [
        ["What does range(1, n) give?", "range(1, n) cho những số nào?", "1, 2, …, n − 1."],
        ["How many numbers are in range(100, 1)?", "range(100, 1) có bao nhiêu số?", "None – it is empty (không có số nào, vùng rỗng)."],
        ["Which range gives 1, 2, …, n?", "Vùng nào cho 1, 2, …, n?", "range(1, n+1)"]
      ],
      tu: [["empty", "/ˈempti/", "rỗng"], ["range of values", "/reɪndʒ əv ˈvæljuːz/", "vùng giá trị"], ["form", "/fɔːm/", "dạng"]],
      meo: "Ghi nhớ SGK: range(start, stop) trả lại các số nguyên liên tiếp từ start đến stop − 1 (không lấy stop)."
    },

    /* ---- Thêm: thử ngay 3 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: xem vùng giá trị của range()", en: "Try it: see the values of range()" },
      khoi: [
        { p: { vi: "list(range(…)) cho ta xem tất cả các số trong vùng giá trị (lệnh list sẽ học ở Bài 22).", en: "list(range(…)) shows all the numbers in a range (we will learn list in Lesson 22)." } },
        { cot: [
          [{ py: "print(list(range(10)))\nprint(list(range(3, 10)))\nprint(list(range(1, 11)))\nprint(list(range(100, 1)))" }],
          [{ py: "for k in range(3, 10):\n    print(k, end=\" \")\nprint()\nfor k in range(0, 15):\n    print(k, end=\" \")" }]
        ] }
      ],
      giang: [
        ["Run the left cell. range(100, 1) gives empty brackets: an empty range.", "Chạy ô bên trái. range(100, 1) cho cặp ngoặc rỗng []: vùng rỗng."],
        ["In the right cell, try removing end=\" \". What changes?", "Ở ô bên phải, thử bỏ end=\" \". Kết quả thay đổi thế nào?"]
      ],
      hoiGV: [
        ["What does print(list(range(2, 7))) show?", "print(list(range(2, 7))) in ra gì?", "[2, 3, 4, 5, 6]"],
        ["What happens without end=\" \"?", "Bỏ end=\" \" thì sao?", "Each number is printed on a new line (mỗi số một dòng)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]]
    },

    /* ===== 20. Câu hỏi range (video) ===== */
    {
      ppt: 20, tieu: { vi: "Câu hỏi: biểu diễn dãy bằng range() (làm mẫu)", en: "Question: write sequences with range() (demo)" },
      giang: [
        ["Write these sequences with the range command.", "Hãy biểu diễn các dãy sau bằng lệnh range."],
        ["a) 1 to 50 is range(1, 51). b) 5 to 10 is range(5, 11).", "a) 1 đến 50 là range(1, 51). b) 5 đến 10 là range(5, 11)."],
        ["c) 0, 1 is range(2). d) only 10 is range(10, 11).", "c) 0, 1 là range(2). d) chỉ có số 10 là range(10, 11)."],
        ["Then watch me check it. We check each answer in Python IDLE.", "Sau đó xem thầy/cô làm mẫu: kiểm tra từng đáp án trong Python IDLE."]
      ],
      hoiGV: [
        ["Why is it range(1, 51), not range(1, 50)?", "Vì sao là range(1, 51) chứ không phải range(1, 50)?", "Because stop is not included; range(1, 50) stops at 49 (không lấy stop)."],
        ["Can we write c) in another way?", "Câu c) còn cách viết nào khác?", "range(0, 2)"]
      ],
      lenh: [["Work in pairs. Write your answers on the board.", "Làm theo cặp. Viết đáp án lên bảng con."], ["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["sequence", "/ˈsiːkwəns/", "dãy số"], ["include", "/ɪnˈkluːd/", "bao gồm, lấy cả"]],
      meo: "Cho học sinh làm trước rồi mới chạy kiểm tra trong Python. Đáp án SGK: a) range(1,51); b) range(5,11); c) range(2) hoặc range(0,2); d) range(10,11)."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3", en: "Quick check 3" },
      khoi: [
        { hoi: {
          cau: { vi: "range(2, 7) gồm các số nào?", en: "Which numbers are in range(2, 7)?" },
          chon: [{ vi: "2, 3, 4, 5, 6, 7", en: "2, 3, 4, 5, 6, 7" }, { vi: "2, 3, 4, 5, 6", en: "2, 3, 4, 5, 6" }, { vi: "3, 4, 5, 6", en: "3, 4, 5, 6" }, { vi: "0, 1, 2, …, 6", en: "0, 1, 2, …, 6" }],
          dung: 1,
          giai: { vi: "Từ start = 2 đến stop − 1 = 6.", en: "From start = 2 to stop − 1 = 6." }
        } },
        { hoi: {
          cau: { vi: "Lệnh nào cho dãy 1, 2, 3, …, n?", en: "Which command gives 1, 2, 3, …, n?" },
          chon: [{ vi: "range(n)", en: "range(n)" }, { vi: "range(1, n)", en: "range(1, n)" }, { vi: "range(1, n+1)", en: "range(1, n+1)" }, { vi: "range(0, n+1)", en: "range(0, n+1)" }],
          dung: 2,
          giai: { vi: "range(1, n+1) đi từ 1 đến (n+1) − 1 = n.", en: "range(1, n+1) goes from 1 to (n+1) − 1 = n." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 21. Thực hành ===== */
    {
      ppt: 21, tieu: { vi: "Thực hành", en: "Hands-on practice" },
      giang: [
        ["Now it's time for hands-on practice. Turn on your computers and open Python IDLE.", "Bây giờ là phần thực hành. Các em bật máy và mở Python IDLE."],
        ["We have two tasks about divisors.", "Chúng ta có hai nhiệm vụ về ước số."]
      ],
      lenh: [["Turn on your computers.", "Các em bật máy tính."], ["Open a new file: File, New File.", "Mở tệp mới: File, New File."]],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 22. Nhiệm vụ 1 ===== */
    {
      ppt: 22, tieu: { vi: "Nhiệm vụ 1: in các ước số của n", en: "Task 1: print the divisors of n" },
      giang: [
        ["Task 1: enter n and print all the divisors of n on one line. For n = 10: 1, 2, 5, 10.", "Nhiệm vụ 1: nhập n và in các ước số của n trên một hàng ngang. Với n = 10: 1, 2, 5, 10."],
        ["We check each number k from 1 to n, so we use range(1, n+1).", "Kiểm tra từng số k từ 1 đến n, nên dùng range(1, n+1)."],
        ["k is a divisor of n when n percent k equals 0. To print on one line, we add end equals a space.", "k là ước của n khi n % k == 0. Để in trên một hàng ngang, thêm end = \" \"."]
      ],
      hoiGV: [
        ["Why does k start at 1, not 0?", "Vì sao k bắt đầu từ 1 mà không phải 0?", "We cannot divide by 0 (không chia được cho 0 – lỗi ZeroDivisionError)."],
        ["Why do we use range(1, n+1), not range(1, n)?", "Vì sao dùng range(1, n+1) mà không phải range(1, n)?", "Because n is also a divisor of n (n cũng là ước của n)."],
        ["What are the divisors of 12?", "Các ước của 12 là gì?", "1 2 3 4 6 12"]
      ],
      lenh: [["Type the program and save it as Bai20_1.py.", "Gõ chương trình và lưu với tên Bai20_1.py."], ["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      tu: [["divisor", "/dɪˈvaɪzə(r)/", "ước số"], ["enter", "/ˈentə(r)/", "nhập"], ["keyboard", "/ˈkiːbɔːd/", "bàn phím"]],
      meo: "Đã sửa trên trang web: lệnh mẫu print(k, end=“ “) (dấu nháy cong do PowerPoint tự đổi, chép vào Python sẽ báo SyntaxError) thành print(k, end=\" \") với dấu nháy thẳng. Thầy nên sửa cả trong tệp PowerPoint gốc (tắt AutoCorrect “Straight quotes with smart quotes”). Ví dụ ghi “1, 2, 5, 10” nhưng chương trình thật in “1 2 5 10” (cách nhau bằng dấu cách, không có dấu phẩy)."
    },

    /* ===== 23. Video Nhiệm vụ 1 ===== */
    {
      ppt: 23, tieu: { vi: "Nhiệm vụ 1 (làm mẫu)", en: "Task 1 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Task 1 is typed, saved and run.", "Các em xem thầy/cô làm mẫu trên máy: chương trình Nhiệm vụ 1 được gõ, lưu và chạy."],
        ["Enter n = 10. The program prints 1 2 5 10.", "Nhập n = 10, chương trình in ra 1 2 5 10."]
      ],
      hoiGV: [["What do we see after we enter 10?", "Nhập 10 thì màn hình hiện gì?", "1 2 5 10"]],
      lenh: [["Watch me first, then do the same on your computer.", "Xem thầy/cô làm mẫu trên máy rồi làm tương tự trên máy của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 24. Nhiệm vụ 2 ===== */
    {
      ppt: 24, tieu: { vi: "Nhiệm vụ 2: đếm ước số thực sự", en: "Task 2: count the proper divisors" },
      giang: [
        ["Task 2: enter n and count the proper divisors of n.", "Nhiệm vụ 2: nhập n và đếm số ước số thực sự của n."],
        ["A proper divisor of n is a divisor that is less than n. So we use range(1, n).", "Ước số thực sự của n là ước nhỏ hơn n, nên dùng range(1, n)."],
        ["We use a variable count. Each time we find a divisor, count = count + 1.", "Dùng biến count; mỗi khi gặp một ước thì count = count + 1."]
      ],
      hoiGV: [
        ["What are the proper divisors of 10? How many?", "Các ước thực sự của 10 là gì? Bao nhiêu ước?", "1, 2, 5 – three (ba ước)."],
        ["Where do we put print(count): inside or outside the loop?", "Đặt print(count) trong hay ngoài vòng lặp?", "Outside – no indentation, so it prints once at the end (ngoài vòng lặp)."]
      ],
      lenh: [["Save it as Bai20_2.py and run it with n = 12.", "Lưu thành Bai20_2.py và chạy với n = 12."]],
      tu: [["proper divisor", "/ˈprɒpə(r) dɪˈvaɪzə(r)/", "ước số thực sự"], ["count", "/kaʊnt/", "đếm; biến đếm"]]
    },

    /* ===== 25. Video Nhiệm vụ 2 ===== */
    {
      ppt: 25, tieu: { vi: "Nhiệm vụ 2 (làm mẫu)", en: "Task 2 (demo)" },
      giang: [
        ["Watch me on the computer. The program of Task 2 is run in Python IDLE.", "Các em xem thầy/cô làm mẫu trên máy: chạy chương trình Nhiệm vụ 2 trong Python IDLE."],
        ["Compare your result with my demo. For n = 10 we get 3; for n = 12 we get 5.", "So kết quả của em với bài thầy/cô làm mẫu. n = 10 được 3; n = 12 được 5."]
      ],
      hoiGV: [["How many proper divisors does 12 have?", "12 có bao nhiêu ước thực sự?", "5 (1, 2, 3, 4, 6)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thực hành chạy ngay ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Thực hành chạy ngay trên web", en: "Practice: run it on the web" },
      khoi: [
        { p: { vi: "Máy chưa có Python? Chạy tại đây. Đổi số trong ô “Dữ liệu vào” rồi bấm ▶ Chạy lại.", en: "No Python on the computer? Run it here. Change the number in the input box and click ▶ Chạy (Run) again." } },
        { cot: [
          [{ py: "n = int(input(\"Nhập số tự nhiên n: \"))\nfor k in range(1, n+1):\n    if n%k == 0:\n        print(k, end = \" \")", vao: "10" }],
          [{ py: "n = int(input(\"Nhập số tự nhiên n: \"))\ncount = 0\nfor k in range(1, n):\n    if n%k == 0:\n        count = count + 1\nprint(count)", vao: "10" }]
        ] }
      ],
      giang: [
        ["Run both programs with n = 10. You should get 1 2 5 10 and 3.", "Chạy hai chương trình với n = 10. Kết quả phải là 1 2 5 10 và 3."],
        ["Now try n = 12 and n = 7. What is special about 7?", "Thử n = 12 và n = 7. Số 7 có gì đặc biệt?"]
      ],
      hoiGV: [
        ["For n = 7, how many proper divisors are there?", "Với n = 7, có bao nhiêu ước thực sự?", "Only 1 – the divisor 1. 7 is a prime number (7 là số nguyên tố)."],
        ["For n = 12, what does the left cell print?", "Với n = 12, ô bên trái in ra gì?", "1 2 3 4 6 12"]
      ],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      tu: [["prime number", "/praɪm ˈnʌmbə(r)/", "số nguyên tố"], ["input", "/ˈɪnpʊt/", "dữ liệu vào"]]
    },

    /* ===== 26. Luyện tập 1 ===== */
    {
      ppt: 26, tieu: { vi: "Luyện tập 1: chương trình in ra gì?", en: "Exercise 1: what does the program print?" },
      giang: [
        ["Exercise 1: what does this program print?", "Bài 1: đoạn chương trình này in ra kết quả gì?"],
        ["The loop finds the sum S = 0 + 1 + … + n.", "Vòng lặp tính tổng S = 0 + 1 + … + n."],
        ["Then it prints S times S: the square of the sum. For n = 3, S = 6 and it prints 36.", "Sau đó in S*S: bình phương của tổng. Với n = 3, S = 6 và in ra 36."]
      ],
      hoiGV: [
        ["What does range(n+1) give?", "range(n+1) cho những số nào?", "0, 1, 2, …, n."],
        ["Does S*S mean double or square?", "S*S là nhân đôi hay bình phương?", "Square – S times S (bình phương). Double would be 2*S."],
        ["If n = 10, what is printed?", "Nếu n = 10 thì in ra gì?", "3025 (S = 55, 55 × 55 = 3025)."]
      ],
      tu: [["square", "/skweə(r)/", "bình phương"], ["double", "/ˈdʌbl/", "nhân đôi"]],
      meo: "Đã sửa trên trang web: ô giải thích bước 2 “Nhân đôi tổng và in ra màn hình kết quả” → “Bình phương tổng và in ra màn hình kết quả”, vì chương trình in print(S*S) là BÌNH PHƯƠNG tổng (S×S), không phải nhân đôi (2×S). Thầy nên sửa cả trong tệp PowerPoint gốc. Kiểm tra: n = 3 → S = 6 → in 36 (nếu nhân đôi sẽ là 12)."
    },

    /* ===== 27. Luyện tập 2 ===== */
    {
      ppt: 27, tieu: { vi: "Luyện tập 2: tích 1 × 2 × … × n", en: "Exercise 2: the product 1 × 2 × … × n" },
      giang: [
        ["Exercise 2: write a program to find the product 1 times 2 times 3 … times n.", "Bài 2: viết chương trình tính tích 1 × 2 × 3 × … × n."],
        ["For a product, P starts at 1, not 0. Then P = P * k for k from 1 to n.", "Với tích, P bắt đầu bằng 1 chứ không phải 0. Rồi P = P * k với k từ 1 đến n."],
        ["For n = 5, P = 120. This product is called n factorial.", "Với n = 5, P = 120. Tích này gọi là n giai thừa."]
      ],
      hoiGV: [
        ["Why does P start at 1?", "Vì sao P bắt đầu bằng 1?", "If P = 0, the product is always 0 (nếu P = 0 thì tích luôn bằng 0)."],
        ["What is 1 × 2 × 3 × 4?", "1 × 2 × 3 × 4 bằng bao nhiêu?", "24"]
      ],
      tu: [["product", "/ˈprɒdʌkt/", "tích"], ["multiply", "/ˈmʌltɪplaɪ/", "nhân"], ["factorial", "/fækˈtɔːriəl/", "giai thừa"]]
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử đáp án luyện tập", en: "Run the exercise answers" },
      khoi: [
        { cot: [
          [{ py: "n = int(input(\"Nhập số tự nhiên n:\"))\nS = 0\nfor k in range(n+1):\n    S = S + k\nprint(S*S)", vao: "3" }],
          [{ py: "n = int(input(\"Nhập số tự nhiên n: \"))\nP = 1\nfor k in range(1, n+1):\n    P = P*k\nprint(P)", vao: "5" }]
        ] }
      ],
      giang: [
        ["Run the two answers. Exercise 1 with n = 3 prints 36. Exercise 2 with n = 5 prints 120.", "Chạy hai đáp án. Bài 1 với n = 3 in 36. Bài 2 với n = 5 in 120."],
        ["In Exercise 2, change P = 1 to P = 0 and run it again. What happens?", "Ở bài 2, đổi P = 1 thành P = 0 rồi chạy lại. Chuyện gì xảy ra?"]
      ],
      hoiGV: [["With P = 0, what is the result?", "Với P = 0, kết quả là gì?", "0 – anything times 0 is 0 (nhân với 0 luôn bằng 0)."]],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]]
    },

    /* ===== 28. Vận dụng 1 ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng 1: S = 1 + 1/2 + … + 1/n", en: "Application 1: S = 1 + 1/2 + … + 1/n" },
      giang: [
        ["Application 1: enter n and print S = 1 + 1/2 + … + 1/n.", "Vận dụng 1: nhập n và in ra S = 1 + 1/2 + … + 1/n."],
        ["k goes from 1 to n, and each time we add 1/k to S.", "k chạy từ 1 đến n, mỗi lần cộng 1/k vào S."],
        ["The result is a real number. For n = 2, S = 1.5.", "Kết quả là số thực. Với n = 2, S = 1.5."]
      ],
      hoiGV: [
        ["Why does k start at 1, not 0?", "Vì sao k bắt đầu từ 1 mà không phải 0?", "Because 1/0 is an error: we cannot divide by 0 (không chia cho 0)."],
        ["What is the data type of S?", "S có kiểu dữ liệu gì?", "float (số thực)."]
      ],
      tu: [["fraction", "/ˈfrækʃn/", "phân số"], ["real number", "/ˈriːəl ˈnʌmbə(r)/", "số thực"]]
    },

    /* ===== 29. Vận dụng 2 ===== */
    {
      ppt: 29, tieu: { vi: "Vận dụng 2: S = 1³ + 2³ + … + n³", en: "Application 2: S = 1³ + 2³ + … + n³" },
      giang: [
        ["Application 2: enter n and print the sum of cubes: 1 cubed plus 2 cubed … plus n cubed.", "Vận dụng 2: nhập n và in tổng lập phương 1³ + 2³ + … + n³."],
        ["Each time we add k times k times k. We can also write k star star 3.", "Mỗi lần cộng k*k*k; cũng có thể viết k**3."],
        ["For n = 3, S = 1 + 8 + 27 = 36.", "Với n = 3, S = 1 + 8 + 27 = 36."]
      ],
      hoiGV: [
        ["What is 2 cubed?", "2 lập phương bằng bao nhiêu?", "8"],
        ["How else can we write k*k*k?", "k*k*k còn viết cách nào?", "k**3"]
      ],
      tu: [["cube", "/kjuːb/", "lập phương"], ["power", "/ˈpaʊə(r)/", "lũy thừa"]],
      meo: "Có thể gợi tò mò: kết quả 1³ + 2³ + … + n³ luôn bằng kết quả bài Luyện tập 1, (1 + 2 + … + n)². Với n = 3 cả hai đều là 36."
    },

    /* ---- Thêm: vận dụng chạy ngay ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Vận dụng: chạy ngay", en: "Application: try it now" },
      khoi: [
        { cot: [
          [{ py: "n = int(input(\"Nhập số tự nhiên n: \"))\nS = 0\nfor k in range(1, n+1):\n    S = S + 1/k\nprint(S)", vao: "4" }],
          [{ py: "n = int(input(\"Nhập số tự nhiên n: \"))\nS = 0\nfor k in range(1, n+1):\n    S = S + k**3\nprint(S)", vao: "3" }]
        ] }
      ],
      giang: [
        ["Run both programs. For n = 4, the left cell prints about 2.08. For n = 3, the right cell prints 36.", "Chạy hai chương trình. Với n = 4, ô trái in khoảng 2.08. Với n = 3, ô phải in 36."],
        ["Try n = 10 in the right cell. Compare with Exercise 1.", "Thử n = 10 ở ô bên phải. So sánh với Bài luyện tập 1."]
      ],
      hoiGV: [["For n = 10, what is 1³ + 2³ + … + 10³?", "Với n = 10, 1³ + 2³ + … + 10³ bằng bao nhiêu?", "3025 – the same as (1 + 2 + … + 10)² (giống bài Luyện tập 1)."]],
      lenh: [["Finish the code at home if you don't have time.", "Chưa xong thì về nhà làm tiếp."]],
      meo: "Với n = 4, Python in 2.083333333333333 (số thực, có sai số làm tròn ở chữ số cuối)."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách khi học lập trình", en: "Using AI wisely when learning to code" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student learning Python.\nMy loop should print the divisors of 10, but it gives\n\"ZeroDivisionError\": for k in range(n): if n%k == 0: ...\nGive me a hint to find the mistake. Do not write the code for me." },
        { ds: [
          { vi: "Nhờ AI gợi ý chỗ sai, rồi tự sửa (ở đây: range(n) bắt đầu từ 0, phải dùng range(1, n+1)).", en: "Ask AI for a hint, then fix it yourself (here: range(n) starts at 0, so use range(1, n+1))." },
          { vi: "Luôn tự chạy lại với vài giá trị n để kiểm tra: AI có thể trả lời sai.", en: "Always run the code again with a few values of n: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân vào câu hỏi.", en: "Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can help us find mistakes in a loop, but we must think and check by ourselves.", "AI giúp ta tìm lỗi trong vòng lặp, nhưng ta phải tự suy nghĩ và kiểm tra."],
        ["Ask AI for a hint, not for the full answer.", "Nhờ AI gợi ý, không nhờ AI làm thay."]
      ],
      hoiGV: [
        ["Why does range(n) give ZeroDivisionError here?", "Vì sao range(n) ở đây báo lỗi ZeroDivisionError?", "Because k starts at 0, and n%0 means dividing by 0 (k bắt đầu bằng 0, chia cho 0)."],
        ["Why should we run the code again after AI answers?", "Vì sao phải tự chạy lại mã sau khi AI trả lời?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["hint", "/hɪnt/", "gợi ý"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ. Có thể cho học sinh chạy thử lỗi: đổi range(1, n+1) thành range(n) ở ô Nhiệm vụ 1."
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
            ["loop", "vòng lặp"],
            ["repeat", "lặp lại"],
            ["range of values", "vùng giá trị"],
            ["loop body", "khối lệnh lặp"],
            ["indentation", "thụt lề"],
            ["divisor", "ước số"],
            ["multiple", "bội số"],
            ["even number", "số chẵn"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “loop body” mean?", "“Loop body” nghĩa là gì?", "The indented statements that are repeated (khối lệnh lặp)."]],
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
            { cau: { vi: "Lệnh for k in range(7): lặp bao nhiêu lần?", en: "How many times does for k in range(7): repeat?" },
              chon: ["6", "7", "8", "0"], dung: 1,
              dap: { vi: "7 lần, k = 0, 1, …, 6.", en: "7 times: k = 0, 1, …, 6." } },
            { cau: { vi: "range(1, 6) gồm các số nào?", en: "Which numbers are in range(1, 6)?" },
              chon: ["1 2 3 4 5", "1 2 3 4 5 6", "0 1 2 3 4 5", "2 3 4 5 6"], dung: 0,
              dap: { vi: "Từ 1 đến 6 − 1 = 5.", en: "From 1 to 6 − 1 = 5." } },
            { cau: { vi: "Viết lệnh range cho dãy 5, 6, 7, 8, 9, 10.", en: "Write a range for 5, 6, 7, 8, 9, 10." },
              dap: { vi: "range(5, 11)", en: "range(5, 11)" } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đoạn lệnh in ra gì? S = 0; for k in range(4): S = S + k; print(S)", en: "What does it print? S = 0; for k in range(4): S = S + k; print(S)" },
              chon: ["6", "10", "4", "0"], dung: 0,
              dap: { vi: "0 + 1 + 2 + 3 = 6.", en: "0 + 1 + 2 + 3 = 6." } },
            { cau: { vi: "Đọc to lệnh này bằng tiếng Anh: for k in range(10):", en: "Read this line aloud in English: for k in range(10):" },
              dap: { vi: "“For k in range ten, colon.” Lặp 10 lần với k = 0 đến 9.", en: "“For k in range ten, colon.” It repeats 10 times, k = 0 to 9." } },
            { cau: { vi: "Viết điều kiện kiểm tra k là ước của 12.", en: "Write the condition that checks if k is a divisor of 12." },
              dap: { vi: "12 % k == 0", en: "12 % k == 0" } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "range(100, 1) có bao nhiêu số?", en: "How many numbers are in range(100, 1)?" },
              chon: ["99", "100", "0", "1"], dung: 2,
              dap: { vi: "0 – vùng rỗng, vòng lặp không chạy.", en: "0 – it is an empty range, so the loop does not run." } },
            { cau: { vi: "Số 6 có bao nhiêu ước số thực sự?", en: "How many proper divisors does 6 have?" },
              chon: ["3", "4", "2", "6"], dung: 0,
              dap: { vi: "3 ước: 1, 2, 3 (không tính 6).", en: "3: 1, 2 and 3 (6 itself is not counted)." } },
            { cau: { vi: "P = 1; for k in range(1, 5): P = P*k. Cuối cùng P bằng bao nhiêu?", en: "P = 1; for k in range(1, 5): P = P*k. What is P at the end?" },
              chon: ["10", "24", "120", "0"], dung: 1,
              dap: { vi: "1 × 2 × 3 × 4 = 24.", en: "1 × 2 × 3 × 4 = 24." } },
            { cau: { vi: "Tham số end = \" \" trong lệnh print có tác dụng gì?", en: "What does end = \" \" do in print?" },
              dap: { vi: "In dấu cách thay cho xuống dòng, nên các giá trị nằm trên một hàng ngang.", en: "It prints a space instead of a new line, so the values stay on one line." } }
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
            { vi: "`range(5)` gồm các số 1, 2, 3, 4, 5.", en: "`range(5)` gives 1, 2, 3, 4, 5.", dung: false,
              giai: { vi: "Sai. range(5) gồm 0, 1, 2, 3, 4.", en: "False. range(5) gives 0, 1, 2, 3, 4." } },
            { vi: "for là lệnh lặp với số lần lặp biết trước.", en: "for is a loop with a known number of repetitions.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`range(2, 6)` gồm các số 2, 3, 4, 5.", en: "`range(2, 6)` gives 2, 3, 4, 5.", dung: true,
              giai: { vi: "Đúng. Từ 2 đến 6 − 1 = 5.", en: "True. From 2 to 6 − 1 = 5." } },
            { vi: "Dòng `for k in range(10)` không cần dấu hai chấm ở cuối.", en: "The line `for k in range(10)` does not need a colon at the end.", dung: false,
              giai: { vi: "Sai. Thiếu dấu hai chấm (:) thì Python báo lỗi SyntaxError.", en: "False. Without the colon (:), Python gives a SyntaxError." } },
            { vi: "`range(100, 1)` là vùng rỗng, vòng lặp không chạy lần nào.", en: "`range(100, 1)` is empty, so the loop does not run at all.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "`print(k, end=\" \")` in mỗi số trên một dòng mới.", en: "`print(k, end=\" \")` prints each number on a new line.", dung: false,
              giai: { vi: "Sai. end=\" \" in dấu cách nên các số nằm trên cùng một hàng.", en: "False. end=\" \" prints a space, so the numbers stay on one line." } },
            { vi: "Nếu `10 % k == 0` thì k là ước của 10.", en: "If `10 % k == 0`, then k is a divisor of 10.", dung: true,
              giai: { vi: "Đúng. 10 chia hết cho k.", en: "True. 10 is divisible by k." } },
            { vi: "Để tính tích 1 × 2 × … × n, ta đặt P = 0 trước vòng lặp.", en: "To find the product 1 × 2 × … × n, we set P = 0 before the loop.", dung: false,
              giai: { vi: "Sai. Phải đặt P = 1; nếu P = 0 thì tích luôn bằng 0.", en: "False. We set P = 1; with P = 0 the product is always 0." } }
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
          { vi: "for là lệnh lặp với số lần biết trước; số lần lặp thường do vùng giá trị của range() xác định.", en: "for is a loop with a known number of repetitions; the number of repetitions is usually set by range()." },
          { vi: "Cú pháp: for i in range(n): rồi khối lệnh lặp thụt lề ở các dòng sau.", en: "Syntax: for i in range(n): followed by the indented loop body." },
          { vi: "range(n): 0 → n − 1; range(start, stop): start → stop − 1; range(100, 1) là vùng rỗng.", en: "range(n): 0 → n − 1; range(start, stop): start → stop − 1; range(100, 1) is empty." },
          { vi: "Tính tổng: S = 0, S = S + k; đếm: C = 0, C = C + 1; tính tích: P = 1, P = P*k.", en: "Sum: S = 0, S = S + k; count: C = 0, C = C + 1; product: P = 1, P = P*k." }
        ] },
        { ma: "S = 0\nfor k in range(1, 5):\n    S = S + k\nprint(S)" },
        { hoi: {
          cau: { vi: "Phiếu ra về: đoạn lệnh trên in ra gì?", en: "Exit ticket: what does the code above print?" },
          chon: [{ vi: "10", en: "10" }, { vi: "15", en: "15" }, { vi: "6", en: "6" }, { vi: "4", en: "4" }],
          dung: 0,
          giai: { vi: "range(1, 5) gồm 1, 2, 3, 4 nên S = 1 + 2 + 3 + 4 = 10.", en: "range(1, 5) gives 1, 2, 3, 4, so S = 1 + 2 + 3 + 4 = 10." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1, 2 trên máy và đọc trước Bài 21: Câu lệnh lặp while.", en: "Homework: do Applications 1 and 2 on the computer and read Lesson 21: The while loop." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between range(n) and range(1, n+1)?", "range(n) và range(1, n+1) khác nhau thế nào?", "range(n) gives 0 to n − 1; range(1, n+1) gives 1 to n."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 30. Cảm ơn ===== */
    {
      ppt: 30, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please turn off your computers and tidy up your desks.", "Các em tắt máy và sắp xếp bàn ghế gọn gàng."]]
    }
  ]
};
/* Trên slide, mũi tên (phông Symbol) là kí tự U+F0E0 nằm giữa hai dấu cách: khóa viết "  " được đổi thành "  ". */
(function (d) {
  Object.keys(d).forEach(function (k) { if (k.indexOf("  ") >= 0) d[k.replace(/  /g, "  ")] = d[k]; });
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
              "loop",
              "/luːp/",
              "vòng lặp"
            ],
            [
              "repeat",
              "/rɪˈpiːt/",
              "lặp lại"
            ],
            [
              "loop body",
              "/luːp ˈbɒdi/",
              "thân vòng lặp"
            ],
            [
              "range",
              "/reɪndʒ/",
              "dãy giá trị (range)"
            ],
            [
              "counter",
              "/ˈkaʊntə(r)/",
              "biến đếm"
            ],
            [
              "trace",
              "/treɪs/",
              "theo dõi (từng bước)"
            ],
            [
              "divisor",
              "/dɪˈvaɪzə(r)/",
              "ước số"
            ],
            [
              "product",
              "/ˈprɒdʌkt/",
              "tích"
            ],
            [
              "sum",
              "/sʌm/",
              "tổng"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "loop",
        "/luːp/",
        "vòng lặp"
      ],
      [
        "repeat",
        "/rɪˈpiːt/",
        "lặp lại"
      ],
      [
        "loop body",
        "/luːp ˈbɒdi/",
        "thân vòng lặp"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: loop.",
        "Các em nghe và nhắc lại: loop."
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
          "vi": "Phiếu từ vựng và Worksheet 20 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 20 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, bảng theo dõi từng vòng lặp bằng tiếng Anh, ô “Try it” và Worksheet 20. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “For each i from … to …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, English tracing tables for each repetition, the “Try it” cells and Worksheet 20. Beginner classes: Level 1 – only the word list and the frame “For each i from … to …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "loop",
          "am": "/luːp/",
          "nghia": "vòng lặp",
          "cau": "A loop repeats a block of statements."
        },
        {
          "tu": "repeat",
          "am": "/rɪˈpiːt/",
          "nghia": "lặp lại",
          "cau": "The for loop repeats the block 10 times."
        },
        {
          "tu": "loop body",
          "am": "/luːp ˈbɒdi/",
          "nghia": "thân vòng lặp",
          "cau": "Indent the loop body under for."
        },
        {
          "tu": "range",
          "am": "/reɪndʒ/",
          "nghia": "dãy giá trị (range)",
          "cau": "range(1, 11) gives 1, 2, …, 10."
        },
        {
          "tu": "counter",
          "am": "/ˈkaʊntə(r)/",
          "nghia": "biến đếm",
          "cau": "Increase the counter by 1 each time."
        },
        {
          "tu": "trace",
          "am": "/treɪs/",
          "nghia": "theo dõi (từng bước)",
          "cau": "Trace the values of i and S in a table."
        },
        {
          "tu": "divisor",
          "am": "/dɪˈvaɪzə(r)/",
          "nghia": "ước số",
          "cau": "The divisors of 6 are 1, 2, 3 and 6."
        },
        {
          "tu": "product",
          "am": "/ˈprɒdʌkt/",
          "nghia": "tích",
          "cau": "The product 1 × 2 × 3 × 4 is 24."
        },
        {
          "tu": "sum",
          "am": "/sʌm/",
          "nghia": "tổng",
          "cau": "The sum 1 + 2 + … + 10 is 55."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Đọc vòng lặp",
              "en": "Reading a loop"
            },
            "mau": [
              "For each i from 1 to 10, add i to S.",
              "The loop body runs 10 times."
            ]
          },
          {
            "chucNang": {
              "vi": "Theo dõi từng bước",
              "en": "Tracing"
            },
            "mau": [
              "When i is 3, S becomes 6.",
              "After the loop, S is 55."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả range",
              "en": "Describing range"
            },
            "mau": [
              "range(5) gives 0, 1, 2, 3, 4.",
              "range(2, 11, 2) gives the even numbers from 2 to 10."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lỗi",
              "en": "Explaining errors"
            },
            "mau": [
              "The loop stops at n − 1 because range does not include the stop value.",
              "The print is inside the loop, so it runs many times."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc vòng lặp thành câu “For each i …”, khi theo dõi giá trị biến qua từng vòng và khi mô tả dãy giá trị của range().",
          "en": "Students use English when they read loops as “For each i …” sentences, trace variables through each repetition and describe range() values."
        }
      },
      "c4": {
        "content": {
          "vi": "Lặp với số lần biết trước; cú pháp for … in range(); sơ đồ khối; các dạng range(); tính tổng, tích, đếm bội, in ước, đếm ước thực sự, tổng phân số, tổng lập phương.",
          "en": "Loops with a known number of repetitions; for … in range(); flowcharts; forms of range(); sums, products, counting multiples, printing divisors, counting proper divisors, sums of fractions and cubes."
        },
        "communication": {
          "vi": "Đọc vòng lặp, theo dõi từng bước, mô tả range, giải thích lỗi.",
          "en": "Read loops, trace, describe range, explain errors."
        },
        "cognition": {
          "vi": "Theo dõi giá trị biến; nhận ra quy luật lặp; chọn range phù hợp.",
          "en": "Trace variables; spot repetition patterns; choose the right range."
        },
        "culture": {
          "vi": "Tự động hoá công việc lặp lại; dùng AI để xin gợi ý, không chép lời giải.",
          "en": "Automate repeated work; ask AI for hints, not for full solutions."
        }
      },
      "phieu": {
        "tomTat": [
          "A loop repeats a block of statements. When the number of repetitions is known, use for.",
          "Syntax: for i in range(…): then the indented loop body.",
          "range(n) gives 0, 1, …, n − 1; range(a, b) gives a, a + 1, …, b − 1; range(a, b, k) uses step k. The stop value is never included.",
          "Common patterns: sum S = S + i; product P = P * i; counter c = c + 1 inside an if.",
          "Trace the loop with a table of variable values to check your program."
        ],
        "viDu": {
          "de": "Calculate S = 1 + 2 + … + n.",
          "buoc": [
            "Step 1 – n = int(input(\"n = \")); S = 0",
            "Step 2 – for i in range(1, n + 1): S = S + i",
            "Step 3 – print(\"S =\", S). Test n = 10 → S = 55."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which values does range(2, 8, 2) give?",
            "chon": [
              "2, 4, 6, 8",
              "2, 4, 6",
              "2, 3, 4, 5, 6, 7",
              "4, 6, 8"
            ],
            "dung": 1,
            "dap": "B. 2, 4, 6."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "loop",
                "vòng lặp"
              ],
              [
                "counter",
                "biến đếm"
              ],
              [
                "divisor",
                "ước số"
              ],
              [
                "product",
                "tích"
              ]
            ],
            "dap": "1 – vòng lặp; 2 – biến đếm; 3 – ước số; 4 – tích."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "range(5) includes 5.",
                "dung": false
              },
              {
                "en": "The loop body must be indented.",
                "dung": true
              },
              {
                "en": "for i in range(3): print(\"Hi\") prints Hi three times.",
                "dung": true
              },
              {
                "en": "To calculate a product, start with P = 0.",
                "dung": false
              }
            ],
            "dap": "F – T – T – F (start with P = 1)."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks to print the divisors of n: for i in range(1, ______): if n % i ______ 0: print(i)",
            "dap": "n + 1; ==."
          },
          {
            "loai": "giaiThich",
            "de": "Why does range(1, n) not give the number n? Explain in English.",
            "dap": "Example: range never includes the stop value. To include n, use range(1, n + 1)."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 20 (Câu lệnh lặp for)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Viết đúng vòng lặp for với range().",
            "en": "Writes correct for loops with range()."
          },
          {
            "vi": "Theo dõi được giá trị biến qua từng vòng lặp.",
            "en": "Traces variable values through each repetition."
          },
          {
            "vi": "Giải được bài toán tổng, tích, đếm, in ước bằng for.",
            "en": "Solves sum, product, counting and divisor problems with for."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: loop, repeat, loop body, range, counter, trace.",
            "en": "Uses the key words correctly: loop, repeat, loop body, range, counter, trace."
          },
          {
            "vi": "Đọc vòng lặp thành câu “For each i from … to …, …”.",
            "en": "Reads a loop as a “For each i from … to …, …” sentence."
          }
        ],
        "exit": [
          {
            "vi": "Viết các giá trị của range(1, 10, 3).",
            "en": "Write the values of range(1, 10, 3)."
          },
          {
            "vi": "Viết vòng lặp in “Hello” 5 lần.",
            "en": "Write a loop that prints “Hello” 5 times."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, làm một việc nhiều lần",
          "en": "Warm-up: objectives, key words, crossword, doing the same job again and again"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; thấy nhu cầu lặp.",
          "en": "Know the objectives; meet the key words; see the need for repetition."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; khởi động; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; warm-up; outline."
        },
        "sanPham": {
          "vi": "HS nêu ví dụ công việc lặp lại.",
          "en": "Ss give examples of repeated jobs."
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
          "vi": "Hình thành kiến thức 1: vòng lặp for",
          "en": "New knowledge 1: the for loop"
        },
        "slide": [
          7,
          14
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Hiểu cách vòng lặp hoạt động; viết đúng cú pháp for.",
          "en": "Understand how a loop works; write correct for syntax."
        },
        "noiDung": {
          "vi": "Bài toán tổng 10 số; viết thành chương trình; cách vòng lặp chạy; sơ đồ khối; cú pháp; Hoạt động 1; thử trên web; câu hỏi nhanh 1.",
          "en": "The sum of 10 numbers; writing it as a program; how the loop runs; flowchart; syntax; Activity 1; try it; Quick check 1."
        },
        "sanPham": {
          "vi": "Chương trình tính tổng chạy đúng.",
          "en": "A sum program that runs correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 7–11), giao Hoạt động 1 (slide 12).",
            "en": "T presents and demonstrates (slides 7–11) and sets Activity 1 (slide 12).",
            "noi": [
              [
                "For each i from 1 to 10, add i to S.",
                "Với mỗi i từ 1 đến 10, cộng i vào S."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô Try it (slide 13).",
            "en": "Ss run the Try it cell (slide 13).",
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
            "vi": "GV chốt cú pháp: dấu hai chấm và thụt lề.",
            "en": "T sums up the syntax: colon and indentation.",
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
          "vi": "Hình thành kiến thức 2: ví dụ và theo dõi vòng lặp",
          "en": "New knowledge 2: examples and tracing"
        },
        "slide": [
          15,
          23
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Theo dõi từng vòng lặp; dùng biến tổng, biến đếm.",
          "en": "Trace each repetition; use sum and counter variables."
        },
        "noiDung": {
          "vi": "Ví dụ 1: tổng số chẵn nhỏ hơn n; ví dụ 2: đếm bội của 3; theo dõi; chạy; thử trên web; câu hỏi; câu hỏi nhanh 2.",
          "en": "Example 1: sum of even numbers below n; Example 2: counting multiples of 3; tracing; running; try it; question; Quick check 2."
        },
        "sanPham": {
          "vi": "Bảng theo dõi giá trị biến.",
          "en": "Tracing tables."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 15–20).",
            "en": "T demonstrates (slides 15–20).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS lập bảng theo dõi; chạy ô web (slide 21).",
            "en": "Ss build tracing tables and run the cell (slide 21).",
            "noi": [
              [
                "When i is 4, S becomes …",
                "Khi i bằng 4, S trở thành …"
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời câu hỏi (slide 22), câu hỏi nhanh 2 (slide 23).",
            "en": "Ss answer the question (slide 22) and Quick check 2 (slide 23).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt mẫu tính tổng và đếm.",
            "en": "T sums up the sum and counter patterns.",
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
          "vi": "Hình thành kiến thức 3: lệnh range()",
          "en": "New knowledge 3: range()"
        },
        "slide": [
          24,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Dùng đúng các dạng range().",
          "en": "Use the forms of range() correctly."
        },
        "noiDung": {
          "vi": "Hoạt động 2; các dạng range(); thử trên web; câu hỏi viết dãy; câu hỏi nhanh 3.",
          "en": "Activity 2; forms of range(); try it; writing sequences; Quick check 3."
        },
        "sanPham": {
          "vi": "Các dãy giá trị viết bằng range().",
          "en": "Sequences written with range()."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao Hoạt động 2 (slide 25), giảng slide 26.",
            "en": "T sets Activity 2 (slide 25) and presents slide 26.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thử range() (slide 27), làm câu hỏi (slide 28).",
            "en": "Ss try range() (slide 27) and answer the question (slide 28).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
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
            "vi": "GV chốt: giá trị dừng không bao giờ có trong dãy.",
            "en": "T concludes: the stop value is never included.",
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
          "vi": "Thực hành: in ước và đếm ước thực sự",
          "en": "Hands-on practice: divisors and proper divisors"
        },
        "slide": [
          30,
          35
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Viết chương trình in ước, đếm ước thực sự.",
          "en": "Write programs to print divisors and count proper divisors."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–2 và làm mẫu; chạy trên web (có mở rộng số nguyên tố).",
          "en": "Tasks 1–2 with demos; run on the web (with a prime-number extension)."
        },
        "sanPham": {
          "vi": "Hai chương trình chạy đúng.",
          "en": "Two programs that run correctly."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 31, 33).",
            "en": "T sets the tasks (slides 31, 33).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS viết, chạy (slide 35); xem làm mẫu sau khi thử (slide 32, 34).",
            "en": "Ss write and run (slide 35) and watch the demos after trying (slides 32, 34).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS báo kết quả với n = 12, 13.",
            "en": "Ss report results for n = 12 and 13.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: số có đúng hai ước là số nguyên tố.",
            "en": "T concludes: a number with exactly two divisors is prime.",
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
          36,
          42
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Đọc chương trình; tính tích, tổng phân số, tổng lập phương; dùng AI có trách nhiệm.",
          "en": "Read programs; calculate products, sums of fractions and cubes; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1–2; chạy đáp án; vận dụng 1–2; thử ngay; dùng AI khi học lập trình.",
          "en": "Exercises 1–2; running answers; Applications 1–2; try it now; using AI when learning to code."
        },
        "sanPham": {
          "vi": "Lời giải và chương trình vận dụng.",
          "en": "Solutions and application programs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 36–37), vận dụng (slide 39–40).",
            "en": "T sets the exercises (slides 36–37) and applications (slides 39–40).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm, chạy kiểm tra (slide 38, 41).",
            "en": "Ss solve and run checks (slides 38, 41).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày lời giải.",
            "en": "Ss present their solutions.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc hỏi AI gợi ý, không chép lời giải (slide 42).",
            "en": "T concludes; ask AI for hints, not full solutions (slide 42).",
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
          43,
          47
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 20; chuẩn bị Bài 21.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 20; preparing Lesson 21."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 43–45), chiếu tổng kết (slide 46).",
            "en": "T runs the games (slides 43–45) and shows the summary (slide 46).",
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
            "vi": "GV nhận xét, giao Worksheet 20, dặn chuẩn bị Bài 21 (slide 47).",
            "en": "T comments, sets Worksheet 20 and asks Ss to prepare Lesson 21 (slide 47).",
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
