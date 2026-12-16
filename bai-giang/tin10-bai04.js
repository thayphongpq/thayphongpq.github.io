/* Bài giảng song ngữ – Tin học 10 – Bài 4. Hệ nhị phân và dữ liệu số nguyên
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai04",
  pptx: "tin10-bai04/",
  tieuDe: { vi: "Bài 4. Hệ nhị phân và dữ liệu số nguyên", en: "Lesson 4. The binary system and integer data" },

  dich: {
    "BÀI 4:": "LESSON 4:",
    "HỆ NHỊ PHÂN VÀ DỮ LIỆU SỐ NGUYÊN": "THE BINARY SYSTEM AND INTEGER DATA",
    "MỤC TIÊU": "OBJECTIVES",
    "Tìm hiểu về hệ nhị phân": "Learn about the binary system",
    "Biểu diễn số nguyên trong máy tính": "Representing integers in a computer",
    "HỆ NHỊ PHÂN VÀ BIỂU DIỄN SỐ NGUYÊN 1": "THE BINARY SYSTEM AND INTEGER REPRESENTATION 1",
    "CÁC PHÉP TÍNH SỐ HỌC TRONG HỆ NHỊ PHÂN 2": "ARITHMETIC OPERATIONS IN THE BINARY SYSTEM 2",
    "a) Hệ nhị phân": "a) The binary system",
    "Hệ thập phân": "Decimal system",
    "Sử dụng 10 chữ số (0, 1, 2, 3, 4, 5, 6, 7, 8, 9) để biểu diễn các số của hệ đếm.": "Uses 10 digits (0, 1, 2, 3, 4, 5, 6, 7, 8, 9) to write the numbers of the number system.",
    "Ví dụ: 5, 27, 106, 2458 hoặc 510, 2710, 10610, 245810": "Examples: 5, 27, 106, 2458 or 5₁₀, 27₁₀, 106₁₀, 2458₁₀",
    "Hệ nhị phân": "Binary system",
    "Sử dụng 2 chữ số (0, 1) để biểu diễn các số của hệ đếm.": "Uses 2 digits (0, 1) to write the numbers of the number system.",
    "Ví dụ: 011, 1010, 11011001 hoặc 0112, 10102, 110110012": "Examples: 011, 1010, 11011001 or 011₂, 1010₂, 11011001₂",
    "b) Đổi biểu diễn số nguyên dương từ hệ thập phân sang hệ nhị phân": "b) Converting a positive integer from decimal to binary",
    "Hệ thập phân  Hệ nhị phân": "Decimal → Binary",
    "Hệ nhị phân  Hệ thập phân": "Binary → Decimal",
    "c) Biểu diễn số nguyên trong máy tính": "c) Representing integers in a computer",
    "Số nguyên không dấu": "Unsigned integers",
    "Số nguyên có dấu": "Signed integers",
    "a) Bảng cộng và nhân trong hệ nhị phân": "a) Addition and multiplication tables in binary",
    "b) Cộng hai số nguyên không dấu": "b) Adding two unsigned integers",
    "c) Nhân hai số nhị phân": "c) Multiplying two binary numbers",
    "LUYỆN TẬP": "EXERCISES",
    "Qui trình thực hiện phép tính trên máy tính": "How a computer does a calculation",
    "VẬN DỤNG": "APPLICATION",
    "Phần thập phân": "Fractional part",
    "Nhân với 2": "Multiply by 2",
    "Kết quả": "Result",
    "Phần nguyên": "Integer part",
    "Mã bù 2 được lập như sau: đảo tất cả các bit có trong số nhị phân (đổi 1 thành 0 và ngược lại) rồi thêm 1 vào kết quả vừa đạt được.": "Two's complement is made like this: invert all the bits of the binary number (change 1 to 0 and 0 to 1), then add 1 to the result.",
    "Ví dụ: số nguyên −5 ở hệ thập phân được biểu diễn trong máy tính theo phương pháp bù 2 như sau (với mẫu 8 bit):": "Example: the decimal integer −5 is stored in a computer in two's complement like this (with 8 bits):",
    "-Bước 1: xác định số nguyên 5 ở hệ thập phân đổi sang hệ nhị phân là: 00000101.": "-Step 1: convert the decimal integer 5 to binary: 00000101.",
    "-Bước 2: đảo tất cả các bit nhận được ở bước 1. Kết quả sau khi đảo là: 11111010.": "-Step 2: invert all the bits from step 1. After inverting we get: 11111010.",
    "-Bước 3: cộng thêm 1 vào kết quả thu được ở bước 2. Kết quả sau khi cộng: 11111011": "-Step 3: add 1 to the result of step 2. After adding we get: 11111011",
    "b) Mã bù 2 thường được sử dụng để biểu diễn số âm trong máy tính.": "b) Two's complement is usually used to represent negative numbers in a computer."
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 4: the binary system and integer data.", "Hôm nay chúng ta học Bài 4: Hệ nhị phân và dữ liệu số nguyên."],
        ["Computers store everything with only two digits: 0 and 1. Today we see how numbers are written with them.", "Máy tính lưu mọi thứ chỉ bằng hai chữ số 0 và 1. Hôm nay ta xem các số được viết bằng chúng như thế nào."]
      ],
      lenh: [
        ["Open your textbooks to page 20, please.", "Các em mở sách trang 20."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["binary", "/ˈbaɪnəri/", "nhị phân"], ["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["data", "/ˈdeɪtə/", "dữ liệu"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we learn about the binary system.", "Thứ nhất, tìm hiểu về hệ nhị phân."],
        ["Second, we learn how integers are represented in a computer.", "Thứ hai, tìm hiểu cách biểu diễn số nguyên trong máy tính."]
      ],
      hoiGV: [
        ["Who can read the first objective aloud?", "Em nào đọc to mục tiêu thứ nhất?", "Learn about the binary system."],
        ["How many digits does the binary system use?", "Hệ nhị phân dùng mấy chữ số?", "Two: 0 and 1 (hai chữ số 0 và 1)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["represent", "/ˌreprɪˈzent/", "biểu diễn"], ["system", "/ˈsɪstəm/", "hệ thống, hệ"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "BINARY",
          hang: [
            { dap: "BIT", vt: 0, goiY: { vi: "Đơn vị nhỏ nhất để lưu thông tin, chỉ có giá trị 0 hoặc 1.", en: "The smallest unit of information; it is only 0 or 1." } },
            { dap: "DIGIT", vt: 1, goiY: { vi: "Mỗi kí hiệu 0, 1, 2, …, 9 gọi là một chữ … (chữ số).", en: "Each of the symbols 0, 1, 2, …, 9 is called a …" } },
            { dap: "NUMBER", vt: 0, goiY: { vi: "13, 19, 155 là những … (con số).", en: "13, 19 and 155 are …s." } },
            { dap: "DATA", vt: 1, goiY: { vi: "Thông tin được lưu trong máy tính gọi là … (dữ liệu).", en: "Information stored in a computer is called …" } },
            { dap: "COMPUTER", vt: 7, goiY: { vi: "Thiết bị điện tử dùng để xử lí dữ liệu (máy tính).", en: "An electronic machine that processes data." } },
            { dap: "BYTE", vt: 1, goiY: { vi: "Đơn vị gồm 8 bit.", en: "A unit of 8 bits." } }
          ],
          loiKet: { vi: "BINARY – nhị phân! Hôm nay ta học hệ nhị phân: chỉ dùng hai chữ số 0 và 1.", en: "BINARY! Today we learn the binary system: it uses only two digits, 0 and 1." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["The rows are words about computers and data from Lessons 1 to 3.", "Các hàng ngang là từ về máy tính và dữ liệu từ Bài 1 đến Bài 3."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "B-Y-T-E…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "BINARY – using two digits, 0 and 1 (nhị phân)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại Bài 1–3 (bit, byte, dữ liệu, máy tính) và dẫn vào bài: từ khóa BINARY. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: the binary system and integer representation. Part two: arithmetic operations in binary.", "Phần 1: hệ nhị phân và biểu diễn số nguyên. Phần 2: các phép tính số học trong hệ nhị phân."]
      ],
      hoiGV: [
        ["In the decimal system, 513 = 5 × 10² + 1 × 10¹ + 3 × 10⁰. Can we write 13 as 1 × 2³ + 1 × 2² + 0 × 2¹ + 1 × 2⁰?", "Trong hệ thập phân, 513 = 5 × 10² + 1 × 10¹ + 3 × 10⁰. Có viết được 13 = 1 × 2³ + 1 × 2² + 0 × 2¹ + 1 × 2⁰ không?", "Yes: 8 + 4 + 0 + 1 = 13, so 13 can be shown as 1101 (được, 13 viết là 1101)."],
        ["Why is it useful to write a number as a string of bits?", "Viết một số bằng dãy bit có lợi gì?", "Computers store and process data as bits 0 and 1 (máy tính lưu và xử lí dữ liệu bằng bit 0, 1)."]
      ],
      tu: [["arithmetic", "/əˈrɪθmətɪk/", "số học"], ["operation", "/ˌɒpəˈreɪʃn/", "phép toán, phép tính"], ["representation", "/ˌreprɪzenˈteɪʃn/", "sự biểu diễn"]],
      meo: "Có thể dùng slide này để làm phần Khởi động của SGK (tr. 20): 513 = 5×10² + 1×10¹ + 3×10⁰ và 13 = 1×2³ + 1×2² + 0×2¹ + 1×2⁰ → 13 = 1101₂."
    },

    /* ===== 4. a) Hệ nhị phân ===== */
    {
      ppt: 4, tieu: { vi: "Hệ thập phân và hệ nhị phân", en: "Decimal and binary systems" },
      giang: [
        ["We use the decimal system every day. It has ten digits, from 0 to 9.", "Hằng ngày ta dùng hệ thập phân. Hệ này có mười chữ số, từ 0 đến 9."],
        ["The binary system uses only two digits: 0 and 1. They are called binary digits, or bits.", "Hệ nhị phân chỉ dùng hai chữ số 0 và 1, gọi là các chữ số nhị phân (bit)."],
        ["To show the base, we write a small number at the bottom: 19 with a small 10 is decimal, 10011 with a small 2 is binary.", "Để ghi rõ cơ số, ta viết chỉ số dưới: 19 với chỉ số 10 là số thập phân, 10011 với chỉ số 2 là số nhị phân."],
        ["In binary, each place is worth two times the place on its right: 1, 2, 4, 8, 16…", "Trong hệ nhị phân, mỗi hàng có giá trị gấp 2 lần hàng liền kề bên phải: 1, 2, 4, 8, 16…"]
      ],
      hoiGV: [
        ["Activity 1: write 19 as a sum of powers of 2.", "Hoạt động 1: viết 19 thành tổng các lũy thừa của 2.", "19 = 16 + 2 + 1 = 2⁴ + 2¹ + 2⁰."],
        ["Is 1021 a binary number? Why?", "1021 có phải số nhị phân không? Vì sao?", "No, because binary has no digit 2 (không, hệ nhị phân không có chữ số 2)."],
        ["How do you read 1010 with a small 2?", "Đọc 1010 chỉ số 2 thế nào?", "One zero one zero, base two (một không một không, hệ hai)."]
      ],
      tu: [["decimal", "/ˈdesɪml/", "thập phân"], ["digit", "/ˈdɪdʒɪt/", "chữ số"], ["base", "/beɪs/", "cơ số"], ["power of 2", "/ˈpaʊə(r) əv tuː/", "lũy thừa của 2"], ["number system", "/ˈnʌmbə(r) ˈsɪstəm/", "hệ đếm"]],
      meo: "SGK (tr. 20): chữ số 1 ở vị trí thứ k kể từ phải sang trái mang giá trị 2^(k−1) (vị trí đếm từ 1), còn mục b lại đánh số từ d₀ (d_i có trọng số 2^i) – nói rõ để học sinh không nhầm. Lưu ý trên slide các chỉ số dưới (₁₀, ₂) là chữ nhỏ; khi đọc to nói “base ten / base two”."
    },

    /* ===== 5. b) Đổi thập phân ↔ nhị phân ===== */
    {
      ppt: 5, tieu: { vi: "Đổi thập phân sang nhị phân và ngược lại", en: "Converting between decimal and binary" },
      giang: [
        ["To change 19 to binary, we divide by 2 again and again and write down the remainders.", "Để đổi 19 sang nhị phân, ta chia liên tiếp cho 2 và ghi lại các số dư."],
        ["19 divided by 2 is 9, remainder 1. 9 divided by 2 is 4, remainder 1. Then 2 remainder 0, 1 remainder 0, and 0 remainder 1.", "19 chia 2 được 9 dư 1. 9 chia 2 được 4 dư 1. Rồi 2 dư 0, 1 dư 0, và 0 dư 1."],
        ["We read the remainders from the bottom up: 19 in decimal is 10011 in binary.", "Đọc các số dư từ dưới lên: 19 hệ thập phân bằng 10011 hệ nhị phân."],
        ["To change binary to decimal, we add the powers of 2: 1101 = 8 + 4 + 0 + 1 = 13.", "Đổi nhị phân sang thập phân: cộng các lũy thừa của 2: 1101 = 8 + 4 + 0 + 1 = 13."]
      ],
      hoiGV: [
        ["Why do we read the remainders from the bottom up?", "Vì sao đọc số dư từ dưới lên?", "The first remainder is the rightmost digit d₀ (số dư đầu tiên là chữ số hàng cuối bên phải)."],
        ["When do we stop dividing?", "Khi nào thì dừng chia?", "When the quotient is 0 (khi thương bằng 0)."],
        ["What is 110 in binary in decimal?", "110 hệ nhị phân bằng bao nhiêu hệ thập phân?", "4 + 2 + 0 = 6."]
      ],
      lenh: [["Copy the division into your notebook.", "Các em chép phép chia vào vở."]],
      tu: [["divide", "/dɪˈvaɪd/", "chia"], ["quotient", "/ˈkwəʊʃnt/", "thương"], ["remainder", "/rɪˈmeɪndə(r)/", "số dư"], ["from the bottom up", "/frəm ðə ˈbɒtəm ʌp/", "từ dưới lên"], ["convert", "/kənˈvɜːt/", "đổi, chuyển đổi"]],
      meo: "Đây là Hình 4.1 SGK (tr. 21). Nhấn mạnh: dừng khi thương bằng 0; số dư cuối cùng là chữ số bên trái nhất (d_k). Ô Python ở phần thêm sau slide này cho học sinh kiểm tra kết quả bằng bin() và int(…, 2)."
    },

    /* ---- Thêm: thử ngay 1 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: đổi hệ đếm bằng Python", en: "Try it: converting with Python" },
      khoi: [
        { p: { vi: "Ô trái: hàm có sẵn bin() và int(…, 2). Ô phải: chia liên tiếp cho 2 giống Hình 4.1 (nhập số ở ô “Dữ liệu vào”).", en: "Left cell: the built-in functions bin() and int(…, 2). Right cell: divide by 2 again and again like Figure 4.1 (type the number in the input box)." } },
        { cot: [
          [{ py: "print(bin(19))          # 0b10011\nprint(bin(13)[2:])      # bỏ '0b' ở đầu\nprint(int('10011', 2))  # nhị phân -> thập phân\nprint(int('1101', 2))" }],
          [{ py: "N = int(input(\"Nhập số tự nhiên N: \"))\nkq = \"\"\nwhile N > 0:\n    print(N, \": 2 =\", N // 2, \"dư\", N % 2)\n    kq = str(N % 2) + kq\n    N = N // 2\nprint(\"Đọc số dư từ dưới lên:\", kq)", vao: "19" }]
        ] },
        { ghiNho: [
          { vi: "Đổi thập phân sang nhị phân: chia liên tiếp cho 2 đến khi thương bằng 0, viết các số dư từ dưới lên.", en: "Decimal to binary: divide by 2 again and again until the quotient is 0, then write the remainders from the bottom up." },
          { vi: "Đổi nhị phân sang thập phân: tính tổng d_k × 2^k + … + d₁ × 2 + d₀.", en: "Binary to decimal: add d_k × 2^k + … + d₁ × 2 + d₀." }
        ] }
      ],
      giang: [
        ["Run the left cell. bin gives the binary form; it starts with 0b. int with base 2 changes binary back to decimal.", "Chạy ô trái. bin() cho dạng nhị phân, bắt đầu bằng 0b. int(…, 2) đổi nhị phân về thập phân."],
        ["Run the right cell. It shows every division, just like Figure 4.1.", "Chạy ô phải. Ô này hiện từng phép chia, giống Hình 4.1."]
      ],
      hoiGV: [
        ["Change 19 to 155 in the right cell. What do you get?", "Đổi 19 thành 155 ở ô phải. Được kết quả gì?", "10011011"],
        ["What does int('1001110', 2) give?", "int('1001110', 2) cho kết quả gì?", "78"]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Học sinh chưa học Python (Bài 16 mới học), thầy/cô chỉ cần trình chiếu và bấm Chạy để kiểm tra đáp án. Lần chạy đầu máy tải Python khoảng 10–30 giây, nên bấm Chạy trước khi vào tiết."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Hệ nhị phân dùng những chữ số nào?", en: "Which digits does the binary system use?" },
          chon: [{ vi: "0 đến 9", en: "0 to 9" }, { vi: "0 và 1", en: "0 and 1" }, { vi: "1 và 2", en: "1 and 2" }, { vi: "0, 1 và 2", en: "0, 1 and 2" }],
          dung: 1,
          giai: { vi: "Hệ nhị phân (cơ số 2) chỉ dùng hai chữ số 0 và 1.", en: "The binary system (base 2) uses only two digits: 0 and 1." }
        } },
        { hoi: {
          cau: { vi: "Số 10110₂ bằng bao nhiêu trong hệ thập phân?", en: "What is 10110₂ in decimal?" },
          chon: [{ vi: "20", en: "20" }, { vi: "22", en: "22" }, { vi: "26", en: "26" }, { vi: "11", en: "11" }],
          dung: 1,
          giai: { vi: "16 + 0 + 4 + 2 + 0 = 22.", en: "16 + 0 + 4 + 2 + 0 = 22." }
        } },
        { hoi: {
          cau: { vi: "Số 12₁₀ viết trong hệ nhị phân là:", en: "12₁₀ in binary is:" },
          chon: [{ vi: "1100", en: "1100" }, { vi: "1010", en: "1010" }, { vi: "0011", en: "0011" }, { vi: "1110", en: "1110" }],
          dung: 0,
          giai: { vi: "12 = 8 + 4 = 1100₂.", en: "12 = 8 + 4 = 1100₂." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 6. c) Biểu diễn số nguyên ===== */
    {
      ppt: 6, tieu: { vi: "Biểu diễn số nguyên trong máy tính", en: "Representing integers in a computer" },
      giang: [
        ["An unsigned integer is stored as its binary form. 19 is 10011. We add zeros on the left to fill one byte: 00010011.", "Số nguyên không dấu được lưu bằng dạng nhị phân. 19 là 10011, thêm các bit 0 bên trái cho đủ 1 byte: 00010011."],
        ["620 is 1001101100. It has 10 bits, so it needs two bytes: we add six zeros on the left.", "620 là 1001101100, có 10 bit nên cần 2 byte: thêm sáu bit 0 bên trái."],
        ["For a signed integer, the leftmost bit is the sign bit: 0 for plus, 1 for minus.", "Với số nguyên có dấu, bit bên trái nhất là bit dấu: 0 là dấu cộng, 1 là dấu trừ."],
        ["So +19 is 00010011 and −19 is 10010011 in sign-magnitude code.", "Vậy +19 là 00010011 và −19 là 10010011 theo mã thuận."]
      ],
      hoiGV: [
        ["How many bits are there in one byte?", "Một byte có bao nhiêu bit?", "Eight (8 bit)."],
        ["Why does 620 need two bytes?", "Vì sao 620 cần 2 byte?", "It has 10 bits, more than 8 (có 10 bit, nhiều hơn 8)."],
        ["Which bit shows the sign of a number?", "Bit nào thể hiện dấu của số?", "The leftmost bit: 0 is +, 1 is − (bit bên trái nhất)."]
      ],
      tu: [["unsigned integer", "/ʌnˈsaɪnd ˈɪntɪdʒə(r)/", "số nguyên không dấu"], ["signed integer", "/saɪnd ˈɪntɪdʒə(r)/", "số nguyên có dấu"], ["sign bit", "/saɪn bɪt/", "bit dấu"], ["byte", "/baɪt/", "byte (8 bit)"], ["leftmost", "/ˈleftməʊst/", "bên trái nhất"]],
      meo: "Slide chỉ minh họa mã thuận (mã dấu – lượng). SGK (tr. 21) còn nêu mã bù 1 và mã bù 2: −19 có mã thuận 10010011, mã bù 1 11101100, mã bù 2 11101101 (số dương 19 thì cả ba cách đều là 00010011). Mã bù 2 được làm kĩ ở slide Vận dụng 2."
    },

    /* ===== 7. Câu hỏi 1, 2 ===== */
    {
      ppt: 7, tieu: { vi: "Câu hỏi: đổi hệ đếm", en: "Questions: converting numbers" },
      giang: [
        ["Question 1: change 13, 155 and 76 to binary.", "Câu 1: đổi 13, 155 và 76 sang hệ nhị phân."],
        ["13 is 1101, 155 is 10011011, and 76 is 1001100.", "13 là 1101, 155 là 10011011, 76 là 1001100."],
        ["Question 2: change 110011, 10011011 and 1001110 to decimal: 51, 155 and 78.", "Câu 2: đổi 110011, 10011011, 1001110 sang thập phân: 51, 155 và 78."]
      ],
      hoiGV: [
        ["What is 76 in binary? Show your steps.", "76 hệ nhị phân là gì? Trình bày các bước.", "76 = 64 + 8 + 4 → 1001100."],
        ["Look at 1b and 2b. What do you notice?", "Nhìn câu 1b và 2b. Em thấy gì?", "They are the same number: 155 = 10011011 (cùng một số)."]
      ],
      lenh: [["Work in pairs, then compare your answers with the slide.", "Làm theo cặp rồi so đáp án với slide."]],
      tu: [["show your steps", "/ʃəʊ jɔː(r) steps/", "trình bày các bước"], ["notice", "/ˈnəʊtɪs/", "nhận thấy"]],
      meo: "Đáp án trên slide khớp SGK và đã kiểm bằng Python. Cho học sinh làm trước rồi mới bấm hiện đáp án."
    },

    /* ---- Thêm: thử ngay 2 – byte và bit dấu ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: viết số trong 1 byte, 2 byte", en: "Try it: numbers in one byte and two bytes" },
      khoi: [
        { p: { vi: "format(n, '08b') viết n bằng 8 bit (thêm bit 0 bên trái); '016b' là 16 bit.", en: "format(n, '08b') writes n with 8 bits (zeros added on the left); '016b' means 16 bits." } },
        { py: "print(format(19, '08b'))    # 1 byte\nprint(format(620, '016b'))  # 2 byte\nprint(len(bin(620)) - 2, \"bit\")\n# Mã thuận của -19: bit dấu 1 + 7 bit của 19\nprint(\"1\" + format(19, '07b'))" },
        { hoi: {
          cau: { vi: "Số nguyên không dấu nào cần nhiều hơn 1 byte để lưu?", en: "Which unsigned integer needs more than one byte?" },
          chon: [{ vi: "19", en: "19" }, { vi: "200", en: "200" }, { vi: "255", en: "255" }, { vi: "256", en: "256" }],
          dung: 3,
          giai: { vi: "1 byte lưu được 0 đến 255 (11111111₂). 256 = 100000000₂ có 9 bit nên cần 2 byte.", en: "One byte holds 0 to 255 (11111111₂). 256 = 100000000₂ has 9 bits, so it needs two bytes." }
        } }
      ],
      giang: [
        ["Run the cell. 19 fits in one byte, 620 needs two bytes.", "Chạy ô. 19 vừa 1 byte, 620 cần 2 byte."],
        ["The biggest number in one byte is 11111111, that is 255.", "Số lớn nhất trong 1 byte là 11111111, tức là 255."]
      ],
      hoiGV: [["What is the biggest unsigned number in one byte?", "Số không dấu lớn nhất trong 1 byte là bao nhiêu?", "255 (11111111₂)."]],
      lenh: [["Change 19 to your age and run it again.", "Đổi 19 thành tuổi của em rồi chạy lại."]]
    },

    /* ===== 8. Chuyển sang phần 2 ===== */
    {
      ppt: 8, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [
        ["Now let's move on to part two: arithmetic operations in the binary system.", "Bây giờ chúng ta chuyển sang phần 2: các phép tính số học trong hệ nhị phân."],
        ["Activity 2: change 27 + 26 = 53 and 13 × 5 = 65 to binary. We will check them later.", "Hoạt động 2: chuyển 27 + 26 = 53 và 13 × 5 = 65 sang hệ nhị phân để kiểm tra sau."]
      ],
      hoiGV: [
        ["What are 27, 26 and 53 in binary?", "27, 26 và 53 trong hệ nhị phân là gì?", "11011 + 11010 = 110101."],
        ["What are 13, 5 and 65 in binary?", "13, 5 và 65 trong hệ nhị phân là gì?", "1101 × 101 = 1000001."]
      ],
      tu: [["addition", "/əˈdɪʃn/", "phép cộng"], ["multiplication", "/ˌmʌltɪplɪˈkeɪʃn/", "phép nhân"]],
      meo: "Hoạt động 2 SGK (tr. 22). Ví dụ trong SGK: 3 + 4 = 7 thành 11 + 100 = 111."
    },

    /* ===== 9. Bảng cộng, nhân ===== */
    {
      ppt: 9, tieu: { vi: "Bảng cộng và nhân trong hệ nhị phân", en: "Binary addition and multiplication tables" },
      giang: [
        ["Here is the table. 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, and 1 + 1 = 10.", "Đây là bảng. 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, và 1 + 1 = 10."],
        ["Be careful: 10 here is binary, so it means two. We write 0 and carry 1.", "Chú ý: 10 ở đây là số nhị phân, tức là hai. Ta ghi 0 và nhớ 1."],
        ["Multiplication is easy: the product is 1 only when both digits are 1.", "Phép nhân rất dễ: tích bằng 1 chỉ khi cả hai chữ số đều bằng 1."]
      ],
      hoiGV: [
        ["What is 1 + 1 in binary?", "1 + 1 trong hệ nhị phân bằng bao nhiêu?", "10 (one zero) – it is two (bằng 10₂, tức là hai)."],
        ["What is 1 × 0?", "1 × 0 bằng bao nhiêu?", "0"],
        ["What is 1 + 1 + 1 in binary?", "1 + 1 + 1 trong hệ nhị phân bằng bao nhiêu?", "11 (three) – write 1, carry 1 (ghi 1, nhớ 1)."]
      ],
      tu: [["table", "/ˈteɪbl/", "bảng"], ["carry", "/ˈkæri/", "nhớ (sang hàng bên trái)"], ["product", "/ˈprɒdʌkt/", "tích"], ["sum", "/sʌm/", "tổng"]],
      meo: "Bảng 4.1 SGK (tr. 22). Nên viết “1 + 1 = 10₂” để học sinh không đọc thành “mười”."
    },

    /* ===== 10. Cộng ===== */
    {
      ppt: 10, tieu: { vi: "Cộng hai số nhị phân", en: "Adding two binary numbers" },
      giang: [
        ["We add from right to left, just like in decimal.", "Ta cộng từ phải sang trái, giống như hệ thập phân."],
        ["When two bits give 10, we write 0 and carry 1 to the left.", "Khi hai bit cộng ra 10, ta ghi 0 và nhớ 1 sang hàng bên trái."],
        ["When we add 1 + 1 and a carry 1, we get 11: we write 1 and carry 1.", "Khi cộng 1 + 1 và nhớ 1, được 11: ghi 1 và nhớ 1."],
        ["11011 + 11010 = 110101. That is 27 + 26 = 53.", "11011 + 11010 = 110101, tức là 27 + 26 = 53."]
      ],
      hoiGV: [
        ["Which direction do we add: left to right or right to left?", "Ta cộng theo chiều nào: trái sang phải hay phải sang trái?", "Right to left (phải sang trái)."],
        ["Check: what is 110101 in decimal?", "Kiểm tra: 110101 bằng bao nhiêu trong hệ thập phân?", "32 + 16 + 4 + 1 = 53."]
      ],
      lenh: [["Do it on your paper, column by column.", "Làm ra giấy, từng cột một."]],
      tu: [["right to left", "/raɪt tə left/", "từ phải sang trái"], ["column", "/ˈkɒləm/", "cột"], ["carry 1", "/ˈkæri wʌn/", "nhớ 1"]],
      meo: "Hình 4.2 SGK (tr. 22). Tiêu đề slide “Cộng hai số nguyên không dấu”, SGK ghi “Cộng hai số nhị phân” – cùng ý (cộng các số nguyên không dấu ở dạng nhị phân), không cần sửa."
    },

    /* ===== 11. Nhân ===== */
    {
      ppt: 11, tieu: { vi: "Nhân hai số nhị phân", en: "Multiplying two binary numbers" },
      giang: [
        ["Multiplication is also like in decimal.", "Phép nhân cũng giống như trong hệ thập phân."],
        ["We multiply the first number by each digit of the second number, from right to left. Each new row moves one place to the left.", "Nhân thừa số thứ nhất lần lượt với từng chữ số của thừa số thứ hai, từ phải sang trái; mỗi hàng mới lùi sang trái một vị trí."],
        ["A digit 1 gives a copy of the first number; a digit 0 gives a row of zeros. Then we add all the rows.", "Chữ số 1 cho bản sao của thừa số thứ nhất; chữ số 0 cho hàng toàn số 0. Rồi cộng tất cả lại."],
        ["1101 × 101 = 1000001. That is 13 × 5 = 65.", "1101 × 101 = 1000001, tức là 13 × 5 = 65."]
      ],
      hoiGV: [
        ["What do we write when the digit of the second number is 0?", "Khi chữ số của thừa số thứ hai là 0 thì ghi gì?", "A row of zeros (một hàng toàn số 0)."],
        ["Check: what is 1000001 in decimal?", "Kiểm tra: 1000001 bằng bao nhiêu?", "64 + 1 = 65."]
      ],
      tu: [["multiply", "/ˈmʌltɪplaɪ/", "nhân"], ["factor", "/ˈfæktə(r)/", "thừa số"], ["shift left", "/ʃɪft left/", "lùi (dịch) sang trái"]],
      meo: "Hình 4.3 SGK (tr. 23)."
    },

    /* ===== 12. Câu hỏi phần 2 ===== */
    {
      ppt: 12, tieu: { vi: "Câu hỏi: cộng và nhân nhị phân", en: "Questions: binary addition and multiplication" },
      giang: [
        ["a) 101101 + 11001 = 1000110. Check: 45 + 25 = 70.", "a) 101101 + 11001 = 1000110. Kiểm tra: 45 + 25 = 70."],
        ["b) 100111 × 1011. The digits of 1011 from right to left are 1, 1, 0, 1, so we get three copies of 100111 and one row of zeros.", "b) 100111 × 1011. Các chữ số của 1011 từ phải sang trái là 1, 1, 0, 1 nên có ba hàng 100111 và một hàng số 0."],
        ["The answer is 110101101. Check: 39 × 11 = 429.", "Kết quả 110101101. Kiểm tra: 39 × 11 = 429."]
      ],
      hoiGV: [
        ["Why is the third row 000000?", "Vì sao hàng thứ ba là 000000?", "Because the third digit of 1011 from the right is 0."],
        ["How can we check the answer?", "Làm sao kiểm tra kết quả?", "Change to decimal: 39 × 11 = 429 = 110101101₂ (đổi sang thập phân để kiểm tra)."]
      ],
      lenh: [["Check your answer with your partner.", "Kiểm tra đáp án với bạn bên cạnh."]],
      tu: [["check", "/tʃek/", "kiểm tra"], ["partner", "/ˈpɑːtnə(r)/", "bạn cùng cặp"]],
      meo: "Đáp án trên slide đúng, khớp SGK (đã kiểm bằng Python): 1000110₂ = 70, 110101101₂ = 429."
    },

    /* ---- Thêm: thử ngay 3 – cộng, nhân nhị phân ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: kiểm tra phép cộng, nhân nhị phân", en: "Try it: check binary addition and multiplication" },
      khoi: [
        { p: { vi: "Python đổi hai số nhị phân sang thập phân, tính, rồi đổi kết quả về nhị phân.", en: "Python changes the two binary numbers to decimal, calculates, then changes the result back to binary." } },
        { cot: [
          [{ py: "a = '101101'\nb = '11001'\ns = int(a, 2) + int(b, 2)\nprint(int(a, 2), \"+\", int(b, 2), \"=\", s)\nprint(a, \"+\", b, \"=\", bin(s)[2:])" }],
          [{ py: "a = '100111'\nb = '1011'\np = int(a, 2) * int(b, 2)\nprint(int(a, 2), \"x\", int(b, 2), \"=\", p)\nprint(a, \"x\", b, \"=\", bin(p)[2:])" }]
        ] }
      ],
      giang: [
        ["Run both cells. You should get 1000110 and 110101101.", "Chạy hai ô. Kết quả phải là 1000110 và 110101101."],
        ["Now change a and b to the numbers of Activity 2: 11011 and 11010, 1101 and 101.", "Bây giờ đổi a, b thành các số của Hoạt động 2: 11011 và 11010, 1101 và 101."]
      ],
      hoiGV: [["What does 11011 + 11010 give?", "11011 + 11010 bằng bao nhiêu?", "110101 (27 + 26 = 53)."]],
      lenh: [["Change the numbers and click Run.", "Đổi số rồi bấm Chạy."]]
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "1₂ + 1₂ bằng:", en: "1₂ + 1₂ equals:" },
          chon: [{ vi: "2", en: "2" }, { vi: "10₂", en: "10₂" }, { vi: "11₂", en: "11₂" }, { vi: "0₂", en: "0₂" }],
          dung: 1,
          giai: { vi: "1 + 1 = 10₂: ghi 0, nhớ 1. Hệ nhị phân không có chữ số 2.", en: "1 + 1 = 10₂: write 0, carry 1. Binary has no digit 2." }
        } },
        { hoi: {
          cau: { vi: "1011₂ + 110₂ bằng:", en: "1011₂ + 110₂ equals:" },
          chon: [{ vi: "1101₂", en: "1101₂" }, { vi: "10001₂", en: "10001₂" }, { vi: "1111₂", en: "1111₂" }, { vi: "10011₂", en: "10011₂" }],
          dung: 1,
          giai: { vi: "11 + 6 = 17 = 10001₂.", en: "11 + 6 = 17 = 10001₂." }
        } },
        { hoi: {
          cau: { vi: "111₂ × 10₂ bằng:", en: "111₂ × 10₂ equals:" },
          chon: [{ vi: "1110₂", en: "1110₂" }, { vi: "111₂", en: "111₂" }, { vi: "1111₂", en: "1111₂" }, { vi: "11100₂", en: "11100₂" }],
          dung: 0,
          giai: { vi: "7 × 2 = 14 = 1110₂. Nhân với 10₂ chỉ là thêm một chữ số 0 bên phải.", en: "7 × 2 = 14 = 1110₂. Multiplying by 10₂ just adds a 0 on the right." }
        } }
      ],
      giang: [["Choose the correct answer. You can check in decimal.", "Chọn đáp án đúng. Có thể kiểm tra bằng hệ thập phân."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 13. Luyện tập – quy trình ===== */
    {
      ppt: 13, tieu: { vi: "Quy trình thực hiện phép tính trên máy tính", en: "How a computer does a calculation" },
      giang: [
        ["A computer always does a calculation in three steps.", "Máy tính luôn thực hiện phép tính theo ba bước."],
        ["Step 1: encode the data – change decimal to binary. Step 2: calculate in binary. Step 3: decode the result – change binary back to decimal.", "Bước 1: mã hóa dữ liệu – đổi thập phân sang nhị phân. Bước 2: tính trong hệ nhị phân. Bước 3: giải mã kết quả – đổi nhị phân về thập phân."],
        ["For example: 2 + 3 becomes 10 + 11 = 101, and 101 is 5.", "Ví dụ: 2 + 3 thành 10 + 11 = 101, và 101 là 5."]
      ],
      hoiGV: [
        ["What are the three steps?", "Ba bước là gì?", "Encode, calculate in binary, decode (mã hóa, tính trong hệ nhị phân, giải mã)."],
        ["Why must a computer calculate in binary?", "Vì sao máy tính phải tính trong hệ nhị phân?", "Because it stores numbers in binary (vì máy tính lưu số ở hệ nhị phân)."]
      ],
      tu: [["encode", "/ɪnˈkəʊd/", "mã hóa"], ["decode", "/diːˈkəʊd/", "giải mã"], ["step", "/step/", "bước"], ["calculate", "/ˈkælkjuleɪt/", "tính toán"]],
      meo: "Hình 4.4 SGK (tr. 23). Slide viết “Qui trình”, SGK viết “Quy trình” – cả hai cách viết đều được chấp nhận nên không sửa."
    },

    /* ===== 14. Luyện tập – đáp án ===== */
    {
      ppt: 14, tieu: { vi: "Luyện tập: cộng và nhân theo quy trình", en: "Exercises: add and multiply step by step" },
      giang: [
        ["Exercise 1: 125 + 17 = 142, 250 + 175 = 425, 75 + 112 = 187. Do each one in three steps.", "Bài 1: 125 + 17 = 142, 250 + 175 = 425, 75 + 112 = 187. Làm từng phép theo ba bước."],
        ["Exercise 2: 15 × 6 = 90, 11 × 9 = 99, 125 × 4 = 500.", "Bài 2: 15 × 6 = 90, 11 × 9 = 99, 125 × 4 = 500."],
        ["Look at 125 × 4: 4 is 100 in binary, so we just add two zeros to the right of 1111101.", "Nhìn 125 × 4: 4 là 100 hệ nhị phân, nên chỉ cần thêm hai số 0 vào bên phải 1111101."]
      ],
      hoiGV: [
        ["What is 125 in binary?", "125 trong hệ nhị phân là gì?", "1111101"],
        ["Why is multiplying by 4 so easy in binary?", "Vì sao nhân với 4 trong hệ nhị phân rất dễ?", "4 = 100₂, so we add two zeros on the right (thêm hai số 0 bên phải)."]
      ],
      lenh: [["Work in groups of four. Each group does one calculation.", "Làm nhóm bốn bạn. Mỗi nhóm làm một phép tính."]],
      tu: [["group", "/ɡruːp/", "nhóm"], ["exercise", "/ˈeksəsaɪz/", "bài tập"]],
      meo: "Đã sửa trên trang web: dòng cuối “124₁₀ x 4₁₀ = 1111101₂ x 100₂ …” → “125₁₀ x 4₁₀ …” (SGK là 125 × 4; 1111101₂ = 125 và kết quả 500 = 125 × 4). Thầy nên sửa cả trong tệp PowerPoint gốc. Các phép tính còn lại trên slide đã kiểm bằng Python, đều đúng."
    },

    /* ---- Thêm: chạy thử luyện tập ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Chạy thử: quy trình 3 bước", en: "Try it: the three-step process" },
      khoi: [
        { p: { vi: "Nhập hai số thập phân (mỗi số một dòng). Chương trình làm đủ 3 bước: mã hóa, tính trong hệ nhị phân, giải mã.", en: "Enter two decimal numbers (one on each line). The program does all three steps: encode, calculate in binary, decode." } },
        { py: "a = int(input(\"Số thứ nhất: \"))\nb = int(input(\"Số thứ hai: \"))\n# Bước 1: mã hóa\nA = bin(a)[2:]\nB = bin(b)[2:]\nprint(\"Mã hóa:\", A, \"và\", B)\n# Bước 2: tính trong hệ nhị phân\nT = bin(int(A, 2) + int(B, 2))[2:]\nN = bin(int(A, 2) * int(B, 2))[2:]\nprint(\"Tổng:\", A, \"+\", B, \"=\", T)\nprint(\"Tích:\", A, \"x\", B, \"=\", N)\n# Bước 3: giải mã\nprint(\"Giải mã:\", int(T, 2), \"và\", int(N, 2))", vao: "125\n17" }
      ],
      giang: [
        ["Type the numbers of the exercises and check the slide.", "Nhập các số của bài luyện tập và kiểm tra với slide."]
      ],
      hoiGV: [["With 11 and 9, what is the product in binary?", "Với 11 và 9, tích trong hệ nhị phân là gì?", "1100011 (99)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 15. Vận dụng 1 ===== */
    {
      ppt: 15, tieu: { vi: "Vận dụng 1: đổi phần thập phân sang nhị phân", en: "Application 1: converting the fractional part" },
      giang: [
        ["How do we change a decimal fraction like 0.625 to binary? We multiply by 2 again and again.", "Đổi phần thập phân như 0,625 sang nhị phân thế nào? Ta nhân liên tiếp với 2."],
        ["0.625 × 2 = 1.25: the integer part is 1. 0.25 × 2 = 0.5: the integer part is 0. 0.5 × 2 = 1.0: the integer part is 1, and the fractional part is 0, so we stop.", "0,625 × 2 = 1,25: phần nguyên 1. 0,25 × 2 = 0,5: phần nguyên 0. 0,5 × 2 = 1,0: phần nguyên 1, phần thập phân bằng 0 nên dừng."],
        ["We read the integer parts from the top down: 0.625 = 0.101 in binary. So 19.625 = 10011.101.", "Đọc các phần nguyên từ trên xuống: 0,625 = 0,101₂. Vậy 19,625 = 10011,101₂."]
      ],
      hoiGV: [
        ["Do we read the integer parts from the top down or from the bottom up?", "Đọc các phần nguyên từ trên xuống hay từ dưới lên?", "From the top down (từ trên xuống) – opposite to the division method."],
        ["When do we stop?", "Khi nào dừng?", "When the fractional part is 0 (khi phần thập phân bằng 0)."],
        ["What is 0.5 in binary?", "0,5 trong hệ nhị phân là gì?", "0.1₂"]
      ],
      tu: [["fractional part", "/ˈfrækʃənl pɑːt/", "phần thập phân (phần lẻ)"], ["integer part", "/ˈɪntɪdʒə(r) pɑːt/", "phần nguyên"], ["from the top down", "/frəm ðə tɒp daʊn/", "từ trên xuống"], ["decimal point", "/ˈdesɪml pɔɪnt/", "dấu phẩy thập phân"]],
      meo: "Đã sửa trên trang web: “0,625₁₀ = 101₂” → “0,625₁₀ = 0,101₂” (thiếu “0,”; 101₂ là 5). Thầy nên sửa cả trong tệp PowerPoint gốc. Lưu ý: tiếng Anh dùng dấu chấm thập phân (0.625), tiếng Việt dùng dấu phẩy (0,625). Có số không đổi hết được, ví dụ 0,1₁₀ = 0,000110011…₂ (vô hạn tuần hoàn)."
    },

    /* ===== 16. Vận dụng 2 ===== */
    {
      ppt: 16, tieu: { vi: "Vận dụng 2: mã bù 2", en: "Application 2: two's complement" },
      giang: [
        ["Two's complement is made in three steps: write the binary form, invert all the bits, then add 1.", "Mã bù 2 lập theo ba bước: viết dạng nhị phân, đảo tất cả các bit, rồi cộng thêm 1."],
        ["For −5 with 8 bits: 5 is 00000101. Invert: 11111010. Add 1: 11111011.", "Với −5, mẫu 8 bit: 5 là 00000101. Đảo bit: 11111010. Cộng 1: 11111011."],
        ["Two's complement is used to store negative numbers. With it, the computer can subtract by adding.", "Mã bù 2 dùng để biểu diễn số âm. Nhờ nó, máy tính làm phép trừ bằng phép cộng."]
      ],
      hoiGV: [
        ["What is the two's complement of −19 with 8 bits?", "Mã bù 2 của −19 (8 bit) là gì?", "00010011 → 11101100 → 11101101."],
        ["What does “invert the bits” mean?", "“Đảo các bit” nghĩa là gì?", "Change 1 to 0 and 0 to 1 (đổi 1 thành 0, 0 thành 1)."]
      ],
      tu: [["two's complement", "/tuːz ˈkɒmplɪmənt/", "mã bù 2"], ["invert", "/ɪnˈvɜːt/", "đảo"], ["negative number", "/ˈneɡətɪv ˈnʌmbə(r)/", "số âm"], ["subtract", "/səbˈtrækt/", "trừ"]],
      meo: "Nội dung đúng. Có thể nói thêm lợi ích (SGK chỉ hỏi “dùng để làm gì”): nhờ mã bù 2, phép trừ a − b thực hiện bằng a + (mã bù 2 của b) rồi bỏ bit tràn; ví dụ 8 bit: 5 − 3 = 00000101 + 11111101 = 1 00000010 → 00000010 = 2."
    },

    /* ---- Thêm: thử mã bù 2 và phần thập phân ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: mã bù 2 và phần thập phân", en: "Try it: two's complement and fractions" },
      khoi: [
        { cot: [
          [{ py: "x = 5\nma = format(x, '08b')\ndao = ''.join('1' if c == '0' else '0' for c in ma)\nbu2 = format(int(dao, 2) + 1, '08b')\nprint(\"Bước 1:\", ma)\nprint(\"Bước 2:\", dao)\nprint(\"Bước 3:\", bu2)\nprint(\"Kiểm tra:\", format(-x & 0xFF, '08b'))" }],
          [{ py: "x = 0.625\nkq = \"0,\"\nlan = 0\nwhile x > 0 and lan < 12:\n    x = x * 2\n    kq = kq + str(int(x))\n    print(\"x 2 =\", x, \"-> phần nguyên\", int(x))\n    x = x - int(x)\n    lan = lan + 1\nprint(kq)" }]
        ] }
      ],
      giang: [
        ["Left cell: the three steps of two's complement for 5. Change x to 19.", "Ô trái: ba bước lập mã bù 2 của 5. Đổi x thành 19."],
        ["Right cell: multiply by 2 again and again. Try 0.1: it never ends, so we stop after 12 digits.", "Ô phải: nhân liên tiếp với 2. Thử 0.1: không bao giờ hết, nên chỉ lấy 12 chữ số."]
      ],
      hoiGV: [
        ["With x = 19, what is the two's complement?", "Với x = 19, mã bù 2 là gì?", "11101101"],
        ["With x = 0.1, what do you see?", "Với x = 0.1, em thấy gì?", "0,000110011001… – it repeats and never ends (lặp lại, không kết thúc)."]
      ],
      lenh: [["Change x and click Run.", "Đổi x rồi bấm Chạy."]],
      meo: "Trong Python số thực viết bằng dấu chấm (0.625). Ô phải có giới hạn 12 lần để không lặp mãi với các số như 0,1."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách: nhờ giải thích, tự kiểm tra", en: "Using AI wisely: ask for explanations, check yourself" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student.\nExplain step by step how to change 155 to binary\nby dividing by 2. Then give me two similar\nexercises without the answers." },
        { ds: [
          { vi: "Nhờ AI giải thích từng bước và ra bài tương tự để tự luyện, không chỉ xin đáp số.", en: "Ask AI to explain step by step and give similar exercises, not only the answer." },
          { vi: "Tự kiểm tra lại kết quả (bằng tay hoặc bằng bin(), int(…, 2)): AI có thể tính sai.", en: "Check the result yourself (by hand or with bin() and int(…, 2)): AI can make mistakes." },
          { vi: "Không đưa thông tin cá nhân vào câu hỏi.", en: "Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can explain the steps to you, but you must check the answer by yourself.", "AI có thể giải thích các bước, nhưng em phải tự kiểm tra đáp án."],
        ["Ask AI for explanations and practice, not just for the answer.", "Nhờ AI giải thích và cho bài luyện tập, không chỉ xin đáp số."]
      ],
      hoiGV: [
        ["If AI says 155 = 10011101 in binary, is it right? How do you check?", "Nếu AI nói 155 = 10011101₂ thì đúng không? Kiểm tra thế nào?", "No: 10011101₂ = 157; 155 = 10011011₂ (sai; đổi ngược lại để kiểm tra)."],
        ["Why should we check AI's answer?", "Vì sao phải kiểm tra lại câu trả lời của AI?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["explain", "/ɪkˈspleɪn/", "giải thích"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ và câu hỏi “AI nói 155 = 10011101₂” để học sinh tự phát hiện lỗi."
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
            ["binary", "nhị phân"],
            ["decimal", "thập phân"],
            ["remainder", "số dư"],
            ["sign bit", "bit dấu"],
            ["unsigned integer", "số nguyên không dấu"],
            ["carry", "nhớ (sang hàng trái)"],
            ["two's complement", "mã bù 2"],
            ["encode", "mã hóa"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “remainder” mean?", "“Remainder” nghĩa là gì?", "The number left after dividing (số dư)."]],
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
            { cau: { vi: "Hệ nhị phân có cơ số bằng bao nhiêu?", en: "What is the base of the binary system?" },
              chon: ["2", "8", "10", "16"], dung: 0,
              dap: { vi: "Cơ số 2: chỉ dùng hai chữ số 0 và 1.", en: "Base 2: it uses only the digits 0 and 1." } },
            { cau: { vi: "Đổi 25₁₀ sang hệ nhị phân.", en: "Change 25₁₀ to binary." },
              chon: ["11001", "10011", "11010", "10101"], dung: 0,
              dap: { vi: "25 = 16 + 8 + 1 = 11001₂.", en: "25 = 16 + 8 + 1 = 11001₂." } },
            { cau: { vi: "111₂ bằng bao nhiêu trong hệ thập phân?", en: "What is 111₂ in decimal?" },
              chon: ["3", "7", "111", "6"], dung: 1,
              dap: { vi: "4 + 2 + 1 = 7.", en: "4 + 2 + 1 = 7." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đổi thập phân sang nhị phân: chia liên tiếp cho 2 rồi đọc số dư theo chiều nào?", en: "Decimal to binary: we divide by 2 again and again. In which order do we read the remainders?" },
              chon: ["Từ trên xuống / top down", "Từ dưới lên / bottom up"], dung: 1,
              dap: { vi: "Từ dưới lên.", en: "From the bottom up." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: 1 + 1 = 10 (hệ nhị phân).", en: "Read aloud in English: 1 + 1 = 10 (in binary)." },
              dap: { vi: "“One plus one equals one zero in binary.”", en: "“One plus one equals one zero in binary.”" } },
            { cau: { vi: "Số 300 (không dấu) cần ít nhất mấy byte?", en: "How many bytes does the unsigned number 300 need at least?" },
              chon: ["1", "2", "3", "4"], dung: 1,
              dap: { vi: "300 > 255 nên cần 2 byte (300 = 100101100₂, 9 bit).", en: "300 > 255, so it needs two bytes (300 = 100101100₂, 9 bits)." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Với số nguyên có dấu, bit dấu 1 nghĩa là gì?", en: "For signed integers, what does sign bit 1 mean?" },
              chon: ["Số dương / positive", "Số âm / negative"], dung: 1,
              dap: { vi: "Bit dấu 1 là dấu âm (−), bit 0 là dấu dương (+).", en: "Sign bit 1 means minus (−); 0 means plus (+)." } },
            { cau: { vi: "110₂ + 11₂ bằng?", en: "110₂ + 11₂ equals?" },
              chon: ["1001", "111", "1011", "1101"], dung: 0,
              dap: { vi: "6 + 3 = 9 = 1001₂.", en: "6 + 3 = 9 = 1001₂." } },
            { cau: { vi: "101₂ × 11₂ bằng?", en: "101₂ × 11₂ equals?" },
              chon: ["1111", "1010", "10001", "1110"], dung: 0,
              dap: { vi: "5 × 3 = 15 = 1111₂.", en: "5 × 3 = 15 = 1111₂." } },
            { cau: { vi: "Nêu ba bước máy tính thực hiện một phép tính.", en: "Name the three steps a computer uses to do a calculation." },
              dap: { vi: "Mã hóa (thập phân → nhị phân), tính trong hệ nhị phân, giải mã (nhị phân → thập phân).", en: "Encode (decimal → binary), calculate in binary, decode (binary → decimal)." } }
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
            { vi: "Hệ nhị phân chỉ dùng hai chữ số 0 và 1.", en: "The binary system uses only two digits, 0 and 1.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "19₁₀ = 11001₂.", en: "19₁₀ = 11001₂.", dung: false,
              giai: { vi: "Sai. 19₁₀ = 10011₂; còn 11001₂ = 25.", en: "False. 19₁₀ = 10011₂; 11001₂ is 25." } },
            { vi: "Trong hệ nhị phân, 1 + 1 = 10.", en: "In binary, 1 + 1 = 10.", dung: true,
              giai: { vi: "Đúng. Ghi 0 và nhớ 1.", en: "True. Write 0 and carry 1." } },
            { vi: "Số 620 không dấu lưu vừa trong 1 byte.", en: "The unsigned number 620 fits in one byte.", dung: false,
              giai: { vi: "Sai. 620 = 1001101100₂ có 10 bit, cần 2 byte.", en: "False. 620 = 1001101100₂ has 10 bits; it needs two bytes." } },
            { vi: "Với số nguyên có dấu, bit bên trái nhất là bit dấu.", en: "For signed integers, the leftmost bit is the sign bit.", dung: true,
              giai: { vi: "Đúng. 0 là dấu +, 1 là dấu −.", en: "True. 0 is +, 1 is −." } },
            { vi: "Phép cộng nhị phân được thực hiện từ trái sang phải.", en: "Binary addition is done from left to right.", dung: false,
              giai: { vi: "Sai. Cộng từ phải sang trái, giống hệ thập phân.", en: "False. We add from right to left, like in decimal." } },
            { vi: "Mã bù 2 của −5 (8 bit) là 11111011.", en: "The two's complement of −5 (8 bits) is 11111011.", dung: true,
              giai: { vi: "Đúng. 00000101 → đảo bit 11111010 → cộng 1 → 11111011.", en: "True. 00000101 → invert 11111010 → add 1 → 11111011." } },
            { vi: "0,625₁₀ = 101₂.", en: "0.625₁₀ = 101₂.", dung: false,
              giai: { vi: "Sai. 0,625₁₀ = 0,101₂; còn 101₂ = 5.", en: "False. 0.625₁₀ = 0.101₂; 101₂ is 5." } }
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
          { vi: "Hệ nhị phân chỉ dùng hai chữ số 0 và 1. Mọi số đều biểu diễn được trong hệ nhị phân, nhờ vậy có thể biểu diễn số trong máy tính.", en: "The binary system uses only two digits, 0 and 1. Every number can be written in binary, so numbers can be stored in a computer." },
          { vi: "Thập phân → nhị phân: chia liên tiếp cho 2, viết số dư từ dưới lên. Nhị phân → thập phân: cộng các lũy thừa của 2.", en: "Decimal → binary: divide by 2 again and again, write the remainders from the bottom up. Binary → decimal: add the powers of 2." },
          { vi: "Số nguyên dương được đổi sang nhị phân rồi đưa vào bộ nhớ (1 hay nhiều byte). Số nguyên có dấu có nhiều cách mã hóa: mã thuận, mã bù 1, mã bù 2.", en: "A positive integer is changed to binary and stored in memory (one or more bytes). Signed integers have several codes: sign-magnitude, ones' complement, two's complement." },
          { vi: "Phép cộng, nhân trong hệ nhị phân làm tương tự hệ thập phân (1 + 1 = 10₂). Tính toán số học trong máy tính là ứng dụng của hệ nhị phân.", en: "Binary addition and multiplication work like in decimal (1 + 1 = 10₂). Arithmetic in a computer is an application of the binary system." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: 1010₂ + 111₂ bằng bao nhiêu (hệ thập phân)?", en: "Exit ticket: what is 1010₂ + 111₂ in decimal?" },
          chon: [{ vi: "15", en: "15" }, { vi: "17", en: "17" }, { vi: "1121", en: "1121" }, { vi: "13", en: "13" }],
          dung: 1,
          giai: { vi: "10 + 7 = 17 (= 10001₂).", en: "10 + 7 = 17 (= 10001₂)." }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng và đọc trước Bài 5: Dữ liệu lôgic.", en: "Homework: finish the exercises and applications, and read Lesson 5: Logical data." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["Why do computers use the binary system?", "Vì sao máy tính dùng hệ nhị phân?", "Because computers store and process data as bits 0 and 1 (vì máy tính lưu, xử lí dữ liệu bằng bit 0 và 1)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 17. Cảm ơn ===== */
    {
      ppt: 17, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
/* Trên slide, mũi tên (phông Wingdings/Symbol) là kí tự U+F0E0 nằm giữa hai dấu cách: khóa viết "  " (hai dấu cách) được đổi thành " \uF0E0 ". */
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
              "binary system",
              "/ˈbaɪnəri ˈsɪstəm/",
              "hệ nhị phân"
            ],
            [
              "decimal system",
              "/ˈdesɪml ˈsɪstəm/",
              "hệ thập phân"
            ],
            [
              "digit",
              "/ˈdɪdʒɪt/",
              "chữ số"
            ],
            [
              "remainder",
              "/rɪˈmeɪndə(r)/",
              "số dư"
            ],
            [
              "integer",
              "/ˈɪntɪdʒə(r)/",
              "số nguyên"
            ],
            [
              "sign bit",
              "/saɪn bɪt/",
              "bit dấu"
            ],
            [
              "carry",
              "/ˈkæri/",
              "nhớ (khi cộng)"
            ],
            [
              "two's complement",
              "/tuːz ˈkɒmplɪmənt/",
              "mã bù hai"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "binary system",
        "/ˈbaɪnəri ˈsɪstəm/",
        "hệ nhị phân"
      ],
      [
        "decimal system",
        "/ˈdesɪml ˈsɪstəm/",
        "hệ thập phân"
      ],
      [
        "digit",
        "/ˈdɪdʒɪt/",
        "chữ số"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: binary system.",
        "Các em nghe và nhắc lại: binary system."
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
          "vi": "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này (có ô Python chạy ngay trên trang).",
          "en": "Computer, TV (or projector); this bilingual slideshow (Python runs on the page)."
        },
        {
          "vi": "Bảng phụ để học sinh làm phép chia liên tiếp cho 2 và phép cộng nhị phân.",
          "en": "A board for students to show repeated division by 2 and binary addition."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 4 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 4 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi, máy tính bỏ túi.",
          "en": "Informatics 10 textbook, notebook, calculator."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô Python và Worksheet 4 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “… in binary is …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, the Python cells and Worksheet 4 in English. Beginner classes: Level 1 – only the word list and the frame “… in binary is …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "binary system",
          "am": "/ˈbaɪnəri ˈsɪstəm/",
          "nghia": "hệ nhị phân",
          "cau": "The binary system uses only 0 and 1."
        },
        {
          "tu": "decimal system",
          "am": "/ˈdesɪml ˈsɪstəm/",
          "nghia": "hệ thập phân",
          "cau": "We count in the decimal system every day."
        },
        {
          "tu": "digit",
          "am": "/ˈdɪdʒɪt/",
          "nghia": "chữ số",
          "cau": "The number 101 has three digits."
        },
        {
          "tu": "remainder",
          "am": "/rɪˈmeɪndə(r)/",
          "nghia": "số dư",
          "cau": "13 divided by 2 is 6, remainder 1."
        },
        {
          "tu": "integer",
          "am": "/ˈɪntɪdʒə(r)/",
          "nghia": "số nguyên",
          "cau": "−5 and 12 are integers."
        },
        {
          "tu": "sign bit",
          "am": "/saɪn bɪt/",
          "nghia": "bit dấu",
          "cau": "The leftmost bit is the sign bit."
        },
        {
          "tu": "carry",
          "am": "/ˈkæri/",
          "nghia": "nhớ (khi cộng)",
          "cau": "1 + 1 = 0, carry 1."
        },
        {
          "tu": "two's complement",
          "am": "/tuːz ˈkɒmplɪmənt/",
          "nghia": "mã bù hai",
          "cau": "Computers store negative numbers in two's complement."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Đổi cơ số",
              "en": "Converting"
            },
            "mau": [
              "Thirteen in binary is one one zero one.",
              "Divide by 2 and read the remainders from the bottom up."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả các bước",
              "en": "Describing steps"
            },
            "mau": [
              "First, encode the numbers in binary. Then, calculate. Finally, decode the result.",
              "Add from right to left."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu quy tắc",
              "en": "Stating rules"
            },
            "mau": [
              "One plus one is zero, carry one.",
              "Multiplying by 2 shifts the bits to the left."
            ]
          },
          {
            "chucNang": {
              "vi": "Kiểm tra",
              "en": "Checking"
            },
            "mau": [
              "Let's check the answer with Python.",
              "Convert the result back to decimal to check it."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc số nhị phân, khi mô tả các bước chia cho 2 và cộng nhị phân, khi đọc kết quả ô Python và khi chơi trò chơi ôn tập.",
          "en": "Students use English when they read binary numbers, describe division by 2 and binary addition, read the Python output and play the review games."
        }
      },
      "c4": {
        "content": {
          "vi": "Hệ thập phân, hệ nhị phân; chuyển đổi; biểu diễn số nguyên có dấu, không dấu; cộng, nhân nhị phân; mã bù hai.",
          "en": "Decimal and binary; converting; signed and unsigned integers; binary addition and multiplication; two's complement."
        },
        "communication": {
          "vi": "Dùng mẫu câu đổi cơ số, mô tả bước, nêu quy tắc, kiểm tra.",
          "en": "Use frames to convert, describe steps, state rules and check."
        },
        "cognition": {
          "vi": "Thực hiện thuật toán chia liên tiếp; tính toán nhị phân; kiểm tra kết quả bằng hai cách.",
          "en": "Carry out repeated division; calculate in binary; check results in two ways."
        },
        "culture": {
          "vi": "Hiểu cách máy tính tính toán; dùng AI để hỏi giải thích nhưng tự kiểm tra lại.",
          "en": "Understand how computers calculate; ask AI for explanations but check yourself."
        }
      },
      "phieu": {
        "tomTat": [
          "The decimal system has ten digits (0–9); the binary system has two digits (0 and 1).",
          "Decimal to binary: divide by 2 again and again, then read the remainders from the bottom up. Example: 13 = 1101₂.",
          "An unsigned integer in 1 byte is from 0 to 255. A signed integer uses the leftmost bit as the sign bit.",
          "Binary rules: 0+0=0, 0+1=1, 1+1=10 (0, carry 1); 0×0=0, 0×1=0, 1×1=1.",
          "A computer encodes numbers in binary, calculates, then decodes the result. Negative numbers use two's complement."
        ],
        "viDu": {
          "de": "Add 1011₂ and 0110₂.",
          "buoc": [
            "Step 1 – Add from right to left: 1 + 0 = 1.",
            "Step 2 – 1 + 1 = 0, carry 1; then 0 + 1 + 1 = 0, carry 1; then 1 + 0 + 1 = 0, carry 1.",
            "Step 3 – Write the last carry: the sum is 10001₂ (11 + 6 = 17)."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "What is 10 in binary?",
            "chon": [
              "1010",
              "1100",
              "1001",
              "0110"
            ],
            "dung": 0,
            "dap": "A. 1010."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "digit",
                "chữ số"
              ],
              [
                "remainder",
                "số dư"
              ],
              [
                "carry",
                "nhớ"
              ],
              [
                "integer",
                "số nguyên"
              ]
            ],
            "dap": "1 – chữ số; 2 – số dư; 3 – nhớ; 4 – số nguyên."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "1 + 1 = 10 in binary.",
                "dung": true
              },
              {
                "en": "An unsigned integer in one byte can be 300.",
                "dung": false
              },
              {
                "en": "We read the remainders from the bottom up.",
                "dung": true
              },
              {
                "en": "Binary multiplication needs a carry table.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: 25 in binary is ______; 110₂ × 11₂ = ______₂.",
            "dap": "11001; 10010."
          },
          {
            "loai": "giaiThich",
            "de": "Explain in two English sentences how a computer calculates 5 + 3.",
            "dap": "Example: First, it encodes 5 and 3 in binary as 101 and 011. Then it adds them to get 1000 and decodes the result as 8."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 4 (Hệ nhị phân và dữ liệu số nguyên)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Chuyển đổi được giữa hệ thập phân và hệ nhị phân.",
            "en": "Converts between decimal and binary."
          },
          {
            "vi": "Thực hiện được phép cộng, nhân hai số nhị phân.",
            "en": "Adds and multiplies binary numbers."
          },
          {
            "vi": "Biết cách biểu diễn số nguyên trong máy tính.",
            "en": "Knows how integers are represented in a computer."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Đọc đúng số nhị phân và từ khoá: binary, decimal, remainder, carry.",
            "en": "Reads binary numbers and the key words correctly: binary, decimal, remainder, carry."
          },
          {
            "vi": "Mô tả được các bước bằng First, Then, Finally.",
            "en": "Describes steps with First, Then, Finally."
          }
        ],
        "exit": [
          {
            "vi": "Đổi 19 sang hệ nhị phân.",
            "en": "Convert 19 to binary."
          },
          {
            "vi": "Tính 101₂ + 11₂ và viết kết quả bằng một câu tiếng Anh.",
            "en": "Calculate 101₂ + 11₂ and write the result in one English sentence."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ bí mật",
          "en": "Warm-up: objectives, key words, secret crossword"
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
          "vi": "Mục tiêu; bảng 8 từ; ô chữ; ba nội dung của bài.",
          "en": "Objectives; the 8-word list; the crossword; the three parts of the lesson."
        },
        "sanPham": {
          "vi": "HS đọc đúng từ; giải được từ khoá.",
          "en": "Ss read the words and find the keyword."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu (slide 1–2), đọc mẫu từ (slide 3), tổ chức ô chữ (slide 4).",
            "en": "T introduces the objectives (slides 1–2), models the words (slide 3) and runs the crossword (slide 4).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS nhắc lại từ; các đội giải ô chữ.",
            "en": "Ss repeat the words; teams solve the crossword.",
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
            "vi": "GV chốt, giới thiệu nội dung bài (slide 5).",
            "en": "T sums up and shows the lesson outline (slide 5).",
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
          "vi": "Hình thành kiến thức 1: hệ nhị phân và biểu diễn số nguyên",
          "en": "New knowledge 1: the binary system and representing integers"
        },
        "slide": [
          6,
          12
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Chuyển đổi thập phân – nhị phân; biết số nguyên có dấu, không dấu.",
          "en": "Convert between decimal and binary; know signed and unsigned integers."
        },
        "noiDung": {
          "vi": "Hệ thập phân, nhị phân; chia liên tiếp cho 2; ô Python; câu hỏi nhanh 1; số nguyên trong 1 byte, 2 byte; câu hỏi đổi số.",
          "en": "Decimal and binary; repeated division by 2; the Python cell; Quick check 1; integers in one and two bytes; conversion questions."
        },
        "sanPham": {
          "vi": "Bài đổi số trong vở, kiểm tra bằng Python.",
          "en": "Conversions in notebooks, checked with Python."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–7, 10; giao câu hỏi (slide 11).",
            "en": "T presents slides 6–7 and 10 and sets the questions (slide 11).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS đổi số trên bảng phụ rồi kiểm tra bằng ô Python (slide 8, 12).",
            "en": "Ss convert on the board and check with the Python cells (slides 8, 12).",
            "noi": [
              [
                "Show your steps, please.",
                "Các em trình bày các bước."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc kết quả “… in binary is …”; làm câu hỏi nhanh 1 (slide 9).",
            "en": "Ss say “… in binary is …” and do Quick check 1 (slide 9).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt cách chia liên tiếp và phạm vi số nguyên 1 byte.",
            "en": "T sums up repeated division and the range of one-byte integers.",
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
          "vi": "Hình thành kiến thức 2: phép cộng, phép nhân nhị phân",
          "en": "New knowledge 2: binary addition and multiplication"
        },
        "slide": [
          13,
          19
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Thực hiện phép cộng, nhân hai số nhị phân.",
          "en": "Add and multiply binary numbers."
        },
        "noiDung": {
          "vi": "Bảng cộng, nhân nhị phân; cộng có nhớ; nhân và dịch trái; câu hỏi; ô Python kiểm tra; câu hỏi nhanh 2.",
          "en": "Binary addition and multiplication tables; carrying; multiplying and shifting left; questions; the Python check; Quick check 2."
        },
        "sanPham": {
          "vi": "Hai phép tính nhị phân đúng, kiểm tra chéo với bạn.",
          "en": "Two correct binary calculations, checked by a partner."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 14–16, giao câu hỏi (slide 17).",
            "en": "T presents slides 14–16 and sets the questions (slide 17).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS tính theo cặp, kiểm tra bằng ô Python (slide 18).",
            "en": "Ss calculate in pairs and check with the Python cell (slide 18).",
            "noi": [
              [
                "Check your partner's answer.",
                "Kiểm tra bài của bạn."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc “One plus one is zero, carry one”; làm câu hỏi nhanh 2 (slide 19).",
            "en": "Ss say “One plus one is zero, carry one” and do Quick check 2 (slide 19).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt quy tắc cộng, nhân nhị phân.",
            "en": "T sums up the binary addition and multiplication rules.",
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
          "vi": "Hình thành kiến thức 3: máy tính thực hiện phép tính; vận dụng",
          "en": "New knowledge 3: how a computer calculates; applications"
        },
        "slide": [
          20,
          26
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nêu ba bước máy tính tính toán; đổi phần phân số; tìm hiểu mã bù hai.",
          "en": "Describe the computer's three steps; convert the fractional part; learn two's complement."
        },
        "noiDung": {
          "vi": "Mã hoá – tính – giải mã; bài tập nhóm; ô Python ba bước; phần phân số; mã bù hai; dùng AI để hỏi giải thích.",
          "en": "Encode – calculate – decode; group exercises; the three-step Python cell; the fractional part; two's complement; using AI for explanations."
        },
        "sanPham": {
          "vi": "Lời giải bài tập nhóm; kết quả đổi phân số, mã bù hai.",
          "en": "Group exercise solutions; fraction and two's complement results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 20, giao bài tập (slide 21), giới thiệu vận dụng (slide 23–24, 26).",
            "en": "T presents slide 20, sets the exercises (slide 21) and introduces the applications (slides 23–24, 26).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm làm bài, kiểm tra bằng ô Python (slide 22, 25).",
            "en": "Groups solve and check with the Python cells (slides 22, 25).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày bằng First, Then, Finally.",
            "en": "Groups present with First, Then, Finally.",
            "noi": [
              [
                "Use First, Then and Finally.",
                "Dùng First, Then và Finally."
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt ba bước và lưu ý tự kiểm tra khi dùng AI.",
            "en": "T sums up the three steps and reminds Ss to check AI explanations.",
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
          "vi": "Luyện tập: trò chơi ôn tập",
          "en": "Practice: review games"
        },
        "slide": [
          27,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố từ vựng và kiến thức.",
          "en": "Consolidate the words and knowledge."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai.",
          "en": "Matching, mystery boxes, true/false."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi.",
          "en": "Game results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV nêu luật từng trò (slide 27–29).",
            "en": "T explains each game (slides 27–29).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Các đội chơi.",
            "en": "Teams play.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Đội trả lời, cả lớp nhận xét.",
            "en": "Teams answer; the class comments.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV tổng điểm, chữa câu sai.",
            "en": "T totals the points and corrects wrong answers.",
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
          "vi": "Tổng kết và giao nhiệm vụ về nhà",
          "en": "Summary and homework"
        },
        "slide": [
          30,
          31
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hệ thống ý chính; phiếu ra lớp.",
          "en": "Review the key points; exit ticket."
        },
        "noiDung": {
          "vi": "Ghi nhớ; phiếu ra lớp; Worksheet 4; chuẩn bị Bài 5.",
          "en": "Key points; exit ticket; Worksheet 4; preparing Lesson 5."
        },
        "sanPham": {
          "vi": "Phiếu ra lớp; nhiệm vụ về nhà.",
          "en": "Exit tickets; homework."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu tóm tắt và phiếu ra lớp (slide 30).",
            "en": "T shows the summary and exit ticket (slide 30).",
            "noi": [
              [
                "Let's sum up today's lesson.",
                "Cùng tổng kết bài hôm nay."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm phiếu ra lớp.",
            "en": "Ss do the exit ticket.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Hai HS đọc câu trả lời.",
            "en": "Two Ss read their answers.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV nhận xét, giao Worksheet 4, dặn chuẩn bị Bài 5 (slide 31).",
            "en": "T comments, sets Worksheet 4 and asks Ss to prepare Lesson 5 (slide 31).",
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
