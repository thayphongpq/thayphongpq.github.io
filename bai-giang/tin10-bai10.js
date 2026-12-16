/* Bài giảng song ngữ – Tin học 10 – Bài 10. Thực hành khai thác tài nguyên trên Internet
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Bài thực hành, không có mã Python nên không có ô chạy. */
window.BAI_GIANG = {
  ma: "tin10-bai10",
  pptx: "tin10-bai10/",
  tieuDe: { vi: "Bài 10. Thực hành khai thác tài nguyên trên Internet", en: "Lesson 10. Practice: Using resources on the Internet" },

  dich: {
    "BÀI 10:": "LESSON 10:",
    "THỰC HÀNH KHAI THÁC TÀI NGUYÊN TRÊN INTERNET": "PRACTICE: USING RESOURCES ON THE INTERNET",
    "MỤC TIÊU": "OBJECTIVES",
    "Khai thác các dịch vụ và tài nguyên trên Internet phục vụ học tập như phần mềm dịch, kho học liệu mở, …": "Use Internet services and resources for learning, such as translation software, open learning resource libraries, …",
    "Nhiệm vụ 1. Sử dụng phần mềm dịch đa ngữ Google Translate để học ngoại ngữ": "Task 1. Use the multilingual translator Google Translate to learn a foreign language",
    "Bước 1. Truy cập vào trang web có địa chỉ https://translate.google.com": "Step 1. Go to the website at https://translate.google.com",
    "Bước 2. Xác định ngôn ngữ nguồn và ngôn ngữ đích": "Step 2. Choose the source language and the target language",
    "Bước 3. Nhập văn bản để dịch": "Step 3. Enter the text to translate",
    "1. Nhập trực tiếp văn bản từ bàn phím": "1. Type the text directly on the keyboard",
    "2. Nhập bằng giọng nói": "2. Enter it by voice",
    "3. Nhập từ một tệp": "3. Enter it from a file",
    "Bước 4. Sao chép kết quả dịch vào tệp văn bản": "Step 4. Copy the translation into a text file",
    "Nhiệm vụ 2. Khai thác nguồn học liệu mở trên Internet để tìm tài liệu phục vụ học tập": "Task 2. Use an open learning resource on the Internet to find materials for studying",
    "Bước 1. Truy cập địa chỉ https://igiaoduc.vn": "Step 1. Go to https://igiaoduc.vn",
    "Bước 2. Tìm kiếm, truy cập các học liệu": "Step 2. Search for and open learning materials",
    "Bước 3. Xem bài giảng": "Step 3. Watch a lesson",
    "LUYỆN TẬP": "EXERCISES",
    "VẬN DỤNG": "APPLICATION",
    "Sách giáo khoa, ôn tập, luyện thi": "Textbooks, revision, exam practice",
    "Các bài giảng điện tử, ôn tập, luyện thi các cấp": "E-lessons, revision and exam practice for all school levels",
    "Giải bài tập trong sách giáo khoa cho tất cả các môn học của tất cả các lớp học": "Solutions to textbook exercises for all subjects and all grades",
    "Sách giáo khoa, tài liệu, giải bài tập tiếng Anh tất cả các lớp": "Textbooks, materials and English exercise solutions for all grades"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we have a practice lesson: Lesson 10, using resources on the Internet.", "Hôm nay chúng ta có tiết thực hành: Bài 10, khai thác tài nguyên trên Internet."],
        ["There are many tools and materials on the Internet that can help you learn. Today we use two of them.", "Trên Internet có rất nhiều công cụ và tài liệu giúp các em học tập. Hôm nay ta dùng hai trong số đó."]
      ],
      hoiGV: [
        ["Do you know any software that helps you listen, speak, read and write a foreign language?", "Em có biết phần mềm nào hỗ trợ nghe, nói, đọc, viết khi học ngoại ngữ không?", "Google Translate – it can read aloud, take voice input and translate text (Google Dịch)."],
        ["Where can you find digital lessons for Informatics 10?", "Các bài giảng số Tin học 10 có thể tìm ở đâu?", "In open learning resource libraries, for example igiaoduc.vn (kho học liệu mở)."]
      ],
      lenh: [
        ["Open your textbooks to page 50, please.", "Các em mở sách trang 50."],
        ["Turn on your computer and open a web browser.", "Các em bật máy tính và mở trình duyệt web."]
      ],
      tu: [["resource", "/rɪˈsɔːs/", "tài nguyên"], ["Internet", "/ˈɪntənet/", "Internet, mạng toàn cầu"], ["practice", "/ˈpræktɪs/", "thực hành"]],
      meo: "Phần Khởi động SGK (tr. 50) dùng ngay hai câu hỏi ở slide này. Đây là bài thực hành: nên dạy ở phòng máy có Internet; nếu không có mạng, chiếu các hình trên slide của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objective of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will use Internet services and resources for learning: translation software and open learning resources.", "Chúng ta sẽ khai thác dịch vụ và tài nguyên trên Internet phục vụ học tập: phần mềm dịch và kho học liệu mở."]
      ],
      hoiGV: [
        ["Who can read the objective aloud?", "Em nào đọc to mục tiêu?", "Use Internet services and resources for learning, such as translation software and open learning resources."],
        ["What does “open learning resource” mean?", "“Học liệu mở” nghĩa là gì?", "Learning materials on the Internet that everyone can use for free (tài liệu học tập dùng miễn phí)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["service", "/ˈsɜːvɪs/", "dịch vụ"], ["translation software", "/trænzˈleɪʃn ˈsɒftweə(r)/", "phần mềm dịch"], ["open learning resource", "/ˈəʊpən ˈlɜːnɪŋ rɪˈsɔːs/", "học liệu mở"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "SEARCH",
          hang: [
            { dap: "WEBSITE", vt: 3, goiY: { vi: "Tập hợp các trang web có chung một địa chỉ, ví dụ translate.google.com (trang web).", en: "A set of web pages under one address, for example translate.google.com." } },
            { dap: "EMAIL", vt: 0, goiY: { vi: "Thư điện tử (Bài 8).", en: "Electronic mail (Lesson 8)." } },
            { dap: "ADDRESS", vt: 0, goiY: { vi: "igiaoduc.vn là một … trang web (địa chỉ).", en: "igiaoduc.vn is a web …" } },
            { dap: "TRANSLATE", vt: 1, goiY: { vi: "Đổi một văn bản từ ngôn ngữ này sang ngôn ngữ khác (dịch).", en: "To change a text from one language into another." } },
            { dap: "CLOUD", vt: 0, goiY: { vi: "Điện toán đám mây (Bài 7): lưu tệp trên … (đám mây).", en: "Cloud computing (Lesson 7): we store files in the …" } },
            { dap: "HYPERLINK", vt: 0, goiY: { vi: "Chữ hoặc hình bấm vào thì mở trang khác (siêu liên kết).", en: "Text or a picture you click to open another page." } }
          ],
          loiKet: { vi: "SEARCH – tìm kiếm! Hôm nay ta tìm kiếm và khai thác tài nguyên học tập trên Internet.", en: "SEARCH! Today we search for and use learning resources on the Internet." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["The rows are words about the Internet from Lessons 6 to 9.", "Các hàng ngang là từ về Internet từ Bài 6 đến Bài 9."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "E-M-A-I-L…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "SEARCH (tìm kiếm)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại Bài 6–9 (trang web, địa chỉ, thư điện tử, đám mây, siêu liên kết) và dẫn vào bài: từ khóa SEARCH. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Nhiệm vụ 1 ===== */
    {
      ppt: 3, tieu: { vi: "Nhiệm vụ 1: Google Translate", en: "Task 1: Google Translate" },
      giang: [
        ["Task one: we use Google Translate to learn a foreign language.", "Nhiệm vụ 1: dùng Google Translate để học ngoại ngữ."],
        ["Google Translate is a multilingual translator. It can translate between more than one hundred languages.", "Google Translate là phần mềm dịch đa ngữ, dịch được giữa hơn một trăm ngôn ngữ."],
        ["It can not only read text, it can also listen and speak.", "Nó không chỉ đọc chữ mà còn “nghe” và “nói” được."]
      ],
      hoiGV: [
        ["Have you ever used Google Translate? What for?", "Em đã từng dùng Google Translate chưa? Để làm gì?", "Free answer: to look up words, translate sentences, hear pronunciation (tra từ, dịch câu, nghe phát âm)."],
        ["What does “multilingual” mean?", "“Multilingual” nghĩa là gì?", "Using many languages (đa ngữ)."]
      ],
      tu: [["multilingual", "/ˌmʌltiˈlɪŋɡwəl/", "đa ngữ"], ["translator", "/trænzˈleɪtə(r)/", "phần mềm dịch, người dịch"], ["foreign language", "/ˈfɒrən ˈlæŋɡwɪdʒ/", "ngoại ngữ"], ["task", "/tɑːsk/", "nhiệm vụ"]]
    },

    /* ===== 4. Bước 1 (video) ===== */
    {
      ppt: 4, tieu: { vi: "Bước 1: Mở trang Google Dịch", en: "Step 1: Open Google Translate" },
      giang: [
        ["Step one: open your browser and type translate.google.com in the address bar.", "Bước 1: mở trình duyệt và gõ translate.google.com vào thanh địa chỉ."],
        ["Let me show you on the computer.", "Thầy/cô làm mẫu trên máy, các em quan sát."]
      ],
      hoiGV: [
        ["Where do we type the web address?", "Ta gõ địa chỉ trang web ở đâu?", "In the address bar of the browser (thanh địa chỉ của trình duyệt)."]
      ],
      lenh: [
        ["Type the address with me.", "Các em gõ địa chỉ cùng thầy/cô."],
        ["Raise your hand when you see the page.", "Mở được trang thì giơ tay."]
      ],
      tu: [["address bar", "/əˈdres bɑː(r)/", "thanh địa chỉ"], ["type", "/taɪp/", "gõ"], ["web address", "/web əˈdres/", "địa chỉ trang web"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Có thể cho học sinh làm theo trên máy ngay khi xem."
    },

    /* ===== 5. Bước 1 – giao diện (video) ===== */
    {
      ppt: 5, tieu: { vi: "Giao diện Google Dịch", en: "The Google Translate screen" },
      giang: [
        ["This is the Google Translate screen.", "Đây là giao diện Google Dịch."],
        ["On the left is the box for the source language: we type the text here. On the right is the box for the target language: the translation appears here.", "Bên trái là khung ngôn ngữ nguồn, nơi nhập văn bản cần dịch. Bên phải là khung ngôn ngữ đích, nơi hiện kết quả dịch."],
        ["Under the logo there are two buttons: Text and Documents.", "Dưới logo có hai nút: Văn bản và Tài liệu."]
      ],
      hoiGV: [
        ["Which box shows the translation: left or right?", "Khung nào chứa kết quả dịch: trái hay phải?", "The right box (khung bên phải – ngôn ngữ đích)."],
        ["How many characters can you type at most?", "Gõ được tối đa bao nhiêu kí tự?", "5,000 – look at “0 / 5000” (5000 kí tự)."]
      ],
      tu: [["source language", "/sɔːs ˈlæŋɡwɪdʒ/", "ngôn ngữ nguồn"], ["target language", "/ˈtɑːɡɪt ˈlæŋɡwɪdʒ/", "ngôn ngữ đích"], ["box", "/bɒks/", "khung"], ["character", "/ˈkærəktə(r)/", "kí tự"]],
      meo: "Hình 10.1 SGK (tr. 50). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Giao diện Google Dịch hiện nay có thêm nút “Hình ảnh”, “Trang web” – khác SGK một chút, không sao."
    },

    /* ===== 6. Bước 2 (video) ===== */
    {
      ppt: 6, tieu: { vi: "Bước 2: Chọn ngôn ngữ nguồn và đích", en: "Step 2: Choose the languages" },
      giang: [
        ["Step two: choose the source language and the target language.", "Bước 2: xác định ngôn ngữ nguồn và ngôn ngữ đích."],
        ["The source language is the language of the input. The target language is the language of the result.", "Ngôn ngữ nguồn là ngôn ngữ đầu vào cần dịch; ngôn ngữ đích là ngôn ngữ của kết quả dịch."],
        ["Click the small arrow to open the list of languages, then click the language you want.", "Nháy chuột vào mũi tên nhỏ để mở danh sách ngôn ngữ, rồi nháy vào ngôn ngữ em muốn."]
      ],
      hoiGV: [
        ["We translate from Vietnamese into English. Which is the source language?", "Ta dịch từ tiếng Việt sang tiếng Anh. Ngôn ngữ nguồn là gì?", "Vietnamese (tiếng Việt)."],
        ["What does the button with two arrows ⇄ do?", "Nút hai mũi tên ⇄ dùng để làm gì?", "It swaps the source and target languages (đảo ngôn ngữ nguồn và đích)."]
      ],
      lenh: [["Choose Vietnamese on the left and English on the right.", "Chọn tiếng Việt bên trái và tiếng Anh bên phải."]],
      tu: [["choose", "/tʃuːz/", "chọn"], ["list", "/lɪst/", "danh sách"], ["swap", "/swɒp/", "đổi chỗ, đảo"], ["detect language", "/dɪˈtekt ˈlæŋɡwɪdʒ/", "phát hiện ngôn ngữ"]],
      meo: "Hình 10.2 SGK (tr. 50). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Nút “PHÁT HIỆN NGÔN NGỮ” cho máy tự nhận ra ngôn ngữ nguồn."
    },

    /* ===== 7. Bước 3 – nhập trực tiếp (video) ===== */
    {
      ppt: 7, tieu: { vi: "Bước 3: Nhập văn bản từ bàn phím", en: "Step 3: Type the text" },
      giang: [
        ["Step three: enter the text. There are three ways.", "Bước 3: nhập văn bản để dịch. Có ba cách."],
        ["Way one: type the text directly in the source box. This is the default mode; the Text button is blue.", "Cách 1: gõ trực tiếp vào khung ngôn ngữ nguồn. Đây là chế độ mặc định, nút Văn bản có màu xanh."],
        ["The translation appears at once in the target box.", "Bản dịch hiện ngay ở khung ngôn ngữ đích."]
      ],
      hoiGV: [
        ["Translate this sentence into English: “Máy tính gồm có bộ xử lí, bộ nhớ, các thiết bị vào ra.”", "Dịch câu sau sang tiếng Anh: “Máy tính gồm có bộ xử lí, bộ nhớ, các thiết bị vào ra.”", "A computer consists of a processor, memory and input/output devices."],
        ["Is the default mode Text or Documents?", "Chế độ mặc định là Văn bản hay Tài liệu?", "Text (Văn bản)."]
      ],
      lenh: [["Type one sentence from your textbook and look at the translation.", "Gõ một câu trong sách và xem bản dịch."]],
      tu: [["type directly", "/taɪp dəˈrektli/", "gõ trực tiếp"], ["default", "/dɪˈfɔːlt/", "mặc định"], ["keyboard", "/ˈkiːbɔːd/", "bàn phím"]],
      meo: "Hình 10.3 SGK (tr. 51). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 8. Bước 3 – giọng nói (video) ===== */
    {
      ppt: 8, tieu: { vi: "Nhập bằng giọng nói", en: "Voice input" },
      giang: [
        ["Way two: enter the text by voice. The computer needs a microphone.", "Cách 2: nhập bằng giọng nói. Máy tính phải có micro."],
        ["Click the microphone icon. When it turns blue, read the text aloud. Click it again to stop.", "Nháy vào biểu tượng micro. Khi micro chuyển màu xanh thì đọc văn bản. Nháy lần nữa để dừng."],
        ["Google Translate can also speak: click the speaker icon to listen. Click it a second time and it reads more slowly.", "Google Translate còn “nói” được: nháy biểu tượng loa để nghe. Nháy lần thứ hai thì máy đọc chậm hơn."]
      ],
      hoiGV: [
        ["What do you need to enter text by voice?", "Cần gì để nhập văn bản bằng giọng nói?", "A microphone (micro)."],
        ["How can you make the computer read more slowly?", "Làm sao để máy đọc chậm hơn?", "Click the speaker icon a second time (nháy loa lần thứ hai)."]
      ],
      lenh: [
        ["Click the speaker and repeat after the computer.", "Bấm loa và nhắc lại theo máy."],
        ["Speak clearly into the microphone.", "Nói rõ ràng vào micro."]
      ],
      tu: [["microphone", "/ˈmaɪkrəfəʊn/", "micro"], ["speaker icon", "/ˈspiːkə(r) ˈaɪkɒn/", "biểu tượng loa"], ["voice", "/vɔɪs/", "giọng nói"], ["read aloud", "/riːd əˈlaʊd/", "đọc to"]],
      meo: "Hình 10.4 SGK (tr. 52): câu “Cái quý giá nhất của con người là cuộc sống” (Ostrovski, “Thép đã tôi thế đấy”) dịch sang tiếng Nga. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Đây là cách luyện phát âm rất tốt: học sinh nói tiếng Anh vào micro (chọn nguồn là ANH) – máy ghi đúng chữ tức là phát âm rõ."
    },

    /* ===== 9. Bước 3 – từ tệp (video) ===== */
    {
      ppt: 9, tieu: { vi: "Nhập từ một tệp", en: "Translating a file" },
      giang: [
        ["Way three: enter the text from a file. Click Documents, then click “Browse your computer” to choose a file.", "Cách 3: nhập từ một tệp. Nháy Tài liệu, rồi nháy “Tìm tệp trên máy tính của bạn” để chọn tệp."],
        ["The file can be a Word document, an Excel spreadsheet, a PowerPoint file or a PDF file.", "Tệp có thể là văn bản Word, bảng tính Excel, tệp trình chiếu PowerPoint hay tệp PDF."],
        ["Then click Translate.", "Sau đó nháy nút Dịch."]
      ],
      hoiGV: [
        ["Which kinds of files can Google Translate translate?", "Google Translate dịch được những loại tệp nào?", "Word, Excel, PowerPoint and PDF files."],
        ["Which button do we click first: Text or Documents?", "Nháy nút nào trước: Văn bản hay Tài liệu?", "Documents (Tài liệu)."]
      ],
      tu: [["document", "/ˈdɒkjumənt/", "tài liệu"], ["file", "/faɪl/", "tệp"], ["browse", "/braʊz/", "duyệt, tìm"], ["spreadsheet", "/ˈspredʃiːt/", "bảng tính"]],
      meo: "Hình 10.5 SGK (tr. 52). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Lưu ý an toàn: không tải tệp có thông tin cá nhân, bí mật lên dịch vụ dịch trực tuyến."
    },

    /* ===== 10. Bước 4 (video) ===== */
    {
      ppt: 10, tieu: { vi: "Bước 4: Sao chép kết quả dịch", en: "Step 4: Copy the translation" },
      giang: [
        ["Step four: copy the translation into a text file.", "Bước 4: sao chép kết quả dịch vào tệp văn bản."],
        ["Select the text in the target box, press Ctrl + C to copy, open a text file and press Ctrl + V to paste.", "Chọn phần văn bản ở khung ngôn ngữ đích, nhấn Ctrl + C để sao, mở tệp văn bản rồi nhấn Ctrl + V để dán."],
        ["Be careful: the translation may not be perfect and may have mistakes. Always check it.", "Chú ý: bản dịch có thể chưa trau chuốt và vẫn còn nhầm. Luôn kiểm tra lại."]
      ],
      hoiGV: [
        ["Which keys do we press to copy? To paste?", "Nhấn phím gì để sao chép? Để dán?", "Ctrl + C to copy, Ctrl + V to paste."],
        ["In the textbook, “No” (number) in the table is translated as “Không”. Is that right?", "Trong SGK, chữ “No” (số thứ tự) trong bảng bị dịch thành “Không”. Đúng không?", "No, it should be “STT” (số thứ tự) – machine translation can make mistakes (máy dịch có thể nhầm)."]
      ],
      lenh: [["Copy your translation and paste it into Word.", "Sao chép bản dịch và dán vào Word."]],
      tu: [["copy", "/ˈkɒpi/", "sao chép"], ["paste", "/peɪst/", "dán"], ["select", "/sɪˈlekt/", "chọn (bôi đen)"], ["mistake", "/mɪˈsteɪk/", "lỗi, chỗ nhầm"]],
      meo: "Hình 10.6 SGK (tr. 52): “No” bị dịch thành “Không” – ví dụ rất hay để nói “máy dịch vẫn có thể nhầm, phải tự kiểm tra”. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Em dịch một câu từ tiếng Việt sang tiếng Anh. Ngôn ngữ đích là:", en: "You translate a sentence from Vietnamese into English. The target language is:" },
          chon: [{ vi: "Tiếng Việt", en: "Vietnamese" }, { vi: "Tiếng Anh", en: "English" }, { vi: "Cả hai", en: "Both" }, { vi: "Phát hiện ngôn ngữ", en: "Detect language" }],
          dung: 1,
          giai: { vi: "Ngôn ngữ đích là ngôn ngữ của kết quả dịch: tiếng Anh.", en: "The target language is the language of the result: English." }
        } },
        { hoi: {
          cau: { vi: "Muốn nghe máy đọc chậm hơn, em làm gì?", en: "How do you make the computer read more slowly?" },
          chon: [{ vi: "Nháy biểu tượng micro", en: "Click the microphone icon" }, { vi: "Nháy biểu tượng loa lần thứ hai", en: "Click the speaker icon a second time" }, { vi: "Nhấn Ctrl + C", en: "Press Ctrl + C" }, { vi: "Nháy nút ⇄", en: "Click the ⇄ button" }],
          dung: 1,
          giai: { vi: "Nháy loa lần 1: đọc tốc độ bình thường; lần 2: đọc chậm hơn.", en: "First click: normal speed; second click: slower." }
        } },
        { hoi: {
          cau: { vi: "Loại tệp nào KHÔNG được SGK nêu trong cách “Nhập từ một tệp”?", en: "Which file type is NOT listed in the textbook for “translating a file”?" },
          chon: [{ vi: "Word", en: "Word" }, { vi: "Excel", en: "Excel" }, { vi: "PDF", en: "PDF" }, { vi: "Tệp video MP4", en: "MP4 video file" }],
          dung: 3,
          giai: { vi: "SGK nêu: Word, Excel, PowerPoint, PDF.", en: "The textbook lists Word, Excel, PowerPoint and PDF." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ---- Thêm: luyện nói với Google Dịch ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Luyện nói: hỏi đường bằng tiếng Anh với Google Dịch", en: "Speaking practice: classroom English with Google Translate" },
      khoi: [
        { p: { vi: "Làm theo cặp: một bạn nói câu tiếng Anh vào micro (nguồn: ANH), bạn kia xem máy ghi có đúng chữ không, rồi đổi vai.", en: "Work in pairs: one student says an English sentence into the microphone (source: ENGLISH); the other checks the text the computer writes. Then swap." } },
        { ds: [
          { vi: "Tôi tìm thông tin trên Internet.", en: "I search for information on the Internet." },
          { vi: "Từ này nghĩa là gì?", en: "What does this word mean?" },
          { vi: "Bạn có thể nói chậm hơn được không?", en: "Could you speak more slowly, please?" },
          { vi: "Tôi gửi bài tập về nhà cho thầy qua thư điện tử.", en: "I send my homework to my teacher by email." },
          { vi: "Tôi chỉ tải tệp từ trang web tin cậy.", en: "I only download files from trusted websites." }
        ] }
      ],
      giang: [
        ["Now let's practise speaking. Say each sentence into the microphone.", "Bây giờ cùng luyện nói. Nói từng câu vào micro."],
        ["If the computer writes the right words, your pronunciation is clear.", "Nếu máy ghi đúng chữ thì em phát âm rõ."],
        ["Then click the speaker icon and compare your voice with the computer's voice.", "Sau đó bấm loa và so giọng em với giọng máy."]
      ],
      hoiGV: [
        ["Which word was difficult for the computer to understand?", "Từ nào máy khó nhận ra?", "Free answer (tự do) – often “search”, “download”, “website”."],
        ["How do you say “Tôi chỉ tải tệp từ trang web tin cậy” in English?", "Câu “Tôi chỉ tải tệp từ trang web tin cậy” nói bằng tiếng Anh thế nào?", "I only download files from trusted websites."]
      ],
      lenh: [["Work in pairs. Take turns.", "Làm theo cặp, lần lượt đổi vai."], ["Speak a little louder, please.", "Em nói to hơn một chút nhé."]],
      tu: [["pronunciation", "/prəˌnʌnsiˈeɪʃn/", "phát âm"], ["download", "/ˌdaʊnˈləʊd/", "tải về"], ["trusted", "/ˈtrʌstɪd/", "tin cậy"], ["take turns", "/teɪk tɜːnz/", "lần lượt, đổi vai"]],
      meo: "Gắn Luyện tập 1 với kĩ năng nói. Nếu phòng máy không có micro, dùng nút 🎤 “nói thử” của trang trình chiếu hoặc điện thoại của giáo viên. Câu 4–5 gợi lại Bài 8 (thư điện tử) và an toàn khi tải tệp."
    },

    /* ===== 11. Nhiệm vụ 2 ===== */
    {
      ppt: 11, tieu: { vi: "Nhiệm vụ 2: Kho học liệu mở", en: "Task 2: Open learning resources" },
      giang: [
        ["Task two: use an open learning resource on the Internet to find materials for studying.", "Nhiệm vụ 2: khai thác nguồn học liệu mở trên Internet để tìm tài liệu phục vụ học tập."],
        ["In 2002, the Massachusetts Institute of Technology, MIT, put all its teaching materials on the Internet for free. Since then, many schools have done the same.", "Năm 2002, Học viện Công nghệ Massachusetts (MIT) đưa toàn bộ nội dung giảng dạy lên Internet miễn phí. Từ đó nhiều cơ sở giáo dục làm theo."],
        ["In Viet Nam, the Ministry of Education and Training has a library with tens of thousands of open resources at igiaoduc.vn.", "Ở Việt Nam, Bộ Giáo dục và Đào tạo có kho với hàng vạn học liệu mở ở địa chỉ igiaoduc.vn."]
      ],
      hoiGV: [
        ["Which university made the idea of open learning resources popular, and when?", "Trường nào làm khái niệm học liệu mở trở nên phổ biến, năm nào?", "MIT, in 2002 (Học viện Công nghệ Massachusetts, năm 2002)."],
        ["Why are open learning resources useful?", "Học liệu mở có lợi gì?", "Everyone can learn new knowledge at a low cost (mọi người tiếp cận tri thức với chi phí thấp)."]
      ],
      tu: [["open learning resource", "/ˈəʊpən ˈlɜːnɪŋ rɪˈsɔːs/", "học liệu mở"], ["material", "/məˈtɪəriəl/", "tài liệu"], ["free", "/friː/", "miễn phí"], ["library", "/ˈlaɪbrəri/", "thư viện, kho"]],
      meo: "SGK tr. 53. Trang igiaoduc.vn là thông tin theo SGK (2021); trang thực tế có thể đã đổi giao diện hoặc không truy cập được – thầy/cô nên mở thử trước giờ học, nếu không vào được thì dùng video trên slide và các kho ở slide Vận dụng."
    },

    /* ===== 12. Bước 1 igiaoduc (video) ===== */
    {
      ppt: 12, tieu: { vi: "Bước 1: Trang chủ kho học liệu số", en: "Step 1: The home page" },
      giang: [
        ["Step one: go to igiaoduc.vn.", "Bước 1: truy cập địa chỉ igiaoduc.vn."],
        ["On the home page, the materials are arranged by topic in a multi-level folder tree on the left.", "Trên trang chủ, học liệu được xếp theo chủ đề trên cây thư mục đa cấp ở bên trái."]
      ],
      hoiGV: [
        ["Where is the folder tree on the home page?", "Cây thư mục nằm ở đâu trên trang chủ?", "On the left (bên trái)."],
        ["What else can you see in the middle of the page?", "Giữa trang còn có gì?", "A search box with Search, Clear and Advanced buttons, and a list of materials (ô từ khóa, nút Tìm kiếm…)."]
      ],
      tu: [["home page", "/həʊm peɪdʒ/", "trang chủ"], ["folder tree", "/ˈfəʊldə(r) triː/", "cây thư mục"], ["multi-level", "/ˌmʌltiˈlevl/", "đa cấp"], ["topic", "/ˈtɒpɪk/", "chủ đề"]],
      meo: "Hình 10.7 SGK (tr. 53). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 13. Bước 2 (video) ===== */
    {
      ppt: 13, tieu: { vi: "Bước 2: Tìm kiếm học liệu", en: "Step 2: Finding materials" },
      giang: [
        ["Step two: search for and open the materials.", "Bước 2: tìm kiếm, truy cập các học liệu."],
        ["The first level has three folders: Digital learning materials, Textbooks and Local geography.", "Thư mục cấp một gồm ba loại: Học liệu số, Sách giáo khoa và Dư địa chí."],
        ["Click the arrow next to a folder to open the next level.", "Nháy vào biểu tượng > ở mục tương ứng để mở thư mục cấp tiếp theo."]
      ],
      hoiGV: [
        ["What are the three first-level folders?", "Ba thư mục cấp một là gì?", "Học liệu số, Sách giáo khoa, Dư địa chí (digital learning materials, textbooks, local geography)."],
        ["You can also type a keyword in the search box. Which keyword would you type to find Informatics 10 lessons?", "Em cũng có thể gõ từ khóa vào ô tìm kiếm. Em gõ gì để tìm bài Tin học 10?", "“Tin học 10” (free answer)."]
      ],
      tu: [["folder", "/ˈfəʊldə(r)/", "thư mục"], ["level", "/ˈlevl/", "cấp"], ["textbook", "/ˈtekstbʊk/", "sách giáo khoa"], ["search box", "/sɜːtʃ bɒks/", "ô tìm kiếm"]],
      meo: "SGK tr. 53 có chỗ chưa chặt: viết “Nháy chuột vào một mục của thư mục cấp hai, ví dụ Học liệu số…” nhưng Học liệu số là thư mục cấp MỘT. Theo Hình 10.7–10.8: cấp một = Học liệu số / Sách giáo khoa / Dư địa chí; cấp hai = Nhà trẻ, …, Lớp 1–12; cấp ba = các môn. Nên giảng theo hình. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 14. Bước 2 – theo môn (video) ===== */
    {
      ppt: 14, tieu: { vi: "Chọn lớp và môn học", en: "Choosing a grade and a subject" },
      giang: [
        ["The second level is the grades, for example Grade 10.", "Thư mục cấp hai là các lớp, ví dụ Lớp 10."],
        ["The third level is the subjects. Just choose a subject to see all its materials, for example Algebra 10.", "Thư mục cấp ba trải ra theo các môn học. Chỉ cần chọn môn để xem tất cả học liệu của môn đó, ví dụ Đại số 10."]
      ],
      hoiGV: [
        ["To find Algebra lessons for Grade 10, which folders do you open?", "Muốn tìm bài Đại số lớp 10, em mở những thư mục nào?", "Học liệu số → Lớp 10 → Đại số."],
        ["How many Algebra materials are there in the picture?", "Trong hình có bao nhiêu học liệu Đại số?", "15 – the number in brackets (con số trong ngoặc)."]
      ],
      tu: [["grade", "/ɡreɪd/", "lớp, khối lớp"], ["subject", "/ˈsʌbdʒɪkt/", "môn học"], ["algebra", "/ˈældʒɪbrə/", "đại số"]],
      meo: "Hình 10.8 SGK (tr. 53). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 15. Bước 3 – xem bài giảng (video) ===== */
    {
      ppt: 15, tieu: { vi: "Bước 3: Xem bài giảng", en: "Step 3: Watching a lesson" },
      giang: [
        ["Step three: click the picture of a material. You see its description: the title, the topic and the author.", "Bước 3: nháy vào ảnh của học liệu. Sẽ hiện mô tả: tên bài, chủ đề, tác giả."],
        ["Click “Học trực tuyến”, which means “Learn online”, to watch the lesson.", "Nháy “Học trực tuyến” để xem bài giảng."],
        ["Lessons can be videos of real classes or slide presentations by teachers.", "Bài giảng có thể là video quay trực tiếp hoặc chuyển thể từ bản trình chiếu của giáo viên."]
      ],
      hoiGV: [
        ["What information is in the description of a material?", "Mô tả học liệu có những thông tin gì?", "Title, topic, author (tên bài, chủ đề, tác giả)."],
        ["Which button do you click to watch the lesson?", "Nháy nút nào để xem bài giảng?", "“Học trực tuyến” – Learn online."]
      ],
      lenh: [["Choose one lesson and watch it for one minute.", "Chọn một bài giảng và xem trong một phút."]],
      tu: [["description", "/dɪˈskrɪpʃn/", "mô tả"], ["author", "/ˈɔːθə(r)/", "tác giả"], ["online", "/ˌɒnˈlaɪn/", "trực tuyến"], ["title", "/ˈtaɪtl/", "tên, tiêu đề"]],
      meo: "Hình 10.9 SGK (tr. 54). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Kho học liệu số của Bộ GD&ĐT theo SGK có địa chỉ:", en: "According to the textbook, the Ministry of Education's digital library is at:" },
          chon: [{ vi: "translate.google.com", en: "translate.google.com" }, { vi: "igiaoduc.vn", en: "igiaoduc.vn" }, { vi: "youtube.com", en: "youtube.com" }, { vi: "gmail.com", en: "gmail.com" }],
          dung: 1,
          giai: { vi: "https://igiaoduc.vn – kho học liệu số với hàng vạn học liệu mở.", en: "https://igiaoduc.vn – a digital library with tens of thousands of open resources." }
        } },
        { hoi: {
          cau: { vi: "Thư mục cấp một của kho igiaoduc.vn gồm:", en: "The first-level folders of igiaoduc.vn are:" },
          chon: [{ vi: "Lớp 1 đến Lớp 12", en: "Grade 1 to Grade 12" }, { vi: "Học liệu số, Sách giáo khoa, Dư địa chí", en: "Digital materials, Textbooks, Local geography" }, { vi: "Toán, Văn, Anh", en: "Maths, Literature, English" }, { vi: "Văn bản, Tài liệu", en: "Text, Documents" }],
          dung: 1,
          giai: { vi: "Ba loại: Học liệu số, Sách giáo khoa, Dư địa chí.", en: "Three: Digital learning materials, Textbooks, Local geography." }
        } },
        { hoi: {
          cau: { vi: "Năm 2002, trường nào đưa toàn bộ nội dung giảng dạy lên Internet miễn phí?", en: "In 2002, which institution put all its teaching materials on the Internet for free?" },
          chon: [{ vi: "Đại học Harvard", en: "Harvard University" }, { vi: "Học viện Công nghệ Massachusetts (MIT)", en: "Massachusetts Institute of Technology (MIT)" }, { vi: "Đại học Oxford", en: "Oxford University" }, { vi: "Google", en: "Google" }],
          dung: 1,
          giai: { vi: "MIT (Mỹ), năm 2002 – SGK tr. 53.", en: "MIT (USA), in 2002 – textbook page 53." }
        } }
      ],
      giang: [["Choose the correct answer.", "Chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 16. Luyện tập 1 ===== */
    {
      ppt: 16, tieu: { vi: "Luyện tập 1", en: "Exercise 1" },
      giang: [
        ["Exercise 1: choose Vietnamese as the source language and a foreign language you learn as the target language.", "Bài 1: chọn ngôn ngữ nguồn là tiếng Việt, ngôn ngữ đích là một ngoại ngữ em được học."],
        ["Type some Vietnamese sentences and listen to the computer read the translation.", "Gõ vài câu tiếng Việt và nghe máy đọc câu đã dịch."],
        ["If your computer has a microphone, you can speak instead of typing.", "Nếu máy có micro, em có thể đọc thay vì gõ bàn phím."]
      ],
      hoiGV: [["Which language is your target language?", "Ngôn ngữ đích của em là gì?", "English (tiếng Anh) – or another language you learn."]],
      lenh: [["Start now. You have three minutes.", "Bắt đầu nhé. Các em có ba phút."]],
      tu: [["listen to", "/ˈlɪsn tə/", "nghe"], ["instead of", "/ɪnˈsted əv/", "thay vì"]],
      meo: "Chữ bài tập trên slide là ảnh chụp SGK (không dịch tự động được) – dùng lời giảng ở đây."
    },

    /* ===== 17. Video luyện tập 1 ===== */
    {
      ppt: 17, tieu: { vi: "Làm mẫu: làm Luyện tập 1", en: "Demo: Exercise 1" },
      giang: [
        ["Let's watch how to do Exercise 1.", "Cùng xem cách làm Bài 1."],
        ["Now do the same on your computer.", "Bây giờ các em làm tương tự trên máy."]
      ],
      hoiGV: [["Did the computer read your sentence correctly?", "Máy có đọc đúng câu của em không?", "Free answer (tự do)."]],
      lenh: [["Watch carefully, then do it yourself.", "Xem kĩ rồi tự làm."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 18. Luyện tập 2 ===== */
    {
      ppt: 18, tieu: { vi: "Luyện tập 2", en: "Exercise 2" },
      giang: [
        ["Exercise 2: translate from a foreign language into Vietnamese.", "Bài 2: dịch từ một ngoại ngữ sang tiếng Việt."],
        ["Click the two-arrow icon to swap the source and target languages, then type some foreign sentences.", "Nháy biểu tượng hai mũi tên ⇄ để đảo ngôn ngữ nguồn và đích, rồi gõ vài câu tiếng nước ngoài."]
      ],
      hoiGV: [
        ["What does the two-arrow icon do?", "Biểu tượng hai mũi tên làm gì?", "It swaps the source and target languages (đảo ngôn ngữ nguồn và đích)."],
        ["Translate “Open your textbooks, please.” into Vietnamese.", "Dịch “Open your textbooks, please.” sang tiếng Việt.", "Các em mở sách giáo khoa ra."]
      ],
      tu: [["swap", "/swɒp/", "đảo, đổi chỗ"], ["icon", "/ˈaɪkɒn/", "biểu tượng"]],
      meo: "Chữ bài tập trên slide là ảnh chụp SGK."
    },

    /* ===== 19. Video luyện tập 2 ===== */
    {
      ppt: 19, tieu: { vi: "Làm mẫu: làm Luyện tập 2", en: "Demo: Exercise 2" },
      giang: [["Watch me first, then translate three English sentences from your English textbook.", "Xem thầy/cô làm mẫu trên máy rồi dịch ba câu tiếng Anh trong sách Tiếng Anh của em."]],
      hoiGV: [["Is the machine translation good? Would you change any words?", "Bản dịch của máy có tốt không? Em có sửa từ nào không?", "Free answer – machine translation can be unnatural (máy dịch có thể chưa tự nhiên)."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 20. Luyện tập 3 ===== */
    {
      ppt: 20, tieu: { vi: "Luyện tập 3", en: "Exercise 3" },
      giang: [["Exercise 3: open the open learning resource site igiaoduc.vn and choose an online lesson to watch.", "Bài 3: mở trang học liệu mở igiaoduc.vn và chọn một bài học trực tuyến để nghe giảng."]],
      hoiGV: [["Which lesson did you choose? Who is the author?", "Em chọn bài nào? Tác giả là ai?", "Free answer (tự do)."]],
      lenh: [["Tell your partner about the lesson you chose.", "Kể cho bạn bên cạnh về bài em đã chọn."]],
      meo: "Chữ bài tập trên slide là ảnh chụp SGK. Nếu igiaoduc.vn không vào được, cho học sinh dùng một kho khác ở slide Vận dụng."
    },

    /* ===== 21. Video luyện tập 3 ===== */
    {
      ppt: 21, tieu: { vi: "Làm mẫu: làm Luyện tập 3", en: "Demo: Exercise 3" },
      giang: [["Let's watch how to find and open an online lesson.", "Cùng xem cách tìm và mở một bài học trực tuyến."]],
      lenh: [["Now try it on your computer.", "Bây giờ các em thử trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: tìm kiếm thông minh, tải tệp an toàn ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tìm kiếm thông minh và tải tệp an toàn", en: "Smart searching and safe downloading" },
      khoi: [
        { p: { vi: "Mẹo tìm tài liệu học tập bằng máy tìm kiếm:", en: "Tips for finding learning materials with a search engine:" } },
        { ds: [
          { vi: "Dùng từ khóa ngắn, cụ thể: “Tin học 10 bài 10 kết nối tri thức”.", en: "Use short, exact keywords: “Tin học 10 bài 10 kết nối tri thức”." },
          { vi: "Đặt cụm từ trong dấu ngoặc kép để tìm đúng cụm: \"học liệu mở\".", en: "Put a phrase in quotation marks to find the exact phrase: \"open educational resources\"." },
          { vi: "Thêm filetype:pdf để chỉ tìm tệp PDF.", en: "Add filetype:pdf to find only PDF files." },
          { vi: "Chỉ tải tệp từ trang web tin cậy (trang của Bộ, nhà xuất bản, trường học); không mở tệp .exe lạ.", en: "Only download files from trusted websites (the Ministry, publishers, schools); never open strange .exe files." },
          { vi: "Gửi bài cho thầy cô qua thư điện tử: ghi rõ tiêu đề, đính kèm tệp, kiểm tra địa chỉ người nhận.", en: "When you email your homework: write a clear subject, attach the file, check the recipient's address." }
        ] }
      ],
      giang: [
        ["A good keyword gives good results.", "Từ khóa tốt cho kết quả tốt."],
        ["Be careful when you download files. Only use trusted websites.", "Cẩn thận khi tải tệp. Chỉ dùng trang web tin cậy."]
      ],
      hoiGV: [
        ["Which keyword is better: “bài học” or “Tin học 10 bài 10 kết nối tri thức”? Why?", "Từ khóa nào tốt hơn: “bài học” hay “Tin học 10 bài 10 kết nối tri thức”? Vì sao?", "The second one – it is more exact (cụ thể hơn)."],
        ["A website asks you to download “free-textbook.exe”. Should you open it?", "Một trang web bảo em tải “sach-mien-phi.exe”. Có nên mở không?", "No – it may be malware (không, có thể là phần mềm độc hại)."]
      ],
      lenh: [["Search for “Tin học 10 bài 10” and show me the first result.", "Tìm “Tin học 10 bài 10” và cho thầy/cô xem kết quả đầu tiên."]],
      tu: [["search engine", "/sɜːtʃ ˈendʒɪn/", "máy tìm kiếm"], ["quotation marks", "/kwəʊˈteɪʃn mɑːks/", "dấu ngoặc kép"], ["attach", "/əˈtætʃ/", "đính kèm"], ["malware", "/ˈmælweə(r)/", "phần mềm độc hại"]],
      meo: "Phần mở rộng (ôn Bài 6, 8, 9 và bổ trợ Vận dụng 2). Không có trong SGK Bài 10, không đưa vào kiểm tra."
    },

    /* ===== 22. Vận dụng 1 ===== */
    {
      ppt: 22, tieu: { vi: "Vận dụng 1", en: "Application 1" },
      giang: [["Application 1: use a Vietnamese text file you have, or write a new one, then use Google Translate to translate it into the language you learn.", "Vận dụng 1: dùng một tệp văn bản tiếng Việt sẵn có hoặc tự soạn, rồi dùng Google Translate dịch ra ngôn ngữ em đã học."]],
      hoiGV: [["Which way of entering text do we use here?", "Ở đây ta dùng cách nhập nào?", "From a file: click Documents (nhập từ tệp – nút Tài liệu)."]],
      lenh: [["Do it at home and send me the file by email.", "Về nhà làm và gửi tệp cho thầy/cô qua thư điện tử."]],
      meo: "Chữ trên slide là ảnh chụp SGK. Giao diện mới: dịch tài liệu xong thì bấm “Tải bản dịch xuống”."
    },

    /* ===== 23. Video vận dụng 1 ===== */
    {
      ppt: 23, tieu: { vi: "Làm mẫu: làm Vận dụng 1", en: "Demo: Application 1" },
      giang: [["Let's watch how to translate a whole file.", "Cùng xem cách dịch cả một tệp."]],
      hoiGV: [["After translating, do you need to check the result? Why?", "Dịch xong có cần kiểm tra lại không? Vì sao?", "Yes – the translation may have mistakes (có, bản dịch có thể nhầm)."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 24. Vận dụng 2 – các kho học liệu ===== */
    {
      ppt: 24, tieu: { vi: "Vận dụng 2: Một số kho học liệu khác", en: "Application 2: Other learning resource sites" },
      giang: [
        ["Application 2: find some other learning resource libraries.", "Vận dụng 2: tìm thêm một số kho học liệu để xem bài giảng, tài liệu."],
        ["For example: hoc10.vn has textbooks, revision and exam practice; hocmai.vn has e-lessons; vietjack.com has solutions to exercises; sachmem.vn has textbooks and English materials.", "Ví dụ: hoc10.vn có sách giáo khoa, ôn tập, luyện thi; hocmai.vn có bài giảng điện tử; vietjack.com có giải bài tập; sachmem.vn có sách, tài liệu tiếng Anh."],
        ["Use solutions to check your work, not to copy answers.", "Dùng lời giải để tự kiểm tra, không phải để chép đáp án."]
      ],
      hoiGV: [
        ["Which site would you use to practise English?", "Em dùng trang nào để luyện tiếng Anh?", "sachmem.vn (free answer)."],
        ["Can you name another learning resource site?", "Em kể thêm một kho học liệu khác được không?", "Free answer: e.g. Khan Academy, YouTube education channels… (tự do)."]
      ],
      tu: [["revision", "/rɪˈvɪʒn/", "ôn tập"], ["exam practice", "/ɪɡˈzæm ˈpræktɪs/", "luyện thi"], ["solution", "/səˈluːʃn/", "lời giải"], ["e-lesson", "/ˈiː ˌlesn/", "bài giảng điện tử"]],
      meo: "Đã sửa trên trang web: “giải bài tập tiếng anh” → “giải bài tập tiếng Anh” (viết hoa tên môn/ngôn ngữ; sửa cả ppt/diagrams/data2.xml và drawing2.xml). Thầy nên sửa cả trong tệp PowerPoint gốc. Nhắc học sinh: trang giải bài tập chỉ dùng để tự kiểm tra sau khi đã làm."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Dùng AI: dịch, tìm kiếm và kiểm chứng thông tin", en: "Using AI: translating, searching and checking information" },
      khoi: [
        { p: { vi: "Ví dụ câu lệnh (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "I am a Grade 10 student. Translate this sentence into English\nand explain any difficult words:\n\"Học liệu mở giúp mọi người tiếp cận tri thức với chi phí thấp.\"" },
        { ds: [
          { vi: "AI dịch tự nhiên hơn và giải thích được từ khó, nhưng vẫn có thể sai: so với Google Dịch, từ điển, sách.", en: "AI translates more naturally and can explain difficult words, but it can still be wrong: compare with Google Translate, a dictionary or your textbook." },
          { vi: "Tìm kiếm bằng AI: hỏi AI nguồn tài liệu, rồi tự mở trang để kiểm chứng – AI có thể bịa ra đường link không có thật.", en: "Searching with AI: ask AI for sources, then open the pages yourself to check – AI may invent links that do not exist." },
          { vi: "Không đưa thông tin cá nhân (họ tên, số điện thoại, mật khẩu) vào câu lệnh.", en: "Never put personal information (name, phone number, password) in a prompt." }
        ] }
      ],
      giang: [
        ["AI tools can translate and search for you, but you must check the information.", "Công cụ AI có thể dịch và tìm kiếm giúp em, nhưng em phải kiểm chứng thông tin."],
        ["Always compare with a trusted source.", "Luôn so sánh với một nguồn tin cậy."]
      ],
      hoiGV: [
        ["AI gives you a link to a lesson, but the page does not open. What happened?", "AI đưa đường link bài giảng nhưng trang không mở được. Chuyện gì xảy ra?", "The link may be wrong or invented by AI – search again on a trusted site (link có thể sai hoặc do AI bịa)."],
        ["How can you check a translation from AI?", "Kiểm tra bản dịch của AI thế nào?", "Compare with Google Translate, a dictionary, or ask the teacher (so với Google Dịch, từ điển, hỏi thầy cô)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh gửi AI"], ["check", "/tʃek/", "kiểm tra, kiểm chứng"], ["source", "/sɔːs/", "nguồn"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT. Nếu phòng máy không có Internet, chỉ trình chiếu ví dụ và thảo luận."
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
            ["source language", "ngôn ngữ nguồn"],
            ["target language", "ngôn ngữ đích"],
            ["translate", "dịch"],
            ["microphone", "micro"],
            ["copy", "sao chép"],
            ["paste", "dán"],
            ["open learning resource", "học liệu mở"],
            ["folder tree", "cây thư mục"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “target language” mean?", "“Target language” nghĩa là gì?", "The language of the translation result (ngôn ngữ đích)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Có thể gọi mỗi đội cử 1 bạn lên ghép lần lượt, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: ôn tập 2 – hộp quà bí mật ---- */
    {
      them: true, phut: 6,
      tieu: { vi: "Ôn tập: Hộp quà bí mật", en: "Review: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Địa chỉ trang Google Dịch là gì?", en: "What is the address of Google Translate?" },
              chon: ["translate.google.com", "igiaoduc.vn", "google.vn/dich", "dich.com"], dung: 0,
              dap: { vi: "https://translate.google.com", en: "https://translate.google.com" } },
            { cau: { vi: "Kể ba cách nhập văn bản để dịch.", en: "Name three ways to enter text for translation." },
              dap: { vi: "Gõ trực tiếp, nhập bằng giọng nói, nhập từ một tệp.", en: "Type it directly, speak it, or enter it from a file." } },
            { cau: { vi: "Nút ⇄ dùng để làm gì?", en: "What does the ⇄ button do?" },
              chon: ["Dịch / Translate", "Đảo ngôn ngữ nguồn và đích / Swap the languages", "Xóa văn bản / Clear the text", "Nghe đọc / Listen"], dung: 1,
              dap: { vi: "Đảo vai trò của ngôn ngữ nguồn và đích.", en: "It swaps the source and target languages." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Tổ hợp phím để dán là gì?", en: "Which keys do we press to paste?" },
              chon: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"], dung: 1,
              dap: { vi: "Ctrl + V (Ctrl + C là sao chép).", en: "Ctrl + V (Ctrl + C is copy)." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Ngôn ngữ nguồn là tiếng Việt, ngôn ngữ đích là tiếng Anh.”", en: "Say it in English: “Ngôn ngữ nguồn là tiếng Việt, ngôn ngữ đích là tiếng Anh.”" },
              dap: { vi: "“The source language is Vietnamese and the target language is English.”", en: "“The source language is Vietnamese and the target language is English.”" } },
            { cau: { vi: "Thư mục cấp một của igiaoduc.vn gồm mấy loại?", en: "How many first-level folders does igiaoduc.vn have?" },
              chon: ["2", "3", "10", "12"], dung: 1,
              dap: { vi: "3: Học liệu số, Sách giáo khoa, Dư địa chí.", en: "3: Digital learning materials, Textbooks, Local geography." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Nháy nút nào để xem bài giảng trên igiaoduc.vn?", en: "Which button do you click to watch a lesson on igiaoduc.vn?" },
              chon: ["Xem chi tiết", "Học trực tuyến", "Tìm kiếm", "Đăng ký"], dung: 1,
              dap: { vi: "Học trực tuyến (Learn online).", en: "“Học trực tuyến” (Learn online)." } },
            { cau: { vi: "Vì sao không nên chép nguyên bản dịch của máy mà không đọc lại?", en: "Why shouldn't you use a machine translation without reading it again?" },
              dap: { vi: "Bản dịch có thể chưa trau chuốt và còn nhầm (ví dụ “No” bị dịch thành “Không”).", en: "It may be unnatural or wrong (for example, “No” was translated as “Không”)." } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Bây giờ là trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points. Answer in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [
        ["You have ten seconds to discuss with your team.", "Các em có mười giây để bàn với đội."],
        ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]
      ],
      tu: [["box", "/bɒks/", "hộp"], ["lucky", "/ˈlʌki/", "may mắn"], ["point", "/pɔɪnt/", "điểm"]],
      meo: "Các đội lần lượt chọn hộp. Câu trắc nghiệm: bấm phương án học sinh chọn. Câu tự luận: nghe học sinh trả lời rồi bấm “💡 Đáp án”. Hết giờ thì dừng, không cần mở hết."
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
            { vi: "Ngôn ngữ nguồn là ngôn ngữ của kết quả dịch.", en: "The source language is the language of the translation result.", dung: false,
              giai: { vi: "Sai. Đó là ngôn ngữ đích; ngôn ngữ nguồn là ngôn ngữ đầu vào cần dịch.", en: "False. That is the target language; the source language is the input language." } },
            { vi: "Muốn nhập bằng giọng nói, máy tính phải có micro.", en: "To enter text by voice, the computer needs a microphone.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Google Translate dịch được tệp Word, Excel, PowerPoint và PDF.", en: "Google Translate can translate Word, Excel, PowerPoint and PDF files.", dung: true,
              giai: { vi: "Đúng (SGK tr. 52).", en: "True (textbook page 52)." } },
            { vi: "Bản dịch của máy luôn chính xác tuyệt đối.", en: "Machine translations are always perfectly correct.", dung: false,
              giai: { vi: "Sai. Bản dịch có thể chưa trau chuốt và còn nhầm.", en: "False. They may be unnatural and have mistakes." } },
            { vi: "Học liệu mở là tài liệu học tập trên Internet mọi người dùng được với chi phí thấp hoặc miễn phí.", en: "Open learning resources are learning materials on the Internet that people can use for free or at a low cost.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Trên igiaoduc.vn, thư mục cấp ba trải ra theo các môn học.", en: "On igiaoduc.vn, the third-level folders are the subjects.", dung: true,
              giai: { vi: "Đúng (cấp một: loại học liệu; cấp hai: lớp; cấp ba: môn).", en: "True (level 1: type; level 2: grade; level 3: subject)." } },
            { vi: "Đường link do AI đưa ra luôn mở được.", en: "Links given by AI always work.", dung: false,
              giai: { vi: "Sai. AI có thể bịa link; phải tự mở để kiểm chứng.", en: "False. AI may invent links; open them yourself to check." } }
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
      meo: "Tùy thời gian, thầy/cô chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Google Translate: chọn ngôn ngữ nguồn và đích; nhập văn bản bằng bàn phím, giọng nói hoặc từ tệp; nghe máy đọc; sao chép kết quả (Ctrl + C, Ctrl + V).", en: "Google Translate: choose the source and target languages; enter text by keyboard, voice or file; listen to it; copy the result (Ctrl + C, Ctrl + V)." },
          { vi: "Bản dịch của máy có thể còn nhầm: luôn đọc lại, kiểm tra.", en: "Machine translations can have mistakes: always read and check them." },
          { vi: "Học liệu mở giúp mọi người tiếp cận tri thức với chi phí thấp. Kho igiaoduc.vn xếp học liệu theo cây thư mục đa cấp: loại học liệu → lớp → môn.", en: "Open learning resources help everyone learn at a low cost. igiaoduc.vn arranges materials in a multi-level folder tree: type → grade → subject." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Em muốn dịch một tệp PowerPoint sang tiếng Anh. Em nháy nút nào?", en: "Exit ticket: You want to translate a PowerPoint file into English. Which button do you click?" },
          chon: [{ vi: "Văn bản", en: "Text" }, { vi: "Tài liệu", en: "Documents" }, { vi: "Micro", en: "Microphone" }, { vi: "Loa", en: "Speaker" }],
          dung: 1,
          giai: { vi: "Nút Tài liệu (nhập từ một tệp), rồi chọn tệp và nháy Dịch.", en: "Documents (enter from a file), then choose the file and click Translate." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1, 2 và đọc trước Bài 11: Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền.", en: "Homework: do Applications 1 and 2, and read Lesson 11: Behaviour in the digital environment. Respecting copyright." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."]],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["Please shut down your computers.", "Các em tắt máy tính nhé."]]
    },

    /* ===== 25. Cảm ơn ===== */
    {
      ppt: 25, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "resource",
              "/rɪˈsɔːs/",
              "tài nguyên"
            ],
            [
              "translate",
              "/trænzˈleɪt/",
              "dịch"
            ],
            [
              "source language",
              "/sɔːs ˈlæŋɡwɪdʒ/",
              "ngôn ngữ nguồn"
            ],
            [
              "target language",
              "/ˈtɑːɡɪt ˈlæŋɡwɪdʒ/",
              "ngôn ngữ đích"
            ],
            [
              "voice input",
              "/vɔɪs ˈɪnpʊt/",
              "nhập bằng giọng nói"
            ],
            [
              "open learning resource",
              "/ˈəʊpən ˈlɜːnɪŋ rɪˈsɔːs/",
              "học liệu mở"
            ],
            [
              "download",
              "/ˌdaʊnˈləʊd/",
              "tải về"
            ],
            [
              "search engine",
              "/sɜːtʃ ˈendʒɪn/",
              "máy tìm kiếm"
            ],
            [
              "check",
              "/tʃek/",
              "kiểm tra (đối chiếu)"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "resource",
        "/rɪˈsɔːs/",
        "tài nguyên"
      ],
      [
        "translate",
        "/trænzˈleɪt/",
        "dịch"
      ],
      [
        "source language",
        "/sɔːs ˈlæŋɡwɪdʒ/",
        "ngôn ngữ nguồn"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: resource.",
        "Các em nghe và nhắc lại: resource."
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
    "thoiLuong": "2 tiết thực hành (90 phút) · theo phân phối chương trình của trường",
    "thietBi": {
      "gv": [
        {
          "vi": "Máy tính nối Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này.",
          "en": "A computer with Internet, TV (or projector); this bilingual slideshow."
        },
        {
          "vi": "Phòng máy nối Internet, có loa hoặc tai nghe.",
          "en": "A computer room with Internet and speakers or headphones."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 10 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 10 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lệnh thao tác tiếng Anh, luyện nói câu lớp học bằng Google Translate và Worksheet 10. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và các nút trên màn hình.",
        "en": "Level 2: the word list (slide 3), English instructions, classroom-English speaking practice with Google Translate and Worksheet 10. Beginner classes: Level 1 – only the word list and the on-screen buttons."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "resource",
          "am": "/rɪˈsɔːs/",
          "nghia": "tài nguyên",
          "cau": "The Internet is a huge learning resource."
        },
        {
          "tu": "translate",
          "am": "/trænzˈleɪt/",
          "nghia": "dịch",
          "cau": "Google Translate can translate a whole document."
        },
        {
          "tu": "source language",
          "am": "/sɔːs ˈlæŋɡwɪdʒ/",
          "nghia": "ngôn ngữ nguồn",
          "cau": "Choose Vietnamese as the source language."
        },
        {
          "tu": "target language",
          "am": "/ˈtɑːɡɪt ˈlæŋɡwɪdʒ/",
          "nghia": "ngôn ngữ đích",
          "cau": "English is the target language."
        },
        {
          "tu": "voice input",
          "am": "/vɔɪs ˈɪnpʊt/",
          "nghia": "nhập bằng giọng nói",
          "cau": "Click the microphone to use voice input."
        },
        {
          "tu": "open learning resource",
          "am": "/ˈəʊpən ˈlɜːnɪŋ rɪˈsɔːs/",
          "nghia": "học liệu mở",
          "cau": "An open learning resource is free for everyone."
        },
        {
          "tu": "download",
          "am": "/ˌdaʊnˈləʊd/",
          "nghia": "tải về",
          "cau": "Only download files from trusted websites."
        },
        {
          "tu": "search engine",
          "am": "/sɜːtʃ ˈendʒɪn/",
          "nghia": "máy tìm kiếm",
          "cau": "A search engine helps us find information quickly."
        },
        {
          "tu": "check",
          "am": "/tʃek/",
          "nghia": "kiểm tra (đối chiếu)",
          "cau": "Always check AI answers with the textbook."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Hướng dẫn thao tác",
              "en": "Giving instructions"
            },
            "mau": [
              "Open translate.google.com and choose the languages.",
              "Click the speaker icon to hear the translation."
            ]
          },
          {
            "chucNang": {
              "vi": "Hỏi cách nói",
              "en": "Asking how to say something"
            },
            "mau": [
              "How do you say “nộp bài” in English?",
              "Can you repeat that, please?"
            ]
          },
          {
            "chucNang": {
              "vi": "Nhận xét bản dịch",
              "en": "Commenting on a translation"
            },
            "mau": [
              "The translation is correct / not quite right.",
              "This word has another meaning here."
            ]
          },
          {
            "chucNang": {
              "vi": "Khuyên dùng an toàn",
              "en": "Giving safety advice"
            },
            "mau": [
              "You should download only from trusted websites.",
              "You should check the source of the information."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng Google Translate để luyện phát âm câu tiếng Anh trong lớp học, đọc lệnh tiếng Anh khi thao tác và nói kết quả tìm học liệu bằng tiếng Anh.",
          "en": "Students use Google Translate to practise classroom English, read English instructions while working and report what learning materials they found in English."
        }
      },
      "c4": {
        "content": {
          "vi": "Dịch văn bản, giọng nói, tệp bằng Google Translate; tìm và xem học liệu mở; tìm kiếm thông minh, tải về an toàn; dùng AI có kiểm chứng.",
          "en": "Translating text, voice and files with Google Translate; finding and viewing open learning resources; smart searching, safe downloading; using AI with checking."
        },
        "communication": {
          "vi": "Hướng dẫn thao tác, hỏi cách nói, nhận xét bản dịch, khuyên dùng an toàn.",
          "en": "Give instructions, ask how to say things, comment on translations, give safety advice."
        },
        "cognition": {
          "vi": "Đánh giá độ chính xác của bản dịch; chọn từ khoá tìm kiếm; đối chiếu nguồn.",
          "en": "Judge translation quality; choose search keywords; compare sources."
        },
        "culture": {
          "vi": "Dùng Internet để tự học suốt đời; tôn trọng bản quyền học liệu.",
          "en": "Use the Internet for lifelong self-study; respect the copyright of materials."
        }
      },
      "phieu": {
        "tomTat": [
          "Google Translate (translate.google.com) translates text, voice and documents between many languages: choose the source and target languages, type or speak, then copy the result.",
          "The speaker icon reads the translation aloud – useful for pronunciation practice.",
          "Open learning resources are free materials on the Internet (e.g. igiaoduc.vn, hanhtrangso.nxbgd.vn) organised by grade and subject.",
          "Search smartly: use clear keywords and quotation marks; download only from trusted websites.",
          "AI tools can translate and explain, but always check the answer with reliable sources."
        ],
        "viDu": {
          "de": "Translate the sentence “Hôm nay chúng ta học về Internet” into English and listen to it.",
          "buoc": [
            "Step 1 – Open translate.google.com; choose Vietnamese → English.",
            "Step 2 – Type the sentence in the left box; the translation appears on the right.",
            "Step 3 – Click the speaker icon and repeat: “Today we learn about the Internet.”"
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "In Google Translate, the language you translate INTO is the …",
            "chon": [
              "source language",
              "target language",
              "default language",
              "keyboard language"
            ],
            "dung": 1,
            "dap": "B. target language."
          },
          {
            "loai": "ghep",
            "de": "Match each icon or word with its meaning.",
            "cap": [
              [
                "microphone",
                "nhập bằng giọng nói"
              ],
              [
                "speaker icon",
                "nghe đọc bản dịch"
              ],
              [
                "swap",
                "đổi chiều ngôn ngữ"
              ],
              [
                "download",
                "tải về"
              ]
            ],
            "dap": "1 – nhập bằng giọng nói; 2 – nghe đọc bản dịch; 3 – đổi chiều ngôn ngữ; 4 – tải về."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "Google Translate can translate a Word file.",
                "dung": true
              },
              {
                "en": "Machine translation is always 100% correct.",
                "dung": false
              },
              {
                "en": "Open learning resources are usually free.",
                "dung": true
              },
              {
                "en": "It is safe to download files from any website.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: Choose the ______ language and the ______ language, then type your text.",
            "dap": "source; target."
          },
          {
            "loai": "giaiThich",
            "de": "Why should you check an AI answer before using it? Write two English sentences.",
            "dap": "Example: AI can make mistakes or invent facts. I should check the answer with the textbook or a trusted website."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 10 (Thực hành khai thác tài nguyên trên Internet)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Dịch được văn bản, giọng nói, tệp bằng Google Translate.",
            "en": "Translates text, voice and files with Google Translate."
          },
          {
            "vi": "Tìm và xem được một học liệu mở theo khối lớp, môn học.",
            "en": "Finds and views an open learning resource by grade and subject."
          },
          {
            "vi": "Biết tìm kiếm thông minh, tải về an toàn, kiểm chứng thông tin.",
            "en": "Searches smartly, downloads safely and checks information."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: translate, source / target language, resource, download.",
            "en": "Uses the key words correctly: translate, source / target language, resource, download."
          },
          {
            "vi": "Đọc to được ít nhất ba câu tiếng Anh trong lớp học sau khi nghe Google Translate.",
            "en": "Reads aloud at least three classroom-English sentences after listening to Google Translate."
          }
        ],
        "exit": [
          {
            "vi": "Viết một câu tiếng Anh em đã dịch và nghe hôm nay.",
            "en": "Write one English sentence you translated and listened to today."
          },
          {
            "vi": "Nêu một lời khuyên khi tải tệp từ Internet.",
            "en": "Give one piece of advice for downloading files from the Internet."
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
          4
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng.",
          "en": "Know the objectives; meet the key words."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ bí mật.",
          "en": "Objectives; the 9-word list; the secret crossword."
        },
        "sanPham": {
          "vi": "HS đọc đúng từ; giải được từ khoá.",
          "en": "Ss read the words and find the keyword."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), tổ chức ô chữ (slide 4).",
            "en": "T introduces the objectives, models the words (slides 1–3) and runs the crossword (slide 4).",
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
            "vi": "GV chốt và giới thiệu nhiệm vụ 1.",
            "en": "T sums up and introduces Task 1.",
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
          "vi": "Nhiệm vụ 1: dịch bằng Google Translate",
          "en": "Task 1: translating with Google Translate"
        },
        "slide": [
          5,
          14
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Dịch văn bản, giọng nói, tệp; nghe phát âm; sao chép kết quả.",
          "en": "Translate text, voice and files; listen to pronunciation; copy results."
        },
        "noiDung": {
          "vi": "Các bước mở, chọn ngôn ngữ, gõ, nói, dịch tệp, sao chép; câu hỏi nhanh 1; luyện nói câu lớp học.",
          "en": "Steps to open, choose languages, type, speak, translate files and copy; Quick check 1; classroom-English speaking practice."
        },
        "sanPham": {
          "vi": "Câu dịch và phần đọc to của HS.",
          "en": "Ss' translations and read-aloud sentences."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu từng bước (slide 5–11).",
            "en": "T demonstrates step by step (slides 5–11).",
            "noi": [
              [
                "First, open translate.google.com.",
                "Trước hết, mở translate.google.com."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm theo trên máy; luyện nói theo cặp (slide 14).",
            "en": "Ss follow on their computers and practise speaking in pairs (slide 14).",
            "noi": [
              [
                "Take turns: one types, one reads aloud.",
                "Thay phiên: một bạn gõ, một bạn đọc to."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 1 (slide 12–13); vài cặp đọc câu trước lớp.",
            "en": "Ss do Quick check 1 (slides 12–13); some pairs read sentences to the class.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: bản dịch máy cần kiểm tra lại.",
            "en": "T concludes: machine translations need checking.",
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
          "vi": "Nhiệm vụ 2: khai thác học liệu mở",
          "en": "Task 2: using open learning resources"
        },
        "slide": [
          15,
          20
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Tìm và xem học liệu mở theo lớp, môn.",
          "en": "Find and view open learning resources by grade and subject."
        },
        "noiDung": {
          "vi": "Trang chủ, cây thư mục, chọn khối lớp và môn, xem bài; câu hỏi nhanh 2.",
          "en": "Home page, folder tree, choosing grade and subject, viewing a lesson; Quick check 2."
        },
        "sanPham": {
          "vi": "Tên một học liệu HS tìm được.",
          "en": "The title of a material each student found."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 15–19).",
            "en": "T demonstrates (slides 15–19).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS tìm học liệu Tin học 10 trên máy.",
            "en": "Ss find an Informatics 10 material on their computers.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nói: “I found … for Grade 10.”; làm câu hỏi nhanh 2 (slide 20).",
            "en": "Ss say “I found … for Grade 10.” and do Quick check 2 (slide 20).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt cách tự học bằng học liệu mở.",
            "en": "T sums up how to self-study with open resources.",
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
          "vi": "Luyện tập: bài tập 1–3, tìm kiếm thông minh",
          "en": "Practice: exercises 1–3, smart searching"
        },
        "slide": [
          21,
          27
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vận dụng thao tác dịch; tìm kiếm thông minh và tải về an toàn.",
          "en": "Apply translation skills; search smartly and download safely."
        },
        "noiDung": {
          "vi": "Bài tập 1–3 và phần làm mẫu; tìm kiếm thông minh, tải về an toàn.",
          "en": "Exercises 1–3 with demos; smart searching and safe downloading."
        },
        "sanPham": {
          "vi": "Kết quả bài tập trên máy.",
          "en": "Exercise results on the computers."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao từng bài tập (slide 21, 23, 25), làm mẫu sau khi HS thử (slide 22, 24, 26).",
            "en": "T sets each exercise (slides 21, 23, 25) and demonstrates after Ss try (slides 22, 24, 26).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm bài; đọc mẹo tìm kiếm (slide 27).",
            "en": "Ss do the exercises and read the search tips (slide 27).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS báo kết quả, so với phần làm mẫu.",
            "en": "Ss report and compare with the demo.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: dùng dấu ngoặc kép, chỉ tải từ trang tin cậy.",
            "en": "T concludes: use quotation marks; download only from trusted sites.",
            "noi": [
              [
                "Only download from trusted websites.",
                "Chỉ tải từ các trang tin cậy."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Vận dụng: trang học liệu khác, dùng AI có kiểm chứng",
          "en": "Application: other resource sites, using AI with checking"
        },
        "slide": [
          28,
          31
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vận dụng tìm học liệu; dùng AI để dịch, giải thích và kiểm chứng.",
          "en": "Find more resources; use AI to translate and explain, then check."
        },
        "noiDung": {
          "vi": "Vận dụng 1 và làm mẫu; các trang học liệu khác; dùng AI.",
          "en": "Application 1 with demo; other learning resource sites; using AI."
        },
        "sanPham": {
          "vi": "Danh sách trang học liệu; câu hỏi gửi AI và nguồn đối chiếu.",
          "en": "A list of resource sites; a prompt to AI and a checking source."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao vận dụng (slide 28–30), giới thiệu dùng AI (slide 31).",
            "en": "T sets the applications (slides 28–30) and presents AI use (slide 31).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm theo nhóm.",
            "en": "Ss work in groups.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm chia sẻ trang học liệu và cách kiểm chứng.",
            "en": "Groups share resource sites and how they checked.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: AI là trợ lí, em vẫn phải kiểm tra.",
            "en": "T concludes: AI is an assistant; you still have to check.",
            "noi": [
              [
                "Always check AI answers.",
                "Luôn kiểm tra câu trả lời của AI."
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
          32,
          36
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 10; chuẩn bị Bài 11.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 10; preparing Lesson 11."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 32–34), chiếu tổng kết (slide 35).",
            "en": "T runs the games (slides 32–34) and shows the summary (slide 35).",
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
            "vi": "GV nhận xét, giao Worksheet 10, dặn chuẩn bị Bài 11 (slide 36).",
            "en": "T comments, sets Worksheet 10 and asks Ss to prepare Lesson 11 (slide 36).",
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
