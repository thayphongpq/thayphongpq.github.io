/* Bài giảng song ngữ – Tin học 10 – Bài 14. Làm việc với đối tượng đường và văn bản (Inkscape)
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự; video đã bỏ ngày 16/12/2026 để trang nhẹ, ảnh trên slide là khung hình của video).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Tên lệnh, công cụ Inkscape giữ đúng tên tiếng Anh trong phần mềm. */
window.BAI_GIANG = {
  ma: "tin10-bai14",
  pptx: "tin10-bai14/",
  tieuDe: { vi: "Bài 14. Làm việc với đối tượng đường và văn bản", en: "Lesson 14. Working with paths and text" },

  dich: {
    "BÀI 14:": "LESSON 14:",
    "LÀM VIỆC VỚI ĐỐI TƯỢNG ĐƯỜNG VÀ VĂN BẢN": "WORKING WITH PATHS AND TEXT",
    "MỤC TIÊU": "OBJECTIVES",
    "Tạo và định dạng văn bản trong Inkscape": "Create and format text in Inkscape",
    "Chuyển đổi từ đối tượng hình khối sang đối tượng đường": "Convert shape objects into paths",
    "Tạo và điều chỉnh các đối tượng dạng đường": "Create and edit path objects",
    "KHỞI ĐỘNG": "WARM-UP",
    "LÀM QUEN VỚI ĐỐI TƯỢNG DẠNG ĐƯỜNG 1": "GETTING TO KNOW PATH OBJECTS 1",
    "SỬ DỤNG CÔNG CỤ TINH CHỈNH ĐƯỜNG 2": "USING THE NODE TOOL TO EDIT PATHS 2",
    "ĐỐI TƯỢNG VĂN BẢN 3": "TEXT OBJECTS 3",
    "Đối tượng hình khối và đối tượng tự do dạng đường": "Shape objects and free-form path objects",
    "Đối tượng hình khối": "Shape objects",
    "Đối tượng được định nghĩa sẵn trong Inkscape và xác định bởi các tính chất toán học chặt chẽ.": "Objects that are predefined in Inkscape and set by strict mathematical properties.",
    "Khi điều chỉnh hình khối ta thu được hình khối mới với đặc trưng không đổi.": "When we adjust a shape, we get a new shape of the same kind.",
    "Đối tượng tự do dạng đường": "Free-form path objects",
    "Đối tượng do người dùng tạo ra, là tổ hợp của một hay nhiều đoạn thẳng hoặc cong nối lại với nhau.": "Objects made by the user: one or more straight or curved segments joined together.",
    "Khi điều chỉnh các đoạn, ta thu được các đối tượng mới với hình dạng khác nhau.": "When we adjust the segments, we get new objects with different shapes.",
    "Đối tượng dạng đường": "Path objects",
    "Điểm điều khiển": "Control point",
    "Điểm mút": "End point",
    "Điểm mút: điểm ở đầu đoạn thẳng hoặc đoạn cong, có hình thoi và dùng để điều chỉnh kích thước hay hướng của đoạn thẳng, đoạn cong.": "End point: a point at the end of a straight or curved segment, shown as a diamond; it changes the size or direction of the segment.",
    "Điểm điều khiển: có hình tròn và dùng để tạo độ cong.": "Control point: shown as a circle; it makes the curve.",
    "Đoạn thẳng": "Straight segment",
    "Đoạn cong": "Curved segment",
    "Công cụ vẽ đối tượng dạng đường": "Tools for drawing paths",
    "Công cụ vẽ hình dựa trên các điểm neo (node)": "Draws shapes from nodes (anchor points)",
    "Công cụ vẽ hình tự do": "Draws freehand lines",
    "Công cụ vẽ hình nghệ thuật": "Draws artistic (calligraphic) strokes",
    "Hoạt động 1. Quan sát hai hình chữ nhật ở Hình 14.1 và tìm ra điểm khác nhau giữa hai hình.": "Activity 1. Look at the two rectangles in Figure 14.1. Find the difference between them.",
    "Điểm khác nhau giữa 2 hình:": "The difference between the two shapes:",
    "Hình a): đối tượng hình khối, được tạo bằng công cụ vẽ hình chữ nhật.": "Shape a): a shape object, made with the Rectangle tool.",
    "Hình b): đối tượng tự do dạng đường, được tạo thành từ các đoạn thẳng và được vẽ bằng công cụ bút vẽ (Pen Tool).": "Shape b): a free-form path object, made of straight segments and drawn with the Pen tool.",
    "Để vẽ một hình chữ nhật góc tròn em nên dùng công cụ nào? Giải thích tại sao?": "Which tool should you use to draw a rectangle with rounded corners? Explain why.",
    "Để vẽ một hình chữ nhật góc tròn, em nên dùng công cụ vẽ hình chữ nhật trên hộp công cụ và thực hiện bo tròn các góc bằng cách điều chỉnh nút điều khiển góc bo.": "To draw a rectangle with rounded corners, use the Rectangle tool in the toolbox and round the corners by dragging the corner handle.",
    "Nên dùng công cụ tạo đối tượng hình khối vì:": "Use the shape tool because:",
    "Chính xác và nhanh chóng": "It is accurate and quick",
    "Không làm biến dạng hình gốc khi tinh chỉnh.": "It does not distort the original shape when you adjust it.",
    "Vẽ hình bằng công cụ Pen Tool": "Drawing with the Pen tool",
    "Điểm nối giữa các đoạn": "Points that join the segments",
    "Điểm neo": "Nodes (anchor points)",
    "Dùng để tạo nên các đường gấp khúc": "Used to make sharp, angled lines",
    "Điểm neo góc": "Corner node",
    "Dùng để tạo nên các đường cong": "Used to make smooth curves",
    "Điểm neo trơn": "Smooth node",
    "Điều chỉnh độ cong tại điểm neo trơn": "Adjusting the curve at a smooth node",
    "Đường chỉ hướng": "Handle line",
    "Điểm chỉ hướng": "Handle",
    "Thêm bớt điểm neo": "Insert / delete nodes",
    "Gộp tách điểm neo": "Join / break nodes",
    "Thêm bớt liên kết": "Add / delete segments",
    "Chuyển đổi loại điểm neo": "Change the node type",
    "Chuyển đối tượng hình khối thành đối tượng đường": "Convert a shape object to a path (Object to Path)",
    "Công cụ điều chỉnh điểm neo": "The Node tool",
    "Hình 14.7 có mấy đoạn cong? Xác định điểm neo trơn và neo góc của hình.": "How many curved segments are there in Figure 14.7? Find the smooth nodes and the corner nodes.",
    "Hình 14.7 có 2 đoạn cong.": "Figure 14.7 has 2 curved segments.",
    "Công cụ tạo đối tượng văn bản": "The Text tool",
    "Hướng chữ": "Text direction",
    "Phông chữ": "Font",
    "Kiểu chữ": "Font style",
    "Cỡ chữ": "Font size",
    "Màu chữ": "Text colour",
    "Các thuộc tính của đối tượng văn bản": "Properties of text objects",
    "Khoảng cách giữa các dòng": "Line spacing",
    "Căn chỉnh lề": "Alignment",
    "Khoảng cách giữa các kí tự": "Letter spacing",
    "Khoảng cách giữa các từ": "Word spacing",
    "Dịch cụm kí tự theo chiều ngang": "Move the selected characters horizontally",
    "Dịch cụm kí tự theo chiều thẳng đứng": "Move the selected characters vertically",
    "Quay cụm kí tự được chọn một góc (200)": "Rotate the selected characters by an angle (20°)",
    "TIẾT KIỆM Đ I Ệ N N Ư Ớ C": "SAVE E L E C T R I C I T Y A N D W A T E R",
    "TIẾT KIỆM ĐIỆN NƯỚC": "SAVE ELECTRICITY AND WATER",
    "TIẾT KIỆM": "SAVE",
    "ĐIỆN NƯỚC": "ELECTRICITY AND WATER",
    "Đặt văn bản theo khuôn dạng": "Put text on a path",
    "Bỏ đặt văn bản theo khuôn dạng": "Remove text from a path",
    "Hãy cho biết phát biểu nào sau đây là sai khi làm việc với đoạn văn bản trong Inkscape.": "Which statement about working with text in Inkscape is false?",
    "A. Trong một đoạn văn có nhiều chữ ta có thể tô mỗi chữ bằng một màu khác nhau.": "A. In a text with many letters, we can give each letter a different colour.",
    "B. Nếu đặt đoạn văn uốn lượn theo một đường, ta không thể thay đổi định dạng đó.": "B. If we put a text on a curved path, we cannot change that format.",
    "C. Trong một đoạn văn có nhiều chữ, ta có thể tuỳ chỉnh để mỗi chữ cao thấp khác nhau.": "C. In a text with many letters, we can move each letter up or down.",
    "D. Ta có thể đặt đoạn văn bản theo một khuôn dạng nhất định.": "D. We can put a text into a given shape.",
    "Đáp án: B": "Answer: B",
    "THỰC HÀNH": "PRACTICE",
    "Nhiệm vụ 1. Vẽ chiếc lá và tô màu cho chiếc lá (Hình 14.11)": "Task 1. Draw a leaf and colour it (Figure 14.11)",
    "Nhiệm vụ 2. Viết chữ theo khuôn dạng của hình (Hình 14.13)": "Task 2. Write text along the shape of a path (Figure 14.13)",
    "LUYỆN TẬP": "EXERCISES",
    "Hãy vẽ hình con chuột (Hình 14.15).": "Draw the mouse (Figure 14.15).",
    "Hãy vẽ chiếc lá và tô màu (Hình 14.16)": "Draw the leaf and colour it (Figure 14.16)",
    "Em hãy mở lại hình miếng dưa hấu đã vẽ ở bài trước và thêm chi tiết để được như Hình 14.17.": "Open the watermelon you drew in the last lesson and add details to make Figure 14.17.",
    "1. Vẽ hình con chuột (Hình 14.15)": "1. Draw the mouse (Figure 14.15)",
    "2. Vẽ chiếc lá và tô màu (Hình 14.16)": "2. Draw the leaf and colour it (Figure 14.16)",
    "3. Mở lại hình miếng dưa hấu và thêm chi tiết như Hình 14.17": "3. Open the watermelon again and add details like Figure 14.17",
    "VẬN DỤNG": "APPLICATION",
    "Em hãy sưu tầm các mẫu logo đơn giản và vẽ lại mẫu.": "Collect some simple logos and redraw them.",
    "Vẽ logo của hãng xe hơi BMW": "Redrawing the BMW car logo (for practice only)"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 14: working with paths and text in Inkscape.", "Hôm nay chúng ta học Bài 14: Làm việc với đối tượng đường và văn bản trong Inkscape."],
        ["We will draw our own curves and put text on them.", "Chúng ta sẽ tự vẽ đường cong và đặt chữ lên đó."]
      ],
      lenh: [
        ["Open your textbooks to page 75, please.", "Các em mở sách trang 75."],
        ["Start Inkscape on your computer.", "Các em khởi động Inkscape trên máy."]
      ],
      tu: [["path", "/pɑːθ/", "đường, đối tượng dạng đường"], ["text", "/tekst/", "văn bản, chữ"], ["curve", "/kɜːv/", "đường cong"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will create and edit paths, convert shapes into paths, and create and format text.", "Chúng ta sẽ tạo và chỉnh sửa đối tượng đường, chuyển hình khối thành đường, tạo và định dạng văn bản."]
      ],
      hoiGV: [
        ["In Lesson 13, how did we make a heart?", "Ở Bài 13, ta làm hình trái tim thế nào?", "Two circles and a square, then Path > Union (hai hình tròn và hình vuông, rồi Union)."],
        ["Who can read the second objective aloud?", "Em nào đọc to mục tiêu thứ hai?", "Convert shape objects into paths."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["convert", "/kənˈvɜːt/", "chuyển đổi"], ["format", "/ˈfɔːmæt/", "định dạng"], ["edit", "/ˈedɪt/", "chỉnh sửa"]],
      meo: "SGK (tr. 75) nêu 3 mục tiêu: biết các thao tác chỉnh sửa hình; vẽ, chỉnh sửa hình để được đường cong mong muốn; biết tạo và định dạng văn bản."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "PATH",
          hang: [
            { dap: "POLYGON", vt: 0, goiY: { vi: "Hình nhiều cạnh vẽ bằng công cụ Star and Polygon (đa giác).", en: "A shape with many straight sides, drawn with the Star and Polygon tool." } },
            { dap: "ARC", vt: 0, goiY: { vi: "Một phần của đường tròn (cung tròn) – dùng để vẽ logo ở Bài 13.", en: "A part of a circle. We used three of them to draw a logo in Lesson 13." } },
            { dap: "STAR", vt: 1, goiY: { vi: "Hình có Corners, Rounded, Spoke ratio (hình sao).", en: "A shape with the properties Corners, Rounded and Spoke ratio." } },
            { dap: "SHAPE", vt: 1, goiY: { vi: "Hình chữ nhật, hình tròn, hình sao là các đối tượng … (hình khối).", en: "Rectangles, circles and stars are … objects." } }
          ],
          loiKet: { vi: "PATH – đối tượng đường! Hôm nay ta tự vẽ đường bằng các điểm neo và đặt chữ lên đường.", en: "PATH! Today we draw our own paths with nodes and put text on them." }
        } }
      ],
      giang: [
        ["Let's play a game! There are four rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có bốn hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lesson 13.", "Các hàng ngang là các từ ở Bài 13."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "PATH (đường, đối tượng dạng đường)."]
      ],
      lenh: [["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["polygon", "/ˈpɒlɪɡən/", "đa giác"], ["arc", "/ɑːk/", "cung"]],
      meo: "Ôn Bài 13 và dẫn vào bài: từ khóa PATH. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm (+1 tiếng Việt, +2 tiếng Anh)."
    },

    /* ===== 3. Khởi động ===== */
    {
      ppt: 3, tieu: { vi: "Khởi động: chữ “I love you” và hình tròn", en: "Warm-up: “I love you” and a circle" },
      giang: [
        ["Look at the circle and the words “I love you”.", "Nhìn hình tròn và dòng chữ “I love you”."],
        ["Can we make the words go around the circle? In Word, it is not easy. In Inkscape, we can do it.", "Có thể làm dòng chữ chạy vòng quanh hình tròn không? Trong Word thì khó, còn Inkscape làm được."],
        ["The textbook also asks: how many points do we need to fix a straight line? A parabola? An ellipse?", "Sách cũng hỏi: cần ít nhất bao nhiêu điểm để xác định một đường thẳng? Đường parabol? Đường elip?"]
      ],
      hoiGV: [
        ["How many points do we need to fix a straight line?", "Cần mấy điểm để xác định một đường thẳng?", "Two points (hai điểm)."],
        ["Can a few points describe a curve?", "Vài điểm có mô tả được một đường cong không?", "Yes – a curve can be set by a few points; that is the idea of nodes (được, đó là ý tưởng của điểm neo)."]
      ],
      tu: [["straight line", "/streɪt laɪn/", "đường thẳng"], ["parabola", "/pəˈræbələ/", "đường parabol"], ["point", "/pɔɪnt/", "điểm"]],
      meo: "Khởi động SGK tr. 75: đường thẳng cần 2 điểm; parabol y = ax² + bx + c cần 3 điểm; elip có trục song song trục toạ độ cần 4 điểm (elip tổng quát 5 điểm). Ý chính: đường cong có thể xác định bởi một số ít điểm. Slide của thầy thêm ví dụ chữ đặt theo đường tròn (sẽ học ở mục 3)."
    },

    /* ===== 4. Ba nội dung ===== */
    {
      ppt: 4, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: getting to know path objects. Part two: using the Node tool. Part three: text objects.", "Phần 1: làm quen với đối tượng dạng đường. Phần 2: sử dụng công cụ tinh chỉnh đường. Phần 3: đối tượng văn bản."]
      ],
      tu: [["node", "/nəʊd/", "điểm neo"], ["Node tool", "/nəʊd tuːl/", "công cụ tinh chỉnh điểm (N)"]]
    },

    /* ===== 5. Hình khối ===== */
    {
      ppt: 5, tieu: { vi: "Đối tượng hình khối", en: "Shape objects" },
      giang: [
        ["Shape objects are predefined in Inkscape. They follow strict mathematical rules.", "Hình khối là đối tượng định nghĩa sẵn trong Inkscape, xác định bởi các tính chất toán học chặt chẽ."],
        ["When we adjust a rectangle, it is still a rectangle. We can only change things like the size or the rounded corners.", "Khi chỉnh một hình chữ nhật, nó vẫn là hình chữ nhật. Ta chỉ đổi được kích thước, độ bo góc…"]
      ],
      hoiGV: [["Can you make one side of a rectangle curved with the Rectangle tool?", "Dùng công cụ hình chữ nhật có làm cong một cạnh được không?", "No (không)."]],
      tu: [["predefined", "/ˌpriːdɪˈfaɪnd/", "định nghĩa sẵn"], ["mathematical", "/ˌmæθəˈmætɪkl/", "toán học"]],
      meo: "SGK tr. 75, Hình 14.2a, b. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 6. Đối tượng tự do dạng đường ===== */
    {
      ppt: 6, tieu: { vi: "Đối tượng tự do dạng đường", en: "Free-form path objects" },
      giang: [
        ["Path objects are made by the user. A path is one or more straight or curved segments joined together.", "Đối tượng dạng đường do người dùng tạo ra, gồm một hay nhiều đoạn thẳng hoặc cong nối với nhau."],
        ["We can adjust each segment separately, so we can make any shape.", "Ta chỉnh được từng đoạn độc lập, nên tạo được mọi hình dạng."]
      ],
      hoiGV: [["What is the difference between a shape object and a path object?", "Hình khối và đối tượng đường khác nhau thế nào?", "A shape keeps its kind; a path can be changed freely, segment by segment (hình khối giữ đặc trưng, đường chỉnh tự do từng đoạn)."]],
      tu: [["free-form", "/ˈfriː fɔːm/", "tự do"], ["segment", "/ˈseɡmənt/", "đoạn"], ["separately", "/ˈseprətli/", "riêng lẻ, độc lập"]],
      meo: "SGK tr. 75, Hình 14.2c, d. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 7. Điểm mút, điểm điều khiển ===== */
    {
      ppt: 7, tieu: { vi: "Đoạn cong: điểm mút và điểm điều khiển", en: "A curved segment: end points and control points" },
      giang: [
        ["A path is a chain of straight and curved segments.", "Đường là một chuỗi các đoạn thẳng và đoạn cong."],
        ["A curved segment has four points: two end points and two control points.", "Mỗi đoạn cong có bốn điểm: hai điểm mút và hai điểm điều khiển."],
        ["The end points are diamonds. The control points are circles; they make the curve.", "Điểm mút có hình thoi. Điểm điều khiển có hình tròn, dùng để tạo độ cong."]
      ],
      hoiGV: [
        ["How many points describe one curved segment?", "Một đoạn cong được biểu diễn bởi mấy điểm?", "Four: two end points and two control points (bốn điểm)."],
        ["Which point makes the curve?", "Điểm nào tạo độ cong?", "The control point (điểm điều khiển)."]
      ],
      tu: [["end point", "/end pɔɪnt/", "điểm mút"], ["control point", "/kənˈtrəʊl pɔɪnt/", "điểm điều khiển"], ["diamond", "/ˈdaɪəmənd/", "hình thoi"], ["tangent", "/ˈtændʒənt/", "tiếp tuyến"]],
      meo: "SGK tr. 75, Hình 14.3: mỗi điểm điều khiển cùng điểm mút tạo tiếp tuyến của đường cong tại điểm mút đó (mở rộng: đây là đường cong Bézier bậc ba – tên này không có trong SGK). Đã sửa trên trang web: “…của đoạn thẳng, đoạn con.” → “…đoạn cong.” (lỗi chính tả). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 8. Video điểm mút ===== */
    {
      ppt: 8, tieu: { vi: "Làm mẫu: kéo điểm mút và điểm điều khiển", en: "Demo: dragging end points and control points" },
      giang: [
        ["Watch me on the computer. See how the curve changes when we drag a control point.", "Xem thầy/cô làm mẫu trên máy. Chú ý đường cong thay đổi thế nào khi kéo điểm điều khiển."]
      ],
      hoiGV: [["What happens when you drag an end point?", "Kéo điểm mút thì sao?", "The size or direction of the segment changes (kích thước, hướng của đoạn thay đổi)."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Đã sửa trên trang web: “đoạn con” → “đoạn cong” (giống slide trước)."
    },

    /* ===== 9. Pen tool ===== */
    {
      ppt: 9, tieu: { vi: "Công cụ vẽ đường: Pen", en: "Path tools: the Pen tool" },
      giang: [
        ["The Pen tool, also called the Bezier tool, draws a path from nodes.", "Công cụ Pen (còn gọi là Bezier) vẽ đường dựa trên các điểm neo."],
        ["Click to put a node. Click and drag to make a curve. Press Enter or double-click to finish.", "Nháy chuột để đặt điểm neo. Nháy và kéo để tạo đường cong. Nhấn Enter hoặc nháy đúp để kết thúc."]
      ],
      hoiGV: [["How do you finish a path with the Pen tool?", "Kết thúc đường vẽ bằng Pen thế nào?", "Press Enter or double-click at the last node (nhấn Enter hoặc nháy đúp)."]],
      lenh: [["Select the Pen tool. The shortcut is B.", "Chọn công cụ Pen. Phím tắt là B."]],
      tu: [["Pen (Bezier) tool", "/pen ˈbeziə tuːl/", "công cụ bút vẽ đường"], ["click", "/klɪk/", "nháy chuột"], ["double-click", "/ˌdʌbl ˈklɪk/", "nháy đúp"]],
      meo: "Các bước vẽ đối tượng đường SGK tr. 76: chọn Pen → chọn kiểu đường trên thanh điều khiển thuộc tính → nháy đặt điểm neo → Enter hoặc nháy đúp để kết thúc. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 10. Pencil tool ===== */
    {
      ppt: 10, tieu: { vi: "Công cụ vẽ đường: Pencil", en: "Path tools: the Pencil tool" },
      giang: [["The Pencil tool draws freehand lines, like a real pencil. Inkscape adds the nodes for you.", "Công cụ Pencil vẽ tự do như bút chì thật; Inkscape tự thêm điểm neo."]],
      hoiGV: [["Which tool is better for a neat curve: Pen or Pencil?", "Muốn đường cong gọn gàng nên dùng Pen hay Pencil?", "Pen – we choose every node (Pen, vì ta tự đặt từng điểm neo)."]],
      tu: [["Pencil tool", "/ˈpensl tuːl/", "công cụ vẽ tự do (P)"], ["freehand", "/ˈfriːhænd/", "vẽ tay, tự do"]],
      meo: "Mở rộng (SGK chỉ dùng Pen). Phím tắt Pencil: P. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 11. Calligraphy tool ===== */
    {
      ppt: 11, tieu: { vi: "Công cụ vẽ đường: Calligraphy", en: "Path tools: the Calligraphy tool" },
      giang: [["The Calligraphy tool draws artistic strokes, like a brush pen.", "Công cụ Calligraphy vẽ nét nghệ thuật, như bút lông."]],
      hoiGV: [["Which tool would you use to write your name like a calligrapher?", "Muốn viết tên mình như thư pháp thì dùng công cụ nào?", "The Calligraphy tool."]],
      tu: [["calligraphy", "/kəˈlɪɡrəfi/", "thư pháp"], ["brush", "/brʌʃ/", "bút lông, cọ"], ["artistic", "/ɑːˈtɪstɪk/", "nghệ thuật"]],
      meo: "Mở rộng. Phím tắt Calligraphy: C. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 12. Hoạt động 1 ===== */
    {
      ppt: 12, tieu: { vi: "Hoạt động 1: so sánh hai hình chữ nhật", en: "Activity 1: compare two rectangles" },
      giang: [
        ["Look at the two rectangles. They look the same, but they are different objects.", "Nhìn hai hình chữ nhật. Trông giống nhau nhưng là hai loại đối tượng khác nhau."],
        ["Rectangle a is a shape object, made with the Rectangle tool. Rectangle b is a path object with four nodes.", "Hình a là hình khối, vẽ bằng công cụ hình chữ nhật. Hình b là đối tượng dạng đường có bốn điểm neo."]
      ],
      hoiGV: [
        ["Look at the handles. How are they different?", "Nhìn các nút điều khiển. Chúng khác nhau thế nào?", "a) has square and round handles; b) has a node at each corner (a có nút vuông và tròn; b có điểm neo ở bốn góc)."],
        ["Which one can you bend into any shape?", "Hình nào uốn thành hình bất kì được?", "b) – the path object (hình b)."]
      ],
      tu: [["handle", "/ˈhændl/", "nút điều khiển"], ["corner", "/ˈkɔːnə(r)/", "góc"], ["bend", "/bend/", "uốn cong"]],
      meo: "Hoạt động 1 SGK tr. 75 (Hình 14.1). Hình b có thể vẽ bằng Pen hoặc lấy từ hình chữ nhật bằng Path > Object to Path."
    },

    /* ===== 13. Câu hỏi hình chữ nhật góc tròn ===== */
    {
      ppt: 13, tieu: { vi: "Câu hỏi: vẽ hình chữ nhật góc tròn", en: "Question: a rectangle with rounded corners" },
      giang: [
        ["To draw a rectangle with rounded corners, use the Rectangle tool and drag the round corner handle.", "Để vẽ hình chữ nhật góc tròn, dùng công cụ hình chữ nhật và kéo nút bo góc."],
        ["It is quick and accurate, and all four corners are the same.", "Cách này nhanh, chính xác, bốn góc đều nhau."]
      ],
      hoiGV: [["Why is it hard to draw it with the Pen tool?", "Vì sao vẽ bằng Pen thì khó?", "It is hard to make four equal round corners (khó làm bốn góc tròn đều nhau)."]],
      tu: [["accurate", "/ˈækjərət/", "chính xác"], ["quick", "/kwɪk/", "nhanh"], ["distort", "/dɪˈstɔːt/", "làm biến dạng"]],
      meo: "Câu hỏi SGK tr. 76."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1: hình khối và đường", en: "Quick check 1: shapes and paths" },
      khoi: [
        { hoi: {
          cau: { vi: "Mỗi đoạn cong được biểu diễn bởi mấy điểm?", en: "How many points describe one curved segment?" },
          chon: [{ vi: "2", en: "2" }, { vi: "3", en: "3" }, { vi: "4", en: "4" }, { vi: "5", en: "5" }],
          dung: 2,
          giai: { vi: "Bốn điểm: hai điểm đầu mút và hai điểm điều khiển (SGK tr. 75).", en: "Four: two end points and two control points." }
        } },
        { hoi: {
          cau: { vi: "Kết thúc đường đang vẽ bằng công cụ Pen bằng cách:", en: "To finish a path with the Pen tool, you:" },
          chon: [{ vi: "Nhấn Esc hai lần", en: "Press Esc twice" }, { vi: "Nhấn Enter hoặc nháy đúp tại điểm neo cuối", en: "Press Enter or double-click at the last node" }, { vi: "Nhấn Ctrl + D", en: "Press Ctrl + D" }, { vi: "Nháy nút phải chuột", en: "Right-click" }],
          dung: 1,
          giai: { vi: "Nhấn Enter hoặc nháy đúp chuột tại vị trí neo cuối cùng (SGK tr. 76).", en: "Press Enter or double-click at the last node." }
        } },
        { hoi: {
          cau: { vi: "Đối tượng nào có thể chỉnh từng đoạn độc lập để tạo hình dạng bất kì?", en: "Which object lets you adjust each segment separately to make any shape?" },
          chon: [{ vi: "Hình khối", en: "A shape object" }, { vi: "Đối tượng dạng đường", en: "A path object" }],
          dung: 1,
          giai: { vi: "Đối tượng tự do dạng đường.", en: "A free-form path object." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 14. Chuyển sang phần 2 ===== */
    {
      ppt: 14, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: using the Node tool to edit paths.", "Bây giờ chúng ta chuyển sang phần 2: sử dụng công cụ tinh chỉnh đường."]]
    },

    /* ===== 15. Vẽ bằng Pen ===== */
    {
      ppt: 15, tieu: { vi: "Vẽ hình bằng công cụ Pen", en: "Drawing with the Pen tool" },
      giang: [
        ["Watch how to draw a heart with the Pen tool.", "Xem cách vẽ trái tim bằng công cụ Pen."],
        ["The first drawing is often not perfect. We fix it with the Node tool.", "Hình vẽ đầu tiên thường chưa đẹp. Ta sửa bằng công cụ tinh chỉnh điểm (Node tool)."]
      ],
      hoiGV: [["Activity 2: look at the heart. What is special about the marked points?", "Hoạt động 2: nhìn trái tim. Các điểm được đánh dấu có đặc điểm gì?", "At the top dip and the bottom tip the line turns sharply; at the sides it is smooth (chỗ lõm và mũi nhọn: gấp góc; hai bên: trơn)."]],
      tu: [["heart", "/hɑːt/", "trái tim"], ["perfect", "/ˈpɜːfɪkt/", "hoàn hảo"], ["fix", "/fɪks/", "sửa"]],
      meo: "Hoạt động 2 SGK tr. 76 (Hình 14.4). Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 16. Điểm neo ===== */
    {
      ppt: 16, tieu: { vi: "Điểm neo góc, điểm neo trơn, điểm chỉ hướng", en: "Corner nodes, smooth nodes and handles" },
      giang: [
        ["The points that join the segments are called nodes.", "Các điểm nối giữa các đoạn gọi là điểm neo."],
        ["A corner node makes a sharp, angled line. It is shown as a diamond.", "Điểm neo góc tạo đường gấp khúc, có hình thoi."],
        ["A smooth node makes a smooth curve. It is shown as a square or a circle.", "Điểm neo trơn tạo đường cong mượt, có hình vuông hoặc tròn."],
        ["At a smooth node, the two handle lines are always in one straight line. Drag a handle to change the curve.", "Ở điểm neo trơn, hai đường chỉ hướng luôn cùng phương. Kéo điểm chỉ hướng để đổi độ cong."]
      ],
      hoiGV: [
        ["What shape is a corner node?", "Điểm neo góc có hình gì?", "A diamond (hình thoi)."],
        ["How do you change the curve at a node?", "Đổi độ cong tại một điểm neo thế nào?", "Drag its handle (kéo điểm chỉ hướng)."]
      ],
      tu: [["corner node", "/ˈkɔːnə nəʊd/", "điểm neo góc"], ["smooth node", "/smuːð nəʊd/", "điểm neo trơn"], ["handle", "/ˈhændl/", "điểm chỉ hướng"], ["handle line", "/ˈhændl laɪn/", "đường chỉ hướng"]],
      meo: "SGK tr. 76–77, Hình 14.5. Trong Inkscape, điểm chỉ hướng gọi là handle (tay nắm)."
    },

    /* ===== 17. Video điểm neo ===== */
    {
      ppt: 17, tieu: { vi: "Làm mẫu: chỉnh điểm neo và điểm chỉ hướng", en: "Demo: editing nodes and handles" },
      giang: [["Watch me on the computer. Look at the handles when the node is smooth.", "Xem thầy/cô làm mẫu trên máy. Chú ý các điểm chỉ hướng khi điểm neo là neo trơn."]],
      lenh: [["Watch, then try it on your computer.", "Xem rồi thử trên máy."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 18. Công cụ điều chỉnh điểm neo ===== */
    {
      ppt: 18, tieu: { vi: "Thanh điều khiển của công cụ Node", en: "The Node tool controls" },
      giang: [
        ["This is the Node tool. Its shortcut is N. When we select it, the tool controls bar shows many buttons.", "Đây là công cụ tinh chỉnh điểm (Node tool), phím tắt N. Khi chọn nó, thanh điều khiển thuộc tính hiện nhiều nút."],
        ["We can insert or delete nodes, join or break nodes, and add or delete segments.", "Ta có thể thêm, bớt điểm neo; gộp, tách điểm neo; thêm, bỏ liên kết."],
        ["We can change a node to a corner node or a smooth node, and convert a shape object to a path.", "Ta có thể chuyển điểm neo thành neo góc hoặc neo trơn, và chuyển hình khối thành đối tượng đường."]
      ],
      hoiGV: [
        ["How do you add a node between two nodes?", "Thêm một điểm neo giữa hai điểm neo thế nào?", "Click the segment, then click Insert new nodes (nháy vào đoạn rồi chọn biểu tượng thêm điểm)."],
        ["What happens after you break a node?", "Tách điểm neo xong thì sao?", "It becomes two separate nodes with no segment between them (thành hai điểm rời nhau)."]
      ],
      tu: [["insert", "/ɪnˈsɜːt/", "thêm vào"], ["delete", "/dɪˈliːt/", "xoá"], ["join", "/dʒɔɪn/", "gộp, nối"], ["break", "/breɪk/", "tách"], ["Object to Path", "/ˈɒbdʒɪkt tə pɑːθ/", "chuyển đối tượng thành đường"]],
      meo: "SGK tr. 77, Hình 14.6. Tên nút trong Inkscape: Insert new nodes, Delete selected nodes, Join selected nodes, Break path at selected nodes, Join selected endnodes with a new segment, Delete segment between two non-endpoint nodes, Make selected nodes corner / smooth / symmetric / auto-smooth, Convert selected object to path (Path > Object to Path, Shift + Ctrl + C)."
    },

    /* ===== 19. Video ===== */
    {
      ppt: 19, tieu: { vi: "Làm mẫu: thêm, bớt, gộp, tách điểm neo", en: "Demo: insert, delete, join and break nodes" },
      giang: [["Watch me on the computer. Say the name of each button in English.", "Xem thầy/cô làm mẫu trên máy. Nói tên từng nút bằng tiếng Anh."]],
      hoiGV: [["Which button did you see?", "Em thấy nút nào được dùng?", "Insert, Delete, Join, Break…"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 20. Video ===== */
    {
      ppt: 20, tieu: { vi: "Làm mẫu: đổi loại điểm neo, chuyển hình khối thành đường", en: "Demo: node types and Object to Path" },
      giang: [["Watch how a corner node becomes a smooth node, and how a rectangle becomes a path.", "Xem neo góc thành neo trơn thế nào, và hình chữ nhật thành đối tượng đường thế nào."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: từ vựng công cụ Node ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Từ vựng: các nút của công cụ Node", en: "Vocabulary: Node tool buttons" },
      khoi: [
        { bang: {
          dau: [{ vi: "Tên trong Inkscape", en: "Name in Inkscape" }, { vi: "Nghĩa (theo SGK)", en: "What it does" }],
          hang: [
            [{ vi: "Insert new nodes", en: "Insert new nodes" }, { vi: "Thêm điểm neo", en: "adds nodes on a segment" }],
            [{ vi: "Delete selected nodes", en: "Delete selected nodes" }, { vi: "Bỏ điểm neo", en: "removes nodes" }],
            [{ vi: "Join selected nodes", en: "Join selected nodes" }, { vi: "Gộp điểm neo", en: "joins nodes into one" }],
            [{ vi: "Break path at selected nodes", en: "Break path at selected nodes" }, { vi: "Tách điểm neo", en: "splits a node into two" }],
            [{ vi: "Join selected endnodes with a new segment", en: "Join selected endnodes with a new segment" }, { vi: "Thêm liên kết", en: "adds a segment" }],
            [{ vi: "Delete segment between two non-endpoint nodes", en: "Delete segment between two non-endpoint nodes" }, { vi: "Bỏ liên kết", en: "removes a segment" }],
            [{ vi: "Make selected nodes corner", en: "Make selected nodes corner" }, { vi: "Chuyển thành neo góc", en: "makes corner nodes" }],
            [{ vi: "Make selected nodes smooth", en: "Make selected nodes smooth" }, { vi: "Chuyển thành neo trơn", en: "makes smooth nodes" }],
            [{ vi: "Path > Object to Path", en: "Path > Object to Path" }, { vi: "Chuyển hình khối thành đối tượng đường", en: "converts a shape into a path" }]
          ]
        } }
      ],
      giang: [
        ["Let's read the names of the buttons together.", "Chúng ta cùng đọc tên các nút."],
        ["Hover the mouse over a button in Inkscape to see its name.", "Di chuột lên một nút trong Inkscape để xem tên của nó."]
      ],
      hoiGV: [["Which button turns two nodes into one?", "Nút nào gộp hai điểm neo thành một?", "Join selected nodes."]],
      lenh: [["Repeat after me.", "Đọc theo thầy/cô."], ["Point to the button on your screen.", "Chỉ vào nút đó trên màn hình."]],
      tu: [["hover", "/ˈhɒvə(r)/", "di chuột lên"], ["button", "/ˈbʌtn/", "nút"], ["endnode", "/ˈendnəʊd/", "điểm neo đầu mút"]],
      meo: "Tên nút lấy theo chú thích (tooltip) của Inkscape 1.x; SGK chỉ in biểu tượng (Hình 14.6)."
    },

    /* ===== 21. Câu hỏi Hình 14.7 ===== */
    {
      ppt: 21, tieu: { vi: "Câu hỏi: đoạn cong, neo trơn, neo góc", en: "Question: segments, smooth and corner nodes" },
      giang: [
        ["Figure 14.7 has two curved segments.", "Hình 14.7 có hai đoạn cong."],
        ["The middle node is a smooth node – a square. The two end nodes are corner nodes – diamonds.", "Điểm giữa là neo trơn (hình vuông). Hai điểm ở hai đầu là neo góc (hình thoi)."]
      ],
      hoiGV: [
        ["How many curved segments are there?", "Có bao nhiêu đoạn cong?", "Two (2)."],
        ["How do you know the middle node is smooth?", "Sao biết điểm giữa là neo trơn?", "It is a square and its two handle lines are in one straight line (hình vuông, hai đường chỉ hướng thẳng hàng)."]
      ],
      tu: [["middle", "/ˈmɪdl/", "ở giữa"], ["square", "/skweə(r)/", "hình vuông"]],
      meo: "Câu hỏi SGK tr. 77."
    },

    /* ---- Thêm: làm theo hướng dẫn tiếng Anh – đường lượn sóng ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Làm theo hướng dẫn tiếng Anh: vẽ đường lượn sóng", en: "Follow the steps: draw a wave" },
      khoi: [
        { p: { vi: "Nghe thầy/cô đọc từng bước bằng tiếng Anh và làm theo trên máy.", en: "Listen to each step in English and do it on your computer." } },
        { ds: [
          { vi: "Chọn công cụ Pen (phím B).", en: "Select the Pen tool (press B)." },
          { vi: "Nháy chuột để đặt điểm neo thứ nhất, rồi điểm thứ hai, rồi điểm thứ ba.", en: "Click to place the first node, then the second node, then the third node." },
          { vi: "Nhấn Enter để kết thúc đường.", en: "Press Enter to finish the path." },
          { vi: "Chọn công cụ Node (phím N) và nháy vào đường.", en: "Select the Node tool (press N) and click the path." },
          { vi: "Nháy vào điểm neo ở giữa.", en: "Click the middle node." },
          { vi: "Nháy nút “Make selected nodes smooth” để chuyển thành neo trơn.", en: "Click “Make selected nodes smooth”." },
          { vi: "Kéo điểm chỉ hướng để đường cong mượt hơn.", en: "Drag a handle to make the curve smoother." },
          { vi: "Nháy vào giữa một đoạn, chọn “Insert new nodes” để thêm điểm neo.", en: "Click in the middle of a segment and click “Insert new nodes”." }
        ], so: true }
      ],
      giang: [["Listen and follow the steps. I will read each step twice.", "Nghe và làm theo. Thầy/cô đọc mỗi bước hai lần."]],
      hoiGV: [["Is your middle node a square or a diamond now?", "Điểm neo giữa của em bây giờ là hình vuông hay hình thoi?", "A square – it is smooth (hình vuông, neo trơn)."]],
      lenh: [["Listen and do.", "Nghe và làm."], ["Put your hand up when you finish.", "Làm xong thì giơ tay."]],
      tu: [["wave", "/weɪv/", "sóng, đường lượn sóng"], ["place", "/pleɪs/", "đặt"], ["smoother", "/ˈsmuːðə(r)/", "mượt hơn"]],
      meo: "Đây cũng là các Bước 1–3 của Nhiệm vụ 2 SGK (tr. 80). Học sinh yếu tiếng Anh: chuyển chế độ VI+EN."
    },

    /* ===== 22. Chuyển sang phần 3 ===== */
    {
      ppt: 22, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now let's move on to part three: text objects.", "Bây giờ chúng ta chuyển sang phần 3: đối tượng văn bản."]],
      hoiGV: [["Activity 3: look at the two logos in the book. Which one looks better? Why?", "Hoạt động 3: nhìn hai logo trong sách. Cách nào đẹp hơn? Vì sao?", "b) – the text goes around the logo (chữ uốn quanh logo, sinh động hơn)."]],
      meo: "Hoạt động 3 SGK tr. 78 (Hình 14.8): Word có WordArt uốn cong sẵn vài kiểu; Inkscape đặt chữ theo đường bất kì."
    },

    /* ===== 23. Công cụ văn bản ===== */
    {
      ppt: 23, tieu: { vi: "Công cụ văn bản (Text tool)", en: "The Text tool" },
      giang: [
        ["To add text, we choose the Text tool – the A icon – in the toolbox. Its shortcut is T.", "Để thêm văn bản, chọn công cụ văn bản (biểu tượng A) trên hộp công cụ, phím tắt T."],
        ["Click on the canvas and type. Inkscape can make titles, captions and more.", "Nháy vào vùng làm việc rồi gõ. Inkscape tạo được tiêu đề, chú thích…"]
      ],
      hoiGV: [["Which icon is the Text tool?", "Biểu tượng nào là công cụ văn bản?", "The letter A (chữ A)."]],
      lenh: [["Select the Text tool and type your name.", "Chọn công cụ văn bản và gõ tên em."]],
      tu: [["Text tool", "/tekst tuːl/", "công cụ văn bản (T)"], ["title", "/ˈtaɪtl/", "tiêu đề"], ["caption", "/ˈkæpʃn/", "chú thích"], ["type", "/taɪp/", "gõ"]],
      meo: "SGK tr. 78. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 24. Thuộc tính văn bản ===== */
    {
      ppt: 24, tieu: { vi: "Các thuộc tính của đối tượng văn bản", en: "Text properties" },
      giang: [
        ["We can change the font, the font style, the size, the colour, the line spacing and the alignment.", "Ta có thể đổi phông chữ, kiểu chữ, cỡ chữ, màu chữ, khoảng cách dòng và căn lề."],
        ["Text can be horizontal or vertical.", "Văn bản có thể nằm ngang hoặc dọc."],
        ["The first four boxes on the tool controls bar are the font, the style, the size and the line spacing.", "Bốn ô đầu trên thanh điều khiển thuộc tính là phông, kiểu, cỡ chữ và khoảng cách dòng."]
      ],
      hoiGV: [
        ["What font styles are there?", "Có những kiểu chữ nào?", "Normal, Italic, Bold, Bold Italic (thường, nghiêng, đậm, đậm nghiêng)."],
        ["How do you change the colour of the text?", "Đổi màu chữ thế nào?", "Select the text and click a colour in the palette (chọn chữ rồi nháy màu trên bảng màu)."]
      ],
      tu: [["font", "/fɒnt/", "phông chữ"], ["font size", "/fɒnt saɪz/", "cỡ chữ"], ["bold", "/bəʊld/", "đậm"], ["italic", "/ɪˈtælɪk/", "nghiêng"], ["alignment", "/əˈlaɪnmənt/", "căn lề"], ["line spacing", "/laɪn ˈspeɪsɪŋ/", "khoảng cách dòng"]],
      meo: "SGK tr. 78, Hình 14.9."
    },

    /* ===== 25. Tuỳ chỉnh từng cụm kí tự ===== */
    {
      ppt: 25, tieu: { vi: "Tuỳ chỉnh từng cụm kí tự", en: "Adjusting selected characters" },
      giang: [
        ["We can change only a part of the text. Select the text object and highlight the characters.", "Ta có thể chỉnh riêng một phần văn bản: chọn đối tượng văn bản và bôi đen các kí tự."],
        ["Then we change the letter spacing, the word spacing, move the characters horizontally or vertically, or rotate them.", "Rồi đổi khoảng cách kí tự, khoảng cách từ, dịch kí tự theo chiều ngang, chiều dọc hoặc xoay chúng."],
        ["In the example, “ĐIỆN, NƯỚC” is highlighted and each value is 20.", "Trong ví dụ, cụm “ĐIỆN, NƯỚC” được bôi đen và mỗi giá trị đặt là 20."]
      ],
      hoiGV: [
        ["How do you make one word lower than the others?", "Làm một từ thấp hơn các từ khác thế nào?", "Highlight it and change the vertical shift (bôi đen và đổi ô dịch theo chiều thẳng đứng)."],
        ["How do you remove all these changes?", "Bỏ hết các tuỳ chỉnh này thế nào?", "Text > Remove Manual Kerns."]
      ],
      tu: [["letter spacing", "/ˈletə ˈspeɪsɪŋ/", "khoảng cách kí tự"], ["word spacing", "/wɜːd ˈspeɪsɪŋ/", "khoảng cách từ"], ["horizontal", "/ˌhɒrɪˈzɒntl/", "ngang"], ["vertical", "/ˈvɜːtɪkl/", "thẳng đứng"], ["highlight", "/ˈhaɪlaɪt/", "bôi đen"]],
      meo: "SGK tr. 78–79, Hình 14.10 và bảng ví dụ. Bỏ các tuỳ chỉnh: Text > Remove Manual Kerns (SGK tr. 79). Trên slide “(20⁰)” – số 0 nhỏ là kí hiệu độ."
    },

    /* ===== 26. Put on Path ===== */
    {
      ppt: 26, tieu: { vi: "Đặt văn bản theo đường: Put on Path", en: "Put on Path" },
      giang: [
        ["To put text on a path, select the text and the path, then choose Text, Put on Path.", "Để đặt văn bản theo đường, chọn văn bản và đường rồi chọn Text > Put on Path."],
        ["The text follows the curve. To undo it, choose Text, Remove from Path.", "Chữ uốn theo đường cong. Muốn bỏ, chọn Text > Remove from Path."]
      ],
      hoiGV: [
        ["Which two objects must you select before Put on Path?", "Phải chọn hai đối tượng nào trước khi Put on Path?", "The text and the path (văn bản và đường)."],
        ["Can you put text on a circle?", "Đặt chữ theo hình tròn được không?", "Yes – like “I love you” at the start of the lesson (được)."]
      ],
      lenh: [["Hold Shift and click to select two objects.", "Giữ Shift và nháy để chọn hai đối tượng."]],
      tu: [["put on path", "/pʊt ɒn pɑːθ/", "đặt theo đường"], ["remove from path", "/rɪˈmuːv frəm pɑːθ/", "bỏ đặt theo đường"], ["follow", "/ˈfɒləʊ/", "đi theo"]],
      meo: "SGK tr. 79. Slide ghi “Đặt văn bản theo khuôn dạng” cho lệnh Put on Path, SGK gọi là “đặt văn bản theo đường” (đặt vào khuôn dạng – Flow into Frame – là lệnh khác). Bản dịch tiếng Anh ghi “Put text on a path”. Slide viết “Remove from path”, tên lệnh trong Inkscape là “Remove from Path” – chấp nhận được, không sửa."
    },

    /* ===== 27. Câu hỏi đúng/sai văn bản ===== */
    {
      ppt: 27, tieu: { vi: "Câu hỏi: phát biểu sai về văn bản", en: "Question: the false statement about text" },
      giang: [
        ["Which statement is false? The answer is B.", "Phát biểu nào sai? Đáp án B."],
        ["We can always change the format: Text, Remove from Path takes the text off the path.", "Ta luôn đổi được định dạng: Text > Remove from Path đưa chữ ra khỏi đường."]
      ],
      hoiGV: [["Why is B false?", "Vì sao B sai?", "We can use Text > Remove from Path and edit again (dùng Remove from Path rồi chỉnh lại được)."]],
      lenh: [["Raise your hand and choose A, B, C or D.", "Giơ tay và chọn A, B, C hoặc D."]],
      tu: [["statement", "/ˈsteɪtmənt/", "phát biểu"], ["false", "/fɔːls/", "sai"]],
      meo: "Câu hỏi SGK tr. 79."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Kiểm tra nhanh 2: điểm neo và văn bản", en: "Quick check 2: nodes and text" },
      khoi: [
        { hoi: {
          cau: { vi: "Điểm neo góc được thể hiện bởi hình gì?", en: "How is a corner node shown?" },
          chon: [{ vi: "Hình vuông", en: "A square" }, { vi: "Hình tròn", en: "A circle" }, { vi: "Hình thoi", en: "A diamond" }, { vi: "Hình tam giác", en: "A triangle" }],
          dung: 2,
          giai: { vi: "Neo góc: hình thoi; neo trơn: hình vuông hoặc hình tròn.", en: "Corner node: a diamond; smooth node: a square or a circle." }
        } },
        { hoi: {
          cau: { vi: "Lệnh nào chuyển hình chữ nhật thành đối tượng đường?", en: "Which command converts a rectangle into a path?" },
          chon: [{ vi: "Path > Union", en: "Path > Union" }, { vi: "Path > Object to Path", en: "Path > Object to Path" }, { vi: "Text > Put on Path", en: "Text > Put on Path" }, { vi: "Object > Fill and Stroke", en: "Object > Fill and Stroke" }],
          dung: 1,
          giai: { vi: "Path > Object to Path (SGK tr. 80).", en: "Path > Object to Path." }
        } },
        { hoi: {
          cau: { vi: "Muốn bỏ các tuỳ chỉnh khoảng cách, dịch, xoay kí tự đã đặt, em chọn:", en: "To remove the manual spacing, shifts and rotations of characters, you choose:" },
          chon: [{ vi: "Text > Remove from Path", en: "Text > Remove from Path" }, { vi: "Text > Remove Manual Kerns", en: "Text > Remove Manual Kerns" }, { vi: "Edit > Delete", en: "Edit > Delete" }, { vi: "Path > Break Apart", en: "Path > Break Apart" }],
          dung: 1,
          giai: { vi: "Text > Remove Manual Kerns (SGK tr. 79).", en: "Text > Remove Manual Kerns." }
        } }
      ],
      giang: [["Choose the correct answer.", "Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ---- Thêm: làm theo hướng dẫn – chữ quanh hình tròn ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Làm theo hướng dẫn tiếng Anh: chữ chạy quanh hình tròn", en: "Follow the steps: text around a circle" },
      khoi: [
        { ds: [
          { vi: "Vẽ một hình tròn bằng công cụ Circle (giữ Ctrl).", en: "Draw a circle with the Circle tool (hold Ctrl)." },
          { vi: "Chọn công cụ văn bản (T), nháy vào vùng làm việc và gõ “I love you”.", en: "Select the Text tool (T), click on the canvas and type “I love you”." },
          { vi: "Chọn công cụ chọn (S). Giữ Shift và nháy để chọn cả chữ và hình tròn.", en: "Select the Selector tool (S). Hold Shift and click to select the text and the circle." },
          { vi: "Chọn Text > Put on Path.", en: "Choose Text > Put on Path." },
          { vi: "Đổi cỡ chữ và màu chữ cho đẹp.", en: "Change the font size and the colour of the text." },
          { vi: "Thử Text > Remove from Path, rồi đặt lại.", en: "Try Text > Remove from Path, then put it back on the path." }
        ], so: true }
      ],
      giang: [["Now you can make the warm-up picture yourself!", "Bây giờ các em tự làm được hình ở phần khởi động!"]],
      hoiGV: [["Where does the text start on the circle?", "Chữ bắt đầu ở vị trí nào trên hình tròn?", "At the start node of the circle path (tại điểm đầu của đường tròn)."]],
      lenh: [["Show me your circle.", "Cho thầy/cô xem hình của em."], ["Well done!", "Làm tốt lắm!"]],
      tu: [["Selector tool", "/sɪˈlektə tuːl/", "công cụ chọn (S)"], ["put back", "/pʊt bæk/", "đặt lại"]],
      meo: "Nếu chữ nằm ngược hoặc ở trong vòng tròn: thử Path > Reverse rồi đặt lại (mở rộng)."
    },

    /* ===== 28. Nhiệm vụ 1 ===== */
    {
      ppt: 28, tieu: { vi: "Thực hành – Nhiệm vụ 1: vẽ chiếc lá", en: "Practice – Task 1: draw a leaf" },
      giang: [
        ["Task 1: draw a leaf. Start with a rectangle and choose Path, Object to Path.", "Nhiệm vụ 1: vẽ chiếc lá. Bắt đầu bằng hình chữ nhật, chọn Path > Object to Path."],
        ["Join the two top nodes into one: we get a triangle.", "Gộp hai điểm neo cạnh trên thành một: được hình tam giác."],
        ["Make the two bottom nodes smooth. Then add the stem with the Pen tool and colour the leaf.", "Chuyển hai điểm neo cạnh dưới thành neo trơn. Thêm cuống lá bằng Pen và tô màu."]
      ],
      hoiGV: [
        ["Which button joins the two top nodes?", "Nút nào gộp hai điểm neo trên?", "Join selected nodes (gộp điểm)."],
        ["Why must we use Object to Path first?", "Vì sao phải Object to Path trước?", "A rectangle shape has no nodes to edit (hình khối chữ nhật không có điểm neo để chỉnh)."]
      ],
      lenh: [["Start Task 1 now. You have eight minutes.", "Bắt đầu Nhiệm vụ 1. Các em có tám phút."]],
      tu: [["leaf", "/liːf/", "chiếc lá"], ["stem", "/stem/", "cuống"], ["triangle", "/ˈtraɪæŋɡl/", "tam giác"]],
      meo: "Nhiệm vụ 1 SGK tr. 79–80 (Hình 14.11, 14.12)."
    },

    /* ===== 29. Video nhiệm vụ 1 ===== */
    {
      ppt: 29, tieu: { vi: "Làm mẫu: vẽ chiếc lá", en: "Demo: drawing the leaf" },
      giang: [["Watch me first, then do it yourself.", "Xem thầy/cô làm mẫu trên máy rồi tự làm."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 30. Nhiệm vụ 2 ===== */
    {
      ppt: 30, tieu: { vi: "Thực hành – Nhiệm vụ 2: chữ theo đường cong", en: "Practice – Task 2: text on a curve" },
      giang: [
        ["Task 2: draw a curve with three nodes using the Pen tool. Make the middle node smooth.", "Nhiệm vụ 2: vẽ đường cong ba điểm neo bằng Pen, chuyển điểm giữa thành neo trơn."],
        ["Type “Chúc mừng năm mới!”, select the text and the curve, and choose Text, Put on Path.", "Gõ “Chúc mừng năm mới!”, chọn chữ và đường cong rồi chọn Text > Put on Path."],
        ["Colour the text, make the stroke of the curve no paint, and add the triangle flags.", "Tô màu chữ, đặt nét đường cong không màu, rồi thêm các lá cờ tam giác."]
      ],
      hoiGV: [
        ["How do you hide the curve but keep the text?", "Làm sao ẩn đường cong mà vẫn giữ chữ?", "Set the stroke of the curve to no paint (đặt màu vẽ của đường là không màu)."],
        ["How do you make the triangle flags?", "Làm các lá cờ tam giác thế nào?", "Like Task 1: rectangle, Object to Path, join two nodes; then duplicate and rotate (như nhiệm vụ 1)."]
      ],
      lenh: [["Start Task 2. Help your partner if they need it.", "Bắt đầu Nhiệm vụ 2. Giúp bạn nếu bạn cần."]],
      tu: [["flag", "/flæɡ/", "lá cờ"], ["Happy New Year", "/ˈhæpi njuː jɪə(r)/", "Chúc mừng năm mới"]],
      meo: "Nhiệm vụ 2 SGK tr. 80 (Hình 14.13, 14.14)."
    },

    /* ===== 31. Video nhiệm vụ 2 ===== */
    {
      ppt: 31, tieu: { vi: "Làm mẫu: chữ theo đường cong", en: "Demo: text on a curve" },
      giang: [["Watch how the text is put on the path.", "Xem chữ được đặt theo đường thế nào."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 32. Luyện tập ===== */
    {
      ppt: 32, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Exercise 1: draw a mouse. Exercise 2: draw a four-leaf clover and colour it.", "Bài 1: vẽ con chuột. Bài 2: vẽ chiếc lá bốn thuỳ và tô màu."],
        ["Exercise 3: open your watermelon from Lesson 13, add a bite and the words “Mùa hè đã đến!” with colourful letters.", "Bài 3: mở lại miếng dưa hấu ở Bài 13, thêm vết cắn và dòng chữ “Mùa hè đã đến!” nhiều màu."]
      ],
      hoiGV: [
        ["How can you make the bite in the watermelon?", "Tạo vết cắn trên miếng dưa thế nào?", "Path > Difference with a circle, or add nodes and drag them in (phép hiệu với hình tròn hoặc thêm điểm neo rồi kéo vào)."],
        ["How do you give each letter a different colour?", "Tô mỗi chữ một màu thế nào?", "Highlight each letter with the Text tool and click a colour (bôi đen từng chữ rồi nháy màu)."]
      ],
      lenh: [["Choose one exercise and do it.", "Chọn một bài và làm."]],
      tu: [["mouse", "/maʊs/", "con chuột"], ["bite", "/baɪt/", "vết cắn"], ["clover", "/ˈkləʊvə(r)/", "cỏ ba (bốn) lá"]],
      meo: "Luyện tập SGK tr. 81."
    },

    /* ===== 33–35. Video luyện tập ===== */
    {
      ppt: 33, tieu: { vi: "Làm mẫu: vẽ con chuột", en: "Demo: drawing the mouse" },
      giang: [["Watch how the mouse is drawn: the body is a leaf shape, the tail is a curve.", "Xem cách vẽ con chuột: thân giống chiếc lá, đuôi là đường cong."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },
    {
      ppt: 34, tieu: { vi: "Làm mẫu: vẽ chiếc lá bốn thuỳ", en: "Demo: drawing the four-leaf clover" },
      giang: [["Draw one heart-shaped part, then duplicate and rotate it.", "Vẽ một thuỳ hình tim, rồi nhân bản và xoay."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },
    {
      ppt: 35, tieu: { vi: "Làm mẫu: thêm chi tiết cho miếng dưa hấu", en: "Demo: adding details to the watermelon" },
      giang: [["Watch how the bite and the colourful text are added.", "Xem cách thêm vết cắn và dòng chữ nhiều màu."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 36. Vận dụng ===== */
    {
      ppt: 36, tieu: { vi: "Vận dụng: vẽ lại các logo đơn giản", en: "Application: redraw simple logos" },
      giang: [
        ["Application: collect some simple logos and redraw them in Inkscape.", "Vận dụng: sưu tầm các mẫu logo đơn giản và vẽ lại bằng Inkscape."],
        ["Use shapes, paths and text on a path.", "Dùng hình khối, đường và chữ theo đường."]
      ],
      hoiGV: [["Which logo will you redraw? Which tools will you use?", "Em sẽ vẽ lại logo nào? Dùng những công cụ nào?", "Free answer, e.g. the school logo: circles, text on a circle (tự do, ví dụ logo trường)."]],
      lenh: [["Do this at home and send me your file.", "Làm ở nhà và gửi tệp cho thầy/cô."]],
      tu: [["collect", "/kəˈlekt/", "sưu tầm"], ["logo", "/ˈləʊɡəʊ/", "biểu trưng"]],
      meo: "Vận dụng SGK tr. 81. Gợi ý logo trường, câu lạc bộ, hoặc logo Hình 14.8b."
    },

    /* ===== 37. Video logo ===== */
    {
      ppt: 37, tieu: { vi: "Làm mẫu: vẽ lại logo xe hơi", en: "Demo: redrawing a car logo" },
      giang: [
        ["Watch how a car logo is redrawn with circles, Path operations and text on a path.", "Xem cách vẽ lại logo hãng xe bằng hình tròn, phép ghép và chữ theo đường."],
        ["Remember: a brand logo is protected. We redraw it only to practise.", "Lưu ý: logo thương hiệu được bảo hộ. Ta vẽ lại chỉ để luyện tập."]
      ],
      hoiGV: [["Can you use this logo on your own product?", "Em có được dùng logo này cho sản phẩm của mình không?", "No – it belongs to the company (không, logo thuộc về công ty)."]],
      tu: [["brand", "/brænd/", "thương hiệu"], ["trademark", "/ˈtreɪdmɑːk/", "nhãn hiệu"], ["practise", "/ˈpræktɪs/", "luyện tập"]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Nên nhắc học sinh: logo thương hiệu (BMW…) là nhãn hiệu được bảo hộ, chỉ vẽ lại để luyện tập, không dùng cho sản phẩm riêng (liên hệ Bài 11 – bản quyền)."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "AI và thiết kế logo, chữ: dùng đúng cách", en: "AI for logos and lettering: use it wisely" },
      khoi: [
        { p: { vi: "Ví dụ câu lệnh (prompt) gửi trợ lí AI:", en: "Example prompt for an AI assistant:" } },
        { ma: "Suggest 3 simple logo ideas for our class \"10A1 Coders\".\nEach idea: shapes to use, 2-3 colours, and where\nto put the text (for example, text around a circle)." },
        { ds: [
          { vi: "AI gợi ý ý tưởng (hình, màu, bố cục chữ) rất nhanh; em tự vẽ bằng Pen, Node tool, Put on Path để hiểu và làm chủ sản phẩm.", en: "AI gives ideas (shapes, colours, text layout) quickly; you draw them yourself with the Pen tool, the Node tool and Put on Path." },
          { vi: "Có công cụ AI tạo ảnh vectơ (SVG); mở bằng Inkscape sẽ thấy rất nhiều điểm neo thừa – hãy dùng Node tool để sửa, bỏ điểm thừa.", en: "Some AI tools make vector (SVG) pictures; in Inkscape they often have too many nodes – use the Node tool to clean them up." },
          { vi: "Không dùng AI để sao chép logo của thương hiệu khác; ghi rõ khi có dùng AI.", en: "Do not use AI to copy other brands' logos; say when you used AI." },
          { vi: "Kiểm tra lại chữ tiếng Việt do AI tạo: AI hay viết sai dấu.", en: "Check Vietnamese text made by AI: AI often gets the accents wrong." }
        ] }
      ],
      giang: [
        ["AI can help you find ideas, but you design and draw the logo.", "AI giúp em tìm ý tưởng, nhưng em là người thiết kế và vẽ logo."],
        ["An AI vector often has too many nodes. You can fix it with the Node tool.", "Hình vectơ do AI tạo thường có quá nhiều điểm neo; em sửa được bằng Node tool."]
      ],
      hoiGV: [
        ["Why should you check Vietnamese text made by AI?", "Vì sao phải kiểm tra chữ tiếng Việt do AI tạo?", "AI often makes mistakes with accents (AI hay sai dấu)."],
        ["Which tool removes extra nodes?", "Công cụ nào bỏ điểm neo thừa?", "The Node tool – Delete selected nodes."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh gửi AI"], ["layout", "/ˈleɪaʊt/", "bố cục"], ["clean up", "/kliːn ʌp/", "làm gọn"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Không có Internet thì chỉ trình chiếu ví dụ và thảo luận."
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
            ["node", "điểm neo"],
            ["corner node", "điểm neo góc"],
            ["smooth node", "điểm neo trơn"],
            ["handle", "điểm chỉ hướng"],
            ["segment", "đoạn"],
            ["end point", "điểm mút"],
            ["font", "phông chữ"],
            ["letter spacing", "khoảng cách kí tự"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What is a smooth node?", "Neo trơn là gì?", "A node where the curve is smooth; its two handles are in one line (điểm mà đường cong mượt, hai điểm chỉ hướng thẳng hàng)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: ôn tập 2 – hộp quà bí mật ---- */
    {
      them: true, phut: 7,
      tieu: { vi: "Ôn tập: Hộp quà bí mật", en: "Review: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Phím tắt của công cụ Pen là gì?", en: "What is the shortcut for the Pen tool?" },
              chon: ["P", "B", "N", "T"], dung: 1,
              dap: { vi: "B (Bezier). P là Pencil, N là Node, T là Text.", en: "B (Bezier). P is Pencil, N is Node, T is Text." } },
            { cau: { vi: "Điểm neo trơn được thể hiện bởi hình gì?", en: "How is a smooth node shown?" },
              chon: ["Hình thoi / diamond", "Hình vuông hoặc tròn / square or circle"], dung: 1,
              dap: { vi: "Hình vuông hoặc hình tròn.", en: "A square or a circle." } },
            { cau: { vi: "Lệnh nào đặt văn bản theo một đường?", en: "Which command puts text on a path?" },
              chon: ["Text > Put on Path", "Path > Union", "Text > Remove Manual Kerns", "Path > Object to Path"], dung: 0,
              dap: { vi: "Text > Put on Path.", en: "Text > Put on Path." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Chọn công cụ Node và nháy vào điểm neo ở giữa.”", en: "Say in English: “Chọn công cụ Node và nháy vào điểm neo ở giữa.”" },
              dap: { vi: "“Select the Node tool and click the middle node.”", en: "“Select the Node tool and click the middle node.”" } },
            { cau: { vi: "Ở điểm neo trơn, hai đường chỉ hướng như thế nào?", en: "At a smooth node, how are the two handle lines?" },
              chon: ["Vuông góc / perpendicular", "Cùng phương (thẳng hàng) / in one straight line", "Không có / none"], dung: 1,
              dap: { vi: "Luôn cùng phương với nhau (SGK tr. 77).", en: "They are always in one straight line." } },
            { cau: { vi: "Vẽ chiếc lá: sau Object to Path, gộp hai điểm neo trên được hình gì?", en: "Drawing the leaf: after Object to Path, joining the two top nodes gives which shape?" },
              chon: ["Hình vuông / square", "Tam giác / triangle", "Hình tròn / circle"], dung: 1,
              dap: { vi: "Hình tam giác.", en: "A triangle." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Tách điểm neo (Break) xong, ta được gì?", en: "What do you get after breaking a node?" },
              chon: ["Hai điểm rời nhau / two separate nodes", "Một điểm neo góc / one corner node", "Một đoạn mới / a new segment"], dung: 0,
              dap: { vi: "Hai điểm rời nhau, không có đường nối ở giữa.", en: "Two separate nodes with no segment between them." } },
            { cau: { vi: "Đối tượng hình khối khác đối tượng đường ở điểm nào?", en: "How is a shape object different from a path object?" },
              dap: { vi: "Hình khối định nghĩa sẵn, chỉnh xong vẫn giữ đặc trưng; đường do người dùng tạo, chỉnh từng đoạn độc lập.", en: "A shape is predefined and keeps its kind; a path is made by the user and each segment can be changed separately." } },
            { cau: { vi: "Kể tên ba thuộc tính của văn bản bằng tiếng Anh.", en: "Name three text properties in English." },
              dap: { vi: "Font, font size, font style, colour, line spacing, alignment, letter spacing…", en: "Font, font size, font style, colour, line spacing, alignment, letter spacing…" } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Bây giờ là trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points. Answer in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have ten seconds to discuss with your team.", "Các em có mười giây để bàn với đội."], ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]],
      tu: [["box", "/bɒks/", "hộp"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Câu trắc nghiệm: bấm phương án học sinh chọn. Câu tự luận: nghe học sinh trả lời rồi bấm “💡 Đáp án”. Hết giờ thì dừng."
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
            { vi: "Đường cong thường được biểu diễn bởi một chuỗi các đoạn cong ghép với nhau.", en: "A curve is usually made of a chain of curved segments.", dung: true,
              giai: { vi: "Đúng (SGK tr. 76).", en: "True." } },
            { vi: "Điểm neo góc có hai đường chỉ hướng luôn cùng phương.", en: "A corner node always has two handle lines in one straight line.", dung: false,
              giai: { vi: "Sai. Đó là điểm neo trơn.", en: "False. That is a smooth node." } },
            { vi: "Có thể chỉnh trực tiếp điểm neo của hình chữ nhật mà không cần Object to Path.", en: "You can edit the nodes of a rectangle shape without Object to Path.", dung: false,
              giai: { vi: "Sai. Phải Path > Object to Path trước.", en: "False. Use Path > Object to Path first." } },
            { vi: "Mỗi kí tự trong văn bản có thể được chọn và tuỳ chỉnh riêng lẻ.", en: "Each character in a text can be selected and changed separately.", dung: true,
              giai: { vi: "Đúng (SGK tr. 78).", en: "True." } },
            { vi: "Đặt chữ theo đường rồi thì không bỏ ra được.", en: "Once text is on a path, you cannot take it off.", dung: false,
              giai: { vi: "Sai. Dùng Text > Remove from Path.", en: "False. Use Text > Remove from Path." } },
            { vi: "Để kết thúc đường đang vẽ bằng Pen, nhấn Enter.", en: "To finish a path with the Pen tool, press Enter.", dung: true,
              giai: { vi: "Đúng (hoặc nháy đúp tại điểm neo cuối).", en: "True (or double-click at the last node)." } },
            { vi: "Văn bản trong Inkscape chỉ có thể nằm ngang.", en: "Text in Inkscape can only be horizontal.", dung: false,
              giai: { vi: "Sai. Văn bản có thể nằm ngang hoặc dọc.", en: "False. Text can be horizontal or vertical." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", ""]],
      lenh: [["Thumbs up or thumbs down?", "Giơ ngón cái lên hay xuống?"], ["Ready? Show me!", "Sẵn sàng chưa? Giơ tay!"]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Với câu sai, hỏi học sinh sửa lại cho đúng. Tùy thời gian, chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Đường cong thường được biểu diễn bởi một chuỗi các đoạn cong ghép với nhau (vẽ bằng công cụ Pen, kết thúc bằng Enter hoặc nháy đúp).", en: "A curve is usually a chain of curved segments (drawn with the Pen tool; press Enter or double-click to finish)." },
          { vi: "Ta có thể tinh chỉnh đối tượng đường dựa vào điểm neo (neo góc, neo trơn) và các điểm, đường chỉ hướng; hình khối chuyển thành đường bằng Path > Object to Path.", en: "We edit a path with its nodes (corner, smooth) and handles; a shape becomes a path with Path > Object to Path." },
          { vi: "Văn bản được bổ sung có thể tuỳ chỉnh theo từng kí tự và có thể đặt theo đường (Text > Put on Path) hoặc vào một khuôn dạng.", en: "Text can be changed character by character, and it can be put on a path (Text > Put on Path) or into a shape." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: em muốn làm cho đỉnh nhọn của một đường cong trở nên mượt. Em làm gì?", en: "Exit ticket: you want a sharp point on a curve to become smooth. What do you do?" },
          chon: [{ vi: "Chọn điểm neo đó, bấm Make selected nodes smooth", en: "Select the node and click Make selected nodes smooth" }, { vi: "Chọn Path > Union", en: "Choose Path > Union" }, { vi: "Tăng Rounded", en: "Increase Rounded" }, { vi: "Chọn Text > Put on Path", en: "Choose Text > Put on Path" }],
          dung: 0,
          giai: { vi: "Chuyển điểm neo góc thành điểm neo trơn bằng công cụ Node.", en: "Change the corner node into a smooth node with the Node tool." }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng (vẽ lại một logo đơn giản) và đọc trước Bài 15.", en: "Homework: finish the exercises, redraw a simple logo, and read Lesson 15." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["What is the difference between a corner node and a smooth node?", "Neo góc và neo trơn khác nhau thế nào?", "A corner node makes a sharp turn; a smooth node makes a smooth curve (neo góc gấp khúc, neo trơn cong mượt)."]
      ],
      lenh: [["Save your file before you leave.", "Lưu tệp trước khi ra về."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 38. Cảm ơn ===== */
    {
      ppt: 38, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please turn off your computers and tidy up your desks.", "Các em tắt máy và sắp xếp bàn ghế gọn gàng."]]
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
              "path",
              "/pɑːθ/",
              "đường (đối tượng đường)"
            ],
            [
              "node",
              "/nəʊd/",
              "nút (điểm neo)"
            ],
            [
              "segment",
              "/ˈseɡmənt/",
              "đoạn (giữa hai nút)"
            ],
            [
              "control point",
              "/kənˈtrəʊl pɔɪnt/",
              "điểm điều khiển"
            ],
            [
              "handle",
              "/ˈhændl/",
              "tay nắm"
            ],
            [
              "corner node",
              "/ˈkɔːnə nəʊd/",
              "nút góc"
            ],
            [
              "smooth node",
              "/smuːð nəʊd/",
              "nút trơn"
            ],
            [
              "font",
              "/fɒnt/",
              "phông chữ"
            ],
            [
              "put on path",
              "/pʊt ɒn pɑːθ/",
              "đặt chữ theo đường"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "path",
        "/pɑːθ/",
        "đường (đối tượng đường)"
      ],
      [
        "node",
        "/nəʊd/",
        "nút (điểm neo)"
      ],
      [
        "segment",
        "/ˈseɡmənt/",
        "đoạn (giữa hai nút)"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: path.",
        "Các em nghe và nhắc lại: path."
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
    "thoiLuong": "3 tiết (135 phút) · theo phân phối chương trình của trường",
    "thietBi": {
      "gv": [
        {
          "vi": "Máy tính đã cài Inkscape, ti vi (hoặc máy chiếu); bài giảng song ngữ này.",
          "en": "A computer with Inkscape installed, TV (or projector); this bilingual slideshow."
        },
        {
          "vi": "Phòng máy cài Inkscape.",
          "en": "A computer room with Inkscape."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 14 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 14 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), tên nút công cụ Node bằng tiếng Anh, các slide “Follow the steps” và Worksheet 14. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên công cụ.",
        "en": "Level 2: the word list (slide 3), English Node-tool button names, the “Follow the steps” slides and Worksheet 14. Beginner classes: Level 1 – only the word list and the tool names."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "path",
          "am": "/pɑːθ/",
          "nghia": "đường (đối tượng đường)",
          "cau": "A path is made of nodes and segments."
        },
        {
          "tu": "node",
          "am": "/nəʊd/",
          "nghia": "nút (điểm neo)",
          "cau": "Drag a node to change the shape of the path."
        },
        {
          "tu": "segment",
          "am": "/ˈseɡmənt/",
          "nghia": "đoạn (giữa hai nút)",
          "cau": "A segment can be straight or curved."
        },
        {
          "tu": "control point",
          "am": "/kənˈtrəʊl pɔɪnt/",
          "nghia": "điểm điều khiển",
          "cau": "Drag the control point to bend the curve."
        },
        {
          "tu": "handle",
          "am": "/ˈhændl/",
          "nghia": "tay nắm",
          "cau": "A smooth node has two handles in a straight line."
        },
        {
          "tu": "corner node",
          "am": "/ˈkɔːnə nəʊd/",
          "nghia": "nút góc",
          "cau": "A corner node makes a sharp point."
        },
        {
          "tu": "smooth node",
          "am": "/smuːð nəʊd/",
          "nghia": "nút trơn",
          "cau": "A smooth node makes a soft curve."
        },
        {
          "tu": "font",
          "am": "/fɒnt/",
          "nghia": "phông chữ",
          "cau": "Choose a clear font for the title."
        },
        {
          "tu": "put on path",
          "am": "/pʊt ɒn pɑːθ/",
          "nghia": "đặt chữ theo đường",
          "cau": "Use Text > Put on Path to write around a circle."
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
              "Choose the Pen tool and click to add nodes.",
              "Double-click to finish the path."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả nút",
              "en": "Describing nodes"
            },
            "mau": [
              "This is a corner node, so the point is sharp.",
              "Drag the handle to make the curve smoother."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh",
              "en": "Comparing"
            },
            "mau": [
              "A shape object is accurate, but a path is easier to bend.",
              "The Pencil tool is quicker but less accurate than the Pen tool."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả sản phẩm",
              "en": "Describing your work"
            },
            "mau": [
              "I drew the leaf with the Pen tool.",
              "I put the text on a curved path."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc tên nút công cụ Node, làm theo các bước vẽ sóng, đặt chữ quanh hình tròn và mô tả sản phẩm (lá, chuột, cỏ bốn lá, logo).",
          "en": "Students use English when they read the Node-tool button names, follow the steps to draw a wave and put text around a circle, and describe their work (leaf, mouse, clover, logo)."
        }
      },
      "c4": {
        "content": {
          "vi": "Đối tượng hình và đối tượng đường; nút, đoạn, điểm điều khiển; công cụ Pen, Pencil, Calligraphy, Node; chuyển hình thành đường; công cụ Text, định dạng chữ, đặt chữ theo đường.",
          "en": "Shape and path objects; nodes, segments, control points; Pen, Pencil, Calligraphy and Node tools; Object to Path; the Text tool, text formatting, Put on Path."
        },
        "communication": {
          "vi": "Hướng dẫn thao tác, mô tả nút, so sánh, mô tả sản phẩm.",
          "en": "Give instructions, describe nodes, compare, describe work."
        },
        "cognition": {
          "vi": "Phân tích đường cong thành nút và đoạn; chọn loại nút phù hợp.",
          "en": "Break curves into nodes and segments; choose suitable node types."
        },
        "culture": {
          "vi": "Vẽ lại logo để luyện tập, không dùng logo thương hiệu cho mục đích khác; dùng AI có trách nhiệm.",
          "en": "Redraw logos only for practice, not for other uses; use AI responsibly."
        }
      },
      "phieu": {
        "tomTat": [
          "Shape objects are defined by properties; path objects are free-form lines made of nodes and segments.",
          "A curved segment has end points (nodes) and control points (handles). Corner nodes make sharp points; smooth nodes make soft curves.",
          "Path tools: the Pen (Bezier) tool for accurate paths, the Pencil tool for freehand lines, the Calligraphy tool for brush strokes. The Node tool edits nodes: insert, delete, join, break, change type; Object to Path turns a shape into a path.",
          "The Text tool adds text; set font, size, style, alignment, line and letter spacing.",
          "Text > Put on Path makes text follow a path; Remove from Path puts it back."
        ],
        "viDu": {
          "de": "Write “HAPPY NEW YEAR” around a circle.",
          "buoc": [
            "Step 1 – Draw a circle and type the text with the Text tool.",
            "Step 2 – Select both the text and the circle with the Selector tool (Shift-click).",
            "Step 3 – Choose Text > Put on Path; then hide or remove the circle's stroke."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which tool do you use to change nodes on a path?",
            "chon": [
              "Text tool",
              "Node tool",
              "Pencil tool",
              "Rectangle tool"
            ],
            "dung": 1,
            "dap": "B. Node tool."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "node",
                "nút"
              ],
              [
                "segment",
                "đoạn"
              ],
              [
                "handle",
                "tay nắm"
              ],
              [
                "font",
                "phông chữ"
              ]
            ],
            "dap": "1 – nút; 2 – đoạn; 3 – tay nắm; 4 – phông chữ."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "A corner node makes a sharp point.",
                "dung": true
              },
              {
                "en": "You cannot change the nodes of a rectangle, even after Object to Path.",
                "dung": false
              },
              {
                "en": "Double-click to finish a path with the Pen tool.",
                "dung": true
              },
              {
                "en": "Text on a path cannot be removed from the path.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: Use Path > Object to ______ to edit a shape's nodes. Use Text > Put on ______ to make text follow a curve.",
            "dap": "Path; Path."
          },
          {
            "loai": "giaiThich",
            "de": "How would you draw a leaf with the Pen tool? Write two English sentences.",
            "dap": "Example: I would click three nodes to make a triangle and double-click to finish. Then I would use the Node tool to make two nodes smooth and drag the handles to bend the edges."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 14 (Làm việc với đối tượng đường và văn bản)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Phân biệt đối tượng hình và đối tượng đường.",
            "en": "Tells shape objects and path objects apart."
          },
          {
            "vi": "Vẽ và chỉnh sửa đường bằng Pen và Node (thêm, xoá, nối, tách, đổi loại nút).",
            "en": "Draws and edits paths with the Pen and Node tools (insert, delete, join, break, change node type)."
          },
          {
            "vi": "Thêm, định dạng chữ và đặt chữ theo đường.",
            "en": "Adds and formats text and puts text on a path."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: path, node, segment, handle, corner / smooth node, font.",
            "en": "Uses the key words correctly: path, node, segment, handle, corner / smooth node, font."
          },
          {
            "vi": "Mô tả cách vẽ bằng hai câu tiếng Anh.",
            "en": "Describes how they drew in two English sentences."
          }
        ],
        "exit": [
          {
            "vi": "Viết một điểm khác nhau giữa nút góc và nút trơn.",
            "en": "Write one difference between a corner node and a smooth node."
          },
          {
            "vi": "Kể tên lệnh dùng để viết chữ quanh hình tròn.",
            "en": "Name the command for writing text around a circle."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, “I love you” và hình tròn",
          "en": "Warm-up: objectives, key words, crossword, “I love you” and a circle"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; thấy chữ đi theo đường cong.",
          "en": "Know the objectives; meet the key words; see text that follows a curve."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; hình khởi động; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; the warm-up picture; the outline."
        },
        "sanPham": {
          "vi": "HS dự đoán cách vẽ hình khởi động.",
          "en": "Ss guess how the warm-up picture was made."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4), hình khởi động (slide 5).",
            "en": "T introduces the objectives, models the words (slides 1–3), runs the crossword (slide 4) and shows the warm-up picture (slide 5).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS giải ô chữ; quan sát, dự đoán.",
            "en": "Ss solve the crossword, observe and guess.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nêu dự đoán.",
            "en": "Ss share their guesses.",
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
          "vi": "Hình thành kiến thức 1: đối tượng hình và đối tượng đường",
          "en": "New knowledge 1: shape objects and path objects"
        },
        "slide": [
          7,
          16
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Phân biệt đối tượng hình, đường; biết nút, đoạn, điểm điều khiển; dùng Pen, Pencil, Calligraphy.",
          "en": "Tell shapes and paths apart; know nodes, segments and control points; use the Pen, Pencil and Calligraphy tools."
        },
        "noiDung": {
          "vi": "Đối tượng hình; đối tượng đường; đoạn cong; làm mẫu kéo điểm; ba công cụ vẽ đường; Hoạt động 1; câu hỏi; câu hỏi nhanh 1.",
          "en": "Shape objects; path objects; curved segments; dragging demo; three path tools; Activity 1; question; Quick check 1."
        },
        "sanPham": {
          "vi": "Đường vẽ thử bằng ba công cụ.",
          "en": "Test paths drawn with the three tools."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 7–13), giao Hoạt động 1 (slide 14).",
            "en": "T presents and demonstrates (slides 7–13) and sets Activity 1 (slide 14).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thử ba công cụ; so sánh hai hình chữ nhật.",
            "en": "Ss try the three tools and compare two rectangles.",
            "noi": [
              [
                "Click to add a node; double-click to finish.",
                "Nhấp để thêm nút; nhấp đúp để kết thúc."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời câu hỏi (slide 15), câu hỏi nhanh 1 (slide 16).",
            "en": "Ss answer the question (slide 15) and Quick check 1 (slide 16).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: hình chính xác, đường dễ uốn.",
            "en": "T concludes: shapes are accurate, paths are easy to bend.",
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
          "vi": "Hình thành kiến thức 2: chỉnh sửa nút",
          "en": "New knowledge 2: editing nodes"
        },
        "slide": [
          17,
          26
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Vẽ bằng Pen; chỉnh nút góc, nút trơn, tay nắm; thêm, xoá, nối, tách nút; Object to Path.",
          "en": "Draw with the Pen tool; edit corner and smooth nodes and handles; insert, delete, join and break nodes; Object to Path."
        },
        "noiDung": {
          "vi": "Vẽ bằng Pen; nút và tay nắm; thanh điều khiển Node; làm mẫu; từ vựng nút; câu hỏi; làm theo các bước vẽ sóng.",
          "en": "Drawing with the Pen; nodes and handles; Node tool controls; demos; Node-button vocabulary; question; follow the steps to draw a wave."
        },
        "sanPham": {
          "vi": "Hình trái tim, đường sóng.",
          "en": "A heart and a wave."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 18–23).",
            "en": "T demonstrates (slides 18–23).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS đọc tên nút (slide 24), vẽ sóng theo các bước (slide 26).",
            "en": "Ss read the button names (slide 24) and draw a wave (slide 26).",
            "noi": [
              [
                "Hover over a button to see its name.",
                "Rê chuột lên nút để xem tên."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời câu hỏi (slide 25).",
            "en": "Ss answer the question (slide 25).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt các thao tác nút.",
            "en": "T sums up the node actions.",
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
          "vi": "Hình thành kiến thức 3: văn bản",
          "en": "New knowledge 3: text"
        },
        "slide": [
          27,
          34
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Thêm, định dạng chữ; đặt chữ theo đường.",
          "en": "Add and format text; put text on a path."
        },
        "noiDung": {
          "vi": "Công cụ Text; thuộc tính chữ; chỉnh kí tự; Put on Path; câu hỏi; câu hỏi nhanh 2; làm theo các bước chữ quanh hình tròn.",
          "en": "The Text tool; text properties; adjusting characters; Put on Path; question; Quick check 2; follow the steps for text around a circle."
        },
        "sanPham": {
          "vi": "Chữ quanh hình tròn.",
          "en": "Text around a circle."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 28–31).",
            "en": "T demonstrates (slides 28–31).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm theo các bước (slide 34).",
            "en": "Ss follow the steps (slide 34).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời câu hỏi (slide 32), câu hỏi nhanh 2 (slide 33).",
            "en": "Ss answer the question (slide 32) and Quick check 2 (slide 33).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: Text > Put on Path.",
            "en": "T concludes: Text > Put on Path.",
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
          "vi": "Thực hành và vận dụng: lá, chữ trên đường cong, chuột, cỏ bốn lá, logo",
          "en": "Practice and application: leaf, text on a curve, mouse, clover, logos"
        },
        "slide": [
          35,
          45
        ],
        "tiet": 3,
        "mucTieu": {
          "vi": "Vận dụng đường và chữ để vẽ sản phẩm.",
          "en": "Apply paths and text to draw."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–2 và làm mẫu; bài tập chuột, cỏ, dưa hấu; vẽ lại logo; AI cho logo và chữ.",
          "en": "Tasks 1–2 with demos; exercises: mouse, clover, watermelon; redrawing logos; AI for logos and lettering."
        },
        "sanPham": {
          "vi": "Lá, chữ trên đường cong, chuột, cỏ bốn lá, một logo vẽ lại.",
          "en": "A leaf, text on a curve, a mouse, a clover, a redrawn logo."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 35, 37), bài tập (slide 39), vận dụng (slide 43).",
            "en": "T sets the tasks (slides 35, 37), exercises (slide 39) and application (slide 43).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS vẽ; xem làm mẫu sau khi thử.",
            "en": "Ss draw and watch the demos after trying.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS mô tả sản phẩm.",
            "en": "Ss describe their work.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc logo thương hiệu chỉ để luyện tập, dùng AI có trách nhiệm (slide 45).",
            "en": "T concludes; brand logos are for practice only; use AI responsibly (slide 45).",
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
          46,
          50
        ],
        "tiet": 3,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 14; chuẩn bị Bài 15.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 14; preparing Lesson 15."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 46–48), chiếu tổng kết (slide 49).",
            "en": "T runs the games (slides 46–48) and shows the summary (slide 49).",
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
            "vi": "GV nhận xét, giao Worksheet 14, dặn chuẩn bị Bài 15 (slide 50).",
            "en": "T comments, sets Worksheet 14 and asks Ss to prepare Lesson 15 (slide 50).",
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
