/* Bài giảng song ngữ – Tin học 10 – Bài 12. Phần mềm thiết kế đồ hoạ (Inkscape)
   Bài TỰ SOẠN từ kế hoạch bài dạy (KHBD) của thầy Lâm Thế Phong và trang bài học tin-hoc/tin10-bai12.html;
   KHÔNG có PowerPoint gốc, nên không có `pptx`, `dich` hay slide `ppt: N` – mọi slide đều dựng bằng `khoi`.
   Hình minh hoạ là sơ đồ SVG tự vẽ trong thư mục tin10-bai12/ (không phải ảnh chụp màn hình).
   Slide có `them: true` = phần thêm cho tiết dạy (trò chơi; có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Tên lệnh, công cụ Inkscape giữ đúng tên tiếng Anh trong phần mềm (thống nhất với Bài 13, Bài 14).
   Bài lí thuyết + thực hành phần mềm, không có mã Python nên không có ô chạy. */
window.BAI_GIANG = {
  ma: "tin10-bai12",
  tieuDe: { vi: "Bài 12. Phần mềm thiết kế đồ hoạ", en: "Lesson 12. Graphic design software" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chủ đề 4. Ứng dụng tin học", en: "Topic 4. Computer applications" },
      tieu: { vi: "Bài 12. Phần mềm thiết kế đồ hoạ", en: "Lesson 12. Graphic design software" },
      khoi: [
        { p: { vi: "Tin học 10 · Kết nối tri thức", en: "Informatics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start a new lesson: Lesson 12, graphic design software.", "Hôm nay chúng ta học bài mới: Bài 12, Phần mềm thiết kế đồ hoạ."],
        ["We will learn about two kinds of graphics, and we will draw pictures with a free program called Inkscape.", "Chúng ta tìm hiểu hai loại đồ hoạ và vẽ hình bằng một phần mềm miễn phí tên là Inkscape."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 12, please.", "Các em mở sách đến Bài 12."],
        ["Turn on your computer, but don't open any program yet.", "Các em bật máy, nhưng chưa mở chương trình nào."]
      ],
      tu: [["graphic design", "/ˌɡræfɪk dɪˈzaɪn/", "thiết kế đồ hoạ"], ["software", "/ˈsɒftweə(r)/", "phần mềm"]],
      meo: "Bài dạy 2 tiết (KHBD: tuần 8). Tiết 1: khởi động, mục 1 (thiết kế đồ hoạ) và mục 2 (phần mềm đồ hoạ, giao diện Inkscape). Tiết 2: mục 3 (đối tượng đồ hoạ), thực hành, luyện tập, vận dụng, củng cố. Bài 13, 14 tiếp tục dùng Inkscape nên tiết này cần cho học sinh mở được phần mềm và vẽ được hình đơn giản."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "Biết được khái niệm thiết kế đồ hoạ.", en: "Know what graphic design is." },
          { vi: "Phân biệt được đồ hoạ vectơ và đồ hoạ điểm ảnh (bitmap).", en: "Tell the difference between vector graphics and bitmap graphics." },
          { vi: "Sử dụng được các chức năng cơ bản của phần mềm Inkscape để vẽ hình đơn giản.", en: "Use the basic functions of Inkscape to draw simple pictures." }
        ], so: true },
        { p: { vi: "Nội dung: 1. Thiết kế đồ hoạ · 2. Phần mềm đồ hoạ · 3. Các đối tượng đồ hoạ của hình vẽ · 4. Thực hành", en: "Outline: 1. Graphic design · 2. Graphics software · 3. Graphic objects in a drawing · 4. Practice" } }
      ],
      giang: [
        ["Let's look at our objectives.", "Cùng xem mục tiêu của bài."],
        ["First, we learn what graphic design is. Second, we compare vector graphics and bitmap graphics.", "Thứ nhất, ta tìm hiểu thiết kế đồ hoạ là gì. Thứ hai, ta so sánh đồ hoạ vectơ và đồ hoạ điểm ảnh."],
        ["Third, we use Inkscape to draw a flower and the national flag of Viet Nam.", "Thứ ba, ta dùng Inkscape để vẽ một bông hoa và Quốc kì Việt Nam."]
      ],
      hoiGV: [["Who can read the third objective aloud?", "Em nào đọc to mục tiêu thứ ba?", "Use the basic functions of Inkscape to draw simple pictures."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["vector", "/ˈvektə(r)/", "vectơ"], ["bitmap", "/ˈbɪtmæp/", "ảnh điểm ảnh, ảnh bitmap"]],
      meo: "Mục tiêu theo KHBD và SGK. Có thể chỉ đọc tên bốn nội dung, không cần giải thích từ mới ở đây – các thuật ngữ sẽ được giới thiệu ở từng slide."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "VECTOR",
          hang: [
            { dap: "VIRUS", vt: 0, goiY: { vi: "Chương trình độc hại có thể tự sao chép và lây sang máy khác.", en: "A harmful program that copies itself and spreads to other computers." } },
            { dap: "MOUSE", vt: 4, goiY: { vi: "Thiết bị ta di chuyển và nháy để trỏ trên màn hình.", en: "The device you move and click to point at things on the screen." } },
            { dap: "COPYRIGHT", vt: 0, goiY: { vi: "Quyền của tác giả đối với tác phẩm của mình (Bài 11).", en: "The legal right of an author over their own work (Lesson 11)." } },
            { dap: "PRINTER", vt: 4, goiY: { vi: "Thiết bị đưa chữ và hình ra giấy.", en: "The device that puts text and pictures on paper." } },
            { dap: "ZOOM", vt: 1, goiY: { vi: "Làm cho hình trên màn hình to lên hoặc nhỏ đi (4 chữ cái).", en: "To make the picture on the screen bigger or smaller (4 letters)." } },
            { dap: "SCREEN", vt: 2, goiY: { vi: "Bộ phận của máy tính nơi em nhìn thấy chữ và hình.", en: "The part of a computer where you see text and pictures." } }
          ],
          loiKet: { vi: "VECTOR – đồ hoạ vectơ, một trong hai loại đồ hoạ của bài hôm nay!", en: "VECTOR – vector graphics, one of the two kinds of graphics in today's lesson!" }
        } }
      ],
      giang: [
        ["Let's play a game! There are six rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có sáu hàng ngang và một từ khoá bí mật."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."],
        ["If you know the keyword, raise your hand. The keyword is worth three points.", "Đoán được từ khoá thì giơ tay. Từ khoá được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "Z-O-O-M…"],
        ["What do you think the keyword is?", "Em đoán từ khoá là gì?", "VECTOR – a kind of graphics we learn today (vectơ)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team two, it's your turn.", "Đến lượt đội hai."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khoá"], ["row", "/rəʊ/", "hàng ngang"], ["spell", "/spel/", "đánh vần"]],
      meo: "Phần thêm (không có trong KHBD), có thể bỏ qua. Hàng 3 (COPYRIGHT) ôn Bài 11. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng phía trên (+1 tiếng Việt, +2 tiếng Anh). Từ khoá đúng: bấm +2 rồi +1. Bảng điểm dùng chung cho các trò ôn tập cuối bài."
    },

    /* ===== 4. Khởi động: ảnh chụp và hình vẽ ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Ảnh chụp và hình vẽ bằng phần mềm", en: "A photo and a computer drawing" },
      khoi: [
        { p: { vi: "Quan sát hai hình trong SGK (Hình 12.1): a) một ảnh chụp, b) một hình vẽ bằng phần mềm. Nhận xét về màu sắc, độ nét và sự đa dạng các chi tiết của mỗi hình.", en: "Look at the two pictures in the textbook (Figure 12.1): a) a photo, b) a picture drawn with software. Compare their colours, sharpness and details." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "a) Ảnh chụp", en: "a) Photo" }, { vi: "b) Hình vẽ bằng phần mềm", en: "b) Computer drawing" }],
          hang: [
            [{ vi: "Màu sắc", en: "Colours" }, { vi: "Rất nhiều màu, màu chuyển liền mạch, chân thực", en: "Many colours that change smoothly; looks real" }, { vi: "Ít màu", en: "Few colours" }],
            [{ vi: "Chi tiết", en: "Details" }, { vi: "Rất nhiều chi tiết", en: "A lot of details" }, { vi: "Ghép từ các hình khối đơn giản", en: "Made of simple shapes" }],
            [{ vi: "Khi phóng to", en: "When you zoom in" }, { vi: "Có thể bị nhoè, vỡ hình", en: "It can become blurry and broken" }, { vi: "Vẫn sắc nét", en: "It stays sharp" }]
          ]
        } }
      ],
      giang: [
        ["Look at the two pictures. Picture a is a photo. Picture b is drawn with software.", "Nhìn hai hình. Hình a là ảnh chụp. Hình b được vẽ bằng phần mềm."],
        ["Talk with your partner for one minute. Compare the colours, the sharpness and the details.", "Thảo luận với bạn bên cạnh trong một phút. So sánh màu sắc, độ nét và chi tiết."],
        ["The photo has many details and colours, but it can become blurry when we zoom in. The drawing has few colours and stays sharp.", "Ảnh chụp có nhiều chi tiết và màu sắc, nhưng có thể bị nhoè khi phóng to. Hình vẽ ít màu và vẫn sắc nét."]
      ],
      hoiGV: [
        ["Which picture has more colours?", "Hình nào có nhiều màu hơn?", "The photo, picture a (ảnh chụp)."],
        ["What happens to the photo when we zoom in a lot?", "Phóng to nhiều thì ảnh chụp thế nào?", "It becomes blurry; we can see small squares (bị nhoè, thấy các ô vuông nhỏ)."],
        ["What shapes can you see in picture b?", "Trong hình b em thấy những hình khối nào?", "Circles, ellipses, rectangles… (hình tròn, elip, chữ nhật…)."]
      ],
      lenh: [["Work in pairs for one minute.", "Làm việc theo cặp trong một phút."], ["Compare the two pictures.", "So sánh hai hình."]],
      tu: [["photo", "/ˈfəʊtəʊ/", "ảnh chụp"], ["sharp", "/ʃɑːp/", "sắc nét"], ["blurry", "/ˈblɜːri/", "nhoè, mờ"], ["detail", "/ˈdiːteɪl/", "chi tiết"], ["zoom in", "/zuːm ɪn/", "phóng to"]],
      meo: "KHBD: GV dẫn dắt vào bài bằng câu hỏi khởi động trong SGK (Hình 12.1). Nếu có máy chiếu, có thể mở một ảnh chụp bất kì trên máy và phóng to tối đa cho cả lớp xem các ô vuông điểm ảnh. Bảng chỉ là gợi ý trả lời – nên để học sinh nói trước rồi mới hiện."
    },

    /* ===== 5. Thiết kế đồ hoạ là gì ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · Phần 1 · Period 1 · Part 1", en: "Period 1 · Part 1" },
      tieu: { vi: "1. Thiết kế đồ hoạ là gì?", en: "1. What is graphic design?" },
      khoi: [
        { p: { vi: "Hoạt động 1. Thảo luận về sự khác nhau giữa ảnh chụp và hình vẽ bằng phần mềm.", en: "Activity 1. Discuss the differences between a photo and a picture drawn with software." } },
        { p: { vi: "**Thiết kế đồ hoạ** (graphic design) là quá trình thiết kế các thông điệp truyền thông bằng hình ảnh; giải quyết vấn đề thông qua sự kết hợp giữa hình ảnh, kiểu chữ với ý tưởng để truyền tải thông tin đến người xem.", en: "**Graphic design** is the process of making visual messages. It solves problems by combining pictures, fonts and ideas to give information to the viewer." } },
        { ds: [
          { vi: "Ví dụ sản phẩm: logo, áp phích, biển quảng cáo, bìa sách, danh thiếp, giao diện trang web…", en: "Examples: logos, posters, billboards, book covers, business cards, web pages…" }
        ] }
      ],
      giang: [
        ["Graphic design is the process of making visual messages.", "Thiết kế đồ hoạ là quá trình tạo ra các thông điệp bằng hình ảnh."],
        ["A designer combines pictures, fonts and ideas to give information to people.", "Người thiết kế kết hợp hình ảnh, kiểu chữ và ý tưởng để truyền tải thông tin tới mọi người."],
        ["Logos, posters and book covers are all products of graphic design.", "Logo, áp phích, bìa sách đều là sản phẩm của thiết kế đồ hoạ."]
      ],
      hoiGV: [
        ["Can you name a product of graphic design around you?", "Em kể một sản phẩm thiết kế đồ hoạ quanh em?", "The school logo, a poster, a book cover… (logo trường, áp phích, bìa sách…)."],
        ["What does a designer combine?", "Người thiết kế kết hợp những gì?", "Pictures, fonts and ideas (hình ảnh, kiểu chữ và ý tưởng)."]
      ],
      lenh: [["Look around the classroom. Find a product of graphic design.", "Nhìn quanh lớp học, tìm một sản phẩm thiết kế đồ hoạ."]],
      tu: [["graphic design", "/ˌɡræfɪk dɪˈzaɪn/", "thiết kế đồ hoạ"], ["visual message", "/ˈvɪʒuəl ˈmesɪdʒ/", "thông điệp bằng hình ảnh"], ["font", "/fɒnt/", "kiểu chữ, phông chữ"], ["viewer", "/ˈvjuːə(r)/", "người xem"], ["logo", "/ˈləʊɡəʊ/", "biểu trưng, logo"]],
      meo: "KHBD Hoạt động 1 – Bước 1: GV hỏi “Thảo luận về sự khác nhau giữa ảnh chụp và hình vẽ bằng phần mềm”, HS thảo luận theo cặp. (Tiêu đề Hoạt động 1 trong KHBD đang ghi nhầm “Tìm hiểu bài toán tính tổng bình phương ba số” – nội dung đúng là Thiết kế đồ hoạ.)"
    },

    /* ===== 6. Hai loại đồ hoạ ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · Phần 1 · Period 1 · Part 1", en: "Period 1 · Part 1" },
      tieu: { vi: "Hai loại đồ hoạ: điểm ảnh và vectơ", en: "Two kinds of graphics: bitmap and vector" },
      khoi: [
        { ds: [
          { vi: "**Đồ hoạ điểm ảnh** (bitmap): hình ảnh được tạo thành từ các **điểm ảnh** (pixel), mỗi điểm ảnh có màu riêng.", en: "**Bitmap graphics**: a picture is made of **pixels**. Each pixel has its own colour." },
          { vi: "**Đồ hoạ vectơ** (vector): hình ảnh được xác định theo **đường nét**, mỗi đường có điểm đầu và điểm cuối, được tính bằng một **phương trình toán học**.", en: "**Vector graphics**: a picture is made of **lines and curves**. Each line has a start point and an end point and is calculated with a **mathematical equation**." }
        ] },
        { hinh: "tin10-bai12/phong-to.svg", w: 660, h: 340,
          alt: "Phóng to 500%: hình tròn điểm ảnh lộ các ô vuông, hình tròn vectơ vẫn mịn",
          chu: { vi: "Phóng to cùng một hình tròn: ảnh điểm ảnh lộ ô vuông, hình vectơ vẫn mịn (sơ đồ minh hoạ).", en: "The same circle zoomed in: the bitmap shows squares, the vector stays smooth (diagram)." } }
      ],
      giang: [
        ["There are two basic kinds of graphics: bitmap graphics and vector graphics.", "Có hai loại đồ hoạ cơ bản: đồ hoạ điểm ảnh và đồ hoạ vectơ."],
        ["A bitmap picture is made of many tiny squares called pixels. Each pixel has one colour.", "Ảnh điểm ảnh được tạo từ rất nhiều ô vuông nhỏ gọi là điểm ảnh. Mỗi điểm ảnh có một màu."],
        ["A vector picture is made of lines and curves. The computer calculates them with mathematical equations.", "Hình vectơ được tạo từ các đường thẳng và đường cong. Máy tính tính chúng bằng phương trình toán học."],
        ["Look at the circles. When we zoom in, the bitmap circle shows squares, but the vector circle is still smooth.", "Nhìn các hình tròn. Khi phóng to, hình tròn điểm ảnh lộ các ô vuông, còn hình tròn vectơ vẫn mịn."]
      ],
      hoiGV: [
        ["What is a pixel?", "Điểm ảnh là gì?", "A tiny square with one colour in a bitmap picture (một ô vuông nhỏ có một màu)."],
        ["Why does the vector circle stay smooth?", "Vì sao hình tròn vectơ vẫn mịn?", "The computer draws it again from the equation at every size (máy vẽ lại theo phương trình ở mọi kích thước)."]
      ],
      lenh: [["Repeat after me: pixel, bitmap, vector.", "Các em đọc theo: pixel, bitmap, vector."]],
      tu: [["pixel", "/ˈpɪksl/", "điểm ảnh"], ["bitmap", "/ˈbɪtmæp/", "đồ hoạ điểm ảnh"], ["vector", "/ˈvektə(r)/", "vectơ"], ["equation", "/ɪˈkweɪʒn/", "phương trình"], ["smooth", "/smuːð/", "mịn, trơn"]],
      meo: "SGK Hình 12.2 là ảnh chụp phóng to một phần. Hình trên slide là sơ đồ tự vẽ: bên trái các ô vuông mô phỏng điểm ảnh, bên phải là hình tròn vectơ (chú thích x² + y² = r² chỉ để gợi ý “phương trình”, Inkscape không bắt học sinh viết phương trình). Có thể cho học sinh phóng to ảnh .jpg trên máy để tự thấy."
    },

    /* ===== 7. So sánh ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · Phần 1 · Period 1 · Part 1", en: "Period 1 · Part 1" },
      tieu: { vi: "So sánh đồ hoạ điểm ảnh và đồ hoạ vectơ", en: "Bitmap graphics vs vector graphics" },
      khoi: [
        { bang: {
          dau: [{ vi: "Đồ hoạ điểm ảnh", en: "Bitmap graphics" }, { vi: "Đồ hoạ vectơ", en: "Vector graphics" }],
          hang: [
            [{ vi: "Định nghĩa bằng tập điểm.", en: "Defined by a set of points (pixels)." }, { vi: "Định nghĩa bằng phương trình toán học.", en: "Defined by mathematical equations." }],
            [{ vi: "Phù hợp chỉnh sửa ảnh, nhiều chi tiết, màu sắc liền mạch và chân thực.", en: "Good for editing photos with many details and smooth, real colours." }, { vi: "Phù hợp tạo logo, minh hoạ và bản vẽ kĩ thuật,…", en: "Good for logos, illustrations and technical drawings…" }],
            [{ vi: "Phóng to có ảnh hưởng chất lượng hình.", en: "Zooming in lowers the quality." }, { vi: "Có thể co dãn mà không bị vỡ hình.", en: "Can be resized without breaking up." }],
            [{ vi: "Ảnh lớn, độ chi tiết cao tương ứng tệp có kích thước lớn.", en: "A big, detailed picture means a big file." }, { vi: "Tạo bản in với kích thước tuỳ ý, độ lớn của tệp không thay đổi.", en: "Print at any size; the file size stays the same." }],
            [{ vi: "Không thể chuyển sang đồ hoạ vectơ mà giữ nguyên chất lượng.", en: "Cannot become vector graphics without losing quality." }, { vi: "Dễ dàng chuyển sang đồ hoạ điểm ảnh.", en: "Easy to change into bitmap graphics." }]
          ]
        } }
      ],
      giang: [
        ["Let's compare the two kinds of graphics.", "Cùng so sánh hai loại đồ hoạ."],
        ["Bitmap is good for photos with many details. Vector is good for logos, illustrations and technical drawings.", "Điểm ảnh phù hợp với ảnh chụp nhiều chi tiết. Vectơ phù hợp với logo, hình minh hoạ và bản vẽ kĩ thuật."],
        ["A vector picture can be printed at any size, and the file size stays the same.", "Hình vectơ in ở kích thước nào cũng được, mà kích thước tệp không đổi."],
        ["We can easily change a vector picture into a bitmap, but not the other way round without losing quality.", "Ta dễ dàng chuyển hình vectơ thành ảnh điểm ảnh, nhưng chiều ngược lại thì không giữ nguyên được chất lượng."]
      ],
      hoiGV: [
        ["Which kind is better for a photo of your family?", "Ảnh chụp gia đình em thuộc loại nào thì phù hợp?", "Bitmap – many details and real colours (điểm ảnh)."],
        ["Which kind keeps the same file size when you print it bigger?", "Loại nào in to hơn mà dung lượng tệp không đổi?", "Vector graphics (đồ hoạ vectơ)."]
      ],
      lenh: [["Read the table with your partner. One reads the left column, one reads the right column.", "Đọc bảng với bạn: một bạn đọc cột trái, một bạn đọc cột phải."]],
      tu: [["illustration", "/ˌɪləˈstreɪʃn/", "hình minh hoạ"], ["technical drawing", "/ˈteknɪkl ˈdrɔːɪŋ/", "bản vẽ kĩ thuật"], ["resize", "/ˌriːˈsaɪz/", "co dãn, đổi kích thước"], ["file size", "/faɪl saɪz/", "kích thước (dung lượng) tệp"], ["quality", "/ˈkwɒləti/", "chất lượng"]],
      meo: "Bảng so sánh theo SGK/KHBD. Có thể nói thêm: Inkscape có lệnh Path > Trace Bitmap để “đồ” ảnh điểm ảnh thành vectơ, nhưng kết quả chỉ gần đúng, không giữ nguyên chất lượng ảnh gốc – đúng với dòng cuối của bảng."
    },

    /* ===== 8. Tích hợp AI: logo do AI tạo ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · Phần 1 · Năng lực số & AI", en: "Period 1 · Part 1 · Digital skills & AI" },
      tieu: { vi: "Thử nghiệm: Logo do AI tạo là ảnh gì?", en: "Experiment: What kind of image is an AI logo?" },
      khoi: [
        { ds: [
          { vi: "Dùng một công cụ AI tạo ảnh (Gemini, ChatGPT, Copilot…), nhập lệnh: “Tạo một logo hình con sư tử tối giản cho câu lạc bộ bóng đá”.", en: "Use an AI image tool (Gemini, ChatGPT, Copilot…). Type the prompt: “Make a simple lion logo for a football club.”" },
          { vi: "Lưu ảnh về máy, mở bằng trình xem ảnh và phóng to 500%.", en: "Save the image, open it in an image viewer and zoom in to 500%." },
          { vi: "Quan sát viền logo: em thấy gì? Đây là ảnh vectơ hay điểm ảnh? Đối chiếu với bảng so sánh.", en: "Look at the edge of the logo. What do you see? Is it vector or bitmap? Check it against the comparison table." }
        ], so: true },
        { ghiNho: [
          { vi: "Ảnh tải về từ các công cụ AI phổ biến thường là tệp .png, .jpg – đồ hoạ điểm ảnh, phóng to sẽ vỡ hạt.", en: "Images from popular AI tools are usually .png or .jpg files – bitmap graphics, so they break up when you zoom in." },
          { vi: "AI cho “bản nháp ý tưởng”; muốn in băng rôn lớn, người thiết kế vẽ lại bằng phần mềm vectơ như Inkscape.", en: "AI gives an idea sketch. To print a big banner, a designer redraws it with vector software like Inkscape." },
          { vi: "Không nhập thông tin cá nhân vào AI; không tạo ảnh vi phạm bản quyền hay thuần phong mỹ tục.", en: "Don't type personal information into AI. Don't make images that break copyright or good customs." }
        ] }
      ],
      giang: [
        ["Now let's do an experiment with AI.", "Bây giờ chúng ta làm một thí nghiệm với AI."],
        ["Ask an AI tool to make a simple lion logo for a football club. Save the picture and zoom in to five hundred per cent.", "Nhờ một công cụ AI tạo logo con sư tử đơn giản cho câu lạc bộ bóng đá. Lưu ảnh và phóng to 500%."],
        ["Look at the edges. Can you see small squares? Then it is a bitmap picture.", "Nhìn vào viền. Em có thấy các ô vuông nhỏ không? Nếu có thì đó là ảnh điểm ảnh."],
        ["AI draws very fast, but for a big banner we still need a vector file. A person redraws the idea in Inkscape.", "AI vẽ rất nhanh, nhưng để in băng rôn lớn ta vẫn cần tệp vectơ. Con người vẽ lại ý tưởng đó bằng Inkscape."]
      ],
      hoiGV: [
        ["What file type did the AI tool give you?", "Công cụ AI cho em tệp kiểu gì?", "PNG or JPG (or WebP) – a bitmap (ảnh điểm ảnh)."],
        ["What did you see when you zoomed in?", "Phóng to lên em thấy gì?", "Small squares, rough edges (các ô vuông, viền răng cưa)."],
        ["Why must we redraw the logo in Inkscape for a big banner?", "Vì sao phải vẽ lại logo bằng Inkscape để in băng rôn lớn?", "A vector logo can be printed at any size without breaking up (vectơ in cỡ nào cũng không vỡ)."]
      ],
      lenh: [
        ["Don't type your name, address or phone number into the AI tool.", "Không nhập họ tên, địa chỉ, số điện thoại vào công cụ AI."],
        ["Write down what you see, then tell the class.", "Ghi lại điều em quan sát được rồi trình bày trước lớp."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh cho AI"], ["experiment", "/ɪkˈsperɪmənt/", "thí nghiệm"], ["edge", "/edʒ/", "viền, mép"], ["banner", "/ˈbænə(r)/", "băng rôn"], ["personal information", "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "thông tin cá nhân"]],
      meo: "Khối tích hợp NLS 1.2 (đánh giá dữ liệu, nội dung số – bậc 3) và NLc (kĩ thuật và ứng dụng AI) theo KHBD. Đánh giá: ghi nhận HS tự giải thích được “AI cho bản nháp ý tưởng (bitmap), bản in chính thức (vectơ) do người dùng thao tác trên Inkscape”. HS trình bày rõ phần tự làm và phần AI hỗ trợ. Lưu ý trung thực: một số công cụ AI mới đã có thể xuất tệp SVG, nên nói “thường là” ảnh điểm ảnh; nếu máy phòng thực hành không có mạng, GV chuẩn bị sẵn một ảnh logo .png do AI tạo để học sinh phóng to."
    },

    /* ===== 9. Câu hỏi mục 1 ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 1 · Phần 1 · Câu hỏi", en: "Period 1 · Part 1 · Questions" },
      tieu: { vi: "Kiểm tra nhanh: hai loại đồ hoạ", en: "Quick check: two kinds of graphics" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Ảnh chụp là loại đồ hoạ nào?", en: "1. What kind of graphics is a photo?" },
          chon: [{ vi: "Đồ hoạ điểm ảnh (bitmap)", en: "Bitmap graphics" }, { vi: "Đồ hoạ vectơ", en: "Vector graphics" }],
          dung: 0,
          giai: { vi: "Ảnh chụp được tạo thành từ các điểm ảnh, mỗi điểm có màu riêng.", en: "A photo is made of pixels; each pixel has its own colour." }
        } },
        { hoi: {
          cau: { vi: "2. Vì sao thiết kế logo nên dùng đồ hoạ vectơ?", en: "2. Why should we use vector graphics to design a logo?" },
          chon: [
            { vi: "Vì ảnh vectơ có nhiều màu chân thực hơn", en: "Because vector pictures have more real colours" },
            { vi: "Vì logo phải in ở nhiều kích thước, vectơ co dãn không vỡ hình", en: "Because a logo is printed at many sizes, and vector graphics resize without breaking up" },
            { vi: "Vì tệp vectơ luôn rất lớn", en: "Because vector files are always very big" }
          ],
          dung: 1,
          giai: { vi: "Logo in trên danh thiếp, áo, biển quảng cáo… Vectơ co dãn tuỳ ý, tệp không lớn thêm; logo lại thường gồm các hình khối đơn giản, ít màu.", en: "A logo goes on business cards, T-shirts, billboards… Vector graphics resize freely and the file does not grow; logos also have simple shapes and few colours." }
        } }
      ],
      giang: [
        ["Let's check. Question one: what kind of graphics is a photo?", "Cùng kiểm tra. Câu 1: ảnh chụp là loại đồ hoạ nào?"],
        ["Question two: why do designers use vector graphics for logos?", "Câu 2: vì sao người thiết kế dùng đồ hoạ vectơ cho logo?"]
      ],
      hoiGV: [["Where can you see the logo of our school?", "Em thấy logo của trường mình ở những đâu?", "On the gate, on uniforms, on certificates… – many different sizes (cổng trường, áo đồng phục, giấy khen…)."]],
      lenh: [["Raise your hand and choose an answer.", "Giơ tay và chọn một phương án."]],
      tu: [["business card", "/ˈbɪznəs kɑːd/", "danh thiếp"], ["billboard", "/ˈbɪlbɔːd/", "biển quảng cáo lớn"]],
      meo: "Hai câu hỏi cuối mục 1 trong SGK/KHBD (?1, ?2). Câu 2 là câu tự luận trong SGK – ở đây chuyển thành trắc nghiệm để chấm nhanh, nên yêu cầu học sinh nói lại lí do bằng lời."
    },

    /* ===== 10. Phần mềm đồ hoạ ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 1 · Phần 2 · Period 1 · Part 2", en: "Period 1 · Part 2" },
      tieu: { vi: "2. Phần mềm đồ hoạ", en: "2. Graphics software" },
      khoi: [
        { p: { vi: "Hoạt động 2. Minh muốn thiết kế logo cho câu lạc bộ bóng đá của trường nhưng không biết bắt đầu từ đâu. Theo em, Minh cần những gì?", en: "Activity 2. Minh wants to design a logo for the school football club, but Minh doesn't know where to start. What does Minh need?" } },
        { bang: {
          dau: [{ vi: "Loại phần mềm", en: "Type of software" }, { vi: "Ví dụ", en: "Examples" }],
          hang: [
            [{ vi: "Phần mềm tạo, chỉnh sửa hình vectơ", en: "Software to create and edit vector pictures" }, { vi: "Adobe Illustrator, CorelDRAW, **Inkscape**,…", en: "Adobe Illustrator, CorelDRAW, **Inkscape**…" }],
            [{ vi: "Phần mềm xử lí ảnh bitmap", en: "Software to edit bitmap images" }, { vi: "Adobe Photoshop, **GIMP**,…", en: "Adobe Photoshop, **GIMP**…" }]
          ]
        } },
        { ds: [
          { vi: "Inkscape, GIMP là phần mềm **miễn phí**.", en: "Inkscape and GIMP are **free**." },
          { vi: "Sản phẩm cần in nhiều kích thước (logo, biển quảng cáo…) → Inkscape; xử lí ảnh chụp → GIMP.", en: "Products printed at many sizes (logos, billboards…) → Inkscape. Editing photos → GIMP." }
        ] }
      ],
      giang: [
        ["Minh wants to design a logo. First, Minh needs graphics software on the computer.", "Minh muốn thiết kế logo. Trước hết bạn ấy cần một phần mềm đồ hoạ trên máy tính."],
        ["There are two types: software for vector pictures, like Inkscape, and software for bitmap images, like GIMP.", "Có hai loại: phần mềm cho hình vectơ như Inkscape và phần mềm cho ảnh bitmap như GIMP."],
        ["A logo is printed at many sizes, so Minh should use Inkscape. It is free.", "Logo được in ở nhiều kích thước nên Minh nên dùng Inkscape. Phần mềm này miễn phí."]
      ],
      hoiGV: [
        ["What does Minh need first?", "Trước tiên Minh cần gì?", "Graphics software on the computer (phần mềm đồ hoạ)."],
        ["Name one free program for vector pictures and one for bitmap images.", "Kể một phần mềm miễn phí cho hình vectơ và một cho ảnh bitmap.", "Inkscape and GIMP."],
        ["Which program would you use to remove red eyes from a photo?", "Muốn sửa mắt đỏ trong ảnh chụp em dùng phần mềm nào?", "A bitmap editor, for example GIMP or Photoshop."]
      ],
      lenh: [["Discuss in groups of four for two minutes.", "Thảo luận nhóm bốn bạn trong hai phút."], ["Give me a real example, please.", "Em cho một ví dụ thực tế."]],
      tu: [["edit", "/ˈedɪt/", "chỉnh sửa"], ["free", "/friː/", "miễn phí"], ["image", "/ˈɪmɪdʒ/", "ảnh, hình ảnh"], ["football club", "/ˈfʊtbɔːl klʌb/", "câu lạc bộ bóng đá"]],
      meo: "KHBD Hoạt động 2 – Bước 1: câu hỏi tình huống của Minh; HS lấy ví dụ thực tế. SGK in “bipmap” ở một số bản – đúng là “bitmap”. Adobe Illustrator, CorelDRAW, Photoshop là phần mềm thương mại (trả phí)."
    },

    /* ===== 11. Tải và cài đặt ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 1 · Phần 2 · Period 1 · Part 2", en: "Period 1 · Part 2" },
      tieu: { vi: "a) Tải và cài đặt Inkscape", en: "a) Downloading and installing Inkscape" },
      khoi: [
        { ds: [
          { vi: "Vào trang chính thức: `inkscape.org/release/` (luôn dẫn tới bản ổn định mới nhất, 1.4.x khi soạn bài).", en: "Go to the official website: `inkscape.org/release/` (it always shows the latest stable version, 1.4.x at the time of writing)." },
          { vi: "Chọn bản theo hệ điều hành: Windows (64-bit), macOS hoặc Linux.", en: "Choose the version for your operating system: Windows (64-bit), macOS or Linux." },
          { vi: "Tải về và cài đặt theo hướng dẫn (Next → … → Install → Finish).", en: "Download it and follow the steps to install it (Next → … → Install → Finish)." },
          { vi: "Khởi động: nháy đúp chuột vào biểu tượng Inkscape.", en: "To start it, double-click the Inkscape icon." }
        ], so: true },
        { ghiNho: [
          { vi: "Chỉ tải phần mềm từ trang chính thức để tránh virus và phần mềm lậu.", en: "Only download software from the official website to avoid viruses and pirated copies." }
        ] }
      ],
      giang: [
        ["Inkscape is free. We download it from the official website, inkscape dot org.", "Inkscape miễn phí. Ta tải về từ trang chính thức inkscape.org."],
        ["Choose the version for your operating system. Most school computers use Windows, sixty-four bit.", "Chọn bản theo hệ điều hành. Phần lớn máy ở trường dùng Windows 64-bit."],
        ["Then follow the steps to install it. To start Inkscape, double-click its icon.", "Sau đó cài đặt theo hướng dẫn. Để khởi động Inkscape, nháy đúp vào biểu tượng."]
      ],
      hoiGV: [
        ["Why should we download software only from the official website?", "Vì sao chỉ nên tải phần mềm từ trang chính thức?", "To avoid viruses and pirated software (tránh virus, phần mềm lậu)."],
        ["How do you start Inkscape?", "Khởi động Inkscape thế nào?", "Double-click the Inkscape icon (nháy đúp biểu tượng)."]
      ],
      lenh: [["Find the Inkscape icon on your desktop and double-click it.", "Tìm biểu tượng Inkscape trên màn hình nền và nháy đúp."]],
      tu: [["download", "/ˌdaʊnˈləʊd/", "tải về"], ["install", "/ɪnˈstɔːl/", "cài đặt"], ["official website", "/əˈfɪʃl ˈwebsaɪt/", "trang web chính thức"], ["operating system", "/ˈɒpəreɪtɪŋ ˈsɪstəm/", "hệ điều hành"], ["double-click", "/ˌdʌbl ˈklɪk/", "nháy đúp"]],
      meo: "SGK/KHBD ghi địa chỉ inkscape.org/release/inkscape-1.0/ và chọn Windows 32/64 bit (bản cũ). Bản mới cho Windows không còn 32-bit; trang tin-hoc/tin10-bai12.html ghi bản ổn định là 1.4.4 khi kiểm tra ngày 08/12/2026. Nên cài sẵn trên máy phòng thực hành trước giờ học. Liên hệ Bài 11: không dùng phần mềm lậu."
    },

    /* ===== 12. Giao diện Inkscape ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · Phần 2 · Period 1 · Part 2", en: "Period 1 · Part 2" },
      tieu: { vi: "b) Giao diện của Inkscape", en: "b) The Inkscape window" },
      khoi: [
        { hinh: "tin10-bai12/giao-dien.svg", w: 820, h: 500,
          alt: "Sơ đồ màn hình làm việc của Inkscape với 9 thành phần đánh số, chú thích song ngữ",
          chu: { vi: "Màn hình làm việc của Inkscape (sơ đồ giản lược, tương tự Hình 12.3 SGK).", en: "The Inkscape window (simplified diagram, like Figure 12.3 in the textbook)." } }
      ],
      giang: [
        ["This is the Inkscape window. At the top is the menu bar: File, Edit, View, Object, Path and more.", "Đây là cửa sổ Inkscape. Trên cùng là thanh bảng chọn: File, Edit, View, Object, Path…"],
        ["On the left is the toolbox. It has the tools to create, draw and change objects.", "Bên trái là hộp công cụ, chứa các công cụ để tạo, vẽ và điều chỉnh đối tượng."],
        ["Under the menu bar is the tool controls bar. It shows the properties of the selected object, and it changes with each tool.", "Dưới thanh bảng chọn là thanh điều khiển thuộc tính. Thanh này hiện thuộc tính của đối tượng đang chọn và thay đổi theo từng công cụ."],
        ["The big white area is the canvas. The rectangle in the middle is the page: the part that will be printed.", "Vùng trắng lớn là vùng làm việc. Hình chữ nhật ở giữa là trang in – phần sẽ được in ra."],
        ["At the bottom are the colour palette and the status bar.", "Phía dưới là bảng màu và thanh trạng thái."]
      ],
      hoiGV: [
        ["Where is the toolbox?", "Hộp công cụ nằm ở đâu?", "On the left of the window (bên trái cửa sổ)."],
        ["What does the tool controls bar show?", "Thanh điều khiển thuộc tính hiện gì?", "The properties of the selected object; it changes with the tool (thuộc tính của đối tượng đang chọn)."],
        ["What is the difference between the canvas and the page?", "Vùng làm việc và trang in khác nhau thế nào?", "The canvas is the whole white area; the page is the part that is printed (vùng làm việc là toàn bộ nền trắng, trang in là phần được in)."]
      ],
      lenh: [["Point to the toolbox on your screen.", "Chỉ vào hộp công cụ trên màn hình của em."], ["Show me the colour palette.", "Chỉ cho thầy/cô bảng màu."], ["Hover the mouse over a tool to see its name.", "Rê chuột lên một công cụ để xem tên của nó."]],
      tu: [["menu bar", "/ˈmenjuː bɑː(r)/", "thanh bảng chọn"], ["toolbox", "/ˈtuːlbɒks/", "hộp công cụ"], ["tool controls bar", "/tuːl kənˈtrəʊlz bɑː(r)/", "thanh điều khiển thuộc tính"], ["canvas", "/ˈkænvəs/", "vùng làm việc"], ["page", "/peɪdʒ/", "trang in"], ["colour palette", "/ˈkʌlə ˈpælət/", "bảng màu"], ["status bar", "/ˈsteɪtəs bɑː(r)/", "thanh trạng thái"], ["dialog", "/ˈdaɪəlɒɡ/", "hộp thoại"]],
      meo: "Theo SGK, các thành phần: thanh bảng chọn (Menu bar), hộp công cụ (Toolbox – công cụ làm việc chính, cơ bản), thanh điều khiển thuộc tính (Tool control bar), vùng làm việc (Canvas) có trang in, bảng màu (Color Palette), thanh trạng thái (Status bar); hình còn có hộp thoại lệnh, các nút lệnh nhanh (Commands bar) và thanh thiết lập chế độ kết dính (Snap controls bar). Từ Inkscape 1.2, thanh kết dính thu gọn thành một nút ở góc trên bên phải; trên máy màn hình rộng, các nút lệnh nhanh có thể nằm dọc bên phải. Cho HS rê chuột lên từng công cụ để đọc tên tiếng Anh."
    },

    /* ===== 13. Câu hỏi mục 2 ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 1 · Phần 2 · Câu hỏi", en: "Period 1 · Part 2 · Questions" },
      tieu: { vi: "Kiểm tra nhanh: phần mềm đồ hoạ", en: "Quick check: graphics software" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Cần thiết kế một bộ sản phẩm: bút, sổ, danh thiếp, bì thư, túi giấy. Nên dùng phần mềm nào?", en: "1. You need to design a set of products: pens, notebooks, business cards, envelopes and paper bags. Which software should you use?" },
          chon: [{ vi: "A. Photoshop", en: "A. Photoshop" }, { vi: "B. Inkscape", en: "B. Inkscape" }],
          dung: 1,
          giai: { vi: "Các sản phẩm in với nhiều kích thước khác nhau → đồ hoạ vectơ → Inkscape. Photoshop là phần mềm xử lí ảnh bitmap.", en: "The products are printed at many sizes → vector graphics → Inkscape. Photoshop edits bitmap images." }
        } },
        { hoi: {
          cau: { vi: "2. Có thể vẽ hình vào đâu trên màn hình làm việc của Inkscape?", en: "2. Where can you draw on the Inkscape window?" },
          chon: [{ vi: "A. Toàn bộ vùng làm việc", en: "A. Anywhere on the canvas" }, { vi: "B. Chỉ trong khu vực trang in", en: "B. Only inside the page" }],
          dung: 0,
          giai: { vi: "Có thể vẽ ở bất cứ chỗ nào trên vùng làm việc; chỉ phần nằm trong trang in mới ứng với kích thước khi in.", en: "You can draw anywhere on the canvas; only the part inside the page matches the printed size." }
        } }
      ],
      giang: [
        ["Two quick questions about graphics software.", "Hai câu hỏi nhanh về phần mềm đồ hoạ."],
        ["For question two, look at the rectangle in the diagram: it is outside the page, but it is still on the canvas.", "Với câu 2, nhìn hình chữ nhật trong sơ đồ: nó nằm ngoài trang in nhưng vẫn ở trên vùng làm việc."]
      ],
      hoiGV: [["If you draw outside the page, will it be printed?", "Vẽ ngoài trang in thì có được in ra không?", "No, only the part inside the page is printed (không, chỉ phần trong trang in được in)."]],
      lenh: [["Choose A or B. Show me with your fingers.", "Chọn A hoặc B, giơ ngón tay cho thầy/cô xem."]],
      tu: [["envelope", "/ˈenvələʊp/", "bì thư"], ["paper bag", "/ˈpeɪpə bæɡ/", "túi giấy"], ["notebook", "/ˈnəʊtbʊk/", "sổ, vở"]],
      meo: "Hai câu hỏi cuối mục 2 trong SGK/KHBD. KHBD ghi “bí thư” – đúng là “bì thư” (phong bì). Đáp án câu 2 theo trang bài học: A."
    },

    /* ===== 14. Hoạt động 3: thứ tự lớp ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Phần 3 · Period 2 · Part 3", en: "Period 2 · Part 3" },
      tieu: { vi: "3. Các đối tượng đồ hoạ: lớp trên, lớp dưới", en: "3. Graphic objects: on top and below" },
      khoi: [
        { p: { vi: "Hoạt động 3. Có một quả dưa hấu và một quả cam trên bàn. Xếp thế nào để: (a) thấy đủ cả hai quả; (b) chỉ thấy quả dưa hấu; (c) thấy đủ quả cam, dưa hấu bị che một phần; (d) thấy đủ dưa hấu, cam bị che một phần?", en: "Activity 3. There is a watermelon and an orange on a table. How do you place them so that: (a) you can see both; (b) you can see only the watermelon; (c) you can see all of the orange, but part of the melon is hidden; (d) you can see all of the melon, but part of the orange is hidden?" } },
        { hinh: "tin10-bai12/thu-tu-lop.svg", w: 860, h: 296,
          alt: "Bốn cách xếp quả dưa hấu và quả cam minh hoạ thứ tự lớp",
          chu: { vi: "Trong hình vẽ cũng vậy: đối tượng ở lớp trên che đối tượng ở lớp dưới.", en: "It is the same in a drawing: an object on top covers an object below it." } }
      ],
      giang: [
        ["Imagine a watermelon and an orange on a table. How can you hide the orange?", "Hãy tưởng tượng một quả dưa hấu và một quả cam trên bàn. Làm sao để giấu quả cam?"],
        ["Put the orange behind the big watermelon. Then you can see only the watermelon.", "Đặt quả cam phía sau quả dưa hấu to. Khi đó chỉ thấy quả dưa hấu."],
        ["A drawing works the same way. Objects are in layers. An object on top covers the objects below it.", "Hình vẽ cũng vậy. Các đối tượng nằm theo lớp. Đối tượng ở lớp trên che các đối tượng ở lớp dưới."]
      ],
      hoiGV: [
        ["How can you see both fruits completely?", "Làm sao thấy trọn vẹn cả hai quả?", "Put them side by side (đặt cạnh nhau)."],
        ["How can you see all of the orange but only part of the melon?", "Làm sao thấy đủ quả cam, dưa hấu bị che một phần?", "Put the orange in front, a little to one side (đặt cam phía trước, lệch sang một bên)."]
      ],
      lenh: [["Use your pencil case and your eraser. Show me the four ways.", "Dùng hộp bút và cục tẩy, xếp cho thầy/cô xem bốn cách."]],
      tu: [["watermelon", "/ˈwɔːtəmelən/", "dưa hấu"], ["hide", "/haɪd/", "che, giấu"], ["in front of", "/ɪn frʌnt əv/", "phía trước"], ["behind", "/bɪˈhaɪnd/", "phía sau"], ["layer", "/ˈleɪə(r)/", "lớp"]],
      meo: "KHBD Hoạt động 3 – Bước 1. Cho HS dùng đồ vật thật (hộp bút, tẩy, sách) để xếp, rất nhanh và trực quan. Câu (b): vì dưa hấu to hơn nên có thể giấu hẳn quả cam phía sau."
    },

    /* ===== 15. Tạo tệp và thêm đối tượng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Phần 3 · Period 2 · Part 3", en: "Period 2 · Part 3" },
      tieu: { vi: "Tạo tệp mới và thêm đối tượng", en: "New files and adding objects" },
      khoi: [
        { ds: [
          { vi: "Tạo tệp mới: **File > New…** hoặc **Ctrl + N**.", en: "Make a new file: **File > New…** or **Ctrl + N**." },
          { vi: "Thêm đối tượng: tạo **bản sao** của đối tượng đã có, hoặc chọn công cụ trong **hộp công cụ** rồi vẽ vào vùng làm việc.", en: "Add objects: make a **copy** of an object, or choose a tool in the **toolbox** and draw on the canvas." },
          { vi: "Đối tượng vẽ trước ở **lớp dưới**, vẽ sau ở **lớp trên** và có thể che đối tượng vẽ trước.", en: "An object drawn earlier is **below**. An object drawn later is **on top** and can cover it." }
        ] },
        { bang: {
          dau: [{ vi: "Ba bước vẽ một hình có sẵn", en: "Three steps to draw a ready-made shape" }, { vi: "Ví dụ: hình chữ nhật", en: "Example: a rectangle" }],
          hang: [
            [{ vi: "Bước 1. Chọn công cụ trên hộp công cụ.", en: "Step 1. Choose a tool in the toolbox." }, { vi: "Nháy Rectangle tool (phím R).", en: "Click the Rectangle tool (press R)." }],
            [{ vi: "Bước 2. Chỉnh tuỳ chọn trên thanh điều khiển thuộc tính nếu cần.", en: "Step 2. Change the options on the tool controls bar if you need to." }, { vi: "Đặt W, H (rộng, cao).", en: "Set W and H (width and height)." }],
            [{ vi: "Bước 3. Kéo thả chuột trong vùng làm việc để vẽ.", en: "Step 3. Drag on the canvas to draw." }, { vi: "Kéo chéo từ góc này sang góc kia.", en: "Drag from one corner to the opposite corner." }]
          ]
        } }
      ],
      giang: [
        ["To make a new file, choose File, New, or press Control N.", "Để tạo tệp mới, chọn File > New hoặc nhấn Ctrl + N."],
        ["There are two ways to add objects: copy an object, or choose a tool and draw.", "Có hai cách thêm đối tượng: sao chép một đối tượng, hoặc chọn công cụ rồi vẽ."],
        ["Drawing a ready-made shape takes three steps: choose the tool, set the options, then drag on the canvas.", "Vẽ một hình có sẵn gồm ba bước: chọn công cụ, chỉnh tuỳ chọn, rồi kéo thả trên vùng làm việc."],
        ["The toolbox has tools for rectangles, circles and ellipses, stars and polygons, spirals, freehand lines and text.", "Hộp công cụ có công cụ vẽ hình chữ nhật, hình tròn và elip, hình sao và đa giác, xoắn ốc, nét tự do và chữ."]
      ],
      hoiGV: [
        ["What is the shortcut for a new file?", "Phím tắt tạo tệp mới là gì?", "Ctrl + N."],
        ["What are the three steps to draw a shape?", "Ba bước vẽ một hình là gì?", "Choose the tool, set the options, drag on the canvas (chọn công cụ, chỉnh tuỳ chọn, kéo thả)."],
        ["You draw a circle, then a big square over it. Which one is on top?", "Em vẽ hình tròn, rồi vẽ hình vuông to đè lên. Hình nào ở lớp trên?", "The square, because it was drawn later (hình vuông, vì vẽ sau)."]
      ],
      lenh: [["Press Ctrl and N to make a new file.", "Nhấn Ctrl + N để tạo tệp mới."], ["Choose the Rectangle tool and draw a rectangle.", "Chọn công cụ hình chữ nhật và vẽ một hình chữ nhật."], ["Hold Ctrl while you drag to draw a square.", "Giữ Ctrl khi kéo để vẽ hình vuông."]],
      tu: [["object", "/ˈɒbdʒɪkt/", "đối tượng"], ["tool", "/tuːl/", "công cụ"], ["drag", "/dræɡ/", "kéo thả"], ["rectangle", "/ˈrektæŋɡl/", "hình chữ nhật"], ["shortcut", "/ˈʃɔːtkʌt/", "phím tắt"]],
      meo: "SGK Hình 12.4: một số công cụ có sẵn. Tên tiếng Anh và phím tắt trong Inkscape 1.x: Selector (S), Node (N), Rectangle (R), 3D Box (X), Circle (E), Star and Polygon (*), Spiral (I), Pencil (P), Pen (B), Calligraphy (C), Text (T). Giữ Ctrl khi kéo: hình vuông/hình tròn đều. Bài 13 học kĩ thuộc tính từng hình."
    },

    /* ===== 16. Chọn, tô màu, lưu tệp ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Phần 3 · Period 2 · Part 3", en: "Period 2 · Part 3" },
      tieu: { vi: "Chọn đối tượng, chọn màu và lưu tệp", en: "Selecting, colouring and saving" },
      khoi: [
        { bang: {
          dau: [{ vi: "Việc cần làm", en: "Task" }, { vi: "Cách làm", en: "How to do it" }],
          hang: [
            [{ vi: "Chọn đối tượng", en: "Select an object" }, { vi: "Chọn công cụ **Selector** (mũi tên đen, phím S) rồi nháy vào đối tượng", en: "Choose the **Selector tool** (black arrow, S), then click the object" }],
            [{ vi: "Chọn màu tô (Fill)", en: "Set the fill colour" }, { vi: "Nháy vào một màu trên bảng màu", en: "Click a colour in the palette" }],
            [{ vi: "Chọn màu vẽ – đường viền (Stroke)", en: "Set the stroke (outline) colour" }, { vi: "Giữ **Shift** và nháy vào màu trên bảng màu", en: "Hold **Shift** and click a colour in the palette" }],
            [{ vi: "Tạo bản sao", en: "Make a copy" }, { vi: "Nháy nút phải chuột > **Duplicate**, hoặc **Ctrl + D**", en: "Right-click > **Duplicate**, or **Ctrl + D**" }],
            [{ vi: "Lưu tệp", en: "Save the file" }, { vi: "**File > Save** hoặc **Ctrl + S** – tệp có phần mở rộng **.svg**", en: "**File > Save** or **Ctrl + S** – the file extension is **.svg**" }]
          ]
        } },
        { p: { vi: "Đối tượng đã chọn có thể di chuyển, phóng to, thu nhỏ, xoay, đổi thứ tự lớp hay tô màu.", en: "You can move, resize, rotate, recolour a selected object or change its layer." } }
      ],
      giang: [
        ["To select an object, choose the Selector tool, the black arrow, and click the object.", "Để chọn đối tượng, chọn công cụ Selector – mũi tên đen – rồi nháy vào đối tượng."],
        ["Every object has two colours: the fill inside and the stroke, the outline.", "Mỗi đối tượng có hai màu: màu tô bên trong và màu vẽ là đường viền."],
        ["Click a colour in the palette to set the fill. Hold Shift and click to set the stroke.", "Nháy vào một màu trên bảng màu để đặt màu tô. Giữ Shift và nháy để đặt màu vẽ."],
        ["Press Control S to save. Inkscape saves a vector file with the extension S V G.", "Nhấn Ctrl + S để lưu. Inkscape lưu tệp vectơ có phần mở rộng .svg."]
      ],
      hoiGV: [
        ["How do you change the outline colour?", "Đổi màu đường viền thế nào?", "Hold Shift and click a colour (giữ Shift và nháy màu)."],
        ["What is the file extension of an Inkscape drawing?", "Hình vẽ Inkscape có phần mở rộng gì?", ".svg (Scalable Vector Graphics)."],
        ["What is the shortcut for Duplicate?", "Phím tắt Duplicate là gì?", "Ctrl + D."]
      ],
      lenh: [["Select your rectangle and click a red colour.", "Chọn hình chữ nhật của em rồi nháy màu đỏ."], ["Now hold Shift and click blue.", "Bây giờ giữ Shift và nháy màu xanh lam."], ["Save your file as your name, please.", "Lưu tệp với tên là tên của em."]],
      tu: [["select", "/sɪˈlekt/", "chọn"], ["fill", "/fɪl/", "màu tô"], ["stroke", "/strəʊk/", "màu vẽ (nét viền)"], ["duplicate", "/ˈdjuːplɪkeɪt/", "nhân bản, tạo bản sao"], ["save", "/seɪv/", "lưu"], ["file extension", "/faɪl ɪkˈstenʃn/", "phần mở rộng của tệp"]],
      meo: "SVG = Scalable Vector Graphics (đồ hoạ vectơ co dãn được). Lỗi hay gặp: quên giữ Shift nên chỉ đổi màu tô; ô có dấu X ở đầu bảng màu là “không màu” (Shift + nháy X để bỏ đường viền). Tạo bản sao: SGK dùng nháy phải > Duplicate ở Nhiệm vụ 1."
    },

    /* ===== 17. Câu hỏi mục 3 ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 2 · Phần 3 · Câu hỏi", en: "Period 2 · Part 3 · Questions" },
      tieu: { vi: "Kiểm tra nhanh: các thành phần của Inkscape", en: "Quick check: parts of Inkscape" },
      khoi: [
        { hoi: {
          cau: { vi: "Theo em, thanh công cụ nào được sử dụng nhiều nhất trong Inkscape?", en: "Which bar do we use the most in Inkscape?" },
          chon: [{ vi: "A. Bảng màu", en: "A. The colour palette" }, { vi: "B. Thanh thiết lập chế độ kết dính", en: "B. The snap controls bar" }, { vi: "C. Thanh điều khiển thuộc tính", en: "C. The tool controls bar" }, { vi: "D. Hộp công cụ", en: "D. The toolbox" }],
          dung: 3,
          giai: { vi: "Hộp công cụ chứa các công cụ để khởi tạo, vẽ, điều chỉnh đối tượng – công cụ làm việc chính, cơ bản.", en: "The toolbox has the tools to create, draw and change objects – the main, basic tools." }
        } },
        { ghiNho: [
          { vi: "Mỗi hình vẽ gồm các đối tượng đồ hoạ xếp theo thứ tự lớp: vẽ trước ở lớp dưới, vẽ sau ở lớp trên; có thể thay đổi thứ tự lớp.", en: "A drawing is made of graphic objects in layers: drawn earlier = below, drawn later = on top. We can change the layer order." }
        ] }
      ],
      giang: [
        ["Which bar do we use the most? Think about what you did today.", "Thanh nào ta dùng nhiều nhất? Nghĩ lại những gì em đã làm hôm nay."],
        ["Every drawing starts with a tool from the toolbox, so the answer is the toolbox.", "Hình nào cũng bắt đầu bằng một công cụ trong hộp công cụ, nên đáp án là hộp công cụ."]
      ],
      hoiGV: [["What does the toolbox contain?", "Hộp công cụ chứa gì?", "Tools to create, draw and change objects (công cụ khởi tạo, vẽ, điều chỉnh đối tượng)."]],
      lenh: [["Raise your hand and choose A, B, C or D.", "Giơ tay và chọn A, B, C hoặc D."]],
      tu: [["snap", "/snæp/", "kết dính, bám dính"], ["contain", "/kənˈteɪn/", "chứa"]],
      meo: "Câu hỏi cuối mục 3 trong SGK/KHBD. Đáp án D."
    },

    /* ===== 18. Thực hành 1: bông hoa ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Practice" },
      tieu: { vi: "Nhiệm vụ 1. Vẽ một bông hoa", en: "Task 1. Draw a flower" },
      khoi: [
        { hinh: "tin10-bai12/bong-hoa.svg", w: 650, h: 240,
          alt: "Bốn bước vẽ bông hoa từ hình tròn và hình elip",
          chu: { vi: "Vẽ bông hoa từ hình tròn và các hình elip (tương tự Hình 12.5 SGK).", en: "A flower made of a circle and ellipses (like Figure 12.5 in the textbook)." } },
        { ds: [
          { vi: "Chọn công cụ **Circle** (E), vẽ hình tròn (giữ Ctrl) làm nhuỵ và hình elip làm cánh hoa; nháy màu trên bảng màu.", en: "Choose the **Circle tool** (E). Draw a circle (hold Ctrl) for the centre and an ellipse for a petal. Click colours in the palette." },
          { vi: "Chọn hình elip, nháy nút phải chuột > **Duplicate** (Ctrl + D) để có bản sao cánh hoa.", en: "Select the ellipse, right-click > **Duplicate** (Ctrl + D) to copy the petal." },
          { vi: "Chọn **Selector** (S), nháy lên cánh hoa: lần một – mũi tên phóng to, thu nhỏ; lần hai – mũi tên cong để **quay**.", en: "Choose the **Selector tool** (S) and click a petal: once – arrows to resize; twice – curved arrows to **rotate**." },
          { vi: "Kéo mũi tên cong để quay cánh hoa, rồi kéo cánh hoa đến vị trí phù hợp. Làm tương tự với các cánh còn lại.", en: "Drag a curved arrow to rotate the petal, then drag the petal into place. Do the same with the other petals." }
        ], so: true }
      ],
      giang: [
        ["Let's draw a flower. Choose the Circle tool. Hold Control and drag to draw a circle for the centre.", "Cùng vẽ bông hoa. Chọn công cụ Circle. Giữ Ctrl và kéo để vẽ hình tròn làm nhuỵ."],
        ["Now draw an ellipse for one petal and click a pink colour.", "Bây giờ vẽ một hình elip làm cánh hoa và nháy màu hồng."],
        ["Right-click the petal and choose Duplicate. You get a copy on top of it.", "Nháy phải vào cánh hoa và chọn Duplicate. Em có một bản sao nằm đè lên."],
        ["Click the copy once to see the resize arrows. Click again to see the rotate arrows. Rotate it and move it.", "Nháy bản sao một lần để thấy mũi tên co giãn. Nháy lần nữa để thấy mũi tên quay. Quay rồi di chuyển nó."]
      ],
      hoiGV: [
        ["How do you get the rotate arrows?", "Làm sao để hiện mũi tên quay?", "Click the selected object a second time (nháy lần hai vào đối tượng)."],
        ["The petals cover the centre. How can you bring the centre to the top?", "Cánh hoa che mất nhuỵ. Làm sao đưa nhuỵ lên trên?", "Select the circle and press Home (Object > Raise to Top)."]
      ],
      lenh: [["Listen and do.", "Nghe và làm theo."], ["Step one. Choose the Circle tool.", "Bước một. Chọn công cụ Circle."], ["Put your hand up when you finish.", "Làm xong thì giơ tay."]],
      tu: [["petal", "/ˈpetl/", "cánh hoa"], ["ellipse", "/ɪˈlɪps/", "hình elip"], ["rotate", "/rəʊˈteɪt/", "quay, xoay"], ["right-click", "/ˌraɪt ˈklɪk/", "nháy nút phải chuột"], ["move", "/muːv/", "di chuyển"]],
      meo: "Theo SGK Hình 12.5 (nhãn a, b, c, d, e, g – không có f). Nếu vẽ nhuỵ trước thì các cánh hoa sẽ che nhuỵ: chọn hình tròn, nhấn Home (Raise to Top) hoặc vẽ nhuỵ sau cùng – dịp tốt để nhắc lại thứ tự lớp. Giữ Ctrl khi quay để quay theo bước 15°. Gợi ý: 6 cánh, mỗi cánh quay thêm 60°."
    },

    /* ===== 19. Thực hành 2: Quốc kì Việt Nam ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Practice" },
      tieu: { vi: "Nhiệm vụ 2. Vẽ Quốc kì Việt Nam", en: "Task 2. Draw the national flag of Viet Nam" },
      khoi: [
        { hinh: "tin10-bai12/quoc-ki.svg", w: 650, h: 250,
          alt: "Ba bước vẽ Quốc kì Việt Nam: vẽ sao, vẽ hình chữ nhật che sao, đưa hình chữ nhật xuống lớp dưới",
          chu: { vi: "Vẽ Quốc kì Việt Nam (tương tự Hình 12.6 SGK).", en: "Drawing the flag of Viet Nam (like Figure 12.6 in the textbook)." } },
        { ds: [
          { vi: "Bước 1. Chọn công cụ **Star and Polygon** (*). Trên thanh điều khiển thuộc tính, chọn nút **Star**, đặt **Corners** = 5, **Spoke ratio** = 0.4. Vẽ và tô màu vàng (quay cho thẳng nếu cần).", en: "Step 1. Choose the **Star and Polygon tool** (*). On the tool controls bar, click **Star** and set **Corners** = 5 and **Spoke ratio** = 0.4. Draw the star and colour it yellow (rotate it if needed)." },
          { vi: "Bước 2. Vẽ hình chữ nhật tỉ lệ rộng : dài = 2 : 3, tô màu đỏ. Hình chữ nhật vẽ sau nên che mất ngôi sao.", en: "Step 2. Draw a rectangle with height : width = 2 : 3 and colour it red. It was drawn later, so it covers the star." },
          { vi: "Bước 3. Chọn **Selector**, chọn hình chữ nhật, nháy nút **Lower selection to bottom** (hoặc phím **End**) để đưa xuống lớp dưới; di chuyển sao vào giữa.", en: "Step 3. Choose the **Selector tool**, select the rectangle and click **Lower selection to bottom** (or press **End**). Then move the star to the centre." }
        ], so: true }
      ],
      giang: [
        ["Now we draw the national flag of Viet Nam.", "Bây giờ chúng ta vẽ Quốc kì Việt Nam."],
        ["Choose the Star and Polygon tool. Click the Star button, set Corners to five and Spoke ratio to zero point four.", "Chọn công cụ Star and Polygon. Nháy nút Star, đặt Corners là 5, Spoke ratio là 0.4."],
        ["Draw a red rectangle. The ratio is two to three. Oh no, the star is hidden!", "Vẽ hình chữ nhật màu đỏ, tỉ lệ 2 : 3. Ôi, ngôi sao bị che mất rồi!"],
        ["Select the rectangle and press End to lower it to the bottom. Now the star is on top again.", "Chọn hình chữ nhật và nhấn End để đưa xuống lớp dưới cùng. Ngôi sao lại ở lớp trên."]
      ],
      hoiGV: [
        ["Why is the star hidden after step two?", "Vì sao sau bước 2 ngôi sao bị che?", "The rectangle was drawn later, so it is on top (hình chữ nhật vẽ sau nên ở lớp trên)."],
        ["What is another way to make the star visible?", "Còn cách nào khác để thấy ngôi sao?", "Select the star and press Home – Raise to Top (chọn sao, nhấn Home)."],
        ["If the width is 300, what is the height?", "Nếu chiều dài là 300 thì chiều rộng bằng bao nhiêu?", "200 (2 : 3)."]
      ],
      lenh: [["Set Corners to five.", "Đặt Corners bằng 5."], ["Press End to send the rectangle to the bottom.", "Nhấn End để đưa hình chữ nhật xuống dưới cùng."], ["Save your flag as an SVG file.", "Lưu lá cờ thành tệp SVG."]],
      tu: [["national flag", "/ˈnæʃnəl flæɡ/", "quốc kì"], ["star", "/stɑː(r)/", "ngôi sao"], ["corner", "/ˈkɔːnə(r)/", "đỉnh, góc"], ["spoke ratio", "/spəʊk ˈreɪʃiəʊ/", "tỉ lệ bán kính trong / ngoài của sao"], ["lower to bottom", "/ˈləʊə tə ˈbɒtəm/", "đưa xuống lớp dưới cùng"]],
      meo: "Theo SGK Hình 12.6. Trên thanh điều khiển thuộc tính của công cụ Selector có các nút Raise/Lower; nếu cửa sổ hẹp, các nút có thể bị ẩn sau mũi tên ở cuối thanh – khi đó dùng phím End (Lower to Bottom), Home (Raise to Top), Page Up/Page Down (lên/xuống một lớp) hoặc bảng chọn Object. Đặt kích thước chính xác: chọn hình chữ nhật rồi gõ W = 300, H = 200 trên thanh điều khiển thuộc tính."
    },

    /* ===== 20. Luyện tập ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập", en: "Exercises" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Vẽ một hình tròn. Dùng Selector nháy lên hình tròn, nháy lần lượt ba màu khác nhau trên bảng màu, rồi giữ Shift và nháy màu đỏ. Hình tròn có màu như thế nào?", en: "1. Draw a circle. With the Selector tool, click the circle, click three different colours in the palette one by one, then hold Shift and click red. What does the circle look like?" },
          chon: [
            { vi: "Tô màu thứ nhất, viền đỏ", en: "Filled with the first colour, red outline" },
            { vi: "Tô màu thứ ba (chọn sau cùng), viền đỏ", en: "Filled with the third (last) colour, red outline" },
            { vi: "Tô màu đỏ, không có viền", en: "Filled with red, no outline" },
            { vi: "Tô trộn cả ba màu, viền đỏ", en: "A mix of the three colours, red outline" }
          ],
          dung: 1,
          giai: { vi: "Mỗi lần nháy màu (không Shift) thay màu tô cũ → màu tô là màu chọn sau cùng. Shift + nháy đỏ → đường viền đỏ.", en: "Each click (without Shift) replaces the fill → the fill is the last colour. Shift + click red → a red outline." }
        } },
        { hoi: {
          cau: { vi: "2. Để chuyển một ngôi sao thành một đa giác, em tìm công cụ ở đâu?", en: "2. To change a star into a polygon, where do you look?" },
          chon: [{ vi: "A. Bảng màu", en: "A. The colour palette" }, { vi: "B. Thanh điều khiển thuộc tính", en: "B. The tool controls bar" }, { vi: "C. Hộp công cụ", en: "C. The toolbox" }, { vi: "D. Hộp thoại lệnh", en: "D. A dialog" }],
          dung: 1,
          giai: { vi: "Với công cụ Star and Polygon, thanh điều khiển thuộc tính có nút chọn vẽ đa giác (Polygon) hay ngôi sao (Star).", en: "With the Star and Polygon tool, the tool controls bar has buttons to choose Polygon or Star." }
        } }
      ],
      giang: [
        ["Let's do the exercises. Question one: a circle and four colour clicks.", "Cùng làm luyện tập. Câu 1: một hình tròn và bốn lần nháy màu."],
        ["A normal click changes the fill. Shift and click changes the stroke.", "Nháy bình thường đổi màu tô. Giữ Shift rồi nháy thì đổi màu vẽ."],
        ["Question two: the Star and Polygon buttons are on the tool controls bar.", "Câu 2: các nút Star và Polygon nằm trên thanh điều khiển thuộc tính."]
      ],
      hoiGV: [["Can you try it on your computer and check your answer?", "Em thử trên máy để kiểm tra đáp án nhé?", "Yes – the last colour fills the circle and the outline is red."]],
      lenh: [["Try it on your computer, then answer.", "Thử trên máy rồi trả lời."], ["Discuss with your partner.", "Thảo luận với bạn bên cạnh."]],
      tu: [["polygon", "/ˈpɒlɪɡən/", "đa giác"], ["outline", "/ˈaʊtlaɪn/", "đường viền"], ["one by one", "/wʌn baɪ wʌn/", "lần lượt"]],
      meo: "Luyện tập SGK/KHBD. SGK câu 1 chỉ in ba ô màu, không ghi tên màu, nên ở đây gọi là “màu thứ nhất, thứ hai, thứ ba”. Câu 2: KHBD ghi “thay một ngôi sao thành một khối lập phương”, còn trang bài học ghi “chuyển một ngôi sao thành một đa giác” – slide theo trang bài học; đáp án B (thanh điều khiển thuộc tính). Nếu thầy muốn giữ câu “khối lập phương” của KHBD thì đáp án sẽ là hộp công cụ (công cụ 3D Box) – cần đối chiếu lại SGK."
    },

    /* ===== 21. Vận dụng: quốc kì các nước + AI ===== */
    {
      phut: 4,
      hd: { vi: "Vận dụng · Năng lực số & AI", en: "Application · Digital skills & AI" },
      tieu: { vi: "Vận dụng: vẽ quốc kì các nước đúng tỉ lệ, đúng màu", en: "Application: draw national flags with the right ratio and colours" },
      khoi: [
        { p: { vi: "Hãy vẽ quốc kì các nước: Thái Lan, Lào, Myanmar và Anh. Không vẽ áng chừng bằng mắt!", en: "Draw the national flags of Thailand, Laos, Myanmar and the United Kingdom. Don't guess by eye!" } },
        { ds: [
          { vi: "Dùng chatbot AI làm trợ lí tra cứu: tỉ lệ dài – rộng, số sọc và tỉ lệ độ dày các sọc, mã màu HEX của từng màu.", en: "Use an AI chatbot as a research assistant: find the ratio, the number of stripes and their sizes, and the HEX code of each colour." },
          { vi: "Kiểm chứng thông tin AI với hình lá cờ trên trang web tin cậy trước khi vẽ; ghi thông số ra giấy.", en: "Check the AI's answer against a picture of the flag on a reliable website before you draw. Write the numbers on paper." },
          { vi: "Trong Inkscape: đặt W, H trên thanh điều khiển thuộc tính; mở **Object > Fill and Stroke** (Shift + Ctrl + F), gõ mã màu vào ô **RGBA** (vd. `ed1c24ff`).", en: "In Inkscape: set W and H on the tool controls bar. Open **Object > Fill and Stroke** (Shift + Ctrl + F) and type the colour code in the **RGBA** box (e.g. `ed1c24ff`)." },
          { vi: "Ghi chú ở góc bản vẽ: “Mã màu và tỉ lệ do AI cung cấp, học sinh tự vẽ.”", en: "Write a note in the corner: “Colour codes and ratio from AI; drawn by the student.”" }
        ], so: true },
        { ghiNho: [
          { vi: "AI chỉ cung cấp thông số; thao tác thiết kế và tư duy không gian là của con người. Không nhập thông tin cá nhân vào AI.", en: "AI only gives the numbers; the design work and the thinking are yours. Don't type personal information into AI." }
        ] }
      ],
      giang: [
        ["Every national flag has exact rules for its shape and colours. We don't guess.", "Mỗi lá quốc kì đều có quy chuẩn chặt chẽ về hình dạng và màu sắc. Ta không vẽ áng chừng."],
        ["Ask an AI chatbot: what is the ratio of the flag? How many stripes? What are the HEX colour codes?", "Hỏi chatbot AI: tỉ lệ của lá cờ là bao nhiêu? Có mấy sọc? Mã màu HEX là gì?"],
        ["But AI can be wrong. Always check the answer with a picture on a reliable website.", "Nhưng AI có thể sai. Luôn kiểm tra lại với hình ảnh trên một trang web tin cậy."],
        ["Then type the sizes into W and H, and type the HEX code in the Fill and Stroke dialog.", "Sau đó nhập kích thước vào W, H và gõ mã HEX trong hộp thoại Fill and Stroke."]
      ],
      hoiGV: [
        ["Why should we check the AI's answer?", "Vì sao phải kiểm tra câu trả lời của AI?", "AI can make mistakes (AI có thể sai)."],
        ["Who does the drawing: you or the AI?", "Ai là người vẽ: em hay AI?", "I do. AI only gives the numbers (em vẽ, AI chỉ cho thông số)."],
        ["What does HEX code ED1C24 describe?", "Mã HEX ED1C24 mô tả gì?", "A colour – here a red (một màu, ở đây là màu đỏ)."]
      ],
      lenh: [["Work in pairs: one asks the AI, one checks on a website.", "Làm theo cặp: một bạn hỏi AI, một bạn kiểm tra trên web."], ["Write the numbers on paper before you draw.", "Ghi các thông số ra giấy trước khi vẽ."]],
      tu: [["ratio", "/ˈreɪʃiəʊ/", "tỉ lệ"], ["stripe", "/straɪp/", "sọc, vạch"], ["HEX code", "/heks kəʊd/", "mã màu thập lục phân"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"], ["research assistant", "/rɪˈsɜːtʃ əˈsɪstənt/", "trợ lí tra cứu"]],
      meo: "Khối tích hợp NLS 3.1 (phát triển nội dung số – bậc 3) và NLa (tư duy lấy con người làm trung tâm) theo KHBD. Mã #ED1C24 là ví dụ trong KHBD, không phải mã chuẩn của lá cờ nào. Ô RGBA trong Fill and Stroke nhận 8 chữ số hex (6 chữ số màu + 2 chữ số độ trong suốt, ff = không trong suốt). Kích thước W, H của công cụ Selector tính cả nét viền – nên bỏ viền (Shift + nháy ô X) để số đo đúng. Tiêu chí KHBD: trừ điểm nếu vẽ các sọc cờ Thái Lan bằng nhau; điểm tối đa nếu sọc xanh ở giữa dày gấp đôi sọc đỏ/trắng."
    },

    /* ===== 22. Ví dụ: cờ Thái Lan ===== */
    {
      phut: 4,
      hd: { vi: "Vận dụng · Ví dụ", en: "Application · Example" },
      tieu: { vi: "Ví dụ: cờ Thái Lan bằng ba hình chữ nhật chồng lớp", en: "Example: the Thai flag with three stacked rectangles" },
      khoi: [
        { hinh: "tin10-bai12/co-thai-lan.svg", w: 660, h: 245,
          alt: "Vẽ cờ Thái Lan bằng ba hình chữ nhật chồng lớp: đỏ, trắng, xanh lam; tỉ lệ sọc 1:1:2:1:1",
          chu: { vi: "Tỉ lệ 2 : 3; năm sọc đỏ – trắng – xanh lam – trắng – đỏ theo tỉ lệ 1 : 1 : 2 : 1 : 1.", en: "Ratio 2 : 3; five stripes, red – white – blue – white – red, in the ratio 1 : 1 : 2 : 1 : 1." } },
        { bang: {
          dau: [{ vi: "Hình (vẽ theo thứ tự)", en: "Shape (in drawing order)" }, { vi: "W", en: "W" }, { vi: "H", en: "H" }, { vi: "Y", en: "Y" }],
          hang: [
            [{ vi: "1. Hình chữ nhật đỏ", en: "1. Red rectangle" }, { vi: "360", en: "360" }, { vi: "240", en: "240" }, { vi: "0", en: "0" }],
            [{ vi: "2. Hình chữ nhật trắng", en: "2. White rectangle" }, { vi: "360", en: "360" }, { vi: "160", en: "160" }, { vi: "40", en: "40" }],
            [{ vi: "3. Hình chữ nhật xanh lam", en: "3. Blue rectangle" }, { vi: "360", en: "360" }, { vi: "80", en: "80" }, { vi: "80", en: "80" }]
          ]
        } }
      ],
      giang: [
        ["Here is a smart way to draw the Thai flag. We don't need five stripes, only three rectangles.", "Đây là một cách vẽ thông minh cờ Thái Lan: không cần năm sọc, chỉ cần ba hình chữ nhật."],
        ["The height is six parts: one, one, two, one, one. If one part is forty, the flag is three hundred and sixty by two hundred and forty.", "Chiều rộng chia 6 phần: 1, 1, 2, 1, 1. Nếu một phần bằng 40 thì lá cờ là 360 × 240."],
        ["Draw the red one first, then the white one, then the blue one. Each new rectangle is on top.", "Vẽ hình đỏ trước, rồi hình trắng, rồi hình xanh. Mỗi hình mới nằm ở lớp trên."]
      ],
      hoiGV: [
        ["Why do we draw the red rectangle first?", "Vì sao vẽ hình chữ nhật đỏ trước?", "It is the background; it must be at the bottom (là nền, phải ở lớp dưới cùng)."],
        ["How thick is the blue stripe compared with a red stripe?", "Sọc xanh dày gấp mấy lần sọc đỏ?", "Two times (gấp đôi)."]
      ],
      lenh: [["Type 360 in the W box and 240 in the H box.", "Gõ 360 vào ô W và 240 vào ô H."], ["Set X to 0 for all three rectangles.", "Đặt X bằng 0 cho cả ba hình chữ nhật."]],
      tu: [["stack", "/stæk/", "chồng lên nhau"], ["background", "/ˈbækɡraʊnd/", "nền"], ["thick", "/θɪk/", "dày"], ["part", "/pɑːt/", "phần"]],
      meo: "Phần gợi ý cho bài Vận dụng 1 (không có sẵn trong SGK, tự soạn từ tiêu chí trong KHBD: tỉ lệ 2:3, sọc 1:1:2:1:1). Số đo trong bảng là đơn vị mặc định của tài liệu (px); trục Y của Inkscape 1.x hướng xuống dưới. Màu trong sơ đồ chỉ gần đúng – học sinh tự tra mã màu chuẩn và kiểm chứng. Cờ Lào: 3 sọc đỏ – xanh lam – đỏ (1 : 2 : 1), hình tròn trắng vẽ sau cùng; Myanmar: 3 sọc vàng – xanh lá – đỏ, sao trắng lớn ở giữa; Anh: nền xanh lam, các dải chéo và chữ thập – chú ý thứ tự lớp."
    },

    /* ===== 23. Vận dụng 2 + tự kiểm tra ===== */
    {
      phut: 2,
      hd: { vi: "Vận dụng · Về nhà", en: "Application · Homework" },
      tieu: { vi: "Vẽ con vật từ các hình cơ bản", en: "Draw animals with basic shapes" },
      khoi: [
        { p: { vi: "Hãy vẽ một chú chó và một chú hươu bằng các hình cơ bản (như hình trong SGK).", en: "Draw a dog and a deer with basic shapes (like the pictures in the textbook)." } },
        { ds: [
          { vi: "Chia con vật thành các hình chữ nhật (thân, đầu, chân, tai, sừng) và hình tròn (mắt, mũi).", en: "Break the animal into rectangles (body, head, legs, ears, antlers) and circles (eyes, nose)." },
          { vi: "Vẽ phần lớn trước, chi tiết nhỏ sau.", en: "Draw the big parts first and the small details later." },
          { vi: "Dùng Duplicate (Ctrl + D) cho các phần giống nhau: chân, tai, mắt.", en: "Use Duplicate (Ctrl + D) for parts that are the same: legs, ears, eyes." },
          { vi: "Dùng Selector để xoay, di chuyển, đổi thứ tự lớp khi bị che.", en: "Use the Selector tool to rotate, move and change the layer order." }
        ] }
      ],
      giang: [
        ["For homework, draw a dog and a deer with basic shapes.", "Bài về nhà: vẽ một chú chó và một chú hươu bằng các hình cơ bản."],
        ["Look at the animal and break it into rectangles and circles. Draw the big parts first.", "Quan sát con vật, chia thành các hình chữ nhật và hình tròn. Vẽ phần lớn trước."]
      ],
      hoiGV: [
        ["Which shapes can you use for the legs of the dog?", "Chân chó có thể dùng hình gì?", "Rectangles (hình chữ nhật)."],
        ["Which command helps you make four legs quickly?", "Lệnh nào giúp vẽ nhanh bốn chân?", "Duplicate – Ctrl + D."]
      ],
      lenh: [["Save your drawing and bring it to the next lesson.", "Lưu hình vẽ và mang đến buổi học sau."]],
      tu: [["deer", "/dɪə(r)/", "con hươu"], ["antler", "/ˈæntlə(r)/", "sừng hươu"], ["basic shape", "/ˈbeɪsɪk ʃeɪp/", "hình cơ bản"], ["homework", "/ˈhəʊmwɜːk/", "bài về nhà"]],
      meo: "Vận dụng 2 SGK/KHBD, giao về nhà cùng phần quốc kì còn lại. Học sinh không có máy ở nhà có thể vẽ phác lên giấy, chia hình thành các khối cơ bản, rồi vẽ trên máy ở giờ thực hành sau."
    },

    /* ---- Thêm: củng cố – ghép thẻ ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["pixel", "điểm ảnh"],
            ["vector graphics", "đồ hoạ vectơ"],
            ["toolbox", "hộp công cụ"],
            ["canvas", "vùng làm việc"],
            ["colour palette", "bảng màu"],
            ["fill", "màu tô"],
            ["stroke", "màu vẽ (đường viền)"],
            ["layer", "lớp"],
            ["duplicate", "tạo bản sao"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What does “stroke” mean in Inkscape?", "Trong Inkscape, “stroke” nghĩa là gì?", "The outline colour of an object (màu vẽ, đường viền)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read the word aloud, please.", "Em đọc to từ đó nhé."]],
      tu: [["match", "/mætʃ/", "ghép, nối"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Phần thêm. Mỗi đội cử 1 bạn lên ghép, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: củng cố – đúng hay sai ---- */
    {
      them: true, phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Everyone shows a card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Ảnh chụp bằng điện thoại là đồ hoạ vectơ.", en: "A photo taken with a phone is vector graphics.", dung: false,
              giai: { vi: "Sai. Ảnh chụp là đồ hoạ điểm ảnh (bitmap).", en: "False. A photo is bitmap graphics." } },
            { vi: "Phóng to hình vectơ bao nhiêu lần cũng không bị vỡ hình.", en: "You can zoom in on a vector picture as much as you like and it will not break up.", dung: true,
              giai: { vi: "Đúng. Hình được vẽ lại theo phương trình toán học.", en: "True. It is redrawn from mathematical equations." } },
            { vi: "GIMP là phần mềm miễn phí để xử lí ảnh bitmap.", en: "GIMP is free software for editing bitmap images.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Trong Inkscape, đối tượng vẽ trước nằm ở lớp trên.", en: "In Inkscape, the object you draw first is on top.", dung: false,
              giai: { vi: "Sai. Vẽ trước ở lớp dưới, vẽ sau ở lớp trên.", en: "False. Drawn first = below; drawn later = on top." } },
            { vi: "Nháy vào một màu trên bảng màu (không giữ Shift) sẽ đổi màu tô của đối tượng đang chọn.", en: "Clicking a colour in the palette (without Shift) changes the fill of the selected object.", dung: true,
              giai: { vi: "Đúng. Giữ Shift khi nháy thì đổi màu vẽ (đường viền).", en: "True. Hold Shift to change the stroke (outline)." } },
            { vi: "Inkscape lưu sản phẩm thành tệp có phần mở rộng .png.", en: "Inkscape saves drawings as .png files.", dung: false,
              giai: { vi: "Sai. Phần mở rộng là .svg (File > Save, Ctrl + S).", en: "False. The extension is .svg (File > Save, Ctrl + S)." } },
            { vi: "Logo do các công cụ AI phổ biến tạo ra thường là ảnh điểm ảnh.", en: "Logos made by popular AI tools are usually bitmap images.", dung: true,
              giai: { vi: "Đúng. Thường là .png, .jpg; muốn in khổ lớn cần vẽ lại thành vectơ.", en: "True. They are usually .png or .jpg; for big prints we redraw them as vectors." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."], ["Time's up! Show your answers.", "Hết giờ! Giơ đáp án lên."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"], ["statement", "/ˈsteɪtmənt/", "câu phát biểu"]],
      meo: "Phần thêm. Với câu sai, yêu cầu học sinh sửa lại thành câu đúng bằng tiếng Anh để cộng điểm (+2)."
    },

    /* ===== 26. Tóm tắt ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và dặn dò", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Thiết kế đồ hoạ là tạo ra sản phẩm bằng hình ảnh, chữ để truyền tải thông tin đến người xem.", en: "Graphic design makes products with pictures and text to give information to viewers." },
          { vi: "Hai loại đồ hoạ: điểm ảnh (bitmap – tập điểm ảnh) và vectơ (đường nét tính bằng phương trình toán học).", en: "Two kinds of graphics: bitmap (a set of pixels) and vector (lines calculated with mathematical equations)." },
          { vi: "Phần mềm vectơ: Illustrator, CorelDRAW, Inkscape (miễn phí); phần mềm ảnh bitmap: Photoshop, GIMP (miễn phí).", en: "Vector software: Illustrator, CorelDRAW, Inkscape (free). Bitmap software: Photoshop, GIMP (free)." },
          { vi: "Vẽ trước ở lớp dưới, vẽ sau ở lớp trên; Nháy màu = màu tô, Shift + nháy = màu vẽ; Ctrl + S lưu tệp .svg.", en: "Drawn first = below, drawn later = on top. Click a colour = fill; Shift + click = stroke. Ctrl + S saves an .svg file." }
        ] },
        { p: { vi: "Về nhà: hoàn thành Vận dụng (quốc kì các nước, con vật từ hình cơ bản) và đọc trước Bài 13. Bổ sung các đối tượng đồ hoạ.", en: "Homework: finish the application tasks (flags, animals from basic shapes) and read Lesson 13, Adding more graphic objects." } }
      ],
      giang: [
        ["Let's sum up. There are two kinds of graphics: bitmap and vector.", "Cùng tổng kết. Có hai loại đồ hoạ: điểm ảnh và vectơ."],
        ["Inkscape is free software for vector graphics. We draw with the toolbox and colour with the palette.", "Inkscape là phần mềm vectơ miễn phí. Ta vẽ bằng hộp công cụ và tô màu bằng bảng màu."],
        ["Remember: an object drawn later is on top. Thank you, class. See you next time!", "Nhớ nhé: đối tượng vẽ sau nằm ở lớp trên. Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [
        ["What are the two kinds of graphics?", "Hai loại đồ hoạ là gì?", "Bitmap and vector."],
        ["How do you set the stroke colour?", "Đặt màu vẽ thế nào?", "Hold Shift and click a colour."],
        ["What is the file extension of an Inkscape drawing?", "Tệp Inkscape có phần mở rộng gì?", ".svg"]
      ],
      lenh: [["Close Inkscape and turn off your computer, please.", "Các em đóng Inkscape và tắt máy."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["read ahead", "/riːd əˈhed/", "đọc trước"]],
      meo: "Ghi nhớ theo SGK/KHBD. Trang tin-hoc/tin10-bai12.html có mục “Tự kiểm tra nhanh” 7 câu kèm đáp án và đề luyện tập Bài 12 – có thể giao học sinh tự làm ở nhà (nút “📝 Trắc nghiệm” trên thanh công cụ)."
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
              "bitmap",
              "/ˈbɪtmæp/",
              "ảnh điểm ảnh (bitmap)"
            ],
            [
              "pixel",
              "/ˈpɪksl/",
              "điểm ảnh"
            ],
            [
              "vector",
              "/ˈvektə(r)/",
              "đồ hoạ vectơ"
            ],
            [
              "canvas",
              "/ˈkænvəs/",
              "vùng vẽ"
            ],
            [
              "toolbox",
              "/ˈtuːlbɒks/",
              "hộp công cụ"
            ],
            [
              "object",
              "/ˈɒbdʒɪkt/",
              "đối tượng"
            ],
            [
              "fill",
              "/fɪl/",
              "màu tô"
            ],
            [
              "stroke",
              "/strəʊk/",
              "đường viền"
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
        "bitmap",
        "/ˈbɪtmæp/",
        "ảnh điểm ảnh (bitmap)"
      ],
      [
        "pixel",
        "/ˈpɪksl/",
        "điểm ảnh"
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
          "vi": "Máy tính đã cài Inkscape, ti vi (hoặc máy chiếu); bài giảng song ngữ này.",
          "en": "A computer with Inkscape installed, TV (or projector); this bilingual slideshow."
        },
        {
          "vi": "Phòng máy cài Inkscape (miễn phí, inkscape.org).",
          "en": "A computer room with Inkscape (free, inkscape.org)."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 12 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 12 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), tên công cụ và lệnh Inkscape bằng tiếng Anh, thí nghiệm phóng to ảnh và Worksheet 12. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên nút trên màn hình.",
        "en": "Level 2: the word list (slide 3), English Inkscape tool and command names, the zoom experiment and Worksheet 12. Beginner classes: Level 1 – only the word list and the on-screen button names."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "graphic design",
          "am": "/ˈɡræfɪk dɪˈzaɪn/",
          "nghia": "thiết kế đồ hoạ",
          "cau": "A logo is a product of graphic design."
        },
        {
          "tu": "bitmap",
          "am": "/ˈbɪtmæp/",
          "nghia": "ảnh điểm ảnh (bitmap)",
          "cau": "A photo is a bitmap image made of pixels."
        },
        {
          "tu": "pixel",
          "am": "/ˈpɪksl/",
          "nghia": "điểm ảnh",
          "cau": "When you zoom in a lot, you can see the pixels."
        },
        {
          "tu": "vector",
          "am": "/ˈvektə(r)/",
          "nghia": "đồ hoạ vectơ",
          "cau": "Vector graphics stay sharp when you resize them."
        },
        {
          "tu": "canvas",
          "am": "/ˈkænvəs/",
          "nghia": "vùng vẽ",
          "cau": "Draw your shapes on the canvas."
        },
        {
          "tu": "toolbox",
          "am": "/ˈtuːlbɒks/",
          "nghia": "hộp công cụ",
          "cau": "Choose the Ellipse tool in the toolbox."
        },
        {
          "tu": "object",
          "am": "/ˈɒbdʒɪkt/",
          "nghia": "đối tượng",
          "cau": "Each shape in Inkscape is an object."
        },
        {
          "tu": "fill",
          "am": "/fɪl/",
          "nghia": "màu tô",
          "cau": "Click a colour in the palette to change the fill."
        },
        {
          "tu": "stroke",
          "am": "/strəʊk/",
          "nghia": "đường viền",
          "cau": "Shift-click a colour to change the stroke."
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
              "Vector graphics stay sharp, but bitmap images become blurry.",
              "A vector file is usually smaller than a bitmap file."
            ]
          },
          {
            "chucNang": {
              "vi": "Hướng dẫn thao tác",
              "en": "Giving instructions"
            },
            "mau": [
              "Choose the Rectangle tool and drag on the canvas.",
              "Click a colour to fill the shape."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả vị trí lớp",
              "en": "Describing layers"
            },
            "mau": [
              "The star is in front of the rectangle.",
              "Lower the rectangle to the bottom."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả sản phẩm",
              "en": "Describing your work"
            },
            "mau": [
              "I drew a flower with five ellipses.",
              "The flag has a red background and a yellow star."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đặt tên công cụ, khi đọc lệnh làm bài thực hành và khi mô tả sản phẩm vẽ (hoa, cờ, con vật) trước lớp.",
          "en": "Students use English when they name tools, read the practice instructions and describe their drawings (flower, flags, animals) to the class."
        }
      },
      "c4": {
        "content": {
          "vi": "Thiết kế đồ hoạ; ảnh bitmap và đồ hoạ vectơ; phần mềm Inkscape: cài đặt, giao diện, tạo, chọn, tô màu, lưu đối tượng; lớp trên/dưới.",
          "en": "Graphic design; bitmap and vector graphics; Inkscape: installing, the window, creating, selecting, colouring and saving objects; layers."
        },
        "communication": {
          "vi": "So sánh, hướng dẫn thao tác, mô tả vị trí lớp, mô tả sản phẩm.",
          "en": "Compare, give instructions, describe layers, describe work."
        },
        "cognition": {
          "vi": "Phân biệt hai loại đồ hoạ qua thí nghiệm phóng to; lập kế hoạch vẽ bằng hình cơ bản.",
          "en": "Tell the two kinds of graphics apart by zooming; plan drawings from basic shapes."
        },
        "culture": {
          "vi": "Vẽ cờ đúng tỉ lệ, đúng màu; dùng phần mềm miễn phí có giấy phép.",
          "en": "Draw flags with the right ratio and colours; use free, licensed software."
        }
      },
      "phieu": {
        "tomTat": [
          "Graphic design creates visual messages such as logos, posters and banners.",
          "Bitmap images are made of pixels and become blurry when enlarged; vector graphics are made of mathematical shapes and stay sharp at any size.",
          "Inkscape is free vector graphics software. Its window has a menu bar, toolbox, tool controls bar, canvas, colour palette and status bar.",
          "Each shape is an object with a fill and a stroke. Objects drawn later are on top; use Raise / Lower to change the order.",
          "Save drawings as .svg files; complex pictures are built from simple shapes."
        ],
        "viDu": {
          "de": "Draw the national flag of Viet Nam in Inkscape.",
          "buoc": [
            "Step 1 – Draw a rectangle with ratio 3 : 2 and fill it red.",
            "Step 2 – Choose the Star tool, set 5 corners and spoke ratio about 0.38, draw a star and fill it yellow with no stroke.",
            "Step 3 – Move the star to the centre; save the file as co-viet-nam.svg."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which kind of image stays sharp when you enlarge it?",
            "chon": [
              "a photo",
              "a bitmap image",
              "a vector graphic",
              "a screenshot"
            ],
            "dung": 2,
            "dap": "C. a vector graphic."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "canvas",
                "vùng vẽ"
              ],
              [
                "toolbox",
                "hộp công cụ"
              ],
              [
                "fill",
                "màu tô"
              ],
              [
                "stroke",
                "đường viền"
              ]
            ],
            "dap": "1 – vùng vẽ; 2 – hộp công cụ; 3 – màu tô; 4 – đường viền."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "A bitmap image is made of pixels.",
                "dung": true
              },
              {
                "en": "Inkscape is expensive software.",
                "dung": false
              },
              {
                "en": "An object drawn later is on top of earlier objects.",
                "dung": true
              },
              {
                "en": "Inkscape saves drawings as .docx files.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: Click a colour to change the ______; Shift-click a colour to change the ______.",
            "dap": "fill; stroke."
          },
          {
            "loai": "giaiThich",
            "de": "A school wants a logo that can be printed on a pen and on a big banner. Which kind of graphics should it use? Why? Write two English sentences.",
            "dap": "Example: It should use vector graphics. Vector graphics stay sharp at any size, so the logo looks good on a pen and on a banner."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 12 (Phần mềm thiết kế đồ hoạ)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Phân biệt được ảnh bitmap và đồ hoạ vectơ.",
            "en": "Tells bitmap images and vector graphics apart."
          },
          {
            "vi": "Nêu được các thành phần giao diện Inkscape.",
            "en": "Names the parts of the Inkscape window."
          },
          {
            "vi": "Tạo, chọn, tô màu, sắp lớp, lưu được đối tượng; vẽ được hoa và cờ.",
            "en": "Creates, selects, colours, orders and saves objects; draws a flower and a flag."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: bitmap, vector, pixel, canvas, fill, stroke.",
            "en": "Uses the key words correctly: bitmap, vector, pixel, canvas, fill, stroke."
          },
          {
            "vi": "Mô tả được sản phẩm vẽ bằng hai câu tiếng Anh.",
            "en": "Describes a drawing in two English sentences."
          }
        ],
        "exit": [
          {
            "vi": "Viết một điểm khác nhau giữa ảnh bitmap và đồ hoạ vectơ.",
            "en": "Write one difference between bitmap and vector graphics."
          },
          {
            "vi": "Kể tên hai thành phần của cửa sổ Inkscape bằng tiếng Anh.",
            "en": "Name two parts of the Inkscape window in English."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, ảnh chụp và hình vẽ",
          "en": "Warm-up: objectives, key words, crossword, a photo and a drawing"
        },
        "slide": [
          1,
          5
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; nhận ra khác biệt khi phóng to ảnh.",
          "en": "Know the objectives; meet the key words; notice what happens when images are enlarged."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; so sánh ảnh chụp và hình vẽ máy tính.",
          "en": "Objectives; the 9-word list; the crossword; comparing a photo and a computer drawing."
        },
        "sanPham": {
          "vi": "HS nói được ảnh nào bị mờ khi phóng to.",
          "en": "Ss say which image becomes blurry when zoomed in."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4), chiếu hai ảnh (slide 5).",
            "en": "T introduces the objectives, models the words (slides 1–3), runs the crossword (slide 4) and shows two images (slide 5).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS giải ô chữ; quan sát và dự đoán.",
            "en": "Ss solve the crossword, observe and predict.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời: “The photo becomes blurry.”",
            "en": "Ss answer: “The photo becomes blurry.”",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV dẫn vào bài: có hai loại đồ hoạ.",
            "en": "T leads in: there are two kinds of graphics.",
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
          "vi": "Hình thành kiến thức 1: thiết kế đồ hoạ, bitmap và vectơ",
          "en": "New knowledge 1: graphic design, bitmap and vector"
        },
        "slide": [
          6,
          10
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu khái niệm thiết kế đồ hoạ; phân biệt bitmap và vectơ.",
          "en": "Explain graphic design; tell bitmap and vector apart."
        },
        "noiDung": {
          "vi": "Thiết kế đồ hoạ; hai loại đồ hoạ; bảng so sánh; thí nghiệm logo AI; câu hỏi nhanh.",
          "en": "Graphic design; two kinds of graphics; the comparison table; the AI-logo experiment; quick check."
        },
        "sanPham": {
          "vi": "Bảng so sánh; kết luận thí nghiệm.",
          "en": "The comparison table; the experiment's conclusion."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6–8, giao thí nghiệm (slide 9).",
            "en": "T presents slides 6–8 and sets the experiment (slide 9).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS phóng to ảnh logo AI, quan sát mép hình.",
            "en": "Ss zoom in on the AI logo and look at the edges.",
            "noi": [
              [
                "Zoom in and look at the edges.",
                "Phóng to và quan sát mép hình."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS kết luận loại ảnh; làm câu hỏi nhanh (slide 10).",
            "en": "Ss decide the image type and do the quick check (slide 10).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: logo nên vẽ bằng đồ hoạ vectơ.",
            "en": "T concludes: logos should be vector graphics.",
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
          "vi": "Hình thành kiến thức 2: phần mềm Inkscape",
          "en": "New knowledge 2: Inkscape"
        },
        "slide": [
          11,
          14
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Biết tải, cài Inkscape; nêu thành phần giao diện.",
          "en": "Know how to download and install Inkscape; name the parts of the window."
        },
        "noiDung": {
          "vi": "Phần mềm đồ hoạ; tải và cài Inkscape; cửa sổ Inkscape; câu hỏi nhanh.",
          "en": "Graphics software; downloading and installing Inkscape; the Inkscape window; quick check."
        },
        "sanPham": {
          "vi": "HS chỉ đúng thành phần giao diện.",
          "en": "Ss point to the parts of the window."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 11–13, mở Inkscape trên máy GV.",
            "en": "T presents slides 11–13 and opens Inkscape.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS mở Inkscape, tìm từng thành phần.",
            "en": "Ss open Inkscape and find each part.",
            "noi": [
              [
                "Where is the toolbox?",
                "Hộp công cụ ở đâu?"
              ]
            ]
          },
          "baoCao": {
            "vi": "HS chỉ và gọi tên; làm câu hỏi nhanh (slide 14).",
            "en": "Ss point and name the parts and do the quick check (slide 14).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: chỉ tải Inkscape từ trang chính thức inkscape.org.",
            "en": "T concludes: download Inkscape only from inkscape.org.",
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
          "vi": "Hình thành kiến thức 3: đối tượng đồ hoạ",
          "en": "New knowledge 3: graphic objects"
        },
        "slide": [
          15,
          18
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Tạo, chọn, tô màu, sắp lớp và lưu đối tượng.",
          "en": "Create, select, colour, order and save objects."
        },
        "noiDung": {
          "vi": "Lớp trên/dưới; tạo tệp và thêm đối tượng; chọn, tô màu, lưu; câu hỏi nhanh.",
          "en": "On top and below; new files and adding objects; selecting, colouring and saving; quick check."
        },
        "sanPham": {
          "vi": "Tệp .svg có vài hình đã tô màu.",
          "en": "An .svg file with some coloured shapes."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 15–17).",
            "en": "T demonstrates (slides 15–17).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm theo trên máy.",
            "en": "Ss follow on their computers.",
            "noi": [
              [
                "Click to fill, Shift-click to stroke.",
                "Nhấp để tô màu, Shift-nhấp để tô viền."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh (slide 18).",
            "en": "Ss do the quick check (slide 18).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt thao tác cơ bản.",
            "en": "T sums up the basic actions.",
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
          "vi": "Thực hành và vận dụng: vẽ hoa, cờ, con vật",
          "en": "Practice and application: flowers, flags, animals"
        },
        "slide": [
          19,
          24
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vẽ hình bằng hình cơ bản; vẽ cờ đúng tỉ lệ, màu.",
          "en": "Draw with basic shapes; draw flags with the right ratio and colours."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1: vẽ hoa; nhiệm vụ 2: vẽ cờ Việt Nam; bài tập; vẽ cờ các nước; cờ Thái Lan; vẽ con vật.",
          "en": "Task 1: a flower; Task 2: the Vietnamese flag; exercises; national flags; the Thai flag; animals."
        },
        "sanPham": {
          "vi": "Hình hoa, cờ Việt Nam; cờ một nước khác.",
          "en": "A flower, the Vietnamese flag; another country's flag."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 19–20), bài tập và vận dụng (slide 21–24).",
            "en": "T sets the tasks (slides 19–20), the exercises and the application (slides 21–24).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS vẽ trên máy; GV đi hỗ trợ.",
            "en": "Ss draw on their computers; T helps around the room.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS mô tả sản phẩm: “I drew …”.",
            "en": "Ss describe their work: “I drew …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV nhận xét sản phẩm, nhắc tôn trọng tỉ lệ và màu cờ.",
            "en": "T comments on the drawings and stresses correct flag ratios and colours.",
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
          25,
          27
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Đúng/Sai; ý chính và bài về nhà; Worksheet 12.",
          "en": "Matching, true/false; key points and homework; Worksheet 12."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 25–26), chiếu ý chính (slide 27).",
            "en": "T runs the games (slides 25–26) and shows the key points (slide 27).",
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
            "vi": "GV nhận xét, giao Worksheet 12, dặn chuẩn bị Bài 13.",
            "en": "T comments, sets Worksheet 12 and asks Ss to prepare Lesson 13.",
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
