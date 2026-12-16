/* Bài giảng song ngữ – Tin học 10 – Bài 5. Dữ liệu lôgic
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai05",
  pptx: "tin10-bai05/",
  tieuDe: { vi: "Bài 5. Dữ liệu lôgic", en: "Lesson 5. Logical data" },

  dich: {
    "BÀI 5:": "LESSON 5:",
    "DỮ LIỆU LOGIC": "LOGICAL DATA",
    "MỤC TIÊU": "OBJECTIVES",
    "Giá trị và các phép toán logic: AND, OR, NOT": "Truth values and logical operations: AND, OR, NOT",
    "Biểu diễn dữ liệu logic": "Representing logical data",
    "CÁC GIÁ TRỊ CHÂN LÍ VÀ CÁC PHÉP TOÁN LOGIC 1": "TRUTH VALUES AND LOGICAL OPERATIONS 1",
    "BIỂU DIỄN DỮ LIỆU LOGIC 2": "REPRESENTING LOGICAL DATA 2",
    "a) Logic mệnh đề": "a) Propositional logic",
    "Giá trị chân lí": "Truth value",
    "(giá trị logic)": "(logical value)",
    "Ví dụ mệnh đề logic": "Examples of propositions",
    "Mệnh đề logic là gì?": "What is a proposition?",
    "Mệnh đề logic là một khẳng định có tính chất hoặc đúng hoặc sai": "A proposition is a statement that is either true or false",
    "“Hà Nội là thủ đô của Việt Nam”": "“Hanoi is the capital of Viet Nam”",
    "Đúng": "True",
    "“9 là số nguyên tố”": "“9 is a prime number”",
    "Sai": "False",
    "b) Các phép toán logic cơ bản": "b) Basic logical operations",
    "Phép toán logic cơ bản": "Basic logical operations",
    "(Phép nhân logic)": "(Logical multiplication)",
    "(Phép cộng logic)": "(Logical addition)",
    "(Phép cộng loại trừ logic)": "(Exclusive OR)",
    "(Phép phủ định)": "(Negation)",
    "Biểu diễn trên máy tính với giá trị 1 (Đúng) và 0 (Sai)": "In a computer: 1 (True) and 0 (False)",
    "Ví dụ các phép toán logic cơ bản": "Examples of basic logical operations",
    "Biểu thức logic và phép toán trong biểu thức logic": "Logical expressions and their operations",
    "Biểu thức logic: một dãy các đại lượng logic được nối với nhau bằng các phép toán logic.": "Logical expression: a sequence of logical quantities joined by logical operations.",
    "Các phép toán logic được thực hiện từ trái sang phải, thứ tự ưu tiên: trong ngoặc  phép phủ định  phép AND/OR.": "Logical operations are done from left to right. Order of priority: brackets → NOT → AND/OR.",
    "Ví dụ: p AND (q OR r)": "Example: p AND (q OR r)",
    "Phép toán logic với dãy bit": "Logical operations on bit strings",
    "p = “Hùng khéo tay”": "p = “Hung is skilful with his hands”",
    "q = “Hùng chăm chỉ”": "q = “Hung is hard-working”",
    "p AND NOT q = “Hùng khéo tay nhưng không chăm chỉ.”": "p AND NOT q = “Hung is skilful but not hard-working.”",
    "Hoàn cảnh phát biểu mệnh đề: Hùng làm cái gì cũng đẹp nhưng không chịu làm": "Situation: everything Hung makes is beautiful, but he does not want to work",
    "p OR q = “Hùng khéo tay hoặc chăm chỉ.”": "p OR q = “Hung is skilful or hard-working.”",
    "Hoàn cảnh phát biểu mệnh đề: Hùng đã làm được công việc đòi hỏi phải tỉ mỉ, như vậy Hùng phải khéo tay hoặc chăm chỉ mới làm được.": "Situation: Hung has finished a job that needs great care, so Hung must be skilful or hard-working to do it.",
    "Kiểu dữ liệu logic": "Logical data type",
    "Kiểu dữ liệu logic (đại lượng logic) là kiểu dữ liệu có hai giá trị đối lập nhau.": "A logical data type (logical quantity) is a data type with two opposite values.",
    "Ví dụ: trời sáng/tối, đáp án đúng/sai, công tắc đóng/mở…": "Examples: light/dark sky, right/wrong answer, switch on/off…",
    "Biểu diễn kiểu dữ liệu logic trong máy tính": "Representing logical data in a computer",
    "Dùng 1 bit": "Use 1 bit",
    "Biểu diễn kiểu dữ liệu logic": "Representing logical data",
    "Ví dụ:": "Examples:",
    "Trời": "Sky",
    "sáng": "light",
    "tối": "dark",
    "Đáp án": "Answer",
    "đúng": "right",
    "sai": "wrong",
    "Công tắc": "Switch",
    "đóng": "closed (on)",
    "mở": "open (off)",
    "Đèn": "Lamp",
    "tắt": "off",
    "Thông tin có hai giá trị đối lập (kiểu logic):": "Information with two opposite values (logical type):",
    "ngày / đêm": "day / night",
    "sáng / tối": "light / dark",
    "đậu / rớt": "pass / fail",
    "nóng /lạnh": "hot / cold",
    "đúng / sai": "true / false",
    "đóng / mở": "closed / open",
    "sống / chết": "alive / dead",
    "LUYỆN TẬP": "EXERCISES",
    "1. Biểu thức logic mô tả Hình 5.4 là:": "1. The logical expression that describes Figure 5.4 is:",
    "p and not p luôn bằng 0, còn p or not p luôn bằng 1 vì:": "p and not p is always 0, and p or not p is always 1, because:",
    "a) Đèn chỉ sáng khi công tắc K1 đóng và công tắc K2 đóng. Vậy giá trị logic của đèn thể hiện bởi biểu thức K1 AND K2": "a) The lamp is on only when switch K1 is closed and switch K2 is closed. So the logical value of the lamp is K1 AND K2",
    "b) Đèn chỉ sáng khi công tắc K1 đóng hoặc công tắc K2 đóng hoặc cả hai cùng đóng. Vậy giá trị logic của đèn thể hiện bởi biểu thức K1 OR K2": "b) The lamp is on when switch K1 is closed, or switch K2 is closed, or both are closed. So the logical value of the lamp is K1 OR K2",
    "VẬN DỤNG": "APPLICATION"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 5: logical data.", "Hôm nay chúng ta học Bài 5: Dữ liệu lôgic."],
        ["Logical data has only two values: true and false.", "Dữ liệu lôgic chỉ có hai giá trị: đúng và sai."]
      ],
      lenh: [
        ["Open your textbooks to page 24, please.", "Các em mở sách trang 24."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["logic", "/ˈlɒdʒɪk/", "lôgic"], ["logical", "/ˈlɒdʒɪkl/", "(thuộc) lôgic"], ["data", "/ˈdeɪtə/", "dữ liệu"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, truth values and the logical operations AND, OR, XOR and NOT.", "Thứ nhất, giá trị chân lí và các phép toán lôgic AND, OR, XOR, NOT."],
        ["Second, how logical data is represented in a computer.", "Thứ hai, cách biểu diễn dữ liệu lôgic trong máy tính."]
      ],
      hoiGV: [
        ["Who can read the first objective aloud?", "Em nào đọc to mục tiêu thứ nhất?", "Truth values and logical operations: AND, OR, NOT."],
        ["What do AND, OR and NOT mean in Vietnamese?", "AND, OR, NOT nghĩa tiếng Việt là gì?", "và, hoặc, phủ định (không)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["truth value", "/truːθ ˈvæljuː/", "giá trị chân lí"], ["operation", "/ˌɒpəˈreɪʃn/", "phép toán"]],
      meo: "Mục tiêu trên slide chỉ ghi AND, OR, NOT; SGK (tr. 24) yêu cầu cả XOR (slide 5, 6 của thầy có dạy XOR) – khi đọc mục tiêu nên nói thêm XOR. Slide viết “logic”, SGK viết “lôgic” – cả hai cách đều dùng được."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "BOOLEAN",
          hang: [
            { dap: "BIT", vt: 0, goiY: { vi: "Chữ số nhị phân, chỉ có giá trị 0 hoặc 1.", en: "A binary digit; it is only 0 or 1." } },
            { dap: "ZERO", vt: 3, goiY: { vi: "Chữ số 0 trong tiếng Anh.", en: "The digit 0 in English." } },
            { dap: "COMPUTER", vt: 1, goiY: { vi: "Máy … lưu và xử lí mọi dữ liệu bằng bit (máy tính).", en: "A … stores and processes all data as bits." } },
            { dap: "DECIMAL", vt: 6, goiY: { vi: "Hệ đếm cơ số 10 (hệ thập phân).", en: "The base-10 number system." } },
            { dap: "BYTE", vt: 3, goiY: { vi: "Đơn vị gồm 8 bit.", en: "A unit of 8 bits." } },
            { dap: "DATA", vt: 1, goiY: { vi: "Thông tin được lưu trong máy tính (dữ liệu).", en: "Information stored in a computer." } },
            { dap: "BINARY", vt: 2, goiY: { vi: "Hệ đếm cơ số 2 (hệ nhị phân).", en: "The base-2 number system." } }
          ],
          loiKet: { vi: "BOOLEAN – theo tên nhà toán học người Anh George Boole (1815–1864), người xây dựng đại số lôgic. Kiểu dữ liệu lôgic trong Python gọi là bool.", en: "BOOLEAN – named after the English mathematician George Boole (1815–1864), who built logical algebra. In Python, the logical data type is called bool." }
        } }
      ],
      giang: [
        ["Let's play a game! There are seven rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có bảy hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lessons 1 to 4.", "Các hàng ngang là từ của Bài 1 đến Bài 4."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "D-E-C-I-M-A-L…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "BOOLEAN – from the name of George Boole (từ tên nhà toán học George Boole)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["Boolean", "/ˈbuːliən/", "(thuộc) lôgic Boole"], ["mathematician", "/ˌmæθəməˈtɪʃn/", "nhà toán học"]],
      meo: "Ôn lại Bài 1–4 và dẫn vào phần Khởi động SGK (tr. 24): George Boole xây dựng đại số lôgic với các yếu tố “đúng”, “sai”. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm (+1 tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: truth values and logical operations. Part two: representing logical data.", "Phần 1: các giá trị chân lí và các phép toán lôgic. Phần 2: biểu diễn dữ liệu lôgic."],
        ["Activity 1: the weather forecast says “Tomorrow will be cold and rainy.” When is the forecast right?", "Hoạt động 1: dự báo thời tiết nói “Ngày mai trời lạnh và có mưa”. Khi nào dự báo đúng?"]
      ],
      hoiGV: [
        ["It is cold but it does not rain. Is the forecast right?", "Trời lạnh nhưng không mưa. Dự báo đúng không?", "No, it is wrong (sai)."],
        ["In which case is the forecast right?", "Trường hợp nào dự báo đúng?", "Only when it is cold AND it rains (chỉ khi trời lạnh VÀ có mưa)."]
      ],
      tu: [["weather forecast", "/ˈweðə ˈfɔːkɑːst/", "dự báo thời tiết"], ["cold", "/kəʊld/", "lạnh"], ["rainy", "/ˈreɪni/", "có mưa"]],
      meo: "Dùng slide này để làm Hoạt động 1 SGK (tr. 24, Bảng 5.1): 4 trường hợp Đúng–Đúng, Đúng–Sai, Sai–Đúng, Sai–Sai → dự báo chỉ đúng ở trường hợp thứ nhất. Đây chính là phép AND sẽ học ở slide 5."
    },

    /* ===== 4. Mệnh đề ===== */
    {
      ppt: 4, tieu: { vi: "Lôgic mệnh đề", en: "Propositional logic" },
      giang: [
        ["A proposition is a statement that is either true or false.", "Mệnh đề là một khẳng định hoặc đúng hoặc sai."],
        ["“Hanoi is the capital of Viet Nam” is true. “9 is a prime number” is false.", "“Hà Nội là thủ đô của Việt Nam” là đúng. “9 là số nguyên tố” là sai."],
        ["True and false are truth values, or logical values. We often write them as 1 and 0.", "Đúng và sai là giá trị chân lí (giá trị lôgic). Ta thường viết là 1 và 0."],
        ["In maths, comparisons are propositions: 3 > 5 is false, 2 × 3 = 6 is true.", "Trong toán học, các biểu thức so sánh là mệnh đề: 3 > 5 là sai, 2 × 3 = 6 là đúng."]
      ],
      hoiGV: [
        ["Why is “9 is a prime number” false?", "Vì sao “9 là số nguyên tố” sai?", "Because 9 = 3 × 3 (vì 9 chia hết cho 3)."],
        ["Is “Close the door!” a proposition?", "“Đóng cửa lại!” có phải mệnh đề không?", "No – it is not true or false (không, vì không có tính đúng/sai)."],
        ["Is 3 > 5 true or false?", "3 > 5 đúng hay sai?", "False (sai)."]
      ],
      tu: [["proposition", "/ˌprɒpəˈzɪʃn/", "mệnh đề"], ["statement", "/ˈsteɪtmənt/", "khẳng định, câu phát biểu"], ["capital", "/ˈkæpɪtl/", "thủ đô"], ["prime number", "/praɪm ˈnʌmbə(r)/", "số nguyên tố"]],
      meo: "Có thể cho học sinh tự nêu thêm mệnh đề đúng/sai bằng tiếng Anh, ví dụ “2 + 2 = 4” (true), “The sun goes round the Earth” (false)."
    },

    /* ===== 5. Phép toán (Đúng/Sai) ===== */
    {
      ppt: 5, tieu: { vi: "Các phép toán lôgic cơ bản", en: "Basic logical operations" },
      giang: [
        ["There are four basic logical operations: AND, OR, XOR and NOT.", "Có bốn phép toán lôgic cơ bản: AND, OR, XOR và NOT."],
        ["p AND q is true only when both p and q are true.", "p AND q chỉ đúng khi cả p và q đều đúng."],
        ["p OR q is false only when both p and q are false.", "p OR q chỉ sai khi cả p và q đều sai."],
        ["p XOR q is true when p and q are different. NOT p is the opposite of p.", "p XOR q đúng khi p và q khác nhau. NOT p ngược với p."]
      ],
      hoiGV: [
        ["If p is true and q is false, what is p AND q?", "Nếu p đúng, q sai thì p AND q là gì?", "False (sai)."],
        ["If p is true and q is false, what is p OR q?", "Nếu p đúng, q sai thì p OR q là gì?", "True (đúng)."],
        ["When is p XOR q false?", "Khi nào p XOR q sai?", "When p and q have the same value (khi p, q giống nhau)."]
      ],
      tu: [["AND", "/ænd/", "và (phép nhân lôgic)"], ["OR", "/ɔː(r)/", "hoặc (phép cộng lôgic)"], ["XOR (exclusive OR)", "/ˌeks ˈɔː(r)/", "hoặc loại trừ"], ["NOT", "/nɒt/", "phủ định"], ["opposite", "/ˈɒpəzɪt/", "ngược lại, đối lập"]],
      meo: "Bảng trên slide khớp Bảng 5.2 SGK (tr. 25). XOR là viết tắt của eXclusive OR; đọc là “ex-or”."
    },

    /* ===== 6. Phép toán (1/0) ===== */
    {
      ppt: 6, tieu: { vi: "Bảng chân trị với 1 và 0", en: "Truth tables with 1 and 0" },
      giang: [
        ["In a computer, we write true as 1 and false as 0.", "Trong máy tính, ta viết đúng là 1, sai là 0."],
        ["Look: AND is like multiplication: 1 × 1 = 1, the others are 0. That is why AND is called logical multiplication.", "Nhìn xem: AND giống phép nhân: 1 × 1 = 1, còn lại bằng 0. Vì vậy AND gọi là phép nhân lôgic."],
        ["OR is called logical addition: the result is 0 only when both are 0.", "OR gọi là phép cộng lôgic: kết quả bằng 0 chỉ khi cả hai bằng 0."]
      ],
      hoiGV: [
        ["What is 1 AND 0?", "1 AND 0 bằng bao nhiêu?", "0"],
        ["What is 1 XOR 1?", "1 XOR 1 bằng bao nhiêu?", "0 – they are the same (vì giống nhau)."],
        ["What is NOT 0?", "NOT 0 bằng bao nhiêu?", "1"]
      ],
      tu: [["truth table", "/truːθ ˈteɪbl/", "bảng chân trị"], ["logical multiplication", "/ˈlɒdʒɪkl ˌmʌltɪplɪˈkeɪʃn/", "phép nhân lôgic"], ["logical addition", "/ˈlɒdʒɪkl əˈdɪʃn/", "phép cộng lôgic"]],
      meo: "Đã sửa trên trang web: tiêu đề “Biểu diễn trên máy tính với giá trị 0 (Đúng) và 1 (Sai)” → “1 (Đúng) và 0 (Sai)” (SGK tr. 24–25: Đúng là 1, Sai là 0; các bảng trên slide cũng dùng 1 = Đúng). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay 1 – bảng chân trị ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: Python lập bảng chân trị", en: "Try it: Python makes the truth tables" },
      khoi: [
        { p: { vi: "Trong Python: and, or, not; XOR của hai bit viết là p ^ q (hoặc p != q với True/False).", en: "In Python: and, or, not; XOR of two bits is p ^ q (or p != q with True/False)." } },
        { cot: [
          [{ py: "print(\"p q | AND OR XOR | NOT p\")\nfor p in [1, 0]:\n    for q in [1, 0]:\n        print(p, q, \"|\", p and q, \" \", p or q, \" \", p ^ q, \"  |\", int(not p))" }],
          [{ py: "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, \"->\", p and q, p or q, p != q)\nprint(\"not True =\", not True)\nprint(3 > 5, 2 * 3 == 6)" }]
        ] },
        { ghiNho: [
          { vi: "p AND q chỉ đúng khi cả p và q đều đúng; p OR q đúng khi ít nhất một trong p, q đúng.", en: "p AND q is true only when both p and q are true; p OR q is true when at least one of them is true." },
          { vi: "p XOR q chỉ đúng khi p và q khác nhau; NOT p đúng khi p sai và sai khi p đúng.", en: "p XOR q is true only when p and q are different; NOT p is true when p is false, and false when p is true." }
        ] }
      ],
      giang: [
        ["Run the left cell. Compare the result with the table on the slide.", "Chạy ô trái. So sánh kết quả với bảng trên slide."],
        ["The right cell uses True and False. Comparisons like 3 > 5 also give True or False.", "Ô phải dùng True và False. Các phép so sánh như 3 > 5 cũng cho True hoặc False."]
      ],
      hoiGV: [
        ["What does Python print for 3 > 5?", "Python in gì với 3 > 5?", "False"],
        ["Which row of the table has AND = 1?", "Hàng nào của bảng có AND = 1?", "Only p = 1, q = 1 (chỉ hàng p = 1, q = 1)."]
      ],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Học sinh chưa học Python (Bài 16 mới học); thầy/cô chỉ cần trình chiếu và bấm Chạy để đối chiếu bảng chân trị. Lần chạy đầu máy tải Python khoảng 10–30 giây."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Câu nào là mệnh đề?", en: "Which one is a proposition?" },
          chon: [{ vi: "Hãy mở cửa ra!", en: "Open the door!" }, { vi: "Bạn tên là gì?", en: "What is your name?" }, { vi: "7 là số chẵn.", en: "7 is an even number." }, { vi: "Ôi, đẹp quá!", en: "Oh, how beautiful!" }],
          dung: 2,
          giai: { vi: "“7 là số chẵn” là khẳng định có tính sai – một mệnh đề (sai).", en: "“7 is an even number” is a statement that is false – a (false) proposition." }
        } },
        { hoi: {
          cau: { vi: "p = 1, q = 0. Giá trị của p XOR q là:", en: "p = 1, q = 0. What is p XOR q?" },
          chon: [{ vi: "0", en: "0" }, { vi: "1", en: "1" }, { vi: "10", en: "10" }, { vi: "Không xác định", en: "Not known" }],
          dung: 1,
          giai: { vi: "p và q khác nhau nên p XOR q = 1.", en: "p and q are different, so p XOR q = 1." }
        } },
        { hoi: {
          cau: { vi: "p OR q sai khi nào?", en: "When is p OR q false?" },
          chon: [{ vi: "Khi p sai", en: "When p is false" }, { vi: "Khi cả p và q đều sai", en: "When both p and q are false" }, { vi: "Khi cả p và q đều đúng", en: "When both p and q are true" }, { vi: "Không bao giờ", en: "Never" }],
          dung: 1,
          giai: { vi: "p OR q chỉ sai khi cả p và q đều sai.", en: "p OR q is false only when both p and q are false." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 7. Ví dụ if ===== */
    {
      ppt: 7, tieu: { vi: "Ví dụ phép toán lôgic trong lệnh if", en: "Logical operations in an if statement" },
      giang: [
        ["In programs, we use logical operations in conditions.", "Trong chương trình, ta dùng phép toán lôgic trong các điều kiện."],
        ["With AND: x is printed only when x > 0 and x < 5, that is 0 < x < 5.", "Với AND: x được in chỉ khi x > 0 và x < 5, tức là 0 < x < 5."],
        ["With OR: x is printed when x > 0 or x < 5. Every number makes this true, so x is always printed.", "Với OR: x được in khi x > 0 hoặc x < 5. Mọi số đều làm điều kiện này đúng, nên x luôn được in."]
      ],
      hoiGV: [
        ["x = 7. Is x printed in the first line? In the second line?", "x = 7. Dòng thứ nhất có in x không? Dòng thứ hai thì sao?", "First: no (7 < 5 is false). Second: yes (7 > 0 is true)."],
        ["x = −2. What happens?", "x = −2 thì sao?", "First: no. Second: yes, because −2 < 5."]
      ],
      tu: [["condition", "/kənˈdɪʃn/", "điều kiện"], ["print", "/prɪnt/", "in ra"], ["always", "/ˈɔːlweɪz/", "luôn luôn"]],
      meo: "Ví dụ trên slide viết theo kiểu Pascal (If … then write(x);). Trong Python (học ở Bài 18) viết: if x > 0 and x < 5: print(x). Ô Python ở phần thêm sau cho học sinh thử với nhiều giá trị x."
    },

    /* ===== 8. Biểu thức lôgic ===== */
    {
      ppt: 8, tieu: { vi: "Biểu thức lôgic và thứ tự thực hiện", en: "Logical expressions and order of operations" },
      giang: [
        ["A logical expression is a sequence of logical quantities joined by logical operations, for example p AND (q OR r).", "Biểu thức lôgic là dãy các đại lượng lôgic nối với nhau bằng các phép toán lôgic, ví dụ p AND (q OR r)."],
        ["First we do the operations in brackets, then NOT, then AND and OR from left to right.", "Thực hiện trong ngoặc trước, rồi đến phủ định, rồi AND và OR từ trái sang phải."]
      ],
      hoiGV: [
        ["p = 1, q = 0, r = 1. What is p AND (q OR r)?", "p = 1, q = 0, r = 1. p AND (q OR r) bằng bao nhiêu?", "q OR r = 1, so 1 AND 1 = 1."],
        ["p = 0, q = 1. What is NOT p AND q?", "p = 0, q = 1. NOT p AND q bằng bao nhiêu?", "NOT p = 1 first, then 1 AND 1 = 1."]
      ],
      tu: [["expression", "/ɪkˈspreʃn/", "biểu thức"], ["bracket", "/ˈbrækɪt/", "dấu ngoặc"], ["priority", "/praɪˈɒrəti/", "độ ưu tiên"], ["from left to right", "/frəm left tə raɪt/", "từ trái sang phải"]],
      meo: "Slide đúng theo SGK (tr. 25): AND và OR ngang nhau, làm từ trái sang phải. LƯU Ý khi sang Python: Python ưu tiên not > and > or (ví dụ True or True and False: Python tính True or (True and False) = True; còn tính trái sang phải (True or True) and False = False). Khuyên học sinh luôn dùng dấu ngoặc khi trộn AND và OR."
    },

    /* ===== 9. Dãy bit ===== */
    {
      ppt: 9, tieu: { vi: "Phép toán lôgic với dãy bit", en: "Logical operations on bit strings" },
      giang: [
        ["Logical operations can also work on strings of bits. We work on each pair of bits in the same position.", "Phép toán lôgic cũng làm được trên dãy bit: thực hiện trên từng cặp bit cùng vị trí."],
        ["Here is OR of two bytes: 10010011 OR 00100010 = 10110011.", "Đây là phép OR hai byte: 10010011 OR 00100010 = 10110011."],
        ["A result bit is 0 only when both bits are 0.", "Bit kết quả bằng 0 chỉ khi cả hai bit đều bằng 0."]
      ],
      hoiGV: [
        ["What is 1100 AND 1010?", "1100 AND 1010 bằng bao nhiêu?", "1000"],
        ["What is 1100 XOR 1010?", "1100 XOR 1010 bằng bao nhiêu?", "0110"]
      ],
      tu: [["bit string", "/bɪt strɪŋ/", "dãy bit"], ["pair", "/peə(r)/", "cặp"], ["position", "/pəˈzɪʃn/", "vị trí"]],
      meo: "Hình 5.3 SGK (tr. 26). Đã kiểm: 10010011 OR 00100010 = 10110011. Có thể hỏi thêm AND = 00000010, XOR = 10110001."
    },

    /* ---- Thêm: thử ngay 2 – phép toán trên bit ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: phép toán lôgic trên dãy bit", en: "Try it: logical operations on bit strings" },
      khoi: [
        { p: { vi: "Trong Python, phép toán trên bit: | (OR), & (AND), ^ (XOR).", en: "In Python, bitwise operations are | (OR), & (AND) and ^ (XOR)." } },
        { py: "a = 0b10010011\nb = 0b00100010\nprint(\"a     =\", format(a, '08b'))\nprint(\"b     =\", format(b, '08b'))\nprint(\"a OR  b =\", format(a | b, '08b'))\nprint(\"a AND b =\", format(a & b, '08b'))\nprint(\"a XOR b =\", format(a ^ b, '08b'))\nprint(\"NOT a   =\", format(~a & 0xFF, '08b'))" }
      ],
      giang: [
        ["Run the cell. The OR line is the same as the slide.", "Chạy ô. Dòng OR giống trên slide."],
        ["Now look at AND and XOR. Check them bit by bit.", "Bây giờ xem AND và XOR. Kiểm tra từng bit."]
      ],
      hoiGV: [["Why is the AND result 00000010?", "Vì sao kết quả AND là 00000010?", "Only the second bit from the right is 1 in both (chỉ bit thứ hai từ phải có 1 ở cả hai)."]],
      lenh: [["Change b and click Run.", "Đổi b rồi bấm Chạy."]]
    },

    /* ===== 10. Câu hỏi 1 ===== */
    {
      ppt: 10, tieu: { vi: "Câu hỏi 1: diễn giải mệnh đề", en: "Question 1: explaining propositions" },
      giang: [
        ["p is “Hung is skilful with his hands”, q is “Hung is hard-working”.", "p là “Hùng khéo tay”, q là “Hùng chăm chỉ”."],
        ["p AND NOT q means: Hung is skilful but not hard-working.", "p AND NOT q nghĩa là: Hùng khéo tay nhưng không chăm chỉ."],
        ["p OR q means: Hung is skilful or hard-working – at least one is true.", "p OR q nghĩa là: Hùng khéo tay hoặc chăm chỉ – ít nhất một điều đúng."]
      ],
      hoiGV: [
        ["What does NOT p mean?", "NOT p nghĩa là gì?", "Hung is not skilful (Hùng không khéo tay)."],
        ["When is p OR q false?", "Khi nào p OR q sai?", "When Hung is neither skilful nor hard-working (khi Hùng vừa không khéo tay vừa không chăm chỉ)."],
        ["Can you give another situation for p OR q?", "Em nêu một hoàn cảnh khác cho p OR q?", "The class chooses a decorating team: you only need to be skilful or hard-working (chọn đội trang trí lớp)."]
      ],
      tu: [["skilful", "/ˈskɪlfl/", "khéo tay, khéo léo"], ["hard-working", "/ˌhɑːd ˈwɜːkɪŋ/", "chăm chỉ"], ["situation", "/ˌsɪtʃuˈeɪʃn/", "hoàn cảnh, tình huống"]],
      meo: "Đã sửa trên trang web: “đỏi hỏi” → “đòi hỏi”; hoàn cảnh của p OR q “Hùng phải rất khéo tay và chăm chỉ mới làm được” (là ý của AND) → “Hùng phải khéo tay hoặc chăm chỉ mới làm được”. Thầy nên sửa cả trong tệp PowerPoint gốc. Gợi ý hoàn cảnh rõ hơn cho p OR q: lớp chọn bạn vào đội trang trí, chỉ cần khéo tay hoặc chăm chỉ là được chọn."
    },

    /* ===== 11. Câu hỏi 2 ===== */
    {
      ppt: 11, tieu: { vi: "Câu hỏi 2: phương án nào sai?", en: "Question 2: which option is wrong?" },
      giang: [
        ["Look at Table 5.3: the values of p AND NOT q. Which option is wrong?", "Xem Bảng 5.3: giá trị của p AND NOT q. Phương án nào sai?"],
        ["First find NOT q, then do AND with p.", "Tìm NOT q trước, rồi AND với p."],
        ["Option C is wrong: p = 0, q = 0, so NOT q = 1 and 0 AND 1 = 0, not 1.", "Phương án C sai: p = 0, q = 0, nên NOT q = 1 và 0 AND 1 = 0, không phải 1."]
      ],
      hoiGV: [
        ["In option B, p = 1 and q = 0. What is p AND NOT q?", "Ở phương án B, p = 1, q = 0. p AND NOT q bằng bao nhiêu?", "1 AND 1 = 1 – correct (đúng)."],
        ["Which option is wrong?", "Phương án nào sai?", "C"]
      ],
      tu: [["option", "/ˈɒpʃn/", "phương án"], ["wrong", "/rɒŋ/", "sai"], ["correct", "/kəˈrekt/", "đúng"]],
      meo: "Câu hỏi 2 SGK (tr. 26). Đáp án: C (0 AND NOT 0 = 0 AND 1 = 0)."
    },

    /* ---- Thêm: kiểm tra nhanh 2 + thử if ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Kiểm tra nhanh 2 và thử điều kiện ghép", en: "Quick check 2 and compound conditions" },
      khoi: [
        { py: "x = int(input(\"Nhập x: \"))\nprint(\"x > 0 and x < 5:\", x > 0 and x < 5)\nprint(\"x > 0 or x < 5:\", x > 0 or x < 5)\nprint(\"not (x > 0):\", not (x > 0))", vao: "7" },
        { hoi: {
          cau: { vi: "p = 1, q = 1. Giá trị của p AND NOT q là:", en: "p = 1, q = 1. What is p AND NOT q?" },
          chon: [{ vi: "0", en: "0" }, { vi: "1", en: "1" }],
          dung: 0,
          giai: { vi: "NOT q = 0, nên 1 AND 0 = 0.", en: "NOT q = 0, so 1 AND 0 = 0." }
        } },
        { hoi: {
          cau: { vi: "p = 0, q = 1, r = 0. Giá trị của p OR (q AND r) là:", en: "p = 0, q = 1, r = 0. What is p OR (q AND r)?" },
          chon: [{ vi: "0", en: "0" }, { vi: "1", en: "1" }],
          dung: 0,
          giai: { vi: "q AND r = 0; 0 OR 0 = 0.", en: "q AND r = 0; 0 OR 0 = 0." }
        } }
      ],
      giang: [
        ["Type different values of x: 3, 7, −2. Look at the results.", "Nhập các giá trị x khác nhau: 3, 7, −2. Xem kết quả."],
        ["Then answer the two questions.", "Rồi trả lời hai câu hỏi."]
      ],
      hoiGV: [["Is there any x that makes x > 0 or x < 5 false?", "Có x nào làm x > 0 or x < 5 sai không?", "No – it is always True (không, luôn đúng)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 12. Chuyển sang phần 2 ===== */
    {
      ppt: 12, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: representing logical data.", "Bây giờ chúng ta chuyển sang phần 2: biểu diễn dữ liệu lôgic."]]
    },

    /* ===== 13. Kiểu dữ liệu lôgic ===== */
    {
      ppt: 13, tieu: { vi: "Kiểu dữ liệu lôgic", en: "The logical data type" },
      giang: [
        ["Many things in life have two opposite states: light or dark, on or off, yes or no.", "Nhiều sự vật trong cuộc sống có hai trạng thái đối lập: sáng/tối, bật/tắt, có/không."],
        ["We can see them as the two logical values: true and false.", "Ta có thể coi chúng là hai giá trị lôgic: đúng và sai."]
      ],
      hoiGV: [["Can you give an example of two opposite states?", "Em cho một ví dụ về hai trạng thái đối lập?", "Door open / closed; present / absent (cửa mở/đóng; có mặt/vắng mặt)."]],
      tu: [["opposite", "/ˈɒpəzɪt/", "đối lập"], ["state", "/steɪt/", "trạng thái"], ["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"]]
    },

    /* ===== 14. Dùng 1 bit ===== */
    {
      ppt: 14, tieu: { vi: "Biểu diễn dữ liệu lôgic bằng 1 bit", en: "Representing logical data with 1 bit" },
      giang: [
        ["In a computer, one bit is enough for logical data: 1 for true, 0 for false.", "Trong máy tính, chỉ cần 1 bit cho dữ liệu lôgic: 1 là đúng, 0 là sai."],
        ["For example: light sky is 1, dark sky is 0; switch closed is 1, switch open is 0; lamp on is 1, lamp off is 0.", "Ví dụ: trời sáng là 1, tối là 0; công tắc đóng là 1, mở là 0; đèn sáng là 1, tắt là 0."],
        ["Some languages have their own rules. In Python, 0 is false and any other number is true.", "Một số ngôn ngữ có quy ước riêng. Trong Python, số 0 là sai, mọi số khác 0 là đúng."]
      ],
      hoiGV: [
        ["How many bits do we need for logical data?", "Cần mấy bit cho dữ liệu lôgic?", "One bit (1 bit)."],
        ["In Python, is 5 true or false?", "Trong Python, số 5 là đúng hay sai?", "True – any number that is not 0 is true (đúng)."]
      ],
      tu: [["switch", "/swɪtʃ/", "công tắc"], ["lamp", "/læmp/", "bóng đèn"], ["on / off", "/ɒn ɒf/", "bật / tắt"], ["closed / open", "/kləʊzd ˈəʊpən/", "đóng / mở"]],
      meo: "Đã sửa trên trang web: “Công tắt” → “Công tắc” (chính tả). Thầy nên sửa cả trong tệp PowerPoint gốc. SGK (tr. 26–27) nói thêm: Python coi số 0 là Sai, số bất kì khác 0 là Đúng; có ngôn ngữ dùng “T”, “F”."
    },

    /* ===== 15. Ví dụ hai giá trị đối lập ===== */
    {
      ppt: 15, tieu: { vi: "Thông tin có hai giá trị đối lập", en: "Information with two opposite values" },
      giang: [
        ["Here are more examples: day or night, pass or fail, hot or cold, open or closed.", "Thêm ví dụ: ngày/đêm, đậu/rớt, nóng/lạnh, đóng/mở."],
        ["Each one can be stored with one bit.", "Mỗi ví dụ đều lưu được bằng 1 bit."]
      ],
      hoiGV: [
        ["Give one more example from school life.", "Nêu thêm một ví dụ trong đời sống ở trường.", "Present / absent; homework done / not done (có mặt/vắng; đã làm/chưa làm bài)."],
        ["How do you say “đậu / rớt” in English?", "“Đậu / rớt” tiếng Anh nói thế nào?", "Pass / fail."]
      ],
      tu: [["pass / fail", "/pɑːs feɪl/", "đậu / rớt"], ["present / absent", "/ˈpreznt ˈæbsənt/", "có mặt / vắng mặt"], ["alive / dead", "/əˈlaɪv ded/", "sống / chết"]],
      meo: "Đây là câu hỏi SGK tr. 27 (tìm ví dụ thông tin có hai giá trị đối lập). Có thể cho các đội thi nêu ví dụ bằng tiếng Anh."
    },

    /* ---- Thêm: thử bool() ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Thử ngay: Python hiểu Đúng/Sai thế nào?", en: "Try it: how Python sees True and False" },
      khoi: [
        { py: "print(bool(0))     # số 0 -> False\nprint(bool(5))     # khác 0 -> True\nprint(bool(-3))\nprint(True + True) # True được tính như 1\nprint(int(False))  # False được tính như 0" },
        { ghiNho: [
          { vi: "Chỉ cần 1 bit để biểu diễn dữ liệu lôgic: bit 1 cho giá trị đúng, bit 0 cho giá trị sai.", en: "Only 1 bit is needed for logical data: bit 1 for true and bit 0 for false." },
          { vi: "Có thể biểu diễn dữ liệu lôgic theo cách khác, miễn là tạo ra hai trạng thái đối lập.", en: "Logical data can be represented in other ways, as long as there are two opposite states." }
        ] }
      ],
      giang: [["Run the cell. In Python, 0 is False and every other number is True.", "Chạy ô. Trong Python, 0 là False, mọi số khác là True."]],
      hoiGV: [["What is True + True in Python?", "True + True trong Python bằng bao nhiêu?", "2 (True counts as 1)."]],
      lenh: [["Run the code and read the results aloud.", "Chạy mã rồi đọc to kết quả."]]
    },

    /* ===== 16. Luyện tập 1 ===== */
    {
      ppt: 16, tieu: { vi: "Luyện tập 1: biểu thức mô tả hình", en: "Exercise 1: an expression for a shape" },
      giang: [
        ["The shape has two parts: half of the unit circle above the x-axis and a rectangle below it.", "Hình gồm hai phần: nửa hình tròn đơn vị phía trên trục x và một hình chữ nhật phía dưới."],
        ["The upper part: x² + y² ≤ 1 AND y ≥ 0.", "Phần trên: x² + y² ≤ 1 AND y ≥ 0."],
        ["The lower part: |x| ≤ 1 AND |y| ≤ 1 AND y < 0. We join the two parts with OR.", "Phần dưới: |x| ≤ 1 AND |y| ≤ 1 AND y < 0. Nối hai phần bằng OR."]
      ],
      hoiGV: [
        ["Why do we use OR between the two parts?", "Vì sao dùng OR giữa hai phần?", "A point is in the shape if it is in the upper part or in the lower part (điểm thuộc phần trên hoặc phần dưới)."],
        ["Is the point (0.5; 0.5) in the shape?", "Điểm (0,5; 0,5) có thuộc hình không?", "Yes: 0.25 + 0.25 ≤ 1 and y ≥ 0."]
      ],
      tu: [["unit circle", "/ˈjuːnɪt ˈsɜːkl/", "đường tròn đơn vị"], ["rectangle", "/ˈrektæŋɡl/", "hình chữ nhật"], ["axis", "/ˈæksɪs/", "trục"], ["coordinate", "/kəʊˈɔːdɪnət/", "tọa độ"]],
      meo: "Đã sửa trên trang web: “((x² + y² <= 1) AND (x > 0)) …” → “((x² + y² <= 1) AND (y >= 0)) …”: Hình 5.4 là nửa hình tròn PHÍA TRÊN trục x (y ≥ 0), không phải nửa bên phải (x > 0). Thầy nên sửa cả trong tệp PowerPoint gốc. Có thể viết gọn: (x² + y² ≤ 1) OR (|x| ≤ 1 AND −1 ≤ y ≤ 0)."
    },

    /* ---- Thêm: kiểm tra điểm thuộc hình ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: điểm có thuộc Hình 5.4 không?", en: "Try it: is the point inside Figure 5.4?" },
      khoi: [
        { p: { vi: "Nhập x và y (mỗi số một dòng, dùng dấu chấm thập phân). Chương trình tính biểu thức lôgic của Luyện tập 1.", en: "Enter x and y (one on each line, with a decimal point). The program calculates the logical expression of Exercise 1." } },
        { py: "x = float(input(\"x = \"))\ny = float(input(\"y = \"))\ntren = (x*x + y*y <= 1) and (y >= 0)\nduoi = (abs(x) <= 1) and (abs(y) <= 1) and (y < 0)\nprint(\"Phần trên:\", tren)\nprint(\"Phần dưới:\", duoi)\nprint(\"Thuộc hình:\", tren or duoi)", vao: "0.5\n0.5" }
      ],
      giang: [
        ["Try the points (0.5; 0.5), (0.9; 0.9) and (0.9; −0.9).", "Thử các điểm (0,5; 0,5), (0,9; 0,9) và (0,9; −0,9)."],
        ["(0.9; 0.9) is outside: it is above the x-axis but outside the circle.", "(0,9; 0,9) nằm ngoài: ở trên trục x nhưng ngoài hình tròn."]
      ],
      hoiGV: [["Is (0.9; −0.9) inside? Why?", "(0,9; −0,9) có thuộc hình không? Vì sao?", "Yes – it is in the rectangle (có, thuộc hình chữ nhật)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]]
    },

    /* ===== 17. Luyện tập 2 ===== */
    {
      ppt: 17, tieu: { vi: "Luyện tập 2: p AND NOT p, p OR NOT p", en: "Exercise 2: p AND NOT p, p OR NOT p" },
      giang: [
        ["p and NOT p always have opposite values: one is 1 and the other is 0.", "p và NOT p luôn có giá trị ngược nhau: một bằng 1, một bằng 0."],
        ["AND is 1 only when both are 1, so p AND NOT p is always 0.", "AND bằng 1 chỉ khi cả hai bằng 1, nên p AND NOT p luôn bằng 0."],
        ["OR is 1 when at least one is 1, so p OR NOT p is always 1.", "OR bằng 1 khi ít nhất một bằng 1, nên p OR NOT p luôn bằng 1."]
      ],
      hoiGV: [
        ["If p = 1, what is p AND NOT p?", "Nếu p = 1 thì p AND NOT p bằng mấy?", "1 AND 0 = 0."],
        ["“It is raining or it is not raining.” Is it always true?", "“Trời mưa hoặc trời không mưa.” Có luôn đúng không?", "Yes – it is p OR NOT p (luôn đúng)."]
      ],
      tu: [["always", "/ˈɔːlweɪz/", "luôn luôn"], ["because", "/bɪˈkɒz/", "bởi vì"]],
      meo: "Đã sửa trên trang web: tiêu đề cột “P or not p” → “p or not p” (P hoa và p thường là hai biến khác nhau). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 18. Vận dụng a ===== */
    {
      ppt: 18, tieu: { vi: "Vận dụng a: mạch nối tiếp", en: "Application a: a series circuit" },
      giang: [
        ["A closed switch is 1, an open switch is 0. A lamp that is on is 1, off is 0.", "Công tắc đóng là 1, mở là 0. Đèn sáng là 1, tắt là 0."],
        ["Here K1 and K2 are in series. The lamp is on only when K1 and K2 are both closed.", "Ở đây K1 và K2 mắc nối tiếp. Đèn chỉ sáng khi cả K1 và K2 cùng đóng."],
        ["So the lamp = K1 AND K2.", "Vậy đèn = K1 AND K2."]
      ],
      hoiGV: [
        ["K1 is closed and K2 is open. Is the lamp on?", "K1 đóng, K2 mở. Đèn có sáng không?", "No – 1 AND 0 = 0 (không sáng)."],
        ["Which logical operation is a series circuit?", "Mạch nối tiếp ứng với phép toán nào?", "AND"]
      ],
      tu: [["series circuit", "/ˈsɪəriːz ˈsɜːkɪt/", "mạch nối tiếp"], ["closed", "/kləʊzd/", "đóng (công tắc)"], ["open", "/ˈəʊpən/", "mở (công tắc)"]]
    },

    /* ===== 19. Vận dụng b ===== */
    {
      ppt: 19, tieu: { vi: "Vận dụng b: mạch song song", en: "Application b: a parallel circuit" },
      giang: [
        ["Here K1 and K2 are in parallel. The lamp is on when K1 is closed, or K2 is closed, or both.", "Ở đây K1 và K2 mắc song song. Đèn sáng khi K1 đóng, hoặc K2 đóng, hoặc cả hai."],
        ["So the lamp = K1 OR K2.", "Vậy đèn = K1 OR K2."]
      ],
      hoiGV: [
        ["Both switches are open. Is the lamp on?", "Cả hai công tắc đều mở. Đèn có sáng không?", "No – 0 OR 0 = 0."],
        ["Which logical operation is a parallel circuit?", "Mạch song song ứng với phép toán nào?", "OR"]
      ],
      tu: [["parallel circuit", "/ˈpærəlel ˈsɜːkɪt/", "mạch song song"], ["both", "/bəʊθ/", "cả hai"]],
      meo: "Đã sửa trên trang web: slide này là câu b) nhưng ghi “a) Đèn chỉ sáng khi … K1 OR K2” → “b) …”. Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: mô phỏng mạch điện ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Thử ngay: bảng sáng/tắt của hai mạch", en: "Try it: on/off tables of the two circuits" },
      khoi: [
        { py: "print(\"K1 K2 | nối tiếp (AND) | song song (OR)\")\nfor K1 in [0, 1]:\n    for K2 in [0, 1]:\n        print(K1, \"\", K2, \" |\", K1 and K2, \"             |\", K1 or K2)" }
      ],
      giang: [["Run the cell. The series circuit is like AND; the parallel circuit is like OR.", "Chạy ô. Mạch nối tiếp giống AND; mạch song song giống OR."]],
      hoiGV: [["How many cases make the lamp in the parallel circuit on?", "Có mấy trường hợp đèn ở mạch song song sáng?", "Three (3 trường hợp)."]],
      lenh: [["Run the code and compare with your answer.", "Chạy mã rồi so với câu trả lời của em."]]
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách: nhờ giải thích, tự kiểm tra", en: "Using AI wisely: ask for explanations, check yourself" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student.\nExplain the truth table of p XOR q with an example\nfrom daily life. Then give me three short\nquestions to check myself, without the answers." },
        { ds: [
          { vi: "Nhờ AI giải thích bằng ví dụ đời sống và ra câu hỏi tự kiểm tra.", en: "Ask AI to explain with daily-life examples and to give you questions to check yourself." },
          { vi: "Tự đối chiếu với bảng chân trị trong SGK: AI có thể trả lời sai.", en: "Compare with the truth table in the textbook: AI can be wrong." },
          { vi: "Không đưa thông tin cá nhân vào câu hỏi.", en: "Never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can give you examples and questions, but you must check the answers with the truth table.", "AI có thể cho ví dụ và câu hỏi, nhưng em phải tự kiểm tra bằng bảng chân trị."]
      ],
      hoiGV: [
        ["If AI says “1 XOR 1 = 1”, is it right?", "Nếu AI nói “1 XOR 1 = 1” thì đúng không?", "No – 1 XOR 1 = 0 (sai, vì hai giá trị giống nhau)."],
        ["Why should we check AI's answer?", "Vì sao phải kiểm tra lại câu trả lời của AI?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["daily life", "/ˈdeɪli laɪf/", "đời sống hằng ngày"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ prompt và câu hỏi “AI nói 1 XOR 1 = 1”."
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
            ["proposition", "mệnh đề"],
            ["truth value", "giá trị chân lí"],
            ["negation (NOT)", "phép phủ định"],
            ["exclusive OR (XOR)", "hoặc loại trừ"],
            ["truth table", "bảng chân trị"],
            ["logical expression", "biểu thức lôgic"],
            ["series circuit", "mạch nối tiếp"],
            ["parallel circuit", "mạch song song"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “proposition” mean?", "“Proposition” nghĩa là gì?", "A statement that is true or false (mệnh đề)."]],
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
            { cau: { vi: "Nhà toán học nào xây dựng đại số lôgic?", en: "Which mathematician built logical algebra?" },
              chon: ["Newton", "George Boole", "Pythagoras", "Einstein"], dung: 1,
              dap: { vi: "George Boole (1815–1864), người Anh.", en: "George Boole (1815–1864), an English mathematician." } },
            { cau: { vi: "1 AND 0 = ?", en: "1 AND 0 = ?" },
              chon: ["0", "1"], dung: 0,
              dap: { vi: "AND chỉ bằng 1 khi cả hai bằng 1.", en: "AND is 1 only when both are 1." } },
            { cau: { vi: "0 OR 1 = ?", en: "0 OR 1 = ?" },
              chon: ["0", "1"], dung: 1,
              dap: { vi: "OR bằng 1 khi ít nhất một bằng 1.", en: "OR is 1 when at least one is 1." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "1 XOR 1 = ?", en: "1 XOR 1 = ?" },
              chon: ["0", "1"], dung: 0,
              dap: { vi: "XOR bằng 0 khi hai giá trị giống nhau.", en: "XOR is 0 when the two values are the same." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: NOT p.", en: "Read aloud in English: NOT p." },
              dap: { vi: "“Not p” – phủ định của p.", en: "“Not p” – the negation of p." } },
            { cau: { vi: "Cần mấy bit để biểu diễn dữ liệu lôgic?", en: "How many bits do we need for logical data?" },
              chon: ["1", "2", "4", "8"], dung: 0,
              dap: { vi: "1 bit: 1 là đúng, 0 là sai.", en: "1 bit: 1 is true, 0 is false." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "10010011 OR 00100010 = ?", en: "10010011 OR 00100010 = ?" },
              chon: ["10110011", "00000010", "10110001", "11111111"], dung: 0,
              dap: { vi: "OR từng cặp bit: 10110011.", en: "OR each pair of bits: 10110011." } },
            { cau: { vi: "Hai công tắc mắc song song: đèn = ?", en: "Two switches in parallel: lamp = ?" },
              chon: ["K1 AND K2", "K1 OR K2", "NOT K1", "K1 XOR K2"], dung: 1,
              dap: { vi: "Song song: K1 OR K2.", en: "Parallel: K1 OR K2." } },
            { cau: { vi: "p AND NOT p luôn bằng bao nhiêu?", en: "What is p AND NOT p always equal to?" },
              chon: ["0", "1"], dung: 0,
              dap: { vi: "Luôn bằng 0 vì p và NOT p ngược nhau.", en: "Always 0, because p and NOT p are opposite." } },
            { cau: { vi: "Nêu một ví dụ (bằng tiếng Anh) về thông tin có hai giá trị đối lập.", en: "Give an example (in English) of information with two opposite values." },
              dap: { vi: "Ví dụ: open / closed, on / off, pass / fail, present / absent.", en: "For example: open / closed, on / off, pass / fail, present / absent." } }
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
            { vi: "“9 là số nguyên tố” là một mệnh đề.", en: "“9 is a prime number” is a proposition.", dung: true,
              giai: { vi: "Đúng. Đó là một mệnh đề (có giá trị sai).", en: "True. It is a proposition (its value is false)." } },
            { vi: "p AND q đúng khi ít nhất một trong p, q đúng.", en: "p AND q is true when at least one of p, q is true.", dung: false,
              giai: { vi: "Sai. Đó là OR; AND chỉ đúng khi cả hai đều đúng.", en: "False. That is OR; AND is true only when both are true." } },
            { vi: "p XOR q chỉ đúng khi p và q khác nhau.", en: "p XOR q is true only when p and q are different.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "NOT 1 = 1.", en: "NOT 1 = 1.", dung: false,
              giai: { vi: "Sai. NOT 1 = 0.", en: "False. NOT 1 = 0." } },
            { vi: "Trong biểu thức lôgic, phép trong ngoặc được thực hiện trước.", en: "In a logical expression, the operation in brackets is done first.", dung: true,
              giai: { vi: "Đúng. Ngoặc có độ ưu tiên cao nhất.", en: "True. Brackets have the highest priority." } },
            { vi: "Cần 8 bit để biểu diễn một giá trị lôgic.", en: "We need 8 bits to represent one logical value.", dung: false,
              giai: { vi: "Sai. Chỉ cần 1 bit.", en: "False. Only 1 bit is needed." } },
            { vi: "Trong Python, bool(0) cho kết quả False.", en: "In Python, bool(0) gives False.", dung: true,
              giai: { vi: "Đúng. Số 0 là Sai, mọi số khác 0 là Đúng.", en: "True. 0 is False; every other number is True." } },
            { vi: "Hai công tắc mắc nối tiếp: đèn = K1 OR K2.", en: "Two switches in series: lamp = K1 OR K2.", dung: false,
              giai: { vi: "Sai. Nối tiếp là K1 AND K2; song song mới là K1 OR K2.", en: "False. Series is K1 AND K2; parallel is K1 OR K2." } }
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
          { vi: "Các giá trị lôgic gồm “Đúng” và “Sai”, được thể hiện tương ứng bởi 1 và 0.", en: "The logical values are “True” and “False”, shown as 1 and 0." },
          { vi: "p AND q chỉ đúng khi cả p và q đều đúng; p OR q đúng khi ít nhất một trong p hoặc q đúng.", en: "p AND q is true only when both p and q are true; p OR q is true when at least one of them is true." },
          { vi: "p XOR q chỉ đúng khi p và q khác nhau; NOT p đúng khi p sai, sai khi p đúng.", en: "p XOR q is true only when p and q are different; NOT p is true when p is false, false when p is true." },
          { vi: "Chỉ cần 1 bit để biểu diễn dữ liệu lôgic (1 – đúng, 0 – sai); có thể dùng bất kì hai trạng thái đối lập nào.", en: "Only 1 bit is needed for logical data (1 – true, 0 – false); any two opposite states can be used." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: p = 1, q = 0. Giá trị của (p OR q) AND NOT (p AND q) là:", en: "Exit ticket: p = 1, q = 0. What is (p OR q) AND NOT (p AND q)?" },
          chon: [{ vi: "0", en: "0" }, { vi: "1", en: "1" }],
          dung: 1,
          giai: { vi: "p OR q = 1; p AND q = 0 nên NOT (p AND q) = 1; 1 AND 1 = 1. (Biểu thức này chính là p XOR q.)", en: "p OR q = 1; p AND q = 0, so NOT (p AND q) = 1; 1 AND 1 = 1. (This expression is p XOR q.)" }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng và đọc trước Bài 6: Dữ liệu âm thanh và hình ảnh.", en: "Homework: finish the exercises and applications, and read Lesson 6: Sound and image data." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between OR and XOR?", "OR và XOR khác nhau thế nào?", "When both are 1: OR gives 1, XOR gives 0 (khi cả hai bằng 1: OR cho 1, XOR cho 0)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 20. Cảm ơn ===== */
    {
      ppt: 20, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "proposition",
              "/ˌprɒpəˈzɪʃn/",
              "mệnh đề"
            ],
            [
              "truth value",
              "/truːθ ˈvæljuː/",
              "giá trị chân lí"
            ],
            [
              "logical operation",
              "/ˈlɒdʒɪkl ˌɒpəˈreɪʃn/",
              "phép toán lôgic"
            ],
            [
              "truth table",
              "/truːθ ˈteɪbl/",
              "bảng chân trị"
            ],
            [
              "expression",
              "/ɪkˈspreʃn/",
              "biểu thức"
            ],
            [
              "condition",
              "/kənˈdɪʃn/",
              "điều kiện"
            ],
            [
              "bit string",
              "/bɪt strɪŋ/",
              "xâu bit"
            ],
            [
              "series circuit",
              "/ˈsɪəriːz ˈsɜːkɪt/",
              "mạch nối tiếp"
            ],
            [
              "parallel circuit",
              "/ˈpærəlel ˈsɜːkɪt/",
              "mạch song song"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "proposition",
        "/ˌprɒpəˈzɪʃn/",
        "mệnh đề"
      ],
      [
        "truth value",
        "/truːθ ˈvæljuː/",
        "giá trị chân lí"
      ],
      [
        "logical operation",
        "/ˈlɒdʒɪkl ˌɒpəˈreɪʃn/",
        "phép toán lôgic"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: proposition.",
        "Các em nghe và nhắc lại: proposition."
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
          "vi": "Hình vẽ mạch điện nối tiếp, song song (hoặc bộ pin, công tắc, bóng đèn nếu có).",
          "en": "Drawings of series and parallel circuits (or a battery, switches and a lamp if possible)."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 5 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 5 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô Python và Worksheet 5 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “p AND q is true when …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, the Python cells and Worksheet 5 in English. Beginner classes: Level 1 – only the word list and the frame “p AND q is true when …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "proposition",
          "am": "/ˌprɒpəˈzɪʃn/",
          "nghia": "mệnh đề",
          "cau": "“Hà Nội is the capital of Việt Nam” is a true proposition."
        },
        {
          "tu": "truth value",
          "am": "/truːθ ˈvæljuː/",
          "nghia": "giá trị chân lí",
          "cau": "The truth value of a proposition is true or false."
        },
        {
          "tu": "logical operation",
          "am": "/ˈlɒdʒɪkl ˌɒpəˈreɪʃn/",
          "nghia": "phép toán lôgic",
          "cau": "AND, OR, XOR and NOT are logical operations."
        },
        {
          "tu": "truth table",
          "am": "/truːθ ˈteɪbl/",
          "nghia": "bảng chân trị",
          "cau": "A truth table shows all the results of an operation."
        },
        {
          "tu": "expression",
          "am": "/ɪkˈspreʃn/",
          "nghia": "biểu thức",
          "cau": "(p AND q) OR r is a logical expression."
        },
        {
          "tu": "condition",
          "am": "/kənˈdɪʃn/",
          "nghia": "điều kiện",
          "cau": "The if statement checks a condition."
        },
        {
          "tu": "bit string",
          "am": "/bɪt strɪŋ/",
          "nghia": "xâu bit",
          "cau": "We can apply AND to two bit strings."
        },
        {
          "tu": "series circuit",
          "am": "/ˈsɪəriːz ˈsɜːkɪt/",
          "nghia": "mạch nối tiếp",
          "cau": "In a series circuit, the lamp is on only when both switches are closed."
        },
        {
          "tu": "parallel circuit",
          "am": "/ˈpærəlel ˈsɜːkɪt/",
          "nghia": "mạch song song",
          "cau": "In a parallel circuit, one closed switch is enough."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Nêu điều kiện đúng sai",
              "en": "Stating when something is true"
            },
            "mau": [
              "p AND q is true only when both p and q are true.",
              "p OR q is false only when both are false."
            ]
          },
          {
            "chucNang": {
              "vi": "Đọc biểu thức",
              "en": "Reading expressions"
            },
            "mau": [
              "NOT p is the opposite of p.",
              "We do NOT first, then AND, then OR."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích bằng ví dụ",
              "en": "Explaining with examples"
            },
            "mau": [
              "A student passes when the mark is at least 5 AND the attendance is good.",
              "The lamp is on when switch A is closed OR switch B is closed."
            ]
          },
          {
            "chucNang": {
              "vi": "Kết luận",
              "en": "Concluding"
            },
            "mau": [
              "p AND NOT p is always false.",
              "p OR NOT p is always true."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi giải ô chữ, khi đọc bảng chân trị, khi giải thích mệnh đề và mạch điện, khi đọc kết quả ô Python và khi chơi trò chơi ôn tập.",
          "en": "Students use English when they solve the crossword, read truth tables, explain propositions and circuits, read the Python output and play the review games."
        }
      },
      "c4": {
        "content": {
          "vi": "Mệnh đề, giá trị chân lí; phép AND, OR, XOR, NOT; biểu thức lôgic; dữ liệu lôgic biểu diễn bằng 1 bit; mạch nối tiếp, song song.",
          "en": "Propositions and truth values; AND, OR, XOR, NOT; logical expressions; logical data stored in 1 bit; series and parallel circuits."
        },
        "communication": {
          "vi": "Dùng mẫu câu nêu điều kiện, đọc biểu thức, giải thích và kết luận.",
          "en": "Use frames to state conditions, read expressions, explain and conclude."
        },
        "cognition": {
          "vi": "Lập bảng chân trị; tính biểu thức theo thứ tự ưu tiên; mô hình hoá mạch điện bằng phép lôgic.",
          "en": "Build truth tables; evaluate expressions in order; model circuits with logical operations."
        },
        "culture": {
          "vi": "Liên hệ lôgic với đời sống và môn Vật lí; kiểm tra lời giải thích của AI.",
          "en": "Connect logic with daily life and physics; check AI explanations."
        }
      },
      "phieu": {
        "tomTat": [
          "A proposition is a statement that is either true or false.",
          "Basic logical operations: AND (true when both are true), OR (false when both are false), XOR (true when exactly one is true), NOT (the opposite).",
          "Order of operations: brackets, then NOT, then AND, then OR/XOR, from left to right.",
          "Logical data has two values (true/false) and needs only 1 bit: 1 = true, 0 = false.",
          "Logical operations work bit by bit on bit strings; a series circuit works like AND, a parallel circuit like OR."
        ],
        "viDu": {
          "de": "p = True, q = False, r = True. Find (p AND q) OR NOT r.",
          "buoc": [
            "Step 1 – Brackets first: p AND q = True AND False = False.",
            "Step 2 – NOT r = NOT True = False.",
            "Step 3 – False OR False = False. The expression is false."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "When is p OR q false?",
            "chon": [
              "when p is true",
              "when q is true",
              "when both are false",
              "when both are true"
            ],
            "dung": 2,
            "dap": "C. when both are false."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "proposition",
                "mệnh đề"
              ],
              [
                "truth table",
                "bảng chân trị"
              ],
              [
                "condition",
                "điều kiện"
              ],
              [
                "series circuit",
                "mạch nối tiếp"
              ]
            ],
            "dap": "1 – mệnh đề; 2 – bảng chân trị; 3 – điều kiện; 4 – mạch nối tiếp."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "1 XOR 1 = 1.",
                "dung": false
              },
              {
                "en": "p AND NOT p is always false.",
                "dung": true
              },
              {
                "en": "Logical data needs one byte.",
                "dung": false
              },
              {
                "en": "A parallel circuit works like OR.",
                "dung": true
              }
            ],
            "dap": "F – T – F – T."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: 1100 AND 1010 = ______; 1100 OR 1010 = ______.",
            "dap": "1000; 1110."
          },
          {
            "loai": "giaiThich",
            "de": "Explain in one or two English sentences why a series circuit works like AND.",
            "dap": "Example: The lamp is on only when switch A is closed and switch B is closed, so it works like AND."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 5 (Dữ liệu lôgic)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nêu được giá trị của các phép AND, OR, XOR, NOT.",
            "en": "Gives the results of AND, OR, XOR and NOT."
          },
          {
            "vi": "Tính được giá trị biểu thức lôgic và phép toán trên xâu bit.",
            "en": "Evaluates logical expressions and operations on bit strings."
          },
          {
            "vi": "Giải thích được mạch nối tiếp, song song bằng phép lôgic.",
            "en": "Explains series and parallel circuits with logical operations."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: proposition, truth value, truth table, condition.",
            "en": "Uses the key words correctly: proposition, truth value, truth table, condition."
          },
          {
            "vi": "Nói được câu “… is true when …”.",
            "en": "Says “… is true when …” sentences."
          }
        ],
        "exit": [
          {
            "vi": "Tính 1011 XOR 0110.",
            "en": "Calculate 1011 XOR 0110."
          },
          {
            "vi": "Viết một câu tiếng Anh nói khi nào p AND q đúng.",
            "en": "Write one English sentence about when p AND q is true."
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
          "vi": "Nắm mục tiêu; làm quen từ vựng; khởi động với dự báo thời tiết.",
          "en": "Know the objectives; meet the key words; warm up with a weather forecast."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ Boolean; câu hỏi “trời lạnh và mưa”.",
          "en": "Objectives; the 9-word list; the Boolean crossword; the “cold and rainy” question."
        },
        "sanPham": {
          "vi": "HS đọc đúng từ; giải được ô chữ; trả lời câu hỏi khởi động.",
          "en": "Ss read the words, solve the crossword and answer the warm-up question."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu (slide 1–2), đọc mẫu từ (slide 3), ô chữ (slide 4), câu hỏi khởi động (slide 5).",
            "en": "T introduces the objectives (slides 1–2), models the words (slide 3), runs the crossword (slide 4) and asks the warm-up question (slide 5).",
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
            "vi": "Đội đoán từ khoá; HS trả lời câu hỏi thời tiết.",
            "en": "Teams guess the keyword; Ss answer the weather question.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV dẫn vào mệnh đề lôgic.",
            "en": "T leads into propositions.",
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
          "vi": "Hình thành kiến thức 1: mệnh đề và các phép toán lôgic",
          "en": "New knowledge 1: propositions and logical operations"
        },
        "slide": [
          6,
          17
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết mệnh đề, các phép toán lôgic, bảng chân trị, thứ tự ưu tiên, phép toán trên xâu bit.",
          "en": "Know propositions, logical operations, truth tables, the order of operations and operations on bit strings."
        },
        "noiDung": {
          "vi": "Mệnh đề; AND, OR, XOR, NOT; bảng chân trị; câu lệnh if; biểu thức; xâu bit; ô Python; câu hỏi 1, 2; câu hỏi nhanh 1, 2.",
          "en": "Propositions; AND, OR, XOR, NOT; truth tables; the if statement; expressions; bit strings; Python cells; Questions 1 and 2; Quick checks 1 and 2."
        },
        "sanPham": {
          "vi": "Bảng chân trị trong vở; đáp án câu hỏi.",
          "en": "Truth tables in notebooks; answers to the questions."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–8, 11–13; giao câu hỏi (slide 15–16).",
            "en": "T presents slides 6–8 and 11–13 and sets the questions (slides 15–16).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS lập bảng chân trị, kiểm tra bằng ô Python (slide 9, 14).",
            "en": "Ss build truth tables and check with the Python cells (slides 9, 14).",
            "noi": [
              [
                "Fill in the truth table with your partner.",
                "Điền bảng chân trị cùng bạn."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc kết quả theo mẫu “… is true when …”; làm câu hỏi nhanh (slide 10, 17).",
            "en": "Ss read results with “… is true when …” and do the quick checks (slides 10, 17).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt bảng chân trị bốn phép và thứ tự ưu tiên.",
            "en": "T sums up the four truth tables and the order of operations.",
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
          "vi": "Hình thành kiến thức 2: dữ liệu lôgic",
          "en": "New knowledge 2: logical data"
        },
        "slide": [
          18,
          22
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Biết dữ liệu lôgic chỉ có hai giá trị và biểu diễn bằng 1 bit.",
          "en": "Know that logical data has two values and uses 1 bit."
        },
        "noiDung": {
          "vi": "Kiểu dữ liệu lôgic; biểu diễn bằng 1 bit; thông tin có hai giá trị đối lập; True, False trong Python.",
          "en": "The logical data type; 1-bit representation; information with two opposite values; True and False in Python."
        },
        "sanPham": {
          "vi": "Ví dụ thông tin hai trạng thái do HS tìm.",
          "en": "Students' examples of two-state information."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 19–21.",
            "en": "T presents slides 19–21.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS tìm ví dụ hai trạng thái; chạy ô Python (slide 22).",
            "en": "Ss find two-state examples and run the Python cell (slide 22).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nêu ví dụ bằng tiếng Anh: pass / fail, on / off.",
            "en": "Ss give examples in English: pass / fail, on / off.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: 1 bit đủ biểu diễn dữ liệu lôgic.",
            "en": "T concludes: 1 bit is enough for logical data.",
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
          23,
          32
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vận dụng lôgic vào hình học, mạch điện; củng cố bằng trò chơi.",
          "en": "Apply logic to shapes and circuits; consolidate with games."
        },
        "noiDung": {
          "vi": "Bài tập 1 (điểm trong hình), bài tập 2; mạch nối tiếp, song song; ô Python; dùng AI; Ghép thẻ, Hộp quà, Đúng/Sai.",
          "en": "Exercise 1 (a point in a shape), Exercise 2; series and parallel circuits; Python cells; using AI; matching, mystery boxes, true/false."
        },
        "sanPham": {
          "vi": "Biểu thức lôgic cho hình; bảng bật/tắt của hai mạch; kết quả trò chơi.",
          "en": "A logical expression for the shape; on/off tables of the two circuits; game results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 23, 25), vận dụng mạch điện (slide 26–27), trò chơi (slide 30–32).",
            "en": "T sets the exercises (slides 23, 25), the circuit applications (slides 26–27) and the games (slides 30–32).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm bài, kiểm tra bằng ô Python (slide 24, 28); đọc slide AI (slide 29).",
            "en": "Ss solve and check with the Python cells (slides 24, 28) and read the AI slide (slide 29).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS giải thích mạch điện bằng mẫu “The lamp is on when …”.",
            "en": "Ss explain the circuits with “The lamp is on when …”.",
            "noi": [
              [
                "When is the lamp on?",
                "Khi nào đèn sáng?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: nối tiếp như AND, song song như OR; tổng điểm trò chơi.",
            "en": "T concludes: series works like AND, parallel like OR; totals the game points.",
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
          33,
          34
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hệ thống ý chính; phiếu ra lớp.",
          "en": "Review the key points; exit ticket."
        },
        "noiDung": {
          "vi": "Ghi nhớ; phiếu ra lớp; Worksheet 5; chuẩn bị Bài 6.",
          "en": "Key points; exit ticket; Worksheet 5; preparing Lesson 6."
        },
        "sanPham": {
          "vi": "Phiếu ra lớp; nhiệm vụ về nhà.",
          "en": "Exit tickets; homework."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu tóm tắt và phiếu ra lớp (slide 33).",
            "en": "T shows the summary and exit ticket (slide 33).",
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
            "vi": "GV nhận xét, giao Worksheet 5, dặn chuẩn bị Bài 6 (slide 34).",
            "en": "T comments, sets Worksheet 5 and asks Ss to prepare Lesson 6 (slide 34).",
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
