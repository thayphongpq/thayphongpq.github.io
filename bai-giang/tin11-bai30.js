/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng)
   Bài 30. Biên tập phim · 2 tiết (90 phút) · Chủ đề 7
   Nguồn: SGK Tin học 11 trang 143–147 (qua trang tóm tắt tin-hoc/tin11-bai30.html, có ghi chú chỗ SGK khác VideoPad bản mới:
   Add Subtitle, Show/Hide, Auto Generate, tệp SRT). Chưa đối chiếu với tệp PowerPoint Bài 30 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11); hình là sơ đồ giản lược do trang web vẽ.
   Thầy kiểm tra giúp: HS cần mang dự án .vpj của Bài 29; bài hát dùng ở phần vận dụng phải được phép sử dụng; slide 3 chưa ghi mã năng lực số và AI theo PPCT;
   slide 16 (phụ đề tự động bằng AI) là mở rộng.
   Hai chương trình Python tự viết: tạo tệp phụ đề dạng SRT và kiểm tra tốc độ đọc (ngưỡng 15 kí tự mỗi giây là tham khảo); bảng âm lượng khi Fade Out (giảm đều, minh hoạ).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai30/. */
window.BAI_GIANG = {
  ma: "tin11-bai30",
  tieuDe: { vi: "Bài 30. Biên tập phim", en: "Lesson 30. Video editing" },
  tomTat: "../tin-hoc/tin11-bai30.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy cài VideoPad (bản phi thương mại); dự án phim mẫu .vpj; vài ảnh và bản nhạc được phép dùng; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with VideoPad (non-commercial version); a sample .vpj project; some photos and music that may be used; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 30 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 30 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Dự án phim .vpj đã làm ở Bài 29, một ảnh mới để thay.", en: "The .vpj project from Lesson 29 and a new photo to swap in." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của VideoPad và một phần Worksheet 30. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS viết phụ đề tiếng Anh cho phim. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, VideoPad's English interface and part of Worksheet 30. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss write English subtitles for their film. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 30 và giao diện VideoPad; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "edit", am: "/ˈedɪt/", nghia: "biên tập, chỉnh sửa", cau: "Edit your film to make it more interesting." },
        { tu: "replace", am: "/rɪˈpleɪs/", nghia: "thay thế", cau: "Replace photo 5 with a new photo." },
        { tu: "subtitle", am: "/ˈsʌbtaɪtl/", nghia: "phụ đề", cau: "Add a subtitle under the beach scene." },
        { tu: "fade out", am: "/feɪd aʊt/", nghia: "nhỏ dần, mờ dần", cau: "The music fades out in the last two seconds." },
        { tu: "volume", am: "/ˈvɒljuːm/", nghia: "âm lượng", cau: "Lower the volume of the background music." },
        { tu: "rotate", am: "/rəʊˈteɪt/", nghia: "xoay", cau: "Rotate the clip if it was filmed sideways." },
        { tu: "apply", am: "/əˈplaɪ/", nghia: "áp dụng", cau: "Click Apply to save the subtitles." },
        { tu: "drag", am: "/dræɡ/", nghia: "kéo thả", cau: "Drag the end of the scene to make it longer." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Đề nghị chỉnh sửa", en: "Suggesting edits" }, mau: ["This scene is too short to read the subtitle.", "We should replace this blurry photo."] },
          { chucNang: { vi: "Nêu thời điểm", en: "Giving times" }, mau: ["The clip appears at second 10.", "The subtitle shows from second 12 to second 18."] },
          { chucNang: { vi: "Nêu lí do", en: "Giving reasons" }, mau: ["The music fades out so the film ends gently.", "A transition makes the change smoother."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc lệnh Replace File, Fade Out, From the end of the clip, Duration, Storyboard, Timeline, Subtitles, Add, Apply và khi đọc kết quả hai chương trình.", en: "Ss use English when they read Replace File, Fade Out, From the end of the clip, Duration, Storyboard, Timeline, Subtitles, Add and Apply, and the output of the two programs." }
      },
      c4: {
        content: { vi: "Năm công cụ biên tập: chỉnh sửa hình ảnh, âm thanh, hiệu ứng chuyển cảnh, căn chỉnh thời gian, tạo phụ đề; thực hành Replace File, Fade Out, chuyển cảnh, ô Duration, Subtitles.", en: "Five editing tools: editing images and sound, transitions, timing and subtitles; practising Replace File, Fade Out, transitions, the Duration box and Subtitles." },
        communication: { vi: "Dùng mẫu câu ở mục b để đề nghị chỉnh sửa, nêu thời điểm, nêu lí do.", en: "Use the frames in b) to suggest edits, give times and give reasons." },
        cognition: { vi: "Chọn công cụ theo yêu cầu kịch bản; khớp thời lượng phân cảnh với phụ đề; kiểm tra tốc độ đọc.", en: "Choose tools for a script requirement; match scene durations with subtitles; check reading speed." },
        culture: { vi: "Phim kỉ niệm Nha Trang, kì nghỉ hè; phụ đề giúp người khiếm thính và người nước ngoài theo dõi; dùng nhạc đúng bản quyền.", en: "Holiday films such as a trip to Nha Trang; subtitles help deaf viewers and foreigners follow; using music legally." }
      },
      phieu: {
        tomTat: [
          "Video software offers five basic editing tools: editing images, editing sound, transitions, timing and subtitles.",
          "Right-click a photo in the media bin for commands such as Replace File; the scene that uses it changes too.",
          "In Timeline view, right-click the audio, choose Fade Out, From the end of the clip, and set the duration; transitions and the Duration box are in Storyboard view.",
          "Sequence, Subtitles: place the cursor, type the text, set the start and end times, Add, then Apply."
        ],
        viDu: {
          de: "Make the music fade out in the last 2 seconds of the film.",
          buoc: [
            "Step 1 – Switch the timeline pane from Storyboard to Timeline.",
            "Step 2 – Right-click the music on Audio track 1 and choose Fade Out.",
            "Step 3 – Choose From the end of the clip, type 2 in Duration (seconds) and click OK."
          ]
        },
        cau: [
          { loai: "chon", de: "A clip appears at second 10 and a caption shows from second 12 to 18. Which tools are needed?", chon: ["Sound and subtitles", "Subtitles and timing", "Sound and timing", "All three"], dung: 1, dap: "B. Subtitles and timing; nothing is asked about sound." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["subtitle", "phụ đề"], ["fade out", "nhỏ dần"], ["replace", "thay thế"], ["volume", "âm lượng"]], dap: "1 – phụ đề; 2 – nhỏ dần; 3 – thay thế; 4 – âm lượng." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Fade Out is set in Storyboard view.", dung: false }, { en: "After Replace File, the scene uses the new photo.", dung: true }, { en: "Without Add, a typed subtitle is not added to the list.", dung: true }, { en: "Transitions are set by right-clicking the music.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "A subtitle has 60 characters. At about 15 characters per second, how long should it stay on screen?", dap: "60 / 15 = 4 seconds at least." },
          { loai: "giaiThich", de: "Explain in English why music should fade out at the end of a film.", dap: "If loud music stops suddenly when the film ends, it feels abrupt; fading out makes the ending gentle and professional." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Bài 30, trang 143–147; trợ giúp chính thức VideoPad (nchsoftware.com)."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được năm công cụ biên tập và chọn đúng công cụ theo yêu cầu.", en: "Names the five editing tools and chooses the right one for a requirement." },
          { vi: "Thay ảnh, cho nhạc nhỏ dần, thêm chuyển cảnh, chỉnh thời lượng.", en: "Replaces a photo, fades out music, adds transitions and sets durations." },
          { vi: "Tạo được phụ đề khớp với phân cảnh.", en: "Makes subtitles that match the scenes." }
        ],
        ngonNgu: [
          { vi: "Dùng appears at second…, shows from… to… để nêu thời điểm.", en: "Uses appears at second… and shows from… to… to give times." },
          { vi: "Dùng đúng subtitle, fade out, replace, apply.", en: "Uses subtitle, fade out, replace and apply correctly." }
        ],
        exit: [
          { vi: "Fade Out được đặt ở chế độ nào của ngăn tiến trình?", en: "In which view of the timeline pane do you set Fade Out?" },
          { vi: "Hai nút nào cần nhấn khi tạo phụ đề?", en: "Which two buttons must you click when making subtitles?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: phim của em đã hay chưa?", en: "Warm-up: is your film good enough?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra điểm cần sửa trong phim Bài 29.", en: "Know the objectives; meet the key words; spot what to improve in the Lesson 29 film." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động, nhắc lại Bài 29; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question and a review of Lesson 29; the matching game." },
        sanPham: { vi: "Danh sách điểm cần sửa; kết quả ghép thẻ.", en: "A list of things to improve; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Are you happy with your film?", "Em có hài lòng với phim của mình không?"]] },
          thucHien: { vi: "Nhóm xem lại phim, ghi điểm cần sửa; chơi ghép thẻ.", en: "Groups watch their films again and list what to fix; they play the matching game.", noi: [["What would you change?", "Em muốn sửa gì?"]] },
          baoCao: { vi: "Nhóm nêu điểm cần sửa.", en: "Groups share what to fix.", noi: [["The music stops suddenly.", "Nhạc dừng đột ngột."]] },
          ketLuan: { vi: "GV chốt: cần công cụ biên tập.", en: "T concludes: we need editing tools.", noi: [["Today: five editing tools.", "Hôm nay: năm công cụ biên tập."]] }
        } },
      { ten: { vi: "Các công cụ biên tập phim", en: "Video editing tools" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Biết năm công cụ biên tập và nơi dùng chúng; chọn công cụ theo yêu cầu.", en: "Know the five editing tools and where to use them; choose tools for a requirement." },
        noiDung: { vi: "Năm công cụ; bảng nơi làm; chương trình phụ đề SRT; câu hỏi Nha Trang; Đúng/Sai.", en: "The five tools; where each is done; the SRT subtitle program; the Nha Trang question; true/false." },
        sanPham: { vi: "Câu trả lời câu hỏi SGK; tệp phụ đề mẫu.", en: "The answer to the textbook question; a sample subtitle file." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu năm công cụ (slide 7), nơi dùng trong VideoPad (slide 8), giao chạy chương trình (slide 9), câu hỏi (slide 10).", en: "T introduces the five tools (slide 7), where they are in VideoPad (slide 8), sets the program (slide 9) and asks the question (slide 10).", noi: [["Which tool do you need here?", "Ở đây cần công cụ nào?"]] },
          thucHien: { vi: "HS chạy chương trình, sửa phụ đề cho dễ đọc; trả lời câu hỏi.", en: "Ss run the program, fix the subtitles so they are easy to read, and answer the question.", noi: [["Is this subtitle too fast to read?", "Phụ đề này có nhanh quá không?"]] },
          baoCao: { vi: "Nhóm trả lời; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups answer; the class plays true/false (slide 11).", noi: [["We need timing and subtitles.", "Cần căn thời gian và phụ đề."]] },
          ketLuan: { vi: "GV chốt năm công cụ và đáp án C.", en: "T sums up the five tools and answer C.", noi: [["No sound is mentioned, so no sound tool.", "Không nhắc âm thanh nên không cần công cụ âm thanh."]] }
        } },
      { ten: { vi: "Thực hành biên tập; luyện tập, vận dụng", en: "Editing practice; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Thay ảnh, cho nhạc nhỏ dần, thêm chuyển cảnh, chỉnh thời lượng, tạo phụ đề cho phim của mình.", en: "Replace a photo, fade out music, add transitions, set durations and add subtitles to your own film." },
        noiDung: { vi: "Nhiệm vụ 1–3; chương trình Fade Out; Nhiệm vụ 4–5; luyện tập, vận dụng; AI.", en: "Tasks 1–3; the Fade Out program; Tasks 4–5; practice and application; AI." },
        sanPham: { vi: "Dự án phim đã biên tập, tệp mp4 mới.", en: "The edited project and a new mp4." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn Nhiệm vụ 1–3 (slide 12), giao chạy chương trình (slide 13), Nhiệm vụ 4–5 (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T guides Tasks 1–3 (slide 12), sets the program (slide 13), Tasks 4–5 (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Save under a new name first.", "Lưu với tên mới trước."]] },
          thucHien: { vi: "HS biên tập phim, xem lại sau mỗi bước.", en: "Ss edit their films and preview after each step.", noi: [["Press Play to check.", "Nhấn Play để kiểm tra."]] },
          baoCao: { vi: "Vài HS chiếu phim trước – sau.", en: "Some Ss show their films before and after.", noi: [["I added subtitles and a cross fade.", "Em thêm phụ đề và chuyển cảnh mờ dần."]] },
          ketLuan: { vi: "GV chốt lỗi thường gặp: quên Add, Apply; Fade Out ở Storyboard.", en: "T sums up common mistakes: forgetting Add or Apply; looking for Fade Out in Storyboard.", noi: [["Add, then Apply.", "Add rồi mới Apply."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ TIMING.", en: "A 6-box game; the TIMING crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá TIMING.", en: "Mystery box answers; the keyword TIMING." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; hoàn thiện phim; chuẩn bị Bài 31.", en: "Key points; finishing the film; preparing for Lesson 31." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 31 (slide 20).", en: "T comments and asks Ss to prepare Lesson 31 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video", en: "Topic 7. Photo editing and video making software" },
      tieu: { vi: "Bài 30. Biên tập phim", en: "Lesson 30. Video editing" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng", en: "Informatics 11 · Applied Informatics" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last time you made your first film.", "Chào cả lớp. Bài trước em đã làm đoạn phim đầu tiên."],
        ["Today we edit it to make it better.", "Hôm nay ta biên tập cho phim hay hơn."]
      ],
      lenh: [["Open VideoPad and your Lesson 29 project.", "Mở VideoPad và dự án của Bài 29."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Chỉnh sửa hình ảnh, âm thanh trong phim.", en: "Edit the images and sound of a film." },
          { vi: "Tạo hiệu ứng chuyển cảnh, căn chỉnh thời gian các phân cảnh.", en: "Add transitions and set the timing of scenes." },
          { vi: "Tạo phụ đề cho phim.", en: "Add subtitles to a film." }
        ] }
      ],
      giang: [["Editing turns a simple film into a professional one.", "Biên tập biến phim đơn giản thành phim chuyên nghiệp."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Biên tập phim theo kịch bản; phụ đề dễ đọc; dùng nhạc đúng bản quyền.", en: "Edit a film to a script; readable subtitles; legal music." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết phụ đề tự động bằng nhận dạng giọng nói và kiểm tra lại.", en: "Know automatic subtitles from speech recognition and check them." }]
          ] } }
      ],
      giang: [["Good subtitles help everyone follow your film.", "Phụ đề tốt giúp mọi người theo dõi phim của em."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["edit", "/ˈedɪt/", "biên tập, chỉnh sửa"],
            ["replace", "/rɪˈpleɪs/", "thay thế"],
            ["subtitle", "/ˈsʌbtaɪtl/", "phụ đề"],
            ["fade out", "/feɪd aʊt/", "nhỏ dần, mờ dần"],
            ["volume", "/ˈvɒljuːm/", "âm lượng"],
            ["rotate", "/rəʊˈteɪt/", "xoay"],
            ["apply", "/əˈplaɪ/", "áp dụng"],
            ["drag", "/dræɡ/", "kéo thả"]
          ] } }
      ],
      tu: [["subtitle", "/ˈsʌbtaɪtl/", "phụ đề"], ["volume", "/ˈvɒljuːm/", "âm lượng"]],
      giang: [["Subtitle: the b is pronounced, but the stress is on the first syllable.", "Subtitle: nhấn âm tiết đầu."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Em có hài lòng với phim Bài 29?", en: "Are you happy with your Lesson 29 film?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Phim tạo bằng Video Maker Wizard đã có mở đầu, phân cảnh, nhạc, kết thúc nhưng còn đơn giản:", en: "The wizard film has an intro, scenes, music and an outro, but it is simple:" } },
          { ds: [
            { vi: "thời lượng mỗi cảnh do phần mềm đặt sẵn;", en: "the software chose every scene's duration;" },
            { vi: "nhạc nền là nhạc của mẫu, dừng đột ngột;", en: "the music is the template's and stops suddenly;" },
            { vi: "chưa có chữ chú thích.", en: "there are no captions." }
          ] }],
          [{ p: { vi: "**Nhắc lại Bài 29:** giao diện 5 thành phần; ngăn tư liệu có các trang Sequences, Video Files, Audio Files, Images; ngăn tiến trình có Storyboard và Timeline; dự án lưu đuôi .vpj.", en: "**Lesson 29 review:** the 5-part interface; the media bin pages Sequences, Video Files, Audio Files, Images; the timeline pane's Storyboard and Timeline; projects saved as .vpj." } },
          { hoi: { cau: { vi: "Muốn chỉnh âm lượng nhạc, cần chế độ nào?", en: "To change the music volume, which view do you need?" }, chon: [{ vi: "Storyboard", en: "Storyboard" }, { vi: "Timeline", en: "Timeline" }, { vi: "Ngăn xem trước", en: "Preview pane" }], dung: 1, giai: { vi: "Chế độ Timeline mới thấy lớp Audio track.", en: "Only Timeline shows the audio track." } } }]
        ] }
      ],
      giang: [["Watch your film again like a stranger would.", "Xem lại phim như một người lạ xem."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["replace", "thay thế"],
          ["subtitle", "phụ đề"],
          ["fade out", "nhỏ dần"],
          ["volume", "âm lượng"],
          ["apply", "áp dụng"],
          ["drag", "kéo thả"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Biên tập phim", en: "Period 1 · 1. Video editing" },
      tieu: { vi: "Năm công cụ biên tập cơ bản", en: "Five basic editing tools" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Chỉnh sửa hình ảnh:** bổ sung, thay thế, xoá; căn hướng, góc quay; hiệu ứng (nháy phải tư liệu trong ngăn Tư liệu).", en: "**Editing images:** add, replace, delete; orientation and angle; effects (right-click media in the media bin)." },
            { vi: "**Chỉnh sửa âm thanh:** ghép nối, đổi độ dài, âm lượng.", en: "**Editing sound:** join, change length and volume." },
            { vi: "**Hiệu ứng chuyển cảnh:** phim mượt mà, hấp dẫn hơn.", en: "**Transitions:** a smoother, more attractive film." }
          ] }],
          [{ so: [
            { vi: "**Căn chỉnh thời gian:** thời lượng, thời điểm xuất hiện trên các lớp hình, âm thanh, chữ khớp kịch bản.", en: "**Timing:** durations and start times on the video, audio and text tracks match the script." },
            { vi: "**Tạo phụ đề:** truyền tải thông tin tốt hơn.", en: "**Subtitles:** get information across better." }
          ] },
          { hinh: "tin11-bai30/tin11-h30-1.svg", w: 520, h: 470, alt: "Bảng lệnh chỉnh sửa ảnh", chu: { vi: "Hình 30.1. Bảng lệnh chỉnh sửa ảnh (giản lược)", en: "Figure 30.1. Image commands (simplified)" } }]
        ] }
      ],
      giang: [["Five tools: image, sound, transition, timing, subtitles.", "Năm công cụ: hình, âm thanh, chuyển cảnh, thời gian, phụ đề."]],
      hoiGV: [["Which tool fixes a photo filmed sideways?", "Công cụ nào sửa ảnh bị quay ngang?", "Chỉnh sửa hình ảnh: Rotate Clip."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Làm ở đâu?", en: "Period 1 · Where is each tool?" },
      tieu: { vi: "Công cụ biên tập trong VideoPad", en: "Editing tools in VideoPad" },
      khoi: [
        { bang: {
          dau: [{ vi: "Công cụ", en: "Tool" }, { vi: "Làm ở đâu", en: "Where" }],
          hang: [
            [{ vi: "Hình ảnh", en: "Images" }, { vi: "nháy phải tư liệu trong ngăn Tư liệu → **Replace File…**", en: "right-click the media in the media bin → **Replace File…**" }],
            [{ vi: "Âm thanh", en: "Sound" }, { vi: "chế độ **Timeline**, nháy phải đoạn âm thanh → **Fade Out**", en: "**Timeline** view, right-click the audio → **Fade Out**" }],
            [{ vi: "Chuyển cảnh", en: "Transitions" }, { vi: "chế độ **Storyboard**, nút chuyển cảnh giữa hai cảnh", en: "**Storyboard** view, the transition button between scenes" }],
            [{ vi: "Thời gian", en: "Timing" }, { vi: "Storyboard: ô **Duration**; Timeline: kéo độ rộng cảnh", en: "Storyboard: the **Duration** box; Timeline: drag the scene's width" }],
            [{ vi: "Phụ đề", en: "Subtitles" }, { vi: "thẻ **Sequence → Subtitles** (hoặc Menu → Tools → Subtitles)", en: "**Sequence → Subtitles** (or Menu → Tools → Subtitles)" }]
          ] } },
        { p: { vi: "Bản mới còn có Auto Generate (tự tạo phụ đề) và Load/Save tệp phụ đề SRT, VTT, SSA.", en: "New versions also have Auto Generate (automatic subtitles) and Load/Save for SRT, VTT and SSA subtitle files." } }
      ],
      giang: [["Remember: sound in Timeline, transitions in Storyboard.", "Nhớ: âm thanh ở Timeline, chuyển cảnh ở Storyboard."]],
      lenh: [["Find each place in VideoPad.", "Tìm từng chỗ trong VideoPad."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: tạo tệp phụ đề SRT và kiểm tra tốc độ đọc (Python)", en: "Hands-on: making an SRT subtitle file and checking reading speed (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ từng phụ đề: giây bắt đầu, giây kết thúc, nội dung; các phụ đề cách nhau dấu chấm phẩy (viết không dấu).", en: "Type each subtitle as start second, end second, text; separate subtitles with semicolons (no accents)." },
          { vi: "Chương trình in đúng dạng tệp SRT (VideoPad nhập được) và cảnh báo phụ đề quá nhanh (trên khoảng 15 kí tự mỗi giây) hoặc chồng nhau.", en: "The program prints a real SRT file (VideoPad can load it) and warns about subtitles that are too fast (above about 15 characters per second) or overlap." }
        ] },
        { py: "def moc(s):\n    return \"%02d:%02d:%02d,000\" % (s // 3600, s // 60 % 60, s % 60)\n\nds = []\nfor phan in input(\"start end text; ...: \").split(\";\"):\n    t = phan.split(maxsplit=2)\n    if len(t) == 3 and t[0].isdigit() and t[1].isdigit() and int(t[1]) > int(t[0]):\n        ds.append((int(t[0]), int(t[1]), t[2]))\n    elif phan.strip():\n        print(\"Skipped:\", phan.strip())\nds.sort()\ncuoi = -1\nfor i, (a, b, chu) in enumerate(ds, 1):\n    print(i)\n    print(moc(a), \"-->\", moc(b))\n    print(chu)\n    print()\n    toc = len(chu) / (b - a)\n    if toc > 15:\n        print(f\"  ! Subtitle {i}: {toc:.0f} characters per second, too fast. Show it for {len(chu) // 15 + 1} s or more.\")\n    if a < cuoi:\n        print(f\"  ! Subtitle {i} starts before the previous one ends.\")\n    cuoi = max(cuoi, b)\nif not ds:\n    print(\"Type e.g. 12 18 This clip was filmed in Nha Trang\")", vao: "12 18 This clip was filmed in Nha Trang on 20 June 2021; 18 20 Sunrise on the beach with my family and friends" },
        { hoi: { cau: { vi: "Phụ đề 2 bị cảnh báo. Sửa thế nào cho dễ đọc?", en: "Subtitle 2 gets a warning. How do you make it readable?" }, chon: [{ vi: "Cho chữ to hơn", en: "Make the text bigger" }, { vi: "Kéo dài thời gian hiện (ví dụ 18 22) hoặc rút gọn câu", en: "Show it longer (e.g. 18 22) or shorten the text" }, { vi: "Bỏ chuyển cảnh", en: "Remove the transition" }], dung: 1, giai: { vi: "Người xem cần đủ thời gian đọc: khớp thời lượng cảnh với phụ đề.", en: "Viewers need time to read: match scene duration with the subtitle." } } }
      ],
      giang: [["SRT is a simple text file: number, times, text, blank line.", "SRT là tệp văn bản đơn giản: số thứ tự, thời gian, nội dung, dòng trống."]],
      lenh: [["Fix subtitle 2 and run again.", "Sửa phụ đề 2 rồi chạy lại."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Câu hỏi", en: "Period 1 · Question" },
      tieu: { vi: "Cần những công cụ nào?", en: "Which tools are needed?" },
      khoi: [
        { p: { vi: "Tại giây thứ 10, video clip số 1 hiện ra; từ giây 12 đến 18, dòng chữ “Video clip này được thực hiện tại Nha Trang, ngày 20/6/2021” hiện ra. Cần công cụ nào? (1) âm thanh; (2) phụ đề; (3) căn chỉnh thời gian.", en: "At second 10, video clip 1 appears; from second 12 to 18, the caption This clip was filmed in Nha Trang on 20/6/2021 appears. Which tools? (1) sound; (2) subtitles; (3) timing." } },
        { hoi: { cau: { vi: "Chọn đáp án đúng.", en: "Choose the right answer." }, chon: [{ vi: "A. Cả ba", en: "A. All three" }, { vi: "B. (1) và (2)", en: "B. (1) and (2)" }, { vi: "C. (2) và (3)", en: "C. (2) and (3)" }, { vi: "D. (1) và (3)", en: "D. (1) and (3)" }], dung: 2, giai: { vi: "Căn thời gian để clip hiện đúng giây 10 và chữ từ 12 đến 18; phụ đề để có dòng chữ; không nhắc âm thanh.", en: "Timing puts the clip at second 10 and the text from 12 to 18; subtitles make the text; sound is not mentioned." } } },
        { hinh: "tin11-bai30/tin11-h30-6.svg", w: 520, h: 560, alt: "Hộp thoại tạo phụ đề", chu: { vi: "Hình 30.6. Hộp thoại phụ đề (giản lược)", en: "Figure 30.6. The subtitle dialog (simplified)" } }
      ],
      giang: [["Read the requirement word by word: what is asked, and what is not?", "Đọc kĩ yêu cầu: hỏi gì, không hỏi gì?"]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Fade Out được đặt ở chế độ Storyboard.", en: "Fade Out is set in Storyboard view.", dung: false, giai: { vi: "Ở chế độ Timeline.", en: "In Timeline view." } },
          { vi: "Sau Replace File, phân cảnh dùng ảnh cũ đổi theo ảnh mới.", en: "After Replace File, the scene uses the new photo.", dung: true },
          { vi: "Gõ phụ đề xong không nhấn Add thì phụ đề chưa vào danh sách.", en: "A typed subtitle is not listed until you click Add.", dung: true },
          { vi: "Chuyển cảnh đặt bằng cách nháy phải đoạn nhạc.", en: "Transitions are set by right-clicking the music.", dung: false, giai: { vi: "Nút chuyển cảnh giữa hai cảnh ở Storyboard.", en: "The button between scenes in Storyboard." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Thực hành · Nhiệm vụ 1–3", en: "Period 2 · 2. Hands-on · Tasks 1–3" },
      tieu: { vi: "Thay ảnh, nhạc nhỏ dần, chuyển cảnh", en: "Replacing a photo, fading out music, adding transitions" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Chuẩn bị:** mở dự án Bài 29, lưu tên mới Tên phim.Ngày.vpj.", en: "**Set-up:** open the Lesson 29 project and save it as FilmName.Date.vpj." } },
          { so: [
            { vi: "**Thay ảnh 5:** trang Images, nháy phải ảnh 5 → **Replace File…** → chọn ảnh mới → Play ▶ kiểm tra.", en: "**Replace photo 5:** Images page, right-click photo 5 → **Replace File…** → choose the new photo → Play ▶ to check." },
            { vi: "**Nhạc nhỏ dần:** Storyboard → **Timeline**; nháy phải nhạc → **Fade Out** → From the end of the clip, Duration 2 → OK.", en: "**Fade out the music:** Storyboard → **Timeline**; right-click the music → **Fade Out** → From the end of the clip, Duration 2 → OK." },
            { vi: "**Chuyển cảnh:** Storyboard, nháy nút X giữa hai cảnh, chọn hiệu ứng (ví dụ Cross Fade), xem trước.", en: "**Transition:** Storyboard, click the X between two scenes, choose an effect (e.g. Cross Fade), preview." }
          ] }],
          [{ hinh: "tin11-bai30/tin11-h30-2.svg", w: 520, h: 380, alt: "Bảng lệnh chỉnh sửa âm thanh", chu: { vi: "Hình 30.2. Lệnh âm thanh và chế độ Timeline", en: "Figure 30.2. Audio commands and Timeline view" } },
          { hinh: "tin11-bai30/tin11-h30-3.svg", w: 520, h: 410, alt: "Hộp thoại Fade Out", chu: { vi: "Hình 30.3. Hộp thoại Fade Out", en: "Figure 30.3. The Fade Out dialog" } },
          { hinh: "tin11-bai30/tin11-h30-4.svg", w: 520, h: 400, alt: "Danh sách hiệu ứng chuyển cảnh", chu: { vi: "Hình 30.4. Hiệu ứng chuyển cảnh", en: "Figure 30.4. Transitions" } }]
        ] }
      ],
      giang: [["Cross Fade: the current clip fades into the next one.", "Cross Fade: cảnh hiện tại mờ dần sang cảnh tiếp theo."]],
      lenh: [["Do Tasks 1, 2 and 3, previewing after each.", "Làm Nhiệm vụ 1, 2, 3, xem trước sau mỗi nhiệm vụ."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: âm lượng khi Fade Out (Python)", en: "Hands-on: the volume during Fade Out (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ độ dài phim và số giây nhỏ dần. Chương trình in âm lượng mỗi giây (giảm đều, minh hoạ đường âm lượng đi xuống ở Hình 30.3).", en: "Type the film length and the fade seconds. The program prints the volume each second (a steady drop, like the falling volume line in Figure 30.3)." }
        ] },
        { py: "p = input(\"Film length and fade seconds: \").split()\nif len(p) != 2 or not all(x.isdigit() for x in p) or not 0 < int(p[1]) <= int(p[0]) <= 60:\n    print(\"Type e.g. 29 2 (fade no longer than the film, film up to 60 s)\")\nelse:\n    dai, mo = int(p[0]), int(p[1])\n    bat_dau = dai - mo\n    for s in range(dai + 1):\n        if s <= bat_dau:\n            am = 100\n        else:\n            am = round(100 * (dai - s) / mo)\n        if s >= bat_dau - 2:\n            print(f\"{s:>3} s  {am:>3}%  \" + \"#\" * (am // 5))\n    print(f\"The music starts fading at second {bat_dau} and is silent at second {dai}.\")", vao: "29 2" },
        { hoi: { cau: { vi: "Phim 29 giây, Fade Out 5 giây. Nhạc bắt đầu nhỏ dần ở giây nào?", en: "A 29-second film with a 5-second Fade Out. When does the music start to fade?" }, chon: [{ vi: "Giây 5", en: "Second 5" }, { vi: "Giây 24", en: "Second 24" }, { vi: "Giây 29", en: "Second 29" }], dung: 1, giai: { vi: "29 − 5 = 24 (From the end of the clip).", en: "29 − 5 = 24 (From the end of the clip)." } } }
      ],
      giang: [["A gentle ending keeps viewers happy.", "Kết thúc nhẹ nhàng giúp người xem dễ chịu."]],
      lenh: [["Try 29 5 and 10 10.", "Thử 29 5 và 10 10."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 4, 5", en: "Period 2 · Tasks 4 and 5" },
      tieu: { vi: "Căn chỉnh thời gian và tạo phụ đề", en: "Setting durations and adding subtitles" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Thời lượng:** Storyboard, chọn cảnh → gõ số giây vào ô **Duration** ở ngăn xem trước → Enter → xem lại.", en: "**Duration:** Storyboard, select a scene → type the seconds in the **Duration** box under the preview → Enter → preview." },
            { vi: "**Phụ đề:** thẻ **Sequence → Subtitles**.", en: "**Subtitles:** **Sequence → Subtitles**." },
            { vi: "Đặt con trỏ thời điểm, gõ nội dung, chỉnh Start/End (Set Start, Set End), **Add**.", en: "Place the playhead, type the text, set Start and End (Set Start, Set End), **Add**." },
            { vi: "Thẻ **Format** định dạng chữ; xong thì **Apply**.", en: "The **Format** tab styles the text; finish with **Apply**." }
          ] },
          { ds: [
            { vi: "Lỗi: gõ xong không Add.", en: "Mistake: typing without Add." },
            { vi: "Lỗi: tạo xong không Apply nên phụ đề không được lưu.", en: "Mistake: no Apply, so the subtitles are not saved." }
          ] }],
          [{ hinh: "tin11-bai30/tin11-h30-5.svg", w: 520, h: 250, alt: "Thanh công cụ Sequence", chu: { vi: "Hình 30.5. Thanh công cụ Sequence", en: "Figure 30.5. The Sequence toolbar" } },
          { hinh: "tin11-bai30/tin11-h30-6.svg", w: 520, h: 560, alt: "Hộp thoại phụ đề", chu: { vi: "Hình 30.6. Hộp thoại Subtitles", en: "Figure 30.6. The Subtitles dialog" } },
          { p: { vi: "Bản 18.65 gọi là Add Subtitle, Show/Hide; tìm nút có chức năng tương ứng nếu chữ khác SGK.", en: "Version 18.65 says Add Subtitle and Show/Hide; look for the matching buttons if the labels differ." } }]
        ] }
      ],
      giang: [["A scene with a subtitle must last long enough to read it.", "Cảnh có phụ đề phải đủ dài để đọc hết."]],
      lenh: [["Do Tasks 4 and 5, then export a new mp4.", "Làm Nhiệm vụ 4, 5 rồi xuất mp4 mới."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Hoàn thiện phim và khám phá thêm", en: "Finishing your film and exploring more" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** hoàn thiện phim:", en: "**Practice:** finish your film:" } },
          { ds: [
            { vi: "Số tư liệu hợp kịch bản: thiếu thì thêm, không hợp thì Replace File hoặc Delete.", en: "Enough media for the script: add what is missing, Replace File or Delete what does not fit." },
            { vi: "Có chuyển cảnh; thời lượng cảnh khớp phụ đề (Duration và Start/End).", en: "Transitions; scene durations match the subtitles (Duration and Start/End)." },
            { vi: "Nhạc hợp nội dung, nhỏ dần ở cuối (Fade Out).", en: "Music that fits, fading out at the end (Fade Out)." }
          ] }],
          [{ p: { vi: "**Vận dụng:**", en: "**Application:**" } },
          { ds: [
            { vi: "Thêm ảnh, video clip (kéo thả hoặc Place Clip on Sequence).", en: "Add photos or clips (drag, or Place Clip on Sequence)." },
            { vi: "Thay nhạc nền bằng bài hát em thích (được phép dùng), chỉnh âm lượng, độ dài khớp phim.", en: "Replace the music with a song you like (that you may use); adjust volume and length to fit the film." },
            { vi: "Ở Timeline: đưa chuột tới cuối cảnh (mũi tên hai chiều), kéo trái để giảm, phải để tăng; xem ô Duration.", en: "In Timeline: point at the end of a scene (double arrow), drag left to shorten, right to lengthen; watch the Duration box." }
          ] },
          { hinh: "tin11-bai30/tin11-h30-7.svg", w: 520, h: 230, alt: "Thời lượng phân cảnh đang thay đổi", chu: { vi: "Hình 30.7. Kéo để đổi thời lượng", en: "Figure 30.7. Dragging to change duration" } }]
        ] }
      ],
      giang: [["Two ways to set a duration: type it in Storyboard, or drag it in Timeline.", "Hai cách đặt thời lượng: gõ ở Storyboard, hoặc kéo ở Timeline."]],
      hoiGV: [["Why should a song's length match the film's length?", "Vì sao độ dài bài hát nên khớp độ dài phim?", "Để nhạc không bị cắt giữa chừng hoặc phim còn mà nhạc đã hết."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Phụ đề tự động bằng AI", en: "AI automatic subtitles" },
      khoi: [
        { ds: [
          { vi: "VideoPad bản mới có **Auto Generate**: nhận dạng giọng nói để tự tạo phụ đề.", en: "New VideoPad versions have **Auto Generate**: speech recognition makes subtitles automatically." },
          { vi: "AI có thể nghe sai tên riêng, địa danh, dấu tiếng Việt: luôn đọc lại và sửa.", en: "AI can mishear names, places and Vietnamese accents: always read and correct." },
          { vi: "Phụ đề giúp người khiếm thính, người nước ngoài và người xem nơi ồn ào.", en: "Subtitles help deaf viewers, foreigners and people watching in noisy places." }
        ] },
        { hoi: { cau: { vi: "AI ghi phụ đề “Nha Chang” thay cho “Nha Trang”. Em làm gì?", en: "AI writes Nha Chang instead of Nha Trang. What do you do?" }, chon: [{ vi: "Giữ nguyên, ai cũng hiểu", en: "Leave it, everyone understands" }, { vi: "Sửa lại trong danh sách phụ đề rồi Apply", en: "Correct it in the subtitle list, then Apply" }, { vi: "Xoá hết phụ đề", en: "Delete all subtitles" }], dung: 1, giai: { vi: "AI hỗ trợ, người làm phim kiểm tra.", en: "AI helps; the film maker checks." } } }
      ],
      giang: [["Automatic does not mean correct.", "Tự động không có nghĩa là đúng."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể năm công cụ biên tập phim.", en: "Name the five editing tools." }, dap: { vi: "Hình ảnh, âm thanh, chuyển cảnh, căn thời gian, phụ đề.", en: "Images, sound, transitions, timing, subtitles." } },
          { cau: { vi: "Lệnh thay một ảnh trong ngăn Tư liệu?", en: "Which command swaps a photo in the media bin?" }, chon: [{ vi: "Replace File…", en: "Replace File…" }, { vi: "Fade Out", en: "Fade Out" }, { vi: "Subtitles", en: "Subtitles" }], dung: 0, dap: { vi: "Replace File…", en: "Replace File…" } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Hai cách đổi thời lượng một cảnh?", en: "Two ways to change a scene's duration?" }, dap: { vi: "Ô Duration ở Storyboard; kéo cuối cảnh ở Timeline.", en: "The Duration box in Storyboard; dragging the end in Timeline." } },
          { cau: { vi: "Nút đóng hộp thoại và lưu phụ đề?", en: "Which button closes the dialog and saves the subtitles?" }, dap: { vi: "Apply.", en: "Apply." } },
          { cau: { vi: "Hiệu ứng nào làm cảnh hiện tại mờ dần sang cảnh sau?", en: "Which transition fades the current clip into the next?" }, dap: { vi: "Cross Fade.", en: "Cross Fade." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "TIMING", hang: [
          { dap: "TRANSITION", vt: 0, goiY: { vi: "Hiệu ứng chuyển cảnh.", en: "The effect between two scenes." } },
          { dap: "IMAGES", vt: 0, goiY: { vi: "Trang của ngăn Tư liệu có ảnh 5 cần thay.", en: "The media bin page with photo 5 to replace." } },
          { dap: "FORMAT", vt: 3, goiY: { vi: "Thẻ định dạng chữ trong hộp thoại phụ đề.", en: "The tab that styles subtitle text." } },
          { dap: "FLIP", vt: 2, goiY: { vi: "Lệnh lật ảnh, video.", en: "The command that mirrors a clip." } },
          { dap: "SCENE", vt: 3, goiY: { vi: "Phân cảnh.", en: "One part of the film, such as one photo." } },
          { dap: "DRAG", vt: 3, goiY: { vi: "Kéo thả cuối cảnh ở Timeline để đổi thời lượng.", en: "What you do to the end of a scene in Timeline to change its length." } }
        ], loiKet: { vi: "TIMING – căn chỉnh thời gian để hình, tiếng, chữ khớp kịch bản.", en: "TIMING – making picture, sound and text match the script." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Năm công cụ: chỉnh sửa hình ảnh, âm thanh, chuyển cảnh, căn chỉnh thời gian, phụ đề.", en: "Five tools: editing images and sound, transitions, timing, subtitles." },
          { vi: "Replace File ở ngăn Tư liệu; Fade Out ở Timeline; chuyển cảnh, Duration ở Storyboard.", en: "Replace File in the media bin; Fade Out in Timeline; transitions and Duration in Storyboard." },
          { vi: "Phụ đề: Sequence → Subtitles → gõ, căn thời gian, Add → Apply.", en: "Subtitles: Sequence → Subtitles → type, time, Add → Apply." }
        ] },
        { so: [
          { vi: "Hoàn thiện phim theo ba yêu cầu luyện tập, xuất mp4.", en: "Finish your film to the three practice requirements and export an mp4." },
          { vi: "Hoàn thành Worksheet 30.", en: "Finish Worksheet 30." },
          { vi: "Chuẩn bị Bài 31. Thực hành tạo phim hoạt hình.", en: "Prepare for Lesson 31. Practice: making an animated film." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 31. Thực hành tạo phim hoạt hình.", en: "See you in Lesson 31. Practice: making an animated film." } }],
      giang: [["Thank you, everyone. Next time we combine everything into an animated film.", "Cảm ơn cả lớp. Lần sau ta kết hợp tất cả để làm phim hoạt hình."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What would you like to change in your film?", "Em muốn sửa gì trong phim của mình?", "For example: the durations, the music ending and the transitions."]]}, "7": {"t": [["subtitle", "/ˈsʌbtaɪtl/", "phụ đề"], ["volume", "/ˈvɒljuːm/", "âm lượng"]]}, "8": {"l": [["Right-click the photo and choose Replace File.", "Nháy phải vào ảnh và chọn Replace File."]]}, "9": {"q": [["How many words per second can people read comfortably?", "Mỗi giây người xem đọc thoải mái khoảng bao nhiêu từ?", "About two to three words."]]}, "11": {"l": [["Stand up if you think it is true.", "Đứng lên nếu em cho là đúng."]]}, "12": {"t": [["fade out", "/feɪd aʊt/", "nhỏ dần, mờ dần"]], "g": [["Fade Out makes the music end softly, not suddenly.", "Fade Out làm nhạc kết thúc nhẹ nhàng chứ không đột ngột."]]}, "14": {"t": [["duration", "/djuˈreɪʃn/", "thời lượng"]], "l": [["Type the duration and press Enter.", "Gõ thời lượng rồi nhấn Enter."]]}, "15": {"l": [["Swap films with another group and give feedback.", "Đổi phim với nhóm khác và góp ý."]]}, "16": {"m": "Nhắc HS luôn đọc lại phụ đề AI tạo ra, nhất là tên riêng và dấu tiếng Việt."}, "19": {"m": "Gọi HS nêu năm công cụ biên tập bằng tiếng Anh: images, sound, transitions, timing, subtitles."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
