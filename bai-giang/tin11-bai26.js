/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn · 2 tiết (90 phút) · Chủ đề 7
   Nguồn: SGK Tin học 11 KNTT trang 122–127 (qua trang tóm tắt tin-hoc/tin11-bai26.html, có ghi chú chỗ SGK khác GIMP bản mới). Chưa đối chiếu với tệp PowerPoint Bài 26 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11); hình là sơ đồ giản lược do trang web vẽ.
   Thầy kiểm tra giúp: ảnh mẫu (vườn hoa Tết, bình minh, quả táo) cho HS thực hành; các giá trị 42, 59 và 3, −11, 10 chỉ hợp với ảnh SGK; slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng.
   Hai chương trình Python tự viết: công thức sáng – tương phản minh hoạ trên một điểm ảnh (không phải đúng công thức của GIMP); mô phỏng vùng chọn trên ảnh kí tự.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai26/. */
window.BAI_GIANG = {
  ma: "tin11-bai26",
  tieuDe: { vi: "Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn", en: "Lesson 26. Colour adjustment tools and selection tools" },
  tomTat: "../tin-hoc/tin11-bai26.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy cài GIMP; ảnh mẫu: một ảnh thiếu sáng nhiều mảng màu, một ảnh tông lạnh, một ảnh quả táo đỏ; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with GIMP; sample photos: a dark photo with several colour areas, a cold-toned photo and a red apple; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 26 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 26 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 25 (mở ảnh, xoay, cắt, Export As); một ảnh phong cảnh tự chụp lúc thiếu sáng.", en: "Review Lesson 25 (opening, rotating, cropping, Export As); a landscape photo you took in poor light." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của GIMP và một phần Worksheet 26. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS mô tả tác động của từng tham số bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, GIMP's English interface and part of Worksheet 26. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss describe what each setting does in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 26 và giao diện GIMP; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "brightness", am: "/ˈbraɪtnəs/", nghia: "độ sáng", cau: "Increase the brightness of the dark photo." },
        { tu: "contrast", am: "/ˈkɒntrɑːst/", nghia: "độ tương phản", cau: "More contrast separates light and dark areas." },
        { tu: "balance", am: "/ˈbæləns/", nghia: "cân bằng", cau: "Color Balance fixes a colour that is too strong." },
        { tu: "hue", am: "/hjuː/", nghia: "tông màu", cau: "Hue moves the colour around the colour wheel." },
        { tu: "saturation", am: "/ˌsætʃəˈreɪʃn/", nghia: "độ bão hoà (độ rực màu)", cau: "Raise the saturation to make the flowers brighter." },
        { tu: "selection", am: "/sɪˈlekʃn/", nghia: "vùng chọn", cau: "Make a selection around the flowers first." },
        { tu: "ellipse", am: "/ɪˈlɪps/", nghia: "hình elip", cau: "Use the Ellipse Select Tool for a round plate." },
        { tu: "preview", am: "/ˈpriːvjuː/", nghia: "xem trước", cau: "Tick Preview to see the result." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả tác động", en: "Describing an effect" }, mau: ["When I increase the brightness, the photo gets lighter.", "Moving the slider towards Red makes the midtones redder."] },
          { chucNang: { vi: "Nêu trình tự", en: "Giving a sequence" }, mau: ["First I brighten the whole photo, then I select the flowers.", "After that, I open Colors, Hue-Saturation."] },
          { chucNang: { vi: "Giải thích", en: "Explaining" }, mau: ["Without a selection, the command changes the whole image.", "I hold Shift to add to the selection."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên lệnh Colors, Brightness-Contrast, Color Balance, Hue-Saturation, các thanh trượt Cyan – Red… và khi đọc kết quả hai chương trình.", en: "Ss use English when they read Colors, Brightness-Contrast, Color Balance, Hue-Saturation and the sliders Cyan – Red… and the output of the two programs." }
      },
      c4: {
        content: { vi: "Tham số màu của ảnh số; bảng chọn Colors: Brightness-Contrast, Color Balance (Shadows, Midtones, Highlights), Hue-Saturation (Hue, Lightness, Saturation); vùng chọn và ba công cụ chọn; thêm, bớt, di chuyển vùng chọn.", en: "Colour settings of digital images; the Colors menu: Brightness-Contrast, Color Balance (Shadows, Midtones, Highlights), Hue-Saturation (Hue, Lightness, Saturation); selections and three selection tools; adding to, subtracting from and moving selections." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả tác động, nêu trình tự, giải thích.", en: "Use the frames in b) to describe effects, give sequences and explain." },
        cognition: { vi: "Chẩn đoán vấn đề của ảnh (thiếu sáng, xỉn, lệch màu); chọn công cụ và vùng chọn phù hợp; so sánh trước – sau.", en: "Diagnose a photo's problem (dark, dull, colour cast); choose the right tool and selection; compare before and after." },
        culture: { vi: "Vườn hoa Tết, cảnh bình minh; chỉnh ảnh vừa phải, giữ đúng sự thật.", en: "A Tet flower garden and a sunrise; editing in moderation and staying true to reality." }
      },
      phieu: {
        tomTat: [
          "GIMP's colour tools are in the Colors menu; Preview shows the result and Reset cancels the changes.",
          "Brightness-Contrast changes lightness and contrast; Color Balance adjusts Shadows, Midtones or Highlights with three sliders; Hue-Saturation changes the hue, lightness and saturation of one colour or of all (Master).",
          "A selection limits a command to one part of the image; without a selection, the whole image changes.",
          "Rectangle Select (R), Ellipse Select (E) and Free Select (F) make selections; Shift adds, Ctrl subtracts."
        ],
        viDu: {
          de: "Make only the right half of a red apple a different colour.",
          buoc: [
            "Step 1 – Choose the Rectangle Select Tool (R) and drag a frame over the right half.",
            "Step 2 – Open Colors, Hue-Saturation (or Color Balance) and change the colour; tick Preview to check.",
            "Step 3 – Click OK: only the selected half changes; the left half stays red."
          ]
        },
        cau: [
          { loai: "chon", de: "Which tool would you use to select a round plate?", chon: ["Rectangle Select", "Ellipse Select", "Free Select", "Crop"], dung: 1, dap: "B. Ellipse Select Tool (shortcut E)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["brightness", "độ sáng"], ["contrast", "độ tương phản"], ["saturation", "độ bão hoà"], ["selection", "vùng chọn"]], dap: "1 – độ sáng; 2 – độ tương phản; 3 – độ bão hoà; 4 – vùng chọn." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Without a selection, Color Balance changes the whole image.", dung: true }, { en: "Holding Ctrl while drawing a new selection adds to the old one.", dung: false }, { en: "Midtones means the pixels of medium brightness.", dung: true }, { en: "Master in Hue-Saturation changes only the red colour.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "In the textbook's Task 1, which Brightness and Contrast values were used?", dap: "Brightness 42 and Contrast 59 (values that suit that photo only)." },
          { loai: "giaiThich", de: "Explain in English how to make only the dahlias redder.", dap: "First select the dahlias with a selection tool, then use Color Balance (move Cyan – Red towards Red) or Hue-Saturation (choose R, raise Saturation); only the selection changes." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 26, trang 122–127; hướng dẫn chính thức GIMP (docs.gimp.org)."
      },
      danhGia: {
        vatLi: [
          { vi: "Chỉnh được độ sáng, độ tương phản, cân bằng màu, Hue-Saturation cho cả ảnh.", en: "Adjusts brightness, contrast, colour balance and hue-saturation for a whole image." },
          { vi: "Tạo được vùng chọn bằng ba công cụ; thêm, bớt vùng chọn.", en: "Makes selections with the three tools; adds to and subtracts from them." },
          { vi: "Chỉnh màu riêng cho từng vùng chọn.", en: "Adjusts colours for each selection separately." }
        ],
        ngonNgu: [
          { vi: "Dùng when I…, the photo gets… để mô tả tác động.", en: "Uses when I…, the photo gets… to describe effects." },
          { vi: "Dùng đúng brightness, contrast, saturation, selection.", en: "Uses brightness, contrast, saturation and selection correctly." }
        ],
        exit: [
          { vi: "Muốn chỉ đổi màu bầu trời, em làm gì trước?", en: "What do you do first to change only the sky?" },
          { vi: "Ba dải độ sáng của Color Balance là gì?", en: "What are the three brightness ranges of Color Balance?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: ảnh in bị xỉn màu", en: "Warm-up: a dull printed photo" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu nguyên nhân ảnh xỉn màu.", en: "Know the objectives; meet the key words; explain why a photo looks dull." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động, ảnh vườn hoa Tết; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question and the Tet garden photo; the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), chiếu ảnh và nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), shows the photo and asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What is wrong with this photo?", "Ảnh này có vấn đề gì?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Is it too dark or too dull?", "Ảnh quá tối hay quá xỉn?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["It needs more light and more contrast.", "Cần sáng hơn và tương phản hơn."]] },
          ketLuan: { vi: "GV chốt: thiếu sáng, tương phản thấp, lệch màu; cần công cụ tinh chỉnh màu.", en: "T concludes: too dark, low contrast, a colour cast; we need colour tools.", noi: [["Today: the Colors menu.", "Hôm nay: bảng chọn Colors."]] }
        } },
      { ten: { vi: "Công cụ tinh chỉnh màu sắc", en: "Colour adjustment tools" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Biết tham số màu; dùng được Brightness-Contrast, Color Balance, Hue-Saturation.", en: "Know the colour settings; use Brightness-Contrast, Color Balance and Hue-Saturation." },
        noiDung: { vi: "Bảng chọn Colors, Preview, Reset; ba công cụ; chương trình điểm ảnh; Nhiệm vụ 1; Đúng/Sai.", en: "The Colors menu, Preview and Reset; three tools; the pixel program; Task 1; true/false." },
        sanPham: { vi: "Ảnh bình minh đã tăng sáng, ấm màu.", en: "The sunrise photo, brighter and warmer." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu Colors và Brightness-Contrast (slide 7), Color Balance, Hue-Saturation (slide 8), giao chạy chương trình (slide 9), làm mẫu Nhiệm vụ 1 (slide 10).", en: "T introduces Colors and Brightness-Contrast (slide 7), Color Balance and Hue-Saturation (slide 8), sets the program (slide 9) and demonstrates Task 1 (slide 10).", noi: [["Tick Preview and move the slider slowly.", "Bật Preview và kéo thanh trượt từ từ."]] },
          thucHien: { vi: "HS thử từng tham số, ghi tác động; làm Nhiệm vụ 1.", en: "Ss try each setting and note the effect; they do Task 1.", noi: [["What happens when you raise the contrast?", "Tăng tương phản thì sao?"]] },
          baoCao: { vi: "Nhóm mô tả tác động; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups describe the effects; the class plays true/false (slide 11).", noi: [["The photo gets warmer.", "Ảnh ấm màu hơn."]] },
          ketLuan: { vi: "GV chốt tác dụng mỗi công cụ; giá trị phụ thuộc từng ảnh.", en: "T sums up each tool; the values depend on each photo.", noi: [["There are no magic numbers; trust your eyes.", "Không có con số thần kì; hãy tin mắt mình."]] }
        } },
      { ten: { vi: "Vùng chọn; luyện tập, vận dụng", en: "Selections; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Hiểu vai trò vùng chọn; tạo, thêm, bớt vùng chọn; chỉnh màu từng vùng.", en: "Understand selections; make, add to and subtract from them; adjust colours area by area." },
        noiDung: { vi: "Vùng chọn và ba công cụ chọn; chương trình mô phỏng vùng chọn; Nhiệm vụ 2, lỗi thường gặp; luyện tập quả táo, vận dụng; AI.", en: "Selections and the three tools; the selection program; Task 2 and common errors; the apple practice and application; AI." },
        sanPham: { vi: "Ảnh vườn hoa Tết đã chỉnh từng vùng; ảnh quả táo hai màu.", en: "The Tet garden photo adjusted area by area; the two-coloured apple." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu vùng chọn (slide 12), giao chạy chương trình (slide 13), làm mẫu Nhiệm vụ 2 (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T introduces selections (slide 12), sets the program (slide 13), demonstrates Task 2 (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["No selection means the whole image.", "Không có vùng chọn nghĩa là cả ảnh."]] },
          thucHien: { vi: "HS chỉnh vườn hoa Tết, làm quả táo hai màu.", en: "Ss edit the Tet garden and make the two-coloured apple.", noi: [["Hold Shift to add, Ctrl to subtract.", "Giữ Shift để thêm, Ctrl để bớt."]] },
          baoCao: { vi: "Vài HS chiếu ảnh trước – sau và nêu các bước.", en: "Some Ss show their before and after photos and explain the steps.", noi: [["First I selected the right half.", "Đầu tiên em chọn nửa bên phải."]] },
          ketLuan: { vi: "GV chốt: chọn vùng trước, chỉnh màu sau.", en: "T concludes: select first, then adjust.", noi: [["Select, then adjust.", "Chọn trước, chỉnh sau."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ COLORS.", en: "A 6-box game; the COLORS crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá COLORS.", en: "Mystery box answers; the keyword COLORS." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; chỉnh ảnh phong cảnh thiếu sáng; chuẩn bị Bài 27.", en: "Key points; editing a dark landscape photo; preparing for Lesson 27." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 27 (slide 20).", en: "T comments and asks Ss to prepare Lesson 27 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video", en: "Topic 7. Photo editing and video making software" },
      tieu: { vi: "Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn", en: "Lesson 26. Colour adjustment tools and selection tools" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last time we rotated and cropped photos.", "Chào cả lớp. Bài trước ta đã xoay và cắt ảnh."],
        ["Today we fix their colours, part by part.", "Hôm nay ta sửa màu, từng phần một."]
      ],
      lenh: [["Open GIMP and the sample photos.", "Mở GIMP và các ảnh mẫu."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết các tham số biểu diễn màu của ảnh số.", en: "Know the settings that describe colour in digital images." },
          { vi: "Biết một số công cụ chọn đơn giản.", en: "Know some simple selection tools." },
          { vi: "Thực hiện được một số lệnh chỉnh màu đơn giản.", en: "Use some simple colour commands." }
        ] }
      ],
      giang: [["Colour tools plus selections: that is real photo editing.", "Công cụ màu cộng vùng chọn: đó là chỉnh ảnh thật sự."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Chẩn đoán và sửa màu ảnh; chỉnh từng vùng bằng vùng chọn.", en: "Diagnose and fix photo colours; edit area by area with selections." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết công cụ tự chỉnh màu bằng AI và tự kiểm tra kết quả.", en: "Know about AI auto-colour tools and check their results yourself." }]
          ] } }
      ],
      giang: [["Your eyes decide; the tools only help.", "Mắt em quyết định; công cụ chỉ hỗ trợ."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["brightness", "/ˈbraɪtnəs/", "độ sáng"],
            ["contrast", "/ˈkɒntrɑːst/", "độ tương phản"],
            ["balance", "/ˈbæləns/", "cân bằng"],
            ["hue", "/hjuː/", "tông màu"],
            ["saturation", "/ˌsætʃəˈreɪʃn/", "độ bão hoà"],
            ["selection", "/sɪˈlekʃn/", "vùng chọn"],
            ["ellipse", "/ɪˈlɪps/", "hình elip"],
            ["preview", "/ˈpriːvjuː/", "xem trước"]
          ] } }
      ],
      tu: [["saturation", "/ˌsætʃəˈreɪʃn/", "độ bão hoà"], ["hue", "/hjuː/", "tông màu"]],
      giang: [["Hue sounds like the city Hue, but it means the colour tone.", "Hue đọc gần giống Huế, nhưng nghĩa là tông màu."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Vì sao ảnh in ra bị xỉn màu?", en: "Why does a printed photo look dull?" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai26/tin11-h26-1.svg", alt: "Vườn hoa Tết chụp lúc thiếu sáng", chu: { vi: "Hình 26.1. Vườn hoa Tết (hình vẽ mô phỏng)", en: "Figure 26.1. A Tet flower garden (drawn simulation)" } }],
          [{ p: { vi: "Nhóm Hằng chụp vườn hoa Tết khi trời đã muộn. Ảnh gặp vấn đề gì? Cần làm gì?", en: "Hang's group photographed a Tet garden late in the day. What is wrong? What should they do?" } },
          { ds: [
            { vi: "Ảnh thiếu sáng, tương phản thấp, màu xỉn hoặc lệch màu.", en: "The photo is dark, low in contrast, dull or has a colour cast." },
            { vi: "Tăng sáng, tương phản cho cả ảnh (Brightness-Contrast).", en: "Brighten the whole photo and add contrast (Brightness-Contrast)." },
            { vi: "Chỉnh màu riêng từng vùng hoa (Color Balance, Hue-Saturation) – cần **vùng chọn**.", en: "Adjust each flower area (Color Balance, Hue-Saturation) – this needs a **selection**." }
          ] }]
        ] }
      ],
      giang: [["On a phone screen a photo may look fine; on paper its faults show.", "Trên màn hình điện thoại ảnh có vẻ ổn; in ra thì lộ khuyết điểm."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["brightness", "độ sáng"],
          ["contrast", "độ tương phản"],
          ["hue", "tông màu"],
          ["saturation", "độ bão hoà"],
          ["selection", "vùng chọn"],
          ["preview", "xem trước"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Công cụ tinh chỉnh màu sắc", en: "Period 1 · 1. Colour adjustment tools" },
      tieu: { vi: "Bảng chọn Colors và Brightness-Contrast", en: "The Colors menu and Brightness-Contrast" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Chỉnh màu, ánh sáng cho cả ảnh hay từng phần: bảng chọn **Colors** → tên lệnh.", en: "Adjust colour and light for the whole image or a part: the **Colors** menu → the command." },
            { vi: "**Preview:** xem trước (bỏ chọn để xem ảnh gốc). **Reset:** bỏ các thay đổi đang làm.", en: "**Preview:** see the result (untick to see the original). **Reset:** cancel the current changes." },
            { vi: "Bản mới: **Split view** chia đôi ảnh để so sánh; **Merge filter** để trống thì còn sửa lại được.", en: "New versions: **Split view** splits the image to compare; leaving **Merge filter** unticked keeps the change editable." },
            { vi: "SGK in “Color”, tên đúng trên GIMP là **Colors**.", en: "The textbook prints Color; the real GIMP menu is **Colors**." }
          ] }],
          [{ p: { vi: "**Brightness-Contrast:** chỉnh độ sáng và độ tương phản của lớp hay vùng đang chọn.", en: "**Brightness-Contrast:** changes the brightness and contrast of a layer or the current selection." } },
          { ds: [
            { vi: "Brightness càng lớn ảnh càng sáng.", en: "The larger the Brightness, the lighter the image." },
            { vi: "Contrast tăng: vùng sáng, tối tách bạch hơn; giảm: ảnh nhạt, xám.", en: "More Contrast separates light and dark; less makes the image flat and grey." },
            { vi: "Muốn chỉnh chi tiết hơn: nút **Edit these Settings as Levels**.", en: "For finer control: the **Edit these Settings as Levels** button." }
          ] }]
        ] }
      ],
      giang: [["Brightness-Contrast is easy, but not for complex photos. Levels and Curves go further.", "Brightness-Contrast dễ dùng, nhưng không hợp ảnh phức tạp. Levels, Curves chỉnh sâu hơn."]],
      hoiGV: [["What is the difference between Preview and Reset?", "Preview và Reset khác nhau thế nào?", "Preview chỉ bật, tắt xem trước; Reset huỷ các giá trị đang chỉnh."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Color Balance, Hue-Saturation", en: "Period 1 · Color Balance, Hue-Saturation" },
      tieu: { vi: "Cân bằng màu và chỉnh màu sắc", en: "Colour balance and hue-saturation" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Color Balance:** sửa màu nổi trội. Chọn dải độ sáng rồi kéo ba thanh Cyan – Red, Magenta – Green, Yellow – Blue.", en: "**Color Balance:** fixes a dominant colour. Choose a brightness range, then move the sliders Cyan – Red, Magenta – Green, Yellow – Blue." } },
          { bang: {
            dau: [{ vi: "Dải", en: "Range" }, { vi: "Điểm ảnh", en: "Pixels" }],
            hang: [["Shadows", { vi: "tối", en: "dark" }], ["Midtones", { vi: "trung bình", en: "medium" }], ["Highlights", { vi: "sáng", en: "light" }]]
          } },
          { p: { vi: "**Hue-Saturation:** chọn một trong sáu màu R, G, B, C, M, Y (Master là tất cả) rồi chỉnh Hue (tông màu), Lightness (độ sáng), Saturation (độ bão hoà).", en: "**Hue-Saturation:** choose one of six colours R, G, B, C, M, Y (Master means all), then change Hue, Lightness and Saturation." } }],
          [{ hinh: "tin11-bai26/tin11-h26-2.svg", alt: "Một số công cụ phổ biến trong bảng Colors", chu: { vi: "Hình 26.2. Một số công cụ trong bảng Colors (giản lược)", en: "Figure 26.2. Some tools in the Colors menu (simplified)" } },
          { hoi: { cau: { vi: "Muốn hoa thược dược đỏ hơn, dùng công cụ gì?", en: "To make the dahlias redder, which tool?" }, chon: [{ vi: "Crop", en: "Crop" }, { vi: "Color Balance (kéo về Red) hoặc Hue-Saturation (R, tăng Saturation)", en: "Color Balance (towards Red) or Hue-Saturation (R, more Saturation)" }, { vi: "Scale Image", en: "Scale Image" }], dung: 1, giai: { vi: "Muốn chỉ hoa đổi màu thì phải chọn vùng hoa trước.", en: "To change only the flowers, select them first." } } }]
        ] }
      ],
      giang: [["Red, green, blue for screens; cyan, magenta, yellow for printing.", "Đỏ, lục, lam cho màn hình; lơ, hồng, vàng cho in ấn."]],
      lenh: [["Open Color Balance and move one slider at a time.", "Mở Color Balance và kéo từng thanh trượt một."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: sáng và tương phản trên một điểm ảnh (Python)", en: "Hands-on: brightness and contrast on one pixel (Python)" },
      khoi: [
        { so: [
          { vi: "Mỗi điểm ảnh có ba giá trị R, G, B từ 0 đến 255. Gõ R G B, độ sáng, độ tương phản (từ −100 đến 100).", en: "Each pixel has three values R, G, B from 0 to 255. Type R G B, brightness and contrast (−100 to 100)." },
          { vi: "Công thức minh hoạ (không phải đúng công thức của GIMP): tương phản kéo giãn quanh 128, độ sáng cộng thêm.", en: "An illustrative formula (not GIMP's exact one): contrast stretches values around 128; brightness adds to them." }
        ] },
        { py: "so = input(\"R G B brightness contrast: \").split()\ntry:\n    r, g, b, sang, tuong_phan = map(int, so)\n    assert all(0 <= v <= 255 for v in (r, g, b)) and -100 <= sang <= 100 and -100 <= tuong_phan <= 100\nexcept (ValueError, AssertionError):\n    print(\"Type 5 whole numbers, e.g. 90 70 60 40 50 (RGB 0-255, settings -100..100)\")\nelse:\n    def chinh(v):\n        moi = (v - 128) * (1 + tuong_phan / 100) + 128 + sang * 1.27\n        return max(0, min(255, round(moi)))\n    cu = (r, g, b)\n    moi = tuple(chinh(v) for v in cu)\n    print(\"Before:\", cu, \"#%02X%02X%02X\" % cu)\n    print(\"After :\", moi, \"#%02X%02X%02X\" % moi)\n    if 255 in moi or 0 in moi:\n        print(\"Some values hit the limit (0 or 255): detail is lost there.\")", vao: "90 70 60 40 50" },
        { hoi: { cau: { vi: "Gõ `200 200 200 80 0`. Vì sao kết quả là 255 255 255?", en: "Type `200 200 200 80 0`. Why is the result 255 255 255?" }, chon: [{ vi: "Chương trình lỗi", en: "The program is wrong" }, { vi: "Giá trị vượt 255 bị giữ ở 255: quá sáng, mất chi tiết", en: "Values above 255 stay at 255: too bright, detail lost" }, { vi: "Vì tương phản bằng 0", en: "Because contrast is 0" }], dung: 1, giai: { vi: "Vì vậy nên chỉnh vừa phải và luôn bật Preview.", en: "That is why we adjust gently and keep Preview on." } } }
      ],
      giang: [["Every colour tool is just maths on the R, G, B numbers of each pixel.", "Mọi công cụ màu chỉ là phép tính trên các số R, G, B của từng điểm ảnh."]],
      lenh: [["Try a negative contrast, then a big brightness.", "Thử tương phản âm, rồi độ sáng lớn."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Nhiệm vụ 1", en: "Period 1 · Task 1" },
      tieu: { vi: "Chỉnh độ sáng, tương phản và màu ảnh bình minh", en: "Brightening and warming a sunrise photo" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Colors → Brightness-Contrast**; ảnh SGK: Brightness 42, Contrast 59.", en: "**Colors → Brightness-Contrast**; textbook photo: Brightness 42, Contrast 59." },
            { vi: "Lưu thiết đặt: nút **+** cạnh ô Presets, đặt tên, OK.", en: "Save the settings: the **+** button by Presets, name it, OK." },
            { vi: "**Colors → Color Balance**; chọn dải Midtones (và Highlights).", en: "**Colors → Color Balance**; choose Midtones (and Highlights)." },
            { vi: "Ảnh SGK: Red 3, Green −11, Blue 10 ở dải trung bình.", en: "Textbook photo: Red 3, Green −11, Blue 10 in the midtones." }
          ] },
          { p: { vi: "Các con số chỉ hợp với ảnh SGK; với ảnh của em, bật Preview và thử đến khi đẹp.", en: "The numbers only suit the textbook photo; for yours, keep Preview on and experiment." } }],
          [{ hinh: "tin11-bai26/tin11-h26-4.svg", alt: "Ảnh bình minh trước và sau khi chỉnh", chu: { vi: "a) Ảnh gốc; b) sau Brightness-Contrast; c) sau Color Balance (mô phỏng)", en: "a) Original; b) after Brightness-Contrast; c) after Color Balance (simulation)" } },
          { hinh: "tin11-bai26/tin11-h26-6.svg", alt: "Lưu các thiết lập", chu: { vi: "Hình 26.6. Lưu các thiết lập", en: "Figure 26.6. Saving settings" } }]
        ] }
      ],
      giang: [["A sunrise should feel warm, so we add a little red and remove some blue-green.", "Bình minh phải ấm, nên thêm chút đỏ và bớt xanh."]],
      lenh: [["Do Task 1 and save your Brightness-Contrast preset.", "Làm Nhiệm vụ 1 và lưu preset Brightness-Contrast."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Midtones là các điểm ảnh có độ sáng trung bình.", en: "Midtones are pixels of medium brightness.", dung: true },
          { vi: "Chọn Master trong Hue-Saturation chỉ đổi màu đỏ.", en: "Master in Hue-Saturation changes only red.", dung: false, giai: { vi: "Master đổi tất cả các màu.", en: "Master changes all colours." } },
          { vi: "Bỏ chọn Preview sẽ thấy ảnh gốc.", en: "Unticking Preview shows the original.", dung: true },
          { vi: "Contrast càng nhỏ, ảnh càng rực rỡ.", en: "The lower the Contrast, the more vivid the image.", dung: false, giai: { vi: "Giảm tương phản làm ảnh nhạt, xám.", en: "Less contrast makes it flat and grey." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Vùng chọn", en: "Period 2 · 2. Selections" },
      tieu: { vi: "Vai trò và cách tạo vùng chọn", en: "Why and how to make selections" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai26/tin11-h26-3.svg", alt: "Trái táo đỏ và trái táo hai nửa khác màu", chu: { vi: "Hình 26.3. Trái táo: a) gốc; b) hai nửa khác màu", en: "Figure 26.3. An apple: a) original; b) two halves in different colours" } },
          { p: { vi: "Vùng chọn chia ảnh để xử lí riêng từng phần. **Không có vùng chọn thì lệnh tác động lên toàn bộ ảnh.**", en: "A selection splits the image so each part can be edited separately. **Without a selection, a command affects the whole image.**" } }],
          [{ bang: {
            dau: [{ vi: "Công cụ", en: "Tool" }, { vi: "Vùng chọn", en: "Selection" }, { vi: "Phím", en: "Key" }],
            hang: [
              ["Rectangle Select", { vi: "chữ nhật, vuông", en: "rectangle, square" }, "R"],
              ["Ellipse Select", { vi: "tròn, elip", en: "circle, ellipse" }, "E"],
              ["Free Select", { vi: "tuỳ ý (kéo hoặc nháy các điểm)", en: "any shape (drag or click points)" }, "F"]
            ] } },
          { ds: [
            { vi: "**Shift** khi tạo vùng mới: thêm vào; **Ctrl**: trừ bớt.", en: "**Shift** while drawing: add; **Ctrl**: subtract." },
            { vi: "**Alt+Ctrl** kéo thả: cắt và di chuyển; **Alt+Shift**: sao chép và di chuyển.", en: "**Alt+Ctrl** drag: cut and move; **Alt+Shift**: copy and move." }
          ] }]
        ] }
      ],
      giang: [["Select first, then adjust. That is the golden rule.", "Chọn trước, chỉnh sau. Đó là quy tắc vàng."]],
      hoiGV: [["Which tool selects a round plate, and what is its key?", "Công cụ nào chọn chiếc đĩa tròn, phím tắt là gì?", "Ellipse Select Tool, phím E."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: vùng chọn quyết định phần bị đổi màu (Python)", en: "Hands-on: the selection decides what changes (Python)" },
      khoi: [
        { so: [
          { vi: "Ảnh quả táo 10 × 6 điểm ảnh; chữ R là điểm đỏ, . là nền. Lệnh cách nhau dấu chấm phẩy.", en: "A 10 × 6 pixel apple; R is a red pixel, . is the background. Separate commands with semicolons." },
          { vi: "`rect x y w h` (vùng chọn mới), `add x y w h` (như Shift), `sub x y w h` (như Ctrl), `color G` (đổi điểm đỏ trong vùng chọn thành màu G), `none` (bỏ chọn).", en: "`rect x y w h` (new selection), `add x y w h` (like Shift), `sub x y w h` (like Ctrl), `color G` (turn red pixels in the selection into G), `none` (deselect)." }
        ] },
        { py: "anh = [list(d) for d in [\"...RRRR...\",\n                          \"..RRRRRR..\",\n                          \".RRRRRRRR.\",\n                          \".RRRRRRRR.\",\n                          \"..RRRRRR..\",\n                          \"...RRRR...\"]]\nchon = set()\n\ndef khung(p):\n    x, y, w, h = map(int, p[1:5])\n    return {(c, r) for r in range(y, y + h) for c in range(x, x + w) if r < 6 and c < 10}\n\nfor lenh in input(\"Commands: \").split(\";\"):\n    p = lenh.split()\n    if not p:\n        continue\n    if p[0] in (\"rect\", \"add\", \"sub\") and len(p) == 5 and all(x.isdigit() for x in p[1:]):\n        vung = khung(p)\n        chon = vung if p[0] == \"rect\" else (chon | vung if p[0] == \"add\" else chon - vung)\n    elif p[0] == \"none\":\n        chon = set()\n    elif p[0] == \"color\" and len(p) == 2 and len(p[1]) == 1:\n        o = chon if chon else {(c, r) for r in range(6) for c in range(10)}\n        if not chon:\n            print(\"No selection: the whole image changes!\")\n        for c, r in o:\n            if anh[r][c] == \"R\":\n                anh[r][c] = p[1].upper()\n    else:\n        print(\"Unknown command:\", lenh.strip())\n\nprint(\"Selected pixels:\", len(chon))\nfor r in range(6):\n    print(\"   \" + \"\".join(anh[r]))", vao: "rect 5 0 5 6; color G" },
        { hoi: { cau: { vi: "Gõ `color G` mà không tạo vùng chọn. Kết quả?", en: "Type `color G` with no selection. What happens?" }, chon: [{ vi: "Không có gì đổi", en: "Nothing changes" }, { vi: "Cả quả táo thành G", en: "The whole apple becomes G" }, { vi: "Chỉ nửa phải đổi", en: "Only the right half changes" }], dung: 1, giai: { vi: "Không có vùng chọn thì lệnh tác động lên toàn bộ ảnh.", en: "Without a selection, the command affects the whole image." } } }
      ],
      giang: [["Try add and sub: they work like holding Shift and Ctrl in GIMP.", "Thử add và sub: giống giữ Shift và Ctrl trong GIMP."]],
      lenh: [["Try: rect 0 0 10 3; sub 0 0 5 3; color Y", "Thử: rect 0 0 10 3; sub 0 0 5 3; color Y"]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 2", en: "Period 2 · Task 2" },
      tieu: { vi: "Chỉnh màu từng vùng ảnh vườn hoa Tết", en: "Adjusting the Tet garden area by area" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Brightness-Contrast cho cả ảnh.", en: "Brightness-Contrast for the whole photo." },
            { vi: "**Rectangle Select** (R): chọn vùng hoa thược dược.", en: "**Rectangle Select** (R): select the dahlias." },
            { vi: "**Colors → Hue-Saturation**: chỉnh màu (SGK: Green, Lightness và Saturation 16).", en: "**Colors → Hue-Saturation**: adjust (textbook: Green, Lightness and Saturation 16)." },
            { vi: "**Free Select**: nháy các điểm bao vùng hoa vi-ô-lét.", en: "**Free Select**: click points around the violets." },
            { vi: "**Colors → Color Balance**: dải Midtones, tăng Blue → OK.", en: "**Colors → Color Balance**: Midtones, more Blue → OK." }
          ] },
          { p: { vi: "Tên nhiệm vụ SGK có “độ sắc nét” nhưng các bước là chỉnh sáng, tương phản và màu.", en: "The textbook task title says sharpness, but the steps adjust brightness, contrast and colour." } }],
          [{ hinh: "tin11-bai26/tin11-h26-8.svg", alt: "Các bước chỉnh ảnh vườn hoa Tết", chu: { vi: "a) Tăng sáng; b) chỉnh hoa thược dược; c) chọn hoa vi-ô-lét; d) kết quả (mô phỏng)", en: "a) Brightened; b) dahlias adjusted; c) violets selected; d) result (simulation)" } },
          { ds: [
            { vi: "Lỗi: chọn vùng mới thì vùng cũ bị thay; lệnh chỉ tác động vùng hiện tại.", en: "Mistake: a new selection replaces the old one; commands affect only the current one." },
            { vi: "Lỗi: phải nháy **OK** thì thay đổi mới được áp dụng.", en: "Mistake: changes apply only after **OK**." }
          ] }]
        ] }
      ],
      giang: [["Different areas, different colours, different selections.", "Vùng khác nhau, màu khác nhau, vùng chọn khác nhau."]],
      lenh: [["Do Task 2 on the Tet garden photo.", "Làm Nhiệm vụ 2 với ảnh vườn hoa Tết."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Ghi lại tác động tham số; quả táo hai màu; ảnh phong cảnh", en: "Recording effects; the two-coloured apple; a landscape photo" },
      khoi: [
        { cot: [
          [{ p: { vi: "**1.** Thay đổi từng tham số, ghi tác động:", en: "**1.** Change each setting and note the effect:" } },
          { bang: {
            dau: [{ vi: "Tham số", en: "Setting" }, { vi: "Tác động", en: "Effect" }],
            hang: [
              ["Brightness", { vi: "lớn: sáng hơn; nhỏ: tối đi", en: "higher: lighter; lower: darker" }],
              ["Contrast", { vi: "tăng: tách bạch; giảm: nhạt, xám", en: "higher: crisper; lower: flat, grey" }],
              ["Cyan – Red…", { vi: "kéo về màu nào, màu đó tăng", en: "the colour you move towards increases" }],
              ["Saturation", { vi: "tăng: rực; giảm: nhạt dần", en: "higher: vivid; lower: faded" }]
            ] } }],
          [{ p: { vi: "**2.** Quả táo: Rectangle Select (R) chọn nửa phải → Brightness-Contrast giảm sáng (hoặc Color Balance, Hue-Saturation đổi màu) → OK.", en: "**2.** Apple: Rectangle Select (R) the right half → Brightness-Contrast, lower brightness (or Color Balance, Hue-Saturation to change colour) → OK." } },
          { p: { vi: "**Vận dụng:** ảnh phong cảnh chụp thiếu sáng: sáng – tương phản cho cả ảnh → chọn từng mảng (trời, cây, nước) → Color Balance, Hue-Saturation → File → Export As…", en: "**Application:** a landscape taken in poor light: brightness and contrast for all → select each area (sky, trees, water) → Color Balance, Hue-Saturation → File → Export As…" } }]
        ] }
      ],
      giang: [["Note each effect in your own English words.", "Ghi lại từng tác động bằng tiếng Anh của em."]],
      hoiGV: [["Which selection tool suits the sky above a hilly horizon?", "Công cụ chọn nào hợp với bầu trời trên đường chân trời nhấp nhô?", "Free Select, vì đường bao không phải hình chữ nhật hay elip."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI tự chỉnh màu", en: "AI auto-colour" },
      khoi: [
        { ds: [
          { vi: "Nhiều ứng dụng có nút tự chỉnh màu bằng AI hay tự chọn đối tượng (bầu trời, người).", en: "Many apps have AI auto-colour buttons or automatic object selection (sky, people)." },
          { vi: "Kết quả có thể quá rực hay sai màu da, màu trời: luôn so sánh với ảnh gốc và chỉnh lại.", en: "Results can be too vivid or get skin and sky colours wrong: always compare with the original and fix it." }
        ] },
        { hoi: { cau: { vi: "AI làm bầu trời trong ảnh lớp đi tham quan xanh rực như tranh. Em làm gì?", en: "AI makes the sky in a class-trip photo as blue as a painting. What do you do?" }, chon: [{ vi: "Giữ nguyên, càng rực càng đẹp", en: "Keep it, more vivid is better" }, { vi: "So với ảnh gốc, giảm Saturation để màu tự nhiên", en: "Compare with the original and lower Saturation for natural colour" }, { vi: "Xoá ảnh", en: "Delete the photo" }], dung: 1, giai: { vi: "Ảnh tư liệu nên giữ màu gần với thực tế.", en: "Record photos should stay close to reality." } } }
      ],
      giang: [["A good edit looks natural.", "Ảnh sửa tốt là ảnh trông tự nhiên."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Các công cụ chỉnh màu nằm ở bảng chọn nào?", en: "Which menu holds the colour tools?" }, dap: { vi: "Colors.", en: "Colors." } },
          { cau: { vi: "Phím giữ để trừ bớt vùng chọn?", en: "Which key subtracts from a selection?" }, chon: [{ vi: "Shift", en: "Shift" }, { vi: "Ctrl", en: "Ctrl" }, { vi: "Alt", en: "Alt" }], dung: 1, dap: { vi: "Ctrl.", en: "Ctrl." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Ba thanh trượt của Color Balance?", en: "Name the three Color Balance sliders." }, dap: { vi: "Cyan – Red, Magenta – Green, Yellow – Blue.", en: "Cyan – Red, Magenta – Green, Yellow – Blue." } },
          { cau: { vi: "Công cụ tạo vùng chọn hình dạng tuỳ ý?", en: "Which tool makes a free-shape selection?" }, dap: { vi: "Free Select Tool (phím F).", en: "Free Select Tool (key F)." } },
          { cau: { vi: "Lưu thiết đặt dùng lại lần sau bằng cách nào?", en: "How do you save settings for next time?" }, dap: { vi: "Nút + cạnh ô Presets, đặt tên, OK.", en: "The + button by Presets, name it, OK." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "COLORS", hang: [
          { dap: "CONTRAST", vt: 0, goiY: { vi: "Độ tương phản.", en: "The difference between light and dark areas." } },
          { dap: "MIDTONES", vt: 4, goiY: { vi: "Dải điểm ảnh có độ sáng trung bình.", en: "The range of medium-brightness pixels." } },
          { dap: "LEVELS", vt: 0, goiY: { vi: "Công cụ chỉnh sáng chi tiết hơn Brightness-Contrast.", en: "A tool for finer brightness control than Brightness-Contrast." } },
          { dap: "SHADOWS", vt: 4, goiY: { vi: "Dải điểm ảnh tối.", en: "The range of dark pixels." } },
          { dap: "RECTANGLE", vt: 0, goiY: { vi: "… Select Tool, phím tắt R.", en: "… Select Tool, key R." } },
          { dap: "SATURATION", vt: 0, goiY: { vi: "Độ bão hoà, độ rực màu.", en: "How vivid a colour is." } }
        ], loiKet: { vi: "COLORS – bảng chọn chứa các công cụ tinh chỉnh màu của GIMP.", en: "COLORS – the GIMP menu with the colour tools." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Bảng chọn Colors: Brightness-Contrast (sáng, tương phản), Color Balance (Shadows, Midtones, Highlights), Hue-Saturation (Hue, Lightness, Saturation).", en: "The Colors menu: Brightness-Contrast, Color Balance (Shadows, Midtones, Highlights), Hue-Saturation (Hue, Lightness, Saturation)." },
          { vi: "Vùng chọn giúp chỉnh sửa từng phần; không có vùng chọn thì lệnh tác động toàn ảnh.", en: "Selections let us edit part by part; without one, commands affect the whole image." },
          { vi: "Rectangle (R), Ellipse (E), Free Select (F); Shift thêm, Ctrl bớt.", en: "Rectangle (R), Ellipse (E), Free Select (F); Shift adds, Ctrl subtracts." }
        ] },
        { so: [
          { vi: "Chỉnh một ảnh phong cảnh em chụp lúc thiếu sáng, xuất jpg.", en: "Edit a landscape you took in poor light and export a jpg." },
          { vi: "Hoàn thành Worksheet 26.", en: "Finish Worksheet 26." },
          { vi: "Chuẩn bị Bài 27. Công cụ vẽ và một số ứng dụng.", en: "Prepare for Lesson 27. Drawing tools and some applications." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 27. Công cụ vẽ và một số ứng dụng.", en: "See you in Lesson 27. Drawing tools and some applications." } }],
      giang: [["Thank you, everyone. Next time we draw and repair photos.", "Cảm ơn cả lớp. Lần sau ta vẽ và phục chế ảnh."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What is wrong with the photo?", "Ảnh bị lỗi gì?", "It is too dark, low in contrast and dull."]]}, "7": {"t": [["brightness", "/ˈbraɪtnəs/", "độ sáng"], ["contrast", "/ˈkɒntrɑːst/", "độ tương phản"]], "l": [["Untick Preview to see the original.", "Bỏ chọn Preview để xem ảnh gốc."]]}, "8": {"t": [["hue", "/hjuː/", "sắc độ màu"], ["saturation", "/ˌsætʃəˈreɪʃn/", "độ bão hoà"]]}, "9": {"q": [["What happens to R, G, B when we raise the brightness?", "Tăng độ sáng thì R, G, B thay đổi thế nào?", "All three numbers go up."]]}, "10": {"l": [["Save your settings as a preset.", "Lưu các thiết lập thành mẫu."]]}, "11": {"l": [["Hands up for true.", "Giơ tay nếu đúng."]]}, "12": {"g": [["Without a selection, a command changes the whole picture.", "Không có vùng chọn thì lệnh tác động lên cả ảnh."]], "t": [["selection", "/sɪˈlekʃn/", "vùng chọn"]]}, "14": {"l": [["Select the dahlias first, then change the colour.", "Chọn khóm hoa thược dược trước rồi mới chỉnh màu."]]}, "16": {"m": "Cho HS so sánh ảnh tự chỉnh với ảnh AI tự chỉnh màu, nói một câu tiếng Anh: I prefer… because…"}, "19": {"l": [["Edit one of your own photos at home.", "Ở nhà chỉnh một ảnh của em."]], "m": "Gọi 2–3 HS nêu tên ba lệnh màu bằng tiếng Anh và tác dụng."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
