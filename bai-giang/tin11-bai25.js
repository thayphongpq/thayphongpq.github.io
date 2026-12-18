/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 25. Phần mềm chỉnh sửa ảnh · 2 tiết (90 phút) · Chủ đề 7
   Nguồn: SGK Tin học 11 KNTT trang 116–121 (qua trang tóm tắt tin-hoc/tin11-bai25.html, đã đối chiếu tên lệnh với hướng dẫn GIMP bản mới). Chưa đối chiếu với tệp PowerPoint Bài 25 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11); hình là sơ đồ giản lược do trang web vẽ.
   Thầy kiểm tra giúp: phiên bản GIMP ở phòng máy (SGK dùng 2.10.24; bản mới mở sẵn chế độ một cửa sổ, lệnh xuất là File → Export As…); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng.
   Hai chương trình Python tự viết: tính kích thước in theo dpi; mô phỏng ảnh điểm ảnh bằng kí tự (cắt, xoay, phóng to).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai25/. */
window.BAI_GIANG = {
  ma: "tin11-bai25",
  tieuDe: { vi: "Bài 25. Phần mềm chỉnh sửa ảnh", en: "Lesson 25. Photo editing software" },
  tomTat: "../tin-hoc/tin11-bai25.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy cài GIMP (bản mới nhất có thể); một ảnh bị nghiêng và vài ảnh mẫu cho HS; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with GIMP (the newest version possible); a tilted photo and some sample photos for Ss; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 25 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 25 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi, máy tính cầm tay.", en: "Informatics 11 textbook (Applied Informatics), notebook, calculator." },
        { vi: "Một hai ảnh tự chụp (chép vào máy hoặc USB).", en: "One or two photos you took (on the computer or a USB drive)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của GIMP và một phần Worksheet 25. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS giải thích phép tính dpi bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, GIMP's English interface and part of Worksheet 25. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss explain dpi calculations in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 25 và giao diện GIMP; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "pixel", am: "/ˈpɪksl/", nghia: "điểm ảnh", cau: "A bitmap image is made of pixels." },
        { tu: "resolution", am: "/ˌrezəˈluːʃn/", nghia: "độ phân giải", cau: "Photos for printing need a resolution of 300 dpi." },
        { tu: "crop", am: "/krɒp/", nghia: "cắt (ảnh)", cau: "Crop the photo to keep only the houses." },
        { tu: "rotate", am: "/rəʊˈteɪt/", nghia: "xoay", cau: "Rotate the photo so the street is straight." },
        { tu: "zoom in", am: "/zuːm ɪn/", nghia: "phóng to (khi xem)", cau: "Zoom in to see the details." },
        { tu: "scale", am: "/skeɪl/", nghia: "thay đổi kích thước theo tỉ lệ", cau: "Use Scale Image to change the size." },
        { tu: "export", am: "/ɪkˈspɔːt/", nghia: "xuất ra (tệp)", cau: "Export the image as a JPG file." },
        { tu: "layer", am: "/ˈleɪə(r)/", nghia: "lớp (ảnh)", cau: "An xcf file can store many layers." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Tính toán", en: "Calculating" }, mau: ["The print size is the number of pixels divided by the resolution.", "3000 divided by 300 is 10, so the photo is 10 inches wide."] },
          { chucNang: { vi: "Mô tả thao tác", en: "Describing actions" }, mau: ["I chose the Crop tool and dragged a frame around the houses.", "Then I pressed Enter to crop."] },
          { chucNang: { vi: "So sánh", en: "Comparing" }, mau: ["The higher the resolution, the smaller the printed photo.", "This photo is sharper because it has more pixels."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên công cụ Zoom, Crop, Rotate, Scale Image, Export As và khi đọc kết quả hai chương trình trên trang.", en: "Ss use English when they read the tool names Zoom, Crop, Rotate, Scale Image and Export As and the output of the two programs on the page." }
      },
      c4: {
        content: { vi: "Ảnh số, điểm ảnh, độ phân giải (dpi), megapixel; phần mềm GIMP, giao diện, tệp xcf; phóng to, thu nhỏ, thay đổi kích thước và độ phân giải, xoay, cắt, xuất tệp jpg.", en: "Digital images, pixels, resolution (dpi) and megapixels; GIMP, its interface and xcf files; zooming, scaling, changing resolution, rotating, cropping and exporting to jpg." },
        communication: { vi: "Dùng mẫu câu ở mục b để tính toán, mô tả thao tác, so sánh.", en: "Use the frames in b) to calculate, describe actions and compare." },
        cognition: { vi: "Tính kích thước in từ số điểm ảnh và dpi; suy luận khi đổi độ phân giải thì số điểm ảnh không đổi; chọn bố cục khi cắt ảnh.", en: "Calculate print size from pixels and dpi; reason that changing resolution keeps the pixel count; choose a good composition when cropping." },
        culture: { vi: "Ảnh kỉ yếu lớp, cảnh phố phường; trung thực khi chỉnh sửa ảnh, tôn trọng quyền hình ảnh.", en: "Class yearbook photos and street scenes; honesty when editing photos and respect for people's image rights." }
      },
      phieu: {
        tomTat: [
          "A bitmap image is a set of pixels; each pixel has a position and a colour value.",
          "Resolution is usually given in dots (pixels) per inch; print size = number of pixels ÷ resolution.",
          "GIMP is a free, open-source bitmap editor; its own file type is xcf, which keeps layers.",
          "Basic tools: Zoom, Scale Image (size and resolution), Rotate (Shift+R), Crop (Shift+C, then Enter); File → Export As… makes a jpg or png."
        ],
        viDu: {
          de: "A photo has 1200 × 1800 pixels. How big is it printed at 400 dpi?",
          buoc: [
            "Step 1 – Print size = pixels ÷ resolution.",
            "Step 2 – Width: 1200 ÷ 400 = 3 inches; height: 1800 ÷ 400 = 4.5 inches.",
            "Step 3 – The print is about 3 × 4.5 inches; at 300 dpi it would be 4 × 6 inches."
          ]
        },
        cau: [
          { loai: "chon", de: "Which software should you use to fix a dark photo?", chon: ["GIMP", "Inkscape", "PowerPoint", "HeidiSQL"], dung: 0, dap: "A. GIMP, a bitmap image editor." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["pixel", "điểm ảnh"], ["crop", "cắt ảnh"], ["rotate", "xoay"], ["resolution", "độ phân giải"]], dap: "1 – điểm ảnh; 2 – cắt ảnh; 3 – xoay; 4 – độ phân giải." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Changing the resolution in Scale Image keeps the number of pixels.", dung: true }, { en: "Save in GIMP creates a jpg file.", dung: false }, { en: "A 2560 × 1920 photo has about 5 megapixels.", dung: true }, { en: "The higher the dpi, the larger the printed photo.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "A photo has 3000 × 2000 pixels. What is its print size at 150 dpi?", dap: "3000 ÷ 150 = 20 inches; 2000 ÷ 150 ≈ 13.33 inches." },
          { loai: "giaiThich", de: "Explain in English why a 600 × 600 photo printed at 100 dpi is twice as wide as at 200 dpi.", dap: "Print size = pixels ÷ dpi: 600 ÷ 100 = 6 inches and 600 ÷ 200 = 3 inches, so each side is twice as long (four times the area)." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 25, trang 116–121; hướng dẫn chính thức GIMP (docs.gimp.org)."
      },
      danhGia: {
        vatLi: [
          { vi: "Tính được kích thước in, số điểm ảnh, megapixel.", en: "Calculates print size, pixel counts and megapixels." },
          { vi: "Phóng to, thu nhỏ, thay đổi kích thước và độ phân giải ảnh trong GIMP.", en: "Zooms, scales and changes the resolution of an image in GIMP." },
          { vi: "Xoay, cắt ảnh và xuất được tệp jpg.", en: "Rotates and crops a photo and exports a jpg file." }
        ],
        ngonNgu: [
          { vi: "Dùng divided by, the higher… the smaller khi tính toán, so sánh.", en: "Uses divided by and the higher… the smaller to calculate and compare." },
          { vi: "Dùng đúng pixel, resolution, crop, rotate, export.", en: "Uses pixel, resolution, crop, rotate and export correctly." }
        ],
        exit: [
          { vi: "Ảnh 2400 × 1800 điểm ảnh in ở 300 dpi có kích thước bao nhiêu inch?", en: "What is the print size of a 2400 × 1800 photo at 300 dpi?" },
          { vi: "Lệnh nào tạo tệp jpg trong GIMP?", en: "Which command makes a jpg file in GIMP?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: ảnh bị nghiêng", en: "Warm-up: a tilted photo" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu phần mềm và chức năng cần để sửa ảnh nghiêng.", en: "Know the objectives; meet the key words; name the software and functions needed to fix a tilted photo." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; ảnh nghiêng Hình 25.1; trò ghép thẻ.", en: "Objectives; the 8-word list; the tilted photo (Figure 25.1); the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), chiếu ảnh nghiêng (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), shows the tilted photo (slide 5) and explains the matching game (slide 6).", noi: [["How can we keep only the houses?", "Làm sao chỉ giữ lại dãy nhà?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Which tools do we need?", "Cần những công cụ nào?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["We rotate it, then crop it.", "Xoay rồi cắt."]] },
          ketLuan: { vi: "GV chốt: phần mềm chỉnh sửa ảnh, ví dụ GIMP.", en: "T concludes: photo editing software such as GIMP.", noi: [["Today we meet GIMP.", "Hôm nay ta làm quen GIMP."]] }
        } },
      { ten: { vi: "Ảnh số và phần mềm GIMP", en: "Digital images and GIMP" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu điểm ảnh, độ phân giải, megapixel; nhận biết giao diện GIMP; phóng to, thay đổi kích thước, độ phân giải.", en: "Understand pixels, resolution and megapixels; recognise GIMP's interface; zoom, scale and change resolution." },
        noiDung: { vi: "Ảnh số, công thức dpi; giao diện GIMP; chương trình tính kích thước in; Nhiệm vụ 1, 2; Đúng/Sai.", en: "Digital images and dpi formulas; GIMP's interface; the print-size program; Tasks 1 and 2; true/false." },
        sanPham: { vi: "Lời giải câu hỏi 600 × 600; ảnh đã đổi độ phân giải.", en: "The answer to the 600 × 600 question; an image with a new resolution." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng ảnh số (slide 7), giới thiệu giao diện (slide 8), giao chạy chương trình (slide 9), làm mẫu Nhiệm vụ 1, 2 (slide 10).", en: "T explains digital images (slide 7), introduces the interface (slide 8), sets the program (slide 9) and demonstrates Tasks 1 and 2 (slide 10).", noi: [["Pixels divided by dpi gives inches.", "Số điểm ảnh chia dpi được số inch."]] },
          thucHien: { vi: "HS tính bằng tay rồi kiểm tra bằng chương trình; làm Nhiệm vụ 1, 2 trên GIMP.", en: "Ss calculate by hand, then check with the program; they do Tasks 1 and 2 in GIMP.", noi: [["Did the number of pixels change?", "Số điểm ảnh có đổi không?"]] },
          baoCao: { vi: "Nhóm trình bày phép tính; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present their calculations; the class plays true/false (slide 11).", noi: [["The photo is 6 inches wide at 100 dpi.", "Ở 100 dpi ảnh rộng 6 inch."]] },
          ketLuan: { vi: "GV chốt: đổi độ phân giải không đổi số điểm ảnh; đổi kích thước thì số điểm ảnh đổi.", en: "T concludes: changing resolution keeps the pixels; changing size changes them.", noi: [["Resolution changes the print size, not the pixels.", "Độ phân giải đổi kích thước in, không đổi điểm ảnh."]] }
        } },
      { ten: { vi: "Xoay, cắt, xuất ảnh; luyện tập, vận dụng", en: "Rotating, cropping, exporting; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Xoay, cắt ảnh, xuất tệp jpg; tính độ phân giải để in vừa giấy.", en: "Rotate and crop a photo and export a jpg; calculate the resolution to fit a sheet of paper." },
        noiDung: { vi: "Nhiệm vụ 3; chương trình mô phỏng điểm ảnh; xuất ảnh và lỗi thường gặp; luyện tập, vận dụng; AI.", en: "Task 3; the pixel simulation program; exporting and common errors; practice and application; AI." },
        sanPham: { vi: "Tệp ảnh jpg đã xoay, cắt; bảng kết quả luyện tập.", en: "A rotated and cropped jpg; the practice results table." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu xoay, cắt (slide 12), giao chạy chương trình (slide 13), hướng dẫn xuất ảnh (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T demonstrates rotating and cropping (slide 12), sets the program (slide 13), shows exporting (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Shift+R to rotate, Shift+C to crop.", "Shift+R để xoay, Shift+C để cắt."]] },
          thucHien: { vi: "HS sửa ảnh nghiêng, xuất jpg; giải bài luyện tập.", en: "Ss fix the tilted photo and export a jpg; they solve the practice questions.", noi: [["Press Enter to finish the crop.", "Nhấn Enter để hoàn thành việc cắt."]] },
          baoCao: { vi: "Vài HS chiếu ảnh trước và sau; nhóm đọc kết quả luyện tập.", en: "Some Ss show their photos before and after; groups read the practice results.", noi: [["Before, the street was tilted; now it is straight.", "Trước phố bị nghiêng, giờ đã thẳng."]] },
          ketLuan: { vi: "GV chốt quy trình xoay → cắt → xuất; Save chỉ tạo xcf.", en: "T sums up rotate → crop → export; Save only makes xcf.", noi: [["Export As for jpg, Save for xcf.", "Export As cho jpg, Save cho xcf."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ PIXEL.", en: "A 6-box game; the PIXEL crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá PIXEL.", en: "Mystery box answers; the keyword PIXEL." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; sửa một ảnh tự chụp; chuẩn bị Bài 26.", en: "Key points; editing a photo you took; preparing for Lesson 26." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 26 (slide 20).", en: "T comments and asks Ss to prepare Lesson 26 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video", en: "Topic 7. Photo editing and video making software" },
      tieu: { vi: "Bài 25. Phần mềm chỉnh sửa ảnh", en: "Lesson 25. Photo editing software" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. A new topic today: photos and videos.", "Chào cả lớp. Hôm nay sang chủ đề mới: ảnh và video."],
        ["We start with the pixel and a free program called GIMP.", "Ta bắt đầu từ điểm ảnh và phần mềm miễn phí GIMP."]
      ],
      lenh: [["Start GIMP on your computer.", "Khởi động GIMP trên máy."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Làm quen với phần mềm chỉnh sửa ảnh.", en: "Get to know photo editing software." },
          { vi: "Thực hiện được một số thao tác cơ bản với ảnh: phóng to, thu nhỏ, xoay, cắt ảnh.", en: "Do some basic operations: zoom in and out, rotate and crop a photo." }
        ] }
      ],
      giang: [["By the end, you will turn a tilted photo into a good one.", "Cuối bài, em sẽ biến một ảnh nghiêng thành ảnh đẹp."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Chỉnh sửa ảnh số; chọn kích thước, độ phân giải phù hợp mục đích.", en: "Edit digital photos; choose a size and resolution that fit the purpose." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết công cụ AI sửa ảnh; trung thực, không dùng ảnh sửa để lừa dối.", en: "Know about AI photo tools; be honest and never use edited photos to deceive." }]
          ] } }
      ],
      giang: [["Editing is fine; deceiving people with edited photos is not.", "Chỉnh sửa thì được; dùng ảnh sửa để lừa người khác thì không."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["pixel", "/ˈpɪksl/", "điểm ảnh"],
            ["resolution", "/ˌrezəˈluːʃn/", "độ phân giải"],
            ["crop", "/krɒp/", "cắt (ảnh)"],
            ["rotate", "/rəʊˈteɪt/", "xoay"],
            ["zoom in", "/zuːm ɪn/", "phóng to"],
            ["scale", "/skeɪl/", "đổi kích thước theo tỉ lệ"],
            ["export", "/ɪkˈspɔːt/", "xuất ra (tệp)"],
            ["layer", "/ˈleɪə(r)/", "lớp (ảnh)"]
          ] } }
      ],
      tu: [["resolution", "/ˌrezəˈluːʃn/", "độ phân giải"], ["pixel", "/ˈpɪksl/", "điểm ảnh"]],
      giang: [["Pixel comes from picture element.", "Pixel bắt nguồn từ picture element, phần tử ảnh."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Chỉ giữ lại dãy nhà trong ảnh?", en: "Keeping only the houses in the photo?" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai25/tin11-h25-1.svg", alt: "Ảnh dãy nhà bị nghiêng", chu: { vi: "Hình 25.1. Một ảnh bị nghiêng (hình vẽ mô phỏng)", en: "Figure 25.1. A tilted photo (drawn simulation)" } }],
          [{ p: { vi: "Muốn chỉ lấy phần dãy nhà, em dùng phần mềm nào? Phần mềm đó có những chức năng gì?", en: "To keep only the houses, which software would you use? What can it do?" } },
          { ds: [
            { vi: "Phần mềm chỉnh sửa ảnh, ví dụ **GIMP**.", en: "Photo editing software, for example **GIMP**." },
            { vi: "Xoay cho thẳng, cắt bỏ phần thừa, phóng to để quan sát.", en: "Rotate it straight, crop the extra parts, zoom in to look." },
            { vi: "Đổi kích thước, độ phân giải; xuất ra tệp jpg, png.", en: "Change the size and resolution; export a jpg or png file." }
          ] }]
        ] }
      ],
      giang: [["First we must understand what a digital photo is made of.", "Trước hết phải hiểu ảnh số được tạo từ gì."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["pixel", "điểm ảnh"],
          ["resolution", "độ phân giải"],
          ["crop", "cắt ảnh"],
          ["rotate", "xoay"],
          ["export", "xuất ra tệp"],
          ["layer", "lớp ảnh"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Ảnh số", en: "Period 1 · 1. Digital images" },
      tieu: { vi: "Điểm ảnh, độ phân giải và megapixel", en: "Pixels, resolution and megapixels" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Ảnh bitmap** (bmp, jpeg, png, gif, psd…) là tập hợp các **điểm ảnh** (pixel); mỗi điểm có vị trí (x, y) và một bộ giá trị màu, cường độ.", en: "A **bitmap image** (bmp, jpeg, png, gif, psd…) is a set of **pixels**; each has a position (x, y) and colour and intensity values." },
            { vi: "**Độ phân giải:** số điểm ảnh trên một inch (dpi, ppi); ảnh để in thường ít nhất 300 dpi.", en: "**Resolution:** pixels per inch (dpi, ppi); photos for printing usually need at least 300 dpi." },
            { vi: "**Megapixel** = một triệu điểm ảnh: 2560 × 1920 = 4 915 200 ≈ 5 megapixel.", en: "**Megapixel** = one million pixels: 2560 × 1920 = 4,915,200 ≈ 5 megapixels." }
          ] }],
          [{ bang: {
            dau: [{ vi: "Muốn tính", en: "To find" }, { vi: "Công thức", en: "Formula" }],
            hang: [
              [{ vi: "Số điểm ảnh mỗi chiều", en: "Pixels per side" }, { vi: "inch × dpi: 4 × 300 = 1200", en: "inches × dpi: 4 × 300 = 1200" }],
              [{ vi: "Kích thước in", en: "Print size" }, { vi: "điểm ảnh ÷ dpi: 1800 ÷ 400 = 4,5 inch", en: "pixels ÷ dpi: 1800 ÷ 400 = 4.5 inches" }],
              [{ vi: "Tổng số điểm ảnh", en: "Total pixels" }, { vi: "ngang × dọc", en: "width × height" }]
            ] } },
          { hoi: { cau: { vi: "Ảnh 600 × 600 in ở 100 dpi to gấp mấy lần (mỗi chiều) khi in ở 200 dpi?", en: "A 600 × 600 photo printed at 100 dpi is how many times wider than at 200 dpi?" }, chon: [{ vi: "Bằng nhau", en: "The same" }, { vi: "2 lần", en: "2 times" }, { vi: "4 lần", en: "4 times" }], dung: 1, giai: { vi: "6 inch so với 3 inch: mỗi chiều gấp 2 (diện tích gấp 4).", en: "6 inches versus 3 inches: twice each side (four times the area)." } } }]
        ] }
      ],
      giang: [["The higher the resolution, the sharper the image, and the bigger the file.", "Độ phân giải càng cao, ảnh càng nét và tệp càng lớn."]],
      hoiGV: [["Is a 48-megapixel phone camera always better?", "Camera điện thoại 48 megapixel luôn tốt hơn?", "Nhiều điểm ảnh in được cỡ lớn hơn, nhưng chất lượng còn phụ thuộc ống kính, cảm biến, ánh sáng."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Phần mềm GIMP", en: "Period 1 · 2. The GIMP software" },
      tieu: { vi: "Giao diện của GIMP", en: "GIMP's interface" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai25/tin11-h25-2.svg", alt: "Chế độ một cửa sổ của GIMP", chu: { vi: "Hình 25.2. Chế độ một cửa sổ của GIMP (giản lược)", en: "Figure 25.2. GIMP in single-window mode (simplified)" } },
          { p: { vi: "GIMP (GNU Image Manipulation Program): miễn phí, nguồn mở; tải ở gimp.org/downloads. Tệp riêng là **xcf** (lưu nhiều lớp, độ trong suốt…); mở được bmp, jpeg, png…", en: "GIMP (GNU Image Manipulation Program): free and open-source; download from gimp.org/downloads. Its own file is **xcf** (keeps layers, transparency…); it also opens bmp, jpeg, png…" } }],
          [{ ds: [
            { vi: "**Thanh bảng chọn:** mở, lưu tệp và các lệnh khác.", en: "**Menu bar:** open, save and other commands." },
            { vi: "**Bảng công cụ** và **hộp tuỳ chọn công cụ** bên dưới.", en: "**Toolbox**, with the **tool options** below it." },
            { vi: "**Vùng hiển thị ảnh:** có thể xem trước – sau (Split view).", en: "**Image area:** before and after can be compared (Split view)." },
            { vi: "**Các hộp chức năng:** Brushes, Patterns, Gradients; Layers, Channels.", en: "**Docks:** Brushes, Patterns, Gradients; Layers, Channels." },
            { vi: "Bật, tắt chế độ một cửa sổ: **Windows → Single-Window Mode** (bản mới bật sẵn; SGK ghi mặc định nhiều cửa sổ).", en: "Single-window mode on or off: **Windows → Single-Window Mode** (on by default in new versions; the textbook says multi-window)." }
          ] }]
        ] }
      ],
      giang: [["Inkscape from grade 10 draws vectors; GIMP edits pixels.", "Inkscape ở lớp 10 vẽ vectơ; GIMP sửa điểm ảnh."]],
      hoiGV: [["To fix a dark photo, GIMP, Inkscape or PowerPoint?", "Sửa ảnh thiếu sáng: GIMP, Inkscape hay PowerPoint?", "GIMP – phần mềm chỉnh sửa ảnh bitmap."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: tính kích thước in (Python)", en: "Hands-on: calculating print size (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ ba số: chiều ngang, chiều dọc (điểm ảnh) và độ phân giải (dpi), cách nhau dấu cách.", en: "Type three numbers: width, height (pixels) and resolution (dpi), separated by spaces." },
          { vi: "Tính bằng tay trước, rồi chạy để kiểm tra. Lần đầu có thể chờ vài giây.", en: "Calculate by hand first, then run to check. The first run may take a few seconds." }
        ] },
        { py: "so = input(\"Width Height dpi: \").split()\nif len(so) != 3 or not all(x.isdigit() and int(x) > 0 for x in so):\n    print(\"Please type three positive whole numbers, e.g. 3000 2000 300\")\nelse:\n    ngang, doc, dpi = map(int, so)\n    in_ngang = ngang / dpi\n    in_doc = doc / dpi\n    print(\"Total pixels:\", format(ngang * doc, \",\"), \"=\", round(ngang * doc / 1_000_000, 1), \"megapixels\")\n    print(\"Print size :\", round(in_ngang, 2), \"x\", round(in_doc, 2), \"inches\")\n    print(\"           =\", round(in_ngang * 2.54, 1), \"x\", round(in_doc * 2.54, 1), \"cm\")\n    if dpi < 300:\n        print(\"Note: below 300 dpi, the print may not look sharp.\")", vao: "3000 2000 300" },
        { hoi: { cau: { vi: "Gõ `2560 1920 72` rồi `2560 1920 300`. Điều gì không đổi?", en: "Type `2560 1920 72`, then `2560 1920 300`. What stays the same?" }, chon: [{ vi: "Kích thước in", en: "The print size" }, { vi: "Tổng số điểm ảnh", en: "The total number of pixels" }, { vi: "Cả hai", en: "Both" }], dung: 1, giai: { vi: "Vẫn 4 915 200 điểm ảnh; chỉ kích thước in thay đổi.", en: "Still 4,915,200 pixels; only the print size changes." } } }
      ],
      giang: [["The program uses exactly the textbook formula: pixels divided by dpi.", "Chương trình dùng đúng công thức SGK: điểm ảnh chia dpi."]],
      lenh: [["Try the four resolutions of the practice question: 72, 150, 300, 600.", "Thử bốn độ phân giải của bài luyện tập: 72, 150, 300, 600."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Nhiệm vụ 1, 2", en: "Period 1 · Tasks 1 and 2" },
      tieu: { vi: "Phóng to, thu nhỏ; thay đổi kích thước và độ phân giải", en: "Zooming; changing size and resolution" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Nhiệm vụ 1:** File → Open (hoặc kéo thả) → công cụ **Zoom** (kính lúp), chọn Zoom in/Zoom out → nháy vào ảnh. Hoặc giữ **Ctrl** và lăn chuột.", en: "**Task 1:** File → Open (or drag and drop) → **Zoom** tool (magnifier), choose Zoom in or Zoom out → click the image. Or hold **Ctrl** and scroll." } },
          { hinh: "tin11-bai25/tin11-h25-3.svg", alt: "Tuỳ chọn công cụ Zoom", chu: { vi: "Hình 25.3. Tuỳ chọn công cụ Zoom", en: "Figure 25.3. Zoom tool options" } }],
          [{ p: { vi: "**Nhiệm vụ 2:** **Image → Scale Image** → đổi Width, Height hoặc X/Y resolution → Scale.", en: "**Task 2:** **Image → Scale Image** → change Width, Height or X/Y resolution → Scale." } },
          { bang: {
            dau: [{ vi: "Thiết đặt", en: "Setting" }, { vi: "Điểm ảnh", en: "Pixels" }, { vi: "Kích thước in", en: "Print size" }],
            hang: [
              ["72 dpi", "3120 × 3120", "43,3 × 43,3 in"],
              ["300 dpi", "3120 × 3120", "10,4 × 10,4 in"],
              [{ vi: "300 dpi, nửa kích thước", en: "300 dpi, half size" }, "1560 × 1560", "5,2 × 5,2 in"]
            ] } },
          { p: { vi: "Đổi độ phân giải: số điểm ảnh giữ nguyên. Đổi kích thước: số điểm ảnh thay đổi.", en: "Changing resolution keeps the pixel count. Changing size changes it." } }]
        ] }
      ],
      giang: [["Zoom only changes how we look at the image, not the image itself.", "Zoom chỉ thay đổi cách ta nhìn ảnh, không thay đổi bản thân ảnh."]],
      lenh: [["Open a photo, zoom in, then set it to 300 dpi.", "Mở một ảnh, phóng to, rồi đặt 300 dpi."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "GIMP là phần mềm chỉnh sửa ảnh bitmap miễn phí.", en: "GIMP is free bitmap editing software.", dung: true },
          { vi: "Tăng độ phân giải thì ảnh có thêm điểm ảnh.", en: "Raising the resolution adds pixels.", dung: false, giai: { vi: "Số điểm ảnh giữ nguyên; ảnh in nhỏ lại.", en: "The pixel count stays; the print gets smaller." } },
          { vi: "Tệp xcf có thể lưu nhiều lớp ảnh.", en: "An xcf file can store many layers.", dung: true },
          { vi: "Kích thước in = số điểm ảnh × độ phân giải.", en: "Print size = pixels × resolution.", dung: false, giai: { vi: "Phải là chia: điểm ảnh ÷ dpi.", en: "It is division: pixels ÷ dpi." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 3", en: "Period 2 · Task 3" },
      tieu: { vi: "Xoay ảnh và cắt ảnh", en: "Rotating and cropping" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Mở ảnh bị nghiêng; chọn **Rotate** (Shift+R).", en: "Open the tilted photo; choose **Rotate** (Shift+R)." },
            { vi: "Kéo thả để xoay, hoặc nhập góc (Angle), tâm quay → Rotate (Reset để quay lại ban đầu).", en: "Drag to rotate, or type the Angle and centre → Rotate (Reset to go back)." },
            { vi: "Chọn **Crop** (Shift+C), kéo khung chọn phần giữ lại; kéo các nút trên khung để chỉnh.", en: "Choose **Crop** (Shift+C) and drag a frame around the part to keep; drag the handles to adjust." },
            { vi: "Nhấn **Enter** (hoặc nháy trong khung) để cắt; Esc là bỏ chọn.", en: "Press **Enter** (or click inside the frame) to crop; Esc cancels." }
          ] },
          { hinh: "tin11-bai25/tin11-h25-7.svg", alt: "Hộp Rotate điều chỉnh thông số quay", chu: { vi: "Hình 25.7. Hộp Rotate", en: "Figure 25.7. The Rotate box" } }],
          [{ hinh: "tin11-bai25/tin11-h25-8.svg", alt: "Ảnh sau khi xoay", chu: { vi: "Hình 25.8. Ảnh sau khi xoay", en: "Figure 25.8. The photo after rotating" } },
          { hinh: "tin11-bai25/tin11-h25-9.svg", alt: "Thao tác cắt ảnh", chu: { vi: "Hình 25.9. Thao tác cắt ảnh", en: "Figure 25.9. Cropping" } }]
        ] }
      ],
      giang: [["Rotate first, then crop: rotating leaves empty corners that cropping removes.", "Xoay trước rồi cắt: xoay để lại góc trống, cắt sẽ bỏ đi."]],
      hoiGV: [["Why do we crop after rotating, not before?", "Vì sao cắt sau khi xoay, không cắt trước?", "Xoay làm xuất hiện góc trống ở viền; cắt sau sẽ bỏ luôn các góc này."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: điểm ảnh khi cắt, xoay, phóng to (Python)", en: "Hands-on: pixels when cropping, rotating, zooming (Python)" },
      khoi: [
        { so: [
          { vi: "Ảnh 8 × 6 điểm ảnh vẽ bằng kí tự (# là điểm tối, . là điểm sáng).", en: "An 8 × 6 pixel image drawn with characters (# dark, . light)." },
          { vi: "Gõ lệnh, nhiều lệnh cách nhau dấu chấm phẩy: `crop x y w h`, `rotate` (90° theo chiều kim đồng hồ), `zoom 2`.", en: "Type commands, separated by semicolons: `crop x y w h`, `rotate` (90° clockwise), `zoom 2`." }
        ] },
        { py: "anh = [\"........\",\n       \"..####..\",\n       \".#....#.\",\n       \".#.##.#.\",\n       \".#....#.\",\n       \"..####..\"]\n\ndef in_anh(a, ten):\n    print(ten, \"-\", len(a[0]), \"x\", len(a), \"pixels\")\n    for dong in a:\n        print(\"   \" + dong)\n\nin_anh(anh, \"Original\")\nfor lenh in input(\"Commands: \").split(\";\"):\n    p = lenh.split()\n    if not p:\n        continue\n    if p[0] == \"crop\" and len(p) == 5 and all(x.isdigit() for x in p[1:]):\n        x, y, w, h = map(int, p[1:])\n        if w == 0 or h == 0 or x + w > len(anh[0]) or y + h > len(anh):\n            print(\"The crop frame is outside the image.\")\n            continue\n        anh = [dong[x:x + w] for dong in anh[y:y + h]]\n    elif p[0] == \"rotate\":\n        anh = [\"\".join(anh[r][c] for r in range(len(anh) - 1, -1, -1)) for c in range(len(anh[0]))]\n    elif p[0] == \"zoom\" and len(p) == 2 and p[1] in (\"2\", \"3\"):\n        k = int(p[1])\n        anh = [\"\".join(ch * k for ch in dong) for dong in anh for _ in range(k)]\n    else:\n        print(\"Unknown command:\", lenh.strip())\n        continue\n    in_anh(anh, lenh.strip())", vao: "crop 1 1 6 5; zoom 2" },
        { hoi: { cau: { vi: "Ảnh 8 × 6 sau lệnh `rotate` có kích thước nào?", en: "What size is the 8 × 6 image after `rotate`?" }, chon: [{ vi: "8 × 6", en: "8 × 6" }, { vi: "6 × 8", en: "6 × 8" }, { vi: "16 × 12", en: "16 × 12" }], dung: 1, giai: { vi: "Xoay 90° đổi chỗ chiều ngang và chiều dọc.", en: "A 90° turn swaps width and height." } } }
      ],
      giang: [["Look: zoom 2 makes each pixel a 2 × 2 block. It does not add detail.", "Nhìn xem: zoom 2 biến mỗi điểm ảnh thành khối 2 × 2, không thêm chi tiết."]],
      lenh: [["Try rotate; then crop 2 2 4 3; rotate.", "Thử rotate; rồi crop 2 2 4 3; rotate."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Xuất ảnh · Lỗi thường gặp", en: "Period 2 · Exporting · Common errors" },
      tieu: { vi: "Xuất tệp jpg và các lỗi thường gặp", en: "Exporting a jpg and common errors" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**File → Export As…** (Shift+Ctrl+E).", en: "**File → Export As…** (Shift+Ctrl+E)." },
            { vi: "Nhập tên, đường dẫn; đổi định dạng ở **Select File Type** nếu cần.", en: "Type the name and path; change the format in **Select File Type** if needed." },
            { vi: "Nháy Export, chỉnh thông số ảnh xuất, nháy Export lần nữa.", en: "Click Export, adjust the export settings, click Export again." }
          ] },
          { hinh: "tin11-bai25/tin11-h25-10.svg", alt: "Hộp thoại Export Image", chu: { vi: "Hình 25.10. Hộp thoại Export Image", en: "Figure 25.10. The Export Image dialog" } }],
          [{ bang: {
            dau: [{ vi: "Lỗi", en: "Mistake" }, { vi: "Cách sửa", en: "Fix" }],
            hang: [
              [{ vi: "Dùng Save rồi tìm tệp jpg", en: "Using Save, then looking for a jpg" }, { vi: "Save chỉ tạo xcf; dùng Export As…", en: "Save only makes xcf; use Export As…" }],
              [{ vi: "Kéo khung Crop nhưng không nhấn Enter", en: "Dragging the Crop frame without Enter" }, { vi: "Ảnh chưa cắt; nhấn Enter", en: "Not cropped yet; press Enter" }],
              [{ vi: "Dùng Overwrite với ảnh jpg gốc", en: "Using Overwrite on the original jpg" }, { vi: "Ghi đè tệp gốc; nên Export As… với tên mới", en: "It replaces the original; Export As… with a new name" }]
            ] } },
          { p: { vi: "SGK ghi File → Export (giao diện cũ); bản mới dùng File → Export As….", en: "The textbook says File → Export (old interface); new versions use File → Export As…." } }]
        ] }
      ],
      giang: [["Keep the xcf to edit later; export a jpg to share or print.", "Giữ tệp xcf để sửa tiếp; xuất jpg để chia sẻ hay in."]],
      hoiGV: [["Why keep both the xcf and the jpg?", "Vì sao nên giữ cả xcf và jpg?", "xcf giữ lớp, sửa tiếp được; jpg nhỏ gọn, mở được ở mọi nơi."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Tính kích thước in; sửa ảnh của em", en: "Calculating print sizes; editing your photo" },
      khoi: [
        { cot: [
          [{ p: { vi: "**1.** Ảnh 3000 × 2000 điểm ảnh, kích thước in ở mỗi độ phân giải:", en: "**1.** A 3000 × 2000 photo: print size at each resolution:" } },
          { bang: {
            dau: ["dpi", { vi: "Ngang", en: "Width" }, { vi: "Dọc", en: "Height" }],
            hang: [["72", "≈ 41,67 in", "≈ 27,78 in"], ["150", "20 in", "≈ 13,33 in"], ["300", "10 in", "≈ 6,67 in"], ["600", "5 in", "≈ 3,33 in"]]
          } },
          { p: { vi: "**2.** In 300 dpi được 10 × 10 inch (3000 điểm ảnh mỗi chiều). Muốn 5 × 5 inch: 3000 ÷ 5 = **600 dpi**, cao hơn.", en: "**2.** At 300 dpi it prints 10 × 10 inches (3000 pixels per side). For 5 × 5 inches: 3000 ÷ 5 = **600 dpi**, higher." } }],
          [{ p: { vi: "**Vận dụng:** chọn ảnh em chụp, xoay và cắt cho đẹp, xuất jpg.", en: "**Application:** choose a photo you took, rotate and crop it nicely, export a jpg." } },
          { ds: [
            { vi: "Muốn in vừa giấy 8,5 × 11 inch: độ phân giải = điểm ảnh mỗi chiều ÷ số inch chiều tương ứng; lấy giá trị nhỏ hơn.", en: "To fit 8.5 × 11 inch paper: resolution = pixels per side ÷ inches of that side; take the smaller value." },
            { vi: "Ví dụ 2550 × 3300: 2550 ÷ 8,5 = 300; 3300 ÷ 11 = 300 → 300 dpi.", en: "Example 2550 × 3300: 2550 ÷ 8.5 = 300; 3300 ÷ 11 = 300 → 300 dpi." },
            { vi: "Dưới 300 dpi: ảnh in kém nét hơn.", en: "Below 300 dpi: the print is less sharp." }
          ] }]
        ] }
      ],
      giang: [["Why do we take the smaller value?", "Vì sao lấy giá trị nhỏ hơn?"]],
      hoiGV: [["Why take the smaller of the two resolutions?", "Vì sao lấy độ phân giải nhỏ hơn trong hai giá trị?", "Độ phân giải nhỏ hơn cho ảnh in lớn hơn, đảm bảo cả hai chiều đều nằm vừa tờ giấy."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI chỉnh sửa ảnh và sự trung thực", en: "AI photo editing and honesty" },
      khoi: [
        { ds: [
          { vi: "Nhiều phần mềm có công cụ AI: tự xoá vật thể, làm nét, đổi nền, thậm chí tạo ảnh mới.", en: "Many programs have AI tools: removing objects, sharpening, changing backgrounds, even making new images." },
          { vi: "Ảnh sửa bằng AI có thể trông rất thật: cần ghi rõ khi chia sẻ, không dùng để lừa dối hay xúc phạm người khác.", en: "AI-edited photos can look very real: say so when you share them, and never use them to deceive or insult anyone." }
        ] },
        { hoi: { cau: { vi: "Bạn dùng AI ghép mặt một bạn cùng lớp vào ảnh hài rồi đăng lên mạng. Em nghĩ sao?", en: "A friend uses AI to put a classmate's face into a funny photo and posts it. What do you think?" }, chon: [{ vi: "Vui thôi, không sao", en: "Just fun, no problem" }, { vi: "Không nên: xâm phạm quyền hình ảnh, có thể làm tổn thương bạn", en: "Wrong: it breaks the classmate's image rights and can hurt them" }, { vi: "Được nếu ảnh đẹp", en: "Fine if the photo looks good" }], dung: 1, giai: { vi: "Phải có sự đồng ý của người trong ảnh.", en: "You need the person's permission." } } }
      ],
      giang: [["A good editor is also an honest editor.", "Người sửa ảnh giỏi cũng phải là người trung thực."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Megapixel là gì?", en: "What is a megapixel?" }, dap: { vi: "Một triệu điểm ảnh.", en: "One million pixels." } },
          { cau: { vi: "Phím tắt của công cụ Crop?", en: "What is the shortcut for the Crop tool?" }, chon: [{ vi: "Shift+R", en: "Shift+R" }, { vi: "Shift+C", en: "Shift+C" }, { vi: "Ctrl+S", en: "Ctrl+S" }], dung: 1, dap: { vi: "Shift+C.", en: "Shift+C." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Lệnh đổi kích thước, độ phân giải ảnh?", en: "Which command changes size and resolution?" }, dap: { vi: "Image → Scale Image.", en: "Image → Scale Image." } },
          { cau: { vi: "Ảnh 1200 × 1800 in ở 300 dpi được bao nhiêu inch?", en: "How big is a 1200 × 1800 photo at 300 dpi?" }, dap: { vi: "4 × 6 inch (khoảng 10 × 15 cm).", en: "4 × 6 inches (about 10 × 15 cm)." } },
          { cau: { vi: "Tệp riêng của GIMP có đuôi gì?", en: "What is GIMP's own file extension?" }, dap: { vi: "xcf.", en: "xcf." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "PIXEL", hang: [
          { dap: "PNG", vt: 0, goiY: { vi: "Một định dạng ảnh bitmap, viết tắt ba chữ, bắt đầu bằng P.", en: "A bitmap format, three letters, starting with P." } },
          { dap: "IMAGE", vt: 0, goiY: { vi: "Bảng chọn chứa lệnh Scale Image.", en: "The menu that holds Scale Image." } },
          { dap: "XCF", vt: 0, goiY: { vi: "Định dạng tệp riêng của GIMP.", en: "GIMP's own file format." } },
          { dap: "EXPORT", vt: 0, goiY: { vi: "File → … As để tạo tệp jpg.", en: "File → … As to make a jpg." } },
          { dap: "LAYER", vt: 0, goiY: { vi: "Lớp ảnh, tệp xcf lưu được nhiều cái.", en: "An xcf file can store many of these." } }
        ], loiKet: { vi: "PIXEL – điểm ảnh, đơn vị nhỏ nhất của ảnh bitmap.", en: "PIXEL – the smallest unit of a bitmap image." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Ảnh bitmap là tập hợp điểm ảnh; độ phân giải (dpi) càng cao ảnh càng nét; kích thước in = điểm ảnh ÷ dpi.", en: "A bitmap image is a set of pixels; the higher the dpi, the sharper the image; print size = pixels ÷ dpi." },
          { vi: "GIMP là phần mềm chỉnh sửa ảnh bitmap miễn phí; tệp riêng xcf.", en: "GIMP is free bitmap editing software; its own file is xcf." },
          { vi: "Zoom, Scale Image, Rotate (Shift+R), Crop (Shift+C, Enter); File → Export As… để có jpg.", en: "Zoom, Scale Image, Rotate (Shift+R), Crop (Shift+C, Enter); File → Export As… for a jpg." }
        ] },
        { so: [
          { vi: "Xoay, cắt một ảnh em chụp; tính độ phân giải để in vừa giấy 8,5 × 11 inch.", en: "Rotate and crop a photo you took; calculate the resolution to fit 8.5 × 11 inch paper." },
          { vi: "Hoàn thành Worksheet 25.", en: "Finish Worksheet 25." },
          { vi: "Chuẩn bị Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn.", en: "Prepare for Lesson 26. Colour adjustment tools and selection tools." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn.", en: "See you in Lesson 26. Colour adjustment tools and selection tools." } }],
      giang: [["Thank you, everyone. Next time: colours and selections.", "Cảm ơn cả lớp. Lần sau: màu sắc và vùng chọn."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What two things must we do to keep only the houses?", "Phải làm hai việc gì để chỉ giữ lại dãy nhà?", "Rotate the photo straight and crop it."]]}, "7": {"t": [["pixel", "/ˈpɪksl/", "điểm ảnh"], ["resolution", "/ˌrezəˈluːʃn/", "độ phân giải"]], "g": [["A megapixel is one million pixels.", "Một megapixel là một triệu điểm ảnh."]]}, "8": {"l": [["Find the toolbox and the menu bar on your screen.", "Tìm hộp công cụ và thanh menu trên màn hình."]]}, "9": {"q": [["A 3000-pixel-wide photo at 300 dpi prints how many inches wide?", "Ảnh rộng 3000 điểm ảnh, 300 dpi in rộng bao nhiêu inch?", "10 inches."]]}, "10": {"l": [["Zoom in until you can see single pixels.", "Phóng to đến khi thấy từng điểm ảnh."]]}, "11": {"l": [["Write T or F on your mini whiteboard.", "Viết T hoặc F lên bảng con."]], "m": "Với câu sai, cho HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"t": [["crop", "/krɒp/", "cắt xén"], ["rotate", "/rəʊˈteɪt/", "xoay"]]}, "14": {"g": [["Save as xcf to keep editing later; export as jpg to share.", "Lưu xcf để sửa tiếp; xuất jpg để chia sẻ."]], "t": [["export", "/ɪkˈspɔːt/", "xuất tệp"]]}, "16": {"q": [["Is it honest to post an AI-edited photo without saying so?", "Đăng ảnh sửa bằng AI mà không nói ra có trung thực không?", "No. We should say that the photo was edited."]]}, "19": {"l": [["Bring a photo of your own for the next lesson.", "Mang một ảnh của em cho bài sau."]], "m": "Gọi HS đọc to công thức kích thước in bằng tiếng Anh: print size equals pixels divided by resolution."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
