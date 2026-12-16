/* Bài giảng song ngữ – Tin học 10 – Bài 15. Hoàn thiện hình ảnh đồ hoạ (Inkscape)
   Bài tự soạn từ kế hoạch bài dạy (KHBD) của thầy Lâm Thế Phong, KHÔNG có PowerPoint gốc:
   mọi slide là slide tự dựng (tieu, hd, khoi), không có pptx, dich hay slide ppt: N.
   Trình tự theo KHBD: khởi động (tờ rơi Hội chợ sách) → Hoạt động 1: thực hành 7 nhiệm vụ → luyện tập (thiệp, logo) → vận dụng → củng cố.
   Có tích hợp năng lực số và AI như KHBD: chatbot gợi ý nội dung tờ rơi, công cụ tạo ảnh AI gợi ý ý tưởng thiệp.
   Slide có `them: true` = phần thêm cho tiết dạy (trò chơi khởi động, củng cố; thầy/cô có thể bỏ qua).
   Hình: bai-giang/tin10-bai15/*.svg (tự vẽ, chú thích song ngữ) và các hình mẫu của trang bài học ../tin-hoc/hinh/tin10-h15-*.svg.
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Tên lệnh, công cụ Inkscape giữ đúng tên tiếng Anh trong phần mềm (Inkscape 1.x). */
window.BAI_GIANG = {
  ma: "tin10-bai15",
  tieuDe: { vi: "Bài 15. Hoàn thiện hình ảnh đồ hoạ", en: "Lesson 15. Completing a graphic design" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chủ đề 4 · Ứng dụng tin học", en: "Topic 4 · IT applications" },
      tieu: { vi: "Bài 15. Hoàn thiện hình ảnh đồ hoạ", en: "Lesson 15. Completing a graphic design" },
      khoi: [
        { p: { vi: "Tin học 10 · Kết nối tri thức", en: "Informatics 10 · Connecting knowledge with life" } },
        { p: { vi: "Bài thực hành với Inkscape · 2 tiết", en: "A practice lesson with Inkscape · 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today we have a practice lesson with Inkscape.", "Chào cả lớp. Hôm nay chúng ta có một bài thực hành với Inkscape."],
        ["We will use what we learned in Lessons 12, 13 and 14 to make a complete design: a flyer for a book fair.", "Chúng ta dùng kiến thức Bài 12, 13, 14 để làm một sản phẩm hoàn chỉnh: tờ rơi cho Hội chợ sách."]
      ],
      lenh: [
        ["Please turn on your computers and open Inkscape.", "Các em bật máy và mở Inkscape."],
        ["Work in pairs today.", "Hôm nay các em làm theo cặp."]
      ],
      tu: [["practice", "/ˈpræktɪs/", "thực hành"], ["graphic design", "/ˈɡræfɪk dɪˈzaɪn/", "thiết kế đồ hoạ"], ["flyer", "/ˈflaɪə(r)/", "tờ rơi"]],
      meo: "Bài thực hành 2 tiết, dùng lại kiến thức Bài 12, 13, 14. Nên có sẵn tệp mẫu tờ rơi (Hình 15.1) để chiếu cho học sinh xem và chia nhóm máy theo cặp."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Mục tiêu bài học", en: "Lesson objectives" },
      khoi: [
        { ds: [
          { vi: "Tạo được sản phẩm số đơn giản, hữu ích và thực tế: logo, banner, quảng cáo, băng-rôn, áp phích, poster, thiệp chúc mừng…", en: "Make simple, useful and real digital products: logos, banners, adverts, posters and greeting cards…" },
          { vi: "Biết chia một hình vẽ thành các nhóm đối tượng, vẽ từng nhóm rồi sắp xếp, tô màu.", en: "Divide a picture into groups of objects, draw each group, then arrange and colour them." },
          { vi: "Xuất sản phẩm ra tệp ảnh PNG.", en: "Export the product to a PNG image file." },
          { vi: "Dùng AI làm trợ lí gợi ý ý tưởng, nhưng tự kiểm chứng và tự tay thiết kế.", en: "Use AI as an assistant for ideas, but check the results and do the design yourself." }
        ] },
        { bang: {
          dau: [{ vi: "Hoạt động", en: "Activity" }, { vi: "Nội dung", en: "Content" }],
          hang: [
            [{ vi: "Khởi động", en: "Warm-up" }, { vi: "Tờ rơi Hội chợ sách cần những gì?", en: "What does a book fair flyer need?" }],
            [{ vi: "Hoạt động 1: Thực hành", en: "Activity 1: Practice" }, { vi: "7 nhiệm vụ thiết kế tờ rơi", en: "7 tasks to design the flyer" }],
            [{ vi: "Luyện tập", en: "Exercises" }, { vi: "Thiệp chúc mừng; logo tiết kiệm điện nước", en: "A greeting card; the save-energy-and-water logo" }],
            [{ vi: "Vận dụng", en: "Application" }, { vi: "Vẽ minh hoạ ở nhà", en: "Draw a picture at home" }]
          ]
        } }
      ],
      giang: [
        ["By the end of this lesson, you will be able to make a simple and useful digital product, such as a flyer or a greeting card.", "Cuối bài, các em tạo được một sản phẩm số đơn giản, hữu ích như tờ rơi hay thiệp chúc mừng."],
        ["You will also learn to export your work to a PNG image.", "Các em cũng học cách xuất sản phẩm ra ảnh PNG."],
        ["We can use AI to get ideas, but the design must be your own work.", "Ta có thể dùng AI để lấy ý tưởng, nhưng thiết kế phải do chính các em làm."]
      ],
      hoiGV: [["Who can read the first objective aloud?", "Em nào đọc to mục tiêu thứ nhất?", "Make simple, useful and real digital products…"]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["digital product", "/ˈdɪdʒɪtl ˈprɒdʌkt/", "sản phẩm số"], ["greeting card", "/ˈɡriːtɪŋ kɑːd/", "thiệp chúc mừng"], ["export", "/ɪkˈspɔːt/", "xuất (tệp)"]],
      meo: "Mục tiêu kiến thức theo KHBD: tạo sản phẩm số đơn giản, hữu ích, thực tế. Năng lực: tự chủ, tự học; giao tiếp, hợp tác; sáng tạo, giải quyết vấn đề. Tích hợp NLS 3.1, 5.3 và năng lực AI (NLc, NLa)."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "FLYER",
          hang: [
            { dap: "FILL", vt: 0, goiY: { vi: "Màu tô phần bên trong một hình.", en: "The colour inside a shape." } },
            { dap: "ELLIPSE", vt: 1, goiY: { vi: "Công cụ vẽ hình tròn và hình bầu dục.", en: "The tool that draws circles and ovals." } },
            { dap: "LAYER", vt: 2, goiY: { vi: "Lớp: hình vẽ sau nằm ở … trên, che hình vẽ trước.", en: "A new shape is on a higher … , so it covers the older shapes." } },
            { dap: "PEN", vt: 1, goiY: { vi: "Công cụ vẽ đường bằng cách nháy chuột đặt các điểm neo (Bài 14).", en: "The tool that draws paths: you click to place nodes (Lesson 14)." } },
            { dap: "STROKE", vt: 2, goiY: { vi: "Màu vẽ và kiểu nét của đường viền.", en: "The colour and style of the outline." } }
          ],
          loiKet: { vi: "FLYER – tờ rơi! Hôm nay ta thiết kế tờ rơi cho Hội chợ sách.", en: "FLYER! Today we design a flyer for a book fair." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["All the answers come from Lessons 12, 13 and 14. Answer in English to get two points.", "Các đáp án đều thuộc Bài 12, 13, 14. Trả lời bằng tiếng Anh được hai điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "FLYER (tờ rơi)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["outline", "/ˈaʊtlaɪn/", "đường viền"]],
      meo: "Phần thêm, không có trong KHBD (KHBD chỉ ghi GV giới thiệu, dẫn dắt). Ôn các từ của Bài 12–14 và dẫn vào bài: từ khóa FLYER. Bấm số hàng → máy đọc gợi ý tiếng Anh; đúng thì bấm “✓ Mở hàng” và cộng điểm."
    },

    /* ===== 4. Khởi động: thảo luận ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Thiết kế tờ rơi cho Hội chợ sách", en: "Design a flyer for a book fair" },
      khoi: [
        { p: { vi: "Em được giao nhiệm vụ thiết kế tờ rơi quảng bá cho Hội chợ sách. Thảo luận nhóm để trả lời:", en: "Your task is to design a flyer to advertise a book fair. Discuss in groups:" } },
        { ds: [
          { vi: "Tờ rơi cho Hội chợ sách cần cung cấp cho người xem những thông tin gì?", en: "What information should the flyer give to readers?" },
          { vi: "Xếp thứ tự độ quan trọng của các thông tin mà nhóm đã chọn.", en: "Put the information in order of importance." },
          { vi: "Để phù hợp với nội dung Hội chợ sách, nên có những hình ảnh minh hoạ gì?", en: "Which pictures suit a book fair?" },
          { vi: "Phân loại các nhóm đối tượng tạo nên tờ rơi.", en: "Sort the objects of the flyer into groups." }
        ], so: true }
      ],
      giang: [
        ["Imagine that you must design a flyer for a book fair.", "Hãy hình dung em phải thiết kế một tờ rơi cho Hội chợ sách."],
        ["Discuss the four questions in your group. You have five minutes.", "Thảo luận bốn câu hỏi trong nhóm. Các em có năm phút."]
      ],
      hoiGV: [
        ["What information must a flyer have?", "Tờ rơi phải có những thông tin gì?", "The name of the event, the time, the place and the offers (tên sự kiện, thời gian, địa điểm, ưu đãi)."],
        ["Which information is the most important?", "Thông tin nào quan trọng nhất?", "The name of the event (tên sự kiện)."]
      ],
      lenh: [
        ["Work in groups of four.", "Làm việc nhóm bốn bạn."],
        ["Write your ideas on a piece of paper.", "Ghi ý kiến của nhóm ra giấy."]
      ],
      tu: [["book fair", "/bʊk feə(r)/", "hội chợ sách"], ["advertise", "/ˈædvətaɪz/", "quảng bá, quảng cáo"], ["information", "/ˌɪnfəˈmeɪʃn/", "thông tin"], ["importance", "/ɪmˈpɔːtns/", "độ quan trọng"]],
      meo: "Bốn câu hỏi đúng như KHBD. Có thể bật đồng hồ đếm ngược (phím T) 5 phút."
    },

    /* ===== 5. Tích hợp AI: chatbot gợi ý nội dung ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Năng lực số và AI", en: "Warm-up · Digital and AI skills" },
      tieu: { vi: "Hỏi chatbot AI như hỏi một chuyên gia truyền thông", en: "Ask an AI chatbot like a media expert" },
      khoi: [
        { p: { vi: "Câu lệnh (prompt) mẫu: “Hãy gợi ý các thông tin ngắn gọn cần có trên một tờ rơi quảng bá Hội chợ sách và xếp thứ tự độ quan trọng.”", en: "Sample prompt: “Suggest the short pieces of information a book fair flyer needs, and put them in order of importance.”" } },
        { cot: [
          [
            { p: { vi: "**Học sinh làm:**", en: "**What you do:**" } },
            { ds: [
              { vi: "Gõ câu lệnh vào chatbot (Gemini, ChatGPT…).", en: "Type the prompt into a chatbot (Gemini, ChatGPT…)." },
              { vi: "Ghi gợi ý của AI ra nháp.", en: "Write the AI's ideas on rough paper." },
              { vi: "So sánh, chọn lọc, rút gọn thành từ khóa, câu ngắn.", en: "Compare, choose and shorten them into keywords and short phrases." }
            ], so: true }
          ],
          [
            { p: { vi: "**Lưu ý:**", en: "**Remember:**" } },
            { ds: [
              { vi: "Không nhập thông tin cá nhân vào AI.", en: "Do not type personal information into AI." },
              { vi: "Tự kiểm chứng, đối chiếu với SGK; không sao chép máy móc.", en: "Check the answers with your textbook. Do not copy them blindly." },
              { vi: "Văn bản quá dài làm hỏng bố cục tờ rơi.", en: "Long text spoils the layout of a flyer." }
            ] }
          ]
        ] }
      ],
      giang: [
        ["We can ask an AI chatbot to play the role of a media expert.", "Ta có thể nhờ chatbot AI đóng vai một chuyên gia truyền thông."],
        ["The AI gives us ideas, but we must check them and keep only short, important information.", "AI cho ta ý tưởng, nhưng ta phải kiểm chứng và chỉ giữ lại thông tin ngắn gọn, quan trọng."],
        ["Never type your personal information into an AI tool.", "Không bao giờ nhập thông tin cá nhân vào công cụ AI."]
      ],
      hoiGV: [
        ["Why can't we put all the AI's text on the flyer?", "Vì sao không đưa hết văn bản của AI lên tờ rơi?", "It is too long and may not be correct; a flyer needs short, clear text (quá dài, có thể sai; tờ rơi cần chữ ngắn, rõ)."],
        ["What part of the flyer does AI help with, and what part do you do yourself?", "AI hỗ trợ phần nào, phần nào em tự làm?", "AI helps with ideas for the text; we draw the shapes, colours and layout in Inkscape (AI gợi ý nội dung chữ; hình, màu, bố cục tự làm bằng Inkscape)."]
      ],
      lenh: [
        ["Open the chatbot and type the prompt.", "Mở chatbot và gõ câu lệnh."],
        ["Choose the three most important ideas.", "Chọn ba ý quan trọng nhất."]
      ],
      tu: [["chatbot", "/ˈtʃætbɒt/", "trợ lí trò chuyện (chatbot)"], ["prompt", "/prɒmpt/", "câu lệnh cho AI"], ["slogan", "/ˈsləʊɡən/", "khẩu hiệu"], ["personal information", "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "thông tin cá nhân"]],
      meo: "Tích hợp theo KHBD: NLS 3.1 (phát triển nội dung số, bậc 4) và NLc (dùng AI tạo sinh văn bản hỗ trợ thiết kế). Nếu phòng máy không có mạng, GV chiếu một câu trả lời mẫu của AI và cho học sinh chọn lọc."
    },

    /* ===== 6. Gợi ý trả lời khởi động ===== */
    {
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Gợi ý trả lời", en: "Suggested answers" },
      khoi: [
        { cot: [
          [
            { ds: [
              { vi: "Thông tin: tên sự kiện (HỘI SÁCH HÀ NỘI), thời gian (8H–21H, 12–17/10/2030), địa điểm (Hoàng thành Thăng Long, 19C Hoàng Diệu, Ba Đình, Hà Nội), ưu đãi (Vào cửa tự do, Giảm giá tới 70%).", en: "Information: the event name (HANOI BOOK FAIR), the time (8 a.m.–9 p.m., 12–17 October 2030), the place (Thang Long Imperial Citadel, 19C Hoang Dieu, Ba Dinh, Ha Noi), the offers (Free entry, Up to 70% off)." },
              { vi: "Thứ tự: tên sự kiện → thời gian, địa điểm → ưu đãi. Quan trọng hơn thì chữ to hơn, đặt chỗ dễ thấy hơn.", en: "Order: event name → time and place → offers. More important text is bigger and easier to see." },
              { vi: "Hình minh hoạ: sách, giá sách, dây cờ cho không khí ngày hội.", en: "Pictures: books, a bookshelf and flags for a festival feeling." }
            ] }
          ],
          [
            { hinh: "../tin-hoc/hinh/tin10-h15-1.svg", w: 520, h: 440, alt: "Tờ rơi Hội chợ sách: dây cờ tam giác trên cùng, chữ HỘI SÁCH HÀ NỘI, giá sách nhiều màu, hai bóng hội thoại Vào cửa tự do và Giảm giá tới 70%, phần dưới nền xanh có thời gian và địa điểm ngăn bởi nét đứt.", chu: { vi: "Hình 15.1. Tờ rơi Hội chợ sách", en: "Figure 15.1. The book fair flyer" } }
          ]
        ] }
      ],
      giang: [
        ["A good flyer is bright and easy to read.", "Tờ rơi tốt thì sáng sủa, dễ nắm bắt thông tin."],
        ["The most important information is the name of the event, so it has the biggest letters.", "Thông tin quan trọng nhất là tên sự kiện, nên có cỡ chữ to nhất."],
        ["In this lesson, we will design the flyer in Figure 15.1.", "Trong bài này, ta sẽ thiết kế tờ rơi như Hình 15.1."]
      ],
      hoiGV: [
        ["Where is the time on the flyer?", "Thời gian nằm ở đâu trên tờ rơi?", "At the bottom, on the left of the dashed line (phía dưới, bên trái nét đứt)."],
        ["Why are there books and flags?", "Vì sao có sách và dây cờ?", "Books show the topic; flags make it look like a festival (sách thể hiện chủ đề, cờ tạo không khí ngày hội)."]
      ],
      lenh: [["Group one, please share your answers.", "Mời nhóm một trình bày."]],
      tu: [["event", "/ɪˈvent/", "sự kiện"], ["offer", "/ˈɒfə(r)/", "ưu đãi"], ["free entry", "/friː ˈentri/", "vào cửa tự do"], ["discount", "/ˈdɪskaʊnt/", "giảm giá"]],
      meo: "Gợi ý theo trang bài học. Nhóm nào dùng AI thì so sánh danh sách của AI với Hình 15.1: thông tin nào thật sự cần?"
    },

    /* ===== 7. Chia nhóm đối tượng ===== */
    {
      hd: { vi: "Hoạt động 1 · Thực hành", en: "Activity 1 · Practice" },
      tieu: { vi: "Chia nhỏ hình vẽ thành các nhóm đối tượng", en: "Divide the picture into groups of objects" },
      khoi: [
        { p: { vi: "Cách làm: chia hình thành các nhóm đối tượng, vẽ từng nhóm, sắp xếp vào vị trí phù hợp, chỉnh màu (nếu cần), cuối cùng xuất ra tệp ảnh.", en: "How to do it: divide the picture into groups of objects, draw each group, put them in the right place, change the colours if needed, and finally export an image file." } },
        { cot: [
          [
            { ds: [
              { vi: "Nền", en: "The background" },
              { vi: "Dây cờ tam giác", en: "The triangle flags" },
              { vi: "Sách và giá sách", en: "The books and the bookshelf" },
              { vi: "Các đoạn văn bản", en: "The pieces of text" },
              { vi: "Hai bóng hội thoại", en: "Two speech bubbles" },
              { vi: "Đoạn nét đứt giữa thời gian và địa điểm", en: "The dashed line between the time and the place" }
            ], so: true }
          ],
          [
            { hinh: "../tin-hoc/hinh/tin10-h15-1.svg", w: 520, h: 440, alt: "Tờ rơi Hội chợ sách gồm sáu nhóm đối tượng: nền, dây cờ, sách và giá sách, văn bản, bóng hội thoại, nét đứt.", chu: { vi: "Sáu nhóm đối tượng trên tờ rơi", en: "Six groups of objects on the flyer" } }
          ]
        ] }
      ],
      giang: [
        ["A big picture is easier to draw if we divide it into small groups of objects.", "Hình lớn sẽ dễ vẽ hơn nếu ta chia thành các nhóm đối tượng nhỏ."],
        ["Our flyer has six groups: the background, the flags, the books, the text, the speech bubbles and the dashed line.", "Tờ rơi có sáu nhóm: nền, dây cờ, sách, chữ, bóng hội thoại và nét đứt."],
        ["We draw each group in one task. In the last task, we export the flyer.", "Mỗi nhóm vẽ trong một nhiệm vụ. Nhiệm vụ cuối là xuất tờ rơi ra ảnh."]
      ],
      hoiGV: [
        ["How many groups of objects are there?", "Có bao nhiêu nhóm đối tượng?", "Six (sáu)."],
        ["Point to the speech bubbles on the flyer.", "Chỉ vào các bóng hội thoại trên tờ rơi.", "“Free entry” and “Up to 70% off” (Vào cửa tự do, Giảm giá tới 70%)."]
      ],
      lenh: [["Look at the flyer and find the six groups.", "Nhìn tờ rơi và tìm sáu nhóm đối tượng."]],
      tu: [["background", "/ˈbækɡraʊnd/", "nền"], ["speech bubble", "/spiːtʃ ˈbʌbl/", "bóng hội thoại"], ["dashed line", "/dæʃt laɪn/", "đường nét đứt"], ["bookshelf", "/ˈbʊkʃelf/", "giá sách"]],
      meo: "Đây là ý trọng tâm về phương pháp: chia nhỏ – vẽ từng phần – sắp xếp – chỉnh màu. Câu 4 của phần khởi động chính là danh sách này."
    },

    /* ===== 8. Bảng nhiệm vụ ===== */
    {
      hd: { vi: "Hoạt động 1 · Thực hành", en: "Activity 1 · Practice" },
      tieu: { vi: "Bảy nhiệm vụ và các lệnh chính", en: "Seven tasks and the main commands" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nhiệm vụ", en: "Task" }, { vi: "Nhóm đối tượng", en: "Objects" }, { vi: "Lệnh, công cụ chính", en: "Main tools and commands" }],
          hang: [
            [{ vi: "1", en: "1" }, { vi: "Nền", en: "Background" }, { vi: "Hình chữ nhật, Duplicate, Union, Difference", en: "Rectangle, Duplicate, Union, Difference" }],
            [{ vi: "2", en: "2" }, { vi: "Dây cờ tam giác", en: "Triangle flags" }, { vi: "Group, co dãn, Ungroup, tô màu", en: "Group, scale, Ungroup, colour" }],
            [{ vi: "3", en: "3" }, { vi: "Sách và giá sách", en: "Books and bookshelf" }, { vi: "Hình chữ nhật, màu chuyển sắc, sao chép, quay", en: "Rectangle, gradient, copy, rotate" }],
            [{ vi: "4", en: "4" }, { vi: "Các đoạn văn bản", en: "Text" }, { vi: "Công cụ văn bản; cỡ chữ, màu chữ", en: "Text tool; font size, text colour" }],
            [{ vi: "5", en: "5" }, { vi: "Bóng hội thoại", en: "Speech bubbles" }, { vi: "Elip, tam giác, Union, chỉnh lớp", en: "Ellipse, triangle, Union, stacking order" }],
            [{ vi: "6", en: "6" }, { vi: "Đoạn nét đứt", en: "Dashed line" }, { vi: "Pen; Fill and Stroke (Width, Dashes)", en: "Pen; Fill and Stroke (Width, Dashes)" }],
            [{ vi: "7", en: "7" }, { vi: "Xuất sản phẩm", en: "Export" }, { vi: "File > Export… (Shift + Ctrl + E)", en: "File > Export… (Shift + Ctrl + E)" }]
          ]
        } }
      ],
      giang: [
        ["Here are the seven tasks and the main commands for each task.", "Đây là bảy nhiệm vụ và các lệnh chính của từng nhiệm vụ."],
        ["Most commands are from Lessons 13 and 14. Only Group, Ungroup and Export are new.", "Hầu hết là lệnh đã học ở Bài 13, 14. Chỉ có Group, Ungroup và Export là mới."]
      ],
      hoiGV: [["Which tasks use Union?", "Nhiệm vụ nào dùng Union?", "Task 1 and Task 5 (nhiệm vụ 1 và 5)."]],
      tu: [["task", "/tɑːsk/", "nhiệm vụ"], ["command", "/kəˈmɑːnd/", "lệnh"], ["scale", "/skeɪl/", "co dãn, thay đổi kích thước"], ["rotate", "/rəʊˈteɪt/", "quay, xoay"]],
      meo: "SGK (Inkscape 1.0.1) ghi lệnh File/Export PNG Image; từ Inkscape 1.2 lệnh là File > Export… (cùng phím tắt Shift + Ctrl + E). Thầy/cô kiểm tra phiên bản trên máy phòng thực hành trước giờ dạy."
    },

    /* ===== 9. Nhắc lại phép ghép hình ===== */
    {
      phut: 4,
      hd: { vi: "Nhắc lại Bài 13 · Review", en: "Review of Lesson 13" },
      tieu: { vi: "Các phép ghép hình trong bảng chọn Path", en: "Path operations in the Path menu" },
      khoi: [
        { hinh: "tin10-bai15/phep-ghep.svg", w: 600, h: 220, alt: "Hai hình tròn chồng nhau, A màu xanh ngọc ở lớp dưới, B màu cam ở lớp trên. Kết quả: Union gộp thành một hình; Difference còn hình lưỡi liềm là phần của A không thuộc B; Intersection còn phần giao hình thấu kính; Exclusion bỏ phần giao ở giữa.", chu: { vi: "Kết quả bốn phép ghép trên hai hình tròn A (lớp dưới) và B (lớp trên)", en: "Four path operations on two circles: A (bottom) and B (top)" } },
        { hoi: {
          cau: { vi: "Muốn dùng hình B để “khoét” hình A, ta chọn cả hai hình rồi dùng lệnh nào?", en: "You want to use shape B to cut a hole in shape A. You select both shapes. Which command do you use?" },
          chon: [{ vi: "Path > Union", en: "Path > Union" }, { vi: "Path > Difference", en: "Path > Difference" }, { vi: "Path > Intersection", en: "Path > Intersection" }, { vi: "Path > Exclusion", en: "Path > Exclusion" }],
          dung: 1,
          giai: { vi: "Difference (Ctrl + −) giữ phần thuộc hình lớp dưới (A) nhưng không thuộc hình lớp trên (B).", en: "Difference (Ctrl + −) keeps the part of the bottom shape (A) that is not in the top shape (B)." }
        } }
      ],
      giang: [
        ["Let's review the path operations from Lesson 13. They are in the Path menu.", "Cùng nhắc lại các phép ghép hình ở Bài 13. Chúng nằm trong bảng chọn Path."],
        ["Union joins the shapes into one shape. Difference uses the top shape to cut the bottom shape.", "Union gộp các hình thành một hình. Difference dùng hình lớp trên để khoét hình lớp dưới."],
        ["Intersection keeps only the overlap. Exclusion removes the overlap.", "Intersection chỉ giữ phần giao. Exclusion bỏ phần giao."]
      ],
      hoiGV: [
        ["Which shape is cut in Difference: the top one or the bottom one?", "Với Difference, hình nào bị khoét: hình trên hay hình dưới?", "The bottom one (hình lớp dưới)."],
        ["What is the shortcut for Union?", "Phím tắt của Union là gì?", "Ctrl + + (Ctrl and plus)."]
      ],
      lenh: [["Raise your hand and choose A, B, C or D.", "Giơ tay và chọn A, B, C hoặc D."]],
      tu: [["union", "/ˈjuːniən/", "phép hợp"], ["difference", "/ˈdɪfrəns/", "phép hiệu"], ["intersection", "/ˌɪntəˈsekʃn/", "phép giao"], ["exclusion", "/ɪkˈskluːʒn/", "phép hiệu đối xứng"], ["overlap", "/ˈəʊvəlæp/", "phần chồng nhau"]],
      meo: "Bài này dùng chủ yếu Union và Difference; Intersection, Exclusion nhắc lại cho đủ (Bài 13). Phím tắt: Union Ctrl + +, Difference Ctrl + −, Intersection Ctrl + *, Exclusion Ctrl + ^."
    },

    /* ===== 10. Nhắc lại các lệnh khác ===== */
    {
      hd: { vi: "Nhắc lại Bài 13, 14 · Review", en: "Review of Lessons 13 and 14" },
      tieu: { vi: "Các lệnh đã học được dùng trong bài", en: "Commands we will use again" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lệnh, công cụ", en: "Command, tool" }, { vi: "Ý nghĩa", en: "What it does" }, { vi: "Phím tắt", en: "Shortcut" }],
          hang: [
            [{ vi: "Duplicate", en: "Duplicate" }, { vi: "Tạo bản sao của hình đang chọn", en: "Makes a copy of the selected shape" }, { vi: "Ctrl + D", en: "Ctrl + D" }],
            [{ vi: "Path > Union", en: "Path > Union" }, { vi: "Gộp nhiều hình thành một hình", en: "Joins shapes into one shape" }, { vi: "Ctrl + +", en: "Ctrl + +" }],
            [{ vi: "Path > Difference", en: "Path > Difference" }, { vi: "Hình lớp trên khoét hình lớp dưới", en: "The top shape cuts the bottom shape" }, { vi: "Ctrl + −", en: "Ctrl + −" }],
            [{ vi: "Fill and Stroke", en: "Fill and Stroke" }, { vi: "Màu tô, màu vẽ, kiểu nét, màu chuyển sắc", en: "Fill, stroke paint, stroke style, gradients" }, { vi: "Shift + Ctrl + F", en: "Shift + Ctrl + F" }],
            [{ vi: "Công cụ Pen", en: "Pen tool" }, { vi: "Vẽ đường bằng cách nháy chuột đặt điểm neo", en: "Draws paths: click to place nodes" }, { vi: "B", en: "B" }],
            [{ vi: "Công cụ văn bản", en: "Text tool" }, { vi: "Nhập và định dạng chữ", en: "Types and formats text" }, { vi: "T", en: "T" }]
          ]
        } }
      ],
      giang: [
        ["Duplicate makes a copy of the selected shape. The shortcut is Ctrl D.", "Duplicate tạo bản sao của hình đang chọn. Phím tắt Ctrl + D."],
        ["We open the Fill and Stroke dialog with Shift Ctrl F.", "Ta mở hộp thoại Fill and Stroke bằng Shift + Ctrl + F."],
        ["The Pen tool draws lines and curves. We click to place the nodes and press Enter to finish.", "Công cụ Pen vẽ đoạn thẳng, đường cong: nháy chuột đặt các điểm neo, nhấn Enter để kết thúc."]
      ],
      hoiGV: [
        ["What is Ctrl + D used for?", "Ctrl + D dùng để làm gì?", "To duplicate an object (tạo bản sao)."],
        ["How do you finish a path with the Pen tool?", "Kết thúc một đường vẽ bằng Pen thế nào?", "Press Enter or double-click at the last node (nhấn Enter hoặc nháy đúp tại điểm neo cuối)."]
      ],
      lenh: [["Try each shortcut on your computer.", "Các em thử từng phím tắt trên máy."]],
      tu: [["duplicate", "/ˈdjuːplɪkeɪt/", "tạo bản sao"], ["node", "/nəʊd/", "điểm neo"], ["shortcut", "/ˈʃɔːtkʌt/", "phím tắt"], ["dialog", "/ˈdaɪəlɒɡ/", "hộp thoại"]],
      meo: "Bảng nhắc lại theo trang bài học. Phím tắt công cụ Pen (B), Text (T) là mở rộng, SGK không ghi."
    },

    /* ===== 11. Nhiệm vụ 1: vẽ nền ===== */
    {
      phut: 8,
      hd: { vi: "Nhiệm vụ 1 · Task 1", en: "Task 1" },
      tieu: { vi: "Vẽ nền", en: "Draw the background" },
      khoi: [
        { ds: [
          { vi: "Vẽ một hình chữ nhật màu xanh (a).", en: "Draw a blue-green rectangle (a)." },
          { vi: "Vẽ một tam giác, Duplicate (Ctrl + D) rồi dịch sang bên cạnh, tạo thành một dây tam giác (b). Duplicate cả dây: để riêng một dây cho Nhiệm vụ 2.", en: "Draw a triangle. Duplicate it (Ctrl + D) and move the copy to the side to make a row of triangles (b). Duplicate the whole row and keep one row for Task 2." },
          { vi: "Chọn tất cả tam giác trong dây ban đầu, chọn Path > Union.", en: "Select all the triangles in the first row and choose Path > Union." },
          { vi: "Xếp dây đã Union lên đỉnh hình chữ nhật, chọn cả hai, Path > Difference (c).", en: "Put the joined row on the top edge of the rectangle, select both and choose Path > Difference (c)." },
          { vi: "Vẽ hình chữ nhật vàng cùng chiều rộng (d), đặt kết quả bước 4 ở phía dưới (e).", en: "Draw a yellow rectangle with the same width (d). Put the result of step 4 under it (e)." }
        ], so: true },
        { hinh: "../tin-hoc/hinh/tin10-h15-2.svg", w: 520, h: 300, alt: "Năm bước vẽ nền: a) hình chữ nhật xanh; b) tam giác và dây tam giác; c) dây tam giác đặt lên mép trên hình chữ nhật; d) hình chữ nhật vàng; e) nền hoàn chỉnh có mép răng cưa.", chu: { vi: "Hình 15.2. Các bước vẽ nền", en: "Figure 15.2. Steps to draw the background" } }
      ],
      giang: [
        ["Task 1: draw the background. First, draw a blue-green rectangle.", "Nhiệm vụ 1: vẽ nền. Trước hết, vẽ một hình chữ nhật màu xanh."],
        ["Then draw a triangle and duplicate it many times to make a row of triangles.", "Rồi vẽ một tam giác và nhân bản nhiều lần để có một dây tam giác."],
        ["Join the triangles with Union, put the row on the top edge and use Difference. Now the top edge is a zigzag.", "Gộp các tam giác bằng Union, đặt dây lên mép trên rồi dùng Difference. Mép trên thành hình răng cưa."]
      ],
      hoiGV: [
        ["Which tool can draw a triangle?", "Dùng công cụ nào để vẽ tam giác?", "The Star and Polygon tool with Corners = 3, or the Pen tool (công cụ đa giác với Corners = 3, hoặc Pen)."],
        ["Why do we keep one row of triangles?", "Vì sao phải để riêng một dây tam giác?", "We use it for the flags in Task 2 (dùng làm dây cờ ở Nhiệm vụ 2)."]
      ],
      lenh: [
        ["Start Task 1 now. You have eight minutes.", "Bắt đầu Nhiệm vụ 1. Các em có tám phút."],
        ["Press Ctrl and A to select everything.", "Nhấn Ctrl + A để chọn tất cả."]
      ],
      tu: [["rectangle", "/ˈrektæŋɡl/", "hình chữ nhật"], ["triangle", "/ˈtraɪæŋɡl/", "hình tam giác"], ["row", "/rəʊ/", "dây, hàng"], ["zigzag", "/ˈzɪɡzæɡ/", "răng cưa, ngoằn ngoèo"], ["edge", "/edʒ/", "mép, cạnh"]],
      meo: "Theo KHBD, Nhiệm vụ 1 gồm 5 bước. Vẽ tam giác: công cụ Star and Polygon (chế độ Polygon, Corners = 3) như Bài 13, hoặc cách lá cờ tam giác ở Bài 14 (hình chữ nhật → Object to Path → gộp hai điểm neo). Muốn chọn đúng các tam giác của dây thứ nhất: kéo khung chọn bao quanh dây, hoặc giữ Shift và nháy từng tam giác."
    },

    /* ===== 12. Nhiệm vụ 1: vì sao? ===== */
    {
      hd: { vi: "Nhiệm vụ 1 · Task 1", en: "Task 1" },
      tieu: { vi: "Vì sao làm như vậy?", en: "Why do we do it this way?" },
      khoi: [
        { ds: [
          { vi: "Phải Union dây tam giác thành **một hình** trước, rồi mới Difference với hình chữ nhật (Inkscape thực hiện phép hiệu giữa đúng hai đối tượng).", en: "Join the triangles into **one shape** with Union first, then use Difference with the rectangle (Inkscape does Difference with exactly two objects)." },
          { vi: "Dây tam giác (vẽ sau) ở **lớp trên**, hình chữ nhật ở **lớp dưới** → các tam giác bị khoét khỏi mép trên, tạo đường răng cưa.", en: "The row of triangles (drawn later) is on **top**; the rectangle is at the **bottom** → the triangles are cut out of the top edge and make a zigzag." },
          { vi: "Hình chữ nhật vàng rộng bằng hình chữ nhật xanh để hai phần nền khớp mép hai bên.", en: "The yellow rectangle is as wide as the blue-green one, so the two parts fit at both sides." }
        ] },
        { hoi: {
          cau: { vi: "Em chọn hình chữ nhật và dây tam giác rồi Difference, nhưng hình chữ nhật biến mất, chỉ còn một phần dây tam giác. Lỗi do đâu?", en: "You select the rectangle and the row of triangles and use Difference, but the rectangle disappears and only part of the row is left. What is wrong?" },
          chon: [{ vi: "Dây tam giác đang ở lớp dưới hình chữ nhật", en: "The row of triangles is under the rectangle" }, { vi: "Chưa tô màu dây tam giác", en: "The row of triangles has no colour" }, { vi: "Quên lưu tệp", en: "You forgot to save the file" }, { vi: "Hình chữ nhật quá lớn", en: "The rectangle is too big" }],
          dung: 0,
          giai: { vi: "Difference giữ phần của hình lớp dưới. Hình dùng để khoét (dây tam giác) phải ở lớp trên: chọn dây, Object > Raise to Top (Home).", en: "Difference keeps part of the bottom shape. The cutting shape (the triangles) must be on top: select it and choose Object > Raise to Top (Home)." }
        } }
      ],
      giang: [
        ["Remember: Difference keeps the part of the bottom shape that is not in the top shape.", "Nhớ rằng: Difference giữ phần thuộc hình lớp dưới nhưng không thuộc hình lớp trên."],
        ["So the cutting shape must be on top, and it must be one shape.", "Vì vậy hình dùng để khoét phải ở lớp trên, và phải là một hình."],
        ["If a shape is in the wrong layer, select it and choose Object, Raise to Top, or press Home.", "Nếu hình nằm sai lớp, chọn hình rồi chọn Object > Raise to Top, hoặc nhấn Home."]
      ],
      hoiGV: [
        ["What happens if we do not use Union first?", "Nếu không Union trước thì sao?", "The triangles are still separate, so we cannot cut the zigzag edge (các tam giác vẫn rời nhau, không khoét được mép răng cưa)."],
        ["How do you move a shape to the top layer?", "Đưa một hình lên lớp trên cùng thế nào?", "Object > Raise to Top, or press Home (hoặc nhấn Home)."]
      ],
      tu: [["top", "/tɒp/", "trên cùng"], ["bottom", "/ˈbɒtəm/", "dưới cùng"], ["raise", "/reɪz/", "nâng lên"], ["lower", "/ˈləʊə(r)/", "hạ xuống"]],
      meo: "Lệnh đổi thứ tự lớp (mở rộng, bảng chọn Object): Raise to Top (Home), Raise (Page Up), Lower (Page Down), Lower to Bottom (End). SGK gọi là “chỉnh lớp (layer)”; trong Inkscape đây là thứ tự chồng các đối tượng (z-order), khác với bảng Layers."
    },

    /* ===== 13. Nhiệm vụ 2: dây cờ ===== */
    {
      phut: 6,
      hd: { vi: "Nhiệm vụ 2 · Task 2", en: "Task 2" },
      tieu: { vi: "Vẽ dây cờ tam giác", en: "Draw the triangle flags" },
      khoi: [
        { ds: [
          { vi: "Cắt ra một số tam giác từ dây tam giác đã để riêng ở Nhiệm vụ 1.", en: "Take a few triangles from the row you kept in Task 1." },
          { vi: "Nhóm các tam giác bằng lệnh Group (Ctrl + G), rồi co dãn để dây lớn hơn, vừa với khung đã vẽ.", en: "Group the triangles (Ctrl + G), then scale the group so it fits the frame." },
          { vi: "Bỏ nhóm bằng Ungroup (Shift + Ctrl + G) và tô màu từng lá cờ.", en: "Ungroup them (Shift + Ctrl + G) and colour each flag." },
          { vi: "Xếp dây cờ lên trên cùng của cụm nền tờ rơi.", en: "Put the flags on top of the background." }
        ], so: true },
        { hinh: "tin10-bai15/group-union.svg", w: 600, h: 215, alt: "Bốn hình: 1) bốn tam giác nhỏ rời nhau; 2) sau khi Group, cả dây có chung một khung chọn và được co dãn lớn hơn; 3) sau khi Ungroup, mỗi tam giác tô một màu xanh đen, cam, xanh ngọc; 4) nếu Union thì cả dây thành một hình, chỉ tô được một màu cam.", chu: { vi: "Group để co dãn cả dây; Ungroup để tô từng lá. Union thì chỉ còn một hình.", en: "Group to scale the whole row; Ungroup to colour each flag. Union makes only one shape." } }
      ],
      giang: [
        ["Task 2: the triangle flags. Group the triangles, so we can scale the whole row at the same time.", "Nhiệm vụ 2: dây cờ tam giác. Nhóm các tam giác lại để co dãn cả dây cùng lúc."],
        ["Then ungroup them. Now each triangle is a separate object, and we can give it its own colour.", "Rồi bỏ nhóm. Lúc này mỗi tam giác là một đối tượng riêng, ta tô cho mỗi lá một màu."],
        ["Group and Ungroup are in the Object menu, or in the right-click menu.", "Group và Ungroup nằm trong bảng chọn Object, hoặc trong bảng chọn chuột phải."]
      ],
      hoiGV: [
        ["Why don't we use Union for the flags?", "Vì sao không dùng Union cho dây cờ?", "Union makes one shape with one colour; we want a different colour for each flag (Union thành một hình một màu)."],
        ["What is the shortcut for Group?", "Phím tắt của Group là gì?", "Ctrl + G."]
      ],
      lenh: [
        ["Select the triangles and press Ctrl G.", "Chọn các tam giác rồi nhấn Ctrl + G."],
        ["Hold Ctrl while you drag the corner to keep the shape.", "Giữ Ctrl khi kéo góc để giữ đúng tỉ lệ."]
      ],
      tu: [["group", "/ɡruːp/", "nhóm (các đối tượng)"], ["ungroup", "/ʌnˈɡruːp/", "bỏ nhóm"], ["flag", "/flæɡ/", "lá cờ"], ["frame", "/freɪm/", "khung"]],
      meo: "Group, Ungroup và phím tắt là mở rộng (SGK không ghi phím tắt). Khi co dãn bằng công cụ chọn, giữ Ctrl để giữ tỉ lệ. Lỗi hay gặp: quên Ungroup nên nháy chọn một lá thì cả dây được chọn và tô cùng màu."
    },

    /* ===== 14. Nhiệm vụ 3: sách và giá sách ===== */
    {
      phut: 10,
      hd: { vi: "Nhiệm vụ 3 · Task 3", en: "Task 3" },
      tieu: { vi: "Vẽ sách và giá sách", en: "Draw the books and the bookshelf" },
      khoi: [
        { cot: [
          [
            { ds: [
              { vi: "Vẽ hình chữ nhật làm gáy sách: cao = chiều cao sách, rộng = độ dày (a).", en: "Draw a rectangle for the spine: its height is the book's height, its width is the book's thickness (a)." },
              { vi: "Thêm một hình chữ nhật hẹp, cao bằng gáy sách, tô màu chuyển sắc: rìa ngoài đậm hơn, phía trong bằng màu gáy sách (b).", en: "Add a narrow rectangle with the same height. Give it a gradient: darker at the outer edge, the spine colour inside (b)." },
              { vi: "Trang trí: vạch trên, dưới; dấu sao hoặc tròn cho sách cùng bộ; tên sách quay dọc theo gáy (c).", en: "Decorate: lines at the top and bottom, a star or a dot for books in the same series, the title rotated along the spine (c)." },
              { vi: "Sắp xếp, tô màu để hoàn thiện một quyển (d); sao chép, đổi kích cỡ, màu để có các quyển khác.", en: "Arrange and colour it to finish one book (d). Copy it and change the size and colours to make other books." },
              { vi: "Vẽ giá sách bằng hình chữ nhật nằm ngang. Xếp sách lên giá, quay vài quyển, gom cụm rồi đặt lên nền.", en: "Draw the shelf with a long, flat rectangle. Put the books on it, rotate a few, group them and put them on the background." }
            ], so: true }
          ],
          [
            { hinh: "../tin-hoc/hinh/tin10-h15-4.svg", w: 520, h: 260, alt: "Bốn bước vẽ sách: a) gáy sách hình chữ nhật xanh dương; b) dải hẹp tô màu chuyển sắc; c) các vạch trang trí; d) quyển sách hoàn chỉnh.", chu: { vi: "Hình 15.4. Các bước vẽ sách", en: "Figure 15.4. Steps to draw a book" } }
          ]
        ] }
      ],
      giang: [
        ["Task 3: the books. Each book is a rectangle for the spine.", "Nhiệm vụ 3: vẽ sách. Mỗi quyển là một hình chữ nhật làm gáy sách."],
        ["To make the edge look curved, add a narrow rectangle with a gradient: dark outside, light inside.", "Để mép gáy trông như cong, thêm một hình chữ nhật hẹp tô màu chuyển sắc: ngoài đậm, trong nhạt."],
        ["Make one book, then copy it and change the size and colours. Rotate a few books so they look natural.", "Làm xong một quyển rồi sao chép, đổi kích cỡ, màu sắc. Quay vài quyển cho tự nhiên."]
      ],
      hoiGV: [
        ["How do we make the spine look curved?", "Làm sao để gáy sách trông như cong?", "Add a narrow rectangle with a gradient, darker at the outer edge (thêm hình chữ nhật hẹp tô màu chuyển sắc, rìa ngoài đậm hơn)."],
        ["How do you rotate the title of the book?", "Quay tên sách dọc theo gáy thế nào?", "Object > Rotate 90° CW, or click the text twice and drag a corner arrow (hoặc nháy hai lần rồi kéo mũi tên góc)."]
      ],
      lenh: [
        ["Make one book first, then copy it.", "Làm xong một quyển trước rồi mới sao chép."],
        ["Show me your bookshelf.", "Cho thầy/cô xem giá sách của em."]
      ],
      tu: [["spine", "/spaɪn/", "gáy sách"], ["gradient", "/ˈɡreɪdiənt/", "màu chuyển sắc"], ["thickness", "/ˈθɪknəs/", "độ dày"], ["series", "/ˈsɪəriːz/", "bộ (sách)"]],
      meo: "Màu chuyển sắc: Fill and Stroke > thẻ Fill > nút Linear gradient (Bài 13). Tên sách: công cụ Text rồi Object > Rotate 90° CW (mở rộng). Nhiệm vụ dài nhất, học sinh chậm có thể làm 3–4 quyển."
    },

    /* ===== 15. Nhiệm vụ 4: văn bản ===== */
    {
      phut: 6,
      hd: { vi: "Nhiệm vụ 4 · Task 4", en: "Task 4" },
      tieu: { vi: "Nhập các đoạn văn bản", en: "Type the pieces of text" },
      khoi: [
        { ds: [
          { vi: "Lần lượt nhập từng đoạn văn bản – mỗi nội dung là một đối tượng riêng.", en: "Type each piece of text separately – each one is a different object." },
          { vi: "Định dạng cỡ chữ, màu sắc phù hợp, rồi sắp xếp vào vị trí tương ứng.", en: "Set a suitable font size and colour, then move each piece to its place." }
        ], so: true },
        { bang: {
          dau: [{ vi: "Đoạn văn bản", en: "Text" }, { vi: "Gợi ý định dạng", en: "Suggested format" }],
          hang: [
            [{ vi: "HỘI SÁCH HÀ NỘI", en: "HỘI SÁCH HÀ NỘI (Hanoi Book Fair)" }, { vi: "Chữ to nhất, đậm, ở trên", en: "Biggest, bold, at the top" }],
            [{ vi: "THỜI GIAN · ĐỊA ĐIỂM", en: "THỜI GIAN · ĐỊA ĐIỂM (Time · Place)" }, { vi: "Đậm, màu vàng trên nền xanh", en: "Bold, yellow on the blue-green part" }],
            [{ vi: "8H–21H · 12–17/10/2030", en: "8H–21H · 12–17/10/2030 (8 a.m.–9 p.m., 12–17 October 2030)" }, { vi: "Chữ trắng, cỡ vừa", en: "White, medium size" }],
            [{ vi: "Hoàng thành Thăng Long, 19C Hoàng Diệu, Ba Đình, Hà Nội", en: "Hoàng thành Thăng Long, 19C Hoàng Diệu, Ba Đình, Hà Nội (Thang Long Imperial Citadel, Ha Noi)" }, { vi: "Chữ trắng, cỡ vừa", en: "White, medium size" }],
            [{ vi: "Vào cửa tự do · Giảm giá tới 70%", en: "Vào cửa tự do · Giảm giá tới 70% (Free entry · Up to 70% off)" }, { vi: "Đặt trong bóng hội thoại (Nhiệm vụ 5)", en: "Inside the speech bubbles (Task 5)" }]
          ]
        } }
      ],
      giang: [
        ["Task 4: the text. Use the Text tool and type each piece of text as a separate object.", "Nhiệm vụ 4: chữ. Dùng công cụ văn bản, gõ mỗi đoạn thành một đối tượng riêng."],
        ["Then each piece can have its own size and colour, and we can move it to the right place.", "Khi đó mỗi đoạn có cỡ chữ, màu chữ riêng và di chuyển được đến đúng chỗ."],
        ["The name of the event is the most important, so it has the biggest letters.", "Tên sự kiện quan trọng nhất nên cỡ chữ to nhất."]
      ],
      hoiGV: [
        ["Why should each piece of text be a separate object?", "Vì sao mỗi đoạn chữ nên là một đối tượng riêng?", "To give each one its own size and colour and move it to its place (để định dạng riêng và sắp xếp từng đoạn)."],
        ["Which text should be the biggest?", "Đoạn chữ nào nên to nhất?", "HỘI SÁCH HÀ NỘI, the event name (tên sự kiện)."]
      ],
      lenh: [
        ["Click on the canvas and start typing.", "Nháy chuột vào vùng vẽ rồi gõ chữ."],
        ["Check your spelling, please.", "Các em kiểm tra chính tả nhé."]
      ],
      tu: [["Text tool", "/tekst tuːl/", "công cụ văn bản"], ["font size", "/fɒnt saɪz/", "cỡ chữ"], ["bold", "/bəʊld/", "đậm"], ["separate", "/ˈseprət/", "riêng, tách biệt"]],
      meo: "Nếu học sinh đã dùng AI ở phần khởi động thì dùng các câu ngắn đã chọn lọc. Lưu ý bộ gõ tiếng Việt (Unicode) và chọn phông có dấu tiếng Việt."
    },

    /* ===== 16. Nhiệm vụ 5: bóng hội thoại ===== */
    {
      phut: 6,
      hd: { vi: "Nhiệm vụ 5 · Task 5", en: "Task 5" },
      tieu: { vi: "Vẽ bóng hội thoại", en: "Draw the speech bubbles" },
      khoi: [
        { ds: [
          { vi: "Vẽ hình elip và hình tam giác.", en: "Draw an ellipse and a triangle." },
          { vi: "Xếp hai hình chồng nhau, chọn cả hai và chọn Path > Union.", en: "Put the shapes on top of each other, select both and choose Path > Union." },
          { vi: "Chỉnh lại hình (điểm neo) nếu cần, tô màu phù hợp.", en: "Adjust the shape (its nodes) if needed and colour it." },
          { vi: "Đặt bóng hội thoại vào vị trí, đặt cụm chữ vào trong và chỉnh lớp: chữ phải ở lớp trên.", en: "Put the bubble in place, put the text inside it and fix the stacking order: the text must be on top." }
        ], so: true },
        { hinh: "tin10-bai15/bong-hoi-thoai.svg", w: 600, h: 215, alt: "Bốn hình: 1) một elip và một tam giác chồng lên nhau, thấy viền cả hai; 2) sau Union chỉ còn một đường viền liền; 3) bóng tô màu xanh, chữ Vào cửa tự do nằm trên, thấy rõ; 4) chữ Giảm giá tới 70% nằm dưới bóng nên bị che, chỉ thấy hai đầu chữ.", chu: { vi: "Elip + tam giác → Union. Chữ phải ở lớp trên bóng hội thoại.", en: "Ellipse + triangle → Union. The text must be above the bubble." } }
      ],
      giang: [
        ["Task 5: the speech bubbles. Draw an ellipse and a triangle, put them together and use Union.", "Nhiệm vụ 5: bóng hội thoại. Vẽ elip và tam giác, xếp chồng nhau rồi dùng Union."],
        ["Then put the text in the bubble. If you cannot see the text, it is under the bubble.", "Rồi đặt chữ vào bóng. Nếu không thấy chữ, tức là chữ đang nằm dưới bóng."],
        ["Select the text and choose Object, Raise to Top, or select the bubble and press Page Down.", "Chọn chữ rồi chọn Object > Raise to Top, hoặc chọn bóng và nhấn Page Down."]
      ],
      hoiGV: [
        ["Which shapes make a speech bubble?", "Bóng hội thoại được tạo từ những hình nào?", "An ellipse and a triangle, joined with Union (elip và tam giác, phép hợp)."],
        ["You put the text in the bubble but you cannot see it. Why?", "Đặt chữ vào bóng nhưng không thấy. Vì sao?", "The text is under the bubble; raise the text to the top (chữ ở lớp dưới, cần đưa chữ lên trên)."]
      ],
      lenh: [["Make two bubbles: one for each offer.", "Làm hai bóng hội thoại, mỗi ưu đãi một bóng."]],
      tu: [["ellipse", "/ɪˈlɪps/", "hình elip"], ["stacking order", "/ˈstækɪŋ ˈɔːdə(r)/", "thứ tự lớp (chồng hình)"], ["hidden", "/ˈhɪdn/", "bị che, bị ẩn"], ["visible", "/ˈvɪzəbl/", "nhìn thấy được"]],
      meo: "Bước 3 theo KHBD: “có thể chỉnh lại như Hình 15.6c” – dùng công cụ Node (Bài 14) kéo điểm neo cho mũi nhọn mềm hơn. Phím tắt đổi lớp là mở rộng."
    },

    /* ===== 17. Nhiệm vụ 6: nét đứt ===== */
    {
      phut: 4,
      hd: { vi: "Nhiệm vụ 6 · Task 6", en: "Task 6" },
      tieu: { vi: "Vẽ đoạn nét đứt giữa thời gian và địa điểm", en: "Draw the dashed line between the time and the place" },
      khoi: [
        { ds: [
          { vi: "Chọn công cụ Pen trên hộp công cụ. Vẽ một đoạn thẳng đứng làm vách ngăn.", en: "Choose the Pen tool in the toolbox. Draw a vertical line as a divider." },
          { vi: "Mở hộp thoại Fill and Stroke, thẻ Stroke style: đặt Width là 1, chọn kiểu nét đứt ở Dashes.", en: "Open the Fill and Stroke dialog, Stroke style tab: set Width to 1 and choose a dashed style in Dashes." },
          { vi: "Điều chỉnh bố cục, đổi màu vẽ (Stroke paint) để được hình hoàn thiện như mẫu.", en: "Adjust the layout and change the stroke colour (Stroke paint) to match the sample." }
        ], so: true },
        { hinh: "tin10-bai15/net-dut.svg", w: 600, h: 210, alt: "Ba hình: 1) đoạn thẳng đứng vẽ bằng công cụ Pen với hai điểm neo; 2) hộp thoại Fill and Stroke, thẻ Stroke style đang chọn, Width 1.000 mm, Dashes là kiểu nét đứt; 3) kết quả: nét đứt màu trắng ngăn giữa THỜI GIAN và ĐỊA ĐIỂM trên nền xanh.", chu: { vi: "Pen vẽ đoạn thẳng → Stroke style: Width 1, Dashes", en: "Draw a line with the Pen → Stroke style: Width 1, Dashes" } }
      ],
      giang: [
        ["Task 6: the dashed line. Choose the Pen tool, click at the top, hold Ctrl and click at the bottom, then press Enter.", "Nhiệm vụ 6: nét đứt. Chọn Pen, nháy ở điểm trên, giữ Ctrl rồi nháy ở điểm dưới, nhấn Enter."],
        ["Open Fill and Stroke. In the Stroke style tab, set Width to 1 and choose a dashed style.", "Mở Fill and Stroke. Ở thẻ Stroke style, đặt Width là 1 và chọn kiểu nét đứt."],
        ["The line has no fill, so we change its colour in the Stroke paint tab.", "Đoạn thẳng không có màu tô, nên ta đổi màu ở thẻ Stroke paint."]
      ],
      hoiGV: [
        ["Where do you choose the dashed style?", "Chọn kiểu nét đứt ở đâu?", "Fill and Stroke, Stroke style tab, Dashes (thẻ Stroke style, mục Dashes)."],
        ["Why do we change Stroke paint, not Fill?", "Vì sao đổi Stroke paint chứ không đổi Fill?", "A line drawn with the Pen has only a stroke, no fill (đoạn thẳng chỉ có nét, không có phần tô)."]
      ],
      lenh: [["Hold Ctrl to keep the line straight.", "Giữ Ctrl để đoạn thẳng đứng thẳng."]],
      tu: [["vertical", "/ˈvɜːtɪkl/", "thẳng đứng"], ["divider", "/dɪˈvaɪdə(r)/", "vách ngăn"], ["width", "/wɪdθ/", "độ dày (nét)"], ["dash", "/dæʃ/", "nét gạch"]],
      meo: "Giữ Ctrl khi vẽ bằng Pen để góc của đoạn thẳng bám theo bước 15° (mở rộng). Hình hộp thoại là sơ đồ giản lược; đơn vị Width có thể là mm hoặc px tuỳ máy."
    },

    /* ===== 18. Nhiệm vụ 7: xuất ảnh ===== */
    {
      phut: 5,
      hd: { vi: "Nhiệm vụ 7 · Task 7", en: "Task 7" },
      tieu: { vi: "Xuất sản phẩm ra tệp ảnh PNG", en: "Export the product to a PNG image" },
      khoi: [
        { cot: [
          [
            { ds: [
              { vi: "Lưu tệp gốc: File > Save As… (định dạng Inkscape SVG) để sau này sửa tiếp.", en: "Save the original file: File > Save As… (Inkscape SVG) so you can edit it later." },
              { vi: "Chọn File > Export… (Shift + Ctrl + E). SGK (bản cũ): File > Export PNG Image.", en: "Choose File > Export… (Shift + Ctrl + E). In the textbook (old version): File > Export PNG Image." },
              { vi: "Chọn vùng xuất: Page (cả trang) hoặc Selection (các đối tượng đang chọn).", en: "Choose the export area: Page (the whole page) or Selection (the selected objects)." },
              { vi: "Đặt Image Size (kích thước, độ phân giải DPI), tên tệp, đường dẫn và định dạng PNG.", en: "Set the Image Size (size and DPI), the file name, the folder and the PNG format." },
              { vi: "Bấm Export.", en: "Click Export." }
            ], so: true }
          ],
          [
            { hinh: "tin10-bai15/xuat-anh.svg", w: 600, h: 378, alt: "Sơ đồ giản lược hộp thoại Export của Inkscape bản mới: thẻ Single File; hàng nút Document, Page (đang chọn), Selection, Custom; ô xem trước; Image Size Width 379 px, Height 883 px, DPI 200.00; ô tên tệp C:\\Quang_cao\\To_roi.png, ô định dạng PNG và nút Export. Bốn chú thích song ngữ đánh số 1 đến 4.", chu: { vi: "Hộp thoại Export (Inkscape 1.2 trở đi, sơ đồ giản lược)", en: "The Export dialog (Inkscape 1.2 and later, simplified)" } }
          ]
        ] }
      ],
      giang: [
        ["Task 7: export the flyer to a PNG image. A PNG file opens in almost any program, so it is easy to print, post online or put in a document.", "Nhiệm vụ 7: xuất tờ rơi ra ảnh PNG. Tệp PNG mở được bằng hầu hết phần mềm, dễ in, đăng lên mạng hay chèn vào văn bản."],
        ["Choose File, Export, or press Shift Ctrl E. Choose Page to export the whole page, or Selection to export only the selected objects.", "Chọn File > Export…, hoặc nhấn Shift + Ctrl + E. Chọn Page để xuất cả trang, hoặc Selection để chỉ xuất các đối tượng đang chọn."],
        ["Set the size, the file name and the format, then click Export.", "Đặt kích thước, tên tệp, định dạng rồi bấm Export."]
      ],
      hoiGV: [
        ["What is the difference between Page and Selection?", "Page và Selection khác nhau thế nào?", "Page exports the whole page; Selection exports only the selected objects (Page: cả trang; Selection: chỉ đối tượng đang chọn)."],
        ["Why should we keep the SVG file too?", "Vì sao vẫn nên giữ tệp SVG?", "To edit the design later; a PNG is a raster image (để sửa tiếp; PNG là ảnh điểm ảnh)."]
      ],
      lenh: [
        ["Save your file in your own folder.", "Lưu tệp vào thư mục của em."],
        ["Open your PNG file to check it.", "Mở tệp PNG để kiểm tra."]
      ],
      tu: [["export area", "/ˈekspɔːt ˈeəriə/", "vùng xuất"], ["resolution", "/ˌrezəˈluːʃn/", "độ phân giải"], ["raster image", "/ˈræstə(r) ˈɪmɪdʒ/", "ảnh điểm ảnh"], ["file name", "/faɪl neɪm/", "tên tệp"]],
      meo: "SGK dùng giao diện Inkscape 1.0.1: cửa sổ Export PNG Image có Export area (Page, Drawing, Selection, Custom), Image size, Filename, nút Export As… Từ Inkscape 1.2 thay bằng hộp thoại Export chung (vùng Drawing đổi tên thành Document), chọn định dạng ở ô cuối hộp thoại. Lưu ý: export là động từ /ɪkˈspɔːt/, danh từ /ˈekspɔːt/."
    },

    /* ---- Thêm: kiểm tra nhanh ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Kiểm tra nhanh: Nhiệm vụ 1–7", en: "Quick check: Tasks 1–7" },
      khoi: [
        { hoi: {
          cau: { vi: "Muốn tô mỗi lá cờ một màu sau khi đã Group dây cờ, em cần làm gì trước?", en: "The flags are grouped. You want to colour each flag differently. What must you do first?" },
          chon: [{ vi: "Path > Union", en: "Path > Union" }, { vi: "Ungroup (Shift + Ctrl + G)", en: "Ungroup (Shift + Ctrl + G)" }, { vi: "File > Export…", en: "File > Export…" }, { vi: "Duplicate (Ctrl + D)", en: "Duplicate (Ctrl + D)" }],
          dung: 1,
          giai: { vi: "Ungroup để mỗi tam giác là đối tượng riêng, chọn và tô được từng lá.", en: "Ungroup, so each triangle is a separate object that you can select and colour." }
        } },
        { hoi: {
          cau: { vi: "Em chỉ muốn xuất riêng bóng hội thoại đang chọn ra ảnh PNG. Chọn vùng xuất nào?", en: "You want to export only the selected speech bubble to a PNG image. Which export area do you choose?" },
          chon: [{ vi: "Page", en: "Page" }, { vi: "Document", en: "Document" }, { vi: "Selection", en: "Selection" }],
          dung: 2,
          giai: { vi: "Selection chỉ xuất các đối tượng đang được chọn.", en: "Selection exports only the selected objects." }
        } }
      ],
      giang: [["Let's check what we have learned. Choose the correct answer.", "Cùng kiểm tra những gì đã học. Chọn đáp án đúng."]],
      lenh: [["Raise your hand and choose A, B, C or D.", "Giơ tay và chọn A, B, C hoặc D."]],
      meo: "Phần thêm, dùng cuối tiết 1 hoặc đầu tiết 2."
    },

    /* ===== 20. Lỗi thường gặp ===== */
    {
      hd: { vi: "Hoạt động 1 · Thực hành", en: "Activity 1 · Practice" },
      tieu: { vi: "Lỗi thường gặp và cách sửa", en: "Common mistakes and how to fix them" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Mistake" }, { vi: "Cách sửa", en: "How to fix it" }],
          hang: [
            [{ vi: "Difference khi dây tam giác ở lớp dưới hình chữ nhật", en: "Difference when the triangles are under the rectangle" }, { vi: "Đưa dây tam giác lên lớp trên rồi làm lại", en: "Raise the triangles to the top and try again" }],
            [{ vi: "Difference khi dây tam giác chưa Union", en: "Difference before the triangles are joined" }, { vi: "Chọn tất cả tam giác, Union trước", en: "Select all the triangles and use Union first" }],
            [{ vi: "Tô cả dây một màu vì quên Ungroup", en: "The whole row gets one colour: you forgot to Ungroup" }, { vi: "Ungroup rồi tô từng lá", en: "Ungroup, then colour each flag" }],
            [{ vi: "Đặt chữ vào bóng hội thoại nhưng không thấy", en: "The text in the bubble is not visible" }, { vi: "Chữ đang ở lớp dưới: đưa chữ lên trên", en: "The text is under the bubble: raise it to the top" }],
            [{ vi: "Chọn Selection nhưng chưa chọn hết đối tượng: ảnh chỉ có một phần", en: "Selection with only some objects selected: part of the flyer is missing" }, { vi: "Chọn Page, hoặc chọn tất cả (Ctrl + A) trước", en: "Choose Page, or select everything (Ctrl + A) first" }]
          ]
        } }
      ],
      giang: [
        ["Here are some common mistakes. Check your work.", "Đây là một số lỗi thường gặp. Các em kiểm tra lại bài của mình."],
        ["Most mistakes come from the stacking order or from forgetting Union or Ungroup.", "Phần lớn lỗi do sai thứ tự lớp hoặc quên Union, Ungroup."]
      ],
      hoiGV: [["Did you make any of these mistakes? How did you fix it?", "Em có mắc lỗi nào trong số này không? Em sửa thế nào?", "Free answer (tự do)."]],
      lenh: [["Check your partner's work.", "Kiểm tra bài của bạn bên cạnh."], ["Press Ctrl Z to undo.", "Nhấn Ctrl + Z để hoàn tác."]],
      tu: [["mistake", "/mɪˈsteɪk/", "lỗi"], ["fix", "/fɪks/", "sửa"], ["undo", "/ʌnˈduː/", "hoàn tác"]],
      meo: "Tổng hợp theo trang bài học. Ctrl + Z (Edit > Undo) giúp học sinh quay lại bước trước khi phép ghép cho kết quả sai."
    },

    /* ===== 21. Đánh giá sản phẩm tờ rơi ===== */
    {
      phut: 5,
      hd: { vi: "Hoạt động 1 · Đánh giá", en: "Activity 1 · Assessment" },
      tieu: { vi: "Trình bày và đánh giá tờ rơi", en: "Present and assess your flyer" },
      khoi: [
        { p: { vi: "Sản phẩm: tệp tờ rơi (.svg) và ảnh xuất ra (.png); bản nháp ý tưởng nội dung có AI hỗ trợ.", en: "Products: the flyer file (.svg), the exported image (.png) and your rough ideas for the text (with help from AI)." } },
        { ds: [
          { vi: "Thiết kế đúng phần mềm (Inkscape).", en: "The design is made in the right software (Inkscape)." },
          { vi: "Đủ các thành phần thông tin.", en: "It has all the pieces of information." },
          { vi: "Bố cục hợp lí, sáng sủa, dễ đọc.", en: "The layout is clear, bright and easy to read." },
          { vi: "Biết xuất tệp đồ hoạ chuẩn (PNG).", en: "It is exported correctly to a PNG file." },
          { vi: "Nói rõ phần nội dung có AI gợi ý và phần đồ hoạ tự tay làm; không sao chép máy móc.", en: "You say clearly which text ideas came from AI and which graphics you made yourself; you do not copy blindly." }
        ] }
      ],
      giang: [
        ["Now let's present the flyers. Tell us which ideas came from AI and which parts you drew yourself.", "Bây giờ các nhóm trình bày tờ rơi. Nói rõ ý nào AI gợi ý, phần nào em tự vẽ."],
        ["We assess the flyer with four criteria: the software, the information, the layout and the export.", "Ta đánh giá tờ rơi theo bốn tiêu chí: phần mềm, thông tin, bố cục và xuất tệp."]
      ],
      hoiGV: [
        ["Which part of your flyer are you most proud of?", "Em tự hào nhất về phần nào của tờ rơi?", "Free answer: the books, the flags… (tự do)."],
        ["What would you change to make it easier to read?", "Em sẽ sửa gì để tờ rơi dễ đọc hơn?", "Bigger title, shorter text, stronger colours (tiêu đề to hơn, chữ ngắn hơn, màu tương phản hơn)."]
      ],
      lenh: [["Give one star and one wish to the other group.", "Nhận xét nhóm bạn: một điểm khen và một mong muốn."]],
      tu: [["criteria", "/kraɪˈtɪəriə/", "các tiêu chí"], ["layout", "/ˈleɪaʊt/", "bố cục"], ["present", "/prɪˈzent/", "trình bày"], ["assess", "/əˈses/", "đánh giá"]],
      meo: "Tiêu chí theo KHBD. Học sinh đạt NLS 3.1 khi tạo và chỉnh sửa tờ rơi thành thạo bằng Inkscape; đạt NLc khi dùng AI gợi ý nội dung nhưng biết rút gọn, không sao chép máy móc. “Two stars and a wish”/“one star and one wish” là cách nhận xét đồng đẳng quen thuộc."
    },

    /* ===== 22. Luyện tập 1: thiệp ===== */
    {
      phut: 10,
      hd: { vi: "Luyện tập · Exercise 1", en: "Exercise 1" },
      tieu: { vi: "Thiết kế một thiệp đơn giản (sinh nhật, tiệc Noel…)", en: "Design a simple card (a birthday, a Christmas party…)" },
      khoi: [
        { cot: [
          [
            { ds: [
              { vi: "Nền: hình chữ nhật màu nhạt có viền.", en: "Background: a light rectangle with an outline." },
              { vi: "Hạt giấy màu: vài hình tròn nhỏ, Duplicate (Ctrl + D), di chuyển, đổi màu.", en: "Confetti: a few small circles; duplicate them (Ctrl + D), move them and change the colours." },
              { vi: "Bóng bay: hình elip tô màu; dây bóng vẽ bằng Pen. Vẽ một quả, Group, sao chép rồi đổi màu.", en: "Balloons: a coloured ellipse with a string drawn with the Pen. Draw one, group it, copy it and change the colour." },
              { vi: "Chữ: mỗi dòng một đối tượng; tiêu đề to, màu nổi bật.", en: "Text: one object for each line; a big, bright title." },
              { vi: "Chỉnh lớp hợp lí rồi xuất ra tệp PNG.", en: "Fix the stacking order, then export a PNG file." }
            ] }
          ],
          [
            { hinh: "../tin-hoc/hinh/tin10-h15-9.svg", w: 520, h: 300, alt: "Thiệp mời sinh nhật nền kem, nhiều hạt giấy màu, chữ hồng THIỆP MỜI SINH NHẬT, các dòng chấm để điền, bóng bay ở góc trên phải và góc dưới trái.", chu: { vi: "Hình 15.9. Thiệp mời sinh nhật", en: "Figure 15.9. A birthday invitation" } }
          ]
        ] }
      ],
      giang: [
        ["Exercise 1: design a simple card, for example a birthday invitation or a Christmas party card.", "Luyện tập 1: thiết kế một thiệp đơn giản, ví dụ thiệp mời sinh nhật hay thiệp tiệc Noel."],
        ["Divide it into groups of objects, just like the flyer: the background, the confetti, the balloons and the text.", "Chia thành các nhóm đối tượng như tờ rơi: nền, hạt giấy màu, bóng bay và chữ."]
      ],
      hoiGV: [
        ["What groups of objects are there on the card?", "Thiệp có những nhóm đối tượng nào?", "Background, confetti, balloons, text (nền, hạt giấy, bóng bay, chữ)."],
        ["How do you make many balloons quickly?", "Làm nhiều bóng bay nhanh thế nào?", "Draw one, group it, duplicate it and change the colour (vẽ một quả, Group, Duplicate, đổi màu)."]
      ],
      lenh: [["You have ten minutes. Start now!", "Các em có mười phút. Bắt đầu!"]],
      tu: [["invitation", "/ˌɪnvɪˈteɪʃn/", "thiệp mời, lời mời"], ["balloon", "/bəˈluːn/", "bóng bay"], ["confetti", "/kənˈfeti/", "hạt giấy màu"], ["string", "/strɪŋ/", "sợi dây"]],
      meo: "Gợi ý theo trang bài học. Học sinh có thể chọn chủ đề thiệp khác (Tết, 20/11…)."
    },

    /* ===== 23. Luyện tập: AI tạo ảnh ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Năng lực số và AI", en: "Exercises · Digital and AI skills" },
      tieu: { vi: "Dùng AI tạo ảnh để lấy ý tưởng, rồi tự vẽ lại", en: "Get ideas from an AI image tool, then draw it yourself" },
      khoi: [
        { p: { vi: "Câu lệnh (prompt) mẫu: “Flat design birthday card vector style simple”.", en: "Sample prompt: “Flat design birthday card vector style simple”." } },
        { cot: [
          [
            { p: { vi: "**Học sinh làm:**", en: "**What you do:**" } },
            { ds: [
              { vi: "Gõ câu lệnh vào công cụ tạo ảnh AI (Bing Image Creator, Canva AI…).", en: "Type the prompt into an AI image tool (Bing Image Creator, Canva AI…)." },
              { vi: "Phân tích ảnh: chi tiết nào vẽ lại được bằng hình cơ bản (chữ nhật, tròn, vạch)?", en: "Study the picture: which details can you redraw with basic shapes (rectangles, circles, lines)?" },
              { vi: "Bỏ chi tiết quá phức tạp, tự tay dựng lại thiệp trên Inkscape.", en: "Leave out details that are too complex and build the card yourself in Inkscape." }
            ], so: true }
          ],
          [
            { p: { vi: "**Lưu ý:**", en: "**Remember:**" } },
            { ds: [
              { vi: "Ảnh AI là ảnh điểm ảnh, chỉ để tham khảo bố cục, màu sắc.", en: "An AI picture is a raster image. Use it only for layout and colour ideas." },
              { vi: "Không nộp ảnh AI thay cho bài vẽ thực hành.", en: "Do not hand in the AI picture instead of your own drawing." },
              { vi: "Không nhập thông tin cá nhân; không rập khuôn mẫu của AI.", en: "Do not type personal information. Do not copy the AI's design exactly." }
            ] }
          ]
        ] }
      ],
      giang: [
        ["We can use an AI image tool to get ideas for the layout and the colours of a card.", "Ta có thể dùng công cụ tạo ảnh AI để lấy ý tưởng bố cục, màu sắc cho thiệp."],
        ["But the AI picture is only a reference. You are the designer, and you draw the card yourself in Inkscape.", "Nhưng ảnh AI chỉ để tham khảo. Em là người thiết kế, em tự vẽ thiệp trên Inkscape."]
      ],
      hoiGV: [
        ["Which details in the AI picture can you draw with basic shapes?", "Chi tiết nào trong ảnh AI em vẽ lại được bằng hình cơ bản?", "Balloons (ellipses), confetti (circles), the frame (rectangle)… (bóng bay, hạt giấy, khung)."],
        ["Why can't we hand in the AI picture?", "Vì sao không được nộp ảnh AI?", "It is not our own work, and it is a raster image, not a vector drawing (không phải bài của mình, lại là ảnh điểm ảnh, không phải đồ hoạ vectơ)."]
      ],
      lenh: [["Write down three ideas you will use from the AI picture.", "Ghi ra ba ý tưởng em sẽ dùng từ ảnh AI."]],
      tu: [["flat design", "/flæt dɪˈzaɪn/", "phong cách thiết kế phẳng"], ["reference", "/ˈrefrəns/", "tài liệu tham khảo"], ["vector", "/ˈvektə(r)/", "vectơ"], ["designer", "/dɪˈzaɪnə(r)/", "người thiết kế"]],
      meo: "Tích hợp theo KHBD: NLS 5.3 (sử dụng công nghệ số sáng tạo, bậc 4) và NLa (tư duy lấy con người làm trung tâm). GV nhận xét, điều chỉnh nếu học sinh rập khuôn quá mức vào mẫu của AI. Nếu không có mạng hoặc không dùng được công cụ AI, chiếu vài ảnh mẫu đã chuẩn bị sẵn."
    },

    /* ===== 24. Luyện tập 2: logo ===== */
    {
      phut: 8,
      hd: { vi: "Luyện tập · Exercise 2", en: "Exercise 2" },
      tieu: { vi: "Vẽ lại logo tiết kiệm điện nước (Hình 14.8b)", en: "Redraw the save-energy-and-water logo (Figure 14.8b)" },
      khoi: [
        { p: { vi: "Logo: hình tròn xanh lá có hai lá cây non, dòng chữ “TIẾT KIỆM ĐIỆN, NƯỚC LÀ GÓP PHẦN BẢO VỆ MÔI TRƯỜNG” chạy quanh hình tròn.", en: "The logo: a green circle with two young leaves, and the text “SAVING ELECTRICITY AND WATER HELPS PROTECT THE ENVIRONMENT” around the circle." } },
        { ds: [
          { vi: "Vẽ hình tròn tô màu xanh lá.", en: "Draw a circle and fill it with green." },
          { vi: "Vẽ lá: hình chữ nhật → Path > Object to Path, gộp hai điểm neo cạnh trên, chuyển hai điểm neo cạnh dưới thành neo trơn, thêm cuống bằng Pen; sao chép thành lá thứ hai.", en: "Draw a leaf: rectangle → Path > Object to Path, join the two top nodes, make the two bottom nodes smooth, add a stem with the Pen; copy it to make a second leaf." },
          { vi: "Vẽ một đường tròn lớn hơn bao quanh để đặt chữ; nhập đoạn văn bản.", en: "Draw a bigger circle around it for the text; type the text." },
          { vi: "Chọn chữ và đường tròn, Text > Put on Path; bỏ màu nét của đường tròn.", en: "Select the text and the circle, choose Text > Put on Path, then remove the stroke of the circle." }
        ], so: true }
      ],
      giang: [
        ["Exercise 2: redraw the logo from Lesson 14. We use what we learned about paths and text.", "Luyện tập 2: vẽ lại logo ở Bài 14. Ta dùng kiến thức về đối tượng đường và văn bản."],
        ["Draw the leaves like in Lesson 14, then put the text on a circle with Text, Put on Path.", "Vẽ lá như Bài 14, rồi đặt chữ theo đường tròn bằng Text > Put on Path."]
      ],
      hoiGV: [
        ["Which command puts text on a circle?", "Lệnh nào đặt chữ chạy theo đường tròn?", "Text > Put on Path."],
        ["How do you hide the circle but keep the text?", "Làm sao ẩn đường tròn mà vẫn giữ chữ?", "Remove the stroke of the circle: no paint (bỏ màu nét của đường tròn)."]
      ],
      lenh: [["Look back at Lesson 14 if you need help.", "Xem lại Bài 14 nếu em cần."]],
      tu: [["logo", "/ˈləʊɡəʊ/", "biểu trưng, logo"], ["leaf", "/liːf/", "chiếc lá"], ["environment", "/ɪnˈvaɪrənmənt/", "môi trường"], ["put on path", "/pʊt ɒn pɑːθ/", "đặt (chữ) theo đường"]],
      meo: "Gợi ý theo trang bài học (cách vẽ lá như Nhiệm vụ 1 Bài 14). Bài này phù hợp làm thêm cho học sinh khá hoặc giao về nhà nếu thiếu thời gian."
    },

    /* ===== 25. Vận dụng ===== */
    {
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vẽ minh hoạ bãi biển", en: "Draw a beach picture" },
      khoi: [
        { cot: [
          [
            { ds: [
              { vi: "Chia nhóm đối tượng: bầu trời, mặt trời, mây, đồi, biển, sóng, bãi cát, ô dù, khăn, bóng, lá cây.", en: "Groups of objects: sky, sun, cloud, hill, sea, waves, sand, umbrella, towel, ball, leaves." },
              { vi: "Trời, biển: hình chữ nhật, có thể tô màu chuyển sắc.", en: "Sky and sea: rectangles, maybe with a gradient." },
              { vi: "Mây: vài hình tròn, elip chồng nhau rồi Union.", en: "Cloud: a few circles and ellipses joined with Union." },
              { vi: "Cát, sóng, đồi: đường cong vẽ bằng Pen hoặc chỉnh điểm neo.", en: "Sand, waves, hill: curves drawn with the Pen or by moving nodes." },
              { vi: "Sắp xếp lớp: trời dưới cùng, rồi biển, sóng, cát; ô dù, khăn, bóng ở trên. Xong thì xuất PNG.", en: "Stacking order: the sky at the bottom, then the sea, waves and sand; the umbrella, towel and ball on top. Then export a PNG." }
            ] }
          ],
          [
            { hinh: "../tin-hoc/hinh/tin10-h15-10.svg", w: 520, h: 320, alt: "Tranh bãi biển: trời xanh, mặt trời vàng, mây trắng, đồi xanh lá, biển có sóng, bãi cát, ô dù sọc, khăn tắm, quả bóng và lá cây.", chu: { vi: "Hình 15.10. Bãi biển", en: "Figure 15.10. A beach" } }
          ]
        ] }
      ],
      giang: [
        ["For homework, draw a beach picture. Start by dividing it into groups of objects.", "Bài về nhà: vẽ tranh bãi biển. Bắt đầu bằng việc chia nhóm đối tượng."],
        ["Think about the stacking order: the sky is at the bottom, the umbrella and the ball are on top.", "Chú ý thứ tự lớp: trời ở dưới cùng, ô dù và quả bóng ở trên."]
      ],
      hoiGV: [
        ["How can you draw a cloud?", "Vẽ đám mây thế nào?", "Overlap a few circles and ellipses, then Union (xếp chồng vài hình tròn, elip rồi Union)."],
        ["Which object should be at the bottom?", "Đối tượng nào ở lớp dưới cùng?", "The sky (bầu trời)."]
      ],
      lenh: [["Hand in both your SVG and PNG files next lesson.", "Buổi sau nộp cả tệp SVG và PNG."]],
      tu: [["beach", "/biːtʃ/", "bãi biển"], ["wave", "/weɪv/", "sóng"], ["umbrella", "/ʌmˈbrelə/", "ô dù"], ["sand", "/sænd/", "cát"]],
      meo: "KHBD để trống nội dung Vận dụng (chỉ ghi “GV đưa câu hỏi về nhà”); bài vẽ bãi biển lấy theo trang bài học. Thầy/cô có thể thay bằng sản phẩm thực tế của lớp: poster, thiệp 20/11, băng-rôn hội trại…"
    },

    /* ---- Thêm: củng cố – ghép thẻ ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["flyer", "tờ rơi"],
            ["background", "nền"],
            ["spine", "gáy sách"],
            ["gradient", "màu chuyển sắc"],
            ["speech bubble", "bóng hội thoại"],
            ["dashed line", "đường nét đứt"],
            ["stacking order", "thứ tự lớp"],
            ["export", "xuất (tệp)"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What does “spine” mean?", "“Spine” nghĩa là gì?", "Gáy sách."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: củng cố – đúng hay sai ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Củng cố: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ tay: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Everyone shows your answer: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Muốn khoét mép răng cưa, dây tam giác phải nằm ở lớp dưới hình chữ nhật.", en: "To cut the zigzag edge, the row of triangles must be under the rectangle.", dung: false,
              giai: { vi: "Sai. Hình dùng để khoét phải ở lớp trên; Difference giữ phần của hình lớp dưới.", en: "False. The cutting shape must be on top; Difference keeps part of the bottom shape." } },
            { vi: "Phải Union các tam giác thành một hình trước khi Difference.", en: "We must join the triangles into one shape with Union before Difference.", dung: true,
              giai: { vi: "Đúng. Difference thực hiện giữa đúng hai đối tượng.", en: "True. Difference works with exactly two objects." } },
            { vi: "Khi dây cờ đang được Group, nháy chuột vào một lá sẽ chỉ chọn lá đó.", en: "When the flags are grouped, one click on a flag selects only that flag.", dung: false,
              giai: { vi: "Sai. Nháy chuột chọn cả nhóm; muốn tô từng lá thì Ungroup.", en: "False. A click selects the whole group; Ungroup to colour each flag." } },
            { vi: "Bóng hội thoại được tạo từ một elip và một tam giác bằng phép Union.", en: "A speech bubble is made from an ellipse and a triangle with Union.", dung: true,
              giai: { vi: "Đúng (Nhiệm vụ 5).", en: "True (Task 5)." } },
            { vi: "Kiểu nét đứt được chọn ở mục Dashes, thẻ Stroke style của hộp thoại Fill and Stroke.", en: "We choose the dashed style in Dashes, in the Stroke style tab of the Fill and Stroke dialog.", dung: true,
              giai: { vi: "Đúng (Nhiệm vụ 6).", en: "True (Task 6)." } },
            { vi: "Vùng xuất Selection xuất cả trang giấy.", en: "The Selection export area exports the whole page.", dung: false,
              giai: { vi: "Sai. Page xuất cả trang; Selection chỉ xuất các đối tượng đang chọn.", en: "False. Page exports the whole page; Selection exports only the selected objects." } },
            { vi: "Có thể nộp ảnh do AI tạo thay cho bài vẽ thiệp trên Inkscape.", en: "You can hand in an AI picture instead of drawing your card in Inkscape.", dung: false,
              giai: { vi: "Sai. Ảnh AI chỉ để tham khảo ý tưởng; sản phẩm phải do em tự vẽ.", en: "False. An AI picture is only for ideas; you must draw the product yourself." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", ""]],
      lenh: [["Thumbs up or thumbs down?", "Giơ ngón cái lên hay xuống?"], ["Ready? Show me!", "Sẵn sàng chưa? Giơ tay!"]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"], ["statement", "/ˈsteɪtmənt/", "câu phát biểu"]],
      meo: "Tùy thời gian, thầy/cô chọn một trong hai trò củng cố."
    },

    /* ===== 28. Tổng kết ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Summary", en: "Summary" },
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Thiết kế sản phẩm đồ hoạ: chia nhỏ thành các nhóm đối tượng → vẽ từng nhóm → sắp xếp, chỉnh lớp, chỉnh màu → xuất ra tệp ảnh.", en: "To design a graphic: divide it into groups of objects → draw each group → arrange them, fix the stacking order and colours → export an image." },
          { vi: "Union gộp hình; Difference: hình lớp trên khoét hình lớp dưới. Group để co dãn cả nhóm; Ungroup để chỉnh từng đối tượng.", en: "Union joins shapes; with Difference, the top shape cuts the bottom shape. Group to scale many objects together; Ungroup to edit each one." },
          { vi: "Xuất ảnh: File > Export… (Shift + Ctrl + E); Page xuất cả trang, Selection chỉ xuất đối tượng đang chọn. Giữ lại tệp SVG để sửa tiếp.", en: "Export: File > Export… (Shift + Ctrl + E); Page exports the whole page, Selection only the selected objects. Keep the SVG file to edit later." },
          { vi: "AI là trợ lí gợi ý ý tưởng; người thiết kế kiểm chứng và tự quyết định.", en: "AI is an assistant for ideas; the designer checks and makes the final decisions." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Lệnh nào tạo bóng hội thoại từ một elip và một tam giác?", en: "Exit ticket: Which command makes a speech bubble from an ellipse and a triangle?" },
          chon: [{ vi: "Path > Difference", en: "Path > Difference" }, { vi: "Path > Union", en: "Path > Union" }, { vi: "Object > Group", en: "Object > Group" }, { vi: "Path > Intersection", en: "Path > Intersection" }],
          dung: 1,
          giai: { vi: "Path > Union (Ctrl + +) gộp hai hình thành một hình. Group chỉ nhóm lại, hai hình vẫn riêng.", en: "Path > Union (Ctrl + +) joins the two shapes into one. Group only puts them together; they are still two shapes." }
        } },
        { p: { vi: "Về nhà: hoàn thành thiệp, logo và bài vẽ bãi biển; nộp tệp .svg và .png.", en: "Homework: finish the card, the logo and the beach picture; hand in the .svg and .png files." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [["What is the first step when you design a flyer?", "Bước đầu tiên khi thiết kế tờ rơi là gì?", "Divide the picture into groups of objects (chia nhỏ hình thành các nhóm đối tượng)."]],
      lenh: [["Save your work and close Inkscape.", "Lưu bài và đóng Inkscape."], ["See you next time!", "Hẹn gặp lại các em!"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["exit ticket", "/ˈeksɪt ˈtɪkɪt/", "phiếu ra về"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Có thể dùng thêm 8 câu “Tự kiểm tra nhanh” ở cuối trang bài học (nút Tóm tắt trên thanh công cụ)."
    },

    /* ===== 29. Cảm ơn ===== */
    {
      hd: { vi: "Kết thúc · The end", en: "The end" },
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [
        { p: { vi: "Chúc các em có những sản phẩm đồ hoạ thật đẹp.", en: "Enjoy making beautiful graphic designs!" } }
      ],
      giang: [["Thank you for your hard work today. Goodbye, class!", "Cảm ơn các em đã làm việc chăm chỉ. Chào cả lớp!"]],
      lenh: [["Please turn off your computers before you leave.", "Các em tắt máy trước khi ra về."]]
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
              "flyer",
              "/ˈflaɪə(r)/",
              "tờ rơi"
            ],
            [
              "background",
              "/ˈbækɡraʊnd/",
              "nền"
            ],
            [
              "group",
              "/ɡruːp/",
              "nhóm (đối tượng)"
            ],
            [
              "speech bubble",
              "/spiːtʃ ˈbʌbl/",
              "bong bóng lời thoại"
            ],
            [
              "layout",
              "/ˈleɪaʊt/",
              "bố cục"
            ],
            [
              "export",
              "/ˈekspɔːt/",
              "xuất (tệp)"
            ],
            [
              "resolution",
              "/ˌrezəˈluːʃn/",
              "độ phân giải"
            ],
            [
              "criteria",
              "/kraɪˈtɪəriə/",
              "tiêu chí"
            ],
            [
              "slogan",
              "/ˈsləʊɡən/",
              "khẩu hiệu"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "flyer",
        "/ˈflaɪə(r)/",
        "tờ rơi"
      ],
      [
        "background",
        "/ˈbækɡraʊnd/",
        "nền"
      ],
      [
        "group",
        "/ɡruːp/",
        "nhóm (đối tượng)"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: flyer.",
        "Các em nghe và nhắc lại: flyer."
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
          "vi": "Máy tính đã cài Inkscape, ti vi (hoặc máy chiếu); bài giảng song ngữ này.",
          "en": "A computer with Inkscape installed, TV (or projector); this bilingual slideshow."
        },
        {
          "vi": "Phòng máy cài Inkscape; mẫu tờ rơi hội sách (SGK).",
          "en": "A computer room with Inkscape; the book-fair flyer sample (textbook)."
        },
        {
          "vi": "Phiếu từ vựng, tiêu chí đánh giá sản phẩm và Worksheet 15 (Phụ lục 2, 3).",
          "en": "The vocabulary handout, product criteria and Worksheet 15 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi, các tệp đã vẽ ở Bài 12–14.",
          "en": "Informatics 10 textbook, notebook, drawings from Lessons 12–14."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), câu lệnh tiếng Anh cho bảy nhiệm vụ, phần hỏi AI và thuyết trình sản phẩm bằng tiếng Anh, Worksheet 15. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu giới thiệu sản phẩm.",
        "en": "Level 2: the word list (slide 3), English instructions for the seven tasks, the AI prompt activity and presenting products in English, Worksheet 15. Beginner classes: Level 1 – only the word list and the presentation frames."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "flyer",
          "am": "/ˈflaɪə(r)/",
          "nghia": "tờ rơi",
          "cau": "We will design a flyer for a book fair."
        },
        {
          "tu": "background",
          "am": "/ˈbækɡraʊnd/",
          "nghia": "nền",
          "cau": "Draw the background first, then add the objects."
        },
        {
          "tu": "group",
          "am": "/ɡruːp/",
          "nghia": "nhóm (đối tượng)",
          "cau": "Group the flags so you can move them together."
        },
        {
          "tu": "speech bubble",
          "am": "/spiːtʃ ˈbʌbl/",
          "nghia": "bong bóng lời thoại",
          "cau": "Put the slogan in a speech bubble."
        },
        {
          "tu": "layout",
          "am": "/ˈleɪaʊt/",
          "nghia": "bố cục",
          "cau": "A clear layout helps readers find information."
        },
        {
          "tu": "export",
          "am": "/ˈekspɔːt/",
          "nghia": "xuất (tệp)",
          "cau": "Export the flyer as a PNG image."
        },
        {
          "tu": "resolution",
          "am": "/ˌrezəˈluːʃn/",
          "nghia": "độ phân giải",
          "cau": "Choose a high resolution for printing."
        },
        {
          "tu": "criteria",
          "am": "/kraɪˈtɪəriə/",
          "nghia": "tiêu chí",
          "cau": "Assess your flyer with the criteria."
        },
        {
          "tu": "slogan",
          "am": "/ˈsləʊɡən/",
          "nghia": "khẩu hiệu",
          "cau": "Write a short slogan: “Read more, know more!”"
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Lập kế hoạch",
              "en": "Planning"
            },
            "mau": [
              "First, we draw the background. Then we add the books.",
              "We divide the picture into seven groups of objects."
            ]
          },
          {
            "chucNang": {
              "vi": "Hỏi AI",
              "en": "Prompting an AI"
            },
            "mau": [
              "Act as a media expert. Suggest a slogan for a school book fair.",
              "Give me three ideas for a flyer layout."
            ]
          },
          {
            "chucNang": {
              "vi": "Giới thiệu sản phẩm",
              "en": "Presenting your work"
            },
            "mau": [
              "This is our flyer for the book fair.",
              "We used a gradient for the books and a speech bubble for the slogan."
            ]
          },
          {
            "chucNang": {
              "vi": "Nhận xét, góp ý",
              "en": "Giving feedback"
            },
            "mau": [
              "The layout is clear, but the text is too small.",
              "You could make the title bigger."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi viết câu lệnh hỏi chatbot, đọc bảy nhiệm vụ, thuyết trình tờ rơi và góp ý sản phẩm của nhóm bạn theo tiêu chí.",
          "en": "Students use English when they write chatbot prompts, read the seven tasks, present their flyers and give feedback on other groups' work with the criteria."
        }
      },
      "c4": {
        "content": {
          "vi": "Quy trình hoàn thiện sản phẩm đồ hoạ: phân tích, chia nhóm đối tượng, vẽ nền, cờ, sách, chữ, bong bóng lời thoại, đường nét đứt; xuất ảnh PNG; thiết kế thiệp, vẽ lại logo, tranh bãi biển.",
          "en": "Completing a graphic product: analysing, grouping objects, drawing the background, flags, books, text, speech bubbles and a dashed line; exporting to PNG; designing a card, redrawing a logo, a beach picture."
        },
        "communication": {
          "vi": "Lập kế hoạch, hỏi AI, giới thiệu sản phẩm, nhận xét góp ý.",
          "en": "Plan, prompt an AI, present work, give feedback."
        },
        "cognition": {
          "vi": "Phân tích hình thành nhóm đối tượng; đánh giá sản phẩm theo tiêu chí.",
          "en": "Break a picture into groups of objects; assess products with criteria."
        },
        "culture": {
          "vi": "Thiết kế sản phẩm phục vụ hoạt động của trường; dùng AI lấy ý tưởng rồi tự vẽ; không đưa thông tin cá nhân lên chatbot.",
          "en": "Design products for school events; get ideas from AI, then draw yourself; never give personal information to a chatbot."
        }
      },
      "phieu": {
        "tomTat": [
          "To complete a graphic product, first analyse it: list the information, decide what is most important and divide the picture into groups of objects.",
          "Draw step by step: background, decorations (flags), main objects (books and bookshelf), text, speech bubbles and lines. Group objects and use Raise / Lower to set the stacking order.",
          "Reuse commands: Union, Difference, Duplicate (Ctrl+D), the Node tool, Fill and Stroke (Ctrl+Shift+F), Put on Path.",
          "Export the product with File > Export (Shift+Ctrl+E) as a PNG image; choose the export area and resolution.",
          "Assess products with criteria: content, layout, colours, accuracy and creativity."
        ],
        "viDu": {
          "de": "Draw the triangle flags at the top of the flyer.",
          "buoc": [
            "Step 1 – Draw one triangle with the Star / Polygon tool (3 corners) and fill it.",
            "Step 2 – Duplicate it (Ctrl+D), move it and change the colour; repeat to make a row.",
            "Step 3 – Draw a line for the string, select all the flags and Group them (Ctrl+G)."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which command saves the flyer as a PNG image?",
            "chon": [
              "File > Save",
              "File > Export",
              "Path > Union",
              "Object > Group"
            ],
            "dung": 1,
            "dap": "B. File > Export."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "flyer",
                "tờ rơi"
              ],
              [
                "background",
                "nền"
              ],
              [
                "export",
                "xuất tệp"
              ],
              [
                "layout",
                "bố cục"
              ]
            ],
            "dap": "1 – tờ rơi; 2 – nền; 3 – xuất tệp; 4 – bố cục."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "We should draw the background before the other objects.",
                "dung": true
              },
              {
                "en": "A PNG export is a vector image.",
                "dung": false
              },
              {
                "en": "Grouping objects lets you move them together.",
                "dung": true
              },
              {
                "en": "It is fine to give your phone number to an AI chatbot.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: Press Ctrl+______ to duplicate an object and Ctrl+______ to group objects.",
            "dap": "D; G."
          },
          {
            "loai": "giaiThich",
            "de": "Give your classmate's flyer one compliment and one suggestion. Write two English sentences.",
            "dap": "Example: The colours are bright and the layout is clear. You could make the date and place bigger."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 15 (Hoàn thiện hình ảnh đồ hoạ)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Phân tích được sản phẩm thành các nhóm đối tượng và lập trình tự vẽ.",
            "en": "Breaks a product into groups of objects and plans the drawing order."
          },
          {
            "vi": "Vận dụng được các lệnh đã học để hoàn thiện tờ rơi.",
            "en": "Uses the learnt commands to complete the flyer."
          },
          {
            "vi": "Xuất được sản phẩm ra ảnh PNG.",
            "en": "Exports the product as a PNG image."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: flyer, background, group, layout, export.",
            "en": "Uses the key words correctly: flyer, background, group, layout, export."
          },
          {
            "vi": "Thuyết trình sản phẩm bằng ba câu tiếng Anh; góp ý được bằng “You could …”.",
            "en": "Presents the product in three English sentences and gives feedback with “You could …”."
          }
        ],
        "exit": [
          {
            "vi": "Viết ba bước đầu tiên để vẽ tờ rơi bằng tiếng Anh.",
            "en": "Write the first three steps for drawing the flyer in English."
          },
          {
            "vi": "Nêu lệnh xuất ảnh PNG.",
            "en": "Name the command for exporting a PNG image."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, nhiệm vụ tờ rơi",
          "en": "Warm-up: objectives, key words, crossword, the flyer task"
        },
        "slide": [
          1,
          5
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; hiểu yêu cầu sản phẩm.",
          "en": "Know the objectives; meet the key words; understand the product."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; nhiệm vụ thiết kế tờ rơi hội sách.",
          "en": "Objectives; the 9-word list; the crossword; the book-fair flyer task."
        },
        "sanPham": {
          "vi": "HS nêu thông tin cần có trên tờ rơi.",
          "en": "Ss list the information the flyer needs."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4), giao nhiệm vụ (slide 5).",
            "en": "T introduces the objectives, models the words (slides 1–3), runs the crossword (slide 4) and sets the task (slide 5).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS giải ô chữ; đọc yêu cầu tờ rơi.",
            "en": "Ss solve the crossword and read the flyer task.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nêu thông tin quan trọng nhất.",
            "en": "Ss say which information is most important.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt yêu cầu sản phẩm.",
            "en": "T sums up what the product needs.",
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
          "vi": "Phân tích sản phẩm và lập kế hoạch",
          "en": "Analysing the product and planning"
        },
        "slide": [
          6,
          11
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Dùng chatbot lấy ý tưởng; chia hình thành nhóm đối tượng; ôn lại các lệnh cần dùng.",
          "en": "Use a chatbot for ideas; divide the picture into groups of objects; review the needed commands."
        },
        "noiDung": {
          "vi": "Hỏi chatbot như chuyên gia truyền thông; đáp án gợi ý; chia nhóm đối tượng; bảy nhiệm vụ và lệnh; phép toán đường; lệnh dùng lại.",
          "en": "Prompting a chatbot like a media expert; suggested answers; groups of objects; seven tasks and commands; path operations; commands to reuse."
        },
        "sanPham": {
          "vi": "Câu lệnh hỏi AI; kế hoạch vẽ bảy nhiệm vụ.",
          "en": "An AI prompt; a plan for the seven tasks."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV hướng dẫn viết câu lệnh (slide 6), chiếu đáp án (slide 7), phân tích hình (slide 8–9).",
            "en": "T guides prompt writing (slide 6), shows suggested answers (slide 7) and analyses the picture (slides 8–9).",
            "noi": [
              [
                "Never give your personal information to a chatbot.",
                "Không đưa thông tin cá nhân lên chatbot."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm viết câu lệnh, lập kế hoạch; ôn lệnh (slide 10–11).",
            "en": "Groups write prompts and plan; review commands (slides 10–11).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm đọc câu lệnh và kế hoạch.",
            "en": "Groups read their prompts and plans.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt trình tự vẽ.",
            "en": "T sums up the drawing order.",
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
          "vi": "Thực hành: bảy nhiệm vụ và xuất ảnh",
          "en": "Practice: the seven tasks and exporting"
        },
        "slide": [
          12,
          20
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Hoàn thiện tờ rơi theo bảy nhiệm vụ; xuất ảnh PNG.",
          "en": "Complete the flyer through the seven tasks; export it as PNG."
        },
        "noiDung": {
          "vi": "Vẽ nền; lí do thứ tự; cờ tam giác; sách và giá sách; chữ; bong bóng lời thoại; đường nét đứt; xuất PNG; câu hỏi nhanh.",
          "en": "Background; why this order; triangle flags; books and bookshelf; text; speech bubbles; the dashed line; PNG export; quick check."
        },
        "sanPham": {
          "vi": "Tờ rơi hoàn chỉnh dạng .svg và .png.",
          "en": "A finished flyer as .svg and .png."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu từng nhiệm vụ (slide 12–19).",
            "en": "T demonstrates each task (slides 12–19).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm từng nhiệm vụ trên máy; GV hỗ trợ.",
            "en": "Ss do each task on their computers; T helps.",
            "noi": [
              [
                "Group the flags so you can move them together.",
                "Nhóm các lá cờ để di chuyển cùng lúc."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh (slide 20).",
            "en": "Ss do the quick check (slide 20).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt các lệnh then chốt.",
            "en": "T sums up the key commands.",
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
          "vi": "Sửa lỗi, thuyết trình và đánh giá sản phẩm",
          "en": "Fixing mistakes, presenting and assessing"
        },
        "slide": [
          21,
          22
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Sửa lỗi thường gặp; thuyết trình và đánh giá sản phẩm theo tiêu chí.",
          "en": "Fix common mistakes; present and assess products with criteria."
        },
        "noiDung": {
          "vi": "Lỗi thường gặp và cách sửa; thuyết trình, đánh giá.",
          "en": "Common mistakes and fixes; presenting and assessing."
        },
        "sanPham": {
          "vi": "Phiếu đánh giá chéo.",
          "en": "Peer-assessment sheets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu lỗi thường gặp (slide 21), tiêu chí (slide 22).",
            "en": "T shows common mistakes (slide 21) and the criteria (slide 22).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm sửa lỗi, chuẩn bị thuyết trình.",
            "en": "Groups fix mistakes and prepare to present.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm thuyết trình bằng tiếng Anh; nhóm khác góp ý “You could …”.",
            "en": "Groups present in English; other groups give feedback with “You could …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV nhận xét, khen sản phẩm tốt.",
            "en": "T comments and praises good work.",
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
          "vi": "Vận dụng: thiệp, logo, tranh bãi biển",
          "en": "Application: a card, a logo, a beach picture"
        },
        "slide": [
          23,
          26
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vận dụng quy trình để thiết kế sản phẩm mới.",
          "en": "Apply the process to design new products."
        },
        "noiDung": {
          "vi": "Thiệp sinh nhật/tiệc; lấy ý tưởng từ AI rồi tự vẽ; vẽ lại logo tiết kiệm năng lượng và nước; tranh bãi biển.",
          "en": "A birthday or party card; ideas from AI, then draw yourself; redrawing the save-energy-and-water logo; a beach picture."
        },
        "sanPham": {
          "vi": "Một sản phẩm tự chọn (làm tiếp ở nhà).",
          "en": "One product of their choice (finished at home)."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu các lựa chọn (slide 23–26).",
            "en": "T presents the options (slides 23–26).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chọn sản phẩm, lập kế hoạch và bắt đầu vẽ.",
            "en": "Ss choose a product, plan and start drawing.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nói kế hoạch: “I will draw … First, …”.",
            "en": "Ss say their plan: “I will draw … First, …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: AI chỉ để lấy ý tưởng, em tự vẽ bằng vectơ.",
            "en": "T concludes: use AI only for ideas, then draw it yourself in vector.",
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
          "vi": "Củng cố, tổng kết và giao nhiệm vụ",
          "en": "Review, summary and homework"
        },
        "slide": [
          27,
          30
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Đúng/Sai; tổng kết; Worksheet 15; chuẩn bị Bài 16.",
          "en": "Matching, true/false; summary; Worksheet 15; preparing Lesson 16."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 27–28), chiếu tổng kết (slide 29).",
            "en": "T runs the games (slides 27–28) and shows the summary (slide 29).",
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
            "vi": "GV nhận xét, giao Worksheet 15, dặn chuẩn bị Bài 16 (slide 30).",
            "en": "T comments, sets Worksheet 15 and asks Ss to prepare Lesson 16 (slide 30).",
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
