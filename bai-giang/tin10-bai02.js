/* Bài giảng song ngữ – Tin học 10 – Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội
   Bài TỰ SOẠN từ kế hoạch bài dạy (KHBD, 2 tiết) của thầy Lâm Thế Phong và trang bài học tin-hoc/tin10-bai02.html.
   Bài này KHÔNG có PowerPoint gốc: mọi slide đều là slide dựng sẵn (không có pptx, dich, ppt: N).
   Hình minh hoạ là SVG tự vẽ trong thư mục tin10-bai02/ (không dùng ảnh từ mạng).
   Slide có `them: true` = phần thêm cho tiết dạy (trò chơi khởi động/củng cố, có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Bài lí thuyết, không có mã Python nên không có ô chạy. */
window.BAI_GIANG = {
  ma: "tin10-bai02",
  tieuDe: { vi: "Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội", en: "Lesson 2. The role of smart devices and informatics in society" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chủ đề 1 · Máy tính và xã hội tri thức", en: "Topic 1 · Computers and the knowledge society" },
      tieu: { vi: "Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội", en: "Lesson 2. The role of smart devices and informatics in society" },
      khoi: [
        { p: { vi: "Tin học 10 · Kết nối tri thức · 2 tiết", en: "Informatics 10 · Connecting knowledge with life · 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 2: The role of smart devices and informatics in society.", "Hôm nay chúng ta học Bài 2: Vai trò của thiết bị thông minh và tin học đối với xã hội."],
        ["This lesson has two periods.", "Bài này học trong hai tiết."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 2, please.", "Các em mở sách đến Bài 2."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["smart device", "/smɑːt dɪˈvaɪs/", "thiết bị thông minh"], ["role", "/rəʊl/", "vai trò"], ["society", "/səˈsaɪəti/", "xã hội"], ["informatics", "/ˌɪnfəˈmætɪks/", "tin học"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      hd: { vi: "Mục tiêu", en: "Objectives" },
      tieu: { vi: "Sau bài này em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "Nhận biết được một số thiết bị thông minh thông dụng và nêu được ví dụ cụ thể.", en: "recognise some common smart devices and give examples." },
          { vi: "Biết vai trò của thiết bị thông minh trong xã hội và trong cuộc cách mạng công nghiệp lần thứ tư.", en: "know the role of smart devices in society and in the Fourth Industrial Revolution." },
          { vi: "Biết vai trò của tin học đối với xã hội và nêu được ví dụ.", en: "know the role of informatics in society and give examples." },
          { vi: "Biết các thành tựu nổi bật của ngành Tin học.", en: "know the main achievements of informatics." }
        ], so: true },
        { p: { vi: "Hai phần của bài: **1. Thiết bị thông minh** · **2. Các thành tựu của tin học**", en: "Two parts: **1. Smart devices** · **2. Achievements of informatics**" } }
      ],
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["Part one is about smart devices. Part two is about the achievements of informatics.", "Phần một nói về thiết bị thông minh. Phần hai nói về các thành tựu của tin học."]
      ],
      hoiGV: [
        ["Who can read the second objective aloud?", "Em nào đọc to mục tiêu thứ hai?", "Know the role of smart devices in society and in the Fourth Industrial Revolution."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["recognise", "/ˈrekəɡnaɪz/", "nhận biết"], ["achievement", "/əˈtʃiːvmənt/", "thành tựu"], ["industrial revolution", "/ɪnˈdʌstriəl ˌrevəˈluːʃn/", "cách mạng công nghiệp"]],
      phut: 2
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "SMART",
          hang: [
            { dap: "SENSOR", vt: 0, goiY: { vi: "Bộ phận nhỏ “cảm nhận” ánh sáng, nhiệt độ, chuyển động… rồi gửi dữ liệu cho máy.", en: "A small part that detects light, heat or movement and sends data to a machine." } },
            { dap: "INFORMATION", vt: 5, goiY: { vi: "Bài 1: ý nghĩa của dữ liệu, mang lại cho ta hiểu biết.", en: "Lesson 1: the meaning of data. It gives us knowledge." } },
            { dap: "CAMERA", vt: 1, goiY: { vi: "Thiết bị chụp ảnh, quay video; loại kết nối Internet có thể tự ghi hình khi thấy chuyển động.", en: "A device that takes photos and videos. An Internet one can record by itself when something moves." } },
            { dap: "ROBOT", vt: 0, goiY: { vi: "Máy tự động làm việc thay con người, kể cả ở nơi nguy hiểm như dưới nước.", en: "A machine that works automatically instead of people, even in dangerous places like under water." } },
            { dap: "INTERNET", vt: 2, goiY: { vi: "Mạng toàn cầu kết nối các máy tính trên khắp thế giới.", en: "The global network that connects computers all over the world." } }
          ],
          loiKet: { vi: "SMART – thông minh! Hôm nay ta tìm hiểu thiết bị thông minh và vai trò của tin học.", en: "SMART! Today we learn about smart devices and the role of informatics." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["Listen to the clue and guess the word.", "Nghe gợi ý và đoán từ."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "R-O-B-O-T…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "SMART (thông minh)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team two, it's your turn.", "Đến lượt đội hai."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["clue", "/kluː/", "gợi ý"], ["sensor", "/ˈsensə(r)/", "cảm biến"], ["robot", "/ˈrəʊbɒt/", "người máy, robot"]],
      meo: "Trò chơi thêm để dẫn vào từ “smart”, không có trong KHBD. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 tiếng Việt, +2 tiếng Anh). Bảng điểm dùng chung cho cả bài. Thiếu thời gian thì bỏ qua, vào thẳng slide Khởi động."
    },

    /* ===== 3. Khởi động ===== */
    {
      hd: { vi: "Khởi động", en: "Warm-up" },
      tieu: { vi: "“Smart” ở khắp nơi", en: "“Smart” is everywhere" },
      phut: 3,
      khoi: [
        { p: { vi: "Em đã nghe nhiều tên gọi gắn với từ “smart” (thông minh). Đó là tên gọi của các **thiết bị thông minh**.", en: "You have heard many names with the word “smart”. They are names of **smart devices**." } },
        { ds: [
          { vi: "smart TV – tivi thông minh", en: "smart TV" },
          { vi: "smartphone – điện thoại thông minh", en: "smartphone" },
          { vi: "smartwatch – đồng hồ thông minh", en: "smartwatch" }
        ] },
        { p: { vi: "**Câu hỏi:** Máy tính xách tay có phải là thiết bị thông minh không?", en: "**Question:** Is a laptop a smart device?" } }
      ],
      giang: [
        ["We often hear the word “smart”: smart TV, smartphone, smartwatch…", "Chúng ta thường nghe từ “smart”: tivi thông minh, điện thoại thông minh, đồng hồ thông minh…"],
        ["These are smart devices. But what makes a device smart?", "Đó là các thiết bị thông minh. Nhưng điều gì làm một thiết bị trở nên thông minh?"],
        ["Think about this question: is a laptop a smart device? We will answer it after part one.", "Các em suy nghĩ câu hỏi: máy tính xách tay có phải là thiết bị thông minh không? Chúng ta sẽ trả lời sau phần một."]
      ],
      hoiGV: [
        ["Is a laptop a smart device? Why or why not?", "Máy tính xách tay có phải là thiết bị thông minh không? Vì sao?", "Yes. It runs by itself with its operating system and software (it updates, backs up data…) and it connects to other devices by Wi-Fi or Bluetooth (có, nó tự hoạt động nhờ hệ điều hành, phần mềm cài sẵn và tự kết nối wifi, bluetooth với thiết bị khác)."],
        ["Can you name another smart device at home?", "Em kể thêm một thiết bị thông minh ở nhà?", "A smart speaker, a robot vacuum cleaner… (loa thông minh, robot hút bụi…)."]
      ],
      lenh: [["Put up your hand if you think “yes”.", "Em nào nghĩ “có” thì giơ tay."], ["Talk to your partner for one minute.", "Trao đổi với bạn bên cạnh trong một phút."]],
      tu: [["laptop", "/ˈlæptɒp/", "máy tính xách tay"], ["smartphone", "/ˈsmɑːtfəʊn/", "điện thoại thông minh"], ["smartwatch", "/ˈsmɑːtwɒtʃ/", "đồng hồ thông minh"]],
      meo: "Theo KHBD: GV dẫn dắt bằng các tên “smart TV, smart phone, smart watch”, đặt câu hỏi máy tính xách tay. Chưa chốt đáp án ngay; để học sinh tự trả lời lại sau khi học định nghĩa ở mục 1a (gợi ý: có thể coi là thiết bị thông minh)."
    },

    /* ===== 4. Hoạt động 1 ===== */
    {
      hd: { vi: "Phần 1 · Thiết bị thông minh", en: "Part 1 · Smart devices" },
      tieu: { vi: "Hoạt động 1: Thiết bị nào là thiết bị thông minh?", en: "Activity 1: Which devices are smart?" },
      phut: 4,
      khoi: [
        { hinh: "tin10-bai02/hd1-thiet-bi.svg", w: 800, h: 270, alt: "Bốn thiết bị: đồng hồ lịch vạn niên, điện thoại di động, camera kết nối Internet, máy ảnh số",
          chu: { vi: "Thiết bị nào là thiết bị thông minh?", en: "Which devices are smart?" } },
        { hoi: {
          cau: { vi: "Chọn đáp án đúng: hai thiết bị thông minh là", en: "Choose the right answer. The two smart devices are" },
          chon: [{ vi: "a và b", en: "a and b" }, { vi: "b và c", en: "b and c" }, { vi: "c và d", en: "c and d" }, { vi: "a và d", en: "a and d" }],
          dung: 1,
          giai: { vi: "b) điện thoại di động (thông minh) và c) camera kết nối Internet. Đồng hồ lịch vạn niên không kết nối được; máy ảnh số không hoạt động tự chủ.", en: "b) the mobile phone (smartphone) and c) the Internet camera. The calendar clock cannot connect; the digital camera does not work on its own." }
        } }
      ],
      giang: [
        ["Look at the four devices: a calendar clock, a mobile phone, an Internet camera and a digital camera.", "Nhìn bốn thiết bị: đồng hồ lịch vạn niên, điện thoại di động, camera kết nối Internet và máy ảnh số."],
        ["Work in pairs. Which devices are smart? Why?", "Làm theo cặp. Thiết bị nào là thiết bị thông minh? Vì sao?"],
        ["Think about two things: can it work on its own, and can it connect to other devices?", "Hãy nghĩ về hai điều: nó có tự hoạt động được không, và có kết nối với thiết bị khác được không?"]
      ],
      hoiGV: [
        ["Does the calendar clock connect to other devices?", "Đồng hồ lịch vạn niên có kết nối với thiết bị khác không?", "No, it does not (không)."],
        ["Can a digital camera take photos by itself?", "Máy ảnh số có tự chụp ảnh được không?", "No. A person must press the button (không, phải có người bấm máy)."]
      ],
      lenh: [["Work in pairs.", "Làm việc theo cặp."], ["Discuss with your partner, then choose A, B, C or D.", "Thảo luận với bạn rồi chọn A, B, C hoặc D."]],
      tu: [["calendar clock", "/ˈkælɪndə klɒk/", "đồng hồ lịch vạn niên"], ["mobile phone", "/ˌməʊbaɪl ˈfəʊn/", "điện thoại di động"], ["digital camera", "/ˌdɪdʒɪtl ˈkæmərə/", "máy ảnh số"], ["connect", "/kəˈnekt/", "kết nối"]],
      meo: "Bước 1 của KHBD: “Thiết bị nào sau đây là thiết bị thông minh?”. Hình tự vẽ minh hoạ bốn thiết bị của SGK. Cho học sinh trả lời trước rồi mới bấm đáp án; đáp án giải thích ở slide sau."
    },

    /* ===== 5. Mục 1a ===== */
    {
      hd: { vi: "1a) Một hệ thống xử lí thông tin", en: "1a) An information processing system" },
      tieu: { vi: "Thiết bị thông minh là gì?", en: "What is a smart device?" },
      phut: 5,
      khoi: [
        { p: { vi: "Thiết bị thông minh là các thiết bị điện tử có thể **hoạt động một cách tự chủ** trong một mức độ nhất định nhờ các **phần mềm điều khiển được cài đặt sẵn**. Chúng tự động tương tác với thiết bị khác qua mạng không dây (bluetooth, wifi…) để tiếp nhận, xử lí và truyền dữ liệu.", en: "Smart devices are electronic devices that can **work on their own** to some degree, thanks to **control software installed in them**. They interact with other devices automatically through wireless networks (Bluetooth, Wi-Fi…) to receive, process and send data." } },
        { bang: {
          dau: [{ vi: "Thiết bị", en: "Device" }, { vi: "Tự chủ?", en: "Works on its own?" }, { vi: "Kết nối?", en: "Connects?" }, { vi: "Thông minh?", en: "Smart?" }],
          hang: [
            [{ vi: "Đồng hồ lịch vạn niên", en: "Calendar clock" }, { vi: "Có", en: "Yes" }, { vi: "Không", en: "No" }, { vi: "**Không**", en: "**No**" }],
            [{ vi: "Máy ảnh số", en: "Digital camera" }, { vi: "Không", en: "No" }, { vi: "—", en: "—" }, { vi: "**Không**", en: "**No**" }],
            [{ vi: "Camera kết nối Internet (chỉ ghi hình khi phát hiện chuyển động)", en: "Internet camera (records only when it detects movement)" }, { vi: "Có", en: "Yes" }, { vi: "Có", en: "Yes" }, { vi: "**Có**", en: "**Yes**" }],
            [{ vi: "Điện thoại thông minh, máy tính bảng", en: "Smartphone, tablet" }, { vi: "Có", en: "Yes" }, { vi: "Có", en: "Yes" }, { vi: "**Có**", en: "**Yes**" }]
          ]
        } }
      ],
      giang: [
        ["A smart device is an electronic device that can work on its own, thanks to software installed in it.", "Thiết bị thông minh là thiết bị điện tử có thể tự hoạt động nhờ phần mềm được cài sẵn."],
        ["It can also connect to other devices by Wi-Fi or Bluetooth to receive, process and send data.", "Nó còn kết nối được với thiết bị khác qua wifi hoặc bluetooth để tiếp nhận, xử lí và truyền dữ liệu."],
        ["The Internet camera sends data automatically. It records only when it detects movement. So it is smart.", "Camera kết nối Internet tự động truyền dữ liệu. Nó chỉ ghi hình khi phát hiện chuyển động. Vì vậy nó là thiết bị thông minh."],
        ["The most common smart devices are smartphones and tablets.", "Thiết bị thông minh thường gặp nhất là điện thoại thông minh và máy tính bảng."]
      ],
      hoiGV: [
        ["What are the two key features of a smart device?", "Hai đặc điểm chính của thiết bị thông minh là gì?", "It works on its own and it connects to other devices (tự chủ và có khả năng kết nối)."],
        ["Now, is a laptop a smart device?", "Bây giờ, máy tính xách tay có phải là thiết bị thông minh không?", "Yes, it works with its own software and connects by Wi-Fi or Bluetooth (có)."]
      ],
      lenh: [["Copy the definition into your notebook.", "Các em chép định nghĩa vào vở."], ["Read the table aloud, row by row.", "Đọc to bảng, từng dòng một."]],
      tu: [["work on its own", "/wɜːk ɒn ɪts əʊn/", "hoạt động tự chủ"], ["software", "/ˈsɒftweə(r)/", "phần mềm"], ["wireless", "/ˈwaɪələs/", "không dây"], ["detect", "/dɪˈtekt/", "phát hiện"], ["movement", "/ˈmuːvmənt/", "chuyển động"], ["tablet", "/ˈtæblət/", "máy tính bảng"]],
      meo: "Chốt hai tiêu chí: tự chủ + kết nối. Lưu ý học sinh: thiết bị có màn hình số, chạy bằng điện chưa chắc là thiết bị thông minh (đồng hồ lịch vạn niên có màn hình LED nhưng không kết nối được). Quay lại câu hỏi khởi động về máy tính xách tay."
    },

    /* ===== 6. Thiết bị thông minh và AI ===== */
    {
      hd: { vi: "1a) Một hệ thống xử lí thông tin", en: "1a) An information processing system" },
      tieu: { vi: "Khi thiết bị “bắt chước” con người: trí tuệ nhân tạo", en: "When devices “imitate” people: artificial intelligence" },
      phut: 3,
      khoi: [
        { p: { vi: "Một số thiết bị thông minh còn được tích hợp khả năng “bắt chước” một vài hành vi hay cách tư duy của con người ở các mức độ khác nhau.", en: "Some smart devices can also “imitate” some human behaviour or ways of thinking, at different levels." } },
        { ds: [
          { vi: "Người máy hiểu và giao tiếp bằng ngôn ngữ tự nhiên với con người.", en: "A robot can understand people and talk with them in natural language." },
          { vi: "Xe tự hành dự đoán khả năng va chạm, từ đó giảm tốc độ và tránh để giữ an toàn.", en: "A self-driving car can predict a crash, then slow down and avoid it to stay safe." }
        ] },
        { ghiNho: [
          { vi: "Các khả năng “bắt chước” đó của máy móc, tuy còn hạn chế, được gọi chung là **trí tuệ nhân tạo (AI – Artificial Intelligence)**.", en: "These “imitating” abilities of machines, although still limited, are called **artificial intelligence (AI)**." }
        ] }
      ],
      giang: [
        ["Some smart devices can imitate people. They can understand language or make decisions.", "Một số thiết bị thông minh có thể bắt chước con người. Chúng hiểu ngôn ngữ hoặc tự ra quyết định."],
        ["A robot can talk with people. A self-driving car can predict a crash and slow down.", "Người máy có thể trò chuyện với con người. Xe tự hành có thể dự đoán va chạm và giảm tốc độ."],
        ["We call these abilities artificial intelligence, or AI. AI is still limited.", "Ta gọi chung các khả năng này là trí tuệ nhân tạo, viết tắt AI. AI vẫn còn hạn chế."]
      ],
      hoiGV: [
        ["What does AI stand for?", "AI là viết tắt của cụm từ nào?", "Artificial intelligence (trí tuệ nhân tạo)."],
        ["Give an example of a device that can understand your voice.", "Cho ví dụ một thiết bị hiểu được giọng nói của em.", "A smartphone with a virtual assistant, a smart speaker… (điện thoại có trợ lí ảo, loa thông minh…)."]
      ],
      tu: [["imitate", "/ˈɪmɪteɪt/", "bắt chước"], ["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"], ["natural language", "/ˌnætʃrəl ˈlæŋɡwɪdʒ/", "ngôn ngữ tự nhiên"], ["self-driving car", "/ˌself ˈdraɪvɪŋ kɑː(r)/", "xe tự hành"], ["predict", "/prɪˈdɪkt/", "dự đoán"]],
      meo: "Nhấn mạnh “tuy còn hạn chế” – làm tiền đề cho hoạt động kiểm chứng kết quả AI ở slide sau."
    },

    /* ===== 7. Tích hợp AI: kiểm chứng AI ===== */
    {
      hd: { vi: "Hoạt động 1 · Tích hợp AI", en: "Activity 1 · Using AI" },
      tieu: { vi: "Em là người “chấm điểm” AI", en: "You are the AI's examiner" },
      phut: 7,
      khoi: [
        { p: { vi: "Nhiệm vụ: dùng công cụ AI (Gemini, ChatGPT…) tìm **3 ví dụ** về thiết bị thông minh trong **nông nghiệp** hoặc **y tế**, rồi kiểm chứng bằng kiến thức vừa học.", en: "Task: use an AI tool (Gemini, ChatGPT…) to find **3 examples** of smart devices in **farming** or **health care**, then check them with what you have learned." } },
        { ma: "Câu lệnh mẫu (prompt):\nHãy liệt kê 3 thiết bị thông minh dùng trong nông nghiệp.\nVới mỗi thiết bị, nêu nó hoạt động tự chủ thế nào\nvà kết nối với thiết bị khác ra sao.\n\nSample prompt:\nList 3 smart devices used in farming. For each device, explain\nhow it works on its own and how it connects to other devices." },
        { bang: {
          dau: [{ vi: "Bước", en: "Step" }, { vi: "Em làm gì", en: "What you do" }],
          hang: [
            [{ vi: "1", en: "1" }, { vi: "Nhập câu lệnh, chép kết quả ra nháp.", en: "Type the prompt and copy the answer into your draft." }],
            [{ vi: "2", en: "2" }, { vi: "Gạch chân đặc điểm “tự chủ” và “kết nối” AI mô tả.", en: "Underline the “works on its own” and “connects” features." }],
            [{ vi: "3", en: "3" }, { vi: "Đối chiếu định nghĩa SGK: ví dụ nào đúng, ví dụ nào sai?", en: "Compare with the textbook definition: which examples are right or wrong?" }],
            [{ vi: "4", en: "4" }, { vi: "Báo cáo lỗi sai của AI (nếu có) và sửa lại.", en: "Report the AI's mistakes (if any) and correct them." }]
          ]
        } },
        { ghiNho: [
          { vi: "Không nhập thông tin cá nhân (họ tên, địa chỉ, số điện thoại, mật khẩu) vào công cụ AI.", en: "Never type personal information (name, address, phone number, passwords) into an AI tool." },
          { vi: "AI có thể “ảo giác” (hallucination): đưa ra ví dụ sai nhưng nghe rất thuyết phục. Luôn kiểm chứng!", en: "AI can “hallucinate”: it can give wrong examples that sound right. Always check!" }
        ] }
      ],
      giang: [
        ["Now you will use AI, but you are the examiner. You check the AI's answer.", "Bây giờ các em dùng AI, nhưng các em là người chấm điểm. Các em kiểm tra câu trả lời của AI."],
        ["Ask the AI for three smart devices in farming or in health care.", "Hỏi AI ba thiết bị thông minh trong nông nghiệp hoặc y tế."],
        ["Then use our two criteria: does it work on its own, and does it connect to other devices?", "Rồi dùng hai tiêu chí của chúng ta: nó có tự hoạt động không, và có kết nối với thiết bị khác không?"],
        ["AI can make mistakes. It may call an ordinary electronic device a smart device.", "AI có thể nhầm. Nó có thể gọi một thiết bị điện tử thông thường là thiết bị thông minh."]
      ],
      hoiGV: [
        ["Which example from the AI is correct? Why?", "Ví dụ nào AI đưa ra là đúng? Vì sao?", "For example, a soil moisture sensor that sends data to a phone and turns on the water by itself (ví dụ cảm biến độ ẩm đất gửi dữ liệu về điện thoại và tự bật tưới)."],
        ["Did the AI make a mistake? How did you correct it?", "AI có trả lời sai không? Em sửa lại thế nào?", "Free answer, e.g. an ordinary thermometer cannot connect, so it is not smart (tự do; ví dụ nhiệt kế thường không kết nối được nên không phải thiết bị thông minh)."],
        ["What information should you never type into an AI tool?", "Thông tin nào không bao giờ nhập vào công cụ AI?", "Personal information: name, address, passwords… (thông tin cá nhân)."]
      ],
      lenh: [
        ["Work in groups of four. One person types, one person writes.", "Làm theo nhóm bốn bạn. Một bạn gõ, một bạn ghi chép."],
        ["You have five minutes.", "Các em có năm phút."],
        ["Group one, please present your results.", "Mời nhóm một trình bày kết quả."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh gửi AI"], ["hallucination", "/həˌluːsɪˈneɪʃn/", "ảo giác (AI bịa thông tin)"], ["examiner", "/ɪɡˈzæmɪnə(r)/", "người chấm"], ["criterion (pl. criteria)", "/kraɪˈtɪəriən/", "tiêu chí"], ["farming", "/ˈfɑːmɪŋ/", "nông nghiệp"], ["health care", "/ˈhelθ keə(r)/", "y tế, chăm sóc sức khoẻ"]],
      meo: "Tích hợp theo KHBD: NLS 6.1 (Ứng dụng trí tuệ nhân tạo – Bậc 3); AI: NLc (khai thác AI tạo sinh) và NLa (tư duy lấy con người làm trung tâm – kiểm chứng, tinh chỉnh kết quả). Sản phẩm: đoạn hội thoại với AI (câu lệnh + kết quả) kèm lời nhận xét đúng/sai của học sinh (viết tay hoặc ghi chú trên thiết bị). Tiêu chí đánh giá: dùng được AI tìm thông tin; chỉ ra được đặc điểm tự chủ/kết nối; không tin mù quáng vào kết quả của máy. Nếu lớp không có Internet: GV chiếu sẵn một câu trả lời AI mẫu (có cài một ví dụ sai) để cả lớp cùng “chấm”."
    },

    /* ===== 8. Câu hỏi sau mục 1a ===== */
    {
      hd: { vi: "Câu hỏi", en: "Questions" },
      tieu: { vi: "Kiểm tra hiểu bài: cân, đồng hồ hay máy tính cầm tay?", en: "Check: a scale, a watch or a calculator?" },
      phut: 3,
      khoi: [
        { p: { vi: "Câu 1. Ba thiết bị: a) cân điện tử; b) đồng hồ kết nối với điện thoại; c) máy tính cầm tay.", en: "Question 1. Three devices: a) an electronic scale; b) a watch connected to a phone; c) a pocket calculator." } },
        { hoi: {
          cau: { vi: "Thiết bị nào là thiết bị thông minh?", en: "Which device is a smart device?" },
          chon: [{ vi: "a) Cân điện tử", en: "a) The electronic scale" }, { vi: "b) Đồng hồ kết nối với điện thoại", en: "b) The watch connected to a phone" }, { vi: "c) Máy tính cầm tay", en: "c) The pocket calculator" }, { vi: "Cả ba thiết bị", en: "All three devices" }],
          dung: 1,
          giai: { vi: "Đồng hồ hoạt động theo phần mềm cài sẵn và tự động kết nối không dây (bluetooth) với điện thoại để trao đổi dữ liệu. Cân điện tử và máy tính cầm tay chỉ làm việc khi người dùng thao tác, không kết nối được.", en: "The watch works with its own software and connects to the phone by Bluetooth to exchange data. The scale and the calculator only work when a person uses them, and they cannot connect." }
        } },
        { p: { vi: "Câu 2. Ngoài những thiết bị trên, nhà em có những thiết bị thông minh nào?", en: "Question 2. What other smart devices do you have at home?" } }
      ],
      giang: [
        ["Question one. Which device is smart: the scale, the watch or the calculator?", "Câu một. Thiết bị nào thông minh: cái cân, đồng hồ hay máy tính cầm tay?"],
        ["Question two. Tell me about the smart devices in your home.", "Câu hai. Kể cho thầy/cô về các thiết bị thông minh trong nhà em."]
      ],
      hoiGV: [
        ["Why is the watch a smart device?", "Vì sao đồng hồ là thiết bị thông minh?", "It works with its own software and connects to the phone by Bluetooth (nó chạy phần mềm cài sẵn và kết nối với điện thoại qua bluetooth)."],
        ["What smart devices do you have at home?", "Nhà em có những thiết bị thông minh nào?", "A smart TV, a smart speaker, a Wi-Fi camera, a robot vacuum cleaner, an air conditioner controlled by a phone app… (tivi, loa thông minh, camera wifi, robot hút bụi, điều hoà điều khiển bằng ứng dụng…)."]
      ],
      lenh: [["Put up your hand to answer.", "Giơ tay để trả lời."], ["Answer in a full sentence, please.", "Trả lời thành câu hoàn chỉnh nhé."]],
      tu: [["electronic scale", "/ɪˌlekˈtrɒnɪk skeɪl/", "cân điện tử"], ["calculator", "/ˈkælkjuleɪtə(r)/", "máy tính cầm tay"], ["exchange", "/ɪksˈtʃeɪndʒ/", "trao đổi"], ["robot vacuum cleaner", "/ˈrəʊbɒt ˈvækjuːm ˌkliːnə(r)/", "robot hút bụi"]],
      meo: "Hai câu hỏi ở Bước 4 của Hoạt động 1 trong KHBD (Hình 2.3 SGK: cân điện tử, đồng hồ kết nối điện thoại, máy tính cầm tay). Có thể dùng mẫu câu: “At home we have a smart TV. It connects to the Internet.”"
    },

    /* ===== 9. Mục 1b: CMCN 4.0 ===== */
    {
      hd: { vi: "1b) Cách mạng công nghiệp 4.0", en: "1b) Industry 4.0" },
      tieu: { vi: "Cuộc cách mạng công nghiệp lần thứ tư", en: "The Fourth Industrial Revolution" },
      phut: 3,
      khoi: [
        { hinh: "tin10-bai02/cmcn.svg", w: 820, h: 250, alt: "Bốn cuộc cách mạng công nghiệp: 1.0 máy hơi nước, 2.0 điện, 3.0 máy tính, 4.0 công nghệ số và thông minh",
          chu: { vi: "Các thời kì của cách mạng công nghiệp (minh hoạ)", en: "The industrial revolutions (illustration)" } },
        { p: { vi: "Cách mạng công nghiệp lần thứ tư (**cách mạng công nghiệp 4.0**) là cuộc cách mạng công nghiệp dựa trên **nền tảng công nghệ số** và tích hợp với các **công nghệ thông minh** để tạo ra quy trình và phương thức sản xuất mới.", en: "The Fourth Industrial Revolution (**Industry 4.0**) is based on **digital technology** and combined with **smart technologies** to create new processes and new ways of production." } }
      ],
      giang: [
        ["The world has gone through three industrial revolutions: steam power, electricity, and computers.", "Thế giới đã trải qua ba cuộc cách mạng công nghiệp: máy hơi nước, điện và máy tính."],
        ["Now we are in the Fourth Industrial Revolution, or Industry 4.0.", "Bây giờ chúng ta đang ở cuộc cách mạng công nghiệp lần thứ tư, gọi tắt là 4.0."],
        ["It is based on digital technology and smart technologies.", "Nó dựa trên nền tảng công nghệ số và các công nghệ thông minh."]
      ],
      hoiGV: [
        ["What is Industry 4.0 based on?", "Cách mạng công nghiệp 4.0 dựa trên nền tảng gì?", "Digital technology, combined with smart technologies (công nghệ số, tích hợp công nghệ thông minh)."],
        ["Which revolution brought electricity to factories?", "Cuộc cách mạng nào đưa điện vào nhà máy?", "The second one (lần thứ hai)."]
      ],
      tu: [["revolution", "/ˌrevəˈluːʃn/", "cuộc cách mạng"], ["steam power", "/ˈstiːm ˌpaʊə(r)/", "năng lượng hơi nước"], ["electricity", "/ɪˌlekˈtrɪsəti/", "điện"], ["digital technology", "/ˌdɪdʒɪtl tekˈnɒlədʒi/", "công nghệ số"], ["production", "/prəˈdʌkʃn/", "sản xuất"]],
      meo: "Hình tự vẽ thay cho Hình 2.2 SGK; mốc thời gian ghi khái quát (cuối thế kỉ 18, cuối thế kỉ 19, thế kỉ 20) – không yêu cầu học sinh nhớ năm. Trọng tâm là định nghĩa CMCN 4.0."
    },

    /* ===== 10. Các thành tựu áp dụng trong 4.0 ===== */
    {
      hd: { vi: "1b) Cách mạng công nghiệp 4.0", en: "1b) Industry 4.0" },
      tieu: { vi: "Bốn thành tựu công nghệ thông tin trong CMCN 4.0", en: "Four IT achievements in Industry 4.0" },
      phut: 3,
      khoi: [
        { bang: {
          dau: [{ vi: "Thành tựu", en: "Achievement" }, { vi: "Ý nghĩa", en: "What it means" }],
          hang: [
            [{ vi: "Trí tuệ nhân tạo (AI)", en: "Artificial intelligence (AI)" }, { vi: "Máy móc “bắt chước” một vài hành vi, cách tư duy của con người.", en: "Machines “imitate” some human behaviour and ways of thinking." }],
            [{ vi: "Internet vạn vật (IoT)", en: "Internet of Things (IoT)" }, { vi: "Kết nối các thiết bị thông minh để thu thập và xử lí thông tin tự động.", en: "Connecting smart devices to collect and process information automatically." }],
            [{ vi: "Điện toán đám mây", en: "Cloud computing" }, { vi: "Dùng tài nguyên tính toán, lưu trữ qua mạng.", en: "Using computing power and storage over the network." }],
            [{ vi: "Dữ liệu lớn (Big Data)", en: "Big data" }, { vi: "Xử lí, trong thời gian chấp nhận được, những khối dữ liệu cực lớn, không ngừng tăng và biến đổi.", en: "Processing huge amounts of data that keep growing and changing, in an acceptable time." }]
          ]
        } },
        { p: { vi: "Các thành tựu này làm mờ ranh giới giữa **thế giới thực** và **thế giới số** → hình thành **nền sản xuất thông minh**: sản phẩm làm ra trong thế giới thực, còn tính toán, thiết kế, tạo mẫu… thực hiện trên không gian số.", en: "These achievements blur the line between the **real world** and the **digital world** → **smart manufacturing**: products are made in the real world, but calculating, designing and making models happen in the digital world." } }
      ],
      giang: [
        ["Industry 4.0 uses four achievements of information technology: AI, the Internet of Things, cloud computing and big data.", "CMCN 4.0 áp dụng bốn thành tựu của công nghệ thông tin: AI, Internet vạn vật, điện toán đám mây và dữ liệu lớn."],
        ["The real world and the digital world come closer together.", "Thế giới thực và thế giới số ngày càng gần nhau."],
        ["We design and test a product on the computer first, then we make it in the factory. This is smart manufacturing.", "Ta thiết kế và thử nghiệm sản phẩm trên máy tính trước, rồi mới sản xuất ở nhà máy. Đó là sản xuất thông minh."]
      ],
      hoiGV: [
        ["Name the four IT achievements in Industry 4.0.", "Kể tên bốn thành tựu công nghệ thông tin trong CMCN 4.0.", "AI, IoT, cloud computing, big data (trí tuệ nhân tạo, Internet vạn vật, điện toán đám mây, dữ liệu lớn)."],
        ["Do you use cloud storage? Give an example.", "Em có dùng lưu trữ đám mây không? Cho ví dụ.", "Yes, Google Drive or OneDrive (có, Google Drive, OneDrive…)."]
      ],
      lenh: [["Read the table with your partner.", "Đọc bảng cùng bạn bên cạnh."]],
      tu: [["Internet of Things (IoT)", "/ˈɪntənet əv ˈθɪŋz/", "Internet vạn vật"], ["cloud computing", "/ˈklaʊd kəmˌpjuːtɪŋ/", "điện toán đám mây"], ["big data", "/ˌbɪɡ ˈdeɪtə/", "dữ liệu lớn"], ["smart manufacturing", "/smɑːt ˌmænjuˈfæktʃərɪŋ/", "sản xuất thông minh"], ["blur", "/blɜː(r)/", "làm mờ"]],
      meo: "Bảng lấy theo trang bài học (mục 1b). Ví dụ gần gũi cho điện toán đám mây: lưu bài trên Google Drive, OneDrive; dữ liệu lớn: ứng dụng bản đồ dự báo tắc đường từ dữ liệu của rất nhiều điện thoại."
    },

    /* ===== 11. Ví dụ xe tự hành ===== */
    {
      hd: { vi: "1b) Ví dụ", en: "1b) Example" },
      tieu: { vi: "Xe tự hành: thế giới thực và thế giới số", en: "A self-driving car: the real world and the digital world" },
      phut: 2,
      khoi: [
        { hinh: "tin10-bai02/xe-tu-hanh.svg", w: 820, h: 300, alt: "Sơ đồ xe tự hành: cảm biến gửi dữ liệu, máy tính tính toán, gửi quyết định, xe thực hiện",
          chu: { vi: "Cảm biến thu dữ liệu → tính toán trong thế giới số → gửi quyết định → xe thực hiện trong thế giới thực", en: "Sensors collect data → computing in the digital world → the decision is sent → the car acts in the real world" } }
      ],
      giang: [
        ["A self-driving car has smart sensors. They collect data about traffic signs, other vehicles, the road and obstacles.", "Xe tự hành có các cảm biến thông minh. Chúng thu thập dữ liệu về biển báo, xe khác, đường đi và chướng ngại vật."],
        ["The computer calculates the best speed and direction in the digital world.", "Máy tính tính toán tốc độ và hướng đi tối ưu trong thế giới số."],
        ["Then it sends the decision, and the car carries it out in the real world.", "Sau đó nó gửi quyết định và xe thực hiện trong thế giới thực."]
      ],
      hoiGV: [
        ["What data do the sensors collect?", "Cảm biến thu thập những dữ liệu gì?", "Traffic signs, other vehicles, the road, obstacles (biển báo, phương tiện khác, đường đi, chướng ngại vật)."],
        ["Where does the car make its decision: in the real world or the digital world?", "Xe ra quyết định ở thế giới thực hay thế giới số?", "In the digital world (trong thế giới số)."]
      ],
      tu: [["obstacle", "/ˈɒbstəkl/", "chướng ngại vật"], ["traffic sign", "/ˈtræfɪk saɪn/", "biển báo giao thông"], ["direction", "/dəˈrekʃn/", "hướng đi"], ["decision", "/dɪˈsɪʒn/", "quyết định"]],
      meo: "Sơ đồ tự vẽ theo ví dụ xe tự hành ở mục 1b. Đây cũng là dẫn dắt cho bài Vận dụng 2 (xe tự hành và đạo đức AI)."
    },

    /* ===== 12. Kinh tế tri thức ===== */
    {
      hd: { vi: "1b) Kinh tế tri thức", en: "1b) The knowledge economy" },
      tieu: { vi: "Tri thức làm nên giá trị sản phẩm", en: "Knowledge gives products their value" },
      phut: 2,
      khoi: [
        { p: { vi: "Ngày nay, **tri thức** – yếu tố trí tuệ của con người – chiếm tỉ trọng ngày càng lớn trong giá trị của sản phẩm và dịch vụ.", en: "Today **knowledge** – human intelligence – makes up a bigger and bigger part of the value of products and services." } },
        { ds: [
          { vi: "Ví dụ: trong giá thành một chiếc điện thoại thông minh, nguyên vật liệu và nhân công chỉ chiếm **chưa đến một nửa**.", en: "Example: in the cost of a smartphone, materials and workers are **less than half**." },
          { vi: "Phần còn lại là chi phí thiết kế, làm phần mềm, mua bản quyền công nghệ – đó là **giá trị của tri thức**.", en: "The rest is for design, software and technology licences – this is **the value of knowledge**." }
        ] },
        { ghiNho: [
          { vi: "**Nền kinh tế tri thức** chủ yếu dựa vào tri thức, trên cơ sở phát triển khoa học và công nghệ cao, lấy tri thức làm động lực tăng trưởng. CMCN 4.0 đã thúc đẩy mạnh mẽ nền kinh tế tri thức.", en: "A **knowledge economy** is mainly based on knowledge, science and high technology; knowledge drives its growth. Industry 4.0 has strongly boosted the knowledge economy." }
        ] }
      ],
      giang: [
        ["Why is a smartphone expensive? Not because of the metal and glass.", "Vì sao điện thoại thông minh đắt? Không phải vì kim loại và kính."],
        ["Materials and workers are less than half of the cost. Most of the cost is design, software and licences.", "Nguyên vật liệu và nhân công chưa đến một nửa giá thành. Phần lớn là thiết kế, phần mềm và bản quyền."],
        ["That is the value of knowledge. Industry 4.0 has boosted the knowledge economy.", "Đó là giá trị của tri thức. CMCN 4.0 đã thúc đẩy mạnh mẽ nền kinh tế tri thức."]
      ],
      hoiGV: [
        ["In a smartphone, what costs more: materials or knowledge?", "Trong một chiếc điện thoại, phần nào đắt hơn: nguyên vật liệu hay tri thức?", "Knowledge: design, software, licences (tri thức: thiết kế, phần mềm, bản quyền)."]
      ],
      tu: [["knowledge economy", "/ˈnɒlɪdʒ ɪˈkɒnəmi/", "nền kinh tế tri thức"], ["value", "/ˈvæljuː/", "giá trị"], ["material", "/məˈtɪəriəl/", "nguyên vật liệu"], ["licence", "/ˈlaɪsns/", "giấy phép, bản quyền"], ["boost", "/buːst/", "thúc đẩy"]],
      meo: "KHBD chỉ nêu ý “CMCN 4.0 đã thúc đẩy mạnh mẽ nền kinh tế tri thức”; ví dụ giá thành điện thoại lấy từ trang bài học. Có thể liên hệ: học tốt hôm nay là đầu tư cho “tri thức” của bản thân."
    },

    /* ===== 13. IoT và vai trò của thiết bị thông minh ===== */
    {
      hd: { vi: "1b) Internet vạn vật", en: "1b) The Internet of Things" },
      tieu: { vi: "IoT và vai trò chủ chốt của thiết bị thông minh", en: "IoT and the key role of smart devices" },
      phut: 3,
      khoi: [
        { hinh: "tin10-bai02/iot.svg", w: 800, h: 340, alt: "Sơ đồ IoT: camera, điện thoại, đồng hồ, cảm biến thời tiết, robot, xe tự hành cùng kết nối Internet",
          chu: { vi: "IoT: giám sát giao thông, cảnh báo thiên tai, lái xe tự động, điều khiển sản xuất trong nhà máy…", en: "IoT: traffic monitoring, disaster warnings, self-driving, controlling production in factories…" } },
        { ghiNho: [
          { vi: "Thiết bị thông minh là thiết bị điện tử có thể **hoạt động tự chủ** không cần sự can thiệp của con người, **tự thích ứng** với hoàn cảnh và có khả năng **kết nối** với các thiết bị khác để trao đổi dữ liệu.", en: "A smart device is an electronic device that can **work on its own** without people, **adapt** to the situation, and **connect** to other devices to exchange data." },
          { vi: "Thiết bị thông minh đóng vai trò **chủ chốt** trong các hệ thống IoT – một nội dung cơ bản của CMCN 4.0.", en: "Smart devices play a **key role** in IoT systems – a basic part of Industry 4.0." }
        ] }
      ],
      giang: [
        ["IoT means connecting smart devices together to collect and process information automatically, in real time, over a wide area.", "IoT là kết nối các thiết bị thông minh với nhau để thu thập và xử lí thông tin tự động, tức thời, trên diện rộng."],
        ["We use IoT for traffic monitoring, disaster warnings, self-driving cars and factories.", "IoT được dùng để giám sát giao thông, cảnh báo thiên tai, lái xe tự động và trong nhà máy."],
        ["Smart devices are the key parts of IoT. So they play a key role in Industry 4.0.", "Thiết bị thông minh là thành phần chủ chốt của IoT. Vì vậy chúng đóng vai trò chủ chốt trong CMCN 4.0."]
      ],
      hoiGV: [
        ["What is IoT?", "IoT là gì?", "Connecting smart devices to collect and process information automatically (kết nối các thiết bị thông minh để thu thập, xử lí thông tin tự động)."],
        ["What are the three features of a smart device in the box?", "Ba đặc điểm của thiết bị thông minh trong khung ghi nhớ là gì?", "It works on its own, it adapts to the situation, it connects to other devices (tự chủ, tự thích ứng, kết nối)."]
      ],
      lenh: [["Read the box aloud together.", "Cả lớp cùng đọc to khung ghi nhớ."], ["Copy the box into your notebook.", "Chép khung ghi nhớ vào vở."]],
      tu: [["adapt", "/əˈdæpt/", "thích ứng"], ["in real time", "/ɪn ˈrɪəl taɪm/", "tức thời"], ["disaster warning", "/dɪˈzɑːstə ˌwɔːnɪŋ/", "cảnh báo thiên tai"], ["key role", "/ˌkiː ˈrəʊl/", "vai trò chủ chốt"], ["monitoring", "/ˈmɒnɪtərɪŋ/", "giám sát"]],
      meo: "Khung ghi nhớ của mục 1 (theo KHBD). Lưu ý: IoT là kết nối các thiết bị thông minh với nhau, không chỉ kết nối các máy tính. Kết thúc tiết 1 ở đây nếu thiếu thời gian (slide kiểm tra nhanh sau có thể dùng mở đầu tiết 2)."
    },

    /* ---- Thêm: kiểm tra nhanh phần 1 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Kiểm tra nhanh phần 1", en: "Quick check: part 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Vì sao đồng hồ lịch vạn niên KHÔNG phải là thiết bị thông minh?", en: "Why is a calendar clock NOT a smart device?" },
          chon: [{ vi: "Vì nó không có màn hình", en: "Because it has no screen" }, { vi: "Vì nó không chạy bằng điện", en: "Because it does not use electricity" }, { vi: "Vì nó không có khả năng kết nối với thiết bị khác", en: "Because it cannot connect to other devices" }, { vi: "Vì nó quá đắt", en: "Because it is too expensive" }],
          dung: 2,
          giai: { vi: "Đồng hồ lịch vạn niên có màn hình LED, chạy bằng điện nhưng không kết nối được để trao đổi dữ liệu.", en: "It has an LED screen and uses electricity, but it cannot connect to exchange data." }
        } },
        { hoi: {
          cau: { vi: "Thành phần chủ chốt của các hệ thống IoT là:", en: "The key parts of IoT systems are:" },
          chon: [{ vi: "Thiết bị thông minh", en: "Smart devices" }, { vi: "Máy in", en: "Printers" }, { vi: "Đĩa CD", en: "CDs" }, { vi: "Máy ảnh phim", en: "Film cameras" }],
          dung: 0,
          giai: { vi: "Thiết bị thông minh đóng vai trò chủ chốt trong IoT.", en: "Smart devices play the key role in IoT." }
        } }
      ],
      giang: [["Let's check part one. Choose the correct answer.", "Cùng kiểm tra phần một. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]],
      meo: "Có thể dùng làm phần kiểm tra bài cũ đầu tiết 2."
    },

    /* ===== 14. Phần 2: các thành tựu – Hoạt động 2 ===== */
    {
      hd: { vi: "Phần 2 · Các thành tựu của tin học", en: "Part 2 · Achievements of informatics" },
      tieu: { vi: "Hoạt động 2: Nếu không có máy tính và thiết bị thông minh?", en: "Activity 2: What if there were no computers or smart devices?" },
      phut: 4,
      khoi: [
        { p: { vi: "Các thành tựu của tin học được nhìn nhận trên **hai phương diện**:", en: "We look at the achievements of informatics in **two ways**:" } },
        { ds: [
          { vi: "Các thành tựu về **ứng dụng** (tin học đóng góp gì cho xã hội).", en: "Achievements in **applications** (what informatics does for society)." },
          { vi: "Các thành tựu liên quan đến **sự phát triển của chính ngành Tin học**.", en: "Achievements in **the development of informatics itself**." }
        ], so: true },
        { p: { vi: "**Thảo luận:** Cuộc sống sẽ thay đổi như thế nào nếu không có máy tính và các thiết bị thông minh? Nêu ví dụ thực tế.", en: "**Discuss:** How would life change without computers and smart devices? Give real examples." } }
      ],
      giang: [
        ["Imagine one day with no computers, no smartphones and no Internet.", "Hãy tưởng tượng một ngày không có máy tính, không có điện thoại thông minh, không có Internet."],
        ["How would you study? How would your parents work or send money?", "Em sẽ học thế nào? Bố mẹ em sẽ làm việc hay chuyển tiền thế nào?"],
        ["We look at the achievements of informatics in two ways: applications, and the development of informatics itself.", "Ta xem xét thành tựu của tin học trên hai phương diện: ứng dụng, và sự phát triển của chính ngành tin học."]
      ],
      hoiGV: [
        ["How would life change without computers and smart devices?", "Cuộc sống thay đổi thế nào nếu không có máy tính và thiết bị thông minh?", "No online learning, online shopping or e-banking; we would calculate, store and search by hand, slowly and with mistakes (không học, mua hàng, ngân hàng trực tuyến; tính toán, lưu trữ, tìm kiếm thủ công, chậm, dễ sai)."]
      ],
      lenh: [["Work in groups. Write three ideas on your board.", "Làm theo nhóm. Viết ba ý lên bảng nhóm."], ["You have three minutes.", "Các em có ba phút."]],
      tu: [["application", "/ˌæplɪˈkeɪʃn/", "ứng dụng"], ["development", "/dɪˈveləpmənt/", "sự phát triển"], ["imagine", "/ɪˈmædʒɪn/", "tưởng tượng"], ["e-banking", "/ˈiː ˌbæŋkɪŋ/", "ngân hàng điện tử"]],
      meo: "Bước 1 của Hoạt động 2 trong KHBD. Có thể chia lớp: nhóm 1–2 nghĩ về học tập, nhóm 3–4 nghĩ về công việc, mua bán, giao tiếp."
    },

    /* ===== 15. 2a: Đóng góp (1) ===== */
    {
      hd: { vi: "2a) Đóng góp của tin học với xã hội", en: "2a) What informatics does for society" },
      tieu: { vi: "Quản lí, tự động hoá, bài toán khoa học kĩ thuật", en: "Management, automation, science and engineering" },
      phut: 4,
      khoi: [
        { bang: {
          dau: [{ vi: "Lĩnh vực", en: "Field" }, { vi: "Tin học giúp gì", en: "How informatics helps" }],
          hang: [
            [{ vi: "**Quản lí**", en: "**Management**" }, { vi: "Trường học quản lí học tập; ngân hàng quản lí tài khoản, giao dịch; doanh nghiệp quản lí sản xuất, bán hàng, kế toán → nhanh, chính xác, hiệu quả, tiện lợi, tiết kiệm chi phí.", en: "Schools manage students' results; banks manage accounts; companies manage production, sales and accounting → fast, accurate, efficient, convenient and cheaper." }],
            [{ vi: "**Tự động hoá**", en: "**Automation**" }, { vi: "Nhờ máy tính, tự động hoá đã thay đổi căn bản. Robot làm việc chính xác, kể cả ở nơi nguy hiểm (nhà máy điện hạt nhân, dưới nước).", en: "Computers have changed automation completely. Robots work accurately, even in dangerous places (nuclear power plants, under water)." }],
            [{ vi: "**Bài toán khoa học kĩ thuật**", en: "**Science and engineering problems**" }, { vi: "Tính toán, mô phỏng, kiểm nghiệm trong nghiên cứu, thiết kế công trình, dự báo thời tiết, giải mã gen, bản đồ số…", en: "Calculating, simulating and testing in research, designing buildings, weather forecasts, reading genes, digital maps…" }]
          ]
        } }
      ],
      giang: [
        ["Informatics is used in every field. Let's look at five common fields.", "Tin học được ứng dụng trong mọi lĩnh vực. Ta xem năm lĩnh vực phổ biến."],
        ["First, management. Our school uses software to manage students' marks.", "Thứ nhất, quản lí. Trường ta dùng phần mềm để quản lí điểm của học sinh."],
        ["Second, automation. Robots can work in dangerous places instead of people.", "Thứ hai, tự động hoá. Robot có thể làm việc ở nơi nguy hiểm thay con người."],
        ["Third, science and engineering. Computers help with weather forecasts and digital maps.", "Thứ ba, khoa học kĩ thuật. Máy tính giúp dự báo thời tiết và làm bản đồ số."]
      ],
      hoiGV: [
        ["Give an example of management software at our school.", "Cho ví dụ phần mềm quản lí ở trường ta.", "Software to manage students' marks and timetables (phần mềm quản lí điểm, thời khoá biểu)."],
        ["Why do we use robots in nuclear power plants?", "Vì sao dùng robot trong nhà máy điện hạt nhân?", "Because it is dangerous for people (vì nơi đó nguy hiểm cho con người)."]
      ],
      tu: [["management", "/ˈmænɪdʒmənt/", "quản lí"], ["automation", "/ˌɔːtəˈmeɪʃn/", "tự động hoá"], ["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["weather forecast", "/ˈweðə ˌfɔːkɑːst/", "dự báo thời tiết"], ["accurate", "/ˈækjərət/", "chính xác"], ["efficient", "/ɪˈfɪʃnt/", "hiệu quả"]],
      meo: "Liên hệ thực tế ở trường: phần mềm quản lí điểm, sổ liên lạc điện tử; ở địa phương: dự báo thời tiết, bão cho ngư dân."
    },

    /* ===== 16. 2a: Đóng góp (2) ===== */
    {
      hd: { vi: "2a) Đóng góp của tin học với xã hội", en: "2a) What informatics does for society" },
      tieu: { vi: "Thay đổi cách làm việc và giao tiếp cộng đồng", en: "New ways of working and communicating" },
      phut: 3,
      khoi: [
        { bang: {
          dau: [{ vi: "Lĩnh vực", en: "Field" }, { vi: "Tin học giúp gì", en: "How informatics helps" }],
          hang: [
            [{ vi: "**Thay đổi cách thức làm việc của nhiều ngành nghề**", en: "**Changing the way many jobs are done**" }, { vi: "Nhiều việc làm trực tuyến: dạy học, mua hàng. Tin học văn phòng tăng chất lượng, hiệu quả hành chính. Sắp chữ in được thay bằng chế bản trên máy tính; chụp ảnh phim được thay bằng chụp ảnh số.", en: "Many jobs are done online: teaching, shopping. Office software makes office work better and faster. Typesetting is replaced by desktop publishing; film photos are replaced by digital photos." }],
            [{ vi: "**Giao tiếp cộng đồng**", en: "**Community communication**" }, { vi: "Trao đổi thông tin nhanh, hiệu quả qua thư điện tử, diễn đàn, mạng xã hội (YouTube, Facebook, Zalo…).", en: "Sharing information quickly and well through email, forums and social networks (YouTube, Facebook, Zalo…)." }]
          ]
        } },
        { ghiNho: [
          { vi: "Năm lĩnh vực ứng dụng phổ biến: quản lí; tự động hoá; giải quyết bài toán khoa học kĩ thuật; thay đổi cách thức làm việc của nhiều ngành nghề; giao tiếp cộng đồng.", en: "Five common fields: management; automation; science and engineering problems; changing the way many jobs are done; community communication." }
        ] }
      ],
      giang: [
        ["Fourth, informatics changes the way people work. Teachers can teach online, and people can shop online.", "Thứ tư, tin học thay đổi cách con người làm việc. Thầy cô dạy trực tuyến, mọi người mua hàng trực tuyến."],
        ["Some jobs have changed completely. Film cameras became digital cameras.", "Một số nghề thay đổi hoàn toàn. Máy ảnh phim được thay bằng máy ảnh số."],
        ["Fifth, communication. We use email and social networks to share information quickly.", "Thứ năm, giao tiếp. Ta dùng thư điện tử và mạng xã hội để chia sẻ thông tin nhanh chóng."]
      ],
      hoiGV: [
        ["Name the five fields where informatics is used most.", "Kể năm lĩnh vực ứng dụng phổ biến nhất của tin học.", "Management, automation, science and engineering, ways of working, communication (quản lí, tự động hoá, khoa học kĩ thuật, cách làm việc, giao tiếp)."],
        ["Which social network do you use to talk with your class?", "Em dùng mạng xã hội nào để trao đổi với lớp?", "Zalo, Messenger… (Zalo, Messenger…)."]
      ],
      tu: [["online", "/ˌɒnˈlaɪn/", "trực tuyến"], ["office software", "/ˈɒfɪs ˌsɒftweə(r)/", "phần mềm tin học văn phòng"], ["desktop publishing", "/ˌdesktɒp ˈpʌblɪʃɪŋ/", "chế bản trên máy tính"], ["social network", "/ˌsəʊʃl ˈnetwɜːk/", "mạng xã hội"], ["forum", "/ˈfɔːrəm/", "diễn đàn"]],
      meo: "Có thể nhắc nhẹ: mạng xã hội tiện lợi nhưng cần ứng xử văn minh (sẽ học kĩ ở Bài 11)."
    },

    /* ===== 17. Câu hỏi sau mục 2a ===== */
    {
      hd: { vi: "Câu hỏi", en: "Questions" },
      tieu: { vi: "Tin học và em", en: "Informatics and you" },
      phut: 3,
      khoi: [
        { ds: [
          { vi: "Câu 1. Tin học đã giúp gì cho em trong học tập?", en: "Question 1. How has informatics helped you with your studies?" },
          { vi: "Câu 2. Em hãy cho ví dụ về một số ứng dụng trực tuyến.", en: "Question 2. Give some examples of online applications." }
        ] },
        { p: { vi: "Mẫu câu: “Informatics helps me … · I often use … to …”", en: "Useful language: “Informatics helps me … · I often use … to …”" } }
      ],
      giang: [
        ["Think about your own life. How does informatics help you study?", "Nghĩ về cuộc sống của chính em. Tin học giúp em học tập thế nào?"],
        ["You can say: Informatics helps me look up new words.", "Em có thể nói: Tin học giúp em tra từ mới."]
      ],
      hoiGV: [
        ["How has informatics helped you with your studies?", "Tin học đã giúp gì cho em trong học tập?", "I look up documents and dictionaries online, watch video lessons, do online tests, make presentations, and talk with teachers and friends in study groups (tra cứu tài liệu, từ điển; xem video bài giảng; làm bài trắc nghiệm; làm bài trình chiếu; trao đổi qua nhóm học tập)."],
        ["Give some examples of online applications.", "Cho ví dụ một số ứng dụng trực tuyến.", "Online meetings (Google Meet, Zoom), online shopping, e-banking, online public services, booking tickets or doctor's appointments, email (học, họp trực tuyến; mua hàng; ngân hàng điện tử; dịch vụ công; đặt vé, đặt lịch khám; thư điện tử)."]
      ],
      lenh: [["Talk to your partner first.", "Trao đổi với bạn bên cạnh trước."], ["Say one sentence in English.", "Nói một câu bằng tiếng Anh."]],
      tu: [["look up", "/ˌlʊk ˈʌp/", "tra cứu"], ["dictionary", "/ˈdɪkʃənri/", "từ điển"], ["presentation", "/ˌpreznˈteɪʃn/", "bài trình chiếu"], ["public service", "/ˌpʌblɪk ˈsɜːvɪs/", "dịch vụ công"]],
      meo: "Hai câu hỏi ở cuối Hoạt động 2 trong KHBD. Khuyến khích mỗi em nói một câu bằng tiếng Anh theo mẫu, cộng điểm thi đua +2 ở ô “📣 Chiếu lên”."
    },

    /* ===== 18. 2b: Hệ điều hành ===== */
    {
      hd: { vi: "2b) Thành tựu phát triển của Tin học", en: "2b) Achievements in informatics" },
      tieu: { vi: "Hệ điều hành", en: "Operating systems" },
      phut: 3,
      khoi: [
        { p: { vi: "Phần cứng phát triển mạnh mẽ giúp tin học phát triển vượt bậc. Hệ điều hành **OS/360** (1964) trên dòng máy IBM/360 là hệ điều hành đầu tiên đưa ra hầu hết các nguyên lí của hệ điều hành hiện đại.", en: "Fast-growing hardware has helped informatics develop greatly. **OS/360** (1964), on IBM/360 computers, was the first operating system with most of the ideas of modern operating systems." } },
        { p: { vi: "Hệ điều hành quản lí thông tin, phần cứng, các tiến trình xử lí của máy tính và cung cấp **giao diện** làm việc với người dùng.", en: "An operating system manages information, hardware and the computer's processes, and gives users an **interface** to work with." } },
        { bang: {
          dau: [{ vi: "Dòng máy / thiết bị", en: "Computer / device" }, { vi: "Hệ điều hành", en: "Operating system" }],
          hang: [
            [{ vi: "Máy PC", en: "PC" }, { vi: "DOS, Windows", en: "DOS, Windows" }],
            [{ vi: "Máy Mac", en: "Mac" }, { vi: "macOS", en: "macOS" }],
            [{ vi: "Thiết bị di động", en: "Mobile devices" }, { vi: "Android, iOS", en: "Android, iOS" }],
            [{ vi: "Máy tính lớn", en: "Mainframe computers" }, { vi: "UNIX", en: "UNIX" }]
          ]
        } }
      ],
      giang: [
        ["Now, part 2b: achievements in the development of informatics.", "Bây giờ là mục 2b: các thành tựu phát triển của ngành tin học."],
        ["The first one is the operating system. It manages the hardware and gives us an interface.", "Thành tựu đầu tiên là hệ điều hành. Nó quản lí phần cứng và cung cấp giao diện cho ta."],
        ["Your phone runs Android or iOS. Most PCs run Windows.", "Điện thoại của các em chạy Android hoặc iOS. Đa số máy PC chạy Windows."]
      ],
      hoiGV: [
        ["What operating system does your phone use?", "Điện thoại của em dùng hệ điều hành gì?", "Android or iOS (Android hoặc iOS)."],
        ["What does an operating system do?", "Hệ điều hành làm gì?", "It manages information, hardware and processes, and gives users an interface (quản lí thông tin, phần cứng, tiến trình; cung cấp giao diện)."]
      ],
      tu: [["operating system", "/ˈɒpəreɪtɪŋ ˌsɪstəm/", "hệ điều hành"], ["hardware", "/ˈhɑːdweə(r)/", "phần cứng"], ["interface", "/ˈɪntəfeɪs/", "giao diện"], ["process", "/ˈprəʊses/", "tiến trình"], ["mainframe", "/ˈmeɪnfreɪm/", "máy tính lớn"]],
      meo: "Không yêu cầu học sinh thuộc tên OS/360; chỉ cần biết vai trò của hệ điều hành và kể được hệ điều hành trên máy mình dùng."
    },

    /* ===== 19. 2b: Mạng và Internet ===== */
    {
      hd: { vi: "2b) Thành tựu phát triển của Tin học", en: "2b) Achievements in informatics" },
      tieu: { vi: "Mạng máy tính và Internet", en: "Computer networks and the Internet" },
      phut: 3,
      khoi: [
        { ds: [
          { vi: "Mạng máy tính kết nối các máy tính và thiết bị thông minh để trao đổi dữ liệu, phục vụ nhiều người, nhiều thiết bị trên phạm vi rộng.", en: "Computer networks connect computers and smart devices to exchange data, for many people and many devices over a wide area." },
          { vi: "Thành tựu nổi bật: Internet kết nối toàn cầu nhờ bộ quy tắc trao đổi dữ liệu – **giao thức TCP/IP** – thiết lập năm **1983**.", en: "A great achievement: the Internet connects the whole world thanks to its rules for exchanging data – the **TCP/IP protocol** – set up in **1983**." },
          { vi: "**World Wide Web (WWW)** ra đời đầu những năm 1990 giúp truy cập Internet dễ dàng, phổ cập Internet.", en: "The **World Wide Web (WWW)**, invented in the early 1990s, made the Internet easy to use for everyone." },
          { vi: "Nhờ **máy tìm kiếm**, ta tìm thông tin nhanh chóng. Internet còn cho phép chia sẻ cả phần cứng và phần mềm.", en: "With **search engines** we find information quickly. The Internet also lets us share hardware and software." }
        ] }
      ],
      giang: [
        ["Computer networks let computers and smart devices exchange data.", "Mạng máy tính cho phép máy tính và thiết bị thông minh trao đổi dữ liệu."],
        ["In 1983, the TCP/IP protocol was set up. It is the set of rules that connects the whole Internet.", "Năm 1983, giao thức TCP/IP được thiết lập. Đó là bộ quy tắc kết nối toàn bộ Internet."],
        ["Then the World Wide Web and search engines made the Internet easy for everyone.", "Sau đó World Wide Web và máy tìm kiếm giúp mọi người dùng Internet dễ dàng."]
      ],
      hoiGV: [
        ["When was TCP/IP set up?", "Giao thức TCP/IP được thiết lập năm nào?", "In 1983 (năm 1983)."],
        ["Name a search engine you use.", "Kể tên một máy tìm kiếm em dùng.", "Google, Bing… (Google, Bing…)."]
      ],
      tu: [["network", "/ˈnetwɜːk/", "mạng"], ["protocol", "/ˈprəʊtəkɒl/", "giao thức"], ["World Wide Web", "/ˌwɜːld waɪd ˈweb/", "mạng toàn cầu WWW"], ["search engine", "/ˈsɜːtʃ ˌendʒɪn/", "máy tìm kiếm"], ["share", "/ʃeə(r)/", "chia sẻ"]],
      meo: "KHBD nêu TCP/IP năm 1983; phần WWW, máy tìm kiếm lấy từ trang bài học (bản đó ghi chú SGK ghi năm 1992 cho WWW). Trên slide ghi “đầu những năm 1990” cho an toàn."
    },

    /* ===== 20. 2b: Ngôn ngữ lập trình bậc cao, hệ QTCSDL ===== */
    {
      hd: { vi: "2b) Thành tựu phát triển của Tin học", en: "2b) Achievements in informatics" },
      tieu: { vi: "Ngôn ngữ lập trình bậc cao và hệ quản trị cơ sở dữ liệu", en: "High-level programming languages and database management systems" },
      phut: 4,
      khoi: [
        { cot: [
          [
            { p: { vi: "**Ngôn ngữ lập trình bậc cao**", en: "**High-level programming languages**" } },
            { ds: [
              { vi: "Thời kì đầu: viết bằng ngôn ngữ máy hoặc hợp ngữ, phụ thuộc từng loại máy, rất tỉ mỉ, khó kiểm soát.", en: "At first: programs were written in machine code or assembly language, for one type of computer only; very detailed and hard to control." },
              { vi: "Ngôn ngữ bậc cao: chỉ cần thể hiện thuật toán; **chương trình dịch** chuyển sang mã máy.", en: "High-level languages: you only write the algorithm; a **translator program** changes it into machine code." },
              { vi: "**FORTRAN** (1957) là ngôn ngữ bậc cao đầu tiên; sau đó có Cobol, C, Pascal, **Python**…", en: "**FORTRAN** (1957) was the first high-level language; then came Cobol, C, Pascal, **Python**…" }
            ] }
          ],
          [
            { p: { vi: "**Hệ quản trị cơ sở dữ liệu**", en: "**Database management systems (DBMS)**" } },
            { ds: [
              { vi: "Cung cấp công cụ tổ chức, cập nhật, truy cập dữ liệu, không phụ thuộc bài toán cụ thể.", en: "They give tools to organise, update and access data, for any kind of problem." },
              { vi: "Người lập trình chỉ tập trung vào nghiệp vụ → các ứng dụng quản lí phát triển mạnh.", en: "Programmers can focus on the business tasks → management applications have grown fast." },
              { vi: "Ra đời cuối những năm 1960; sau 1970 có hệ dùng dữ liệu dạng bảng: DB2, Microsoft SQL Server, Oracle, MySQL…", en: "The first ones came in the late 1960s; after 1970 came table-based systems: DB2, Microsoft SQL Server, Oracle, MySQL…" }
            ] }
          ]
        ] }
      ],
      giang: [
        ["A computer program must be written in a programming language.", "Chương trình máy tính phải được viết bằng một ngôn ngữ lập trình."],
        ["High-level languages let us write the algorithm. A translator program changes it into machine code.", "Ngôn ngữ bậc cao cho phép ta viết thuật toán. Chương trình dịch chuyển nó sang mã máy."],
        ["FORTRAN, in 1957, was the first one. This year you will learn Python.", "FORTRAN, năm 1957, là ngôn ngữ đầu tiên. Năm nay các em sẽ học Python."],
        ["Database management systems help us store and find data easily, for example in school management software.", "Hệ quản trị cơ sở dữ liệu giúp ta lưu trữ và tìm dữ liệu dễ dàng, ví dụ trong phần mềm quản lí trường học."]
      ],
      hoiGV: [
        ["What was the first high-level programming language?", "Ngôn ngữ lập trình bậc cao đầu tiên là gì?", "FORTRAN, in 1957 (FORTRAN, năm 1957)."],
        ["Which programming language will we learn in Grade 10?", "Lớp 10 chúng ta sẽ học ngôn ngữ lập trình nào?", "Python."],
        ["Name a database management system.", "Kể tên một hệ quản trị cơ sở dữ liệu.", "MySQL, Oracle, Microsoft SQL Server, DB2."]
      ],
      tu: [["programming language", "/ˈprəʊɡræmɪŋ ˌlæŋɡwɪdʒ/", "ngôn ngữ lập trình"], ["high-level", "/ˌhaɪ ˈlevl/", "bậc cao"], ["machine code", "/məˈʃiːn kəʊd/", "mã máy"], ["assembly language", "/əˈsembli ˌlæŋɡwɪdʒ/", "hợp ngữ"], ["algorithm", "/ˈælɡərɪðəm/", "thuật toán"], ["database management system", "/ˈdeɪtəbeɪs ˌmænɪdʒmənt ˈsɪstəm/", "hệ quản trị cơ sở dữ liệu"]],
      meo: "KHBD liệt kê FORTRAN, Cobol, C, Pascal, Python và DB2, MS/SQL, Oracle, MySQL; các mốc năm lấy từ trang bài học. Giới thiệu Python là ngôn ngữ học sinh sẽ học ở Chủ đề F."
    },

    /* ===== 21. Tổng hợp thành tựu ===== */
    {
      hd: { vi: "2b) Thành tựu phát triển của Tin học", en: "2b) Achievements in informatics" },
      tieu: { vi: "Các mốc thành tựu và kết luận", en: "Milestones and conclusion" },
      phut: 2,
      khoi: [
        { hinh: "tin10-bai02/moc-thoi-gian.svg", w: 840, h: 240, alt: "Trục thời gian: 1957 FORTRAN, 1964 OS/360, cuối thập niên 1960 hệ QTCSDL đầu tiên, sau 1970 hệ QTCSDL dạng bảng, 1983 TCP/IP, đầu thập niên 1990 World Wide Web",
          chu: { vi: "Một số mốc thành tựu của ngành Tin học", en: "Some milestones of informatics" } },
        { ghiNho: [
          { vi: "Trí tuệ nhân tạo, dữ liệu lớn,… là những thành tựu lớn của tin học, được ứng dụng trong nhiều lĩnh vực.", en: "Artificial intelligence, big data… are great achievements of informatics, used in many fields." },
          { vi: "Sự phát triển mạnh mẽ của phần cứng, phần mềm, hệ quản trị cơ sở dữ liệu… và sự bùng nổ của mạng máy tính, Internet là yếu tố quyết định để máy tính trở thành **một phần không thể thiếu** của xã hội hiện đại.", en: "The fast growth of hardware, software and database systems, and the boom of computer networks and the Internet, have made computers **an essential part** of modern society." }
        ] }
      ],
      giang: [
        ["Let's look at the timeline: FORTRAN in 1957, OS/360 in 1964, the first databases, TCP/IP in 1983, and the Web in the early 1990s.", "Cùng xem trục thời gian: FORTRAN năm 1957, OS/360 năm 1964, các hệ cơ sở dữ liệu đầu tiên, TCP/IP năm 1983 và Web đầu những năm 1990."],
        ["Today, AI and big data are also great achievements of informatics.", "Ngày nay, AI và dữ liệu lớn cũng là những thành tựu lớn của tin học."],
        ["Computers have become an essential part of modern society.", "Máy tính đã trở thành một phần không thể thiếu của xã hội hiện đại."]
      ],
      hoiGV: [
        ["Which came first: TCP/IP or FORTRAN?", "Cái nào ra đời trước: TCP/IP hay FORTRAN?", "FORTRAN (1957), then TCP/IP (1983)."],
        ["Why are computers an essential part of modern society?", "Vì sao máy tính là một phần không thể thiếu của xã hội hiện đại?", "Because hardware, software and the Internet have developed very fast (vì phần cứng, phần mềm, mạng và Internet phát triển mạnh mẽ)."]
      ],
      tu: [["milestone", "/ˈmaɪlstəʊn/", "mốc quan trọng"], ["timeline", "/ˈtaɪmlaɪn/", "trục thời gian"], ["essential", "/ɪˈsenʃl/", "không thể thiếu"], ["boom", "/buːm/", "sự bùng nổ"]],
      meo: "Khung kết luận của mục 2 theo KHBD. Trục thời gian tự vẽ giúp học sinh làm câu “ghép mốc thời gian” ở phần tự kiểm tra trên trang bài học."
    },

    /* ===== 22. Luyện tập ===== */
    {
      hd: { vi: "Luyện tập", en: "Practice" },
      tieu: { vi: "Luyện tập", en: "Practice" },
      phut: 6,
      khoi: [
        { ds: [
          { vi: "**Bài 1.** Thiết bị thông minh nào có thể nhận dạng được hình ảnh?", en: "**Exercise 1.** Which smart devices can recognise images?" },
          { vi: "**Bài 2.** Các phần mềm tin học văn phòng đã trở thành các phần mềm được dùng nhiều nhất. Em hãy nêu tác dụng của các phần mềm tin học văn phòng.", en: "**Exercise 2.** Office software is now the most used software. What is office software used for?" }
        ] },
        { hoi: {
          cau: { vi: "Phần mềm nào thường dùng để tính toán, thống kê và vẽ biểu đồ?", en: "Which software is usually used to calculate, make statistics and draw charts?" },
          chon: [{ vi: "Phần mềm soạn thảo văn bản", en: "A word processor" }, { vi: "Phần mềm bảng tính", en: "A spreadsheet" }, { vi: "Phần mềm trình chiếu", en: "Presentation software" }, { vi: "Trình duyệt web", en: "A web browser" }],
          dung: 1,
          giai: { vi: "Bảng tính (ví dụ Excel) dùng để tính toán, thống kê, vẽ biểu đồ.", en: "A spreadsheet (for example Excel) is used to calculate, make statistics and draw charts." }
        } }
      ],
      giang: [
        ["Let's practise. Exercise one: which smart devices can recognise images?", "Cùng luyện tập. Bài một: thiết bị thông minh nào nhận dạng được hình ảnh?"],
        ["Exercise two: what is office software used for? Think about word processors, spreadsheets and presentation software.", "Bài hai: phần mềm văn phòng dùng để làm gì? Hãy nghĩ về soạn thảo văn bản, bảng tính và trình chiếu."]
      ],
      hoiGV: [
        ["Which smart devices can recognise images?", "Thiết bị thông minh nào nhận dạng được hình ảnh?", "Smart cameras (faces, number plates), smartphones (face unlock, apps that read text or objects), self-driving cars (traffic signs, obstacles), robots (camera thông minh, điện thoại, xe tự hành, robot)."],
        ["What is office software used for?", "Phần mềm tin học văn phòng dùng để làm gì?", "Writing and formatting documents, calculating and making charts, giving presentations; documents are easy to store, edit, print and share, which saves time and money (soạn thảo; tính toán, biểu đồ; trình chiếu; lưu, sửa, in, chia sẻ dễ dàng → tiết kiệm thời gian, chi phí)."]
      ],
      lenh: [["Work in pairs and write your answers.", "Làm theo cặp và ghi câu trả lời."], ["Now swap your notebooks and check.", "Bây giờ đổi vở cho nhau và kiểm tra."]],
      tu: [["image recognition", "/ˈɪmɪdʒ ˌrekəɡˈnɪʃn/", "nhận dạng hình ảnh"], ["face unlock", "/ˈfeɪs ʌnˌlɒk/", "mở khoá bằng khuôn mặt"], ["word processor", "/ˈwɜːd ˌprəʊsesə(r)/", "phần mềm soạn thảo văn bản"], ["spreadsheet", "/ˈspredʃiːt/", "bảng tính"], ["number plate", "/ˈnʌmbə pleɪt/", "biển số xe"]],
      meo: "Hai bài luyện tập đúng như KHBD; câu trắc nghiệm về bảng tính là phần thêm để chốt Bài 2. Trước khi làm, cho học sinh nhắc lại kiến thức đã học (theo KHBD)."
    },

    /* ===== 23. Vận dụng 1 ===== */
    {
      hd: { vi: "Vận dụng (về nhà)", en: "Application (homework)" },
      tieu: { vi: "Vận dụng 1: Hệ thống camera giám sát giao thông", en: "Application 1: Smart traffic cameras" },
      phut: 2,
      khoi: [
        { p: { vi: "Các hệ thống giám sát giao thông nhờ camera thông minh đang được triển khai ở các thành phố. Hãy truy cập Internet, tìm hiểu cách kết nối các thiết bị thông minh trong các hệ thống đó. Nêu lợi ích của hệ thống.", en: "Smart traffic cameras are being used in many cities. Search the Internet: how are the smart devices in these systems connected? What are the benefits of the system?" } },
        { ds: [
          { vi: "Gợi ý tìm: camera đặt ở đâu? Gửi hình ảnh về đâu, qua mạng gì?", en: "Hints: Where are the cameras? Where do they send images, and through what network?" },
          { vi: "Phần mềm tự làm được gì (nhận dạng biển số, đếm xe, phát hiện vi phạm…)?", en: "What can the software do by itself (read number plates, count vehicles, find traffic violations…)?" }
        ] }
      ],
      giang: [
        ["Homework, application one: find out about smart traffic cameras in cities.", "Bài về nhà, vận dụng một: tìm hiểu hệ thống camera giao thông thông minh ở các thành phố."],
        ["How are the cameras connected? What are the benefits?", "Các camera kết nối với nhau thế nào? Hệ thống có lợi ích gì?"]
      ],
      hoiGV: [
        ["How are smart traffic cameras connected?", "Các camera giao thông thông minh được kết nối thế nào?", "Cameras at crossroads connect to each other and to a control centre through fibre-optic cables or mobile networks; software recognises number plates and finds violations and traffic jams (kết nối với trung tâm điều hành qua cáp quang, mạng di động; phần mềm nhận dạng biển số, phát hiện vi phạm, ùn tắc)."],
        ["What are the benefits of the system?", "Lợi ích của hệ thống là gì?", "Violations are found automatically, traffic lights are controlled in time, fewer traffic jams and accidents, fewer workers needed (phát hiện vi phạm tự động; điều khiển đèn, phân luồng kịp thời; giảm ùn tắc, tai nạn; tiết kiệm nhân lực)."]
      ],
      lenh: [["Do this at home and present it next lesson.", "Các em làm ở nhà và trình bày vào tiết sau."]],
      tu: [["traffic camera", "/ˈtræfɪk ˌkæmərə/", "camera giao thông"], ["control centre", "/kənˈtrəʊl ˌsentə(r)/", "trung tâm điều hành"], ["violation", "/ˌvaɪəˈleɪʃn/", "vi phạm"], ["benefit", "/ˈbenɪfɪt/", "lợi ích"], ["traffic jam", "/ˈtræfɪk dʒæm/", "ùn tắc giao thông"]],
      meo: "Theo KHBD là câu hỏi về nhà. Có thể gợi ý học sinh tìm hiểu hệ thống camera giám sát giao thông ở tỉnh/thành phố mình đang sống."
    },

    /* ===== 24. Vận dụng 2: xe tự hành + đạo đức AI ===== */
    {
      hd: { vi: "Vận dụng (về nhà) · Tích hợp đạo đức AI", en: "Application (homework) · AI ethics" },
      tieu: { vi: "Vận dụng 2: Xe tự hành – lợi ích và trách nhiệm", en: "Application 2: Self-driving cars – benefits and responsibility" },
      phut: 3,
      khoi: [
        { p: { vi: "Với xe tự hành, người dân không cần sở hữu xe riêng, chỉ cần đặt xe qua Internet. Hãy tìm hiểu lợi ích của xe tự hành giúp **hạn chế ô nhiễm, ùn tắc giao thông và giảm chi phí**.", en: "With self-driving cars, people do not need their own car; they just book a car on the Internet. Find out how self-driving cars help **reduce pollution, traffic jams and costs**." } },
        { p: { vi: "**Thêm câu hỏi đạo đức:** Nếu xe do AI điều khiển lấn làn gây tai nạn, ai phải chịu trách nhiệm: người lập trình, hãng xe hay người ngồi trên xe? Khi tai nạn không thể tránh, AI nên ưu tiên bảo vệ ai?", en: "**Ethics question:** If an AI-driven car changes lanes and causes an accident, who is responsible: the programmer, the car company or the passenger? If a crash cannot be avoided, who should the AI protect first?" } },
        { bang: {
          dau: [{ vi: "Bài làm cá nhân gồm 2 phần", en: "Your work has 2 parts" }, { vi: "Nội dung", en: "Content" }],
          hang: [
            [{ vi: "Phần 1", en: "Part 1" }, { vi: "Lợi ích của xe tự hành.", en: "The benefits of self-driving cars." }],
            [{ vi: "Phần 2", en: "Part 2" }, { vi: "Góc nhìn đạo đức, pháp lí: 1–2 rủi ro chưa có lời giải.", en: "Ethical and legal views: 1–2 risks with no clear answer yet." }]
          ]
        } }
      ],
      giang: [
        ["Self-driving cars are shared and run all day, so there are fewer cars on the road.", "Xe tự hành được dùng chung, chạy liên tục nên số xe trên đường ít đi."],
        ["But AI is not perfect. If an AI car causes an accident, who is responsible?", "Nhưng AI chưa hoàn hảo. Nếu xe AI gây tai nạn, ai phải chịu trách nhiệm?"],
        ["A digital citizen looks at technology from many sides: the benefits and the risks.", "Công dân số cần nhìn công nghệ từ nhiều phía: cả lợi ích và rủi ro."]
      ],
      hoiGV: [
        ["How do self-driving cars reduce pollution and traffic jams?", "Xe tự hành giúp giảm ô nhiễm và ùn tắc thế nào?", "Cars are shared, so there are fewer cars on the road; they choose the best speed and route, so they use less fuel; people do not pay to buy, park or repair a car (xe dùng chung nên ít xe hơn; tự chọn tốc độ, lộ trình tối ưu nên tiết kiệm nhiên liệu; không tốn tiền mua, gửi, bảo dưỡng xe)."],
        ["If an AI car causes an accident, who should be responsible?", "Nếu xe AI gây tai nạn, ai nên chịu trách nhiệm?", "There is no single answer: the programmer, the company and the user may all share responsibility; laws are still being made (chưa có câu trả lời duy nhất; trách nhiệm có thể chia cho người lập trình, hãng xe, người dùng; luật còn đang hoàn thiện)."]
      ],
      lenh: [["Search with these keywords: “ethics of self-driving cars”.", "Tìm với từ khoá: “vấn đề đạo đức của xe tự hành”."], ["Hand in your work as a Word file or in your notebook.", "Nộp bài bằng tệp Word hoặc ghi vào vở."]],
      tu: [["pollution", "/pəˈluːʃn/", "ô nhiễm"], ["ethics", "/ˈeθɪks/", "đạo đức"], ["responsible", "/rɪˈspɒnsəbl/", "chịu trách nhiệm"], ["legal", "/ˈliːɡl/", "pháp lí"], ["risk", "/rɪsk/", "rủi ro"], ["digital citizen", "/ˌdɪdʒɪtl ˈsɪtɪzn/", "công dân số"]],
      meo: "Tích hợp theo KHBD: NLS 1.2 (Đánh giá dữ liệu, thông tin và nội dung số – Bậc 3); AI: NLb (Đạo đức AI – phân tích tác động xã hội và rủi ro đạo đức). Sản phẩm: bài làm cá nhân hai phần (ghi vở hoặc nộp tệp Word). Tiêu chí: khai thác đúng trọng tâm, có năng lực nhìn nhận mặt trái của công nghệ. Lưu ý: tôn trọng sự an toàn của con người; công nghệ luôn đi kèm trách nhiệm xã hội. Không cần “chốt” một đáp án đúng cho câu hỏi đạo đức."
    },

    /* ---- Thêm: củng cố 1 – ghép thẻ ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["smart device", "thiết bị thông minh"],
            ["artificial intelligence", "trí tuệ nhân tạo"],
            ["Internet of Things", "Internet vạn vật"],
            ["cloud computing", "điện toán đám mây"],
            ["big data", "dữ liệu lớn"],
            ["operating system", "hệ điều hành"],
            ["protocol", "giao thức"],
            ["automation", "tự động hoá"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “IoT” stand for?", "“IoT” là viết tắt của cụm từ nào?", "Internet of Things (Internet vạn vật)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: củng cố 2 – đúng hay sai ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Củng cố: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ tay: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Everyone shows your answer: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Mọi thiết bị có màn hình số và chạy bằng điện đều là thiết bị thông minh.", en: "Every device with a digital screen that uses electricity is a smart device.", dung: false,
              giai: { vi: "Sai. Đồng hồ lịch vạn niên có màn hình LED nhưng không kết nối được.", en: "False. A calendar clock has an LED screen but cannot connect." } },
            { vi: "Camera kết nối Internet, chỉ ghi hình khi phát hiện chuyển động, là thiết bị thông minh.", en: "An Internet camera that records only when it detects movement is a smart device.", dung: true,
              giai: { vi: "Đúng. Nó hoạt động tự chủ và tự động truyền dữ liệu.", en: "True. It works on its own and sends data automatically." } },
            { vi: "IoT chỉ là việc kết nối các máy tính với nhau.", en: "IoT is only about connecting computers.", dung: false,
              giai: { vi: "Sai. IoT kết nối các thiết bị thông minh với nhau, không chỉ máy tính.", en: "False. IoT connects smart devices, not only computers." } },
            { vi: "Cách mạng công nghiệp 4.0 dựa trên nền tảng công nghệ số.", en: "Industry 4.0 is based on digital technology.", dung: true,
              giai: { vi: "Đúng, tích hợp với các công nghệ thông minh.", en: "True, combined with smart technologies." } },
            { vi: "Kết quả do AI đưa ra luôn đúng, không cần kiểm tra.", en: "AI answers are always right, so we do not need to check them.", dung: false,
              giai: { vi: "Sai. AI có thể “ảo giác”, đưa ra thông tin sai. Luôn kiểm chứng.", en: "False. AI can “hallucinate” and give wrong information. Always check." } },
            { vi: "Giao thức TCP/IP được thiết lập năm 1983.", en: "The TCP/IP protocol was set up in 1983.", dung: true,
              giai: { vi: "Đúng. Nhờ đó Internet kết nối toàn cầu.", en: "True. It lets the Internet connect the whole world." } },
            { vi: "Python là ngôn ngữ lập trình bậc cao đầu tiên.", en: "Python was the first high-level programming language.", dung: false,
              giai: { vi: "Sai. FORTRAN (1957) là ngôn ngữ bậc cao đầu tiên.", en: "False. FORTRAN (1957) was the first one." } },
            { vi: "Trong giá thành điện thoại thông minh, phần tri thức (thiết kế, phần mềm, bản quyền) chiếm hơn một nửa.", en: "In the cost of a smartphone, knowledge (design, software, licences) is more than half.", dung: true,
              giai: { vi: "Đúng. Nguyên vật liệu và nhân công chưa đến một nửa.", en: "True. Materials and workers are less than half." } }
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
      meo: "Cả lớp cùng chơi, bấm theo ý kiến số đông. Với câu sai, hỏi học sinh sửa lại cho đúng. Tùy thời gian, chọn 1 trong 2 trò củng cố."
    },

    /* ===== 25. Tổng kết ===== */
    {
      hd: { vi: "Củng cố", en: "Summary" },
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      phut: 3,
      khoi: [
        { ghiNho: [
          { vi: "Thiết bị thông minh: hoạt động tự chủ, tự thích ứng, kết nối để trao đổi dữ liệu; là thành phần chủ chốt của IoT trong CMCN 4.0.", en: "Smart devices work on their own, adapt, and connect to exchange data; they are the key parts of IoT in Industry 4.0." },
          { vi: "CMCN 4.0 dựa trên công nghệ số và công nghệ thông minh (AI, IoT, điện toán đám mây, dữ liệu lớn), thúc đẩy nền kinh tế tri thức.", en: "Industry 4.0 is based on digital and smart technologies (AI, IoT, cloud computing, big data) and boosts the knowledge economy." },
          { vi: "Tin học đóng góp cho quản lí, tự động hoá, khoa học kĩ thuật, cách làm việc và giao tiếp cộng đồng.", en: "Informatics helps management, automation, science and engineering, ways of working, and communication." },
          { vi: "Thành tựu của ngành: hệ điều hành, mạng và Internet, ngôn ngữ lập trình bậc cao, hệ quản trị cơ sở dữ liệu, AI, dữ liệu lớn.", en: "Achievements: operating systems, networks and the Internet, high-level languages, database systems, AI, big data." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Thiết bị nào sau đây là thiết bị thông minh?", en: "Exit ticket: which of these is a smart device?" },
          chon: [{ vi: "Máy tính cầm tay", en: "A pocket calculator" }, { vi: "Loa thông minh điều khiển bằng giọng nói qua wifi", en: "A smart speaker controlled by voice over Wi-Fi" }, { vi: "Đồng hồ lịch vạn niên", en: "A calendar clock" }, { vi: "Cân điện tử", en: "An electronic scale" }],
          dung: 1,
          giai: { vi: "Loa thông minh hoạt động tự chủ theo phần mềm và kết nối wifi để trao đổi dữ liệu.", en: "A smart speaker works on its own with its software and connects by Wi-Fi to exchange data." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1, 2; đọc trước Bài 3: Một số kiểu dữ liệu và dữ liệu văn bản.", en: "Homework: do Applications 1 and 2; read Lesson 3: Some data types and text data." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."],
        ["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What makes a device smart?", "Điều gì làm một thiết bị trở nên thông minh?", "It works on its own, adapts to the situation and connects to other devices (tự chủ, tự thích ứng, kết nối)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]],
      meo: "KHBD để trống mục “Hướng dẫn học sinh tự học”; dòng bài về nhà ở đây là gợi ý (Vận dụng 1, 2 và đọc trước Bài 3). Học sinh có thể làm thêm đề luyện tập Bài 2 trên trang Góc Lý Tin (nút “📝 Trắc nghiệm”)."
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
              "smart device",
              "/smɑːt dɪˈvaɪs/",
              "thiết bị thông minh"
            ],
            [
              "artificial intelligence (AI)",
              "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
              "trí tuệ nhân tạo"
            ],
            [
              "sensor",
              "/ˈsensə(r)/",
              "cảm biến"
            ],
            [
              "Internet of Things (IoT)",
              "/ˌɪntənet əv ˈθɪŋz/",
              "Internet vạn vật"
            ],
            [
              "Industry 4.0",
              "/ˈɪndəstri fɔː pɔɪnt ˈəʊ/",
              "cách mạng công nghiệp lần thứ tư"
            ],
            [
              "automation",
              "/ˌɔːtəˈmeɪʃn/",
              "tự động hoá"
            ],
            [
              "operating system",
              "/ˈɒpəreɪtɪŋ ˈsɪstəm/",
              "hệ điều hành"
            ],
            [
              "programming language",
              "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
              "ngôn ngữ lập trình"
            ],
            [
              "database",
              "/ˈdeɪtəbeɪs/",
              "cơ sở dữ liệu"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "smart device",
        "/smɑːt dɪˈvaɪs/",
        "thiết bị thông minh"
      ],
      [
        "artificial intelligence (AI)",
        "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
        "trí tuệ nhân tạo"
      ],
      [
        "sensor",
        "/ˈsensə(r)/",
        "cảm biến"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: smart device.",
        "Các em nghe và nhắc lại: smart device."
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
          "vi": "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này.",
          "en": "Computer, TV (or projector); this bilingual slideshow."
        },
        {
          "vi": "Một điện thoại thông minh, một đồng hồ thông minh (nếu có) và một máy tính bỏ túi để so sánh.",
          "en": "A smartphone, a smartwatch (if possible) and a calculator for comparison."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 2 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 2 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ và Worksheet 2 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “A smart device can …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk and Worksheet 2 in English. Beginner classes: Level 1 – only the word list and the frame “A smart device can …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "smart device",
          "am": "/smɑːt dɪˈvaɪs/",
          "nghia": "thiết bị thông minh",
          "cau": "A smart device can connect to other devices and work on its own."
        },
        {
          "tu": "artificial intelligence (AI)",
          "am": "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
          "nghia": "trí tuệ nhân tạo",
          "cau": "Artificial intelligence lets machines imitate some human abilities."
        },
        {
          "tu": "sensor",
          "am": "/ˈsensə(r)/",
          "nghia": "cảm biến",
          "cau": "A sensor detects movement, light or heat."
        },
        {
          "tu": "Internet of Things (IoT)",
          "am": "/ˌɪntənet əv ˈθɪŋz/",
          "nghia": "Internet vạn vật",
          "cau": "In the Internet of Things, devices send data to each other."
        },
        {
          "tu": "Industry 4.0",
          "am": "/ˈɪndəstri fɔː pɔɪnt ˈəʊ/",
          "nghia": "cách mạng công nghiệp lần thứ tư",
          "cau": "Industry 4.0 joins the real world and the digital world."
        },
        {
          "tu": "automation",
          "am": "/ˌɔːtəˈmeɪʃn/",
          "nghia": "tự động hoá",
          "cau": "Automation makes factories work faster."
        },
        {
          "tu": "operating system",
          "am": "/ˈɒpəreɪtɪŋ ˈsɪstəm/",
          "nghia": "hệ điều hành",
          "cau": "An operating system manages the hardware."
        },
        {
          "tu": "programming language",
          "am": "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
          "nghia": "ngôn ngữ lập trình",
          "cau": "Python is a high-level programming language."
        },
        {
          "tu": "database",
          "am": "/ˈdeɪtəbeɪs/",
          "nghia": "cơ sở dữ liệu",
          "cau": "A school keeps students' marks in a database."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả khả năng",
              "en": "Describing abilities"
            },
            "mau": [
              "A smart device can work on its own.",
              "A robot vacuum cleaner can detect obstacles."
            ]
          },
          {
            "chucNang": {
              "vi": "Phân loại",
              "en": "Classifying"
            },
            "mau": [
              "A calculator is not a smart device because it cannot connect or learn.",
              "A smartwatch is a smart device."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu vai trò",
              "en": "Talking about roles"
            },
            "mau": [
              "Informatics helps doctors find diseases earlier.",
              "Computers make weather forecasts more accurate."
            ]
          },
          {
            "chucNang": {
              "vi": "Giả định",
              "en": "Imagining"
            },
            "mau": [
              "If there were no computers, banks would work much more slowly.",
              "Without the Internet, we could not study online."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi giải ô chữ, khi làm “giám khảo” đánh giá câu trả lời của AI, khi tưởng tượng thế giới không có máy tính và khi chơi Ghép thẻ, Đúng/Sai.",
          "en": "Students use English when they solve the crossword, act as the AI's examiner, imagine a world without computers and play the matching and true/false games."
        }
      },
      "c4": {
        "content": {
          "vi": "Thiết bị thông minh; trí tuệ nhân tạo; Cách mạng công nghiệp 4.0, IoT; thành tựu của tin học: hệ điều hành, mạng, ngôn ngữ lập trình, cơ sở dữ liệu.",
          "en": "Smart devices; artificial intelligence; Industry 4.0 and IoT; achievements of informatics: operating systems, networks, programming languages, databases."
        },
        "communication": {
          "vi": "Dùng mẫu câu mô tả khả năng, phân loại, nêu vai trò, giả định; trình bày ngắn trong nhóm.",
          "en": "Use frames to describe abilities, classify, give roles and imagine; give short group talks."
        },
        "cognition": {
          "vi": "Phân loại thiết bị; đánh giá câu trả lời của AI theo tiêu chí; suy luận về lợi ích và rủi ro của xe tự lái.",
          "en": "Classify devices; judge AI answers against criteria; reason about the benefits and risks of self-driving cars."
        },
        "culture": {
          "vi": "Là công dân số có trách nhiệm; kiểm tra thông tin do AI tạo ra; tôn trọng luật giao thông và bản quyền.",
          "en": "Be a responsible digital citizen; check AI-generated information; respect traffic law and licences."
        }
      },
      "phieu": {
        "tomTat": [
          "A smart device is an electronic device that can work on its own, connect to other devices and exchange data; some can imitate human abilities with AI.",
          "Industry 4.0 joins the real world and the digital world. Key achievements: IoT, cloud computing, big data and smart manufacturing.",
          "In the knowledge economy, knowledge gives products most of their value.",
          "Informatics helps in management, automation, science, engineering, communication and daily life.",
          "Main achievements of informatics: operating systems, computer networks and the Internet, high-level programming languages and database management systems."
        ],
        "viDu": {
          "de": "Is a robot vacuum cleaner a smart device? Explain.",
          "buoc": [
            "Step 1 – Check: can it work on its own? Yes, it cleans without a person.",
            "Step 2 – Check: can it detect and connect? Yes, it detects obstacles and connects to a phone app.",
            "Step 3 – Conclusion: it is a smart device."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which device is a smart device?",
            "chon": [
              "a calculator",
              "a mechanical watch",
              "a smartwatch",
              "an electronic scale"
            ],
            "dung": 2,
            "dap": "C. a smartwatch."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "sensor",
                "cảm biến"
              ],
              [
                "automation",
                "tự động hoá"
              ],
              [
                "database",
                "cơ sở dữ liệu"
              ],
              [
                "artificial intelligence",
                "trí tuệ nhân tạo"
              ]
            ],
            "dap": "1 – cảm biến; 2 – tự động hoá; 3 – cơ sở dữ liệu; 4 – trí tuệ nhân tạo."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "Every electronic device is a smart device.",
                "dung": false
              },
              {
                "en": "IoT is one of the achievements of Industry 4.0.",
                "dung": true
              },
              {
                "en": "An answer from AI is always correct.",
                "dung": false
              },
              {
                "en": "Python is a high-level programming language.",
                "dung": true
              }
            ],
            "dap": "F – T – F – T."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: A self-driving car uses ______ to detect obstacles and ______ to make decisions.",
            "dap": "sensors; artificial intelligence (AI)."
          },
          {
            "loai": "giaiThich",
            "de": "Write two English sentences: what would happen if there were no computers in hospitals?",
            "dap": "Example: Doctors would find diseases more slowly. Patients' records would be lost more easily."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 2 (Vai trò của thiết bị thông minh và tin học đối với xã hội)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nhận biết được thiết bị thông minh và giải thích vì sao.",
            "en": "Recognises smart devices and explains why."
          },
          {
            "vi": "Nêu được vai trò của thiết bị thông minh trong Cách mạng công nghiệp 4.0.",
            "en": "Describes the role of smart devices in Industry 4.0."
          },
          {
            "vi": "Kể được một số thành tựu và ứng dụng của tin học.",
            "en": "Names some achievements and applications of informatics."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: smart device, AI, sensor, IoT, automation.",
            "en": "Uses the key words correctly: smart device, AI, sensor, IoT, automation."
          },
          {
            "vi": "Nói được câu mô tả khả năng và câu giả định theo mẫu.",
            "en": "Says ability and imagining sentences with the frames."
          }
        ],
        "exit": [
          {
            "vi": "Viết một câu tiếng Anh giải thích vì sao điện thoại thông minh là thiết bị thông minh.",
            "en": "Write one English sentence that explains why a smartphone is a smart device."
          },
          {
            "vi": "Kể một thành tựu của tin học mà em dùng hằng ngày.",
            "en": "Name one achievement of informatics that you use every day."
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
          "vi": "Nắm mục tiêu; làm quen từ vựng; khơi gợi hiểu biết về thiết bị thông minh.",
          "en": "Know the objectives; meet the key words; recall what students know about smart devices."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; trò ô chữ.",
          "en": "Objectives; the 9-word list; the crossword game."
        },
        "sanPham": {
          "vi": "HS đọc đúng từ; giải được từ khoá.",
          "en": "Ss read the words correctly and find the keyword."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu bài, mục tiêu (slide 1–2), đọc mẫu bảng từ (slide 3), nêu luật ô chữ (slide 4).",
            "en": "T introduces the lesson and objectives (slides 1–2), models the words (slide 3) and explains the crossword (slide 4).",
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
            "vi": "GV chốt và dẫn vào thiết bị thông minh.",
            "en": "T sums up and leads into smart devices.",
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
          "vi": "Hình thành kiến thức 1: thiết bị thông minh và trí tuệ nhân tạo",
          "en": "New knowledge 1: smart devices and artificial intelligence"
        },
        "slide": [
          5,
          10
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nhận biết thiết bị thông minh; hiểu sơ lược AI; biết đánh giá câu trả lời của AI.",
          "en": "Recognise smart devices; understand AI briefly; judge AI answers."
        },
        "noiDung": {
          "vi": "Hoạt động 1 SGK; khái niệm thiết bị thông minh; AI bắt chước con người; trò “giám khảo AI”; câu hỏi cân, đồng hồ, máy tính bỏ túi.",
          "en": "Textbook Activity 1; what a smart device is; AI imitating people; the “AI examiner” task; the scale, watch and calculator question."
        },
        "sanPham": {
          "vi": "Danh sách thiết bị thông minh; phiếu chấm câu trả lời của AI.",
          "en": "A list of smart devices; a marking sheet for the AI answer."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu slide 5–7, giao Hoạt động 1 (slide 6) và nhiệm vụ giám khảo AI (slide 9).",
            "en": "T shows slides 5–7, sets Activity 1 (slide 6) and the AI examiner task (slide 9).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thảo luận nhóm, phân loại thiết bị, chấm câu trả lời AI theo tiêu chí.",
            "en": "Ss discuss in groups, classify devices and mark an AI answer against criteria.",
            "noi": [
              [
                "Use the criteria to mark the answer.",
                "Dùng các tiêu chí để chấm câu trả lời."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày bằng mẫu “A … is a smart device because …”; làm câu hỏi slide 10.",
            "en": "Groups present with “A … is a smart device because …” and answer the question on slide 10.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: thiết bị thông minh hoạt động tự chủ, kết nối, trao đổi dữ liệu; AI có thể sai nên cần kiểm tra.",
            "en": "T concludes: smart devices work on their own, connect and exchange data; AI can be wrong, so we check it.",
            "noi": [
              [
                "Always check what AI tells you.",
                "Luôn kiểm tra điều AI nói với em."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 2: thiết bị thông minh trong Cách mạng công nghiệp 4.0",
          "en": "New knowledge 2: smart devices in Industry 4.0"
        },
        "slide": [
          11,
          16
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu đặc điểm Cách mạng công nghiệp 4.0 và vai trò then chốt của thiết bị thông minh.",
          "en": "Describe Industry 4.0 and the key role of smart devices."
        },
        "noiDung": {
          "vi": "Bốn cuộc cách mạng; IoT, điện toán đám mây, dữ liệu lớn, sản xuất thông minh; xe tự lái; kinh tế tri thức; câu hỏi nhanh.",
          "en": "Four revolutions; IoT, cloud computing, big data, smart manufacturing; self-driving cars; the knowledge economy; a quick check."
        },
        "sanPham": {
          "vi": "Sơ đồ bốn cuộc cách mạng trong vở; đáp án câu hỏi nhanh.",
          "en": "A diagram of the four revolutions in notebooks; quick check answers."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 11–15.",
            "en": "T presents slides 11–15.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS ghi sơ đồ, nêu ví dụ IoT ở gia đình.",
            "en": "Ss draw the diagram and give IoT examples at home.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời câu hỏi nhanh (slide 16).",
            "en": "Ss answer the quick check (slide 16).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: thiết bị thông minh là then chốt của IoT, nối thế giới thực với thế giới số.",
            "en": "T concludes: smart devices are key to IoT; they join the real and digital worlds.",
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
          "vi": "Hình thành kiến thức 3: tin học trong đời sống và các thành tựu của tin học",
          "en": "New knowledge 3: informatics in life and its achievements"
        },
        "slide": [
          17,
          24
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nêu ứng dụng của tin học; kể các thành tựu chính.",
          "en": "Describe applications of informatics; name its main achievements."
        },
        "noiDung": {
          "vi": "Hoạt động 2 SGK: nếu không có máy tính; quản lí, tự động hoá, khoa học, kĩ thuật; cách làm việc mới; hệ điều hành, mạng, ngôn ngữ lập trình, cơ sở dữ liệu; mốc thời gian.",
          "en": "Textbook Activity 2: a world without computers; management, automation, science, engineering; new ways of working; operating systems, networks, programming languages, databases; a timeline."
        },
        "sanPham": {
          "vi": "Câu giả định của nhóm; bảng thành tựu trong vở.",
          "en": "Group “if” sentences; a table of achievements in notebooks."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao Hoạt động 2 (slide 17), giảng slide 18–24.",
            "en": "T sets Activity 2 (slide 17) and presents slides 18–24.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm viết hai câu giả định; HS ghi bảng thành tựu.",
            "en": "Groups write two “if” sentences; Ss note the achievements.",
            "noi": [
              [
                "Start with: If there were no computers, …",
                "Bắt đầu bằng: If there were no computers, …"
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm đọc câu giả định; HS nêu thành tựu em dùng hằng ngày.",
            "en": "Groups read their sentences; Ss name an achievement they use every day.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt bốn thành tựu chính và vai trò của tin học.",
            "en": "T sums up the four main achievements and the role of informatics.",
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
          25,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố; vận dụng vào camera giao thông, xe tự lái.",
          "en": "Consolidate; apply to traffic cameras and self-driving cars."
        },
        "noiDung": {
          "vi": "Luyện tập SGK; vận dụng camera giao thông thông minh, xe tự lái và trách nhiệm; Ghép thẻ, Đúng/Sai.",
          "en": "Textbook practice; smart traffic cameras, self-driving cars and responsibility; matching and true/false games."
        },
        "sanPham": {
          "vi": "Đáp án luyện tập; ý kiến về lợi ích, rủi ro; kết quả trò chơi.",
          "en": "Practice answers; opinions on benefits and risks; game results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao luyện tập (slide 25), vận dụng (slide 26–27), tổ chức trò chơi (slide 28–29).",
            "en": "T sets the practice (slide 25) and applications (slides 26–27) and runs the games (slides 28–29).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm cá nhân rồi thảo luận lợi ích, rủi ro.",
            "en": "Ss work alone, then discuss benefits and risks.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nêu một lợi ích và một rủi ro của xe tự lái bằng tiếng Anh.",
            "en": "Ss give one benefit and one risk of self-driving cars in English.",
            "noi": [
              [
                "Give me one benefit and one risk.",
                "Nêu một lợi ích và một rủi ro."
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV tổng điểm trò chơi, nhấn mạnh trách nhiệm của công dân số.",
            "en": "T totals the game points and stresses digital citizens' responsibility.",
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
          30
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hệ thống ý chính; phiếu ra lớp.",
          "en": "Review the key points; exit ticket."
        },
        "noiDung": {
          "vi": "Ghi nhớ; phiếu ra lớp; Worksheet 2; chuẩn bị Bài 3.",
          "en": "Key points; exit ticket; Worksheet 2; preparing Lesson 3."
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
                "Read your sentence, please.",
                "Đọc câu của em."
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV nhận xét, giao Worksheet 2, dặn chuẩn bị Bài 3.",
            "en": "T comments, sets Worksheet 2 and asks Ss to prepare Lesson 3.",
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
