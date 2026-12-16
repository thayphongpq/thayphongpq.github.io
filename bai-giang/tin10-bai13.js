/* Bài giảng song ngữ – Tin học 10 – Bài 13. Bổ sung các đối tượng đồ hoạ (Inkscape)
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự; video đã bỏ ngày 16/12/2026 để trang nhẹ, ảnh trên slide là khung hình của video).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Tên lệnh, công cụ Inkscape giữ đúng tên tiếng Anh trong phần mềm. */
window.BAI_GIANG = {
  ma: "tin10-bai13",
  pptx: "tin10-bai13/",
  tieuDe: { vi: "Bài 13. Bổ sung các đối tượng đồ hoạ", en: "Lesson 13. Adding more graphic objects" },

  dich: {
    "BÀI 13:": "LESSON 13:",
    "BỔ SUNG CÁC ĐỐI TƯỢNG ĐỒ HỌA": "ADDING MORE GRAPHIC OBJECTS",
    "MỤC TIÊU": "OBJECTIVES",
    "Ghép hai hay nhiều đối tượng đồ họa": "Combine two or more graphic objects",
    "Tô màu cho các đối tượng đồ họa": "Colour graphic objects",
    "Tạo và điều chỉnh các đối tượng hình khối": "Create and adjust shape objects",
    "KHỞI ĐỘNG": "WARM-UP",
    "CÁC ĐỐI TƯỢNG HÌNH KHỐI 1": "SHAPE OBJECTS 1",
    "THIẾT LẬP MÀU TÔ, MÀU VẼ VÀ TÔ MÀU CHO ĐỐI TƯỢNG 2": "SETTING FILL AND STROKE COLOURS FOR OBJECTS 2",
    "CÁC PHÉP GHÉP ĐỐI TƯỢNG ĐỒ HỌA 3": "COMBINING GRAPHIC OBJECTS (PATH OPERATIONS) 3",
    "Hình vuông, hình chữ nhật": "Squares and rectangles",
    "Công cụ": "Tool",
    "Thuộc tính": "Properties",
    "W, H: chiều rộng, chiều dài": "W, H: width, height",
    "Rx, Ry: bán kính của góc bo": "Rx, Ry: radii of the rounded corners",
    "Hình tròn, hình elip": "Circles and ellipses",
    "Rx, Ry: bán kính": "Rx, Ry: radii",
    "Start, End: điểm đầu và điểm cuối của góc": "Start, End: the start and end angles",
    "Hình đa giác, hình sao": "Polygons and stars",
    "Corners: số đỉnh hoặc cánh": "Corners: the number of corners or points",
    "Rounded: độ cong của đỉnh": "Rounded: how round the corners are",
    "Spoke Ratio: tỉ lệ bán kính từ tâm đến góc trong và từ tâm đến đỉnh": "Spoke ratio: the ratio of the inner radius (centre to inner corner) to the outer radius (centre to tip)",
    "Randomized: tham số làm méo hình ngẫu nhiên": "Randomized: distorts the shape randomly",
    "Hình xoắn ốc": "Spirals",
    "Turns: số vòng xoắn": "Turns: the number of turns",
    "Divergence: khoảng cách giữa các vòng xoắn.": "Divergence: how the space between the turns changes.",
    "Inner Radius: bán kính trong": "Inner radius: the inner radius",
    "Hình 3D": "3D boxes",
    "Angle X: trục X": "Angle X: the angle of the X axis",
    "Angle Y: trục Y": "Angle Y: the angle of the Y axis",
    "Angle Z: trục Z": "Angle Z: the angle of the Z axis",
    "||: nút chuyển đổi từ trục song song sang hội tụ hoặc ngược lại": "||: switches the axis lines between parallel and converging",
    "Hoạt động 1. Các hình sau được vẽ từ một công cụ có sẵn của Inkscape. Theo em đó là công cụ nào? Thảo luận để tìm được cách vẽ các hình đó.": "Activity 1. These shapes are drawn with one built-in Inkscape tool. Which tool is it? Discuss how to draw them.",
    "Công cụ để vẽ các hình này là công cụ vẽ đa giác và hình sao. Để vẽ được các hình này cần thay đổi các thuộc tính Rounded và Spoke ratio cho phù hợp.": "They are drawn with the Star and Polygon tool. To draw them, change the Rounded and Spoke ratio properties.",
    "Nếu trên hình vẽ có sẵn một hình sao 5 cánh nhọn, em cần thay đổi tham số nào để các đỉnh ngôi sao trở nên cong?": "There is a five-pointed star with sharp points. Which property must you change to make its points round?",
    "Cần thay đổi tham số Rounded để tạo độ cong tại các đỉnh của hình.": "Change the Rounded property to make the points curved.",
    "Màu tô và màu vẽ": "Fill colour and stroke colour",
    "Màu tô (Fill)": "Fill colour (Fill)",
    "Màu vẽ (Stroke)": "Stroke colour (Stroke)",
    "Công cụ tô màu": "The colouring tool",
    "Fill: thiết lập màu tô": "Fill: sets the fill colour",
    "Stroke paint: thiết lập màu vẽ": "Stroke paint: sets the stroke colour",
    "Stroke style: thiết lập kiểu nét vẽ": "Stroke style: sets the stroke style",
    "Các kiểu tô màu": "Paint types",
    "Không màu": "No paint",
    "Màu đồng nhất": "Flat colour",
    "Màu chuyển một hướng": "Linear gradient",
    "Màu chuyển từ tâm": "Radial gradient",
    "Màu chuyển tự do": "Mesh gradient",
    "Hoa văn": "Pattern",
    "Hủy thiết lập màu": "Unset paint",
    "Cách phối màu": "Colour models",
    "Cách chuyển màu": "Editing a gradient",
    "Orientation: hướng chuyển màu (dọc, ngang, chéo)": "Orientation: the direction of the gradient (vertical, horizontal, diagonal)",
    "Stop: điểm dừng màu": "Stop: a colour stop",
    "Stop Offset: vị trí điểm dừng": "Stop offset: the position of the stop",
    "Repeat: xử lý khi hết dải màu (lặp lại, kéo dài, …)": "Repeat: what happens after the end of the gradient (repeat, extend, …)",
    "Các kiểu nét vẽ": "Stroke styles",
    "Width: độ dày mỏng của nét vẽ": "Width: the thickness of the stroke",
    "Dash: kiểu nét vẽ": "Dash: the dash pattern",
    "Markers: điểm đánh dấu": "Markers: arrowheads and other end marks",
    "Join: kiểu góc nối": "Join: the shape of the corners",
    "Cap: kiểu đầu mút": "Cap: the shape of the line ends",
    "Order: thứ tự hiển thị": "Order: the paint order (fill, stroke, markers)",
    "Các công cụ khác": "Other tools",
    "Công cụ sao chép màu": "Dropper (copies a colour)",
    "Công cụ làm mờ": "Blur",
    "Độ trong suốt (đậm nhạt)": "Opacity (how see-through)",
    "Hoạt động 2. Quan sát các hình sau và nhận xét các hình có điểm gì khác nhau:": "Activity 2. Look at the shapes below. How are they different?",
    "Các hình có các kiểu tô màu khác nhau:": "The shapes have different paint types:",
    "Hình 1: không màu": "Shape 1: no paint",
    "Hình 2: màu đồng nhất": "Shape 2: flat colour",
    "Hình 3: màu chuyển một hướng": "Shape 3: linear gradient",
    "Hình 4: màu chuyển từ tâm": "Shape 4: radial gradient",
    "Hình 5: màu chuyển tự do": "Shape 5: mesh gradient",
    "1. Để xác định đường viền của đối tượng dạng nét đứt, em cần chọn trang nào trong hộp thoại Fill and Stroke?": "1. To make the outline of an object a dashed line, which tab of the Fill and Stroke dialog do you choose?",
    "A. Fill. B. Stroke paint C. Stroke Style D. Cả A và B": "A. Fill. B. Stroke paint C. Stroke style D. Both A and B",
    "2. Để chỉnh thông số của màu chuyển, em cần chọn biểu tượng nào?": "2. To edit a gradient, which icon do you choose?",
    "Đáp án: C": "Answer: C",
    "Đáp án: B": "Answer: B",
    "Phép hợp (Union)": "Union",
    "Lớp dưới": "Bottom layer",
    "Lớp trên": "Top layer",
    "Tất cả các phần thuộc 2 hình": "Every part that belongs to either shape",
    "Phép hiệu (Difference)": "Difference",
    "Phần thuộc hình lớp dưới nhưng không thuộc hình lớp trên": "The part of the bottom shape that is not in the top shape",
    "Phép giao (Intersection)": "Intersection",
    "Phần giao nhau của 2 hình": "The part where the two shapes overlap",
    "Phép hiệu đối xứng (Exclusion)": "Exclusion",
    "Phần thuộc cả 2 hình trừ phần giao nhau": "Both shapes except the overlapping part",
    "Phép chia (Division)": "Division",
    "Hình lớp dưới được chia thành các phần bởi hình lớp trên": "The bottom shape is cut into pieces by the top shape",
    "Phép cắt (Cut Path)": "Cut Path",
    "Cắt hình lớp dưới thành các phần bởi các điểm giao nhau ở viền với hình lớp trên, hình mới không có màu": "The outline of the bottom shape is cut at the points where it crosses the top shape; the new pieces have no fill",
    "Em hãy nêu phép ghép hình và các bước thực hiện để vẽ đám mây như Hình 13.7.": "Which path operation and which steps do you use to draw the cloud in Figure 13.7?",
    "Phép ghép thực hiện cho hình trên là phép hợp (Union)": "The operation is Union",
    "Các bước vẽ đám mây:": "Steps to draw the cloud:",
    "Vẽ 1 hình tròn": "Draw a circle",
    "Copy ra thành nhiều hình tròn và sắp xếp gần nhau": "Duplicate it into several circles and place them so they overlap",
    "Dùng phép hợp để ghép các hình tròn lại với nhau thành hình đám mây": "Use Union to join the circles into one cloud",
    "THỰC HÀNH": "PRACTICE",
    "Nhiệm vụ 1. Vẽ logo tương tự Hình 13.8": "Task 1. Draw a logo like Figure 13.8",
    "Nhiệm vụ 2. Vẽ hình cây như Hình 13.10": "Task 2. Draw a tree like Figure 13.10",
    "Nhiệm vụ 3. Vẽ hình cầu như Hình 13.12": "Task 3. Draw a ball like Figure 13.12",
    "LUYỆN TẬP": "EXERCISES",
    "1. Hãy vẽ hình sao rồi thay đổi giá trị Rounded và quan sát tác động của thuộc tính này. Vẽ bông hoa Hình 13.14 bằng hình sao và hình tròn.": "1. Draw a star, change the Rounded value and watch what happens. Draw the flower in Figure 13.14 with a star and a circle.",
    "Gợi ý: Tuỳ chỉnh thuộc tính Corners, Rounded, Spoke ratio của ngôi sao": "Hint: change the Corners, Rounded and Spoke ratio of the star",
    "2. Hãy vẽ hình như Hình 13.15.": "2. Draw the shape in Figure 13.15.",
    "3. Hãy vẽ chùm bóng (Hình 13.16).": "3. Draw the bunch of balloons (Figure 13.16).",
    "Gợi ý: Sử dụng hình tròn, cắt hình để tạo hiệu ứng ánh sáng, sử dụng công cụ để vẽ dây.": "Hint: use circles, cut shapes to make the shine, and use the Pen (Bezier) tool to draw the strings.",
    "VẬN DỤNG": "APPLICATION",
    "1. Hãy vẽ miếng dưa hấu Hình 13.1.": "1. Draw the slice of watermelon in Figure 13.1.",
    "2. Sử dụng kiến thức học trong bài, hãy vẽ hình trong không gian.": "2. Use what you have learned to draw 3D-looking shapes."
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Lesson 13: adding more graphic objects in Inkscape.", "Hôm nay chúng ta học Bài 13: Bổ sung các đối tượng đồ hoạ trong Inkscape."],
        ["We will draw shapes, colour them and join them to make new shapes.", "Chúng ta sẽ vẽ hình, tô màu và ghép chúng thành hình mới."]
      ],
      lenh: [
        ["Open your textbooks to page 69, please.", "Các em mở sách trang 69."],
        ["Start Inkscape on your computer.", "Các em khởi động Inkscape trên máy."]
      ],
      tu: [["graphic object", "/ˈɡræfɪk ˈɒbdʒɪkt/", "đối tượng đồ hoạ"], ["shape", "/ʃeɪp/", "hình, hình khối"], ["vector graphics", "/ˈvektə ˈɡræfɪks/", "đồ hoạ vectơ"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["We will create and adjust shape objects, colour them, and combine two or more objects.", "Chúng ta sẽ tạo và điều chỉnh các hình khối, tô màu cho chúng và ghép hai hay nhiều đối tượng."]
      ],
      hoiGV: [
        ["In Lesson 12, which shapes could you draw in Inkscape?", "Ở Bài 12, em đã vẽ được những hình nào trong Inkscape?", "Rectangles, circles, ellipses, stars… (hình chữ nhật, hình tròn, elip, hình sao…)."],
        ["Who can read the third objective aloud?", "Em nào đọc to mục tiêu thứ ba?", "Create and adjust shape objects."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["combine", "/kəmˈbaɪn/", "ghép, kết hợp"], ["adjust", "/əˈdʒʌst/", "điều chỉnh"], ["colour", "/ˈkʌlə(r)/", "tô màu; màu"]],
      meo: "SGK (tr. 69) nêu 2 mục tiêu: biết và dùng được các lệnh tạo, điều chỉnh đối tượng đồ hoạ đơn giản; biết và thực hiện được các phép ghép đối tượng. Slide tách thành 3 ý, cùng nội dung."
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "SHAPE",
          hang: [
            { dap: "STAR", vt: 0, goiY: { vi: "Hình có nhiều cánh nhọn, như ngôi sao trên lá cờ (hình sao).", en: "A shape with pointed arms, like the one on our national flag." } },
            { dap: "PATH", vt: 3, goiY: { vi: "Tên bảng chọn trong Inkscape chứa các lệnh ghép hình như Union, Difference.", en: "The Inkscape menu with commands such as Union and Difference." } },
            { dap: "CANVAS", vt: 1, goiY: { vi: "Vùng làm việc – nơi ta vẽ hình trong Inkscape.", en: "The drawing area in Inkscape." } },
            { dap: "PALETTE", vt: 0, goiY: { vi: "Bảng màu ở phía dưới cửa sổ Inkscape.", en: "The row of colours at the bottom of the Inkscape window." } },
            { dap: "INKSCAPE", vt: 7, goiY: { vi: "Tên phần mềm vẽ đồ hoạ vectơ miễn phí ta học ở Bài 12.", en: "The free vector graphics program we learned in Lesson 12." } }
          ],
          loiKet: { vi: "SHAPE – hình khối! Hôm nay ta vẽ, tô màu và ghép các hình khối trong Inkscape.", en: "SHAPE! Today we draw, colour and combine shapes in Inkscape." }
        } }
      ],
      giang: [
        ["Let's play a game! There are five rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có năm hàng ngang và một từ khóa bí mật."],
        ["The rows are words from Lesson 12 about Inkscape.", "Các hàng ngang là các từ về Inkscape ở Bài 12."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "P-A-L-E-T-T-E…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "SHAPE (hình, hình khối)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["canvas", "/ˈkænvəs/", "vùng làm việc (vải vẽ)"], ["palette", "/ˈpælət/", "bảng màu"], ["path", "/pɑːθ/", "đường; bảng chọn Path"]],
      meo: "Ôn Bài 12 (vùng làm việc, bảng màu, bảng chọn Path) và dẫn vào bài: từ khóa SHAPE. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm (+1 tiếng Việt, +2 tiếng Anh). Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Khởi động ===== */
    {
      ppt: 3, tieu: { vi: "Khởi động: hình cây ghép từ hình tròn", en: "Warm-up: a tree made of circles" },
      giang: [
        ["Look at the picture. A tree is built step by step from simple shapes.", "Nhìn hình. Một cái cây được dựng từng bước từ các hình đơn giản."],
        ["Three circles make the top of the tree. A rectangle and two circles make the trunk.", "Ba hình tròn tạo tán cây. Một hình chữ nhật và hai hình tròn tạo thân cây."],
        ["Today we learn how to join and cut shapes like this.", "Hôm nay ta học cách ghép và cắt hình như vậy."]
      ],
      hoiGV: [
        ["Which shapes can you see in the tree?", "Em thấy những hình nào tạo nên cái cây?", "Circles and a rectangle (hình tròn và hình chữ nhật)."],
        ["How is the trunk made from a rectangle and two circles?", "Thân cây được tạo từ một hình chữ nhật và hai hình tròn thế nào?", "The two circles cut away the sides of the rectangle (hai hình tròn khoét hai bên hình chữ nhật)."],
        ["Which object is on the top layer?", "Đối tượng nào nằm ở lớp trên cùng?", "Free answer – we will check it later (tự do, kiểm tra sau)."]
      ],
      tu: [["circle", "/ˈsɜːkl/", "hình tròn"], ["rectangle", "/ˈrektæŋɡl/", "hình chữ nhật"], ["trunk", "/trʌŋk/", "thân cây"], ["layer", "/ˈleɪə(r)/", "lớp"]],
      meo: "Slide của thầy dùng hình cây (Nhiệm vụ 2 SGK, tr. 73) làm khởi động. Khởi động SGK (tr. 69) là miếng dưa hấu Hình 13.1: kể các đối tượng (nửa hình tròn xanh đậm, xanh nhạt, đỏ, các hạt elip đen) và thứ tự lớp từ dưới lên (vỏ → dải xanh nhạt → ruột đỏ → hạt). Có thể hỏi thêm câu này."
    },

    /* ===== 4. Ba nội dung ===== */
    {
      ppt: 4, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: shape objects. Part two: setting fill and stroke colours. Part three: combining graphic objects.", "Phần 1: các đối tượng hình khối. Phần 2: thiết lập màu tô, màu vẽ. Phần 3: các phép ghép đối tượng đồ hoạ."]
      ],
      hoiGV: [["What is the difference between fill and stroke?", "Màu tô và màu vẽ khác nhau thế nào?", "Fill is inside the shape, stroke is the outline (màu tô ở bên trong, màu vẽ là đường viền)."]],
      tu: [["fill", "/fɪl/", "màu tô"], ["stroke", "/strəʊk/", "màu vẽ, nét viền"], ["outline", "/ˈaʊtlaɪn/", "đường viền"]]
    },

    /* ===== 5. Hình chữ nhật ===== */
    {
      ppt: 5, tieu: { vi: "Hình vuông, hình chữ nhật: W, H, Rx, Ry", en: "Rectangles: W, H, Rx, Ry" },
      giang: [
        ["This is the Rectangle tool. We use it to draw squares and rectangles.", "Đây là công cụ hình chữ nhật. Ta dùng nó để vẽ hình vuông và hình chữ nhật."],
        ["W is the width and H is the height.", "W là chiều rộng, H là chiều cao (chiều dài)."],
        ["Rx and Ry are the radii of the rounded corners. When they are 0, the corners are square.", "Rx, Ry là bán kính của góc bo. Khi chúng bằng 0, góc là góc vuông."],
        ["We change these values on the tool controls bar.", "Ta thay đổi các giá trị này trên thanh điều khiển thuộc tính."]
      ],
      hoiGV: [
        ["What does W stand for?", "W là viết tắt của từ gì?", "Width – the width (chiều rộng)."],
        ["How do you make the corners round?", "Làm sao để bo tròn các góc?", "Increase Rx and Ry (tăng Rx, Ry)."],
        ["What is the shortcut key for the Rectangle tool?", "Phím tắt của công cụ hình chữ nhật là gì?", "R (or F4)."]
      ],
      lenh: [["Draw a rectangle and change Rx to 20.", "Các em vẽ một hình chữ nhật và đổi Rx thành 20."]],
      tu: [["width", "/wɪdθ/", "chiều rộng"], ["height", "/haɪt/", "chiều cao"], ["radius (radii)", "/ˈreɪdiəs/ (/ˈreɪdiaɪ/)", "bán kính"], ["rounded corner", "/ˈraʊndɪd ˈkɔːnə(r)/", "góc bo tròn"], ["tool controls bar", "/tuːl kənˈtrəʊlz bɑː(r)/", "thanh điều khiển thuộc tính"]],
      meo: "Đã sửa trên trang web: “W, H: chiều dài, chiều rộng” → “W, H: chiều rộng, chiều dài” (W = Width = chiều rộng; SGK tr. 69 ghi “W, H – Chiều rộng, chiều dài”). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 6. Hình tròn, elip ===== */
    {
      ppt: 6, tieu: { vi: "Hình tròn, hình elip: Rx, Ry, Start, End", en: "Circles and ellipses: Rx, Ry, Start, End" },
      giang: [
        ["This is the Circle tool. It draws circles, ellipses and arcs.", "Đây là công cụ hình tròn. Nó vẽ hình tròn, elip và cung tròn."],
        ["Rx is the horizontal radius and Ry is the vertical radius. If Rx equals Ry, we get a circle.", "Rx là bán kính ngang, Ry là bán kính dọc. Nếu Rx bằng Ry ta được hình tròn."],
        ["Start and End are the angles of the start point and the end point, in degrees.", "Start và End là góc của điểm đầu và điểm cuối, đơn vị độ."],
        ["With Start 0 and End 270 we get three quarters of a circle.", "Với Start = 0, End = 270 ta được ba phần tư hình tròn."]
      ],
      hoiGV: [
        ["How do you draw half a circle?", "Vẽ nửa hình tròn thế nào?", "Start = 0, End = 180."],
        ["When is an ellipse a circle?", "Khi nào hình elip là hình tròn?", "When Rx = Ry (khi Rx = Ry)."],
        ["There are three modes: slice, arc and chord. Which one has no straight lines?", "Có ba chế độ: hình quạt, cung hở, cung có dây cung. Chế độ nào không có đoạn thẳng?", "The open arc (cung hở)."]
      ],
      lenh: [["Hold Ctrl while you drag to draw a perfect circle.", "Giữ Ctrl khi kéo chuột để vẽ hình tròn đều."]],
      tu: [["ellipse", "/ɪˈlɪps/", "hình elip"], ["arc", "/ɑːk/", "cung"], ["slice", "/slaɪs/", "hình quạt"], ["angle", "/ˈæŋɡl/", "góc"], ["degree", "/dɪˈɡriː/", "độ"]],
      meo: "Bảng SGK tr. 69–70. Ba chế độ vẽ cung SGK chỉ in biểu tượng (hình quạt, cung hở, cung có dây cung). Phím tắt công cụ: E (hoặc F5). Trên slide “Start=0⁰, End=270⁰” (số 0 nhỏ là kí hiệu độ)."
    },

    /* ===== 7. Đa giác, hình sao ===== */
    {
      ppt: 7, tieu: { vi: "Hình đa giác, hình sao: Corners, Rounded, Spoke ratio, Randomized", en: "Polygons and stars" },
      giang: [
        ["This is the Star and Polygon tool.", "Đây là công cụ vẽ hình sao và đa giác."],
        ["Corners is the number of corners of a polygon, or the number of points of a star.", "Corners là số đỉnh của đa giác hoặc số cánh của hình sao."],
        ["Rounded makes the corners round. Spoke ratio changes how thin or fat the arms of the star are.", "Rounded làm cong các đỉnh. Spoke ratio thay đổi độ mảnh hay béo của cánh sao."],
        ["Randomized distorts the shape at random.", "Randomized làm méo hình một cách ngẫu nhiên."]
      ],
      hoiGV: [
        ["How many corners does a hexagon have?", "Hình lục giác có mấy đỉnh?", "Six (6)."],
        ["What happens when Spoke ratio is small?", "Khi Spoke ratio nhỏ thì sao?", "The arms are thin and sharp (cánh sao mảnh, nhọn)."],
        ["If Randomized is 0, is the shape regular?", "Nếu Randomized = 0 thì hình có đều không?", "Yes (có, hình đều)."]
      ],
      lenh: [["Draw a star with 5 corners, then change Rounded to 0.15.", "Vẽ hình sao 5 cánh rồi đổi Rounded thành 0,15."]],
      tu: [["polygon", "/ˈpɒlɪɡən/", "đa giác"], ["star", "/stɑː(r)/", "hình sao"], ["corner", "/ˈkɔːnə(r)/", "đỉnh, góc"], ["spoke ratio", "/spəʊk ˈreɪʃiəʊ/", "tỉ lệ bán kính trong/ngoài"], ["randomized", "/ˈrændəmaɪzd/", "ngẫu nhiên hoá"]],
      meo: "Đã sửa trên trang web: “Spoke Ratio=6” → “Spoke Ratio=0.6” (Spoke ratio là tỉ lệ bán kính trong/bán kính ngoài, trong Inkscape chỉ nhận giá trị từ 0,01 đến 1; hình sao trên slide ứng với khoảng 0,6). Thầy nên sửa cả trong tệp PowerPoint gốc. Phím tắt công cụ: * (hoặc Shift + F9)."
    },

    /* ===== 8. Xoắn ốc ===== */
    {
      ppt: 8, tieu: { vi: "Hình xoắn ốc (mở rộng)", en: "Spirals (extension)" },
      giang: [
        ["This is the Spiral tool.", "Đây là công cụ vẽ hình xoắn ốc."],
        ["Turns is the number of turns. Divergence controls how the space between the turns changes. Inner radius is where the spiral starts.", "Turns là số vòng xoắn. Divergence điều khiển khoảng cách giữa các vòng. Inner radius là bán kính trong, nơi xoắn ốc bắt đầu."]
      ],
      hoiGV: [["What happens if you change Turns from 4 to 8?", "Đổi Turns từ 4 thành 8 thì sao?", "The spiral has more turns (xoắn ốc có nhiều vòng hơn)."]],
      tu: [["spiral", "/ˈspaɪrəl/", "hình xoắn ốc"], ["turn", "/tɜːn/", "vòng"], ["divergence", "/daɪˈvɜːdʒəns/", "độ phân kì (giãn vòng)"]],
      meo: "Công cụ xoắn ốc (phím I) là nội dung mở rộng, SGK không có. Divergence = 1 thì các vòng cách đều; lớn hơn 1 thì các vòng ngoài giãn ra nhanh hơn, nhỏ hơn 1 thì dày lại."
    },

    /* ===== 9. Hình 3D ===== */
    {
      ppt: 9, tieu: { vi: "Hình hộp 3D (mở rộng)", en: "3D boxes (extension)" },
      giang: [
        ["This is the 3D Box tool. It draws boxes in perspective.", "Đây là công cụ vẽ hình hộp 3D theo phối cảnh."],
        ["Angle X, Angle Y and Angle Z set the directions of the three axes.", "Angle X, Angle Y, Angle Z đặt hướng của ba trục."],
        ["The button with two lines switches the lines of an axis between parallel and converging.", "Nút hai vạch chuyển các đường của một trục giữa song song và hội tụ."]
      ],
      hoiGV: [["How many faces does a box have?", "Hình hộp có mấy mặt?", "Six (6 mặt)."]],
      tu: [["3D box", "/ˌθriː ˈdiː bɒks/", "hình hộp 3D"], ["axis (axes)", "/ˈæksɪs/ (/ˈæksiːz/)", "trục"], ["parallel", "/ˈpærəlel/", "song song"], ["converge", "/kənˈvɜːdʒ/", "hội tụ"], ["perspective", "/pəˈspektɪv/", "phối cảnh"]],
      meo: "Công cụ 3D Box (phím X) là nội dung mở rộng, SGK không có. Chính xác hơn: Angle X/Y/Z là góc của các đường phối cảnh theo trục X/Y/Z (chỉ chỉnh được khi trục đó song song); nút || chuyển điểm tụ của trục giữa hữu hạn (hội tụ) và vô cực (song song). Có thể dùng cho Vận dụng 2 (vẽ hình trong không gian)."
    },

    /* ===== 10. Hoạt động 1 + video ===== */
    {
      ppt: 10, tieu: { vi: "Hoạt động 1: các hình từ công cụ hình sao", en: "Activity 1: shapes from the Star tool" },
      giang: [
        ["Look at the four shapes. They are all drawn with one tool.", "Nhìn bốn hình. Chúng đều được vẽ bằng một công cụ."],
        ["They are drawn with the Star and Polygon tool. We change Rounded and Spoke ratio.", "Chúng được vẽ bằng công cụ hình sao và đa giác, thay đổi Rounded và Spoke ratio."],
        ["Let me show you how on the computer.", "Thầy/cô làm mẫu trên máy để các em biết cách làm."]
      ],
      hoiGV: [
        ["Which tool draws these shapes?", "Công cụ nào vẽ các hình này?", "The Star and Polygon tool (công cụ hình sao và đa giác)."],
        ["Which shape is a polygon and which is a star?", "Hình nào là đa giác, hình nào là hình sao?", "The pentagon is a polygon; the others are stars (ngũ giác là đa giác, còn lại là hình sao)."]
      ],
      lenh: [["Discuss in pairs for one minute.", "Thảo luận theo cặp trong một phút."], ["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["built-in", "/ˌbɪlt ˈɪn/", "có sẵn"], ["discuss", "/dɪˈskʌs/", "thảo luận"], ["pentagon", "/ˈpentəɡən/", "ngũ giác"]],
      meo: "Hoạt động 1 SGK (tr. 69), Hình 13.2. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1: thuộc tính hình khối", en: "Quick check 1: shape properties" },
      khoi: [
        { hoi: {
          cau: { vi: "Với hình chữ nhật, thuộc tính nào cho biết bán kính của góc bo?", en: "For a rectangle, which properties are the radii of the rounded corners?" },
          chon: [{ vi: "W, H", en: "W, H" }, { vi: "Rx, Ry", en: "Rx, Ry" }, { vi: "Start, End", en: "Start, End" }, { vi: "Corners", en: "Corners" }],
          dung: 1,
          giai: { vi: "Rx, Ry là bán kính góc bo (bằng 0 nếu góc vuông).", en: "Rx and Ry are the corner radii (0 means square corners)." }
        } },
        { hoi: {
          cau: { vi: "Muốn vẽ nửa hình tròn bằng công cụ hình tròn, em đặt:", en: "To draw half a circle with the Circle tool, you set:" },
          chon: [{ vi: "Start = 0, End = 90", en: "Start = 0, End = 90" }, { vi: "Start = 0, End = 180", en: "Start = 0, End = 180" }, { vi: "Rx = 0", en: "Rx = 0" }, { vi: "Corners = 2", en: "Corners = 2" }],
          dung: 1,
          giai: { vi: "Từ 0° đến 180° là nửa vòng tròn.", en: "From 0° to 180° is half a circle." }
        } },
        { hoi: {
          cau: { vi: "Thuộc tính nào là số cánh của hình sao?", en: "Which property is the number of points of a star?" },
          chon: [{ vi: "Rounded", en: "Rounded" }, { vi: "Spoke ratio", en: "Spoke ratio" }, { vi: "Corners", en: "Corners" }, { vi: "Randomized", en: "Randomized" }],
          dung: 2,
          giai: { vi: "Corners: số đỉnh của đa giác hoặc số cánh của hình sao.", en: "Corners: the number of corners of a polygon or points of a star." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 11. Câu hỏi Rounded ===== */
    {
      ppt: 11, tieu: { vi: "Câu hỏi: làm cong đỉnh hình sao", en: "Question: rounding the points of a star" },
      giang: [
        ["Here is a question from the textbook.", "Đây là câu hỏi trong sách."],
        ["To make the points of a star curved, we change the Rounded property.", "Để làm cong các đỉnh của hình sao, ta thay đổi thuộc tính Rounded."]
      ],
      hoiGV: [
        ["Which property makes the points of a star round?", "Thuộc tính nào làm các đỉnh hình sao tròn lại?", "Rounded."],
        ["What happens if Rounded is very big?", "Nếu Rounded rất lớn thì sao?", "The arms twist and become strange curves (cánh sao xoắn lại, cong kì lạ)."]
      ],
      tu: [["sharp", "/ʃɑːp/", "nhọn"], ["curved", "/kɜːvd/", "cong"], ["property", "/ˈprɒpəti/", "thuộc tính"]],
      meo: "Câu hỏi SGK tr. 70. Cho học sinh thử ngay trên máy: Rounded = 0 → cánh nhọn; tăng dần → đỉnh cong."
    },

    /* ===== 12. Chuyển sang phần 2 ===== */
    {
      ppt: 12, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: setting fill and stroke colours.", "Bây giờ chúng ta chuyển sang phần 2: thiết lập màu tô, màu vẽ."]],
      hoiGV: [["Can a shape have a red fill and a blue stroke?", "Một hình có thể tô màu đỏ, viền màu xanh không?", "Yes – fill and stroke are set separately (được, màu tô và màu vẽ đặt độc lập)."]]
    },

    /* ===== 13. Màu tô và màu vẽ ===== */
    {
      ppt: 13, tieu: { vi: "Màu tô và màu vẽ", en: "Fill and stroke" },
      giang: [
        ["Every shape has two colours: the fill colour inside and the stroke colour on the outline.", "Mỗi hình có hai màu: màu tô ở bên trong và màu vẽ ở đường viền."],
        ["Click a colour in the palette to set the fill. Hold Shift and click to set the stroke.", "Nháy vào một màu trên bảng màu để đặt màu tô. Giữ Shift và nháy để đặt màu vẽ."],
        ["The box with an X at the left of the palette means no paint.", "Ô có dấu X ở đầu bảng màu nghĩa là không màu."]
      ],
      hoiGV: [
        ["How do you set the stroke colour from the palette?", "Đặt màu vẽ từ bảng màu thế nào?", "Hold Shift and click a colour (giữ Shift và nháy vào màu)."],
        ["Where can you see the fill and stroke of the selected object?", "Xem màu tô, màu vẽ của đối tượng đang chọn ở đâu?", "At the bottom left of the window, in the status bar (góc dưới trái, thanh trạng thái)."]
      ],
      lenh: [["Select a shape and click a colour in the palette.", "Chọn một hình rồi nháy vào một màu trên bảng màu."], ["Now hold Shift and click another colour.", "Bây giờ giữ Shift và nháy vào màu khác."]],
      tu: [["fill", "/fɪl/", "màu tô"], ["stroke", "/strəʊk/", "màu vẽ (nét viền)"], ["palette", "/ˈpælət/", "bảng màu"], ["no paint", "/nəʊ peɪnt/", "không màu"]],
      meo: "Thao tác Shift + nháy để đặt màu vẽ không có trong SGK nhưng rất tiện. None/Unset: ô X ở đầu bảng màu."
    },

    /* ===== 14. Hộp thoại Fill and Stroke ===== */
    {
      ppt: 14, tieu: { vi: "Hộp thoại Fill and Stroke", en: "The Fill and Stroke dialog" },
      giang: [
        ["To set the colours in detail, we open the Fill and Stroke dialog: Object, Fill and Stroke, or press Shift Ctrl F.", "Để chỉnh màu chi tiết, ta mở hộp thoại Fill and Stroke: Object > Fill and Stroke, hoặc nhấn Shift + Ctrl + F."],
        ["The dialog has three tabs: Fill, Stroke paint and Stroke style.", "Hộp thoại có ba thẻ: Fill, Stroke paint và Stroke style."],
        ["Fill sets the fill colour, Stroke paint sets the stroke colour, and Stroke style sets the line style and width.", "Fill đặt màu tô, Stroke paint đặt màu vẽ, Stroke style đặt kiểu nét và độ dày."]
      ],
      hoiGV: [
        ["What are the three tabs of the Fill and Stroke dialog?", "Ba thẻ của hộp thoại Fill and Stroke là gì?", "Fill, Stroke paint, Stroke style."],
        ["How else can you open the dialog?", "Còn cách nào khác để mở hộp thoại?", "Right-click the object and choose Fill and Stroke (nháy nút phải chuột vào hình)."]
      ],
      lenh: [["Right-click your shape and choose Fill and Stroke.", "Nháy nút phải chuột vào hình và chọn Fill and Stroke."]],
      tu: [["dialog", "/ˈdaɪəlɒɡ/", "hộp thoại"], ["tab", "/tæb/", "thẻ, trang"], ["stroke paint", "/strəʊk peɪnt/", "màu vẽ"], ["stroke style", "/strəʊk staɪl/", "kiểu nét vẽ"]],
      meo: "SGK tr. 70 Bước 1 ghi lệnh “Objects/Fill and Stroke”, trên bảng chọn Inkscape là Object (không có s). Hộp thoại Hình 13.4 SGK."
    },

    /* ===== 15. Các kiểu tô màu ===== */
    {
      ppt: 15, tieu: { vi: "Các kiểu tô màu", en: "Paint types" },
      giang: [
        ["Under the tabs there is a row of buttons: the paint types.", "Dưới các thẻ có một hàng nút: các kiểu tô."],
        ["X is no paint. Then flat colour, linear gradient, radial gradient, mesh gradient and pattern.", "X là không màu. Tiếp theo là màu đồng nhất, màu chuyển một hướng, màu chuyển từ tâm, màu chuyển tự do và hoa văn."],
        ["The question mark unsets the paint: it removes all colour settings.", "Dấu hỏi là huỷ thiết lập màu: bỏ mọi thiết lập màu của đối tượng."]
      ],
      hoiGV: [
        ["Which paint type makes the colour change slowly from one side to the other?", "Kiểu tô nào làm màu chuyển dần từ bên này sang bên kia?", "Linear gradient (màu chuyển một hướng)."],
        ["Which one starts from the centre?", "Kiểu nào chuyển từ tâm ra?", "Radial gradient (màu chuyển từ tâm)."]
      ],
      tu: [["flat colour", "/flæt ˈkʌlə(r)/", "màu đồng nhất"], ["linear gradient", "/ˈlɪniə ˈɡreɪdiənt/", "màu chuyển một hướng"], ["radial gradient", "/ˈreɪdiəl ˈɡreɪdiənt/", "màu chuyển từ tâm"], ["mesh gradient", "/meʃ ˈɡreɪdiənt/", "màu chuyển tự do (lưới)"], ["pattern", "/ˈpætn/", "hoa văn"], ["unset", "/ʌnˈset/", "huỷ đặt"]],
      meo: "SGK tr. 70 liệt kê: không màu, màu đồng nhất, màu chuyển giữa hai hay nhiều màu, màu chuyển từ tâm, hoa văn, huỷ đặt (?). “Màu chuyển tự do” (mesh) SGK không giải thích. Huỷ đặt cần khi sao chép đối tượng rồi đổi thuộc tính."
    },

    /* ===== 16. Phối màu ===== */
    {
      ppt: 16, tieu: { vi: "Cách phối màu", en: "Colour models" },
      giang: [
        ["When we choose a flat colour, we can mix it in different ways: RGB, CMYK, HSL…", "Khi chọn màu đồng nhất, ta có thể pha màu theo nhiều cách: RGB, CMYK, HSL…"],
        ["RGB mixes red, green and blue light. CMYK mixes cyan, magenta, yellow and black ink.", "RGB pha ánh sáng đỏ, xanh lục, xanh lam. CMYK pha mực lục lam, hồng sẫm, vàng và đen."],
        ["HSL means hue, saturation and lightness. A is alpha: the opacity of the colour.", "HSL là sắc màu, độ bão hoà và độ sáng. A là alpha: độ trong suốt của màu."]
      ],
      hoiGV: [
        ["What do R, G and B stand for?", "R, G, B là viết tắt của gì?", "Red, Green, Blue (đỏ, xanh lục, xanh lam)."],
        ["Red light plus green light gives which colour?", "Ánh sáng đỏ cộng xanh lục cho màu gì?", "Yellow (vàng)."]
      ],
      tu: [["hue", "/hjuː/", "sắc màu"], ["saturation", "/ˌsætʃəˈreɪʃn/", "độ bão hoà"], ["lightness", "/ˈlaɪtnəs/", "độ sáng"], ["alpha", "/ˈælfə/", "kênh alpha (độ trong suốt)"], ["mix", "/mɪks/", "pha, trộn"]],
      meo: "Mở rộng; SGK tr. 71 chỉ nhắc giá trị A (alpha) khi dùng bảng màu."
    },

    /* ===== 17. Màu chuyển ===== */
    {
      ppt: 17, tieu: { vi: "Cách chuyển màu (gradient)", en: "Editing a gradient" },
      giang: [
        ["A gradient changes slowly from one colour to another.", "Màu chuyển thay đổi dần từ màu này sang màu khác."],
        ["Each colour in a gradient is a stop. Stop offset is the position of the stop.", "Mỗi màu trong dải màu chuyển là một điểm dừng (stop). Stop offset là vị trí của điểm dừng."],
        ["Orientation is the direction, and Repeat says what happens after the end of the gradient.", "Orientation là hướng chuyển màu, Repeat cho biết xử lí thế nào khi hết dải màu."],
        ["Click the pencil icon, or drag the handles on the canvas, to edit the gradient.", "Nháy biểu tượng cây bút, hoặc kéo các điểm điều khiển trên vùng làm việc, để chỉnh màu chuyển."]
      ],
      hoiGV: [
        ["What is a stop?", "Stop là gì?", "A colour point in the gradient (điểm dừng màu)."],
        ["How can you change the gradient on the canvas?", "Chỉnh màu chuyển trên vùng làm việc thế nào?", "Drag the gradient handles with the mouse (kéo thả các điểm điều khiển)."]
      ],
      tu: [["gradient", "/ˈɡreɪdiənt/", "màu chuyển"], ["stop", "/stɒp/", "điểm dừng màu"], ["offset", "/ˈɒfset/", "vị trí (độ lệch)"], ["orientation", "/ˌɔːriənˈteɪʃn/", "hướng"], ["handle", "/ˈhændl/", "điểm điều khiển"]],
      meo: "SGK tr. 71: nháy vào biểu tượng cây bút phía dưới hộp thoại Fill and Stroke để chỉnh thông số màu chuyển; có thể chỉnh bằng bảng điều khiển hoặc kéo thả chuột."
    },

    /* ===== 18. Kiểu nét vẽ ===== */
    {
      ppt: 18, tieu: { vi: "Các kiểu nét vẽ (Stroke style)", en: "Stroke styles" },
      giang: [
        ["In the Stroke style tab we set the width of the line and its style.", "Ở thẻ Stroke style ta đặt độ dày và kiểu của nét vẽ."],
        ["Dash makes dashed or dotted lines. Markers add arrowheads at the ends.", "Dash tạo nét đứt, nét chấm. Markers thêm đầu mũi tên ở các đầu mút."],
        ["Join is the shape of the corners, Cap is the shape of the ends, and Order is the paint order.", "Join là kiểu góc nối, Cap là kiểu đầu mút, Order là thứ tự hiển thị."]
      ],
      hoiGV: [
        ["Which setting makes a dashed outline?", "Thiết lập nào tạo đường viền nét đứt?", "Dash, in the Stroke style tab (Dash ở thẻ Stroke style)."],
        ["How do you make a line thicker?", "Làm nét dày hơn thế nào?", "Increase Width (tăng Width)."]
      ],
      lenh: [["Change the width of the stroke to 5 mm.", "Đổi độ dày nét vẽ thành 5 mm."]],
      tu: [["width", "/wɪdθ/", "độ dày (nét)"], ["dash", "/dæʃ/", "nét đứt"], ["marker", "/ˈmɑːkə(r)/", "điểm đánh dấu (đầu mũi tên)"], ["join", "/dʒɔɪn/", "góc nối"], ["cap", "/kæp/", "đầu mút"]]
    },

    /* ===== 19. Công cụ khác ===== */
    {
      ppt: 19, tieu: { vi: "Các công cụ khác: Dropper, Blur, Opacity", en: "Other tools: Dropper, Blur, Opacity" },
      giang: [
        ["The Dropper copies a colour from any place on the canvas.", "Công cụ ống hút (Dropper) sao chép màu ở một vị trí bất kì trên vùng làm việc."],
        ["Blur makes the object soft and blurry. Opacity sets how see-through it is.", "Blur làm mờ đối tượng. Opacity đặt độ trong suốt (đậm nhạt)."],
        ["With Opacity 50 percent, we can see the objects behind it.", "Với Opacity 50%, ta nhìn thấy các đối tượng ở phía sau."]
      ],
      hoiGV: [
        ["What does the Dropper do?", "Ống hút màu làm gì?", "It copies a colour (sao chép màu)."],
        ["If Opacity is 0 percent, what do you see?", "Nếu Opacity là 0% thì thấy gì?", "Nothing – the object is invisible (không thấy gì, đối tượng trong suốt hoàn toàn)."]
      ],
      tu: [["dropper", "/ˈdrɒpə(r)/", "ống hút màu"], ["blur", "/blɜː(r)/", "làm mờ"], ["opacity", "/əʊˈpæsəti/", "độ mờ đục (độ trong suốt)"], ["transparent", "/trænsˈpærənt/", "trong suốt"]],
      meo: "SGK tr. 71: ống hút màu dùng với kiểu màu đồng nhất; Opacity thể hiện độ trong suốt, giống giá trị A (alpha). Phím tắt Dropper: D."
    },

    /* ===== 20. Hoạt động 2 ===== */
    {
      ppt: 20, tieu: { vi: "Hoạt động 2: so sánh năm hình vuông", en: "Activity 2: compare five squares" },
      giang: [
        ["Look at the five squares. The red outline is the same, but the fill is different.", "Nhìn năm hình vuông. Đường viền đỏ giống nhau nhưng màu tô khác nhau."],
        ["Shape 1 has no paint, shape 2 has a flat colour, shape 3 a linear gradient, shape 4 a radial gradient, and shape 5 a mesh gradient.", "Hình 1 không màu, hình 2 màu đồng nhất, hình 3 màu chuyển một hướng, hình 4 màu chuyển từ tâm, hình 5 màu chuyển tự do."]
      ],
      hoiGV: [
        ["What is the same in all five shapes?", "Năm hình giống nhau ở điểm nào?", "The stroke – a red outline (màu vẽ: viền đỏ)."],
        ["Which shape has a radial gradient?", "Hình nào tô màu chuyển từ tâm?", "Shape 4 (hình 4)."]
      ],
      lenh: [["Compare the shapes with your partner.", "So sánh các hình với bạn bên cạnh."]],
      tu: [["compare", "/kəmˈpeə(r)/", "so sánh"], ["the same", "/ðə seɪm/", "giống nhau"], ["different", "/ˈdɪfrənt/", "khác nhau"]],
      meo: "Hoạt động 2 SGK tr. 70, Hình 13.3."
    },

    /* ===== 21. Câu hỏi Fill and Stroke ===== */
    {
      ppt: 21, tieu: { vi: "Câu hỏi: hộp thoại Fill and Stroke", en: "Questions: the Fill and Stroke dialog" },
      giang: [
        ["Question 1: to make a dashed outline, we choose the Stroke style tab. The answer is C.", "Câu 1: để làm đường viền nét đứt, ta chọn thẻ Stroke style. Đáp án C."],
        ["Question 2: to edit a gradient, we click the pencil icon. The answer is B.", "Câu 2: để chỉnh màu chuyển, ta nháy biểu tượng cây bút. Đáp án B."]
      ],
      hoiGV: [
        ["Why is the answer not B, Stroke paint?", "Vì sao không chọn B (Stroke paint)?", "Stroke paint only sets the colour of the stroke (Stroke paint chỉ đặt màu của nét)."],
        ["What does the dropper icon do?", "Biểu tượng ống hút làm gì?", "It copies a colour (sao chép màu)."]
      ],
      lenh: [["Raise your hand and choose A, B, C or D.", "Giơ tay và chọn A, B, C hoặc D."]],
      tu: [["dashed line", "/dæʃt laɪn/", "nét đứt"], ["icon", "/ˈaɪkɒn/", "biểu tượng"], ["pencil", "/ˈpensl/", "bút chì"]],
      meo: "Câu hỏi SGK tr. 71. Đã sửa trên trang web: phương án “B. Stroke” → “B. Stroke paint” (tên thẻ trong Inkscape và SGK là Stroke paint). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2: màu tô, màu vẽ", en: "Quick check 2: fill and stroke" },
      khoi: [
        { hoi: {
          cau: { vi: "Thẻ nào của hộp thoại Fill and Stroke dùng để đặt màu của đường viền?", en: "Which tab of the Fill and Stroke dialog sets the colour of the outline?" },
          chon: [{ vi: "Fill", en: "Fill" }, { vi: "Stroke paint", en: "Stroke paint" }, { vi: "Stroke style", en: "Stroke style" }, { vi: "Opacity", en: "Opacity" }],
          dung: 1,
          giai: { vi: "Stroke paint đặt màu vẽ (màu đường viền).", en: "Stroke paint sets the stroke colour (the colour of the outline)." }
        } },
        { hoi: {
          cau: { vi: "Kiểu tô nào làm màu chuyển dần từ tâm ra ngoài?", en: "Which paint type changes the colour from the centre outwards?" },
          chon: [{ vi: "Màu đồng nhất", en: "Flat colour" }, { vi: "Màu chuyển một hướng", en: "Linear gradient" }, { vi: "Màu chuyển từ tâm", en: "Radial gradient" }, { vi: "Hoa văn", en: "Pattern" }],
          dung: 2,
          giai: { vi: "Màu chuyển từ tâm (radial gradient).", en: "Radial gradient." }
        } },
        { hoi: {
          cau: { vi: "Công cụ nào sao chép màu tại một vị trí trên vùng làm việc?", en: "Which tool copies a colour from a place on the canvas?" },
          chon: [{ vi: "Ống hút màu (Dropper)", en: "Dropper" }, { vi: "Blur", en: "Blur" }, { vi: "Cây bút", en: "Pencil icon" }, { vi: "Dấu ?", en: "Question mark" }],
          dung: 0,
          giai: { vi: "Ống hút màu sao chép màu (SGK tr. 71).", en: "The Dropper copies a colour." }
        } }
      ],
      giang: [["Choose the correct answer.", "Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ---- Thêm: làm theo hướng dẫn tiếng Anh – tô màu ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Làm theo hướng dẫn tiếng Anh: tô màu một hình", en: "Follow the steps: colour a shape" },
      khoi: [
        { p: { vi: "Nghe thầy/cô đọc từng bước bằng tiếng Anh và làm theo trên máy.", en: "Listen to each step in English and do it on your computer." } },
        { ds: [
          { vi: "Chọn công cụ hình chữ nhật (Rectangle tool).", en: "Select the Rectangle tool." },
          { vi: "Kéo thả chuột để vẽ một hình chữ nhật.", en: "Drag on the canvas to draw a rectangle." },
          { vi: "Đổi Rx và Ry thành 10 để bo tròn góc.", en: "Change Rx and Ry to 10 to round the corners." },
          { vi: "Nháy nút phải chuột vào hình, chọn Fill and Stroke.", en: "Right-click the shape and choose Fill and Stroke." },
          { vi: "Ở thẻ Fill, chọn màu chuyển một hướng (linear gradient).", en: "On the Fill tab, choose Linear gradient." },
          { vi: "Ở thẻ Stroke paint, chọn màu đồng nhất màu đỏ.", en: "On the Stroke paint tab, choose a flat red colour." },
          { vi: "Ở thẻ Stroke style, đổi Width thành 3 và chọn một kiểu nét đứt (Dash).", en: "On the Stroke style tab, change the width to 3 and choose a dash pattern." },
          { vi: "Đặt Opacity là 70%.", en: "Set the opacity to 70 percent." }
        ], so: true }
      ],
      giang: [
        ["Listen and follow the steps. I will read each step twice.", "Nghe và làm theo các bước. Thầy/cô đọc mỗi bước hai lần."],
        ["When you finish, put your hands up.", "Làm xong thì giơ tay."]
      ],
      hoiGV: [
        ["What does “drag” mean?", "“Drag” nghĩa là gì?", "Hold the mouse button and move (giữ chuột và kéo)."],
        ["Show me your rectangle. Is the outline dashed?", "Cho thầy/cô xem hình. Viền đã là nét đứt chưa?", ""]
      ],
      lenh: [["Listen and do.", "Nghe và làm."], ["Step one. Select the Rectangle tool.", "Bước một. Chọn công cụ hình chữ nhật."], ["Put your hand up when you finish.", "Làm xong thì giơ tay."]],
      tu: [["select", "/sɪˈlekt/", "chọn"], ["drag", "/dræɡ/", "kéo thả"], ["right-click", "/ˌraɪt ˈklɪk/", "nháy nút phải chuột"], ["step", "/step/", "bước"]],
      meo: "Hoạt động nghe hiểu mệnh lệnh tiếng Anh, thay cho thao tác mẫu. Có thể bấm 🔊 để máy đọc từng bước. Học sinh yếu tiếng Anh: chuyển chế độ VI+EN để xem cả tiếng Việt."
    },

    /* ===== 22. Chuyển sang phần 3 ===== */
    {
      ppt: 22, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now let's move on to part three: combining graphic objects.", "Bây giờ chúng ta chuyển sang phần 3: các phép ghép đối tượng đồ hoạ."]],
      hoiGV: [["Do you remember the tree at the beginning of the lesson?", "Các em còn nhớ cái cây ở đầu bài không?", "Yes – it was made of circles and a rectangle (có, ghép từ hình tròn và hình chữ nhật)."]]
    },

    /* ===== 23. Tách hình cây ===== */
    {
      ppt: 23, tieu: { vi: "Hình phức tạp ghép từ hình đơn giản", en: "Complex shapes from simple shapes" },
      giang: [
        ["Complex shapes can be made by combining simple shapes.", "Các hình phức tạp có thể thu được bằng cách ghép các hình đơn giản."],
        ["Here the tree is taken apart: three circles, and a rectangle with two circles.", "Ở đây cái cây được tách ra: ba hình tròn, và một hình chữ nhật với hai hình tròn."],
        ["Activity 3: how can you make a heart from two circles and a square?", "Hoạt động 3: làm thế nào để ghép hai hình tròn và một hình vuông thành trái tim?"]
      ],
      hoiGV: [
        ["How do you make a heart from two circles and a square?", "Ghép hai hình tròn và một hình vuông thành trái tim thế nào?", "Rotate the square 45° and put the circles on its two top sides (xoay hình vuông 45°, đặt hai hình tròn lên hai cạnh trên)."]
      ],
      tu: [["rotate", "/rəʊˈteɪt/", "xoay"], ["heart", "/hɑːt/", "trái tim"], ["take apart", "/teɪk əˈpɑːt/", "tách ra"]],
      meo: "Hoạt động 3 SGK tr. 71 (Hình 13.5): xếp ba mẩu giấy (2 hình tròn, 1 hình vuông) thành trái tim. Có thể chuẩn bị giấy màu cho học sinh xếp."
    },

    /* ===== 24. Union ===== */
    {
      ppt: 24, tieu: { vi: "Phép hợp (Union)", en: "Union" },
      giang: [
        ["The first operation is Union. It gives every part of the two shapes, joined into one shape.", "Phép thứ nhất là phép hợp (Union): lấy tất cả các phần thuộc hai hình, ghép thành một hình."],
        ["Select both shapes, then choose Path, Union, or press Ctrl plus.", "Chọn cả hai hình rồi chọn Path > Union, hoặc nhấn Ctrl + +."]
      ],
      hoiGV: [["What is the shortcut for Union?", "Phím tắt của Union là gì?", "Ctrl + + (Ctrl and plus)."]],
      tu: [["union", "/ˈjuːniən/", "phép hợp"], ["operation", "/ˌɒpəˈreɪʃn/", "phép (toán)"], ["select", "/sɪˈlekt/", "chọn"]],
      meo: "SGK tr. 71: các phép ghép nằm trong bảng chọn Path. Union: Ctrl + +."
    },

    /* ===== 25. Difference ===== */
    {
      ppt: 25, tieu: { vi: "Phép hiệu (Difference)", en: "Difference" },
      giang: [
        ["Difference keeps the part of the bottom shape that is not in the top shape.", "Phép hiệu (Difference) giữ phần thuộc hình lớp dưới nhưng không thuộc hình lớp trên."],
        ["The top shape cuts a hole in the bottom shape. The shortcut is Ctrl minus.", "Hình lớp trên khoét hình lớp dưới. Phím tắt Ctrl + −."]
      ],
      hoiGV: [["Which shape is cut: the top one or the bottom one?", "Hình nào bị khoét: hình trên hay hình dưới?", "The bottom one (hình lớp dưới)."]],
      tu: [["difference", "/ˈdɪfrəns/", "phép hiệu"], ["bottom", "/ˈbɒtəm/", "dưới"], ["top", "/tɒp/", "trên"]],
      meo: "Difference: Ctrl + −. Thứ tự lớp quan trọng: đổi lớp bằng Page Up/Page Down hoặc Object > Raise/Lower."
    },

    /* ===== 26. Intersection ===== */
    {
      ppt: 26, tieu: { vi: "Phép giao (Intersection)", en: "Intersection" },
      giang: [
        ["Intersection keeps only the part where the two shapes overlap.", "Phép giao (Intersection) chỉ giữ phần giao nhau của hai hình."],
        ["The shortcut is Ctrl and star.", "Phím tắt Ctrl + *."]
      ],
      hoiGV: [["Does the order of the layers matter for Intersection?", "Với phép giao, thứ tự lớp có quan trọng không?", "No – the overlap is the same (không, phần giao như nhau)."]],
      tu: [["intersection", "/ˌɪntəˈsekʃn/", "phép giao"], ["overlap", "/ˌəʊvəˈlæp/", "chồng lên nhau, giao nhau"]],
      meo: "Intersection: Ctrl + *."
    },

    /* ===== 27. Exclusion ===== */
    {
      ppt: 27, tieu: { vi: "Phép hiệu đối xứng (Exclusion)", en: "Exclusion" },
      giang: [
        ["Exclusion keeps both shapes but removes the overlapping part.", "Phép hiệu đối xứng (Exclusion) giữ cả hai hình nhưng bỏ phần giao nhau."],
        ["The shortcut is Ctrl and caret.", "Phím tắt Ctrl + ^."]
      ],
      hoiGV: [["Exclusion is the opposite of which operation?", "Exclusion ngược với phép nào?", "Intersection (phép giao)."]],
      tu: [["exclusion", "/ɪkˈskluːʒn/", "phép hiệu đối xứng"], ["remove", "/rɪˈmuːv/", "bỏ đi"]],
      meo: "Exclusion: Ctrl + ^."
    },

    /* ===== 28. Division ===== */
    {
      ppt: 28, tieu: { vi: "Phép chia (Division)", en: "Division" },
      giang: [
        ["Division cuts the bottom shape into pieces along the outline of the top shape.", "Phép chia (Division): hình lớp dưới được chia thành các phần bởi đường nét của hình lớp trên."],
        ["The part of the top shape outside the bottom shape is removed. The shortcut is Ctrl slash.", "Phần hình trên nằm ngoài hình dưới bị bỏ đi. Phím tắt Ctrl + /."]
      ],
      hoiGV: [["After Division, how many pieces do we get in the slide?", "Sau phép chia trên slide, ta được mấy mảnh?", "Two pieces (hai mảnh)."]],
      tu: [["division", "/dɪˈvɪʒn/", "phép chia"], ["piece", "/piːs/", "mảnh"]],
      meo: "Division: Ctrl + /."
    },

    /* ===== 29. Cut Path ===== */
    {
      ppt: 29, tieu: { vi: "Phép cắt (Cut Path)", en: "Cut Path" },
      giang: [
        ["Cut Path cuts the outline of the bottom shape at the points where it meets the top shape.", "Phép cắt (Cut Path) cắt đường viền hình lớp dưới tại các điểm giao với hình lớp trên."],
        ["The new pieces are only lines: they have no fill. The shortcut is Ctrl Alt slash.", "Các mảnh mới chỉ là đường, không có màu tô. Phím tắt Ctrl + Alt + /."]
      ],
      hoiGV: [["What is the difference between Division and Cut Path?", "Phép chia và phép cắt khác nhau thế nào?", "Division gives filled pieces; Cut Path gives lines with no fill (phép chia cho các mảnh có màu, phép cắt cho các đường không màu)."]],
      tu: [["cut", "/kʌt/", "cắt"], ["edge", "/edʒ/", "cạnh, viền"]],
      meo: "Cut Path: Ctrl + Alt + /. Hình 13.6 SGK tr. 72 tổng hợp kết quả 6 phép ghép."
    },

    /* ===== 30. Câu hỏi đám mây ===== */
    {
      ppt: 30, tieu: { vi: "Câu hỏi: vẽ đám mây", en: "Question: drawing a cloud" },
      giang: [
        ["To draw a cloud, we use Union.", "Để vẽ đám mây, ta dùng phép hợp (Union)."],
        ["Draw a circle, duplicate it several times and place the circles so they overlap. Then select all and choose Path, Union.", "Vẽ một hình tròn, nhân bản nhiều lần và đặt các hình tròn chồng lên nhau. Rồi chọn tất cả và chọn Path > Union."]
      ],
      hoiGV: [
        ["What is the shortcut to duplicate an object?", "Phím tắt nhân bản đối tượng là gì?", "Ctrl + D."],
        ["How do you select all the circles?", "Chọn tất cả các hình tròn thế nào?", "Ctrl + A, or drag a box around them (Ctrl + A hoặc kéo khung chọn)."]
      ],
      tu: [["cloud", "/klaʊd/", "đám mây"], ["duplicate", "/ˈdjuːplɪkeɪt/", "nhân bản"], ["select all", "/sɪˈlekt ɔːl/", "chọn tất cả"]],
      meo: "Câu hỏi SGK tr. 72 (Hình 13.7). Tạo bản sao bằng Ctrl + D (SGK dùng ở Nhiệm vụ 1)."
    },

    /* ===== 31. Video phép ghép ===== */
    {
      ppt: 31, tieu: { vi: "Làm mẫu: thực hiện các phép ghép", en: "Demo: path operations" },
      giang: [
        ["Watch me on the computer. Look at the Path menu.", "Xem thầy/cô làm mẫu trên máy. Chú ý bảng chọn Path."],
        ["Which operation is used each time?", "Mỗi lần dùng phép ghép nào?"]
      ],
      hoiGV: [["Which operation did you see in my demo?", "Em thấy phép ghép nào khi thầy/cô làm mẫu?", "Union, Difference… (tuỳ bài làm mẫu)."]],
      lenh: [["Watch carefully, then try it yourself.", "Xem kĩ rồi tự làm thử."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Bấm vào khung video để phát, có thể dừng để học sinh nói tên phép ghép bằng tiếng Anh."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Kiểm tra nhanh 3: các phép ghép", en: "Quick check 3: path operations" },
      khoi: [
        { hoi: {
          cau: { vi: "Phép ghép nào chỉ giữ phần chung của hai hình?", en: "Which operation keeps only the common part of two shapes?" },
          chon: [{ vi: "Union", en: "Union" }, { vi: "Difference", en: "Difference" }, { vi: "Intersection", en: "Intersection" }, { vi: "Exclusion", en: "Exclusion" }],
          dung: 2,
          giai: { vi: "Phép giao (Intersection, Ctrl + *).", en: "Intersection (Ctrl + *)." }
        } },
        { hoi: {
          cau: { vi: "Phím tắt của phép hiệu (Difference) là:", en: "The shortcut for Difference is:" },
          chon: [{ vi: "Ctrl + +", en: "Ctrl + +" }, { vi: "Ctrl + −", en: "Ctrl + −" }, { vi: "Ctrl + /", en: "Ctrl + /" }, { vi: "Ctrl + D", en: "Ctrl + D" }],
          dung: 1,
          giai: { vi: "Difference: Ctrl + −. Ctrl + D là tạo bản sao.", en: "Difference: Ctrl + −. Ctrl + D duplicates." }
        } },
        { hoi: {
          cau: { vi: "Các phép ghép nằm trong bảng chọn nào?", en: "Which menu has the path operations?" },
          chon: [{ vi: "Object", en: "Object" }, { vi: "Path", en: "Path" }, { vi: "Text", en: "Text" }, { vi: "Edit", en: "Edit" }],
          dung: 1,
          giai: { vi: "Bảng chọn Path (SGK tr. 71).", en: "The Path menu." }
        } },
        { hoi: {
          cau: { vi: "Phép cắt (Cut Path) cho kết quả là:", en: "Cut Path gives:" },
          chon: [{ vi: "Một hình mới có màu", en: "One new filled shape" }, { vi: "Các hình mới không có màu", en: "New pieces with no fill" }, { vi: "Phần giao của hai hình", en: "The overlap of the two shapes" }, { vi: "Hai hình như cũ", en: "The same two shapes" }],
          dung: 1,
          giai: { vi: "Cut Path cắt hình lớp dưới tại các điểm giao ở viền; các hình mới không có màu.", en: "Cut Path cuts the bottom shape at the crossing points; the new pieces have no fill." }
        } }
      ],
      giang: [["Let's check the path operations. Say the names in English.", "Cùng kiểm tra các phép ghép. Nói tên bằng tiếng Anh nhé."]],
      lenh: [["Work in pairs. You have two minutes.", "Làm theo cặp. Các em có hai phút."]]
    },

    /* ---- Thêm: làm theo hướng dẫn tiếng Anh – đám mây ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Làm theo hướng dẫn tiếng Anh: vẽ đám mây", en: "Follow the steps: draw a cloud" },
      khoi: [
        { ds: [
          { vi: "Chọn công cụ hình tròn (Circle tool).", en: "Select the Circle tool." },
          { vi: "Giữ Ctrl và kéo thả chuột để vẽ một hình tròn.", en: "Hold Ctrl and drag to draw a circle." },
          { vi: "Nhấn Ctrl + D để tạo bản sao, rồi kéo bản sao sang bên cạnh.", en: "Press Ctrl + D to duplicate it, then drag the copy to the side." },
          { vi: "Làm lại để có năm hoặc sáu hình tròn chồng lên nhau.", en: "Do it again until you have five or six overlapping circles." },
          { vi: "Nhấn Ctrl + A để chọn tất cả các hình tròn.", en: "Press Ctrl + A to select all the circles." },
          { vi: "Chọn Path > Union (Ctrl + +).", en: "Choose Path > Union (Ctrl + +)." },
          { vi: "Tô màu trắng hoặc xanh nhạt, đặt màu viền xám.", en: "Change the fill colour to white or light blue, and the stroke colour to grey." }
        ], so: true }
      ],
      giang: [["Listen and follow the steps to draw a cloud.", "Nghe và làm theo các bước để vẽ đám mây."]],
      hoiGV: [["Which operation did you use?", "Em đã dùng phép ghép nào?", "Union (phép hợp)."]],
      lenh: [["Show me your cloud.", "Cho thầy/cô xem đám mây của em."], ["Well done!", "Làm tốt lắm!"]],
      tu: [["overlap", "/ˌəʊvəˈlæp/", "chồng lên nhau"], ["copy", "/ˈkɒpi/", "bản sao"], ["light blue", "/laɪt bluː/", "xanh nhạt"]],
      meo: "Đây chính là câu hỏi SGK tr. 72 làm trên máy, hướng dẫn bằng tiếng Anh."
    },

    /* ---- Thêm: từ vựng công cụ ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Từ vựng: công cụ và lệnh Inkscape", en: "Vocabulary: Inkscape tools and commands" },
      khoi: [
        { bang: {
          dau: [{ vi: "Tiếng Anh (trong Inkscape)", en: "English (in Inkscape)" }, { vi: "Nghĩa", en: "Meaning" }, { vi: "Phím tắt", en: "Shortcut" }],
          hang: [
            [{ vi: "Rectangle tool", en: "Rectangle tool" }, { vi: "Công cụ hình chữ nhật", en: "draws rectangles and squares" }, { vi: "R", en: "R" }],
            [{ vi: "Circle (Ellipse) tool", en: "Circle (Ellipse) tool" }, { vi: "Công cụ hình tròn, elip, cung", en: "draws circles, ellipses and arcs" }, { vi: "E", en: "E" }],
            [{ vi: "Star and Polygon tool", en: "Star and Polygon tool" }, { vi: "Công cụ hình sao, đa giác", en: "draws stars and polygons" }, { vi: "*", en: "*" }],
            [{ vi: "Fill and Stroke", en: "Fill and Stroke" }, { vi: "Hộp thoại màu tô, màu vẽ", en: "the fill and stroke dialog" }, { vi: "Shift + Ctrl + F", en: "Shift + Ctrl + F" }],
            [{ vi: "Duplicate", en: "Duplicate" }, { vi: "Tạo bản sao", en: "makes a copy" }, { vi: "Ctrl + D", en: "Ctrl + D" }],
            [{ vi: "Path > Union", en: "Path > Union" }, { vi: "Phép hợp", en: "joins shapes" }, { vi: "Ctrl + +", en: "Ctrl + +" }],
            [{ vi: "Path > Difference", en: "Path > Difference" }, { vi: "Phép hiệu", en: "cuts the top shape out" }, { vi: "Ctrl + −", en: "Ctrl + −" }],
            [{ vi: "Path > Intersection", en: "Path > Intersection" }, { vi: "Phép giao", en: "keeps the overlap" }, { vi: "Ctrl + *", en: "Ctrl + *" }],
            [{ vi: "Path > Exclusion", en: "Path > Exclusion" }, { vi: "Phép hiệu đối xứng", en: "removes the overlap" }, { vi: "Ctrl + ^", en: "Ctrl + ^" }],
            [{ vi: "Path > Division", en: "Path > Division" }, { vi: "Phép chia", en: "cuts into pieces" }, { vi: "Ctrl + /", en: "Ctrl + /" }],
            [{ vi: "Path > Cut Path", en: "Path > Cut Path" }, { vi: "Phép cắt", en: "cuts the outline" }, { vi: "Ctrl + Alt + /", en: "Ctrl + Alt + /" }]
          ]
        } }
      ],
      giang: [
        ["Let's read the names of the tools and commands together.", "Chúng ta cùng đọc tên các công cụ và lệnh."],
        ["Repeat after me: Union, Difference, Intersection, Exclusion, Division, Cut Path.", "Đọc theo thầy/cô: Union, Difference, Intersection, Exclusion, Division, Cut Path."]
      ],
      hoiGV: [["What is Ctrl + D used for?", "Ctrl + D dùng để làm gì?", "To duplicate an object (tạo bản sao)."]],
      lenh: [["Repeat after me.", "Đọc theo thầy/cô."], ["Louder, please.", "To hơn nhé."]],
      tu: [["shortcut", "/ˈʃɔːtkʌt/", "phím tắt"], ["command", "/kəˈmɑːnd/", "lệnh"], ["menu", "/ˈmenjuː/", "bảng chọn"]],
      meo: "Phím tắt phép ghép theo SGK tr. 71–72; Shift + Ctrl + F hiện trên tiêu đề hộp thoại Fill and Stroke (Hình 12.3)."
    },

    /* ===== 32. Nhiệm vụ 1 ===== */
    {
      ppt: 32, tieu: { vi: "Thực hành – Nhiệm vụ 1: vẽ logo", en: "Practice – Task 1: draw a logo" },
      giang: [
        ["Task 1: draw a logo made of three thick red arcs.", "Nhiệm vụ 1: vẽ logo gồm ba cung tròn đỏ nét dày."],
        ["Draw a circle, drag the round handle to open it, and choose the open arc mode.", "Vẽ hình tròn, kéo nút tròn để mở hình, rồi chọn chế độ cung hở."],
        ["Make the stroke thick in Stroke style, duplicate it with Ctrl D, rotate and move the copies.", "Làm nét dày ở Stroke style, nhân bản bằng Ctrl + D, xoay và di chuyển các bản sao."]
      ],
      hoiGV: [
        ["Which tab do you use to make the arc thick?", "Dùng thẻ nào để làm cung dày lên?", "Stroke style – Width."],
        ["How many copies do you need?", "Cần mấy bản sao?", "Two copies – three arcs in total (hai bản sao, tổng ba cung)."]
      ],
      lenh: [["Start Task 1 now. You have eight minutes.", "Bắt đầu Nhiệm vụ 1. Các em có tám phút."]],
      tu: [["logo", "/ˈləʊɡəʊ/", "biểu trưng"], ["open arc", "/ˈəʊpən ɑːk/", "cung hở"], ["thick", "/θɪk/", "dày"]],
      meo: "Nhiệm vụ 1 SGK tr. 72–73 (Hình 13.8, 13.9). Bước 2 dùng công cụ chỉnh sửa nút (Node tool) hoặc kéo nút tròn của chính hình tròn."
    },

    /* ===== 33. Video nhiệm vụ 1 ===== */
    {
      ppt: 33, tieu: { vi: "Làm mẫu: vẽ logo", en: "Demo: drawing the logo" },
      giang: [["Watch me first, then do it yourself.", "Xem thầy/cô làm mẫu trên máy rồi tự làm."]],
      lenh: [["Raise your hand if you need help.", "Cần giúp thì giơ tay."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 34. Nhiệm vụ 2 ===== */
    {
      ppt: 34, tieu: { vi: "Thực hành – Nhiệm vụ 2: vẽ hình cây", en: "Practice – Task 2: draw a tree" },
      giang: [
        ["Task 2: draw the tree. Three circles make the top.", "Nhiệm vụ 2: vẽ hình cây. Ba hình tròn tạo tán cây."],
        ["For the trunk, draw a rectangle under two circles. Use Path, Difference twice.", "Thân cây: vẽ hình chữ nhật nằm dưới hai hình tròn, dùng Path > Difference hai lần."],
        ["Move the trunk under the top, select all four parts and choose Path, Union. Then colour it green.", "Đặt thân dưới tán, chọn cả bốn phần và chọn Path > Union. Rồi tô màu xanh."]
      ],
      hoiGV: [
        ["Why must the rectangle be on the bottom layer?", "Vì sao hình chữ nhật phải ở lớp dưới?", "Difference removes the top shape from the bottom shape (phép hiệu bỏ hình trên khỏi hình dưới)."],
        ["Which operation joins the four parts?", "Phép nào ghép bốn phần?", "Union."]
      ],
      lenh: [["Start Task 2. Help your partner if they need it.", "Bắt đầu Nhiệm vụ 2. Giúp bạn nếu bạn cần."]],
      tu: [["trunk", "/trʌŋk/", "thân cây"], ["green", "/ɡriːn/", "xanh lá"], ["twice", "/twaɪs/", "hai lần"]],
      meo: "Nhiệm vụ 2 SGK tr. 73 (Hình 13.10, 13.11)."
    },

    /* ===== 35. Video nhiệm vụ 2 ===== */
    {
      ppt: 35, tieu: { vi: "Làm mẫu: vẽ hình cây", en: "Demo: drawing the tree" },
      giang: [["Watch how the tree is made with Difference and Union.", "Xem cái cây được làm bằng Difference và Union thế nào."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 36. Nhiệm vụ 3 ===== */
    {
      ppt: 36, tieu: { vi: "Thực hành – Nhiệm vụ 3: vẽ hình cầu", en: "Practice – Task 3: draw a ball" },
      giang: [
        ["Task 3: draw a shiny black ball on a yellow square.", "Nhiệm vụ 3: vẽ quả cầu đen bóng trên nền vuông vàng."],
        ["Give the black circle a linear gradient, and the small white circle a radial gradient.", "Tô màu chuyển một hướng cho hình tròn đen, màu chuyển từ tâm cho hình tròn trắng nhỏ."],
        ["Make the white circle bigger and move it to the top left of the ball.", "Phóng to hình tròn trắng và đặt nó ở phía trên bên trái quả cầu."]
      ],
      hoiGV: [
        ["What makes the ball look shiny?", "Điều gì làm quả cầu trông bóng?", "The white radial gradient – the light spot (đốm sáng trắng màu chuyển từ tâm)."],
        ["Should the stroke have a colour?", "Màu vẽ có cần màu không?", "No – the stroke is transparent (không, màu vẽ trong suốt)."]
      ],
      lenh: [["Start Task 3. You have eight minutes.", "Bắt đầu Nhiệm vụ 3. Các em có tám phút."]],
      tu: [["shiny", "/ˈʃaɪni/", "bóng, sáng"], ["light spot", "/laɪt spɒt/", "đốm sáng"], ["sphere", "/sfɪə(r)/", "hình cầu"]],
      meo: "Nhiệm vụ 3 SGK tr. 73–74 (Hình 13.12, 13.13)."
    },

    /* ===== 37. Video nhiệm vụ 3 ===== */
    {
      ppt: 37, tieu: { vi: "Làm mẫu: vẽ hình cầu", en: "Demo: drawing the ball" },
      giang: [["Watch how the gradients are moved with the mouse.", "Xem cách kéo các điểm điều khiển màu chuyển bằng chuột."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 38. Luyện tập ===== */
    {
      ppt: 38, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Exercise 1: draw a star and change Rounded. Then draw a flower with a star and a circle.", "Bài 1: vẽ hình sao, đổi Rounded. Rồi vẽ bông hoa bằng hình sao và hình tròn."],
        ["Exercise 2: draw the spade shape. Exercise 3: draw a bunch of balloons.", "Bài 2: vẽ hình con bích. Bài 3: vẽ chùm bóng bay."],
        ["For the strings of the balloons, use the Pen tool, also called the Bezier tool.", "Dây bóng vẽ bằng công cụ bút (Pen/Bezier)."]
      ],
      hoiGV: [
        ["How can you draw the spade shape?", "Vẽ hình con bích thế nào?", "An upside-down heart (two circles + a square, Union) plus a trunk like the tree (trái tim lộn ngược + thân như thân cây)."],
        ["How do you make the shine on a balloon?", "Tạo mảng sáng trên quả bóng thế nào?", "Cut a circle with Difference, or use a radial gradient (cắt hình hoặc màu chuyển từ tâm)."]
      ],
      lenh: [["Choose one exercise and do it.", "Chọn một bài và làm."]],
      tu: [["flower", "/ˈflaʊə(r)/", "bông hoa"], ["spade", "/speɪd/", "con bích"], ["balloon", "/bəˈluːn/", "bóng bay"], ["Pen (Bezier) tool", "/pen ˈbeziə tuːl/", "công cụ bút vẽ đường"]],
      meo: "Luyện tập SGK tr. 74. Trên slide, chỗ “sử dụng công cụ để vẽ dây” thiếu biểu tượng công cụ (SGK in biểu tượng bút vẽ đường – Pen/Bezier, phím B). Lỗi nằm ở hình/biểu tượng nên trang web không sửa; bản dịch tiếng Anh đã ghi rõ Pen (Bezier) tool."
    },

    /* ===== 39. Video luyện tập ===== */
    {
      ppt: 39, tieu: { vi: "Làm mẫu: luyện tập", en: "Demo: exercises" },
      giang: [["Watch me on the computer and compare it with your drawing.", "Xem thầy/cô làm mẫu và so sánh với hình của em."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ===== 40. Vận dụng ===== */
    {
      ppt: 40, tieu: { vi: "Vận dụng", en: "Application" },
      giang: [
        ["Application 1: draw the slice of watermelon.", "Vận dụng 1: vẽ miếng dưa hấu."],
        ["Use half circles: Start 0 and End 180. Make three of them, smaller and smaller: dark green, light green and red. Add black seeds.", "Dùng nửa hình tròn: Start = 0, End = 180. Làm ba hình nhỏ dần: xanh đậm, xanh nhạt, đỏ. Thêm hạt đen."],
        ["Application 2: draw 3D-looking shapes with gradients.", "Vận dụng 2: vẽ hình trong không gian bằng màu chuyển."]
      ],
      hoiGV: [
        ["Which object is on the top layer of the watermelon?", "Đối tượng nào ở lớp trên cùng của miếng dưa?", "The black seeds (các hạt đen)."],
        ["How can you make a ball look 3D?", "Làm quả cầu trông có không gian thế nào?", "Use a radial gradient (dùng màu chuyển từ tâm)."]
      ],
      lenh: [["Finish this at home and send me your file.", "Làm tiếp ở nhà và gửi tệp cho thầy/cô."]],
      tu: [["watermelon", "/ˈwɔːtəmelən/", "dưa hấu"], ["seed", "/siːd/", "hạt"], ["half", "/hɑːf/", "một nửa"]],
      meo: "Vận dụng SGK tr. 74. Đây cũng là đáp án phần Khởi động SGK (Hình 13.1)."
    },

    /* ===== 41. Video vận dụng ===== */
    {
      ppt: 41, tieu: { vi: "Làm mẫu: vận dụng", en: "Demo: application" },
      giang: [["Look at the picture for ideas.", "Quan sát hình để lấy ý tưởng."]],
      meo: "Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: dùng AI đúng cách ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "AI tạo hình ảnh: dùng đúng cách", en: "AI image tools: use them wisely" },
      khoi: [
        { p: { vi: "Ví dụ câu lệnh (prompt) gửi công cụ AI tạo hình:", en: "Example prompt for an AI image tool:" } },
        { ma: "A simple flat vector logo for a school science club:\na green leaf inside a blue circle,\nonly 3 colours, no text, white background." },
        { ds: [
          { vi: "AI có thể tạo ảnh hoặc gợi ý ý tưởng logo trong vài giây, nhưng ảnh AI thường là ảnh điểm ảnh (bitmap), phóng to bị vỡ.", en: "AI can make a picture or logo idea in seconds, but AI pictures are usually bitmaps: they become blurry when you zoom in." },
          { vi: "Dùng ảnh AI làm mẫu, rồi tự vẽ lại bằng hình khối, phép ghép, màu chuyển trong Inkscape để được hình vectơ sắc nét, chỉnh sửa được.", en: "Use the AI picture as a model, then redraw it in Inkscape with shapes, path operations and gradients: you get a sharp vector you can edit." },
          { vi: "Tôn trọng bản quyền: không lấy logo, hình của người khác (kể cả ảnh AI bắt chước) làm sản phẩm của mình; ghi rõ khi có dùng AI.", en: "Respect copyright: do not use other people's logos or pictures (or AI copies of them) as your own work; say when you used AI." },
          { vi: "Không đưa ảnh khuôn mặt, thông tin cá nhân vào công cụ AI.", en: "Never upload photos of faces or personal information to AI tools." }
        ] }
      ],
      giang: [
        ["AI can give you ideas, but you are the designer.", "AI có thể cho em ý tưởng, nhưng em mới là người thiết kế."],
        ["Redraw the idea in Inkscape so that it is a real vector drawing.", "Vẽ lại ý tưởng trong Inkscape để có hình vectơ thật sự."]
      ],
      hoiGV: [
        ["Why should we redraw an AI picture in Inkscape?", "Vì sao nên vẽ lại ảnh AI trong Inkscape?", "To get a sharp vector we can edit, and to make it our own work (để có hình vectơ sắc nét, sửa được và là sản phẩm của mình)."],
        ["Can you use the logo of a famous brand in your project?", "Em có được dùng logo của thương hiệu nổi tiếng trong sản phẩm của mình không?", "No – it is protected by copyright (không, logo có bản quyền)."]
      ],
      tu: [["prompt", "/prɒmpt/", "câu lệnh gửi AI"], ["bitmap", "/ˈbɪtmæp/", "ảnh điểm ảnh"], ["copyright", "/ˈkɒpiraɪt/", "bản quyền"], ["redraw", "/ˌriːˈdrɔː/", "vẽ lại"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Nếu phòng máy không có Internet, chỉ cần trình chiếu ví dụ prompt và thảo luận. Nhắc lại Bài 11 (ứng xử, bản quyền trên mạng)."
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
            ["fill", "màu tô"],
            ["stroke", "màu vẽ (nét viền)"],
            ["gradient", "màu chuyển"],
            ["opacity", "độ trong suốt"],
            ["union", "phép hợp"],
            ["difference", "phép hiệu"],
            ["intersection", "phép giao"],
            ["duplicate", "tạo bản sao"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “stroke” mean in Inkscape?", "“Stroke” trong Inkscape nghĩa là gì?", "The outline colour of a shape (màu vẽ, nét viền)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: ôn tập 2 – hộp quà bí mật ---- */
    {
      them: true, phut: 7,
      tieu: { vi: "Ôn tập: Hộp quà bí mật", en: "Review: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Thuộc tính nào làm cong các đỉnh của hình sao?", en: "Which property makes the points of a star curved?" },
              chon: ["Corners", "Rounded", "Spoke ratio", "Randomized"], dung: 1,
              dap: { vi: "Rounded.", en: "Rounded." } },
            { cau: { vi: "Với hình chữ nhật, W là gì?", en: "For a rectangle, what is W?" },
              chon: ["Chiều rộng / width", "Chiều cao / height", "Bán kính góc / corner radius", "Góc / angle"], dung: 0,
              dap: { vi: "W (Width) là chiều rộng.", en: "W is the width." } },
            { cau: { vi: "Phép ghép nào bỏ phần giao nhau và giữ phần còn lại của hai hình?", en: "Which operation removes the overlap and keeps the rest of both shapes?" },
              chon: ["Union", "Intersection", "Exclusion", "Division"], dung: 2,
              dap: { vi: "Exclusion (phép hiệu đối xứng), Ctrl + ^.", en: "Exclusion, Ctrl + ^." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đọc to bằng tiếng Anh tên ba thẻ của hộp thoại Fill and Stroke.", en: "Read aloud the names of the three tabs of the Fill and Stroke dialog." },
              dap: { vi: "Fill, Stroke paint, Stroke style.", en: "Fill, Stroke paint, Stroke style." } },
            { cau: { vi: "Muốn vẽ ba phần tư hình tròn, đặt Start = 0 và End = ?", en: "To draw three quarters of a circle, set Start = 0 and End = ?" },
              chon: ["90", "180", "270", "360"], dung: 2,
              dap: { vi: "End = 270.", en: "End = 270." } },
            { cau: { vi: "Phím tắt tạo bản sao của đối tượng là gì?", en: "What is the shortcut to duplicate an object?" },
              chon: ["Ctrl + C", "Ctrl + D", "Ctrl + V", "Ctrl + A"], dung: 1,
              dap: { vi: "Ctrl + D.", en: "Ctrl + D." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Với phép hiệu (Difference), hình nào bị khoét?", en: "With Difference, which shape is cut?" },
              chon: ["Hình lớp trên / the top one", "Hình lớp dưới / the bottom one"], dung: 1,
              dap: { vi: "Hình lớp dưới bị hình lớp trên khoét.", en: "The bottom shape is cut by the top shape." } },
            { cau: { vi: "Thiết lập nào ở thẻ Stroke style tạo nét đứt?", en: "Which setting in the Stroke style tab makes a dashed line?" },
              chon: ["Width", "Dash", "Join", "Cap"], dung: 1,
              dap: { vi: "Dash.", en: "Dash." } },
            { cau: { vi: "Nêu cách vẽ đám mây trong Inkscape.", en: "How do you draw a cloud in Inkscape?" },
              dap: { vi: "Vẽ nhiều hình tròn chồng lên nhau, chọn tất cả, Path > Union.", en: "Draw several overlapping circles, select them all, then Path > Union." } }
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
      meo: "Các đội lần lượt chọn hộp. Câu trắc nghiệm: bấm phương án học sinh chọn, máy báo đúng/sai. Câu tự luận: nghe học sinh trả lời rồi bấm “💡 Đáp án”. Hết giờ thì dừng, không cần mở hết."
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
            { vi: "Màu tô và màu vẽ của một đối tượng có thể đặt độc lập với nhau.", en: "The fill and the stroke of an object can be set separately.", dung: true,
              giai: { vi: "Đúng (SGK tr. 70).", en: "True." } },
            { vi: "Spoke ratio là số cánh của hình sao.", en: "Spoke ratio is the number of points of a star.", dung: false,
              giai: { vi: "Sai. Số cánh là Corners; Spoke ratio là tỉ lệ bán kính trong và bán kính ngoài.", en: "False. The number of points is Corners; Spoke ratio is the ratio of the inner and outer radii." } },
            { vi: "Rx = Ry = 0 thì hình chữ nhật có góc vuông.", en: "If Rx = Ry = 0, the rectangle has square corners.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Phép giao (Intersection) giữ tất cả các phần thuộc hai hình.", en: "Intersection keeps every part of the two shapes.", dung: false,
              giai: { vi: "Sai. Đó là phép hợp (Union). Phép giao chỉ giữ phần chung.", en: "False. That is Union. Intersection keeps only the overlap." } },
            { vi: "Để chỉnh màu chuyển, nháy biểu tượng cây bút trong hộp thoại Fill and Stroke.", en: "To edit a gradient, click the pencil icon in the Fill and Stroke dialog.", dung: true,
              giai: { vi: "Đúng (SGK tr. 71).", en: "True." } },
            { vi: "Phép cắt (Cut Path) cho các hình mới có màu tô.", en: "Cut Path makes new pieces with a fill colour.", dung: false,
              giai: { vi: "Sai. Các hình mới không có màu.", en: "False. The new pieces have no fill." } },
            { vi: "Opacity = 100% nghĩa là đối tượng hoàn toàn trong suốt.", en: "Opacity = 100% means the object is fully transparent.", dung: false,
              giai: { vi: "Sai. 100% là đục hoàn toàn; 0% mới là trong suốt.", en: "False. 100% is fully solid; 0% is transparent." } },
            { vi: "Các phép ghép hình nằm trong bảng chọn Path.", en: "The path operations are in the Path menu.", dung: true,
              giai: { vi: "Đúng.", en: "True." } }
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
      meo: "Với câu sai, hỏi học sinh sửa lại cho đúng. Tùy thời gian, thầy/cô chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Ta có thể thay đổi thuộc tính của mỗi đối tượng được tạo từ công cụ có sẵn (W, H, Rx, Ry, Start, End, Corners, Rounded, Spoke ratio, Randomized).", en: "We can change the properties of every object made with a built-in tool (W, H, Rx, Ry, Start, End, Corners, Rounded, Spoke ratio, Randomized)." },
          { vi: "Có thể thiết lập màu tô, màu vẽ và các thuộc tính về màu tô, màu vẽ cho đối tượng (hộp thoại Fill and Stroke: Fill, Stroke paint, Stroke style).", en: "We can set the fill, the stroke and their properties (Fill and Stroke dialog: Fill, Stroke paint, Stroke style)." },
          { vi: "Trong Inkscape, ta có thể làm các phép ghép với các hình để thu được hình mới (bảng chọn Path: Union, Difference, Intersection, Exclusion, Division, Cut Path).", en: "In Inkscape we can combine shapes to make new shapes (Path menu: Union, Difference, Intersection, Exclusion, Division, Cut Path)." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: em vẽ một hình vuông, đặt một hình tròn lên trên rồi muốn khoét phần hình tròn khỏi hình vuông. Em dùng lệnh nào?", en: "Exit ticket: you draw a square and put a circle on top. You want to cut the circle out of the square. Which command do you use?" },
          chon: [{ vi: "Path > Union", en: "Path > Union" }, { vi: "Path > Difference", en: "Path > Difference" }, { vi: "Path > Intersection", en: "Path > Intersection" }, { vi: "Path > Cut Path", en: "Path > Cut Path" }],
          dung: 1,
          giai: { vi: "Difference: giữ phần hình lớp dưới (hình vuông) không thuộc hình lớp trên (hình tròn).", en: "Difference keeps the part of the bottom shape (the square) that is not in the top shape (the circle)." }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng (miếng dưa hấu) và đọc trước Bài 14: Làm việc với đối tượng đường và văn bản.", en: "Homework: finish the exercises and the watermelon, and read Lesson 14: Working with paths and text." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["Name three path operations in English.", "Kể tên ba phép ghép bằng tiếng Anh.", "Union, Difference, Intersection…"]
      ],
      lenh: [["Save your file before you leave.", "Lưu tệp trước khi ra về."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 42. Cảm ơn ===== */
    {
      ppt: 42, tieu: { vi: "Cảm ơn", en: "Thank you" },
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
              "shape",
              "/ʃeɪp/",
              "hình"
            ],
            [
              "radius",
              "/ˈreɪdiəs/",
              "bán kính (bo góc)"
            ],
            [
              "polygon",
              "/ˈpɒlɪɡən/",
              "đa giác"
            ],
            [
              "gradient",
              "/ˈɡreɪdiənt/",
              "màu chuyển sắc"
            ],
            [
              "opacity",
              "/əʊˈpæsəti/",
              "độ đục (không trong suốt)"
            ],
            [
              "union",
              "/ˈjuːniən/",
              "hợp (gộp hình)"
            ],
            [
              "difference",
              "/ˈdɪfrəns/",
              "hiệu (trừ hình)"
            ],
            [
              "intersection",
              "/ˌɪntəˈsekʃn/",
              "giao"
            ],
            [
              "path",
              "/pɑːθ/",
              "đường (path)"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "shape",
        "/ʃeɪp/",
        "hình"
      ],
      [
        "radius",
        "/ˈreɪdiəs/",
        "bán kính (bo góc)"
      ],
      [
        "polygon",
        "/ˈpɒlɪɡən/",
        "đa giác"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: shape.",
        "Các em nghe và nhắc lại: shape."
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
          "vi": "Phiếu từ vựng và Worksheet 13 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 13 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), tên thuộc tính và lệnh Inkscape bằng tiếng Anh, các slide “Follow the steps” và Worksheet 13. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh trong menu Path.",
        "en": "Level 2: the word list (slide 3), English names of Inkscape properties and commands, the “Follow the steps” slides and Worksheet 13. Beginner classes: Level 1 – only the word list and the Path menu command names."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "shape",
          "am": "/ʃeɪp/",
          "nghia": "hình",
          "cau": "Complex pictures are made of simple shapes."
        },
        {
          "tu": "radius",
          "am": "/ˈreɪdiəs/",
          "nghia": "bán kính (bo góc)",
          "cau": "Increase Rx and Ry to round the corners."
        },
        {
          "tu": "polygon",
          "am": "/ˈpɒlɪɡən/",
          "nghia": "đa giác",
          "cau": "A pentagon is a polygon with five corners."
        },
        {
          "tu": "gradient",
          "am": "/ˈɡreɪdiənt/",
          "nghia": "màu chuyển sắc",
          "cau": "A linear gradient goes from one colour to another."
        },
        {
          "tu": "opacity",
          "am": "/əʊˈpæsəti/",
          "nghia": "độ đục (không trong suốt)",
          "cau": "Lower the opacity to make the shape transparent."
        },
        {
          "tu": "union",
          "am": "/ˈjuːniən/",
          "nghia": "hợp (gộp hình)",
          "cau": "Union joins two shapes into one."
        },
        {
          "tu": "difference",
          "am": "/ˈdɪfrəns/",
          "nghia": "hiệu (trừ hình)",
          "cau": "Difference removes the top shape from the bottom one."
        },
        {
          "tu": "intersection",
          "am": "/ˌɪntəˈsekʃn/",
          "nghia": "giao",
          "cau": "Intersection keeps only the overlapping part."
        },
        {
          "tu": "path",
          "am": "/pɑːθ/",
          "nghia": "đường (path)",
          "cau": "Path operations combine shapes in Inkscape."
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
              "Select both shapes, then choose Path > Union.",
              "Set Rx and Ry to 20 to round the corners."
            ]
          },
          {
            "chucNang": {
              "vi": "Giải thích kết quả",
              "en": "Explaining results"
            },
            "mau": [
              "Difference removes the top shape from the bottom shape.",
              "Intersection keeps only the part where the shapes overlap."
            ]
          },
          {
            "chucNang": {
              "vi": "So sánh",
              "en": "Comparing"
            },
            "mau": [
              "This square has a gradient, but that one has a flat colour.",
              "The left square is more transparent than the right one."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả cách vẽ",
              "en": "Describing how you drew"
            },
            "mau": [
              "I made the cloud from four circles and used Union.",
              "I used Difference to cut a hole in the shape."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi đọc lệnh “Follow the steps”, khi giải thích kết quả phép toán đường và khi mô tả cách vẽ logo, cây, quả bóng.",
          "en": "Students use English when they read the “Follow the steps” instructions, explain path-operation results and describe how they drew the logo, tree and ball."
        }
      },
      "c4": {
        "content": {
          "vi": "Hình cơ bản và thuộc tính (chữ nhật, elip, đa giác, sao, xoắn, hộp 3D); tô màu, viền, chuyển sắc, độ trong suốt; phép toán đường: hợp, hiệu, giao, loại trừ, chia, cắt.",
          "en": "Basic shapes and properties (rectangle, ellipse, polygon, star, spiral, 3D box); fill, stroke, gradients, opacity; path operations: union, difference, intersection, exclusion, division, cut path."
        },
        "communication": {
          "vi": "Hướng dẫn thao tác, giải thích kết quả, so sánh, mô tả cách vẽ.",
          "en": "Give instructions, explain results, compare, describe how you drew."
        },
        "cognition": {
          "vi": "Phân tích hình phức tạp thành hình đơn giản; chọn phép toán phù hợp.",
          "en": "Break complex pictures into simple shapes; choose the right operation."
        },
        "culture": {
          "vi": "Sáng tạo logo, hình minh hoạ; dùng công cụ AI tạo ảnh có trách nhiệm, tôn trọng bản quyền.",
          "en": "Create logos and illustrations; use AI image tools responsibly and respect copyright."
        }
      },
      "phieu": {
        "tomTat": [
          "Each shape tool has properties on the tool controls bar: W, H, Rx, Ry for rectangles; Rx, Ry, Start, End for ellipses; corners and spoke ratio for polygons and stars.",
          "Fill is the colour inside a shape; stroke is its outline. The Fill and Stroke dialog (Ctrl+Shift+F) sets flat colours, gradients, patterns, stroke width and dashes.",
          "Opacity and blur make shapes transparent or soft; the Dropper copies a colour.",
          "Path operations combine shapes: Union, Difference, Intersection, Exclusion, Division, Cut Path.",
          "Complex pictures (clouds, logos, trees) are built from simple shapes and path operations."
        ],
        "viDu": {
          "de": "Draw a cloud in Inkscape.",
          "buoc": [
            "Step 1 – Draw four circles of different sizes that overlap.",
            "Step 2 – Select all four circles (Ctrl+A).",
            "Step 3 – Choose Path > Union; fill the cloud light blue and remove the stroke."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which path operation keeps only the part where two shapes overlap?",
            "chon": [
              "Union",
              "Difference",
              "Intersection",
              "Division"
            ],
            "dung": 2,
            "dap": "C. Intersection."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "gradient",
                "màu chuyển sắc"
              ],
              [
                "opacity",
                "độ đục"
              ],
              [
                "polygon",
                "đa giác"
              ],
              [
                "union",
                "hợp (gộp hình)"
              ]
            ],
            "dap": "1 – màu chuyển sắc; 2 – độ đục; 3 – đa giác; 4 – hợp."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "Rx and Ry round the corners of a rectangle.",
                "dung": true
              },
              {
                "en": "Difference removes the bottom shape from the top shape.",
                "dung": false
              },
              {
                "en": "A radial gradient spreads out from a centre point.",
                "dung": true
              },
              {
                "en": "Path operations work with only one object selected.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: Open the Fill and ______ dialog with Ctrl+Shift+F. Use Path > ______ to join shapes into one.",
            "dap": "Stroke; Union."
          },
          {
            "loai": "giaiThich",
            "de": "How can you draw a crescent moon with two circles? Write two English sentences.",
            "dap": "Example: Draw two circles that overlap and put the smaller one on top. Select both and choose Path > Difference."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 13 (Bổ sung các đối tượng đồ hoạ)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Điều chỉnh được thuộc tính hình cơ bản.",
            "en": "Adjusts the properties of basic shapes."
          },
          {
            "vi": "Tô màu, chuyển sắc, viền, độ trong suốt bằng hộp thoại Fill and Stroke.",
            "en": "Uses the Fill and Stroke dialog for colours, gradients, strokes and opacity."
          },
          {
            "vi": "Dùng được phép toán đường để tạo hình phức tạp.",
            "en": "Uses path operations to make complex shapes."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: gradient, opacity, union, difference, intersection.",
            "en": "Uses the key words correctly: gradient, opacity, union, difference, intersection."
          },
          {
            "vi": "Mô tả cách vẽ một hình bằng hai, ba câu tiếng Anh.",
            "en": "Describes how they drew a picture in two or three English sentences."
          }
        ],
        "exit": [
          {
            "vi": "Viết tên phép toán đường dùng để vẽ đám mây.",
            "en": "Write the path operation used to draw a cloud."
          },
          {
            "vi": "Nêu sự khác nhau giữa fill và stroke.",
            "en": "Give the difference between fill and stroke."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, cây vẽ từ hình tròn",
          "en": "Warm-up: objectives, key words, crossword, a tree made of circles"
        },
        "slide": [
          1,
          6
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; thấy hình phức tạp ghép từ hình đơn giản.",
          "en": "Know the objectives; meet the key words; see complex pictures made of simple shapes."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; cây vẽ từ hình tròn; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; the tree of circles; the outline."
        },
        "sanPham": {
          "vi": "HS kể được các hình tạo nên cái cây.",
          "en": "Ss name the shapes that make the tree."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4), chiếu hình cây (slide 5).",
            "en": "T introduces the objectives, models the words (slides 1–3), runs the crossword (slide 4) and shows the tree (slide 5).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS giải ô chữ; quan sát hình cây.",
            "en": "Ss solve the crossword and look at the tree.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời: “The tree is made of circles and a rectangle.”",
            "en": "Ss answer: “The tree is made of circles and a rectangle.”",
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
          "vi": "Hình thành kiến thức 1: hình cơ bản và thuộc tính",
          "en": "New knowledge 1: basic shapes and properties"
        },
        "slide": [
          7,
          14
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Điều chỉnh thuộc tính chữ nhật, elip, đa giác, sao, xoắn, hộp 3D.",
          "en": "Adjust the properties of rectangles, ellipses, polygons, stars, spirals and 3D boxes."
        },
        "noiDung": {
          "vi": "Chữ nhật; elip; đa giác và sao; xoắn, hộp 3D (mở rộng); Hoạt động 1; câu hỏi nhanh 1; câu hỏi bo tròn đỉnh sao.",
          "en": "Rectangles; ellipses; polygons and stars; spirals and 3D boxes (extension); Activity 1; Quick check 1; rounding a star's points."
        },
        "sanPham": {
          "vi": "Các hình HS vẽ từ công cụ Star.",
          "en": "Shapes Ss draw with the Star tool."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 7–11), giao Hoạt động 1 (slide 12).",
            "en": "T demonstrates (slides 7–11) and sets Activity 1 (slide 12).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thử đổi thuộc tính trên máy.",
            "en": "Ss change the properties on their computers.",
            "noi": [
              [
                "Change the number of corners.",
                "Đổi số đỉnh."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 1 (slide 13), trả lời câu hỏi (slide 14).",
            "en": "Ss do Quick check 1 (slide 13) and answer the question (slide 14).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt thuộc tính chính của từng hình.",
            "en": "T sums up the main properties of each shape.",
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
          "vi": "Hình thành kiến thức 2: màu tô và đường viền",
          "en": "New knowledge 2: fill and stroke"
        },
        "slide": [
          15,
          26
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Dùng hộp thoại Fill and Stroke; chuyển sắc; kiểu viền; Dropper, Blur, Opacity.",
          "en": "Use the Fill and Stroke dialog, gradients, stroke styles, the Dropper, Blur and Opacity."
        },
        "noiDung": {
          "vi": "Fill và stroke; hộp thoại; kiểu tô; mô hình màu; chỉnh chuyển sắc; kiểu viền; công cụ khác; Hoạt động 2; câu hỏi; câu hỏi nhanh 2; làm theo các bước.",
          "en": "Fill and stroke; the dialog; paint types; colour models; editing gradients; stroke styles; other tools; Activity 2; questions; Quick check 2; follow the steps."
        },
        "sanPham": {
          "vi": "Năm hình vuông được tô khác nhau.",
          "en": "Five squares with different paint."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV làm mẫu (slide 16–22), giao Hoạt động 2 (slide 23).",
            "en": "T demonstrates (slides 16–22) and sets Activity 2 (slide 23).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS so sánh năm hình vuông; làm theo các bước (slide 26).",
            "en": "Ss compare five squares and follow the steps (slide 26).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời câu hỏi (slide 24), câu hỏi nhanh 2 (slide 25).",
            "en": "Ss answer the questions (slide 24) and Quick check 2 (slide 25).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: Ctrl+Shift+F mở hộp thoại Fill and Stroke.",
            "en": "T concludes: Ctrl+Shift+F opens the Fill and Stroke dialog.",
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
          "vi": "Hình thành kiến thức 3: phép toán đường",
          "en": "New knowledge 3: path operations"
        },
        "slide": [
          27,
          39
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Dùng hợp, hiệu, giao, loại trừ, chia, cắt để tạo hình phức tạp.",
          "en": "Use union, difference, intersection, exclusion, division and cut path."
        },
        "noiDung": {
          "vi": "Hình phức tạp từ hình đơn giản; sáu phép toán; câu hỏi vẽ đám mây; làm mẫu; câu hỏi nhanh 3; làm theo các bước; từ vựng lệnh Inkscape.",
          "en": "Complex shapes from simple ones; six operations; drawing a cloud; demo; Quick check 3; follow the steps; vocabulary of Inkscape commands."
        },
        "sanPham": {
          "vi": "Đám mây và các hình thử phép toán.",
          "en": "A cloud and test shapes for each operation."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng và làm mẫu (slide 28–36).",
            "en": "T presents and demonstrates (slides 28–36).",
            "noi": [
              [
                "Select both shapes, then choose Path.",
                "Chọn cả hai hình rồi vào menu Path."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thử từng phép toán; vẽ đám mây (slide 38).",
            "en": "Ss try each operation and draw a cloud (slide 38).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS làm câu hỏi nhanh 3 (slide 37); đọc bảng lệnh (slide 39).",
            "en": "Ss do Quick check 3 (slide 37) and read the command list (slide 39).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: thứ tự trên/dưới ảnh hưởng kết quả hiệu.",
            "en": "T concludes: the top/bottom order matters for Difference.",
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
          "vi": "Thực hành và vận dụng: logo, cây, quả bóng, quả dưa hấu",
          "en": "Practice and application: logo, tree, ball, watermelon"
        },
        "slide": [
          40,
          50
        ],
        "tiet": 3,
        "mucTieu": {
          "vi": "Vận dụng hình cơ bản, màu và phép toán đường để vẽ.",
          "en": "Apply shapes, colours and path operations to draw."
        },
        "noiDung": {
          "vi": "Nhiệm vụ 1–3 và làm mẫu; bài tập; vận dụng dưa hấu; dùng công cụ AI tạo ảnh có trách nhiệm.",
          "en": "Tasks 1–3 with demos; exercises; the watermelon application; using AI image tools wisely."
        },
        "sanPham": {
          "vi": "Logo, cây, quả bóng, dưa hấu.",
          "en": "A logo, a tree, a ball, a watermelon."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao nhiệm vụ (slide 40, 42, 44), bài tập (slide 46), vận dụng (slide 48).",
            "en": "T sets the tasks (slides 40, 42, 44), exercises (slide 46) and application (slide 48).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS vẽ; xem làm mẫu sau khi thử (slide 41, 43, 45, 47, 49).",
            "en": "Ss draw and watch the demos after trying (slides 41, 43, 45, 47, 49).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS mô tả cách vẽ: “I made … with …”.",
            "en": "Ss describe how they drew: “I made … with …”.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt; nhắc dùng AI tạo ảnh phải ghi rõ và tôn trọng bản quyền (slide 50).",
            "en": "T concludes and reminds Ss to label AI images and respect copyright (slide 50).",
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
          51,
          55
        ],
        "tiet": 3,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 13; chuẩn bị Bài 14.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 13; preparing Lesson 14."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 51–53), chiếu tổng kết (slide 54).",
            "en": "T runs the games (slides 51–53) and shows the summary (slide 54).",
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
            "vi": "GV nhận xét, giao Worksheet 13, dặn chuẩn bị Bài 14 (slide 55).",
            "en": "T comments, sets Worksheet 13 and asks Ss to prepare Lesson 14 (slide 55).",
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
