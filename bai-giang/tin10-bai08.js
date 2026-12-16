/* Bài giảng song ngữ – Tin học 10 – Bài 8. Mạng máy tính trong cuộc sống hiện đại
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học. */
window.BAI_GIANG = {
  ma: "tin10-bai08",
  pptx: "tin10-bai08/",
  tieuDe: { vi: "Bài 8. Mạng máy tính trong cuộc sống hiện đại", en: "Lesson 8. Computer networks in modern life" },

  dich: {
    "BÀI 8:": "LESSON 8:",
    "MẠNG MÁY TÍNH TRONG CUỘC SỐNG HIỆN ĐẠI": "COMPUTER NETWORKS IN MODERN LIFE",
    "MỤC TIÊU": "OBJECTIVES",
    "Phân biệt mạng LAN và mạng Internet": "Tell the difference between a LAN and the Internet",
    "Ứng dụng của mạng máy tính trong cuộc sống": "Uses of computer networks in our lives",
    "Công nghệ dựa trên Internet: điện toán đám mây, kết nối vạn vật": "Internet-based technologies: cloud computing and the Internet of Things",
    "MẠNG LAN VÀ INTERNET 1": "LAN AND THE INTERNET 1",
    "VAI TRÒ CỦA INTERNET 2": "THE ROLE OF THE INTERNET 2",
    "ĐIỆN TOÁN ĐÁM MÂY 3": "CLOUD COMPUTING 3",
    "KẾT NỐI VẠN VẬT 4": "THE INTERNET OF THINGS 4",
    "Mạng máy tính": "Computer network",
    "Mạng cục bộ (LAN) và mạng diện rộng (WAN)": "Local area network (LAN) and wide area network (WAN)",
    "Hà Nội": "Hanoi",
    "Hải Phòng": "Hai Phong",
    "Đà Nẵng": "Da Nang",
    "TP Hồ Chí Minh": "Ho Chi Minh City",
    "Mạng cục bộ (LAN-Local Area Network) là mạng kết nối trong phạm vi địa lí nhỏ hẹp: gia đình, trường học, công ty, tòa nhà.": "A local area network (LAN) is a network that connects devices in a small area: a home, a school, a company, a building.",
    "Mạng diện rộng (WAN-Wide Area Network) là mạng liên kết các mạng LAN (trong phạm vi rộng: khu vực nhiều tòa nhà, một tỉnh, một quốc gia)": "A wide area network (WAN) is a network that links LANs together (over a large area: many buildings, a province, a country)",
    "Mạng Internet": "The Internet",
    "Mạng Internet là mạng diện rộng có quy mô toàn cầu.": "The Internet is a wide area network on a global scale.",
    "Thiết bị đầu cuối và thiết bị kết nối": "End devices and connecting devices",
    "Bộ chia (Hub)": "Hub",
    "Bộ chuyển mạch (Switch)": "Switch",
    "Bộ định tuyến (Router)": "Router",
    "Thiết bị đầu cuối": "End devices",
    "Thiết bị kết nối": "Connecting devices",
    "Phân biệt mạng cục bộ và mạng Internet": "Comparing a local area network and the Internet",
    "Ngoài Viettel, FPT, VNPT, còn có các nhà cung cấp dịch vụ Internet khác như: CMC Telecom, NetNam, SCTV, …": "Besides Viettel, FPT and VNPT, there are other Internet service providers such as CMC Telecom, NetNam, SCTV, …",
    "Trong giao tiếp cộng đồng": "In community communication",
    "Gia đình hạnh phúc quá!": "What a happy family!",
    "Phim này lúc nào chiếu vậy?": "When is this film on?",
    "Internet giúp mọi người liên lạc, trao đổi, kết nối thông tin, chia sẻ kiến thức, … bất cứ khi nào, ở bất cứ đâu mà không cần tiếp xúc trực tiếp.": "The Internet helps people contact each other, exchange and connect information, share knowledge, … at any time, anywhere, without meeting face to face.",
    "Trong giáo dục": "In education",
    "- Internet là nguồn thông tin khổng lồ về mọi lĩnh vực.": "- The Internet is a huge source of information on every subject.",
    "- Internet tạo ra các nền tảng học trực tuyến giúp mọi người có thể học từ xa mọi lúc mọi nơi.": "- The Internet creates online learning platforms, so people can study remotely at any time, anywhere.",
    "1. Ứng dụng của Internet đối với hoạt động giải trí: đọc báo, xem phim, nghe nhạc trực tuyến, trò chuyện trên các diễn đàn & mạng xã hội.": "1. Uses of the Internet for entertainment: reading the news, watching films, listening to music online, chatting on forums & social networks.",
    "2. Ứng dụng của Internet đối với hoạt động bảo vệ sức khỏe: sổ sức khỏe điện tử, ứng dụng giám sát sức khỏe từ xa.": "2. Uses of the Internet for health care: electronic health records, apps that monitor health remotely.",
    "a) Khái niệm về điện toán đám mây": "a) What is cloud computing?",
    "Cho đến nay, Trái đất đã nóng lên khoảng 1,1 độ C so với thời kỳ tiền công nghiệp. Khối lượng khí ô nhiễm thải ra trong suốt cuộc đời của trung bình 3 công dân Mỹ bị cho là sẽ g": "So far, the Earth has warmed by about 1.1 °C compared with the pre-industrial period. The amount of polluting gas given off during the lives of three average US citizens is said to …",
    "Điện toán đám mây: Mô hình cung cấp các tài nguyên máy tính cho người dùng thông qua mạng Internet. Các tài nguyên này bao gồm phần mềm, phần cứng, dịch vụ, …. Người dùng có thể sử dụng bất cứ tài nguyên nào trên đám mây chỉ cần có kết nối vào mạng Internet.": "Cloud computing: a model that provides computer resources to users over the Internet. These resources include software, hardware, services, … Users can use any resource in the cloud as long as they are connected to the Internet.",
    "b) Các loại dịch vụ đám mây cơ bản": "b) Basic types of cloud services",
    "Cho thuê phần mềm ứng dụng (Software as a Service – SaaS): Google Docs, Zoom": "Renting application software (Software as a Service – SaaS): Google Docs, Zoom",
    "Cho thuê nền tảng (Platform as a Service – PaaS): Google Maps": "Renting a platform (Platform as a Service – PaaS): Google Maps",
    "Cho thuê hạ tầng (Infrastructure as a Service – IaaS): Dropbox, Google Drive, iCloud": "Renting infrastructure (Infrastructure as a Service – IaaS): Dropbox, Google Drive, iCloud",
    "c) Lợi ích của dịch vụ đám mây": "c) Benefits of cloud services",
    "Tính mềm dẻo và độ sẵn sàng cao": "Flexibility and high availability",
    "Chất lượng cao": "High quality",
    "Kinh tế hơn": "Lower cost",
    "1. Bạn An thuê tài nguyên phần cứng. Cô Bình thuê tài nguyên phần mềm.": "1. An rents a hardware resource. Ms Binh rents a software resource.",
    "2. Thuê công cụ tin học trên Internet sẽ tiết kiệm chi phí hơn và luôn có sẵn.": "2. Renting IT tools over the Internet costs less, and they are always available.",
    "1. Báo điện tử không phải là dịch vụ đám mây vì không lưu trữ, quản lý, chia sẻ dữ liệu hay tài nguyên trên Internet.": "1. An online newspaper is not a cloud service because it does not store, manage or share data or resources for users over the Internet.",
    "2. Thư điện tử Gmail là dịch vụ đám mây.": "2. Gmail (email) is a cloud service.",
    "Kết nối vạn vật là gì?": "What is the Internet of Things?",
    "Kết nối vạn vật (Internet of Things - IoT): liên kết các thiết bị thông minh để tự động thu thập, trao đổi và xử lí dữ liệu phục vụ cho các mục đích khác nhau.": "The Internet of Things (IoT): linking smart devices so that they automatically collect, exchange and process data for different purposes.",
    "Ví dụ 1. Thu phí không dừng trên đường cao tốc": "Example 1. Non-stop (electronic) toll collection on expressways",
    "Ví dụ 2. Nhà thông minh": "Example 2. Smart home",
    "Lợi ích của việc dùng công tơ điện tử: công tơ điện tử hỗ trợ công nghệ đọc chỉ số công tơ tự động từ xa, tiết kiệm nhân lực đi kiểm tra và ghi số điện, có thể theo dõi và quản lý nhu cầu sử dụng điện hằng ngày.": "Benefits of electronic meters: they read the meter automatically from a distance, so fewer workers are needed to check and write down the numbers, and daily electricity use can be monitored and managed.",
    "Có nhiều cách kết nối thiết bị thông minh với nhau: Internet, Bluetooth, kết nối hồng ngoại, … Internet không phải là kết nối duy nhất cho thiết bị thông minh.": "Smart devices can be connected in many ways: the Internet, Bluetooth, infrared, … The Internet is not the only connection for smart devices.",
    "LUYỆN TẬP": "EXERCISES",
    "1. Thu phí không dừng giúp các nhà đầu tư, cơ quan quản lý nhà nước dễ dàng giám sát, quản lý và lưu vết từng giao dịch của phương tiện đồng thời đảm bảo lưu thông không dừng của phương tiện qua trạm thu phí với tỉ lệ chính xác cao, giảm tắc nghẽn giao thông.": "1. Non-stop toll collection helps investors and state agencies easily monitor, manage and record every payment of each vehicle. At the same time, vehicles pass the toll station without stopping, with high accuracy, so there are fewer traffic jams.",
    "2. Facebook, Youtube là dịch vụ đám mây vì nó sử dụng nền tảng điện toán đám mây, như nhận dạng ảnh bạn tag hay cho phép bạn lưu trữ không giới hạn status & comment. Các hình ảnh, video đăng trên facebook và youtube được lưu trữ trên các đám mây.": "2. Facebook and YouTube are cloud services because they use cloud computing platforms, for example recognising the photos you tag or letting you store unlimited statuses & comments. The photos and videos posted on Facebook and YouTube are stored in the cloud.",
    "VẬN DỤNG": "APPLICATION",
    "1. Ứng dụng điện toán đám mây của doanh nghiệp Việt Nam: mạng xã hội Zalo, ứng dụng CMC Cloud.": "1. Cloud computing applications of Vietnamese companies: the Zalo social network, CMC Cloud.",
    "2. Có thể biết được các vi phạm giao thông như: lái xe vượt quá tốc độ, đi vào làn đường cấm,…": "2. We can find traffic violations such as speeding, driving in a prohibited lane, …"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start Topic 2: Computer networks and the Internet.", "Hôm nay chúng ta bắt đầu Chủ đề 2: Mạng máy tính và Internet."],
        ["Lesson 8 is about computer networks in modern life.", "Bài 8 nói về mạng máy tính trong cuộc sống hiện đại."]
      ],
      hoiGV: [
        ["How do you connect to the Internet at home?", "Ở nhà em kết nối Internet bằng cách nào?", "By Wi-Fi or by 4G/5G mobile data (bằng wifi hoặc 4G/5G)."]
      ],
      lenh: [
        ["Open your textbooks to page 38, please.", "Các em mở sách trang 38."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["computer network", "/kəmˈpjuːtə(r) ˈnetwɜːk/", "mạng máy tính"], ["the Internet", "/ði ˈɪntənet/", "mạng Internet"], ["modern", "/ˈmɒdn/", "hiện đại"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, we will tell the difference between a LAN and the Internet.", "Thứ nhất, phân biệt mạng LAN và mạng Internet."],
        ["Second, we will see how computer networks change the way we live, study and work.", "Thứ hai, thấy mạng máy tính thay đổi cách ta sống, học tập và làm việc như thế nào."],
        ["Third, we will learn about two Internet-based technologies: cloud computing and the Internet of Things.", "Thứ ba, tìm hiểu hai công nghệ dựa trên Internet: điện toán đám mây và kết nối vạn vật."]
      ],
      hoiGV: [
        ["Who can read the third objective aloud?", "Em nào đọc to mục tiêu thứ ba?", "Internet-based technologies: cloud computing and the Internet of Things."],
        ["Have you ever heard the word “cloud” on a computer or a phone?", "Em đã bao giờ nghe từ “cloud – đám mây” trên máy tính hay điện thoại chưa?", "Yes: iCloud, Google Drive, OneDrive… (có: iCloud, Google Drive…)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["cloud computing", "/klaʊd kəmˈpjuːtɪŋ/", "điện toán đám mây"], ["Internet of Things (IoT)", "/ˈɪntənet əv θɪŋz/", "kết nối vạn vật"], ["technology", "/tekˈnɒlədʒi/", "công nghệ"]],
      meo: "Slide khớp phần “Sau bài này em sẽ” SGK (tr. 38). Mục tiêu 2 trong SGK nói rõ hơn: trình bày được những thay đổi về chất lượng cuộc sống, phương thức học tập và làm việc khi mạng máy tính được sử dụng rộng rãi."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "NETWORK",
          hang: [
            { dap: "INTERNET", vt: 1, goiY: { vi: "Mạng máy tính toàn cầu mà em dùng để xem YouTube, tìm thông tin.", en: "The global computer network that you use to watch YouTube and search for information." } },
            { dap: "ROUTER", vt: 4, goiY: { vi: "Thiết bị ở nhà (thường có ăng-ten) nối mạng trong nhà với Internet – bộ định tuyến.", en: "A box at home (often with antennas) that connects your home network to the Internet." } },
            { dap: "SWITCH", vt: 3, goiY: { vi: "Công tắc đèn trong tiếng Anh; trong mạng máy tính nó là bộ chuyển mạch.", en: "In English, a light … turns the light on and off. In a network, it is also a connecting device." } },
            { dap: "WIFI", vt: 0, goiY: { vi: "Kết nối mạng không dây mà em hay hỏi mật khẩu ở quán cà phê.", en: "The wireless connection that you often ask the password for in a café." } },
            { dap: "CLOUD", vt: 2, goiY: { vi: "Đám mây trên trời; Google Drive lưu ảnh “trên …”.", en: "A white thing in the sky; Google Drive keeps your photos “in the …”." } },
            { dap: "SERVER", vt: 2, goiY: { vi: "Máy tính mạnh cung cấp dịch vụ cho nhiều máy khác – máy chủ.", en: "A powerful computer that gives services to many other computers." } },
            { dap: "KEYBOARD", vt: 0, goiY: { vi: "Thiết bị vào dùng để gõ chữ (bàn phím).", en: "An input device that you use to type letters." } }
          ],
          loiKet: { vi: "NETWORK – mạng! Hôm nay ta học mạng máy tính trong cuộc sống hiện đại.", en: "NETWORK! Today we learn about computer networks in modern life." }
        } }
      ],
      giang: [
        ["Let's play a game! There are seven rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có bảy hàng ngang và một từ khóa bí mật."],
        ["The rows are English words about computers and the Internet that you use every day.", "Các hàng ngang là từ tiếng Anh về máy tính và Internet mà các em dùng hằng ngày."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "R-O-U-T-E-R…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "NETWORK – computers linked together (mạng)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Dẫn vào bài: từ khóa NETWORK. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Bốn nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Bốn nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has four parts.", "Bài học gồm bốn phần."],
        ["Part one: LAN and the Internet. Part two: the role of the Internet.", "Phần 1: mạng LAN và Internet. Phần 2: vai trò của Internet."],
        ["Part three: cloud computing. Part four: the Internet of Things.", "Phần 3: điện toán đám mây. Phần 4: kết nối vạn vật."]
      ],
      hoiGV: [
        ["A router has LAN ports and an INTERNET port. Why do we need to tell them apart?", "Bộ định tuyến có các cổng LAN và cổng INTERNET. Tại sao phải phân biệt?", "LAN ports connect devices inside the local network; the Internet port connects to the Internet service provider (cổng LAN nối các máy trong mạng, cổng Internet nối ra nhà cung cấp dịch vụ)."]
      ],
      tu: [["role", "/rəʊl/", "vai trò"], ["port", "/pɔːt/", "cổng"], ["router", "/ˈruːtə(r)/", "bộ định tuyến"]],
      meo: "Có thể dùng câu hỏi Khởi động SGK (tr. 38) ở slide này: router có cổng LAN và cổng INTERNET – vì sao phải phân biệt? (Router gửi dữ liệu có địa chỉ nơi nhận ngoài LAN qua cổng Internet.) Nếu có router cũ, mang vào lớp cho học sinh xem các cổng."
    },

    /* ===== 4. Mạng máy tính ===== */
    {
      ppt: 4, tieu: { vi: "Mạng máy tính", en: "A computer network" },
      giang: [
        ["This is a computer network. Computers, printers and servers are linked together so they can share data and resources.", "Đây là một mạng máy tính. Máy tính, máy in, máy chủ được nối với nhau để chia sẻ dữ liệu và tài nguyên."],
        ["In our school, the computer room is a small network.", "Ở trường ta, phòng máy là một mạng nhỏ."]
      ],
      hoiGV: [
        ["What devices can you see in this network?", "Em thấy những thiết bị nào trong mạng này?", "Computers, a printer, a server, a switch, a router (máy tính, máy in, máy chủ, switch, router)."],
        ["Why do we connect computers in a network?", "Vì sao ta nối các máy tính thành mạng?", "To share data, printers and the Internet connection (để chia sẻ dữ liệu, máy in, đường truyền Internet)."]
      ],
      tu: [["device", "/dɪˈvaɪs/", "thiết bị"], ["printer", "/ˈprɪntə(r)/", "máy in"], ["server", "/ˈsɜːvə(r)/", "máy chủ"], ["share", "/ʃeə(r)/", "chia sẻ"]],
      meo: "Tương ứng Hình 8.1 SGK (tr. 38): máy chủ, máy tính, máy in là thiết bị đầu cuối; Hub, Switch, Router là thiết bị kết nối."
    },

    /* ===== 5. LAN và WAN – bản đồ ===== */
    {
      ppt: 5, tieu: { vi: "Mạng cục bộ và mạng diện rộng", en: "LAN and WAN" },
      giang: [
        ["By geographical area, computer networks are divided into two kinds: local area networks, or LANs, and wide area networks, or WANs.", "Theo phạm vi địa lí, mạng máy tính chia thành hai loại: mạng cục bộ (LAN) và mạng diện rộng (WAN)."],
        ["Look at the map. Each city has its own LANs. When we link them, from Hanoi to Ho Chi Minh City, we get a WAN.", "Nhìn bản đồ. Mỗi thành phố có các mạng LAN riêng. Khi nối chúng lại, từ Hà Nội đến TP Hồ Chí Minh, ta được một mạng WAN."]
      ],
      hoiGV: [
        ["What does LAN stand for?", "LAN là viết tắt của gì?", "Local Area Network (mạng cục bộ)."],
        ["What does WAN stand for?", "WAN là viết tắt của gì?", "Wide Area Network (mạng diện rộng)."]
      ],
      tu: [["local area network (LAN)", "/ˈləʊkl ˈeəriə ˈnetwɜːk/", "mạng cục bộ"], ["wide area network (WAN)", "/waɪd ˈeəriə ˈnetwɜːk/", "mạng diện rộng"], ["stand for", "/stænd fɔː(r)/", "là viết tắt của"]]
    },

    /* ===== 6. Định nghĩa LAN, WAN ===== */
    {
      ppt: 6, tieu: { vi: "Định nghĩa LAN và WAN", en: "Defining LAN and WAN" },
      giang: [
        ["A LAN covers a small area, such as a home, a school or a company.", "Mạng LAN có phạm vi nhỏ như gia đình, trường học, công ty."],
        ["A WAN is made by linking LANs or single computers over a large area: a province, a country, or even the whole world.", "Mạng WAN được hình thành bằng cách liên kết các LAN hay các máy tính đơn lẻ trên phạm vi rộng: một tỉnh, một quốc gia, thậm chí toàn cầu."]
      ],
      hoiGV: [
        ["Is the network in our computer room a LAN or a WAN?", "Mạng phòng máy của trường ta là LAN hay WAN?", "A LAN (mạng cục bộ)."],
        ["Give an example of a WAN.", "Nêu một ví dụ về mạng WAN.", "The network of a bank with branches all over the country; the Internet (mạng của ngân hàng có chi nhánh khắp cả nước; Internet)."]
      ],
      tu: [["area", "/ˈeəriə/", "khu vực, phạm vi"], ["link", "/lɪŋk/", "liên kết"], ["province", "/ˈprɒvɪns/", "tỉnh"]],
      meo: "SGK (tr. 38): “Mạng diện rộng được hình thành bằng cách liên kết các LAN hay các máy tính đơn lẻ” – slide chỉ nêu “liên kết các mạng LAN”; nên nói thêm “hay các máy tính đơn lẻ”."
    },

    /* ===== 7. Internet ===== */
    {
      ppt: 7, tieu: { vi: "Mạng Internet", en: "The Internet" },
      giang: [
        ["The Internet is a wide area network on a global scale.", "Internet là mạng diện rộng có quy mô toàn cầu."],
        ["Homes, schools and offices set up their own LANs, then register with an Internet service provider to access the Internet.", "Gia đình, trường học, cơ quan lắp đặt mạng cục bộ, rồi đăng kí với nhà cung cấp dịch vụ Internet để truy cập Internet."],
        ["Nobody owns the Internet. Some international non-profit organisations coordinate addresses and domain names.", "Internet không của riêng ai. Một vài tổ chức quốc tế phi lợi nhuận điều phối địa chỉ, tên miền."]
      ],
      hoiGV: [
        ["Who owns the Internet?", "Ai sở hữu Internet?", "Nobody; there is no central authority (không ai, không có cơ quan quản lí tập trung)."],
        ["Activity 1: the Internet is used A. only in a family, B. only in an office, or C. all over the world?", "Hoạt động 1: phạm vi sử dụng của Internet là A. chỉ trong gia đình, B. chỉ trong một cơ quan, C. toàn cầu?", "C – all over the world (toàn cầu)."]
      ],
      tu: [["global", "/ˈɡləʊbl/", "toàn cầu"], ["Internet service provider (ISP)", "/ˈɪntənet ˈsɜːvɪs prəˈvaɪdə(r)/", "nhà cung cấp dịch vụ Internet"], ["access", "/ˈækses/", "truy cập"], ["own", "/əʊn/", "sở hữu"]]
    },

    /* ===== 8. Thiết bị đầu cuối, thiết bị kết nối ===== */
    {
      ppt: 8, tieu: { vi: "Thiết bị đầu cuối và thiết bị kết nối", en: "End devices and connecting devices" },
      giang: [
        ["Computers, printers and servers are end devices. Hubs, switches and routers are connecting devices.", "Máy tính, máy in, máy chủ là thiết bị đầu cuối. Hub, switch, router là thiết bị kết nối."],
        ["A hub or a switch only forwards data inside the LAN.", "Bộ chia hay bộ chuyển mạch chỉ chuyển tiếp dữ liệu trong nội bộ LAN."],
        ["A router connects LANs together. If the address of the receiver is not in the LAN, the router sends the data through the Internet port.", "Bộ định tuyến dùng để kết nối các LAN với nhau. Nếu địa chỉ nơi nhận không có trong LAN, router gửi dữ liệu theo cổng Internet."]
      ],
      hoiGV: [
        ["Is a printer an end device or a connecting device?", "Máy in là thiết bị đầu cuối hay thiết bị kết nối?", "An end device (thiết bị đầu cuối)."],
        ["Which device connects a LAN to the Internet?", "Thiết bị nào nối mạng LAN với Internet?", "The router (bộ định tuyến)."]
      ],
      tu: [["end device", "/end dɪˈvaɪs/", "thiết bị đầu cuối"], ["connecting device", "/kəˈnektɪŋ dɪˈvaɪs/", "thiết bị kết nối"], ["hub", "/hʌb/", "bộ chia"], ["switch", "/swɪtʃ/", "bộ chuyển mạch"], ["forward", "/ˈfɔːwəd/", "chuyển tiếp"]],
      meo: "Đã sửa trên trang web: “Bộ định tuyến(Router)” → “Bộ định tuyến (Router)” (thiếu dấu cách). Nguyên lí router theo SGK (tr. 39): địa chỉ nơi nhận không có trong LAN thì gửi theo cổng Internet."
    },

    /* ===== 9. Bảng so sánh ===== */
    {
      ppt: 9, tieu: { vi: "Phân biệt mạng cục bộ và Internet", en: "LAN vs. the Internet" },
      giang: [
        ["Let's compare a LAN and the Internet in three ways: area, connection and owner.", "Cùng so sánh LAN và Internet theo ba mặt: phạm vi, cách kết nối và sở hữu."],
        ["Area: a LAN is in an office or a home; the Internet is global.", "Phạm vi: LAN trong cơ quan, gia đình; Internet là toàn cầu."],
        ["Connection: a LAN connects directly through hubs, switches or Wi-Fi; the Internet connects through routers and service providers.", "Kết nối: LAN kết nối trực tiếp qua Hub, Switch, Wifi; Internet kết nối qua các router thông qua nhà cung cấp dịch vụ."],
        ["Owner: a LAN has an owner; the Internet has no owner.", "Sở hữu: LAN có chủ sở hữu; Internet không có chủ sở hữu."]
      ],
      hoiGV: [
        ["Who owns the LAN of our school?", "Ai sở hữu mạng LAN của trường ta?", "Our school (nhà trường)."],
        ["Which network has no owner?", "Mạng nào không có chủ sở hữu?", "The Internet."]
      ],
      lenh: [["Copy the table into your notebook.", "Các em chép bảng vào vở."]],
      tu: [["compare", "/kəmˈpeə(r)/", "so sánh"], ["owner", "/ˈəʊnə(r)/", "chủ sở hữu"], ["scale", "/skeɪl/", "quy mô"]],
      meo: "Bảng là ảnh chụp khung ghi nhớ SGK (tr. 39), chữ trong ảnh nên không dịch trên slide được – thầy/cô đọc bản tiếng Anh ở lời giảng. Trong ảnh có chữ bị đảo “Kết nối các qua Router” (đúng: “Kết nối qua các Router”) – lỗi nằm trong ảnh nên không sửa được trên trang web."
    },

    /* ===== 10. Hoạt động 1 ===== */
    {
      ppt: 10, tieu: { vi: "Hoạt động 1: Phân biệt Internet với mạng LAN", en: "Activity 1: The Internet vs. a LAN" },
      giang: [
        ["Activity 1. Question 1: the Internet is used A. only in a family, B. only in an office, C. all over the world.", "Hoạt động 1. Câu 1: phạm vi sử dụng của Internet là A. chỉ trong gia đình, B. chỉ trong một cơ quan, C. toàn cầu."],
        ["Question 2: how is a smartphone connected to the Internet? A. through 3G, 4G, 5G; B. indirectly through Wi-Fi; C. both A and B.", "Câu 2: điện thoại thông minh kết nối Internet bằng cách nào? A. qua 3G, 4G, 5G; B. gián tiếp qua wifi; C. cả A và B."]
      ],
      hoiGV: [
        ["What is the answer to question 1?", "Đáp án câu 1 là gì?", "C – all over the world (toàn cầu)."],
        ["What is the answer to question 2?", "Đáp án câu 2 là gì?", "C – both A and B (cả A và B)."]
      ],
      lenh: [["Show me your answer with your fingers: one for A, two for B, three for C.", "Giơ ngón tay chọn đáp án: một ngón là A, hai là B, ba là C."]],
      tu: [["smartphone", "/ˈsmɑːtfəʊn/", "điện thoại thông minh"], ["indirectly", "/ˌɪndəˈrektli/", "gián tiếp"], ["mobile data", "/ˈməʊbaɪl ˈdeɪtə/", "dữ liệu di động"]],
      meo: "Hoạt động 1 SGK (tr. 38) – slide là ảnh chụp SGK. Đáp án: 1C, 2C."
    },

    /* ===== 11. Nhà cung cấp dịch vụ Internet ===== */
    {
      ppt: 11, tieu: { vi: "Nhà cung cấp dịch vụ Internet", en: "Internet service providers" },
      giang: [
        ["To connect a phone, a computer or a TV to the Internet, we must register with an Internet service provider, or ISP.", "Để kết nối điện thoại, máy tính hay ti vi với Internet, phải đăng kí qua một nhà cung cấp dịch vụ Internet."],
        ["Besides Viettel, FPT and VNPT, there are CMC Telecom, NetNam, SCTV and others.", "Ngoài Viettel, FPT, VNPT còn có CMC Telecom, NetNam, SCTV…"]
      ],
      hoiGV: [
        ["Which Internet service provider does your family use?", "Gia đình em dùng dịch vụ của nhà cung cấp nào?", "My family uses Viettel / VNPT / FPT … (tự do)."],
        ["Do you know any other ISPs?", "Em còn biết nhà cung cấp nào khác?", "MobiFone, Vietnamobile, CMC, SCTV, NetNam…"]
      ],
      tu: [["register", "/ˈredʒɪstə(r)/", "đăng kí"], ["provider", "/prəˈvaɪdə(r)/", "nhà cung cấp"], ["service", "/ˈsɜːvɪs/", "dịch vụ"]],
      meo: "Câu hỏi SGK (tr. 39). Cho học sinh trả lời bằng mẫu câu: “My family uses …”."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Mạng máy tính của một trường học là:", en: "The computer network of a school is:" },
          chon: [{ vi: "Mạng cục bộ (LAN)", en: "A LAN" }, { vi: "Mạng Internet", en: "The Internet" }, { vi: "Mạng toàn cầu", en: "A global network" }, { vi: "Không phải mạng máy tính", en: "Not a computer network" }],
          dung: 0,
          giai: { vi: "Mạng LAN có phạm vi địa lí nhỏ như gia đình, trường học hay công ty.", en: "A LAN covers a small area such as a home, a school or a company." }
        } },
        { hoi: {
          cau: { vi: "Thiết bị nào dùng để kết nối các mạng LAN với nhau và với Internet?", en: "Which device connects LANs to each other and to the Internet?" },
          chon: [{ vi: "Bộ chia (Hub)", en: "Hub" }, { vi: "Bộ chuyển mạch (Switch)", en: "Switch" }, { vi: "Bộ định tuyến (Router)", en: "Router" }, { vi: "Máy in", en: "Printer" }],
          dung: 2,
          giai: { vi: "Hub, Switch chỉ chuyển tiếp dữ liệu trong nội bộ LAN; Router kết nối các LAN với nhau.", en: "A hub or a switch only forwards data inside a LAN; a router connects LANs together." }
        } },
        { hoi: {
          cau: { vi: "Phát biểu nào đúng về Internet?", en: "Which statement about the Internet is true?" },
          chon: [{ vi: "Internet thuộc sở hữu của một công ty Mỹ.", en: "The Internet is owned by an American company." }, { vi: "Internet là mạng diện rộng quy mô toàn cầu, không có chủ sở hữu.", en: "The Internet is a global WAN with no owner." }, { vi: "Internet chỉ dùng được trong một quốc gia.", en: "The Internet works only inside one country." }, { vi: "Internet là một mạng LAN rất lớn.", en: "The Internet is one very big LAN." }],
          dung: 1,
          giai: { vi: "Internet là mạng diện rộng có quy mô toàn cầu và không có chủ sở hữu.", en: "The Internet is a wide area network on a global scale, and it has no owner." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 12. Chuyển sang phần 2 ===== */
    {
      ppt: 12, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: the role of the Internet.", "Bây giờ chúng ta chuyển sang phần 2: vai trò của Internet."]],
      hoiGV: [["How many hours a day do you use the Internet? What for?", "Mỗi ngày em dùng Internet mấy giờ? Để làm gì?", "About two hours, to study and to watch videos (khoảng hai giờ, để học và xem video)."]],
      tu: [["role", "/rəʊl/", "vai trò"]]
    },

    /* ===== 13. Giao tiếp cộng đồng (video) ===== */
    {
      ppt: 13, tieu: { vi: "Vai trò của Internet trong giao tiếp cộng đồng", en: "The Internet in community communication" },
      giang: [
        ["The Internet has changed the way people interact with each other.", "Internet đã thay đổi cách mọi người tương tác với nhau."],
        ["We can contact people, share knowledge and ideas, and get feedback at once – anytime, anywhere, without meeting face to face.", "Ta có thể liên lạc, chia sẻ kiến thức, ý tưởng và nhận phản hồi ngay lập tức – mọi lúc, mọi nơi, không cần tiếp xúc trực tiếp."]
      ],
      hoiGV: [
        ["Which apps do you use to chat with your friends?", "Em dùng ứng dụng nào để trò chuyện với bạn bè?", "Zalo, Messenger, Facebook…"],
        ["Look at the messages. Can you say “What a happy family!” in Vietnamese?", "Nhìn các tin nhắn. “What a happy family!” tiếng Việt là gì?", "Gia đình hạnh phúc quá!"]
      ],
      tu: [["communicate", "/kəˈmjuːnɪkeɪt/", "giao tiếp"], ["interact", "/ˌɪntərˈækt/", "tương tác"], ["feedback", "/ˈfiːdbæk/", "phản hồi"], ["face to face", "/feɪs tə feɪs/", "trực tiếp, mặt đối mặt"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Đã sửa trên trang web: “chia sẽ kiến thức” → “chia sẻ kiến thức”."
    },

    /* ===== 14. Giáo dục – nguồn thông tin ===== */
    {
      ppt: 14, tieu: { vi: "Vai trò của Internet trong giáo dục (1)", en: "The Internet in education (1)" },
      giang: [
        ["The Internet makes education more effective.", "Internet giúp hoạt động giáo dục hiệu quả hơn."],
        ["It is a huge source of information on every subject. We can use online libraries of lessons and encyclopaedias.", "Đó là nguồn thông tin khổng lồ về mọi lĩnh vực. Ta có thể truy cập thư viện bài giảng, bách khoa toàn thư."]
      ],
      hoiGV: [["Which website do you use to look up information for your homework?", "Em dùng trang web nào để tra cứu thông tin làm bài tập?", "Wikipedia, online dictionaries, the school website… (tự do)."]],
      tu: [["education", "/ˌedʒuˈkeɪʃn/", "giáo dục"], ["source", "/sɔːs/", "nguồn"], ["encyclopaedia", "/ɪnˌsaɪkləˈpiːdiə/", "bách khoa toàn thư"]]
    },

    /* ===== 15. Giáo dục – học trực tuyến (video) ===== */
    {
      ppt: 15, tieu: { vi: "Vai trò của Internet trong giáo dục (2)", en: "The Internet in education (2)" },
      giang: [
        ["Online learning platforms let people study remotely, at any time and anywhere.", "Các nền tảng học trực tuyến giúp người học học từ xa, mọi lúc, mọi nơi."],
        ["So lifelong learning becomes real.", "Nhờ vậy, học tập suốt đời trở thành hiện thực."]
      ],
      hoiGV: [
        ["Have you ever studied online? Which platform did you use?", "Em đã học trực tuyến bao giờ chưa? Dùng nền tảng nào?", "Yes, on Zoom / Google Meet / K12Online… (tự do)."],
        ["What is good about online learning?", "Học trực tuyến có lợi gì?", "We can study at any time, anywhere (học mọi lúc, mọi nơi)."]
      ],
      tu: [["online learning", "/ˌɒnˈlaɪn ˈlɜːnɪŋ/", "học trực tuyến"], ["platform", "/ˈplætfɔːm/", "nền tảng"], ["remotely", "/rɪˈməʊtli/", "từ xa"], ["lifelong learning", "/ˈlaɪflɒŋ ˈlɜːnɪŋ/", "học tập suốt đời"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Khung ghi nhớ SGK (tr. 40): Internet là kho tri thức khổng lồ, giúp kết nối – giao tiếp dễ dàng, ảnh hưởng sâu sắc tới mọi lĩnh vực."
    },

    /* ===== 16. Câu hỏi phần 2 ===== */
    {
      ppt: 16, tieu: { vi: "Câu hỏi: Internet trong giải trí và sức khỏe", en: "Questions: the Internet for entertainment and health" },
      giang: [
        ["Question 1: for entertainment, we read the news, watch films, listen to music online, and chat on forums and social networks.", "Câu 1: giải trí – đọc báo, xem phim, nghe nhạc trực tuyến, trò chuyện trên diễn đàn và mạng xã hội."],
        ["Question 2: for health care, we have electronic health records and apps that monitor our health remotely.", "Câu 2: bảo vệ sức khỏe – sổ sức khỏe điện tử, ứng dụng giám sát sức khỏe từ xa."]
      ],
      hoiGV: [
        ["Can you give one more example for health care?", "Em nêu thêm một ví dụ về bảo vệ sức khỏe?", "Booking a doctor online, remote medical examination (đặt lịch khám trực tuyến, khám bệnh từ xa)."],
        ["What do you do on the Internet for fun?", "Em làm gì trên Internet để giải trí?", "I watch videos / play games / listen to music (tự do)."]
      ],
      tu: [["entertainment", "/ˌentəˈteɪnmənt/", "giải trí"], ["health care", "/helθ keə(r)/", "chăm sóc, bảo vệ sức khỏe"], ["social network", "/ˈsəʊʃl ˈnetwɜːk/", "mạng xã hội"], ["monitor", "/ˈmɒnɪtə(r)/", "giám sát, theo dõi"]],
      meo: "Câu hỏi SGK (tr. 40). Có thể nhắc thêm: dùng Internet giải trí có chừng mực, tránh nghiện game, mạng xã hội (liên hệ Bài 9 – An toàn trên không gian mạng)."
    },

    /* ---- Thêm: thảo luận – Internet trong cuộc sống của em ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thảo luận: Một ngày không có Internet", en: "Discussion: A day without the Internet" },
      khoi: [
        { p: { vi: "Làm nhóm đôi. Tưởng tượng ngày mai cả thành phố mất Internet. Trả lời bằng tiếng Anh theo câu mẫu.", en: "Work in pairs. Imagine there is no Internet in the whole city tomorrow. Answer in English with the sentence patterns." } },
        { ds: [
          { vi: "Em không làm được những việc gì? – “Without the Internet, I can't …”", en: "What can't you do? – “Without the Internet, I can't …”" },
          { vi: "Ai gặp khó khăn nhất: học sinh, bác sĩ, người bán hàng hay ngân hàng? Vì sao?", en: "Who has the biggest problem: students, doctors, shop owners or banks? Why? – “I think … because …”" },
          { vi: "Một việc em vẫn làm tốt khi không có Internet.", en: "One thing you can still do well without the Internet. – “I can still …”" }
        ] },
        { ma: "Without the Internet, I can't watch online lessons.\nI think banks have the biggest problem because\npeople can't pay by phone.\nI can still read books and play football." }
      ],
      giang: [
        ["Talk with your partner for two minutes. Then some pairs will share their ideas.", "Trao đổi với bạn hai phút. Sau đó vài cặp chia sẻ ý kiến."],
        ["Use the sentence patterns on the slide.", "Dùng các mẫu câu trên slide."]
      ],
      hoiGV: [
        ["What can't you do without the Internet?", "Không có Internet em không làm được gì?", "Without the Internet, I can't chat with my friends / study online…"],
        ["So, is the Internet important in our lives? Why?", "Vậy Internet có quan trọng trong cuộc sống không? Vì sao?", "Yes, it affects almost every area of life: communication, education, work… (có, nó ảnh hưởng hầu hết mọi lĩnh vực)."]
      ],
      lenh: [["Turn to your partner and discuss.", "Quay sang bạn bên cạnh và thảo luận."], ["Time's up. Which pair wants to share?", "Hết giờ. Cặp nào muốn chia sẻ?"]],
      tu: [["imagine", "/ɪˈmædʒɪn/", "tưởng tượng"], ["without", "/wɪˈðaʊt/", "không có"], ["affect", "/əˈfekt/", "ảnh hưởng"]],
      meo: "Hoạt động nói giúp học sinh tự rút ra khung ghi nhớ SGK (tr. 40): Internet ảnh hưởng sâu sắc tới mọi lĩnh vực, thay đổi cách làm việc, học tập và giao tiếp. Cho phép học sinh yếu trả lời bằng tiếng Việt rồi thầy/cô nhắc lại bằng tiếng Anh."
    },

    /* ===== 17. Chuyển sang phần 3 ===== */
    {
      ppt: 17, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [
        ["Part three: cloud computing.", "Phần 3: điện toán đám mây."],
        ["Activity 2: buy or rent? An has too many photos, so he rents storage on Google Drive. Ms Binh uses Google Docs on Google's servers instead of buying Word.", "Hoạt động 2: mua hay thuê? An có quá nhiều ảnh nên thuê chỗ lưu trữ trên Google Drive. Cô Bình dùng Google Docs trên máy chủ Google thay vì mua Word."]
      ],
      hoiGV: [["Where do you keep your photos when your phone is full?", "Khi điện thoại đầy bộ nhớ, em lưu ảnh ở đâu?", "On Google Photos / Google Drive / iCloud (trên đám mây)."]],
      tu: [["rent", "/rent/", "thuê"], ["buy", "/baɪ/", "mua"], ["storage", "/ˈstɔːrɪdʒ/", "chỗ lưu trữ"]],
      meo: "Có thể đọc Hoạt động 2 SGK (tr. 40) ở đây, đáp án có ở slide 23."
    },

    /* ===== 18. Khái niệm điện toán đám mây ===== */
    {
      ppt: 18, tieu: { vi: "Khái niệm điện toán đám mây", en: "What is cloud computing?" },
      giang: [
        ["Users do not know exactly where these services are. They are just “somewhere on the network” – we say “in the cloud”.", "Người dùng không biết dịch vụ được đặt cụ thể ở đâu, chỉ hình dung “đâu đó trên mạng” – nói ẩn dụ là “trên đám mây”."],
        ["Cloud computing means sharing network resources on demand over the Internet, for free or for a fee based on how much you use.", "Điện toán đám mây là chia sẻ tài nguyên mạng theo nhu cầu qua Internet, miễn phí hoặc trả phí theo mức sử dụng."],
        ["To use a cloud service, we register, agree on a usage limit if we pay, and get an account.", "Để dùng dịch vụ đám mây, ta đăng kí thuê bao, thỏa thuận hạn mức nếu trả phí và được cấp tài khoản."]
      ],
      hoiGV: [
        ["Why do we call it the “cloud”?", "Vì sao gọi là “đám mây”?", "Because users don't know where the servers are – they are “somewhere on the Internet” (vì người dùng không biết máy chủ ở đâu)."],
        ["Give two examples of cloud services.", "Nêu hai ví dụ về dịch vụ đám mây.", "Google Docs, Dropbox, Gmail, Google Drive…"]
      ],
      tu: [["resource", "/rɪˈsɔːs/", "tài nguyên"], ["on demand", "/ɒn dɪˈmɑːnd/", "theo nhu cầu"], ["account", "/əˈkaʊnt/", "tài khoản"], ["fee", "/fiː/", "phí"]],
      meo: "Định nghĩa trên slide đúng ý nhưng nên nhấn mạnh hai điểm của SGK (tr. 40–41): “theo nhu cầu” và “miễn phí hoặc trả phí theo hạn mức sử dụng”. Dòng chữ nhỏ màu trắng “Cho đến nay, Trái đất đã nóng lên…” (cỡ 8) là chữ trang trí trên hình tờ báo, không cần đọc (đã có bản dịch để không báo thiếu)."
    },

    /* ===== 19. Các loại dịch vụ đám mây (1) ===== */
    {
      ppt: 19, tieu: { vi: "Các loại dịch vụ đám mây: SaaS", en: "Types of cloud services: SaaS" },
      giang: [
        ["Cloud services mainly rent out software and hardware.", "Dịch vụ đám mây chủ yếu là cho thuê tài nguyên phần mềm và phần cứng."],
        ["Renting application software is called SaaS: Software as a Service. Google Docs and Zoom are examples.", "Cho thuê phần mềm ứng dụng gọi là SaaS – phần mềm như là dịch vụ. Ví dụ: Google Docs, Zoom."]
      ],
      hoiGV: [["What does SaaS stand for?", "SaaS là viết tắt của gì?", "Software as a Service (phần mềm như là dịch vụ)."]],
      tu: [["Software as a Service (SaaS)", "/ˈsɒftweə(r) əz ə ˈsɜːvɪs/", "phần mềm như là dịch vụ"], ["application software", "/ˌæplɪˈkeɪʃn ˈsɒftweə(r)/", "phần mềm ứng dụng"]],
      meo: "Đã sửa trên trang web (slide 19, 20, 21 – SmartArt): “Google Map” → “Google Maps” (tên đúng của dịch vụ). Ba slide 19–21 cùng một sơ đồ, hiệu ứng làm nổi lần lượt SaaS, PaaS, IaaS."
    },

    /* ===== 20. Các loại dịch vụ đám mây (2) ===== */
    {
      ppt: 20, tieu: { vi: "Các loại dịch vụ đám mây: PaaS", en: "Types of cloud services: PaaS" },
      giang: [
        ["Platform software is a tool to build other products, including application software.", "Phần mềm nền tảng là công cụ để làm ra các sản phẩm khác, trong đó có phần mềm ứng dụng."],
        ["Taxi and delivery apps need maps, so they pay to rent Google's digital map platform. Renting a platform is called PaaS: Platform as a Service.", "Ứng dụng đặt xe, giao hàng cần bản đồ nên trả tiền thuê nền tảng bản đồ số của Google. Cho thuê nền tảng gọi là PaaS – nền tảng như là dịch vụ."]
      ],
      hoiGV: [
        ["Why do taxi companies rent a map platform instead of making their own maps?", "Vì sao hãng taxi thuê nền tảng bản đồ thay vì tự làm bản đồ?", "Because making their own maps is very expensive (tự đầu tư rất tốn kém)."]
      ],
      tu: [["Platform as a Service (PaaS)", "/ˈplætfɔːm əz ə ˈsɜːvɪs/", "nền tảng như là dịch vụ"], ["digital map", "/ˈdɪdʒɪtl mæp/", "bản đồ số"], ["delivery", "/dɪˈlɪvəri/", "giao hàng"]],
      meo: "Lưu ý (SGK tr. 41): PaaS ở đây là các công ty phần mềm THUÊ nền tảng bản đồ số của Google (Google Maps Platform) để làm ứng dụng của họ. Còn người dùng mở ứng dụng Google Maps để tìm đường thì đó là dùng phần mềm ứng dụng miễn phí (SaaS) – nên nói rõ để học sinh không nhầm."
    },

    /* ===== 21. Các loại dịch vụ đám mây (3) ===== */
    {
      ppt: 21, tieu: { vi: "Các loại dịch vụ đám mây: IaaS", en: "Types of cloud services: IaaS" },
      giang: [
        ["Hardware such as servers and storage devices is part of the IT infrastructure. It can also be rented over the Internet.", "Phần cứng như máy chủ, thiết bị lưu trữ là thành phần của hạ tầng công nghệ thông tin, cũng có thể cho thuê qua Internet."],
        ["Storing files on Dropbox or Google Drive is one of the simplest examples. Renting infrastructure is called IaaS: Infrastructure as a Service.", "Lưu trữ trên Dropbox hay Google Drive là ví dụ đơn giản nhất. Cho thuê hạ tầng gọi là IaaS – hạ tầng như là dịch vụ."]
      ],
      hoiGV: [
        ["Name the three main types of cloud services.", "Kể tên ba loại dịch vụ đám mây chủ yếu.", "SaaS, PaaS and IaaS."],
        ["Google Drive: SaaS, PaaS or IaaS?", "Google Drive thuộc SaaS, PaaS hay IaaS?", "IaaS – renting storage (thuê chỗ lưu trữ – theo SGK)."]
      ],
      tu: [["Infrastructure as a Service (IaaS)", "/ˈɪnfrəstrʌktʃə(r) əz ə ˈsɜːvɪs/", "hạ tầng như là dịch vụ"], ["hardware", "/ˈhɑːdweə(r)/", "phần cứng"], ["infrastructure", "/ˈɪnfrəstrʌktʃə(r)/", "hạ tầng"]],
      meo: "Theo SGK (tr. 41), lưu trữ trên Dropbox/Google Drive là ví dụ thuê phần cứng (IaaS) đơn giản nhất – đề kiểm tra cũng theo cách xếp này. iCloud không có trong SGK nhưng cùng loại (lưu trữ trực tuyến)."
    },

    /* ===== 22. Lợi ích ===== */
    {
      ppt: 22, tieu: { vi: "Lợi ích của dịch vụ đám mây", en: "Benefits of cloud services" },
      giang: [
        ["Cloud services have three benefits.", "Dịch vụ đám mây có ba lợi ích."],
        ["Flexibility and high availability: you don't depend on your own device, time or place, as long as you have the Internet.", "Mềm dẻo, sẵn sàng cao: không lệ thuộc phương tiện cá nhân, thời gian, địa điểm, miễn là có Internet."],
        ["High quality: providers invest professionally, the software is tested by many users, and the infrastructure is stable and safe.", "Chất lượng cao: nhà cung cấp đầu tư chuyên nghiệp, phần mềm được kiểm định nhờ nhiều người dùng, hạ tầng ổn định, an toàn."],
        ["Lower cost: resources are shared by many people, and users pay only for what they use. Many services are free for individuals, like Gmail and Google Maps.", "Kinh tế hơn: tài nguyên chia sẻ cho nhiều người, người dùng chỉ trả theo mức sử dụng. Nhiều dịch vụ miễn phí với cá nhân như Gmail, Google Maps."]
      ],
      hoiGV: [
        ["What are the three benefits of cloud services?", "Ba lợi ích của dịch vụ đám mây là gì?", "Flexibility and high availability, high quality, lower cost (mềm dẻo – sẵn sàng cao, chất lượng cao, kinh tế hơn)."]
      ],
      tu: [["benefit", "/ˈbenɪfɪt/", "lợi ích"], ["flexibility", "/ˌfleksəˈbɪləti/", "tính mềm dẻo, linh hoạt"], ["availability", "/əˌveɪləˈbɪləti/", "độ sẵn sàng"], ["quality", "/ˈkwɒləti/", "chất lượng"]],
      meo: "Mục c SGK (tr. 41). Sơ đồ SmartArt chỉ có ba tiêu đề; phần giải thích nằm ở lời giảng."
    },

    /* ===== 23. Đáp án Hoạt động 2 ===== */
    {
      ppt: 23, tieu: { vi: "Hoạt động 2: Mua hay sử dụng thuê bao?", en: "Activity 2: Buy or subscribe?" },
      giang: [
        ["Question 1: An rents hardware – storage space. Ms Binh rents software – Google Docs.", "Câu 1: An thuê phần cứng – không gian lưu trữ. Cô Bình thuê phần mềm – Google Docs."],
        ["Question 2: renting IT tools over the Internet costs less and they are always available.", "Câu 2: thuê công cụ tin học qua Internet tiết kiệm chi phí hơn và luôn sẵn sàng."]
      ],
      hoiGV: [
        ["What other benefits are there compared with buying?", "So với tự mua còn lợi ích gì khác?", "No need to install, upgrade or repair; we can use it on any computer with the Internet; free if we use a little (không phải cài đặt, nâng cấp, bảo trì; dùng trên mọi máy có Internet; dùng ít thì miễn phí)."]
      ],
      tu: [["subscribe", "/səbˈskraɪb/", "thuê bao, đăng kí dùng"], ["install", "/ɪnˈstɔːl/", "cài đặt"], ["upgrade", "/ˌʌpˈɡreɪd/", "nâng cấp"]],
      meo: "Đáp án Hoạt động 2 SGK (tr. 40). Câu 2 trên slide khá ngắn, nên bổ sung: dùng ít thì không mất tiền, trả theo mức sử dụng; không phải tự cài đặt, nâng cấp; dùng mọi lúc, mọi nơi, trên mọi máy."
    },

    /* ===== 24. Câu hỏi phần 3 ===== */
    {
      ppt: 24, tieu: { vi: "Câu hỏi: báo điện tử, Gmail", en: "Questions: online newspapers and Gmail" },
      giang: [
        ["Question 1: is an online newspaper a cloud service? No. Readers only read the news; they do not rent IT resources.", "Câu 1: báo điện tử có phải dịch vụ đám mây? Không. Người đọc chỉ đọc tin, không thuê tài nguyên công nghệ thông tin."],
        ["Question 2: is Gmail a cloud service? Yes. The email software runs on Google's servers, and our emails are stored there.", "Câu 2: Gmail có phải dịch vụ đám mây? Có. Phần mềm thư chạy trên máy chủ Google, thư được lưu ở đó."]
      ],
      hoiGV: [
        ["Which type of cloud service is Gmail?", "Gmail thuộc loại dịch vụ đám mây nào?", "SaaS – application software (phần mềm ứng dụng)."]
      ],
      tu: [["online newspaper", "/ˌɒnˈlaɪn ˈnjuːzpeɪpə(r)/", "báo điện tử"], ["email", "/ˈiːmeɪl/", "thư điện tử"]],
      meo: "Câu hỏi SGK (tr. 41). Đã sửa trên trang web: “chia sẽ dữ liệu” → “chia sẻ dữ liệu”. Lí do ở câu 1 trên slide chưa thật chuẩn (báo điện tử vẫn lưu dữ liệu trên máy chủ); nên giải thích theo định nghĩa SGK: người đọc không đăng kí thuê bao, không thuê tài nguyên (phần mềm, nền tảng, hạ tầng) theo nhu cầu – chỉ đọc thông tin. Còn tòa soạn có thể thuê máy chủ đám mây để chạy báo."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2: SaaS, PaaS hay IaaS?", en: "Quick check 2: SaaS, PaaS or IaaS?" },
      khoi: [
        { hoi: {
          cau: { vi: "Lớp em học trực tuyến bằng Zoom. Đây là loại dịch vụ đám mây nào?", en: "Your class studies online with Zoom. Which type of cloud service is it?" },
          chon: [{ vi: "SaaS", en: "SaaS" }, { vi: "PaaS", en: "PaaS" }, { vi: "IaaS", en: "IaaS" }, { vi: "Không phải dịch vụ đám mây", en: "Not a cloud service" }],
          dung: 0,
          giai: { vi: "Zoom là phần mềm ứng dụng (tạo lớp học ảo) → SaaS.", en: "Zoom is application software (virtual classrooms) → SaaS." }
        } },
        { hoi: {
          cau: { vi: "Một công ty làm ứng dụng giao hàng trả tiền thuê nền tảng bản đồ số của Google. Đây là:", en: "A delivery app company pays to rent Google's digital map platform. This is:" },
          chon: [{ vi: "SaaS", en: "SaaS" }, { vi: "PaaS", en: "PaaS" }, { vi: "IaaS", en: "IaaS" }, { vi: "LAN", en: "LAN" }],
          dung: 1,
          giai: { vi: "Thuê nền tảng để làm phần mềm ứng dụng → PaaS.", en: "Renting a platform to build application software → PaaS." }
        } },
        { hoi: {
          cau: { vi: "Bạn An thuê thêm dung lượng lưu trữ ảnh trên Dropbox. Theo SGK, đây là:", en: "An rents more storage space for photos on Dropbox. According to the textbook, this is:" },
          chon: [{ vi: "SaaS", en: "SaaS" }, { vi: "PaaS", en: "PaaS" }, { vi: "IaaS", en: "IaaS" }, { vi: "Mua phần cứng", en: "Buying hardware" }],
          dung: 2,
          giai: { vi: "Lưu trữ trên Dropbox, Google Drive là ví dụ thuê hạ tầng (phần cứng) đơn giản nhất → IaaS.", en: "Storage on Dropbox or Google Drive is the simplest example of renting infrastructure (hardware) → IaaS." }
        } }
      ],
      giang: [["Choose the correct type of cloud service.", "Chọn đúng loại dịch vụ đám mây."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 25. Chuyển sang phần 4 ===== */
    {
      ppt: 25, tieu: { vi: "Chuyển sang phần 4", en: "Part 4" },
      giang: [
        ["Part four: the Internet of Things.", "Phần 4: kết nối vạn vật."],
        ["Activity 3: how does an electronic meter work? It has a microprocessor that reads the electricity numbers and regularly sends them to a data centre over the Internet.", "Hoạt động 3: công tơ điện tử làm việc thế nào? Công tơ có vi xử lí đọc chỉ số điện và đều đặn gửi về trung tâm dữ liệu qua Internet."]
      ],
      hoiGV: [["Who comes to read the electricity meter at your house every month?", "Hằng tháng ai đến ghi số điện ở nhà em?", "A worker from the electricity company – or nobody, if we have an electronic meter (nhân viên điện lực, hoặc không ai nếu là công tơ điện tử)."]],
      tu: [["electronic meter", "/ɪˌlekˈtrɒnɪk ˈmiːtə(r)/", "công tơ điện tử"], ["microprocessor", "/ˈmaɪkrəʊˌprəʊsesə(r)/", "vi xử lí"], ["data centre", "/ˈdeɪtə ˈsentə(r)/", "trung tâm dữ liệu"]],
      meo: "Có thể nêu Hoạt động 3 SGK (tr. 42) ở đây; đáp án ở slide 29."
    },

    /* ===== 26. IoT là gì ===== */
    {
      ppt: 26, tieu: { vi: "Kết nối vạn vật là gì?", en: "What is the Internet of Things?" },
      giang: [
        ["The idea of linking smart devices is the origin of the Internet of Things, or IoT.", "Ý tưởng liên kết thiết bị thông minh là nguồn gốc của kết nối vạn vật (IoT)."],
        ["IoT means linking smart devices so that they automatically collect, exchange and process data for different purposes.", "IoT là liên kết các thiết bị thông minh để tự động thu thập, trao đổi và xử lí dữ liệu phục vụ các mục đích khác nhau."],
        ["IoT can collect data over a large area, work in dangerous places, run all the time and give real-time data, and save labour costs.", "IoT thu thập dữ liệu trên diện rộng, làm việc ở nơi nguy hiểm, hoạt động liên tục, cho dữ liệu tức thời, và tiết kiệm chi phí nhân công."]
      ],
      hoiGV: [
        ["What does IoT stand for?", "IoT là viết tắt của gì?", "Internet of Things (kết nối vạn vật)."],
        ["Name a smart device in your home.", "Kể một thiết bị thông minh trong nhà em.", "A smart TV, a smart speaker, a security camera… (ti vi thông minh, loa thông minh, camera…)."]
      ],
      tu: [["smart device", "/smɑːt dɪˈvaɪs/", "thiết bị thông minh"], ["collect", "/kəˈlekt/", "thu thập"], ["exchange", "/ɪksˈtʃeɪndʒ/", "trao đổi"], ["real time", "/ˈrɪəl taɪm/", "thời gian thực"], ["sensor", "/ˈsensə(r)/", "cảm biến"]],
      meo: "Lợi ích của IoT (SGK tr. 42) không có trên slide, thầy/cô nói ở lời giảng. Khung ghi nhớ SGK (tr. 43): IoT là nội dung chủ chốt của cuộc cách mạng công nghiệp lần thứ tư."
    },

    /* ===== 27. Thu phí không dừng ===== */
    {
      ppt: 27, tieu: { vi: "Ví dụ 1: Thu phí không dừng", en: "Example 1: Electronic toll collection" },
      giang: [
        ["Cars have an RFID tag on the windscreen. RFID means Radio Frequency Identification.", "Ô tô dán thẻ RFID ở kính lái – thẻ định danh giao tiếp qua sóng radio."],
        ["When a car enters or leaves the expressway, a reader gets the data from the tag and sends it to the control system.", "Khi xe vào hay ra cao tốc, đầu đọc thu thông tin trên thẻ rồi truyền về hệ thống kiểm soát."],
        ["If there is enough money in the account, the system takes the fee and opens the barrier.", "Nếu tài khoản còn đủ tiền, hệ thống trừ phí và mở thanh chắn."]
      ],
      hoiGV: [
        ["Where is the RFID tag?", "Thẻ RFID dán ở đâu?", "On the windscreen of the car (ở kính lái ô tô)."],
        ["What happens if the account has no money?", "Nếu tài khoản hết tiền thì sao?", "The barrier does not open (thanh chắn không mở)."]
      ],
      tu: [["toll", "/təʊl/", "phí cầu đường"], ["RFID tag", "/ˈɑːr ef aɪ diː tæɡ/", "thẻ định danh bằng sóng radio"], ["expressway", "/ɪkˈspresweɪ/", "đường cao tốc"], ["barrier", "/ˈbæriə(r)/", "thanh chắn"]]
    },

    /* ===== 28. Nhà thông minh ===== */
    {
      ppt: 28, tieu: { vi: "Ví dụ 2: Nhà thông minh", en: "Example 2: Smart home" },
      giang: [
        ["In a smart home, sensors turn the air conditioner, water heater and lights on and off to save energy.", "Trong nhà thông minh, cảm biến tự bật tắt điều hòa, bình nóng lạnh, đèn để tiết kiệm năng lượng."],
        ["Door locks can recognise faces. The security system can send a message to the owner when needed.", "Khóa cửa nhận dạng khuôn mặt. Hệ thống chống đột nhập tự nhắn tin cho chủ nhà khi cần."],
        ["The whole system can be controlled over the Internet with a smartphone.", "Toàn bộ hệ thống được giám sát, điều phối qua Internet bằng điện thoại thông minh."]
      ],
      hoiGV: [
        ["What can a smart home do? Tell me one thing.", "Nhà thông minh làm được gì? Nêu một điều.", "It can turn off the lights automatically / open the door by face recognition… (tự tắt đèn, mở cửa bằng khuôn mặt…)."],
        ["What do we use to control a smart home from far away?", "Dùng gì để điều khiển nhà thông minh từ xa?", "A smartphone via the Internet (điện thoại thông minh qua Internet)."]
      ],
      tu: [["smart home", "/smɑːt həʊm/", "nhà thông minh"], ["air conditioner", "/ˈeə kəndɪʃənə(r)/", "điều hòa"], ["recognise", "/ˈrekəɡnaɪz/", "nhận dạng"], ["save energy", "/seɪv ˈenədʒi/", "tiết kiệm năng lượng"]]
    },

    /* ===== 29. Hoạt động 3 – công tơ điện tử ===== */
    {
      ppt: 29, tieu: { vi: "Hoạt động 3: Lợi ích của công tơ điện tử", en: "Activity 3: Benefits of electronic meters" },
      giang: [
        ["Electronic meters are read automatically from far away. Fewer workers are needed, and there are fewer mistakes.", "Công tơ điện tử được đọc tự động từ xa, cần ít nhân công hơn và ít sai sót hơn."],
        ["The electricity company and the customers can follow daily electricity use.", "Điện lực và khách hàng theo dõi được lượng điện dùng hằng ngày."]
      ],
      hoiGV: [["Is an electronic meter a smart device? Why?", "Công tơ điện tử có phải thiết bị thông minh không? Vì sao?", "Yes, it has a microprocessor and sends data automatically (có, nó có vi xử lí và tự động gửi dữ liệu)."]],
      tu: [["automatically", "/ˌɔːtəˈmætɪkli/", "một cách tự động"], ["customer", "/ˈkʌstəmə(r)/", "khách hàng"], ["mistake", "/mɪˈsteɪk/", "sai sót"]],
      meo: "Đáp án Hoạt động 3 SGK (tr. 42). Có thể thêm: lập hóa đơn tự động, phát hiện sự cố, trộm điện kịp thời."
    },

    /* ===== 30. Câu hỏi IoT ===== */
    {
      ppt: 30, tieu: { vi: "Câu hỏi: thiết bị IoT có nhất thiết nối qua Internet?", en: "Question: must IoT devices connect only through the Internet?" },
      giang: [
        ["In an IoT network, must smart devices connect only through the Internet? No.", "Trong mạng IoT, thiết bị thông minh có nhất thiết chỉ nối qua Internet? Không."],
        ["They can connect by Bluetooth, infrared, Wi-Fi in a LAN, or radio waves like RFID, and then go to the Internet through a hub.", "Chúng có thể nối qua Bluetooth, hồng ngoại, wifi trong mạng LAN, hay sóng radio như RFID, rồi qua một đầu mối mới ra Internet."]
      ],
      hoiGV: [["How does a TV remote control talk to the TV?", "Điều khiển ti vi “nói chuyện” với ti vi bằng gì?", "By infrared (bằng tia hồng ngoại)."]],
      tu: [["Bluetooth", "/ˈbluːtuːθ/", "Bluetooth (kết nối không dây tầm ngắn)"], ["infrared", "/ˌɪnfrəˈred/", "hồng ngoại"], ["wireless", "/ˈwaɪələs/", "không dây"]],
      meo: "Câu hỏi SGK (tr. 43). Ví dụ trong SGK: công tơ điện tử gửi về một đầu mối rồi mới chuyển về trung tâm dữ liệu qua Internet."
    },

    /* ---- Thêm: thảo luận – lớp học thông minh ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thảo luận: Thiết kế lớp học thông minh", en: "Discussion: Design a smart classroom" },
      khoi: [
        { p: { vi: "Làm nhóm 4 bạn. Chọn 3 thiết bị IoT cho lớp học của em: thiết bị đó thu thập dữ liệu gì và tự động làm gì?", en: "Work in groups of four. Choose three IoT devices for your classroom: what data does each device collect, and what does it do automatically?" } },
        { ds: [
          { vi: "Cảm biến nhiệt độ → tự bật quạt, điều hòa khi nóng.", en: "A temperature sensor → turns on the fans or air conditioner when it is hot." },
          { vi: "Cảm biến ánh sáng → tự bật đèn khi trời tối.", en: "A light sensor → turns on the lights when it is dark." },
          { vi: "Camera nhận dạng khuôn mặt → tự điểm danh.", en: "A face-recognition camera → takes attendance automatically." }
        ] },
        { ma: "Our smart classroom has a … sensor.\nIt collects data about …\nWhen …, it automatically …" }
      ],
      giang: [
        ["Work in groups. Design a smart classroom with three IoT devices.", "Làm nhóm. Thiết kế lớp học thông minh với ba thiết bị IoT."],
        ["Use the sentence patterns. Each group presents in English.", "Dùng mẫu câu. Mỗi nhóm trình bày bằng tiếng Anh."]
      ],
      hoiGV: [
        ["What data does your sensor collect?", "Cảm biến của nhóm em thu thập dữ liệu gì?", "Temperature / light / sound… (nhiệt độ, ánh sáng, âm thanh…)."],
        ["Is there any problem with a face-recognition camera in class?", "Camera nhận dạng khuôn mặt trong lớp có vấn đề gì không?", "Privacy – our face data must be kept safe (quyền riêng tư – dữ liệu khuôn mặt phải được bảo vệ)."]
      ],
      lenh: [["Work in groups of four. You have three minutes.", "Làm nhóm bốn bạn. Các em có ba phút."], ["Group two, please present your idea.", "Mời nhóm hai trình bày ý tưởng."]],
      tu: [["design", "/dɪˈzaɪn/", "thiết kế"], ["attendance", "/əˈtendəns/", "điểm danh"], ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"]],
      meo: "Gắn với khung ghi nhớ SGK (tr. 43): thiết bị có cảm biến, tự động kết nối, thu thập, trao đổi dữ liệu. Câu hỏi về quyền riêng tư dẫn sang Bài 9 (An toàn trên không gian mạng)."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3: Kết nối vạn vật", en: "Quick check 3: The Internet of Things" },
      khoi: [
        { hoi: {
          cau: { vi: "IoT là viết tắt của:", en: "IoT stands for:" },
          chon: [{ vi: "Internet of Things", en: "Internet of Things" }, { vi: "Input or Output", en: "Input or Output" }, { vi: "Internet of Teachers", en: "Internet of Teachers" }, { vi: "International Online Technology", en: "International Online Technology" }],
          dung: 0,
          giai: { vi: "IoT = Internet of Things – kết nối vạn vật.", en: "IoT = Internet of Things." }
        } },
        { hoi: {
          cau: { vi: "Trong hệ thống thu phí không dừng, thẻ dán trên kính ô tô là:", en: "In non-stop toll collection, the tag on the car windscreen is:" },
          chon: [{ vi: "Thẻ RFID", en: "An RFID tag" }, { vi: "Mã QR in trên giấy", en: "A printed QR code" }, { vi: "Thẻ nhớ USB", en: "A USB memory stick" }, { vi: "Vé giấy", en: "A paper ticket" }],
          dung: 0,
          giai: { vi: "Thẻ định danh giao tiếp qua sóng radio (RFID).", en: "A Radio Frequency Identification (RFID) tag." }
        } },
        { hoi: {
          cau: { vi: "Điều nào KHÔNG phải lợi ích của IoT?", en: "Which one is NOT a benefit of IoT?" },
          chon: [{ vi: "Thu thập dữ liệu trên diện rộng", en: "Collecting data over a large area" }, { vi: "Làm việc ở nơi nguy hiểm như lò phản ứng hạt nhân", en: "Working in dangerous places like nuclear reactors" }, { vi: "Cần nhiều người ghi chép thủ công hơn", en: "Needing more people to write down data by hand" }, { vi: "Cung cấp dữ liệu tức thời", en: "Giving real-time data" }],
          dung: 2,
          giai: { vi: "IoT tiết kiệm chi phí do giảm bớt lao động thu thập, xử lí thông tin thủ công.", en: "IoT saves money because it reduces manual work to collect and process data." }
        } }
      ],
      giang: [["Choose the correct answer.", "Chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 31. Luyện tập ===== */
    {
      ppt: 31, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Exercise 1: benefits of non-stop toll collection. Cars don't stop, so there are fewer traffic jams; we save time and fuel; every payment is recorded.", "Bài 1: lợi ích của thu phí không dừng. Xe không phải dừng nên giảm ùn tắc; tiết kiệm thời gian, nhiên liệu; mọi giao dịch được lưu vết."],
        ["Exercise 2: Facebook and YouTube are free, but sellers and advertisers must pay. Are they cloud services? Yes – the software runs on the provider's servers, and we pay based on use, like Gmail.", "Bài 2: Facebook, YouTube miễn phí nhưng bán hàng, quảng cáo thì trả tiền. Có phải dịch vụ đám mây? Có – phần mềm chạy trên máy chủ nhà cung cấp, trả phí theo mức sử dụng, giống Gmail."]
      ],
      hoiGV: [
        ["Which type of cloud service are Facebook and YouTube?", "Facebook, YouTube thuộc loại dịch vụ đám mây nào?", "SaaS (application software)."],
        ["Why is non-stop toll collection good for the environment?", "Vì sao thu phí không dừng tốt cho môi trường?", "Cars don't stop and start again, so they use less fuel and make less exhaust (xe không dừng – khởi động lại nên đỡ tốn nhiên liệu, ít khí thải)."]
      ],
      tu: [["traffic jam", "/ˈtræfɪk dʒæm/", "ùn tắc giao thông"], ["fuel", "/ˈfjuːəl/", "nhiên liệu"], ["advertise", "/ˈædvətaɪz/", "quảng cáo"]],
      meo: "Luyện tập SGK (tr. 43). Bài 2: lí do trên slide (dùng nền tảng đám mây, lưu trữ ảnh/video trên đám mây) đúng nhưng nên chốt theo định nghĩa SGK: phần mềm ứng dụng chạy trên máy chủ nhà cung cấp, người dùng đăng kí tài khoản, dùng qua Internet, miễn phí hoặc trả phí theo mức sử dụng → SaaS. Bài 1 có thể thêm: tiết kiệm nhiên liệu, giảm khí thải, không dùng tiền mặt."
    },

    /* ===== 32. Vận dụng ===== */
    {
      ppt: 32, tieu: { vi: "Vận dụng", en: "Application" },
      giang: [
        ["Application 1: a cloud application of a Vietnamese company – for example Zalo, CMC Cloud, Viettel Cloud, FPT Cloud.", "Vận dụng 1: ứng dụng đám mây của doanh nghiệp Việt Nam – ví dụ Zalo, CMC Cloud, Viettel Cloud, FPT Cloud."],
        ["Application 2: a tracking device on a truck sends its speed, position and time every 30 seconds. We can find speeding, driving in prohibited lanes or areas, and driving too long without a rest.", "Vận dụng 2: thiết bị giám sát hành trình gửi tốc độ, tọa độ, thời điểm mỗi 30 giây. Có thể biết vi phạm quá tốc độ, đi vào làn/khu vực cấm, lái xe liên tục quá thời gian."]
      ],
      hoiGV: [
        ["How many times does the tracking device send data in one hour?", "Trong 1 giờ thiết bị gửi dữ liệu bao nhiêu lần?", "3600 : 30 = 120 times (120 lần)."],
        ["Can you name another Vietnamese cloud service?", "Em kể thêm một dịch vụ đám mây của Việt Nam?", "Viettel Cloud, VNPT Cloud, FPT Cloud, Bizfly Cloud, MISA AMIS…"]
      ],
      tu: [["tracking device", "/ˈtrækɪŋ dɪˈvaɪs/", "thiết bị giám sát hành trình"], ["speeding", "/ˈspiːdɪŋ/", "chạy quá tốc độ"], ["violation", "/ˌvaɪəˈleɪʃn/", "vi phạm"], ["position", "/pəˈzɪʃn/", "vị trí, tọa độ"]],
      meo: "Vận dụng SGK (tr. 43). Câu 2 có thể thêm: lái xe liên tục quá thời gian cho phép, chạy sai tuyến, dừng đỗ sai quy định. Ô Python ở phần thêm tiếp theo mô phỏng cách máy chủ phát hiện xe chạy quá tốc độ."
    },

    /* ---- Thêm: thử ngay – bộ giám sát hành trình ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Thử ngay: máy chủ phát hiện xe quá tốc độ", en: "Try it: the server finds speeding" },
      khoi: [
        { p: { vi: "Cứ 30 giây thiết bị gửi quãng đường xe đã đi (mét). Máy chủ tính tốc độ (km/h) và cảnh báo khi vượt 80 km/h.", en: "Every 30 seconds the device sends the distance the truck has travelled (in metres). The server works out the speed (km/h) and warns when it is over 80 km/h." } },
        { py: "# Quãng đường (mét) xe đi được trong mỗi 30 giây\nquang_duong = [600, 650, 720, 800, 690, 560]\ngioi_han = 80  # km/h\nfor i in range(len(quang_duong)):\n    v = quang_duong[i] / 30 * 3.6   # m/s -> km/h\n    if v > gioi_han:\n        print(\"Lần\", i + 1, \":\", round(v), \"km/h - QUÁ TỐC ĐỘ!\")\n    else:\n        print(\"Lần\", i + 1, \":\", round(v), \"km/h - an toàn\")\nprint(\"Số lần gửi trong 1 giờ:\", 3600 // 30)" }
      ],
      giang: [
        ["Run the cell. The server checks every message from the truck automatically – no person needs to watch.", "Chạy ô. Máy chủ tự động kiểm tra từng lần xe gửi dữ liệu – không cần người theo dõi."],
        ["This is IoT: devices collect data, send it over the network, and the computer processes it.", "Đây là IoT: thiết bị thu thập dữ liệu, gửi qua mạng, máy tính xử lí."]
      ],
      hoiGV: [
        ["How many times was the truck speeding?", "Xe chạy quá tốc độ mấy lần?", "Three times: 86, 96 and 83 km/h (ba lần)."],
        ["Change the limit to 90. What happens?", "Đổi giới hạn thành 90. Kết quả thế nào?", "Only one warning: 96 km/h (chỉ còn một lần)."]
      ],
      lenh: [["Change the numbers and click Run.", "Đổi số rồi bấm Chạy."]],
      meo: "Học sinh chưa học Python (Bài 16 mới học), thầy/cô chỉ cần trình chiếu và bấm Chạy. Lần chạy đầu máy tải Python khoảng 10–30 giây, nên bấm Chạy trước khi vào tiết. Đổi m/30 s sang km/h: chia 30 rồi nhân 3,6."
    },

    /* ---- Thêm: AI và mạng máy tính ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "AI, điện toán đám mây và IoT", en: "AI, cloud computing and IoT" },
      khoi: [
        { p: { vi: "Các trợ lí AI (ChatGPT, Gemini, Copilot…) chạy trên máy chủ đám mây rất mạnh; điện thoại của em chỉ gửi câu hỏi qua Internet và nhận câu trả lời.", en: "AI assistants (ChatGPT, Gemini, Copilot…) run on very powerful cloud servers. Your phone only sends the question over the Internet and gets the answer back." } },
        { ds: [
          { vi: "Trợ lí AI trên đám mây là một dạng dịch vụ SaaS: dùng miễn phí hoặc trả phí theo mức sử dụng.", en: "A cloud AI assistant is a kind of SaaS: free, or you pay based on how much you use." },
          { vi: "AI + IoT: camera giao thông tự nhận dạng biển số; loa thông minh hiểu giọng nói để bật đèn.", en: "AI + IoT: traffic cameras read number plates automatically; smart speakers understand your voice and turn on the lights." },
          { vi: "Không có Internet thì hầu hết trợ lí AI không dùng được.", en: "Without the Internet, most AI assistants do not work." }
        ] },
        { ma: "I am a Grade 10 student. Explain the difference\nbetween SaaS, PaaS and IaaS with one simple\nexample for each. Use easy English." }
      ],
      giang: [
        ["When you use an AI chatbot, the hard work is done in the cloud, not on your phone.", "Khi em dùng chatbot AI, việc tính toán nặng được làm trên đám mây, không phải trên điện thoại."],
        ["You can ask AI to explain new words, but always check the answer with your textbook.", "Có thể nhờ AI giải thích từ mới, nhưng luôn kiểm tra lại với sách giáo khoa."]
      ],
      hoiGV: [
        ["Why can't most AI assistants work without the Internet?", "Vì sao hầu hết trợ lí AI không dùng được khi mất Internet?", "Because they run on cloud servers (vì chúng chạy trên máy chủ đám mây)."],
        ["If AI says “Google Drive is PaaS”, is it right according to our textbook?", "Nếu AI nói “Google Drive là PaaS” thì có đúng theo SGK không?", "No – the textbook says storage on Google Drive is IaaS (không, SGK xếp là IaaS)."]
      ],
      tu: [["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"], ["chatbot", "/ˈtʃætbɒt/", "chatbot, trợ lí trò chuyện"], ["number plate", "/ˈnʌmbə pleɪt/", "biển số xe"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT. Không đưa thông tin cá nhân vào câu hỏi gửi AI. Nếu phòng máy không có Internet, thầy/cô chỉ cần trình chiếu ví dụ."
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
            ["local area network", "mạng cục bộ"],
            ["wide area network", "mạng diện rộng"],
            ["router", "bộ định tuyến"],
            ["switch", "bộ chuyển mạch"],
            ["end device", "thiết bị đầu cuối"],
            ["cloud computing", "điện toán đám mây"],
            ["Internet of Things", "kết nối vạn vật"],
            ["smart home", "nhà thông minh"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “end device” mean?", "“End device” nghĩa là gì?", "A device at the end of the network, like a computer or a printer (thiết bị đầu cuối)."]],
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
            { cau: { vi: "Mạng có phạm vi toàn cầu là:", en: "Which network is global?" },
              chon: ["LAN", "Internet", "Mạng phòng máy / computer room network", "Bluetooth"], dung: 1,
              dap: { vi: "Internet là mạng diện rộng có quy mô toàn cầu.", en: "The Internet is a global wide area network." } },
            { cau: { vi: "Hub và Switch chuyển tiếp dữ liệu trong phạm vi nào?", en: "Where do hubs and switches forward data?" },
              chon: ["Trong nội bộ LAN / inside the LAN", "Ra Internet / to the Internet", "Giữa các quốc gia / between countries"], dung: 0,
              dap: { vi: "Chỉ trong nội bộ LAN; Router mới kết nối các LAN với nhau.", en: "Only inside the LAN; a router connects LANs together." } },
            { cau: { vi: "Kể tên 3 nhà cung cấp dịch vụ Internet ở Việt Nam.", en: "Name three Internet service providers in Viet Nam." },
              dap: { vi: "Viettel, VNPT, FPT (CMC, SCTV, NetNam…).", en: "Viettel, VNPT, FPT (CMC, SCTV, NetNam…)." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Google Docs thuộc loại dịch vụ đám mây nào?", en: "Which type of cloud service is Google Docs?" },
              chon: ["SaaS", "PaaS", "IaaS"], dung: 0,
              dap: { vi: "SaaS – phần mềm như là dịch vụ.", en: "SaaS – Software as a Service." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: IaaS là viết tắt của gì?", en: "Say it aloud in English: what does IaaS stand for?" },
              dap: { vi: "“Infrastructure as a Service” – hạ tầng như là dịch vụ.", en: "“Infrastructure as a Service.”" } },
            { cau: { vi: "Nêu 3 lợi ích của dịch vụ đám mây.", en: "Name three benefits of cloud services." },
              dap: { vi: "Mềm dẻo – sẵn sàng cao; chất lượng cao; kinh tế hơn.", en: "Flexibility and high availability; high quality; lower cost." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Thiết bị giám sát hành trình gửi dữ liệu 30 giây một lần. Trong 1 giờ gửi bao nhiêu lần?", en: "A tracking device sends data every 30 seconds. How many times does it send data in one hour?" },
              chon: ["60", "120", "30", "3600"], dung: 1,
              dap: { vi: "3600 : 30 = 120 lần.", en: "3600 ÷ 30 = 120 times." } },
            { cau: { vi: "Thiết bị IoT có nhất thiết chỉ nối với nhau qua Internet không?", en: "Must IoT devices connect only through the Internet?" },
              chon: ["Có / Yes", "Không / No"], dung: 1,
              dap: { vi: "Không: còn có Bluetooth, hồng ngoại, wifi, sóng radio (RFID)…", en: "No: they can also use Bluetooth, infrared, Wi-Fi, radio waves (RFID)…" } },
            { cau: { vi: "Gmail có phải là dịch vụ đám mây không?", en: "Is Gmail a cloud service?" },
              chon: ["Có / Yes", "Không / No"], dung: 0,
              dap: { vi: "Có – SGK nêu Gmail là dịch vụ đám mây miễn phí với người dùng cá nhân.", en: "Yes – the textbook says Gmail is a cloud service that is free for individuals." } },
            { cau: { vi: "Nêu một việc nhà thông minh có thể tự động làm.", en: "Name one thing a smart home can do automatically." },
              dap: { vi: "Tự bật tắt đèn, điều hòa; khóa cửa nhận dạng khuôn mặt; nhắn tin báo đột nhập…", en: "Turn the lights or air conditioner on and off; open the door by face recognition; send a message about a break-in…" } }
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
            { vi: "Mạng LAN có phạm vi địa lí nhỏ như gia đình, trường học, công ty.", en: "A LAN covers a small area such as a home, a school or a company.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Internet thuộc sở hữu của một tổ chức quốc tế.", en: "The Internet is owned by an international organisation.", dung: false,
              giai: { vi: "Sai. Internet không có chủ sở hữu; các tổ chức phi lợi nhuận chỉ điều phối địa chỉ, tên miền và tiêu chuẩn kĩ thuật.", en: "False. The Internet has no owner; non-profit organisations only coordinate addresses, domain names and technical standards." } },
            { vi: "Máy in là thiết bị kết nối.", en: "A printer is a connecting device.", dung: false,
              giai: { vi: "Sai. Máy in là thiết bị đầu cuối; Hub, Switch, Router là thiết bị kết nối.", en: "False. A printer is an end device; hubs, switches and routers are connecting devices." } },
            { vi: "Router gửi dữ liệu theo cổng Internet khi địa chỉ nơi nhận không có trong LAN.", en: "A router sends data through the Internet port when the receiver's address is not in the LAN.", dung: true,
              giai: { vi: "Đúng. Đó là nguyên lí hoạt động của bộ định tuyến.", en: "True. That is how a router works." } },
            { vi: "Zoom là ví dụ của dịch vụ IaaS.", en: "Zoom is an example of IaaS.", dung: false,
              giai: { vi: "Sai. Zoom là phần mềm ứng dụng → SaaS.", en: "False. Zoom is application software → SaaS." } },
            { vi: "Dùng dịch vụ đám mây, người dùng thường trả tiền theo mức sử dụng.", en: "With cloud services, users usually pay based on how much they use.", dung: true,
              giai: { vi: "Đúng. Nhiều dịch vụ còn miễn phí với cá nhân.", en: "True. Many services are even free for individuals." } },
            { vi: "Công tơ điện tử là một thiết bị thông minh.", en: "An electronic meter is a smart device.", dung: true,
              giai: { vi: "Đúng. Nó có vi xử lí, tự đọc chỉ số và gửi về đầu mối.", en: "True. It has a microprocessor, reads the numbers and sends them automatically." } },
            { vi: "Thiết bị IoT chỉ kết nối được qua Internet.", en: "IoT devices can only connect through the Internet.", dung: false,
              giai: { vi: "Sai. Còn có Bluetooth, hồng ngoại, wifi, sóng radio…", en: "False. They can also use Bluetooth, infrared, Wi-Fi, radio waves…" } }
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
          { vi: "LAN: phạm vi nhỏ, kết nối trực tiếp qua Hub, Switch, Wifi, có chủ sở hữu. Internet: mạng diện rộng toàn cầu, kết nối qua Router và nhà cung cấp dịch vụ, không có chủ sở hữu.", en: "LAN: small area, connected directly by hubs, switches, Wi-Fi, has an owner. The Internet: a global WAN, connected through routers and service providers, has no owner." },
          { vi: "Internet là kho tri thức khổng lồ, giúp kết nối, giao tiếp dễ dàng và thay đổi cách làm việc, học tập, giao tiếp.", en: "The Internet is a huge store of knowledge; it makes connecting and communicating easy and changes the way we work, study and communicate." },
          { vi: "Điện toán đám mây: phân phối tài nguyên CNTT theo nhu cầu qua Internet, trả theo mức sử dụng. Ba loại chính: SaaS, PaaS, IaaS.", en: "Cloud computing: delivering IT resources on demand over the Internet, paying for what you use. Three main types: SaaS, PaaS, IaaS." },
          { vi: "IoT: các thiết bị thông minh có cảm biến, phần mềm tự động kết nối, thu thập và trao đổi dữ liệu qua mạng – nội dung chủ chốt của cách mạng công nghiệp lần thứ tư.", en: "IoT: smart devices with sensors and software automatically connect, collect and exchange data over a network – a key part of the Fourth Industrial Revolution." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Thiết bị nào dùng để kết nối mạng LAN của gia đình em với Internet?", en: "Exit ticket: which device connects your home LAN to the Internet?" },
          chon: [{ vi: "Máy in", en: "A printer" }, { vi: "Bộ định tuyến (Router)", en: "A router" }, { vi: "Bàn phím", en: "A keyboard" }, { vi: "Màn hình", en: "A monitor" }],
          dung: 1,
          giai: { vi: "Router kết nối các LAN với nhau và với Internet.", en: "A router connects LANs to each other and to the Internet." }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng và đọc trước Bài 9: An toàn trên không gian mạng.", en: "Homework: finish the exercises and applications, and read Lesson 9: Safety in cyberspace." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between a LAN and the Internet?", "LAN và Internet khác nhau thế nào?", "A LAN is small and has an owner; the Internet is global and has no owner (LAN nhỏ, có chủ; Internet toàn cầu, không có chủ)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 33. Cảm ơn ===== */
    {
      ppt: 33, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "computer network",
              "/kəmˈpjuːtə ˈnetwɜːk/",
              "mạng máy tính"
            ],
            [
              "local area network (LAN)",
              "/ˈləʊkl ˈeəriə ˈnetwɜːk/",
              "mạng cục bộ"
            ],
            [
              "wide area network (WAN)",
              "/waɪd ˈeəriə ˈnetwɜːk/",
              "mạng diện rộng"
            ],
            [
              "Internet service provider (ISP)",
              "/ˈɪntənet ˈsɜːvɪs prəˈvaɪdə(r)/",
              "nhà cung cấp dịch vụ Internet"
            ],
            [
              "router",
              "/ˈruːtə(r)/",
              "bộ định tuyến"
            ],
            [
              "cloud computing",
              "/klaʊd kəmˈpjuːtɪŋ/",
              "điện toán đám mây"
            ],
            [
              "Software as a Service (SaaS)",
              "/ˈsɒftweər əz ə ˈsɜːvɪs/",
              "phần mềm như một dịch vụ"
            ],
            [
              "Internet of Things (IoT)",
              "/ˌɪntənet əv ˈθɪŋz/",
              "Internet vạn vật"
            ],
            [
              "sensor",
              "/ˈsensə(r)/",
              "cảm biến"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "computer network",
        "/kəmˈpjuːtə ˈnetwɜːk/",
        "mạng máy tính"
      ],
      [
        "local area network (LAN)",
        "/ˈləʊkl ˈeəriə ˈnetwɜːk/",
        "mạng cục bộ"
      ],
      [
        "wide area network (WAN)",
        "/waɪd ˈeəriə ˈnetwɜːk/",
        "mạng diện rộng"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: computer network.",
        "Các em nghe và nhắc lại: computer network."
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
          "vi": "Một bộ định tuyến (router) hoặc ảnh thiết bị mạng; một hoá đơn điện có công tơ điện tử (ảnh).",
          "en": "A router (or pictures of network devices); a photo of an electricity bill from an electronic meter."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 8 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 8 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, hai thảo luận bằng tiếng Anh và Worksheet 8. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “A LAN is … , but the Internet is …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, two English discussions and Worksheet 8. Beginner classes: Level 1 – only the word list and the frame “A LAN is …, but the Internet is …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "computer network",
          "am": "/kəmˈpjuːtə ˈnetwɜːk/",
          "nghia": "mạng máy tính",
          "cau": "A computer network lets devices share data and printers."
        },
        {
          "tu": "local area network (LAN)",
          "am": "/ˈləʊkl ˈeəriə ˈnetwɜːk/",
          "nghia": "mạng cục bộ",
          "cau": "Our school computer room has a LAN."
        },
        {
          "tu": "wide area network (WAN)",
          "am": "/waɪd ˈeəriə ˈnetwɜːk/",
          "nghia": "mạng diện rộng",
          "cau": "A bank uses a WAN to link its branches."
        },
        {
          "tu": "Internet service provider (ISP)",
          "am": "/ˈɪntənet ˈsɜːvɪs prəˈvaɪdə(r)/",
          "nghia": "nhà cung cấp dịch vụ Internet",
          "cau": "We pay an ISP to access the Internet."
        },
        {
          "tu": "router",
          "am": "/ˈruːtə(r)/",
          "nghia": "bộ định tuyến",
          "cau": "The router connects our home network to the Internet."
        },
        {
          "tu": "cloud computing",
          "am": "/klaʊd kəmˈpjuːtɪŋ/",
          "nghia": "điện toán đám mây",
          "cau": "With cloud computing, we rent resources on demand."
        },
        {
          "tu": "Software as a Service (SaaS)",
          "am": "/ˈsɒftweər əz ə ˈsɜːvɪs/",
          "nghia": "phần mềm như một dịch vụ",
          "cau": "Gmail is an example of SaaS."
        },
        {
          "tu": "Internet of Things (IoT)",
          "am": "/ˌɪntənet əv ˈθɪŋz/",
          "nghia": "Internet vạn vật",
          "cau": "In the Internet of Things, smart devices collect and exchange data."
        },
        {
          "tu": "sensor",
          "am": "/ˈsensə(r)/",
          "nghia": "cảm biến",
          "cau": "A sensor in a smart home detects people in the room."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "So sánh",
              "en": "Comparing"
            },
            "mau": [
              "A LAN covers a small area, but the Internet is global.",
              "Nobody owns the whole Internet, whereas a school owns its LAN."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu vai trò",
              "en": "Describing roles"
            },
            "mau": [
              "The Internet helps us study online.",
              "A router forwards data between networks."
            ]
          },
          {
            "chucNang": {
              "vi": "Phân loại",
              "en": "Classifying"
            },
            "mau": [
              "Google Docs is SaaS because we use the software online.",
              "A digital map for delivery apps is PaaS."
            ]
          },
          {
            "chucNang": {
              "vi": "Giả định, đề xuất",
              "en": "Imagining and suggesting"
            },
            "mau": [
              "Without the Internet, we could not send email.",
              "In a smart classroom, sensors could take attendance."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi so sánh LAN và Internet, khi thảo luận “một ngày không có Internet”, khi thiết kế lớp học thông minh và khi chơi trò chơi ôn tập.",
          "en": "Students use English when they compare a LAN with the Internet, discuss “a day without the Internet”, design a smart classroom and play the review games."
        }
      },
      "c4": {
        "content": {
          "vi": "Mạng máy tính, LAN, WAN, Internet; thiết bị đầu cuối, thiết bị kết nối; vai trò của Internet; điện toán đám mây (SaaS, PaaS, IaaS); Internet vạn vật.",
          "en": "Computer networks, LAN, WAN, the Internet; end and connecting devices; the role of the Internet; cloud computing (SaaS, PaaS, IaaS); the Internet of Things."
        },
        "communication": {
          "vi": "Dùng mẫu câu so sánh, nêu vai trò, phân loại, giả định, đề xuất.",
          "en": "Use frames to compare, describe roles, classify, imagine and suggest."
        },
        "cognition": {
          "vi": "So sánh mạng; phân loại dịch vụ đám mây; suy luận lợi ích của công tơ điện tử; thiết kế giải pháp IoT.",
          "en": "Compare networks; classify cloud services; reason about electronic meters; design an IoT solution."
        },
        "culture": {
          "vi": "Dùng Internet an toàn, cân bằng; tôn trọng quyền riêng tư khi dùng camera, cảm biến.",
          "en": "Use the Internet safely and in balance; respect privacy with cameras and sensors."
        }
      },
      "phieu": {
        "tomTat": [
          "A computer network connects devices so they can share data and resources. A LAN covers a small area; a WAN links LANs over a large area. The Internet is a global network of networks that nobody owns.",
          "End devices (computers, phones) send and receive data; connecting devices (switches, routers) forward it. We access the Internet through an ISP.",
          "The Internet supports communication, education, entertainment and health care.",
          "Cloud computing provides resources on demand for a fee: SaaS (software), PaaS (platforms), IaaS (infrastructure). Benefits: flexibility, availability, quality, lower cost.",
          "The Internet of Things connects smart devices that collect and exchange data in real time, e.g. electronic toll collection and smart homes."
        ],
        "viDu": {
          "de": "Classify three cloud services: Google Docs, a digital map for a delivery app, and renting a virtual server.",
          "buoc": [
            "Step 1 – Google Docs: we use ready-made software online → SaaS.",
            "Step 2 – A digital map that developers build their app on → PaaS.",
            "Step 3 – Renting a virtual server (hardware, storage) → IaaS."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which device forwards data between networks?",
            "chon": [
              "a printer",
              "a router",
              "a smartphone",
              "a monitor"
            ],
            "dung": 1,
            "dap": "B. a router."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "LAN",
                "mạng cục bộ"
              ],
              [
                "ISP",
                "nhà cung cấp dịch vụ Internet"
              ],
              [
                "cloud computing",
                "điện toán đám mây"
              ],
              [
                "sensor",
                "cảm biến"
              ]
            ],
            "dap": "1 – mạng cục bộ; 2 – nhà cung cấp dịch vụ Internet; 3 – điện toán đám mây; 4 – cảm biến."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "One company owns the whole Internet.",
                "dung": false
              },
              {
                "en": "Gmail is an example of SaaS.",
                "dung": true
              },
              {
                "en": "IoT devices can only connect through the Internet.",
                "dung": false
              },
              {
                "en": "A WAN can link LANs in different provinces.",
                "dung": true
              }
            ],
            "dap": "F – T – F – T."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: Electronic toll collection uses an ______ tag on the car, so the car does not need to ______ at the toll gate.",
            "dap": "RFID; stop."
          },
          {
            "loai": "giaiThich",
            "de": "Suggest one IoT idea for your classroom in one or two English sentences.",
            "dap": "Example: A sensor could turn off the lights and fans when the classroom is empty, so the school saves energy."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 8 (Mạng máy tính trong cuộc sống hiện đại)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Phân biệt được LAN, WAN và Internet; nêu vai trò thiết bị đầu cuối, thiết bị kết nối.",
            "en": "Tells LAN, WAN and the Internet apart; describes end and connecting devices."
          },
          {
            "vi": "Nêu được vai trò của Internet và một số dịch vụ điện toán đám mây.",
            "en": "Describes the role of the Internet and some cloud services."
          },
          {
            "vi": "Giải thích được IoT qua ví dụ.",
            "en": "Explains IoT with examples."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: LAN, WAN, ISP, router, cloud computing, IoT.",
            "en": "Uses the key words correctly: LAN, WAN, ISP, router, cloud computing, IoT."
          },
          {
            "vi": "Nói được câu so sánh và câu đề xuất theo mẫu.",
            "en": "Says comparison and suggestion sentences with the frames."
          }
        ],
        "exit": [
          {
            "vi": "Viết một câu tiếng Anh so sánh LAN và Internet.",
            "en": "Write one English sentence comparing a LAN and the Internet."
          },
          {
            "vi": "Kể một dịch vụ đám mây em dùng và cho biết nó thuộc loại nào.",
            "en": "Name one cloud service you use and say which type it is."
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
          "vi": "Hình thành kiến thức 1: mạng máy tính và Internet",
          "en": "New knowledge 1: computer networks and the Internet"
        },
        "slide": [
          6,
          14
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Phân biệt LAN, WAN, Internet; biết thiết bị đầu cuối, thiết bị kết nối, nhà cung cấp dịch vụ.",
          "en": "Tell LAN, WAN and the Internet apart; know end devices, connecting devices and ISPs."
        },
        "noiDung": {
          "vi": "Mạng máy tính; LAN, WAN; Internet; thiết bị; so sánh LAN – Internet; Hoạt động 1; ISP; câu hỏi nhanh 1.",
          "en": "Computer networks; LAN and WAN; the Internet; devices; LAN vs the Internet; Activity 1; ISPs; Quick check 1."
        },
        "sanPham": {
          "vi": "Bảng so sánh LAN – Internet; đáp án Hoạt động 1.",
          "en": "A LAN vs Internet table; Activity 1 answers."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–11, giao Hoạt động 1 (slide 12), giảng ISP (slide 13).",
            "en": "T presents slides 6–11, sets Activity 1 (slide 12) and presents ISPs (slide 13).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS lập bảng so sánh theo cặp.",
            "en": "Ss build a comparison table in pairs.",
            "noi": [
              [
                "Compare a LAN and the Internet with your partner.",
                "So sánh LAN và Internet cùng bạn."
              ]
            ]
          },
          "baoCao": {
            "vi": "Cặp đọc câu so sánh; cả lớp làm câu hỏi nhanh 1 (slide 14).",
            "en": "Pairs read comparison sentences; the class does Quick check 1 (slide 14).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: Internet là mạng toàn cầu, không ai sở hữu; ta truy cập qua ISP.",
            "en": "T concludes: the Internet is global, nobody owns it, and we access it through an ISP.",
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
          "vi": "Hình thành kiến thức 2: vai trò của Internet",
          "en": "New knowledge 2: the role of the Internet"
        },
        "slide": [
          15,
          20
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu vai trò của Internet trong giao tiếp, giáo dục, giải trí, y tế.",
          "en": "Describe the role of the Internet in communication, education, entertainment and health care."
        },
        "noiDung": {
          "vi": "Giao tiếp cộng đồng; giáo dục, học trực tuyến; câu hỏi giải trí, y tế; thảo luận “một ngày không có Internet”.",
          "en": "Community communication; education and online learning; questions on entertainment and health; the “day without the Internet” discussion."
        },
        "sanPham": {
          "vi": "Câu giả định của nhóm.",
          "en": "Groups' “without the Internet” sentences."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 16–18, nêu câu hỏi (slide 19), giao thảo luận (slide 20).",
            "en": "T presents slides 16–18, asks the questions (slide 19) and sets the discussion (slide 20).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm thảo luận, viết hai câu giả định.",
            "en": "Groups discuss and write two “without” sentences.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm đọc câu.",
            "en": "Groups read their sentences.",
            "noi": [
              [
                "What would change without the Internet?",
                "Không có Internet thì điều gì thay đổi?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt vai trò và nhắc dùng Internet cân bằng.",
            "en": "T sums up the roles and reminds Ss to use the Internet in balance.",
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
          "vi": "Hình thành kiến thức 3: điện toán đám mây",
          "en": "New knowledge 3: cloud computing"
        },
        "slide": [
          21,
          29
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hiểu điện toán đám mây; phân loại SaaS, PaaS, IaaS; nêu lợi ích.",
          "en": "Understand cloud computing; classify SaaS, PaaS and IaaS; give the benefits."
        },
        "noiDung": {
          "vi": "Khái niệm; ba loại dịch vụ; lợi ích; Hoạt động 2 mua hay thuê; câu hỏi báo điện tử, Gmail; câu hỏi nhanh 2.",
          "en": "The idea; three service types; benefits; Activity 2: buy or subscribe; questions on online newspapers and Gmail; Quick check 2."
        },
        "sanPham": {
          "vi": "Bảng phân loại dịch vụ; ý kiến mua hay thuê.",
          "en": "A table classifying services; opinions on buying or subscribing."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 22–26, giao Hoạt động 2 (slide 27) và câu hỏi (slide 28).",
            "en": "T presents slides 22–26 and sets Activity 2 (slide 27) and the questions (slide 28).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS phân loại dịch vụ theo cặp.",
            "en": "Ss classify services in pairs.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Cặp trả lời bằng mẫu “… is SaaS because …”; làm câu hỏi nhanh 2 (slide 29).",
            "en": "Pairs answer with “… is SaaS because …” and do Quick check 2 (slide 29).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt ba loại dịch vụ và lợi ích.",
            "en": "T sums up the three types and the benefits.",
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
          "vi": "Hình thành kiến thức 4: Internet vạn vật (IoT)",
          "en": "New knowledge 4: the Internet of Things"
        },
        "slide": [
          30,
          37
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Giải thích IoT qua ví dụ; đề xuất ứng dụng IoT.",
          "en": "Explain IoT with examples; suggest IoT uses."
        },
        "noiDung": {
          "vi": "Khái niệm IoT; thu phí tự động; nhà thông minh; Hoạt động 3 công tơ điện tử; câu hỏi kết nối; thảo luận lớp học thông minh; câu hỏi nhanh 3.",
          "en": "What IoT is; electronic toll collection; smart homes; Activity 3: electronic meters; the connection question; designing a smart classroom; Quick check 3."
        },
        "sanPham": {
          "vi": "Lợi ích của công tơ điện tử; ý tưởng lớp học thông minh.",
          "en": "Benefits of electronic meters; smart classroom ideas."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 31–33, giao Hoạt động 3 (slide 34), câu hỏi (slide 35), thảo luận (slide 36).",
            "en": "T presents slides 31–33 and sets Activity 3 (slide 34), the question (slide 35) and the discussion (slide 36).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm thiết kế lớp học thông minh.",
            "en": "Groups design a smart classroom.",
            "noi": [
              [
                "What sensors would you use?",
                "Em sẽ dùng cảm biến nào?"
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày bằng mẫu “A sensor could …”; làm câu hỏi nhanh 3 (slide 37).",
            "en": "Groups present with “A sensor could …” and do Quick check 3 (slide 37).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt IoT và nhắc quyền riêng tư.",
            "en": "T sums up IoT and reminds Ss about privacy.",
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
          38,
          44
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố; vận dụng thiết bị định vị phát hiện quá tốc độ; AI với đám mây, IoT.",
          "en": "Consolidate; apply tracking devices to find speeding; AI with the cloud and IoT."
        },
        "noiDung": {
          "vi": "Bài tập SGK; vận dụng; ô Python máy chủ phát hiện quá tốc độ; AI; Ghép thẻ, Hộp quà, Đúng/Sai.",
          "en": "Textbook exercises; the application; the speeding Python cell; AI; matching, mystery boxes, true/false."
        },
        "sanPham": {
          "vi": "Lời giải bài tập; kết quả Python; kết quả trò chơi.",
          "en": "Exercise solutions; Python output; game results."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập, vận dụng (slide 38–41), trò chơi (slide 42–44).",
            "en": "T sets the exercises and application (slides 38–41) and the games (slides 42–44).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm bài, chạy ô Python (slide 40), chơi theo đội.",
            "en": "Ss solve, run the Python cell (slide 40) and play in teams.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trình bày; đội trả lời trò chơi.",
            "en": "Ss present; teams answer the games.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chữa bài, tổng điểm.",
            "en": "T corrects and totals the points.",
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
          45,
          46
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Hệ thống ý chính; phiếu ra lớp.",
          "en": "Review the key points; exit ticket."
        },
        "noiDung": {
          "vi": "Ghi nhớ; phiếu ra lớp; Worksheet 8; chuẩn bị Bài 9.",
          "en": "Key points; exit ticket; Worksheet 8; preparing Lesson 9."
        },
        "sanPham": {
          "vi": "Phiếu ra lớp; nhiệm vụ về nhà.",
          "en": "Exit tickets; homework."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu tóm tắt và phiếu ra lớp (slide 45).",
            "en": "T shows the summary and exit ticket (slide 45).",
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
            "vi": "GV nhận xét, giao Worksheet 8, dặn chuẩn bị Bài 9 (slide 46).",
            "en": "T comments, sets Worksheet 8 and asks Ss to prepare Lesson 9 (slide 46).",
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
