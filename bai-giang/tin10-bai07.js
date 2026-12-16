/* Bài giảng song ngữ – Tin học 10 – Bài 7. Thực hành sử dụng thiết bị số thông dụng
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Bài thực hành: không có ô Python; phần thêm là hoạt động nói tiếng Anh và hướng dẫn từng bước trên điện thoại. */
window.BAI_GIANG = {
  ma: "tin10-bai07",
  pptx: "tin10-bai07/",
  tieuDe: { vi: "Bài 7. Thực hành sử dụng thiết bị số thông dụng", en: "Lesson 7. Practice using common digital devices" },

  dich: {
    "BÀI 7:": "LESSON 7:",
    "THỰC HÀNH SỬ DỤNG THIẾT BỊ SỐ THÔNG DỤNG": "PRACTICE USING COMMON DIGITAL DEVICES",
    "MỤC TIÊU": "OBJECTIVES",
    "Khái niệm thiết bị số cá nhân": "What a personal digital device is",
    "Tính năng tiêu biểu của thiết bị số cá nhân thông dụng": "Typical features of common personal digital devices",
    "Sử dụng thiết bị số cá nhân thông dụng như điện thoại thông minh, máy tính bảng": "Using common personal digital devices such as smartphones and tablets",
    "TRỢ THỦ SỐ CÁ NHÂN 1": "PERSONAL DIGITAL ASSISTANTS 1",
    "THỰC HÀNH SỬ DỤNG THIẾT BỊ SỐ CÁ NHÂN 2": "PRACTICE USING PERSONAL DIGITAL DEVICES 2",
    "Trợ thủ số cá nhân (Personal Digital Assistant-PDA)": "Personal Digital Assistant (PDA)",
    "Nhỏ gọn": "Small and light",
    "Có khả năng kết nối mạng": "Can connect to networks",
    "Có các phần mềm hữu ích cho con người": "Has useful software for people",
    "Trợ thủ số cá nhân hay PDA (Personal Digital Assistant) là thiết bị số tích hợp nhiều chức năng và phần mềm ứng dụng hữu ích cho người dùng với đặc điểm quan trọng là nhỏ gọn, có khả năng kết nối mạng.": "A Personal Digital Assistant (PDA) is a digital device with many useful functions and applications for users. Its key features: it is small and light, and it can connect to networks.",
    "Đồng hồ": "Clock",
    "Sổ lịch": "Calendar",
    "Sổ danh bạ": "Contacts",
    "Sổ ghi nhớ": "Notes",
    "Nhắn tin": "Messaging",
    "Gọi điện": "Phone calls",
    "Quay phim": "Video recording",
    "Chụp ảnh": "Taking photos",
    "Xem phim": "Watching films",
    "Nghe nhạc": "Listening to music",
    "Kết nối wifi": "Wi-Fi connection",
    "Kết nối bluetooth": "Bluetooth connection",
    "Kết nối sóng vô tuyến": "Radio (mobile network) connection",
    "Nhiệm vụ 1. Quan sát để nhận biết các nút bấm của điện thoại thông minh. Khởi động điện thoại thông minh, tìm hiểu hệ điều hành đang sử dụng và các chế độ của màn hình": "Task 1. Look at a smartphone and find its buttons. Turn on the smartphone, find out which operating system it uses and learn the screen modes",
    "Nút khóa": "Lock (power) button",
    "Nút âm lượng": "Volume buttons",
    "Nhiệm vụ 2. Quan sát màn hình làm việc của điện thoại thông minh": "Task 2. Look at the home screen of a smartphone",
    "Thanh trạng thái": "Status bar",
    "Ứng dụng (App)": "Applications (apps)",
    "Thanh truy cập nhanh": "Quick access bar (dock)",
    "Thanh điều hướng": "Navigation bar",
    "Nhiệm vụ 3. Tìm hiểu thêm về các chức năng và các ứng dụng trên điện thoại thông minh": "Task 3. Learn more about the functions and apps on a smartphone",
    "Ứng dụng thiết yếu của điện thoại": "Essential phone apps",
    "Các ứng dụng thường dùng": "Commonly used apps",
    "Các ứng dụng khác lấy từ chợ ứng dụng Play Store": "Other apps from the Play Store app market",
    "Nhiệm vụ 4. Tìm xem trên điện thoại của bạn một ứng dụng quản lý tệp. Mở tệp ảnh bất kì để xem thông tin và xóa tệp trên máy.": "Task 4. Find a file manager app on your phone. Open any photo file to see its information, then delete the file from the phone.",
    "LUYỆN TẬP": "EXERCISES",
    "VẬN DỤNG": "APPLICATION",
    "1. Kết nối điện thoại thông minh với máy tính để sao chép ảnh chụp vào thư mục trên máy tính": "1. Connect a smartphone to a computer and copy photos into a folder on the computer",
    "2. Lưu trữ các ảnh trên dịch vụ lưu trữ đám mây": "2. Store the photos on a cloud storage service",
    "3. Gửi các ảnh qua phần mềm hỗ trợ học trực tuyến Zoom": "3. Send the photos through the online learning software Zoom"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we have a practice lesson: Lesson 7, using common digital devices.", "Hôm nay chúng ta học bài thực hành: Bài 7, sử dụng thiết bị số thông dụng."],
        ["Look at the pictures on page 33. Do you know the names of these devices?", "Nhìn các hình ở trang 33. Các em có biết tên các thiết bị này không?"]
      ],
      hoiGV: [["What are these devices called?", "Các thiết bị này tên là gì?", "A tablet, an e-book reader, a smartphone and a smartwatch (máy tính bảng, máy đọc sách, điện thoại thông minh, đồng hồ thông minh)."]],
      lenh: [
        ["Open your textbooks to page 33, please.", "Các em mở sách trang 33."],
        ["Please keep your phones on silent mode.", "Các em để điện thoại ở chế độ im lặng."]
      ],
      tu: [["device", "/dɪˈvaɪs/", "thiết bị"], ["digital", "/ˈdɪdʒɪtl/", "số (kĩ thuật số)"], ["practice", "/ˈpræktɪs/", "thực hành"]],
      meo: "Khởi động SGK (tr. 33, Hình 7.1): máy tính bảng, máy đọc sách điện tử, điện thoại thông minh, đồng hồ thông minh. Nhắc nội quy dùng điện thoại trong giờ thực hành."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Today you will learn what a personal digital device is and its typical features.", "Hôm nay các em sẽ biết thiết bị số cá nhân là gì và các tính năng tiêu biểu của nó."],
        ["Then you will practise using a smartphone or a tablet: buttons, screen, apps and files.", "Sau đó các em thực hành dùng điện thoại thông minh hoặc máy tính bảng: nút bấm, màn hình, ứng dụng và tệp."]
      ],
      hoiGV: [["Who has used a tablet or a smartwatch?", "Em nào đã dùng máy tính bảng hoặc đồng hồ thông minh?", "Free answer (tự do)."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["feature", "/ˈfiːtʃə(r)/", "tính năng"], ["smartphone", "/ˈsmɑːtfəʊn/", "điện thoại thông minh"], ["tablet", "/ˈtæblət/", "máy tính bảng"]],
      meo: "Bài 7 là bài cuối Chủ đề 1. SGK (tr. 33) có 3 yêu cầu, khớp với 3 mục tiêu trên slide."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "DEVICE",
          hang: [
            { dap: "ANDROID", vt: 2, goiY: { vi: "Hệ điều hành của hãng Google cho điện thoại, máy tính bảng.", en: "Google's operating system for phones and tablets." } },
            { dap: "SCREEN", vt: 3, goiY: { vi: "Màn hình (cảm ứng) của điện thoại.", en: "The part of a phone that you look at and touch." } },
            { dap: "VOLUME", vt: 0, goiY: { vi: "Âm lượng – có nút tăng/giảm ở cạnh điện thoại.", en: "How loud the sound is; there are + and – buttons for it." } },
            { dap: "WIFI", vt: 1, goiY: { vi: "Kết nối mạng không dây trong nhà, trường học.", en: "A wireless network connection at home or at school." } },
            { dap: "CAMERA", vt: 0, goiY: { vi: "Máy ảnh – ứng dụng để chụp ảnh, quay phim.", en: "The app for taking photos and videos." } },
            { dap: "BLUETOOTH", vt: 3, goiY: { vi: "Kết nối không dây tầm gần, dùng cho tai nghe, loa.", en: "A short-range wireless connection for earphones and speakers." } }
          ],
          loiKet: { vi: "DEVICE – thiết bị. Hôm nay chúng ta thực hành với thiết bị số cá nhân: điện thoại thông minh, máy tính bảng.", en: "DEVICE. Today we practise with personal digital devices: smartphones and tablets." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "B-L-U-E-T-O-O-T-H…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "DEVICE (thiết bị)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["wireless", "/ˈwaɪələs/", "không dây"], ["operating system", "/ˈɒpəreɪtɪŋ ˈsɪstəm/", "hệ điều hành"]],
      meo: "Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm (+1 tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts: personal digital assistants, and practice with personal digital devices.", "Bài học gồm hai phần: trợ thủ số cá nhân và thực hành sử dụng thiết bị số cá nhân."]
      ],
      hoiGV: [["Activity 1: list some personal digital assistants and their typical apps.", "Hoạt động 1: kể một số trợ thủ số cá nhân và ứng dụng tiêu biểu đi kèm.", "Smartphone – calls, messages, camera, maps; smartwatch – time, steps, heart rate (điện thoại – gọi, nhắn tin, chụp ảnh, bản đồ; đồng hồ – giờ, đếm bước, nhịp tim)."]],
      lenh: [["Work in groups of four. You have two minutes.", "Làm nhóm bốn bạn. Các em có hai phút."]],
      tu: [["personal", "/ˈpɜːsənl/", "cá nhân"], ["assistant", "/əˈsɪstənt/", "trợ thủ, trợ lí"]],
      meo: "Dùng slide này để làm Hoạt động 1 SGK (tr. 33)."
    },

    /* ===== 4. PDA – đặc điểm ===== */
    {
      ppt: 4, tieu: { vi: "Trợ thủ số cá nhân (PDA)", en: "Personal Digital Assistants (PDA)" },
      giang: [
        ["A personal digital assistant, or PDA, has three key features.", "Trợ thủ số cá nhân (PDA) có ba đặc điểm chính."],
        ["It is small and light, it can connect to networks, and it has useful software for people.", "Nhỏ gọn, có khả năng kết nối mạng và có các phần mềm hữu ích cho con người."]
      ],
      hoiGV: [
        ["What does PDA stand for?", "PDA là viết tắt của gì?", "Personal Digital Assistant (trợ thủ số cá nhân)."],
        ["Is a desktop computer a PDA? Why?", "Máy tính để bàn có phải PDA không? Vì sao?", "No – it is not small and light (không, vì không nhỏ gọn)."]
      ],
      tu: [["Personal Digital Assistant (PDA)", "/ˌpiː diː ˈeɪ/", "trợ thủ số cá nhân"], ["small and light", "/smɔːl ənd laɪt/", "nhỏ gọn"], ["network", "/ˈnetwɜːk/", "mạng"]]
    },

    /* ===== 5. PDA – định nghĩa, chức năng ===== */
    {
      ppt: 5, tieu: { vi: "Chức năng của PDA", en: "Functions of a PDA" },
      giang: [
        ["At first, PDAs had basic functions: a clock, a calendar, contacts, notes and a calculator.", "Ban đầu PDA có các chức năng cơ bản: đồng hồ, sổ lịch, danh bạ, sổ ghi nhớ, máy tính bỏ túi."],
        ["Today they can also make calls, send messages, take photos, record videos, play music and films.", "Ngày nay còn gọi điện, nhắn tin, chụp ảnh, quay phim, nghe nhạc, xem phim."],
        ["They connect with Wi-Fi, Bluetooth, USB and memory cards. Most of them run iOS from Apple or Android from Google.", "Kết nối wifi, bluetooth, cổng USB, thẻ nhớ. Phần lớn chạy hệ điều hành iOS của Apple hoặc Android của Google."]
      ],
      hoiGV: [
        ["Name three functions of a smartphone in English.", "Kể ba chức năng của điện thoại thông minh bằng tiếng Anh.", "Making calls, taking photos, listening to music…"],
        ["Which company makes iOS? And Android?", "Hãng nào làm iOS? Còn Android?", "Apple; Google."]
      ],
      tu: [["function", "/ˈfʌŋkʃn/", "chức năng"], ["calendar", "/ˈkælɪndə(r)/", "lịch"], ["contacts", "/ˈkɒntækts/", "danh bạ"], ["notes", "/nəʊts/", "ghi chú"]],
      meo: "Khung ghi nhớ SGK (tr. 34). “Kết nối sóng vô tuyến” trên slide có thể hiểu là kết nối mạng di động (3G/4G/5G); SGK liệt kê cổng USB, thẻ nhớ, bluetooth, wifi."
    },

    /* ---- Thêm: nói tiếng Anh – giới thiệu thiết bị ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Nói tiếng Anh: giới thiệu thiết bị số của em", en: "Speaking: introduce your digital device" },
      khoi: [
        { p: { vi: "Làm theo cặp. Dùng các mẫu câu dưới đây để giới thiệu một thiết bị số em dùng (điện thoại, máy tính bảng, đồng hồ thông minh…).", en: "Work in pairs. Use the sentence frames below to introduce a digital device you use (a phone, a tablet, a smartwatch…)." } },
        { ma: "This is my ________ (smartphone / tablet / smartwatch).\nIt runs ________ (Android / iOS).\nI use it to ________ and ________.\nIt can connect to ________ (Wi-Fi / Bluetooth).\nMy favourite app is ________ because ________." },
        { ds: [
          { vi: "Ví dụ: This is my smartphone. It runs Android. I use it to take photos and to study online.", en: "Example: This is my smartphone. It runs Android. I use it to take photos and to study online." },
          { vi: "Bạn nghe hỏi lại một câu: “What do you use it for?”", en: "Your partner asks one more question: “What do you use it for?”" }
        ] }
      ],
      giang: [
        ["Now let's practise speaking. Tell your partner about your device.", "Bây giờ luyện nói. Hãy giới thiệu thiết bị của em với bạn bên cạnh."],
        ["Speak slowly and clearly. Then change roles.", "Nói chậm và rõ. Rồi đổi vai."]
      ],
      hoiGV: [
        ["What do you use your phone for?", "Em dùng điện thoại để làm gì?", "I use it to call my parents and to study online."],
        ["Who wants to speak in front of the class?", "Em nào muốn nói trước lớp?", ""]
      ],
      lenh: [["Turn to your partner.", "Quay sang bạn bên cạnh."], ["Change roles, please.", "Đổi vai nhé."]],
      tu: [["favourite", "/ˈfeɪvərɪt/", "yêu thích"], ["run (an OS)", "/rʌn/", "chạy (hệ điều hành)"], ["study online", "/ˈstʌdi ˌɒnˈlaɪn/", "học trực tuyến"]],
      meo: "Có thể bấm 🎤 để học sinh nói thử và xem máy nghe được gì. Khen câu nói đúng, không bắt lỗi quá chi tiết."
    },

    /* ===== 6. Câu hỏi PDA ===== */
    {
      ppt: 6, tieu: { vi: "Câu hỏi: kết nối của PDA", en: "Question: PDA connections" },
      giang: [
        ["Which connection is not common on PDAs today: Wi-Fi, Bluetooth, infrared or USB?", "Kết nối nào không phổ biến trên các PDA hiện nay: wifi, bluetooth, hồng ngoại hay USB?"],
        ["The answer is C: infrared.", "Đáp án là C: hồng ngoại."]
      ],
      hoiGV: [["Which option is the answer?", "Phương án nào đúng?", "C – infrared (hồng ngoại)."]],
      tu: [["infrared", "/ˌɪnfrəˈred/", "hồng ngoại"], ["connection", "/kəˈnekʃn/", "kết nối"], ["common", "/ˈkɒmən/", "phổ biến"]],
      meo: "Câu hỏi SGK (tr. 34), là ảnh chụp. Đáp án C. Một số điện thoại vẫn có cổng hồng ngoại để làm điều khiển ti vi, điều hoà, nhưng không phải kết nối phổ biến."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Đặc điểm quan trọng của PDA là:", en: "The key features of a PDA are:" },
          chon: [{ vi: "To, nặng, tốc độ cao", en: "Big, heavy and fast" }, { vi: "Nhỏ gọn, có khả năng kết nối mạng", en: "Small and light, can connect to networks" }, { vi: "Chỉ dùng để gọi điện", en: "Only for making calls" }, { vi: "Không cần pin", en: "No battery needed" }],
          dung: 1,
          giai: { vi: "SGK tr. 34: nhỏ gọn, có khả năng kết nối mạng.", en: "Textbook p. 34: small and light, can connect to networks." }
        } },
        { hoi: {
          cau: { vi: "Thiết bị nào KHÔNG phải trợ thủ số cá nhân?", en: "Which one is NOT a personal digital assistant?" },
          chon: [{ vi: "Đồng hồ thông minh", en: "Smartwatch" }, { vi: "Máy đọc sách điện tử", en: "E-book reader" }, { vi: "Máy tính để bàn", en: "Desktop computer" }, { vi: "Máy tính bảng", en: "Tablet" }],
          dung: 2,
          giai: { vi: "Máy tính để bàn không nhỏ gọn, không mang theo người.", en: "A desktop computer is not small or portable." }
        } },
        { hoi: {
          cau: { vi: "Hệ điều hành Android là của hãng:", en: "Android is made by:" },
          chon: [{ vi: "Apple", en: "Apple" }, { vi: "Microsoft", en: "Microsoft" }, { vi: "Google", en: "Google" }, { vi: "Samsung", en: "Samsung" }],
          dung: 2,
          giai: { vi: "Android – Google; iOS – Apple.", en: "Android – Google; iOS – Apple." }
        } }
      ],
      giang: [["Let's check part one. Choose the correct answer.", "Cùng kiểm tra phần 1. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 7. Chuyển sang phần 2 ===== */
    {
      ppt: 7, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [
        ["Now let's move on to part two: practice using personal digital devices.", "Bây giờ chúng ta chuyển sang phần 2: thực hành sử dụng thiết bị số cá nhân."],
        ["Smartphones and tablets have similar screens and are used in similar ways. Today we practise with a smartphone.", "Điện thoại thông minh và máy tính bảng có giao diện, cách dùng tương tự nhau. Hôm nay ta thực hành với điện thoại."]
      ],
      lenh: [["Take out your phones, please. Work in groups.", "Các em lấy điện thoại ra. Làm theo nhóm."]],
      meo: "Nếu lớp không đủ điện thoại, mỗi nhóm 3–4 bạn dùng chung một máy; nhóm trưởng thao tác, các bạn khác đọc hướng dẫn bằng tiếng Anh."
    },

    /* ===== 8. Nhiệm vụ 1 ===== */
    {
      ppt: 8, tieu: { vi: "Nhiệm vụ 1: các nút bấm", en: "Task 1: the buttons" },
      giang: [
        ["Task 1: look at your phone. On the sides there are some buttons.", "Nhiệm vụ 1: quan sát điện thoại. Ở hai bên thân máy có một số nút bấm."],
        ["The lock button turns the phone on or turns the screen off. The volume buttons turn the sound up or down.", "Nút khoá dùng để bật máy hoặc tắt màn hình. Nút âm lượng để tăng, giảm âm thanh."],
        ["Press the lock button to start the phone. Which operating system does it use?", "Bấm nút khoá để khởi động. Điện thoại dùng hệ điều hành nào?"]
      ],
      hoiGV: [
        ["Where is the lock button on your phone?", "Nút khoá trên điện thoại em ở đâu?", "On the right side (ở cạnh phải)."],
        ["Which operating system does your phone run?", "Điện thoại em chạy hệ điều hành nào?", "Android / iOS."]
      ],
      lenh: [["Press the lock button.", "Bấm nút khoá."], ["Turn the volume up. Now turn it down.", "Tăng âm lượng. Bây giờ giảm xuống."]],
      tu: [["lock button", "/lɒk ˈbʌtn/", "nút khoá"], ["volume", "/ˈvɒljuːm/", "âm lượng"], ["turn on / turn off", "/tɜːn ɒn tɜːn ɒf/", "bật / tắt"], ["side", "/saɪd/", "cạnh, bên"]],
      meo: "SGK (tr. 34–35, Hình 7.4). Xem hệ điều hành: Cài đặt → Thông tin điện thoại (Android: Settings → About phone; iPhone: Settings → General → About)."
    },

    /* ===== 9. Nhiệm vụ 2 ===== */
    {
      ppt: 9, tieu: { vi: "Nhiệm vụ 2: màn hình chính", en: "Task 2: the home screen" },
      giang: [
        ["Task 2: look at the home screen. At the top is the status bar: connection, time and battery.", "Nhiệm vụ 2: quan sát màn hình chính. Trên cùng là thanh trạng thái: kết nối, giờ, pin."],
        ["The icons are apps. The quick access bar at the bottom has the apps you use most.", "Các biểu tượng là ứng dụng. Thanh truy cập nhanh ở dưới chứa các ứng dụng hay dùng."],
        ["On Android, the navigation bar has the Back, Home and Overview buttons.", "Trên Android, thanh điều hướng có các nút Quay lại, Home và Tổng quan."]
      ],
      hoiGV: [
        ["What can you see on the status bar?", "Thanh trạng thái hiện những gì?", "Time, battery, Wi-Fi / signal (giờ, pin, sóng)."],
        ["What does the Overview button do?", "Nút Tổng quan dùng để làm gì?", "It shows all running apps (hiện các ứng dụng đang chạy)."]
      ],
      lenh: [["Press the Home button.", "Bấm nút Home."], ["Swipe left. Swipe right. Swipe up.", "Vuốt sang trái. Vuốt sang phải. Vuốt lên."], ["Tap the Back button.", "Chạm nút Quay lại."]],
      tu: [["status bar", "/ˈsteɪtəs bɑː(r)/", "thanh trạng thái"], ["icon", "/ˈaɪkɒn/", "biểu tượng"], ["navigation bar", "/ˌnævɪˈɡeɪʃn bɑː(r)/", "thanh điều hướng"], ["swipe", "/swaɪp/", "vuốt"], ["tap", "/tæp/", "chạm"]],
      meo: "SGK (tr. 35, Hình 7.5). Một số máy Android mới dùng cử chỉ vuốt thay cho thanh điều hướng 3 nút; iPhone không có nút Quay lại/Tổng quan mà dùng thao tác vuốt."
    },

    /* ---- Thêm: thầy nói – trò làm ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thầy nói – trò làm: thao tác bằng lệnh tiếng Anh", en: "Teacher says: follow the English instructions" },
      khoi: [
        { p: { vi: "Thầy/cô đọc lệnh tiếng Anh, các nhóm làm ngay trên điện thoại. Nhóm làm đúng nhanh nhất được cộng điểm.", en: "Listen to the instruction and do it on your phone. The fastest correct group gets a point." } },
        { bang: {
          dau: [{ vi: "Lệnh tiếng Anh", en: "Instruction" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            [{ vi: "Press the lock button.", en: "Press the lock button." }, { vi: "Bấm nút khoá.", en: "(bấm nút khoá)" }],
            [{ vi: "Unlock the screen.", en: "Unlock the screen." }, { vi: "Mở khoá màn hình.", en: "(mở khoá màn hình)" }],
            [{ vi: "Turn the volume down.", en: "Turn the volume down." }, { vi: "Giảm âm lượng.", en: "(giảm âm lượng)" }],
            [{ vi: "Swipe down from the top.", en: "Swipe down from the top." }, { vi: "Vuốt từ trên xuống (mở bảng thông báo).", en: "(vuốt từ mép trên xuống)" }],
            [{ vi: "Turn on Wi-Fi.", en: "Turn on Wi-Fi." }, { vi: "Bật wifi.", en: "(bật wifi)" }],
            [{ vi: "Open the Camera app.", en: "Open the Camera app." }, { vi: "Mở ứng dụng Máy ảnh.", en: "(mở ứng dụng Máy ảnh)" }],
            [{ vi: "Go back to the home screen.", en: "Go back to the home screen." }, { vi: "Quay về màn hình chính.", en: "(về màn hình chính)" }]
          ]
        } }
      ],
      giang: [
        ["Listen carefully and do what I say.", "Nghe kĩ và làm theo lời thầy/cô."],
        ["Are you ready? Press the lock button!", "Sẵn sàng chưa? Bấm nút khoá!"]
      ],
      hoiGV: [["What did you do? Tell me in English.", "Em vừa làm gì? Nói bằng tiếng Anh.", "I turned on Wi-Fi. / I opened the Camera app."]],
      lenh: [["Show me your screen.", "Cho thầy/cô xem màn hình."], ["Well done!", "Làm tốt lắm!"]],
      tu: [["unlock", "/ʌnˈlɒk/", "mở khoá"], ["home screen", "/həʊm skriːn/", "màn hình chính"], ["notification", "/ˌnəʊtɪfɪˈkeɪʃn/", "thông báo"]],
      meo: "Bấm 🔊 cạnh từng lệnh để máy đọc tiếng Anh. Có thể đổi thành trò “Simon says”: chỉ làm khi lệnh bắt đầu bằng “Simon says…”."
    },

    /* ===== 10. Nhiệm vụ 3 ===== */
    {
      ppt: 10, tieu: { vi: "Nhiệm vụ 3: chức năng và ứng dụng", en: "Task 3: functions and apps" },
      giang: [
        ["Task 3: the essential functions of a phone are making calls, messaging and managing contacts.", "Nhiệm vụ 3: chức năng thiết yếu của điện thoại là gọi điện, nhắn tin, quản lí danh bạ."],
        ["Common built-in apps: camera and gallery, web browser, email, calculator, calendar, clock and alarm, and the app store.", "Ứng dụng có sẵn thường dùng: máy ảnh và kho ảnh, trình duyệt, email, máy tính, lịch, hẹn giờ, báo thức, chợ ứng dụng."],
        ["You can install other apps from the app store, such as Zoom, Microsoft Teams, Google Meet, OneDrive or Google Drive.", "Có thể cài thêm ứng dụng từ chợ ứng dụng như Zoom, Microsoft Teams, Google Meet, OneDrive, Google Drive."]
      ],
      hoiGV: [
        ["Which apps can you use for online classes?", "Ứng dụng nào dùng để học trực tuyến?", "Zoom, Microsoft Teams, Google Meet."],
        ["Where do you download new apps from?", "Em tải ứng dụng mới ở đâu?", "From the app store: Play Store (Android) or App Store (iPhone)."]
      ],
      lenh: [["Find the Calculator app and open it.", "Tìm ứng dụng Máy tính và mở ra."]],
      tu: [["essential", "/ɪˈsenʃl/", "thiết yếu"], ["app store", "/æp stɔː(r)/", "chợ ứng dụng"], ["install", "/ɪnˈstɔːl/", "cài đặt"], ["web browser", "/web ˈbraʊzə(r)/", "trình duyệt web"], ["cloud storage", "/klaʊd ˈstɔːrɪdʒ/", "lưu trữ đám mây"]],
      meo: "SGK (tr. 35–36, Hình 7.6). Slide ghi “chợ ứng dụng Play Store” (Android); trên iPhone là App Store. SGK viết “Google Meets”, tên đúng là Google Meet. Bước 2 SGK: tham gia buổi học trực tuyến do thầy/cô tạo, đăng kí OneDrive/Google Drive – nếu làm trên lớp, nhắc học sinh không chia sẻ mật khẩu."
    },

    /* ---- Thêm: phân loại ứng dụng ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Phân loại ứng dụng trên điện thoại", en: "Sorting the apps on a phone" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nhóm", en: "Group" }, { vi: "Ví dụ", en: "Examples" }],
          hang: [
            [{ vi: "Chức năng thiết yếu", en: "Essential functions" }, { vi: "Gọi điện, Nhắn tin, Danh bạ", en: "Phone, Messages, Contacts" }],
            [{ vi: "Ứng dụng có sẵn thường dùng", en: "Common built-in apps" }, { vi: "Máy ảnh, Bộ sưu tập (kho ảnh), Trình duyệt, Email, Máy tính, Lịch, Đồng hồ – báo thức, chợ ứng dụng", en: "Camera, Gallery, Browser, Email, Calculator, Calendar, Clock – alarm, app store" }],
            [{ vi: "Học trực tuyến (cài thêm)", en: "Online learning (installed)" }, { vi: "Zoom, Microsoft Teams, Google Meet", en: "Zoom, Microsoft Teams, Google Meet" }],
            [{ vi: "Lưu trữ đám mây (cài thêm)", en: "Cloud storage (installed)" }, { vi: "OneDrive, Google Drive", en: "OneDrive, Google Drive" }]
          ]
        } },
        { p: { vi: "Nhiệm vụ nhóm: mở điện thoại, mỗi nhóm tìm thêm 2 ứng dụng và nói bằng tiếng Anh nó thuộc nhóm nào.", en: "Group task: look at your phone, find two more apps and say in English which group they belong to." } }
      ],
      giang: [["Look at the table. Then find two more apps on your phone and put them in a group.", "Xem bảng. Rồi tìm thêm hai ứng dụng trên điện thoại và xếp vào một nhóm."]],
      hoiGV: [["Which group does YouTube belong to?", "YouTube thuộc nhóm nào?", "An installed app for watching videos – entertainment and learning (ứng dụng cài thêm để xem video)."]],
      lenh: [["Tell me in English: “… is a … app.”", "Nói bằng tiếng Anh: “… là ứng dụng …”."]],
      tu: [["built-in", "/ˌbɪlt ˈɪn/", "có sẵn"], ["gallery", "/ˈɡæləri/", "kho ảnh, bộ sưu tập"], ["alarm", "/əˈlɑːm/", "báo thức"]]
    },

    /* ===== 11. Nhiệm vụ 4 ===== */
    {
      ppt: 11, tieu: { vi: "Nhiệm vụ 4: ứng dụng quản lí tệp", en: "Task 4: the file manager app" },
      giang: [
        ["Task 4: find a file manager app on your phone. It may be called File Manager, My Files, Files or File Explorer.", "Nhiệm vụ 4: tìm ứng dụng quản lí tệp trên điện thoại. Nó có thể tên File Manager, My Files, Files hoặc File Explorer."],
        ["Files are organised in a tree of folders, like on a computer. Internal storage, the memory card and cloud storage are like drives.", "Tệp được tổ chức theo cây thư mục giống máy tính. Bộ nhớ trong, thẻ nhớ, lưu trữ đám mây giống các ổ đĩa."]
      ],
      hoiGV: [
        ["What is the name of the file manager on your phone?", "Ứng dụng quản lí tệp trên máy em tên là gì?", "My Files / Files / File Manager…"],
        ["What is internal storage like on a computer?", "Bộ nhớ trong giống cái gì trên máy tính?", "A drive, such as drive C (một ổ đĩa)."]
      ],
      lenh: [["Find the file manager app.", "Tìm ứng dụng quản lí tệp."]],
      tu: [["file manager", "/faɪl ˈmænɪdʒə(r)/", "trình quản lí tệp"], ["folder", "/ˈfəʊldə(r)/", "thư mục"], ["internal storage", "/ɪnˈtɜːnl ˈstɔːrɪdʒ/", "bộ nhớ trong"], ["memory card", "/ˈmeməri kɑːd/", "thẻ nhớ"]],
      meo: "SGK (tr. 36, Hình 7.7). Slide viết “quản lý”, “xóa”; SGK viết “quản lí”, “xoá” – hai cách viết đều được chấp nhận."
    },

    /* ===== 12. Nhiệm vụ 4 (tiếp) ===== */
    {
      ppt: 12, tieu: { vi: "Nhiệm vụ 4: mở, xem, xoá tệp ảnh", en: "Task 4: open, view and delete a photo" },
      giang: [
        ["Open Internal storage, then DCIM, then Camera. Your photos are here.", "Mở Bộ nhớ trong, rồi DCIM, rồi Camera. Ảnh chụp của em ở đây."],
        ["Touch and hold a file to see the buttons: Move, Copy, Share, Delete.", "Chạm và giữ một tệp để hiện các nút: Di chuyển, Sao chép, Chia sẻ, Xoá."]
      ],
      hoiGV: [
        ["In which folder are camera photos saved?", "Ảnh chụp được lưu ở thư mục nào?", "DCIM, then Camera (DCIM → Camera)."],
        ["How do you see the Delete button?", "Làm sao để hiện nút Xoá?", "Touch and hold the file (chạm và giữ tệp)."]
      ],
      lenh: [["Touch and hold the photo.", "Chạm và giữ vào ảnh."], ["Be careful! Only delete the photo you have just taken.", "Cẩn thận! Chỉ xoá ảnh em vừa chụp."]],
      tu: [["touch and hold", "/tʌtʃ ənd həʊld/", "chạm và giữ"], ["move", "/muːv/", "di chuyển"], ["copy", "/ˈkɒpi/", "sao chép"], ["share", "/ʃeə(r)/", "chia sẻ"], ["delete", "/dɪˈliːt/", "xoá"]],
      meo: "SGK (tr. 37, Hình 7.8). DCIM = Digital Camera IMages. Nhắc học sinh: tệp xoá có thể vào Thùng rác (Recycle bin) 30 ngày; không xoá ảnh/tệp của người khác khi dùng chung máy."
    },

    /* ---- Thêm: hướng dẫn từng bước ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Từng bước: tìm ảnh vừa chụp trong trình quản lí tệp", en: "Step by step: find the photo you have just taken" },
      khoi: [
        { ds: [
          { vi: "Mở ứng dụng Máy ảnh và chụp một tấm ảnh.", en: "Open the Camera app and take a photo." },
          { vi: "Mở ứng dụng quản lí tệp (My Files / Files / File Manager).", en: "Open the file manager app (My Files / Files / File Manager)." },
          { vi: "Chạm vào Bộ nhớ trong → DCIM → Camera.", en: "Tap Internal storage → DCIM → Camera." },
          { vi: "Chạm vào ảnh mới nhất để mở xem; xem thông tin (tên, kích thước, ngày chụp).", en: "Tap the newest photo to open it; look at its details (name, size, date)." },
          { vi: "Chạm và giữ ảnh → chọn Xoá → xác nhận.", en: "Touch and hold the photo → choose Delete → confirm." }
        ], so: true },
        { ma: "Internal storage > DCIM > Camera > 20191003_093329.jpg   (2,97 MB)" },
        { p: { vi: "Nói lại bằng tiếng Anh: “First, I open… Then I tap… Finally, I delete…”", en: "Say it in English: “First, I open… Then I tap… Finally, I delete…”" } }
      ],
      giang: [
        ["Follow the steps one by one. Say each step in English as you do it.", "Làm lần lượt từng bước. Vừa làm vừa nói bước đó bằng tiếng Anh."],
        ["Look at the file size of your photo. Is it in KB or MB?", "Xem kích thước tệp ảnh của em. Tính bằng KB hay MB?"]
      ],
      hoiGV: [
        ["How big is your photo?", "Ảnh của em lớn bao nhiêu?", "About 2–5 MB (khoảng 2–5 MB)."],
        ["Is the photo a .jpg or a .png file? Why?", "Ảnh là tệp .jpg hay .png? Vì sao?", "Usually .jpg – compressed, smaller (thường .jpg vì nén, nhỏ – Bài 6)."]
      ],
      lenh: [["First… Then… Finally…", "Đầu tiên… Sau đó… Cuối cùng…"]],
      tu: [["first", "/fɜːst/", "đầu tiên"], ["then", "/ðen/", "sau đó"], ["finally", "/ˈfaɪnəli/", "cuối cùng"], ["details", "/ˈdiːteɪlz/", "thông tin chi tiết"]],
      meo: "Đây cũng là Luyện tập 2 SGK (tr. 37). Liên hệ Bài 6: ảnh chụp thường là .jpg (nén có mất mát), ảnh chụp màn hình thường là .png."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Thanh hiển thị giờ, % pin, tình trạng kết nối gọi là:", en: "The bar that shows the time, battery % and connection is the:" },
          chon: [{ vi: "Thanh điều hướng", en: "Navigation bar" }, { vi: "Thanh trạng thái", en: "Status bar" }, { vi: "Thanh truy cập nhanh", en: "Quick access bar" }, { vi: "Thanh tìm kiếm", en: "Search bar" }],
          dung: 1,
          giai: { vi: "Thanh trạng thái ở trên cùng màn hình.", en: "The status bar is at the top of the screen." }
        } },
        { hoi: {
          cau: { vi: "Nút hiển thị danh sách các ứng dụng đang chạy (Android) là:", en: "Which Android button shows all running apps?" },
          chon: [{ vi: "Quay lại (Back)", en: "Back" }, { vi: "Home", en: "Home" }, { vi: "Tổng quan (Overview)", en: "Overview" }, { vi: "Nút khoá", en: "Lock button" }],
          dung: 2,
          giai: { vi: "Nút Tổng quan (Overview).", en: "The Overview button." }
        } },
        { hoi: {
          cau: { vi: "Muốn sao chép hoặc xoá một tệp trong trình quản lí tệp, em:", en: "To copy or delete a file in the file manager, you:" },
          chon: [{ vi: "Bấm nút âm lượng", en: "Press the volume button" }, { vi: "Chạm và giữ tệp", en: "Touch and hold the file" }, { vi: "Vuốt lên", en: "Swipe up" }, { vi: "Tắt máy", en: "Turn off the phone" }],
          dung: 1,
          giai: { vi: "Chạm và giữ lâu một chút để hiện các nút Di chuyển, Sao chép, Chia sẻ, Xoá.", en: "Touch and hold to show the Move, Copy, Share and Delete buttons." }
        } }
      ],
      giang: [["Let's check part two. Choose the correct answer.", "Cùng kiểm tra phần 2. Các em chọn đáp án đúng."]],
      lenh: [["Show me your answer: A, B, C or D.", "Giơ đáp án của em: A, B, C hay D."]]
    },

    /* ===== 13. Luyện tập 1 ===== */
    {
      ppt: 13, tieu: { vi: "Luyện tập 1", en: "Exercise 1" },
      giang: [
        ["How is a smartphone different from an ordinary mobile phone?", "Điện thoại thông minh khác điện thoại thường ở điểm nào?"],
        ["A smartphone has an operating system, so we can install apps, use the Internet and multimedia.", "Điện thoại thông minh có hệ điều hành nên cài được ứng dụng, truy cập Internet, dùng đa phương tiện."]
      ],
      hoiGV: [["Which option do you choose?", "Em chọn phương án nào?", "D – all of the above (tất cả các đáp án trên)."]],
      tu: [["ordinary", "/ˈɔːdnri/", "thông thường"], ["operating system", "/ˈɒpəreɪtɪŋ ˈsɪstəm/", "hệ điều hành"]],
      meo: "Câu hỏi trên slide là ảnh chụp bản SGK khác (D. Tất cả các đáp án trên → đáp án D). SGK hiện hành (tr. 37) có phương án A. Có danh bạ, B. Có thể nhắn tin, C. Có thể kết nối Internet, D. Có hệ điều hành và có thể chạy được một số ứng dụng – đáp án cũng là D. Lỗi trong ảnh không sửa được; nếu học sinh dùng SGK hiện hành, đọc thêm các phương án mới."
    },

    /* ===== 14. Luyện tập 2 (video) ===== */
    {
      ppt: 14, tieu: { vi: "Luyện tập 2: chụp, tìm, xem, xoá ảnh", en: "Exercise 2: take, find, view and delete a photo" },
      giang: [
        ["Exercise 2: take a photo with your smartphone. Find it in the file manager, open it, then delete it.", "Luyện tập 2: chụp một ảnh bằng điện thoại. Tìm ảnh trong trình quản lí tệp, mở xem rồi xoá."],
        ["Watch me first, then do it yourself.", "Xem thầy/cô làm mẫu rồi tự làm."]
      ],
      hoiGV: [["Which folder did you open?", "Em đã mở thư mục nào?", "Internal storage → DCIM → Camera."]],
      lenh: [["Watch my demo carefully.", "Xem kĩ thầy/cô làm mẫu."], ["Now it's your turn.", "Bây giờ đến lượt các em."]],
      tu: [["take a photo", "/teɪk ə ˈfəʊtəʊ/", "chụp ảnh"], ["find", "/faɪnd/", "tìm"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 15. Vận dụng ===== */
    {
      ppt: 15, tieu: { vi: "Vận dụng", en: "Application" },
      giang: [
        ["There are three application tasks: copy photos to a computer, store them on the cloud, and send them through Zoom.", "Có ba nhiệm vụ vận dụng: sao chép ảnh sang máy tính, lưu ảnh lên đám mây và gửi ảnh qua Zoom."]
      ],
      hoiGV: [["Which task have you done before?", "Em đã từng làm nhiệm vụ nào rồi?", "Free answer (tự do)."]],
      tu: [["cloud", "/klaʊd/", "đám mây"], ["send", "/send/", "gửi"]],
      meo: "Vận dụng SGK (tr. 37), là ảnh chụp. Có thể giao về nhà nếu phòng học không có máy tính/Internet."
    },

    /* ===== 16. Vận dụng 1 (video) ===== */
    {
      ppt: 16, tieu: { vi: "Vận dụng 1: sao chép ảnh sang máy tính", en: "Application 1: copy photos to a computer" },
      giang: [
        ["Connect your phone to the computer with a USB cable. On the phone, choose “File transfer”.", "Nối điện thoại với máy tính bằng cáp USB. Trên điện thoại chọn chế độ “Truyền tệp”."],
        ["On the computer, open the phone, then DCIM and Camera, and copy the photos into a folder.", "Trên máy tính, mở điện thoại, vào DCIM, Camera, rồi sao chép ảnh vào một thư mục."]
      ],
      hoiGV: [["What do you need to connect a phone to a computer?", "Cần gì để nối điện thoại với máy tính?", "A USB cable (cáp USB) – or Bluetooth / Wi-Fi."]],
      lenh: [["Plug in the USB cable.", "Cắm cáp USB."], ["Copy and paste the photos.", "Sao chép và dán các ảnh."]],
      tu: [["USB cable", "/ˌjuː es ˈbiː ˈkeɪbl/", "cáp USB"], ["file transfer", "/faɪl ˈtrænsfɜː(r)/", "truyền tệp"], ["paste", "/peɪst/", "dán"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. iPhone: mở bằng ứng dụng Ảnh (Photos) trên Windows hoặc iTunes; chọn “Tin cậy máy tính này”."
    },

    /* ===== 17. Vận dụng 2 (video) ===== */
    {
      ppt: 17, tieu: { vi: "Vận dụng 2: lưu ảnh lên đám mây", en: "Application 2: store photos on the cloud" },
      giang: [
        ["Open Google Drive or OneDrive, tap the plus button and choose Upload. Select your photos.", "Mở Google Drive hoặc OneDrive, chạm nút dấu cộng, chọn Tải lên. Chọn các ảnh."],
        ["Now you can see the photos on any device that signs in to your account.", "Bây giờ em xem được ảnh trên mọi thiết bị đăng nhập tài khoản của em."]
      ],
      hoiGV: [
        ["What is the advantage of cloud storage?", "Lưu trữ đám mây có lợi gì?", "We can use the files anywhere, and we don't lose them if the phone is lost (dùng ở mọi nơi, không mất khi mất máy)."],
        ["How much free space does Google Drive give?", "Google Drive cho miễn phí bao nhiêu dung lượng?", "15 GB (shared with Gmail and Google Photos)."]
      ],
      lenh: [["Tap Upload.", "Chạm Tải lên."], ["Never share your password.", "Không bao giờ chia sẻ mật khẩu."]],
      tu: [["upload", "/ˌʌpˈləʊd/", "tải lên"], ["account", "/əˈkaʊnt/", "tài khoản"], ["sign in", "/saɪn ɪn/", "đăng nhập"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Dung lượng miễn phí hiện nay: Google Drive 15 GB (dùng chung với Gmail, Google Photos), OneDrive 5 GB – có thể thay đổi theo chính sách của hãng."
    },

    /* ===== 18. Vận dụng 3 (video) ===== */
    {
      ppt: 18, tieu: { vi: "Vận dụng 3: gửi ảnh qua Zoom", en: "Application 3: send photos through Zoom" },
      giang: [
        ["In a Zoom meeting, open Chat, tap the plus or file button, and choose a photo to send.", "Trong buổi học Zoom, mở Chat, chạm nút dấu cộng hoặc nút tệp, chọn ảnh để gửi."],
        ["Send it to the teacher or to everyone.", "Gửi cho thầy/cô hoặc cho mọi người."]
      ],
      hoiGV: [["Can you name another app for sending photos in a class?", "Kể thêm một ứng dụng để gửi ảnh trong lớp học?", "Microsoft Teams, Google Meet, Zalo, Google Classroom."]],
      lenh: [["Open the Chat.", "Mở khung Chat."], ["Send the photo to me, please.", "Gửi ảnh cho thầy/cô nhé."]],
      tu: [["meeting", "/ˈmiːtɪŋ/", "buổi họp, buổi học trực tuyến"], ["chat", "/tʃæt/", "trò chuyện"], ["everyone", "/ˈevriwʌn/", "mọi người"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Nhắc học sinh chỉ gửi ảnh phù hợp, không gửi ảnh có người khác khi chưa được đồng ý."
    },

    /* ---- Thêm: AI trên điện thoại ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "AI trên điện thoại: dùng đúng cách", en: "AI on your phone: use it wisely" },
      khoi: [
        { p: { vi: "Nhiều điện thoại có sẵn trợ lí ảo (Google Assistant, Siri) và ứng dụng AI. Ví dụ câu lệnh nói (bằng tiếng Anh):", en: "Many phones have virtual assistants (Google Assistant, Siri) and AI apps. Example voice commands (in English):" } },
        { ma: "“Set an alarm for 6 a.m.”\n“What is 1411 times 60?”\n“Translate ‘thanh trạng thái’ into English.”\n“Show me my photos from yesterday.”" },
        { ds: [
          { vi: "Dùng AI để luyện nói tiếng Anh, tra từ, đặt lịch học – rồi tự kiểm tra lại kết quả.", en: "Use AI to practise speaking English, look up words and plan your study – then check the result yourself." },
          { vi: "Không đưa ảnh, số điện thoại, mật khẩu của em hay của người khác cho ứng dụng AI lạ.", en: "Never give your (or other people's) photos, phone numbers or passwords to unknown AI apps." },
          { vi: "Chỉ cài ứng dụng từ chợ ứng dụng chính thức; xem kĩ quyền ứng dụng xin (máy ảnh, micro, vị trí).", en: "Only install apps from the official app store; check the permissions an app asks for (camera, microphone, location)." }
        ] }
      ],
      giang: [
        ["Try one voice command in English. Did the assistant understand you?", "Thử một câu lệnh nói bằng tiếng Anh. Trợ lí ảo có hiểu em không?"],
        ["AI is a useful helper, but you must check its answers and protect your personal data.", "AI là trợ thủ hữu ích, nhưng em phải kiểm tra câu trả lời và bảo vệ dữ liệu cá nhân."]
      ],
      hoiGV: [
        ["Is a virtual assistant a kind of personal digital assistant?", "Trợ lí ảo có phải một dạng trợ thủ số cá nhân không?", "It is software on a PDA that helps the user (là phần mềm trên PDA giúp người dùng)."],
        ["An app for a torch asks for your contacts. Should you allow it?", "Ứng dụng đèn pin xin quyền đọc danh bạ. Có nên cho phép không?", "No – it does not need them (không, vì nó không cần)."]
      ],
      tu: [["virtual assistant", "/ˈvɜːtʃuəl əˈsɪstənt/", "trợ lí ảo"], ["permission", "/pəˈmɪʃn/", "quyền (truy cập)"], ["personal data", "/ˈpɜːsənl ˈdeɪtə/", "dữ liệu cá nhân"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Không bắt buộc học sinh cài thêm ứng dụng; chỉ dùng trợ lí có sẵn trên máy."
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
            ["personal digital assistant", "trợ thủ số cá nhân"],
            ["lock button", "nút khoá"],
            ["status bar", "thanh trạng thái"],
            ["navigation bar", "thanh điều hướng"],
            ["app store", "chợ ứng dụng"],
            ["file manager", "trình quản lí tệp"],
            ["internal storage", "bộ nhớ trong"],
            ["cloud storage", "lưu trữ đám mây"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “navigation bar” mean?", "“Navigation bar” nghĩa là gì?", "Thanh điều hướng – with Back, Home and Overview."]],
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
            { cau: { vi: "PDA là viết tắt của gì?", en: "What does PDA stand for?" },
              chon: ["Personal Data App", "Personal Digital Assistant", "Public Digital Area", "Phone Device Adapter"], dung: 1,
              dap: { vi: "Personal Digital Assistant – trợ thủ số cá nhân.", en: "Personal Digital Assistant." } },
            { cau: { vi: "Hệ điều hành iOS là của hãng nào?", en: "Which company makes iOS?" },
              chon: ["Google", "Apple", "Microsoft", "Samsung"], dung: 1,
              dap: { vi: "Apple (iPhone, iPad).", en: "Apple (iPhone, iPad)." } },
            { cau: { vi: "Nút nào dùng để bật máy hoặc tắt màn hình?", en: "Which button turns the phone on or the screen off?" },
              chon: ["Nút âm lượng / Volume", "Nút khoá / Lock", "Nút Home", "Nút Quay lại / Back"], dung: 1,
              dap: { vi: "Nút khoá.", en: "The lock button." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Ảnh chụp bằng điện thoại thường nằm trong thư mục nào?", en: "In which folder are phone photos usually saved?" },
              chon: ["Download", "Documents", "DCIM/Camera", "Music"], dung: 2,
              dap: { vi: "Bộ nhớ trong → DCIM → Camera.", en: "Internal storage → DCIM → Camera." } },
            { cau: { vi: "Nói bằng tiếng Anh: “Vuốt sang trái”.", en: "Say it in English: “Vuốt sang trái”." },
              dap: { vi: "“Swipe left.”", en: "“Swipe left.”" } },
            { cau: { vi: "Ứng dụng nào là dịch vụ lưu trữ đám mây?", en: "Which app is a cloud storage service?" },
              chon: ["Zoom", "Google Drive", "Calculator", "Camera"], dung: 1,
              dap: { vi: "Google Drive (và OneDrive).", en: "Google Drive (and OneDrive)." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Kết nối nào không phổ biến trên PDA hiện nay?", en: "Which connection is not common on PDAs today?" },
              chon: ["Wifi", "Bluetooth", "Hồng ngoại / Infrared", "USB"], dung: 2,
              dap: { vi: "Hồng ngoại.", en: "Infrared." } },
            { cau: { vi: "Ba chức năng thiết yếu của điện thoại là gì?", en: "What are the three essential functions of a phone?" },
              chon: ["Gọi điện, nhắn tin, danh bạ", "Chụp ảnh, nghe nhạc, xem phim", "Zoom, Teams, Meet", "Lịch, đồng hồ, máy tính"], dung: 0,
              dap: { vi: "Gọi điện, nhắn tin, quản lí danh bạ.", en: "Making calls, messaging and managing contacts." } },
            { cau: { vi: "Làm thế nào để hiện nút Xoá cho một tệp?", en: "How do you show the Delete button for a file?" },
              chon: ["Chạm nhanh / Tap", "Chạm và giữ / Touch and hold", "Vuốt lên / Swipe up", "Bấm nút âm lượng / Press volume"], dung: 1,
              dap: { vi: "Chạm và giữ lâu một chút.", en: "Touch and hold for a moment." } },
            { cau: { vi: "Kể (bằng tiếng Anh) hai việc em dùng điện thoại để học tập.", en: "Tell us (in English) two ways you use your phone for studying." },
              dap: { vi: "Ví dụ: I join online classes on Zoom. I look up new words.", en: "For example: I join online classes on Zoom. I look up new words." } }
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
            { vi: "PDA là thiết bị số nhỏ gọn, có khả năng kết nối mạng.", en: "A PDA is a small digital device that can connect to networks.", dung: true,
              giai: { vi: "Đúng (SGK tr. 34).", en: "True (textbook p. 34)." } },
            { vi: "Máy đọc sách điện tử không phải là PDA.", en: "An e-book reader is not a PDA.", dung: false,
              giai: { vi: "Sai. SGK kể máy đọc sách là một PDA phổ biến.", en: "False. The textbook lists e-book readers as common PDAs." } },
            { vi: "Phần lớn điện thoại, máy tính bảng chạy hệ điều hành iOS hoặc Android.", en: "Most phones and tablets run iOS or Android.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Thanh trạng thái nằm ở dưới cùng màn hình và chứa nút Quay lại.", en: "The status bar is at the bottom of the screen and has the Back button.", dung: false,
              giai: { vi: "Sai. Đó là thanh điều hướng; thanh trạng thái ở trên cùng.", en: "False. That is the navigation bar; the status bar is at the top." } },
            { vi: "Có thể cài thêm ứng dụng từ chợ ứng dụng như Play Store.", en: "You can install more apps from an app store such as the Play Store.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Cấu trúc thư mục trên điện thoại hoàn toàn khác trên máy tính.", en: "The folder structure on a phone is completely different from a computer.", dung: false,
              giai: { vi: "Sai. Cũng là cấu trúc phân cấp, bắt đầu từ thư mục gốc.", en: "False. It is also a tree structure that starts from a root folder." } },
            { vi: "Zoom, Microsoft Teams, Google Meet là ứng dụng hỗ trợ học trực tuyến.", en: "Zoom, Microsoft Teams and Google Meet are online learning apps.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Điện thoại thông minh khác điện thoại thường vì có danh bạ.", en: "A smartphone is different from an ordinary phone because it has contacts.", dung: false,
              giai: { vi: "Sai. Điện thoại thường cũng có danh bạ; điểm khác là có hệ điều hành, chạy được ứng dụng.", en: "False. Ordinary phones have contacts too; the difference is an operating system that runs apps." } }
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
          { vi: "Trợ thủ số cá nhân (PDA) là thiết bị số tích hợp nhiều chức năng và phần mềm hữu ích, nhỏ gọn, có khả năng kết nối mạng.", en: "A personal digital assistant (PDA) is a digital device with many useful functions and apps; it is small and can connect to networks." },
          { vi: "Điện thoại thông minh có nút khoá, nút âm lượng; màn hình chính có thanh trạng thái, biểu tượng ứng dụng, thanh truy cập nhanh, thanh điều hướng.", en: "A smartphone has a lock button and volume buttons; the home screen has a status bar, app icons, a quick access bar and a navigation bar." },
          { vi: "Ứng dụng quản lí tệp cho phép mở, xem, sao chép, di chuyển, chia sẻ, xoá tệp; thư mục tổ chức phân cấp như trên máy tính.", en: "A file manager lets you open, view, copy, move, share and delete files; folders are organised in a tree, like on a computer." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Điện thoại thông minh khác điện thoại thường chủ yếu ở điểm nào?", en: "Exit ticket: What is the main difference between a smartphone and an ordinary phone?" },
          chon: [{ vi: "Có danh bạ", en: "It has contacts" }, { vi: "Có thể nhắn tin", en: "It can send messages" }, { vi: "Có hệ điều hành và chạy được ứng dụng", en: "It has an operating system and can run apps" }, { vi: "Có nút âm lượng", en: "It has volume buttons" }],
          dung: 2,
          giai: { vi: "SGK tr. 37: có hệ điều hành và có thể chạy được một số ứng dụng.", en: "Textbook p. 37: it has an operating system and can run apps." }
        } },
        { p: { vi: "Về nhà: làm các bài Vận dụng (sao chép ảnh sang máy tính, lưu lên đám mây, gửi qua phần mềm học trực tuyến) và ôn tập Chủ đề 1.", en: "Homework: do the application tasks (copy photos to a computer, store them on the cloud, send them through an online learning app) and review Topic 1." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["Name the four parts of the home screen in English.", "Kể bốn thành phần của màn hình chính bằng tiếng Anh.", "Status bar, app icons, quick access bar, navigation bar."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["Put your phones away, please.", "Các em cất điện thoại đi."]]
    },

    /* ===== 19. Cảm ơn ===== */
    {
      ppt: 19, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "Personal Digital Assistant (PDA)",
              "/ˈpɜːsənl ˈdɪdʒɪtl əˈsɪstənt/",
              "thiết bị số hỗ trợ cá nhân"
            ],
            [
              "home screen",
              "/həʊm skriːn/",
              "màn hình chính"
            ],
            [
              "icon",
              "/ˈaɪkɒn/",
              "biểu tượng"
            ],
            [
              "tap",
              "/tæp/",
              "chạm nhẹ"
            ],
            [
              "swipe",
              "/swaɪp/",
              "vuốt"
            ],
            [
              "install",
              "/ɪnˈstɔːl/",
              "cài đặt"
            ],
            [
              "file manager",
              "/faɪl ˈmænɪdʒə(r)/",
              "trình quản lí tệp"
            ],
            [
              "folder",
              "/ˈfəʊldə(r)/",
              "thư mục"
            ],
            [
              "upload",
              "/ˌʌpˈləʊd/",
              "tải lên"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "Personal Digital Assistant (PDA)",
        "/ˈpɜːsənl ˈdɪdʒɪtl əˈsɪstənt/",
        "thiết bị số hỗ trợ cá nhân"
      ],
      [
        "home screen",
        "/həʊm skriːn/",
        "màn hình chính"
      ],
      [
        "icon",
        "/ˈaɪkɒn/",
        "biểu tượng"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: Personal Digital Assistant (PDA).",
        "Các em nghe và nhắc lại: Personal Digital Assistant (PDA)."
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
          "vi": "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này; một điện thoại Android để làm mẫu (chiếu màn hình nếu được).",
          "en": "Computer, TV (or projector); this bilingual slideshow; an Android phone for demonstrations (mirror the screen if possible)."
        },
        {
          "vi": "Cáp USB để chép ảnh sang máy tính.",
          "en": "A USB cable to copy photos to the computer."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 7 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 7 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi.",
          "en": "Informatics 10 textbook, notebook."
        },
        {
          "vi": "Điện thoại hoặc máy tính bảng của nhóm (nếu nhà trường cho phép).",
          "en": "A group phone or tablet (if the school allows it)."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: học sinh làm theo các lệnh tiếng Anh của GV trên điện thoại (Teacher says), dùng bảng từ (slide 3) và Worksheet 7. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và các lệnh tap, swipe, open.",
        "en": "Level 2: students follow the teacher's English instructions on the phone (Teacher says), use the word list (slide 3) and Worksheet 7. Beginner classes: Level 1 – only the word list and the commands tap, swipe, open."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "Personal Digital Assistant (PDA)",
          "am": "/ˈpɜːsənl ˈdɪdʒɪtl əˈsɪstənt/",
          "nghia": "thiết bị số hỗ trợ cá nhân",
          "cau": "A smartphone is a modern PDA."
        },
        {
          "tu": "home screen",
          "am": "/həʊm skriːn/",
          "nghia": "màn hình chính",
          "cau": "The home screen shows the app icons."
        },
        {
          "tu": "icon",
          "am": "/ˈaɪkɒn/",
          "nghia": "biểu tượng",
          "cau": "Tap the camera icon to open the camera."
        },
        {
          "tu": "tap",
          "am": "/tæp/",
          "nghia": "chạm nhẹ",
          "cau": "Tap the icon once to open the app."
        },
        {
          "tu": "swipe",
          "am": "/swaɪp/",
          "nghia": "vuốt",
          "cau": "Swipe up to see all the apps."
        },
        {
          "tu": "install",
          "am": "/ɪnˈstɔːl/",
          "nghia": "cài đặt",
          "cau": "You can install apps from the app store."
        },
        {
          "tu": "file manager",
          "am": "/faɪl ˈmænɪdʒə(r)/",
          "nghia": "trình quản lí tệp",
          "cau": "Open the file manager to find your photos."
        },
        {
          "tu": "folder",
          "am": "/ˈfəʊldə(r)/",
          "nghia": "thư mục",
          "cau": "Photos are saved in the DCIM folder."
        },
        {
          "tu": "upload",
          "am": "/ˌʌpˈləʊd/",
          "nghia": "tải lên",
          "cau": "Upload your photos to the cloud."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Ra lệnh thao tác",
              "en": "Giving instructions"
            },
            "mau": [
              "Press the side button to unlock the phone.",
              "Swipe up and tap the Settings icon."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả chức năng",
              "en": "Describing functions"
            },
            "mau": [
              "The file manager lets you copy, move and delete files.",
              "A PDA helps us manage our calendar and contacts."
            ]
          },
          {
            "chucNang": {
              "vi": "Kể các bước",
              "en": "Sequencing steps"
            },
            "mau": [
              "First, open the camera. Then, take a photo. Finally, find it in the gallery.",
              "After that, touch and hold the photo to delete it."
            ]
          },
          {
            "chucNang": {
              "vi": "Giới thiệu thiết bị",
              "en": "Introducing a device"
            },
            "mau": [
              "My phone runs Android. I use it to study online.",
              "My favourite app is the dictionary."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh nói tiếng Anh khi giới thiệu thiết bị của mình, khi làm theo và ra lệnh “Teacher says”, khi kể các bước tìm ảnh vừa chụp và khi chơi trò chơi ôn tập.",
          "en": "Students speak English when they introduce their devices, follow and give “Teacher says” instructions, describe the steps to find a new photo and play the review games."
        }
      },
      "c4": {
        "content": {
          "vi": "Thiết bị số hỗ trợ cá nhân (PDA); nút bấm, màn hình chính, ứng dụng, trình quản lí tệp; chép ảnh sang máy tính, lên đám mây, gửi qua Zoom.",
          "en": "Personal Digital Assistants; buttons, the home screen, apps and the file manager; copying photos to a computer, to the cloud and through Zoom."
        },
        "communication": {
          "vi": "Dùng câu mệnh lệnh, mô tả chức năng, kể các bước, giới thiệu thiết bị.",
          "en": "Use instructions, describe functions, sequence steps and introduce devices."
        },
        "cognition": {
          "vi": "Phân loại ứng dụng có sẵn và cài thêm; lựa chọn cách lưu, chia sẻ ảnh phù hợp.",
          "en": "Sort built-in and installed apps; choose a suitable way to store and share photos."
        },
        "culture": {
          "vi": "Dùng điện thoại có trách nhiệm; bảo vệ dữ liệu cá nhân, xin phép trước khi chụp hay chia sẻ ảnh người khác.",
          "en": "Use phones responsibly; protect personal data and ask before taking or sharing photos of others."
        }
      },
      "phieu": {
        "tomTat": [
          "A Personal Digital Assistant (PDA), such as a smartphone or tablet, helps us manage calendars, contacts, notes and connects to networks.",
          "Buttons: the side (lock) button turns the screen on or off; the volume buttons change the sound.",
          "The home screen has the status bar, app icons and the navigation bar. We tap, swipe, and touch and hold.",
          "Apps can be built-in (camera, gallery, alarm) or installed from the app store.",
          "The file manager shows folders in internal storage and on the memory card; we can open, copy, move, share and delete files."
        ],
        "viDu": {
          "de": "Find the photo you have just taken and delete it.",
          "buoc": [
            "Step 1 – Open the file manager (or the gallery) and go to the DCIM/Camera folder.",
            "Step 2 – Sort by date: the newest photo is at the top. Tap it to view it.",
            "Step 3 – Touch and hold the photo, then tap Delete and confirm."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which action means “touch the screen and move your finger quickly”?",
            "chon": [
              "tap",
              "swipe",
              "install",
              "upload"
            ],
            "dung": 1,
            "dap": "B. swipe."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "home screen",
                "màn hình chính"
              ],
              [
                "icon",
                "biểu tượng"
              ],
              [
                "folder",
                "thư mục"
              ],
              [
                "install",
                "cài đặt"
              ]
            ],
            "dap": "1 – màn hình chính; 2 – biểu tượng; 3 – thư mục; 4 – cài đặt."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "The camera is a built-in app.",
                "dung": true
              },
              {
                "en": "A file manager cannot delete files.",
                "dung": false
              },
              {
                "en": "We can copy photos to a computer with a USB cable.",
                "dung": true
              },
              {
                "en": "It is fine to share a friend's photo without asking.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: First, ______ the camera. Then, take a photo. Finally, find it in the ______.",
            "dap": "open; gallery (or the DCIM folder)."
          },
          {
            "loai": "giaiThich",
            "de": "Introduce your phone or tablet in two English sentences: its operating system and one app you use to study.",
            "dap": "Example: My phone runs Android. I use the dictionary app to look up new English words."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 7 (Thực hành sử dụng thiết bị số thông dụng)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Thao tác được nút bấm, màn hình chính, mở và cài ứng dụng.",
            "en": "Uses the buttons and home screen, opens and installs apps."
          },
          {
            "vi": "Dùng được trình quản lí tệp để tìm, xem, xoá ảnh.",
            "en": "Uses the file manager to find, view and delete photos."
          },
          {
            "vi": "Chép hoặc chia sẻ được ảnh sang máy tính, đám mây.",
            "en": "Copies or shares photos to a computer or the cloud."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Làm đúng theo lệnh tiếng Anh: tap, swipe, open, touch and hold.",
            "en": "Follows English instructions correctly: tap, swipe, open, touch and hold."
          },
          {
            "vi": "Kể được các bước bằng First, Then, Finally.",
            "en": "Describes steps with First, Then, Finally."
          }
        ],
        "exit": [
          {
            "vi": "Viết ba bước để chụp và tìm lại một ảnh, bằng tiếng Anh.",
            "en": "Write three English steps to take a photo and find it again."
          },
          {
            "vi": "Nêu một cách bảo vệ dữ liệu cá nhân trên điện thoại.",
            "en": "Give one way to protect personal data on your phone."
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
          "en": "Objectives; the 9-word list; the crossword; the outline."
        },
        "sanPham": {
          "vi": "HS đọc đúng từ; giải được từ khoá.",
          "en": "Ss read the words and find the keyword."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu (slide 1–2), đọc mẫu từ (slide 3), ô chữ (slide 4).",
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
            "vi": "GV chốt, giới thiệu nội dung (slide 5).",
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
          "vi": "Hình thành kiến thức: thiết bị số hỗ trợ cá nhân (PDA)",
          "en": "New knowledge: Personal Digital Assistants"
        },
        "slide": [
          6,
          10
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết chức năng, kết nối của PDA; giới thiệu được thiết bị của mình.",
          "en": "Know the functions and connections of PDAs; introduce your own device."
        },
        "noiDung": {
          "vi": "PDA; chức năng; nói: giới thiệu thiết bị; câu hỏi kết nối; câu hỏi nhanh 1.",
          "en": "PDAs; functions; speaking: introduce your device; the connection question; Quick check 1."
        },
        "sanPham": {
          "vi": "Hai câu tiếng Anh giới thiệu thiết bị; đáp án câu hỏi.",
          "en": "Two English sentences introducing a device; answers."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–7, giao nhiệm vụ nói (slide 8), câu hỏi (slide 9).",
            "en": "T presents slides 6–7 and sets the speaking task (slide 8) and question (slide 9).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS nói theo cặp về thiết bị của mình.",
            "en": "Ss talk in pairs about their devices.",
            "noi": [
              [
                "Tell your partner about your phone.",
                "Kể với bạn về điện thoại của em."
              ]
            ]
          },
          "baoCao": {
            "vi": "Ba HS giới thiệu trước lớp; cả lớp làm câu hỏi nhanh 1 (slide 10).",
            "en": "Three Ss speak to the class; the class does Quick check 1 (slide 10).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt chức năng chính của PDA.",
            "en": "T sums up the main functions of PDAs.",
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
          "vi": "Thực hành: nút bấm, màn hình chính, ứng dụng, trình quản lí tệp",
          "en": "Practice: buttons, home screen, apps, file manager"
        },
        "slide": [
          11,
          20
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Thao tác thành thạo các nhiệm vụ 1–4 trên điện thoại.",
          "en": "Carry out Tasks 1–4 on the phone."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1: nút bấm; 2: màn hình chính; trò Teacher says; 3: chức năng, ứng dụng; sắp xếp ứng dụng; 4: trình quản lí tệp, xem, xoá ảnh; các bước tìm ảnh; câu hỏi nhanh 2.",
          "en": "Task 1: buttons; Task 2: the home screen; Teacher says; Task 3: functions and apps; sorting apps; Task 4: the file manager, view and delete a photo; steps to find a photo; Quick check 2."
        },
        "sanPham": {
          "vi": "Nhóm làm đúng các thao tác; danh sách ứng dụng có sẵn – cài thêm; các bước tìm ảnh.",
          "en": "Groups do each action correctly; a list of built-in and installed apps; steps to find a photo."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu từng nhiệm vụ (slide 12–13, 15, 17–18), chơi Teacher says (slide 14).",
            "en": "T demonstrates each task (slides 12–13, 15, 17–18) and plays Teacher says (slide 14).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm thực hành trên điện thoại; sắp xếp ứng dụng (slide 16); viết các bước (slide 19).",
            "en": "Groups practise on the phone, sort the apps (slide 16) and write the steps (slide 19).",
            "noi": [
              [
                "Teacher says: swipe up!",
                "Thầy nói: vuốt lên!"
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm báo các bước bằng First, Then, Finally; làm câu hỏi nhanh 2 (slide 20).",
            "en": "Groups report the steps with First, Then, Finally and do Quick check 2 (slide 20).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV nhận xét thao tác, nhắc an toàn khi xoá tệp.",
            "en": "T comments on the actions and reminds Ss to be careful when deleting files.",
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
          "vi": "Luyện tập và vận dụng: chép, lưu, gửi ảnh",
          "en": "Practice and application: copy, store and send photos"
        },
        "slide": [
          21,
          27
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Luyện chụp, tìm, xoá ảnh; vận dụng chép ảnh sang máy tính, đám mây, gửi qua Zoom; dùng AI trên điện thoại an toàn.",
          "en": "Practise taking, finding and deleting photos; copy photos to a computer and the cloud and send them through Zoom; use phone AI safely."
        },
        "noiDung": {
          "vi": "Bài tập 1, 2; ba vận dụng; AI trên điện thoại: quyền truy cập, dữ liệu cá nhân.",
          "en": "Exercises 1 and 2; three applications; phone AI: permissions and personal data."
        },
        "sanPham": {
          "vi": "Ảnh đã chép sang máy tính hoặc đám mây; câu trả lời về quyền truy cập.",
          "en": "A photo copied to the computer or the cloud; answers about permissions."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 21–22), giới thiệu vận dụng (slide 23–26), slide AI (slide 27).",
            "en": "T sets the exercises (slides 21–22), presents the applications (slides 23–26) and the AI slide (slide 27).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm chọn một cách chép hoặc gửi ảnh và làm.",
            "en": "Groups choose one way to copy or send a photo and do it.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày cách đã làm.",
            "en": "Groups show how they did it.",
            "noi": [
              [
                "Show us how you copied the photo.",
                "Cho cả lớp xem em đã chép ảnh thế nào."
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt, nhắc xin phép khi chụp, chia sẻ ảnh người khác và tắt quyền không cần thiết.",
            "en": "T sums up and reminds Ss to ask before taking or sharing photos of others and to turn off unnecessary permissions.",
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
          "vi": "Củng cố: trò chơi ôn tập",
          "en": "Review games"
        },
        "slide": [
          28,
          30
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố từ vựng và thao tác.",
          "en": "Consolidate the words and actions."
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
            "vi": "GV nêu luật (slide 28–30).",
            "en": "T explains the rules (slides 28–30).",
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
            "vi": "Đội trả lời.",
            "en": "Teams answer.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV tổng điểm.",
            "en": "T totals the points.",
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
          31,
          32
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hệ thống ý chính; phiếu ra lớp.",
          "en": "Review the key points; exit ticket."
        },
        "noiDung": {
          "vi": "Ghi nhớ; phiếu ra lớp; Worksheet 7; chuẩn bị Bài 8.",
          "en": "Key points; exit ticket; Worksheet 7; preparing Lesson 8."
        },
        "sanPham": {
          "vi": "Phiếu ra lớp; nhiệm vụ về nhà.",
          "en": "Exit tickets; homework."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu tóm tắt và phiếu ra lớp (slide 31).",
            "en": "T shows the summary and exit ticket (slide 31).",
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
            "vi": "GV nhận xét, giao Worksheet 7, dặn chuẩn bị Bài 8 (slide 32).",
            "en": "T comments, sets Worksheet 7 and asks Ss to prepare Lesson 8 (slide 32).",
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
