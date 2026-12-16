/* Bài giảng song ngữ – Tin học 10 – Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai03",
  pptx: "tin10-bai03/",
  tieuDe: { vi: "Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản", en: "Lesson 3. Some data types and text data" },

  dich: {
    "BÀI 3:": "LESSON 3:",
    "MỘT SỐ KIỂU DỮ LIỆU": "SOME DATA TYPES",
    "VÀ DỮ LIỆU VĂN BẢN": "AND TEXT DATA",
    "MỤC TIÊU": "OBJECTIVES",
    "Các kiểu dữ liệu trong chương trình tin học phổ thông": "The data types in the school Informatics programme",
    "Các bảng mã thông dụng (ASCII, Unicode)": "Common character code tables (ASCII, Unicode)",
    "Giải thích sơ lược về việc số hóa văn bản": "A short explanation of text digitisation",
    "PHÂN LOẠI VÀ BIỂU DIỄN THÔNG TIN TRONG MÁY TÍNH 1": "CLASSIFYING AND REPRESENTING INFORMATION IN A COMPUTER 1",
    "BIỂU DIỄN DỮ LIỆU VĂN BẢN 2": "REPRESENTING TEXT DATA 2",
    "Biểu diễn thông tin trong máy tính": "Representing information in a computer",
    "“Hello”: thông tin dạng văn bản": "“Hello”: information in text form",
    "1001110100101: dữ liệu nhị phân": "1001110100101: binary data",
    "Chuyển đổi “Hello” thành 1001110100101: mã hóa thông tin thành dữ liệu nhị phân (biểu diễn thông tin trong máy tính)": "Changing “Hello” into 1001110100101: encoding information into binary data (representing information in a computer)",
    "Phân loại dữ liệu": "Classifying data",
    "Dữ liệu": "Data",
    "Văn bản": "Text",
    "(kí tự, dòng chữ)": "(characters, lines of text)",
    "Số": "Number",
    "(chữ số: 1,2,3,…)": "(digits: 1,2,3,…)",
    "(đúng, sai)": "(true, false)",
    "Đa phương tiện": "Multimedia",
    "(âm thanh, hình ảnh)": "(sound, images)",
    "Tính toán:": "Calculating:",
    "Tách ghép:": "Splitting and joining:",
    "So sánh:": "Comparing:",
    "2 > 3  sai": "2 > 3  false",
    "2 < 3  đúng": "2 < 3  true",
    "Phân loại dữ liệu giúp xử lí thông tin trong máy tính dễ dàng, thuận lợi hơn": "Classifying data makes it easier to process information in a computer",
    "Số căn cước công dân thường là kiểu số.": "The citizen ID number is usually of the number type.",
    "Ví dụ loại hồ sơ có kiểu dữ liệu số thực: bảng điểm học sinh.": "An example of a record with real-number data: a student's mark sheet.",
    "Ký tự": "Character",
    "Dãy bit biểu diễn": "Bit sequence",
    "Dữ liệu văn bản được biểu diễn như thế nào?": "How is text data represented?",
    "Số bit": "Number of bits",
    "Số kí tự được mã hóa": "Number of characters that can be encoded",
    "22 (=4) kí tự": "2² (=4) characters",
    "23 (=8) kí tự": "2³ (=8) characters",
    "24 (=16) kí tự": "2⁴ (=16) characters",
    "27 (=128) kí tự": "2⁷ (=128) characters",
    "28 (=256) kí tự": "2⁸ (=256) characters",
    "216 (=65536) kí tự": "2¹⁶ (=65536) characters",
    "Cách tính số kí tự được mã hóa dựa vào số bit": "How to find the number of characters from the number of bits",
    "a) Bảng mã ASCII": "a) The ASCII code table",
    "Bảng mã ASCII 7 bit": "7-bit ASCII table",
    "Bảng mã ASCII mở rộng (8 bit)": "Extended ASCII table (8 bits)",
    "Tra cứu Bảng mã ASCII mở rộng:": "Looking up the extended ASCII table:",
    "b) Bảng mã Unicode và tiếng Việt trong Unicode": "b) The Unicode table and Vietnamese in Unicode",
    "4 byte : tất cả kí tự": "4 bytes: every character",
    "Ví dụ: “A” = 00000000 00000000 00000000 01000001": "Example: “A” = 00000000 00000000 00000000 01000001",
    "1 byte : ký tự và ký hiệu tiếng Anh chuẩn": "1 byte: standard English letters and symbols",
    "2 byte : ký tự Latinh và Trung Đông bổ sung": "2 bytes: more Latin and Middle Eastern characters",
    "3 byte : ký tự châu Á": "3 bytes: Asian characters",
    "4 byte : ký tự bổ sung": "4 bytes: supplementary characters",
    "Ví dụ: “A” = 01000001": "Example: “A” = 01000001",
    "2 byte : 65536 kí tự": "2 bytes: 65536 characters",
    "Ví dụ: “A” = 00000000 01000001": "Example: “A” = 00000000 01000001",
    "Bảng mã Unicode": "The Unicode table",
    "Phương pháp mã hóa UTF-8": "UTF-8 encoding",
    "Phương pháp mã hóa UTF-16": "UTF-16 encoding",
    "Phương pháp mã hóa UTF-32": "UTF-32 encoding",
    "Tiếng Việt trong Unicode": "Vietnamese in Unicode",
    "1 byte : mã hóa kí tự Latinh không dấu": "1 byte: Latin letters without marks",
    "2 byte : mã hóa các nguyên âm có dấu và chữ đ Đ": "2 bytes: vowels with marks and the letters đ, Đ",
    "3 byte : mã hóa các kí tự đặc biệt": "3 bytes: special characters",
    "Ví dụ: chữ cảng sẽ được biểu diễn dưới dạng Unicode (UTF-8) như sau:": "Example: the word “cảng” (port) is represented in Unicode (UTF-8) like this:",
    "ả = 11100001 10111010 10100011": "ả = 11100001 10111010 10100011",
    "cảng = 01100011 11100001 10111010 10100011 01101110 01100111": "cảng = 01100011 11100001 10111010 10100011 01101110 01100111",
    "c) Số hóa văn bản": "c) Digitising text",
    "Sử dụng các phần mềm soạn thảo văn bản: MS Word, Writer, …": "We use word processors: MS Word, Writer, …",
    "1. Mã nhị phân và mã thập phân của các kí tự S, G, K trong bảng mã ASCII là:": "1. The binary and decimal codes of the characters S, G, K in the ASCII table are:",
    "Kí tự": "Character",
    "Mã thập phân": "Decimal code",
    "Mã nhị phân": "Binary code",
    "LUYỆN TẬP": "EXERCISES",
    "VẬN DỤNG": "APPLICATION",
    "Bảng mã có đủ cho tất cả các kí tự tiếng Việt": "The table has all the Vietnamese characters",
    "Bảng mã bảo toàn được bảng mã ASCII 7 bit.": "The table keeps the 7-bit ASCII table.",
    "2. TCVN3 là bảng mã tiêu chuẩn (cũ) của Việt Nam bao gồm tất cả những font chữ có .Vn đứng đầu. Do đó khi đọc hoặc làm việc với các font chữ có định dạng .Vn này đòi hỏi bạn phải chọn bảng mã phù hợp là TCVN3 (hay ABC).": "2. TCVN3 is Vietnam's (old) standard code table, used by all the fonts whose names start with .Vn. So when you read or work with these .Vn fonts, you must choose the matching code table: TCVN3 (or ABC)."
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 3: Some data types and text data.", "Hôm nay chúng ta học Bài 3: Một số kiểu dữ liệu và dữ liệu văn bản."],
        ["Information goes into a computer as sequences of bits. So which data types does a computer have?", "Thông tin đưa vào máy tính dưới dạng các dãy bit. Vậy trong máy tính có những kiểu dữ liệu nào?"]
      ],
      lenh: [
        ["Open your textbooks to page 16, please.", "Các em mở sách trang 16."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"], ["text", "/tekst/", "văn bản"], ["binary", "/ˈbaɪnəri/", "nhị phân"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, the data types we meet in school Informatics. Second, two common code tables: ASCII and Unicode.", "Thứ nhất, các kiểu dữ liệu trong chương trình tin học phổ thông. Thứ hai, hai bảng mã thông dụng: ASCII và Unicode."],
        ["Third, how text is digitised.", "Thứ ba, sơ lược về việc số hóa văn bản."]
      ],
      hoiGV: [
        ["Who can read the second objective aloud?", "Em nào đọc to mục tiêu thứ hai?", "Common code tables: ASCII and Unicode."],
        ["What does “digitise” mean?", "“Digitise” nghĩa là gì?", "To change something into digital data (số hóa)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["code table", "/kəʊd ˈteɪbl/", "bảng mã"], ["digitise", "/ˈdɪdʒɪtaɪz/", "số hóa"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "ASCII",
          hang: [
            { dap: "DATA", vt: 1, goiY: { vi: "Thông tin đã được đưa vào máy tính để máy tính nhận biết và xử lí được gọi là …", en: "Information that has been put into a computer so that it can be processed is called …" } },
            { dap: "STORAGE", vt: 0, goiY: { vi: "Byte, KB, MB, GB là các đơn vị … dữ liệu.", en: "Byte, KB, MB and GB are units of data …" } },
            { dap: "COMPUTER", vt: 0, goiY: { vi: "Máy xử lí thông tin tự động bằng các dãy bit.", en: "A machine that processes information automatically as sequences of bits." } },
            { dap: "BINARY", vt: 1, goiY: { vi: "Hệ đếm chỉ dùng hai chữ số 0 và 1 gọi là hệ …", en: "The number system that uses only the digits 0 and 1 is the … system." } },
            { dap: "DIGITAL", vt: 1, goiY: { vi: "Thẻ nhớ, máy tính xách tay, bộ thu phát wifi là các thiết bị …", en: "Memory cards, laptops and Wi-Fi routers are … devices." } }
          ],
          loiKet: { vi: "ASCII – bảng mã chuẩn của Mỹ để trao đổi thông tin! Hôm nay ta tìm hiểu cách máy tính mã hóa chữ.", en: "ASCII – the American Standard Code for Information Interchange! Today we learn how a computer encodes letters." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lessons 1 and 2.", "Các hàng ngang là từ của Bài 1 và Bài 2."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "B-I-N-A-R-Y…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "ASCII /ˈæski/ – a code table for characters (bảng mã kí tự)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn từ vựng Bài 1–2 và dẫn vào bài: từ khóa ASCII (đọc là /ˈæski/). Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts.", "Bài học gồm hai phần."],
        ["Part one: classifying and representing information in a computer. Part two: representing text data.", "Phần 1: phân loại và biểu diễn thông tin trong máy tính. Phần 2: biểu diễn dữ liệu văn bản."]
      ],
      tu: [["classify", "/ˈklæsɪfaɪ/", "phân loại"], ["represent", "/ˌreprɪˈzent/", "biểu diễn"]]
    },

    /* ===== 4. Biểu diễn thông tin ===== */
    {
      ppt: 4, tieu: { vi: "Biểu diễn thông tin trong máy tính", en: "Representing information in a computer" },
      giang: [
        ["“Hello” is information in text form. Inside the computer, it becomes binary data: 0s and 1s.", "“Hello” là thông tin dạng văn bản. Trong máy tính, nó trở thành dữ liệu nhị phân: các số 0 và 1."],
        ["Changing information into binary data is called encoding, or representing information.", "Việc mã hóa thông tin thành dữ liệu nhị phân gọi là biểu diễn thông tin."],
        ["It is the first step to put information into a computer.", "Đó là bước đầu để đưa thông tin vào máy tính."]
      ],
      hoiGV: [
        ["What is “Hello”: information or data?", "“Hello” là thông tin hay dữ liệu?", "Information in text form (thông tin dạng văn bản)."],
        ["What do we call changing information into 0s and 1s?", "Việc đổi thông tin thành dãy 0 và 1 gọi là gì?", "Encoding / representing information (mã hóa, biểu diễn thông tin)."]
      ],
      tu: [["encode", "/ɪnˈkəʊd/", "mã hóa"], ["representation", "/ˌreprɪzenˈteɪʃn/", "sự biểu diễn"], ["binary data", "/ˈbaɪnəri ˈdeɪtə/", "dữ liệu nhị phân"]],
      meo: "Dãy 1001110100101 trên slide chỉ là minh họa. Thực tế “Hello” có 5 kí tự, mỗi kí tự 8 bit → 40 bit: H = 01001000, e = 01100101, l = 01101100, o = 01101111 (ô Python sau slide 12 in được)."
    },

    /* ===== 5. Phân loại dữ liệu ===== */
    {
      ppt: 5, tieu: { vi: "Phân loại dữ liệu", en: "Classifying data" },
      giang: [
        ["In school Informatics, data is divided into four types: text, number, logic and multimedia.", "Trong tin học phổ thông, dữ liệu chia thành bốn kiểu: văn bản, số, lôgic và đa phương tiện."],
        ["Text: characters and lines of text. Numbers: like 1, 2, 3. Logic: true or false. Multimedia: sound and images.", "Văn bản: kí tự, dòng chữ. Số: như 1, 2, 3. Lôgic: đúng hoặc sai. Đa phương tiện: âm thanh, hình ảnh."]
      ],
      hoiGV: [
        ["What are the four data types?", "Bốn kiểu dữ liệu là gì?", "Text, number, logic, multimedia (văn bản, số, lôgic, đa phương tiện)."],
        ["A song is which type?", "Một bài hát thuộc kiểu nào?", "Multimedia – sound (đa phương tiện – âm thanh)."]
      ],
      tu: [["number", "/ˈnʌmbə(r)/", "số"], ["logic", "/ˈlɒdʒɪk/", "lôgic"], ["multimedia", "/ˌmʌltiˈmiːdiə/", "đa phương tiện"], ["character", "/ˈkærəktə(r)/", "kí tự"]],
      meo: "Sơ đồ đúng Hình 3.2 SGK tr. 16. Có thể cho học sinh làm Hoạt động 1 (thẻ căn cước) trước: ảnh = hình ảnh; họ tên, quê quán = văn bản; ngày sinh có thể tính tuổi."
    },

    /* ===== 6. Xử lí theo kiểu ===== */
    {
      ppt: 6, tieu: { vi: "Mỗi kiểu dữ liệu có cách xử lí riêng", en: "Each data type has its own operations" },
      giang: [
        ["Why do we classify data? Because each type has its own operations.", "Vì sao phải phân loại dữ liệu? Vì mỗi kiểu có cách xử lí riêng."],
        ["Numbers: we calculate, 2 + 3 = 5. Text: we split and join, “Lop ” + “10A” gives “Lop 10A”. We can also compare: 2 > 3 is false, 2 < 3 is true.", "Số: tính toán, 2 + 3 = 5. Văn bản: tách ghép, “Lop ” + “10A” được “Lop 10A”. Ta cũng so sánh: 2 > 3 sai, 2 < 3 đúng."],
        ["The results true and false are logic data.", "Kết quả đúng, sai là dữ liệu lôgic."]
      ],
      hoiGV: [
        ["What do we do with numbers? And with text?", "Với số ta làm gì? Còn với văn bản?", "Numbers: calculate, compare; text: split, join, compare (số: tính, so sánh; văn bản: tách, ghép, so sánh)."],
        ["What is the result of 5 > 2?", "5 > 2 cho kết quả gì?", "True (đúng) – a logic value."]
      ],
      tu: [["calculate", "/ˈkælkjuleɪt/", "tính toán"], ["join", "/dʒɔɪn/", "ghép"], ["split", "/splɪt/", "tách"], ["compare", "/kəmˈpeə(r)/", "so sánh"]],
      meo: "Đã sửa trên trang web: “Lop” + “10A” → “Lop ” + “10A” (thêm dấu cách trong nháy), vì ghép xâu không tự thêm dấu cách: “Lop” + “10A” sẽ ra “Lop10A”, không phải “Lop 10A”. Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: thử ngay – kiểu dữ liệu trong Python ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: máy tính xử lí theo kiểu dữ liệu", en: "Try it: the computer works by data type" },
      khoi: [
        { p: { vi: "Ô trái: các phép xử lí trên slide. Ô phải: type() cho biết kiểu dữ liệu (int: số nguyên, float: số thực, str: văn bản/xâu, bool: lôgic).", en: "Left cell: the operations on the slide. Right cell: type() shows the data type (int: integer, float: real number, str: text/string, bool: logic)." } },
        { cot: [
          [{ py: "print(2 + 3)\nprint(\"Lop \" + \"10A\")\nprint(\"Lop\" + \"10A\")\nprint(2 > 3)\nprint(2 < 3)" }],
          [{ py: "print(type(5))\nprint(type(8.5))\nprint(type(\"Lop 10A\"))\nprint(type(2 < 3))\nprint(\"2\" + \"3\", 2 + 3)" }]
        ] },
        { ghiNho: [
          { vi: "Phân loại dữ liệu để có cách biểu diễn và xử lí phù hợp: số thì tính toán, văn bản thì tách ghép, so sánh; kết quả so sánh là dữ liệu lôgic (đúng/sai).", en: "We classify data to represent and process it properly: numbers are calculated, text is split, joined and compared; comparisons give logic data (True/False)." }
        ] }
      ],
      giang: [
        ["Run both cells. Look: “2” plus “3” gives 23, but 2 plus 3 gives 5.", "Chạy hai ô. Xem: “2” + “3” được 23, còn 2 + 3 được 5."],
        ["The same symbol + does different jobs for different data types.", "Cùng dấu + nhưng làm việc khác nhau với các kiểu dữ liệu khác nhau."]
      ],
      hoiGV: [
        ["Why does \"2\" + \"3\" give 23?", "Vì sao \"2\" + \"3\" ra 23?", "They are text, so + joins them (là văn bản nên + là ghép)."],
        ["What type is 8.5?", "8.5 thuộc kiểu gì?", "float – a real number (số thực)."]
      ],
      tu: [["integer", "/ˈɪntɪdʒə(r)/", "số nguyên"], ["real number", "/ˈriːəl ˈnʌmbə(r)/", "số thực"], ["string", "/strɪŋ/", "xâu kí tự"]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Học sinh chưa học Python (Bài 16 mới học): chỉ cần đọc kết quả. Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ===== 7. Câu hỏi ===== */
    {
      ppt: 7, tieu: { vi: "Câu hỏi: số căn cước; số thực", en: "Questions: ID number; real numbers" },
      giang: [
        ["Question 1: is the citizen ID number a number or text?", "Câu 1: số căn cước công dân có kiểu số hay kiểu văn bản?"],
        ["Think: do we add or multiply ID numbers? No. We use them to search and compare. And an ID number starts with 0s, like 001…", "Suy nghĩ: ta có cộng, nhân các số căn cước không? Không. Ta dùng để tìm kiếm, so sánh. Và số căn cước bắt đầu bằng các chữ số 0, như 001…"],
        ["Question 2: real numbers have a decimal part. A mark sheet has real numbers, like 8.5.", "Câu 2: số thực có phần thập phân. Bảng điểm học sinh có số thực, như 8,5."]
      ],
      hoiGV: [
        ["Do we calculate with ID numbers?", "Ta có tính toán với số căn cước không?", "No, we only search and compare (không, chỉ tìm kiếm, so sánh)."],
        ["Give another record with real numbers.", "Cho thêm một loại hồ sơ có số thực.", "A health record: height 1.65 m, weight 52.5 kg (hồ sơ sức khỏe)."]
      ],
      tu: [["citizen ID number", "/ˈsɪtɪzn ˌaɪ ˈdiː ˈnʌmbə(r)/", "số căn cước công dân"], ["decimal part", "/ˈdesɪml pɑːt/", "phần thập phân"], ["record", "/ˈrekɔːd/", "hồ sơ"]],
      meo: "Góp ý nội dung (chưa sửa slide vì SGK không ghi đáp án): slide trả lời “Số căn cước công dân thường là kiểu số”, nhưng theo cách SGK phân loại (số thì tính toán; văn bản thì tách ghép, so sánh, tìm kiếm) thì số căn cước nên là KIỂU VĂN BẢN: là dãy chữ số dùng để nhận diện, tra cứu, không cộng trừ nhân chia, và có chữ số 0 ở đầu (001…) – nếu lưu kiểu số sẽ mất các số 0 này (ô Python ở phần kiểm tra nhanh ngay sau minh họa). Thầy cân nhắc sửa đáp án trong PowerPoint."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Kiểm tra nhanh 1: kiểu dữ liệu", en: "Quick check 1: data types" },
      khoi: [
        { py: "so_cccd = \"001000456789\"\nprint(so_cccd)          # kiểu văn bản: giữ nguyên số 0 ở đầu\nprint(int(so_cccd))     # đổi sang kiểu số: mất các số 0 ở đầu" },
        { hoi: {
          cau: { vi: "Điểm trung bình môn 8,5 nên lưu bằng kiểu dữ liệu nào?", en: "Which data type should we use for an average mark of 8.5?" },
          chon: [{ vi: "Số thực", en: "Real number" }, { vi: "Lôgic", en: "Logic" }, { vi: "Âm thanh", en: "Sound" }, { vi: "Hình ảnh", en: "Image" }],
          dung: 0,
          giai: { vi: "8,5 có phần thập phân nên là số thực.", en: "8.5 has a decimal part, so it is a real number." }
        } },
        { hoi: {
          cau: { vi: "Kết quả của phép so sánh 7 < 4 thuộc kiểu dữ liệu nào?", en: "What data type is the result of 7 < 4?" },
          chon: [{ vi: "Số", en: "Number" }, { vi: "Văn bản", en: "Text" }, { vi: "Lôgic", en: "Logic" }, { vi: "Đa phương tiện", en: "Multimedia" }],
          dung: 2,
          giai: { vi: "Kết quả là sai (False) – dữ liệu lôgic.", en: "The result is False – logic data." }
        } }
      ],
      giang: [
        ["Run the cell. As text, the ID number keeps its 0s. As a number, the 0s are lost.", "Chạy ô. Ở kiểu văn bản, số căn cước giữ các chữ số 0. Ở kiểu số, các số 0 bị mất."],
        ["Then choose the correct answers.", "Sau đó chọn đáp án đúng."]
      ],
      hoiGV: [["So, is the ID number better stored as a number or as text?", "Vậy số căn cước nên lưu kiểu số hay văn bản?", "As text (kiểu văn bản)."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 8. Chuyển sang phần 2 ===== */
    {
      ppt: 8, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: representing text data.", "Bây giờ chúng ta chuyển sang phần 2: biểu diễn dữ liệu văn bản."]]
    },

    /* ===== 9. Kí tự thành dãy bit ===== */
    {
      ppt: 9, tieu: { vi: "Dữ liệu văn bản được biểu diễn như thế nào?", en: "How is text data represented?" },
      giang: [
        ["Each character is represented by a sequence of bits. A is 0100 0001, B is 0100 0010.", "Mỗi kí tự được biểu diễn bằng một dãy bit. A là 0100 0001, B là 0100 0010."],
        ["So the word CAFE is four groups of 8 bits.", "Vậy từ CAFE là bốn nhóm 8 bit."],
        ["The rule that gives each character a code is called a code table.", "Quy định gán mã cho mỗi kí tự gọi là bảng mã."]
      ],
      hoiGV: [
        ["What is the code of E?", "Mã của chữ E là gì?", "0100 0101"],
        ["Look at A, B, C: what changes in the bits?", "Nhìn A, B, C: các bit thay đổi thế nào?", "The last bits count up by 1 (các bit cuối tăng dần 1 đơn vị)."]
      ],
      tu: [["bit sequence", "/bɪt ˈsiːkwəns/", "dãy bit"], ["code", "/kəʊd/", "mã"]]
    },

    /* ===== 10. Số bit – số kí tự ===== */
    {
      ppt: 10, tieu: { vi: "Số bit và số kí tự mã hóa được", en: "Number of bits and number of characters" },
      giang: [
        ["With 2 bits we have 4 codes: 00, 01, 10, 11. With 3 bits, 8 codes.", "Với 2 bit có 4 mã: 00, 01, 10, 11. Với 3 bit có 8 mã."],
        ["In general, with n bits we can encode 2 to the power of n characters.", "Tổng quát, với n bit mã hóa được 2 mũ n kí tự."],
        ["7 bits give 128 characters, 8 bits give 256, 16 bits give 65 536.", "7 bit cho 128 kí tự, 8 bit cho 256, 16 bit cho 65 536."]
      ],
      hoiGV: [
        ["How many characters can 5 bits encode?", "5 bit mã hóa được bao nhiêu kí tự?", "2⁵ = 32."],
        ["What is 2 to the power of 24?", "2 mũ 24 bằng bao nhiêu?", "16 777 216."]
      ],
      tu: [["to the power of", "/tə ðə ˈpaʊər əv/", "mũ, lũy thừa"], ["encode", "/ɪnˈkəʊd/", "mã hóa"]],
      meo: "Slide để trống số kí tự của 3 byte và 4 byte: 2²⁴ = 16 777 216; 2³² = 4 294 967 296 (ô Python ngay sau tính được). Bảng này là phần thêm của thầy, giúp học sinh hiểu vì sao ASCII 7 bit chỉ có 128 kí tự."
    },

    /* ---- Thêm: thử ngay – 2 mũ n ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Thử ngay: n bit mã hóa được bao nhiêu kí tự?", en: "Try it: how many characters can n bits encode?" },
      khoi: [
        { py: "for n in [2, 3, 4, 7, 8, 16, 24, 32]:\n    print(n, \"bit ->\", 2**n, \"kí tự\")" },
        { ghiNho: [
          { vi: "Với n bit mã hóa được 2ⁿ kí tự khác nhau.", en: "With n bits we can encode 2ⁿ different characters." }
        ] }
      ],
      giang: [["Run the cell and fill in the empty cells of the table on the slide: 3 bytes and 4 bytes.", "Chạy ô và điền các ô còn trống của bảng trên slide: 3 byte và 4 byte."]],
      hoiGV: [["How many bits do we need for 1000 characters?", "Cần bao nhiêu bit để mã hóa 1000 kí tự?", "10 bits, because 2¹⁰ = 1024 ≥ 1000 (10 bit)."]],
      lenh: [["Click Run.", "Bấm Chạy."]]
    },

    /* ===== 11. ASCII 7 bit và mở rộng ===== */
    {
      ppt: 11, tieu: { vi: "Bảng mã ASCII", en: "The ASCII table" },
      giang: [
        ["ASCII means American Standard Code for Information Interchange.", "ASCII là bảng mã chuẩn của Mỹ để trao đổi thông tin."],
        ["At first, ASCII used 7 bits, so it had only 128 characters – enough for English only.", "Ban đầu ASCII dùng 7 bit nên chỉ có 128 kí tự – chỉ đủ cho tiếng Anh."],
        ["Then it was extended to 8 bits: 256 characters. The 128 new positions are the extended part, which countries can use for their own characters.", "Sau đó mở rộng thành 8 bit: 256 kí tự. 128 vị trí thêm vào là phần mở rộng, các quốc gia dùng cho kí tự riêng."]
      ],
      hoiGV: [
        ["How many characters does 7-bit ASCII have?", "ASCII 7 bit có bao nhiêu kí tự?", "128 (2⁷)."],
        ["And extended ASCII?", "Còn ASCII mở rộng?", "256 (2⁸)."]
      ],
      tu: [["ASCII", "/ˈæski/", "bảng mã ASCII"], ["extended", "/ɪkˈstendɪd/", "mở rộng"], ["position", "/pəˈzɪʃn/", "vị trí"]]
    },

    /* ===== 12. Tra bảng mã ===== */
    {
      ppt: 12, tieu: { vi: "Tra cứu bảng mã ASCII mở rộng", en: "Looking up the extended ASCII table" },
      giang: [
        ["To find the binary code of a character, join the 4 bits of its row with the 4 bits of its column.", "Muốn lấy mã nhị phân của một kí tự, ghép 4 bit ở chỉ số hàng với 4 bit ở chỉ số cột."],
        ["A is in row 0100 and column 0001, so A = 01000001. Its number is 65.", "A ở hàng 0100, cột 0001 nên A = 01000001. Số thứ tự là 65."]
      ],
      hoiGV: [
        ["Which row and column is the letter B in?", "Chữ B ở hàng nào, cột nào?", "Row 0100, column 0010 → 01000010 = 66."],
        ["What is the code of the small letter a?", "Mã của chữ a thường là gì?", "01100001 = 97."]
      ],
      lenh: [["Open the appendix on page 165.", "Các em mở phụ lục trang 165."]],
      tu: [["row", "/rəʊ/", "hàng"], ["column", "/ˈkɒləm/", "cột"], ["appendix", "/əˈpendɪks/", "phụ lục"], ["look up", "/lʊk ʌp/", "tra cứu"]],
      meo: "Bảng phụ lục SGK tr. 165. Cho học sinh tự tra mã của S, G, K (Câu hỏi 1 tr. 18) trước khi xem đáp án ở slide 18."
    },

    /* ---- Thêm: thử ngay – ord, chr ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: tra mã ASCII bằng Python", en: "Try it: look up ASCII codes with Python" },
      khoi: [
        { p: { vi: "ord(kí tự) cho số thứ tự (mã thập phân); chr(số) cho kí tự. Gõ vài chữ vào ô “Dữ liệu vào” rồi bấm Chạy.", en: "ord(character) gives the decimal code; chr(number) gives the character. Type some letters in the input box and click Run." } },
        { cot: [
          [{ py: "tu = input(\"Nhập các kí tự: \")\nfor c in tu:\n    print(c, ord(c), format(ord(c), \"08b\"))", vao: "SGK" }],
          [{ py: "print(chr(65), chr(66), chr(97))\nprint(ord(\" \"), ord(\"0\"))\nfor so in range(65, 91):\n    print(chr(so), end=\" \")" }]
        ] }
      ],
      giang: [
        ["Run the left cell with S, G, K. Check your answers: 83, 71 and 75.", "Chạy ô trái với S, G, K. Kiểm tra đáp án: 83, 71 và 75."],
        ["The right cell prints the letters A to Z from their codes 65 to 90.", "Ô phải in các chữ A đến Z từ mã 65 đến 90."]
      ],
      hoiGV: [
        ["What is ord(\"a\") − ord(\"A\")?", "ord(\"a\") − ord(\"A\") bằng bao nhiêu?", "32 (97 − 65)."],
        ["What is the code of the space character?", "Dấu cách có mã bao nhiêu?", "32."]
      ],
      tu: [["decimal", "/ˈdesɪml/", "thập phân"], ["space", "/speɪs/", "dấu cách"]],
      lenh: [["Type your initials and click Run.", "Gõ chữ cái đầu tên em rồi bấm Chạy."]],
      meo: "Bài 21 (lệnh while) sẽ dùng lại chr(65)… để in A đến Z – có thể nhắc học sinh ghi nhớ."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2: bảng mã ASCII", en: "Quick check 2: the ASCII table" },
      khoi: [
        { hoi: {
          cau: { vi: "Bảng mã ASCII mở rộng dùng bao nhiêu bit để biểu diễn một kí tự?", en: "How many bits does extended ASCII use for one character?" },
          chon: [{ vi: "7 bit", en: "7 bits" }, { vi: "8 bit", en: "8 bits" }, { vi: "16 bit", en: "16 bits" }, { vi: "32 bit", en: "32 bits" }],
          dung: 1,
          giai: { vi: "ASCII mở rộng dùng 8 bit, mã hóa 256 kí tự.", en: "Extended ASCII uses 8 bits and encodes 256 characters." }
        } },
        { hoi: {
          cau: { vi: "Kí tự “C” có số thứ tự 67. Mã nhị phân của nó là gì?", en: "The character “C” has the number 67. What is its binary code?" },
          chon: [{ vi: "01000001", en: "01000001" }, { vi: "01000011", en: "01000011" }, { vi: "01100011", en: "01100011" }, { vi: "00100011", en: "00100011" }],
          dung: 1,
          giai: { vi: "67 = 64 + 2 + 1 → 0100 0011.", en: "67 = 64 + 2 + 1 → 0100 0011." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 13. Unicode ===== */
    {
      ppt: 13, tieu: { vi: "Bảng mã Unicode", en: "The Unicode table" },
      giang: [
        ["Vietnamese has 134 extra characters, like ă, ê, ơ, đ and the letters with tone marks. The extended part of ASCII has only 128 positions.", "Tiếng Việt có thêm 134 kí tự như ă, ê, ơ, đ và các chữ có dấu thanh. Phần mở rộng của ASCII chỉ có 128 vị trí."],
        ["Chinese and Japanese have tens of thousands of characters.", "Tiếng Trung, tiếng Nhật có tới vài chục nghìn kí tự."],
        ["So people built Unicode: one code table for all countries. It uses more than 8 bits and can encode hundreds of thousands of characters.", "Vì thế người ta xây dựng Unicode: bảng mã chung cho mọi quốc gia, dùng nhiều hơn 8 bit, mã hóa được hàng trăm nghìn kí tự."]
      ],
      hoiGV: [
        ["Why is ASCII not enough for Vietnamese?", "Vì sao ASCII không đủ cho tiếng Việt?", "134 Vietnamese characters, but only 128 extra positions (134 kí tự, chỉ có 128 vị trí)."],
        ["What does Unicode let us make?", "Unicode cho phép tạo ra gì?", "Multilingual applications, e.g. web browsers (ứng dụng đa ngôn ngữ)."]
      ],
      tu: [["Unicode", "/ˈjuːnɪkəʊd/", "bảng mã Unicode"], ["multilingual", "/ˌmʌltiˈlɪŋɡwəl/", "đa ngôn ngữ"], ["tone mark", "/təʊn mɑːk/", "dấu thanh"]],
      meo: "Đã sửa trên trang web (slide 13, 14, 15): tiêu đề “… và Tiếng Việt trong Unicode” → “… và tiếng Việt trong Unicode” (viết thường giữa câu như SGK). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 14. UTF-8, UTF-16, UTF-32 ===== */
    {
      ppt: 14, tieu: { vi: "Các cách mã hóa Unicode: UTF-8, UTF-16, UTF-32", en: "Unicode encodings: UTF-8, UTF-16, UTF-32" },
      giang: [
        ["Unicode characters can be stored in different ways.", "Kí tự Unicode có thể được lưu theo nhiều cách."],
        ["UTF-32 uses 4 bytes for every character. UTF-16 uses 2 bytes.", "UTF-32 dùng 4 byte cho mọi kí tự. UTF-16 dùng 2 byte."],
        ["UTF-8 uses 1 to 4 bytes: 1 byte for English letters, more bytes for other characters. A is just 01000001.", "UTF-8 dùng từ 1 đến 4 byte: 1 byte cho chữ tiếng Anh, nhiều byte hơn cho kí tự khác. A chỉ là 01000001."]
      ],
      hoiGV: [
        ["How many bytes does UTF-32 use for A?", "UTF-32 dùng bao nhiêu byte cho chữ A?", "4 bytes."],
        ["Which encoding saves the most space for English text?", "Cách mã hóa nào tiết kiệm chỗ nhất cho văn bản tiếng Anh?", "UTF-8 – 1 byte per letter (mỗi chữ 1 byte)."]
      ],
      tu: [["encoding", "/ɪnˈkəʊdɪŋ/", "cách mã hóa"], ["supplementary", "/ˌsʌplɪˈmentri/", "bổ sung"]],
      meo: "Phần UTF-16/UTF-32 là mở rộng ngoài SGK. Ghi chú: UTF-16 thực ra dùng 2 byte cho phần lớn kí tự và 4 byte cho kí tự bổ sung (như emoji); slide ghi “2 byte : 65536 kí tự” là cách nói đơn giản. Năm 2001 Việt Nam ban hành TCVN 6909:2001 (16 bit, mỗi kí tự 2 byte); năm 2017 quy định bắt buộc dùng UTF-8 (SGK tr. 18)."
    },

    /* ===== 15. Tiếng Việt trong UTF-8 ===== */
    {
      ppt: 15, tieu: { vi: "Tiếng Việt trong Unicode (UTF-8)", en: "Vietnamese in Unicode (UTF-8)" },
      giang: [
        ["In UTF-8, Latin letters without marks use 1 byte. Vowels with marks and đ, Đ use 2 or 3 bytes.", "Trong UTF-8, chữ Latinh không dấu dùng 1 byte. Nguyên âm có dấu và đ, Đ dùng 2 hoặc 3 byte."],
        ["Example: the word “cảng”. c, n and g use 1 byte each. The letter ả uses 3 bytes.", "Ví dụ: chữ “cảng”. c, n, g mỗi chữ 1 byte. Chữ ả dùng 3 byte."],
        ["So “cảng” has 4 characters but 6 bytes.", "Vậy “cảng” có 4 kí tự nhưng 6 byte."]
      ],
      hoiGV: [
        ["How many bytes is the letter c?", "Chữ c dùng bao nhiêu byte?", "1 byte."],
        ["How many bytes is the word “cảng” in UTF-8?", "Chữ “cảng” trong UTF-8 dùng bao nhiêu byte?", "6 bytes (1 + 3 + 1 + 1)."]
      ],
      tu: [["vowel", "/ˈvaʊəl/", "nguyên âm"], ["mark", "/mɑːk/", "dấu"], ["byte", "/baɪt/", "byte"]],
      meo: "Đã sửa trên trang web: mã UTF-8 của “ả” trên slide (00011110 01000011) sai – đúng là 3 byte 11100001 10111010 10100011 (U+1EA3); dòng “cảng = …” sửa tương ứng thành 01100011 11100001 10111010 10100011 01101110 01100111 (đã kiểm bằng Python). Thầy nên sửa cả trong tệp PowerPoint gốc. Lưu ý SGK tr. 18 (và dòng “2 byte : mã hóa các nguyên âm có dấu và chữ đ Đ” trên slide) nói chưa chính xác: chỉ 22 chữ thường có dấu dùng 2 byte (à á â ã è é ê ì í ò ó ô õ ù ú ý ă đ ĩ ũ ơ ư), 45 chữ còn lại dùng 3 byte (ả, ạ, ấ, ầ, ế, ộ, ự…). Tóm lại mỗi kí tự tiếng Việt dùng từ 1 đến 3 byte (đáp án D Câu hỏi 2 tr. 18). Ô Python sau slide 16 cho học sinh tự kiểm tra."
    },

    /* ===== 16. Số hóa văn bản ===== */
    {
      ppt: 16, tieu: { vi: "Số hóa văn bản", en: "Digitising text" },
      giang: [
        ["Digitising text means turning text into digital data, stored as a text file.", "Số hóa văn bản là chuyển văn bản thành dữ liệu số, lưu thành tệp văn bản."],
        ["We use word processors such as Microsoft Word or Writer.", "Ta dùng các phần mềm soạn thảo văn bản như Microsoft Word hay Writer."],
        ["Today we can also use speech recognition: we just speak, and the computer types the text.", "Ngày nay còn có thể nhập văn bản bằng nhận dạng tiếng nói: chỉ cần đọc, máy tính tự tạo văn bản."]
      ],
      hoiGV: [
        ["Name two word processors.", "Kể tên hai phần mềm soạn thảo văn bản.", "Microsoft Word, Writer, Google Docs…"],
        ["How can we type Vietnamese text without a keyboard?", "Làm sao nhập văn bản tiếng Việt mà không cần bàn phím?", "Speech recognition (nhận dạng tiếng nói)."]
      ],
      tu: [["word processor", "/ˈwɜːd ˌprəʊsesə(r)/", "phần mềm soạn thảo văn bản"], ["speech recognition", "/spiːtʃ ˌrekəɡˈnɪʃn/", "nhận dạng tiếng nói"], ["text file", "/tekst faɪl/", "tệp văn bản"]],
      meo: "SGK tr. 18 có nhắc nhập văn bản bằng nhận dạng tiếng nói – có thể minh họa ngay bằng nút 🎤 trên trang này hoặc tính năng đọc chính tả của điện thoại."
    },

    /* ---- Thêm: thử ngay – UTF-8 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: một chữ tiếng Việt chiếm mấy byte?", en: "Try it: how many bytes is a Vietnamese letter?" },
      khoi: [
        { p: { vi: "Gõ một từ hoặc một câu tiếng Việt vào ô “Dữ liệu vào” rồi bấm Chạy: máy in số byte UTF-8 và dãy bit của từng kí tự.", en: "Type a Vietnamese word or sentence in the input box and click Run: the computer prints the UTF-8 bytes and bits of each character." } },
        { py: "tu = input(\"Nhập văn bản: \")\nfor c in tu:\n    b = c.encode(\"utf-8\")\n    print(c, len(b), \"byte:\", \" \".join(format(x, \"08b\") for x in b))\nprint(\"Số kí tự:\", len(tu))\nprint(\"Số byte UTF-8:\", len(tu.encode(\"utf-8\")))", vao: "cảng" },
        { ghiNho: [
          { vi: "Bảng mã ASCII mở rộng dùng 8 bit cho một kí tự. Unicode là bảng mã hợp nhất quốc tế; mỗi kí tự Unicode có thể được mã hóa bởi nhiều byte (UTF-8: tiếng Việt dùng 1 đến 3 byte).", en: "Extended ASCII uses 8 bits per character. Unicode is the international unified code table; one Unicode character can take several bytes (UTF-8: Vietnamese letters use 1 to 3 bytes)." }
        ] }
      ],
      giang: [
        ["Run the cell with “cảng”: 4 characters, 6 bytes.", "Chạy ô với “cảng”: 4 kí tự, 6 byte."],
        ["Now try “Việt Nam” and your full name.", "Bây giờ thử “Việt Nam” và họ tên của em."]
      ],
      hoiGV: [
        ["How many bytes is “Việt Nam”?", "“Việt Nam” chiếm bao nhiêu byte?", "10 bytes: 8 characters, ệ takes 3 bytes."],
        ["Which letters use 2 bytes, and which use 3?", "Chữ nào dùng 2 byte, chữ nào dùng 3 byte?", "e.g. á, ơ, đ: 2 bytes; ả, ạ, ệ: 3 bytes."]
      ],
      lenh: [["Type your full name and click Run.", "Gõ họ tên em rồi bấm Chạy."]],
      meo: "Nếu chữ gõ ra là dạng tổ hợp (một số bộ gõ dùng dấu tổ hợp), máy sẽ đếm dấu thành kí tự riêng – khi đó chọn bảng mã “Unicode dựng sẵn” trong UniKey."
    },

    /* ===== 17. Ghi nhớ ===== */
    {
      ppt: 17, tieu: { vi: "Ghi nhớ: ASCII và Unicode", en: "Remember: ASCII and Unicode" },
      giang: [
        ["Let's read the key points together.", "Chúng ta cùng đọc phần ghi nhớ."],
        ["Extended ASCII uses 8 bits for one character. Unicode is the international unified code table; it lets us make multilingual applications. One Unicode character can take several bytes.", "ASCII mở rộng dùng 8 bit cho một kí tự. Unicode là bảng mã hợp nhất quốc tế, cho phép tạo ứng dụng đa ngôn ngữ. Mỗi kí tự Unicode có thể được mã hóa bởi nhiều byte."]
      ],
      lenh: [["Read it aloud together.", "Cả lớp cùng đọc to."]],
      tu: [["unified", "/ˈjuːnɪfaɪd/", "hợp nhất"], ["international", "/ˌɪntəˈnæʃnəl/", "quốc tế"]],
      meo: "Khung ghi nhớ SGK tr. 18 (ảnh chụp từ sách)."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3: Unicode", en: "Quick check 3: Unicode" },
      khoi: [
        { hoi: {
          cau: { vi: "Trong bảng mã Unicode, mỗi kí tự tiếng Việt theo UTF-8 được biểu diễn bởi bao nhiêu byte?", en: "In Unicode (UTF-8), how many bytes represent one Vietnamese character?" },
          chon: [{ vi: "1 byte", en: "1 byte" }, { vi: "2 byte", en: "2 bytes" }, { vi: "4 byte", en: "4 bytes" }, { vi: "Từ 1 đến 3 byte", en: "From 1 to 3 bytes" }],
          dung: 3,
          giai: { vi: "Câu hỏi 2 SGK tr. 18: đáp án D. Chữ không dấu 1 byte; chữ có dấu, đ, Đ 2 hoặc 3 byte.", en: "Textbook Question 2, page 18: answer D. Letters without marks: 1 byte; letters with marks and đ, Đ: 2 or 3 bytes." }
        } },
        { hoi: {
          cau: { vi: "Vì sao cần xây dựng bảng mã Unicode?", en: "Why did people build Unicode?" },
          chon: [{ vi: "Vì thiết bị lưu trữ ngày càng rẻ", en: "Because storage is getting cheaper" }, { vi: "Dùng một bảng mã chung cho mọi quốc gia, giải quyết thiếu vị trí, dùng nhiều ngôn ngữ cùng lúc", en: "One code table for all countries: it solves the lack of positions and lets us use many languages at once" }, { vi: "Chỉ dùng cho chữ tượng hình", en: "Only for pictographic characters" }, { vi: "Để thay thế số nhị phân", en: "To replace binary numbers" }],
          dung: 1,
          giai: { vi: "Luyện tập 2 SGK tr. 19: đáp án C.", en: "Textbook Exercise 2, page 19: answer C." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 18. Câu hỏi S, G, K ===== */
    {
      ppt: 18, tieu: { vi: "Câu hỏi: mã của S, G, K", en: "Question: the codes of S, G, K" },
      giang: [
        ["Question 1: find the binary and decimal codes of S, G and K.", "Câu 1: tìm mã nhị phân và mã thập phân của S, G, K."],
        ["S is 83, 0101 0011. G is 71, 0100 0111. K is 75, 0100 1011.", "S là 83, 0101 0011. G là 71, 0100 0111. K là 75, 0100 1011."],
        ["Question 2: in UTF-8, a Vietnamese character takes from 1 to 3 bytes – answer D.", "Câu 2: trong UTF-8, một kí tự tiếng Việt dùng từ 1 đến 3 byte – đáp án D."]
      ],
      hoiGV: [
        ["Which row is S in?", "S ở hàng nào?", "Row 0101, column 0011."],
        ["Did you get the same answers with Python?", "Kết quả có giống khi chạy Python không?", "Yes (có)."]
      ],
      tu: [["binary code", "/ˈbaɪnəri kəʊd/", "mã nhị phân"], ["decimal code", "/ˈdesɪml kəʊd/", "mã thập phân"]],
      meo: "Đáp án đúng với bảng phụ lục SGK tr. 165. Slide chưa có Câu hỏi 2 – thầy/cô hỏi miệng (đáp án D)."
    },

    /* ===== 19. Luyện tập 1 ===== */
    {
      ppt: 19, tieu: { vi: "Luyện tập 1: ghép thông tin với kiểu dữ liệu", en: "Exercise 1: match information with data types" },
      giang: [
        ["Exercise 1: match each piece of information with a data type.", "Bài 1: ghép mỗi thông tin với kiểu dữ liệu thích hợp."],
        ["Full name: text. Engine capacity: an integer number – we can compare and calculate with it.", "Họ và tên: văn bản. Dung tích xy-lanh: số nguyên – có thể so sánh, tính toán."],
        ["ID number, number plate, frame and engine numbers: text – we use them to search, not to calculate.", "Số căn cước, biển số xe, số khung, số máy: văn bản – dùng để tra cứu, không tính toán."]
      ],
      hoiGV: [
        ["Is the number plate a number or text?", "Biển số xe là kiểu số hay văn bản?", "Text – it has letters, like 59-B1 (văn bản, có cả chữ cái)."],
        ["Which data type is not used here?", "Kiểu dữ liệu nào không dùng đến?", "Sound (âm thanh)."]
      ],
      tu: [["number plate", "/ˈnʌmbə pleɪt/", "biển số xe"], ["engine capacity", "/ˈendʒɪn kəˈpæsəti/", "dung tích xy-lanh"], ["full name", "/fʊl neɪm/", "họ và tên"]],
      meo: "Đề trên slide (Giấy chứng nhận sở hữu xe máy) là của bản SGK cũ. SGK hiện hành tr. 19 dùng Giấy phép lái xe: Ảnh → Hình ảnh; Số (giấy phép), Họ tên, Quốc tịch, Nơi cư trú → Văn bản; Ngày sinh → Số (có thể tính tuổi) hoặc văn bản; Âm thanh: không có thông tin nào. Nếu học sinh dùng SGK mới, thầy/cô chữa thêm đề này."
    },

    /* ===== 20. Luyện tập 2 ===== */
    {
      ppt: 20, tieu: { vi: "Luyện tập 2: Vì sao cần Unicode?", en: "Exercise 2: Why do we need Unicode?" },
      giang: [
        ["Exercise 2: why do we need Unicode?", "Bài 2: vì sao cần có Unicode?"],
        ["The answer is C: one code table for all countries. It solves the lack of positions and lets us use many languages at the same time.", "Đáp án C: một bảng mã chung cho mọi quốc gia, giải quyết thiếu vị trí, đáp ứng nhu cầu dùng nhiều ngôn ngữ đồng thời."]
      ],
      hoiGV: [
        ["Why is A not the best answer?", "Vì sao A không phải đáp án tốt nhất?", "It is too general; C gives the real reasons (A chung chung, C nêu đúng lí do)."],
        ["Why is D not enough?", "Vì sao D chưa đủ?", "Unicode is for all countries, not only pictographic languages (Unicode dùng cho mọi quốc gia)."]
      ],
      tu: [["pictographic", "/ˌpɪktəˈɡræfɪk/", "tượng hình"], ["at the same time", "/ət ðə seɪm taɪm/", "đồng thời"]],
      meo: "Slide là ảnh chụp đề, chưa ghi đáp án: C (SGK tr. 19)."
    },

    /* ===== 21. Vận dụng 1 ===== */
    {
      ppt: 21, tieu: { vi: "Vận dụng 1: bảng mã VSCII (TCVN 5712:1993)", en: "Application 1: the VSCII table (TCVN 5712:1993)" },
      giang: [
        ["Application 1: Vietnam built VSCII, also called TCVN 5712:1993, based on ASCII.", "Vận dụng 1: Việt Nam xây dựng bảng mã VSCII, còn gọi là TCVN 5712:1993, dựa trên ASCII."],
        ["Does it have all Vietnamese characters? Does it keep 7-bit ASCII?", "Bảng mã có đủ kí tự tiếng Việt không? Có bảo toàn ASCII 7 bit không?"],
        ["Remember: 8 bits give only 256 codes. After the 128 ASCII characters, only 128 positions are left for 134 Vietnamese characters.", "Ghi nhớ: 8 bit chỉ có 256 mã. Sau 128 kí tự ASCII, chỉ còn 128 vị trí cho 134 kí tự tiếng Việt."]
      ],
      hoiGV: [
        ["Can 128 positions hold 134 characters?", "128 vị trí có chứa đủ 134 kí tự không?", "No (không)."],
        ["So what must the table give up?", "Vậy bảng mã phải bỏ bớt điều gì?", "Either some capital letters with marks, or some ASCII control codes (hoặc bớt chữ hoa có dấu, hoặc lấn vào mã điều khiển của ASCII)."]
      ],
      tu: [["standard", "/ˈstændəd/", "tiêu chuẩn"], ["keep", "/kiːp/", "giữ nguyên, bảo toàn"]],
      meo: "Góp ý nội dung (không sửa slide vì cần viết lại câu): đáp án trên slide “có đủ tất cả kí tự” và “bảo toàn ASCII 7 bit” không thể cùng đúng cho một bảng 8 bit (128 vị trí trống < 134 kí tự). TCVN 5712 có các bảng VN1, VN2, VN3: VN3 (TCVN3/ABC) giữ nguyên ASCII 7 bit nhưng thiếu chữ in hoa có dấu (phải dùng phông chữ hoa riêng như .VnTimeH); VN1 có đủ kí tự nhưng phải dùng một số vị trí mã điều khiển (0–31) của ASCII. Thầy cân nhắc chữa lại đáp án."
    },

    /* ===== 22. Vận dụng 2 ===== */
    {
      ppt: 22, tieu: { vi: "Vận dụng 2: bảng mã TCVN3", en: "Application 2: the TCVN3 table" },
      giang: [
        ["Application 2: UniKey and VietKey have many Vietnamese code tables. One of them is TCVN3.", "Vận dụng 2: UniKey và VietKey có nhiều bảng mã tiếng Việt, trong đó có TCVN3."],
        ["TCVN3, or ABC, is Vietnam's old standard. Fonts whose names start with .Vn, like .VnTime, use it.", "TCVN3 (hay ABC) là bảng mã tiêu chuẩn cũ của Việt Nam. Các phông có tên bắt đầu bằng .Vn như .VnTime dùng bảng mã này."],
        ["Today we use Unicode fonts like Times New Roman or Arial.", "Ngày nay ta dùng phông Unicode như Times New Roman, Arial."]
      ],
      hoiGV: [
        ["If a .Vn font shows strange letters, what should you do?", "Nếu phông .Vn hiện chữ lạ, em làm gì?", "Choose the TCVN3 table in UniKey, or convert the text to Unicode (chọn bảng mã TCVN3 hoặc chuyển mã sang Unicode)."],
        ["Name two fonts that support Vietnamese Unicode.", "Kể hai phông chữ hỗ trợ tiếng Việt Unicode.", "Times New Roman, Arial, Tahoma, Calibri…"]
      ],
      tu: [["font", "/fɒnt/", "phông chữ"], ["typing tool", "/ˈtaɪpɪŋ tuːl/", "bộ gõ"], ["convert", "/kənˈvɜːt/", "chuyển đổi"]],
      meo: "Đã sửa trên trang web: số thứ tự “1.” → “2.” (đây là Vận dụng 2). Thầy nên sửa cả trong tệp PowerPoint gốc. Đề trên slide (UniKey, VietKey, TCVN3) là của bản SGK cũ; SGK hiện hành tr. 19 Vận dụng 2 là tìm các phông chữ đã thiết kế cho tiếng Việt Unicode (Arial, Tahoma, Verdana, Calibri, Cambria, Segoe UI, Roboto…; phông thiếu dấu sẽ hiện ô vuông)."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "AI xử lí văn bản Unicode – dùng AI đúng cách", en: "AI works with Unicode text – use it wisely" },
      khoi: [
        { p: { vi: "Trợ lí AI đọc và viết văn bản dưới dạng mã Unicode, nên trả lời được bằng nhiều ngôn ngữ. Ví dụ câu hỏi (prompt):", en: "An AI assistant reads and writes text as Unicode codes, so it can answer in many languages. Example prompt:" } },
        { ma: "I am a Grade 10 student.\nMy Word file shows Vietnamese letters as strange symbols,\nfor example \"Vi?t Nam\" or boxes.\nGive me 3 possible reasons and how to check each one." },
        { ds: [
          { vi: "AI có thể gợi ý: phông không hỗ trợ tiếng Việt, sai bảng mã (TCVN3 và Unicode), tệp lưu sai mã hóa. Em tự thử từng cách để kiểm chứng.", en: "AI may suggest: the font does not support Vietnamese, the wrong code table (TCVN3 vs Unicode), or the file was saved in the wrong encoding. Test each idea yourself." },
          { vi: "Kiểm tra lại số liệu AI đưa ra (ví dụ số byte UTF-8) bằng ô Python ở trên: AI có thể sai.", en: "Check AI's numbers (e.g. UTF-8 byte counts) with the Python cell above: AI can be wrong." },
          { vi: "Nhập văn bản bằng giọng nói (nhận dạng tiếng nói) cũng là một ứng dụng AI để số hóa văn bản – nhớ đọc lại để sửa lỗi.", en: "Speech-to-text is also an AI application for digitising text – always read the result again and fix mistakes." }
        ] }
      ],
      giang: [
        ["AI is a program. It works with text as Unicode codes, just like other software.", "AI là chương trình máy tính. Nó làm việc với văn bản dưới dạng mã Unicode như phần mềm khác."],
        ["Ask AI for ideas, then check them yourself.", "Nhờ AI gợi ý, rồi tự kiểm tra lại."]
      ],
      hoiGV: [
        ["Why can AI chatbots answer in Vietnamese and in English?", "Vì sao chatbot AI trả lời được cả tiếng Việt và tiếng Anh?", "Because text is stored in Unicode, which has characters of all languages (nhờ Unicode)."],
        ["Why should we check AI's answer?", "Vì sao phải kiểm tra câu trả lời của AI?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"], ["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["speech-to-text", "/spiːtʃ tə tekst/", "chuyển giọng nói thành văn bản"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường: biết AI xử lí dữ liệu văn bản (Unicode), nhận dạng tiếng nói là một cách số hóa văn bản, và luôn kiểm chứng kết quả. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ."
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
            ["data type", "kiểu dữ liệu"],
            ["text", "văn bản"],
            ["logic", "lôgic (đúng/sai)"],
            ["multimedia", "đa phương tiện"],
            ["encode", "mã hóa"],
            ["code table", "bảng mã"],
            ["character", "kí tự"],
            ["digitise", "số hóa"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “encode” mean?", "“Encode” nghĩa là gì?", "Mã hóa – to change information into codes."]],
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
            { cau: { vi: "Kể tên bốn kiểu dữ liệu trong tin học phổ thông.", en: "Name the four data types in school Informatics." },
              dap: { vi: "Văn bản, số, lôgic, đa phương tiện (âm thanh, hình ảnh).", en: "Text, number, logic, multimedia (sound, images)." } },
            { cau: { vi: "ASCII 7 bit mã hóa được bao nhiêu kí tự?", en: "How many characters can 7-bit ASCII encode?" },
              chon: ["7", "128", "256", "65536"], dung: 1,
              dap: { vi: "2⁷ = 128 kí tự.", en: "2⁷ = 128 characters." } },
            { cau: { vi: "Chữ “A” có số thứ tự bao nhiêu trong bảng mã ASCII?", en: "What is the number of “A” in the ASCII table?" },
              chon: ["64", "65", "97", "1"], dung: 1,
              dap: { vi: "A = 65 = 01000001.", en: "A = 65 = 01000001." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "\"Lop \" + \"10A\" cho kết quả gì?", en: "What is \"Lop \" + \"10A\"?" },
              chon: ["\"Lop 10A\"", "\"Lop10A\"", "Lỗi / error", "20"], dung: 0,
              dap: { vi: "Ghép hai xâu: \"Lop 10A\" (dấu cách nằm trong xâu thứ nhất).", en: "Joining two strings: \"Lop 10A\" (the space is in the first string)." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: ASCII là viết tắt của gì?", en: "Say it in English: what does ASCII stand for?" },
              dap: { vi: "American Standard Code for Information Interchange.", en: "American Standard Code for Information Interchange." } },
            { cau: { vi: "Chữ “ả” trong UTF-8 dùng bao nhiêu byte?", en: "How many bytes does “ả” use in UTF-8?" },
              chon: ["1", "2", "3", "4"], dung: 2,
              dap: { vi: "3 byte: 11100001 10111010 10100011.", en: "3 bytes: 11100001 10111010 10100011." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Số căn cước công dân nên lưu bằng kiểu dữ liệu nào? Vì sao?", en: "Which data type should we use for a citizen ID number? Why?" },
              dap: { vi: "Văn bản: dùng để tra cứu, không tính toán; giữ được các chữ số 0 ở đầu.", en: "Text: we search with it, not calculate; it keeps the leading 0s." } },
            { cau: { vi: "8 bit mã hóa được bao nhiêu kí tự?", en: "How many characters can 8 bits encode?" },
              chon: ["8", "64", "128", "256"], dung: 3,
              dap: { vi: "2⁸ = 256.", en: "2⁸ = 256." } },
            { cau: { vi: "Năm 2017 Việt Nam quy định bắt buộc dùng cách mã hóa nào cho Unicode?", en: "Since 2017, which Unicode encoding must be used in Vietnam?" },
              chon: ["UTF-8", "UTF-16", "UTF-32", "TCVN3"], dung: 0,
              dap: { vi: "UTF-8 (SGK tr. 18).", en: "UTF-8 (textbook, page 18)." } },
            { cau: { vi: "Kể tên một phần mềm soạn thảo văn bản.", en: "Name a word processor." },
              dap: { vi: "Microsoft Word, Writer, Google Docs…", en: "Microsoft Word, Writer, Google Docs…" } }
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
            { vi: "Biểu diễn thông tin trong máy tính là cách mã hóa thông tin.", en: "Representing information in a computer means encoding it.", dung: true,
              giai: { vi: "Đúng (khung ghi nhớ SGK tr. 17).", en: "True (textbook, page 17)." } },
            { vi: "Dữ liệu văn bản dùng được với các phép cộng, trừ, nhân, chia.", en: "We can add, subtract, multiply and divide text data.", dung: false,
              giai: { vi: "Sai. Văn bản dùng để tách, ghép, so sánh; số mới dùng để tính toán.", en: "False. Text is split, joined and compared; numbers are calculated." } },
            { vi: "Bảng mã ASCII mở rộng dùng 8 bit, mã hóa được 256 kí tự.", en: "Extended ASCII uses 8 bits and encodes 256 characters.", dung: true,
              giai: { vi: "Đúng. 2⁸ = 256.", en: "True. 2⁸ = 256." } },
            { vi: "Bảng mã ASCII có đủ chỗ cho mọi chữ cái tiếng Việt có dấu.", en: "ASCII has room for all Vietnamese letters with marks.", dung: false,
              giai: { vi: "Sai. Tiếng Việt cần thêm 134 kí tự, phần mở rộng chỉ có 128 vị trí.", en: "False. Vietnamese needs 134 extra characters, but the extended part has only 128 positions." } },
            { vi: "Unicode là bảng mã hợp nhất, dùng chung cho mọi quốc gia.", en: "Unicode is a unified code table for all countries.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Trong UTF-8, mọi kí tự đều dùng đúng 2 byte.", en: "In UTF-8, every character uses exactly 2 bytes.", dung: false,
              giai: { vi: "Sai. UTF-8 dùng từ 1 đến 4 byte; chữ tiếng Việt dùng 1 đến 3 byte.", en: "False. UTF-8 uses 1 to 4 bytes; Vietnamese letters use 1 to 3 bytes." } },
            { vi: "Kết quả của phép so sánh 2 < 3 là dữ liệu lôgic.", en: "The result of 2 < 3 is logic data.", dung: true,
              giai: { vi: "Đúng. Kết quả là đúng (True).", en: "True. The result is True." } },
            { vi: "Mã nhị phân của chữ “S” (số 83) là 01010011.", en: "The binary code of “S” (number 83) is 01010011.", dung: true,
              giai: { vi: "Đúng. 83 = 64 + 16 + 2 + 1.", en: "True. 83 = 64 + 16 + 2 + 1." } }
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
          { vi: "Biểu diễn thông tin trong máy tính là mã hóa thông tin thành dữ liệu nhị phân.", en: "Representing information in a computer means encoding it into binary data." },
          { vi: "Các kiểu dữ liệu thường gặp: văn bản, số, hình ảnh, âm thanh và lôgic. Phân loại dữ liệu giúp xử lí thông tin thuận lợi.", en: "Common data types: text, numbers, images, sound and logic. Classifying data makes processing easier." },
          { vi: "Bảng mã ASCII mở rộng dùng 8 bit cho một kí tự (256 kí tự).", en: "Extended ASCII uses 8 bits per character (256 characters)." },
          { vi: "Unicode là bảng mã hợp nhất quốc tế, cho phép tạo ứng dụng đa ngôn ngữ; theo UTF-8, chữ tiếng Việt dùng từ 1 đến 3 byte.", en: "Unicode is the international unified code table for multilingual applications; in UTF-8, Vietnamese letters use 1 to 3 bytes." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: chữ “Tin” trong bảng mã ASCII chiếm bao nhiêu bit?", en: "Exit ticket: how many bits does the word “Tin” take in ASCII?" },
          chon: [{ vi: "3", en: "3" }, { vi: "8", en: "8" }, { vi: "24", en: "24" }, { vi: "48", en: "48" }],
          dung: 2,
          giai: { vi: "3 kí tự × 8 bit = 24 bit (3 byte).", en: "3 characters × 8 bits = 24 bits (3 bytes)." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 2 (thử gõ một câu tiếng Việt với nhiều phông chữ khác nhau) và đọc trước Bài 4: Hệ nhị phân và dữ liệu số nguyên.", en: "Homework: do Application 2 (type a Vietnamese sentence in different fonts) and read Lesson 4: The binary system and integer data." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between ASCII and Unicode?", "ASCII và Unicode khác nhau thế nào?", "ASCII: 8 bits, 256 characters; Unicode: many bytes, characters of all languages."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 23. Cảm ơn ===== */
    {
      ppt: 23, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "data type",
              "/ˈdeɪtə taɪp/",
              "kiểu dữ liệu"
            ],
            [
              "text",
              "/tekst/",
              "văn bản"
            ],
            [
              "character",
              "/ˈkærəktə(r)/",
              "kí tự"
            ],
            [
              "binary",
              "/ˈbaɪnəri/",
              "nhị phân"
            ],
            [
              "code table",
              "/kəʊd ˈteɪbl/",
              "bảng mã"
            ],
            [
              "ASCII",
              "/ˈæski/",
              "bảng mã ASCII"
            ],
            [
              "Unicode",
              "/ˈjuːnikəʊd/",
              "bảng mã Unicode"
            ],
            [
              "encode",
              "/ɪnˈkəʊd/",
              "mã hoá"
            ],
            [
              "digitise",
              "/ˈdɪdʒɪtaɪz/",
              "số hoá"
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
        "text",
        "/tekst/",
        "văn bản"
      ],
      [
        "character",
        "/ˈkærəktə(r)/",
        "kí tự"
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
    "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
    "thietBi": {
      "gv": [
        {
          "vi": "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này (có ô Python chạy ngay trên trang).",
          "en": "Computer, TV (or projector); this bilingual slideshow (Python runs on the page)."
        },
        {
          "vi": "Bảng mã ASCII mở rộng (Phụ lục SGK) in cho các nhóm.",
          "en": "The extended ASCII table (textbook appendix) printed for groups."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 3 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 3 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi.",
          "en": "Informatics 10 textbook (Connecting knowledge with life), notebook."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, các ô Python và Worksheet 3 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The code of … is …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, the Python cells and Worksheet 3 in English. Beginner classes: Level 1 – only the word list and the frame “The code of … is …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "data type",
          "am": "/ˈdeɪtə taɪp/",
          "nghia": "kiểu dữ liệu",
          "cau": "Number, text and logic are data types."
        },
        {
          "tu": "text",
          "am": "/tekst/",
          "nghia": "văn bản",
          "cau": "Text is a sequence of characters."
        },
        {
          "tu": "character",
          "am": "/ˈkærəktə(r)/",
          "nghia": "kí tự",
          "cau": "The letter A is a character."
        },
        {
          "tu": "binary",
          "am": "/ˈbaɪnəri/",
          "nghia": "nhị phân",
          "cau": "Computers store data as binary numbers."
        },
        {
          "tu": "code table",
          "am": "/kəʊd ˈteɪbl/",
          "nghia": "bảng mã",
          "cau": "A code table gives each character a number."
        },
        {
          "tu": "ASCII",
          "am": "/ˈæski/",
          "nghia": "bảng mã ASCII",
          "cau": "ASCII uses 7 bits to encode 128 characters."
        },
        {
          "tu": "Unicode",
          "am": "/ˈjuːnikəʊd/",
          "nghia": "bảng mã Unicode",
          "cau": "Unicode can encode the letters of almost every language."
        },
        {
          "tu": "encode",
          "am": "/ɪnˈkəʊd/",
          "nghia": "mã hoá",
          "cau": "We encode a character as a bit sequence."
        },
        {
          "tu": "digitise",
          "am": "/ˈdɪdʒɪtaɪz/",
          "nghia": "số hoá",
          "cau": "We can digitise a book with a scanner."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Phân loại",
              "en": "Classifying"
            },
            "mau": [
              "A citizen ID number is text, not a number.",
              "True and false are logic data."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu quy tắc",
              "en": "Stating a rule"
            },
            "mau": [
              "With n bits, we can encode 2 to the power of n characters.",
              "One ASCII character takes one byte."
            ]
          },
          {
            "chucNang": {
              "vi": "Tra cứu và đọc mã",
              "en": "Looking up and reading codes"
            },
            "mau": [
              "The code of S is 83, or 01010011 in binary.",
              "Find the row and the column of the letter."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích lí do",
              "en": "Giving reasons"
            },
            "mau": [
              "We need Unicode because ASCII cannot encode Vietnamese letters with tone marks.",
              "UTF-8 is used on the web because it saves space."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi giải ô chữ, khi đọc mã kí tự tra được, khi đọc kết quả ô Python và khi chơi Ghép thẻ, Hộp quà, Đúng/Sai.",
          "en": "Students use English when they solve the crossword, read the character codes they find, read the Python output and play the matching, mystery box and true/false games."
        }
      },
      "c4": {
        "content": {
          "vi": "Các kiểu dữ liệu; biểu diễn văn bản bằng dãy bit; bảng mã ASCII, Unicode, UTF-8; số hoá văn bản.",
          "en": "Data types; representing text as bit sequences; ASCII, Unicode and UTF-8; digitising text."
        },
        "communication": {
          "vi": "Dùng mẫu câu phân loại, nêu quy tắc, đọc mã, giải thích lí do.",
          "en": "Use frames to classify, state rules, read codes and give reasons."
        },
        "cognition": {
          "vi": "Phân loại dữ liệu; tính số kí tự mã hoá được với n bit; so sánh các bảng mã.",
          "en": "Classify data; calculate how many characters n bits can encode; compare code tables."
        },
        "culture": {
          "vi": "Chuẩn chung giúp mọi ngôn ngữ, trong đó có tiếng Việt, được hiển thị đúng trên máy tính toàn cầu.",
          "en": "Shared standards let every language, Vietnamese included, show correctly on computers everywhere."
        }
      },
      "phieu": {
        "tomTat": [
          "Main data types: numbers (integers, real numbers), text, logic and multimedia (images, sound). Each type has its own operations.",
          "Text is a sequence of characters; each character is encoded as a bit sequence. With n bits we can encode 2ⁿ characters.",
          "ASCII uses 7 bits (128 characters); extended ASCII uses 8 bits (256 characters). Example: S = 83 = 01010011.",
          "Unicode can encode the characters of almost all languages. UTF-8 uses 1 to 4 bytes per character; Vietnamese letters with marks take 2 or 3 bytes.",
          "Text can be digitised by typing, by scanning with text recognition or by speech recognition."
        ],
        "viDu": {
          "de": "How many bits do we need to encode 200 different characters?",
          "buoc": [
            "Step 1 – Try 7 bits: 2⁷ = 128, which is less than 200.",
            "Step 2 – Try 8 bits: 2⁸ = 256, which is at least 200.",
            "Step 3 – Answer: we need 8 bits (one byte)."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "How many characters can ASCII (7 bits) encode?",
            "chon": [
              "64",
              "128",
              "256",
              "65,536"
            ],
            "dung": 1,
            "dap": "B. 128."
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
                "encode",
                "mã hoá"
              ],
              [
                "code table",
                "bảng mã"
              ],
              [
                "digitise",
                "số hoá"
              ]
            ],
            "dap": "1 – kí tự; 2 – mã hoá; 3 – bảng mã; 4 – số hoá."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "A citizen ID number is usually stored as text.",
                "dung": true
              },
              {
                "en": "ASCII can encode all Vietnamese letters with tone marks.",
                "dung": false
              },
              {
                "en": "In UTF-8, one character always takes one byte.",
                "dung": false
              },
              {
                "en": "With 8 bits we can encode 256 characters.",
                "dung": true
              }
            ],
            "dap": "T – F – F – T."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: The ASCII code of A is 65, so the code of C is ______; in binary it is ______.",
            "dap": "67; 01000011."
          },
          {
            "loai": "giaiThich",
            "de": "Why do we need Unicode? Answer in one or two English sentences.",
            "dap": "Example: ASCII has too few codes for languages like Vietnamese or Chinese, so we need Unicode to show all languages at the same time."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 3 (Một số kiểu dữ liệu và dữ liệu văn bản)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nêu và phân loại được một số kiểu dữ liệu.",
            "en": "Names and classifies some data types."
          },
          {
            "vi": "Tra được mã ASCII của kí tự và đổi sang nhị phân.",
            "en": "Looks up ASCII codes and converts them to binary."
          },
          {
            "vi": "Giải thích được vì sao cần Unicode.",
            "en": "Explains why we need Unicode."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: data type, character, encode, ASCII, Unicode.",
            "en": "Uses the key words correctly: data type, character, encode, ASCII, Unicode."
          },
          {
            "vi": "Đọc được câu “The code of … is …” và câu giải thích lí do.",
            "en": "Reads “The code of … is …” and reason sentences correctly."
          }
        ],
        "exit": [
          {
            "vi": "Viết mã nhị phân của chữ B (mã ASCII 66).",
            "en": "Write the binary code of B (ASCII code 66)."
          },
          {
            "vi": "Viết một câu tiếng Anh nói vì sao cần Unicode.",
            "en": "Write one English sentence about why we need Unicode."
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
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; ba nội dung của bài.",
          "en": "Objectives; the 9-word list; the crossword; the three parts of the lesson."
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
            "vi": "GV chốt, giới thiệu ba nội dung (slide 5).",
            "en": "T sums up and shows the three parts (slide 5).",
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
          "vi": "Hình thành kiến thức 1: biểu diễn thông tin và các kiểu dữ liệu",
          "en": "New knowledge 1: representing information and data types"
        },
        "slide": [
          6,
          11
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết thông tin được biểu diễn thành dữ liệu nhị phân; phân loại kiểu dữ liệu.",
          "en": "Know that information is represented as binary data; classify data types."
        },
        "noiDung": {
          "vi": "Biểu diễn thông tin; phân loại dữ liệu; phép toán theo kiểu; ô Python; câu hỏi số CCCD, số thực; câu hỏi nhanh 1.",
          "en": "Representing information; classifying data; operations by type; the Python cell; questions on ID numbers and real numbers; Quick check 1."
        },
        "sanPham": {
          "vi": "Bảng kiểu dữ liệu và ví dụ trong vở; đáp án câu hỏi.",
          "en": "A table of data types with examples; answers to the questions."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–8, cho chạy ô Python (slide 9), nêu câu hỏi (slide 10).",
            "en": "T presents slides 6–8, runs the Python cell (slide 9) and asks the questions (slide 10).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy thử, thảo luận cặp vì sao số CCCD là văn bản.",
            "en": "Ss run the cell and discuss in pairs why an ID number is text.",
            "noi": [
              [
                "Work in pairs and click Run.",
                "Làm theo cặp và bấm Chạy."
              ]
            ]
          },
          "baoCao": {
            "vi": "Cặp trả lời; cả lớp làm câu hỏi nhanh 1 (slide 11).",
            "en": "Pairs answer; the class does Quick check 1 (slide 11).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt các kiểu dữ liệu chính và phép toán tương ứng.",
            "en": "T sums up the main data types and their operations.",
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
          "vi": "Hình thành kiến thức 2: dữ liệu văn bản và bảng mã ASCII",
          "en": "New knowledge 2: text data and the ASCII table"
        },
        "slide": [
          12,
          19
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết kí tự được mã hoá bằng dãy bit; tra bảng ASCII.",
          "en": "Know that characters are encoded as bit sequences; use the ASCII table."
        },
        "noiDung": {
          "vi": "Dãy bit, quan hệ số bit – số kí tự; bảng ASCII và ASCII mở rộng; hai ô Python; câu hỏi nhanh 2.",
          "en": "Bit sequences; bits and number of characters; ASCII and extended ASCII; two Python cells; Quick check 2."
        },
        "sanPham": {
          "vi": "Mã của tên mình (vài chữ cái) tra từ bảng; kết quả Python.",
          "en": "Codes of some letters of their names; Python output."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 13–14 và 16–17, giao tra mã tên mình.",
            "en": "T presents slides 13–14 and 16–17 and asks Ss to look up the letters of their names.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS tra bảng in và kiểm tra bằng ô Python (slide 15, 18).",
            "en": "Ss look up the printed table and check with the Python cells (slides 15, 18).",
            "noi": [
              [
                "Find the row and the column of your letter.",
                "Tìm hàng và cột của chữ cái."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc “The code of … is …”; làm câu hỏi nhanh 2 (slide 19).",
            "en": "Ss say “The code of … is …” and do Quick check 2 (slide 19).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: n bit mã hoá 2ⁿ kí tự; ASCII 7 bit, ASCII mở rộng 8 bit.",
            "en": "T concludes: n bits encode 2ⁿ characters; ASCII uses 7 bits, extended ASCII 8 bits.",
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
          "vi": "Hình thành kiến thức 3: bảng mã Unicode và số hoá văn bản",
          "en": "New knowledge 3: Unicode and digitising text"
        },
        "slide": [
          20,
          26
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hiểu vì sao cần Unicode; biết UTF-8; biết cách số hoá văn bản.",
          "en": "Understand why we need Unicode; know UTF-8; know how to digitise text."
        },
        "noiDung": {
          "vi": "Unicode; UTF-8, UTF-16, UTF-32; tiếng Việt trong UTF-8; số hoá văn bản; ô Python đếm byte; câu hỏi nhanh 3.",
          "en": "Unicode; UTF-8, UTF-16, UTF-32; Vietnamese in UTF-8; digitising text; the byte-counting Python cell; Quick check 3."
        },
        "sanPham": {
          "vi": "Kết quả đếm byte của chữ có dấu; ghi nhớ ASCII – Unicode.",
          "en": "Byte counts of Vietnamese letters; notes on ASCII vs Unicode."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 20–23, cho chạy ô Python (slide 24).",
            "en": "T presents slides 20–23 and runs the Python cell (slide 24).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS gõ chữ có dấu vào ô Python và đếm byte.",
            "en": "Ss type Vietnamese letters into the Python cell and count bytes.",
            "noi": [
              [
                "Type a Vietnamese word and click Run.",
                "Gõ một từ tiếng Việt và bấm Chạy."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS báo số byte; làm câu hỏi nhanh 3 (slide 26).",
            "en": "Ss report the byte counts and do Quick check 3 (slide 26).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt ghi nhớ (slide 25): Unicode thống nhất, dùng toàn cầu.",
            "en": "T concludes with the key points (slide 25): Unicode is unified and international.",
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
          27,
          35
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố; vận dụng bảng mã TCVN; dùng AI với văn bản Unicode.",
          "en": "Consolidate; apply to the TCVN code tables; use AI with Unicode text."
        },
        "noiDung": {
          "vi": "Câu hỏi mã S, G, K; bài tập 1, 2; vận dụng VSCII, TCVN3; AI và văn bản; Ghép thẻ, Hộp quà, Đúng/Sai.",
          "en": "The codes of S, G, K; exercises 1 and 2; VSCII and TCVN3; AI and text; matching, mystery box and true/false games."
        },
        "sanPham": {
          "vi": "Lời giải bài tập; đáp án trò chơi.",
          "en": "Exercise solutions; game answers."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao câu hỏi, bài tập (slide 27–29), vận dụng (slide 30–32), trò chơi (slide 33–35).",
            "en": "T sets the questions and exercises (slides 27–29), the applications (slides 30–32) and the games (slides 33–35).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm cá nhân rồi chơi theo đội.",
            "en": "Ss work alone, then play in teams.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày lời giải; đội trả lời trò chơi.",
            "en": "Ss present solutions; teams answer the games.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chữa bài, tổng điểm, nhắc dùng phông Unicode để tránh lỗi font.",
            "en": "T corrects, totals the points and reminds Ss to use Unicode fonts to avoid font errors.",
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
          36,
          37
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hệ thống ý chính; phiếu ra lớp.",
          "en": "Review the key points; exit ticket."
        },
        "noiDung": {
          "vi": "Ghi nhớ; phiếu ra lớp; Worksheet 3; chuẩn bị Bài 4.",
          "en": "Key points; exit ticket; Worksheet 3; preparing Lesson 4."
        },
        "sanPham": {
          "vi": "Phiếu ra lớp; nhiệm vụ về nhà.",
          "en": "Exit tickets; homework."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu tóm tắt và phiếu ra lớp (slide 36).",
            "en": "T shows the summary and exit ticket (slide 36).",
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
            "vi": "GV nhận xét, giao Worksheet 3, dặn chuẩn bị Bài 4 (slide 37).",
            "en": "T comments, sets Worksheet 3 and asks Ss to prepare Lesson 4 (slide 37).",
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
