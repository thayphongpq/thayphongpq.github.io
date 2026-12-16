/* Bài giảng song ngữ – Tin học 10 – Bài 9. An toàn trên không gian mạng
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Ô Python có `vao` = dữ liệu sẵn cho lệnh input() (học sinh sửa trong ô "Dữ liệu vào" rồi chạy lại). */
window.BAI_GIANG = {
  ma: "tin10-bai09",
  pptx: "tin10-bai09/",
  tieuDe: { vi: "Bài 9. An toàn trên không gian mạng", en: "Lesson 9. Safety in cyberspace" },

  dich: {
    "BÀI 9:": "LESSON 9:",
    "AN TOÀN TRÊN KHÔNG GIAN MẠNG": "SAFETY IN CYBERSPACE",
    "MỤC TIÊU": "OBJECTIVES",
    "Tìm hiểu các nguy cơ và tác hại trên mạng Internet và cách phòng tránh": "Learn about the risks and harms on the Internet and how to avoid them",
    "Tìm hiểu về các phần mềm độc hại trên máy tính và cách sử dụng một số công cụ để phòng chống": "Learn about malicious software on computers and how to use some tools to protect against it",
    "MỘT SỐ NGUY CƠ TRÊN MẠNG 1": "SOME RISKS ON THE INTERNET 1",
    "PHẦN MỀM ĐỘC HẠI 2": "MALICIOUS SOFTWARE 2",
    "Tin giả, tin phản văn hóa": "Fake news and offensive content",
    "Lừa đảo trên mạng": "Online scams",
    "Lộ thông tin cá nhân": "Leaking personal information",
    "Bắt nạt trên không gian mạng": "Cyberbullying",
    "Nghiện mạng": "Internet addiction",
    "Chỉ truy cập các trang web tin cậy": "Only visit trusted websites",
    "Chia sẻ với bố mẹ, người thân hoặc thầy cô": "Talk to your parents, relatives or teachers",
    "Giữ bí mật thông tin cá nhân": "Keep your personal information secret",
    "Không kết bạn hay trao đổi thư từ, tin nhắn với người lạ trên mạng": "Don't make friends or exchange emails and messages with strangers online",
    "Không sử dụng mạng quá nhiều": "Don't use the Internet too much",
    "Các nguy cơ có thể khi lên Internet để:": "Possible risks when we go online to:",
    "a) Kết bạn: bị lừa đảo, bắt nạt": "a) Make friends: being cheated or bullied",
    "b) Xem tin tức: tin giả mạo, tin độc hại": "b) Read the news: fake news, harmful news",
    "c) Tải các phần mềm: máy tính nhiễm virus, các phần mềm độc hại": "c) Download software: the computer gets viruses and other malware",
    "1. Một số tình huống có thể làm lộ mật khẩu tài khoản:": "1. Some situations that can reveal your account password:",
    "Mật khẩu đơn giản, dễ đoán": "A simple, easy-to-guess password",
    "Máy tính bị nhiễm các phần mềm độc hại": "The computer is infected with malware",
    "Truy cập vào trang web hoặc đường link lạ không rõ nguồn gốc, …": "Visiting strange websites or links from unknown sources, …",
    "2. Ví dụ về một hành vi lừa đảo trên mạng:": "2. An example of an online scam:",
    "Lấy cắp thông tin tài khoản, mật khẩu của người dùng rồi tạo 1 trang mới nhắn tin với người thân của nạn nhân đi vay tiền nhằm chiếm đoạt tài sản.": "The scammer steals a user's account information and password, makes a new page, then messages the victim's relatives to borrow money and takes their money.",
    "a) Tìm hiểu về virus, trojan, worm và cơ chế hoạt động": "a) Viruses, trojans, worms and how they work",
    "Phần mềm độc hại (malware)": "Malicious software (malware)",
    "Virus máy tính": "Computer virus",
    "Đoạn mã độc gắn với phần mềm, xâm nhập vào bộ nhớ máy tính và tiến hành lây lan": "A piece of malicious code attached to software; it gets into the computer's memory and spreads",
    "Sâu máy tính": "Computer worm",
    "(worm)": "(worm)",
    "Phần mềm hoàn chỉnh, lợi dụng lỗ hổng của hệ điều hành hoặc lừa người dùng cài đặt vào máy tính, sau đó tiến hành lây lan": "A complete program; it uses security holes in the operating system or tricks users into installing it, then it spreads",
    "Phần mềm nội": "Trojan",
    "gián (trojan)": "(spy software)",
    "Ẩn dưới vỏ bọc phần mềm tiện ích, chờ người dùng tải về và cài đặt": "It hides inside a useful-looking program and waits for users to download and install it",
    "b) Tác hại của phần mềm độc hại": "b) The harm caused by malware",
    "Làm hỏng phần mềm, xóa dữ liệu, làm tê liệt máy tính": "Damages software, deletes data, paralyses the computer",
    "Chiếm quyền kiểm soát và đánh cắp thông tin trên máy tính": "Takes control of the computer and steals information from it",
    "c) Phòng chống phần mềm độc hại": "c) Protecting against malware",
    "Cẩn thận khi sao chép các chương trình, dữ liệu từ thẻ nhớ, ổ USB, ổ cứng ngoài vào máy tính, từ trên mạng xuống máy tính": "Be careful when copying programs and data from memory cards, USB drives or external hard drives, or downloading them from the Internet",
    "Không mở các liên kết, các đường link lạ trong email, tin nhắn": "Don't open strange links in emails or messages",
    "Sử dụng phần mềm chống phần mềm độc hại, phần mềm diệt virus & sâu máy tính": "Use anti-malware software and software that removes viruses & worms",
    "Tính hoàn chỉnh": "Complete program?",
    "Cơ chế lây nhiễm": "How it spreads",
    "Tác hại": "Harm",
    "Là các đoạn mã độc gắn với một phần mềm": "Pieces of malicious code attached to a program",
    "Khi chạy phần mềm nhiễm virus, đoạn mã độc sẽ được đưa vào bộ nhớ, sau đó tiến hành lây lan khắp máy tính": "When an infected program runs, the malicious code is loaded into memory, then it spreads through the computer",
    "Làm hỏng các phần mềm khác trong máy tính, xoá dữ liệu hay làm tê liệt hệ thống máy tính": "Damages other software on the computer, deletes data or paralyses the computer system",
    "Phần mềm nội gián": "Spy software",
    "Ẩn dưới vỏ bọc chương trình tiện ích, chờ người dùng tải về và cài đặt": "Hides inside a useful-looking program and waits for users to download and install it",
    "Là một phần mềm hoàn chỉnh": "A complete program",
    "Lợi dụng lỗ hổng bảo mật của hệ điều hành hoặc dẫn dụ, lừa người dùng chạy để cài đặt vào máy tính": "Uses security holes in the operating system, or tricks users into running it so it installs itself",
    "THỰC HÀNH": "PRACTICE",
    "Dùng phần mềm chống virus Windows Defender": "Using the antivirus software Windows Defender",
    "LUYỆN TẬP": "EXERCISES",
    "1. Các nguy cơ mất an toàn khi tham gia mạng xã hội: lộ thông tin cá nhân, tài khoản ngân hàng, bị lừa đảo chiếm đoạt tài sản, bị bắt nạt trên mạng, …": "1. Risks on social networks: leaking personal information and bank accounts, being scammed out of money, being bullied online, …",
    "2. Các trường hợp có thể bị nhiễm phần mềm độc hại:": "2. Cases where a computer can be infected with malware:",
    "Tải các phần mềm không rõ nguồn gốc từ mạng Internet về máy tính": "Downloading software from unknown sources on the Internet",
    "Sao chép các chương trình và dữ liệu từ ổ đĩa ngoài vào máy tính": "Copying programs and data from external drives to the computer",
    "Mở các liên kết lạ khi nhận email hay tin nhắn": "Opening strange links in emails or messages",
    "Biện pháp phòng chống:": "How to protect yourself:",
    "Cài đặt phần mềm tìm và diệt virus": "Install software that finds and removes viruses",
    "Không tải phần mềm không rõ nguồn gốc, không mở các liên kết lạ, …": "Don't download software from unknown sources, don't open strange links, …",
    "VẬN DỤNG": "APPLICATION",
    "1. Tấn công từ chối dịch vụ DoS (Denial of Service) là cuộc tấn công nhằm làm sập một máy chủ hoặc mạng, khiến người dùng khác không thể truy cập vào máy chủ/mạng đó. Ví dụ kẻ tấn công gửi ồ ạt nhiều yêu cầu đến máy chủ sẽ làm nó bị quá tải và “từ chối dịch vụ” và các người dùng khác không thể truy cập được vào máy chủ đó.": "1. A Denial of Service (DoS) attack tries to bring down a server or a network so that other users cannot access it. For example, the attacker sends a flood of requests to a server; it becomes overloaded and “denies service”, so other users cannot reach it.",
    "Có năm kiểu tấn công cơ bản sau đây:": "There are five basic types of attack:",
    "Tiêu tốn tài nguyên băng thông, dung lượng đĩa cứng hoặc thời gian xử lý": "Using up bandwidth, hard disk space or processing time",
    "Phá vỡ các thông tin cấu hình như thông tin định tuyến": "Breaking configuration information such as routing information",
    "Tự động reset lại các phiên TCP.": "Automatically resetting TCP sessions.",
    "Phá vỡ các thành phần vật lý của mạng máy tính": "Damaging the physical parts of the computer network",
    "Làm tắc nghẽn thông tin liên lạc": "Blocking communication",
    "2. Worm máy tính là phần mềm độc hại, có khả năng tự sao chép để lây lan sang các máy tính chưa bị nhiễm.": "2. A computer worm is malware that can copy itself to spread to computers that are not yet infected.",
    "Ví dụ: worm email": "Example: email worms",
    "Tác hại của worm email: worm email hoạt động bằng cách tạo và gửi thư đến tất cả các địa chỉ trong danh sách liên hệ của người dùng. Các bức thư này sẽ chứa phần mềm độc hại lây nhiễm vào hệ thống khi người nhận mở nó. Sau khi lây nhiễm vào máy tính, các phần mềm độc hại này sẽ phá hủy dữ liệu cũng như phần cứng, phần mềm của máy tính.": "Harm of email worms: an email worm creates and sends emails to every address in the user's contact list. These emails carry malware that infects the system when the receiver opens them. After infecting a computer, the malware destroys data as well as the computer's hardware and software."
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 9: safety in cyberspace.", "Hôm nay chúng ta học Bài 9: An toàn trên không gian mạng."],
        ["Cyberspace is the Internet. It is a very open place: it is easy to share information, but bad people also use it to trick us.", "Không gian mạng chính là Internet – một môi trường rất mở: chia sẻ thông tin dễ dàng, nhưng kẻ xấu cũng lợi dụng để lừa ta."]
      ],
      hoiGV: [["How can we protect ourselves on the Internet?", "Cần tự bảo vệ mình trên mạng như thế nào?", "Keep passwords secret, don't click strange links, don't talk to strangers… (giữ bí mật mật khẩu, không bấm link lạ…)."]],
      lenh: [
        ["Open your textbooks to page 44, please.", "Các em mở sách trang 44."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["cyberspace", "/ˈsaɪbəspeɪs/", "không gian mạng"], ["safety", "/ˈseɪfti/", "sự an toàn"], ["trap", "/træp/", "cạm bẫy"]],
      meo: "Có thể dùng câu hỏi Khởi động SGK (tr. 44): mạng là môi trường rất mở, đầy cạm bẫy – cần tự bảo vệ mình như thế nào?"
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we learn about the risks on the Internet and how to avoid them.", "Thứ nhất, tìm hiểu các nguy cơ, tác hại trên Internet và cách phòng tránh."],
        ["Second, we learn about malicious software and how to use some tools to protect our computers.", "Thứ hai, tìm hiểu phần mềm độc hại và cách dùng một số công cụ để phòng chống."]
      ],
      hoiGV: [["Have you ever got a strange message or link on Facebook or Zalo?", "Em đã bao giờ nhận tin nhắn hay đường link lạ trên Facebook, Zalo chưa?", "Yes / No (tự do)."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["risk", "/rɪsk/", "nguy cơ"], ["malicious software (malware)", "/məˈlɪʃəs ˈsɒftweə(r)/", "phần mềm độc hại"], ["protect", "/prəˈtekt/", "bảo vệ"]],
      meo: "SGK (tr. 44) còn nêu rõ: biết cách phòng vệ khi bị bắt nạt trên mạng, biết bảo vệ dữ liệu cá nhân – nên nói thêm khi đọc mục tiêu."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "SAFETY",
          hang: [
            { dap: "VIRUS", vt: 4, goiY: { vi: "Chương trình gây hại có thể lây từ máy này sang máy khác, giống như bệnh cúm.", en: "A harmful program that spreads from computer to computer, like the flu." } },
            { dap: "HACKER", vt: 1, goiY: { vi: "Người xâm nhập trái phép vào máy tính, tài khoản của người khác (tin tặc).", en: "A person who breaks into other people's computers or accounts." } },
            { dap: "FACEBOOK", vt: 0, goiY: { vi: "Mạng xã hội có biểu tượng chữ f màu xanh.", en: "The social network with a blue letter f logo." } },
            { dap: "EMAIL", vt: 0, goiY: { vi: "Thư điện tử, ví dụ Gmail.", en: "Electronic mail, for example Gmail." } },
            { dap: "INTERNET", vt: 2, goiY: { vi: "Mạng máy tính toàn cầu (học ở Bài 8).", en: "The global computer network (Lesson 8)." } },
            { dap: "YOUTUBE", vt: 0, goiY: { vi: "Trang web xem video lớn nhất thế giới.", en: "The biggest video website in the world." } }
          ],
          loiKet: { vi: "SAFETY – an toàn! Hôm nay ta học cách giữ an toàn trên không gian mạng.", en: "SAFETY! Today we learn how to stay safe in cyberspace." }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khóa bí mật."],
        ["The rows are English words about the Internet.", "Các hàng ngang là từ tiếng Anh về Internet."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "V-I-R-U-S…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "SAFETY – being safe (an toàn)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Dẫn vào bài: từ khóa SAFETY. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Hai nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Hai nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has two parts and a practice.", "Bài học gồm hai phần và phần thực hành."],
        ["Part one: some risks on the Internet. Part two: malicious software. Then we practise with Windows Defender.", "Phần 1: một số nguy cơ trên mạng. Phần 2: phần mềm độc hại. Sau đó thực hành với Windows Defender."]
      ],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"]]
    },

    /* ===== 4. Năm nguy cơ ===== */
    {
      ppt: 4, tieu: { vi: "Một số nguy cơ trên mạng", en: "Some risks on the Internet" },
      giang: [
        ["Here are five risks on the Internet.", "Đây là năm nguy cơ trên mạng."],
        ["Fake news and offensive content: anyone can post on the Internet, even bad news, violent or misleading content.", "Tin giả, tin phản văn hóa: ai cũng có thể đưa tin lên mạng, kể cả tin xấu, bạo lực, dẫn đến nhận thức lệch lạc."],
        ["Online scams: for example, a scammer copies someone's Facebook page, makes friends with their friends, then borrows money and takes it.", "Lừa đảo: ví dụ kẻ xấu lập trang Facebook giống hệt của một người, kết bạn với bạn bè người đó rồi mạo danh vay tiền để chiếm đoạt."],
        ["Leaking personal information: your name, phone number, email, bank account, app accounts. If your bank account leaks, you can lose money.", "Lộ thông tin cá nhân: tên tuổi, số điện thoại, email, tài khoản ngân hàng, tài khoản ứng dụng. Lộ tài khoản ngân hàng thì có thể mất tiền."],
        ["Cyberbullying and Internet addiction: we will talk about them next.", "Bắt nạt trên mạng và nghiện mạng: ta sẽ nói tiếp sau đây."]
      ],
      hoiGV: [
        ["What is personal information? Give three examples.", "Thông tin cá nhân là gì? Nêu ba ví dụ.", "Name, phone number, email, bank account, passwords… (tên, số điện thoại, email, tài khoản ngân hàng…)."],
        ["How can you tell that a piece of news is fake?", "Làm sao biết một tin là tin giả?", "Check the source, compare with official websites (kiểm tra nguồn, so với trang chính thống)."]
      ],
      tu: [["fake news", "/feɪk njuːz/", "tin giả"], ["scam", "/skæm/", "lừa đảo"], ["personal information", "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "thông tin cá nhân"], ["cyberbullying", "/ˈsaɪbəbʊliɪŋ/", "bắt nạt trên mạng"], ["addiction", "/əˈdɪkʃn/", "sự nghiện"]],
      meo: "SGK (tr. 44) – biện pháp bảo vệ thông tin cá nhân: không ghi thông tin cá nhân ở nơi người khác đọc được; giữ máy không nhiễm phần mềm gián điệp; cẩn trọng với wifi công cộng (hầu hết không mã hóa thông tin khi truyền)."
    },

    /* ===== 5. Nguy cơ và cách phòng tránh ===== */
    {
      ppt: 5, tieu: { vi: "Nguy cơ và cách phòng tránh", en: "Risks and how to stay safe" },
      giang: [
        ["For each risk, there is a way to stay safe.", "Mỗi nguy cơ có một cách phòng tránh."],
        ["Only visit trusted websites. Keep your personal information secret. Don't make friends with strangers online.", "Chỉ truy cập trang web tin cậy. Giữ bí mật thông tin cá nhân. Không kết bạn với người lạ trên mạng."],
        ["If you are bullied online, don't reply, keep all the evidence, and talk to your parents or teachers. If it is serious, report it to the police.", "Khi bị bắt nạt trên mạng: không trả lời, lưu giữ bằng chứng, chia sẻ với bố mẹ, thầy cô. Nếu nghiêm trọng, báo công an kèm bằng chứng."],
        ["Don't use the Internet too much. Some young people played games for days and had a stroke.", "Không dùng mạng quá nhiều. Đã có thanh niên chơi game nhiều ngày liền và bị đột quỵ."]
      ],
      hoiGV: [
        ["Why is cyberbullying so harmful?", "Vì sao bắt nạt trên mạng rất có hại?", "It can happen at any time, the bully can be anonymous, many people can see it (xảy ra mọi lúc, kẻ bắt nạt ẩn danh, nhiều người xem)."],
        ["What should you do first if someone bullies you online?", "Nếu bị bắt nạt trên mạng, việc đầu tiên em nên làm là gì?", "Don't reply, keep the evidence, tell my parents or teachers (không trả lời, lưu bằng chứng, báo bố mẹ, thầy cô)."]
      ],
      tu: [["trusted", "/ˈtrʌstɪd/", "tin cậy"], ["stranger", "/ˈstreɪndʒə(r)/", "người lạ"], ["evidence", "/ˈevɪdəns/", "bằng chứng"], ["anonymous", "/əˈnɒnɪməs/", "ẩn danh"], ["report", "/rɪˈpɔːt/", "báo cáo, trình báo"]],
      meo: "Đã sửa trên trang web: “Chia sẽ với bố mẹ…” → “Chia sẻ với bố mẹ…”. Khung ghi nhớ SGK (tr. 45) viết “Chỉ nên kết bạn với những người quen biết trong mạng xã hội”; slide viết “Không kết bạn hay trao đổi … với người lạ” – cùng ý. Biện pháp chống bắt nạt theo SGK: không kết bạn dễ dãi, không trả lời/tranh luận với kẻ bắt nạt, lưu giữ bằng chứng, chia sẻ với bố mẹ/thầy cô, nghiêm trọng thì báo công an."
    },

    /* ===== 6. Hoạt động 1 ===== */
    {
      ppt: 6, tieu: { vi: "Hoạt động 1: Nguy cơ trên mạng", en: "Activity 1: Risks on the Internet" },
      giang: [
        ["Activity 1: what risks can we meet when we go online to make friends, read the news, or download software?", "Hoạt động 1: lên mạng để kết bạn, xem tin tức, tải phần mềm có thể gặp nguy cơ gì?"],
        ["Making friends: we may be cheated or bullied. Reading the news: fake or harmful news. Downloading software: viruses and other malware.", "Kết bạn: bị lừa, bị bắt nạt. Xem tin: tin giả, tin độc hại. Tải phần mềm: nhiễm virus, phần mềm độc hại."]
      ],
      hoiGV: [
        ["Give an example of a risk when you make friends online.", "Nêu ví dụ về nguy cơ khi kết bạn trên mạng.", "A stranger pretends to be a student and asks for my photos or money (người lạ giả làm học sinh rồi xin ảnh, xin tiền)."],
        ["Where should we download software from?", "Nên tải phần mềm từ đâu?", "From the official website or app store (từ trang chính thức, kho ứng dụng)."]
      ],
      lenh: [["Discuss in groups of four for two minutes.", "Thảo luận nhóm bốn bạn trong hai phút."]],
      tu: [["download", "/ˌdaʊnˈləʊd/", "tải về"], ["cheat", "/tʃiːt/", "lừa"], ["harmful", "/ˈhɑːmfl/", "có hại, độc hại"]]
    },

    /* ===== 7. Câu hỏi: lộ mật khẩu, lừa đảo ===== */
    {
      ppt: 7, tieu: { vi: "Câu hỏi: lộ mật khẩu và lừa đảo", en: "Questions: leaked passwords and scams" },
      giang: [
        ["Question 1: how can a password be revealed? A simple password, malware on the computer, or strange links.", "Câu 1: mật khẩu có thể bị lộ thế nào? Mật khẩu đơn giản, máy nhiễm phần mềm độc hại, hoặc truy cập link lạ."],
        ["Question 2: a scammer steals an account, then messages the victim's relatives to borrow money.", "Câu 2: kẻ lừa đảo lấy cắp tài khoản rồi nhắn tin cho người thân của nạn nhân để vay tiền."]
      ],
      hoiGV: [
        ["Can you think of another way a password can be leaked?", "Em nghĩ ra cách nào khác làm lộ mật khẩu?", "Writing it on paper, forgetting to log out on a public computer, using public Wi-Fi, telling a friend (ghi ra giấy, quên đăng xuất ở máy công cộng, dùng wifi công cộng, nói cho bạn)."],
        ["Is your birthday a good password? Why?", "Ngày sinh có phải mật khẩu tốt không? Vì sao?", "No, it is easy to guess (không, rất dễ đoán)."]
      ],
      tu: [["password", "/ˈpɑːswɜːd/", "mật khẩu"], ["account", "/əˈkaʊnt/", "tài khoản"], ["victim", "/ˈvɪktɪm/", "nạn nhân"], ["log out", "/lɒɡ aʊt/", "đăng xuất"]],
      meo: "Câu hỏi SGK (tr. 45). Đã sửa trên trang web: “làm lộ mất khẩu tài khoản” → “làm lộ mật khẩu tài khoản”. Có thể kể thêm các kiểu lừa đảo phổ biến: tin nhắn trúng thưởng đòi nộp phí, giả nhân viên ngân hàng xin mã OTP, “việc nhẹ lương cao” đòi nạp tiền."
    },

    /* ---- Thêm: tình huống – lừa đảo ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tình huống: Em sẽ làm gì?", en: "Situations: What would you do?" },
      khoi: [
        { p: { vi: "Làm nhóm đôi. Đọc từng tình huống và trả lời bằng tiếng Anh: “I would …” (Em sẽ …), “I wouldn't …” (Em sẽ không …).", en: "Work in pairs. Read each situation and answer in English: “I would …” or “I wouldn't …”." } },
        { ds: [
          { vi: "1. Tài khoản Facebook của bạn thân nhắn: “Cho mình mượn 2 triệu, chuyển gấp vào số tài khoản này nhé!”", en: "1. Your best friend's Facebook account sends: “Please lend me 2 million dong. Send it to this bank account now!”" },
          { vi: "2. Tin nhắn: “Chúc mừng! Bạn trúng thưởng iPhone. Bấm vào link và nhập mã OTP để nhận quà.”", en: "2. A message says: “Congratulations! You won an iPhone. Click the link and enter your OTP code to get it.”" },
          { vi: "3. Một người lạ trên mạng liên tục nhắn tin chê bai, đe dọa tung ảnh của em.", en: "3. A stranger online keeps sending you rude messages and threatens to share your photos." }
        ] },
        { ghiNho: [
          { vi: "1. Không chuyển tiền; gọi điện trực tiếp cho bạn để xác minh.", en: "1. Don't send money; call your friend directly to check." },
          { vi: "2. Không bấm link, không bao giờ đưa mã OTP cho ai.", en: "2. Don't click the link; never give your OTP code to anyone." },
          { vi: "3. Không trả lời, lưu bằng chứng (chụp màn hình), chặn, báo bố mẹ/thầy cô; nghiêm trọng thì báo công an.", en: "3. Don't reply, keep the evidence (screenshots), block the person, tell your parents or teachers; if it is serious, report to the police." }
        ] }
      ],
      giang: [
        ["Read the situations with your partner. What would you do?", "Đọc các tình huống với bạn. Em sẽ làm gì?"],
        ["Then we check the safe answers together.", "Sau đó ta cùng xem cách xử lí an toàn."]
      ],
      hoiGV: [
        ["In situation 1, why should you call your friend?", "Ở tình huống 1, vì sao nên gọi điện cho bạn?", "Because the account may be stolen by a scammer (vì tài khoản có thể đã bị kẻ xấu chiếm)."],
        ["What is an OTP code? Who can you give it to?", "Mã OTP là gì? Được đưa cho ai?", "A one-time password; never give it to anyone, even a “bank employee” (mật khẩu dùng một lần; không đưa cho bất kì ai)."]
      ],
      lenh: [["Turn to your partner and discuss.", "Quay sang bạn bên cạnh và thảo luận."], ["Which pair wants to answer situation two?", "Cặp nào trả lời tình huống hai?"]],
      tu: [["borrow", "/ˈbɒrəʊ/", "vay, mượn"], ["OTP (one-time password)", "/wʌn taɪm ˈpɑːswɜːd/", "mật khẩu dùng một lần"], ["threaten", "/ˈθretn/", "đe dọa"], ["block", "/blɒk/", "chặn"], ["screenshot", "/ˈskriːnʃɒt/", "ảnh chụp màn hình"]],
      meo: "Ghi nhớ (đáp án) ở cuối slide – nên che bằng cách cho học sinh thảo luận trước rồi mới cuộn xuống. Tình huống 1 đúng ví dụ SGK (tr. 44): mạo danh Facebook để vay tiền. Biện pháp ở tình huống 3 theo khung SGK (tr. 45)."
    },

    /* ---- Thêm: thử ngay – kiểm tra độ mạnh mật khẩu ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử ngay: Mật khẩu của em mạnh hay yếu?", en: "Try it: Is your password strong or weak?" },
      khoi: [
        { p: { vi: "Nhập một mật khẩu THỬ ở ô “Dữ liệu vào” (KHÔNG nhập mật khẩu thật). Chương trình kiểm tra 5 tiêu chí: độ dài, chữ hoa, chữ thường, chữ số, kí hiệu.", en: "Type a TEST password in the input box (NOT your real password). The program checks five rules: length, capital letters, small letters, digits and symbols." } },
        { py: "mk = input(\"Mật khẩu thử: \")\ndieu_kien = [\n    (len(mk) >= 8, \"Dài ít nhất 8 kí tự\"),\n    (any(c.isupper() for c in mk), \"Có chữ hoa (A-Z)\"),\n    (any(c.islower() for c in mk), \"Có chữ thường (a-z)\"),\n    (any(c.isdigit() for c in mk), \"Có chữ số (0-9)\"),\n    (any(not c.isalnum() for c in mk), \"Có kí hiệu (! @ # $ ...)\"),\n]\ndiem = 0\nfor dat, ten in dieu_kien:\n    if dat:\n        diem = diem + 1\n        print(\"✔\", ten)\n    else:\n        print(\"✘\", ten)\nif diem == 5:\n    print(\"Mật khẩu MẠNH:\", diem, \"/ 5\")\nelif diem >= 3:\n    print(\"Mật khẩu TRUNG BÌNH:\", diem, \"/ 5\")\nelse:\n    print(\"Mật khẩu YẾU:\", diem, \"/ 5\")", vao: "matkhau123" },
        { ghiNho: [
          { vi: "Mật khẩu mạnh: dài (từ 8 kí tự trở lên), có cả chữ hoa, chữ thường, chữ số và kí hiệu; không dùng tên, ngày sinh.", en: "A strong password is long (8 characters or more) and has capital letters, small letters, digits and symbols; don't use your name or birthday." },
          { vi: "Mỗi tài khoản một mật khẩu khác nhau; không nói mật khẩu cho ai; bật xác minh 2 bước nếu có.", en: "Use a different password for each account; never tell anyone; turn on two-step verification if you can." }
        ] }
      ],
      giang: [
        ["Run the cell. “matkhau123” gets only three out of five: it is a medium password.", "Chạy ô. “matkhau123” chỉ được 3/5: mật khẩu trung bình."],
        ["Now try “12345678” and “Tin10@AnThoi”. Which one is strong?", "Thử “12345678” và “Tin10@AnThoi”. Mật khẩu nào mạnh?"]
      ],
      hoiGV: [
        ["What does “12345678” get?", "“12345678” được mấy điểm?", "2 out of 5 – weak (2/5 – yếu)."],
        ["What does “Tin10@AnThoi” get?", "“Tin10@AnThoi” được mấy điểm?", "5 out of 5 – strong (5/5 – mạnh)."],
        ["Is a strong password enough to keep your account safe?", "Chỉ cần mật khẩu mạnh là tài khoản an toàn chưa?", "No – we must also keep it secret, avoid fake links and use two-step verification (chưa – còn phải giữ bí mật, tránh link giả, bật xác minh 2 bước)."]
      ],
      lenh: [["Change the password in the input box and click Run.", "Đổi mật khẩu ở ô Dữ liệu vào rồi bấm Chạy."], ["Never type your real password here.", "Tuyệt đối không nhập mật khẩu thật."]],
      tu: [["strong", "/strɒŋ/", "mạnh"], ["weak", "/wiːk/", "yếu"], ["character", "/ˈkærəktə(r)/", "kí tự"], ["symbol", "/ˈsɪmbl/", "kí hiệu"], ["two-step verification", "/tuː step ˌverɪfɪˈkeɪʃn/", "xác minh 2 bước"]],
      meo: "Học sinh chưa học Python (Bài 16 mới học), thầy/cô chỉ cần trình chiếu và bấm Chạy. Lần chạy đầu máy tải Python khoảng 10–30 giây, nên bấm Chạy trước khi vào tiết. Mã chạy hoàn toàn trên máy, không gửi mật khẩu đi đâu, nhưng vẫn dặn học sinh không nhập mật khẩu thật (thói quen an toàn). Đây là phần mở rộng, SGK không có tiêu chí mật khẩu mạnh."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Việc nào giúp bảo vệ thông tin cá nhân?", en: "Which action helps protect personal information?" },
          chon: [{ vi: "Dán mật khẩu cạnh màn hình máy tính", en: "Sticking your password next to the screen" }, { vi: "Cẩn trọng khi dùng wifi công cộng", en: "Being careful on public Wi-Fi" }, { vi: "Đăng số điện thoại lên trang cá nhân công khai", en: "Posting your phone number on a public profile" }, { vi: "Cài phần mềm bẻ khóa tải trên mạng", en: "Installing cracked software from the Internet" }],
          dung: 1,
          giai: { vi: "Hầu hết trạm wifi công cộng không mã hóa thông tin khi truyền, nên phải cẩn trọng.", en: "Most public Wi-Fi hotspots don't encrypt data, so we must be careful." }
        } },
        { hoi: {
          cau: { vi: "Khi bị bắt nạt trên mạng, em KHÔNG nên:", en: "When you are bullied online, you should NOT:" },
          chon: [{ vi: "Lưu giữ bằng chứng", en: "Keep the evidence" }, { vi: "Chia sẻ với bố mẹ, thầy cô", en: "Tell your parents or teachers" }, { vi: "Nhắn tin tranh cãi lại với kẻ bắt nạt", en: "Argue back with the bully" }, { vi: "Báo công an nếu nghiêm trọng", en: "Report to the police if it is serious" }],
          dung: 2,
          giai: { vi: "SGK: không trả lời thư, tin nhắn, không tranh luận với kẻ bắt nạt.", en: "The textbook says: don't reply or argue with the bully." }
        } },
        { hoi: {
          cau: { vi: "Mật khẩu nào an toàn nhất?", en: "Which password is the safest?" },
          chon: [{ vi: "12345678", en: "12345678" }, { vi: "nguyenvanan", en: "nguyenvanan" }, { vi: "20102009", en: "20102009" }, { vi: "Hoc#Tin10!", en: "Hoc#Tin10!" }],
          dung: 3,
          giai: { vi: "Có đủ chữ hoa, chữ thường, chữ số, kí hiệu, dài 10 kí tự; không phải tên hay ngày sinh.", en: "It has capital and small letters, digits and symbols, and 10 characters; it is not a name or a birthday." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 8. Chuyển sang phần 2 ===== */
    {
      ppt: 8, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [
        ["Now let's move on to part two: malicious software, or malware.", "Bây giờ chuyển sang phần 2: phần mềm độc hại (malware)."],
        ["Malware is software written with bad intentions to harm users.", "Phần mềm độc hại là phần mềm viết ra với ý đồ xấu, gây hại cho người dùng."]
      ],
      hoiGV: [["Activity 2: what do you know about computer viruses? Is all malware a virus?", "Hoạt động 2: em hiểu gì về virus máy tính? Có phải mọi phần mềm độc hại đều là virus?", "No – there are also worms and trojans (không – còn có sâu máy tính và trojan)."]],
      tu: [["malware", "/ˈmælweə(r)/", "phần mềm độc hại"], ["intention", "/ɪnˈtenʃn/", "ý đồ"], ["harm", "/hɑːm/", "gây hại, tác hại"]]
    },

    /* ===== 9. Virus, worm, trojan – cơ chế ===== */
    {
      ppt: 9, tieu: { vi: "Virus, worm, trojan và cơ chế hoạt động", en: "Viruses, worms, trojans and how they work" },
      giang: [
        ["A virus is not a complete program. It is a piece of malicious code that must attach to another program to spread.", "Virus không phải phần mềm hoàn chỉnh, chỉ là đoạn mã độc phải gắn với một phần mềm mới phát tác và lây lan được."],
        ["A worm is a complete program. It uses security holes in the operating system, or tricks users into running it – for example a hidden link: “click here to get the news”.", "Worm là phần mềm hoàn chỉnh. Nó lợi dụng lỗ hổng bảo mật của hệ điều hành hoặc lừa người dùng chạy – ví dụ liên kết ngầm “bấm vào đây để nhận tin”."],
        ["A trojan is named after the Trojan Horse in a Greek legend. It looks useful but secretly steals information or takes control of the computer.", "Trojan đặt tên theo “Con ngựa thành Troa” trong thần thoại Hy Lạp. Nó trông như phần mềm có ích nhưng ngầm ăn cắp thông tin, chiếm quyền máy tính."],
        ["Trojans include spyware, keyloggers, backdoors and rootkits.", "Trojan gồm spyware (gián điệp), keylogger (ghi bàn phím), backdoor (cửa sau), rootkit (chiếm quyền cao nhất)."]
      ],
      hoiGV: [
        ["Which one is not a complete program: a virus, a worm or a trojan?", "Loại nào không phải phần mềm hoàn chỉnh: virus, worm hay trojan?", "A virus (virus)."],
        ["What does a keylogger do?", "Keylogger làm gì?", "It secretly records what you type on the keyboard and do with the mouse (ngầm ghi lại bàn phím, chuột)."]
      ],
      tu: [["virus", "/ˈvaɪrəs/", "virus"], ["worm", "/wɜːm/", "sâu máy tính"], ["trojan", "/ˈtrəʊdʒən/", "phần mềm nội gián"], ["security hole", "/sɪˈkjʊərəti həʊl/", "lỗ hổng bảo mật"], ["spread", "/spred/", "lây lan"], ["spyware", "/ˈspaɪweə(r)/", "phần mềm gián điệp"]],
      meo: "SGK (tr. 46). Theo cơ chế lây nhiễm có hai loại là virus và worm; trojan ít chú trọng lây nhiễm, chỉ nhằm chiếm đoạt thông tin, chiếm quyền sử dụng máy. Slide chưa nêu 4 dạng trojan (spyware, keylogger, backdoor, rootkit) – thầy/cô nói ở lời giảng."
    },

    /* ===== 10. Tác hại ===== */
    {
      ppt: 10, tieu: { vi: "Tác hại của phần mềm độc hại", en: "The harm caused by malware" },
      giang: [
        ["Viruses and worms spread and cause unwanted effects: they damage software, delete data or paralyse the system.", "Virus và worm lây lan và gây tác động không mong muốn: làm hỏng phần mềm, xóa dữ liệu, làm tê liệt hệ thống."],
        ["Trojans take control and steal information.", "Trojan chiếm quyền kiểm soát và đánh cắp thông tin."],
        ["Some worms caused disasters: Melissa in 1999 cost over 1 billion dollars; Code Red in 2001 cost about 2 billion dollars in 10 days; WannaCry in 2017 encrypted hard disks and demanded a ransom.", "Nhiều sâu gây thảm họa: Melissa (1999) thiệt hại hơn 1 tỉ đô la; Code Red (2001) khoảng 2 tỉ đô la trong 10 ngày; WannaCry (2017) mã hóa ổ cứng để đòi tiền chuộc."],
        ["Infected computers can also become a hidden army that attacks a server at the same time. This is a Denial of Service attack, or DoS.", "Máy bị nhiễm còn có thể thành đội quân ngầm cùng truy cập một máy chủ gây quá tải – tấn công từ chối dịch vụ (DoS)."]
      ],
      hoiGV: [
        ["What did WannaCry do?", "WannaCry đã làm gì?", "It encrypted all the data on the hard disk and asked for money (mã hóa dữ liệu ổ cứng, đòi tiền chuộc)."],
        ["Why are worms hard to find?", "Vì sao sâu máy tính khó phát hiện?", "Because the victims install them themselves after being tricked (vì nạn nhân bị lừa tự cài đặt)."]
      ],
      tu: [["damage", "/ˈdæmɪdʒ/", "làm hỏng"], ["delete", "/dɪˈliːt/", "xóa"], ["ransom", "/ˈrænsəm/", "tiền chuộc"], ["encrypt", "/ɪnˈkrɪpt/", "mã hóa"], ["Denial of Service (DoS)", "/dɪˈnaɪəl əv ˈsɜːvɪs/", "tấn công từ chối dịch vụ"]],
      meo: "SGK (tr. 46). SGK viết “DOS”, cách viết thông dụng là DoS. Các sự kiện Melissa, Code Red, WannaCry không có trên slide – nói ở lời giảng."
    },

    /* ===== 11. Phòng chống ===== */
    {
      ppt: 11, tieu: { vi: "Phòng chống phần mềm độc hại", en: "Protecting against malware" },
      giang: [
        ["First, be careful when you copy files from USB drives, memory cards or external hard drives, or download them. Many free cracked programs carry malware on purpose.", "Trước hết, thận trọng khi chép tệp từ USB, thẻ nhớ, ổ cứng rời hay tải từ mạng. Nhiều phần mềm bẻ khóa cho tải tự do bị gắn mã độc cố ý."],
        ["Don't open links in emails or messages if you are not sure. Even if a friend sends a link, call your friend to check first.", "Không mở liên kết trong email, tin nhắn nếu không chắc an toàn. Ngay cả bạn bè gửi, hãy gọi điện xác minh trước."],
        ["Keep your passwords secret, and use anti-malware software.", "Giữ bí mật mật khẩu và dùng phần mềm phòng chống phần mềm độc hại."]
      ],
      hoiGV: [
        ["Your friend sends you a link by email: “Look at this funny video!”. What should you do?", "Bạn gửi email kèm link “Xem video vui này!”. Em làm gì?", "Call my friend to check before clicking (gọi điện hỏi bạn trước khi bấm)."],
        ["Why is cracked software dangerous?", "Vì sao phần mềm bẻ khóa nguy hiểm?", "Because it often carries malware on purpose (vì thường bị gắn mã độc cố ý)."]
      ],
      tu: [["cracked software", "/krækt ˈsɒftweə(r)/", "phần mềm bẻ khóa"], ["USB drive", "/ˌjuː es ˈbiː draɪv/", "ổ USB"], ["anti-malware", "/ˌænti ˈmælweə(r)/", "chống phần mềm độc hại"], ["link", "/lɪŋk/", "liên kết"]],
      meo: "SGK (tr. 47). Có thể nhắc thêm: cập nhật hệ điều hành (Windows Update) để vá lỗ hổng bảo mật mà worm lợi dụng."
    },

    /* ===== 12. Bảng tổng kết 3 loại ===== */
    {
      ppt: 12, tieu: { vi: "Tổng kết ba loại phần mềm độc hại", en: "Summary of three types of malware" },
      giang: [
        ["Let's sum up the three types in a table: is it a complete program, how does it spread, and what harm does it do?", "Cùng tổng kết ba loại theo bảng: có hoàn chỉnh không, lây thế nào, tác hại gì?"],
        ["Virus: a piece of code attached to a program; it spreads when the infected program runs; it damages software and data.", "Virus: đoạn mã gắn với phần mềm; lây khi chạy phần mềm nhiễm; làm hỏng phần mềm, dữ liệu."],
        ["Trojan: spy software hidden in a useful-looking program; it steals information and takes control.", "Trojan: phần mềm nội gián ẩn trong chương trình tiện ích; đánh cắp thông tin, chiếm quyền."],
        ["Worm: a complete program; it uses security holes or tricks users; it damages software and data.", "Worm: phần mềm hoàn chỉnh; lợi dụng lỗ hổng hoặc lừa người dùng; làm hỏng phần mềm, dữ liệu."]
      ],
      hoiGV: [
        ["Which two types can spread by themselves?", "Hai loại nào có cơ chế lây nhiễm?", "Viruses and worms (virus và worm)."],
        ["Which type is used to steal information?", "Loại nào dùng để ăn cắp thông tin?", "Trojans (trojan)."]
      ],
      lenh: [["Copy the table into your notebook.", "Các em chép bảng vào vở."]],
      tu: [["complete", "/kəmˈpliːt/", "hoàn chỉnh"], ["infect", "/ɪnˈfekt/", "lây nhiễm"], ["steal", "/stiːl/", "đánh cắp"]],
      meo: "Câu hỏi SGK (tr. 47). Ô “Tính hoàn chỉnh” của Trojan ghi “Phần mềm nội gián” – đúng ý SGK (trojan là một phần mềm), có thể nói thêm “là phần mềm (hoàn chỉnh)”. Có thể bổ sung tác hại của worm: tống tiền (WannaCry), tấn công từ chối dịch vụ."
    },

    /* ===== 13. Slide trống phần 2 ===== */
    {
      ppt: 13, tieu: { vi: "Hoạt động 2: Có những loại phần mềm độc hại nào?", en: "Activity 2: What kinds of malware are there?" },
      giang: [
        ["Let's review part two. Is every piece of malware a virus? No. There are viruses, worms and trojans.", "Cùng ôn phần 2. Mọi phần mềm độc hại đều là virus? Không. Có virus, worm và trojan."],
        ["Remember: viruses and worms spread; trojans spy.", "Ghi nhớ: virus và worm lây lan; trojan làm nội gián."]
      ],
      hoiGV: [
        ["Can you name the four kinds of trojans?", "Em kể được bốn dạng trojan không?", "Spyware, keylogger, backdoor, rootkit."],
        ["What does a backdoor do?", "Backdoor làm gì?", "It makes a secret account to enter the computer secretly (tạo tài khoản bí mật để truy cập ngầm)."]
      ],
      tu: [["backdoor", "/ˈbækdɔː(r)/", "cửa sau"], ["rootkit", "/ˈruːtkɪt/", "phần mềm chiếm quyền cao nhất"], ["keylogger", "/ˈkiːlɒɡə(r)/", "phần mềm ghi bàn phím"]],
      meo: "Slide 13 trong PowerPoint chỉ có tiêu đề “PHẦN MỀM ĐỘC HẠI 2”, phần dưới để trống – có thể thầy định thêm nội dung. Dùng slide này để ôn nhanh hoặc bỏ qua."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2: Phần mềm độc hại", en: "Quick check 2: Malware" },
      khoi: [
        { hoi: {
          cau: { vi: "Loại phần mềm độc hại nào KHÔNG phải là phần mềm hoàn chỉnh, phải gắn vào phần mềm khác mới lây lan được?", en: "Which malware is NOT a complete program and must attach to another program to spread?" },
          chon: [{ vi: "Virus", en: "Virus" }, { vi: "Worm", en: "Worm" }, { vi: "Trojan", en: "Trojan" }, { vi: "Rootkit", en: "Rootkit" }],
          dung: 0,
          giai: { vi: "Virus chỉ là đoạn mã độc, phải gắn với một phần mềm mới phát tác và lây lan.", en: "A virus is only a piece of malicious code; it must attach to a program to work and spread." }
        } },
        { hoi: {
          cau: { vi: "Phần mềm ngầm ghi lại hoạt động của bàn phím và chuột là:", en: "Software that secretly records keyboard and mouse activity is a:" },
          chon: [{ vi: "Backdoor", en: "Backdoor" }, { vi: "Keylogger", en: "Keylogger" }, { vi: "Worm", en: "Worm" }, { vi: "Phần mềm diệt virus", en: "Antivirus program" }],
          dung: 1,
          giai: { vi: "Keylogger là một loại spyware ngầm ghi hoạt động của bàn phím và chuột.", en: "A keylogger is a kind of spyware that secretly records the keyboard and mouse." }
        } },
        { hoi: {
          cau: { vi: "Sâu WannaCry (2017) gây hại bằng cách:", en: "The WannaCry worm (2017) caused harm by:" },
          chon: [{ vi: "Làm nổ màn hình", en: "Making the screen explode" }, { vi: "Mã hóa dữ liệu trên ổ cứng và đòi tiền chuộc", en: "Encrypting data on the hard disk and demanding a ransom" }, { vi: "Gửi tin giả lên mạng xã hội", en: "Posting fake news on social networks" }, { vi: "Làm chậm bàn phím", en: "Slowing down the keyboard" }],
          dung: 1,
          giai: { vi: "WannaCry mã hóa toàn bộ thông tin trên đĩa cứng và đòi tiền chuộc mới cho phần mềm giải mã.", en: "WannaCry encrypted all the data on the hard disk and asked for a ransom to unlock it." }
        } }
      ],
      giang: [["Choose the correct answer.", "Chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 14. Thực hành ===== */
    {
      ppt: 14, tieu: { vi: "Thực hành: Windows Defender", en: "Practice: Windows Defender" },
      giang: [
        ["Now let's practise with Windows Defender. It is built into Windows 10 and runs in the background to protect the computer.", "Bây giờ thực hành với Windows Defender – phần mềm có sẵn trong Windows 10, tự chạy ngầm để bảo vệ máy."],
        ["Other antivirus programs are Kaspersky, Avast, McAfee, Norton and BKAV from Viet Nam.", "Các phần mềm diệt virus khác: Kaspersky, Avast, McAfee, Norton và BKAV của Việt Nam."],
        ["Defender updates new virus patterns automatically with Windows Update.", "Defender tự cập nhật mẫu virus mới qua Windows Update."]
      ],
      hoiGV: [["Which antivirus program is made in Viet Nam?", "Phần mềm diệt virus nào của Việt Nam?", "BKAV."]],
      tu: [["antivirus", "/ˈæntivaɪrəs/", "diệt virus"], ["built-in", "/ˌbɪlt ˈɪn/", "có sẵn, tích hợp"], ["in the background", "/ɪn ðə ˈbækɡraʊnd/", "chạy ngầm"], ["update", "/ˌʌpˈdeɪt/", "cập nhật"]],
      meo: "Thực hành SGK (tr. 47–49). Trên Windows 11 phần mềm có tên “Microsoft Defender”, mở từ “Windows Security” – các bước gần giống."
    },

    /* ===== 15. Video 1 ===== */
    {
      ppt: 15, tieu: { vi: "Làm mẫu: Mở Windows Security", en: "Demo: Opening Windows Security" },
      giang: [
        ["Watch me on the computer. Step 1: click Start, then Settings, or type “Defender” in the search box and press Enter.", "Xem thầy/cô làm mẫu trên máy. Bước 1: bấm Start, chọn Settings, hoặc gõ “Defender” vào ô tìm kiếm rồi nhấn Enter."],
        ["Choose Windows Security, then Virus & threat protection.", "Chọn Windows Security, rồi Virus & threat protection."]
      ],
      hoiGV: [["What is the quick way to open Defender?", "Cách nhanh để mở Defender là gì?", "Type “Defender” in the search box and press Enter (gõ Defender vào ô tìm kiếm)."]],
      lenh: [["Watch carefully, then do it on your computer.", "Xem kĩ rồi làm trên máy của em."]],
      tu: [["search box", "/sɜːtʃ bɒks/", "ô tìm kiếm"], ["threat", "/θret/", "mối đe dọa, nguy cơ"], ["settings", "/ˈsetɪŋz/", "cài đặt"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Tương ứng Hình 9.1 SGK."
    },

    /* ===== 16. Video 2 ===== */
    {
      ppt: 16, tieu: { vi: "Làm mẫu: Virus & threat protection", en: "Demo: Virus & threat protection" },
      giang: [
        ["Current threats shows the threats found in the latest scan.", "Current threats thống kê các nguy cơ tìm thấy trong lần quét gần nhất."],
        ["When Defender finds a threat, we can choose Quarantine, Remove or Allow on device, then click Start actions.", "Khi tìm thấy nguy cơ, có thể chọn Quarantine (cách li), Remove (xóa) hoặc Allow on device (cho phép), rồi bấm Start actions."],
        ["Quick scan checks the folders where viruses are often found.", "Quick scan quét nhanh các thư mục virus thường lây nhiễm."]
      ],
      hoiGV: [["What does Quick scan do?", "Quick scan làm gì?", "It checks the folders where threats are commonly found (quét các thư mục có nguy cơ cao)."]],
      tu: [["quarantine", "/ˈkwɒrəntiːn/", "cách li"], ["remove", "/rɪˈmuːv/", "gỡ bỏ, xóa"], ["scan", "/skæn/", "quét"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Tương ứng Hình 9.2 SGK. Video cho thấy Defender tìm thấy “PUABundler” (phần mềm có thể không mong muốn) – nên chọn Quarantine hoặc Remove, không chọn Allow."
    },

    /* ===== 17. Video 3 ===== */
    {
      ppt: 17, tieu: { vi: "Làm mẫu: Các kiểu quét", en: "Demo: Scan options" },
      giang: [
        ["In Scan options there are four kinds of scan.", "Trong Scan options có bốn kiểu quét."],
        ["Quick scan checks high-risk folders. Full scan checks all drives; it can take more than one hour. Custom scan checks only the folder you choose.", "Quick scan: thư mục nguy cơ cao. Full scan: tất cả ổ đĩa, có thể hơn 1 giờ. Custom scan: chỉ thư mục em chọn."],
        ["Windows Defender Offline scan restarts the computer; we won't use it today. Choose an option, then click Scan now.", "Windows Defender Offline scan khởi động lại máy, hôm nay không dùng. Chọn một kiểu rồi bấm Scan now."],
        ["Shortcut: right-click a folder and choose “Scan with Windows Defender”.", "Cách nhanh: nháy nút phải chuột vào thư mục, chọn “Scan with Windows Defender”."]
      ],
      hoiGV: [
        ["Which scan checks all the drives?", "Kiểu quét nào quét tất cả ổ đĩa?", "Full scan."],
        ["How can you scan only your USB drive?", "Làm sao chỉ quét ổ USB của em?", "Custom scan, or right-click the drive and choose Scan with Windows Defender (Custom scan hoặc nháy phải chuột)."]
      ],
      lenh: [["Now scan your Documents folder with Custom scan.", "Bây giờ các em quét thư mục Documents bằng Custom scan."]],
      tu: [["full scan", "/fʊl skæn/", "quét toàn bộ"], ["custom scan", "/ˈkʌstəm skæn/", "quét theo yêu cầu"], ["right-click", "/ˌraɪt ˈklɪk/", "nháy nút phải chuột"], ["folder", "/ˈfəʊldə(r)/", "thư mục"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Tương ứng Hình 9.3, 9.4 SGK (tr. 49)."
    },

    /* ===== 18. Slide trống ===== */
    {
      ppt: 18, tieu: { vi: "Học sinh thực hành trên máy", en: "Hands-on practice" },
      giang: [
        ["Now it's your turn. Open Windows Security and do a Quick scan.", "Đến lượt các em. Mở Windows Security và quét nhanh (Quick scan)."],
        ["When it finishes, tell me how many files were scanned and how many threats were found.", "Quét xong, cho thầy/cô biết đã quét bao nhiêu tệp và tìm thấy bao nhiêu nguy cơ."]
      ],
      hoiGV: [["How many threats were found on your computer?", "Máy của em tìm thấy bao nhiêu nguy cơ?", "0 threats found / … threats found (tự do)."]],
      lenh: [["Raise your hand when you finish.", "Làm xong thì giơ tay."], ["Don't change any other settings.", "Không thay đổi các cài đặt khác."]],
      tu: [["threats found", "/θrets faʊnd/", "nguy cơ tìm thấy"], ["finish", "/ˈfɪnɪʃ/", "hoàn thành"]],
      meo: "Slide 18 trong PowerPoint để trống (không có chữ, hình) – dùng làm thời gian học sinh tự thực hành. Dặn học sinh không tắt chức năng bảo vệ thời gian thực (Real-time protection)."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3: Phòng chống phần mềm độc hại", en: "Quick check 3: Protecting against malware" },
      khoi: [
        { hoi: {
          cau: { vi: "Muốn chỉ quét một thư mục (ví dụ ổ USB), em chọn kiểu quét nào?", en: "To scan only one folder (for example a USB drive), which scan do you choose?" },
          chon: [{ vi: "Quick scan", en: "Quick scan" }, { vi: "Full scan", en: "Full scan" }, { vi: "Custom scan", en: "Custom scan" }, { vi: "Windows Defender Offline scan", en: "Windows Defender Offline scan" }],
          dung: 2,
          giai: { vi: "Custom scan (quét theo yêu cầu) chỉ quét thư mục được chỉ ra.", en: "Custom scan checks only the folder you choose." }
        } },
        { hoi: {
          cau: { vi: "Việc nào dễ làm máy tính nhiễm phần mềm độc hại nhất?", en: "Which action is most likely to infect a computer with malware?" },
          chon: [{ vi: "Cập nhật Windows thường xuyên", en: "Updating Windows regularly" }, { vi: "Tải phần mềm bẻ khóa trên mạng", en: "Downloading cracked software from the Internet" }, { vi: "Bật Windows Defender", en: "Turning on Windows Defender" }, { vi: "Quét USB trước khi mở tệp", en: "Scanning a USB drive before opening files" }],
          dung: 1,
          giai: { vi: "Rất nhiều phần mềm bẻ khóa cho tải tự do bị gắn mã độc một cách cố ý.", en: "Many free cracked programs carry malware on purpose." }
        } },
        { hoi: {
          cau: { vi: "Windows Defender cập nhật các mẫu virus mới bằng cách nào?", en: "How does Windows Defender get new virus patterns?" },
          chon: [{ vi: "Học sinh tự gõ vào", en: "Students type them in" }, { vi: "Tự động qua Windows Update", en: "Automatically through Windows Update" }, { vi: "Không bao giờ cập nhật", en: "It never updates" }, { vi: "Chép từ USB của bạn", en: "Copying from a friend's USB" }],
          dung: 1,
          giai: { vi: "Defender tự động cập nhật mẫu virus mới mỗi khi hệ điều hành được cập nhật (Windows Update).", en: "Defender updates new virus patterns automatically whenever Windows is updated (Windows Update)." }
        } }
      ],
      giang: [["Choose the correct answer.", "Chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ---- Thêm: AI – deepfake và lừa đảo bằng AI ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "AI và lừa đảo: deepfake", en: "AI and scams: deepfakes" },
      khoi: [
        { p: { vi: "Kẻ lừa đảo dùng AI để giả giọng nói, giả khuôn mặt trong video (deepfake) hoặc viết tin nhắn giống thật. Ví dụ: cuộc gọi video “con đang cấp cứu, mẹ chuyển tiền gấp”.", en: "Scammers use AI to copy voices, fake faces in videos (deepfakes) or write messages that look real. Example: a video call: “Mum, I'm in hospital, send money now!”" } },
        { ds: [
          { vi: "Dấu hiệu: cuộc gọi ngắn, hình mờ hoặc giật, khẩu hình không khớp tiếng, luôn giục chuyển tiền gấp.", en: "Warning signs: a short call, a blurry or jerky picture, lips that don't match the voice, and pressure to send money quickly." },
          { vi: "Cách xử lí: cúp máy, gọi lại bằng số điện thoại quen thuộc; hỏi một câu chỉ người thật mới biết.", en: "What to do: hang up and call back on a number you know; ask a question only the real person knows." },
          { vi: "Hạn chế đăng nhiều ảnh, video, giọng nói của mình công khai – kẻ xấu dùng chúng để tạo deepfake.", en: "Don't post too many public photos, videos or voice recordings – bad people use them to make deepfakes." },
          { vi: "AI cũng giúp phòng vệ: bộ lọc thư rác, Defender dùng AI để phát hiện mã độc mới.", en: "AI also protects us: spam filters and Defender use AI to find new malware." }
        ] }
      ],
      giang: [
        ["AI is very useful, but scammers also use it. A deepfake can copy a face and a voice.", "AI rất hữu ích, nhưng kẻ lừa đảo cũng dùng nó. Deepfake có thể giả khuôn mặt và giọng nói."],
        ["If someone asks for money in a hurry, stop and check by calling back.", "Nếu ai đó giục chuyển tiền gấp, hãy dừng lại và gọi lại để kiểm tra."]
      ],
      hoiGV: [
        ["What is a deepfake?", "Deepfake là gì?", "A fake video, picture or voice made by AI (video, ảnh, giọng nói giả do AI tạo ra)."],
        ["Your “uncle” calls by video and asks for money, but the picture is blurry. What do you do?", "“Chú” gọi video xin tiền nhưng hình mờ. Em làm gì?", "Hang up and call him back on his real number; tell my parents (cúp máy, gọi lại số thật, báo bố mẹ)."]
      ],
      lenh: [["Discuss with your partner: have you seen a deepfake video?", "Thảo luận với bạn: em đã thấy video deepfake nào chưa?"]],
      tu: [["deepfake", "/ˈdiːpfeɪk/", "video/giọng giả do AI tạo"], ["hang up", "/hæŋ ʌp/", "cúp máy"], ["in a hurry", "/ɪn ə ˈhʌri/", "vội vàng, gấp"], ["spam filter", "/spæm ˈfɪltə(r)/", "bộ lọc thư rác"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT. Nội dung mở rộng, SGK không có. Không chiếu video deepfake thật của người cụ thể; chỉ mô tả dấu hiệu nhận biết."
    },

    /* ===== 19. Luyện tập ===== */
    {
      ppt: 19, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Exercise 1: risks on social networks: leaking personal information and bank accounts, being scammed, being bullied, and also fake news and addiction.", "Bài 1: nguy cơ trên mạng xã hội: lộ thông tin cá nhân, tài khoản ngân hàng, bị lừa, bị bắt nạt; còn có tin giả, nghiện mạng."],
        ["Exercise 2: we can get malware by downloading unknown software, copying files from external drives, or opening strange links.", "Bài 2: có thể nhiễm phần mềm độc hại khi tải phần mềm không rõ nguồn gốc, chép tệp từ ổ ngoài, mở link lạ."],
        ["To protect ourselves: install antivirus software, don't download unknown software, don't open strange links, and update the operating system.", "Phòng chống: cài phần mềm diệt virus, không tải phần mềm lạ, không mở link lạ, cập nhật hệ điều hành."]
      ],
      hoiGV: [["Before you open files from a friend's USB drive, what should you do?", "Trước khi mở tệp từ USB của bạn, em nên làm gì?", "Scan it with antivirus software (quét bằng phần mềm diệt virus)."]],
      tu: [["social network", "/ˈsəʊʃl ˈnetwɜːk/", "mạng xã hội"], ["external drive", "/ɪkˈstɜːnl draɪv/", "ổ đĩa ngoài"], ["install", "/ɪnˈstɔːl/", "cài đặt"]],
      meo: "Luyện tập SGK (tr. 49). Bài 2 nên ghép từng trường hợp với biện pháp tương ứng: chép từ USB → quét trước khi mở; tải phần mềm → chỉ tải từ trang chính thức; link lạ → gọi điện xác minh; lỗ hổng hệ điều hành → cập nhật Windows."
    },

    /* ===== 20. Vận dụng 1 – DoS ===== */
    {
      ppt: 20, tieu: { vi: "Vận dụng 1: Tấn công từ chối dịch vụ", en: "Application 1: Denial of Service attacks" },
      giang: [
        ["A Denial of Service attack floods a server with requests, so it is overloaded and other users cannot access it.", "Tấn công từ chối dịch vụ gửi ồ ạt yêu cầu tới máy chủ làm nó quá tải, người dùng khác không truy cập được."],
        ["When many infected computers attack at the same time, we call it DDoS – distributed denial of service.", "Khi nhiều máy bị nhiễm cùng tấn công một lúc, gọi là DDoS – tấn công từ chối dịch vụ phân tán."]
      ],
      hoiGV: [
        ["Why is a DoS attack hard to stop?", "Vì sao tấn công DoS khó chống?", "The requests look like normal users, and they come from many computers (yêu cầu giống người dùng thật, đến từ rất nhiều máy)."],
        ["How can your computer become part of a DoS attack?", "Máy của em có thể thành một phần của cuộc tấn công DoS như thế nào?", "If it is infected with a virus or worm, it can join a hidden army (nếu nhiễm virus/worm, nó thành “đội quân ngầm”)."]
      ],
      tu: [["request", "/rɪˈkwest/", "yêu cầu"], ["overload", "/ˌəʊvəˈləʊd/", "quá tải"], ["bandwidth", "/ˈbændwɪdθ/", "băng thông"], ["distributed", "/dɪˈstrɪbjuːtɪd/", "phân tán"]],
      meo: "Vận dụng 1 SGK (tr. 49) – yêu cầu tự tìm hiểu trên Internet nên nội dung slide là mở rộng, đúng. Nhấn mạnh liên hệ với SGK (tr. 46): máy nhiễm virus/worm trở thành “đội quân ngầm”."
    },

    /* ===== 21. Vận dụng 2 – worm ===== */
    {
      ppt: 21, tieu: { vi: "Vận dụng 2: Một loại worm và tác hại", en: "Application 2: A worm and its harm" },
      giang: [
        ["A worm can copy itself and spread to other computers.", "Worm có thể tự sao chép và lây sang các máy khác."],
        ["An email worm sends emails to everyone in your contact list. When someone opens it, their computer is infected too.", "Worm email gửi thư tới mọi địa chỉ trong danh bạ. Ai mở thư thì máy người đó cũng bị nhiễm."],
        ["Famous examples are ILOVEYOU in 2000 and WannaCry in 2017.", "Ví dụ nổi tiếng: ILOVEYOU (2000), WannaCry (2017)."]
      ],
      hoiGV: [["Why does an email worm spread so fast?", "Vì sao worm email lây rất nhanh?", "It sends itself to all your contacts, and people trust emails from friends (tự gửi tới mọi người trong danh bạ, người nhận tin thư của bạn bè)."]],
      tu: [["contact list", "/ˈkɒntækt lɪst/", "danh bạ"], ["copy itself", "/ˈkɒpi ɪtˈself/", "tự sao chép"], ["destroy", "/dɪˈstrɔɪ/", "phá hủy"]],
      meo: "Câu cuối slide “phá hủy dữ liệu cũng như phần cứng, phần mềm” hơi quá: theo SGK (tr. 46) virus/worm làm hỏng phần mềm, xóa dữ liệu, làm tê liệt hệ thống; rất hiếm mã độc làm hỏng phần cứng. Nên nói với học sinh theo SGK (không sửa trên slide vì là ý mở rộng, không hẳn sai)."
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
            ["malware", "phần mềm độc hại"],
            ["worm", "sâu máy tính"],
            ["spyware", "phần mềm gián điệp"],
            ["fake news", "tin giả"],
            ["scam", "lừa đảo"],
            ["cyberbullying", "bắt nạt trên mạng"],
            ["password", "mật khẩu"],
            ["personal information", "thông tin cá nhân"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “spyware” mean?", "“Spyware” nghĩa là gì?", "Software that steals information secretly (phần mềm gián điệp)."]],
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
            { cau: { vi: "Kể 3 nguy cơ trên mạng.", en: "Name three risks on the Internet." },
              dap: { vi: "Tin giả, lừa đảo, lộ thông tin cá nhân, bắt nạt trên mạng, nghiện mạng.", en: "Fake news, scams, leaking personal information, cyberbullying, Internet addiction." } },
            { cau: { vi: "Trojan được đặt tên theo câu chuyện nào?", en: "The trojan is named after which story?" },
              chon: ["Con ngựa thành Troa / the Trojan Horse", "Thánh Gióng / Saint Giong", "Cô bé Lọ Lem / Cinderella"], dung: 0,
              dap: { vi: "Con ngựa thành Troa (Trojan Horse) trong thần thoại Hy Lạp.", en: "The Trojan Horse in a Greek legend." } },
            { cau: { vi: "Hầu hết trạm wifi công cộng có mã hóa thông tin khi truyền không?", en: "Do most public Wi-Fi hotspots encrypt data?" },
              chon: ["Có / Yes", "Không / No"], dung: 1,
              dap: { vi: "Không – nên phải cẩn trọng khi dùng wifi công cộng.", en: "No – so be careful on public Wi-Fi." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Loại phần mềm độc hại nào là phần mềm hoàn chỉnh, lợi dụng lỗ hổng bảo mật để lây?", en: "Which malware is a complete program that uses security holes to spread?" },
              chon: ["Virus", "Worm", "Keylogger"], dung: 1,
              dap: { vi: "Worm (sâu máy tính).", en: "A worm." } },
            { cau: { vi: "Nói bằng tiếng Anh: “Đừng bao giờ nói mật khẩu cho người khác.”", en: "Say it in English: “Đừng bao giờ nói mật khẩu cho người khác.”" },
              dap: { vi: "“Never tell anyone your password.”", en: "“Never tell anyone your password.”" } },
            { cau: { vi: "Kiểu quét nào của Windows Defender quét tất cả các ổ đĩa?", en: "Which Windows Defender scan checks all the drives?" },
              chon: ["Quick scan", "Full scan", "Custom scan"], dung: 1,
              dap: { vi: "Full scan – có thể mất hơn 1 giờ.", en: "Full scan – it can take more than one hour." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Nêu 3 việc nên làm khi bị bắt nạt trên mạng.", en: "Name three things to do when you are bullied online." },
              dap: { vi: "Không trả lời/tranh luận; lưu bằng chứng; chia sẻ với bố mẹ, thầy cô; nghiêm trọng thì báo công an.", en: "Don't reply or argue; keep the evidence; tell parents or teachers; report to the police if it is serious." } },
            { cau: { vi: "Sâu Code Red (2001) gây thiệt hại khoảng bao nhiêu trong 10 ngày?", en: "How much damage did the Code Red worm (2001) cause in 10 days?" },
              chon: ["2 triệu đô la / 2 million dollars", "2 tỉ đô la / 2 billion dollars", "200 đô la / 200 dollars"], dung: 1,
              dap: { vi: "Khoảng 2 tỉ đô la.", en: "About 2 billion dollars." } },
            { cau: { vi: "Bạn gửi email có link lạ “Bấm vào đây nhận quà”. Em nên làm gì?", en: "A friend emails you a strange link: “Click here for a gift”. What should you do?" },
              dap: { vi: "Không bấm; gọi điện cho bạn để xác minh.", en: "Don't click; call your friend to check." } },
            { cau: { vi: "Mật khẩu “Hoa2009” có đủ mạnh không? Vì sao?", en: "Is “Hoa2009” a strong password? Why?" },
              dap: { vi: "Chưa: ngắn (7 kí tự), không có kí hiệu, dùng tên và năm sinh – dễ đoán.", en: "No: it is short (7 characters), has no symbol, and uses a name and birth year – easy to guess." } }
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
            { vi: "Mọi phần mềm độc hại đều là virus.", en: "All malware is a virus.", dung: false,
              giai: { vi: "Sai. Còn có worm và trojan.", en: "False. There are also worms and trojans." } },
            { vi: "Virus là đoạn mã độc, phải gắn với một phần mềm mới lây lan được.", en: "A virus is a piece of malicious code that must attach to a program to spread.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Nhận email có link từ bạn thân thì cứ bấm vào vì chắc chắn an toàn.", en: "If a link comes from your best friend's email, it is always safe to click.", dung: false,
              giai: { vi: "Sai. Tài khoản của bạn có thể bị chiếm; hãy gọi điện xác minh trước.", en: "False. Your friend's account may be hacked; call to check first." } },
            { vi: "Khi bị bắt nạt trên mạng, nên lưu giữ tất cả các bằng chứng.", en: "When you are bullied online, you should keep all the evidence.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Trojan chủ yếu nhằm ăn cắp thông tin và chiếm quyền sử dụng máy tính.", en: "Trojans mainly steal information and take control of the computer.", dung: true,
              giai: { vi: "Đúng. Trojan ít chú trọng tính năng lây nhiễm.", en: "True. Trojans care little about spreading." } },
            { vi: "Phần mềm bẻ khóa tải miễn phí trên mạng luôn an toàn.", en: "Free cracked software from the Internet is always safe.", dung: false,
              giai: { vi: "Sai. Rất nhiều phần mềm bẻ khóa bị gắn mã độc cố ý.", en: "False. Many cracked programs carry malware on purpose." } },
            { vi: "Quick scan quét tất cả các tệp trên mọi ổ đĩa.", en: "Quick scan checks every file on all drives.", dung: false,
              giai: { vi: "Sai. Đó là Full scan; Quick scan chỉ quét các thư mục có nguy cơ cao.", en: "False. That is Full scan; Quick scan checks only high-risk folders." } },
            { vi: "Mã OTP ngân hàng có thể đưa cho nhân viên ngân hàng gọi điện đến.", en: "You can give your bank OTP code to a bank employee who calls you.", dung: false,
              giai: { vi: "Sai. Không bao giờ đưa mã OTP cho bất kì ai.", en: "False. Never give your OTP code to anyone." } }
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
          { vi: "Mạng là môi trường giao tiếp nhanh chóng, thuận tiện nhưng ẩn chứa nhiều nguy cơ: tin giả, lừa đảo, lộ thông tin cá nhân, bắt nạt, nghiện mạng.", en: "The Internet is fast and convenient for communication, but it has many risks: fake news, scams, leaked personal information, bullying, addiction." },
          { vi: "Chỉ truy cập trang web tin cậy, giữ bí mật thông tin cá nhân, chỉ kết bạn với người quen; bị bắt nạt thì chia sẻ với người thân, thầy cô; không dùng Internet quá nhiều.", en: "Only visit trusted websites, keep personal information secret, only make friends with people you know; if you are bullied, tell your family or teachers; don't use the Internet too much." },
          { vi: "Virus và worm có khả năng lây nhiễm; trojan là phần mềm nội gián để ăn cắp thông tin, chiếm quyền trên máy.", en: "Viruses and worms can spread; trojans are spy software that steal information and take control of the computer." },
          { vi: "Không lấy phần mềm không rõ nguồn gốc, không mở link lạ; dùng phần mềm chống phần mềm độc hại (Windows Defender…).", en: "Don't get software from unknown sources or open strange links; use anti-malware software (Windows Defender…)." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Phần mềm nào là phần mềm nội gián, ẩn dưới vỏ bọc chương trình có ích?", en: "Exit ticket: which malware is spy software hidden inside a useful-looking program?" },
          chon: [{ vi: "Virus", en: "Virus" }, { vi: "Worm", en: "Worm" }, { vi: "Trojan", en: "Trojan" }, { vi: "Windows Defender", en: "Windows Defender" }],
          dung: 2,
          giai: { vi: "Trojan – như con ngựa thành Troa.", en: "A trojan – like the Trojan Horse." }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng; quét virus máy tính ở nhà bằng Windows Defender; đọc trước Bài 10.", en: "Homework: finish the exercises and applications; scan your home computer with Windows Defender; read Lesson 10." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What will you do from today to stay safe online? Tell me one thing.", "Từ hôm nay em sẽ làm gì để an toàn trên mạng? Nói một điều.", "I will change my password / I won't click strange links… (tự do)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 22. Cảm ơn ===== */
    {
      ppt: 22, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Stay safe online. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Hãy giữ an toàn trên mạng. Chào cả lớp!"]],
      lenh: [["Please turn off your computers and tidy up your desks.", "Các em tắt máy và sắp xếp bàn ghế gọn gàng."]]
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
              "cyberspace",
              "/ˈsaɪbəspeɪs/",
              "không gian mạng"
            ],
            [
              "scam",
              "/skæm/",
              "lừa đảo"
            ],
            [
              "personal information",
              "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/",
              "thông tin cá nhân"
            ],
            [
              "cyberbullying",
              "/ˈsaɪbəbʊliɪŋ/",
              "bắt nạt trên mạng"
            ],
            [
              "password",
              "/ˈpɑːswɜːd/",
              "mật khẩu"
            ],
            [
              "malware",
              "/ˈmælweə(r)/",
              "phần mềm độc hại"
            ],
            [
              "virus",
              "/ˈvaɪrəs/",
              "virus máy tính"
            ],
            [
              "trojan",
              "/ˈtrəʊdʒən/",
              "phần mềm trojan"
            ],
            [
              "antivirus",
              "/ˈæntivaɪrəs/",
              "phần mềm diệt virus"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "cyberspace",
        "/ˈsaɪbəspeɪs/",
        "không gian mạng"
      ],
      [
        "scam",
        "/skæm/",
        "lừa đảo"
      ],
      [
        "personal information",
        "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/",
        "thông tin cá nhân"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: cyberspace.",
        "Các em nghe và nhắc lại: cyberspace."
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
          "vi": "Máy tính Windows có Windows Security (Windows Defender), ti vi (hoặc máy chiếu); bài giảng song ngữ này.",
          "en": "A Windows computer with Windows Security (Windows Defender), TV (or projector); this bilingual slideshow."
        },
        {
          "vi": "Phòng máy để học sinh thực hành quét virus.",
          "en": "A computer room for students to practise scanning."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 9 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 9 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, tình huống “What would you do?” bằng tiếng Anh và Worksheet 9. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “I would …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, the English “What would you do?” situations and Worksheet 9. Beginner classes: Level 1 – only the word list and the frame “I would …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "cyberspace",
          "am": "/ˈsaɪbəspeɪs/",
          "nghia": "không gian mạng",
          "cau": "We must behave well in cyberspace too."
        },
        {
          "tu": "scam",
          "am": "/skæm/",
          "nghia": "lừa đảo",
          "cau": "Never send money to a stranger online – it may be a scam."
        },
        {
          "tu": "personal information",
          "am": "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/",
          "nghia": "thông tin cá nhân",
          "cau": "Do not post your personal information on social networks."
        },
        {
          "tu": "cyberbullying",
          "am": "/ˈsaɪbəbʊliɪŋ/",
          "nghia": "bắt nạt trên mạng",
          "cau": "Tell a trusted adult if you see cyberbullying."
        },
        {
          "tu": "password",
          "am": "/ˈpɑːswɜːd/",
          "nghia": "mật khẩu",
          "cau": "A strong password has letters, numbers and symbols."
        },
        {
          "tu": "malware",
          "am": "/ˈmælweə(r)/",
          "nghia": "phần mềm độc hại",
          "cau": "Malware can steal or delete your data."
        },
        {
          "tu": "virus",
          "am": "/ˈvaɪrəs/",
          "nghia": "virus máy tính",
          "cau": "A virus attaches itself to other files."
        },
        {
          "tu": "trojan",
          "am": "/ˈtrəʊdʒən/",
          "nghia": "phần mềm trojan",
          "cau": "A trojan looks useful but does harm secretly."
        },
        {
          "tu": "antivirus",
          "am": "/ˈæntivaɪrəs/",
          "nghia": "phần mềm diệt virus",
          "cau": "Keep your antivirus software up to date."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Khuyên bảo",
              "en": "Giving advice"
            },
            "mau": [
              "You should use a strong password.",
              "You shouldn't open links from strangers."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu cách xử lí tình huống",
              "en": "Saying what you would do"
            },
            "mau": [
              "I would block the person and take a screenshot.",
              "I would tell my parents or my teacher."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả tác hại",
              "en": "Describing harm"
            },
            "mau": [
              "A trojan can steal your passwords.",
              "Ransomware encrypts your files and asks for money."
            ]
          },
          {
            "chucNang": {
              "vi": "Hướng dẫn thao tác",
              "en": "Giving instructions"
            },
            "mau": [
              "Open Windows Security and choose Virus & threat protection.",
              "Right-click the folder and choose Scan."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi xử lí tình huống “What would you do?”, khi kiểm tra độ mạnh mật khẩu, khi đọc các bước quét virus và khi chơi trò chơi ôn tập.",
          "en": "Students use English when they handle “What would you do?” situations, test password strength, read the scanning steps and play the review games."
        }
      },
      "c4": {
        "content": {
          "vi": "Nguy cơ trên mạng: tin giả, lừa đảo, lộ thông tin, bắt nạt, nghiện; phần mềm độc hại: virus, sâu, trojan; phòng chống bằng Windows Defender.",
          "en": "Online risks: fake news, scams, leaked information, cyberbullying, addiction; malware: viruses, worms, trojans; protection with Windows Defender."
        },
        "communication": {
          "vi": "Dùng mẫu câu khuyên bảo, xử lí tình huống, mô tả tác hại, hướng dẫn.",
          "en": "Use frames to give advice, say what you would do, describe harm and give instructions."
        },
        "cognition": {
          "vi": "Nhận diện rủi ro; so sánh ba loại phần mềm độc hại; đánh giá mật khẩu.",
          "en": "Recognise risks; compare three kinds of malware; judge passwords."
        },
        "culture": {
          "vi": "Ứng xử văn minh, an toàn trên mạng; nhận biết video giả mạo (deepfake); báo người lớn tin cậy.",
          "en": "Behave safely and politely online; recognise deepfakes; tell a trusted adult."
        }
      },
      "phieu": {
        "tomTat": [
          "Online risks: fake news, scams, leaked personal information, cyberbullying and Internet addiction. Stay safe: protect personal information, do not trust strangers, keep evidence and report to trusted adults.",
          "Use strong passwords (letters, numbers, symbols) and two-step verification; never share an OTP.",
          "Malware is software made to do harm. A virus attaches to other files; a worm spreads by itself through networks; a trojan looks useful but does harm secretly.",
          "Malware can delete data, steal information, encrypt files for ransom or slow down networks.",
          "Protect yourself: no cracked software, scan USB drives, don't click strange links, keep antivirus (e.g. Windows Defender) up to date."
        ],
        "viDu": {
          "de": "A stranger sends you a message: “You won a phone! Click this link and enter your OTP.” What should you do?",
          "buoc": [
            "Step 1 – Notice the warning signs: a prize from a stranger, a link, a request for an OTP.",
            "Step 2 – Do not click the link and never share the OTP.",
            "Step 3 – Block the sender, take a screenshot and tell a trusted adult."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which kind of malware spreads by itself through networks?",
            "chon": [
              "virus",
              "worm",
              "trojan",
              "antivirus"
            ],
            "dung": 1,
            "dap": "B. worm."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "scam",
                "lừa đảo"
              ],
              [
                "malware",
                "phần mềm độc hại"
              ],
              [
                "password",
                "mật khẩu"
              ],
              [
                "cyberbullying",
                "bắt nạt trên mạng"
              ]
            ],
            "dap": "1 – lừa đảo; 2 – phần mềm độc hại; 3 – mật khẩu; 4 – bắt nạt trên mạng."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "It is safe to share your OTP with a friend.",
                "dung": false
              },
              {
                "en": "A trojan looks like useful software.",
                "dung": true
              },
              {
                "en": "Cracked software is a common way to get malware.",
                "dung": true
              },
              {
                "en": "A deepfake video is always easy to recognise.",
                "dung": false
              }
            ],
            "dap": "F – T – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: You ______ use the same password for every account. You ______ turn on two-step verification.",
            "dap": "shouldn't; should."
          },
          {
            "loai": "giaiThich",
            "de": "Someone posts mean comments about your friend online. What would you do? Write two English sentences.",
            "dap": "Example: I would take screenshots as evidence and block the person. Then I would tell my teacher or my parents."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 9 (An toàn trên không gian mạng)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nêu được một số nguy cơ trên mạng và cách phòng tránh.",
            "en": "Names some online risks and how to avoid them."
          },
          {
            "vi": "Phân biệt được virus, sâu, trojan và tác hại.",
            "en": "Tells viruses, worms and trojans apart and describes their harm."
          },
          {
            "vi": "Dùng được Windows Defender để quét máy, quét thư mục.",
            "en": "Uses Windows Defender to scan the computer and a folder."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: scam, malware, virus, worm, trojan, password.",
            "en": "Uses the key words correctly: scam, malware, virus, worm, trojan, password."
          },
          {
            "vi": "Nói được câu khuyên bảo với should / shouldn't và câu “I would …”.",
            "en": "Gives advice with should / shouldn't and says “I would …” sentences."
          }
        ],
        "exit": [
          {
            "vi": "Viết một lời khuyên bằng tiếng Anh để giữ an toàn tài khoản.",
            "en": "Write one English piece of advice to keep an account safe."
          },
          {
            "vi": "Nêu một điểm khác nhau giữa virus và sâu máy tính.",
            "en": "Give one difference between a virus and a worm."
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
          "vi": "Hình thành kiến thức 1: nguy cơ trên mạng và cách phòng tránh",
          "en": "New knowledge 1: online risks and staying safe"
        },
        "slide": [
          6,
          12
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nhận biết nguy cơ; biết cách phòng tránh; tạo mật khẩu mạnh.",
          "en": "Recognise risks; know how to stay safe; make strong passwords."
        },
        "noiDung": {
          "vi": "Năm nguy cơ; cách phòng tránh; Hoạt động 1; câu hỏi lộ mật khẩu, lừa đảo; tình huống; ô Python kiểm tra mật khẩu; câu hỏi nhanh 1.",
          "en": "Five risks; staying safe; Activity 1; questions on leaked passwords and scams; situations; the password-check Python cell; Quick check 1."
        },
        "sanPham": {
          "vi": "Cách xử lí các tình huống; mật khẩu mạnh (không dùng mật khẩu thật).",
          "en": "Ways to handle the situations; a strong sample password (not a real one)."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–7, giao Hoạt động 1 (slide 8), câu hỏi (slide 9), tình huống (slide 10).",
            "en": "T presents slides 6–7 and sets Activity 1 (slide 8), the questions (slide 9) and the situations (slide 10).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm xử lí tình huống; HS thử mật khẩu mẫu ở ô Python (slide 11).",
            "en": "Groups handle the situations; Ss test sample passwords in the Python cell (slide 11).",
            "noi": [
              [
                "Never type your real password here.",
                "Không bao giờ gõ mật khẩu thật vào đây."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trả lời “I would …”; làm câu hỏi nhanh 1 (slide 12).",
            "en": "Groups answer “I would …” and do Quick check 1 (slide 12).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt nguyên tắc an toàn và báo người lớn tin cậy.",
            "en": "T sums up the safety rules and stresses telling a trusted adult.",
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
          "vi": "Hình thành kiến thức 2: phần mềm độc hại",
          "en": "New knowledge 2: malware"
        },
        "slide": [
          13,
          19
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Phân biệt virus, sâu, trojan; nêu tác hại và cách phòng chống.",
          "en": "Tell viruses, worms and trojans apart; describe harm and protection."
        },
        "noiDung": {
          "vi": "Cách hoạt động của virus, sâu, trojan; tác hại; phòng chống; bảng tổng hợp; Hoạt động 2; câu hỏi nhanh 2.",
          "en": "How viruses, worms and trojans work; harm; protection; the summary table; Activity 2; Quick check 2."
        },
        "sanPham": {
          "vi": "Bảng so sánh ba loại phần mềm độc hại.",
          "en": "A table comparing three kinds of malware."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 14–17, giao Hoạt động 2 (slide 18).",
            "en": "T presents slides 14–17 and sets Activity 2 (slide 18).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS lập bảng so sánh theo cặp.",
            "en": "Ss build the comparison table in pairs.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Cặp trình bày; cả lớp làm câu hỏi nhanh 2 (slide 19).",
            "en": "Pairs present; the class does Quick check 2 (slide 19).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt đặc điểm và cách phòng chống.",
            "en": "T sums up the features and protection.",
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
          "vi": "Thực hành: quét virus bằng Windows Defender",
          "en": "Practice: scanning with Windows Defender"
        },
        "slide": [
          20,
          25
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Mở Windows Security, quét nhanh, quét tuỳ chọn, quét thư mục.",
          "en": "Open Windows Security and run quick, custom and folder scans."
        },
        "noiDung": {
          "vi": "Windows Defender; mở Windows Security; Virus & threat protection; tuỳ chọn quét; thực hành; câu hỏi nhanh 3.",
          "en": "Windows Defender; opening Windows Security; Virus & threat protection; scan options; hands-on practice; Quick check 3."
        },
        "sanPham": {
          "vi": "Máy được quét; HS ghi kết quả quét.",
          "en": "Computers scanned; Ss note the scan results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 20–23), giao thực hành (slide 24).",
            "en": "T demonstrates (slides 20–23) and sets the practice (slide 24).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thực hành trên máy theo lệnh tiếng Anh.",
            "en": "Ss practise on the computers following English instructions.",
            "noi": [
              [
                "Right-click the folder and choose Scan.",
                "Nhấp phải thư mục và chọn Scan."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS báo kết quả “No threats found” hoặc số mối đe doạ; làm câu hỏi nhanh 3 (slide 25).",
            "en": "Ss report “No threats found” or the number of threats and do Quick check 3 (slide 25).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV nhắc cập nhật phần mềm diệt virus thường xuyên.",
            "en": "T reminds Ss to keep antivirus software updated.",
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
          26,
          32
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nhận biết deepfake; vận dụng hiểu tấn công từ chối dịch vụ, sâu máy tính; củng cố.",
          "en": "Recognise deepfakes; understand DoS attacks and worms; consolidate."
        },
        "noiDung": {
          "vi": "AI và lừa đảo deepfake; bài tập SGK; vận dụng DoS, sâu; Ghép thẻ, Hộp quà, Đúng/Sai.",
          "en": "AI and deepfake scams; textbook exercises; DoS and worms; matching, mystery boxes, true/false."
        },
        "sanPham": {
          "vi": "Lời giải bài tập; kết quả trò chơi.",
          "en": "Exercise solutions; game results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu deepfake (slide 26), giao bài tập, vận dụng (slide 27–29), trò chơi (slide 30–32).",
            "en": "T presents deepfakes (slide 26), sets the exercises and applications (slides 27–29) and the games (slides 30–32).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm bài rồi chơi theo đội.",
            "en": "Ss solve, then play in teams.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày; đội trả lời.",
            "en": "Ss present; teams answer.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: khi có cuộc gọi lạ đòi tiền gấp, cúp máy và gọi lại người thân bằng số quen.",
            "en": "T concludes: if a strange call asks for money urgently, hang up and call the family member back on a known number.",
            "noi": [
              [
                "Hang up and call back on a number you know.",
                "Cúp máy và gọi lại bằng số em biết."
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
          "vi": "Ghi nhớ; phiếu ra lớp; Worksheet 9; chuẩn bị Bài 10.",
          "en": "Key points; exit ticket; Worksheet 9; preparing Lesson 10."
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
            "vi": "GV nhận xét, giao Worksheet 9, dặn chuẩn bị Bài 10 (slide 34).",
            "en": "T comments, sets Worksheet 9 and asks Ss to prepare Lesson 10 (slide 34).",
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
