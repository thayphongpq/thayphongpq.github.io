/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 28. Tạo ảnh động · 2 tiết (90 phút) · Chủ đề 7
   Nguồn: SGK Tin học 11 KNTT trang 133–136 (qua trang tóm tắt tin-hoc/tin11-bai28.html, có ghi chú chỗ SGK khác GIMP bản mới:
   ô khoá ở từng lớp, bỏ ô dây xích, Duplicate Layers, nhãn hộp thoại xuất gif). Chưa đối chiếu với tệp PowerPoint Bài 28 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11); hình là sơ đồ giản lược do trang web vẽ.
   Thầy kiểm tra giúp: đáp án câu Blend (15 khung hình trung gian, tính theo mô tả SGK; hộp thoại GIMP có thêm tuỳ chọn có thể cho số khác);
   slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI tạo ảnh động, nhãn dán) là mở rộng.
   Hai chương trình Python tự viết: tính thời gian khung hình từ tên lớp; vẽ các khung hình biểu tượng chờ bằng kí tự.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai28/. */
window.BAI_GIANG = {
  ma: "tin11-bai28",
  tieuDe: { vi: "Bài 28. Tạo ảnh động", en: "Lesson 28. Creating animated images" },
  tomTat: "../tin-hoc/tin11-bai28.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy cài GIMP; vài ảnh gif mẫu (biểu tượng chờ, nhãn dán); ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with GIMP; some sample gifs (loading icons, stickers); TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 28 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 28 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 27 (lớp ảnh, màu nổi, màu nền, Bucket Fill).", en: "Review Lesson 27 (layers, foreground and background colours, Bucket Fill)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của GIMP và một phần Worksheet 28. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS mô tả các khung hình của một ảnh động bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, GIMP's English interface and part of Worksheet 28. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss describe the frames of an animation in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 28 và giao diện GIMP; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "animation", am: "/ˌænɪˈmeɪʃn/", nghia: "ảnh động, hoạt hình", cau: "A gif animation shows frames one after another." },
        { tu: "frame", am: "/freɪm/", nghia: "khung hình", cau: "Each layer becomes one frame." },
        { tu: "merge", am: "/mɜːdʒ/", nghia: "gộp", cau: "Merge Down joins a layer with the one below." },
        { tu: "lock", am: "/lɒk/", nghia: "khoá", cau: "Lock the pixels so you do not paint by mistake." },
        { tu: "delay", am: "/dɪˈleɪ/", nghia: "thời gian chờ", cau: "The delay between frames is 100 milliseconds." },
        { tu: "loop", am: "/luːp/", nghia: "lặp lại", cau: "Tick Loop forever to repeat the animation." },
        { tu: "duplicate", am: "/ˈdjuːplɪkeɪt/", nghia: "nhân đôi", cau: "Duplicate the layer before you change it." },
        { tu: "rotate", am: "/rəʊˈteɪt/", nghia: "xoay", cau: "Rotate the copy by 45 degrees." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả khung hình", en: "Describing frames" }, mau: ["In frame 1, the top stroke is light.", "In each new frame, the light stroke moves one step clockwise."] },
          { chucNang: { vi: "Tính thời gian", en: "Calculating time" }, mau: ["Frame 2 is shown for 1000 milliseconds, which is one second.", "One loop lasts 17.5 seconds."] },
          { chucNang: { vi: "Nêu trình tự", en: "Giving a sequence" }, mau: ["First I duplicate the layer, then I flip the copy.", "After that, I merge it down."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc lệnh Open as Layers, Merge Down, Duplicate Layers, Playback, Export As, As animation, Loop forever và khi đọc kết quả hai chương trình.", en: "Ss use English when they read Open as Layers, Merge Down, Duplicate Layers, Playback, Export As, As animation and Loop forever, and the output of the two programs." }
      },
      c4: {
        content: { vi: "Ảnh động gif từ lớp ảnh; mở tệp làm lớp, khoá lớp, chọn nhiều lớp, gộp lớp; đặt thời gian khung hình bằng (Xms); xuất gif với As animation, Loop forever; hiệu ứng Blend; vẽ và tạo biểu tượng chờ.", en: "Gif animations from layers; opening files as layers, locking, selecting several layers, merging; setting frame times with (Xms); exporting a gif with As animation and Loop forever; the Blend effect; drawing and animating a loading icon." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả khung hình, tính thời gian, nêu trình tự.", en: "Use the frames in b) to describe frames, calculate time and give sequences." },
        cognition: { vi: "Phân tích ảnh động thành các khung hình; tính thời gian một lượt; suy luận số khung hình Blend tạo ra.", en: "Break an animation into frames; calculate the time of one loop; work out how many frames Blend makes." },
        culture: { vi: "Ảnh gif, nhãn dán trong tin nhắn; tôn trọng bản quyền khi dùng ảnh của người khác làm ảnh động.", en: "Gifs and stickers in messages; respecting copyright when animating other people's pictures." }
      },
      phieu: {
        tomTat: [
          "GIMP makes a gif from layers: each layer is one frame, shown in order from the bottom layer up.",
          "Useful layer operations: File, Open as Layers; lock a layer; select several layers with Ctrl or Shift; Merge Down joins a layer with the one below.",
          "Add (Xms) after a layer name to show that frame for X milliseconds; other frames use the default delay set when exporting.",
          "File, Export As, a name ending in .gif, then tick As animation (and Loop forever to repeat) and click Export."
        ],
        viDu: {
          de: "Layers bottom up: Frame 1, Frame 2 (1000ms), Frame 3 (500ms); default delay 2000 ms. How long is one loop?",
          buoc: [
            "Step 1 – Frame 1 has no (Xms), so it uses 2000 ms.",
            "Step 2 – Frame 2 uses 1000 ms and Frame 3 uses 500 ms.",
            "Step 3 – One loop lasts 2000 + 1000 + 500 = 3500 ms, that is 3.5 seconds."
          ]
        },
        cau: [
          { loai: "chon", de: "Which layer cannot use Merge Down?", chon: ["The top layer", "A hidden layer", "The bottom layer", "A locked layer"], dung: 2, dap: "C. The bottom layer: there is no layer below it." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["frame", "khung hình"], ["merge", "gộp"], ["loop", "lặp lại"], ["delay", "thời gian chờ"]], dap: "1 – khung hình; 2 – gộp; 3 – lặp lại; 4 – thời gian chờ." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "The top layer is shown first in the animation.", dung: false }, { en: "A layer named Frame 2 (1500ms) is shown for 1.5 seconds.", dung: true }, { en: "Without As animation, the exported gif does not move.", dung: true }, { en: "The default delay applies to every frame, even those with (Xms).", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "An image has 5 layers. You use Blend with 5 intermediate frames. How many intermediate frames does GIMP make (following the textbook)?", dap: "Layer 1 is the background; 4 source layers give 3 changes; 3 × 5 = 15 intermediate frames." },
          { loai: "giaiThich", de: "Explain in English how the 8 frames of the loading icon are made.", dap: "Each frame is a copy of the circle with one stroke in a different colour; the different stroke moves one step clockwise in each new frame, so the circle seems to spin." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 28, trang 133–136; hướng dẫn chính thức GIMP (docs.gimp.org)."
      },
      danhGia: {
        vatLi: [
          { vi: "Thực hiện được các thao tác mở tệp làm lớp, khoá, gộp lớp.", en: "Opens files as layers, locks and merges layers." },
          { vi: "Đặt được thời gian khung hình và xuất được tệp gif động.", en: "Sets frame times and exports an animated gif." },
          { vi: "Tạo được biểu tượng chờ 8 khung hình.", en: "Makes an 8-frame loading icon." }
        ],
        ngonNgu: [
          { vi: "Dùng In frame…, … moves one step… để mô tả khung hình.", en: "Uses In frame… and … moves one step… to describe frames." },
          { vi: "Dùng đúng frame, delay, loop, merge.", en: "Uses frame, delay, loop and merge correctly." }
        ],
        exit: [
          { vi: "Ảnh động hiện các lớp theo thứ tự nào?", en: "In what order does an animation show the layers?" },
          { vi: "Muốn khung hình hiện 0,5 giây, em đặt tên lớp thế nào?", en: "How do you name a layer so its frame shows for half a second?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: ảnh chuyển động", en: "Warm-up: moving pictures" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu ví dụ ảnh động.", en: "Know the objectives; meet the key words; give examples of animated images." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ví dụ ảnh động của nhóm; kết quả ghép thẻ.", en: "Group examples of animations; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Where have you seen moving pictures that are not videos?", "Em đã thấy hình chuyển động mà không phải phim ở đâu?"]] },
          thucHien: { vi: "Nhóm kể ví dụ; chơi ghép thẻ.", en: "Groups list examples; they play the matching game.", noi: [["Think about messages and loading screens.", "Nghĩ về tin nhắn và màn hình chờ."]] },
          baoCao: { vi: "Nhóm nêu ví dụ.", en: "Groups share examples.", noi: [["Stickers in chat apps move.", "Nhãn dán trong ứng dụng nhắn tin chuyển động."]] },
          ketLuan: { vi: "GV chốt: ảnh động là nhiều khung hình hiện nối tiếp.", en: "T concludes: an animation is many frames shown one after another.", noi: [["Today we make one in GIMP.", "Hôm nay ta làm một ảnh động trong GIMP."]] }
        } },
      { ten: { vi: "Thao tác với lớp; thiết lập ảnh động", en: "Layer operations; setting up an animation" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Thực hiện được các thao tác lớp; đặt thời gian khung hình; xuất gif.", en: "Use layer operations; set frame times; export a gif." },
        noiDung: { vi: "Bảng thao tác lớp, Merge Down; Playback, (Xms), Export As; chương trình tính thời gian; Blend; Đúng/Sai.", en: "The layer operations table and Merge Down; Playback, (Xms) and Export As; the timing program; Blend; true/false." },
        sanPham: { vi: "Câu trả lời câu hỏi SGK; bảng thời gian khung hình.", en: "Answers to the textbook questions; a frame timing table." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu thao tác lớp (slide 7), thiết lập và xuất ảnh động (slide 8), giao chạy chương trình (slide 9), giảng Blend (slide 10).", en: "T introduces layer operations (slide 7), setting up and exporting an animation (slide 8), sets the program (slide 9) and explains Blend (slide 10).", noi: [["Each layer is one frame.", "Mỗi lớp là một khung hình."]] },
          thucHien: { vi: "HS trả lời câu hỏi, chạy chương trình với các tên lớp khác.", en: "Ss answer the questions and run the program with other layer names.", noi: [["How long is Frame 5?", "Frame 5 hiện bao lâu?"]] },
          baoCao: { vi: "Nhóm báo cáo bảng thời gian; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups report their timing tables; the class plays true/false (slide 11).", noi: [["One loop lasts 17.5 seconds.", "Một lượt dài 17,5 giây."]] },
          ketLuan: { vi: "GV chốt: hiện từ dưới lên; (Xms) cho từng khung; nhớ As animation.", en: "T sums up: bottom up; (Xms) for each frame; remember As animation.", noi: [["No As animation, no movement.", "Không chọn As animation thì không chuyển động."]] }
        } },
      { ten: { vi: "Thực hành; luyện tập, vận dụng", en: "Hands-on; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Vẽ vòng tròn 8 nét; tạo ảnh động biểu tượng chờ; vận dụng làm quả bóng nảy.", en: "Draw an 8-stroke circle; animate a loading icon; apply this to a bouncing ball." },
        noiDung: { vi: "Nhiệm vụ 1; chương trình vẽ khung hình; Nhiệm vụ 2; luyện tập, vận dụng; AI.", en: "Task 1; the frame program; Task 2; practice and application; AI." },
        sanPham: { vi: "Tệp Waiting.gif; ý tưởng quả bóng nảy.", en: "The file Waiting.gif; a bouncing ball plan." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu Nhiệm vụ 1 (slide 12), giao chạy chương trình (slide 13), làm mẫu Nhiệm vụ 2 (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T demonstrates Task 1 (slide 12), sets the program (slide 13), demonstrates Task 2 (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Duplicate, transform, merge down.", "Nhân đôi, biến đổi, gộp xuống."]] },
          thucHien: { vi: "HS làm hai nhiệm vụ và xem thử bằng Playback.", en: "Ss do the two tasks and preview with Playback.", noi: [["Is your circle spinning clockwise?", "Vòng tròn của em quay theo chiều kim đồng hồ chưa?"]] },
          baoCao: { vi: "Vài HS chiếu ảnh gif và giải thích thứ tự lớp.", en: "Some Ss show their gifs and explain the layer order.", noi: [["I deleted Layer 1 before exporting.", "Em đã xoá Layer 1 trước khi xuất."]] },
          ketLuan: { vi: "GV chốt các lỗi thường gặp và cách sửa.", en: "T sums up common mistakes and fixes.", noi: [["Check the order from the bottom.", "Kiểm tra thứ tự từ dưới lên."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ FRAMES.", en: "A 6-box game; the FRAMES crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá FRAMES.", en: "Mystery box answers; the keyword FRAMES." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; ảnh động quả bóng nảy; chuẩn bị Bài 29.", en: "Key points; the bouncing ball animation; preparing for Lesson 29." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 29 (slide 20).", en: "T comments and asks Ss to prepare Lesson 29 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video", en: "Topic 7. Photo editing and video making software" },
      tieu: { vi: "Bài 28. Tạo ảnh động", en: "Lesson 28. Creating animated images" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last time we painted and repaired photos with layers.", "Chào cả lớp. Bài trước ta đã vẽ và sửa ảnh bằng lớp."],
        ["Today the layers will move: we make a gif.", "Hôm nay các lớp sẽ chuyển động: ta làm ảnh gif."]
      ],
      lenh: [["Open GIMP.", "Mở GIMP."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Thực hiện được các thao tác xử lí trên lớp ảnh (mở, khoá, chọn nhiều, gộp lớp).", en: "Use layer operations (opening, locking, selecting several, merging)." },
          { vi: "Đặt thời gian khung hình và xuất được tệp ảnh động gif.", en: "Set frame times and export an animated gif." },
          { vi: "Tạo được ảnh động từ mô hình lớp ảnh.", en: "Create animations from layers." }
        ] }
      ],
      giang: [["By the end, you will have your own loading icon.", "Cuối bài, em sẽ có biểu tượng chờ của riêng mình."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Tạo ảnh động gif từ lớp; tính và đặt thời gian khung hình.", en: "Make a gif from layers; calculate and set frame times." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết ứng dụng AI tạo ảnh động, nhãn dán và dùng có trách nhiệm.", en: "Know AI apps that make animations and stickers, and use them responsibly." }]
          ] } }
      ],
      giang: [["You will see how every gif really works.", "Em sẽ thấy mọi ảnh gif thật ra hoạt động thế nào."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["animation", "/ˌænɪˈmeɪʃn/", "ảnh động, hoạt hình"],
            ["frame", "/freɪm/", "khung hình"],
            ["merge", "/mɜːdʒ/", "gộp"],
            ["lock", "/lɒk/", "khoá"],
            ["delay", "/dɪˈleɪ/", "thời gian chờ"],
            ["loop", "/luːp/", "lặp lại"],
            ["duplicate", "/ˈdjuːplɪkeɪt/", "nhân đôi"],
            ["rotate", "/rəʊˈteɪt/", "xoay"]
          ] } }
      ],
      tu: [["animation", "/ˌænɪˈmeɪʃn/", "ảnh động"], ["duplicate", "/ˈdjuːplɪkeɪt/", "nhân đôi"]],
      giang: [["Gif is short for Graphics Interchange Format.", "Gif là viết tắt của Graphics Interchange Format."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Hình chuyển động nhưng không phải phim", en: "Moving pictures that are not videos" },
      khoi: [
        { cot: [
          [{ p: { vi: "Em đã thấy hình ảnh chuyển động nhưng không phải đoạn phim chưa? Em gặp ở đâu?", en: "Have you seen moving pictures that are not videos? Where?" } },
          { ds: [
            { vi: "Ảnh gif trên mạng xã hội, nhãn dán trong tin nhắn.", en: "Gifs on social media, stickers in messages." },
            { vi: "Biểu tượng chờ khi tải: vòng tròn quay, đồng hồ cát, thanh chạy.", en: "Loading icons: a spinning circle, an hourglass, a progress bar." },
            { vi: "Bảng quảng cáo điện tử.", en: "Electronic billboards." }
          ] }],
          [{ hinh: "tin11-bai28/tin11-h28-5.svg", alt: "Vòng tròn tạo bởi 8 nét", chu: { vi: "Hình 28.5. Hình tròn tạo bởi các nét", en: "Figure 28.5. A circle made of strokes" } },
          { hoi: { cau: { vi: "Vòng tròn quay gồm 8 nét cần mấy ảnh thành phần?", en: "How many component images does an 8-stroke spinning circle need?" }, chon: [{ vi: "1", en: "1" }, { vi: "8", en: "8" }, { vi: "16", en: "16" }], dung: 1, giai: { vi: "8 ảnh giống nhau, mỗi ảnh có một nét khác màu dịch đi một vị trí.", en: "8 similar images, each with one different stroke moved one place on." } } }]
        ] }
      ],
      giang: [["An animation is just pictures shown quickly, one after another.", "Ảnh động chỉ là các hình hiện nhanh, nối tiếp nhau."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["animation", "ảnh động"],
          ["frame", "khung hình"],
          ["merge", "gộp"],
          ["lock", "khoá"],
          ["loop", "lặp lại"],
          ["duplicate", "nhân đôi"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Thao tác trên lớp ảnh", en: "Period 1 · 1. Layer operations" },
      tieu: { vi: "Các thao tác xử lí trên lớp ảnh", en: "Working with layers" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thao tác", en: "Operation" }, { vi: "Cách làm", en: "How" }],
            hang: [
              [{ vi: "Mở tệp làm lớp mới", en: "Open files as layers" }, { vi: "**File → Open as Layers** (hoặc kéo ảnh vào GIMP)", en: "**File → Open as Layers** (or drag images into GIMP)" }],
              [{ vi: "Khoá lớp", en: "Lock a layer" }, { vi: "ô khoá cạnh con mắt → chọn thuộc tính", en: "the lock box by the eye → choose what to lock" }],
              [{ vi: "Chọn nhiều lớp", en: "Select several layers" }, { vi: "Ctrl + nháy từng lớp; Shift + nháy cả dải", en: "Ctrl + click each; Shift + click a range" }],
              [{ vi: "Gộp lớp", en: "Merge layers" }, { vi: "nháy phải → **Merge Down** (gộp với lớp ngay dưới)", en: "right-click → **Merge Down** (joins with the layer below)" }]
            ] } },
          { p: { vi: "Khoá: điểm ảnh (Lock pixels), vị trí và kích thước (Lock position and size), kênh alpha (Lock alpha channel). SGK giao diện cũ: dòng Lock và ô dây xích.", en: "Lock: pixels, position and size, alpha channel. The textbook shows the old Lock row and chain box." } }],
          [{ hinh: "tin11-bai28/tin11-h28-1.svg", alt: "Các thuộc tính khoá", chu: { vi: "Hình 28.1. Các thuộc tính khoá (bản mới)", en: "Figure 28.1. Lock options (new version)" } },
          { hinh: "tin11-bai28/tin11-h28-2.svg", alt: "Bốn lớp ảnh", chu: { vi: "Hình 28.2. Bốn lớp ảnh", en: "Figure 28.2. Four layers" } },
          { hoi: { cau: { vi: "Trong Hình 28.2, lớp nào không Merge Down được?", en: "In Figure 28.2, which layer cannot Merge Down?" }, chon: [{ vi: "Lớp 1 (trên cùng)", en: "Layer 1 (top)" }, { vi: "Lớp 4 (dưới cùng)", en: "Layer 4 (bottom)" }, { vi: "Lớp đang ẩn", en: "The hidden layer" }], dung: 1, giai: { vi: "Bên dưới lớp 4 không còn lớp nào. Thử trên máy với lớp ẩn để tự kiểm tra.", en: "There is no layer below layer 4. Try the hidden layer on the computer to check." } } }]
        ] }
      ],
      giang: [["Lock what is finished, so you never paint on it by mistake.", "Khoá phần đã xong để không vẽ nhầm lên."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Thiết lập ảnh động", en: "Period 1 · 2. Setting up an animation" },
      tieu: { vi: "Từ lớp ảnh đến tệp gif động", en: "From layers to an animated gif" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**File → Open as Layers**: mỗi lớp là một khung hình, hiện lần lượt **từ dưới lên**.", en: "**File → Open as Layers**: each layer is a frame, shown **from the bottom up**." },
            { vi: "Xem thử: **Filters → Animation → Playback**.", en: "Preview: **Filters → Animation → Playback**." },
            { vi: "Thời gian: thêm **(Xms)** sau tên lớp, ví dụ Frame 1 (1000ms) hiện 1 giây.", en: "Timing: add **(Xms)** after the layer name, e.g. Frame 1 (1000ms) shows for 1 second." },
            { vi: "**File → Export As**, tên tệp đuôi **.gif** → Export.", en: "**File → Export As**, a name ending in **.gif** → Export." },
            { vi: "Tích **As animation**; **Loop forever** để lặp; ô **Delay between frames when unspecified** cho khung chưa đặt thời gian.", en: "Tick **As animation**; **Loop forever** to repeat; **Delay between frames when unspecified** for frames with no time." }
          ] },
          { p: { vi: "Lớp vượt khung ảnh: GIMP báo khi xuất, nháy **Crop**.", en: "Layers larger than the image: GIMP warns on export; click **Crop**." } }],
          [{ hinh: "tin11-bai28/tin11-h28-3.svg", alt: "Hộp thoại xuất tệp ảnh động", chu: { vi: "Hình 28.3. Hộp thoại xuất gif (nhãn bản mới)", en: "Figure 28.3. The gif export dialog (new labels)" } },
          { ds: [
            { vi: "Lỗi: nghĩ lớp trên cùng hiện trước.", en: "Mistake: thinking the top layer comes first." },
            { vi: "Lỗi: quên As animation, gif không chuyển động.", en: "Mistake: forgetting As animation; the gif does not move." }
          ] }]
        ] }
      ],
      giang: [["Delay is in milliseconds: 1000 ms is one second.", "Thời gian tính bằng mili-giây: 1000 ms là một giây."]],
      lenh: [["Open three images as layers and try Playback.", "Mở ba ảnh làm lớp và thử Playback."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: thời gian khung hình từ tên lớp (Python)", en: "Hands-on: frame times from layer names (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ thời gian mặc định (ms), rồi tên các lớp **từ dưới lên**, cách nhau dấu chấm phẩy.", en: "Type the default delay (ms), then the layer names **from the bottom up**, separated by semicolons." },
          { vi: "Ví dụ có sẵn là Hình 28.4 với giá trị mặc định 2000.", en: "The example is Figure 28.4 with a default of 2000." }
        ] },
        { py: "import re\nphan = [x.strip() for x in input(\"Default delay; layers bottom up: \").split(\";\")]\nif len(phan) < 2 or not phan[0].isdigit():\n    print(\"Type e.g. 100; Frame 1; Frame 2 (500ms)\")\nelse:\n    mac_dinh = int(phan[0])\n    tong = 0\n    for so, ten in enumerate(phan[1:], 1):\n        if not ten:\n            continue\n        m = re.search(r\"\\((\\d+)ms\\)\", ten)\n        ms = int(m.group(1)) if m else mac_dinh\n        tong += ms\n        nguon = \"set in the name\" if m else \"default\"\n        print(f\"{so}. {ten:<22} {ms:>6} ms  ({nguon})\")\n    print(f\"One loop: {tong} ms = {tong / 1000:g} seconds\")", vao: "2000; Frame 1; Frame 2 (1000ms); Frame 3 (500ms); Frame 4; Frame 5 (10000ms); Frame 6" },
        { hoi: { cau: { vi: "Đổi mặc định thành 100. Một lượt còn bao lâu?", en: "Change the default to 100. How long is one loop now?" }, chon: [{ vi: "17,5 giây", en: "17.5 seconds" }, { vi: "11,8 giây", en: "11.8 seconds" }, { vi: "0,6 giây", en: "0.6 seconds" }], dung: 1, giai: { vi: "100 + 1000 + 500 + 100 + 10000 + 100 = 11 800 ms: chỉ khung chưa đặt thời gian bị đổi.", en: "100 + 1000 + 500 + 100 + 10000 + 100 = 11 800 ms: only frames without (Xms) change." } } }
      ],
      giang: [["The program reads the (Xms) in each name, just like GIMP.", "Chương trình đọc (Xms) trong mỗi tên lớp, giống GIMP."]],
      lenh: [["Make your own: five frames, the last one shown for 3 seconds.", "Tự làm: năm khung, khung cuối hiện 3 giây."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Hiệu ứng ảnh động", en: "Period 1 · Animation effects" },
      tieu: { vi: "Hiệu ứng Blend (Filters → Animation)", en: "The Blend effect (Filters → Animation)" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Blend:** chuyển mờ dần giữa các lớp; cần ít nhất 3 lớp.", en: "**Blend:** fades gradually between layers; needs at least 3 layers." },
            { vi: "Lớp dưới cùng là **lớp nền**; hình chuyển dần từ lớp 2 lên lớp trên cùng.", en: "The bottom layer is the **background**; the picture changes from layer 2 up to the top layer." },
            { vi: "Giữa hai lớp gốc liền nhau có một số khung hình trung gian (ô **Intermediate frames**), tạo bằng cách hoà trộn lớp nguồn, lớp đích và lớp nền.", en: "Between two neighbouring source layers there are some intermediate frames (**Intermediate frames**), made by mixing the source, target and background layers." }
          ] }],
          [{ hinh: "tin11-bai28/tin11-h28-4.svg", alt: "Danh sách sáu lớp Frame 1 đến Frame 6", chu: { vi: "Hình 28.4. Danh sách lớp ảnh", en: "Figure 28.4. The layer list" } },
          { hoi: { cau: { vi: "5 lớp, Blend với 5 khung trung gian: GIMP tạo bao nhiêu khung trung gian (theo SGK)?", en: "5 layers, Blend with 5 intermediate frames: how many intermediate frames (following the textbook)?" }, chon: [{ vi: "20", en: "20" }, { vi: "15", en: "15" }, { vi: "25", en: "25" }], dung: 1, giai: { vi: "Lớp 1 là nền; 4 lớp gốc có 3 chỗ chuyển; 3 × 5 = 15. Tuỳ chọn khác của GIMP có thể cho số khác: thử trên máy.", en: "Layer 1 is the background; 4 source layers give 3 changes; 3 × 5 = 15. Other GIMP options may give a different number: try it." } } }]
        ] }
      ],
      giang: [["Blend draws the in-between frames for you.", "Blend tự vẽ các khung hình ở giữa cho em."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Ảnh động hiện lớp trên cùng đầu tiên.", en: "The animation shows the top layer first.", dung: false, giai: { vi: "Hiện từ lớp dưới cùng lên.", en: "From the bottom layer up." } },
          { vi: "Lớp tên Frame 2 (1500ms) hiện 1,5 giây.", en: "A layer named Frame 2 (1500ms) shows for 1.5 seconds.", dung: true },
          { vi: "Ô Delay mặc định áp dụng cho mọi khung hình.", en: "The default delay applies to every frame.", dung: false, giai: { vi: "Chỉ cho khung chưa có (Xms).", en: "Only to frames without (Xms)." } },
          { vi: "Loop forever làm ảnh động lặp lại mãi.", en: "Loop forever repeats the animation endlessly.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Thực hành · Nhiệm vụ 1", en: "Period 2 · 3. Hands-on · Task 1" },
      tieu: { vi: "Vẽ hình tròn bằng 8 nét", en: "Drawing a circle of 8 strokes" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**File → New** 500 × 500; tô trắng (Shift+B).", en: "**File → New** 500 × 500; fill it white (Shift+B)." },
            { vi: "**New Layer** tên Layer 1; màu nổi dcdcdc, màu nền 7f7f7f.", en: "**New Layer** named Layer 1; foreground dcdcdc, background 7f7f7f." },
            { vi: "**Rectangle Select**, Rounded corners Radius 30; Position 235, 0; Size 30, 90; tô (Shift+B).", en: "**Rectangle Select**, Rounded corners Radius 30; Position 235, 0; Size 30, 90; fill (Shift+B)." },
            { vi: "**Duplicate Layers** → **Flip** (Shift+F) Vertical → **Merge Down**: 2 nét.", en: "**Duplicate Layers** → **Flip** (Shift+F) Vertical → **Merge Down**: 2 strokes." },
            { vi: "Duplicate → **Unified Transform** (Shift+T) xoay 45° → Merge Down: 4 nét; lặp lại với 90°: 8 nét.", en: "Duplicate → **Unified Transform** (Shift+T) rotate 45° → Merge Down: 4 strokes; repeat with 90°: 8 strokes." }
          ] }],
          [{ hinh: "tin11-bai28/tin11-h28-6.svg", alt: "Các bước vẽ hình tròn", chu: { vi: "Hình 28.6. Các bước vẽ hình tròn", en: "Figure 28.6. Steps to draw the circle" } },
          { p: { vi: "Ý tưởng: mỗi lần nhân đôi, biến đổi, gộp xuống thì số nét gấp đôi mà vẫn chỉ còn một lớp: 1 → 2 → 4 → 8.", en: "The idea: each duplicate, transform and merge doubles the strokes but keeps one layer: 1 → 2 → 4 → 8." } }]
        ] }
      ],
      giang: [["Doubling is powerful: three rounds give eight strokes.", "Nhân đôi rất mạnh: ba lượt cho tám nét."]],
      lenh: [["Do Task 1 and keep only one layer, Layer 1.", "Làm Nhiệm vụ 1 và chỉ giữ một lớp Layer 1."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: các khung hình của biểu tượng chờ (Python)", en: "Hands-on: the frames of a loading icon (Python)" },
      khoi: [
        { so: [
          { vi: "8 nét quanh tâm vẽ bằng chữ o; nét khác màu là #. Gõ số khung hình (1–8), thời gian mỗi khung (ms) và chiều quay cw (kim đồng hồ) hoặc ccw.", en: "8 strokes around the centre are drawn as o; the different stroke is #. Type the number of frames (1–8), the time per frame (ms) and the direction cw (clockwise) or ccw." },
          { vi: "Chương trình in các khung hình theo thứ tự hiện (lớp dưới cùng trước).", en: "The program prints the frames in display order (bottom layer first)." }
        ] },
        { py: "vi_tri = [(0, 1), (0, 2), (1, 2), (2, 2), (2, 1), (2, 0), (1, 0), (0, 0)]\np = input(\"Frames, ms per frame, cw or ccw: \").split()\ntry:\n    n, ms = int(p[0]), int(p[1])\n    chieu = p[2] if len(p) > 2 else \"cw\"\n    assert 1 <= n <= 8 and ms > 0 and chieu in (\"cw\", \"ccw\")\nexcept (IndexError, ValueError, AssertionError):\n    print(\"Type e.g. 8 100 cw (1 to 8 frames)\")\nelse:\n    khung = []\n    for k in range(n):\n        luoi = [[\"o\"] * 3 for _ in range(3)]\n        luoi[1][1] = \" \"\n        r, c = vi_tri[k % 8 if chieu == \"cw\" else (-k) % 8]\n        luoi[r][c] = \"#\"\n        khung.append(luoi)\n    print(\"  \".join(f\"F{k + 1}\".ljust(3) for k in range(n)))\n    for hang in range(3):\n        print(\"  \".join(\"\".join(khung[k][hang]) for k in range(n)))\n    print(\"Layer names:\", \", \".join(f\"Frame {k + 1} ({ms}ms)\" for k in range(n)))\n    print(\"One loop of\", n, \"frames:\", n * ms, \"ms\")", vao: "8 100 cw" },
        { hoi: { cau: { vi: "Muốn vòng quay hết một vòng trong 0,4 giây với 8 khung, mỗi khung bao nhiêu ms?", en: "For one full turn in 0.4 seconds with 8 frames, how many ms per frame?" }, chon: [{ vi: "400", en: "400" }, { vi: "50", en: "50" }, { vi: "8", en: "8" }], dung: 1, giai: { vi: "400 : 8 = 50 ms.", en: "400 / 8 = 50 ms." } } }
      ],
      giang: [["Look along the row: the hash moves one step in each frame.", "Nhìn dọc hàng: dấu # dịch một bước ở mỗi khung."]],
      lenh: [["Try 8 50 ccw and 4 200 cw.", "Thử 8 50 ccw và 4 200 cw."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 2", en: "Period 2 · Task 2" },
      tieu: { vi: "Tạo ảnh động biểu tượng chờ Waiting.gif", en: "Animating the loading icon Waiting.gif" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Duplicate Layers** trên Layer 1.", en: "**Duplicate Layers** on Layer 1." },
            { vi: "**Fuzzy Select** (U) nháy nét 12 giờ; Shift+B, chọn **BG color fill**, nháy để tô màu nền.", en: "**Fuzzy Select** (U), click the 12 o'clock stroke; Shift+B, choose **BG color fill**, click to fill." },
            { vi: "Duplicate Layer 1 lần nữa, **kéo lên trên cùng**, tô nét tiếp theo (1 giờ).", en: "Duplicate Layer 1 again, **drag it to the top**, fill the next stroke (1 o'clock)." },
            { vi: "Lặp lại thêm 6 lần: 8 lớp, mỗi lớp một nét khác màu.", en: "Repeat 6 more times: 8 layers, each with one different stroke." },
            { vi: "**Xoá Layer 1**; File → Export As **Waiting.gif**, tích As animation, Loop forever → Export.", en: "**Delete Layer 1**; File → Export As **Waiting.gif**, tick As animation and Loop forever → Export." }
          ] }],
          [{ hinh: "tin11-bai28/tin11-h28-7.svg", alt: "Tám lớp ảnh của biểu tượng chờ", chu: { vi: "Hình 28.7. Các lớp ảnh dùng làm ảnh động", en: "Figure 28.7. The layers of the animation" } },
          { ds: [
            { vi: "Quên xoá Layer 1: thêm một khung không có nét khác màu.", en: "Forgetting to delete Layer 1 adds a frame with no different stroke." },
            { vi: "SGK đặt màu nhạt, đậm ngược với hình vẽ: chỉ cần nét được chọn khác màu.", en: "The textbook's colours are the reverse of its pictures: the chosen stroke just needs a different colour." }
          ] }]
        ] }
      ],
      giang: [["Preview with Filters, Animation, Playback before you export.", "Xem trước bằng Filters, Animation, Playback rồi mới xuất."]],
      lenh: [["Do Task 2 and open Waiting.gif in a web browser.", "Làm Nhiệm vụ 2 và mở Waiting.gif bằng trình duyệt."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Luyện tập và quả bóng nảy", en: "Practice and the bouncing ball" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Đổi thời gian một khung hình thế nào? → Thêm (Xms) sau tên lớp, ví dụ Frame 2 (1500ms); khung chưa đặt dùng ô Delay mặc định.", en: "How do you change a frame's time? → Add (Xms) after the layer name, e.g. Frame 2 (1500ms); other frames use the default delay." },
            { vi: "5 lớp, Blend 5 khung trung gian → 15 khung (theo SGK; thử trên máy để kiểm tra).", en: "5 layers, Blend with 5 intermediate frames → 15 frames (following the textbook; check on the computer)." }
          ] }],
          [{ p: { vi: "**Vận dụng: quả bóng nảy**", en: "**Application: a bouncing ball**" } },
          { so: [
            { vi: "Nền trắng, vẽ mặt đất; lớp mới vẽ bóng trên cao (Ellipse Select, Shift+B).", en: "A white background with the ground; a new layer with the ball high up (Ellipse Select, Shift+B)." },
            { vi: "Duplicate nhiều lần, dịch bóng xuống dần, chạm đất hơi dẹt, rồi nảy lên.", en: "Duplicate many times, moving the ball lower, slightly flat on the ground, then up again." },
            { vi: "Đặt (100ms) cho các lớp; Playback; xuất bong.gif.", en: "Add (100ms) to the layers; Playback; export bong.gif." }
          ] }]
        ] }
      ],
      giang: [["A real ball moves faster near the ground: try shorter times there.", "Bóng thật đi nhanh hơn gần mặt đất: thử thời gian ngắn hơn ở đó."]],
      hoiGV: [["How could you make the ball look faster near the ground?", "Làm sao để bóng trông nhanh hơn gần mặt đất?", "Đặt thời gian khung hình ngắn hơn hoặc khoảng dịch lớn hơn ở các khung gần đất."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI tạo ảnh động và nhãn dán", en: "AI animations and stickers" },
      khoi: [
        { ds: [
          { vi: "Ứng dụng AI có thể làm ảnh tĩnh chuyển động hoặc tạo nhãn dán từ ảnh khuôn mặt.", en: "AI apps can make still photos move or turn a face photo into a sticker." },
          { vi: "Chỉ làm với ảnh của mình hoặc khi người trong ảnh đồng ý; không dùng để chế giễu, giả mạo.", en: "Only use your own photos or ones you have permission for; never to mock or impersonate." },
          { vi: "Hiểu cách làm bằng lớp giúp em kiểm soát được từng khung hình.", en: "Knowing how layers work lets you control every frame." }
        ] },
        { hoi: { cau: { vi: "Bạn dùng AI biến ảnh thầy cô thành nhãn dán hài để gửi nhóm lớp. Em nghĩ sao?", en: "A classmate uses AI to turn a teacher's photo into a funny sticker for the class chat. What do you think?" }, chon: [{ vi: "Vui, không sao", en: "It is fun, no problem" }, { vi: "Không nên khi chưa được thầy cô đồng ý", en: "Not without the teacher's permission" }, { vi: "Được nếu xoá sau một ngày", en: "OK if deleted after a day" }], dung: 1, giai: { vi: "Hình ảnh của người khác cần được tôn trọng.", en: "Other people's images deserve respect." } } }
      ],
      giang: [["Fun for you must not hurt someone else.", "Niềm vui của mình không được làm tổn thương người khác."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Lệnh mở nhiều ảnh thành các lớp?", en: "Which command opens images as layers?" }, dap: { vi: "File → Open as Layers.", en: "File → Open as Layers." } },
          { cau: { vi: "Lệnh xem thử ảnh động trong GIMP?", en: "Which command previews an animation in GIMP?" }, chon: [{ vi: "Filters → Animation → Playback", en: "Filters → Animation → Playback" }, { vi: "File → Export As", en: "File → Export As" }, { vi: "Layer → New Layer", en: "Layer → New Layer" }], dung: 0, dap: { vi: "Filters → Animation → Playback.", en: "Filters → Animation → Playback." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Merge Down gộp lớp được chọn với lớp nào?", en: "Merge Down joins the selected layer with which layer?" }, dap: { vi: "Lớp ngay bên dưới.", en: "The layer just below." } },
          { cau: { vi: "Ô nào làm ảnh gif lặp lại mãi?", en: "Which box makes a gif repeat forever?" }, dap: { vi: "Loop forever.", en: "Loop forever." } },
          { cau: { vi: "Công cụ chọn vùng có màu tương tự, phím U?", en: "Which tool selects similar colours, key U?" }, dap: { vi: "Fuzzy Select Tool.", en: "Fuzzy Select Tool." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "FRAMES", hang: [
          { dap: "FUZZY", vt: 0, goiY: { vi: "… Select Tool, chọn vùng có màu tương tự.", en: "… Select Tool, selects areas of similar colour." } },
          { dap: "MERGE", vt: 2, goiY: { vi: "… Down: gộp với lớp bên dưới.", en: "… Down: joins with the layer below." } },
          { dap: "ANIMATION", vt: 0, goiY: { vi: "Ô As … khi xuất gif.", en: "The As … box when exporting a gif." } },
          { dap: "MILLISECOND", vt: 0, goiY: { vi: "Đơn vị thời gian trong (Xms).", en: "The time unit in (Xms)." } },
          { dap: "EXPORT", vt: 0, goiY: { vi: "File → … As để lưu tệp gif.", en: "File → … As to save a gif." } },
          { dap: "LAYERS", vt: 5, goiY: { vi: "File → Open as …", en: "File → Open as …" } }
        ], loiKet: { vi: "FRAMES – các khung hình nối tiếp nhau tạo nên ảnh động.", en: "FRAMES – shown one after another, they make an animation." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Mỗi lớp là một khung hình, hiện từ dưới lên; xem thử bằng Filters → Animation → Playback.", en: "Each layer is a frame, shown bottom up; preview with Filters → Animation → Playback." },
          { vi: "(Xms) sau tên lớp đặt thời gian khung; khung khác dùng giá trị Delay mặc định.", en: "(Xms) after a layer name sets its time; other frames use the default delay." },
          { vi: "Xuất: File → Export As, đuôi .gif, tích As animation, Loop forever.", en: "Export: File → Export As, .gif, tick As animation and Loop forever." }
        ] },
        { so: [
          { vi: "Làm ảnh động quả bóng nảy bong.gif.", en: "Make the bouncing ball animation bong.gif." },
          { vi: "Hoàn thành Worksheet 28.", en: "Finish Worksheet 28." },
          { vi: "Chuẩn bị Bài 29. Khám phá phần mềm làm phim.", en: "Prepare for Lesson 29. Exploring video making software." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 29. Khám phá phần mềm làm phim.", en: "See you in Lesson 29. Exploring video making software." } }],
      giang: [["Thank you, everyone. Next time we move from gifs to films.", "Cảm ơn cả lớp. Lần sau ta chuyển từ ảnh gif sang làm phim."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Where have you seen moving pictures that are not videos?", "Em đã thấy ảnh động không phải video ở đâu?", "Gifs on social media, stickers, loading icons."]]}, "7": {"t": [["merge", "/mɜːdʒ/", "gộp"], ["lock", "/lɒk/", "khoá"]], "l": [["Open all the images as layers.", "Mở tất cả ảnh dưới dạng các lớp."]]}, "8": {"g": [["Each layer is one frame; GIMP plays them from the bottom up.", "Mỗi lớp là một khung hình; GIMP phát từ dưới lên."]], "t": [["frame", "/freɪm/", "khung hình"]]}, "9": {"q": [["Frame 2 is named (1500ms). How long does it show?", "Lớp Frame 2 đặt tên (1500ms) hiện bao lâu?", "1.5 seconds."]]}, "10": {"t": [["blend", "/blend/", "chuyển dần, hoà trộn"]]}, "11": {"l": [["Hands up for true, hands down for false.", "Giơ tay nếu đúng, bỏ tay nếu sai."]]}, "12": {"l": [["Follow the steps with me, one by one.", "Làm theo thầy từng bước một."]]}, "14": {"t": [["loop", "/luːp/", "lặp vòng"]], "l": [["Export as Waiting.gif and tick As animation.", "Xuất thành Waiting.gif và đánh dấu As animation."]]}, "16": {"m": "Nhắc HS chỉ dùng ảnh của mình hoặc ảnh được phép; mời HS nói lại quy tắc bằng tiếng Anh."}, "19": {"l": [["Show your gif to your partner.", "Cho bạn bên cạnh xem ảnh gif của em."]], "m": "Gọi HS giải thích bằng tiếng Anh cách đặt thời gian cho một khung hình."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
