/* Bài giảng song ngữ – Tin học 10 – Bài 6. Dữ liệu âm thanh và hình ảnh
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai06",
  pptx: "tin10-bai06/",
  tieuDe: { vi: "Bài 6. Dữ liệu âm thanh và hình ảnh", en: "Lesson 6. Sound and image data" },

  dich: {
    "BÀI 6:": "LESSON 6:",
    "DỮ LIỆU ÂM THANH VÀ HÌNH ẢNH": "SOUND AND IMAGE DATA",
    "MỤC TIÊU": "OBJECTIVES",
    "Biểu diễn âm thanh và hình ảnh trong máy tính": "Representing sound and images in a computer",
    "BIỂU DIỄN ÂM THANH 1": "REPRESENTING SOUND 1",
    "BIỂU DIỄN HÌNH ẢNH 2": "REPRESENTING IMAGES 2",
    "a) Số hóa âm thanh": "a) Digitising sound",
    "Sóng âm": "Sound wave",
    "Sóng âm có dạng hình sin": "A sound wave has a sine shape",
    "Âm thanh analog (âm thanh tương tự)": "Analog sound",
    "Phương pháp điều chế mã xung": "The pulse code modulation method",
    "Bước 1:": "Step 1:",
    "Lấy mẫu": "Sampling",
    "Bước 2:": "Step 2:",
    "Biểu diễn giá trị mẫu": "Representing the sample values",
    "Bước 3:": "Step 3:",
    "Biểu diễn âm thanh": "Representing the sound",
    "Bước 1: Lấy mẫu": "Step 1: Sampling",
    "Giá trị mẫu": "Sample value",
    "Chu kì lấy mẫu": "Sampling period",
    "Bước 2: Biểu diễn giá trị mẫu": "Step 2: Representing the sample values",
    "16 giá trị (015): 4 bit": "16 values (0 → 15): 4 bits",
    "Bước 3: Biểu diễn âm thanh": "Step 3: Representing the sound",
    "Chu kì lấy mẫu nhỏ và thang lấy mẫu chi tiết": "A short sampling period and a detailed sampling scale",
    "Dữ liệu lớn": "Large amount of data",
    "Âm thanh trung thực": "Faithful (high-fidelity) sound",
    "Số bit cần thiết để biểu diễn một giây âm thanh": "The number of bits needed to represent one second of sound",
    "Tốc độ bit càng lớn thì chất lượng càng tốt": "The higher the bit rate, the better the quality",
    "Tốc độ bit (bit-rate)": "Bit rate",
    "Âm thanh số (digital)": "Digital sound",
    "Ví dụ:": "Example:",
    "Tốc độ bit = 4bps": "Bit rate = 4 bps",
    "Tốc độ bit = 4000bps": "Bit rate = 4000 bps",
    "b) Các định dạng lưu trữ âm thanh": "b) Sound file formats",
    "Âm thanh trung thực, kích thước lớn": "Faithful sound, large file size",
    "Phương pháp nén dữ liệu nhưng không làm giảm chất lượng âm thanh (lossless)": "Compressing data without reducing sound quality (lossless)",
    "Phương pháp nén dữ liệu có bỏ bớt một phần thông tin âm thanh": "Compressing data by removing part of the sound information (lossy)",
    "1. Khi số hóa âm thanh, chu kì lấy mẫu tăng thì lượng thông tin lưu trữ giảm.": "1. When sound is digitised, if the sampling period increases, the amount of stored data decreases.",
    "2. Tốc độ bit 128 Kb/s (Kbps) nghĩa là: 128 kilobit dữ liệu âm thanh được biểu diễn trong 1 giây.": "2. A bit rate of 128 Kb/s (Kbps) means: 128 kilobits of sound data represent 1 second of sound.",
    "Biểu diễn ảnh bitmap trên máy tính": "Representing bitmap images in a computer",
    "(điểm ảnh)": "(picture element)",
    "Màn hình 8 x 8": "An 8 × 8 screen",
    "Ảnh bitmap": "Bitmap image",
    "Độ sâu màu": "Colour depth",
    "Ảnh đen trắng": "Black-and-white image",
    "1 bit = 2 màu": "1 bit = 2 colours",
    "Ảnh màu": "Colour image",
    "24 bit = 16,7 triệu màu": "24 bits = 16.7 million colours",
    "Ảnh xám": "Grayscale image",
    "8 bit = 256 màu": "8 bits = 256 shades of grey",
    "0: trắng": "0: white",
    "1: đen": "1: black",
    "Đỏ: (255, 0, 0)": "Red: (255, 0, 0)",
    "Xanh lá: (0, 255, 0)": "Green: (0, 255, 0)",
    "Đen: (0, 0, 0)": "Black: (0, 0, 0)",
    "Số bit để mã hóa thông tin màu của một điểm ảnh": "The number of bits used to encode the colour of one pixel",
    "Các định dạng lưu trữ ảnh bitmap": "Bitmap image file formats",
    "Ảnh bitmap (.bmp)": "Bitmap image (.bmp)",
    "Kích thước lớn, tốn bộ nhớ": "Large size, uses a lot of memory",
    "Phương pháp nén nhưng không làm giảm chất lượng": "Compression without loss of quality",
    "Phương pháp nén có giảm bớt một phần thông tin": "Compression that removes part of the information",
    "LUYỆN TẬP": "EXERCISES",
    "1. Đèn LED trong ảnh có 2 trạng thái (sáng/tắt) tương ứng với 2 màu: trắng (đèn LED sáng) và đen (đèn LED tắt). Độ sâu màu của ảnh này là 1 bit.": "1. Each LED in the picture has 2 states (on/off), matching 2 colours: white (LED on) and black (LED off). The colour depth of this image is 1 bit.",
    "2. Đổi: 650 MB = 650 x 8 x 210 x 210 = 5200 x 220 (bit)": "2. Convert: 650 MB = 650 × 8 × 2¹⁰ × 2¹⁰ = 5200 × 2²⁰ (bits)",
    "1411 Kb = 1411 x 210 (bit)": "1411 Kb = 1411 × 2¹⁰ (bits)",
    "Thời gian để nghe đĩa CD-650MB là:": "The playing time of a 650 MB CD is:",
    "5200 x 220/1411 x 210 = 3.68 x 210 = 3768 (s) (khoảng 1 giờ 3 phút)": "5200 × 2²⁰ / (1411 × 2¹⁰) ≈ 3.68 × 2¹⁰ ≈ 3768 (s) (about 1 hour 3 minutes)",
    "VẬN DỤNG": "APPLICATION",
    "Ý nghĩa của những lựa chọn đó là:": "The meaning of these choices:",
    "128 Kbps: 128 kilobit dữ liệu âm thanh được biểu diễn trong mỗi giây (chất lượng tương đối)": "128 Kbps: 128 kilobits of sound data for each second (fair quality)",
    "320 Kbps: 320 kilobit dữ liệu âm thanh được biểu diễn trong mỗi giây (chất lượng tốt)": "320 Kbps: 320 kilobits of sound data for each second (good quality)",
    "Lossless: âm thanh được nén nhưng không làm mất dữ liệu, chất lượng âm thanh tốt tương đương âm thanh gốc.": "Lossless: the sound is compressed without losing data; the quality is as good as the original sound.",
    "2. So sánh:": "2. Comparison:",
    "- Ảnh .bmp có kích thước lớn nhất (chất lượng tốt nhất nhưng tốn dung lượng lưu trữ)": "- The .bmp image is the largest (best quality but uses the most storage)",
    "- Ảnh .jpeg (.jpg) có kích thước nhỏ nhất (ít tốn dung lượng lưu trữ nhưng chất lượng kém nhất).": "- The .jpeg (.jpg) image is the smallest (uses the least storage but has the lowest quality).",
    "- Thứ tự độ lớn các ảnh (sắp xếp từ nhỏ đến lớn): .jpeg  .gif  .png  .bmp": "- File sizes from smallest to largest: .jpeg → .gif → .png → .bmp"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 6: sound and image data.", "Hôm nay chúng ta học Bài 6: Dữ liệu âm thanh và hình ảnh."],
        ["How can a computer, which only stores bits, keep music and photos?", "Máy tính chỉ lưu được bit, vậy làm sao nó lưu được bản nhạc và bức ảnh?"]
      ],
      lenh: [
        ["Open your textbooks to page 28, please.", "Các em mở sách trang 28."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["sound", "/saʊnd/", "âm thanh"], ["image", "/ˈɪmɪdʒ/", "hình ảnh"], ["multimedia", "/ˌmʌltiˈmiːdiə/", "đa phương tiện"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objective of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["You will be able to explain how sound is digitised and how images are digitised.", "Các em sẽ giải thích được việc số hoá âm thanh và số hoá hình ảnh."]
      ],
      hoiGV: [
        ["Sound and images are two kinds of multimedia information. How do we receive them?", "Âm thanh và hình ảnh là hai dạng thông tin đa phương tiện. Ta tiếp nhận chúng bằng gì?", "With our ears and our eyes (bằng tai và mắt)."],
        ["A computer only stores bits. So what must we do with sound and images?", "Máy tính chỉ lưu được bit. Vậy phải làm gì với âm thanh, hình ảnh?", "Digitise them – turn them into numbers / bits (số hoá chúng)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["digitise", "/ˈdɪdʒɪtaɪz/", "số hoá"], ["represent", "/ˌreprɪˈzent/", "biểu diễn"]],
      meo: "Đây cũng là phần Khởi động SGK (tr. 28): âm thanh, hình ảnh là thông tin đa phương tiện, được lưu trong máy tính như thế nào? SGK ghi hai yêu cầu riêng: giải thích được việc số hoá âm thanh; giải thích được việc số hoá hình ảnh."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "PIXEL",
          hang: [
            { dap: "SAMPLE", vt: 3, goiY: { vi: "Lấy … : bước đầu tiên khi số hoá âm thanh (mẫu).", en: "We take a … of the sound wave at equal time steps." } },
            { dap: "DIGITAL", vt: 1, goiY: { vi: "Âm thanh số, ảnh số – “số” trong tiếng Anh.", en: "Not analog: stored as numbers in a computer." } },
            { dap: "XOR", vt: 0, goiY: { vi: "Phép “hoặc loại trừ” của Bài 5.", en: "The exclusive OR operation in Lesson 5." } },
            { dap: "SPEAKER", vt: 2, goiY: { vi: "Thiết bị phát ra âm thanh (cái loa).", en: "A device that plays sound out loud." } },
            { dap: "ANALOG", vt: 3, goiY: { vi: "Tín hiệu “tương tự”, có đồ thị liên tục.", en: "A continuous signal, like a real sound wave." } }
          ],
          loiKet: { vi: "PIXEL (picture element – phần tử ảnh) là điểm ảnh: ảnh số được tạo từ rất nhiều điểm ảnh, mỗi điểm ảnh lưu mã màu bằng một dãy bit.", en: "PIXEL (picture element): a digital image is made of many pixels, and each pixel stores its colour code as a string of bits." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "A-N-A-L-O-G…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "PIXEL – picture element (điểm ảnh)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["pixel", "/ˈpɪksl/", "điểm ảnh"], ["analog", "/ˈænəlɒɡ/", "tương tự (tín hiệu liên tục)"]],
      meo: "Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm (+1 tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Từ khóa PIXEL dẫn vào phần 2 của bài."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts: representing sound and representing images.", "Bài học gồm hai phần: biểu diễn âm thanh và biểu diễn hình ảnh."],
        ["Let's start with sound.", "Chúng ta bắt đầu với âm thanh."]
      ],
      hoiGV: [["Name some devices that record sound or take pictures.", "Kể tên vài thiết bị ghi âm hoặc chụp ảnh.", "Smartphone, digital camera, voice recorder, scanner (điện thoại, máy ảnh số, máy ghi âm, máy quét)."]],
      tu: [["part", "/pɑːt/", "phần"], ["record", "/rɪˈkɔːd/", "ghi (âm)"]]
    },

    /* ===== 4. Sóng âm (video) ===== */
    {
      ppt: 4, tieu: { vi: "Sóng âm – âm thanh tương tự", en: "Sound waves – analog sound" },
      giang: [
        ["Sound travels as sound waves.", "Âm thanh được truyền đi bằng sóng âm."],
        ["A sound wave has a sine shape. The horizontal axis is time; the vertical axis is the amplitude of the signal.", "Sóng âm có dạng hình sin. Trục hoành là thời gian, trục tung là biên độ tín hiệu."],
        ["A sound signal with a continuous graph like this is called an analog signal.", "Tín hiệu âm thanh có đồ thị liên tục như vậy gọi là tín hiệu tương tự (analog)."]
      ],
      hoiGV: [
        ["What is on the horizontal axis? And on the vertical axis?", "Trục hoành biểu diễn gì? Trục tung biểu diễn gì?", "Time; amplitude (thời gian; biên độ)."],
        ["Is the graph of an analog signal continuous?", "Đồ thị tín hiệu tương tự có liên tục không?", "Yes, it is continuous (có, liên tục)."]
      ],
      tu: [["sound wave", "/saʊnd weɪv/", "sóng âm"], ["amplitude", "/ˈæmplɪtjuːd/", "biên độ"], ["signal", "/ˈsɪɡnəl/", "tín hiệu"], ["continuous", "/kənˈtɪnjuəs/", "liên tục"]],
      meo: "Video sóng âm gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV có thể mở video trong tệp PowerPoint gốc. Hoạt động 1 SGK (tr. 28, Hình 6.1). Liên hệ Vật lí 11: sóng âm là sóng cơ."
    },

    /* ===== 5. PCM ===== */
    {
      ppt: 5, tieu: { vi: "Điều chế mã xung (PCM)", en: "Pulse code modulation (PCM)" },
      giang: [
        ["The basic method to digitise sound is pulse code modulation, or PCM.", "Phương pháp cơ bản để số hoá âm thanh là điều chế mã xung, viết tắt PCM."],
        ["It has three steps: sampling, representing the sample values, and representing the sound.", "Gồm ba bước: lấy mẫu, biểu diễn giá trị mẫu và biểu diễn âm thanh."]
      ],
      hoiGV: [["What does PCM stand for?", "PCM là viết tắt của gì?", "Pulse Code Modulation (điều chế mã xung)."]],
      tu: [["pulse code modulation", "/pʌls kəʊd ˌmɒdjuˈleɪʃn/", "điều chế mã xung"], ["step", "/step/", "bước"], ["sampling", "/ˈsɑːmplɪŋ/", "lấy mẫu"]]
    },

    /* ===== 6. Bước 1 ===== */
    {
      ppt: 6, tieu: { vi: "Bước 1: Lấy mẫu", en: "Step 1: Sampling" },
      giang: [
        ["Step 1: we take the amplitude of the signal at separate, equally spaced moments.", "Bước 1: lấy giá trị biên độ tín hiệu ở những thời điểm rời rạc, cách đều nhau."],
        ["The time between two samples is called the sampling period.", "Khoảng thời gian giữa hai lần lấy mẫu gọi là chu kì lấy mẫu."]
      ],
      hoiGV: [["What is the sampling period?", "Chu kì lấy mẫu là gì?", "The time between two samples (khoảng thời gian giữa hai lần lấy mẫu)."]],
      tu: [["sample", "/ˈsɑːmpl/", "mẫu; lấy mẫu"], ["sampling period", "/ˈsɑːmplɪŋ ˈpɪəriəd/", "chu kì lấy mẫu"], ["equally spaced", "/ˈiːkwəli speɪst/", "cách đều nhau"]],
      meo: "SGK Hình 6.2 dùng thang 256 mức (0–255, 1 byte); slide của thầy dùng thang 16 mức (0–15, 4 bit) cho dễ nhìn – cùng ý tưởng."
    },

    /* ===== 7. Bước 2 ===== */
    {
      ppt: 7, tieu: { vi: "Bước 2: Biểu diễn giá trị mẫu", en: "Step 2: Representing sample values" },
      giang: [
        ["Step 2: we choose a scale with equal levels. Here the scale has 16 levels, from 0 to 15.", "Bước 2: chọn một thang gồm các mức đều nhau. Ở đây thang có 16 mức, từ 0 đến 15."],
        ["Each amplitude is rounded to a level. 16 levels need 4 bits, because 2 to the power of 4 is 16.", "Mỗi biên độ được làm tròn về một mức. 16 mức cần 4 bit vì 2 mũ 4 bằng 16."],
        ["For example, 7 is 0111, 9 is 1001 and 11 is 1011 in binary.", "Ví dụ: 7 là 0111, 9 là 1001, 11 là 1011 trong hệ nhị phân."]
      ],
      hoiGV: [
        ["How many bits do we need for 256 levels?", "Thang 256 mức cần mấy bit?", "8 bits – one byte (8 bit, 1 byte)."],
        ["What is 12 in 4-bit binary?", "Số 12 viết thành 4 bit nhị phân là gì?", "1100"]
      ],
      tu: [["scale", "/skeɪl/", "thang (đo)"], ["level", "/ˈlevl/", "mức"], ["round", "/raʊnd/", "làm tròn"], ["binary", "/ˈbaɪnəri/", "nhị phân"]],
      meo: "Chữ 7₁₀ = 0111₂ trên slide dùng chỉ số dưới (cơ số). SGK (tr. 28) ví dụ thang 256 mức: giá trị mẫu 0–255, ghi trong 1 byte."
    },

    /* ===== 8. Bước 3 + tốc độ bit ===== */
    {
      ppt: 8, tieu: { vi: "Bước 3 và tốc độ bit", en: "Step 3 and bit rate" },
      giang: [
        ["Step 3: the list of sample values is the representation of the sound, for example 0111, 1001, 1011…", "Bước 3: dãy giá trị mẫu chính là biểu diễn của âm thanh, ví dụ 0111, 1001, 1011…"],
        ["The smooth curve becomes a staircase graph. A shorter sampling period and a more detailed scale give more faithful sound, but more data.", "Đường cong trơn trở thành đường bậc thang. Chu kì lấy mẫu nhỏ, thang chi tiết thì âm thanh trung thực hơn nhưng dữ liệu nhiều hơn."],
        ["The number of bits for one second of sound is the bit rate. An ADC changes analog into digital; a DAC changes digital back into analog for the speaker.", "Số bit để biểu diễn một giây âm thanh là tốc độ bit. Mạch ADC chuyển tương tự sang số; mạch DAC chuyển số về tương tự để phát ra loa."]
      ],
      hoiGV: [
        ["Which sound is better: 4 bps or 4000 bps?", "Âm thanh nào tốt hơn: 4 bps hay 4000 bps?", "4000 bps – a higher bit rate gives better quality (tốc độ bit lớn hơn thì tốt hơn)."],
        ["What does bps mean?", "bps nghĩa là gì?", "Bits per second (bit mỗi giây)."]
      ],
      tu: [["bit rate", "/ˈbɪt reɪt/", "tốc độ bit"], ["bits per second (bps)", "/bɪts pə ˈsekənd/", "bit mỗi giây"], ["faithful", "/ˈfeɪθfl/", "trung thực"], ["converter", "/kənˈvɜːtə(r)/", "bộ chuyển đổi"]],
      meo: "Đã sửa trên trang web: “Số bít cần thiết…” → “Số bit cần thiết…” (chính tả; chữ trong SmartArt – sửa cả diagrams/data3.xml và drawing3.xml). Thầy nên sửa cả trong tệp PowerPoint gốc. SGK (tr. 29) còn nhắc ADC (Analog to Digital Converter) và DAC (Digital to Analog Converter) – slide chưa có, nên nói thêm."
    },

    /* ---- Thêm: thử ngay – lấy mẫu một sóng âm ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: Python lấy mẫu một sóng âm", en: "Try it: Python samples a sound wave" },
      khoi: [
        { p: { vi: "Chương trình lấy 12 mẫu của một chu kì sóng hình sin, quy về thang 16 mức (4 bit) rồi in giá trị thập phân, nhị phân và một cột dấu #.", en: "The program takes 12 samples of one period of a sine wave, rounds them to a 16-level (4-bit) scale and prints the decimal value, the binary code and a bar of # signs." } },
        { py: "import math\nmuc = 16                      # thang 16 mức: 0..15 (4 bit)\nso_mau = 12                   # số lần lấy mẫu trong một chu kì sóng\nfor i in range(so_mau):\n    bien_do = math.sin(2 * math.pi * i / so_mau)       # từ -1 đến 1\n    gia_tri = round((bien_do + 1) / 2 * (muc - 1))      # quy về 0..15\n    print(f\"Mẫu {i:2}: {gia_tri:2} = {gia_tri:04b}  \" + \"#\" * gia_tri)" },
        { ghiNho: [
          { vi: "Âm thanh được số hoá bằng cách lấy mẫu biên độ tín hiệu của sóng âm theo chu kì lấy mẫu.", en: "Sound is digitised by sampling the amplitude of the sound wave at each sampling period." },
          { vi: "Chu kì lấy mẫu càng nhỏ, thang lấy mẫu càng chi tiết, âm thanh càng trung thực nhưng cần nhiều không gian lưu trữ.", en: "The shorter the sampling period and the more detailed the scale, the more faithful the sound – but it needs more storage." }
        ] }
      ],
      giang: [
        ["Run the cell. Each row is one sample. The # bars draw the wave turned on its side.", "Chạy ô. Mỗi dòng là một mẫu. Các cột # vẽ lại sóng nằm nghiêng."],
        ["Change so_mau to 24 and run again. What happens?", "Đổi so_mau thành 24 rồi chạy lại. Điều gì xảy ra?"]
      ],
      hoiGV: [["With 24 samples, is the wave smoother? Do we need more data?", "Với 24 mẫu, sóng có mịn hơn không? Có cần nhiều dữ liệu hơn không?", "Yes and yes – more samples, more faithful, more bits (mịn hơn và tốn nhiều bit hơn)."]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Học sinh chưa học Python (Bài 16 mới học); thầy/cô chỉ cần trình chiếu và bấm Chạy. Lần chạy đầu máy tải Python khoảng 10–30 giây."
    },

    /* ===== 9. Định dạng âm thanh ===== */
    {
      ppt: 9, tieu: { vi: "Các định dạng lưu trữ âm thanh", en: "Sound file formats" },
      giang: [
        ["PCM gives faithful sound, but the files are large, for example WAV files.", "PCM cho âm thanh trung thực nhưng tệp lớn, ví dụ tệp WAV."],
        ["The first way to make files smaller: compress without losing quality – lossless formats such as FLAC.", "Cách thứ nhất để giảm kích thước: nén không mất chất lượng – định dạng không mất mát (lossless) như FLAC."],
        ["The second way: remove part of the sound information but keep acceptable quality – for example MP3, about ten times smaller than WAV.", "Cách thứ hai: bỏ bớt một phần thông tin nhưng chất lượng vẫn chấp nhận được – ví dụ MP3, nhỏ hơn WAV khoảng 10 lần."]
      ],
      hoiGV: [
        ["Which format is larger: WAV or MP3?", "Định dạng nào lớn hơn: WAV hay MP3?", "WAV"],
        ["What does “lossless” mean?", "“Lossless” nghĩa là gì?", "Compressed without losing quality (nén không mất mát)."]
      ],
      tu: [["format", "/ˈfɔːmæt/", "định dạng"], ["compress", "/kəmˈpres/", "nén"], ["lossless", "/ˈlɒsləs/", "không mất mát"], ["lossy", "/ˈlɒsi/", "có mất mát"]],
      meo: "SGK (tr. 29) chỉ nêu tên WAV (PCM) và Mp3. Lưu ý: M4A là “vỏ” tệp, có thể chứa ALAC (không mất mát) hoặc AAC (có mất mát) – nếu học sinh hỏi, nói rõ M4A ở nhóm lossless là khi chứa ALAC."
    },

    /* ===== 10. Câu hỏi phần 1 ===== */
    {
      ppt: 10, tieu: { vi: "Câu hỏi phần 1", en: "Questions – part 1" },
      giang: [
        ["Question 1: if the sampling period increases, we take fewer samples each second, so the amount of stored data decreases.", "Câu 1: chu kì lấy mẫu tăng thì mỗi giây lấy ít mẫu hơn, nên lượng thông tin lưu trữ giảm."],
        ["But the sound is less faithful.", "Nhưng âm thanh kém trung thực hơn."],
        ["Question 2: 128 Kb/s means 128 kilobits of data for each second of sound.", "Câu 2: 128 Kb/s nghĩa là mỗi giây âm thanh dùng 128 kilobit dữ liệu."]
      ],
      hoiGV: [
        ["If the sampling period increases, does the stored data increase or decrease?", "Chu kì lấy mẫu tăng thì lượng thông tin lưu trữ tăng hay giảm?", "It decreases (giảm)."],
        ["How many kilobits are there in one minute of 128 Kbps music?", "Một phút nhạc 128 Kbps có bao nhiêu kilobit?", "128 × 60 = 7680 kilobits."]
      ],
      tu: [["increase", "/ɪnˈkriːs/", "tăng"], ["decrease", "/dɪˈkriːs/", "giảm"], ["kilobit", "/ˈkɪləbɪt/", "kilôbit"]],
      meo: "Đã sửa trên trang web: câu 1 “chu kì lấy mẫu tăng thì lượng thông tin lưu trữ tăng” → “… giảm” (chu kì lớn → ít mẫu mỗi giây → ít dữ liệu; SGK tr. 29: chu kì lấy mẫu càng nhỏ thì càng cần nhiều không gian lưu trữ). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Bước đầu tiên của phương pháp PCM là:", en: "The first step of PCM is:" },
          chon: [{ vi: "Nén dữ liệu", en: "Compressing data" }, { vi: "Lấy mẫu", en: "Sampling" }, { vi: "Biểu diễn âm thanh", en: "Representing the sound" }, { vi: "Phát ra loa", en: "Playing through a speaker" }],
          dung: 1,
          giai: { vi: "Ba bước: lấy mẫu → biểu diễn giá trị mẫu → biểu diễn âm thanh.", en: "Three steps: sampling → representing sample values → representing the sound." }
        } },
        { hoi: {
          cau: { vi: "Thang lấy mẫu 256 mức thì mỗi giá trị mẫu cần:", en: "A 256-level scale needs how many bits for each sample?" },
          chon: [{ vi: "4 bit", en: "4 bits" }, { vi: "8 bit", en: "8 bits" }, { vi: "16 bit", en: "16 bits" }, { vi: "256 bit", en: "256 bits" }],
          dung: 1,
          giai: { vi: "256 = 2⁸ nên cần 8 bit (1 byte), giá trị từ 0 đến 255.", en: "256 = 2⁸, so 8 bits (1 byte) are needed: values 0 to 255." }
        } },
        { hoi: {
          cau: { vi: "Mạch điện tử chuyển tín hiệu số thành tín hiệu tương tự để phát ra loa là:", en: "Which circuit turns a digital signal back into an analog signal for a speaker?" },
          chon: [{ vi: "ADC", en: "ADC" }, { vi: "DAC", en: "DAC" }, { vi: "PCM", en: "PCM" }, { vi: "CPU", en: "CPU" }],
          dung: 1,
          giai: { vi: "DAC – Digital to Analog Converter. ADC làm ngược lại (tương tự → số).", en: "DAC – Digital to Analog Converter. An ADC does the opposite (analog → digital)." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ---- Thêm: thử ngay – dung lượng âm thanh ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: tính dung lượng tệp âm thanh", en: "Try it: the size of a sound file" },
      khoi: [
        { p: { vi: "Dung lượng (bit) = tần số lấy mẫu × số bit mỗi mẫu × số kênh × thời gian. Âm thanh chất lượng đĩa CD: 44 100 mẫu/giây, 16 bit, 2 kênh (stereo).", en: "Size (bits) = sampling rate × bits per sample × number of channels × time. CD-quality sound: 44,100 samples per second, 16 bits, 2 channels (stereo)." } },
        { py: "f = int(input(\"Tần số lấy mẫu (lần/giây): \"))\nbit = int(input(\"Số bit mỗi mẫu: \"))\nkenh = int(input(\"Số kênh (1 = mono, 2 = stereo): \"))\ngiay = int(input(\"Thời gian (giây): \"))\ntoc_do = f * bit * kenh               # tốc độ bit (bit/giây)\nso_byte = toc_do * giay // 8\nprint(\"Tốc độ bit:\", toc_do, \"bit/s =\", toc_do / 1000, \"Kb/s\")\nprint(\"Dung lượng:\", so_byte, \"byte ≈\", round(so_byte / 1024 / 1024, 2), \"MB\")", vao: "44100\n16\n2\n60" }
      ],
      giang: [
        ["One minute of CD-quality sound: the bit rate is 1411.2 Kb/s – the same number as in the exercise.", "Một phút âm thanh chất lượng CD: tốc độ bit là 1411,2 Kb/s – đúng con số trong bài luyện tập."],
        ["It takes about 10 MB. An MP3 file of the same song at 128 Kb/s is about ten times smaller.", "Mất khoảng 10 MB. Tệp MP3 cùng bài hát ở 128 Kb/s nhỏ hơn khoảng mười lần."]
      ],
      hoiGV: [["Change 2 channels to 1 (mono). What happens to the size?", "Đổi 2 kênh thành 1 (mono). Dung lượng thay đổi thế nào?", "It is halved (giảm một nửa)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      meo: "Công thức này dùng cho âm thanh PCM chưa nén (WAV). Kết quả với dữ liệu sẵn: 1 411 200 bit/s; 10 584 000 byte ≈ 10,09 MB."
    },

    /* ===== 11. Chuyển sang phần 2 ===== */
    {
      ppt: 11, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: representing images.", "Bây giờ chúng ta chuyển sang phần 2: biểu diễn hình ảnh."]]
    },

    /* ===== 12. Ảnh bitmap ===== */
    {
      ppt: 12, tieu: { vi: "Biểu diễn ảnh bitmap", en: "Representing bitmap images" },
      giang: [
        ["A screen shows colours with three primary colours: red, green and blue – the RGB colour system.", "Màn hình tạo màu từ ba màu cơ bản: đỏ, xanh lá, xanh dương – hệ màu RGB."],
        ["An image is divided into many tiny dots called pixels. Each pixel stores its colour code as bits.", "Ảnh được chia thành rất nhiều điểm nhỏ gọi là điểm ảnh. Mỗi điểm ảnh lưu mã màu bằng các bit."],
        ["An image stored pixel by pixel is called a bitmap image. Red is (255, 0, 0), green is (0, 255, 0).", "Ảnh lưu thông tin theo từng điểm ảnh gọi là ảnh bitmap. Đỏ là (255, 0, 0), xanh lá là (0, 255, 0)."]
      ],
      hoiGV: [
        ["What does “pixel” stand for?", "“Pixel” là viết tắt của gì?", "Picture element (phần tử ảnh)."],
        ["How many pixels are there on an 8 × 8 screen?", "Màn hình 8 × 8 có bao nhiêu điểm ảnh?", "64"],
        ["What colour is (0, 0, 255)?", "(0, 0, 255) là màu gì?", "Blue (xanh dương)."]
      ],
      tu: [["pixel", "/ˈpɪksl/", "điểm ảnh"], ["bitmap", "/ˈbɪtmæp/", "ảnh bitmap (ảnh điểm)"], ["primary colour", "/ˈpraɪməri ˈkʌlə(r)/", "màu cơ bản"], ["RGB (red, green, blue)", "/ˌɑː dʒiː ˈbiː/", "đỏ, xanh lục, xanh lam"]],
      meo: "Hoạt động 2 SGK (tr. 30): hệ màu RGB; màn hình LCD/OLED dùng ba diode R, G, B cạnh nhau tạo một điểm ảnh (Hình 6.5)."
    },

    /* ===== 13. Độ sâu màu ===== */
    {
      ppt: 13, tieu: { vi: "Độ sâu màu", en: "Colour depth" },
      giang: [
        ["Colour depth, or bit depth, is the number of bits used to encode the colour of one pixel.", "Độ sâu màu (bit depth) là số bit dùng để mã hoá màu của một điểm ảnh."],
        ["A black-and-white image has colour depth 1: two colours. A grayscale image usually has 8 bits: 256 shades of grey.", "Ảnh đen trắng có độ sâu màu 1: hai màu. Ảnh xám thường có 8 bit: 256 mức xám."],
        ["A common colour image has 24 bits: 8 bits for each primary colour, so 256 × 256 × 256, about 16.7 million colours.", "Ảnh màu thông dụng có 24 bit: mỗi màu cơ bản 8 bit, nên 256 × 256 × 256, khoảng 16,7 triệu màu."]
      ],
      hoiGV: [
        ["What is the code of black? And white?", "Mã màu đen là gì? Màu trắng?", "Black (0, 0, 0); white (255, 255, 255)."],
        ["How many shades of grey does an 8-bit grayscale image have?", "Ảnh xám 8 bit có bao nhiêu mức xám?", "256 (2⁸)."]
      ],
      tu: [["colour depth / bit depth", "/ˈkʌlə depθ/", "độ sâu màu"], ["grayscale", "/ˈɡreɪskeɪl/", "ảnh xám (thang xám)"], ["shade", "/ʃeɪd/", "sắc độ"], ["encode", "/ɪnˈkəʊd/", "mã hoá"]],
      meo: "SGK (tr. 30): ảnh xám 8 bit cho 256 “sắc độ xám/mức xám” (slide viết “256 màu”, hiểu là 256 mức xám). Ảnh đen trắng chỉ có 1 bit: slide quy ước 0 – trắng, 1 – đen; SGK không quy định bit nào là màu nào (có định dạng dùng ngược lại) – đây chỉ là một cách quy ước."
    },

    /* ===== 14. Độ sâu màu (tiếp) ===== */
    {
      ppt: 14, tieu: { vi: "Độ sâu màu (tiếp)", en: "Colour depth (continued)" },
      giang: [
        ["The greater the colour depth, the finer the colours of the image – but the file is bigger.", "Độ sâu màu càng lớn thì màu sắc ảnh càng tinh tế – nhưng tệp càng lớn."],
        ["Colour code 255 is the strongest shade; 0 means no colour.", "Mã màu 255 là sắc độ đậm nhất; 0 là mất màu."]
      ],
      hoiGV: [
        ["How many colours does a 2-bit image have?", "Ảnh độ sâu 2 bit có bao nhiêu màu?", "4 (2²)."],
        ["What colour is (255, 255, 0)?", "(255, 255, 0) là màu gì?", "Yellow – red plus green (vàng = đỏ + xanh lá)."]
      ],
      tu: [["fine", "/faɪn/", "tinh tế, mịn"], ["yellow", "/ˈjeləʊ/", "màu vàng"]]
    },

    /* ---- Thêm: thử ngay – dung lượng ảnh ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: tính dung lượng ảnh bitmap", en: "Try it: the size of a bitmap image" },
      khoi: [
        { p: { vi: "Dung lượng ảnh bitmap chưa nén (bit) = chiều rộng × chiều cao (số điểm ảnh) × độ sâu màu.", en: "Size of an uncompressed bitmap (bits) = width × height (in pixels) × colour depth." } },
        { py: "rong = int(input(\"Chiều rộng (điểm ảnh): \"))\ncao = int(input(\"Chiều cao (điểm ảnh): \"))\ndo_sau = int(input(\"Độ sâu màu (bit): \"))\nso_bit = rong * cao * do_sau\nprint(\"Số điểm ảnh:\", rong * cao)\nprint(\"Số màu có thể có:\", 2 ** do_sau)\nprint(\"Dung lượng:\", so_bit // 8, \"byte ≈\", round(so_bit / 8 / 1024 / 1024, 2), \"MB\")", vao: "1920\n1080\n24" },
        { ghiNho: [
          { vi: "Ảnh màu thông dụng theo hệ RGB: mỗi điểm ảnh 24 bit, mỗi màu cơ bản 8 bit, sắc độ từ 0 (đen) đến 255 (màu đậm nhất).", en: "Common colour images use RGB: 24 bits per pixel, 8 bits for each primary colour, shades from 0 (black) to 255 (strongest colour)." },
          { vi: "Ảnh xám thông dụng có độ sâu màu 8 bit, cho 256 sắc độ xám khác nhau.", en: "Common grayscale images have a colour depth of 8 bits, giving 256 shades of grey." }
        ] }
      ],
      giang: [
        ["A Full HD photo, 1920 by 1080 pixels, 24-bit colour, takes about 6 MB without compression.", "Một ảnh Full HD 1920 × 1080 điểm ảnh, màu 24 bit, chưa nén mất khoảng 6 MB."],
        ["Change the colour depth to 8 or 1 and compare.", "Đổi độ sâu màu thành 8 hoặc 1 rồi so sánh."]
      ],
      hoiGV: [["With colour depth 24, how many colours can a pixel have?", "Độ sâu màu 24 thì một điểm ảnh có bao nhiêu màu?", "2²⁴ = 16 777 216, about 16.7 million (khoảng 16,7 triệu)."]],
      lenh: [["Change the input and click Run.", "Đổi dữ liệu vào rồi bấm Chạy."]],
      meo: "Kết quả với dữ liệu sẵn: 2 073 600 điểm ảnh; 16 777 216 màu; 6 220 800 byte ≈ 5,93 MB. Đây là lí do người ta phải nén ảnh (phần tiếp theo)."
    },

    /* ===== 15. Định dạng ảnh ===== */
    {
      ppt: 15, tieu: { vi: "Các định dạng lưu trữ ảnh", en: "Image file formats" },
      giang: [
        ["Original bitmap images are saved as .bmp files. They are large and use a lot of memory.", "Ảnh bitmap nguyên gốc lưu trong tệp .bmp. Tệp lớn, tốn bộ nhớ."],
        ["PNG compresses without losing quality, and it can have a transparent background.", "PNG nén không mất chất lượng và có thể có nền trong suốt."],
        ["JPEG removes part of the information: the file is small, quick to send and to store.", "JPEG bỏ bớt một phần thông tin: tệp nhỏ, truyền nhanh, ít tốn chỗ lưu."]
      ],
      hoiGV: [
        ["Which format can have a transparent background?", "Định dạng nào có thể có nền trong suốt?", "PNG"],
        ["Which format is lossy: PNG or JPEG?", "Định dạng nào nén có mất mát: PNG hay JPEG?", "JPEG"]
      ],
      tu: [["transparent", "/trænsˈpærənt/", "trong suốt"], ["background", "/ˈbækɡraʊnd/", "nền"], ["memory", "/ˈmeməri/", "bộ nhớ"]],
      meo: "SGK (tr. 31): .bmp – ảnh gốc; .jpeg – nén có mất mát, tệp nhỏ; .png – nén tốt, không mất chất lượng, có thể có nền trong suốt."
    },

    /* ===== 16. Câu hỏi phần 2 (ảnh) ===== */
    {
      ppt: 16, tieu: { vi: "Câu hỏi phần 2", en: "Questions – part 2" },
      giang: [
        ["Question 1: computer screens use the RGB colour system: red, green, blue.", "Câu 1: màn hình máy tính dùng hệ màu RGB: đỏ, lục, lam."],
        ["Question 2: the wrong statement is D. Web technology can use many other formats, such as PNG and GIF.", "Câu 2: phát biểu sai là D. Công nghệ web dùng được nhiều định dạng khác như PNG, GIF."]
      ],
      hoiGV: [
        ["Which colour system does a computer screen use?", "Màn hình máy tính dùng hệ màu nào?", "B – RGB."],
        ["Which statement about JPEG is wrong?", "Điều nào sai khi nói về ảnh JPEG?", "D"]
      ],
      tu: [["colour system", "/ˈkʌlə ˈsɪstəm/", "hệ màu"], ["statement", "/ˈsteɪtmənt/", "phát biểu"], ["web", "/web/", "trang web, công nghệ web"]],
      meo: "Hai câu hỏi là ảnh chụp (không sửa được chữ). Ảnh câu 1 trên slide có phương án C “CMYK”, D “Cả A, B, C”; SGK hiện hành (tr. 31) in C “CMY”, D “CMYK” – đáp án vẫn là B. Câu 2 (tr. 32): đáp án D. Có thể nhắc: máy in dùng hệ CMYK, màn hình dùng RGB."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Mã màu (0, 255, 0) trong hệ RGB là màu:", en: "In RGB, the colour code (0, 255, 0) is:" },
          chon: [{ vi: "Đỏ", en: "Red" }, { vi: "Xanh lá cây", en: "Green" }, { vi: "Xanh dương", en: "Blue" }, { vi: "Trắng", en: "White" }],
          dung: 1,
          giai: { vi: "Thứ tự là (Đỏ, Lục, Lam): chỉ có lục = 255.", en: "The order is (Red, Green, Blue): only green is 255." }
        } },
        { hoi: {
          cau: { vi: "Ảnh có độ sâu màu 4 bit có bao nhiêu màu (mức xám)?", en: "How many colours (grey levels) does a 4-bit image have?" },
          chon: [{ vi: "4", en: "4" }, { vi: "8", en: "8" }, { vi: "16", en: "16" }, { vi: "256", en: "256" }],
          dung: 2,
          giai: { vi: "2⁴ = 16 (SGK Hình 6.7).", en: "2⁴ = 16 (textbook Figure 6.7)." }
        } },
        { hoi: {
          cau: { vi: "Muốn chèn logo có nền trong suốt lên trang web, nên dùng định dạng:", en: "To put a logo with a transparent background on a web page, which format should you use?" },
          chon: [{ vi: ".bmp", en: ".bmp" }, { vi: ".jpeg", en: ".jpeg" }, { vi: ".png", en: ".png" }, { vi: ".wav", en: ".wav" }],
          dung: 2,
          giai: { vi: ".png nén không mất chất lượng và có thể có nền trong suốt.", en: ".png is lossless and can have a transparent background." }
        } }
      ],
      giang: [["Let's check part two. Choose the correct answer.", "Cùng kiểm tra phần 2. Các em chọn đáp án đúng."]],
      lenh: [["Show me your answer: A, B, C or D.", "Giơ đáp án của em: A, B, C hay D."]]
    },

    /* ===== 17. Luyện tập ===== */
    {
      ppt: 17, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Exercise 1: each LED is on or off – only two states, so the colour depth is 1 bit.", "Bài 1: mỗi bóng LED chỉ sáng hoặc tắt – hai trạng thái, nên độ sâu màu là 1 bit."],
        ["Exercise 2: we change 650 megabytes into bits and divide by the bit rate, 1411 kilobits per second.", "Bài 2: đổi 650 MB ra bit rồi chia cho tốc độ bit 1411 kilobit mỗi giây."],
        ["The answer is about 3770 seconds – a little more than one hour.", "Kết quả khoảng 3770 giây – hơn một giờ một chút."]
      ],
      hoiGV: [
        ["Why is the colour depth of the LED board 1 bit?", "Vì sao độ sâu màu của bảng LED là 1 bit?", "Each LED has only two states: on or off (chỉ có hai trạng thái)."],
        ["How many bits are there in one byte?", "Một byte có bao nhiêu bit?", "8"]
      ],
      tu: [["LED (light-emitting diode)", "/ˌel iː ˈdiː/", "đèn LED (điốt phát quang)"], ["estimate", "/ˈestɪmeɪt/", "ước tính"], ["megabyte (MB)", "/ˈmeɡəbaɪt/", "mêgabai"]],
      meo: "Cách tính trên slide đúng (lấy 1 Kb = 2¹⁰ bit). Tính chính xác: 5200 × 1024 : 1411 ≈ 3774 giây ≈ 62,9 phút; slide làm tròn 3,68 trước nên ra 3768 giây – vẫn “khoảng 1 giờ 3 phút”. Nếu lấy 1 Kb = 1000 bit (cách hiểu thường dùng trong âm thanh số, 1411,2 = 44 100 × 16 × 2 : 1000) thì ≈ 64,4 phút. Bài là ước tính nên cả hai đều chấp nhận. Ô Python ở phần thêm sau tính cả hai cách."
    },

    /* ---- Thêm: thử ngay – đĩa CD ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Thử ngay: đĩa CD 650 MB nghe được bao lâu?", en: "Try it: how long can a 650 MB CD play?" },
      khoi: [
        { py: "dung_luong = 650 * 1024 * 1024 * 8      # 650 MB đổi ra bit\ntoc_do = 1411 * 1024                    # 1411 Kb/s, lấy 1 Kb = 1024 bit\ngiay = dung_luong / toc_do\nprint(\"1 Kb = 1024 bit:\", round(giay), \"giây ≈\", round(giay / 60, 1), \"phút\")\ngiay2 = dung_luong / (1411 * 1000)      # lấy 1 Kb = 1000 bit\nprint(\"1 Kb = 1000 bit:\", round(giay2), \"giây ≈\", round(giay2 / 60, 1), \"phút\")" }
      ],
      giang: [["Run the cell. Both answers are about one hour.", "Chạy ô. Cả hai cách đều ra khoảng một giờ."]],
      hoiGV: [["An MP3 at 128 Kb/s: about how many times longer can the CD play?", "Nếu là MP3 128 Kb/s thì đĩa nghe được lâu gấp khoảng mấy lần?", "About 11 times (1411 : 128 ≈ 11)."]],
      lenh: [["Change 1411 to 128 and click Run.", "Đổi 1411 thành 128 rồi bấm Chạy."]]
    },

    /* ===== 18. Vận dụng 1 ===== */
    {
      ppt: 18, tieu: { vi: "Vận dụng 1: chọn chất lượng tải nhạc", en: "Application 1: choosing music quality" },
      giang: [
        ["Music websites offer 128 Kbps, 320 Kbps or Lossless.", "Các trang nhạc cho chọn 128 Kbps, 320 Kbps hoặc Lossless."],
        ["128 Kbps: a small file, fair quality. 320 Kbps: a bigger file, good quality.", "128 Kbps: tệp nhỏ, chất lượng tương đối. 320 Kbps: tệp lớn hơn, chất lượng tốt."],
        ["Lossless: compressed without losing data, as good as the original – and the largest file.", "Lossless: nén không mất dữ liệu, chất lượng như bản gốc – và tệp lớn nhất."]
      ],
      hoiGV: [
        ["Your phone is almost full. Which option do you choose?", "Điện thoại em sắp đầy bộ nhớ. Em chọn phương án nào?", "128 Kbps – the smallest file (tệp nhỏ nhất)."],
        ["How many times bigger is a 320 Kbps file than a 128 Kbps file?", "Tệp 320 Kbps lớn gấp mấy lần tệp 128 Kbps?", "320 : 128 = 2.5 times (2,5 lần)."]
      ],
      tu: [["download", "/ˌdaʊnˈləʊd/", "tải về"], ["quality", "/ˈkwɒləti/", "chất lượng"], ["option", "/ˈɒpʃn/", "lựa chọn"]],
      meo: "Vận dụng 1 SGK (tr. 32, Hình 6.10)."
    },

    /* ===== 19. Vận dụng 2 ===== */
    {
      ppt: 19, tieu: { vi: "Vận dụng 2: so sánh định dạng ảnh", en: "Application 2: comparing image formats" },
      giang: [
        ["Open a picture in Paint and use Save As to save it as .png, .jpeg, .bmp and .gif. Then compare the file sizes.", "Mở một ảnh bằng Paint, dùng Save As lưu thành .png, .jpeg, .bmp và .gif. Rồi so sánh kích thước tệp."],
        ["The .bmp file is the largest because it is not compressed. For a photo, the .jpeg file is usually the smallest.", "Tệp .bmp lớn nhất vì không nén. Với ảnh chụp, tệp .jpeg thường nhỏ nhất."]
      ],
      hoiGV: [
        ["Why is the .bmp file the largest?", "Vì sao tệp .bmp lớn nhất?", "It is not compressed – it stores every pixel (không nén, lưu từng điểm ảnh)."],
        ["Which format did you get as the smallest?", "Ở máy em, định dạng nào nhỏ nhất?", "Free answer – usually .jpeg for photos (tùy ảnh, thường là .jpeg)."]
      ],
      tu: [["compare", "/kəmˈpeə(r)/", "so sánh"], ["file size", "/faɪl saɪz/", "kích thước tệp"], ["Save As", "/seɪv æz/", "Lưu thành (tên/định dạng khác)"]],
      meo: "Thứ tự trên slide (.jpeg → .gif → .png → .bmp) đúng với ảnh chụp thông thường, nhưng phụ thuộc vào ảnh: với hình vẽ ít màu, .png hoặc .gif có thể nhỏ hơn .jpeg; .gif chỉ có 256 màu nên ảnh chụp có thể bị loang màu. Nên cho học sinh làm thật trên máy rồi ghi kết quả."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Dùng AI đúng cách: nhờ giải thích, tự kiểm tra", en: "Using AI wisely: ask for explanations, check yourself" },
      khoi: [
        { p: { vi: "Ví dụ câu hỏi (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student.\nExplain with a simple example how a song is\nturned into bits (sampling, bit rate).\nThen show me how to calculate the size of\none minute of CD-quality sound, step by step." },
        { ds: [
          { vi: "Nhờ AI giải thích từng bước rồi tự tính lại bằng ô Python hoặc máy tính bỏ túi.", en: "Ask AI to explain step by step, then check the numbers yourself with Python or a calculator." },
          { vi: "AI có thể nhầm 1 KB = 1000 byte hay 1024 byte: luôn ghi rõ đơn vị khi hỏi.", en: "AI may mix up 1 KB = 1000 or 1024 bytes: always state the units clearly." },
          { vi: "Ảnh, nhạc do AI tạo ra cũng là ảnh số, âm thanh số; khi dùng phải ghi rõ nguồn và tôn trọng bản quyền.", en: "AI-made pictures and music are also digital data; say where they come from and respect copyright." }
        ] }
      ],
      giang: [["AI can explain and calculate, but you must check the answer yourself.", "AI có thể giải thích và tính toán, nhưng em phải tự kiểm tra lại."]],
      hoiGV: [
        ["If AI says one minute of CD sound is 1 MB, is it right?", "Nếu AI nói một phút âm thanh CD là 1 MB thì đúng không?", "No – about 10 MB (sai, khoảng 10 MB)."],
        ["Why should we check AI's answer?", "Vì sao phải kiểm tra lại câu trả lời của AI?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["copyright", "/ˈkɒpiraɪt/", "bản quyền"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ prompt và câu hỏi kiểm tra."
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
            ["sampling", "lấy mẫu"],
            ["sampling period", "chu kì lấy mẫu"],
            ["amplitude", "biên độ"],
            ["bit rate", "tốc độ bit"],
            ["pixel", "điểm ảnh"],
            ["colour depth", "độ sâu màu"],
            ["grayscale", "ảnh xám"],
            ["lossless", "không mất mát"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “bit rate” mean?", "“Bit rate” nghĩa là gì?", "The number of bits for one second of sound (tốc độ bit)."]],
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
            { cau: { vi: "PCM là viết tắt của gì?", en: "What does PCM stand for?" },
              chon: ["Personal Computer Memory", "Pulse Code Modulation", "Picture Colour Mode", "Program Code Machine"], dung: 1,
              dap: { vi: "Pulse Code Modulation – điều chế mã xung.", en: "Pulse Code Modulation." } },
            { cau: { vi: "Chu kì lấy mẫu càng nhỏ thì âm thanh số càng…", en: "The shorter the sampling period, the more … the digital sound." },
              chon: ["trung thực / faithful", "nhỏ / small", "ồn / noisy", "ngắn / short"], dung: 0,
              dap: { vi: "Càng trung thực nhưng cần nhiều dung lượng hơn.", en: "More faithful, but it needs more storage." } },
            { cau: { vi: "Định dạng âm thanh nào nén có mất mát?", en: "Which sound format is lossy?" },
              chon: ["WAV", "FLAC", "MP3"], dung: 2,
              dap: { vi: "MP3 bỏ bớt một phần thông tin, nhỏ hơn WAV khoảng 10 lần.", en: "MP3 removes part of the information; it is about 10 times smaller than WAV." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Mã màu trắng trong hệ RGB là?", en: "What is the RGB code of white?" },
              chon: ["(0, 0, 0)", "(255, 255, 255)", "(255, 0, 0)", "(128, 128, 128)"], dung: 1,
              dap: { vi: "Trắng: (255, 255, 255); đen: (0, 0, 0).", en: "White: (255, 255, 255); black: (0, 0, 0)." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: điểm ảnh.", en: "Say it in English: điểm ảnh." },
              dap: { vi: "“Pixel” /ˈpɪksl/ – picture element.", en: "“Pixel” /ˈpɪksl/ – picture element." } },
            { cau: { vi: "Ảnh màu thông dụng có độ sâu màu bao nhiêu bit?", en: "What is the colour depth of a common colour image?" },
              chon: ["1", "8", "16", "24"], dung: 3,
              dap: { vi: "24 bit: mỗi màu cơ bản 8 bit.", en: "24 bits: 8 bits for each primary colour." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Mạch chuyển tín hiệu tương tự sang tín hiệu số là?", en: "Which circuit changes an analog signal into a digital signal?" },
              chon: ["ADC", "DAC", "LED", "RGB"], dung: 0,
              dap: { vi: "ADC – Analog to Digital Converter.", en: "ADC – Analog to Digital Converter." } },
            { cau: { vi: "Ảnh đen trắng có độ sâu màu bao nhiêu?", en: "What is the colour depth of a black-and-white image?" },
              chon: ["1 bit", "2 bit", "8 bit", "24 bit"], dung: 0,
              dap: { vi: "1 bit: chỉ có đen và trắng.", en: "1 bit: only black and white." } },
            { cau: { vi: "Định dạng ảnh nào có thể có nền trong suốt?", en: "Which image format can have a transparent background?" },
              chon: [".bmp", ".jpeg", ".png"], dung: 2,
              dap: { vi: ".png – nén không mất chất lượng, có thể có nền trong suốt.", en: ".png – lossless, and it can have a transparent background." } },
            { cau: { vi: "Giải thích bằng tiếng Anh: “128 Kbps” nghĩa là gì?", en: "Explain in English: what does “128 Kbps” mean?" },
              dap: { vi: "Mỗi giây âm thanh dùng 128 kilobit dữ liệu.", en: "Each second of sound uses 128 kilobits of data." } }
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
            { vi: "Sóng âm có đồ thị liên tục gọi là tín hiệu tương tự (analog).", en: "A sound wave with a continuous graph is an analog signal.", dung: true,
              giai: { vi: "Đúng (SGK tr. 28).", en: "True (textbook p. 28)." } },
            { vi: "Chu kì lấy mẫu tăng thì lượng dữ liệu âm thanh tăng.", en: "If the sampling period increases, the amount of sound data increases.", dung: false,
              giai: { vi: "Sai. Chu kì tăng → ít mẫu mỗi giây → dữ liệu giảm.", en: "False. A longer period → fewer samples each second → less data." } },
            { vi: "Tốc độ bit là số bit cần để biểu diễn một giây âm thanh.", en: "Bit rate is the number of bits needed for one second of sound.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Tệp MP3 lớn hơn tệp WAV của cùng bản nhạc.", en: "An MP3 file is larger than the WAV file of the same song.", dung: false,
              giai: { vi: "Sai. MP3 nhỏ hơn WAV khoảng 10 lần.", en: "False. MP3 is about 10 times smaller than WAV." } },
            { vi: "Màn hình máy tính tạo màu theo hệ RGB.", en: "Computer screens make colours with the RGB system.", dung: true,
              giai: { vi: "Đúng: đỏ, xanh lá, xanh dương.", en: "True: red, green, blue." } },
            { vi: "Ảnh xám 8 bit có 8 mức xám.", en: "An 8-bit grayscale image has 8 shades of grey.", dung: false,
              giai: { vi: "Sai. 2⁸ = 256 mức xám.", en: "False. 2⁸ = 256 shades of grey." } },
            { vi: "Ảnh .jpeg được nén có mất mát nên tệp khá nhỏ.", en: "A .jpeg image is compressed with some loss, so the file is quite small.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Công nghệ web chỉ dùng được ảnh .jpeg.", en: "Web technology can only use .jpeg images.", dung: false,
              giai: { vi: "Sai. Web dùng được .png, .gif, .svg, .webp…", en: "False. The web can also use .png, .gif, .svg, .webp…" } }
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
          { vi: "Âm thanh được số hoá (PCM) bằng cách lấy mẫu biên độ theo chu kì lấy mẫu; chu kì càng nhỏ, thang càng chi tiết thì âm thanh càng trung thực nhưng càng tốn dung lượng.", en: "Sound is digitised (PCM) by sampling the amplitude at each sampling period; a shorter period and a finer scale give more faithful sound but need more storage." },
          { vi: "Có định dạng âm thanh nén không mất mát (lossless) và nén có giảm chất lượng ở mức chấp nhận được (như MP3).", en: "Some sound formats are lossless; others reduce quality to an acceptable level (such as MP3)." },
          { vi: "Ảnh màu thông dụng theo hệ RGB, mỗi điểm ảnh 24 bit (mỗi màu 8 bit, từ 0 đến 255); ảnh xám thông dụng 8 bit – 256 mức xám.", en: "Common colour images use RGB with 24 bits per pixel (8 bits per colour, 0 to 255); common grayscale images use 8 bits – 256 shades of grey." },
          { vi: "Có nhiều định dạng ảnh (.bmp, .jpeg, .png…), mỗi định dạng có mức lưu trữ và hiệu ứng thể hiện khác nhau.", en: "There are many image formats (.bmp, .jpeg, .png…), each with its own storage size and display features." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: một ảnh 100 × 100 điểm ảnh, ảnh xám 8 bit, chưa nén có dung lượng là:", en: "Exit ticket: a 100 × 100 pixel, 8-bit grayscale image, uncompressed, takes:" },
          chon: [{ vi: "800 byte", en: "800 bytes" }, { vi: "10 000 byte", en: "10,000 bytes" }, { vi: "80 000 byte", en: "80,000 bytes" }, { vi: "30 000 byte", en: "30,000 bytes" }],
          dung: 1,
          giai: { vi: "100 × 100 × 8 = 80 000 bit = 10 000 byte (mỗi điểm ảnh 1 byte).", en: "100 × 100 × 8 = 80,000 bits = 10,000 bytes (1 byte per pixel)." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 2 (lưu ảnh bằng Paint với 4 định dạng, ghi kích thước tệp) và chuẩn bị Bài 7: Thực hành sử dụng thiết bị số thông dụng.", en: "Homework: do Application 2 (save a picture in Paint in 4 formats and write down the file sizes) and prepare for Lesson 7: Practice using common digital devices." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between lossless and lossy?", "Lossless và lossy khác nhau thế nào?", "Lossless keeps all the data; lossy removes some information (lossless giữ nguyên dữ liệu; lossy bỏ bớt thông tin)."]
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
/* Trên slide, mũi tên (phông Wingdings/Symbol) là kí tự U+F0E0 nằm giữa hai dấu cách: khóa viết "  " (hai dấu cách) được đổi thành "  ". */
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
              "analog",
              "/ˈænəlɒɡ/",
              "tương tự (liên tục)"
            ],
            [
              "sampling",
              "/ˈsɑːmplɪŋ/",
              "lấy mẫu"
            ],
            [
              "bit rate",
              "/bɪt reɪt/",
              "tốc độ bit"
            ],
            [
              "compress",
              "/kəmˈpres/",
              "nén"
            ],
            [
              "lossy",
              "/ˈlɒsi/",
              "mất dữ liệu (nén)"
            ],
            [
              "pixel",
              "/ˈpɪksl/",
              "điểm ảnh"
            ],
            [
              "colour depth",
              "/ˈkʌlə depθ/",
              "độ sâu màu"
            ],
            [
              "RGB",
              "/ˌɑː dʒiː ˈbiː/",
              "hệ màu đỏ – lục – lam"
            ],
            [
              "format",
              "/ˈfɔːmæt/",
              "định dạng"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "analog",
        "/ˈænəlɒɡ/",
        "tương tự (liên tục)"
      ],
      [
        "sampling",
        "/ˈsɑːmplɪŋ/",
        "lấy mẫu"
      ],
      [
        "bit rate",
        "/bɪt reɪt/",
        "tốc độ bit"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: analog.",
        "Các em nghe và nhắc lại: analog."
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
          "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này (có ô Python chạy ngay trên trang).",
          "en": "Computer, TV (or projector), speakers; this bilingual slideshow (Python runs on the page)."
        },
        {
          "vi": "Một tệp nhạc và một ảnh lưu ở vài định dạng khác nhau (WAV, MP3; BMP, PNG, JPEG) để so sánh dung lượng.",
          "en": "A song and a picture saved in several formats (WAV, MP3; BMP, PNG, JPEG) to compare file sizes."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 6 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 6 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô Python và Worksheet 6 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The file size is …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, the Python cells and Worksheet 6 in English. Beginner classes: Level 1 – only the word list and the frame “The file size is …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "analog",
          "am": "/ˈænəlɒɡ/",
          "nghia": "tương tự (liên tục)",
          "cau": "A sound wave is an analog signal."
        },
        {
          "tu": "sampling",
          "am": "/ˈsɑːmplɪŋ/",
          "nghia": "lấy mẫu",
          "cau": "Sampling measures the sound wave at equal time steps."
        },
        {
          "tu": "bit rate",
          "am": "/bɪt reɪt/",
          "nghia": "tốc độ bit",
          "cau": "A higher bit rate gives better sound."
        },
        {
          "tu": "compress",
          "am": "/kəmˈpres/",
          "nghia": "nén",
          "cau": "MP3 compresses sound and makes the file smaller."
        },
        {
          "tu": "lossy",
          "am": "/ˈlɒsi/",
          "nghia": "mất dữ liệu (nén)",
          "cau": "JPEG is a lossy format."
        },
        {
          "tu": "pixel",
          "am": "/ˈpɪksl/",
          "nghia": "điểm ảnh",
          "cau": "A bitmap image is a grid of pixels."
        },
        {
          "tu": "colour depth",
          "am": "/ˈkʌlə depθ/",
          "nghia": "độ sâu màu",
          "cau": "With 24-bit colour depth, each pixel has 3 bytes."
        },
        {
          "tu": "RGB",
          "am": "/ˌɑː dʒiː ˈbiː/",
          "nghia": "hệ màu đỏ – lục – lam",
          "cau": "RGB mixes red, green and blue light."
        },
        {
          "tu": "format",
          "am": "/ˈfɔːmæt/",
          "nghia": "định dạng",
          "cau": "PNG is an image format that supports transparency."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả quy trình",
              "en": "Describing a process"
            },
            "mau": [
              "First, we sample the sound wave. Then, we round each value. Finally, we store the values in binary.",
              "The converter changes the analog signal into digital data."
            ]
          },
          {
            "chucNang": {
              "vi": "Tính toán",
              "en": "Calculating"
            },
            "mau": [
              "The image has 800 times 600 pixels.",
              "The file size is about 1.4 megabytes."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh",
              "en": "Comparing"
            },
            "mau": [
              "An MP3 file is smaller than a WAV file.",
              "A higher colour depth gives more shades but a bigger file."
            ]
          },
          {
            "chucNang": {
              "vi": "Lựa chọn và giải thích",
              "en": "Choosing and explaining"
            },
            "mau": [
              "I choose PNG because it keeps a transparent background.",
              "I download the 128 kbps version because it saves data."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi mô tả ba bước số hoá âm thanh, khi đọc kết quả tính dung lượng trong ô Python, khi chọn định dạng tệp và khi chơi trò chơi ôn tập.",
          "en": "Students use English when they describe the three steps of digitising sound, read the file sizes calculated in Python, choose file formats and play the review games."
        }
      },
      "c4": {
        "content": {
          "vi": "Số hoá âm thanh bằng PCM: lấy mẫu, lượng tử hoá, lưu nhị phân; tốc độ bit; ảnh bitmap, điểm ảnh, độ sâu màu, RGB; định dạng tệp và nén.",
          "en": "Digitising sound with PCM: sampling, rounding, storing in binary; bit rate; bitmap images, pixels, colour depth, RGB; file formats and compression."
        },
        "communication": {
          "vi": "Dùng mẫu câu mô tả quy trình, tính toán, so sánh, lựa chọn.",
          "en": "Use frames to describe a process, calculate, compare and choose."
        },
        "cognition": {
          "vi": "Tính dung lượng tệp âm thanh, ảnh; so sánh chất lượng với dung lượng.",
          "en": "Calculate sound and image file sizes; weigh quality against size."
        },
        "culture": {
          "vi": "Tôn trọng bản quyền âm nhạc, hình ảnh; dùng dữ liệu 4G tiết kiệm.",
          "en": "Respect copyright for music and images; use mobile data wisely."
        }
      },
      "phieu": {
        "tomTat": [
          "Sound is an analog wave. Pulse code modulation (PCM) digitises it in three steps: sampling, representing the sample values with a fixed number of bits, and storing them in binary.",
          "Bit rate (bps) = number of samples per second × bits per sample. A higher bit rate is more faithful but makes a bigger file.",
          "Sound formats: WAV (not compressed), FLAC (lossless), MP3 (lossy, small).",
          "A bitmap image is a grid of pixels. Colour depth is the number of bits for each pixel; RGB with 24 bits gives about 16.7 million colours.",
          "Image size in bits = width × height × colour depth. Formats: BMP (not compressed), PNG (lossless, transparent background), JPEG (lossy)."
        ],
        "viDu": {
          "de": "An image is 800 × 600 pixels with 24-bit colour depth. How big is it without compression?",
          "buoc": [
            "Step 1 – Number of pixels: 800 × 600 = 480,000.",
            "Step 2 – Each pixel uses 24 bits = 3 bytes, so 480,000 × 3 = 1,440,000 bytes.",
            "Step 3 – 1,440,000 ÷ 1,024 ÷ 1,024 ≈ 1.37 MB."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which image format can keep a transparent background?",
            "chon": [
              "BMP",
              "JPEG",
              "PNG",
              "MP3"
            ],
            "dung": 2,
            "dap": "C. PNG."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "pixel",
                "điểm ảnh"
              ],
              [
                "sampling",
                "lấy mẫu"
              ],
              [
                "compress",
                "nén"
              ],
              [
                "colour depth",
                "độ sâu màu"
              ]
            ],
            "dap": "1 – điểm ảnh; 2 – lấy mẫu; 3 – nén; 4 – độ sâu màu."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "A sound wave is an analog signal.",
                "dung": true
              },
              {
                "en": "A higher bit rate gives a smaller file.",
                "dung": false
              },
              {
                "en": "MP3 is a lossy format.",
                "dung": true
              },
              {
                "en": "An 8-bit grayscale image has 8 shades of grey.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F (8 bits give 256 shades)."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: With 8 bits per pixel we can show ______ colours; with 24 bits, each pixel takes ______ bytes.",
            "dap": "256; 3."
          },
          {
            "loai": "giaiThich",
            "de": "You will post a photo of your class on the school website. Which format do you choose, JPEG or BMP? Explain in one or two English sentences.",
            "dap": "Example: I choose JPEG because the file is much smaller and loads faster, and the quality is still good for a photo."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 6 (Dữ liệu âm thanh và hình ảnh)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Mô tả được ba bước số hoá âm thanh (PCM).",
            "en": "Describes the three steps of digitising sound (PCM)."
          },
          {
            "vi": "Giải thích được điểm ảnh, độ sâu màu; tính được dung lượng ảnh bitmap.",
            "en": "Explains pixels and colour depth; calculates the size of a bitmap image."
          },
          {
            "vi": "So sánh được một số định dạng tệp âm thanh, hình ảnh.",
            "en": "Compares some sound and image file formats."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: sampling, bit rate, pixel, colour depth, compress.",
            "en": "Uses the key words correctly: sampling, bit rate, pixel, colour depth, compress."
          },
          {
            "vi": "Mô tả quy trình bằng First, Then, Finally.",
            "en": "Describes the process with First, Then, Finally."
          }
        ],
        "exit": [
          {
            "vi": "Một ảnh 100 × 100 điểm, độ sâu màu 8 bit nặng bao nhiêu byte?",
            "en": "How many bytes is a 100 × 100 image with 8-bit colour depth?"
          },
          {
            "vi": "Viết một câu tiếng Anh so sánh MP3 và WAV.",
            "en": "Write one English sentence comparing MP3 and WAV."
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
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; the lesson outline."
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
            "en": "T sums up and shows the outline (slide 5).",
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
          "vi": "Hình thành kiến thức 1: dữ liệu âm thanh",
          "en": "New knowledge 1: sound data"
        },
        "slide": [
          6,
          15
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Mô tả ba bước số hoá âm thanh; hiểu tốc độ bit; biết định dạng tệp âm thanh.",
          "en": "Describe the three steps of digitising sound; understand bit rate; know sound file formats."
        },
        "noiDung": {
          "vi": "Sóng âm; PCM: lấy mẫu, biểu diễn giá trị mẫu, lưu nhị phân; tốc độ bit; ô Python lấy mẫu; định dạng WAV, MP3; câu hỏi; câu hỏi nhanh 1; ô Python dung lượng tệp.",
          "en": "Sound waves; PCM: sampling, sample values, binary storage; bit rate; the sampling Python cell; WAV and MP3; questions; Quick check 1; the file-size Python cell."
        },
        "sanPham": {
          "vi": "Sơ đồ ba bước trong vở; đáp án câu hỏi; dung lượng tệp tính được.",
          "en": "A three-step diagram in notebooks; answers; calculated file sizes."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–10 và 12, giao câu hỏi (slide 13).",
            "en": "T presents slides 6–10 and 12 and sets the questions (slide 13).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chạy ô Python (slide 11, 15), nghe so sánh hai tệp nhạc, làm câu hỏi theo cặp.",
            "en": "Ss run the Python cells (slides 11, 15), listen to two versions of a song and answer in pairs.",
            "noi": [
              [
                "Which one sounds better? Which file is bigger?",
                "Bản nào nghe hay hơn? Tệp nào nặng hơn?"
              ]
            ]
          },
          "baoCao": {
            "vi": "Cặp trả lời; cả lớp làm câu hỏi nhanh 1 (slide 14).",
            "en": "Pairs answer; the class does Quick check 1 (slide 14).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt ba bước PCM và quan hệ tốc độ bit – chất lượng – dung lượng.",
            "en": "T sums up the PCM steps and how bit rate affects quality and size.",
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
          "vi": "Hình thành kiến thức 2: dữ liệu hình ảnh",
          "en": "New knowledge 2: image data"
        },
        "slide": [
          16,
          23
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Biết điểm ảnh, độ sâu màu, RGB; tính dung lượng ảnh; biết định dạng ảnh.",
          "en": "Know pixels, colour depth and RGB; calculate image size; know image formats."
        },
        "noiDung": {
          "vi": "Ảnh bitmap; RGB; độ sâu màu; ô Python dung lượng ảnh; BMP, PNG, JPEG, GIF; câu hỏi; câu hỏi nhanh 2.",
          "en": "Bitmap images; RGB; colour depth; the image-size Python cell; BMP, PNG, JPEG, GIF; questions; Quick check 2."
        },
        "sanPham": {
          "vi": "Phép tính dung lượng ảnh; bảng so sánh định dạng.",
          "en": "An image-size calculation; a table comparing formats."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 17–19 và 21, giao câu hỏi (slide 22).",
            "en": "T presents slides 17–19 and 21 and sets the questions (slide 22).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS tính dung lượng ảnh, kiểm tra bằng ô Python (slide 20).",
            "en": "Ss calculate image sizes and check with the Python cell (slide 20).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc “The file size is …”; làm câu hỏi nhanh 2 (slide 23).",
            "en": "Ss say “The file size is …” and do Quick check 2 (slide 23).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt công thức dung lượng và đặc điểm từng định dạng.",
            "en": "T sums up the size formula and each format.",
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
          24,
          31
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vận dụng tính dung lượng, chọn chất lượng nhạc, so sánh định dạng ảnh; củng cố.",
          "en": "Apply size calculations, choose music quality, compare image formats; consolidate."
        },
        "noiDung": {
          "vi": "Bài tập SGK; ô Python đĩa CD 650 MB; chọn chất lượng tải nhạc; so sánh định dạng ảnh; dùng AI và bản quyền; Ghép thẻ, Hộp quà, Đúng/Sai.",
          "en": "Textbook exercises; the 650 MB CD Python cell; choosing music quality; comparing image formats; AI and copyright; matching, mystery boxes, true/false."
        },
        "sanPham": {
          "vi": "Lời giải bài tập; lựa chọn có giải thích; kết quả trò chơi.",
          "en": "Exercise solutions; explained choices; game results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 24), vận dụng (slide 26–28), trò chơi (slide 29–31).",
            "en": "T sets the exercises (slide 24), the applications (slides 26–28) and the games (slides 29–31).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm bài, chạy ô Python (slide 25), lưu ảnh bằng Save As ở ba định dạng nếu có máy.",
            "en": "Ss solve, run the Python cell (slide 25) and save a picture in three formats if computers are available.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nêu lựa chọn theo mẫu “I choose … because …”.",
            "en": "Ss give their choices with “I choose … because …”.",
            "noi": [
              [
                "Which format do you choose, and why?",
                "Em chọn định dạng nào, vì sao?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chữa bài, tổng điểm, nhắc tôn trọng bản quyền.",
            "en": "T corrects, totals the points and reminds Ss to respect copyright.",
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
          32,
          33
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hệ thống ý chính; phiếu ra lớp.",
          "en": "Review the key points; exit ticket."
        },
        "noiDung": {
          "vi": "Ghi nhớ; phiếu ra lớp; Worksheet 6; chuẩn bị Bài 7.",
          "en": "Key points; exit ticket; Worksheet 6; preparing Lesson 7."
        },
        "sanPham": {
          "vi": "Phiếu ra lớp; nhiệm vụ về nhà.",
          "en": "Exit tickets; homework."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu tóm tắt và phiếu ra lớp (slide 32).",
            "en": "T shows the summary and exit ticket (slide 32).",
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
            "vi": "GV nhận xét, giao Worksheet 6, dặn chuẩn bị Bài 7 (slide 33).",
            "en": "T comments, sets Worksheet 6 and asks Ss to prepare Lesson 7 (slide 33).",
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
