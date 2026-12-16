/* Bài giảng song ngữ – Tin học 10 – Bài 33. Nghề thiết kế đồ hoạ máy tính
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Bài hướng nghiệp (Chủ đề 6), nội dung theo SGK Kết nối tri thức tr. 156–159. */
window.BAI_GIANG = {
  ma: "tin10-bai33",
  pptx: "tin10-bai33/",
  tieuDe: { vi: "Bài 33. Nghề thiết kế đồ hoạ máy tính", en: "Lesson 33. Computer graphic design as a career" },

  dich: {
    "BÀI 33:": "LESSON 33:",
    "NGHỀ THIẾT KẾ ĐỒ HỌA MÁY TÍNH": "COMPUTER GRAPHIC DESIGN AS A CAREER",
    "MỤC TIÊU": "OBJECTIVES",
    "Biết được khái niệm, kiến thức và kĩ năng cần có của nghề thiết kế đồ họa": "Know what graphic design is and the knowledge and skills a graphic designer needs",
    "Biết được các ngành học và nhu cầu lao động đối với nghề thiết kế đồ họa": "Know the training programmes and the job demand for graphic designers",
    "Nghề nào đây?": "What job is this?",
    "May mặc thời trang": "Fashion and tailoring",
    "Kiến trúc sư": "Architect",
    "Thiết kế đồ họa máy tính": "Computer graphic design",
    "KHÁI NIỆM VỀ THIẾT KẾ ĐỒ HỌA 1": "WHAT IS GRAPHIC DESIGN? 1",
    "KIẾN THỨC, KĨ NĂNG CẦN CÓ CỦA NGƯỜI THIẾT KẾ ĐỒ HỌA 2": "KNOWLEDGE AND SKILLS OF A GRAPHIC DESIGNER 2",
    "HỌC TẬP VÀ VIỆC LÀM TRONG NGÀNH THIẾT KẾ ĐỒ HỌA 3": "STUDY AND JOBS IN GRAPHIC DESIGN 3",
    "Câu hỏi 1:": "Question 1:",
    "Trong áp phích quảng cáo này có những gì?": "What can you see in this advertising poster?",
    "A. Hình ảnh": "A. Pictures",
    "B. Dòng chữ": "B. Text",
    "C. Màu sắc": "C. Colours",
    "D. Cả 3 đáp án trên": "D. All of the above",
    "Câu hỏi 2:": "Question 2:",
    "Áp phích quảng cáo này muốn nói gì hay thông điệp của áp phích là gì?": "What does this poster want to say? What is its message?",
    "A. Quảng cáo hoa sen": "A. It advertises lotus flowers",
    "B. Giới thiệu sản phẩm thuyền thúng": "B. It introduces basket boats",
    "C. Giới thiệu đất nước và con người Việt Nam": "C. It introduces the country and people of Viet Nam",
    "D. Bán đất và nhà ven sông": "D. It sells land and houses by the river",
    "Câu hỏi 3:": "Question 3:",
    "Làm sao biết được thông điệp của bức áp phích này?": "How do we know the message of this poster?",
    "A. Có hình ảnh đất nước và lá cờ Việt Nam": "A. It shows the country and the flag of Viet Nam",
    "B. Có hình ảnh bông sen và nón lá": "B. It shows lotus flowers and a conical hat",
    "C. Có hình ảnh chùa Thiên Mụ": "C. It shows Thien Mu Pagoda",
    "Câu hỏi 4:": "Question 4:",
    "Theo em, làm thế nào để áp phích có thể thu hút và hấp dẫn người xem?": "In your opinion, how can a poster attract viewers?",
    "A. Có tính thẩm mĩ": "A. It is beautiful (aesthetic)",
    "B. Dễ hiểu": "B. It is easy to understand",
    "C. Truyền tải thông điệp rõ ràng": "C. It gives a clear message",
    "Thiết kế đồ họa là sáng tạo ra các thông điệp truyền thông kết hợp hình ảnh, kiểu chữ, màu sắc để truyền tải thông tin đến người xem.": "Graphic design is creating media messages that combine pictures, fonts and colours to give information to viewers.",
    "Khái niệm về thiết kế đồ họa": "What is graphic design?",
    "Sản phẩm của thiết kế đồ họa": "Products of graphic design",
    "Lợi ích của thiết kế đồ họa": "Benefits of graphic design",
    "Tạo dựng hình ảnh cho sản phẩm": "Building an image for a product",
    "Nhận diện thương hiệu của cá nhân, tổ chức": "Brand identity for people and organisations",
    "Mang lại trải nghiệm ấn tượng cho người xem": "Giving viewers an impressive experience",
    "Tăng hiệu quả tiếp thị và doanh thu": "Better marketing and higher sales",
    "Công việc của kiến trúc sư: phần mềm thiết kế đồ họa cho phép tạo rất nhanh và chính xác các bản vẽ kĩ thuật, tạo hình 3D, tạo dựng cảnh quan để hình dung trước sản phẩm.": "An architect's work: graphic design software makes technical drawings, 3D models and landscapes quickly and exactly, so people can see the product before it is built.",
    "Kiến thức chuyên môn về thiết kế đồ họa": "Professional knowledge of graphic design",
    "Khả năng sáng tạo, khả năng cảm nhận cái đẹp, khả năng vẽ, khả năng tạo và sắp xếp các đối tượng đồ họa": "Creativity, a sense of beauty, drawing skills, and the ability to create and arrange graphic objects",
    "Kiến thức về tin học, biết sử dụng máy tính, sử dụng thành thạo các phần mềm đồ họa phù hợp": "Computer knowledge: using computers and suitable graphics software well",
    "Kiến thức khoa học, xã hội, nghệ thuật nói chung": "General knowledge of science, society and art",
    "Nguyên lí thiết kế đồ họa": "Principles of graphic design",
    "Độ cân bằng": "Balance",
    "Tính phân cấp": "Hierarchy",
    "Tính tương phản": "Contrast",
    "Đối xứng/bất đối xứng": "Symmetry/asymmetry",
    "Màu sắc": "Colour",
    "Các phần mềm thiết kế đồ họa chuyên nghiệp": "Professional graphic design software",
    "Chỉnh sửa ảnh chuyên nghiệp": "Professional photo editing",
    "Chuyên vẽ các đối tượng ảnh vector (logo, banner, poster, namecard, nhân vật hoạt hình, …)": "Drawing vector objects (logos, banners, posters, business cards, cartoon characters, …)",
    "Chuyên về bố cục và dàn trang những tài liệu in ấn (tờ rơi, áp phích, tạp chí, sách báo điện tử, …)": "Layout of printed documents (flyers, posters, magazines, e-books and e-newspapers, …)",
    "Chuyên về bản vẽ kĩ thuật xây dựng trên mặt phẳng 2D hoặc 3D (kiến trúc, xây dựng, cơ khí)": "Technical drawings in 2D or 3D (architecture, construction, mechanics)",
    "Vẽ các đối tượng ảnh vector": "Drawing vector objects",
    "Chỉnh sửa hình ảnh (ảnh bitmap)": "Editing images (bitmap images)",
    "Đồ họa 3D chuyên nghiệp": "Professional 3D graphics",
    "Đáp án B, D": "Answers: B, D",
    "Các công việc trong ngành thiết kế đồ họa": "Jobs in graphic design",
    "Thiết kế đồ họa trên nền tảng 2D, 3D": "2D and 3D graphic design",
    "Thiết kế dàn trang, chế bản điện tử, sản phẩm in ấn, công nghệ ảnh số": "Page layout, desktop publishing, print products, digital imaging",
    "Thiết kế nội dung, hình ảnh, video quảng cáo, Marketing, PR, truyền thông,…": "Designing content, images and videos for advertising, marketing, PR and media, …",
    "Xử lý hình ảnh tại các Studio chuyên nghiệp": "Image editing in professional studios",
    "Chuyên trách bộ phận mỹ thuật tại các doanh nghiệp, tổ chức, trường học,…": "Working in the art department of companies, organisations, schools, …",
    "Các lĩnh vực nghề nghiệp cho ngành thiết kế đồ họa": "Workplaces for graphic designers",
    "Xưởng phim hoạt hình và truyện tranh": "Animation and comic studios",
    "Tòa soạn, nhà xuất bản, cơ quan báo chí truyền hình": "Newspaper offices, publishers, press and TV stations",
    "Công ty quảng cáo, truyền thông, tổ chức sự kiện": "Advertising, media and event companies",
    "Studio ảnh nghệ thuật (ảnh cưới, chụp và chỉnh sửa ảnh)": "Art photo studios (wedding photos, taking and editing photos)",
    "Nhân viên thiết kế đồ họa, giáo viên mỹ thuật": "Graphic design staff, art teachers",
    "Các trường đào tạo ngành thiết kế đồ họa": "Universities that teach graphic design",
    "Tại miền Bắc:": "In the North:",
    "Đại học Kiến trúc Hà Nội": "Hanoi Architectural University",
    "Học viện Thiết kế và Thời trang London (Ha Noi)": "London College for Design and Fashion (Ha Noi)",
    "Đại học Sư phạm Nghệ thuật Trung Ương": "National University of Art Education",
    "Đại học Mỹ thuật Việt Nam": "Vietnam University of Fine Arts",
    "Đại học Sân khấu Điện ảnh": "Hanoi Academy of Theatre and Cinema",
    "Học viện Công nghệ Bưu chính Viễn thông": "Posts and Telecommunications Institute of Technology",
    "Viện Đại học Mở Hà Nội": "Hanoi Open University",
    "Đại học FPT Hà Nội": "FPT University Ha Noi",
    "Đại học Kinh doanh và Công nghệ Hà Nội": "Hanoi University of Business and Technology",
    "Đại học Lâm nghiệp (Cơ sở 1)": "Vietnam National University of Forestry (Campus 1)",
    "Đại học Hòa Bình": "Hoa Binh University",
    "Tại miền Nam:": "In the South:",
    "Đại học FPT TP.HCM": "FPT University Ho Chi Minh City",
    "Đại học Kiến Trúc TP.HCM": "University of Architecture Ho Chi Minh City",
    "Đại học Mỹ thuật TP.HCM": "Ho Chi Minh City University of Fine Arts",
    "Đại học Công nghệ TP.HCM": "Ho Chi Minh City University of Technology (HUTECH)",
    "Đại học Công nghệ Sài Gòn": "Saigon Technology University",
    "Đại học Dân lập Văn Lang": "Van Lang University",
    "Đại học Quốc tế Hồng Bàng": "Hong Bang International University",
    "Đại học Nguyễn Tất Thành": "Nguyen Tat Thanh University",
    "Đại học Tôn Đức Thắng": "Ton Duc Thang University",
    "Tại miền Trung:": "In the Central region:",
    "Đại học Kiến trúc Đà Nẵng": "Da Nang Architecture University",
    "Đại học Nghệ thuật – Đại học Huế": "University of Arts – Hue University",
    "Các môn thi ngành thiết kế đồ họa": "Entrance exam subjects for graphic design",
    "Ngành thiết kế đồ họa sẽ thi môn năng khiếu là Mỹ thuật cùng với nhiều lựa chọn về khối thi như:": "Graphic design has an aptitude test in fine art, with many subject groups such as:",
    "Khối H03: Toán – Khoa học tự nhiên – Vẽ năng khiếu": "Group H03: Maths – Natural sciences – Aptitude drawing",
    "Khối H04: Toán – Anh – Vẽ năng khiếu": "Group H04: Maths – English – Aptitude drawing",
    "Khối H05: Văn – Khoa học xã hội – Vẽ năng khiếu": "Group H05: Literature – Social sciences – Aptitude drawing",
    "Khối H06: Văn – Anh – Vẽ mỹ thuật": "Group H06: Literature – English – Art drawing",
    "Khối H07: Toán – Hình họa – Trang trí": "Group H07: Maths – Figure drawing – Decoration",
    "Khối V00: Toán – Lý – Vẽ mỹ thuật": "Group V00: Maths – Physics – Art drawing",
    "Khối V01: Toán – Văn – Vẽ mỹ thuật": "Group V01: Maths – Literature – Art drawing",
    "Khối V02: Toán – Tiếng Anh – Vẽ mỹ thuật": "Group V02: Maths – English – Art drawing",
    "Khối C04: Toán – Văn – Địa lý": "Group C04: Maths – Literature – Geography",
    "Khối A1 (Toán – Lý – Anh)": "Group A1 (Maths – Physics – English)",
    "Khối A00 (Toán – Lý – Hóa)": "Group A00 (Maths – Physics – Chemistry)",
    "Khối D1 (Toán – Văn – Anh)": "Group D1 (Maths – Literature – English)",
    "Khối D10: Toán – Anh – Địa lý": "Group D10: Maths – English – Geography",
    "Khối D15: Văn – Anh – Địa lý": "Group D15: Literature – English – Geography",
    "Khối D96: Toán – Anh – Khoa học xã hội": "Group D96: Maths – English – Social sciences",
    "Khối H00: Văn – Vẽ nghệ thuật 1 – Vẽ nghệ thuật 2": "Group H00: Literature – Art drawing 1 – Art drawing 2",
    "Khối H01: Toán – Văn – Vẽ mỹ thuật": "Group H01: Maths – Literature – Art drawing",
    "Khối H02: Toán – Vẽ hình họa mỹ thuật – Vẽ trang trí màu": "Group H02: Maths – Figure drawing – Colour decoration",
    "LUYỆN TẬP": "EXERCISES",
    "Đáp án D": "Answer: D",
    "Sau khi tốt nghiệp các trường đào tạo về thiết kế đồ họa, em có thể làm việc ở: công ty quảng cáo và tổ chức sự kiện, tòa soạn báo hoặc nhà xuất bản sách, đài truyền hình, các xưởng phim, dạy mĩ thuật ở trường học, …": "After graduating in graphic design, you can work at advertising and event companies, newspaper offices or book publishers, TV stations, film studios, or teach art at schools, …",
    "VẬN DỤNG": "APPLICATION",
    "1. Có rất nhiều kênh thông tin giới thiệu việc làm liên quan đến thiết kế đồ hoạ trên internet như careerbuilder.vn, topcv.vn, LinkedIn, Vietnamworks, …": "1. There are many job websites for graphic design on the Internet, such as careerbuilder.vn, topcv.vn, LinkedIn, Vietnamworks, …",
    "- Adobe Illustrator: phần mềm chuyên về vẽ các đối tượng, được dùng để thiết kế poster, banner, logo, namecard, nhân vật hoạt hình, …": "- Adobe Illustrator: software for drawing objects, used to design posters, banners, logos, business cards, cartoon characters, …",
    "- Photoshop: phần mềm chuyên về chỉnh sửa hình ảnh": "- Photoshop: software for editing images",
    "- Adobe InDesign: phần mềm chuyên về bố cục và dàn trang những tài liệu in ấn.": "- Adobe InDesign: software for the layout of printed documents.",
    "- AutoCad: phần mềm chuyên về thiết kế bản vẽ kĩ thuật trên mặt phẳng 2D hoặc 3D dùng trong xây dựng hay cơ khí": "- AutoCad: software for technical drawings in 2D or 3D, used in construction or mechanics"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start Topic 6: Career guidance in computer science. Lesson 33 is about computer graphic design as a career.", "Hôm nay chúng ta bắt đầu Chủ đề 6: Hướng nghiệp với tin học. Bài 33 là nghề thiết kế đồ hoạ máy tính."],
        ["Maybe one of you will become a graphic designer in the future!", "Biết đâu trong lớp mình sẽ có bạn trở thành nhà thiết kế đồ hoạ!"]
      ],
      lenh: [
        ["Open your textbooks to page 156, please.", "Các em mở sách trang 156."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["graphic design", "/ˈɡræfɪk dɪˈzaɪn/", "thiết kế đồ hoạ"], ["career", "/kəˈrɪə(r)/", "nghề nghiệp, sự nghiệp"], ["designer", "/dɪˈzaɪnə(r)/", "nhà thiết kế"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, you will know what graphic design is and what knowledge and skills a graphic designer needs.", "Thứ nhất, các em biết thiết kế đồ hoạ là gì và người thiết kế đồ hoạ cần kiến thức, kĩ năng gì."],
        ["Second, you will know where to study graphic design and how many jobs there are.", "Thứ hai, các em biết học thiết kế đồ hoạ ở đâu và nhu cầu việc làm ra sao."]
      ],
      hoiGV: [
        ["Who can read the first objective aloud?", "Em nào đọc to mục tiêu thứ nhất?", "Know what graphic design is and the knowledge and skills a graphic designer needs."],
        ["Have you ever made a poster or a birthday card?", "Em đã bao giờ làm một tấm áp phích hay thiệp sinh nhật chưa?", "Yes, I have. / No, I haven't. (Có / Chưa.)"]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["skill", "/skɪl/", "kĩ năng"], ["job demand", "/dʒɒb dɪˈmɑːnd/", "nhu cầu lao động"]],
      meo: "Slide gộp 3 ý của SGK thành 2 ý; ý thứ ba của SGK (tự tìm kiếm, khai thác thông tin hướng nghiệp và chia sẻ với bạn bè qua kênh truyền thông số) được dạy ở phần Vận dụng và phần thêm “Tìm thông tin hướng nghiệp”."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "DESIGNER",
          hang: [
            { dap: "DRAW", vt: 0, goiY: { vi: "Dùng bút hoặc chuột để tạo ra một bức tranh: em … một bức tranh.", en: "To make a picture with a pen or a mouse: you … a picture." } },
            { dap: "PIXEL", vt: 3, goiY: { vi: "Điểm ảnh – chấm rất nhỏ tạo nên một ảnh bitmap.", en: "A very small dot that makes up a bitmap image." } },
            { dap: "SHAPE", vt: 0, goiY: { vi: "Hình chữ nhật, hình tròn, hình tam giác là những … cơ bản.", en: "Rectangles, circles and triangles are basic …s." } },
            { dap: "INKSCAPE", vt: 0, goiY: { vi: "Phần mềm vẽ đồ hoạ vectơ miễn phí em đã học ở Bài 12–15.", en: "The free vector drawing software you learned in Lessons 12–15." } },
            { dap: "LOGO", vt: 2, goiY: { vi: "Biểu tượng nhỏ của một công ty hay thương hiệu.", en: "A small symbol of a company or a brand." } },
            { dap: "PAINT", vt: 3, goiY: { vi: "Phần mềm vẽ đơn giản có sẵn trong Windows.", en: "A simple drawing program that comes with Windows." } },
            { dap: "POSTER", vt: 4, goiY: { vi: "Áp phích – tờ giấy lớn có hình và chữ để quảng cáo, tuyên truyền.", en: "A big sheet of paper with pictures and words for advertising." } },
            { dap: "COLOR", vt: 4, goiY: { vi: "Màu sắc (cách viết của Anh Mỹ).", en: "Red, blue and yellow are …s (American spelling)." } }
          ],
          loiKet: { vi: "DESIGNER – nhà thiết kế! Hôm nay ta tìm hiểu nghề thiết kế đồ hoạ máy tính.", en: "DESIGNER! Today we learn about the job of a computer graphic designer." }
        } }
      ],
      giang: [
        ["Let's play a game! There are eight rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có tám hàng ngang và một từ khóa bí mật."],
        ["The rows are words about drawing and pictures.", "Các hàng ngang là các từ về vẽ và hình ảnh."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "L-O-G-O…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "DESIGNER – a person who designs things (nhà thiết kế)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại từ vựng đồ hoạ (Bài 12–15: Inkscape, hình cơ bản, ảnh bitmap/điểm ảnh) và dẫn vào bài: từ khóa DESIGNER. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Nghề nào đây? ===== */
    {
      ppt: 3, tieu: { vi: "Khởi động: Nghề nào đây?", en: "Warm-up: What job is this?" },
      giang: [
        ["Look at the pictures. What job is this?", "Các em quan sát hình. Đây là nghề gì?"],
        ["The first one is fashion: people design and make clothes. The second one is an architect: he designs houses and buildings.", "Video đầu là nghề may mặc thời trang: thiết kế và may quần áo. Video sau là kiến trúc sư: thiết kế nhà cửa, công trình."],
        ["Both jobs use graphic design on the computer: to draw clothes, to draw houses in 3D.", "Cả hai nghề đều dùng thiết kế đồ hoạ trên máy tính: vẽ mẫu quần áo, vẽ nhà 3D."]
      ],
      hoiGV: [
        ["What job is this?", "Đây là nghề gì?", "It's fashion design. / He is an architect. (Thời trang / Kiến trúc sư.)"],
        ["Which job is the most directly related to graphic design: tailor, TV presenter, architect or secretary?", "Trong các nghề thợ may, phát thanh viên, kiến trúc sư, thư kí, nghề nào liên quan trực tiếp nhất đến thiết kế đồ hoạ?", "Architect – he makes drawings and 3D models on the computer (kiến trúc sư)."],
        ["Do architects draw by hand or on the computer today?", "Ngày nay kiến trúc sư vẽ tay hay vẽ bằng máy tính?", "Mostly on the computer (chủ yếu bằng máy tính)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."], ["Guess the job.", "Các em đoán nghề."]],
      tu: [["fashion", "/ˈfæʃn/", "thời trang"], ["tailor", "/ˈteɪlə(r)/", "thợ may"], ["architect", "/ˈɑːkɪtekt/", "kiến trúc sư"], ["TV presenter", "/ˌtiː ˈviː prɪˈzentə(r)/", "phát thanh viên, người dẫn chương trình"]],
      meo: "Slide có nhạc nền media3.mp3; 2 video gốc (thời trang, ngôi nhà) đã bỏ cho trang nhẹ, ảnh trên slide là khung hình của video, xem video khi mở PowerPoint gốc trên máy. Khởi động SGK (tr. 156, Hình 33.1) có 4 nghề: thợ may, phát thanh viên, kiến trúc sư, thư kí – có thể hỏi thêm câu thứ hai ở trên."
    },

    /* ===== 4. Ba nội dung ===== */
    {
      ppt: 4, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: what is graphic design? Part two: knowledge and skills of a graphic designer. Part three: study and jobs in graphic design.", "Phần 1: khái niệm thiết kế đồ hoạ. Phần 2: kiến thức, kĩ năng của người thiết kế đồ hoạ. Phần 3: học tập và việc làm trong ngành thiết kế đồ hoạ."]
      ],
      tu: [["knowledge", "/ˈnɒlɪdʒ/", "kiến thức"], ["study", "/ˈstʌdi/", "học tập"]],
      meo: "Đã sửa trên trang web: “NGHÀNH” → “NGÀNH” ở tiêu đề mục 3 (slide này và các slide 13, 18–24). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 5. Câu hỏi 1 ===== */
    {
      ppt: 5, tieu: { vi: "Câu hỏi 1: Áp phích có những gì?", en: "Question 1: What is in the poster?" },
      giang: [
        ["Look at this poster. What can you see in it?", "Nhìn tấm áp phích này. Em thấy những gì trong đó?"],
        ["You have five seconds. Choose A, B, C or D.", "Các em có năm giây. Chọn A, B, C hoặc D."],
        ["The answer is D: pictures, text and colours. A poster combines all three.", "Đáp án D: hình ảnh, dòng chữ và màu sắc. Áp phích kết hợp cả ba."]
      ],
      hoiGV: [
        ["What text can you see on the poster?", "Em thấy dòng chữ nào trên áp phích?", "Vietnam."],
        ["What colours can you see?", "Em thấy những màu nào?", "Blue, red, yellow, pink, … (xanh lam, đỏ, vàng, hồng…)."]
      ],
      lenh: [["You have five seconds.", "Các em có năm giây."], ["Raise your hand.", "Giơ tay."]],
      tu: [["poster", "/ˈpəʊstə(r)/", "áp phích"], ["picture", "/ˈpɪktʃə(r)/", "hình ảnh"], ["text", "/tekst/", "chữ, văn bản"], ["colour", "/ˈkʌlə(r)/", "màu sắc"]],
      meo: "Các slide 5–8 dùng áp phích quảng bá du lịch Việt Nam (Hình 33.2 SGK tr. 157) và đồng hồ đếm ngược 5 giây. Đáp án: D."
    },

    /* ===== 6. Câu hỏi 2 ===== */
    {
      ppt: 6, tieu: { vi: "Câu hỏi 2: Thông điệp của áp phích", en: "Question 2: The poster's message" },
      giang: [
        ["What is the message of this poster?", "Thông điệp của áp phích này là gì?"],
        ["The answer is C: it introduces the country and people of Viet Nam. It is a tourism poster.", "Đáp án C: giới thiệu đất nước và con người Việt Nam. Đây là áp phích quảng bá du lịch."]
      ],
      hoiGV: [["Who is this poster for?", "Áp phích này dành cho ai?", "Tourists, people from other countries (khách du lịch, người nước ngoài)."]],
      tu: [["message", "/ˈmesɪdʒ/", "thông điệp"], ["tourism", "/ˈtʊərɪzəm/", "du lịch"], ["introduce", "/ˌɪntrəˈdjuːs/", "giới thiệu"]],
      meo: "Đáp án: C."
    },

    /* ===== 7. Câu hỏi 3 ===== */
    {
      ppt: 7, tieu: { vi: "Câu hỏi 3: Vì sao biết thông điệp?", en: "Question 3: How do we know the message?" },
      giang: [
        ["How do we know the message of this poster?", "Làm sao biết được thông điệp của áp phích?"],
        ["The answer is D: the map and the flag, the lotus and the conical hat, the pagoda – all are symbols of Viet Nam.", "Đáp án D: bản đồ và lá cờ, hoa sen và nón lá, ngôi chùa – đều là biểu tượng của Việt Nam."],
        ["A designer chooses pictures carefully to send a message.", "Người thiết kế chọn hình ảnh rất kĩ để truyền tải thông điệp."]
      ],
      hoiGV: [["Which symbol of Viet Nam do you like best?", "Em thích biểu tượng nào của Việt Nam nhất?", "I like the conical hat / the lotus… (Em thích nón lá / hoa sen…)."]],
      tu: [["flag", "/flæɡ/", "lá cờ"], ["lotus", "/ˈləʊtəs/", "hoa sen"], ["conical hat", "/ˈkɒnɪkl hæt/", "nón lá"], ["pagoda", "/pəˈɡəʊdə/", "chùa, tháp chùa"], ["symbol", "/ˈsɪmbl/", "biểu tượng"]],
      meo: "Đáp án: D. Trong hình SGK chỉ thấy một ngôi chùa/tháp màu đỏ; thầy kiểm tra lại có đúng là chùa Thiên Mụ không (tháp Phước Duyên của chùa Thiên Mụ có 7 tầng, màu gạch) – nếu không chắc có thể nói chung “a pagoda”."
    },

    /* ===== 8. Câu hỏi 4 ===== */
    {
      ppt: 8, tieu: { vi: "Câu hỏi 4: Áp phích hấp dẫn nhờ đâu?", en: "Question 4: What makes a poster attractive?" },
      giang: [
        ["How can a poster attract viewers?", "Làm thế nào để áp phích thu hút người xem?"],
        ["The answer is D: it must be beautiful, easy to understand and give a clear message.", "Đáp án D: phải đẹp, dễ hiểu và truyền tải thông điệp rõ ràng."]
      ],
      hoiGV: [["Is a poster with too much text attractive? Why?", "Áp phích có quá nhiều chữ có hấp dẫn không? Vì sao?", "No, it is hard to read (không, khó đọc)."]],
      tu: [["attract", "/əˈtrækt/", "thu hút"], ["viewer", "/ˈvjuːə(r)/", "người xem"], ["aesthetic", "/iːsˈθetɪk/", "thẩm mĩ"], ["clear", "/klɪə(r)/", "rõ ràng"]],
      meo: "Đáp án: D."
    },

    /* ===== 9. Khái niệm ===== */
    {
      ppt: 9, tieu: { vi: "Khái niệm về thiết kế đồ hoạ", en: "What is graphic design?" },
      giang: [
        ["So, what is graphic design?", "Vậy thiết kế đồ hoạ là gì?"],
        ["Graphic design is creating media messages. A designer combines pictures, fonts and colours to give information to viewers.", "Thiết kế đồ hoạ là sáng tạo các thông điệp truyền thông. Người thiết kế kết hợp hình ảnh, kiểu chữ, màu sắc để truyền tải thông tin đến người xem."],
        ["The designer chooses, draws, cuts, joins and arranges the parts to make a complete product.", "Người thiết kế lựa chọn, vẽ, cắt, ghép, sắp xếp các thành phần để tạo thành sản phẩm hoàn chỉnh."]
      ],
      hoiGV: [
        ["What three things does a designer combine?", "Người thiết kế kết hợp ba thứ gì?", "Pictures, fonts and colours (hình ảnh, kiểu chữ, màu sắc)."],
        ["Why do people make graphic designs?", "Người ta làm thiết kế đồ hoạ để làm gì?", "To give information, for advertising or for business (tuyên truyền hoặc kinh doanh)."]
      ],
      lenh: [["Copy the definition into your notebook.", "Các em chép khái niệm vào vở."]],
      tu: [["create", "/kriˈeɪt/", "sáng tạo, tạo ra"], ["media", "/ˈmiːdiə/", "truyền thông"], ["font", "/fɒnt/", "kiểu chữ, phông chữ"], ["combine", "/kəmˈbaɪn/", "kết hợp"], ["arrange", "/əˈreɪndʒ/", "sắp xếp"]],
      meo: "Khớp khung ghi nhớ SGK tr. 157. Có thể kể thêm (SGK): nghề thiết kế đồ hoạ có từ xa xưa, ban đầu để truyền tin, ghi nhớ; nay nhờ máy tính và phần mềm đồ hoạ trở thành nghề phổ biến."
    },

    /* ---- Thêm: thiết kế đồ hoạ xưa và nay ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Thiết kế đồ hoạ xưa và nay", en: "Graphic design: then and now" },
      khoi: [
        { ds: [
          { vi: "Thời xa xưa: hình vẽ để truyền tin hoặc ghi nhớ.", en: "Long ago: people drew pictures to send messages or to remember things." },
          { vi: "Về sau: trở thành nghệ thuật ứng dụng để trang trí, làm đẹp đời sống tinh thần.", en: "Later: it became an applied art to decorate and make life beautiful." },
          { vi: "Ngày nay: nhờ máy tính và phần mềm đồ hoạ, thiết kế đồ hoạ là nghề phổ biến, dễ tiếp cận với nhiều người.", en: "Today: with computers and graphics software, graphic design is a popular job that many people can learn." }
        ], so: true },
        { hoi: {
          cau: { vi: "Vì sao ngày nay thiết kế đồ hoạ trở thành nghề phổ biến, dễ tiếp cận hơn?", en: "Why is graphic design a popular job that is easier to learn today?" },
          chon: [{ vi: "Nhờ máy tính và các phần mềm đồ hoạ", en: "Thanks to computers and graphics software" }, { vi: "Vì không cần sáng tạo nữa", en: "Because creativity is not needed any more" }, { vi: "Vì giấy và bút đắt hơn", en: "Because paper and pens are more expensive" }, { vi: "Vì không còn ai vẽ tay", en: "Because nobody draws by hand any more" }],
          dung: 0,
          giai: { vi: "SGK tr. 157: nhờ máy tính và các phần mềm đồ hoạ.", en: "Textbook, page 157: thanks to computers and graphics software." }
        } }
      ],
      giang: [
        ["Graphic design is very old. Long ago, people drew pictures on cave walls to send messages.", "Thiết kế đồ hoạ có từ rất lâu. Thời xa xưa, người ta vẽ lên vách hang để truyền tin."],
        ["Today, with computers and software, many people can learn it.", "Ngày nay, nhờ máy tính và phần mềm, nhiều người có thể học được nghề này."]
      ],
      hoiGV: [["What did people use graphics for long ago?", "Thời xưa người ta dùng hình vẽ để làm gì?", "To send messages and to remember things (truyền tin, ghi nhớ)."]],
      tu: [["applied art", "/əˈplaɪd ɑːt/", "nghệ thuật ứng dụng"], ["popular", "/ˈpɒpjələ(r)/", "phổ biến"], ["cave", "/keɪv/", "hang động"]],
      meo: "Theo SGK tr. 157. Ví dụ tranh vẽ trong hang động chỉ là minh hoạ thêm cho “ban đầu nhằm mục đích truyền tin hoặc ghi nhớ”."
    },

    /* ===== 10. Sản phẩm ===== */
    {
      ppt: 10, tieu: { vi: "Sản phẩm của thiết kế đồ hoạ", en: "Products of graphic design" },
      giang: [
        ["Look at the pictures. These are products of graphic design.", "Các em quan sát hình. Đây là các sản phẩm của thiết kế đồ hoạ."],
        ["Logos, posters, flyers, business cards, book covers, signs, websites… are all made by graphic designers.", "Logo, áp phích, tờ rơi, danh thiếp, bìa sách, biển hiệu, trang web… đều do người thiết kế đồ hoạ làm ra."]
      ],
      hoiGV: [
        ["Name three products of graphic design you see every day.", "Kể ba sản phẩm thiết kế đồ hoạ em thấy hằng ngày.", "Logos, posters, book covers… (logo, áp phích, bìa sách…)."],
        ["Is our school logo a product of graphic design?", "Logo của trường mình có phải sản phẩm thiết kế đồ hoạ không?", "Yes, it is."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["product", "/ˈprɒdʌkt/", "sản phẩm"], ["flyer", "/ˈflaɪə(r)/", "tờ rơi"], ["business card", "/ˈbɪznəs kɑːd/", "danh thiếp"], ["book cover", "/bʊk ˈkʌvə(r)/", "bìa sách"]],
      meo: "Slide có video media4.mp4 (kèm bản media5.webm). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: từ vựng sản phẩm đồ hoạ ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Từ vựng: sản phẩm và thành phần đồ hoạ", en: "Vocabulary: graphic products and elements" },
      khoi: [
        { bang: {
          dau: [{ vi: "Sản phẩm (ấn phẩm)", en: "Products" }, { vi: "Thành phần của hình đồ hoạ", en: "Elements of a graphic" }, { vi: "Việc người thiết kế làm", en: "What a designer does" }],
          hang: [
            [{ vi: "logo – biểu trưng", en: "logo" }, { vi: "văn bản, kiểu chữ", en: "text, font" }, { vi: "lựa chọn", en: "choose" }],
            [{ vi: "áp phích", en: "poster" }, { vi: "đường, hình cơ bản", en: "lines, basic shapes" }, { vi: "vẽ", en: "draw" }],
            [{ vi: "tờ rơi", en: "flyer" }, { vi: "hình vẽ", en: "drawings" }, { vi: "cắt", en: "cut" }],
            [{ vi: "tấm thiếp, danh thiếp", en: "card, business card" }, { vi: "ảnh chụp", en: "photos" }, { vi: "ghép", en: "join, combine" }],
            [{ vi: "biển hiệu, bìa sách, trang web", en: "sign, book cover, website" }, { vi: "màu sắc", en: "colours" }, { vi: "sắp xếp", en: "arrange" }]
          ]
        } }
      ],
      giang: [
        ["Let's learn some new words. Repeat after me: logo, poster, flyer, business card, book cover.", "Cùng học từ mới. Các em đọc theo thầy/cô: logo, poster, flyer, business card, book cover."],
        ["A graphic has text, lines, shapes, drawings, photos and colours. A designer chooses, draws, cuts, joins and arranges them.", "Một hình đồ hoạ có chữ, đường, hình, hình vẽ, ảnh chụp và màu sắc. Người thiết kế lựa chọn, vẽ, cắt, ghép và sắp xếp chúng."]
      ],
      hoiGV: [
        ["What is “tờ rơi” in English?", "“Tờ rơi” tiếng Anh là gì?", "Flyer."],
        ["What does a designer do with the elements?", "Người thiết kế làm gì với các thành phần?", "He or she chooses, draws, cuts, joins and arranges them."]
      ],
      lenh: [["Repeat after me.", "Các em đọc theo thầy/cô."], ["All together, please.", "Cả lớp cùng đọc."]],
      tu: [["element", "/ˈelɪmənt/", "thành phần"], ["sign", "/saɪn/", "biển hiệu"], ["photo", "/ˈfəʊtəʊ/", "ảnh chụp"]],
      meo: "Theo SGK tr. 156: thông điệp truyền thông có thể là ấn phẩm (tấm thiếp, tờ rơi, logo, biển hiệu, áp phích, tài liệu quảng cáo, bìa sách/tạp chí…), trang web…; hình đồ hoạ gồm văn bản, đường, hình cơ bản, hình vẽ, ảnh chụp, màu sắc; nhiệm vụ người thiết kế: lựa chọn, vẽ, cắt, ghép, sắp xếp."
    },

    /* ===== 11. Lợi ích ===== */
    {
      ppt: 11, tieu: { vi: "Lợi ích của thiết kế đồ hoạ", en: "Benefits of graphic design" },
      giang: [
        ["Graphic design brings many benefits to every job and field.", "Thiết kế đồ hoạ đem lại nhiều lợi ích cho mọi ngành nghề, lĩnh vực."],
        ["It builds an image for a product and a brand identity for people and organisations, for example with logos and business cards.", "Tạo dựng hình ảnh cho sản phẩm và nhận diện thương hiệu của cá nhân, tổ chức, ví dụ nhờ logo, danh thiếp."],
        ["It gives viewers an impressive experience, and it helps marketing and sales.", "Mang lại trải nghiệm ấn tượng cho người xem, tăng hiệu quả tiếp thị và doanh thu."]
      ],
      hoiGV: [
        ["How does a nice flyer help a shop?", "Một tờ rơi đẹp giúp gì cho cửa hàng?", "More people notice the products, so the shop sells more (nhiều người chú ý, bán được nhiều hơn)."],
        ["Which product helps people remember a company?", "Sản phẩm nào giúp người ta nhớ một công ty?", "Its logo (logo của công ty)."]
      ],
      tu: [["benefit", "/ˈbenɪfɪt/", "lợi ích"], ["brand", "/brænd/", "thương hiệu"], ["brand identity", "/brænd aɪˈdentəti/", "nhận diện thương hiệu"], ["marketing", "/ˈmɑːkɪtɪŋ/", "tiếp thị"], ["sales", "/seɪlz/", "doanh thu, doanh số"]]
    },

    /* ===== 12. Công việc của kiến trúc sư ===== */
    {
      ppt: 12, tieu: { vi: "Câu hỏi SGK: đồ hoạ hỗ trợ kiến trúc sư", en: "Textbook question: graphics help architects" },
      giang: [
        ["Let's go back to the jobs at the start. Which job is directly related to graphic design? The architect.", "Quay lại các nghề lúc đầu. Nghề nào liên quan trực tiếp đến thiết kế đồ hoạ? Kiến trúc sư."],
        ["Graphic design software helps an architect make technical drawings, 3D models and landscapes quickly and exactly.", "Phần mềm thiết kế đồ hoạ giúp kiến trúc sư tạo bản vẽ kĩ thuật, hình 3D, cảnh quan rất nhanh và chính xác."],
        ["So the customer can see the house before it is built.", "Nhờ đó khách hàng hình dung được ngôi nhà trước khi xây."]
      ],
      hoiGV: [
        ["Why do architects make 3D models?", "Vì sao kiến trúc sư dựng mô hình 3D?", "To see the building before it is built (để hình dung trước công trình)."],
        ["How can graphic design help a TV weather presenter?", "Thiết kế đồ hoạ giúp gì cho người dẫn bản tin thời tiết?", "Weather maps, icons and charts (bản đồ, biểu tượng mây mưa, biểu đồ)."]
      ],
      tu: [["technical drawing", "/ˈteknɪkl ˈdrɔːɪŋ/", "bản vẽ kĩ thuật"], ["3D model", "/ˌθriː ˈdiː ˈmɒdl/", "mô hình 3D"], ["landscape", "/ˈlændskeɪp/", "cảnh quan"], ["exactly", "/ɪɡˈzæktli/", "chính xác"]],
      meo: "Đây là Câu hỏi SGK tr. 157 (chọn một nghề trong Hình 33.1 liên quan trực tiếp tới thiết kế đồ hoạ)."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Thiết kế đồ hoạ kết hợp những gì để truyền tải thông tin đến người xem?", en: "What does graphic design combine to give information to viewers?" },
          chon: [{ vi: "Âm thanh, mùi vị, nhiệt độ", en: "Sounds, tastes, temperature" }, { vi: "Hình ảnh, kiểu chữ, màu sắc", en: "Pictures, fonts, colours" }, { vi: "Chỉ có chữ", en: "Only text" }, { vi: "Chỉ có câu lệnh Python", en: "Only Python code" }],
          dung: 1,
          giai: { vi: "Thiết kế đồ hoạ là sáng tạo thông điệp truyền thông kết hợp hình ảnh, kiểu chữ, màu sắc.", en: "Graphic design creates media messages with pictures, fonts and colours." }
        } },
        { hoi: {
          cau: { vi: "Sản phẩm nào KHÔNG phải sản phẩm của thiết kế đồ hoạ?", en: "Which one is NOT a product of graphic design?" },
          chon: [{ vi: "Logo của một công ty", en: "A company logo" }, { vi: "Bìa sách", en: "A book cover" }, { vi: "Một bài hát", en: "A song" }, { vi: "Áp phích quảng cáo", en: "An advertising poster" }],
          dung: 2,
          giai: { vi: "Bài hát là sản phẩm âm nhạc; logo, bìa sách, áp phích là ấn phẩm đồ hoạ.", en: "A song is music; logos, book covers and posters are graphic products." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 13. Chuyển sang phần 2 ===== */
    {
      ppt: 13, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: the knowledge and skills of a graphic designer.", "Bây giờ chúng ta chuyển sang phần 2: kiến thức, kĩ năng của người thiết kế đồ hoạ."]],
      hoiGV: [["What skills do you think a graphic designer needs?", "Theo em, người thiết kế đồ hoạ cần những kĩ năng nào?", "Drawing, creativity, computer skills… (vẽ, sáng tạo, dùng máy tính…)."]],
      meo: "Hoạt động 2 SGK tr. 157: cho học sinh đoán trước rồi mới sang slide sau."
    },

    /* ===== 14. Kiến thức, kĩ năng ===== */
    {
      ppt: 14, tieu: { vi: "Kiến thức, kĩ năng cần có", en: "Knowledge and skills needed" },
      giang: [
        ["A graphic designer needs professional knowledge of graphic design.", "Người thiết kế đồ hoạ cần kiến thức chuyên môn về thiết kế đồ hoạ."],
        ["He or she needs creativity, a sense of beauty and drawing skills, and must create and arrange graphic objects well.", "Cần khả năng sáng tạo, cảm nhận cái đẹp, khả năng vẽ, tạo và sắp xếp các đối tượng đồ hoạ."],
        ["A designer also needs computer skills, good graphics software skills, and general knowledge of science, society and art.", "Cần kiến thức tin học, dùng thành thạo phần mềm đồ hoạ, và kiến thức khoa học, xã hội, nghệ thuật nói chung."]
      ],
      hoiGV: [
        ["Why does a designer need knowledge of society?", "Vì sao người thiết kế cần hiểu biết xã hội?", "To understand people's needs and trends (để nắm bắt nhu cầu, xu hướng của xã hội)."],
        ["Which subjects at school help a designer?", "Môn học nào ở trường giúp ích cho người thiết kế?", "Art, Computer Science, Maths, English… (Mĩ thuật, Tin học, Toán, Tiếng Anh…)."]
      ],
      tu: [["creativity", "/ˌkriːeɪˈtɪvəti/", "khả năng sáng tạo"], ["sense of beauty", "/sens əv ˈbjuːti/", "khả năng cảm nhận cái đẹp"], ["professional", "/prəˈfeʃənl/", "chuyên môn, chuyên nghiệp"], ["software", "/ˈsɒftweə(r)/", "phần mềm"]],
      meo: "Khung ghi nhớ SGK tr. 158 có thêm: kĩ năng học hỏi điều mới, công nghệ mới, tìm kiếm thông tin; kĩ năng đánh giá, phản biện, phân tích, tư duy với những con số; kiến thức công nghệ in ấn (điểm cộng); khả năng ngoại ngữ. Thầy nên nói thêm các ý này vì slide chưa có."
    },

    /* ===== 15. Nguyên lí thiết kế ===== */
    {
      ppt: 15, tieu: { vi: "Nguyên lí thiết kế đồ hoạ", en: "Principles of graphic design" },
      giang: [
        ["Here are some principles of graphic design: balance, hierarchy, contrast, symmetry or asymmetry, and colour.", "Đây là một số nguyên lí thiết kế đồ hoạ: cân bằng, phân cấp, tương phản, đối xứng hoặc bất đối xứng, màu sắc."],
        ["Hierarchy means the most important thing is the biggest or the brightest, so we see it first.", "Phân cấp nghĩa là thứ quan trọng nhất to nhất hoặc nổi bật nhất để ta thấy trước tiên."],
        ["Contrast means very different things side by side, like black text on a white background.", "Tương phản là đặt những thứ rất khác nhau cạnh nhau, như chữ đen trên nền trắng."]
      ],
      hoiGV: [
        ["In the Viet Nam poster, what do you see first? Why?", "Ở áp phích Việt Nam, em thấy gì đầu tiên? Vì sao?", "The word “Vietnam” – it is big and white on blue (chữ to, trắng trên nền xanh: phân cấp, tương phản)."],
        ["Is a butterfly symmetrical?", "Con bướm có đối xứng không?", "Yes, it is (có)."]
      ],
      tu: [["principle", "/ˈprɪnsəpl/", "nguyên lí"], ["balance", "/ˈbæləns/", "cân bằng"], ["hierarchy", "/ˈhaɪərɑːki/", "phân cấp"], ["contrast", "/ˈkɒntrɑːst/", "tương phản"], ["symmetry", "/ˈsɪmətri/", "sự đối xứng"]],
      meo: "Các nguyên lí này là phần mở rộng (SGK không liệt kê) – không đưa vào kiểm tra. Có thể cho học sinh chỉ ra trên áp phích ở slide 5."
    },

    /* ---- Thêm: nói tiếng Anh về một thiết kế ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Nói tiếng Anh: nhận xét một thiết kế", en: "Speaking: describe a design" },
      khoi: [
        { p: { vi: "Làm theo cặp: chọn một sản phẩm đồ hoạ (áp phích Việt Nam, bìa sách giáo khoa, logo trường…) và nói 3–4 câu theo mẫu.", en: "Work in pairs: choose a graphic product (the Viet Nam poster, your textbook cover, the school logo…) and say 3–4 sentences." } },
        { ds: [
          { vi: "This is a … (poster / logo / book cover).", en: "This is a … (poster / logo / book cover)." },
          { vi: "It has … (pictures / text / bright colours).", en: "It has … (pictures / text / bright colours)." },
          { vi: "I see … first because it is big / bright.", en: "I see … first because it is big / bright." },
          { vi: "Its message is … .", en: "Its message is … ." },
          { vi: "I like it because … . / I would change … .", en: "I like it because … . / I would change … ." }
        ] }
      ],
      giang: [
        ["Now you are designers! Look at a graphic product and talk about it with your partner.", "Bây giờ các em là nhà thiết kế! Nhìn một sản phẩm đồ hoạ và nói về nó với bạn bên cạnh."],
        ["Use the sentence frames on the screen.", "Dùng các mẫu câu trên màn hình."]
      ],
      hoiGV: [["What is the message of our textbook cover?", "Thông điệp của bìa sách Tin học là gì?", "Learning computer science connects knowledge with life (tuỳ học sinh)."]],
      lenh: [["Turn to your partner.", "Quay sang bạn bên cạnh."], ["Now, who wants to share?", "Bây giờ em nào muốn chia sẻ?"]],
      tu: [["bright", "/braɪt/", "tươi, sáng"], ["partner", "/ˈpɑːtnə(r)/", "bạn cùng cặp"], ["change", "/tʃeɪndʒ/", "thay đổi"]],
      meo: "Hoạt động nói ngắn, gọi 2–3 cặp trình bày; cộng điểm đội ở bảng điểm nếu muốn."
    },

    /* ===== 16. Phần mềm ===== */
    {
      ppt: 16, tieu: { vi: "Các phần mềm thiết kế đồ hoạ", en: "Graphic design software" },
      giang: [
        ["Designers use professional software. Adobe Photoshop and GIMP edit photos, that is bitmap images.", "Người thiết kế dùng phần mềm chuyên nghiệp. Adobe Photoshop và GIMP chỉnh sửa ảnh, tức ảnh bitmap."],
        ["Adobe Illustrator, Corel Draw and Inkscape draw vector objects such as logos and posters.", "Adobe Illustrator, Corel Draw và Inkscape vẽ đối tượng vectơ như logo, áp phích."],
        ["Adobe InDesign is for page layout. AutoCad is for technical drawings. Sketchup is for 3D graphics.", "Adobe InDesign dàn trang. AutoCad vẽ bản vẽ kĩ thuật. Sketchup làm đồ hoạ 3D."]
      ],
      hoiGV: [
        ["Which software did we learn in Lessons 12 to 15?", "Ở Bài 12–15 ta đã học phần mềm nào?", "Inkscape – it draws vector images (vẽ ảnh vectơ)."],
        ["Which software would an architect use?", "Kiến trúc sư sẽ dùng phần mềm nào?", "AutoCad or Sketchup."],
        ["Which free software can edit photos?", "Phần mềm miễn phí nào chỉnh sửa được ảnh?", "GIMP."]
      ],
      tu: [["edit", "/ˈedɪt/", "chỉnh sửa"], ["vector image", "/ˈvektə(r) ˈɪmɪdʒ/", "ảnh vectơ"], ["bitmap image", "/ˈbɪtmæp ˈɪmɪdʒ/", "ảnh bitmap (điểm ảnh)"], ["layout", "/ˈleɪaʊt/", "bố cục, dàn trang"]],
      meo: "Đã sửa trên trang web: dòng InDesign “(tờ rơi áp phích, …)” thiếu dấu phẩy → “(tờ rơi, áp phích, …)” (chữ nằm trong SmartArt: sửa cả diagrams/data5.xml và drawing5.xml). Thầy nên sửa cả trong tệp PowerPoint gốc. Inkscape không có dòng mô tả: Inkscape vẽ ảnh vectơ (miễn phí). Tên đúng của hãng: AutoCAD, CorelDRAW, SketchUp (SGK viết AutoCad, CorelDraw)."
    },

    /* ===== 17. Câu hỏi SGK ===== */
    {
      ppt: 17, tieu: { vi: "Câu hỏi: kĩ năng cần thiết nhất", en: "Question: the most necessary skills" },
      giang: [
        ["Which skills and qualities are the most necessary for a graphic designer?", "Kĩ năng, tố chất nào cần thiết nhất cho người thiết kế đồ hoạ?"],
        ["The answers are B and D: using graphics software well with knowledge of technology, and a sense of beauty with creativity.", "Đáp án B và D: dùng thành thạo phần mềm đồ hoạ, có kiến thức công nghệ; và cảm nhận cái đẹp, sáng tạo."],
        ["A designer needs broad knowledge of maths, but not deep knowledge. Playing many musical instruments is not necessary.", "Người thiết kế cần kiến thức rộng về toán, không cần hiểu biết thật sâu. Chơi nhiều nhạc cụ thì không cần thiết."]
      ],
      hoiGV: [
        ["Why is C not correct?", "Vì sao C không đúng?", "Music is not related to graphic design (âm nhạc không liên quan trực tiếp)."],
        ["Do you think you are suitable for this job? Why?", "Em thấy mình có phù hợp với nghề này không? Vì sao?", "Yes, because I like drawing… / No, because… (tự do)."]
      ],
      tu: [["quality", "/ˈkwɒləti/", "tố chất, phẩm chất"], ["necessary", "/ˈnesəsəri/", "cần thiết"], ["suitable", "/ˈsuːtəbl/", "phù hợp"], ["musical instrument", "/ˈmjuːzɪkl ˈɪnstrəmənt/", "nhạc cụ"]],
      meo: "Câu hỏi SGK tr. 158 (A. hiểu biết sâu về toán; B. thành thạo phần mềm đồ hoạ + kiến thức công nghệ; C. chơi nhiều nhạc cụ; D. cảm nhận cái đẹp + sáng tạo). Đáp án B, D khớp khung ghi nhớ."
    },

    /* ---- Thêm: em có hợp với nghề? ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Em có hợp với nghề thiết kế đồ hoạ?", en: "Is graphic design the right job for you?" },
      khoi: [
        { p: { vi: "Tự đánh giá: đếm số câu em trả lời “Yes”.", en: "Self-check: count your “Yes” answers." } },
        { ds: [
          { vi: "Em thích vẽ, chụp ảnh hoặc trang trí. (Do you like drawing, taking photos or decorating?)", en: "Do you like drawing, taking photos or decorating?" },
          { vi: "Em hay để ý màu sắc, kiểu chữ, cách trình bày. (Do you notice colours, fonts and layouts?)", en: "Do you notice colours, fonts and layouts?" },
          { vi: "Em thích dùng máy tính và thử phần mềm mới. (Do you enjoy using computers and trying new software?)", en: "Do you enjoy using computers and trying new software?" },
          { vi: "Em có nhiều ý tưởng mới. (Do you have lots of new ideas?)", en: "Do you have lots of new ideas?" },
          { vi: "Em kiên nhẫn sửa đi sửa lại cho đẹp. (Are you patient enough to change your work many times?)", en: "Are you patient enough to change your work many times?" },
          { vi: "Em thích học điều mới và tìm thông tin trên Internet. (Do you like learning new things and searching for information?)", en: "Do you like learning new things and searching for information?" }
        ] },
        { ghiNho: [
          { vi: "4–6 câu “Yes”: nghề thiết kế đồ hoạ có thể rất hợp với em – hãy tìm hiểu thêm!", en: "4–6 “Yes”: graphic design may be a great job for you – find out more!" }
        ] }
      ],
      giang: [
        ["Answer these questions for yourself. Count your “Yes” answers.", "Các em tự trả lời các câu hỏi này. Đếm số câu “Yes”."],
        ["There is no wrong answer. Everyone is good at something different.", "Không có câu trả lời sai. Mỗi người giỏi một việc khác nhau."]
      ],
      hoiGV: [["How many “Yes” answers do you have?", "Em có mấy câu “Yes”?", "I have five “Yes” answers. (Em có năm câu.)"]],
      lenh: [["Raise your hand if you have four or more.", "Em nào có từ bốn câu trở lên thì giơ tay."]],
      tu: [["patient", "/ˈpeɪʃnt/", "kiên nhẫn"], ["idea", "/aɪˈdɪə/", "ý tưởng"], ["decorate", "/ˈdekəreɪt/", "trang trí"]],
      meo: "Gắn với câu hỏi cuối của Hoạt động 2 SGK tr. 157 (“Em có thấy bản thân mình phù hợp với nghề này không?”). Chỉ mang tính tham khảo, không chấm điểm."
    },

    /* ===== 18. Chuyển sang phần 3 ===== */
    {
      ppt: 18, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now let's move on to part three: study and jobs in graphic design.", "Bây giờ chúng ta chuyển sang phần 3: học tập và việc làm trong ngành thiết kế đồ hoạ."]],
      hoiGV: [["After graduating in graphic design, what jobs can people do?", "Tốt nghiệp ngành thiết kế đồ hoạ thì có thể làm những công việc gì?", "Designer, art teacher, photographer… (tự do)."]]
    },

    /* ===== 19. Công việc: 2D, 3D ===== */
    {
      ppt: 19, tieu: { vi: "Công việc: thiết kế đồ hoạ 2D, 3D", en: "Jobs: 2D and 3D design" },
      giang: [
        ["Look at the picture. The first kind of job: 2D and 3D graphic design.", "Các em quan sát hình. Loại công việc thứ nhất: thiết kế đồ hoạ 2D, 3D."],
        ["2D means flat pictures, like logos and posters. 3D means models with depth, like houses, characters and games.", "2D là hình phẳng như logo, áp phích. 3D là mô hình có chiều sâu như nhà cửa, nhân vật, trò chơi."]
      ],
      hoiGV: [["Is a cartoon character in a game 2D or 3D?", "Nhân vật trong trò chơi là 2D hay 3D?", "It can be both (có thể cả hai)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["2D (two-dimensional)", "/ˌtuː ˈdiː/", "hai chiều"], ["3D (three-dimensional)", "/ˌθriː ˈdiː/", "ba chiều"], ["character", "/ˈkærəktə(r)/", "nhân vật"]],
      meo: "Slide có video media6.mp4. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 20. Công việc: dàn trang ===== */
    {
      ppt: 20, tieu: { vi: "Công việc: dàn trang, chế bản, in ấn", en: "Jobs: layout, desktop publishing, printing" },
      giang: [
        ["The second kind of job: page layout, desktop publishing, print products and digital imaging.", "Loại thứ hai: dàn trang, chế bản điện tử, sản phẩm in ấn, công nghệ ảnh số."],
        ["Designers arrange the text and pictures of books, newspapers and magazines.", "Người thiết kế sắp xếp chữ và hình của sách, báo, tạp chí."]
      ],
      hoiGV: [["Who designed the pages of your textbook?", "Ai đã dàn trang cuốn sách giáo khoa của em?", "A graphic designer at the publisher (người thiết kế ở nhà xuất bản)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["page layout", "/peɪdʒ ˈleɪaʊt/", "dàn trang"], ["desktop publishing", "/ˈdesktɒp ˈpʌblɪʃɪŋ/", "chế bản điện tử"], ["print", "/prɪnt/", "in ấn"], ["digital imaging", "/ˈdɪdʒɪtl ˈɪmɪdʒɪŋ/", "công nghệ ảnh số"]],
      meo: "Slide có video media7.mp4. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 21. Công việc: quảng cáo ===== */
    {
      ppt: 21, tieu: { vi: "Công việc: quảng cáo, truyền thông", en: "Jobs: advertising and media" },
      giang: [
        ["The third kind of job: designing content, images and videos for advertising, marketing, PR and media.", "Loại thứ ba: thiết kế nội dung, hình ảnh, video quảng cáo, marketing, PR, truyền thông."],
        ["Think about the ads you see on TV and on social media. Designers make them.", "Hãy nghĩ tới quảng cáo trên ti vi và mạng xã hội. Người thiết kế làm ra chúng."]
      ],
      hoiGV: [["What does PR stand for?", "PR là viết tắt của gì?", "Public relations (quan hệ công chúng)."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["advertising", "/ˈædvətaɪzɪŋ/", "quảng cáo"], ["PR (public relations)", "/ˌpiː ˈɑː(r)/", "quan hệ công chúng"], ["social media", "/ˌsəʊʃl ˈmiːdiə/", "mạng xã hội"]],
      meo: "Slide có video media8.mp4. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 22. Công việc: studio ===== */
    {
      ppt: 22, tieu: { vi: "Công việc: xử lí ảnh ở studio", en: "Jobs: image editing in studios" },
      giang: [
        ["The fourth kind of job: image editing in professional studios, for example wedding photos.", "Loại thứ tư: xử lí hình ảnh tại các studio chuyên nghiệp, ví dụ ảnh cưới."]
      ],
      hoiGV: [["Which software do studios use to edit photos?", "Studio dùng phần mềm nào để chỉnh ảnh?", "Photoshop or GIMP."]],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["studio", "/ˈstjuːdiəʊ/", "xưởng, phòng chụp ảnh"], ["wedding photo", "/ˈwedɪŋ ˈfəʊtəʊ/", "ảnh cưới"]],
      meo: "Slide có video media9.mp4. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 23. Công việc: bộ phận mĩ thuật ===== */
    {
      ppt: 23, tieu: { vi: "Công việc: bộ phận mĩ thuật", en: "Jobs: art departments" },
      giang: [
        ["The fifth kind of job: working in the art department of a company, an organisation or a school.", "Loại thứ năm: chuyên trách bộ phận mĩ thuật tại doanh nghiệp, tổ chức, trường học."],
        ["They design logos, banners, name cards and pictures for social media.", "Họ thiết kế logo, băng rôn, thẻ nhân viên, hình ảnh cho mạng xã hội."]
      ],
      hoiGV: [["Who designs the banners for our school events?", "Ai thiết kế băng rôn cho các sự kiện của trường mình?", "Teachers or a design company (thầy cô hoặc công ty thiết kế)."]],
      tu: [["department", "/dɪˈpɑːtmənt/", "bộ phận, phòng ban"], ["banner", "/ˈbænə(r)/", "băng rôn"], ["organisation", "/ˌɔːɡənaɪˈzeɪʃn/", "tổ chức"]]
    },

    /* ===== 24. Lĩnh vực nghề nghiệp ===== */
    {
      ppt: 24, tieu: { vi: "Nơi làm việc của người thiết kế đồ hoạ", en: "Where graphic designers work" },
      giang: [
        ["Where can graphic designers work? In animation and comic studios, newspaper offices, publishers, TV stations.", "Người thiết kế đồ hoạ làm việc ở đâu? Xưởng phim hoạt hình và truyện tranh, toà soạn, nhà xuất bản, đài truyền hình."],
        ["In advertising, media and event companies, in photo studios, or as art teachers.", "Công ty quảng cáo, truyền thông, tổ chức sự kiện, studio ảnh, hoặc làm giáo viên mĩ thuật."],
        ["Many designers also work from home: they design websites and logos, or open their own company.", "Nhiều người còn làm thêm tại nhà: thiết kế website, logo, hoặc tự mở công ty riêng."]
      ],
      hoiGV: [
        ["Name three places where a graphic designer can work.", "Kể ba nơi người thiết kế đồ hoạ có thể làm việc.", "A TV station, a publisher, an advertising company… (đài truyền hình, nhà xuất bản, công ty quảng cáo…)."],
        ["Can a designer work from home?", "Người thiết kế có thể làm việc tại nhà không?", "Yes – designing websites and logos (có, ví dụ thiết kế website, logo)."]
      ],
      tu: [["animation", "/ˌænɪˈmeɪʃn/", "phim hoạt hình"], ["comic", "/ˈkɒmɪk/", "truyện tranh"], ["publisher", "/ˈpʌblɪʃə(r)/", "nhà xuất bản"], ["event", "/ɪˈvent/", "sự kiện"], ["freelance", "/ˈfriːlɑːns/", "làm tự do"]],
      meo: "SGK tr. 159 nhấn mạnh: nhu cầu lao động ngành thiết kế đồ hoạ rất cao; có nhiều cơ hội làm thêm tại nhà (thiết kế website, logo nhận diện thương hiệu); có kinh nghiệm thì tự mở công ty, nhận dự án; có thể tư vấn, giảng dạy tại trường học, trung tâm, câu lạc bộ."
    },

    /* ---- Thêm: từ vựng nghề + What job do you want? ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Từ vựng nghề nghiệp: What job do you want?", en: "Job words: What job do you want?" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nghề (tiếng Anh)", en: "Job" }, { vi: "Làm gì?", en: "What does he/she do?" }],
          hang: [
            [{ vi: "graphic designer – nhà thiết kế đồ hoạ", en: "graphic designer" }, { vi: "Thiết kế logo, áp phích, tờ rơi.", en: "designs logos, posters and flyers." }],
            [{ vi: "illustrator – hoạ sĩ minh hoạ", en: "illustrator" }, { vi: "Vẽ tranh minh hoạ cho sách, truyện.", en: "draws pictures for books and stories." }],
            [{ vi: "animator – hoạ sĩ hoạt hình", en: "animator" }, { vi: "Làm phim hoạt hình 2D, 3D.", en: "makes 2D and 3D cartoons." }],
            [{ vi: "UI designer – người thiết kế giao diện", en: "UI designer" }, { vi: "Thiết kế giao diện trang web, ứng dụng.", en: "designs the screens of websites and apps." }],
            [{ vi: "photo editor – người chỉnh sửa ảnh", en: "photo editor" }, { vi: "Chỉnh sửa ảnh ở studio.", en: "edits photos in a studio." }],
            [{ vi: "art teacher – giáo viên mĩ thuật", en: "art teacher" }, { vi: "Dạy vẽ và thiết kế ở trường.", en: "teaches drawing and design at school." }]
          ]
        } },
        { p: { vi: "Thảo luận theo cặp:", en: "Pair work:" } },
        { ds: [
          { vi: "A: What job do you want to do in the future? – B: I want to be a/an … .", en: "A: What job do you want to do in the future? – B: I want to be a/an … ." },
          { vi: "A: Why? – B: Because I like … / I am good at … .", en: "A: Why? – B: Because I like … / I am good at … ." },
          { vi: "A: Where do you want to work? – B: I want to work at/in … .", en: "A: Where do you want to work? – B: I want to work at/in … ." }
        ] }
      ],
      giang: [
        ["Let's learn some job words. Repeat after me: graphic designer, illustrator, animator, UI designer.", "Cùng học từ chỉ nghề. Đọc theo thầy/cô: graphic designer, illustrator, animator, UI designer."],
        ["Now ask your partner: What job do you want to do in the future?", "Bây giờ hỏi bạn bên cạnh: Sau này bạn muốn làm nghề gì?"]
      ],
      hoiGV: [
        ["What job do you want to do in the future?", "Sau này em muốn làm nghề gì?", "I want to be a graphic designer / a teacher / a doctor… (tự do)."],
        ["What does an animator do?", "Animator làm gì?", "He or she makes cartoons (làm phim hoạt hình)."]
      ],
      lenh: [["Repeat after me.", "Các em đọc theo thầy/cô."], ["Ask and answer in pairs.", "Hỏi và trả lời theo cặp."], ["Speak loudly, please.", "Em nói to lên nhé."]],
      tu: [["illustrator", "/ˈɪləstreɪtə(r)/", "hoạ sĩ minh hoạ"], ["animator", "/ˈænɪmeɪtə(r)/", "hoạ sĩ hoạt hình"], ["UI (user interface)", "/ˌjuː ˈaɪ/", "giao diện người dùng"], ["future", "/ˈfjuːtʃə(r)/", "tương lai"]],
      meo: "Nối với Hoạt động 3.3 SGK tr. 158 (tốt nghiệp có thể làm những công việc gì). Gọi 3–4 cặp nói trước lớp; khuyến khích học sinh nói cả nghề không thuộc đồ hoạ."
    },

    /* ===== 25. Các trường đào tạo ===== */
    {
      ppt: 25, tieu: { vi: "Các trường đào tạo ngành thiết kế đồ hoạ", en: "Where to study graphic design" },
      giang: [
        ["Where can you study graphic design? At training centres and vocational schools, or at universities and colleges.", "Học thiết kế đồ hoạ ở đâu? Tại các trung tâm, trường dạy nghề, hoặc các trường đại học, cao đẳng."],
        ["Here are some universities in the North, the South and the Central region: universities of fine arts, architecture, design, and many IT universities.", "Đây là một số trường ở miền Bắc, miền Nam, miền Trung: các trường mĩ thuật, kiến trúc, thiết kế và nhiều trường công nghệ thông tin."]
      ],
      hoiGV: [
        ["Which university near us teaches graphic design?", "Gần nơi mình có trường nào đào tạo thiết kế đồ hoạ?", "Universities in Ho Chi Minh City, … (học sinh tự tìm hiểu)."],
        ["Can you study graphic design at a vocational school?", "Có thể học thiết kế đồ hoạ ở trường nghề không?", "Yes, you can (có)."]
      ],
      tu: [["university", "/ˌjuːnɪˈvɜːsəti/", "trường đại học"], ["college", "/ˈkɒlɪdʒ/", "trường cao đẳng"], ["vocational school", "/vəʊˈkeɪʃənl skuːl/", "trường dạy nghề"], ["fine arts", "/faɪn ɑːts/", "mĩ thuật"]],
      meo: "Đã sửa trên trang web: tiêu đề mục ở góc slide ghi nhầm “KIẾN THỨC, KĨ NĂNG CẦN CÓ CỦA NGƯỜI THIẾT KẾ ĐỒ HỌA 2” → “HỌC TẬP VÀ VIỆC LÀM TRONG NGÀNH THIẾT KẾ ĐỒ HỌA 3” (nội dung thuộc mục 3). Thầy nên sửa cả trong PowerPoint gốc (màu khung tiêu đề vẫn giữ như cũ). Một số tên trường đã đổi: “Viện Đại học Mở Hà Nội” nay là Trường Đại học Mở Hà Nội; “Đại học Dân lập Văn Lang” nay là Trường Đại học Văn Lang. Danh sách chỉ để tham khảo, học sinh nên tự tra đề án tuyển sinh năm hiện hành (SGK không nêu tên trường)."
    },

    /* ===== 26. Các khối thi ===== */
    {
      ppt: 26, tieu: { vi: "Các khối thi ngành thiết kế đồ hoạ", en: "Entrance exam subject groups" },
      giang: [
        ["Many universities have an aptitude test in drawing for graphic design, together with other subjects.", "Nhiều trường có thi năng khiếu vẽ cho ngành thiết kế đồ hoạ, cùng với các môn khác."],
        ["For example, group H, group V, and some groups without drawing like A00, A1 or D1.", "Ví dụ khối H, khối V, và một số khối không thi vẽ như A00, A1, D1."],
        ["So, to study graphic design, prepare well in Art, Maths, Literature, English and Computer Science.", "Vì vậy, muốn học thiết kế đồ hoạ, hãy chuẩn bị tốt Mĩ thuật, Toán, Ngữ văn, Tiếng Anh, Tin học."]
      ],
      hoiGV: [
        ["Which subjects should you prepare to study graphic design?", "Để học thiết kế đồ hoạ, em cần chuẩn bị tốt những môn nào?", "Art (drawing), Maths, Literature, English, Computer Science."],
        ["What is an aptitude test?", "Aptitude test là gì?", "A test of a special talent, like drawing (thi năng khiếu)."]
      ],
      tu: [["entrance exam", "/ˈentrəns ɪɡˈzæm/", "kì thi tuyển sinh"], ["aptitude test", "/ˈæptɪtjuːd test/", "thi năng khiếu"], ["subject", "/ˈsʌbdʒɪkt/", "môn học"], ["prepare", "/prɪˈpeə(r)/", "chuẩn bị"]],
      meo: "Đã sửa trên trang web: “Khối H05: Văn – Khoa học tự nhiên – Vẽ năng khiếu” → “Khối H05: Văn – Khoa học xã hội – Vẽ năng khiếu” (H03 mới là Toán – KHTN – Vẽ năng khiếu); tiêu đề mục ở góc slide “…NGƯỜI THIẾT KẾ ĐỒ HỌA 2” → “HỌC TẬP VÀ VIỆC LÀM TRONG NGÀNH THIẾT KẾ ĐỒ HỌA 3”. Thầy nên sửa cả trong PowerPoint gốc. Lưu ý: từ kì thi tốt nghiệp THPT 2025, các môn tổ hợp KHTN/KHXH không còn, nhiều trường đổi tổ hợp xét tuyển – học sinh cần xem đề án tuyển sinh năm hiện hành. Đây là Hoạt động 3.1 SGK tr. 158."
    },

    /* ---- Thêm: tìm thông tin hướng nghiệp + kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tìm thông tin hướng nghiệp và kiểm tra nhanh 2", en: "Searching for career information and quick check 2" },
      khoi: [
        { p: { vi: "Từ khoá tìm kiếm gợi ý (Google Search, Bing…): thiết kế đồ hoạ, thiết kế mĩ thuật, thiết kế 3D, thiết kế giao diện, nhận diện thương hiệu, thiết kế quảng cáo; trang việc làm: LinkedIn, Vietnamworks.", en: "Search keywords (Google Search, Bing…): graphic design, art design, 3D design, UI design, brand identity, advertising design; job websites: LinkedIn, Vietnamworks." } },
        { hoi: {
          cau: { vi: "Phần mềm nào chủ yếu dùng để chỉnh sửa ảnh (ảnh bitmap)?", en: "Which software is mainly used to edit photos (bitmap images)?" },
          chon: [{ vi: "AutoCad", en: "AutoCad" }, { vi: "Adobe Photoshop", en: "Adobe Photoshop" }, { vi: "Adobe InDesign", en: "Adobe InDesign" }, { vi: "Microsoft Excel", en: "Microsoft Excel" }],
          dung: 1,
          giai: { vi: "Photoshop (và GIMP) chỉnh sửa ảnh; AutoCad vẽ kĩ thuật; InDesign dàn trang.", en: "Photoshop (and GIMP) edit photos; AutoCad makes technical drawings; InDesign is for page layout." }
        } },
        { hoi: {
          cau: { vi: "Trang nào là trang tìm việc làm, kết nối nghề nghiệp?", en: "Which one is a job and career website?" },
          chon: [{ vi: "LinkedIn", en: "LinkedIn" }, { vi: "Paint", en: "Paint" }, { vi: "Inkscape", en: "Inkscape" }, { vi: "GIMP", en: "GIMP" }],
          dung: 0,
          giai: { vi: "LinkedIn, Vietnamworks là dịch vụ tìm kiếm việc làm; Paint, Inkscape, GIMP là phần mềm đồ hoạ.", en: "LinkedIn and Vietnamworks are job services; Paint, Inkscape and GIMP are graphics software." }
        } }
      ],
      giang: [
        ["You can find career information on the Internet with search engines like Google Search or Bing.", "Các em có thể tìm thông tin hướng nghiệp trên Internet bằng công cụ tìm kiếm như Google Search, Bing."],
        ["Use keywords like “graphic design”, “3D design” or “UI design”. Job websites like LinkedIn and Vietnamworks also help.", "Dùng từ khoá như “thiết kế đồ hoạ”, “thiết kế 3D”, “thiết kế giao diện”. Các trang việc làm như LinkedIn, Vietnamworks cũng giúp ích."]
      ],
      hoiGV: [["What keywords would you type to find graphic design jobs?", "Em sẽ gõ từ khoá gì để tìm việc làm thiết kế đồ hoạ?", "“graphic design jobs”, “tuyển dụng thiết kế đồ hoạ”…"]],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]],
      tu: [["search engine", "/sɜːtʃ ˈendʒɪn/", "công cụ tìm kiếm"], ["job website", "/dʒɒb ˈwebsaɪt/", "trang tuyển dụng"]],
      meo: "Theo SGK tr. 159. Nhắc học sinh an toàn khi tìm việc trên mạng (Bài 9): không gửi thông tin cá nhân, không nộp tiền cho trang tuyển dụng lạ."
    },

    /* ===== 27. Luyện tập ===== */
    {
      ppt: 27, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Exercise 1: graphic design is… creating, choosing or arranging graphic elements? The answer is D: all of them.", "Bài 1: thiết kế đồ hoạ là thao tác tạo, lựa chọn hay sắp xếp các thành phần đồ hoạ? Đáp án D: tất cả các thao tác trên."],
        ["Exercise 2: after graduating, you can work at advertising and event companies, newspaper offices, publishers, TV stations, film studios, or teach art at schools.", "Bài 2: tốt nghiệp xong, em có thể làm ở công ty quảng cáo và tổ chức sự kiện, toà soạn, nhà xuất bản, đài truyền hình, xưởng phim, hoặc dạy mĩ thuật ở trường học."]
      ],
      hoiGV: [
        ["Why is D correct in Exercise 1?", "Vì sao Bài 1 chọn D?", "A designer creates, chooses and arranges graphic elements (làm cả ba thao tác)."],
        ["Can you name two more workplaces?", "Kể thêm hai nơi làm việc nữa?", "Animation studios, photo studios, your own company…"]
      ],
      tu: [["graduate", "/ˈɡrædʒueɪt/", "tốt nghiệp"], ["workplace", "/ˈwɜːkpleɪs/", "nơi làm việc"]],
      meo: "Luyện tập SGK tr. 159. Câu 1 SGK: A. Tạo ra các thành phần đồ hoạ; B. Lựa chọn…; C. Sắp xếp…; D. Tất cả các thao tác trên → D."
    },

    /* ===== 28. Vận dụng ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng", en: "Application" },
      giang: [
        ["Application 1: find job websites for graphic design, like careerbuilder.vn, topcv.vn, LinkedIn and Vietnamworks, and share them with your friends.", "Vận dụng 1: tìm các kênh giới thiệu việc làm thiết kế đồ hoạ như careerbuilder.vn, topcv.vn, LinkedIn, Vietnamworks và chia sẻ với bạn bè."],
        ["Application 2: what is each software for? Illustrator draws objects, Photoshop edits images, InDesign does page layout, AutoCad makes technical drawings.", "Vận dụng 2: mỗi phần mềm dùng để làm gì? Illustrator vẽ đối tượng, Photoshop chỉnh sửa ảnh, InDesign dàn trang, AutoCad vẽ kĩ thuật."]
      ],
      hoiGV: [
        ["Which software would you use to design a logo?", "Em dùng phần mềm nào để thiết kế logo?", "Adobe Illustrator (or Inkscape, free)."],
        ["How can you share the information with your friends?", "Em chia sẻ thông tin với bạn bè bằng cách nào?", "Through Zalo, Facebook, email, the class group… (qua kênh truyền thông số)."]
      ],
      lenh: [["Do this at home and share it in our class group.", "Các em làm ở nhà và chia sẻ vào nhóm lớp."]],
      tu: [["share", "/ʃeə(r)/", "chia sẻ"], ["channel", "/ˈtʃænl/", "kênh"]],
      meo: "Đã sửa trên trang web: “Linkedln” (chữ l thường) → “LinkedIn”. Thầy nên sửa cả trong tệp PowerPoint gốc. Dòng “2.” trên slide chưa ghi đề Vận dụng 2 (SGK: dùng công cụ tìm kiếm để biết Illustrator, Photoshop, InDesign, AutoCad… dùng để làm gì) – thầy đọc đề cho học sinh."
    },

    /* ---- Thêm: AI trong thiết kế đồ hoạ ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "AI trong thiết kế đồ hoạ – dùng có trách nhiệm", en: "AI in graphic design – use it responsibly" },
      khoi: [
        { p: { vi: "Ngày nay có nhiều công cụ AI tạo ảnh từ câu mô tả (prompt), xoá phông, gợi ý màu và bố cục. Ví dụ prompt:", en: "Today many AI tools make images from a text prompt, remove backgrounds, and suggest colours and layouts. Example prompt:" } },
        { ma: "Suggest three colour schemes and a simple layout for a poster\nabout our school's English Club. Explain why each colour works.\nDo not draw the poster for me." },
        { ds: [
          { vi: "Dùng AI để gợi ý ý tưởng, màu sắc; còn sản phẩm cuối cùng em tự thiết kế và chỉnh sửa.", en: "Use AI for ideas and colours; design and edit the final product yourself." },
          { vi: "Ghi rõ phần nào do AI tạo ra; không nhận ảnh AI là tác phẩm hoàn toàn của mình.", en: "Say which parts were made by AI; do not say an AI image is all your own work." },
          { vi: "Tôn trọng bản quyền: không dùng AI sao chép logo, tác phẩm, khuôn mặt của người khác.", en: "Respect copyright: do not use AI to copy other people's logos, artworks or faces." },
          { vi: "Không tạo ảnh giả để lừa người khác; không đưa thông tin cá nhân vào prompt.", en: "Never make fake images to trick people; never put personal information in a prompt." }
        ] }
      ],
      giang: [
        ["AI can help designers work faster, but people still need creativity and a sense of beauty.", "AI giúp người thiết kế làm nhanh hơn, nhưng con người vẫn cần sáng tạo và cảm nhận cái đẹp."],
        ["Use AI responsibly: be honest, respect copyright and never make fake images.", "Dùng AI có trách nhiệm: trung thực, tôn trọng bản quyền, không tạo ảnh giả."]
      ],
      hoiGV: [
        ["Will AI replace graphic designers? What do you think?", "AI có thay thế người thiết kế đồ hoạ không? Em nghĩ sao?", "No – AI is a tool; designers still need ideas, taste and judgement (AI là công cụ, vẫn cần con người sáng tạo, đánh giá)."],
        ["Why should we say which parts were made by AI?", "Vì sao phải ghi rõ phần nào do AI tạo ra?", "To be honest and respect other people's work (để trung thực, tôn trọng công sức người khác)."]
      ],
      tu: [["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"], ["prompt", "/prɒmpt/", "câu lệnh/câu mô tả gửi AI"], ["copyright", "/ˈkɒpiraɪt/", "bản quyền"], ["responsibly", "/rɪˈspɒnsəbli/", "có trách nhiệm"], ["fake", "/feɪk/", "giả mạo"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường và Bài 11 (ứng xử, bản quyền). Nếu phòng máy không có Internet, chỉ cần trình chiếu và thảo luận."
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
            ["graphic design", "thiết kế đồ hoạ"],
            ["poster", "áp phích"],
            ["flyer", "tờ rơi"],
            ["brand identity", "nhận diện thương hiệu"],
            ["creativity", "khả năng sáng tạo"],
            ["contrast", "tương phản"],
            ["page layout", "dàn trang"],
            ["architect", "kiến trúc sư"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “brand identity” mean?", "“Brand identity” nghĩa là gì?", "Nhận diện thương hiệu – how people recognise a brand (logo, colours…)."]],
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
            { cau: { vi: "Thiết kế đồ hoạ kết hợp hình ảnh, kiểu chữ và … để truyền tải thông tin?", en: "Graphic design combines pictures, fonts and … to give information?" },
              chon: ["âm thanh / sound", "màu sắc / colour", "mùi hương / smell", "nhiệt độ / temperature"], dung: 1,
              dap: { vi: "Màu sắc.", en: "Colour." } },
            { cau: { vi: "Kể tên hai sản phẩm của thiết kế đồ hoạ.", en: "Name two products of graphic design." },
              dap: { vi: "Logo, áp phích, tờ rơi, danh thiếp, bìa sách, biển hiệu, trang web…", en: "Logos, posters, flyers, business cards, book covers, signs, websites…" } },
            { cau: { vi: "Phần mềm nào dùng để vẽ bản vẽ kĩ thuật xây dựng, cơ khí?", en: "Which software makes technical drawings for construction and mechanics?" },
              chon: ["Photoshop", "AutoCad", "InDesign", "GIMP"], dung: 1,
              dap: { vi: "AutoCad.", en: "AutoCad." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Nêu hai kĩ năng cần có của người thiết kế đồ hoạ.", en: "Name two skills a graphic designer needs." },
              dap: { vi: "Sáng tạo, cảm nhận cái đẹp, vẽ, dùng thành thạo phần mềm đồ hoạ, tìm kiếm thông tin, phân tích…", en: "Creativity, a sense of beauty, drawing, using graphics software well, searching for information, analysing…" } },
            { cau: { vi: "Nói bằng tiếng Anh: Em muốn làm nghề gì sau này?", en: "Say in English: What job do you want to do in the future?" },
              dap: { vi: "I want to be a/an … because … .", en: "I want to be a/an … because … ." } },
            { cau: { vi: "Lợi ích nào là của thiết kế đồ hoạ?", en: "Which one is a benefit of graphic design?" },
              chon: ["Tăng hiệu quả tiếp thị và doanh thu / better marketing and sales", "Làm máy tính chạy nhanh hơn / faster computers", "Sửa lỗi chương trình / fixing program bugs", "Làm mát CPU / cooling the CPU"], dung: 0,
              dap: { vi: "Tăng hiệu quả tiếp thị và doanh thu.", en: "Better marketing and higher sales." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Kể tên hai trang web tìm việc làm.", en: "Name two job websites." },
              dap: { vi: "LinkedIn, Vietnamworks, topcv.vn, careerbuilder.vn…", en: "LinkedIn, Vietnamworks, topcv.vn, careerbuilder.vn…" } },
            { cau: { vi: "Inkscape là phần mềm vẽ loại ảnh nào?", en: "What kind of images does Inkscape draw?" },
              chon: ["Ảnh vectơ / vector images", "Ảnh bitmap / bitmap images", "Video", "Âm thanh / sound"], dung: 0,
              dap: { vi: "Ảnh vectơ.", en: "Vector images." } },
            { cau: { vi: "Kể tên ba nơi người thiết kế đồ hoạ có thể làm việc.", en: "Name three places where a graphic designer can work." },
              dap: { vi: "Công ty quảng cáo, nhà xuất bản, đài truyền hình, xưởng phim hoạt hình, studio ảnh, trường học…", en: "Advertising companies, publishers, TV stations, animation studios, photo studios, schools…" } },
            { cau: { vi: "Muốn học thiết kế đồ hoạ ở đại học, nhiều trường thi thêm môn năng khiếu nào?", en: "Many universities have an aptitude test in which subject for graphic design?" },
              chon: ["Hát / singing", "Vẽ / drawing", "Bơi / swimming", "Cờ vua / chess"], dung: 1,
              dap: { vi: "Vẽ (mĩ thuật).", en: "Drawing (fine art)." } }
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
            { vi: "Thiết kế đồ hoạ chỉ dùng để làm đẹp, không giúp gì cho kinh doanh.", en: "Graphic design is only for beauty; it does not help business.", dung: false,
              giai: { vi: "Sai. Thiết kế đồ hoạ giúp tạo hình ảnh, nhận diện thương hiệu, tăng hiệu quả tiếp thị và doanh thu.", en: "False. It builds brand identity and helps marketing and sales." } },
            { vi: "Người thiết kế đồ hoạ cần khả năng sáng tạo và cảm nhận cái đẹp.", en: "A graphic designer needs creativity and a sense of beauty.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Photoshop là phần mềm chuyên chỉnh sửa ảnh.", en: "Photoshop is software for editing photos.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Muốn làm thiết kế đồ hoạ thì chỉ cần biết vẽ, không cần biết dùng máy tính.", en: "To be a graphic designer, you only need to draw; you do not need computer skills.", dung: false,
              giai: { vi: "Sai. Cần thành thạo máy tính, thiết bị thông minh và phần mềm đồ hoạ.", en: "False. Designers must use computers, smart devices and graphics software well." } },
            { vi: "Chỉ có thể học thiết kế đồ hoạ ở trường đại học mĩ thuật.", en: "You can study graphic design only at a university of fine arts.", dung: false,
              giai: { vi: "Sai. Có thể học ở trung tâm, trường dạy nghề, các trường ĐH, CĐ mĩ thuật, kiến trúc, thiết kế, công nghệ thông tin.", en: "False. You can study at training centres, vocational schools, and universities or colleges of art, architecture, design or IT." } },
            { vi: "Nhu cầu lao động ngành thiết kế đồ hoạ hiện nay rất cao.", en: "The demand for graphic designers today is very high.", dung: true,
              giai: { vi: "Đúng (SGK tr. 159).", en: "True (textbook, page 159)." } },
            { vi: "Người thiết kế đồ hoạ có thể nhận làm thêm tại nhà như thiết kế website, logo.", en: "Graphic designers can work from home, for example designing websites and logos.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Dùng AI tạo ảnh thì có thể nhận đó hoàn toàn là tác phẩm của mình.", en: "If you make an image with AI, you can say it is all your own work.", dung: false,
              giai: { vi: "Sai. Phải trung thực, ghi rõ phần do AI tạo ra.", en: "False. Be honest and say which parts were made by AI." } }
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
          { vi: "Thiết kế đồ hoạ là sáng tạo các thông điệp truyền thông kết hợp giữa hình ảnh, kiểu chữ, màu sắc để truyền tải thông tin đến người xem; đem lại nhiều lợi ích cho mọi ngành nghề, lĩnh vực.", en: "Graphic design creates media messages that combine pictures, fonts and colours to give information to viewers; it benefits every job and field." },
          { vi: "Người thiết kế đồ hoạ cần: sáng tạo, cảm nhận cái đẹp; kiến thức công nghệ, in ấn, CNTT; kiến thức rộng (toán, vật lí, nghệ thuật, xã hội); kĩ năng vẽ, sắp xếp đối tượng đồ hoạ; dùng thành thạo máy tính, phần mềm đồ hoạ; học hỏi, tìm kiếm thông tin; đánh giá, phản biện, phân tích, tư duy với con số.", en: "A graphic designer needs creativity and a sense of beauty; knowledge of technology, printing and ICT; broad knowledge (maths, physics, art, society); drawing and arranging skills; good computer and graphics software skills; learning and searching skills; evaluating, critical thinking, analysing and working with numbers." },
          { vi: "Có thể học tại trung tâm, trường dạy nghề, trường ĐH, CĐ có chuyên ngành thiết kế đồ hoạ; tìm thông tin hướng nghiệp trên Internet, diễn đàn nghề nghiệp; nhu cầu nhân sự cao, công việc và cách làm việc đa dạng.", en: "You can study at training centres, vocational schools, universities and colleges; search for career information on the Internet and career forums; the demand is high, with many kinds of jobs and ways of working." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Nhiệm vụ của người thiết kế đồ hoạ là gì?", en: "Exit ticket: What is the task of a graphic designer?" },
          chon: [{ vi: "Viết chương trình cho máy tính", en: "Writing computer programs" }, { vi: "Lựa chọn, vẽ, cắt, ghép, sắp xếp các thành phần để tạo sản phẩm hoàn chỉnh", en: "Choosing, drawing, cutting, joining and arranging elements to make a complete product" }, { vi: "Sửa chữa phần cứng máy tính", en: "Repairing computer hardware" }, { vi: "Quản trị mạng máy tính", en: "Managing computer networks" }],
          dung: 1,
          giai: { vi: "Theo SGK tr. 156: lựa chọn, vẽ, cắt, ghép, sắp xếp các thành phần để tạo thành sản phẩm hoàn chỉnh.", en: "Textbook, page 156: choosing, drawing, cutting, joining and arranging elements to make a complete product." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1, 2 (tìm kênh việc làm, tìm hiểu các phần mềm đồ hoạ) và đọc trước Bài 34: Nghề phát triển phần mềm.", en: "Homework: do Applications 1 and 2 (find job websites, find out about graphics software) and read Lesson 34: Software development as a career." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["Would you like to be a graphic designer? Why?", "Em có muốn làm nhà thiết kế đồ hoạ không? Vì sao?", "Free answer (tự do)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 29. Cảm ơn ===== */
    {
      ppt: 29, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks.", "Các em sắp xếp bàn ghế gọn gàng."]],
      meo: "Slide có âm thanh (tệp .wav) kèm hiệu ứng."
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
              "graphic design",
              "/ˈɡræfɪk dɪˈzaɪn/",
              "thiết kế đồ hoạ"
            ],
            [
              "designer",
              "/dɪˈzaɪnə(r)/",
              "nhà thiết kế"
            ],
            [
              "poster",
              "/ˈpəʊstə(r)/",
              "áp phích"
            ],
            [
              "logo",
              "/ˈləʊɡəʊ/",
              "biểu trưng"
            ],
            [
              "brand",
              "/brænd/",
              "thương hiệu"
            ],
            [
              "creativity",
              "/ˌkriːeɪˈtɪvəti/",
              "sự sáng tạo"
            ],
            [
              "layout",
              "/ˈleɪaʊt/",
              "bố cục, dàn trang"
            ],
            [
              "software",
              "/ˈsɒftweə(r)/",
              "phần mềm"
            ],
            [
              "career",
              "/kəˈrɪə(r)/",
              "nghề nghiệp"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "graphic design",
        "/ˈɡræfɪk dɪˈzaɪn/",
        "thiết kế đồ hoạ"
      ],
      [
        "designer",
        "/dɪˈzaɪnə(r)/",
        "nhà thiết kế"
      ],
      [
        "poster",
        "/ˈpəʊstə(r)/",
        "áp phích"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: graphic design.",
        "Các em nghe và nhắc lại: graphic design."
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
          "vi": "Máy tính kết nối Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này; vài poster, tờ rơi thật.",
          "en": "A computer with Internet, TV (or projector); this bilingual slideshow; some real posters and flyers."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 33 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 33 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi; tìm trước một poster em thích.",
          "en": "Informatics 10 textbook, notebook; find a poster you like before class."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả một thiết kế và nói về nghề nghiệp bằng tiếng Anh, Worksheet 33. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “I want to be a … because …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing a design and talking about jobs in English, Worksheet 33. Beginner classes: Level 1 – only the word list and the frame “I want to be a … because …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "graphic design",
          "am": "/ˈɡræfɪk dɪˈzaɪn/",
          "nghia": "thiết kế đồ hoạ",
          "cau": "Graphic design combines pictures, text and colour."
        },
        {
          "tu": "designer",
          "am": "/dɪˈzaɪnə(r)/",
          "nghia": "nhà thiết kế",
          "cau": "A graphic designer makes posters and logos."
        },
        {
          "tu": "poster",
          "am": "/ˈpəʊstə(r)/",
          "nghia": "áp phích",
          "cau": "This poster introduces Vietnamese tourism."
        },
        {
          "tu": "logo",
          "am": "/ˈləʊɡəʊ/",
          "nghia": "biểu trưng",
          "cau": "A logo helps people remember a brand."
        },
        {
          "tu": "brand",
          "am": "/brænd/",
          "nghia": "thương hiệu",
          "cau": "Good design builds a strong brand."
        },
        {
          "tu": "creativity",
          "am": "/ˌkriːeɪˈtɪvəti/",
          "nghia": "sự sáng tạo",
          "cau": "Designers need creativity and a sense of beauty."
        },
        {
          "tu": "layout",
          "am": "/ˈleɪaʊt/",
          "nghia": "bố cục, dàn trang",
          "cau": "The layout puts the title at the top."
        },
        {
          "tu": "software",
          "am": "/ˈsɒftweə(r)/",
          "nghia": "phần mềm",
          "cau": "Designers use software like Photoshop and Canva."
        },
        {
          "tu": "career",
          "am": "/kəˈrɪə(r)/",
          "nghia": "nghề nghiệp",
          "cau": "Graphic design is a creative career."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả thiết kế",
              "en": "Describing a design"
            },
            "mau": [
              "The poster uses bright colours and a big title.",
              "The picture of a lotus shows Vietnamese culture."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu kĩ năng",
              "en": "Naming skills"
            },
            "mau": [
              "A designer needs creativity and computer skills.",
              "It is important to understand colour and layout."
            ]
          },
          {
            "chucNang": {
              "vi": "Nói về nghề nghiệp",
              "en": "Talking about careers"
            },
            "mau": [
              "Graphic designers can work in advertising or publishing.",
              "I want to be an animator because I love drawing."
            ]
          },
          {
            "chucNang": {
              "vi": "Đưa ý kiến",
              "en": "Giving opinions"
            },
            "mau": [
              "I think this design is attractive because it is simple.",
              "I would change the font to make it easier to read."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi mô tả một poster, nêu kĩ năng cần có và nói về nghề mình muốn làm.",
          "en": "Students use English when they describe a poster, name the skills needed and talk about the job they want."
        }
      },
      "c4": {
        "content": {
          "vi": "Thiết kế đồ hoạ là gì; sản phẩm và lợi ích; kiến thức, kĩ năng, nguyên tắc thiết kế; phần mềm; các công việc, nơi làm việc, nơi học, khối thi.",
          "en": "What graphic design is; products and benefits; knowledge, skills and design principles; software; jobs, workplaces, where to study, entrance exam groups."
        },
        "communication": {
          "vi": "Mô tả thiết kế, nêu kĩ năng, nói về nghề nghiệp, đưa ý kiến.",
          "en": "Describe designs, name skills, talk about careers, give opinions."
        },
        "cognition": {
          "vi": "Phân tích thông điệp của sản phẩm; tự đánh giá mức phù hợp với nghề.",
          "en": "Analyse the message of a product; judge whether the job suits you."
        },
        "culture": {
          "vi": "Văn hoá Việt Nam trong thiết kế; dùng AI tạo ảnh có trách nhiệm, tôn trọng bản quyền.",
          "en": "Vietnamese culture in design; using AI image tools responsibly and respecting copyright."
        }
      },
      "phieu": {
        "tomTat": [
          "Graphic design combines pictures, text, colour and layout to send a message.",
          "Products include posters, logos, flyers, business cards, book covers, websites and animations.",
          "Designers need creativity, a sense of beauty, computer skills and knowledge of design principles.",
          "Graphic designers work in advertising, publishing, printing, studios, media and animation.",
          "You can study graphic design at universities, colleges and vocational schools; AI tools help, but we must use them responsibly."
        ],
        "viDu": {
          "de": "Describe the tourism poster in three sentences.",
          "buoc": [
            "Step 1 – What is in it: “The poster has a lotus, a conical hat and a red flag.”",
            "Step 2 – The message: “It introduces Vietnamese tourism.”",
            "Step 3 – Your opinion: “I think it is attractive because the colours are bright.”"
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which is NOT a graphic design product?",
            "chon": [
              "A poster",
              "A logo",
              "A printer",
              "A book cover"
            ],
            "dung": 2,
            "dap": "C. A printer."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "designer",
                "nhà thiết kế"
              ],
              [
                "brand",
                "thương hiệu"
              ],
              [
                "layout",
                "bố cục"
              ],
              [
                "creativity",
                "sự sáng tạo"
              ]
            ],
            "dap": "1 – nhà thiết kế; 2 – thương hiệu; 3 – bố cục; 4 – sự sáng tạo."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "Graphic designers only work on paper.",
                "dung": false
              },
              {
                "en": "Colour and layout help send a message.",
                "dung": true
              },
              {
                "en": "We can use any picture from the Internet without permission.",
                "dung": false
              },
              {
                "en": "Graphic designers can work in animation studios.",
                "dung": true
              }
            ],
            "dap": "F – T – F – T."
          },
          {
            "loai": "dien",
            "de": "A small picture that helps people remember a company is a ______.",
            "dap": "logo."
          },
          {
            "loai": "giaiThich",
            "de": "Would you like to be a graphic designer? Why or why not? Write two sentences in English.",
            "dap": "Example: Yes, I would. I love drawing and I am good at using design software."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 33 (Nghề thiết kế đồ hoạ máy tính)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nêu được thiết kế đồ hoạ là gì, sản phẩm và lợi ích.",
            "en": "Explains what graphic design is, its products and benefits."
          },
          {
            "vi": "Nêu được kiến thức, kĩ năng, công việc và nơi học.",
            "en": "Names the knowledge, skills, jobs and places to study."
          },
          {
            "vi": "Tìm được thông tin nghề nghiệp trên Internet.",
            "en": "Finds career information on the Internet."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: graphic design, designer, poster, logo, brand, creativity, career.",
            "en": "Uses the key words correctly: graphic design, designer, poster, logo, brand, creativity, career."
          },
          {
            "vi": "Mô tả và nhận xét một thiết kế bằng 3 câu.",
            "en": "Describes and comments on a design in three sentences."
          }
        ],
        "exit": [
          {
            "vi": "Kể tên ba sản phẩm thiết kế đồ hoạ bằng tiếng Anh.",
            "en": "Name three graphic design products in English."
          },
          {
            "vi": "Viết “I want to be a … because …”.",
            "en": "Write “I want to be a … because …”."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, đoán nghề",
          "en": "Warm-up: objectives, key words, crossword, guess the job"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; khơi gợi hứng thú về nghề.",
          "en": "Know the objectives; meet the key words; spark interest in careers."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; đoán nghề qua hình; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; guessing jobs from pictures; outline."
        },
        "sanPham": {
          "vi": "HS gọi tên nghề bằng tiếng Anh.",
          "en": "Ss name jobs in English."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4).",
            "en": "T introduces the objectives, models the words (slides 1–3) and runs the crossword (slide 4).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS đoán nghề (slide 5).",
            "en": "Ss guess the jobs (slide 5).",
            "noi": [
              [
                "What job is this?",
                "Đây là nghề gì?"
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời.",
            "en": "Ss answer.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV giới thiệu nội dung (slide 6).",
            "en": "T shows the outline (slide 6).",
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
          "vi": "Hình thành kiến thức 1: thiết kế đồ hoạ là gì?",
          "en": "New knowledge 1: what is graphic design?"
        },
        "slide": [
          7,
          17
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu khái niệm, sản phẩm, lợi ích của thiết kế đồ hoạ.",
          "en": "Explain graphic design, its products and benefits."
        },
        "noiDung": {
          "vi": "Phân tích poster (câu hỏi 1–4); khái niệm; xưa và nay; sản phẩm; từ vựng sản phẩm; lợi ích; câu hỏi SGK; câu hỏi nhanh 1.",
          "en": "Analysing a poster (Questions 1–4); definition; then and now; products; product vocabulary; benefits; textbook question; Quick check 1."
        },
        "sanPham": {
          "vi": "Bản mô tả poster 3 câu.",
          "en": "A three-sentence poster description."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV chiếu poster, hỏi lần lượt (slide 7–10).",
            "en": "T shows the poster and asks the questions (slides 7–10).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thảo luận cặp; nghe giảng slide 11–16.",
            "en": "Ss discuss in pairs; follow slides 11–16.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS mô tả poster; câu hỏi nhanh 1 (slide 17).",
            "en": "Ss describe the poster; Quick check 1 (slide 17).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt khái niệm và lợi ích.",
            "en": "T sums up the definition and benefits.",
            "noi": [
              [
                "The poster uses … to show …",
                "Poster dùng … để thể hiện …"
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 2: kiến thức, kĩ năng, phần mềm",
          "en": "New knowledge 2: knowledge, skills and software"
        },
        "slide": [
          18,
          24
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu kiến thức, kĩ năng, nguyên tắc thiết kế, phần mềm; tự đánh giá.",
          "en": "Name knowledge, skills, design principles and software; self-assess."
        },
        "noiDung": {
          "vi": "Kiến thức, kĩ năng; nguyên tắc thiết kế; nói: mô tả một thiết kế; phần mềm; kĩ năng cần nhất; nghề có hợp với em?",
          "en": "Knowledge and skills; design principles; speaking: describing a design; software; the most needed skills; is the job right for you?"
        },
        "sanPham": {
          "vi": "Phần nói theo cặp; bảng tự đánh giá.",
          "en": "Pair speaking; a self-assessment."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 19–20, 22.",
            "en": "T presents slides 19–20 and 22.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS nói theo cặp (slide 21), trả lời câu hỏi (slide 23), tự đánh giá (slide 24).",
            "en": "Ss speak in pairs (slide 21), answer the question (slide 23) and self-assess (slide 24).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Vài cặp trình bày.",
            "en": "Some pairs present.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt các kĩ năng cần có.",
            "en": "T sums up the skills needed.",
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
          "vi": "Hình thành kiến thức 3: công việc, nơi làm việc, nơi học",
          "en": "New knowledge 3: jobs, workplaces and where to study"
        },
        "slide": [
          25,
          35
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nêu các công việc, nơi làm việc, nơi học và khối thi.",
          "en": "Name jobs, workplaces, places to study and exam groups."
        },
        "noiDung": {
          "vi": "Thiết kế 2D, 3D; dàn trang, in ấn; quảng cáo; studio; phòng thiết kế; nơi làm việc; từ chỉ nghề; nơi học; khối thi; tìm thông tin, câu hỏi nhanh 2.",
          "en": "2D and 3D design; layout and printing; advertising; studios; art departments; workplaces; job words; where to study; exam groups; searching information, Quick check 2."
        },
        "sanPham": {
          "vi": "Danh sách nghề và nơi học em quan tâm.",
          "en": "A list of jobs and schools that interest Ss."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 26–31, 33–34.",
            "en": "T presents slides 26–31 and 33–34.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS chơi từ chỉ nghề (slide 32); tìm thông tin trên Internet (slide 35).",
            "en": "Ss play the job-word game (slide 32) and search online (slide 35).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nói “I want to be a … because …”; câu hỏi nhanh 2.",
            "en": "Ss say “I want to be a … because …”; Quick check 2.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt cơ hội việc làm.",
            "en": "T sums up job opportunities.",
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
          36,
          38
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Trả lời bài tập; chia sẻ thông tin nghề; dùng AI tạo ảnh có trách nhiệm.",
          "en": "Answer the exercises; share career information; use AI image tools responsibly."
        },
        "noiDung": {
          "vi": "Bài tập; vận dụng: chia sẻ kênh học thiết kế; AI trong thiết kế đồ hoạ.",
          "en": "Exercises; application: sharing design channels; AI in graphic design."
        },
        "sanPham": {
          "vi": "Câu trả lời; danh sách kênh học.",
          "en": "Answers; a list of learning channels."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài (slide 36–37).",
            "en": "T sets the tasks (slides 36–37).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm theo nhóm; thảo luận dùng AI (slide 38).",
            "en": "Ss work in groups and discuss AI use (slide 38).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày.",
            "en": "Groups present.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: dùng AI nhưng tôn trọng bản quyền, ghi rõ nguồn.",
            "en": "T concludes: use AI, respect copyright and give credit.",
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
          39,
          43
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 33; chuẩn bị Bài 34.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 33; preparing Lesson 34."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 39–41), chiếu tổng kết (slide 42).",
            "en": "T runs the games (slides 39–41) and shows the summary (slide 42).",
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
            "vi": "GV nhận xét, giao Worksheet 33, dặn chuẩn bị Bài 34 (slide 43).",
            "en": "T comments, sets Worksheet 33 and asks Ss to prepare Lesson 34 (slide 43).",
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
