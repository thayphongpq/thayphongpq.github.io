/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng)
   Bài 29. Khám phá phần mềm làm phim · 2 tiết (90 phút) · Chủ đề 7
   Nguồn: SGK Tin học 11 trang 137–142 (qua trang tóm tắt tin-hoc/tin11-bai29.html, có ghi chú chỗ SGK khác VideoPad bản mới:
   Video Maker Wizard, Menu → Tools; bản miễn phí chỉ dùng phi thương mại). Chưa đối chiếu với tệp PowerPoint Bài 29 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11); hình là sơ đồ giản lược do trang web vẽ.
   Thầy kiểm tra giúp: phòng máy đã cài VideoPad bản phi thương mại chưa; HS chuẩn bị 5 ảnh và 1 video clip (lưu ý bản quyền);
   slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI tạo phim, giọng đọc) là mở rộng.
   Hai chương trình Python tự viết: dựng bảng phân cảnh và dòng thời gian từ danh sách cảnh; ước tính dung lượng tệp phim (tốc độ bit minh hoạ, không phải số của VideoPad).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai29/. */
window.BAI_GIANG = {
  ma: "tin11-bai29",
  tieuDe: { vi: "Bài 29. Khám phá phần mềm làm phim", en: "Lesson 29. Exploring video making software" },
  tomTat: "../tin-hoc/tin11-bai29.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy cài VideoPad (bản miễn phí, phi thương mại); bộ tư liệu mẫu 5 ảnh và 1 video clip; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with VideoPad (free, non-commercial version); a sample set of 5 photos and 1 video clip; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 29 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 29 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Khoảng 5 ảnh và 1 video clip của em (đặt tên Ảnh 1, Ảnh 2…, Video 1); ý tưởng kịch bản ngắn.", en: "About 5 photos and 1 video clip of your own (named Anh 1, Anh 2…, Video 1); a short script idea." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của VideoPad và một phần Worksheet 29. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS trình bày kịch bản phim bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, VideoPad's English interface and part of Worksheet 29. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss present their film script in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 29 và giao diện VideoPad; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "scene", am: "/siːn/", nghia: "phân cảnh", cau: "Each photo becomes one scene of the film." },
        { tu: "storyboard", am: "/ˈstɔːribɔːd/", nghia: "bảng phân cảnh", cau: "The storyboard shows the scenes in order." },
        { tu: "timeline", am: "/ˈtaɪmlaɪn/", nghia: "dòng thời gian", cau: "The timeline shows every track in time order." },
        { tu: "track", am: "/træk/", nghia: "lớp (rãnh) phim", cau: "Background music is on the audio track." },
        { tu: "transition", am: "/trænˈzɪʃn/", nghia: "chuyển cảnh", cau: "Add a fade transition between two scenes." },
        { tu: "duration", am: "/djuˈreɪʃn/", nghia: "thời lượng", cau: "The duration of this scene is three seconds." },
        { tu: "template", am: "/ˈtemplət/", nghia: "mẫu có sẵn", cau: "Choose the Vacation template in the wizard." },
        { tu: "export", am: "/ɪkˈspɔːt/", nghia: "xuất (tệp)", cau: "Export the video as an mp4 file." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả kịch bản", en: "Describing a script" }, mau: ["The film opens with a title scene.", "Then we see five photos and one video clip."] },
          { chucNang: { vi: "Nêu thời lượng", en: "Giving durations" }, mau: ["Each photo lasts three seconds.", "The whole film is about 27 seconds long."] },
          { chucNang: { vi: "Phân biệt", en: "Distinguishing" }, mau: ["The project file is for editing, while the mp4 file is for watching.", "The storyboard is simpler than the timeline."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc lệnh Video Maker, Add Files, Use Theme Music, Next, Create, Export Video và khi đọc kết quả hai chương trình.", en: "Ss use English when they read Video Maker, Add Files, Use Theme Music, Next, Create and Export Video, and the output of the two programs." }
      },
      c4: {
        content: { vi: "Tính năng cơ bản của phần mềm làm phim; giao diện 5 thành phần; hai chế độ ngăn tiến trình (Story board, Timeline), lớp Video track, Audio track; tạo phim bằng Video Maker Wizard; lưu dự án .vpj, xuất phim .mp4.", en: "Basic features of video making software; the 5-part interface; the two timeline views (Story board, Timeline) and video and audio tracks; making a film with the Video Maker Wizard; saving a .vpj project and exporting an .mp4." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả kịch bản, nêu thời lượng, phân biệt.", en: "Use the frames in b) to describe a script, give durations and distinguish." },
        cognition: { vi: "Lên kịch bản, sắp thứ tự phân cảnh; tính thời lượng phim; ước tính dung lượng tệp theo độ dài và định dạng.", en: "Plan a script and order the scenes; calculate the film's duration; estimate the file size from length and format." },
        culture: { vi: "Phim kỉ niệm kì nghỉ hè, buổi ngoại khoá; tôn trọng bản quyền ảnh, video, nhạc tải trên mạng.", en: "Films about a summer holiday or a class trip; respecting the copyright of photos, videos and music from the Internet." }
      },
      phieu: {
        tomTat: [
          "Video making software turns photos, video clips and sound into scenes, sets each scene's duration, adds transitions and adds music, voice or subtitles.",
          "The interface has a toolbar, a media bin, a preview pane, a playhead and a timeline pane.",
          "The timeline pane has two views: Story board (scenes in order with durations) and Timeline (all tracks in time order, such as Video track 1 and Audio track 1).",
          "Save the project (.vpj) to edit later; use Export Video to make a film file such as .mp4."
        ],
        viDu: {
          de: "Make a short holiday film with the Video Maker Wizard.",
          buoc: [
            "Step 1 – Click Video Maker, choose a Full Video template (e.g. Vacation) and Select.",
            "Step 2 – Add Files (photos and a clip), Use Theme Music, edit the Intro and Outro texts, preview, Create.",
            "Step 3 – Save the project as Name.Date.vpj, then Export Video as an .mp4 file."
          ]
        },
        cau: [
          { loai: "chon", de: "Which view shows all the tracks in time order?", chon: ["Story board", "Timeline", "Media bin", "Preview"], dung: 1, dap: "B. Timeline." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["scene", "phân cảnh"], ["track", "lớp (rãnh) phim"], ["transition", "chuyển cảnh"], ["duration", "thời lượng"]], dap: "1 – phân cảnh; 2 – lớp phim; 3 – chuyển cảnh; 4 – thời lượng." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A friend can watch your .vpj file like a normal film.", dung: false }, { en: "Export Video creates a film file such as .mp4.", dung: true }, { en: "At each moment, the film plays all its tracks together.", dung: true }, { en: "Photos from the Internet can always be used freely.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "A film has an intro of 4 s, five photos of 3 s each, a 6 s clip and an outro of 4 s. How long is it?", dap: "4 + 5 × 3 + 6 + 4 = 29 seconds (transitions may make it a little shorter)." },
          { loai: "giaiThich", de: "Explain in English the difference between saving the project and exporting the video.", dap: "The project file (.vpj) keeps all the media and settings so you can edit again; exporting makes a finished film file (e.g. .mp4) that anyone can watch." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Bài 29, trang 137–142; trợ giúp chính thức VideoPad (nchsoftware.com)."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được tính năng cơ bản và các thành phần giao diện phần mềm làm phim.", en: "Names the basic features and interface parts of video making software." },
          { vi: "Tạo được đoạn phim từ ảnh, video bằng Video Maker Wizard.", en: "Makes a film from photos and video with the Video Maker Wizard." },
          { vi: "Lưu được dự án và xuất được tệp phim .mp4.", en: "Saves the project and exports an .mp4 file." }
        ],
        ngonNgu: [
          { vi: "Dùng The film opens with…, Then…, Each… lasts… để mô tả kịch bản.", en: "Uses The film opens with…, Then… and Each… lasts… to describe a script." },
          { vi: "Dùng đúng scene, storyboard, timeline, track, export.", en: "Uses scene, storyboard, timeline, track and export correctly." }
        ],
        exit: [
          { vi: "Hai chế độ của ngăn tiến trình là gì?", en: "What are the two views of the timeline pane?" },
          { vi: "Muốn gửi phim cho bạn xem, em gửi tệp nào?", en: "Which file do you send so a friend can watch your film?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: phim kì nghỉ hè", en: "Warm-up: a summer holiday film" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; phân tích các phần của một đoạn phim.", en: "Know the objectives; meet the key words; break a film into its parts." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; phim của Nam, Hình 29.1; trò ghép thẻ.", en: "Objectives; the 8-word list; Nam's film and Figure 29.1; the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), chiếu Hình 29.1 và nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), shows Figure 29.1 and asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What parts does Nam's film have?", "Phim của Nam có những phần nào?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["How does it start and end?", "Phim mở đầu và kết thúc thế nào?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["It opens with a title, then photos, then a thank-you scene.", "Mở đầu là tiêu đề, rồi ảnh, rồi cảnh cảm ơn."]] },
          ketLuan: { vi: "GV chốt: phim gồm các phân cảnh, có thời lượng, chuyển cảnh, nhạc nền.", en: "T concludes: a film has scenes with durations, transitions and music.", noi: [["Today you make your first film.", "Hôm nay em làm đoạn phim đầu tiên."]] }
        } },
      { ten: { vi: "Khám phá phần mềm làm phim", en: "Exploring video making software" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu tính năng cơ bản; nhận biết giao diện, hai chế độ ngăn tiến trình.", en: "Name the basic features; recognise the interface and the two timeline views." },
        noiDung: { vi: "Tính năng, giao diện VideoPad; Story board, Timeline, track; chương trình bảng phân cảnh; câu hỏi Hình 29.2; Đúng/Sai.", en: "Features and the VideoPad interface; Story board, Timeline and tracks; the storyboard program; the Figure 29.2 question; true/false." },
        sanPham: { vi: "Câu trả lời câu hỏi SGK; bảng phân cảnh của nhóm.", en: "Answers to the textbook question; a group storyboard." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu tính năng và giao diện (slide 7), hai chế độ (slide 8), giao chạy chương trình (slide 9), câu hỏi Hình 29.2 (slide 10).", en: "T introduces the features and interface (slide 7), the two views (slide 8), sets the program (slide 9) and asks about Figure 29.2 (slide 10).", noi: [["Find the five parts of the window.", "Tìm năm thành phần của cửa sổ."]] },
          thucHien: { vi: "HS chỉ các thành phần, chạy chương trình với kịch bản của mình.", en: "Ss point out the parts and run the program with their own script.", noi: [["How long is your film?", "Phim của em dài bao lâu?"]] },
          baoCao: { vi: "Nhóm trả lời; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups answer; the class plays true/false (slide 11).", noi: [["Each photo lasts three seconds.", "Mỗi ảnh xuất hiện ba giây."]] },
          ketLuan: { vi: "GV chốt giao diện và hai chế độ.", en: "T sums up the interface and the two views.", noi: [["Storyboard for order, timeline for tracks.", "Phân cảnh để xem thứ tự, dòng thời gian để xem các lớp."]] }
        } },
      { ten: { vi: "Thực hành tạo phim; luyện tập, vận dụng", en: "Making a film; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Chuẩn bị tư liệu, kịch bản; tạo phim bằng Video Maker Wizard; lưu và xuất phim.", en: "Prepare media and a script; make a film with the Video Maker Wizard; save and export it." },
        noiDung: { vi: "Nhiệm vụ 1, 2 (Bước 1–3); chương trình ước tính dung lượng; Bước 4–5; luyện tập, vận dụng; AI.", en: "Tasks 1 and 2 (steps 1–3); the file size program; steps 4–5; practice and application; AI." },
        sanPham: { vi: "Dự án .vpj và tệp phim .mp4 của HS; bảng nhận xét ngăn tư liệu.", en: "Each student's .vpj project and .mp4 film; the media bin table." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn Nhiệm vụ 1, Bước 1–3 (slide 12), giao chạy chương trình (slide 13), Bước 4–5 (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T guides Task 1 and steps 1–3 (slide 12), sets the program (slide 13), steps 4–5 (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Click Next after each step.", "Nháy Next sau mỗi bước."]] },
          thucHien: { vi: "HS tạo phim, lưu dự án, xuất mp4.", en: "Ss make the film, save the project and export an mp4.", noi: [["Name your project with the film name and date.", "Đặt tên dự án theo tên phim và ngày."]] },
          baoCao: { vi: "Vài HS chiếu phim và nói về kịch bản.", en: "Some Ss show their film and talk about the script.", noi: [["My film opens with a photo of our class.", "Phim của em mở đầu bằng ảnh lớp."]] },
          ketLuan: { vi: "GV chốt: dự án để sửa, mp4 để xem; lưu ý bản quyền.", en: "T concludes: the project is for editing, the mp4 for watching; mind copyright.", noi: [["Keep your project for the next lesson.", "Giữ dự án cho bài sau."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SCENES.", en: "A 6-box game; the SCENES crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SCENES.", en: "Mystery box answers; the keyword SCENES." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; phim mới với tư liệu, nhạc khác; chuẩn bị Bài 30.", en: "Key points; a new film with other media or music; preparing for Lesson 30." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 30 (slide 20).", en: "T comments and asks Ss to prepare Lesson 30 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video", en: "Topic 7. Photo editing and video making software" },
      tieu: { vi: "Bài 29. Khám phá phần mềm làm phim", en: "Lesson 29. Exploring video making software" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng", en: "Informatics 11 · Applied Informatics" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last time we made gifs from layers.", "Chào cả lớp. Bài trước ta làm ảnh gif từ các lớp."],
        ["Today we make real films from photos, clips and music.", "Hôm nay ta làm phim thật từ ảnh, đoạn video và nhạc."]
      ],
      lenh: [["Open VideoPad and your media folder.", "Mở VideoPad và thư mục tư liệu của em."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Nêu được tính năng cơ bản và giao diện của phần mềm làm phim.", en: "Name the basic features and the interface of video making software." },
          { vi: "Tạo được đoạn phim, nhập tư liệu từ ảnh và video có sẵn.", en: "Make a film by importing existing photos and videos." },
          { vi: "Lưu dự án và xuất bản phim phục vụ học tập, giải trí.", en: "Save the project and export the film for study or fun." }
        ] }
      ],
      giang: [["By the end of today, you will have your first film.", "Cuối buổi, em sẽ có đoạn phim đầu tiên."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Lên kịch bản, tạo phim, lưu dự án, xuất mp4; tôn trọng bản quyền tư liệu.", en: "Plan a script, make a film, save the project, export an mp4; respect media copyright." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết công cụ AI tạo phim, giọng đọc và dùng có trách nhiệm.", en: "Know AI tools that make films and voices, and use them responsibly." }]
          ] } }
      ],
      giang: [["A good film starts with a plan, not with software.", "Phim hay bắt đầu từ kế hoạch, không phải từ phần mềm."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["scene", "/siːn/", "phân cảnh"],
            ["storyboard", "/ˈstɔːribɔːd/", "bảng phân cảnh"],
            ["timeline", "/ˈtaɪmlaɪn/", "dòng thời gian"],
            ["track", "/træk/", "lớp (rãnh) phim"],
            ["transition", "/trænˈzɪʃn/", "chuyển cảnh"],
            ["duration", "/djuˈreɪʃn/", "thời lượng"],
            ["template", "/ˈtemplət/", "mẫu có sẵn"],
            ["export", "/ɪkˈspɔːt/", "xuất (tệp)"]
          ] } }
      ],
      tu: [["storyboard", "/ˈstɔːribɔːd/", "bảng phân cảnh"], ["duration", "/djuˈreɪʃn/", "thời lượng"]],
      giang: [["Scene sounds like seen: the c is silent.", "Scene đọc giống seen: chữ c câm."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Đoạn phim “Kì nghỉ hè đáng nhớ” của Nam", en: "Nam's film: A memorable summer holiday" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai29/tin11-h29-1.svg", w: 520, h: 150, alt: "Một vài cảnh trong đoạn phim của Nam", chu: { vi: "Hình 29.1. Một vài cảnh trong phim của Nam", en: "Figure 29.1. Some scenes from Nam's film" } }],
          [{ p: { vi: "Nam làm phim kể lại kì nghỉ hè từ ảnh và video đã chụp, quay. Em có muốn làm được như vậy không? Phim gồm những phần nào?", en: "Nam made a film about his summer holiday from his photos and videos. Would you like to make one? What parts does it have?" } },
          { ds: [
            { vi: "Đoạn mở đầu: chữ “Kì nghỉ hè đáng nhớ”.", en: "The intro: the title A memorable summer holiday." },
            { vi: "Đoạn chính: ảnh và video theo thứ tự, có thời lượng, chuyển cảnh, nhạc nền.", en: "The main part: photos and videos in order, with durations, transitions and music." },
            { vi: "Đoạn kết thúc: “Xin cảm ơn đã theo dõi Video!”.", en: "The outro: Thank you for watching!" }
          ] }]
        ] }
      ],
      giang: [["Every film you watch online was built from scenes like these.", "Mọi đoạn phim em xem trên mạng đều ghép từ những phân cảnh như thế."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["scene", "phân cảnh"],
          ["timeline", "dòng thời gian"],
          ["track", "lớp (rãnh) phim"],
          ["transition", "chuyển cảnh"],
          ["template", "mẫu có sẵn"],
          ["export", "xuất (tệp)"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Khám phá phần mềm làm phim", en: "Period 1 · 1. Exploring video making software" },
      tieu: { vi: "Tính năng cơ bản và giao diện", en: "Basic features and the interface" },
      khoi: [
        { cot: [
          [{ p: { vi: "Hầu hết phần mềm làm phim đều có thể:", en: "Most video making software can:" } },
          { ds: [
            { vi: "tạo phân cảnh từ ảnh, video clip;", en: "make scenes from photos and video clips;" },
            { vi: "đặt thời lượng cho mỗi phân cảnh;", en: "set the duration of each scene;" },
            { vi: "thiết lập hiệu ứng chuyển cảnh;", en: "add transitions;" },
            { vi: "ghép âm thanh: nhạc nền, lồng tiếng, phụ đề.", en: "add sound: background music, voice-over, subtitles." }
          ] },
          { p: { vi: "Giao diện VideoPad: **thanh công cụ**, **ngăn tư liệu**, **ngăn xem trước**, **con trỏ thời điểm**, **ngăn tiến trình**.", en: "The VideoPad interface: **toolbar**, **media bin**, **preview pane**, **playhead**, **timeline pane**." } }],
          [{ hinh: "tin11-bai29/tin11-h29-2.svg", w: 520, h: 460, alt: "Giao diện chính của VideoPad", chu: { vi: "Hình 29.2. Giao diện VideoPad (sơ đồ giản lược)", en: "Figure 29.2. The VideoPad interface (simplified)" } }]
        ] }
      ],
      giang: [["Search for video making software and you get thousands of results; the basics are the same.", "Tìm phần mềm làm phim sẽ ra hàng ngàn kết quả; các tính năng cơ bản đều giống nhau."]],
      hoiGV: [["Where do your photos go when you import them?", "Ảnh nhập vào nằm ở đâu?", "Trong ngăn tư liệu (media bin)."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Ngăn tiến trình", en: "Period 1 · The timeline pane" },
      tieu: { vi: "Hai chế độ: Phân cảnh và Dòng thời gian", en: "Two views: Story board and Timeline" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Chế độ", en: "View" }, { vi: "Hiển thị", en: "Shows" }],
            hang: [
              [{ vi: "Phân cảnh (Story board)", en: "Story board" }, { vi: "chuỗi phân cảnh, thời lượng dưới mỗi cảnh, nút X đặt chuyển cảnh", en: "the scenes in order, a duration under each, an X button for transitions" }],
              [{ vi: "Dòng thời gian (Timeline)", en: "Timeline" }, { vi: "mọi thành phần dưới dạng lớp (track) theo thời gian", en: "every part as tracks in time order" }]
            ] } },
          { ds: [
            { vi: "**Video track 1:** ảnh và video clip.", en: "**Video track 1:** photos and video clips." },
            { vi: "**Audio track 1:** nhạc nền.", en: "**Audio track 1:** background music." },
            { vi: "Tại mỗi thời điểm, phim thể hiện **đồng thời** các lớp.", en: "At each moment, the film plays all the tracks **together**." }
          ] }],
          [{ hinh: "tin11-bai29/tin11-h29-3.svg", w: 520, h: 250, alt: "Ngăn tiến trình chế độ Dòng thời gian", chu: { vi: "Hình 29.3. Chế độ Dòng thời gian", en: "Figure 29.3. The Timeline view" } },
          { p: { vi: "Giống lớp ảnh trong GIMP, nhưng các track nằm theo thời gian chứ không chồng lên nhau đứng yên.", en: "Like GIMP layers, but tracks run along time instead of sitting still on top of each other." } }]
        ] }
      ],
      giang: [["Storyboard is like a comic strip; timeline is like a music score.", "Bảng phân cảnh giống truyện tranh; dòng thời gian giống bản nhạc."]],
      lenh: [["Switch between Story board and Timeline in VideoPad.", "Chuyển qua lại giữa Story board và Timeline trong VideoPad."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: dựng bảng phân cảnh và dòng thời gian (Python)", en: "Hands-on: building a storyboard and a timeline (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ các phân cảnh cách nhau dấu chấm phẩy, mỗi cảnh là tên rồi số giây (tên viết không dấu).", en: "Type the scenes separated by semicolons, each as a name and then seconds (names without accents)." },
          { vi: "Chương trình in thời lượng kiểu VideoPad (0:00:03.000), thời điểm bắt đầu và dòng thời gian, mỗi kí tự là 1 giây.", en: "The program prints durations like VideoPad (0:00:03.000), start times and a timeline where each character is 1 second." }
        ] },
        { py: "def dong_ho(s):\n    return \"%d:%02d:%02d.%03d\" % (s // 3600, s // 60 % 60, s % 60, 0)\n\ncanh = []\nfor phan in input(\"Scenes (name seconds; ...): \").split(\";\"):\n    t = phan.split()\n    if len(t) >= 2 and t[-1].isdigit() and int(t[-1]) > 0:\n        canh.append((\" \".join(t[:-1]), int(t[-1])))\n    elif phan.strip():\n        print(\"Skipped:\", phan.strip())\nif not canh:\n    print(\"Type e.g. Intro 4; Anh 1 3; Outro 4\")\nelse:\n    bat_dau = 0\n    video = \"\"\n    for i, (ten, s) in enumerate(canh):\n        print(f\"{ten:<10} starts {dong_ho(bat_dau)}  lasts {dong_ho(s)}\")\n        video += (str(i + 1) * s)[:s]\n        bat_dau += s\n    print(\"Total:\", dong_ho(bat_dau))\n    if bat_dau <= 60:\n        print(\"Video track 1 |\" + video + \"|\")\n        print(\"Audio track 1 |\" + \"~\" * bat_dau + \"|\")\n    else:\n        print(\"(Timeline drawing only for films up to 60 s)\")", vao: "Intro 4; Anh 1 3; Anh 2 3; Anh 3 3; Anh 4 3; Anh 5 3; Video 1 6; Outro 4" },
        { hoi: { cau: { vi: "Thêm cảnh Anh 6 3 trước Outro. Phim dài bao lâu?", en: "Add a scene Anh 6 3 before Outro. How long is the film?" }, chon: [{ vi: "29 giây", en: "29 seconds" }, { vi: "32 giây", en: "32 seconds" }, { vi: "35 giây", en: "35 seconds" }], dung: 1, giai: { vi: "29 + 3 = 32 giây (hiệu ứng chuyển cảnh có thể làm phim ngắn hơn một chút).", en: "29 + 3 = 32 seconds (transitions may make it slightly shorter)." } } }
      ],
      giang: [["Each digit on the video track is one second of that scene.", "Mỗi chữ số trên lớp video là một giây của cảnh đó."]],
      lenh: [["Type your own script: an intro, your photos, a clip, an outro.", "Gõ kịch bản của em: mở đầu, các ảnh, một clip, kết thúc."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Câu hỏi", en: "Period 1 · Question" },
      tieu: { vi: "Đọc giao diện phim của Nam", en: "Reading Nam's project window" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Các phân cảnh ứng với ảnh nào? → Ảnh 1.png … Ảnh 5.png trong ngăn tư liệu (Images) là các cảnh trên Video Track 1, giữa cảnh mở đầu và kết thúc.", en: "Which photos are the scenes? → Anh 1.png … Anh 5.png in the media bin (Images) are the scenes on Video Track 1, between the intro and the outro." },
            { vi: "Thời lượng mỗi cảnh? → Con số dưới cảnh, ví dụ 0:00:03.000 là 3 giây.", en: "Each scene's duration? → The number under it; 0:00:03.000 means 3 seconds." },
            { vi: "Thời lượng cả phim? → Đọc ở mốc cuối thanh thời gian: khoảng 27 giây (0:00:27.0).", en: "The whole film? → Read the end of the time bar: about 27 seconds (0:00:27.0)." }
          ] }],
          [{ hinh: "tin11-bai29/tin11-h29-2.svg", w: 520, h: 460, alt: "Giao diện VideoPad với phim của Nam", chu: { vi: "Hình 29.2 (xem lại)", en: "Figure 29.2 (again)" } },
          { hoi: { cau: { vi: "0:00:03.000 nghĩa là gì?", en: "What does 0:00:03.000 mean?" }, chon: [{ vi: "3 phút", en: "3 minutes" }, { vi: "3 giây", en: "3 seconds" }, { vi: "3 mili-giây", en: "3 milliseconds" }], dung: 1, giai: { vi: "Giờ:phút:giây.mili-giây.", en: "Hours:minutes:seconds.milliseconds." } } }]
        ] }
      ],
      giang: [["Read the time code from left to right: hours, minutes, seconds, milliseconds.", "Đọc mã thời gian từ trái sang: giờ, phút, giây, mili-giây."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Chế độ Timeline hiển thị các lớp theo trình tự thời gian.", en: "The Timeline view shows the tracks in time order.", dung: true },
          { vi: "Audio track 1 chứa các ảnh của phim.", en: "Audio track 1 holds the photos of the film.", dung: false, giai: { vi: "Chứa âm thanh, nhạc nền.", en: "It holds sound and music." } },
          { vi: "Nút X giữa hai phân cảnh dùng để đặt chuyển cảnh.", en: "The X button between two scenes sets a transition.", dung: true },
          { vi: "Tại mỗi thời điểm, phim chỉ thể hiện một lớp.", en: "At each moment, the film plays only one track.", dung: false, giai: { vi: "Thể hiện đồng thời các lớp.", en: "It plays all the tracks together." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Thực hành · Nhiệm vụ 1, 2", en: "Period 2 · 2. Hands-on · Tasks 1 and 2" },
      tieu: { vi: "Chuẩn bị tư liệu và tạo phim theo mẫu", en: "Preparing media and making a film from a template" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Nhiệm vụ 1:** khoảng 5 ảnh, 1 video clip (lưu ý bản quyền); kịch bản và thứ tự; đặt tên Ảnh 1, Ảnh 2…, Video 1.", en: "**Task 1:** about 5 photos and 1 clip (mind copyright); a script and an order; names Anh 1, Anh 2…, Video 1." } },
          { p: { vi: "**Nhiệm vụ 2:**", en: "**Task 2:**" } },
          { so: [
            { vi: "Mở VideoPad; nháy **Video Maker** (hoặc Menu → Tools → Video Maker Wizard; SGK: Video Wizard).", en: "Open VideoPad; click **Video Maker** (or Menu → Tools → Video Maker Wizard; the textbook says Video Wizard)." },
            { vi: "Chọn mẫu nhóm **Full Video**, ví dụ Vacation → **Select**.", en: "Choose a **Full Video** template, e.g. Vacation → **Select**." },
            { vi: "**Add Content → Add Files**, chọn ảnh, video → Open → Next.", en: "**Add Content → Add Files**, choose the photos and clip → Open → Next." },
            { vi: "Nhạc: **Use Theme Music** → Next.", en: "Music: **Use Theme Music** → Next." },
            { vi: "Sửa đoạn **Intro** (ảnh, 2 dòng chữ, màu, phông), rồi **Outro**; xem trước.", en: "Edit the **Intro** (photo, 2 lines of text, colour, font), then the **Outro**; preview." }
          ] }],
          [{ hinh: "tin11-bai29/tin11-h29-4.svg", w: 520, h: 400, alt: "Chọn mẫu video có sẵn", chu: { vi: "Hình 29.4. Chọn mẫu", en: "Figure 29.4. Choosing a template" } },
          { hinh: "tin11-bai29/tin11-h29-5.svg", w: 520, h: 334, alt: "Hộp thoại Add Content", chu: { vi: "Hình 29.5. Add Content", en: "Figure 29.5. Add Content" } },
          { bang: {
            dau: [{ vi: "Lựa chọn nhạc", en: "Music option" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["Use Theme Music", { vi: "nhạc đi kèm mẫu", en: "the template's music" }],
              ["No Music", { vi: "không nhạc", en: "no music" }],
              ["Load My Own Music", { vi: "nhạc của em", en: "your own music" }],
              ["Load From Stock Library", { vi: "thư viện phần mềm", en: "the software's library" }]
            ] } }]
        ] }
      ],
      giang: [["The wizard is the fastest way: pick, add, next, next, create.", "Trình tạo theo mẫu là cách nhanh nhất: chọn, thêm, tiếp, tiếp, tạo."]],
      lenh: [["Do Task 2 up to the preview.", "Làm Nhiệm vụ 2 đến bước xem trước."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: ước tính dung lượng tệp phim (Python)", en: "Hands-on: estimating a film's file size (Python)" },
      khoi: [
        { so: [
          { vi: "Khi xuất phim, dòng Estimated File Size cho biết dung lượng ước tính: phụ thuộc **độ dài phim** và **định dạng**.", en: "When exporting, Estimated File Size gives a rough size: it depends on the **film's length** and the **format**." },
          { vi: "Gõ số giây và chất lượng (1080, 720 hoặc 480). Tốc độ bit chỉ là số minh hoạ, không phải số của VideoPad.", en: "Type the seconds and the quality (1080, 720 or 480). The bit rates are only illustrative, not VideoPad's numbers." }
        ] },
        { py: "toc_do = {\"1080\": 8000, \"720\": 5000, \"480\": 2500}\nam_thanh = 192\np = input(\"Seconds and quality (1080/720/480): \").split()\nif len(p) != 2 or not p[0].isdigit() or p[1] not in toc_do:\n    print(\"Type e.g. 29 720\")\nelse:\n    giay, cl = int(p[0]), p[1]\n    kbps = toc_do[cl] + am_thanh\n    mb = kbps * giay / 8 / 1000\n    print(f\"Video {toc_do[cl]} kbps + audio {am_thanh} kbps = {kbps} kbps\")\n    print(f\"{giay} s x {kbps} kbps / 8 = about {mb:.1f} MB\")\n    if mb > 25:\n        print(\"Too big for many email attachments: use a lower quality or share a link.\")", vao: "29 720" },
        { hoi: { cau: { vi: "Phim dài gấp đôi, cùng chất lượng, dung lượng thế nào?", en: "A film twice as long at the same quality: what happens to the size?" }, chon: [{ vi: "Không đổi", en: "Stays the same" }, { vi: "Gấp đôi", en: "Doubles" }, { vi: "Gấp bốn", en: "Four times" }], dung: 1, giai: { vi: "Dung lượng tỉ lệ thuận với độ dài.", en: "Size is proportional to length." } } }
      ],
      giang: [["Kilobits per second, divided by 8, gives kilobytes.", "Kilobit mỗi giây chia 8 được kilobyte."]],
      lenh: [["Try 120 1080 and 120 480.", "Thử 120 1080 và 120 480."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 2 (tiếp)", en: "Period 2 · Task 2 (continued)" },
      tieu: { vi: "Tạo, lưu dự án và xuất bản phim", en: "Creating, saving and exporting the film" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Xem trước (Hình 29.8); mũi tên ← để quay lại sửa; nháy **Create**.", en: "Preview (Figure 29.8); the ← arrow goes back to fix things; click **Create**." },
            { vi: "Lưu dự án: **Tên phim.Ngày tạo.vpj** (sửa tiếp ở bài sau).", en: "Save the project: **FilmName.Date.vpj** (to edit next lesson)." },
            { vi: "**Export Video**: Export File Name, Save to Folder, File Format (.mp4) → **Create**.", en: "**Export Video**: Export File Name, Save to Folder, File Format (.mp4) → **Create**." }
          ] },
          { bang: {
            dau: [{ vi: "Tệp", en: "File" }, { vi: "Dùng để", en: "Used for" }],
            hang: [[".vpj", { vi: "sửa tiếp trong VideoPad", en: "editing again in VideoPad" }], [".mp4", { vi: "xem, gửi, đăng lên mạng", en: "watching, sending, posting" }]]
          } }],
          [{ hinh: "tin11-bai29/tin11-h29-8.svg", w: 520, h: 352, alt: "Xem lại đoạn phim vừa tạo", chu: { vi: "Hình 29.8. Xem lại phim (vẽ thêm nút Create)", en: "Figure 29.8. Previewing the film (Create button added)" } },
          { hinh: "tin11-bai29/tin11-h29-9.svg", w: 520, h: 470, alt: "Các lựa chọn xuất bản video", chu: { vi: "Hình 29.9. Lựa chọn xuất bản", en: "Figure 29.9. Export options" } },
          { ds: [
            { vi: "Lỗi: gửi tệp .vpj cho bạn: bạn không xem được như phim.", en: "Mistake: sending the .vpj file: your friend cannot watch it as a film." },
            { vi: "Giống GIMP: xcf để sửa, Export ra png, jpg để dùng (Bài 25).", en: "Like GIMP: xcf for editing, Export to png or jpg for use (Lesson 25)." }
          ] }]
        ] }
      ],
      giang: [["Congratulations on your first film!", "Chúc mừng em hoàn thành đoạn phim đầu tiên!"]],
      lenh: [["Save your project and export an mp4.", "Lưu dự án và xuất tệp mp4."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Khám phá ngăn tư liệu và làm phim mới", en: "Exploring the media bin and making a new film" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** mở dự án, lần lượt xem các trang của ngăn tư liệu:", en: "**Practice:** open your project and look at each media bin page:" } },
          { bang: {
            dau: [{ vi: "Trang", en: "Page" }, { vi: "Chứa", en: "Holds" }],
            hang: [
              ["Sequences", { vi: "3 chuỗi: mở đầu, chính, kết thúc", en: "3 sequences: intro, main, outro" }],
              ["Video Files", { vi: "các video clip", en: "the video clips" }],
              ["Audio Files", { vi: "nhạc nền, âm thanh", en: "music and sound" }],
              ["Images", { vi: "các ảnh", en: "the photos" }]
            ] } }],
          [{ p: { vi: "**Vận dụng:** làm phim mới với ảnh, video khác (ví dụ buổi ngoại khoá của lớp) hoặc nhạc khác.", en: "**Application:** make a new film with other photos and videos (e.g. a class trip) or other music." } },
          { ds: [
            { vi: "Bước 3.2 chọn **Load My Own Music → + Add Music…** hoặc **Load From Stock Library**.", en: "In step 3.2 choose **Load My Own Music → + Add Music…** or **Load From Stock Library**." },
            { vi: "Nhạc tải trên mạng: chọn nhạc được phép dùng, ghi nguồn.", en: "Music from the Internet: choose music you are allowed to use and credit it." },
            { vi: "Lưu .vpj, xuất bằng Export Video.", en: "Save the .vpj and export with Export Video." }
          ] }]
        ] }
      ],
      giang: [["Describe your new film in English: The film opens with…", "Mô tả phim mới bằng tiếng Anh: The film opens with…"]],
      hoiGV: [["Why does Sequences show three items?", "Vì sao trang Sequences có ba mục?", "Vì mẫu nhóm Full Video có ba đoạn: mở đầu, chính, kết thúc."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI làm phim và giọng đọc", en: "AI film making and voices" },
      khoi: [
        { ds: [
          { vi: "Nhiều ứng dụng AI tự ghép ảnh thành phim, tự chọn nhạc, tạo phụ đề hay giọng đọc từ văn bản.", en: "Many AI apps join photos into films, pick music, make subtitles or read text aloud." },
          { vi: "Kiểm tra phụ đề tự động: có thể sai tên riêng, sai dấu tiếng Việt.", en: "Check automatic subtitles: they can get names and Vietnamese accents wrong." },
          { vi: "Không dùng AI giả giọng, giả mặt người thật khi chưa được đồng ý.", en: "Never fake a real person's voice or face without permission." }
        ] },
        { hoi: { cau: { vi: "Nhóm em dùng AI tạo giọng đọc giống hệt thầy hiệu trưởng cho phim của lớp. Nên làm gì?", en: "Your group uses AI to make a voice just like the principal's for a class film. What should you do?" }, chon: [{ vi: "Dùng luôn cho vui", en: "Use it for fun" }, { vi: "Không dùng nếu chưa được thầy đồng ý; chọn giọng đọc trung tính", en: "Not without permission; choose a neutral voice" }, { vi: "Dùng nhưng không nói với ai", en: "Use it but tell no one" }], dung: 1, giai: { vi: "Giọng nói, khuôn mặt là thông tin cá nhân cần được tôn trọng.", en: "Voices and faces are personal and deserve respect." } } }
      ],
      giang: [["AI can help, but you are the director.", "AI hỗ trợ được, nhưng em mới là đạo diễn."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể 5 thành phần giao diện phần mềm làm phim.", en: "Name the 5 parts of the interface." }, dap: { vi: "Thanh công cụ, ngăn tư liệu, ngăn xem trước, con trỏ thời điểm, ngăn tiến trình.", en: "Toolbar, media bin, preview pane, playhead, timeline pane." } },
          { cau: { vi: "Tệp dự án VideoPad có đuôi gì?", en: "What is the extension of a VideoPad project?" }, chon: [{ vi: ".mp4", en: ".mp4" }, { vi: ".vpj", en: ".vpj" }, { vi: ".xcf", en: ".xcf" }], dung: 1, dap: { vi: ".vpj.", en: ".vpj." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Dung lượng phim ước tính phụ thuộc vào gì?", en: "What does the estimated file size depend on?" }, dap: { vi: "Độ dài phim và định dạng tệp.", en: "The film's length and the file format." } },
          { cau: { vi: "Lệnh tạo phim nhanh theo mẫu?", en: "Which feature makes a film quickly from a template?" }, dap: { vi: "Video Maker Wizard (SGK: Video Wizard).", en: "Video Maker Wizard (the textbook says Video Wizard)." } },
          { cau: { vi: "Lựa chọn dùng nhạc của mẫu?", en: "Which option uses the template's music?" }, dap: { vi: "Use Theme Music.", en: "Use Theme Music." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SCENES", hang: [
          { dap: "SEQUENCES", vt: 0, goiY: { vi: "Trang của ngăn tư liệu chứa 3 chuỗi phân cảnh.", en: "The media bin page with 3 sequences." } },
          { dap: "CREATE", vt: 0, goiY: { vi: "Nút kết thúc tạo phim và tạo tệp khi xuất.", en: "The button that finishes the film and makes the file when exporting." } },
          { dap: "EXPORT", vt: 0, goiY: { vi: "… Video: xuất bản phim.", en: "… Video: makes the film file." } },
          { dap: "INTRO", vt: 1, goiY: { vi: "Đoạn phim mở đầu.", en: "The opening part of the film." } },
          { dap: "VIDEOPAD", vt: 3, goiY: { vi: "Phần mềm làm phim dùng trong SGK.", en: "The video software used in the textbook." } },
          { dap: "IMAGES", vt: 5, goiY: { vi: "Trang của ngăn tư liệu chứa các ảnh.", en: "The media bin page with the photos." } }
        ], loiKet: { vi: "SCENES – các phân cảnh ghép lại thành đoạn phim.", en: "SCENES – joined together, they make a film." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Phần mềm làm phim sắp xếp ảnh, video, âm thanh theo trình tự, thời lượng thành chuỗi phân cảnh.", en: "Video software arranges photos, videos and sound in order and with durations as a chain of scenes." },
          { vi: "Ngăn tiến trình: Story board (thứ tự cảnh) và Timeline (các track theo thời gian).", en: "The timeline pane: Story board (scene order) and Timeline (tracks over time)." },
          { vi: "Lưu .vpj để sửa; Export Video ra .mp4 để xem; lưu ý bản quyền tư liệu.", en: "Save .vpj to edit; Export Video to .mp4 to watch; mind media copyright." }
        ] },
        { so: [
          { vi: "Làm một phim mới với tư liệu hoặc nhạc khác.", en: "Make a new film with other media or music." },
          { vi: "Hoàn thành Worksheet 29; giữ tệp dự án.", en: "Finish Worksheet 29; keep your project file." },
          { vi: "Chuẩn bị Bài 30. Biên tập phim.", en: "Prepare for Lesson 30. Video editing." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 30. Biên tập phim.", en: "See you in Lesson 30. Video editing." } }],
      giang: [["Thank you, everyone. Next time we edit our films to make them better.", "Cảm ơn cả lớp. Lần sau ta biên tập phim cho hay hơn."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What parts does Nam's film have?", "Phim của Nam gồm những phần nào?", "An intro, the main part and an outro."]]}, "7": {"t": [["scene", "/siːn/", "cảnh"], ["transition", "/trænˈzɪʃn/", "hiệu ứng chuyển cảnh"]]}, "8": {"t": [["timeline", "/ˈtaɪmlaɪn/", "dòng thời gian"], ["storyboard", "/ˈstɔːribɔːd/", "bảng phân cảnh"]], "g": [["Story board shows the order; Timeline shows the time.", "Story board cho thấy thứ tự; Timeline cho thấy thời gian."]]}, "9": {"l": [["Type your scenes and their seconds.", "Gõ các cảnh và số giây của từng cảnh."]]}, "11": {"l": [["Write T or F on your mini whiteboard.", "Viết T hoặc F lên bảng con."]]}, "12": {"q": [["Can we use any music we find online?", "Có được dùng bất kì bản nhạc nào tìm trên mạng không?", "No, we must respect copyright and use free or permitted music."]], "t": [["copyright", "/ˈkɒpiraɪt/", "bản quyền"]]}, "14": {"l": [["Save the project before you export.", "Lưu dự án trước khi xuất phim."]], "t": [["project", "/ˈprɒdʒekt/", "dự án"]]}, "16": {"m": "Cho HS xem một đoạn phụ đề tự động sai, tìm lỗi và sửa bằng tiếng Anh."}, "19": {"l": [["Keep your project file for the next lesson.", "Giữ tệp dự án cho bài sau."]], "m": "Gọi 2–3 HS kể tên năm phần giao diện bằng tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
