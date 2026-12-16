/* Bài giảng song ngữ – Tin học 10 – Bài 1. Thông tin và xử lí thông tin
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa số trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai01",
  pptx: "tin10-bai01/",
  tieuDe: { vi: "Bài 1. Thông tin và xử lí thông tin", en: "Lesson 1. Information and information processing" },

  dich: {
    "BÀI 1:": "LESSON 1:",
    "THÔNG TIN VÀ XỬ LÍ THÔNG TIN": "INFORMATION AND INFORMATION PROCESSING",
    "MỤC TIÊU": "OBJECTIVES",
    "Phân biệt thông tin và dữ liệu": "Tell the difference between information and data",
    "Chuyển đổi giữa các đơn vị lưu trữ dữ liệu": "Convert between units of data storage",
    "Ưu điểm của việc lưu trữ, xử lí và truyền thông tin bằng thiết bị số": "The advantages of storing, processing and transmitting information with digital devices",
    "THÔNG TIN VÀ DỮ LIỆU 1": "INFORMATION AND DATA 1",
    "ĐƠN VỊ LƯU TRỮ DỮ LIỆU 2": "UNITS OF DATA STORAGE 2",
    "LƯU TRỮ, XỬ LÍ VÀ TRUYỀN THÔNG BẰNG THIẾT BỊ SỐ 3": "STORING, PROCESSING AND TRANSMITTING INFORMATION WITH DIGITAL DEVICES 3",
    "a) Quá trình xử lí thông tin": "a) The information processing cycle",
    "Dữ liệu": "Data",
    "Dữ liệu:": "Data:",
    "-Văn bản": "-Text",
    "-Hình ảnh": "-Images",
    "-Âm thanh": "-Sound",
    "Thông tin": "Information",
    "Thời tiết rất nóng": "The weather is very hot",
    "Xe cộ phải dừng lại": "Vehicles must stop",
    "Thông tin:": "Information:",
    "-Hiểu biết của con người": "-Human knowledge and understanding",
    "-Ý nghĩa của dữ liệu": "-The meaning of data",
    "Xử lí dữ liệu": "Processing data",
    "Tiếp nhận dữ liệu": "Receiving data",
    "Đưa ra kết quả": "Giving the result",
    "-Trong máy tính, dữ liệu là thông tin đã được đưa vào máy tính để máy tính có thể nhận biết và xử lí được.": "-In computing, data is information that has been put into a computer so that the computer can recognise and process it.",
    "-Trong máy tính, xử lí thông tin chính là xử lí dữ liệu.": "-In a computer, processing information means processing data.",
    "b) Phân biệt dữ liệu và thông tin": "b) Data and information are different",
    "Bài giảng môn ngữ văn": "A Literature lesson",
    "Nhiều dữ liệu cùng mang một thông tin": "Many kinds of data can carry the same information",
    "Trời rất nóng": "It is very hot",
    "Sốt cao": "A high fever",
    "Cùng một bộ dữ liệu có thể mang nhiều thông tin khác nhau": "The same data can carry different information",
    "Thông tin có tính toàn vẹn": "Information has integrity",
    "Nếu có dữ liệu đầy đủ, thông tin sẽ được hiểu đúng": "With complete data, information is understood correctly",
    "Nếu thiếu dữ liệu, thông tin có thể bị hiểu sai hoặc không xác định được thông tin": "With missing data, information can be misunderstood or cannot be found at all",
    "Ví dụ:": "Example:",
    "Tính nhiệt độ trung bình trong ngày, đo nhiệt độ của 4 buổi: sáng, trưa, chiều, tối và lấy trung bình cộng.": "To find the average temperature of a day, we measure it 4 times – morning, noon, afternoon and evening – and take the mean.",
    "Sáng": "Morning",
    "Trưa": "Noon",
    "Chiều": "Afternoon",
    "Tối": "Evening",
    "Kết quả": "Result",
    "26.50C (mát mẻ)": "26.5°C (cool)",
    "300C (nóng)": "30°C (hot)",
    "Cả 3 bạn đều nói đúng": "All three students are right",
    "Không thể đồng nhất thông tin và dữ liệu": "Information and data are not the same thing",
    "1. Ví dụ thông tin có nhiều cách thể hiện dữ liệu khác nhau:": "1. An example of one piece of information shown by different kinds of data:",
    "-Thông tin: dừng lại quan sát, nếu không có tàu mới được băng qua.": "-Information: stop and look; cross only when there is no train.",
    "-Dữ liệu:": "-Data:",
    "2. Ví dụ dữ liệu thể hiện nhiều thông tin khác nhau:": "2. An example of one piece of data that carries different information:",
    "-Dữ liệu: tiếng trống (dữ liệu âm thanh)": "-Data: the sound of a drum (sound data)",
    "-Thông tin:": "-Information:",
    "Tiếng trống trong trường học báo hiệu giờ vào lớp, giờ ra chơi,…": "At school, the drum tells us when lessons start, when break time starts, …",
    "Tiếng trống trên sân vận động cổ vũ tinh thần thi đấu của vận động viên": "At a stadium, the drum cheers the athletes on",
    "Tính toàn vẹn: nhịp trống đánh trong trường học khác nhịp trống đánh ở sân vận động, ở trường (3 tiếng), ở sân vận động (đánh liên hồi). Nếu đánh sai sẽ thể hiện thông tin bị sai.": "Integrity: the drum beats at school are different from the beats at a stadium – at school, 3 beats; at a stadium, many fast beats. If the beats are wrong, the information is wrong.",
    "Dữ liệu được lưu trữ như thế nào?": "How is data stored?",
    "Ký tự": "Character",
    "Dãy bit biểu diễn": "Bit sequence",
    "Đơn vị cơ bản lưu trữ dữ liệu": "The basic unit of data storage",
    "Các đơn vị lưu trữ dữ liệu": "Units of data storage",
    "Thiết bị làm việc với thông tin số như lưu trữ, truyền dữ liệu hay xử lí thông tin số": "Devices that work with digital information: they store, transmit or process digital data",
    "Thiết bị số là gì?": "What is a digital device?",
    "Lưu trữ lượng thông tin lớn": "Store a large amount of information",
    "Tìm kiếm thông tin dễ dàng và nhanh chóng": "Find information easily and quickly",
    "Lưu trữ": "Storage",
    "Xử lí thông tin với tốc độ nhanh và chính xác": "Process information fast and accurately",
    "Xử lí": "Processing",
    "Thông tin được truyền đi với tốc độ nhanh và độ tin cậy cao": "Information is sent at high speed and is very reliable",
    "Truyền thông": "Communication",
    "Thẻ nhớ": "Memory card",
    "Bộ thu phát wifi": "Wi-Fi router",
    "Máy tính xách tay": "Laptop",
    "Ví dụ về thiết bị số": "Examples of digital devices",
    "1. So sánh việc gửi thư theo đường bưu điện và gửi thư điện tử:": "1. Compare sending a letter by post and sending an email:",
    "Gửi thư theo đường bưu điện": "Sending a letter by post",
    "Gửi thư điện tử": "Sending an email",
    "Phương tiện": "Means",
    "Truyền tay hoặc bằng các phương tiện chuyên chở như máy bay, xe đưa thư": "By hand or by vehicles such as planes and mail vans",
    "Thời gian": "Time",
    "Mất nhiều thời gian": "It takes a long time",
    "Gần như tức thời": "Almost instant",
    "Chi phí": "Cost",
    "Tốn kém": "Expensive",
    "Chi phí thấp": "Low cost",
    "2. Dung lượng để lưu trữ 2000 cuốn sách là:": "2. The storage needed for 2000 books is:",
    "Thẻ nhớ 256GB là đủ để chứa 2000 cuốn sách đó": "A 256 GB memory card is enough to hold those 2000 books",
    "LUYỆN TẬP": "EXERCISES",
    "1. Từ dữ liệu điểm các môn học của học sinh, có thể rút ra thông tin học sinh đó thuộc loại nào: giỏi, khá, trung bình hay yếu.": "1. From a student's marks in all subjects, we can find out the student's level: excellent, good, average or weak.",
    "- Cách xử lí để có được thông tin đó là: tính trung bình cộng điểm các môn học của từng học sinh, sau đó phân loại ra: giỏi (>8.0), khá (từ 6.5\uF0E08.0), trung bình (5.0\uF0E06.5), yếu (<5.0)": "- How to process the data: find the mean mark of all subjects for each student, then classify: excellent (>8.0), good (6.5 → 8.0), average (5.0 → 6.5), weak (<5.0)",
    "2. Độ lớn trung bình của một bức ảnh: (438+585+418+741)/4=545.5KB": "2. The average size of one photo: (438+585+418+741)/4=545.5KB",
    "Đổi: 16GB = 16 x 1024MB = 16 x 1048576KB = 16777216KB": "Convert: 16GB = 16 x 1024MB = 16 x 1048576KB = 16777216KB",
    "Thẻ nhớ 16GB có thể chứa được:": "A 16 GB memory card can hold:",
    "16777216/545.5=30755 (bức ảnh)": "16777216/545.5=30755 (photos)",
    "VẬN DỤNG": "APPLICATION",
    "Điều đó có lợi là:": "The benefits are:",
    "Thông tin được ghi vào chip nhớ và được đọc trực tiếp: có thể tích hợp nhiều loại giấy tờ vào thẻ căn cước như thẻ BHYT, thẻ ngân hàng, giấy phép lái xe": "Information is stored in the memory chip and can be read directly: many documents can be linked to the ID card, such as the health insurance card, bank cards and the driving licence",
    "Thông tin được mã hóa: được bảo mật, tránh giả mạo, …": "Information is encoded: it is kept secure and hard to fake, …",
    "2. Vai trò của thiết bị số trong việc làm thay đổi việc chụp ảnh là:": "2. How digital devices have changed photography:",
    "Máy ảnh cơ chỉ có chức năng chụp ảnh": "A film camera can only take photos",
    "Máy ảnh số có thể vừa chụp ảnh vừa xử lí bức ảnh làm cho nó đẹp hơn, vừa có thể lưu các bức ảnh.": "A digital camera can take photos, edit them to make them look better, and store them."
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Welcome to Grade 10 Informatics! Today we learn Lesson 1: Information and information processing.", "Chào mừng các em đến với Tin học 10! Hôm nay chúng ta học Bài 1: Thông tin và xử lí thông tin."],
        ["Informatics is the science of processing information automatically, mainly with computers.", "Tin học là khoa học nghiên cứu việc xử lí thông tin tự động, chủ yếu bằng máy tính."]
      ],
      lenh: [
        ["Open your textbooks to page 6, please.", "Các em mở sách trang 6."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["information", "/ˌɪnfəˈmeɪʃn/", "thông tin"], ["processing", "/ˈprəʊsesɪŋ/", "xử lí"], ["informatics", "/ˌɪnfəˈmætɪks/", "tin học"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, tell the difference between information and data.", "Thứ nhất, phân biệt thông tin và dữ liệu."],
        ["Second, convert between units of data storage, like bytes, kilobytes and megabytes.", "Thứ hai, chuyển đổi giữa các đơn vị lưu trữ dữ liệu như byte, kilobyte, megabyte."],
        ["Third, the advantages of digital devices.", "Thứ ba, ưu điểm của thiết bị số."]
      ],
      hoiGV: [
        ["Who can read the second objective aloud?", "Em nào đọc to mục tiêu thứ hai?", "Convert between units of data storage."],
        ["Can you name a digital device in this room?", "Em kể tên một thiết bị số trong phòng này?", "A computer, a projector, a phone… (máy tính, máy chiếu, điện thoại…)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["data", "/ˈdeɪtə/", "dữ liệu"], ["digital device", "/ˈdɪdʒɪtl dɪˈvaɪs/", "thiết bị số"], ["convert", "/kənˈvɜːt/", "chuyển đổi"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "DATA",
          hang: [
            { dap: "KEYBOARD", vt: 7, goiY: { vi: "Thiết bị có nhiều phím, dùng để gõ chữ và số vào máy tính.", en: "A device with many keys. We use it to type letters and numbers into a computer." } },
            { dap: "SCANNER", vt: 2, goiY: { vi: "Thiết bị “chụp” trang giấy, bức ảnh và đưa vào máy tính thành tệp hình ảnh.", en: "A device that copies a page or a photo into the computer as an image file." } },
            { dap: "COMPUTER", vt: 5, goiY: { vi: "Máy xử lí thông tin tự động – công cụ chính của môn Tin học.", en: "A machine that processes information automatically – the main tool of Informatics." } },
            { dap: "SPEAKER", vt: 3, goiY: { vi: "Thiết bị phát ra âm thanh từ máy tính.", en: "A device that plays sound from the computer." } }
          ],
          loiKet: { vi: "DATA – dữ liệu! Hôm nay ta tìm hiểu dữ liệu và thông tin khác nhau thế nào.", en: "DATA! Today we learn how data and information are different." }
        } }
      ],
      giang: [
        ["Let's play a game! There are four rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có bốn hàng ngang và một từ khóa bí mật."],
        ["The rows are names of devices you learned in lower grades.", "Các hàng ngang là tên các thiết bị các em đã học ở lớp dưới."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "S-C-A-N-N-E-R…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "DATA (dữ liệu)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn tên các thiết bị vào/ra đã học ở THCS (bàn phím, máy quét, máy tính, loa) và dẫn vào bài: từ khóa DATA. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Bảng điểm dùng chung cho cả bài (các trò ôn tập cuối bài cộng tiếp)."
    },

    /* ===== 3. Ba nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: information and data. Part two: units of data storage. Part three: digital devices.", "Phần 1: thông tin và dữ liệu. Phần 2: đơn vị lưu trữ dữ liệu. Phần 3: thiết bị số."]
      ],
      tu: [["storage", "/ˈstɔːrɪdʒ/", "lưu trữ"], ["transmit", "/trænzˈmɪt/", "truyền"]],
      meo: "Đã sửa trên trang web: tiêu đề mục 3 “… BẰNG DỮ LIỆU SỐ” → “… BẰNG THIẾT BỊ SỐ” (đúng như SGK và slide 19–23). Cùng lỗi ở slide 13 cũng đã sửa. Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 4. Dữ liệu và thông tin ===== */
    {
      ppt: 4, tieu: { vi: "Dữ liệu và thông tin", en: "Data and information" },
      giang: [
        ["Look at the pictures. 39 degrees Celsius is data. When we read it, we understand: the weather is very hot. That is information.", "Nhìn các hình. 39°C là dữ liệu. Khi đọc nó, ta hiểu: thời tiết rất nóng. Đó là thông tin."],
        ["A red traffic light is data. The information is: vehicles must stop.", "Đèn đỏ là dữ liệu. Thông tin là: xe cộ phải dừng lại."],
        ["Data can be text, images, sound… Information is what we understand – the meaning of data.", "Dữ liệu có thể là văn bản, hình ảnh, âm thanh… Thông tin là hiểu biết của con người – ý nghĩa của dữ liệu."]
      ],
      hoiGV: [
        ["What kinds of data can you name?", "Em kể các dạng dữ liệu?", "Text, images, sound, numbers (văn bản, hình ảnh, âm thanh, số)."],
        ["Information is the … of data?", "Thông tin là … của dữ liệu?", "The meaning (ý nghĩa)."]
      ],
      tu: [["meaning", "/ˈmiːnɪŋ/", "ý nghĩa"], ["text", "/tekst/", "văn bản"], ["image", "/ˈɪmɪdʒ/", "hình ảnh"], ["sound", "/saʊnd/", "âm thanh"], ["knowledge", "/ˈnɒlɪdʒ/", "hiểu biết"]],
      meo: "SGK tr. 6: “Thông tin là tất cả những gì mang lại cho chúng ta hiểu biết.” Trên slide “390C” là số 0 viết nhỏ phía trên (thay cho kí hiệu độ °), đọc là “39 độ C” / “thirty-nine degrees Celsius”."
    },

    /* ===== 5. Quá trình xử lí ===== */
    {
      ppt: 5, tieu: { vi: "Quá trình xử lí thông tin", en: "The information processing cycle" },
      giang: [
        ["A computer processes information in three steps.", "Máy tính xử lí thông tin qua ba bước."],
        ["Step 1: receiving data – from a keyboard, a scanner… Step 2: processing data in memory. Step 3: giving the result – on the screen, or saving it on a memory card.", "Bước 1: tiếp nhận dữ liệu – từ bàn phím, máy quét… Bước 2: xử lí dữ liệu trong bộ nhớ. Bước 3: đưa ra kết quả – lên màn hình hoặc lưu vào thẻ nhớ."],
        ["For example, we type 2 + 3, the computer adds, and the screen shows 2 + 3 = 5.", "Ví dụ, ta gõ 2 + 3, máy tính cộng và màn hình hiện 2 + 3 = 5."],
        ["In computing, data is information that has been put into a computer. Processing information means processing data.", "Trong tin học, dữ liệu là thông tin đã được đưa vào máy tính. Xử lí thông tin chính là xử lí dữ liệu."]
      ],
      hoiGV: [
        ["What are the three steps?", "Ba bước là gì?", "Receiving data, processing data, giving the result (tiếp nhận, xử lí, đưa ra kết quả)."],
        ["Is the keyboard used in step 1 or step 3?", "Bàn phím dùng ở bước 1 hay bước 3?", "Step 1 – receiving data (bước 1)."]
      ],
      lenh: [["Copy the three steps into your notebook.", "Các em chép ba bước vào vở."]],
      tu: [["receive", "/rɪˈsiːv/", "tiếp nhận"], ["process", "/ˈprəʊses/", "xử lí"], ["result", "/rɪˈzʌlt/", "kết quả"], ["input", "/ˈɪnpʊt/", "đầu vào"], ["output", "/ˈaʊtpʊt/", "đầu ra"]],
      meo: "SGK Hình 1.1 tr. 6: đầu vào và đầu ra đều có thể là dữ liệu hoặc thông tin. Có thể hỏi thêm: “máy tính có tự nhận thức được thông tin không?” → không, máy tính chỉ là công cụ hỗ trợ con người."
    },

    /* ===== 6. Nhiều dữ liệu – một thông tin (video) ===== */
    {
      ppt: 6, tieu: { vi: "Nhiều dữ liệu cùng mang một thông tin", en: "Many kinds of data, one piece of information" },
      giang: [
        ["A Literature lesson is information. It can be stored as many kinds of data:", "Một bài giảng Ngữ văn là thông tin. Nó có thể lưu bằng nhiều loại dữ liệu:"],
        ["notes in your notebook, the teacher's Word file, or a video of the lesson.", "bài ghi trong vở, tệp Word bài soạn của cô giáo, hoặc video ghi lại tiết giảng."],
        ["So many kinds of data can carry the same information.", "Vậy nhiều dữ liệu có thể cùng mang một thông tin."]
      ],
      hoiGV: [
        ["Name three kinds of data for the same lesson.", "Kể ba loại dữ liệu của cùng một bài giảng.", "Notes, a Word file, a video (bài ghi, tệp Word, video)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["lesson", "/ˈlesn/", "bài học, tiết học"], ["notebook", "/ˈnəʊtbʊk/", "vở"], ["video", "/ˈvɪdiəʊ/", "video"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 7. Một dữ liệu – nhiều thông tin ===== */
    {
      ppt: 7, tieu: { vi: "Một dữ liệu – nhiều thông tin", en: "One piece of data, different information" },
      giang: [
        ["Now look at 39 degrees. In a weather report, it means: it is very hot.", "Bây giờ nhìn 39 độ. Trong bản tin thời tiết, nó nghĩa là: trời rất nóng."],
        ["In a medical record, 39 degrees means: a high fever.", "Trong bệnh án, 39 độ nghĩa là: sốt cao."],
        ["So the same data can carry different information.", "Vậy cùng một dữ liệu có thể mang nhiều thông tin khác nhau."]
      ],
      hoiGV: [
        ["What does 39 °C mean in a weather report? And in a hospital?", "39 °C trong bản tin thời tiết nghĩa là gì? Còn trong bệnh viện?", "Very hot weather; a high fever (trời rất nóng; sốt cao)."]
      ],
      tu: [["fever", "/ˈfiːvə(r)/", "sốt"], ["weather report", "/ˈweðə rɪˌpɔːt/", "bản tin thời tiết"], ["medical record", "/ˈmedɪkl ˈrekɔːd/", "bệnh án"]]
    },

    /* ===== 8. Tính toàn vẹn ===== */
    {
      ppt: 8, tieu: { vi: "Thông tin có tính toàn vẹn", en: "Information has integrity" },
      giang: [
        ["Information has integrity. With complete data, we understand the information correctly.", "Thông tin có tính toàn vẹn. Có đủ dữ liệu thì ta hiểu đúng thông tin."],
        ["Example: we measure the temperature four times: 24, 32, 28 and 22 degrees. The mean is 26.5 degrees – cool.", "Ví dụ: đo nhiệt độ bốn lần: 24, 32, 28 và 22 độ. Trung bình là 26,5 độ – mát mẻ."],
        ["If we only have the noon and afternoon data, the mean is 30 degrees – hot. Missing data gives wrong information.", "Nếu chỉ có số liệu buổi trưa và chiều, trung bình là 30 độ – nóng. Thiếu dữ liệu cho thông tin sai."]
      ],
      hoiGV: [
        ["Which two values give 30 °C?", "Hai giá trị nào cho 30 °C?", "32 and 28 – noon and afternoon (trưa và chiều)."],
        ["Is 26.5 °C or 30 °C the correct average for the day?", "26,5 °C hay 30 °C là trung bình đúng của ngày?", "26.5 °C, because it uses all four values (dùng đủ 4 số liệu)."]
      ],
      tu: [["integrity", "/ɪnˈteɡrəti/", "tính toàn vẹn"], ["complete", "/kəmˈpliːt/", "đầy đủ"], ["missing", "/ˈmɪsɪŋ/", "bị thiếu"], ["average / mean", "/ˈævərɪdʒ/ /miːn/", "trung bình cộng"]],
      meo: "Ví dụ trên slide là ví dụ riêng của thầy (SGK dùng ví dụ 39°C ở thời tiết/bệnh án). (24+32+28+22)/4 = 26,5; (32+28)/2 = 30. Ô Python ngay sau slide 9 tính lại hai giá trị này."
    },

    /* ===== 9. Ghi nhớ ===== */
    {
      ppt: 9, tieu: { vi: "Ghi nhớ: dữ liệu và thông tin", en: "Remember: data and information" },
      giang: [
        ["Let's read the key points together.", "Chúng ta cùng đọc phần ghi nhớ."],
        ["Information is the meaning of data. Data is what shows information.", "Thông tin là ý nghĩa của dữ liệu. Dữ liệu là các yếu tố thể hiện thông tin."],
        ["Incomplete data can make information wrong, or we cannot find the information at all.", "Dữ liệu không đầy đủ có thể làm thông tin sai lệch, thậm chí không xác định được."]
      ],
      hoiGV: [["Information and data are relatively independent. What does that mean?", "Thông tin và dữ liệu độc lập tương đối nghĩa là gì?", "One information – many kinds of data; one piece of data – different information."]],
      lenh: [["Read it aloud together.", "Cả lớp cùng đọc to."]],
      tu: [["independent", "/ˌɪndɪˈpendənt/", "độc lập"], ["recognise", "/ˈrekəɡnaɪz/", "nhận biết"]],
      meo: "Khung ghi nhớ SGK tr. 7 (ảnh chụp từ sách)."
    },

    /* ---- Thêm: thử ngay – tính toàn vẹn ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: thiếu dữ liệu thì thông tin sai", en: "Try it: missing data gives wrong information" },
      khoi: [
        { p: { vi: "Máy tính xử lí dữ liệu (các con số) để cho ta thông tin (trời mát hay nóng). Chạy ô trái (đủ 4 số liệu) và ô phải (thiếu số liệu sáng và tối).", en: "The computer processes data (numbers) to give us information (cool or hot). Run the left cell (all 4 values) and the right cell (morning and evening are missing)." } },
        { cot: [
          [{ py: "nhiet_do = [24, 32, 28, 22]   # sáng, trưa, chiều, tối\ntb = sum(nhiet_do) / len(nhiet_do)\nprint(\"Trung bình:\", tb, \"độ C\")\nif tb >= 30:\n    print(\"Nóng\")\nelse:\n    print(\"Mát mẻ\")" }],
          [{ py: "nhiet_do = [32, 28]   # chỉ có trưa, chiều\ntb = sum(nhiet_do) / len(nhiet_do)\nprint(\"Trung bình:\", tb, \"độ C\")\nif tb >= 30:\n    print(\"Nóng\")\nelse:\n    print(\"Mát mẻ\")" }]
        ] },
        { ghiNho: [
          { vi: "Thông tin có tính toàn vẹn: dữ liệu không đầy đủ có thể làm thông tin sai lệch.", en: "Information has integrity: incomplete data can make information wrong." }
        ] }
      ],
      giang: [
        ["Run both cells. With four values we get 26.5 – cool. With two values we get 30 – hot.", "Chạy hai ô. Đủ bốn số liệu được 26,5 – mát mẻ. Chỉ hai số liệu được 30 – nóng."],
        ["The computer does not know that data is missing. People must give it complete data.", "Máy tính không biết dữ liệu bị thiếu. Con người phải cung cấp đủ dữ liệu."]
      ],
      hoiGV: [["Add 22 to the right cell. What is the average now?", "Thêm số 22 vào ô phải. Trung bình bây giờ là bao nhiêu?", "27.33… – still not 26.5, because the morning value is missing."]],
      lenh: [["Guess first, then run the code.", "Đoán trước rồi mới chạy."]],
      meo: "Học sinh chưa học Python: chỉ cần đọc kết quả, không cần giải thích từng lệnh. Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết."
    },

    /* ===== 10. Hoạt động 1 – đáp án ===== */
    {
      ppt: 10, tieu: { vi: "Hoạt động 1: Có thể đồng nhất thông tin với dữ liệu?", en: "Activity 1: Are information and data the same?" },
      giang: [
        ["Activity 1. An says: my notes are data. Minh says: the teacher's Word file is data. Khoa says: the video of the lesson is data. Who is right?", "Hoạt động 1. An: bài ghi trong vở là dữ liệu. Minh: tệp Word của cô giáo là dữ liệu. Khoa: video tiết giảng là dữ liệu. Ai đúng?"],
        ["All three students are right. They are three kinds of data of the same lesson.", "Cả ba bạn đều đúng. Đó là ba loại dữ liệu của cùng một bài giảng."],
        ["So information and data are not the same thing.", "Vậy không thể đồng nhất thông tin và dữ liệu."]
      ],
      hoiGV: [
        ["Who is right: An, Minh or Khoa?", "Bạn nào đúng: An, Minh hay Khoa?", "All of them (cả ba bạn)."],
        ["Can you think of a fourth kind of data for this lesson?", "Em nghĩ thêm loại dữ liệu thứ tư cho bài giảng này?", "A photo of the board, a voice recording… (ảnh chụp bảng, bản ghi âm…)."]
      ],
      tu: [["the same", "/ðə seɪm/", "giống nhau, đồng nhất"], ["right", "/raɪt/", "đúng"]],
      meo: "SGK không nêu đáp án trực tiếp; đoạn kiến thức ngay sau Hoạt động 1 cho thấy cả ba bạn đều đúng (ảnh chụp đề trên slide là bản SGK cũ ghi “môn Ngữ Văn”, bản hiện hành ghi “môn Tin học”)."
    },

    /* ===== 11. Câu hỏi 1 ===== */
    {
      ppt: 11, tieu: { vi: "Câu hỏi 1: một thông tin – nhiều dữ liệu", en: "Question 1: one information – many kinds of data" },
      giang: [
        ["Question 1: give an example of one piece of information shown by different kinds of data.", "Câu 1: cho ví dụ một thông tin có nhiều cách thể hiện dữ liệu khác nhau."],
        ["The information: stop and look; cross only when there is no train.", "Thông tin: dừng lại quan sát, không có tàu mới được băng qua."],
        ["The data: different signs with text, a cross sign, a red light, a bell… They all carry the same information.", "Dữ liệu: các biển báo có chữ, biển chữ thập, đèn đỏ, chuông… Tất cả cùng mang một thông tin."]
      ],
      hoiGV: [
        ["Can you give another example?", "Em cho một ví dụ khác?", "“Tomorrow it will rain”: a news text, a radio voice, a weather map (bản tin chữ, lời phát thanh, bản đồ thời tiết)."]
      ],
      tu: [["railway crossing", "/ˈreɪlweɪ ˈkrɒsɪŋ/", "chỗ giao với đường sắt"], ["sign", "/saɪn/", "biển báo"], ["train", "/treɪn/", "tàu hỏa"]],
      meo: "Có thể cho học sinh làm nhóm 2 phút tìm thêm ví dụ, đội nào nói bằng tiếng Anh được cộng 2 điểm."
    },

    /* ===== 12. Câu hỏi 2 ===== */
    {
      ppt: 12, tieu: { vi: "Câu hỏi 2: một dữ liệu – nhiều thông tin", en: "Question 2: one piece of data – different information" },
      giang: [
        ["Question 2: the sound of a drum is data.", "Câu 2: tiếng trống là dữ liệu."],
        ["At school, the drum tells us when lessons start or when break time starts. At a stadium, it cheers the athletes on.", "Ở trường, tiếng trống báo giờ vào lớp, giờ ra chơi. Ở sân vận động, nó cổ vũ vận động viên."],
        ["Integrity: we must hear the right beats. If the beats are wrong, the information is wrong.", "Tính toàn vẹn: phải nghe đúng nhịp trống. Đánh sai thì thông tin bị sai."]
      ],
      hoiGV: [
        ["What does the drum mean at school?", "Ở trường tiếng trống mang thông tin gì?", "Lessons start / break time (vào lớp / ra chơi)."],
        ["Give another example of one piece of data with different information.", "Cho một ví dụ khác về một dữ liệu mang nhiều thông tin.", "The number 39: a mark, a temperature, the number of students… (điểm, nhiệt độ, sĩ số…)."]
      ],
      tu: [["drum", "/drʌm/", "trống"], ["beat", "/biːt/", "nhịp, tiếng (trống)"], ["break time", "/breɪk taɪm/", "giờ ra chơi"], ["cheer", "/tʃɪə(r)/", "cổ vũ"]],
      meo: "Đã sửa trên trang web: “ở sân vận đông” → “ở sân vận động”. Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1: thông tin và dữ liệu", en: "Quick check 1: information and data" },
      khoi: [
        { hoi: {
          cau: { vi: "Trong tin học, dữ liệu là gì?", en: "In computing, what is data?" },
          chon: [{ vi: "Hiểu biết của con người về sự vật", en: "Human understanding of things" }, { vi: "Thông tin đã được đưa vào máy tính để máy tính nhận biết và xử lí được", en: "Information put into a computer so that the computer can recognise and process it" }, { vi: "Chỉ là các con số", en: "Only numbers" }, { vi: "Chỉ là các tệp văn bản", en: "Only text files" }],
          dung: 1,
          giai: { vi: "Đúng như khung ghi nhớ SGK tr. 7. Dữ liệu có thể là văn bản, số, hình ảnh, âm thanh…", en: "As in the textbook (page 7). Data can be text, numbers, images, sound…" }
        } },
        { hoi: {
          cau: { vi: "Dữ liệu “39°C” trong bệnh án mang thông tin gì?", en: "What information does “39°C” carry in a medical record?" },
          chon: [{ vi: "Trời rất nóng", en: "It is very hot" }, { vi: "Sốt cao", en: "A high fever" }, { vi: "Nhiệt độ phòng", en: "Room temperature" }, { vi: "Không mang thông tin gì", en: "No information" }],
          dung: 1,
          giai: { vi: "Cùng dữ liệu 39°C: trong bản tin thời tiết là “trời rất nóng”, trong bệnh án là “sốt cao”.", en: "The same data 39°C: “very hot” in a weather report, “a high fever” in a medical record." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 13. Chuyển sang phần 2 ===== */
    {
      ppt: 13, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: units of data storage.", "Bây giờ chúng ta chuyển sang phần 2: đơn vị lưu trữ dữ liệu."]],
      meo: "Đã sửa trên trang web: “… BẰNG DỮ LIỆU SỐ” → “… BẰNG THIẾT BỊ SỐ” (giống slide 3)."
    },

    /* ===== 14. Dữ liệu lưu thế nào ===== */
    {
      ppt: 14, tieu: { vi: "Dữ liệu được lưu trữ như thế nào?", en: "How is data stored?" },
      giang: [
        ["How is data stored in a computer? As sequences of bits: 0 and 1.", "Dữ liệu được lưu trong máy tính thế nào? Bằng các dãy bit: 0 và 1."],
        ["Look: each row is a sequence of 8 bits. 1 is a coloured square, 0 is a white square. Together they make a picture.", "Nhìn xem: mỗi hàng là một dãy 8 bit. 1 là ô tô màu, 0 là ô trắng. Ghép lại thành một hình."]
      ],
      hoiGV: [
        ["What two symbols does a computer use to store data?", "Máy tính dùng hai kí hiệu nào để lưu dữ liệu?", "0 and 1 (bit 0 và bit 1)."],
        ["What picture do these bits make?", "Các bit này tạo thành hình gì?", "Let students guess from the 1s (cho học sinh đoán theo các ô số 1)."]
      ],
      tu: [["bit", "/bɪt/", "bit (chữ số nhị phân)"], ["binary", "/ˈbaɪnəri/", "nhị phân"], ["sequence", "/ˈsiːkwəns/", "dãy"]]
    },

    /* ===== 15. Mã kí tự ===== */
    {
      ppt: 15, tieu: { vi: "Mỗi kí tự là một dãy 8 bit", en: "Each character is 8 bits" },
      giang: [
        ["Each letter is stored as a sequence of 8 bits. A is 0100 0001, B is 0100 0010.", "Mỗi chữ cái được lưu bằng một dãy 8 bit. A là 0100 0001, B là 0100 0010."],
        ["The word CAFE has four letters, so it needs 4 times 8 = 32 bits.", "Từ CAFE có bốn chữ cái nên cần 4 × 8 = 32 bit."]
      ],
      hoiGV: [
        ["What is the bit sequence of the letter C?", "Dãy bit của chữ C là gì?", "0100 0011"],
        ["How many bits do we need for the word CAFE?", "Từ CAFE cần bao nhiêu bit?", "32 bits = 4 bytes."]
      ],
      tu: [["character", "/ˈkærəktə(r)/", "kí tự"], ["letter", "/ˈletə(r)/", "chữ cái"], ["code", "/kəʊd/", "mã"]],
      meo: "Bảng mã trên slide là mã ASCII (A = 65 = 0100 0001). Ô Python ngay sau slide 16 in mã bit của từng chữ – học sinh tự gõ tên mình để xem."
    },

    /* ===== 16. Bit và byte ===== */
    {
      ppt: 16, tieu: { vi: "Bit và byte", en: "Bits and bytes" },
      giang: [
        ["A bit is 0 or 1 – the smallest piece of data.", "Một bit là 0 hoặc 1 – phần dữ liệu nhỏ nhất."],
        ["A computer reads and stores data in groups of bits. One byte is 8 bits. The byte is the basic unit of data storage.", "Máy tính đọc và lưu dữ liệu theo nhóm bit. 1 byte = 8 bit. Byte là đơn vị cơ bản lưu trữ dữ liệu."]
      ],
      hoiGV: [
        ["How many bits are there in one byte?", "Một byte có bao nhiêu bit?", "8 bits."],
        ["What is the smallest unit of data that a computer can access?", "Đơn vị dữ liệu nhỏ nhất máy tính truy cập được là gì?", "The byte (byte)."]
      ],
      tu: [["byte", "/baɪt/", "byte"], ["unit", "/ˈjuːnɪt/", "đơn vị"], ["access", "/ˈækses/", "truy cập"]],
      meo: "SGK tr. 8: “Byte là đơn vị dữ liệu nhỏ nhất mà máy tính truy cập được. Một byte gồm 8 bit.” Bit là đơn vị nhỏ nhất của dữ liệu, còn byte là đơn vị tổ chức/truy cập – nhấn mạnh để học sinh không nhầm."
    },

    /* ---- Thêm: thử ngay – chữ thành bit ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: đổi chữ thành dãy bit", en: "Try it: turn letters into bits" },
      khoi: [
        { p: { vi: "Gõ một từ (không dấu, ví dụ tên em) vào ô “Dữ liệu vào” rồi bấm Chạy: máy in mã và dãy 8 bit của từng chữ.", en: "Type a word (without Vietnamese marks, e.g. your name) in the input box and click Run: the computer prints the code and the 8 bits of each letter." } },
        { py: "tu = input(\"Nhập một từ: \")\nfor c in tu:\n    print(c, ord(c), format(ord(c), \"08b\"))\nprint(\"Số byte:\", len(tu), \"=\", len(tu) * 8, \"bit\")", vao: "CAFE" },
        { ghiNho: [
          { vi: "Trong máy tính, mọi dữ liệu (chữ, số, hình, âm thanh) đều được lưu bằng dãy bit 0 và 1. 1 byte = 8 bit.", en: "In a computer, all data (text, numbers, images, sound) is stored as sequences of bits 0 and 1. 1 byte = 8 bits." }
        ] }
      ],
      giang: [
        ["Run the cell with CAFE. Compare the bits with the slide.", "Chạy ô với CAFE. So sánh dãy bit với slide."],
        ["Now type your name. How many bytes does it need?", "Bây giờ gõ tên em. Cần bao nhiêu byte?"]
      ],
      hoiGV: [["How many bits does the word PYTHON need?", "Từ PYTHON cần bao nhiêu bit?", "6 letters × 8 = 48 bits."]],
      lenh: [["Type your name and click Run.", "Gõ tên em rồi bấm Chạy."]],
      meo: "Chữ có dấu tiếng Việt (ă, ư, …) có mã lớn hơn 255 nên dãy bit dài hơn 8 bit – nếu học sinh thử thì giải thích ngắn: máy dùng bảng mã Unicode, sẽ học ở Bài 3."
    },

    /* ===== 17. Bảng đơn vị ===== */
    {
      ppt: 17, tieu: { vi: "Các đơn vị lưu trữ dữ liệu", en: "Units of data storage" },
      giang: [
        ["Look at Table 1.1. The units are: byte, kilobyte, megabyte, gigabyte, terabyte…", "Nhìn Bảng 1.1. Các đơn vị: byte, kilobyte, megabyte, gigabyte, terabyte…"],
        ["Each unit is 2 to the power of 10 – that is 1024 – times bigger than the one before.", "Mỗi đơn vị lớn gấp 2 mũ 10 – tức 1024 – lần đơn vị liền trước."],
        ["1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB.", "1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB."]
      ],
      hoiGV: [
        ["How many kilobytes are there in one megabyte?", "Một megabyte bằng bao nhiêu kilobyte?", "1024 KB."],
        ["Which is bigger: a terabyte or a gigabyte?", "Terabyte hay gigabyte lớn hơn?", "A terabyte (1 TB = 1024 GB)."]
      ],
      lenh: [["Copy the table into your notebook.", "Các em chép bảng vào vở."]],
      tu: [["kilobyte", "/ˈkɪləbaɪt/", "kilobyte (KB)"], ["megabyte", "/ˈmeɡəbaɪt/", "megabyte (MB)"], ["gigabyte", "/ˈɡɪɡəbaɪt/", "gigabyte (GB)"], ["terabyte", "/ˈterəbaɪt/", "terabyte (TB)"], ["power", "/ˈpaʊə(r)/", "lũy thừa"]],
      meo: "Bảng 1.1 trên slide là ảnh chụp SGK (bản cũ ghi kí hiệu của bit là “bit”, bản hiện hành ghi “b”). Mẹo nhớ thứ tự: K – M – G – T – P – E – Z – Y."
    },

    /* ===== 18. Câu hỏi đổi đơn vị ===== */
    {
      ppt: 18, tieu: { vi: "Câu hỏi: quy đổi ra KB", en: "Question: convert to KB" },
      giang: [
        ["Question 1: which definition of a byte is correct? B – a unit of data of 8 bits.", "Câu 1: định nghĩa nào về Byte là đúng? B – đơn vị dữ liệu 8 bit."],
        ["Question 2: convert to KB. 3 MB = 3 times 1024 = 3072 KB.", "Câu 2: quy đổi ra KB. 3 MB = 3 × 1024 = 3072 KB."],
        ["2 GB = 2048 MB = 2048 times 1024 = 2 097 152 KB. And 2048 B = 2048 divided by 1024 = 2 KB.", "2 GB = 2048 MB = 2048 × 1024 = 2 097 152 KB. Còn 2048 B = 2048 : 1024 = 2 KB."]
      ],
      hoiGV: [
        ["To change MB into KB, do we multiply or divide by 1024?", "Đổi MB ra KB thì nhân hay chia 1024?", "Multiply – from a big unit to a small unit (nhân – đổi từ đơn vị lớn sang nhỏ)."],
        ["And from B to KB?", "Còn từ B sang KB?", "Divide by 1024 (chia 1024)."]
      ],
      tu: [["multiply", "/ˈmʌltɪplaɪ/", "nhân"], ["divide", "/dɪˈvaɪd/", "chia"], ["definition", "/ˌdefɪˈnɪʃn/", "định nghĩa"]],
      meo: "Đáp án đúng với SGK tr. 8 (Câu 1: B). Slide không ghi nhãn “a)” trước dòng 1 MB = 1024 KB, đọc phần đó là câu a."
    },

    /* ---- Thêm: thử ngay – đổi đơn vị ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: máy tính đổi đơn vị giúp em", en: "Try it: let the computer convert units" },
      khoi: [
        { p: { vi: "Ô trái: kiểm tra lại đáp án Câu hỏi 2. Ô phải: nhập số MB, máy đổi ra KB, B và bit.", en: "Left cell: check the answers to Question 2. Right cell: enter a number of MB; the computer converts it to KB, B and bits." } },
        { cot: [
          [{ py: "print(\"3 MB =\", 3 * 1024, \"KB\")\nprint(\"2 GB =\", 2 * 1024 * 1024, \"KB\")\nprint(\"2048 B =\", 2048 / 1024, \"KB\")" }],
          [{ py: "mb = float(input(\"Nhập số MB: \"))\nkb = mb * 1024\nb = kb * 1024\nprint(mb, \"MB =\", kb, \"KB\")\nprint(mb, \"MB =\", b, \"B\")\nprint(mb, \"MB =\", b * 8, \"bit\")", vao: "1" }]
        ] }
      ],
      giang: [
        ["Run the left cell and check the answers: 3072, 2 097 152 and 2.", "Chạy ô trái và kiểm tra: 3072, 2 097 152 và 2."],
        ["In the right cell, try 1 MB. How many bits is that?", "Ở ô phải, thử 1 MB. Bằng bao nhiêu bit?"]
      ],
      hoiGV: [["1 MB is how many bits?", "1 MB bằng bao nhiêu bit?", "8 388 608 bits (1024 × 1024 × 8)."]],
      lenh: [["Change the number and click Run.", "Đổi số rồi bấm Chạy."]]
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2: đơn vị lưu trữ", en: "Quick check 2: storage units" },
      khoi: [
        { hoi: {
          cau: { vi: "1 GB bằng bao nhiêu MB?", en: "How many MB are there in 1 GB?" },
          chon: [{ vi: "1000", en: "1000" }, { vi: "1024", en: "1024" }, { vi: "8", en: "8" }, { vi: "1024 × 1024", en: "1024 × 1024" }],
          dung: 1,
          giai: { vi: "Các đơn vị hơn kém nhau 2^10 = 1024 lần: 1 GB = 1024 MB.", en: "The units differ by 2^10 = 1024: 1 GB = 1024 MB." }
        } },
        { hoi: {
          cau: { vi: "4096 KB bằng bao nhiêu MB?", en: "How many MB is 4096 KB?" },
          chon: [{ vi: "2", en: "2" }, { vi: "4", en: "4" }, { vi: "40", en: "40" }, { vi: "4 194 304", en: "4 194 304" }],
          dung: 1,
          giai: { vi: "Đổi từ đơn vị nhỏ sang lớn thì chia: 4096 : 1024 = 4 MB.", en: "From a small unit to a big unit, divide: 4096 ÷ 1024 = 4 MB." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 19. Chuyển sang phần 3 ===== */
    {
      ppt: 19, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now let's move on to part three: storing, processing and transmitting information with digital devices.", "Bây giờ chuyển sang phần 3: lưu trữ, xử lí và truyền thông tin bằng thiết bị số."]]
    },

    /* ===== 20. Hoạt động 2 ===== */
    {
      ppt: 20, tieu: { vi: "Hoạt động 2: Thiết bị số", en: "Activity 2: Digital devices" },
      giang: [
        ["Activity 2. Devices that store, transmit or process digital data are digital devices.", "Hoạt động 2. Thiết bị lưu trữ, truyền hay xử lí dữ liệu số gọi là thiết bị số."],
        ["Look at Figure 1.2: a watch, a record, a Wi-Fi router, a memory card and a laptop. Which ones are digital?", "Nhìn Hình 1.2: đồng hồ, đĩa hát, bộ thu phát wifi, thẻ nhớ và máy tính xách tay. Thiết bị nào là thiết bị số?"],
        ["The router, the memory card and the laptop are digital. A mechanical watch and a record are not. Their digital versions are a smartwatch and an MP3 file.", "Bộ thu phát wifi, thẻ nhớ, máy tính xách tay là thiết bị số. Đồng hồ cơ, đĩa hát thì không. Thiết bị số tương ứng: đồng hồ thông minh, tệp nhạc MP3."]
      ],
      hoiGV: [
        ["Is a mechanical watch a digital device?", "Đồng hồ cơ có phải thiết bị số không?", "No. Its digital version is a smartwatch (không; tương ứng là đồng hồ thông minh)."],
        ["What is better about a smartwatch?", "Đồng hồ thông minh tốt hơn ở điểm nào?", "It is more accurate and has alarms, a stopwatch… (chính xác hơn, có báo thức, bấm giờ…)."]
      ],
      tu: [["mechanical watch", "/məˈkænɪkl wɒtʃ/", "đồng hồ cơ"], ["record", "/ˈrekɔːd/", "đĩa hát"], ["router", "/ˈruːtə(r)/", "bộ thu phát wifi, bộ định tuyến"], ["memory card", "/ˈmeməri kɑːd/", "thẻ nhớ"], ["smartwatch", "/ˈsmɑːtwɒtʃ/", "đồng hồ thông minh"]],
      meo: "Slide là ảnh chụp Hoạt động 2 SGK tr. 9 kèm ảnh đồng hồ thông minh. Đĩa hát → tệp nhạc số (MP3), đĩa CD."
    },

    /* ===== 21. Thiết bị số và ưu điểm ===== */
    {
      ppt: 21, tieu: { vi: "Ưu điểm của thiết bị số", en: "Advantages of digital devices" },
      giang: [
        ["Digital devices have three big advantages.", "Thiết bị số có ba ưu điểm lớn."],
        ["Storage: they store a large amount of information, and we can find information easily and quickly.", "Lưu trữ: lưu được lượng thông tin lớn, tìm kiếm dễ dàng, nhanh chóng."],
        ["Processing: they process information fast and accurately. Communication: information is sent at high speed and is very reliable.", "Xử lí: xử lí nhanh và chính xác. Truyền thông: truyền tin tốc độ cao, độ tin cậy cao."]
      ],
      hoiGV: [
        ["What are the three advantages?", "Ba ưu điểm là gì?", "Storage, processing, communication (lưu trữ, xử lí, truyền thông)."],
        ["A 2 TB hard disk can hold as much as … ?", "Ổ cứng 2 TB chứa được lượng thông tin bằng … ?", "A university library (một thư viện của trường đại học)."]
      ],
      tu: [["advantage", "/ədˈvɑːntɪdʒ/", "ưu điểm"], ["accurate", "/ˈækjərət/", "chính xác"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"], ["communication", "/kəˌmjuːnɪˈkeɪʃn/", "truyền thông"]],
      meo: "Số liệu SGK tr. 9–10 để minh họa: máy tính trung bình vài chục tỉ phép tính/giây; siêu máy tính hàng trăm triệu tỉ phép tính/giây; telex chỉ 60 từ/phút, cáp quang gia đình vài chục Mb/s."
    },

    /* ===== 22. Ghi nhớ thiết bị số ===== */
    {
      ppt: 22, tieu: { vi: "Ghi nhớ: ưu điểm của thiết bị số", en: "Remember: advantages of digital devices" },
      giang: [
        ["Let's read the key points together.", "Chúng ta cùng đọc phần ghi nhớ."],
        ["Digital devices process information very fast, store a lot of data at a low price, transmit information very fast and do many jobs automatically.", "Thiết bị số xử lí thông tin rất nhanh, lưu trữ dung lượng lớn giá rẻ, truyền tin rất nhanh và tự động làm nhiều việc."]
      ],
      lenh: [["Read it aloud together.", "Cả lớp cùng đọc to."]],
      tu: [["automatically", "/ˌɔːtəˈmætɪkli/", "một cách tự động"], ["capacity", "/kəˈpæsəti/", "dung lượng"]],
      meo: "Khung ghi nhớ trên slide là ảnh chụp SGK bản cũ (“năng suất rất cao và ổn định”); SGK hiện hành tr. 10 ghi: “Giúp xử lí thông tin rất nhanh với độ chính xác cao và có thể làm việc liên tục.” Ý nghĩa tương đương."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3: thiết bị số", en: "Quick check 3: digital devices" },
      khoi: [
        { hoi: {
          cau: { vi: "Thiết bị nào KHÔNG phải thiết bị số?", en: "Which one is NOT a digital device?" },
          chon: [{ vi: "Thẻ nhớ", en: "A memory card" }, { vi: "Đồng hồ cơ", en: "A mechanical watch" }, { vi: "Bộ thu phát wifi", en: "A Wi-Fi router" }, { vi: "Máy tính xách tay", en: "A laptop" }],
          dung: 1,
          giai: { vi: "Đồng hồ cơ chạy bằng bánh răng, không dùng dữ liệu số.", en: "A mechanical watch uses gears; it does not use digital data." }
        } },
        { hoi: {
          cau: { vi: "Ưu điểm nào KHÔNG phải của thiết bị số?", en: "Which is NOT an advantage of digital devices?" },
          chon: [{ vi: "Xử lí thông tin nhanh, chính xác", en: "Fast and accurate processing" }, { vi: "Lưu trữ dung lượng lớn, giá rẻ", en: "Large storage at a low price" }, { vi: "Tự nhận thức và hiểu thông tin thay con người", en: "It understands information by itself instead of people" }, { vi: "Truyền tin với tốc độ rất lớn", en: "Very fast data transmission" }],
          dung: 2,
          giai: { vi: "Máy tính không tự nhận thức được, chỉ là công cụ hỗ trợ con người (SGK tr. 6).", en: "A computer cannot understand by itself; it is only a tool that helps people (textbook, page 6)." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 23. Câu hỏi ===== */
    {
      ppt: 23, tieu: { vi: "Câu hỏi: thư bưu điện – thư điện tử; số hóa sách", en: "Questions: post vs email; digitising books" },
      giang: [
        ["Question 1: compare a letter by post and an email.", "Câu 1: so sánh thư bưu điện và thư điện tử."],
        ["A letter goes by hand or by plane and mail van; it takes a long time and it is expensive. An email goes on the Internet; it is almost instant and the cost is low.", "Thư bưu điện đi bằng tay, máy bay, xe đưa thư; mất nhiều thời gian và tốn kém. Thư điện tử đi qua Internet; gần như tức thời, chi phí thấp."],
        ["Question 2: 2000 books times 50 MB is 100 000 MB, about 97.7 GB. A 256 GB card is enough.", "Câu 2: 2000 cuốn × 50 MB = 100 000 MB, khoảng 97,7 GB. Thẻ 256 GB là đủ."]
      ],
      hoiGV: [
        ["Which is faster: a letter or an email?", "Thư nào nhanh hơn: thư bưu điện hay thư điện tử?", "An email (thư điện tử)."],
        ["Why do we divide by 1024 in Question 2?", "Vì sao ở Câu 2 lại chia 1024?", "To change MB into GB (đổi MB ra GB)."]
      ],
      tu: [["post", "/pəʊst/", "bưu điện"], ["email", "/ˈiːmeɪl/", "thư điện tử"], ["instant", "/ˈɪnstənt/", "tức thời"], ["cost", "/kɒst/", "chi phí"]],
      meo: "SGK còn tiêu chí “khả năng lưu trữ” (thư điện tử lưu được nhiều, tìm kiếm nhanh; thư giấy dễ thất lạc) – slide chưa có, thầy/cô hỏi thêm học sinh. 100 000 : 1024 ≈ 97,66 GB."
    },

    /* ---- Thêm: thử ngay – số hóa thư viện, thẻ nhớ ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: thẻ nhớ chứa được bao nhiêu?", en: "Try it: how much can a memory card hold?" },
      khoi: [
        { p: { vi: "Ô trái: Câu hỏi 2 (số hóa 2000 cuốn sách). Ô phải: Luyện tập 2 – thẻ 16 GB chứa được bao nhiêu ảnh? Sửa danh sách cỡ ảnh (KB) rồi chạy lại.", en: "Left cell: Question 2 (digitising 2000 books). Right cell: Exercise 2 – how many photos can a 16 GB card hold? Change the list of photo sizes (KB) and run again." } },
        { cot: [
          [{ py: "mb = 2000 * 50\ngb = mb / 1024\nprint(\"Cần\", mb, \"MB =\", round(gb, 2), \"GB\")\nprint(\"Thẻ 256 GB đủ chứa:\", gb <= 256)" }],
          [{ py: "anh = [438, 585, 418, 741]   # cỡ ảnh (KB)\ntb = sum(anh) / len(anh)\nthe_nho = 16 * 1024 * 1024   # 16 GB đổi ra KB\nprint(\"Cỡ trung bình:\", tb, \"KB\")\nprint(\"Chứa được:\", int(the_nho // tb), \"ảnh\")" }]
        ] }
      ],
      giang: [
        ["Run both cells. The left cell says True: 256 GB is enough.", "Chạy hai ô. Ô trái báo True: 256 GB là đủ."],
        ["The right cell uses the photo sizes on the slide: 30 755 photos.", "Ô phải dùng cỡ ảnh trên slide: 30 755 ảnh."]
      ],
      hoiGV: [["Change the list to 10144, 9888, 10016, 9440 (the new textbook). How many photos now?", "Đổi danh sách thành 10144, 9888, 10016, 9440 (SGK mới). Bây giờ được bao nhiêu ảnh?", "1699 photos."]],
      lenh: [["Change the numbers and click Run.", "Sửa số rồi bấm Chạy."]],
      meo: "SGK hiện hành (Hình 1.3 tr. 10) dùng ảnh 10 144, 9 888, 10 016, 9 440 KB → trung bình 9 872 KB → khoảng 1 699 ảnh. Slide 25 của thầy dùng số liệu của bản SGK cũ (438, 585, 418, 741 KB → 30 755 ảnh)."
    },

    /* ===== 24. Luyện tập 1 ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập 1: từ điểm số rút ra thông tin", en: "Exercise 1: information from marks" },
      giang: [
        ["Exercise 1: from a student's marks, we can find the student's level.", "Bài 1: từ điểm các môn của học sinh, ta rút ra học sinh thuộc loại nào."],
        ["We find the mean mark of all subjects, then classify the student.", "Ta tính trung bình cộng điểm các môn rồi phân loại."],
        ["Marks are data. The level is information.", "Điểm số là dữ liệu. Xếp loại là thông tin."]
      ],
      hoiGV: [
        ["What other information can we get from the marks?", "Từ điểm số còn rút ra được thông tin gì khác?", "The best subject, the top student, progress… (môn học tốt nhất, học sinh điểm cao nhất, sự tiến bộ…)."],
        ["Here, what is the data and what is the information?", "Ở đây đâu là dữ liệu, đâu là thông tin?", "Data: the marks; information: the level (dữ liệu: điểm; thông tin: xếp loại)."]
      ],
      tu: [["mark", "/mɑːk/", "điểm số"], ["subject", "/ˈsʌbdʒɪkt/", "môn học"], ["classify", "/ˈklæsɪfaɪ/", "phân loại"], ["level", "/ˈlevl/", "mức, loại"]],
      meo: "Cách xếp loại trên slide là cách cũ (giỏi/khá/trung bình/yếu). Theo Thông tư 22/2021 hiện hành, kết quả học tập xếp mức Tốt/Khá/Đạt/Chưa đạt – thầy/cô có thể nói thêm. Ranh giới trên slide (“>8.0”, “từ 6.5 → 8.0”) chưa rõ điểm 8,0 thuộc loại nào; nên nói “từ 8,0 trở lên”."
    },

    /* ===== 25. Luyện tập 2 ===== */
    {
      ppt: 25, tieu: { vi: "Luyện tập 2: thẻ nhớ 16 GB chứa bao nhiêu ảnh?", en: "Exercise 2: how many photos fit on a 16 GB card?" },
      giang: [
        ["Exercise 2: first, the average photo size: 438 plus 585 plus 418 plus 741, divided by 4, is 545.5 KB.", "Bài 2: trước hết, cỡ trung bình một ảnh: (438 + 585 + 418 + 741) : 4 = 545,5 KB."],
        ["Then 16 GB = 16 777 216 KB.", "Sau đó đổi 16 GB = 16 777 216 KB."],
        ["16 777 216 divided by 545.5 is about 30 755 photos.", "16 777 216 : 545,5 ≈ 30 755 ảnh."]
      ],
      hoiGV: [
        ["Why do we change GB into KB first?", "Vì sao phải đổi GB ra KB trước?", "Both numbers must have the same unit (hai số phải cùng đơn vị)."],
        ["Why do we round down, not up?", "Vì sao làm tròn xuống chứ không làm tròn lên?", "We cannot store part of a photo (không lưu được nửa bức ảnh)."]
      ],
      tu: [["average size", "/ˈævərɪdʒ saɪz/", "kích thước trung bình"], ["round down", "/raʊnd daʊn/", "làm tròn xuống"]],
      meo: "Slide dùng hình 1.3 của bản SGK cũ (ảnh 438/585/418/741 KB) nên đáp số 30 755 ảnh đúng với hình trên slide. SGK hiện hành có hình khác (10 144, 9 888, 10 016, 9 440 KB) → trung bình 9 872 KB → 16 777 216 : 9 872 ≈ 1 699 ảnh. Nếu học sinh dùng SGK mới, thầy/cô nhắc đáp số 1 699 (ô Python ở phần thêm trước slide 24 tính được cả hai)."
    },

    /* ===== 26. Vận dụng ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng: thẻ căn cước gắn chip; chụp ảnh số", en: "Application: chip-based ID cards; digital photography" },
      giang: [
        ["Application 1: the chip-based ID card. Information is stored in the chip and in the QR code, so machines can read it directly.", "Vận dụng 1: thẻ căn cước gắn chip. Thông tin được ghi vào chip và mã QR nên máy đọc trực tiếp được."],
        ["It is fast, there are no typing mistakes, and the encoded information is secure and hard to fake.", "Nhanh, không sai sót do gõ tay, thông tin mã hóa được bảo mật, khó giả mạo."],
        ["Application 2: a film camera can only take photos. A digital camera can take, edit and store photos, and share them at once.", "Vận dụng 2: máy ảnh cơ chỉ chụp ảnh. Máy ảnh số chụp, chỉnh sửa, lưu ảnh và chia sẻ ngay."]
      ],
      hoiGV: [
        ["How does a digital camera store photos?", "Máy ảnh số lưu ảnh bằng gì?", "On a memory card, as digital data (trên thẻ nhớ, dạng dữ liệu số)."],
        ["Why is a chip harder to fake than printed text?", "Vì sao chip khó làm giả hơn chữ in?", "The data is encoded (dữ liệu được mã hóa)."]
      ],
      tu: [["ID card", "/ˌaɪ ˈdiː kɑːd/", "thẻ căn cước"], ["chip", "/tʃɪp/", "chip"], ["QR code", "/ˌkjuː ˈɑː kəʊd/", "mã QR"], ["encode", "/ɪnˈkəʊd/", "mã hóa"], ["digital camera", "/ˈdɪdʒɪtl ˈkæmərə/", "máy ảnh số"]],
      meo: "Đã sửa trên trang web: bỏ dấu “)” thừa cuối dòng “… giấy phép lái xe)”. Thầy nên sửa cả trong tệp PowerPoint gốc. Lưu ý nội dung: thẻ căn cước gắn chip liên kết được với thẻ BHYT, giấy phép lái xe (qua VNeID), còn “thẻ ngân hàng” thì không tích hợp vào thẻ – thầy/cô cân nhắc nói “dùng để xác thực khi mở tài khoản ngân hàng”."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "AI cũng là xử lí thông tin – dùng AI đúng cách", en: "AI processes information too – use it wisely" },
      khoi: [
        { p: { vi: "Trợ lí AI (chatbot) cũng làm theo 3 bước: tiếp nhận dữ liệu (câu hỏi), xử lí, đưa ra kết quả. Ví dụ câu hỏi (prompt):", en: "An AI assistant (chatbot) also works in 3 steps: it receives data (your question), processes it and gives a result. Example prompt:" } },
        { ma: "I am a Grade 10 student.\nHow many KB are there in 2 GB?\nShow each step of the conversion." },
        { ds: [
          { vi: "Câu hỏi càng đủ dữ liệu (lớp mấy, đổi từ đâu sang đâu, cần giải thích từng bước) thì câu trả lời càng đúng ý – giống tính toàn vẹn của thông tin.", en: "The more complete your prompt is (your grade, which units, step-by-step), the better the answer – just like the integrity of information." },
          { vi: "Luôn tự kiểm tra lại kết quả (ví dụ bằng ô Python ở trên): AI có thể sai, ví dụ dùng 1000 thay cho 1024.", en: "Always check the result yourself (e.g. with the Python cell above): AI can be wrong, e.g. it may use 1000 instead of 1024." },
          { vi: "Không đưa thông tin cá nhân (số căn cước, mật khẩu, địa chỉ) vào câu hỏi gửi AI.", en: "Never put personal information (ID number, passwords, address) in a prompt." }
        ] }
      ],
      giang: [
        ["AI is a computer program. It processes data, but it does not really understand like people.", "AI là chương trình máy tính. Nó xử lí dữ liệu nhưng không thực sự hiểu như con người."],
        ["Give AI complete data, and always check its answer.", "Đưa AI đủ dữ liệu và luôn kiểm tra lại câu trả lời."]
      ],
      hoiGV: [
        ["What are the three steps when you ask a chatbot?", "Khi hỏi chatbot, ba bước xử lí là gì?", "It receives your question, processes it, gives an answer (tiếp nhận, xử lí, đưa ra kết quả)."],
        ["What information should you never give to AI?", "Thông tin nào không bao giờ đưa cho AI?", "Personal information: ID number, passwords… (thông tin cá nhân)."]
      ],
      tu: [["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"], ["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["chatbot", "/ˈtʃætbɒt/", "trợ lí trò chuyện"], ["personal information", "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "thông tin cá nhân"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường: nhận biết AI là một ứng dụng xử lí thông tin trên thiết bị số, biết đặt câu hỏi đủ dữ liệu và kiểm chứng kết quả. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ."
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
            ["information", "thông tin"],
            ["data", "dữ liệu"],
            ["integrity", "tính toàn vẹn"],
            ["byte", "8 bit"],
            ["storage", "lưu trữ"],
            ["digital device", "thiết bị số"],
            ["memory card", "thẻ nhớ"],
            ["process", "xử lí"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “integrity” mean?", "“Integrity” nghĩa là gì?", "Tính toàn vẹn – information is understood correctly only with complete data."]],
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
            { cau: { vi: "Thông tin là … của dữ liệu?", en: "Information is the … of data?" },
              chon: ["ý nghĩa / meaning", "đơn vị / unit", "thiết bị / device", "kí tự / character"], dung: 0,
              dap: { vi: "Thông tin là ý nghĩa của dữ liệu.", en: "Information is the meaning of data." } },
            { cau: { vi: "1 byte bằng bao nhiêu bit?", en: "How many bits are there in one byte?" },
              chon: ["2", "8", "10", "1024"], dung: 1,
              dap: { vi: "1 byte = 8 bit.", en: "1 byte = 8 bits." } },
            { cau: { vi: "Kể tên ba bước của quá trình xử lí thông tin.", en: "Name the three steps of information processing." },
              dap: { vi: "Tiếp nhận dữ liệu, xử lí dữ liệu, đưa ra kết quả.", en: "Receiving data, processing data, giving the result." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "3 MB bằng bao nhiêu KB?", en: "How many KB is 3 MB?" },
              chon: ["3000", "3072", "3", "24"], dung: 1,
              dap: { vi: "3 × 1024 = 3072 KB.", en: "3 × 1024 = 3072 KB." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: 1 GB = 1024 MB", en: "Read aloud in English: 1 GB = 1024 MB" },
              dap: { vi: "“One gigabyte equals one thousand and twenty-four megabytes.”", en: "“One gigabyte equals one thousand and twenty-four megabytes.”" } },
            { cau: { vi: "Kể tên 3 thiết bị số trong lớp học.", en: "Name 3 digital devices in the classroom." },
              dap: { vi: "Ví dụ: máy tính, máy chiếu, điện thoại, loa, thẻ nhớ…", en: "For example: a computer, a projector, a phone, a speaker, a memory card…" } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Đơn vị nào lớn nhất?", en: "Which unit is the biggest?" },
              chon: ["GB", "TB", "MB", "KB"], dung: 1,
              dap: { vi: "TB (1 TB = 1024 GB).", en: "TB (1 TB = 1024 GB)." } },
            { cau: { vi: "Tiếng trống ở trường và ở sân vận động: đây là ví dụ về điều gì?", en: "A drum at school and at a stadium: what is this an example of?" },
              chon: ["Một dữ liệu – nhiều thông tin / one piece of data, different information", "Một thông tin – nhiều dữ liệu / one information, many kinds of data"], dung: 0,
              dap: { vi: "Cùng dữ liệu (tiếng trống) mang nhiều thông tin khác nhau.", en: "The same data (a drum sound) carries different information." } },
            { cau: { vi: "8192 B bằng bao nhiêu KB?", en: "How many KB is 8192 B?" },
              chon: ["8", "16", "64", "8192"], dung: 0,
              dap: { vi: "8192 : 1024 = 8 KB.", en: "8192 ÷ 1024 = 8 KB." } },
            { cau: { vi: "Nêu một ưu điểm của thư điện tử so với thư bưu điện.", en: "Give one advantage of email over a letter by post." },
              dap: { vi: "Gần như tức thời, chi phí thấp, lưu trữ và tìm kiếm dễ.", en: "Almost instant, low cost, easy to store and search." } }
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
            { vi: "Thông tin và dữ liệu là một.", en: "Information and data are the same thing.", dung: false,
              giai: { vi: "Sai. Thông tin là ý nghĩa của dữ liệu; chúng độc lập tương đối với nhau.", en: "False. Information is the meaning of data; they are relatively independent." } },
            { vi: "Cùng một thông tin có thể được thể hiện bởi nhiều loại dữ liệu khác nhau.", en: "The same information can be shown by many kinds of data.", dung: true,
              giai: { vi: "Đúng. Ví dụ bài giảng: vở ghi, tệp Word, video.", en: "True. Example: a lesson as notes, a Word file or a video." } },
            { vi: "Máy tính tự nhận thức được thông tin như con người.", en: "A computer understands information by itself, like people.", dung: false,
              giai: { vi: "Sai. Máy tính chỉ là công cụ hỗ trợ con người trong quá trình nhận thức.", en: "False. A computer is only a tool that helps people understand." } },
            { vi: "1 KB = 1000 B.", en: "1 KB = 1000 B.", dung: false,
              giai: { vi: "Sai. Theo SGK, 1 KB = 2^10 B = 1024 B.", en: "False. In the textbook, 1 KB = 2^10 B = 1024 B." } },
            { vi: "Byte là đơn vị dữ liệu nhỏ nhất mà máy tính truy cập được.", en: "The byte is the smallest unit of data that a computer can access.", dung: true,
              giai: { vi: "Đúng (SGK tr. 8).", en: "True (textbook, page 8)." } },
            { vi: "Đĩa hát (đĩa than) là thiết bị số.", en: "A vinyl record is a digital device.", dung: false,
              giai: { vi: "Sai. Đĩa hát không dùng dữ liệu số; tương ứng là tệp nhạc MP3.", en: "False. A record does not use digital data; its digital version is an MP3 file." } },
            { vi: "Thiếu dữ liệu có thể làm thông tin bị sai lệch.", en: "Missing data can make information wrong.", dung: true,
              giai: { vi: "Đúng. Đó là tính toàn vẹn của thông tin.", en: "True. This is the integrity of information." } },
            { vi: "2 GB = 2048 KB.", en: "2 GB = 2048 KB.", dung: false,
              giai: { vi: "Sai. 2 GB = 2048 MB = 2 097 152 KB.", en: "False. 2 GB = 2048 MB = 2 097 152 KB." } }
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
          { vi: "Trong tin học, dữ liệu là thông tin đã được đưa vào máy tính để máy tính nhận biết và xử lí được. Thông tin là ý nghĩa của dữ liệu.", en: "In computing, data is information put into a computer so that it can be recognised and processed. Information is the meaning of data." },
          { vi: "Thông tin và dữ liệu độc lập tương đối; thông tin có tính toàn vẹn – thiếu dữ liệu có thể làm thông tin sai lệch.", en: "Information and data are relatively independent; information has integrity – missing data can make it wrong." },
          { vi: "1 byte = 8 bit; các đơn vị KB, MB, GB, TB… hơn kém nhau 2^10 = 1024 lần.", en: "1 byte = 8 bits; the units KB, MB, GB, TB… differ by 2^10 = 1024." },
          { vi: "Thiết bị số: xử lí nhanh, chính xác, làm việc liên tục; lưu trữ lớn, giá rẻ, tìm kiếm nhanh; truyền tin rất nhanh; tự động hóa nhiều việc.", en: "Digital devices: fast, accurate, non-stop processing; large, cheap storage and quick search; very fast transmission; many jobs done automatically." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: 5 MB bằng bao nhiêu KB?", en: "Exit ticket: how many KB is 5 MB?" },
          chon: [{ vi: "5000", en: "5000" }, { vi: "5120", en: "5120" }, { vi: "40", en: "40" }, { vi: "5 242 880", en: "5 242 880" }],
          dung: 1,
          giai: { vi: "5 × 1024 = 5120 KB.", en: "5 × 1024 = 5120 KB." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 2 (tìm hiểu máy ảnh số) và đọc trước Bài 2: Vai trò của thiết bị thông minh và tin học đối với xã hội.", en: "Homework: do Application 2 (find out about digital cameras) and read Lesson 2: The role of smart devices and informatics in society." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between data and information?", "Dữ liệu và thông tin khác nhau thế nào?", "Data is what the computer stores and processes; information is its meaning (dữ liệu là cái máy lưu và xử lí; thông tin là ý nghĩa của nó)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 27. Cảm ơn ===== */
    {
      ppt: 27, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "data",
              "/ˈdeɪtə/",
              "dữ liệu"
            ],
            [
              "information",
              "/ˌɪnfəˈmeɪʃn/",
              "thông tin"
            ],
            [
              "process",
              "/ˈprəʊses/",
              "xử lí"
            ],
            [
              "bit",
              "/bɪt/",
              "bit (đơn vị nhỏ nhất)"
            ],
            [
              "byte",
              "/baɪt/",
              "byte (8 bit)"
            ],
            [
              "kilobyte (KB)",
              "/ˈkɪləbaɪt/",
              "kilobyte"
            ],
            [
              "storage",
              "/ˈstɔːrɪdʒ/",
              "lưu trữ"
            ],
            [
              "digital device",
              "/ˈdɪdʒɪtl dɪˈvaɪs/",
              "thiết bị số"
            ],
            [
              "transmit",
              "/trænzˈmɪt/",
              "truyền"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "data",
        "/ˈdeɪtə/",
        "dữ liệu"
      ],
      [
        "information",
        "/ˌɪnfəˈmeɪʃn/",
        "thông tin"
      ],
      [
        "process",
        "/ˈprəʊses/",
        "xử lí"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: data.",
        "Các em nghe và nhắc lại: data."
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
          "vi": "Một thẻ nhớ hoặc USB, một đồng hồ cơ và một điện thoại để học sinh so sánh thiết bị số.",
          "en": "A memory card or USB stick, a mechanical watch and a phone so students can compare digital devices."
        },
        {
          "vi": "Phiếu từ vựng và phiếu bài tập Worksheet 1 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 1 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi.",
          "en": "Informatics 10 textbook (Connecting knowledge with life), notebook."
        },
        {
          "vi": "Máy tính bỏ túi để đổi đơn vị.",
          "en": "A calculator for unit conversion."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ và một phần Worksheet 1 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “Data is …, information is …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk and part of Worksheet 1 in English. Beginner classes: Level 1 – only the word list and the frame “Data is …, information is …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "data",
          "am": "/ˈdeɪtə/",
          "nghia": "dữ liệu",
          "cau": "Data can be text, images or sound."
        },
        {
          "tu": "information",
          "am": "/ˌɪnfəˈmeɪʃn/",
          "nghia": "thông tin",
          "cau": "Information is the meaning that people get from data."
        },
        {
          "tu": "process",
          "am": "/ˈprəʊses/",
          "nghia": "xử lí",
          "cau": "A computer processes data very quickly."
        },
        {
          "tu": "bit",
          "am": "/bɪt/",
          "nghia": "bit (đơn vị nhỏ nhất)",
          "cau": "A bit is 0 or 1."
        },
        {
          "tu": "byte",
          "am": "/baɪt/",
          "nghia": "byte (8 bit)",
          "cau": "One byte is eight bits."
        },
        {
          "tu": "kilobyte (KB)",
          "am": "/ˈkɪləbaɪt/",
          "nghia": "kilobyte",
          "cau": "One kilobyte is 1,024 bytes."
        },
        {
          "tu": "storage",
          "am": "/ˈstɔːrɪdʒ/",
          "nghia": "lưu trữ",
          "cau": "A memory card is a storage device."
        },
        {
          "tu": "digital device",
          "am": "/ˈdɪdʒɪtl dɪˈvaɪs/",
          "nghia": "thiết bị số",
          "cau": "A smartphone is a digital device."
        },
        {
          "tu": "transmit",
          "am": "/trænzˈmɪt/",
          "nghia": "truyền",
          "cau": "Email transmits information in a few seconds."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Định nghĩa",
              "en": "Defining"
            },
            "mau": [
              "Data is what a computer stores and processes.",
              "Information is the meaning of data for people."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh",
              "en": "Comparing"
            },
            "mau": [
              "Email is faster and cheaper than post.",
              "A gigabyte is bigger than a megabyte."
            ]
          },
          {
            "chucNang": {
              "vi": "Đổi đơn vị",
              "en": "Converting units"
            },
            "mau": [
              "One megabyte is 1,024 kilobytes.",
              "To change MB into KB, we multiply by 1,024."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu ưu điểm",
              "en": "Giving advantages"
            },
            "mau": [
              "Digital devices process information quickly and accurately.",
              "They can store a lot of data in a small space."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh nói và viết tiếng Anh khi giải ô chữ, khi trả lời câu hỏi “one information – many kinds of data”, khi đọc kết quả đổi đơn vị trong ô Python và khi chơi Ghép thẻ, Đúng/Sai.",
          "en": "Students speak and write English when they solve the crossword, answer “one piece of information – many kinds of data”, read the unit-conversion output in Python and play the matching and true/false games."
        }
      },
      "c4": {
        "content": {
          "vi": "Phân biệt thông tin và dữ liệu; quá trình xử lí thông tin; bit, byte và các đơn vị lưu trữ; ưu điểm của thiết bị số.",
          "en": "Data and information; the information processing cycle; bits, bytes and storage units; advantages of digital devices."
        },
        "communication": {
          "vi": "Dùng từ khoá và mẫu câu để định nghĩa, so sánh, đổi đơn vị và nêu ưu điểm; trả lời ngắn trong nhóm.",
          "en": "Use the key words and frames to define, compare, convert units and give advantages; answer briefly in groups."
        },
        "cognition": {
          "vi": "Phân loại ví dụ thành dữ liệu hay thông tin; tính toán đổi đơn vị; suy luận khi dữ liệu thiếu thì thông tin sai.",
          "en": "Classify examples as data or information; calculate unit conversions; reason why missing data gives wrong information."
        },
        "culture": {
          "vi": "Dùng thiết bị số có trách nhiệm; bảo vệ thông tin cá nhân khi dùng AI và mạng.",
          "en": "Use digital devices responsibly; protect personal information when using AI and the Internet."
        }
      },
      "phieu": {
        "tomTat": [
          "Data is what a computer receives, stores and processes (text, numbers, images, sound). Information is the meaning that people get from data.",
          "The information processing cycle: receive data → process data → give the result (output).",
          "One piece of information can come from many kinds of data, and one piece of data can give different information.",
          "A bit is the smallest unit (0 or 1). 1 byte = 8 bits; 1 KB = 1,024 bytes; 1 MB = 1,024 KB; 1 GB = 1,024 MB; 1 TB = 1,024 GB.",
          "Digital devices store, process and transmit information quickly, accurately and automatically, with a large capacity."
        ],
        "viDu": {
          "de": "A song file is 3 MB. How many kilobytes is it?",
          "buoc": [
            "Step 1 – Remember: 1 MB = 1,024 KB.",
            "Step 2 – Change MB into KB, so multiply: 3 × 1,024.",
            "Step 3 – Answer: the file is 3,072 KB."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which unit is the smallest?",
            "chon": [
              "byte",
              "bit",
              "kilobyte",
              "megabyte"
            ],
            "dung": 1,
            "dap": "B. bit."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "data",
                "dữ liệu"
              ],
              [
                "information",
                "thông tin"
              ],
              [
                "storage",
                "lưu trữ"
              ],
              [
                "transmit",
                "truyền"
              ]
            ],
            "dap": "1 – dữ liệu; 2 – thông tin; 3 – lưu trữ; 4 – truyền."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "Data and information are always the same.",
                "dung": false
              },
              {
                "en": "1 byte = 8 bits.",
                "dung": true
              },
              {
                "en": "A mechanical watch is a digital device.",
                "dung": false
              },
              {
                "en": "Email transmits information faster than post.",
                "dung": true
              }
            ],
            "dap": "F – T – F – T."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: 2 GB = ______ MB; 4,096 KB = ______ MB.",
            "dap": "2,048; 4."
          },
          {
            "loai": "giaiThich",
            "de": "Give one example where the same data gives different information. Write one or two English sentences.",
            "dap": "Example: The sound of a school drum means “break time” to students, but “the end of the lesson” to teachers."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 1 (Thông tin và xử lí thông tin)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Phân biệt được thông tin và dữ liệu, nêu được ví dụ.",
            "en": "Tells data from information and gives examples."
          },
          {
            "vi": "Đổi đúng giữa bit, byte, KB, MB, GB, TB.",
            "en": "Converts correctly between bit, byte, KB, MB, GB and TB."
          },
          {
            "vi": "Nêu được ít nhất ba ưu điểm của việc lưu trữ, xử lí và truyền thông tin bằng thiết bị số.",
            "en": "Gives at least three advantages of storing, processing and transmitting information with digital devices."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: data, information, process, bit, byte, storage, digital device.",
            "en": "Uses the key words correctly: data, information, process, bit, byte, storage, digital device."
          },
          {
            "vi": "Nói hoặc viết được câu định nghĩa và câu đổi đơn vị theo mẫu.",
            "en": "Says or writes definition and unit-conversion sentences with the frames."
          }
        ],
        "exit": [
          {
            "vi": "Viết một câu tiếng Anh phân biệt dữ liệu và thông tin.",
            "en": "Write one English sentence that shows the difference between data and information."
          },
          {
            "vi": "Đổi 5 MB ra KB.",
            "en": "Change 5 MB into KB."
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
          "vi": "Nắm mục tiêu bài; làm quen từ vựng; khơi gợi hiểu biết về thông tin.",
          "en": "Know the objectives; meet the key words; recall what students know about information."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; trò ô chữ; ba nội dung của bài.",
          "en": "Objectives; the 9-word list; the crossword game; the three parts of the lesson."
        },
        "sanPham": {
          "vi": "Học sinh đọc đúng các từ; giải được từ khoá ô chữ.",
          "en": "Students read the words correctly and find the crossword keyword."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu bài và mục tiêu (slide 1–2), đọc mẫu bảng từ (slide 3), nêu luật ô chữ (slide 4).",
            "en": "T introduces the lesson and objectives (slides 1–2), models the word list (slide 3) and explains the crossword (slide 4).",
            "noi": [
              [
                "Today we start Informatics 10 with Lesson 1.",
                "Hôm nay chúng ta bắt đầu Tin học 10 với Bài 1."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS nhắc lại từ, các đội chọn hàng ngang và trả lời.",
            "en": "Ss repeat the words; teams choose rows and answer.",
            "noi": [
              [
                "Choose a row, please.",
                "Mời đội chọn hàng ngang."
              ]
            ]
          },
          "baoCao": {
            "vi": "Đội đoán từ khoá báo đáp án.",
            "en": "The team that guesses the keyword gives the answer.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt và giới thiệu ba nội dung (slide 5).",
            "en": "T sums up and shows the three parts of the lesson (slide 5).",
            "noi": [
              [
                "There are three parts in today's lesson.",
                "Bài hôm nay có ba nội dung."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 1: thông tin và dữ liệu",
          "en": "New knowledge 1: information and data"
        },
        "slide": [
          6,
          16
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Phân biệt thông tin và dữ liệu; nêu quá trình xử lí thông tin; hiểu tính toàn vẹn của thông tin.",
          "en": "Tell information from data; describe the processing cycle; understand the integrity of information."
        },
        "noiDung": {
          "vi": "Dữ liệu – thông tin; chu trình tiếp nhận – xử lí – đưa ra kết quả; nhiều dữ liệu một thông tin và ngược lại; ô Python dữ liệu thiếu; Hoạt động 1 và hai câu hỏi SGK.",
          "en": "Data and information; the receive – process – output cycle; many kinds of data for one piece of information and the reverse; the missing-data Python cell; Activity 1 and two textbook questions."
        },
        "sanPham": {
          "vi": "Ví dụ dữ liệu – thông tin trong vở; câu trả lời Hoạt động 1; kết quả Quick check 1.",
          "en": "Data and information examples in notebooks; answers to Activity 1; Quick check 1 results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–10, cho chạy ô Python (slide 12), giao Hoạt động 1 và câu hỏi (slide 13–15).",
            "en": "T presents slides 6–10, runs the Python cell (slide 12) and sets Activity 1 and the questions (slides 13–15).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thảo luận cặp, tìm ví dụ biển báo, tiếng trống; chạy thử ô Python.",
            "en": "Ss discuss in pairs, find examples (road signs, the school drum) and run the Python cell.",
            "noi": [
              [
                "Talk with your partner for two minutes.",
                "Trao đổi với bạn bên cạnh hai phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Đại diện cặp trả lời; cả lớp làm Quick check 1 (slide 16).",
            "en": "Pairs answer; the class does Quick check 1 (slide 16).",
            "noi": [
              [
                "Is it data or information?",
                "Đó là dữ liệu hay thông tin?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: dữ liệu là cái máy tính lưu và xử lí, thông tin là ý nghĩa với con người.",
            "en": "T concludes: data is what the computer stores and processes; information is its meaning for people.",
            "noi": [
              [
                "Data is for the computer, information is for people.",
                "Dữ liệu cho máy tính, thông tin cho con người."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 2: đơn vị lưu trữ dữ liệu",
          "en": "New knowledge 2: units of data storage"
        },
        "slide": [
          17,
          25
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết dữ liệu lưu dạng dãy bit; đổi giữa các đơn vị lưu trữ.",
          "en": "Know that data is stored as bit sequences; convert between storage units."
        },
        "noiDung": {
          "vi": "Bit, mã 8 bit của kí tự, byte; KB, MB, GB, TB; câu hỏi đổi ra KB; hai ô Python đổi chữ thành bit và đổi đơn vị.",
          "en": "Bits, 8-bit character codes, bytes; KB, MB, GB, TB; the KB question; two Python cells (letters into bits, unit conversion)."
        },
        "sanPham": {
          "vi": "Bảng đơn vị trong vở; kết quả đổi đơn vị; Quick check 2.",
          "en": "A unit table in notebooks; conversion answers; Quick check 2."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 18–20 và 22, giao câu hỏi đổi đơn vị (slide 23), cho chạy ô Python (slide 21, 24).",
            "en": "T presents slides 18–20 and 22, sets the conversion question (slide 23) and runs the Python cells (slides 21, 24).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS tính bằng máy tính bỏ túi rồi kiểm tra bằng Python.",
            "en": "Ss calculate with a calculator and check with Python.",
            "noi": [
              [
                "Use your calculator, then check on the computer.",
                "Dùng máy tính bỏ túi, rồi kiểm tra trên máy."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS đọc kết quả bằng tiếng Anh; làm Quick check 2 (slide 25).",
            "en": "Ss read their results in English and do Quick check 2 (slide 25).",
            "noi": [
              [
                "Read your answer: three megabytes is …",
                "Đọc đáp án: ba megabyte bằng …"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: mỗi đơn vị gấp 1 024 lần đơn vị trước; đổi lớn ra nhỏ thì nhân.",
            "en": "T concludes: each unit is 1,024 times the one before; from a big unit to a small one, we multiply.",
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
          "vi": "Hình thành kiến thức 3: lưu trữ, xử lí và truyền thông tin bằng thiết bị số",
          "en": "New knowledge 3: storing, processing and transmitting information with digital devices"
        },
        "slide": [
          26,
          32
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nhận biết thiết bị số; nêu ưu điểm của thiết bị số.",
          "en": "Recognise digital devices; give their advantages."
        },
        "noiDung": {
          "vi": "Hoạt động 2 SGK: thiết bị nào là thiết bị số; ưu điểm; Quick check 3; câu hỏi thư bưu điện – email, số hoá sách; ô Python thẻ nhớ.",
          "en": "Textbook Activity 2: which devices are digital; advantages; Quick check 3; questions on post vs email and digitising books; the memory-card Python cell."
        },
        "sanPham": {
          "vi": "Danh sách thiết bị số; bảng ưu điểm; câu trả lời so sánh.",
          "en": "A list of digital devices; a table of advantages; comparison answers."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV cho HS quan sát đồ vật thật, giao Hoạt động 2 (slide 27), giảng ưu điểm (slide 28–29).",
            "en": "T shows real objects, sets Activity 2 (slide 27) and presents the advantages (slides 28–29).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm phân loại thiết bị, so sánh thư bưu điện và email (slide 31), chạy ô Python (slide 32).",
            "en": "Groups classify the devices, compare post and email (slide 31) and run the Python cell (slide 32).",
            "noi": [
              [
                "Work in groups of four.",
                "Làm việc nhóm bốn bạn."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày bằng mẫu câu “Email is faster and cheaper than post”; làm Quick check 3 (slide 30).",
            "en": "Groups present with the frame “Email is faster and cheaper than post” and do Quick check 3 (slide 30).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt các ưu điểm: nhanh, chính xác, tự động, dung lượng lớn, truyền đi xa.",
            "en": "T concludes the advantages: fast, accurate, automatic, large capacity, long-distance transmission.",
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
          33,
          39
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vận dụng kiến thức vào điểm số, thẻ nhớ, CCCD gắn chip, AI; củng cố bằng trò chơi.",
          "en": "Apply the lesson to marks, memory cards, chip-based ID cards and AI; consolidate with games."
        },
        "noiDung": {
          "vi": "Bài tập 1, 2 SGK; vận dụng thẻ căn cước gắn chip, chụp ảnh số; AI xử lí thông tin; Ghép thẻ, Hộp quà, Đúng/Sai.",
          "en": "Textbook exercises 1 and 2; chip-based ID cards and digital photos; AI processes information; matching, mystery boxes and true/false games."
        },
        "sanPham": {
          "vi": "Lời giải bài tập; đáp án trò chơi.",
          "en": "Exercise solutions; game answers."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 33–34), giới thiệu vận dụng (slide 35–36), tổ chức trò chơi (slide 37–39).",
            "en": "T sets the exercises (slides 33–34), presents the applications (slides 35–36) and runs the games (slides 37–39).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm bài cá nhân, rồi chơi theo đội.",
            "en": "Ss work alone, then play in teams.",
            "noi": [
              [
                "Do it on your own first.",
                "Các em tự làm trước."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS lên bảng trình bày lời giải; đội trả lời trò chơi.",
            "en": "Ss show their solutions on the board; teams answer the games.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chữa bài, tổng điểm các đội, nhắc không đưa thông tin cá nhân cho chatbot.",
            "en": "T corrects the work, totals the team points and reminds Ss not to give personal information to chatbots.",
            "noi": [
              [
                "Never share your personal information with a chatbot.",
                "Không bao giờ đưa thông tin cá nhân cho chatbot."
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
          40,
          41
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hệ thống ý chính; kiểm tra nhanh bằng phiếu ra lớp.",
          "en": "Review the key points; check learning with an exit ticket."
        },
        "noiDung": {
          "vi": "Ghi nhớ; phiếu ra lớp 2 câu; Worksheet 1 về nhà; chuẩn bị Bài 2.",
          "en": "Key points; a two-question exit ticket; Worksheet 1 for homework; preparing Lesson 2."
        },
        "sanPham": {
          "vi": "Phiếu ra lớp; nhiệm vụ về nhà ghi trong vở.",
          "en": "Exit tickets; homework in notebooks."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu tóm tắt và phiếu ra lớp (slide 40).",
            "en": "T shows the summary and the exit ticket (slide 40).",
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
                "Write your answers on a piece of paper.",
                "Ghi đáp án ra giấy."
              ]
            ]
          },
          "baoCao": {
            "vi": "Hai HS đọc câu trả lời.",
            "en": "Two Ss read their answers.",
            "noi": [
              [
                "Read your sentence, please.",
                "Đọc câu của em."
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV nhận xét tiết học, giao Worksheet 1, dặn chuẩn bị Bài 2 (slide 41).",
            "en": "T comments on the lesson, sets Worksheet 1 and asks Ss to prepare Lesson 2 (slide 41).",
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
