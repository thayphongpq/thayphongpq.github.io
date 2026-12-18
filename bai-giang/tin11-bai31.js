/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 31. Thực hành tạo phim hoạt hình · Chủ đề 7
   PPCT ghi 3 tiết; bài giảng giữ khung 2 tiết (90 phút) như các bài khác, thầy có thể tách phần luyện tập, vận dụng sang tiết 3.
   Nguồn: SGK Tin học 11 KNTT trang 148–150 (qua trang tóm tắt tin-hoc/tin11-bai31.html, có ghi chú SGK khác VideoPad bản mới:
   Video Wizard → Video Maker Wizard; At the end of sequence → At the end of video; Menu → File → Record → Record Narration).
   Chưa đối chiếu với tệp PowerPoint Bài 31 (không tìm thấy trên Drive). Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: phòng máy cần micro (hoặc tai nghe có micro) để ghi âm; kịch bản mẫu "nếp sống văn minh" là mở rộng, không có trong SGK;
   slide 16 (giọng đọc AI) là mở rộng.
   Hai chương trình Python tự viết: kiểm tra lời thoại có kịp nói trong thời lượng phân cảnh (tốc độ 2,5 từ mỗi giây là tham khảo);
   tính thời điểm bắt đầu, kết thúc của từng phân cảnh và phụ đề từ kịch bản, kiểm tra tổng dưới 3 phút.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai31/. */
window.BAI_GIANG = {
  ma: "tin11-bai31",
  tieuDe: { vi: "Bài 31. Thực hành tạo phim hoạt hình", en: "Lesson 31. Practice: making an animated film" },
  tomTat: "../tin-hoc/tin11-bai31.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT ghi 3 tiết, thầy có thể tách phần luyện tập, vận dụng sang tiết 3",
    thietBi: {
      gv: [
        { vi: "Phòng máy cài VideoPad (bản phi thương mại), có micro hoặc tai nghe có micro; bộ ảnh nhân vật, bối cảnh mẫu; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with VideoPad (non-commercial version) and microphones or headsets; a set of sample character and background images; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng, Worksheet 31 (Phụ lục 2, 3) và phiếu góp ý phim.", en: "The vocabulary handout, Worksheet 31 (Appendices 2 and 3) and the film feedback form." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ý tưởng phim, ảnh nhân vật tự vẽ (Inkscape, GIMP) hoặc ảnh được phép dùng.", en: "A film idea and character images drawn by Ss (Inkscape, GIMP) or images they may use." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của VideoPad và một phần Worksheet 31. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS viết kịch bản và lời thoại bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, VideoPad's English interface and part of Worksheet 31. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss write the script and dialogue in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 31 và giao diện VideoPad; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "animation", am: "/ˌænɪˈmeɪʃn/", nghia: "phim hoạt hình", cau: "Our animation is about keeping the school clean." },
        { tu: "script", am: "/skrɪpt/", nghia: "kịch bản", cau: "Write the script before you make the film." },
        { tu: "character", am: "/ˈkærəktə(r)/", nghia: "nhân vật", cau: "Each character has a short line of dialogue." },
        { tu: "dialogue", am: "/ˈdaɪəlɒɡ/", nghia: "lời thoại, hội thoại", cau: "The dialogue must match the scene." },
        { tu: "narration", am: "/nəˈreɪʃn/", nghia: "lời thuyết minh, lời đọc", cau: "Record the narration while you watch the preview." },
        { tu: "record", am: "/rɪˈkɔːd/", nghia: "ghi âm", cau: "Click the red button to record." },
        { tu: "feasible", am: "/ˈfiːzəbl/", nghia: "khả thi", cau: "A good script is feasible with the software we have." },
        { tu: "feedback", am: "/ˈfiːdbæk/", nghia: "góp ý, phản hồi", cau: "Give your friends feedback on their films." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả phân cảnh", en: "Describing a scene" }, mau: ["In scene 1, Tu and Lan are in the corridor.", "The subtitle says: Saturday noon, at the club."] },
          { chucNang: { vi: "Góp ý phim", en: "Giving feedback" }, mau: ["The dialogue is clear, but scene 2 is too short.", "I suggest adding a transition here."] },
          { chucNang: { vi: "Nêu trình tự", en: "Describing a sequence" }, mau: ["First we record, then we add subtitles.", "Finally we export the film."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc lệnh Video Maker Wizard, Record Narration, At the end of sequence, Audio filename, Close, Subtitles, Apply, Export Video và khi đọc kết quả hai chương trình.", en: "Ss use English when they read Video Maker Wizard, Record Narration, At the end of sequence, Audio filename, Close, Subtitles, Apply and Export Video, and the output of the two programs." }
      },
      c4: {
        content: { vi: "Ba nhiệm vụ: xây dựng kịch bản 4 cột và chuẩn bị tư liệu; tạo phim bằng Video Maker Wizard; ghi âm lời thoại (Record Narration), căn chỉnh thời lượng, thêm phụ đề, lưu và xuất phim.", en: "Three tasks: writing a 4-column script and preparing media; making the film with Video Maker Wizard; recording dialogue (Record Narration), timing scenes, adding subtitles, saving and exporting." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả phân cảnh, góp ý, nêu trình tự.", en: "Use the frames in b) to describe scenes, give feedback and describe a sequence." },
        cognition: { vi: "Lập kịch bản khả thi; ước lượng thời lượng lời thoại; khớp lời thoại, phụ đề với phân cảnh; tự đánh giá và góp ý.", en: "Plan a feasible script; estimate speaking time; match dialogue and subtitles with scenes; self-assess and give feedback." },
        culture: { vi: "Chủ đề phim: bảo vệ môi trường, nếp sống văn minh, ứng xử nơi công cộng, tình bạn; tôn trọng bản quyền ảnh và nhạc.", en: "Film topics: the environment, civilised behaviour, public manners, friendship; respecting image and music copyright." }
      },
      phieu: {
        tomTat: [
          "A detailed script has four columns: scene, image, dialogue or sound, and subtitle; it must be feasible with the software.",
          "Make the film from the images with Video Maker Wizard, then set scene durations and transitions in Storyboard view.",
          "Home, Record, Record Narration: choose At the end of sequence, type the audio filename, click the red button and speak while watching the preview.",
          "Match scene widths with the dialogue in Timeline, add subtitles (Sequence, Subtitles, Add, Apply), save the .vpj and use Export Video."
        ],
        viDu: {
          de: "Record the dialogue for a 3-scene film and save it as Loi thoai.",
          buoc: [
            "Step 1 – Home, the arrow next to Record, Record Narration.",
            "Step 2 – Choose At the end of sequence and type Loi thoai in Audio filename.",
            "Step 3 – Click the red button, read each line while watching the scene, click the square button, then Close."
          ]
        },
        cau: [
          { loai: "chon", de: "Which command opens the dialog for recording dialogue?", chon: ["Export Video", "Record Narration", "Subtitles", "Video Maker"], dung: 1, dap: "B. Home, Record, Record Narration." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["script", "kịch bản"], ["character", "nhân vật"], ["narration", "lời thuyết minh"], ["feedback", "góp ý"]], dap: "1 – kịch bản; 2 – nhân vật; 3 – lời thuyết minh; 4 – góp ý." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A .vpj project file can be played on any phone.", dung: false }, { en: "After you stop recording, the audio file appears in the media bin.", dung: true }, { en: "To match dialogue, change scene widths in Timeline.", dung: true }, { en: "A script does not need to fit the software's features.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "A film has 8 scenes of 15 seconds and an intro and outro of 10 seconds each. Is it under 3 minutes?", dap: "8 x 15 + 10 + 10 = 140 seconds, which is under 180 seconds." },
          { loai: "giaiThich", de: "Explain in English why you should watch the preview while you record the dialogue.", dap: "So each line is spoken during its own scene; otherwise the dialogue drifts away from the pictures." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 31, trang 148–150; trợ giúp chính thức VideoPad (nchsoftware.com)."
      },
      danhGia: {
        vatLi: [
          { vi: "Viết được kịch bản 4 cột khả thi và chuẩn bị đủ tư liệu.", en: "Writes a feasible 4-column script and prepares the media." },
          { vi: "Tạo phim từ ảnh, ghi âm lời thoại khớp phân cảnh.", en: "Makes a film from images and records dialogue that matches the scenes." },
          { vi: "Thêm phụ đề, lưu dự án và xuất bản phim.", en: "Adds subtitles, saves the project and exports the film." }
        ],
        ngonNgu: [
          { vi: "Dùng In scene…, First… then… finally… để mô tả.", en: "Uses In scene… and First… then… finally… to describe." },
          { vi: "Dùng đúng script, dialogue, narration, feedback.", en: "Uses script, dialogue, narration and feedback correctly." }
        ],
        exit: [
          { vi: "Kịch bản chi tiết gồm những cột nào?", en: "Which columns does a detailed script have?" },
          { vi: "Ba bước của Nhiệm vụ 3 theo thứ tự?", en: "What are the three steps of Task 3, in order?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: phim hoạt hình của Nam", en: "Warm-up: Nam's animated film" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra các thành phần của phim hoạt hình có hội thoại, phụ đề.", en: "Know the objectives; meet the key words; see the parts of an animated film with dialogue and subtitles." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; Hình 31.1, nhắc lại Bài 29, 30; trò ghép thẻ.", en: "Objectives; the 8-word list; Figure 31.1 and a review of Lessons 29 and 30; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi với Hình 31.1 (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks about Figure 31.1 (slide 5) and explains the matching game (slide 6).", noi: [["How did Nam add dialogue and subtitles?", "Nam thêm lời thoại và phụ đề bằng cách nào?"]] },
          thucHien: { vi: "Cặp đôi quan sát Hình 31.1, trả lời; chơi ghép thẻ.", en: "Pairs look at Figure 31.1 and answer; they play the matching game.", noi: [["What do you see in scene 1?", "Phân cảnh 1 có gì?"]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["There are two characters and a subtitle.", "Có hai nhân vật và một phụ đề."]] },
          ketLuan: { vi: "GV chốt ba nhiệm vụ của bài.", en: "T concludes with the three tasks of the lesson.", noi: [["Script, film, then dialogue and subtitles.", "Kịch bản, làm phim, rồi lời thoại và phụ đề."]] }
        } },
      { ten: { vi: "Nhiệm vụ 1, 2: kịch bản và tạo phim", en: "Tasks 1 and 2: script and film" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Viết kịch bản 4 cột khả thi; tạo phim từ ảnh theo kịch bản.", en: "Write a feasible 4-column script; make a film from images following it." },
        noiDung: { vi: "Bảng 31.1 và kịch bản mẫu; chương trình kiểm tra lời thoại; các bước Video Maker Wizard; Đúng/Sai.", en: "Table 31.1 and a sample script; the dialogue checker program; Video Maker Wizard steps; true/false." },
        sanPham: { vi: "Kịch bản của nhóm; dự án phim .vpj.", en: "Each group's script; a .vpj film project." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn kịch bản (slide 7, 8), giao chạy chương trình (slide 9), các bước tạo phim (slide 10).", en: "T guides the script (slides 7 and 8), sets the program (slide 9) and shows the film steps (slide 10).", noi: [["Is your script feasible?", "Kịch bản của em có khả thi không?"]] },
          thucHien: { vi: "Nhóm viết kịch bản, kiểm tra thời lượng lời thoại, tạo phim.", en: "Groups write a script, check the speaking time and make the film.", noi: [["Will this line fit in 4 seconds?", "Câu này nói kịp trong 4 giây không?"]] },
          baoCao: { vi: "Nhóm đọc kịch bản; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups read their scripts; the class plays true/false (slide 11).", noi: [["In scene 1, Minh holds a milk carton.", "Phân cảnh 1, Minh cầm vỏ hộp sữa."]] },
          ketLuan: { vi: "GV chốt: kịch bản trước, phim sau; lưu dự án.", en: "T sums up: script first, film second; save the project.", noi: [["Save as FilmName.Date.vpj.", "Lưu tên Tên phim.Ngày.vpj."]] }
        } },
      { ten: { vi: "Nhiệm vụ 3; luyện tập, vận dụng", en: "Task 3; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Ghi âm lời thoại, căn chỉnh thời lượng, thêm phụ đề, xuất phim; góp ý phim của bạn.", en: "Record dialogue, time scenes, add subtitles and export; give feedback on a friend's film." },
        noiDung: { vi: "Record Narration; chương trình tính thời điểm phụ đề; phụ đề, xuất phim; phiếu góp ý, vận dụng; AI.", en: "Record Narration; the subtitle timing program; subtitles and exporting; the feedback form and application; AI." },
        sanPham: { vi: "Tệp phim mp4 có hội thoại, phụ đề; phiếu góp ý.", en: "An mp4 with dialogue and subtitles; feedback forms." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn ghi âm (slide 12), giao chạy chương trình (slide 13), phụ đề và xuất phim (slide 14), luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T guides recording (slide 12), sets the program (slide 13), subtitles and exporting (slide 14), practice and application (slide 15) and discusses AI (slide 16).", noi: [["Watch the preview while you speak.", "Vừa xem vừa đọc lời thoại."]] },
          thucHien: { vi: "Nhóm ghi âm, căn chỉnh, thêm phụ đề, xuất phim; trao đổi phim, điền phiếu góp ý.", en: "Groups record, time scenes, add subtitles and export; they swap films and fill in feedback forms.", noi: [["Is the dialogue clear?", "Lời thoại có rõ không?"]] },
          baoCao: { vi: "Vài nhóm chiếu phim, nhận góp ý.", en: "Some groups show their films and get feedback.", noi: [["The dialogue is clear, but scene 2 is too short.", "Lời thoại rõ nhưng phân cảnh 2 hơi ngắn."]] },
          ketLuan: { vi: "GV chốt lỗi thường gặp: không nhìn ngăn xem khi đọc; quên Apply; gửi tệp .vpj thay vì phim.", en: "T sums up common mistakes: not watching the preview; forgetting Apply; sending the .vpj instead of the film.", noi: [["Export the video to share it.", "Muốn chia sẻ phải xuất phim."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài và cả Chủ đề 7.", en: "Consolidate the lesson and Topic 7." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SCRIPT.", en: "A 6-box game; the SCRIPT crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SCRIPT.", en: "Mystery box answers; the keyword SCRIPT." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao dự án phim dưới 3 phút.", en: "Review the key points; set the under-3-minute film project." },
        noiDung: { vi: "Ghi nhớ; vận dụng; ôn Chủ đề 7.", en: "Key points; the application project; reviewing Topic 7." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn nộp phim vận dụng (slide 20).", en: "T comments and reminds Ss to hand in the application film (slide 20).", noi: [["I look forward to your films.", "Thầy mong xem phim của các em."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video", en: "Topic 7. Photo editing and video making software" },
      tieu: { vi: "Bài 31. Thực hành tạo phim hoạt hình", en: "Lesson 31. Practice: making an animated film" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (PPCT 3 tiết)", en: "Time: 2 periods (3 in the syllabus)" } }
      ],
      giang: [
        ["Good morning, class. Today you become film makers.", "Chào cả lớp. Hôm nay các em trở thành nhà làm phim."],
        ["We will make a short animated film with dialogue and subtitles.", "Ta sẽ làm một đoạn phim hoạt hình ngắn có lời thoại và phụ đề."]
      ],
      lenh: [["Sit in your film groups.", "Ngồi theo nhóm làm phim."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Xây dựng kịch bản chi tiết, chuẩn bị tư liệu cho phim hoạt hình.", en: "Write a detailed script and prepare media for an animated film." },
          { vi: "Tạo phim từ ảnh theo kịch bản.", en: "Make a film from images following the script." },
          { vi: "Ghi âm hội thoại giữa các nhân vật, thêm phụ đề, xuất bản phim.", en: "Record dialogue between characters, add subtitles and export the film." }
        ] }
      ],
      giang: [["This lesson puts Lessons 29 and 30 together.", "Bài này tổng hợp Bài 29 và 30."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Làm sản phẩm số theo kịch bản; hợp tác nhóm; tôn trọng bản quyền ảnh, nhạc.", en: "Make a digital product from a script; work in teams; respect image and music copyright." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết giọng đọc AI (chuyển văn bản thành giọng nói) và dùng có trách nhiệm.", en: "Know AI voices (text to speech) and use them responsibly." }]
          ] } }
      ],
      giang: [["Your own voices make the film special.", "Giọng của chính các em làm phim đặc biệt."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["animation", "/ˌænɪˈmeɪʃn/", "phim hoạt hình"],
            ["script", "/skrɪpt/", "kịch bản"],
            ["character", "/ˈkærəktə(r)/", "nhân vật"],
            ["dialogue", "/ˈdaɪəlɒɡ/", "lời thoại, hội thoại"],
            ["narration", "/nəˈreɪʃn/", "lời thuyết minh, lời đọc"],
            ["record", "/rɪˈkɔːd/", "ghi âm"],
            ["feasible", "/ˈfiːzəbl/", "khả thi"],
            ["feedback", "/ˈfiːdbæk/", "góp ý, phản hồi"]
          ] } }
      ],
      tu: [["character", "/ˈkærəktə(r)/", "nhân vật"], ["narration", "/nəˈreɪʃn/", "lời thuyết minh"]],
      giang: [["Character starts with a k sound, not ch.", "Character đọc âm k, không phải ch."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Phim hoạt hình của Nam", en: "Nam's animated film" },
      khoi: [
        { cot: [
          [{ p: { vi: "Nam thêm một đoạn phim hoạt hình vào đầu phim Mùa hè đáng nhớ: có nhân vật, lời hội thoại và phụ đề. Làm thế nào để tạo được đoạn phim như vậy?", en: "Nam added an animated part to the start of his film A memorable summer, with characters, dialogue and subtitles. How can you make a film like that?" } },
          { hinh: "tin11-bai31/tin11-h31-1.svg", alt: "Các phân cảnh phim hoạt hình của Nam", chu: { vi: "Hình 31.1. Phân cảnh trong phim của Nam (mô phỏng)", en: "Figure 31.1. Scenes in Nam's film (simulated)" } }],
          [{ p: { vi: "**Nhắc lại Bài 29, 30:** Video Maker Wizard tạo phim nhanh theo mẫu; ô Duration, nút chuyển cảnh ở Storyboard; Fade Out ở Timeline; Sequence → Subtitles; lưu .vpj, Export Video ra .mp4.", en: "**Lessons 29 and 30 review:** Video Maker Wizard makes a quick film from a template; the Duration box and transitions in Storyboard; Fade Out in Timeline; Sequence → Subtitles; save .vpj, Export Video to .mp4." } },
          { hoi: { cau: { vi: "Thành phần nào chưa học ở Bài 29, 30?", en: "Which part did we not learn in Lessons 29 and 30?" }, chon: [{ vi: "Phụ đề", en: "Subtitles" }, { vi: "Ghi âm lời thoại", en: "Recording dialogue" }, { vi: "Chuyển cảnh", en: "Transitions" }], dung: 1, giai: { vi: "Hôm nay học thêm Record Narration.", en: "Today we add Record Narration." } } }]
        ] }
      ],
      giang: [["You already know most of the tools. Only one is new.", "Các em đã biết hầu hết công cụ. Chỉ một cái mới."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["script", "kịch bản"],
          ["character", "nhân vật"],
          ["dialogue", "lời thoại"],
          ["narration", "lời thuyết minh"],
          ["feasible", "khả thi"],
          ["feedback", "góp ý"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · Nhiệm vụ 1", en: "Period 1 · Task 1" },
      tieu: { vi: "Xây dựng kịch bản, chuẩn bị tư liệu", en: "Writing the script, preparing media" },
      khoi: [
        { p: { vi: "Kịch bản phải **khả thi**, phù hợp với tính năng của phần mềm làm phim đang dùng.", en: "The script must be **feasible** with the features of the video software you use." } },
        { bang: {
          dau: [{ vi: "Phân cảnh", en: "Scene" }, { vi: "Hình ảnh", en: "Image" }, { vi: "Lời thoại/Âm thanh", en: "Dialogue/Sound" }, { vi: "Phụ đề", en: "Subtitle" }],
          hang: [
            ["1", { vi: "Tú và Lan", en: "Tu and Lan" }, { vi: "Tú: Chào Nam! Sao giờ này cậu mới tới?", en: "Tu: Hi Nam! Why are you so late?" }, { vi: "Trưa thứ 7, tại hành lang câu lạc bộ ngoại khoá", en: "Saturday noon, in the club corridor" }],
            ["2", { vi: "Nam", en: "Nam" }, { vi: "Nam: Ừ! Vì tớ mải làm một món quà bất ngờ cho các bạn", en: "Nam: Yes! I was busy making a surprise gift for you" }, { vi: "Không có", en: "None" }],
            ["3", "…", "…", "…"]
          ] } },
        { so: [
          { vi: "Suy nghĩ ý tưởng cho đoạn phim.", en: "Think of an idea for the film." },
          { vi: "Xây dựng kịch bản theo bảng mẫu (đủ 4 cột).", en: "Write the script in the table (all 4 columns)." },
          { vi: "Chuẩn bị tư liệu theo kịch bản.", en: "Prepare the media for the script." }
        ] }
      ],
      giang: [["No subtitle for a scene? Write None.", "Phân cảnh không cần phụ đề thì ghi Không có."]],
      hoiGV: [["Why must a script be feasible?", "Vì sao kịch bản phải khả thi?", "Vì phần mềm chỉ làm được những gì có sẵn tính năng; kịch bản quá sức sẽ không thực hiện được."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Kịch bản mẫu", en: "Period 1 · A sample script" },
      tieu: { vi: "Ví dụ kịch bản “nếp sống văn minh” (mở rộng)", en: "Sample script: civilised behaviour (extension)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Phân cảnh", en: "Scene" }, { vi: "Hình ảnh", en: "Image" }, { vi: "Lời thoại", en: "Dialogue" }, { vi: "Phụ đề", en: "Subtitle" }],
          hang: [
            ["1", { vi: "Minh cầm vỏ hộp sữa cạnh bồn hoa", en: "Minh holds a milk carton by the flower bed" }, { vi: "Minh: Ném tạm vào bồn hoa cho nhanh!", en: "Minh: I will just throw it in the flowers!" }, { vi: "Giờ ra chơi, sân trường", en: "Break time, school yard" }],
            ["2", { vi: "Hoa chỉ tay về thùng rác", en: "Hoa points to the bin" }, { vi: "Hoa: Thùng rác ở ngay kia kìa, cậu ơi!", en: "Hoa: The bin is right over there!" }, { vi: "Không có", en: "None" }],
            ["3", { vi: "Minh bỏ rác vào thùng, hai bạn cười", en: "Minh puts it in the bin, both smile" }, { vi: "Minh: Cảm ơn cậu nhé! (nhạc vui)", en: "Minh: Thank you! (happy music)" }, { vi: "Giữ gìn trường lớp xanh – sạch – đẹp", en: "Keep our school green and clean" }]
          ] } },
        { ds: [
          { vi: "Chủ đề gợi ý: môi trường, nếp sống văn minh, ứng xử nơi công cộng, tấm gương đạo đức, tình bạn.", en: "Topic ideas: the environment, civilised behaviour, public manners, role models, friendship." },
          { vi: "Ảnh nhân vật tự vẽ bằng Inkscape (Tin 10) hoặc GIMP; đặt tên Anh 1, Anh 2, Anh 3; ảnh trên Internet cần chú ý bản quyền.", en: "Draw characters with Inkscape (Grade 10) or GIMP; name the files Anh 1, Anh 2, Anh 3; mind the copyright of Internet images." }
        ] }
      ],
      giang: [["Three scenes are enough for a first animation.", "Ba phân cảnh là đủ cho phim hoạt hình đầu tiên."]],
      lenh: [["Write your group's script in 10 minutes.", "Viết kịch bản của nhóm trong 10 phút."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: lời thoại có kịp nói trong phân cảnh không? (Python)", en: "Hands-on: does the dialogue fit the scene? (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ từng phân cảnh: số giây, rồi lời thoại; các phân cảnh cách nhau dấu chấm phẩy (viết không dấu).", en: "Type each scene as seconds, then the dialogue; separate scenes with semicolons (no accents)." },
          { vi: "Chương trình ước lượng thời gian nói (khoảng 2,5 từ mỗi giây, cộng 1 giây nghỉ) và gợi ý số giây cho ô Duration; cuối cùng cộng tổng thời lượng.", en: "The program estimates speaking time (about 2.5 words per second plus a 1-second pause) and suggests a value for the Duration box; then it adds up the total." }
        ] },
        { py: "import math\ntong = 0\nfor i, phan in enumerate(input(\"seconds dialogue; ...: \").split(\";\"), 1):\n    t = phan.split(maxsplit=1)\n    if not t or not t[0].isdigit():\n        print(f\"Scene {i}: start with the number of seconds\")\n        continue\n    giay = int(t[0])\n    loi = t[1] if len(t) > 1 else \"\"\n    tu = len(loi.split())\n    can = math.ceil(tu / 2.5) + 1 if tu else 0\n    tong += max(giay, can)\n    if can > giay:\n        print(f\"Scene {i}: {tu} words need about {can} s, but the scene has {giay} s. Set Duration to {can}.\")\n    else:\n        print(f\"Scene {i}: {tu} words, about {can} s, fits in {giay} s.\")\nprint(f\"Total after fixing: {tong} s\", \"(under 3 minutes)\" if tong < 180 else \"(3 minutes or more: cut some scenes)\")", vao: "4 Minh: I will just throw it in the flowers; 3 Hoa: The bin is right over there, my friend; 5 Minh: Thank you" },
        { hoi: { cau: { vi: "Một phân cảnh bị báo thiếu thời gian. Em làm gì trong VideoPad?", en: "A scene is too short. What do you do in VideoPad?" }, chon: [{ vi: "Xoá phân cảnh 2", en: "Delete scene 2" }, { vi: "Tăng thời lượng ở ô Duration (Storyboard) hoặc kéo rộng ở Timeline", en: "Increase it in the Duration box (Storyboard) or drag it wider in Timeline" }, { vi: "Nói nhanh hơn", en: "Speak faster" }], dung: 1, giai: { vi: "Hai cách đổi thời lượng đã học ở Bài 30.", en: "The two ways to change duration from Lesson 30." } } }
      ],
      giang: [["Plan the timing on paper before you record.", "Lên thời lượng trên giấy trước khi ghi âm."]],
      lenh: [["Type your own script and check it.", "Gõ kịch bản của nhóm em và kiểm tra."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Nhiệm vụ 2", en: "Period 1 · Task 2" },
      tieu: { vi: "Tạo đoạn phim từ tư liệu theo kịch bản", en: "Making the film from the media" },
      khoi: [
        { so: [
          { vi: "Nút **Video Maker** (hoặc Menu → Tools → Video Maker Wizard; SGK: Video Wizard) → chọn mẫu → Select.", en: "The **Video Maker** button (or Menu → Tools → Video Maker Wizard; the textbook says Video Wizard) → choose a template → Select." },
          { vi: "**Add Files**, chọn ảnh đúng thứ tự kịch bản → Open → Next.", en: "**Add Files**, pick the images in script order → Open → Next." },
          { vi: "Chọn nhạc nền (Use Theme Music…) → Next; biên tập Intro, Outro → Next.", en: "Choose music (Use Theme Music…) → Next; edit the Intro and Outro → Next." },
          { vi: "Xem trước → **Create**.", en: "Preview → **Create**." },
          { vi: "Storyboard: chỉnh Duration, nháy ✕ giữa hai cảnh chọn chuyển cảnh; lưu Tên phim.Ngày.vpj.", en: "Storyboard: set Duration, click ✕ between scenes for a transition; save FilmName.Date.vpj." }
        ] },
        { ghiNho: [{ vi: "Trong khi làm có thể sửa lại kịch bản cho phù hợp.", en: "You may adjust the script while you work." }] }
      ],
      giang: [["The wizard does most of the work. You check the timing.", "Trình tạo phim làm phần lớn. Các em kiểm tra thời lượng."]],
      lenh: [["Make your film and save the project.", "Tạo phim và lưu dự án."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Kịch bản chi tiết có 4 cột: phân cảnh, hình ảnh, lời thoại/âm thanh, phụ đề.", en: "A detailed script has 4 columns: scene, image, dialogue or sound, subtitle.", dung: true },
          { vi: "Kịch bản không cần phù hợp với tính năng của phần mềm.", en: "A script does not need to fit the software's features.", dung: false, giai: { vi: "Kịch bản phải khả thi.", en: "The script must be feasible." } },
          { vi: "SGK khuyên dùng Video Maker Wizard để tạo phim.", en: "The textbook suggests Video Maker Wizard for making the film.", dung: true },
          { vi: "Ảnh lấy trên Internet thì dùng tự do, không cần lưu ý gì.", en: "Images from the Internet can be used freely without any care.", dung: false, giai: { vi: "Cần chú ý bản quyền.", en: "Mind the copyright." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 3 · Bước 1", en: "Period 2 · Task 3 · Step 1" },
      tieu: { vi: "Ghi âm lời hội thoại", en: "Recording the dialogue" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Home** → mũi tên cạnh **Record** → **Record Narration** (bản mới: Menu → File → Record → Record Narration…).", en: "**Home** → the arrow next to **Record** → **Record Narration** (new versions: Menu → File → Record → Record Narration…)." },
            { vi: "Chọn **At the end of sequence** (bản mới: At the end of video) để tự dừng khi hết phim.", en: "Choose **At the end of sequence** (new versions: At the end of video) to stop at the end of the film." },
            { vi: "Gõ tên tệp vào ô **Audio filename**, ví dụ Lời thoại.", en: "Type a name in **Audio filename**, e.g. Loi thoai." },
            { vi: "Nút tròn đỏ: bắt đầu, vừa xem ngăn xem trước vừa đọc; nút hai vạch: tạm dừng; nút vuông: kết thúc.", en: "Red circle: start, and read while watching the preview; two bars: pause; square: stop." },
            { vi: "**Close** để đóng hộp thoại; tệp ghi âm nằm ở ngăn Tư liệu và trên Timeline.", en: "**Close** the dialog; the recording is in the media bin and on the Timeline." }
          ] }],
          [{ hinh: "tin11-bai31/tin11-h31-2.svg", alt: "Lệnh Record trên dải lệnh Home", chu: { vi: "Hình 31.2. Lệnh Record", en: "Figure 31.2. The Record command" } },
          { hinh: "tin11-bai31/tin11-h31-3.svg", alt: "Hộp thoại Record Narration", chu: { vi: "Hình 31.3. Hộp thoại Record Narration (giản lược)", en: "Figure 31.3. The Record Narration dialog (simplified)" } },
          { hinh: "tin11-bai31/tin11-h31-5.svg", alt: "Đoạn ghi âm trên Timeline", chu: { vi: "Hình 31.5. Lời thoại trên Timeline", en: "Figure 31.5. The dialogue on the Timeline" } }]
        ] }
      ],
      giang: [["The dialogue must match the scenes, so you may need to adjust scene widths in Timeline.", "Lời thoại cần khớp phân cảnh, có thể phải chỉnh độ rộng phân cảnh ở Timeline."]],
      lenh: [["Each character's voice is a different student.", "Mỗi nhân vật do một bạn đọc."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: tính thời điểm phân cảnh và phụ đề từ kịch bản (Python)", en: "Hands-on: scene and subtitle times from the script (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ từng phân cảnh: số giây, rồi phụ đề (gõ - nếu không có); cách nhau dấu chấm phẩy. Có thể cộng thêm số giây của đoạn mở đầu ở đầu dòng: intro 5.", en: "Type each scene as seconds, then the subtitle (- for none), separated by semicolons. Start with intro and its seconds if there is an intro, e.g. intro 5." },
          { vi: "Chương trình in thời điểm bắt đầu, kết thúc của từng phân cảnh: đây là Start/End cần đặt cho phụ đề.", en: "The program prints each scene's start and end: these are the Start and End to set for its subtitle." }
        ] },
        { py: "def dong_ho(s):\n    return f\"{s // 60}:{s % 60:02d}\"\n\nphan = [x.strip() for x in input(\"[intro n;] seconds subtitle; ...: \").split(\";\") if x.strip()]\nt = 0\nif phan and phan[0].lower().startswith(\"intro\"):\n    so = phan.pop(0).split()\n    t = int(so[1]) if len(so) > 1 and so[1].isdigit() else 0\n    print(f\"Intro      0:00 - {dong_ho(t)}\")\nfor i, p in enumerate(phan, 1):\n    so = p.split(maxsplit=1)\n    if not so[0].isdigit():\n        print(f\"Scene {i}: start with the number of seconds\")\n        continue\n    d = int(so[0])\n    chu = so[1] if len(so) > 1 else \"-\"\n    ghi = \"no subtitle\" if chu == \"-\" else \"subtitle: \" + chu\n    print(f\"Scene {i:<4} {dong_ho(t)} - {dong_ho(t + d)}  {ghi}\")\n    t += d\nprint(f\"Length: {dong_ho(t)}\", \"OK, under 3 minutes\" if t < 180 else \"too long, the project needs under 3 minutes\")", vao: "intro 5; 6 Break time, school yard; 5 -; 7 Keep our school green and clean" },
        { hoi: { cau: { vi: "Phụ đề của phân cảnh 3 cần đặt Start và End là bao nhiêu?", en: "What Start and End should the subtitle of scene 3 have?" }, chon: [{ vi: "0:00 – 0:07", en: "0:00 – 0:07" }, { vi: "0:16 – 0:23", en: "0:16 – 0:23" }, { vi: "0:11 – 0:16", en: "0:11 – 0:16" }], dung: 1, giai: { vi: "5 + 6 + 5 = 16, kết thúc 16 + 7 = 23.", en: "5 + 6 + 5 = 16, ending at 16 + 7 = 23." } } }
      ],
      giang: [["Each scene starts where the previous one ends.", "Mỗi phân cảnh bắt đầu khi phân cảnh trước kết thúc."]],
      lenh: [["Use your group's durations.", "Dùng thời lượng phim của nhóm em."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 3 · Bước 2, 3", en: "Period 2 · Task 3 · Steps 2 and 3" },
      tieu: { vi: "Bổ sung phụ đề, lưu và xuất bản phim", en: "Adding subtitles, saving and exporting" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Bước 2. Phụ đề** (như Bài 30):", en: "**Step 2. Subtitles** (as in Lesson 30):" } },
          { so: [
            { vi: "**Sequence → Subtitles**.", en: "**Sequence → Subtitles**." },
            { vi: "Đặt con trỏ thời điểm bắt đầu, gõ phụ đề, căn thời gian khớp phân cảnh, **Add**.", en: "Place the playhead at the start, type the subtitle, match the times with the scene, **Add**." },
            { vi: "Làm với các phụ đề khác, xong chọn **Apply**.", en: "Repeat for the other subtitles, then **Apply**." }
          ] },
          { p: { vi: "**Bước 3.** Lưu dự án .vpj; **Export Video** → tên, thư mục, định dạng .mp4 → Create.", en: "**Step 3.** Save the .vpj project; **Export Video** → name, folder, .mp4 format → Create." } }],
          [{ hinh: "tin11-bai31/tin11-h31-4.svg", alt: "Tệp ghi âm trong ngăn Tư liệu", chu: { vi: "Hình 31.4. Tệp Lời thoại-001.wav trong ngăn Tư liệu", en: "Figure 31.4. The recording in the media bin" } },
          { ds: [
            { vi: "Lỗi: đọc không nhìn ngăn xem, lời lệch phân cảnh.", en: "Mistake: reading without watching, so the dialogue drifts." },
            { vi: "Lỗi: quên Apply, phụ đề chưa lưu.", en: "Mistake: forgetting Apply, so subtitles are not saved." },
            { vi: "Lỗi: gửi tệp .vpj cho bạn, đó không phải tệp phim.", en: "Mistake: sending the .vpj, which is not a film file." }
          ] }]
        ] }
      ],
      giang: [["Order: record, subtitles, save and export.", "Thứ tự: ghi âm, phụ đề, lưu và xuất phim."]],
      lenh: [["Finish Task 3 and export your film.", "Hoàn thành Nhiệm vụ 3 và xuất phim."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Góp ý phim và dự án phim dưới 3 phút", en: "Film feedback and the under-3-minute project" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** chia sẻ phim, nghe góp ý, chỉnh sửa. Phiếu góp ý:", en: "**Practice:** share your film, listen to feedback, improve it. Feedback form:" } },
          { ds: [
            { vi: "Phim có đúng kịch bản, đủ hình ảnh, lời thoại, phụ đề?", en: "Does the film follow the script, with all images, dialogue and subtitles?" },
            { vi: "Lời thoại có khớp phân cảnh, có rõ không?", en: "Does the dialogue match the scenes? Is it clear?" },
            { vi: "Phụ đề có đúng lúc, đủ thời gian đọc?", en: "Do subtitles appear on time and long enough to read?" },
            { vi: "Chuyển cảnh, nhạc nền có hợp nội dung?", en: "Do transitions and music fit the content?" }
          ] }],
          [{ p: { vi: "**Vận dụng:** làm bộ phim hoàn chỉnh dưới 3 phút phục vụ học tập hoặc giải trí:", en: "**Application:** make a complete film under 3 minutes for learning or fun:" } },
          { ds: [
            { vi: "Tư liệu: ảnh, video clip, nhạc nền sinh động.", en: "Media: photos, clips and lively music." },
            { vi: "Kĩ thuật: chuyển cảnh, phụ đề, thuyết minh hoặc hội thoại.", en: "Techniques: transitions, subtitles, narration or dialogue." },
            { vi: "Viết kịch bản 4 cột trước, cộng thời lượng để chắc chắn dưới 180 giây.", en: "Write the 4-column script first and add up the times to stay under 180 seconds." }
          ] }]
        ] }
      ],
      giang: [["Good feedback is kind, specific and helpful.", "Góp ý tốt là tử tế, cụ thể và hữu ích."]],
      hoiGV: [["Give one strength and one suggestion for your friend's film.", "Nêu một điểm mạnh và một góp ý cho phim của bạn.", "Ví dụ: Lời thoại rõ; phân cảnh 2 nên dài thêm 2 giây."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Giọng đọc AI cho nhân vật", en: "AI voices for characters" },
      khoi: [
        { ds: [
          { vi: "Công cụ chuyển văn bản thành giọng nói (text to speech) có thể đọc lời thoại khi nhóm thiếu micro.", en: "Text-to-speech tools can read the dialogue when a group has no microphone." },
          { vi: "Không dùng AI bắt chước giọng người thật khi chưa được đồng ý.", en: "Do not use AI to copy a real person's voice without permission." },
          { vi: "Ghi rõ trong phần kết nếu phim có giọng đọc AI.", en: "Say in the outro if the film uses an AI voice." }
        ] },
        { hoi: { cau: { vi: "Nhóm muốn dùng AI giả giọng thầy hiệu trưởng cho vui. Nên làm gì?", en: "A group wants an AI copy of the principal's voice for fun. What should they do?" }, chon: [{ vi: "Cứ dùng, chỉ là phim của lớp", en: "Just use it, it is only a class film" }, { vi: "Không dùng nếu chưa được thầy đồng ý; dùng giọng của nhóm", en: "Do not use it without permission; use the group's own voices" }, { vi: "Dùng nhưng không nói với ai", en: "Use it and tell no one" }], dung: 1, giai: { vi: "Giọng nói là thông tin cá nhân, cần tôn trọng.", en: "A voice is personal and must be respected." } } }
      ],
      giang: [["Your real voices are the best choice for this project.", "Giọng thật của các em là lựa chọn tốt nhất cho dự án này."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể 4 cột của kịch bản chi tiết.", en: "Name the 4 columns of a detailed script." }, dap: { vi: "Phân cảnh, Hình ảnh, Lời thoại/Âm thanh, Phụ đề.", en: "Scene, Image, Dialogue/Sound, Subtitle." } },
          { cau: { vi: "Lệnh mở hộp thoại ghi âm?", en: "Which command opens the recording dialog?" }, chon: [{ vi: "Record Narration", en: "Record Narration" }, { vi: "Subtitles", en: "Subtitles" }, { vi: "Export Video", en: "Export Video" }], dung: 0, dap: { vi: "Record Narration.", en: "Record Narration." } },
          { cau: { vi: "Đặt tên tệp ghi âm ở đâu?", en: "Where do you name the recording?" }, dap: { vi: "Ô Audio filename.", en: "The Audio filename box." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Lời thoại lệch phân cảnh thì làm gì?", en: "What do you do if the dialogue does not match the scenes?" }, dap: { vi: "Chỉnh độ rộng phân cảnh ở Timeline, xem lại ở Preview.", en: "Change scene widths in Timeline and check in Preview." } },
          { cau: { vi: "Ba bước của Nhiệm vụ 3?", en: "The three steps of Task 3?" }, dap: { vi: "Ghi âm → phụ đề → lưu và xuất phim.", en: "Record → subtitles → save and export." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SCRIPT", hang: [
          { dap: "SUBTITLES", vt: 0, goiY: { vi: "Lệnh tạo phụ đề trong dải Sequence.", en: "The Sequence command for captions." } },
          { dap: "CLOSE", vt: 0, goiY: { vi: "Nút đóng hộp thoại Record Narration.", en: "The button that closes the Record Narration dialog." } },
          { dap: "NARRATION", vt: 2, goiY: { vi: "Record … : lệnh ghi âm lời thoại.", en: "Record … : the command for recording voices." } },
          { dap: "WIZARD", vt: 1, goiY: { vi: "Video Maker … : trình tạo phim theo mẫu.", en: "Video Maker … : the template film maker." } },
          { dap: "APPLY", vt: 1, goiY: { vi: "Nút lưu phụ đề và đóng hộp thoại.", en: "The button that saves subtitles and closes the dialog." } },
          { dap: "EXPORT", vt: 5, goiY: { vi: "… Video: xuất bản phim ra tệp mp4.", en: "… Video: makes an mp4 file." } }
        ], loiKet: { vi: "SCRIPT – kịch bản là bước đầu tiên của mọi bộ phim.", en: "SCRIPT – the script is the first step of every film." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Kịch bản 4 cột, khả thi; chuẩn bị tư liệu theo kịch bản.", en: "A feasible 4-column script; media prepared for it." },
          { vi: "Tạo phim bằng Video Maker Wizard; chỉnh Duration, chuyển cảnh.", en: "Make the film with Video Maker Wizard; set Duration and transitions." },
          { vi: "Record Narration → căn khớp ở Timeline → Subtitles, Add, Apply → lưu .vpj, Export Video.", en: "Record Narration → match in Timeline → Subtitles, Add, Apply → save .vpj, Export Video." }
        ] },
        { so: [
          { vi: "Làm bộ phim vận dụng dưới 3 phút (kịch bản, tư liệu, chuyển cảnh, phụ đề, lời thoại).", en: "Make the application film under 3 minutes (script, media, transitions, subtitles, dialogue)." },
          { vi: "Hoàn thành Worksheet 31.", en: "Finish Worksheet 31." },
          { vi: "Ôn tập Chủ đề 7 (Bài 25–31).", en: "Review Topic 7 (Lessons 25–31)." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Chúc các em có những bộ phim thật hay. Hẹn gặp lại ở buổi ôn tập Chủ đề 7.", en: "Good luck with your films. See you at the Topic 7 review." } }],
      giang: [["Thank you, everyone. I look forward to watching your films.", "Cảm ơn cả lớp. Thầy mong được xem phim của các em."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What did Nam add to the start of his film?", "Nam đã thêm gì vào đầu phim?", "An animated part with characters, dialogue and subtitles."]]}, "7": {"t": [["script", "/skrɪpt/", "kịch bản"], ["feasible", "/ˈfiːzəbl/", "khả thi"]], "l": [["Work in groups of four and write your script.", "Làm việc nhóm bốn em và viết kịch bản."]]}, "8": {"g": [["Each row of the script is one scene.", "Mỗi hàng của kịch bản là một cảnh."]]}, "9": {"q": [["The dialogue is too long for the scene. What can you do?", "Lời thoại quá dài so với cảnh. Em làm gì?", "Make the scene longer or shorten the dialogue."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]]}, "12": {"t": [["narration", "/næˈreɪʃn/", "lời thuyết minh, lời dẫn"]], "l": [["Speak clearly and slowly into the microphone.", "Nói rõ và chậm vào micro."]]}, "14": {"l": [["Check that each subtitle matches the voice.", "Kiểm tra từng phụ đề khớp với lời nói."]]}, "15": {"l": [["Give one thing you liked and one thing to improve.", "Nêu một điều em thích và một điều cần cải thiện."]], "t": [["feedback", "/ˈfiːdbæk/", "nhận xét, góp ý"]]}, "16": {"m": "Nhấn mạnh: không dùng AI bắt chước giọng người thật khi chưa được phép."}, "19": {"m": "Mỗi nhóm giới thiệu phim của mình bằng hai câu tiếng Anh trước khi chiếu."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
