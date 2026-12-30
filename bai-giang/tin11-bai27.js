/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng)
   Bài 27. Công cụ vẽ và một số ứng dụng · soạn 2 tiết (90 phút) · PPCT ghi 1 tiết · Chủ đề 7
   Nguồn: SGK Tin học 11 trang 128–132 (qua trang tóm tắt tin-hoc/tin11-bai27.html, có ghi chú chỗ SGK khác GIMP bản mới:
   Paintbrush/Heal, Affected Area, Duplicate Layers, FG to BG). Chưa đối chiếu với tệp PowerPoint Bài 27 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11); hình là sơ đồ giản lược do trang web vẽ. Ảnh của Kusakabe Kimbei không vẽ lại.
   Thầy kiểm tra giúp: số tiết (PPCT 1 tiết; nếu dạy 1 tiết, thầy có thể dùng slide 1–11 và Nhiệm vụ 2, cho Nhiệm vụ 1 và vận dụng về nhà);
   ảnh mẫu (dây điện trên nền trời, cánh đồng hoa trời xám, ảnh chân dung) cho HS thực hành; slide 3 chưa ghi mã năng lực số và AI theo PPCT;
   slide 16 (AI xoá vật thể, tạo nền) là mở rộng.
   Hai chương trình Python tự viết: mô phỏng chồng lớp và kênh alpha; so sánh Clone và Heal trên một hàng điểm ảnh (công thức Heal giản lược, không phải đúng thuật toán của GIMP).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai27/. */
window.BAI_GIANG = {
  ma: "tin11-bai27",
  tieuDe: { vi: "Bài 27. Công cụ vẽ và một số ứng dụng", en: "Lesson 27. Drawing tools and some applications" },
  tomTat: "../tin-hoc/tin11-bai27.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT ghi 1 tiết, thầy có thể dạy slide 1–11 và Nhiệm vụ 2, giao Nhiệm vụ 1 và phần vận dụng về nhà",
    thietBi: {
      gv: [
        { vi: "Phòng máy cài GIMP; ảnh mẫu: ảnh nền trời có dây điện và vạch đen, ảnh cánh đồng hoa trời xám, ảnh chân dung có vết mụn; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with GIMP; sample photos: a sky with a power line and a black stroke, a flower field under a grey sky and a portrait with spots; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 27 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 27 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 26 (công cụ chọn) và lớp trong Inkscape (Tin học 10).", en: "Review Lesson 26 (selection tools) and layers in Inkscape (Informatics 10)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của GIMP và một phần Worksheet 27. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên công cụ. Lớp khá: Mức 3 – HS so sánh Clone và Heal bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, GIMP's English interface and part of Worksheet 27. New classes: Level 1 – only the word list and the tool names. Stronger classes: Level 3 – Ss compare Clone and Heal in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 27 và giao diện GIMP; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "layer", am: "/ˈleɪə(r)/", nghia: "lớp (ảnh)", cau: "Each layer holds part of the image." },
        { tu: "transparent", am: "/trænsˈpærənt/", nghia: "trong suốt", cau: "A transparent pixel shows the layer below." },
        { tu: "alpha channel", am: "/ˈælfə ˈtʃænl/", nghia: "kênh alpha", cau: "Add an alpha channel to make pixels transparent." },
        { tu: "foreground", am: "/ˈfɔːɡraʊnd/", nghia: "màu nổi (màu vẽ)", cau: "The brush paints with the foreground colour." },
        { tu: "background", am: "/ˈbækɡraʊnd/", nghia: "màu nền", cau: "The background colour is like the paper." },
        { tu: "eraser", am: "/ɪˈreɪzə(r)/", nghia: "cục tẩy", cau: "The eraser removes pixels from a layer." },
        { tu: "clone", am: "/kləʊn/", nghia: "sao chép (con dấu)", cau: "Clone copies pixels exactly from the source." },
        { tu: "heal", am: "/hiːl/", nghia: "chữa (hoà điểm ảnh)", cau: "Heal blends the copied pixels with the area around them." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "So sánh", en: "Comparing" }, mau: ["Clone copies exactly, whereas Heal blends the pixels.", "Heal looks more natural on a large area of one colour."] },
          { chucNang: { vi: "Nêu điều kiện", en: "Giving conditions" }, mau: ["If the layer has an alpha channel, the erased area becomes transparent.", "If not, it takes the background colour."] },
          { chucNang: { vi: "Nêu trình tự", en: "Giving a sequence" }, mau: ["First I duplicate the layer, then I add an alpha channel.", "Finally I fill the new layer with a gradient."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên công cụ Paintbrush, Bucket Fill, Gradient, Eraser, Clone, Heal, lệnh Add Alpha Channel, New Layer, Duplicate Layers và khi đọc kết quả hai chương trình.", en: "Ss use English when they read the tools Paintbrush, Bucket Fill, Gradient, Eraser, Clone and Heal, the commands Add Alpha Channel, New Layer and Duplicate Layers, and the output of the two programs." }
      },
      c4: {
        content: { vi: "Lớp ảnh, thứ tự hiển thị từ dưới lên, ẩn/hiện; ba nhóm công cụ vẽ (vẽ thêm, tẩy, vẽ bằng vùng chọn); kênh alpha; màu nổi và màu nền; xoá dây điện, vạch đen bằng Heal và Clone; thay nền trời bằng lớp màu chuyển.", en: "Layers, bottom-to-top display order, showing and hiding; three groups of paint tools (adding, erasing, painting from a source); the alpha channel; foreground and background colours; removing a power line and a black stroke with Heal and Clone; replacing a sky with a gradient layer." },
        communication: { vi: "Dùng mẫu câu ở mục b để so sánh, nêu điều kiện, nêu trình tự.", en: "Use the frames in b) to compare, give conditions and give sequences." },
        cognition: { vi: "Suy luận ảnh tổng thể từ thứ tự lớp và kênh alpha; chọn Clone hay Heal theo vị trí cần sửa.", en: "Work out the final picture from the layer order and alpha channels; choose Clone or Heal according to the area to repair." },
        culture: { vi: "Kĩ thuật phông xanh trong làm phim; ảnh tô màu tay thế kỉ 19 của Kusakabe Kimbei; sửa ảnh trung thực, không dùng để lừa dối.", en: "Green-screen filming; Kusakabe Kimbei's hand-coloured photos of the 1870s; editing honestly, never to deceive." }
      },
      phieu: {
        tomTat: [
          "A layer holds part of the image; layers are displayed from bottom to top, and the eye icon shows or hides a layer.",
          "Paint tools (Tools, Paint Tools) add paint (Paintbrush, Bucket Fill, Gradient), erase (Eraser) or paint from a source (Clone, Heal).",
          "With an alpha channel, erased pixels become transparent; without it, they take the background colour. By default only the bottom layer has no alpha channel.",
          "The foreground colour is used by the paint tools; the background colour is the paper. Color Picker takes a colour from a pixel."
        ],
        viDu: {
          de: "Replace the grey sky in a flower field photo with a blue gradient.",
          buoc: [
            "Step 1 – Duplicate the layer, rename it phong_canh and add an alpha channel; select the sky and press Delete.",
            "Step 2 – Make a new layer bau_troi under phong_canh; set the colours 4b9dde and c1e6fb.",
            "Step 3 – Use the Gradient tool (FG to BG) from the top down; show phong_canh again."
          ]
        },
        cau: [
          { loai: "chon", de: "Which tool copies pixels exactly from the source area?", chon: ["Heal", "Clone", "Gradient", "Eraser"], dung: 1, dap: "B. Clone (shortcut C)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["layer", "lớp"], ["transparent", "trong suốt"], ["foreground", "màu nổi"], ["eraser", "cục tẩy"]], dap: "1 – lớp; 2 – trong suốt; 3 – màu nổi; 4 – cục tẩy." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Layers are displayed from top to bottom.", dung: false }, { en: "By default, the bottom layer has no alpha channel.", dung: true }, { en: "You choose the source for Clone by holding Ctrl and clicking.", dung: true }, { en: "Heal is the best tool next to an area of a very different colour.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "The background colour is (225, 225, 0). You clear the sky on the original layer (no alpha channel). What colour is the sky now?", dap: "Yellow (225, 225, 0), because a layer without an alpha channel takes the background colour." },
          { loai: "giaiThich", de: "Explain in English why Heal smudges the sky next to the leaves.", dap: "Heal blends the copied pixels with the pixels around the repaired spot, so the dark leaf colour mixes into the sky; Clone with a small brush copies the sky exactly." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Bài 27, trang 128–132; hướng dẫn chính thức GIMP (docs.gimp.org)."
      },
      danhGia: {
        vatLi: [
          { vi: "Giải thích được vai trò của lớp, thứ tự lớp, kênh alpha.", en: "Explains layers, layer order and the alpha channel." },
          { vi: "Xoá được chi tiết thừa bằng Heal và Clone, chọn đúng công cụ theo vị trí.", en: "Removes unwanted details with Heal and Clone, choosing the right tool for each spot." },
          { vi: "Thay được nền trời bằng lớp màu chuyển.", en: "Replaces a sky with a gradient layer." }
        ],
        ngonNgu: [
          { vi: "Dùng whereas, if… để so sánh và nêu điều kiện.", en: "Uses whereas and if… to compare and give conditions." },
          { vi: "Dùng đúng layer, transparent, alpha channel, foreground, background.", en: "Uses layer, transparent, alpha channel, foreground and background correctly." }
        ],
        exit: [
          { vi: "Khi nào nên dùng Clone thay cho Heal?", en: "When should you use Clone instead of Heal?" },
          { vi: "Xoá trên lớp không có kênh alpha thì chỗ xoá thành gì?", en: "What does an erased area become on a layer with no alpha channel?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: phông xanh", en: "Warm-up: the green screen" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; đoán vai trò nền xanh.", en: "Know the objectives; meet the key words; guess why a green background is used." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động, Hình 27.1; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question and Figure 27.1; the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), chiếu Hình 27.1 và nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), shows Figure 27.1 and asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Why is the background green?", "Vì sao nền lại màu xanh?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Is it easy to remove one colour?", "Xoá một màu có dễ không?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["The software removes the green and keeps the actor.", "Phần mềm xoá màu xanh và giữ diễn viên."]] },
          ketLuan: { vi: "GV chốt: nhân vật trên một lớp, nền trên lớp khác – đó là lớp ảnh.", en: "T concludes: the actor on one layer, the scene on another – that is a layer.", noi: [["Today: layers and paint tools.", "Hôm nay: lớp ảnh và công cụ vẽ."]] }
        } },
      { ten: { vi: "Lớp ảnh, công cụ vẽ, màu sắc", en: "Layers, paint tools and colours" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Biết khái niệm lớp; biết ba nhóm công cụ vẽ; hiểu kênh alpha, màu nổi, màu nền.", en: "Know what a layer is; know the three groups of paint tools; understand the alpha channel and foreground and background colours." },
        noiDung: { vi: "Hộp Layer; Bảng 27.1; chương trình chồng lớp; kênh alpha, Hình 27.4; Đúng/Sai.", en: "The Layers dialog; Table 27.1; the layer program; the alpha channel and Figure 27.4; true/false." },
        sanPham: { vi: "Câu trả lời ba câu hỏi SGK; kết quả chương trình.", en: "Answers to the three textbook questions; program results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu lớp (slide 7), công cụ vẽ (slide 8), giao chạy chương trình (slide 9), giảng kênh alpha (slide 10).", en: "T introduces layers (slide 7), paint tools (slide 8), sets the program (slide 9) and explains the alpha channel (slide 10).", noi: [["Layers are shown from the bottom up.", "Lớp hiển thị từ dưới lên."]] },
          thucHien: { vi: "HS trả lời câu hỏi, chạy chương trình với lệnh khác nhau.", en: "Ss answer the questions and run the program with different commands.", noi: [["What do you see when layer 3 has no alpha channel?", "Lớp 3 không có kênh alpha thì thấy gì?"]] },
          baoCao: { vi: "Nhóm giải thích kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups explain their results; the class plays true/false (slide 11).", noi: [["The table covers everything.", "Chiếc bàn che hết."]] },
          ketLuan: { vi: "GV chốt thứ tự lớp, kênh alpha, màu nổi – màu nền.", en: "T sums up layer order, the alpha channel and foreground and background colours.", noi: [["No alpha channel, no transparency.", "Không có kênh alpha thì không trong suốt."]] }
        } },
      { ten: { vi: "Thực hành; luyện tập, vận dụng", en: "Hands-on; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Xoá chi tiết thừa bằng Heal, Clone; thay nền trời; vận dụng sửa ảnh chân dung.", en: "Remove details with Heal and Clone; replace a sky; apply this to a portrait." },
        noiDung: { vi: "Nhiệm vụ 1, chương trình Clone – Heal; Nhiệm vụ 2; luyện tập 3 câu, vận dụng; AI.", en: "Task 1 and the Clone – Heal program; Task 2; three practice questions and the application; AI." },
        sanPham: { vi: "Ảnh đã xoá dây điện; ảnh cánh đồng hoa trời xanh.", en: "The photo without the power line; the flower field with a blue sky." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu Nhiệm vụ 1 (slide 12), giao chạy chương trình (slide 13), làm mẫu Nhiệm vụ 2 (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T demonstrates Task 1 (slide 12), sets the program (slide 13), demonstrates Task 2 (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Hold Ctrl and click to choose the source.", "Giữ Ctrl và nháy để chọn vùng nguồn."]] },
          thucHien: { vi: "HS làm hai nhiệm vụ, trả lời câu luyện tập.", en: "Ss do the two tasks and answer the practice questions.", noi: [["Use a small brush near the leaves.", "Dùng cọ nhỏ gần lá cây."]] },
          baoCao: { vi: "Vài HS chiếu ảnh trước – sau và giải thích lựa chọn công cụ.", en: "Some Ss show their before and after photos and explain their choice of tool.", noi: [["I used Clone here because Heal smudged the sky.", "Em dùng Clone ở đây vì Heal làm lem trời."]] },
          ketLuan: { vi: "GV chốt: giữ ảnh gốc, lớp mới đặt đúng chỗ, chọn Clone hay Heal theo vị trí.", en: "T concludes: keep the original, put new layers in the right place, choose Clone or Heal for each spot.", noi: [["Always keep the original layer.", "Luôn giữ lớp ảnh gốc."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ LAYERS.", en: "A 6-box game; the LAYERS crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá LAYERS.", en: "Mystery box answers; the keyword LAYERS." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; sửa ảnh chân dung; chuẩn bị Bài 28.", en: "Key points; repairing a portrait; preparing for Lesson 28." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 28 (slide 20).", en: "T comments and asks Ss to prepare Lesson 28 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video", en: "Topic 7. Photo editing and video making software" },
      tieu: { vi: "Bài 27. Công cụ vẽ và một số ứng dụng", en: "Lesson 27. Drawing tools and some applications" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng", en: "Informatics 11 · Applied Informatics" } },
        { p: { vi: "Thời lượng: 2 tiết (PPCT: 1 tiết)", en: "Time: 2 periods (curriculum plan: 1 period)" } }
      ],
      giang: [
        ["Good morning, class. Last time we adjusted colours and made selections.", "Chào cả lớp. Bài trước ta đã chỉnh màu và tạo vùng chọn."],
        ["Today we paint, erase and repair photos with layers.", "Hôm nay ta vẽ, tẩy và sửa ảnh bằng lớp."]
      ],
      lenh: [["Open GIMP and the sample photos.", "Mở GIMP và các ảnh mẫu."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết khái niệm lớp ảnh.", en: "Know what a layer is." },
          { vi: "Biết một số công cụ vẽ đơn giản.", en: "Know some simple paint tools." },
          { vi: "Tẩy, làm sạch và xoá vết xước trên ảnh.", en: "Erase, clean and remove scratches from photos." }
        ] }
      ],
      giang: [["Layers make editing safe: you can always go back.", "Lớp giúp chỉnh sửa an toàn: luôn quay lại được."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Sửa ảnh bằng lớp, giữ ảnh gốc; chọn đúng công cụ vẽ.", en: "Repair photos with layers, keeping the original; choose the right paint tool." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết công cụ AI xoá vật thể, tạo nền và dùng có trách nhiệm.", en: "Know AI tools that remove objects or make backgrounds, and use them responsibly." }]
          ] } }
      ],
      giang: [["Editing is powerful, so we edit honestly.", "Sửa ảnh rất mạnh, nên ta sửa trung thực."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["layer", "/ˈleɪə(r)/", "lớp (ảnh)"],
            ["transparent", "/trænsˈpærənt/", "trong suốt"],
            ["alpha channel", "/ˈælfə ˈtʃænl/", "kênh alpha"],
            ["foreground", "/ˈfɔːɡraʊnd/", "màu nổi"],
            ["background", "/ˈbækɡraʊnd/", "màu nền"],
            ["eraser", "/ɪˈreɪzə(r)/", "cục tẩy"],
            ["clone", "/kləʊn/", "sao chép (con dấu)"],
            ["heal", "/hiːl/", "chữa (hoà điểm ảnh)"]
          ] } }
      ],
      tu: [["transparent", "/trænsˈpærənt/", "trong suốt"], ["eraser", "/ɪˈreɪzə(r)/", "cục tẩy"]],
      giang: [["Heal, like healing a wound: the skin blends back together.", "Heal, như vết thương lành: da hoà lại với nhau."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Nền xanh trong phim trường để làm gì?", en: "What is the green background for?" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai27/tin11-h27-1.svg", w: 520, h: 260, alt: "Diễn viên đứng trước nền xanh", chu: { vi: "Hình 27.1. Ảnh với nền xanh (hình vẽ mô phỏng)", en: "Figure 27.1. A photo with a green background (drawn simulation)" } }],
          [{ p: { vi: "Khi chỉnh sửa ảnh, em muốn làm gì? Khi làm phim, vì sao cảnh quay thường có nền xanh?", en: "What do you want to do when you edit photos? Why do film scenes often use a green background?" } },
          { ds: [
            { vi: "Nền một màu, khác hẳn màu nhân vật: phần mềm dễ chọn và xoá nền.", en: "One background colour, very different from the actor: easy for the software to select and remove." },
            { vi: "Nhân vật giữ trên một **lớp** riêng, đặt lên lớp cảnh khác để ghép.", en: "The actor stays on a separate **layer**, placed over another scene." },
            { vi: "Tên gọi “phông xanh” là phần mở rộng, SGK không nêu.", en: "The name green screen is extra; the textbook does not give it." }
          ] }]
        ] }
      ],
      giang: [["Many film scenes you love were shot in front of a green wall.", "Nhiều cảnh phim em thích được quay trước một bức tường xanh."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["layer", "lớp (ảnh)"],
          ["transparent", "trong suốt"],
          ["foreground", "màu nổi"],
          ["background", "màu nền"],
          ["eraser", "cục tẩy"],
          ["clone", "sao chép (con dấu)"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Lớp ảnh", en: "Period 1 · 1. Layers" },
      tieu: { vi: "Giới thiệu về lớp ảnh", en: "Introducing layers" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Lớp ảnh (Layer)** giúp xử lí riêng từng phần mà không ảnh hưởng phần khác, dễ dùng lại từng phần.", en: "**Layers** let you edit each part separately without affecting the rest, and reuse parts easily." },
            { vi: "Giống lớp trong Inkscape (Tin học 10): thứ tự và độ trong suốt của các lớp quyết định ảnh tổng thể.", en: "Like layers in Inkscape (Informatics 10): the order and transparency of the layers decide the final picture." },
            { vi: "Hộp **Layers** ở góc dưới bên phải: thêm, xoá, đổi thứ tự lớp.", en: "The **Layers** dialog, bottom right: add, delete and reorder layers." },
            { vi: "Lớp hiển thị **từ dưới lên**; hình **con mắt**: lớp hiện; kéo thả để đổi thứ tự.", en: "Layers are displayed **from bottom to top**; the **eye** icon: the layer is shown; drag to reorder." }
          ] }],
          [{ hinh: "tin11-bai27/tin11-h27-2.svg", w: 520, h: 280, alt: "Hộp Layer với ba lớp LSC, SK, Org", chu: { vi: "Hình 27.2. Hộp Layer (vẽ theo bản mới)", en: "Figure 27.2. The Layers dialog (new version)" } },
          { hoi: { cau: { vi: "Trong Hình 27.2, lớp nào bị ẩn?", en: "In Figure 27.2, which layer is hidden?" }, chon: [{ vi: "LSC", en: "LSC" }, { vi: "SK", en: "SK" }, { vi: "Org", en: "Org" }], dung: 2, giai: { vi: "Org không có hình con mắt; LSC và SK được hiển thị, SK đang được chọn.", en: "Org has no eye icon; LSC and SK are shown, and SK is selected." } } }]
        ] }
      ],
      giang: [["Think of layers as sheets of glass and paper stacked on a table.", "Hãy hình dung các lớp là những tấm kính và tờ giấy xếp chồng trên bàn."]],
      hoiGV: [["If the top layer is a sheet of paper, what can you see below it?", "Nếu lớp trên cùng là tờ giấy thì nhìn thấy gì bên dưới?", "Không thấy gì, tờ giấy che kín các lớp dưới."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Công cụ vẽ", en: "Period 1 · 2. Paint tools" },
      tieu: { vi: "Một số công cụ vẽ thường dùng (Tools → Paint Tools)", en: "Common paint tools (Tools → Paint Tools)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Công cụ", en: "Tool" }, { vi: "Chức năng", en: "What it does" }, { vi: "Lưu ý", en: "Note" }],
          hang: [
            ["Paintbrush (P)", { vi: "vẽ thêm lên lớp đang chọn", en: "paints on the current layer" }, { vi: "chọn kiểu cọ ở hộp Brushes", en: "choose a brush in Brushes" }],
            ["Bucket Fill (Shift+B)", { vi: "tô màu vùng chọn", en: "fills a selection" }, { vi: "tô cả vùng: Affected Area = Fill whole selection", en: "whole area: Affected Area = Fill whole selection" }],
            ["Gradient (G)", { vi: "tô màu chuyển", en: "fills with a gradient" }, { vi: "mặc định từ màu nổi sang màu nền", en: "foreground to background by default" }],
            ["Eraser (Shift+E)", { vi: "xoá điểm ảnh", en: "erases pixels" }, { vi: "có alpha: trong suốt; không: màu nền", en: "alpha: transparent; none: background colour" }],
            ["Clone (C)", { vi: "sao chép chính xác vùng nguồn", en: "copies the source exactly" }, { vi: "Ctrl + nháy để chọn nguồn", en: "Ctrl + click sets the source" }],
            ["Heal (H)", { vi: "sao chép và hoà với chỗ cần sửa", en: "copies and blends with the spot" }, { vi: "SGK gọi là Healing", en: "the textbook says Healing" }]
          ] } },
        { hoi: { cau: { vi: "Clone và Heal khác nhau thế nào?", en: "How are Clone and Heal different?" }, chon: [{ vi: "Clone hoà điểm ảnh, Heal sao chép chính xác", en: "Clone blends, Heal copies exactly" }, { vi: "Clone sao chép chính xác, Heal hoà điểm ảnh nguồn với chỗ sửa", en: "Clone copies exactly, Heal blends the source with the spot" }, { vi: "Không khác nhau", en: "No difference" }], dung: 1, giai: { vi: "Sát vùng khác màu (lá cây và trời), Heal làm lem màu; khi đó dùng Clone.", en: "Next to a different colour (leaves and sky), Heal smudges; use Clone there." } } }
      ],
      giang: [["Three groups: add paint, erase, and paint from a source.", "Ba nhóm: vẽ thêm, tẩy và vẽ bằng vùng nguồn."], ["The textbook prints Paint Brush and Healing; GIMP says Paintbrush and Heal.", "SGK in Paint Brush và Healing; GIMP ghi Paintbrush và Heal."]],
      lenh: [["Press P, then H, then C and watch the tool icon change.", "Nhấn P, rồi H, rồi C và xem biểu tượng thay đổi."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: chồng lớp và kênh alpha (Python)", en: "Hands-on: stacking layers and the alpha channel (Python)" },
      khoi: [
        { so: [
          { vi: "Ba lớp từ dưới lên: 1 bông hoa (F), 2 quả táo (A), 3 chiếc bàn (T). Lớp có alpha: dấu chấm là trong suốt; không có alpha: dấu chấm thành màu nền (-).", en: "Three layers from the bottom: 1 flower (F), 2 apple (A), 3 table (T). With alpha, a dot is transparent; without alpha, it becomes the background colour (-)." },
          { vi: "Lệnh cách nhau dấu chấm phẩy: `hide N`, `show N`, `alpha N`, `noalpha N`, `erase N a b` (xoá cột a đến b), `up N` (đưa lớp N lên một bậc).", en: "Separate commands with semicolons: `hide N`, `show N`, `alpha N`, `noalpha N`, `erase N a b` (erase columns a to b), `up N` (move layer N up one place)." }
        ] },
        { py: "lop = [{\"ten\": \"flower\", \"anh\": list(\"..FFF.......\"), \"alpha\": False, \"hien\": True},\n       {\"ten\": \"apple\", \"anh\": list(\".....AAA....\"), \"alpha\": True, \"hien\": True},\n       {\"ten\": \"table\", \"anh\": list(\"........TTT.\"), \"alpha\": True, \"hien\": True}]\n\nfor lenh in input(\"Commands: \").split(\";\"):\n    p = lenh.split()\n    if not p:\n        continue\n    try:\n        n = int(p[1]) - 1\n        L = lop[n]\n        assert n >= 0\n    except (IndexError, ValueError, AssertionError):\n        print(\"Cannot understand:\", lenh.strip())\n        continue\n    if p[0] == \"hide\":\n        L[\"hien\"] = False\n    elif p[0] == \"show\":\n        L[\"hien\"] = True\n    elif p[0] == \"alpha\":\n        L[\"alpha\"] = True\n    elif p[0] == \"noalpha\":\n        L[\"alpha\"] = False\n    elif p[0] == \"erase\" and len(p) == 4:\n        for c in range(int(p[2]), min(int(p[3]), 11) + 1):\n            L[\"anh\"][c] = \".\" if L[\"alpha\"] else \"-\"\n    elif p[0] == \"up\" and n < len(lop) - 1:\n        lop[n], lop[n + 1] = lop[n + 1], lop[n]\n    else:\n        print(\"Cannot understand:\", lenh.strip())\n\nprint(\"Layers (top first):\")\nfor i in range(len(lop) - 1, -1, -1):\n    L = lop[i]\n    mat = \"eye\" if L[\"hien\"] else \"   \"\n    print(\" \", i + 1, mat, \"alpha\" if L[\"alpha\"] else \"     \", \"\".join(L[\"anh\"]), L[\"ten\"])\nhien = \"\"\nfor c in range(12):\n    o = \" \"\n    for L in reversed(lop):\n        if not L[\"hien\"]:\n            continue\n        ch = L[\"anh\"][c]\n        if ch == \".\" and L[\"alpha\"]:\n            continue\n        o = \"-\" if ch == \".\" else ch\n        break\n    hien += o\nprint(\"You see:   \", hien)", vao: "noalpha 3" },
        { hoi: { cau: { vi: "Với `noalpha 3`, vì sao chỉ thấy chiếc bàn và màu nền?", en: "With `noalpha 3`, why do you see only the table and the background colour?" }, chon: [{ vi: "Lớp 1 bị ẩn", en: "Layer 1 is hidden" }, { vi: "Lớp 3 trên cùng không có alpha nên che kín lớp dưới", en: "The top layer 3 has no alpha, so it covers the layers below" }, { vi: "Quả táo bị xoá", en: "The apple was erased" }], dung: 1, giai: { vi: "Đây chính là câu hỏi SGK: lớp 3 không có kênh alpha, Opacity 100.", en: "This is the textbook question: layer 3 has no alpha channel, Opacity 100." } } }
      ],
      giang: [["Try erase 2 5 6, first with alpha, then after noalpha 2.", "Thử erase 2 5 6, lúc có alpha rồi sau noalpha 2."]],
      lenh: [["Try: hide 3; up 1", "Thử: hide 3; up 1"]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 3. Thiết lập màu sắc", en: "Period 1 · 3. Setting colours" },
      tieu: { vi: "Kênh alpha, màu nổi và màu nền", en: "The alpha channel, foreground and background colours" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Ngoài R, G, B còn **kênh alpha**: có alpha thì lớp có thể có điểm ảnh trong suốt như tấm kính; không có alpha thì lớp như tờ giấy.", en: "Besides R, G and B there is the **alpha channel**: with alpha a layer can have transparent pixels like glass; without it the layer is like paper." },
            { vi: "Mặc định chỉ **lớp dưới cùng** không có kênh alpha. Thêm: nháy phải lớp → **Add Alpha Channel** (SGK in “Chanel” là lỗi).", en: "By default only the **bottom layer** has no alpha channel. To add one: right-click the layer → **Add Alpha Channel**." },
            { vi: "**Màu nổi (Foreground):** màu của nét vẽ. **Màu nền (Background):** màu giấy vẽ. **Color Picker** (ống hút) lấy màu từ một điểm ảnh.", en: "**Foreground:** the colour you paint with. **Background:** the paper colour. **Color Picker** (dropper) takes a colour from a pixel." }
          ] }],
          [{ hinh: "tin11-bai27/tin11-h27-4.svg", w: 520, h: 250, alt: "Kết quả xoá trên lớp có và không có kênh alpha", chu: { vi: "Hình 27.4. Xoá trên lớp có/không có kênh alpha", en: "Figure 27.4. Erasing on a layer with and without an alpha channel" } },
          { hoi: { cau: { vi: "Lớp 1 hoa, 2 táo, 3 bàn (từ dưới lên); chỉ lớp 2 có alpha, Opacity đều 100. Em thấy gì?", en: "Layers 1 flower, 2 apple, 3 table (bottom up); only layer 2 has alpha, all Opacity 100. What do you see?" }, chon: [{ vi: "Cả ba hình", en: "All three" }, { vi: "Chỉ chiếc bàn", en: "Only the table" }, { vi: "Hoa và táo", en: "The flower and the apple" }], dung: 1, giai: { vi: "Lớp 3 trên cùng không có alpha nên che kín.", en: "The top layer 3 has no alpha, so it covers everything." } } }]
        ] }
      ],
      giang: [["White chalk on a dark board, dark ink on white paper: the paint must differ from the paper.", "Phấn trắng trên bảng tối, mực tối trên giấy trắng: màu vẽ phải khác màu giấy."]],
      hoiGV: [["Why don't we write with white ink in our notebooks?", "Vì sao không viết mực trắng vào vở?", "Giấy trắng, nét trùng màu nền nên không nhìn thấy."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Các lớp hiển thị theo thứ tự từ trên xuống.", en: "Layers are displayed from top to bottom.", dung: false, giai: { vi: "Từ dưới lên.", en: "From bottom to top." } },
          { vi: "Gradient mặc định chuyển từ màu nổi sang màu nền.", en: "Gradient goes from foreground to background by default.", dung: true },
          { vi: "Xoá trên lớp không có kênh alpha thì chỗ xoá trong suốt.", en: "Erasing on a layer without alpha makes it transparent.", dung: false, giai: { vi: "Chỗ xoá có màu nền.", en: "It takes the background colour." } },
          { vi: "Color Picker lấy màu từ một điểm ảnh.", en: "Color Picker takes a colour from a pixel.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 4. Thực hành · Nhiệm vụ 1", en: "Period 2 · 4. Hands-on · Task 1" },
      tieu: { vi: "Xoá chi tiết thừa bằng Heal và Clone", en: "Removing unwanted details with Heal and Clone" },
      khoi: [
        { cot: [
          [{ p: { vi: "**a) Xoá dây điện:**", en: "**a) Remove the power line:**" } },
          { so: [
            { vi: "Chọn **Heal** (H), cọ đầu tròn, độ lớn 300.", en: "Choose **Heal** (H), a round brush, size 300." },
            { vi: "Đưa chuột lên vùng trời xanh, **giữ Ctrl và nháy** để chọn vùng nguồn.", en: "Point at the blue sky, **hold Ctrl and click** to set the source." },
            { vi: "Nhấn giữ và kéo chuột qua dây điện.", en: "Hold the button and drag over the power line." }
          ] },
          { p: { vi: "**b) Xoá vạch đen:** dùng **Clone** (C) tương tự; sát lá cây giảm cọ còn 10.", en: "**b) Remove the black stroke:** use **Clone** (C) the same way; near the leaves, reduce the brush to 10." } },
          { ds: [
            { vi: "Lỗi: chưa Ctrl + nháy chọn nguồn thì công cụ không biết sao chép từ đâu.", en: "Mistake: without Ctrl + click there is no source to copy from." },
            { vi: "Lỗi: dùng Heal sát lá cây bị lem màu (SGK ghi Hình 27.7a, đúng là 27.7b).", en: "Mistake: Heal next to the leaves smudges (the textbook says Figure 27.7a; it is 27.7b)." }
          ] }],
          [{ hinh: "tin11-bai27/tin11-h27-5.svg", w: 520, h: 300, alt: "Ảnh có dây điện và vạch đen", chu: { vi: "Hình 27.5. Ảnh cần sửa (mô phỏng)", en: "Figure 27.5. The photo to repair (simulation)" } },
          { hinh: "tin11-bai27/tin11-h27-6.svg", w: 520, h: 230, alt: "Xoá dây điện bằng Heal", chu: { vi: "Hình 27.6. Xoá dây điện bằng Heal", en: "Figure 27.6. Removing the power line with Heal" } },
          { hinh: "tin11-bai27/tin11-h27-7.svg", w: 520, h: 220, alt: "So sánh Heal và Clone", chu: { vi: "Hình 27.7. Kết quả Heal và Clone", en: "Figure 27.7. Heal compared with Clone" } }]
        ] }
      ],
      giang: [["Heal for open sky, Clone with a small brush near the leaves.", "Heal cho vùng trời rộng, Clone cọ nhỏ ở gần lá cây."]],
      lenh: [["Do Task 1 a and b.", "Làm Nhiệm vụ 1 phần a và b."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: vì sao Heal làm lem màu? (Python)", en: "Hands-on: why does Heal smudge? (Python)" },
      khoi: [
        { so: [
          { vi: "Một hàng 16 điểm ảnh (độ sáng 0–255): ô 0–9 là trời sáng, ô 10–15 là lá cây tối, ô 8–9 là vạch đen.", en: "A row of 16 pixels (brightness 0–255): cells 0–9 are bright sky, 10–15 dark leaves, 8–9 a black stroke." },
          { vi: "Gõ `clone nguon dich do_dai` hoặc `heal nguon dich do_dai`. Clone chép nguyên; Heal (giản lược) chép rồi chỉnh theo hai điểm ảnh sát chỗ sửa.", en: "Type `clone source target length` or `heal source target length`. Clone copies exactly; Heal (simplified) copies, then shifts the values towards the two pixels around the spot." }
        ] },
        { py: "hang = [200, 204, 198, 202, 200, 197, 203, 201, 20, 20, 60, 58, 62, 60, 59, 61]\n\ndef ve(h):\n    return \"\".join(\"#\" if v < 80 else (\"+\" if v < 170 else \".\") for v in h)\n\np = input(\"Command: \").split()\ntry:\n    cach, nguon, dich, dai = p[0], int(p[1]), int(p[2]), int(p[3])\n    assert cach in (\"clone\", \"heal\") and dai > 0\n    assert 0 < nguon and nguon + dai < 16 and 0 < dich and dich + dai < 16\nexcept (IndexError, ValueError, AssertionError):\n    print(\"Type e.g. clone 2 8 2 or heal 2 8 2 (keep away from both ends)\")\nelse:\n    moi = hang[:]\n    vien_dich = (hang[dich - 1] + hang[dich + dai]) / 2\n    vien_nguon = (hang[nguon - 1] + hang[nguon + dai]) / 2\n    for i in range(dai):\n        v = hang[nguon + i]\n        if cach == \"heal\":\n            v = v + (vien_dich - vien_nguon)\n        moi[dich + i] = max(0, min(255, round(v)))\n    print(\"Before:\", hang[dich - 1:dich + dai + 1], ve(hang))\n    print(\"After :\", moi[dich - 1:dich + dai + 1], ve(moi))\n    if cach == \"heal\" and abs(vien_dich - vien_nguon) > 40:\n        print(\"The repaired spot is grey (+), not sky (.): Heal mixed in the leaf colour.\")", vao: "heal 2 8 2" },
        { hoi: { cau: { vi: "So sánh `heal 2 8 2` và `clone 2 8 2`. Công cụ nào cho trời sạch?", en: "Compare `heal 2 8 2` and `clone 2 8 2`. Which gives a clean sky?" }, chon: [{ vi: "Heal", en: "Heal" }, { vi: "Clone", en: "Clone" }, { vi: "Cả hai như nhau", en: "Both the same" }], dung: 1, giai: { vi: "Chỗ sửa sát lá cây tối, Heal kéo màu tối vào; Clone chép nguyên màu trời.", en: "The spot is next to dark leaves, so Heal pulls in the dark colour; Clone copies the sky exactly." } } }
      ],
      giang: [["Now try heal 2 4 2: away from the leaves, Heal is fine.", "Giờ thử heal 2 4 2: xa lá cây thì Heal vẫn tốt."]],
      lenh: [["Run both commands and compare the symbols.", "Chạy cả hai lệnh và so sánh các kí hiệu."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 2", en: "Period 2 · Task 2" },
      tieu: { vi: "Thay nền trời trong ảnh cánh đồng hoa", en: "Replacing the sky in a flower field photo" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Nháy phải lớp → **Duplicate Layers**, đổi tên thành phong_canh; **Add Alpha Channel**.", en: "Right-click the layer → **Duplicate Layers**, rename it phong_canh; **Add Alpha Channel**." },
            { vi: "**Free Select** chọn bầu trời → **Edit → Clear** (Delete); tẩy phần sót bằng Eraser.", en: "**Free Select** the sky → **Edit → Clear** (Delete); erase leftovers with Eraser." },
            { vi: "Nháy phải lớp ảnh gốc → **New Layer** tên bau_troi (nằm dưới phong_canh); tắt mắt các lớp khác.", en: "Right-click the original layer → **New Layer** named bau_troi (under phong_canh); hide the other layers." },
            { vi: "Màu nổi 4b9dde, màu nền c1e6fb (ô HTML notation).", en: "Foreground 4b9dde, background c1e6fb (the HTML notation box)." },
            { vi: "**Gradient**, kiểu **FG to BG (RGB)**, kéo từ mép trên xuống; hiện lại phong_canh.", en: "**Gradient**, type **FG to BG (RGB)**, drag from the top down; show phong_canh again." }
          ] },
          { bang: {
            dau: [{ vi: "Vị trí", en: "Position" }, { vi: "Lớp", en: "Layer" }],
            hang: [[{ vi: "Trên cùng", en: "Top" }, "phong_canh"], [{ vi: "Giữa", en: "Middle" }, "bau_troi"], [{ vi: "Dưới cùng", en: "Bottom" }, { vi: "ảnh gốc", en: "original" }]]
          } }],
          [{ hinh: "tin11-bai27/tin11-h27-8.svg", w: 520, h: 230, alt: "Cánh đồng hoa trời xám và sau khi cắt nền trời", chu: { vi: "Hình 27.8, 27.9. Trước và sau khi cắt nền trời", en: "Figures 27.8, 27.9. Before and after clearing the sky" } },
          { hinh: "tin11-bai27/tin11-h27-10.svg", w: 520, h: 230, alt: "Đổ màu chuyển cho lớp nền trời và ảnh hoàn chỉnh", chu: { vi: "Hình 27.10, 27.11. Đổ màu chuyển và ảnh hoàn chỉnh", en: "Figures 27.10, 27.11. The gradient and the final photo" } },
          { ds: [
            { vi: "Lỗi: quên Add Alpha Channel thì Clear tô màu nền.", en: "Mistake: without Add Alpha Channel, Clear paints the background colour." },
            { vi: "Lỗi: lớp bau_troi nằm trên thì che mất cánh đồng.", en: "Mistake: bau_troi on top hides the field." }
          ] }]
        ] }
      ],
      giang: [["Edit a copy, never the original.", "Sửa trên bản sao, không bao giờ sửa bản gốc."], ["SGK prints FB to GB; the GIMP name is FG to BG.", "SGK in FB to GB; tên trong GIMP là FG to BG."]],
      lenh: [["Do Task 2 and check your layer order.", "Làm Nhiệm vụ 2 và kiểm tra thứ tự lớp."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Ba câu luyện tập và sửa ảnh chân dung", en: "Three practice questions and repairing a portrait" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Nếu vẽ nền trời (bước 5–9) trước, hiện cả ba lớp thấy gì? → Lớp bau_troi nằm trên, che kín: chỉ thấy màu chuyển xanh; phải kéo nó xuống.", en: "If you paint the sky (steps 5–9) first, what do you see? → bau_troi ends up on top and covers everything: only the blue gradient; drag it down." },
            { vi: "Màu nổi (100, 125, 125), màu nền (225, 225, 0); chọn trời và Clear trên ảnh gốc? → Ảnh gốc không có alpha: bầu trời thành **màu vàng**.", en: "Foreground (100, 125, 125), background (225, 225, 0); select the sky and Clear on the original? → No alpha: the sky turns **yellow**." },
            { vi: "Clone trên vùng hình chữ nhật dùng cọ nào? → Cọ **vuông**, mép rõ.", en: "Which brush for Clone on a rectangular area? → A **square** brush with hard edges." }
          ] },
          { p: { vi: "Câu 1 và 3: gợi ý tham khảo, SGK không in đáp án.", en: "Questions 1 and 3: suggested answers; the textbook gives none." } }],
          [{ p: { vi: "**Vận dụng:** ảnh chân dung có nám, mụn. Duplicate Layers giữ ảnh gốc; cọ nhỏ vừa vết; Ctrl + nháy vào vùng da sạch rồi tô.", en: "**Application:** a portrait with spots. Duplicate Layers to keep the original; a small brush the size of the spot; Ctrl + click on clean skin, then paint." } },
          { ds: [
            { vi: "Vùng da rộng, đồng màu: Heal tự nhiên hơn.", en: "Large areas of even skin: Heal looks more natural." },
            { vi: "Sát mắt, tóc, môi: Clone cọ nhỏ tốt hơn.", en: "Next to eyes, hair or lips: Clone with a small brush is better." },
            { vi: "Chỉ sửa ảnh của người khác khi họ đồng ý.", en: "Only edit someone else's photo with their permission." }
          ] }]
        ] }
      ],
      giang: [["Answer in full English sentences: If…, then…", "Trả lời bằng câu tiếng Anh đầy đủ: If…, then…"]],
      hoiGV: [["Why does the sky turn yellow in question 2?", "Vì sao trời thành màu vàng ở câu 2?", "Lớp gốc dưới cùng không có kênh alpha nên chỗ xoá nhận màu nền (225, 225, 0)."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI xoá vật thể và tạo nền", en: "AI object removal and background generation" },
      khoi: [
        { ds: [
          { vi: "Nhiều ứng dụng có AI: tô lên dây điện là tự xoá, gõ mô tả là tự vẽ bầu trời mới.", en: "Many apps have AI: brush over a power line and it disappears; type a description and it paints a new sky." },
          { vi: "AI có thể vẽ sai chi tiết (bàn tay, chữ, cành cây): luôn phóng to kiểm tra và giữ lớp ảnh gốc.", en: "AI can get details wrong (hands, text, branches): always zoom in to check and keep the original layer." },
          { vi: "Ảnh tin tức, ảnh làm bằng chứng không được sửa nội dung; ảnh có dùng AI nên ghi rõ.", en: "News or evidence photos must not have their content changed; say when AI was used." }
        ] },
        { hoi: { cau: { vi: "Bạn dùng AI xoá một người khỏi ảnh tập thể rồi đăng như ảnh thật. Việc này thế nào?", en: "A friend uses AI to remove a person from a class photo and posts it as real. Is this OK?" }, chon: [{ vi: "Ổn, ảnh đẹp hơn", en: "Fine, it looks better" }, { vi: "Không nên: làm sai sự thật và có thể làm tổn thương người bị xoá", en: "Not OK: it changes the truth and can hurt the person removed" }, { vi: "Ổn nếu dùng Clone thay AI", en: "Fine if done with Clone instead" }], dung: 1, giai: { vi: "Công cụ nào cũng vậy, điều quan trọng là trung thực và tôn trọng người khác.", en: "Whatever the tool, honesty and respect matter." } } }
      ],
      giang: [["The tool is new; the rule is old: do not deceive.", "Công cụ thì mới, nguyên tắc thì cũ: không lừa dối."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Các công cụ vẽ nằm ở bảng chọn nào?", en: "Which menu holds the paint tools?" }, dap: { vi: "Tools → Paint Tools.", en: "Tools → Paint Tools." } },
          { cau: { vi: "Chọn vùng nguồn cho Clone, Heal bằng cách nào?", en: "How do you set the source for Clone or Heal?" }, chon: [{ vi: "Giữ Shift và nháy", en: "Hold Shift and click" }, { vi: "Giữ Ctrl và nháy", en: "Hold Ctrl and click" }, { vi: "Nháy đúp", en: "Double-click" }], dung: 1, dap: { vi: "Giữ Ctrl và nháy.", en: "Hold Ctrl and click." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Lớp nào mặc định không có kênh alpha?", en: "Which layer has no alpha channel by default?" }, dap: { vi: "Lớp dưới cùng.", en: "The bottom layer." } },
          { cau: { vi: "Hình gì cho biết lớp đang hiển thị?", en: "Which icon shows that a layer is visible?" }, dap: { vi: "Hình con mắt.", en: "The eye icon." } },
          { cau: { vi: "Muốn Bucket Fill tô cả vùng chọn, chọn gì ở Affected Area?", en: "To make Bucket Fill fill the whole selection, what do you set in Affected Area?" }, dap: { vi: "Fill whole selection.", en: "Fill whole selection." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "LAYERS", hang: [
          { dap: "CLONE", vt: 1, goiY: { vi: "Công cụ con dấu, sao chép chính xác vùng nguồn.", en: "The stamp tool that copies the source exactly." } },
          { dap: "ALPHA", vt: 0, goiY: { vi: "Kênh cho phép điểm ảnh trong suốt.", en: "The channel that allows transparent pixels." } },
          { dap: "YELLOW", vt: 0, goiY: { vi: "Màu bầu trời ở câu luyện tập 2 (màu nền 225, 225, 0).", en: "The sky colour in practice question 2 (background 225, 225, 0)." } },
          { dap: "ERASER", vt: 0, goiY: { vi: "Cục tẩy.", en: "The tool that removes pixels." } },
          { dap: "GRADIENT", vt: 1, goiY: { vi: "Công cụ tô màu chuyển sắc.", en: "The tool that fills with a colour blend." } },
          { dap: "BRUSHES", vt: 3, goiY: { vi: "Hộp thoại chọn kiểu cọ vẽ.", en: "The dialog where you choose a brush shape." } }
        ], loiKet: { vi: "LAYERS – các lớp ảnh giúp sửa từng phần mà không ảnh hưởng phần khác.", en: "LAYERS – they let us edit each part without touching the rest." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Mỗi lớp chứa một phần ảnh; lớp hiển thị từ dưới lên; con mắt: ẩn/hiện.", en: "Each layer holds part of the image; layers are shown bottom up; the eye shows or hides them." },
          { vi: "Công cụ vẽ: vẽ thêm (Paintbrush, Bucket Fill, Gradient), tẩy (Eraser), vẽ bằng vùng nguồn (Clone, Heal).", en: "Paint tools: adding (Paintbrush, Bucket Fill, Gradient), erasing (Eraser), painting from a source (Clone, Heal)." },
          { vi: "Có kênh alpha: xoá thành trong suốt; không có: thành màu nền. Màu nổi để vẽ, màu nền là giấy.", en: "With alpha, erasing makes pixels transparent; without it, they take the background colour. Foreground paints; background is the paper." }
        ] },
        { so: [
          { vi: "Sửa một ảnh chân dung (có sự đồng ý) bằng Clone và Heal, so sánh hai cách.", en: "Repair a portrait (with permission) using Clone and Heal, and compare them." },
          { vi: "Hoàn thành Worksheet 27.", en: "Finish Worksheet 27." },
          { vi: "Chuẩn bị Bài 28. Tạo ảnh động.", en: "Prepare for Lesson 28. Creating animated images." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 28. Tạo ảnh động.", en: "See you in Lesson 28. Creating animated images." } }],
      giang: [["Thank you, everyone. Next time our layers will move.", "Cảm ơn cả lớp. Lần sau các lớp ảnh sẽ chuyển động."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Why do film makers use a green background?", "Vì sao làm phim dùng phông xanh lá?", "It is one colour, very different from skin, so it is easy to remove."]]}, "7": {"t": [["layer", "/ˈleɪə/", "lớp"]], "g": [["Think of layers as sheets of clear plastic stacked on top of each other.", "Hãy hình dung các lớp như những tấm nhựa trong xếp chồng lên nhau."]]}, "8": {"t": [["paintbrush", "/ˈpeɪntbrʌʃ/", "cọ vẽ"], ["eraser", "/ɪˈreɪzə/", "tẩy"]]}, "9": {"q": [["What do we see through a transparent pixel?", "Qua điểm ảnh trong suốt ta thấy gì?", "The layer below it."]]}, "10": {"t": [["alpha channel", "/ˈælfə ˈtʃænl/", "kênh alpha (độ trong suốt)"]], "l": [["Add an alpha channel before you erase.", "Thêm kênh alpha trước khi tẩy."]]}, "11": {"l": [["Show me with your fingers: one for true, two for false.", "Giơ một ngón nếu đúng, hai ngón nếu sai."]]}, "12": {"l": [["Hold Ctrl and click to choose the source.", "Giữ Ctrl và nháy để chọn vùng nguồn."]], "t": [["clone", "/kləʊn/", "nhân bản"], ["heal", "/hiːl/", "chữa, làm liền"]]}, "14": {"g": [["Always duplicate the layer first so the original stays safe.", "Luôn nhân đôi lớp trước để giữ an toàn ảnh gốc."]]}, "16": {"m": "Cho HS phóng to ảnh AI tạo ra, tìm một chi tiết sai và mô tả bằng tiếng Anh."}, "19": {"l": [["Save your work as an xcf file.", "Lưu bài làm thành tệp xcf."]], "m": "Gọi HS nói khác nhau giữa Clone và Heal bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
