/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 4. Giao thức mạng · 2 tiết (90 phút), khớp PPCT (2LT) · Chủ đề 2
   Nguồn: trang tóm tắt tin-hoc/tin12-bai04.html (theo SGK Tin học 12 KNTT); PPCT Tin học 12 của tổ (năng lực số 2.2.NC1a;
   AI 12.D2.MR2). Chưa đối chiếu với tệp PowerPoint Bài 4 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải theo nội dung bài; UDP, DNS (VNNIC nay thuộc Bộ Khoa học và
   Công nghệ) và lệnh ping là mở rộng theo trang tóm tắt; kết quả ping ở slide 16 là ví dụ minh hoạ.
   Hai chương trình Python tự viết, chỉ để minh hoạ: kiểm tra, đổi địa chỉ IPv4 giữa thập phân và nhị phân;
   mô phỏng TCP chia gói, đánh số, gói đến lộn xộn, mất một gói, xác nhận và gửi lại (thứ tự đến là cố định để dễ giảng).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai04/. */
window.BAI_GIANG = {
  ma: "tin12-bai04",
  tieuDe: { vi: "Bài 4. Giao thức mạng", en: "Lesson 4. Network protocols" },
  tomTat: "../tin-hoc/tin12-bai04.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Máy tính có Internet, ti vi (hoặc máy chiếu); phòng máy nối mạng để HS thử lệnh ping, ipconfig; bài giảng song ngữ này.", en: "A computer with Internet, TV (or projector); a networked lab so Ss can try ping and ipconfig; this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 4 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 4 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Ôn cách đổi số thập phân sang nhị phân (Tin học 10).", en: "Revise converting decimal numbers to binary (Informatics 10)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên giao thức và lệnh tiếng Anh, một phần Worksheet 4. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS giải thích đường đi của gói tin bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English protocol names and commands, part of Worksheet 4. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss explain a packet's journey in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 4; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "protocol", am: "/ˈprəʊtəkɒl/", nghia: "giao thức", cau: "Devices must follow the same protocol to talk." },
        { tu: "frame", am: "/freɪm/", nghia: "khung dữ liệu", cau: "Ethernet sends data in frames." },
        { tu: "checksum", am: "/ˈtʃeksʌm/", nghia: "mã kiểm tra", cau: "The checksum shows whether the data has errors." },
        { tu: "IP address", am: "/ˌaɪ ˈpiː əˌdres/", nghia: "địa chỉ IP", cau: "My computer's IP address is 192.168.1.10." },
        { tu: "routing", am: "/ˈruːtɪŋ/", nghia: "định tuyến", cau: "Routing finds the way for packets across the Internet." },
        { tu: "packet", am: "/ˈpækɪt/", nghia: "gói dữ liệu", cau: "TCP numbers every packet." },
        { tu: "acknowledgement", am: "/əkˈnɒlɪdʒmənt/", nghia: "sự xác nhận", cau: "The receiver sends an acknowledgement when the packets arrive." },
        { tu: "domain name", am: "/dəˈmeɪn ˌneɪm/", nghia: "tên miền", cau: "DNS turns a domain name into an IP address." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Định nghĩa", en: "Defining" }, mau: ["A protocol is a set of rules for sending data.", "An IP address is a number that identifies a device on a network."] },
          { chucNang: { vi: "Mô tả trình tự", en: "Describing a sequence" }, mau: ["First, TCP splits the data into packets.", "Then each router sends the packet to the next router."] },
          { chucNang: { vi: "Giải thích mục đích", en: "Explaining purpose" }, mau: ["Packets are numbered so that the receiver can put them in order.", "A checksum is added in order to find errors."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên giao thức (HTTP, TCP, IP, DNS), lệnh ping, ipconfig và kết quả hai chương trình.", en: "Ss use English when they read protocol names (HTTP, TCP, IP, DNS), the ping and ipconfig commands and the output of the two programs." }
      },
      c4: {
        content: { vi: "Khái niệm, vai trò giao thức mạng qua Ethernet (địa chỉ MAC, khung, mã kiểm tra, xử lí xung đột); các giao thức phổ biến; TCP/IP: IP (địa chỉ IPv4, IPv6, định tuyến), TCP (cổng ứng dụng, chia gói, xác nhận); mở rộng UDP, DNS, ping.", en: "The concept and role of network protocols through Ethernet (MAC address, frames, checksum, collision handling); common protocols; TCP/IP: IP (IPv4, IPv6 addresses, routing), TCP (ports, packets, acknowledgements); extensions: UDP, DNS, ping." },
        communication: { vi: "Dùng mẫu câu ở mục b để định nghĩa, mô tả trình tự, giải thích mục đích.", en: "Use the frames in b) to define, describe sequences and explain purpose." },
        cognition: { vi: "Đổi địa chỉ IP thập phân – nhị phân; so sánh MAC và IP, TCP và UDP; lập luận vì sao TCP tin cậy.", en: "Convert IP addresses between decimal and binary; compare MAC and IP, TCP and UDP; reason why TCP is reliable." },
        culture: { vi: "Tên miền quốc gia .vn do VNNIC quản lí; quy tắc giao tiếp lịch sự giữa người với người giống giao thức.", en: "The .vn country domain is managed by VNNIC; polite rules between people are like protocols." }
      },
      phieu: {
        tomTat: [
          "A network protocol is a set of rules for how devices communicate to send data accurately, reliably and efficiently.",
          "Ethernet uses MAC addresses, frames of fixed length, a checksum to find errors, and checks that the line is free before sending.",
          "IP gives each device an IP address (IPv4: 4 bytes, IPv6: 16 bytes) and routes data from sender to receiver through routers.",
          "TCP adds an application port to each packet, splits data into numbered packets, and uses acknowledgements to resend lost or damaged packets."
        ],
        viDu: {
          de: "Convert the IPv4 address 192.168.13.210 to binary.",
          buoc: [
            "Step 1 – Treat each number as one byte (8 bits).",
            "Step 2 – Convert: 192 = 11000000, 168 = 10101000, 13 = 00001101, 210 = 11010010.",
            "Step 3 – Write the result: 11000000 10101000 00001101 11010010."
          ]
        },
        cau: [
          { loai: "chon", de: "Which protocol turns a domain name into an IP address?", chon: ["FTP", "DNS", "SMTP", "SSH"], dung: 1, dap: "B. DNS (Domain Name System)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["protocol", "giao thức"], ["packet", "gói dữ liệu"], ["routing", "định tuyến"], ["checksum", "mã kiểm tra"]], dap: "1 – giao thức; 2 – gói dữ liệu; 3 – định tuyến; 4 – mã kiểm tra." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A MAC address is 6 bytes long.", dung: true }, { en: "192.168.1.300 is a valid IPv4 address.", dung: false }, { en: "TCP numbers packets so they can be put back in order.", dung: true }, { en: "UDP resends lost packets.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "Convert 10000011 11010110 00010111 00010000 to decimal.", dap: "128+2+1 = 131; 128+64+16+4+2 = 214; 16+4+2+1 = 23; 16. Answer: 131.214.23.16." },
          { loai: "giaiThich", de: "Explain in English why TCP is called a reliable protocol.", dap: "TCP numbers the packets so the receiver can reassemble them in order, and it uses acknowledgements so that lost or damaged packets are sent again." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 4; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được khái niệm và vai trò của giao thức mạng qua ví dụ Ethernet.", en: "States the concept and role of protocols using Ethernet." },
          { vi: "Nêu được nội dung, ý nghĩa của giao thức IP và TCP.", en: "States the content and meaning of IP and TCP." },
          { vi: "Đổi đúng địa chỉ IPv4 giữa thập phân và nhị phân.", en: "Converts IPv4 addresses correctly between decimal and binary." }
        ],
        ngonNgu: [
          { vi: "Dùng First, … Then, … và so that / in order to đúng ngữ cảnh.", en: "Uses First, … Then, … and so that / in order to correctly." },
          { vi: "Dùng đúng protocol, packet, routing, acknowledgement.", en: "Uses protocol, packet, routing and acknowledgement correctly." }
        ],
        exit: [
          { vi: "Nêu hai nội dung chính của giao thức IP.", en: "State the two main parts of the IP protocol." },
          { vi: "Đổi 10.0.0.255 sang nhị phân.", en: "Convert 10.0.0.255 to binary." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: làm sao để máy tính hiểu nhau?", en: "Warm-up: how do computers understand each other?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra cần quy tắc chung để giao tiếp.", en: "Know the objectives; meet the key words; see that communication needs shared rules." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What rules do two people follow when they talk?", "Hai người nói chuyện theo những phép tắc nào?"]] },
          thucHien: { vi: "Cặp đôi liệt kê phép tắc khi nói chuyện; chơi ghép thẻ.", en: "Pairs list rules for talking; they play the matching game.", noi: [["Write three rules.", "Viết ba quy tắc."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["We take turns to speak.", "Chúng ta lần lượt nói."]] },
          ketLuan: { vi: "GV dẫn vào khái niệm giao thức.", en: "T leads in to the idea of a protocol.", noi: [["Computers need rules too. We call them protocols.", "Máy tính cũng cần quy tắc, gọi là giao thức."]] }
        } },
      { ten: { vi: "Giao thức mạng; mở đầu TCP/IP", en: "Network protocols; introducing TCP/IP" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu khái niệm, vai trò giao thức qua Ethernet; kể giao thức phổ biến; phân biệt MAC và IP.", en: "State the concept and role of protocols through Ethernet; name common protocols; tell MAC from IP." },
        noiDung: { vi: "Hoạt động 1 Ethernet; khái niệm, bảng giao thức; giao thức gọi điện thoại; địa chỉ MAC, IPv4, IPv6; Đúng/Sai.", en: "Activity 1 on Ethernet; the concept and protocol table; the telephone protocol; MAC, IPv4 and IPv6 addresses; true/false." },
        sanPham: { vi: "Phiếu Hoạt động 1; danh sách quy tắc gọi điện thoại.", en: "Activity 1 sheet; the telephone rules list." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), khái niệm (slide 8), giao luyện tập gọi điện (slide 9), so sánh địa chỉ (slide 10).", en: "T sets Activity 1 (slide 7), gives the concept (slide 8), sets the telephone task (slide 9) and compares addresses (slide 10).", noi: [["How does each Ethernet rule help?", "Mỗi quy định của Ethernet giúp ích gì?"]] },
          thucHien: { vi: "Nhóm phân tích quy định Ethernet; liệt kê quy tắc gọi điện thoại.", en: "Groups analyse the Ethernet rules; they list the telephone rules.", noi: [["The checksum is added in order to find errors.", "Mã kiểm tra được thêm vào để phát hiện lỗi."]] },
          baoCao: { vi: "Nhóm trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present; the class plays true/false (slide 11).", noi: [["First you pick up the phone, then you hear the dial tone.", "Đầu tiên nhấc máy, sau đó nghe tiếng tút."]] },
          ketLuan: { vi: "GV chốt khái niệm và vai trò giao thức.", en: "T sums up the concept and role of protocols.", noi: [["Same rules, different brands, one network.", "Chung quy tắc, khác hãng, vẫn một mạng."]] }
        } },
      { ten: { vi: "Giao thức IP và TCP; vận dụng", en: "IP and TCP; application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nêu nội dung, ý nghĩa của IP và TCP; đổi địa chỉ IPv4; dùng lệnh ping.", en: "State the content and meaning of IP and TCP; convert IPv4 addresses; use ping." },
        noiDung: { vi: "Địa chỉ IPv4 nhị phân, phần mạng, định tuyến; chương trình đổi địa chỉ; TCP, UDP; chương trình mô phỏng TCP; DNS, ping.", en: "IPv4 in binary, the network part, routing; the address converter; TCP and UDP; the TCP simulation; DNS and ping." },
        sanPham: { vi: "Bài đổi địa chỉ; kết quả lệnh ping.", en: "Address conversions; ping results." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng IP (slide 12), chạy chương trình đổi địa chỉ (slide 13), giảng TCP (slide 14), chạy mô phỏng (slide 15), hướng dẫn DNS, ping (slide 16).", en: "T explains IP (slide 12), runs the converter (slide 13), explains TCP (slide 14), runs the simulation (slide 15) and guides DNS and ping (slide 16).", noi: [["Each number is one byte, from 0 to 255.", "Mỗi số là một byte, từ 0 đến 255."]] },
          thucHien: { vi: "HS đổi địa chỉ, kiểm tra bằng chương trình; chạy mô phỏng TCP; thử ping router.", en: "Ss convert addresses and check them with the program; run the TCP simulation; ping the router.", noi: [["Packet number 2 is lost. What happens next?", "Gói số 2 bị mất. Tiếp theo sẽ thế nào?"]] },
          baoCao: { vi: "HS trình bày kết quả đổi địa chỉ, ping.", en: "Ss present their conversions and ping results.", noi: [["I got four replies, zero percent loss.", "Em nhận bốn phản hồi, không mất gói nào."]] },
          ketLuan: { vi: "GV chốt: IP đưa tới đúng máy, TCP đưa tới đúng ứng dụng, đủ và đúng thứ tự.", en: "T sums up: IP delivers to the right computer; TCP delivers to the right app, complete and in order.", noi: [["IP finds the house; TCP finds the person in the house.", "IP tìm đúng nhà, TCP tìm đúng người trong nhà."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ PACKET.", en: "A 6-box game; the PACKET crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá PACKET.", en: "Mystery box answers; the keyword PACKET." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; tìm hiểu DNS; chuẩn bị Bài 5.", en: "Key points; researching DNS; preparing for Lesson 5." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 5 (slide 20).", en: "T comments and asks Ss to prepare Lesson 5 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 2. Mạng máy tính và Internet", en: "Topic 2. Computer networks and the Internet" },
      tieu: { vi: "Bài 4. Giao thức mạng", en: "Lesson 4. Network protocols" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last lesson we met network devices.", "Chào cả lớp. Bài trước ta đã làm quen với thiết bị mạng."],
        ["Today we learn the rules they follow to talk: protocols.", "Hôm nay ta học quy tắc chúng dùng để trò chuyện: giao thức."]
      ],
      lenh: [["Open your books to Lesson 4.", "Mở sách Bài 4."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết giao thức mạng là gì, nêu vai trò của giao thức qua ví dụ giao thức Ethernet.", en: "Know what a network protocol is and explain its role using Ethernet." },
          { vi: "Biết nội dung, ý nghĩa của giao thức IP: địa chỉ IP, định tuyến.", en: "Know the content and meaning of IP: IP addresses and routing." },
          { vi: "Biết nội dung, ý nghĩa của giao thức TCP: cổng ứng dụng, chia gói, xác nhận.", en: "Know the content and meaning of TCP: ports, packets and acknowledgements." }
        ] }
      ],
      giang: [["By the end, you can follow a packet from your computer to a web server.", "Cuối bài, em theo dõi được gói tin đi từ máy em tới máy chủ web."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "2.2.NC1a", { vi: "Hiểu cách dữ liệu được chia sẻ, truyền đi qua mạng.", en: "Understand how data is shared and sent over a network." }],
            [{ vi: "AI", en: "AI" }, "12.D2.MR2", { vi: "Biết dữ liệu của em đến công cụ AI trực tuyến nhờ giao thức TCP/IP, HTTPS.", en: "Know that your data reaches online AI tools through TCP/IP and HTTPS." }]
          ] } }
      ],
      giang: [["When you type a question to a chatbot, TCP/IP carries it.", "Khi em gõ câu hỏi cho chatbot, TCP/IP mang nó đi."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["protocol", "/ˈprəʊtəkɒl/", "giao thức"],
            ["frame", "/freɪm/", "khung dữ liệu"],
            ["checksum", "/ˈtʃeksʌm/", "mã kiểm tra"],
            ["IP address", "/ˌaɪ ˈpiː əˌdres/", "địa chỉ IP"],
            ["routing", "/ˈruːtɪŋ/", "định tuyến"],
            ["packet", "/ˈpækɪt/", "gói dữ liệu"],
            ["acknowledgement", "/əkˈnɒlɪdʒmənt/", "sự xác nhận"],
            ["domain name", "/dəˈmeɪn ˌneɪm/", "tên miền"]
          ] } }
      ],
      tu: [["protocol", "/ˈprəʊtəkɒl/", "giao thức"], ["acknowledgement", "/əkˈnɒlɪdʒmənt/", "sự xác nhận"]],
      giang: [["Protocol: stress on the first syllable, PRO-to-col.", "Protocol: nhấn âm tiết đầu."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Làm sao để các máy tính “hiểu” nhau?", en: "How do computers understand each other?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Hai người muốn nói chuyện phải dùng chung ngôn ngữ và theo phép tắc: chào hỏi, lần lượt nói – nghe, hỏi lại khi nghe không rõ…", en: "Two people who want to talk must share a language and follow rules: greeting, taking turns, asking again when unclear…" } },
          { p: { vi: "Máy tính, thiết bị mạng do nhiều hãng sản xuất, chạy hệ điều hành khác nhau. Làm thế nào để chúng trao đổi dữ liệu được với nhau?", en: "Computers and network devices are made by many brands and run different operating systems. How can they exchange data?" } }],
          [{ hoi: { cau: { vi: "Điều gì giúp thiết bị của các hãng khác nhau giao tiếp được?", en: "What lets devices from different brands communicate?" }, chon: [{ vi: "Cùng màu vỏ máy", en: "The same case colour" }, { vi: "Cùng tuân theo một bộ quy tắc chung (giao thức)", en: "Following the same set of rules (a protocol)" }, { vi: "Cùng giá tiền", en: "The same price" }], dung: 1, giai: { vi: "Quy tắc về đánh địa chỉ, đóng gói, gửi, nhận, kiểm tra lỗi, gửi lại.", en: "Rules for addressing, packaging, sending, receiving, checking errors and resending." } } }]
        ] }
      ],
      giang: [["Without shared rules, a phone and a laptop could not exchange a single photo.", "Không có quy tắc chung, điện thoại và laptop không trao đổi nổi một bức ảnh."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["protocol", "giao thức"],
          ["frame", "khung dữ liệu"],
          ["checksum", "mã kiểm tra"],
          ["routing", "định tuyến"],
          ["packet", "gói dữ liệu"],
          ["domain name", "tên miền"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Giao thức mạng", en: "Period 1 · 1. Network protocols" },
      tieu: { vi: "Hoạt động 1: giao thức Ethernet", en: "Activity 1: the Ethernet protocol" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 1.** Ethernet phổ biến trong mạng LAN có dây. Mỗi quy định dưới đây giúp ích gì cho việc truyền dữ liệu?", en: "**Activity 1.** Ethernet is common in wired LANs. How does each rule below help to send data?" } },
          { ds: [
            { vi: "**Địa chỉ:** mỗi thiết bị có địa chỉ MAC 6 byte gắn với card mạng, ví dụ 18-03-73-95-D1-1A.", en: "**Address:** each device has a 6-byte MAC address on its network card, e.g. 18-03-73-95-D1-1A." },
            { vi: "**Truyền dữ liệu** trong mạng cục bộ căn cứ vào địa chỉ MAC nơi nhận.", en: "**Sending:** data in the LAN goes by the receiver's MAC address." },
            { vi: "**Khung (frame):** dữ liệu truyền theo từng khung có độ dài xác định.", en: "**Frames:** data travels in frames of fixed length." },
            { vi: "**Mã kiểm tra:** nơi nhận phát hiện lỗi, yêu cầu gửi lại.", en: "**Checksum:** the receiver finds errors and asks for a resend." },
            { vi: "**Xử lí xung đột:** kiểm tra đường truyền có rảnh không trước khi gửi.", en: "**Collisions:** check the line is free before sending." }
          ] }],
          [{ hinh: "tin12-bai04/tin12-h04-1.svg", alt: "Khung dữ liệu và địa chỉ MAC trong Ethernet", chu: { vi: "Khung dữ liệu và địa chỉ MAC trong Ethernet (sơ đồ giản lược)", en: "An Ethernet frame and MAC addresses (simplified)" } }]
        ] }
      ],
      giang: [["All five rules aim at one thing: accurate, reliable, efficient data transfer.", "Năm quy định đều nhằm một mục đích: truyền dữ liệu chính xác, tin cậy, hiệu quả."]],
      hoiGV: [["Why split data into small frames?", "Vì sao chia dữ liệu thành khung nhỏ?", "Dễ truyền, kiểm tra và chỉ cần gửi lại phần nhỏ bị lỗi."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Khái niệm giao thức mạng", en: "Period 1 · What is a network protocol?" },
      tieu: { vi: "Giao thức mạng và một số giao thức phổ biến", en: "Network protocols and some common ones" },
      khoi: [
        { ghiNho: [{ vi: "**Giao thức mạng** là tập hợp các quy định về cách thức giao tiếp để truyền dữ liệu giữa các đối tượng tham gia mạng (định dạng, ý nghĩa, cách xử lí dữ liệu), nhằm gửi và nhận **chính xác, tin cậy, hiệu quả**.", en: "A **network protocol** is a set of rules for how participants in a network communicate to send data (format, meaning and handling of data), so that sending and receiving are **accurate, reliable and efficient**." }] },
        { bang: {
          dau: [{ vi: "Giao thức", en: "Protocol" }, { vi: "Công dụng", en: "Use" }],
          hang: [
            ["HTTP, HTTPS", { vi: "truyền dữ liệu web (HTTPS có mã hoá)", en: "web data (HTTPS is encrypted)" }],
            ["FTP", { vi: "truyền tệp lên, tải tệp về máy chủ", en: "uploading and downloading files" }],
            ["TCP, UDP", { vi: "điều khiển truyền dữ liệu giữa các ứng dụng (TCP tin cậy, UDP nhanh)", en: "controlling data between apps (TCP reliable, UDP fast)" }],
            ["IP", { vi: "đánh địa chỉ, định tuyến", en: "addressing and routing" }],
            ["SMTP · POP3, IMAP", { vi: "gửi thư · nhận thư điện tử", en: "sending email · receiving email" }],
            ["SSH · DNS", { vi: "điều khiển máy từ xa an toàn · đổi tên miền thành địa chỉ IP", en: "secure remote access · domain names to IP addresses" }]
          ] } }
      ],
      giang: [["Look at your browser: https at the start of an address is a protocol name.", "Nhìn trình duyệt: https ở đầu địa chỉ chính là tên một giao thức."]],
      hoiGV: [["What is the role of a protocol?", "Giao thức có vai trò gì?", "Tạo cơ chế chuẩn để thiết bị, hệ thống khác nhau giao tiếp, làm việc với nhau chính xác, tin cậy, hiệu quả."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Luyện tập: “giao thức gọi điện thoại”", en: "Practice: the telephone protocol" },
      khoi: [
        { cot: [
          [{ p: { vi: "Khi gọi điện bằng máy bàn, mọi hành động, sự kiện đều theo quy tắc chặt chẽ. Hãy kể các quy tắc đó.", en: "When you call on a landline, every action and event follows strict rules. List them." } },
          { so: [
            { vi: "Nhấc ống nghe → tổng đài gửi tiếng tút dài mời quay số.", en: "Pick up the handset → the exchange sends a long dial tone." },
            { vi: "Quay số → mỗi số là một tín hiệu gửi tới tổng đài.", en: "Dial → each digit is a signal sent to the exchange." },
            { vi: "Máy bận, sai số → tín hiệu báo lỗi (tút ngắn, thông báo).", en: "Busy or wrong number → an error signal (short beeps, a message)." },
            { vi: "Được → máy nhận reo chuông, người gọi nghe nhạc chờ.", en: "Success → the other phone rings, the caller hears a ringback tone." },
            { vi: "Bên kia nhấc máy → nói chuyện; một bên đặt máy → kết thúc, giải phóng đường dây.", en: "The other side answers → talk; one side hangs up → the call ends and the line is freed." }
          ] }],
          [{ hoi: { cau: { vi: "Tiếng tút ngắn báo máy bận giống thành phần nào của giao thức mạng?", en: "The short busy beeps are like which part of a network protocol?" }, chon: [{ vi: "Thông báo lỗi để bên gửi biết và xử lí", en: "An error message so the sender knows and acts" }, { vi: "Địa chỉ MAC", en: "A MAC address" }, { vi: "Tên miền", en: "A domain name" }], dung: 0, giai: { vi: "Mỗi bước có định dạng tín hiệu, ý nghĩa và cách xử lí xác định.", en: "Each step has a defined signal format, meaning and handling." } } }]
        ] }
      ],
      giang: [["Format, meaning, handling: every protocol has these three things.", "Định dạng, ý nghĩa, cách xử lí: giao thức nào cũng có ba điều này."]],
      lenh: [["Work in groups. Add one more rule you know.", "Làm theo nhóm. Thêm một quy tắc em biết."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2. Giao thức TCP/IP · a) Địa chỉ IP", en: "Period 1 · 2. TCP/IP · a) IP addresses" },
      tieu: { vi: "Bộ giao thức TCP/IP và địa chỉ IP", en: "The TCP/IP suite and IP addresses" },
      khoi: [
        { p: { vi: "Internet là mạng của rất nhiều mạng. Dữ liệu đi được giữa hai máy bất kì nhờ bộ giao thức **TCP/IP**, quan trọng nhất là **IP** (Internet Protocol) và **TCP** (Transmission Control Protocol). Giao thức IP gồm: **thiết lập địa chỉ IP** và **định tuyến**.", en: "The Internet is a network of many networks. Data travels between any two computers thanks to the **TCP/IP** suite, mainly **IP** (Internet Protocol) and **TCP** (Transmission Control Protocol). IP has two parts: **assigning IP addresses** and **routing**." } },
        { bang: {
          dau: [{ vi: "Loại địa chỉ", en: "Address type" }, { vi: "Mô tả", en: "Description" }],
          hang: [
            [{ vi: "Địa chỉ MAC", en: "MAC address" }, { vi: "6 byte, gắn với card mạng, không đổi; dùng trong mạng cục bộ", en: "6 bytes, on the network card, fixed; used in the LAN" }],
            ["IPv4", { vi: "4 byte (32 bit, hơn 4 tỉ địa chỉ), gán cho thiết bị, có thể đổi; 4 số 0–255, ví dụ 192.168.1.10", en: "4 bytes (32 bits, over 4 billion addresses), assigned, can change; 4 numbers 0–255, e.g. 192.168.1.10" }],
            ["IPv6", { vi: "16 byte (128 bit), dần thay IPv4 để đủ địa chỉ cho mọi thiết bị", en: "16 bytes (128 bits), gradually replacing IPv4 so every device can have an address" }]
          ] } }
      ],
      giang: [["A MAC address only works inside a LAN. To find a way across the Internet we need an IP address.", "Địa chỉ MAC chỉ dùng trong LAN. Muốn tìm đường trên Internet cần địa chỉ IP."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Địa chỉ MAC dài 6 byte.", en: "A MAC address is 6 bytes long.", dung: true },
          { vi: "Giao thức SMTP dùng để nhận thư điện tử.", en: "SMTP is used to receive email.", dung: false, giai: { vi: "SMTP gửi thư; POP3, IMAP nhận thư.", en: "SMTP sends email; POP3 and IMAP receive it." } },
          { vi: "Địa chỉ IPv6 dài hơn địa chỉ IPv4.", en: "An IPv6 address is longer than an IPv4 address.", dung: true },
          { vi: "192.168.1.300 là địa chỉ IPv4 hợp lệ.", en: "192.168.1.300 is a valid IPv4 address.", dung: false, giai: { vi: "Mỗi số chỉ chiếm 1 byte, từ 0 đến 255.", en: "Each number is one byte, from 0 to 255." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · a) Địa chỉ IPv4 và định tuyến", en: "Period 2 · a) IPv4 addresses and routing" },
      tieu: { vi: "IPv4 ở dạng nhị phân; định tuyến", en: "IPv4 in binary; routing" },
      khoi: [
        { cot: [
          [{ ma: "192      . 168      . 1        . 10\n11000000 . 10101000 . 00000001 . 00001010" },
          { p: { vi: "Các máy cùng mạng LAN có chung **phần mạng**. Mạng 192.168.1.0/24 (mặt nạ 255.255.255.0): 3 byte đầu là phần mạng, các máy đánh từ 192.168.1.1 đến 192.168.1.254.", en: "Computers in the same LAN share the **network part**. In 192.168.1.0/24 (mask 255.255.255.0) the first 3 bytes are the network part; hosts go from 192.168.1.1 to 192.168.1.254." } },
          { p: { vi: "**Định tuyến:** gói gửi sang mạng khác đi tới router; router đọc IP đích, tra **bảng định tuyến**, chuyển tới router tiếp theo… tới mạng đích. Định tuyến **tĩnh** (người quản trị khai báo) hoặc **động** (router tự trao đổi, tự tìm đường khác khi đường hỏng).", en: "**Routing:** a packet for another network goes to a router; the router reads the destination IP, checks its **routing table** and passes it to the next router… until it reaches the destination network. Routing can be **static** (set by an admin) or **dynamic** (routers share information and find another way if a link fails)." } }],
          [{ hinh: "tin12-bai04/tin12-h04-2.svg", alt: "Định tuyến gói tin qua các router", chu: { vi: "Định tuyến gói tin qua các router", en: "Routing a packet through routers" } }]
        ] }
      ],
      giang: [["IP lets devices on the Internet connect and sends data along the best path.", "IP cho phép thiết bị trên Internet kết nối và đưa dữ liệu theo đường tối ưu."]],
      hoiGV: [["State the content and meaning of IP.", "Nêu nội dung và ý nghĩa của giao thức IP.", "Nội dung: địa chỉ IP, định tuyến. Ý nghĩa: thiết bị trên Internet kết nối, giao tiếp; dữ liệu đi qua đường tối ưu."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: kiểm tra và đổi địa chỉ IPv4 (Python)", en: "Hands-on: checking and converting IPv4 addresses (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ địa chỉ dạng thập phân (có dấu chấm, ví dụ 192.168.13.210) hoặc 4 nhóm 8 bit cách nhau dấu cách. Chương trình kiểm tra hợp lệ, đổi sang dạng kia, cộng các trọng số 128, 64… và cho phần mạng /24.", en: "Type an address in decimal (with dots, e.g. 192.168.13.210) or as 4 groups of 8 bits separated by spaces. The program checks it, converts it, adds the weights 128, 64… and shows the /24 network part." },
          { vi: "**Lỗi thường gặp:** số lớn hơn 255; quên viết đủ 8 bit (1 phải viết 00000001); nhầm địa chỉ MAC với IP.", en: "**Common mistakes:** numbers above 255; forgetting to write all 8 bits (1 is 00000001); mixing up MAC and IP addresses." }
        ] },
        { py: "vao = input(\"IPv4 address (decimal like 192.168.1.10 or 32 bits in 4 groups): \").strip()\nif \".\" in vao:\n    phan = vao.split(\".\")\n    loai = \"decimal\"\nelse:\n    phan = vao.split()\n    loai = \"binary\"\nso = []\nloi = \"\"\nif len(phan) != 4:\n    loi = \"An IPv4 address has exactly 4 parts (4 bytes).\"\nfor p in phan:\n    if loi:\n        break\n    p = p.strip()\n    if loai == \"decimal\" and p.isdigit() and int(p) <= 255:\n        so.append(int(p))\n    elif loai == \"binary\" and len(p) == 8 and set(p) <= {\"0\", \"1\"}:\n        so.append(int(p, 2))\n    elif loai == \"decimal\":\n        loi = f\"'{p}' is not a number from 0 to 255 (1 byte).\"\n    else:\n        loi = f\"'{p}' is not 8 bits (only 0 and 1).\"\nif loi:\n    print(\"Not valid:\", loi)\nelse:\n    print(\"Decimal:\", \".\".join(str(x) for x in so))\n    print(\"Binary: \", \" \".join(format(x, \"08b\") for x in so))\n    for x in so:\n        bit = [str(2 ** (7 - i)) for i, b in enumerate(format(x, \"08b\")) if b == \"1\"]\n        giua = \" + \".join(bit) + \" = \" if len(bit) > 1 else \"\"\n        print(f\"  {format(x, '08b')} = {giua}{x}\")\n    print(\"Network part (/24):\", \".\".join(str(x) for x in so[:3]) + \".0\")", vao: "10000011 11010110 00010111 00010000" },
        { hoi: { cau: { vi: "Đổi 10.0.0.255 sang nhị phân, rồi kiểm tra bằng chương trình. Byte cuối là gì?", en: "Convert 10.0.0.255 to binary, then check with the program. What is the last byte?" }, chon: [{ vi: "11111111", en: "11111111" }, { vi: "1111111", en: "1111111" }, { vi: "10000000", en: "10000000" }], dung: 0, giai: { vi: "00001010 00000000 00000000 11111111.", en: "00001010 00000000 00000000 11111111." } } }
      ],
      giang: [["Do it on paper first, then let the program check you.", "Làm ra giấy trước, rồi để chương trình kiểm tra."]],
      lenh: [["Convert 192.168.13.210 yourself, then type it.", "Tự đổi 192.168.13.210 rồi gõ vào chương trình."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · b) Giao thức TCP", en: "Period 2 · b) The TCP protocol" },
      tieu: { vi: "TCP: đúng ứng dụng, đủ và đúng thứ tự", en: "TCP: the right app, complete and in order" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Cổng ứng dụng (port):** mỗi ứng dụng có một số hiệu gắn vào gói dữ liệu; web thường dùng cổng 80 (HTTPS: 443), FTP dùng cổng 21.", en: "**Ports:** each app gets a number added to its packets; the web usually uses port 80 (HTTPS: 443), FTP uses port 21." },
            { vi: "**Chia gói:** dữ liệu chia thành gói có độ dài xác định, **đánh số thứ tự** để nơi nhận ráp lại đúng.", en: "**Packets:** data is split into packets of fixed length, **numbered** so the receiver can reassemble them." },
            { vi: "**Xác nhận:** nơi gửi biết gói nào sai sót, thất lạc để **gửi lại**.", en: "**Acknowledgements:** the sender learns which packets were damaged or lost and **resends** them." }
          ] },
          { p: { vi: "**Mở rộng – UDP:** cũng dùng cổng nhưng không đánh số, không xác nhận, không gửi lại nên nhanh hơn; dùng cho gọi video, xem trực tiếp, trò chơi trực tuyến.", en: "**Extension – UDP:** also uses ports but no numbering, acknowledgements or resending, so it is faster; used for video calls, live streams and online games." } }],
          [{ hinh: "tin12-bai04/tin12-h04-3.svg", alt: "TCP chia gói, đánh số và dùng cổng ứng dụng", chu: { vi: "TCP chia gói, đánh số và dùng cổng ứng dụng", en: "TCP splits, numbers and labels packets with ports" } }]
        ] }
      ],
      giang: [["IP finds the right house; TCP finds the right person in the house.", "IP tìm đúng nhà, TCP tìm đúng người trong nhà."]],
      hoiGV: [["Why is TCP reliable?", "Vì sao TCP tin cậy?", "Đánh số gói để ráp đúng thứ tự; xác nhận để gửi lại gói lỗi, thất lạc."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: mô phỏng TCP chia gói, xác nhận, gửi lại (Python)", en: "Hands-on: simulating TCP packets, acknowledgements and resending (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ: nội dung; độ dài mỗi gói; số thứ tự gói bị mất (0 nếu không mất), ví dụ HELLO FROM TCP; 4; 2.", en: "Type: message; packet size; number of the lost packet (0 for none), e.g. HELLO FROM TCP; 4; 2." },
          { vi: "Các gói đến không theo thứ tự (gói chẵn trước, lẻ sau). Nơi nhận báo thiếu gói nào, nơi gửi gửi lại, rồi ráp theo số thứ tự.", en: "Packets arrive out of order (even numbers first, then odd). The receiver reports the missing packet, the sender resends it, then the data is reassembled by number." }
        ] },
        { py: "vao = input(\"Message; packet size; lost packet number (0 = none): \").split(\";\")\ntin = vao[0].strip() or \"HELLO FROM TCP\"\ntry:\n    co = max(1, int(vao[1])) if len(vao) > 1 else 4\n    mat = int(vao[2]) if len(vao) > 2 else 0\nexcept ValueError:\n    co, mat = 4, 0\n    print(\"Using packet size 4 and no lost packet.\")\ngoi = [(i + 1, tin[i * co:(i + 1) * co]) for i in range((len(tin) + co - 1) // co)]\nprint(f\"Port 443 (HTTPS). Sender splits the data into {len(goi)} packet(s):\")\nfor so, du in goi:\n    print(f\"  #{so} '{du}'\")\nden = goi[1::2] + goi[0::2]\nnhan = {}\nfor so, du in den:\n    if so == mat:\n        print(f\"Packet #{so} lost on the way\")\n    else:\n        nhan[so] = du\nprint(\"Arrival order:\", \" \".join(f\"#{so}\" for so, du in den if so != mat))\nthieu = [so for so, du in goi if so not in nhan]\nif thieu:\n    print(\"Receiver: ACK, but missing\", \", \".join(f\"#{s}\" for s in thieu), \"- please resend\")\n    for so in thieu:\n        nhan[so] = goi[so - 1][1]\n        print(f\"Sender resends #{so}\")\nprint(\"Receiver: all packets received, ACK\")\nprint(\"Reassembled by number:\", \"\".join(nhan[s] for s in sorted(nhan)))", vao: "HELLO FROM TCP; 4; 2" },
        { hoi: { cau: { vi: "Nếu không đánh số gói, nơi nhận sẽ gặp khó khăn gì?", en: "Without packet numbers, what problem would the receiver have?" }, chon: [{ vi: "Không ráp lại đúng thứ tự và không biết gói nào thiếu", en: "It could not reorder the data or know which packet is missing" }, { vi: "Không biết địa chỉ MAC", en: "It would not know the MAC address" }, { vi: "Không có vấn đề gì", en: "No problem at all" }], dung: 0, giai: { vi: "Số thứ tự và xác nhận làm TCP tin cậy.", en: "Numbering and acknowledgements make TCP reliable." } } }
      ],
      giang: [["Watch the arrival order: #4 comes first, but the message is still correct.", "Xem thứ tự đến: gói #4 đến trước nhưng nội dung vẫn đúng."]],
      lenh: [["Try your own message with packet size 3 and lose packet 1.", "Thử câu của em với gói dài 3 và làm mất gói 1."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Vận dụng · Application", en: "Period 2 · Application" },
      tieu: { vi: "Vận dụng: tên miền DNS và lệnh ping", en: "Application: DNS domain names and the ping command" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**DNS:** tên miền dễ nhớ hơn địa chỉ IP; DNS tự đổi tên miền thành IP. Đọc cấp tên miền từ phải sang trái: thayphongpq.github.io → .io (cấp cao nhất), github (cấp hai), thayphongpq (cấp dưới).", en: "**DNS:** domain names are easier to remember than IP addresses; DNS turns them into IPs. Read levels from right to left: thayphongpq.github.io → .io (top level), github (second level), thayphongpq (subdomain)." },
            { vi: "Tên miền .vn do Trung tâm Internet Việt Nam (**VNNIC**) quản lí, cấp phát.", en: "The .vn domain is managed by the Vietnam Internet Network Information Center (**VNNIC**)." },
            { vi: "**ICMP và ping:** mở Command Prompt, gõ ping và địa chỉ (xem router bằng ipconfig, dòng Default Gateway).", en: "**ICMP and ping:** open Command Prompt, type ping and an address (find the router with ipconfig, Default Gateway line)." }
          ] }],
          [{ ma: "ping 192.168.1.1" },
          { kq: "Reply from 192.168.1.1: bytes=32 time=2ms TTL=64\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)" },
          { p: { vi: "Thấy Reply from… là kết nối được; Request timed out là bị chặn hoặc lỗi.", en: "Reply from… means connected; Request timed out means blocked or broken." } }]
        ] }
      ],
      giang: [["Ping your router, then ping the computer next to you.", "Ping router, rồi ping máy bạn bên cạnh."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Giao thức mạng là gì?", en: "What is a network protocol?" }, dap: { vi: "Tập hợp các quy định về cách thức giao tiếp để truyền dữ liệu giữa các đối tượng tham gia mạng.", en: "A set of rules for how participants in a network communicate to send data." } },
          { cau: { vi: "Mã kiểm tra trong Ethernet dùng để làm gì?", en: "What is the Ethernet checksum for?" }, dap: { vi: "Phát hiện dữ liệu lỗi; có lỗi thì yêu cầu gửi lại.", en: "Finding errors; if there is one, asking for a resend." } },
          { cau: { vi: "Địa chỉ IPv4 dài bao nhiêu byte?", en: "How many bytes is an IPv4 address?" }, chon: [{ vi: "4", en: "4" }, { vi: "6", en: "6" }, { vi: "16", en: "16" }], dung: 0, dap: { vi: "4 byte (IPv6: 16 byte; MAC: 6 byte).", en: "4 bytes (IPv6: 16 bytes; MAC: 6 bytes)." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Cổng ứng dụng trong TCP dùng để làm gì?", en: "What are TCP ports for?" }, dap: { vi: "Phân biệt các ứng dụng trên cùng một máy, giao dữ liệu cho đúng ứng dụng.", en: "Telling apps on the same computer apart, so data reaches the right app." } },
          { cau: { vi: "Giao thức nào đổi tên miền thành địa chỉ IP?", en: "Which protocol turns domain names into IP addresses?" }, dap: { vi: "DNS.", en: "DNS." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "PACKET", hang: [
          { dap: "HTTPS", vt: 3, goiY: { vi: "Giao thức web có mã hoá.", en: "The encrypted web protocol." } },
          { dap: "MAC", vt: 1, goiY: { vi: "Địa chỉ 6 byte gắn với card mạng.", en: "The 6-byte address on a network card." } },
          { dap: "ICMP", vt: 1, goiY: { vi: "Giao thức mà lệnh ping sử dụng.", en: "The protocol used by the ping command." } },
          { dap: "NETWORK", vt: 6, goiY: { vi: "Phần đầu chung của địa chỉ IP các máy cùng LAN: phần …", en: "The shared first part of IP addresses in a LAN: the … part." } },
          { dap: "FRAME", vt: 4, goiY: { vi: "Khung dữ liệu trong Ethernet.", en: "The unit of data in Ethernet." } },
          { dap: "ROUTING", vt: 3, goiY: { vi: "Định tuyến.", en: "Finding the way for packets." } }
        ], loiKet: { vi: "PACKET – TCP chia dữ liệu thành các gói đánh số.", en: "PACKET – TCP splits data into numbered packets." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Giao thức mạng là tập hợp quy định về cách giao tiếp để truyền dữ liệu, tạo cơ chế chuẩn để thiết bị khác nhau làm việc với nhau chính xác, tin cậy, hiệu quả.", en: "A network protocol is a set of rules for communicating data, giving a standard way for different devices to work together accurately, reliably and efficiently." },
          { vi: "IP: thiết lập địa chỉ IP và định tuyến. IPv4 4 byte, IPv6 16 byte; MAC 6 byte gắn với card mạng.", en: "IP: assigns IP addresses and routes data. IPv4 is 4 bytes, IPv6 16 bytes; a MAC address is 6 bytes on the network card." },
          { vi: "TCP: gắn cổng ứng dụng, chia gói đánh số, xác nhận và gửi lại gói lỗi, thất lạc.", en: "TCP: adds ports, splits data into numbered packets, acknowledges and resends damaged or lost packets." }
        ] },
        { so: [
          { vi: "Tìm hiểu DNS: lợi ích của tên miền, các cấp tên miền, tổ chức cấp tên miền .vn; hoàn thành Worksheet 4.", en: "Research DNS: why domain names help, domain levels, who manages .vn; finish Worksheet 4." },
          { vi: "Làm đề luyện tập Bài 4 trên Góc Lý Tin.", en: "Do the Lesson 4 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 5. Thực hành chia sẻ tài nguyên trên mạng.", en: "Prepare for Lesson 5. Practice: sharing resources on a network." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 5. Thực hành chia sẻ tài nguyên trên mạng.", en: "See you in Lesson 5. Practice: sharing resources on a network." } }],
      giang: [["Thank you, everyone. Next time we share files and printers on the network.", "Cảm ơn cả lớp. Lần sau ta chia sẻ tệp và máy in trên mạng."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What rules do we follow when we make a phone call?", "Khi gọi điện ta theo những quy tắc nào?", "Say hello, take turns, say goodbye (chào, lần lượt nói, chào tạm biệt)."]], "m": "Cho hai HS diễn một cuộc gọi; cả lớp ghi các quy tắc thấy được, rồi nối sang khái niệm giao thức."}, "7": {"g": [["In Ethernet, each frame has the sender's and the receiver's MAC addresses.", "Trong Ethernet, mỗi khung có địa chỉ MAC của máy gửi và máy nhận."], ["A checksum helps the receiver find errors in the frame.", "Mã kiểm tra giúp máy nhận phát hiện lỗi trong khung."]], "t": [["checksum", "/ˈtʃeksʌm/", "mã kiểm tra"]], "m": "So sánh khung Ethernet với phong bì thư: có địa chỉ người gửi, người nhận và nội dung."}, "8": {"g": [["A network protocol is a set of rules for sending and receiving data.", "Giao thức mạng là tập quy tắc để gửi và nhận dữ liệu."]], "q": [["Which protocol do you use when you open a website?", "Khi mở trang web em dùng giao thức nào?", "HTTP or HTTPS"]], "t": [["standard", "/ˈstændəd/", "tiêu chuẩn"]], "m": "Cho HS nhìn thanh địa chỉ trình duyệt để thấy https://."}, "9": {"l": [["List the steps of a phone call in order.", "Liệt kê các bước của một cuộc gọi theo thứ tự."]], "m": "Cho nhóm viết các bước bằng tiếng Anh trên giấy A4, dán lên bảng so sánh."}, "10": {"g": [["IP addresses help data find the right computer on the Internet.", "Địa chỉ IP giúp dữ liệu tìm đúng máy trên Internet."], ["An IPv4 address has four numbers from 0 to 255.", "Địa chỉ IPv4 có bốn số từ 0 đến 255."]], "q": [["Is 192.168.1.300 a valid IPv4 address? Why?", "192.168.1.300 có phải địa chỉ IPv4 hợp lệ không? Vì sao?", "No, 300 is greater than 255 (không, 300 lớn hơn 255)."]], "t": [["IP address", "/ˌaɪ ˈpiː əˈdres/", "địa chỉ IP"], ["suite", "/swiːt/", "bộ (giao thức)"]], "m": "Cho HS gõ ipconfig trong cmd để xem địa chỉ IP máy mình."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]]}, "12": {"g": [["A router reads the IP address and chooses the next path for the packet.", "Router đọc địa chỉ IP và chọn đường đi tiếp cho gói tin."]], "q": [["How many bits are there in an IPv4 address?", "Địa chỉ IPv4 có bao nhiêu bit?", "32 bits (4 nhóm × 8 bit)."]], "t": [["binary", "/ˈbaɪnəri/", "nhị phân"], ["routing", "/ˈruːtɪŋ/", "định tuyến"]], "m": "Ôn nhanh đổi số 168 sang nhị phân trên bảng trước khi xem cả địa chỉ."}, "13": {"l": [["Type your own IP address and check it.", "Gõ địa chỉ IP của máy em và kiểm tra."]], "m": "Cho HS cố tình nhập sai (số 256, thiếu nhóm) để xem chương trình báo lỗi."}, "14": {"g": [["TCP splits data into packets and numbers them.", "TCP chia dữ liệu thành các gói và đánh số."], ["If a packet is lost, the receiver asks for it again.", "Nếu gói bị mất, máy nhận yêu cầu gửi lại."]], "q": [["Why does TCP number the packets?", "Vì sao TCP đánh số các gói?", "So the receiver can put them in order and find missing ones (để sắp xếp và phát hiện gói thiếu)."]], "t": [["packet", "/ˈpækɪt/", "gói tin"], ["acknowledgement", "/əkˈnɒlɪdʒmənt/", "báo nhận"], ["port", "/pɔːt/", "cổng"]], "m": "Trò chơi: xé một câu thành mẩu giấy đánh số, phát lộn xộn cho HS ghép lại."}, "15": {"q": [["What happens when packet 2 is lost?", "Điều gì xảy ra khi gói số 2 bị mất?", "The receiver does not acknowledge it, so the sender sends it again (gửi lại)."]], "m": "Cho HS thử với gói mất khác nhau và đếm số lần gửi."}, "16": {"g": [["DNS turns a domain name like google.com into an IP address.", "DNS đổi tên miền như google.com thành địa chỉ IP."], ["The ping command checks if another computer can be reached.", "Lệnh ping kiểm tra có kết nối được tới máy khác không."]], "t": [["domain name", "/dəˈmeɪn neɪm/", "tên miền"], ["ping", "/pɪŋ/", "lệnh kiểm tra kết nối"]], "l": [["Open Command Prompt and type ping google.com.", "Mở Command Prompt và gõ ping google.com."]], "m": "Ví dụ dễ hiểu: DNS như danh bạ điện thoại, tên người đổi thành số máy."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What do IP and TCP each do?", "IP và TCP mỗi giao thức làm gì?", "IP finds the way to the computer; TCP makes sure data arrives complete and in order."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]]}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
